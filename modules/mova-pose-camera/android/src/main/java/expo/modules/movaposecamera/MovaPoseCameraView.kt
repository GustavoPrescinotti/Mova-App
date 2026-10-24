package expo.modules.movaposecamera

import android.content.Context
import android.net.Uri
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.util.Log
import android.util.Size
import android.widget.FrameLayout
import android.widget.LinearLayout
import androidx.camera.core.CameraSelector
import androidx.camera.core.ImageAnalysis
import androidx.camera.core.Preview
import androidx.camera.core.UseCaseGroup
import androidx.camera.lifecycle.ProcessCameraProvider
import androidx.camera.view.PreviewView
import androidx.camera.video.FileOutputOptions
import androidx.camera.video.Quality
import androidx.camera.video.QualitySelector
import androidx.camera.video.Recorder
import androidx.camera.video.Recording
import androidx.camera.video.VideoCapture
import androidx.camera.video.VideoRecordEvent
import androidx.core.content.ContextCompat
import androidx.lifecycle.LifecycleOwner
import expo.modules.kotlin.AppContext
import expo.modules.kotlin.viewevent.EventDispatcher
import expo.modules.kotlin.views.ExpoView
import java.util.concurrent.ExecutorService
import java.util.concurrent.Executors
import java.io.File
import java.util.UUID

class MovaPoseCameraView(
    context: Context,
    appContext: AppContext,
) : ExpoView(context, appContext) {
    override val shouldUseAndroidLayout = true

    companion object {
        private const val TAG = "MovaPose"
    }

    private class AnalysisSession(val executor: ExecutorService) {
        var detector: PoseLandmarkerHelper? = null
        var failed = false
        var receivedFrame = false
        var lastAnalysisStartedMs = 0L
        var lastFrameTimestampMs = 0L
        var averageFrameIntervalMs = 0.0
        var analysisIntervalMs = 50L
    }

    private val onStatus by EventDispatcher()
    private val onPose by EventDispatcher()
    private val onRecording by EventDispatcher()

    private val previewView = PreviewView(context).apply {
        implementationMode = PreviewView.ImplementationMode.COMPATIBLE
        scaleType = PreviewView.ScaleType.FILL_CENTER
    }
    private val mainHandler = Handler(Looper.getMainLooper())
    private var startupTimeout: Runnable? = null
    private val overlayView = PoseOverlayView(context)
    private val cameraContainer = FrameLayout(context)
    private var cameraPosition = "front"
    private var cameraStarted = false
    private var cameraProvider: ProcessCameraProvider? = null
    private var preview: Preview? = null
    private var analysis: ImageAnalysis? = null
    private var videoCapture: VideoCapture<Recorder>? = null
    private var recording: Recording? = null
    private var recordingEnabled = false
    private var analysisSession: AnalysisSession? = null
    private var session = 0
    private var lastStatusEventMs = 0L
    private var lastPoseEventMs = 0L

    private fun PosePoint.toEvent() = mapOf(
        "x" to x,
        "y" to y,
        "z" to z,
        "visibility" to visibility,
        "presence" to presence,
    )

    init {
        cameraContainer.addView(previewView, FrameLayout.LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
        cameraContainer.addView(overlayView, FrameLayout.LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
        addView(cameraContainer, LinearLayout.LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
    }

    override fun onAttachedToWindow() {
        super.onAttachedToWindow()
        startWhenLaidOut()
    }

    override fun onSizeChanged(width: Int, height: Int, oldWidth: Int, oldHeight: Int) {
        super.onSizeChanged(width, height, oldWidth, oldHeight)
        startWhenLaidOut()
    }

    override fun onDetachedFromWindow() {
        stopCamera()
        super.onDetachedFromWindow()
    }

    fun setCameraPosition(position: String) {
        if (position !in listOf("front", "back") || cameraPosition == position) return
        cameraPosition = position
        overlayView.setPose(emptyList(), position == "front", 0, 0)
        if (isAttachedToWindow && width > 0 && height > 0) startCamera()
    }

    fun setSelectedPoints(points: List<Int>?) {
        overlayView.setSelectedPoints(points?.toIntArray() ?: intArrayOf())
    }

    fun setRecordingEnabled(enabled: Boolean) {
        if (recordingEnabled == enabled) return
        recordingEnabled = enabled
        if (enabled) startRecording() else recording?.stop()
    }

    private fun startRecording() {
        if (!recordingEnabled || recording != null) return
        val capture = videoCapture ?: return
        val directory = File(context.cacheDir, "mova-exercise-videos")
        if (!directory.exists() && !directory.mkdirs()) {
            onRecording(mapOf("state" to "error", "message" to "Não foi possível preparar o armazenamento do vídeo."))
            return
        }
        val file = File(directory, "${UUID.randomUUID()}.mp4")
        val recordingSession = session
        try {
            val output = FileOutputOptions.Builder(file).build()
            recording = capture.output.prepareRecording(context, output)
                .start(ContextCompat.getMainExecutor(context)) { event ->
                    when (event) {
                        is VideoRecordEvent.Start -> {
                            if (recordingSession == session) onRecording(mapOf("state" to "recording"))
                        }
                        is VideoRecordEvent.Finalize -> {
                            if (recordingSession == session) recording = null
                            if (event.hasError()) {
                                file.delete()
                                if (recordingSession == session) onRecording(mapOf(
                                    "state" to "error",
                                    "message" to (event.cause?.message ?: "Falha ao gravar o vídeo."),
                                ))
                            } else if (recordingEnabled || recordingSession != session) {
                                // Câmera desligada ou trocada antes de concluir a execução.
                                file.delete()
                            } else {
                                onRecording(mapOf("state" to "finalized", "uri" to Uri.fromFile(file).toString()))
                            }
                        }
                    }
                }
        } catch (error: Exception) {
            file.delete()
            Log.e(TAG, "Falha ao iniciar gravação", error)
            onRecording(mapOf("state" to "error", "message" to (error.message ?: "Falha ao gravar o vídeo.")))
        }
    }

    private fun startWhenLaidOut() {
        if (isAttachedToWindow && width > 0 && height > 0 && !cameraStarted) {
            startCamera()
        }
    }

    private fun startCamera() {
        stopCamera()
        cameraStarted = true
        Log.d(TAG, "Iniciando câmera: view=${width}x${height}, preview=${previewView.width}x${previewView.height}")
        val activity = appContext.currentActivity
        if (activity !is LifecycleOwner) {
            emitStatus("error", 0, "Não foi possível acessar o ciclo de vida da câmera.")
            return
        }

        val currentSession = session
        val newSession = AnalysisSession(Executors.newSingleThreadExecutor())
        analysisSession = newSession
        emitStatus("starting", 0)

        val timeout = Runnable {
            if (currentSession == session && !newSession.receivedFrame) {
                emitStatus("error", 0, "A câmera não enviou imagem. Tente novamente ou feche outros aplicativos que usam a câmera.")
            }
        }
        startupTimeout = timeout
        mainHandler.postDelayed(timeout, 15_000L)

        val future = try {
            ProcessCameraProvider.getInstance(context)
        } catch (error: Exception) {
            Log.e(TAG, "Falha ao obter o provedor da câmera", error)
            emitStatus("error", 0, error.message ?: "Falha ao acessar a câmera.")
            return
        }
        future.addListener({
            if (currentSession != session || !isAttachedToWindow) return@addListener
            try {
                val provider = future.get()
                cameraProvider = provider
                val newPreview = Preview.Builder()
                    .setTargetResolution(Size(640, 480))
                    .build()
                newPreview.setSurfaceProvider(previewView.surfaceProvider)

                val newAnalysis = ImageAnalysis.Builder()
                    .setTargetResolution(Size(640, 480))
                    .setBackpressureStrategy(ImageAnalysis.STRATEGY_KEEP_ONLY_LATEST)
                    .build()
                newAnalysis.setAnalyzer(newSession.executor) { imageProxy ->
                    try {
                        if (currentSession != session || newSession.failed) return@setAnalyzer
                        val analysisStartedMs = SystemClock.uptimeMillis()
                        if (newSession.lastAnalysisStartedMs > 0L
                            && analysisStartedMs - newSession.lastAnalysisStartedMs < newSession.analysisIntervalMs
                        ) return@setAnalyzer
                        newSession.lastAnalysisStartedMs = analysisStartedMs
                        if (!newSession.receivedFrame) {
                            newSession.receivedFrame = true
                            post {
                                if (currentSession == session) {
                                    clearStartupTimeout()
                                    emitStatus("detecting", 0)
                                }
                            }
                        }
                        if (newSession.detector == null) {
                            newSession.detector = PoseLandmarkerHelper(context)
                        }
                        val frame = newSession.detector!!.detect(imageProxy)
                        val points = frame.points
                        val analysisMs = SystemClock.uptimeMillis() - analysisStartedMs
                        // Leave headroom on slower phones instead of continuously saturating CPU.
                        val targetInterval = (analysisMs * 1.25).toLong().coerceIn(50L, 250L)
                        newSession.analysisIntervalMs = (newSession.analysisIntervalMs * 0.8 + targetInterval * 0.2).toLong()
                        if (newSession.lastFrameTimestampMs > 0L) {
                            val interval = (frame.timestampMs - newSession.lastFrameTimestampMs).toDouble()
                            newSession.averageFrameIntervalMs = if (newSession.averageFrameIntervalMs == 0.0) interval
                            else newSession.averageFrameIntervalMs * 0.8 + interval * 0.2
                        }
                        newSession.lastFrameTimestampMs = frame.timestampMs
                        val fps = if (newSession.averageFrameIntervalMs > 0.0) 1000.0 / newSession.averageFrameIntervalMs else 0.0

                        post {
                            if (currentSession != session || !isAttachedToWindow) return@post
                            overlayView.setPose(
                                points,
                                cameraPosition == "front",
                                frame.imageWidth,
                                frame.imageHeight,
                                frame.timestampMs,
                            )
                            val now = SystemClock.uptimeMillis()
                            if (now - lastPoseEventMs >= 45L) {
                                lastPoseEventMs = now
                                val landmarks = points.map { it.toEvent() }
                                onPose(buildMap {
                                    put("points", landmarks)
                                    put("landmarks", landmarks)
                                    put("worldLandmarks", frame.worldLandmarks.map { it.toEvent() })
                                    put("timestampMs", frame.timestampMs)
                                    put("imageWidth", frame.imageWidth)
                                    put("imageHeight", frame.imageHeight)
                                    put("inferenceMs", frame.inferenceMs)
                                    put("fps", fps)
                                    put("delegate", "cpu")
                                    frame.brightness?.let { put("brightness", it) }
                                })
                            }
                            if (now - lastStatusEventMs >= 250L) {
                                lastStatusEventMs = now
                                emitStatus(if (points.isEmpty()) "searching" else "pose", points.size)
                            }
                        }
                    } catch (error: Exception) {
                        newSession.failed = true
                        Log.e(TAG, "Falha na análise de pose", error)
                        post {
                            if (currentSession == session) {
                                emitStatus(
                                    "error",
                                    0,
                                    error.message ?: "Falha na análise de pose.",
                                )
                            }
                        }
                    } finally {
                        imageProxy.close()
                    }
                }

                val selector = if (cameraPosition == "front") {
                    CameraSelector.DEFAULT_FRONT_CAMERA
                } else {
                    CameraSelector.DEFAULT_BACK_CAMERA
                }
                preview = newPreview
                analysis = newAnalysis
                val recorder = Recorder.Builder()
                    .setQualitySelector(QualitySelector.from(Quality.LOWEST))
                    .build()
                val newVideoCapture = VideoCapture.withOutput(recorder)
                videoCapture = newVideoCapture
                val useCases = UseCaseGroup.Builder()
                    .addUseCase(newPreview)
                    .addUseCase(newAnalysis)
                    .addUseCase(newVideoCapture)
                previewView.viewPort?.let(useCases::setViewPort)
                provider.bindToLifecycle(activity, selector, useCases.build())
                startRecording()
            } catch (error: Exception) {
                Log.e(TAG, "Falha ao iniciar a câmera", error)
                clearStartupTimeout()
                emitStatus("error", 0, error.message ?: "Falha ao iniciar a câmera.")
            }
        }, ContextCompat.getMainExecutor(context))
    }

    private fun stopCamera() {
        session++
        cameraStarted = false
        recording?.stop()
        recording = null
        clearStartupTimeout()
        lastPoseEventMs = 0L
        lastStatusEventMs = 0L
        analysis?.clearAnalyzer()
        listOfNotNull(preview, analysis, videoCapture).takeIf { it.isNotEmpty() }?.let { useCases ->
            cameraProvider?.unbind(*useCases.toTypedArray())
        }
        preview = null
        analysis = null
        videoCapture = null
        cameraProvider = null
        overlayView.setPose(emptyList(), cameraPosition == "front", 0, 0)
        analysisSession?.let { oldSession ->
            oldSession.executor.execute {
                oldSession.detector?.close()
                oldSession.detector = null
            }
            oldSession.executor.shutdown()
        }
        analysisSession = null
    }

    private fun clearStartupTimeout() {
        startupTimeout?.let(mainHandler::removeCallbacks)
        startupTimeout = null
    }

    private fun emitStatus(state: String, pointCount: Int, message: String? = null) {
        onStatus(buildMap {
            put("state", state)
            put("pointCount", pointCount)
            if (message != null) put("message", message)
        })
    }
}
