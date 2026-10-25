// Continua a instrução iniciada nas linhas anteriores: package expo.modules.movaposecamera
package expo.modules.movaposecamera

// Importa os módulos ou valores indicados: import android.content.Context
import android.content.Context
// Importa os módulos ou valores indicados: import android.net.Uri
import android.net.Uri
// Importa os módulos ou valores indicados: import android.os.Handler
import android.os.Handler
// Importa os módulos ou valores indicados: import android.os.Looper
import android.os.Looper
// Importa os módulos ou valores indicados: import android.os.SystemClock
import android.os.SystemClock
// Importa os módulos ou valores indicados: import android.util.Log
import android.util.Log
// Importa os módulos ou valores indicados: import android.util.Size
import android.util.Size
// Importa os módulos ou valores indicados: import android.widget.FrameLayout
import android.widget.FrameLayout
// Importa os módulos ou valores indicados: import android.widget.LinearLayout
import android.widget.LinearLayout
// Importa os módulos ou valores indicados: import androidx.camera.core.CameraSelector
import androidx.camera.core.CameraSelector
// Importa os módulos ou valores indicados: import androidx.camera.core.ImageAnalysis
import androidx.camera.core.ImageAnalysis
// Importa os módulos ou valores indicados: import androidx.camera.core.Preview
import androidx.camera.core.Preview
// Importa os módulos ou valores indicados: import androidx.camera.core.UseCaseGroup
import androidx.camera.core.UseCaseGroup
// Importa os módulos ou valores indicados: import androidx.camera.lifecycle.ProcessCameraProvider
import androidx.camera.lifecycle.ProcessCameraProvider
// Importa os módulos ou valores indicados: import androidx.camera.view.PreviewView
import androidx.camera.view.PreviewView
// Importa os módulos ou valores indicados: import androidx.camera.video.FileOutputOptions
import androidx.camera.video.FileOutputOptions
// Importa os módulos ou valores indicados: import androidx.camera.video.Quality
import androidx.camera.video.Quality
// Importa os módulos ou valores indicados: import androidx.camera.video.QualitySelector
import androidx.camera.video.QualitySelector
// Importa os módulos ou valores indicados: import androidx.camera.video.Recorder
import androidx.camera.video.Recorder
// Importa os módulos ou valores indicados: import androidx.camera.video.Recording
import androidx.camera.video.Recording
// Importa os módulos ou valores indicados: import androidx.camera.video.VideoCapture
import androidx.camera.video.VideoCapture
// Importa os módulos ou valores indicados: import androidx.camera.video.VideoRecordEvent
import androidx.camera.video.VideoRecordEvent
// Importa os módulos ou valores indicados: import androidx.core.content.ContextCompat
import androidx.core.content.ContextCompat
// Importa os módulos ou valores indicados: import androidx.lifecycle.LifecycleOwner
import androidx.lifecycle.LifecycleOwner
// Importa os módulos ou valores indicados: import expo.modules.kotlin.AppContext
import expo.modules.kotlin.AppContext
// Importa os módulos ou valores indicados: import expo.modules.kotlin.viewevent.EventDispatcher
import expo.modules.kotlin.viewevent.EventDispatcher
// Importa os módulos ou valores indicados: import expo.modules.kotlin.views.ExpoView
import expo.modules.kotlin.views.ExpoView
// Importa os módulos ou valores indicados: import java.util.concurrent.ExecutorService
import java.util.concurrent.ExecutorService
// Importa os módulos ou valores indicados: import java.util.concurrent.Executors
import java.util.concurrent.Executors
// Importa os módulos ou valores indicados: import java.io.File
import java.io.File
// Importa os módulos ou valores indicados: import java.util.UUID
import java.util.UUID

// Continua a instrução iniciada nas linhas anteriores: class MovaPoseCameraView(
class MovaPoseCameraView(
    // Continua a instrução iniciada nas linhas anteriores: context: Context,
    context: Context,
    // Continua a instrução iniciada nas linhas anteriores: appContext: AppContext,
    appContext: AppContext,
// Continua a instrução iniciada nas linhas anteriores: ) : ExpoView(context, appContext) {
) : ExpoView(context, appContext) {
    // Continua a instrução iniciada nas linhas anteriores: override val shouldUseAndroidLayout = true
    override val shouldUseAndroidLayout = true

    // Continua a instrução iniciada nas linhas anteriores: companion object {
    companion object {
        // Continua a instrução iniciada nas linhas anteriores: private const val TAG = "MovaPose"
        private const val TAG = "MovaPose"
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: private class AnalysisSession(val executor: ExecutorService) {
    private class AnalysisSession(val executor: ExecutorService) {
        // Declara ou atualiza os dados usados por este trecho: var detector: PoseLandmarkerHelper? = null
        var detector: PoseLandmarkerHelper? = null
        // Declara ou atualiza os dados usados por este trecho: var failed = false
        var failed = false
        // Declara ou atualiza os dados usados por este trecho: var receivedFrame = false
        var receivedFrame = false
        // Declara ou atualiza os dados usados por este trecho: var lastAnalysisStartedMs = 0L
        var lastAnalysisStartedMs = 0L
        // Declara ou atualiza os dados usados por este trecho: var lastFrameTimestampMs = 0L
        var lastFrameTimestampMs = 0L
        // Declara ou atualiza os dados usados por este trecho: var averageFrameIntervalMs = 0.0
        var averageFrameIntervalMs = 0.0
        // Declara ou atualiza os dados usados por este trecho: var analysisIntervalMs = 50L
        var analysisIntervalMs = 50L
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: private val onStatus by EventDispatcher()
    private val onStatus by EventDispatcher()
    // Continua a instrução iniciada nas linhas anteriores: private val onPose by EventDispatcher()
    private val onPose by EventDispatcher()
    // Continua a instrução iniciada nas linhas anteriores: private val onRecording by EventDispatcher()
    private val onRecording by EventDispatcher()

    // Continua a instrução iniciada nas linhas anteriores: private val previewView = PreviewView(context).apply {
    private val previewView = PreviewView(context).apply {
        // Atribui o valor calculado a partir desta expressão: implementationMode = PreviewView.ImplementationMode.COMPATIBLE
        implementationMode = PreviewView.ImplementationMode.COMPATIBLE
        // Atribui o valor calculado a partir desta expressão: scaleType = PreviewView.ScaleType.FILL_CENTER
        scaleType = PreviewView.ScaleType.FILL_CENTER
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Continua a instrução iniciada nas linhas anteriores: private val mainHandler = Handler(Looper.getMainLooper())
    private val mainHandler = Handler(Looper.getMainLooper())
    // Continua a instrução iniciada nas linhas anteriores: private var startupTimeout: Runnable? = null
    private var startupTimeout: Runnable? = null
    // Continua a instrução iniciada nas linhas anteriores: private val overlayView = PoseOverlayView(context)
    private val overlayView = PoseOverlayView(context)
    // Continua a instrução iniciada nas linhas anteriores: private val cameraContainer = FrameLayout(context)
    private val cameraContainer = FrameLayout(context)
    // Continua a instrução iniciada nas linhas anteriores: private var cameraPosition = "front"
    private var cameraPosition = "front"
    // Continua a instrução iniciada nas linhas anteriores: private var cameraStarted = false
    private var cameraStarted = false
    // Continua a instrução iniciada nas linhas anteriores: private var cameraProvider: ProcessCameraProvider? = null
    private var cameraProvider: ProcessCameraProvider? = null
    // Continua a instrução iniciada nas linhas anteriores: private var preview: Preview? = null
    private var preview: Preview? = null
    // Continua a instrução iniciada nas linhas anteriores: private var analysis: ImageAnalysis? = null
    private var analysis: ImageAnalysis? = null
    // Continua a instrução iniciada nas linhas anteriores: private var videoCapture: VideoCapture<Recorder>? = null
    private var videoCapture: VideoCapture<Recorder>? = null
    // Continua a instrução iniciada nas linhas anteriores: private var recording: Recording? = null
    private var recording: Recording? = null
    // Continua a instrução iniciada nas linhas anteriores: private var recordingEnabled = false
    private var recordingEnabled = false
    // Continua a instrução iniciada nas linhas anteriores: private var analysisSession: AnalysisSession? = null
    private var analysisSession: AnalysisSession? = null
    // Continua a instrução iniciada nas linhas anteriores: private var session = 0
    private var session = 0
    // Continua a instrução iniciada nas linhas anteriores: private var lastStatusEventMs = 0L
    private var lastStatusEventMs = 0L
    // Continua a instrução iniciada nas linhas anteriores: private var lastPoseEventMs = 0L
    private var lastPoseEventMs = 0L

    // Continua a instrução iniciada nas linhas anteriores: private fun PosePoint.toEvent() = mapOf(
    private fun PosePoint.toEvent() = mapOf(
        // Continua a instrução iniciada nas linhas anteriores: "x" to x,
        "x" to x,
        // Continua a instrução iniciada nas linhas anteriores: "y" to y,
        "y" to y,
        // Continua a instrução iniciada nas linhas anteriores: "z" to z,
        "z" to z,
        // Continua a instrução iniciada nas linhas anteriores: "visibility" to visibility,
        "visibility" to visibility,
        // Continua a instrução iniciada nas linhas anteriores: "presence" to presence,
        "presence" to presence,
    // Fecha a estrutura aberta nas linhas anteriores.
    )

    // Continua a instrução iniciada nas linhas anteriores: init {
    init {
        // Continua a instrução iniciada nas linhas anteriores: cameraContainer.addView(previewView, FrameLayout.LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PA
        cameraContainer.addView(previewView, FrameLayout.LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
        // Continua a instrução iniciada nas linhas anteriores: cameraContainer.addView(overlayView, FrameLayout.LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PA
        cameraContainer.addView(overlayView, FrameLayout.LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
        // Continua a instrução iniciada nas linhas anteriores: addView(cameraContainer, LinearLayout.LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
        addView(cameraContainer, LinearLayout.LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: override fun onAttachedToWindow() {
    override fun onAttachedToWindow() {
        // Continua a instrução iniciada nas linhas anteriores: super.onAttachedToWindow()
        super.onAttachedToWindow()
        // Continua a instrução iniciada nas linhas anteriores: startWhenLaidOut()
        startWhenLaidOut()
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: override fun onSizeChanged(width: Int, height: Int, oldWidth: Int, oldHeight: Int) {
    override fun onSizeChanged(width: Int, height: Int, oldWidth: Int, oldHeight: Int) {
        // Continua a instrução iniciada nas linhas anteriores: super.onSizeChanged(width, height, oldWidth, oldHeight)
        super.onSizeChanged(width, height, oldWidth, oldHeight)
        // Continua a instrução iniciada nas linhas anteriores: startWhenLaidOut()
        startWhenLaidOut()
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: override fun onDetachedFromWindow() {
    override fun onDetachedFromWindow() {
        // Continua a instrução iniciada nas linhas anteriores: stopCamera()
        stopCamera()
        // Continua a instrução iniciada nas linhas anteriores: super.onDetachedFromWindow()
        super.onDetachedFromWindow()
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: fun setCameraPosition(position: String) {
    fun setCameraPosition(position: String) {
        // Controla este caminho condicional: if (position !in listOf("front", "back") || cameraPosition == position) return
        if (position !in listOf("front", "back") || cameraPosition == position) return
        // Atribui o valor calculado a partir desta expressão: cameraPosition = position
        cameraPosition = position
        // Continua a instrução iniciada nas linhas anteriores: overlayView.setPose(emptyList(), position == "front", 0, 0)
        overlayView.setPose(emptyList(), position == "front", 0, 0)
        // Controla este caminho condicional: if (isAttachedToWindow && width > 0 && height > 0) startCamera()
        if (isAttachedToWindow && width > 0 && height > 0) startCamera()
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: fun setSelectedPoints(points: List<Int>?) {
    fun setSelectedPoints(points: List<Int>?) {
        // Continua a instrução iniciada nas linhas anteriores: overlayView.setSelectedPoints(points?.toIntArray() ?: intArrayOf())
        overlayView.setSelectedPoints(points?.toIntArray() ?: intArrayOf())
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: fun setRecordingEnabled(enabled: Boolean) {
    fun setRecordingEnabled(enabled: Boolean) {
        // Controla este caminho condicional: if (recordingEnabled == enabled) return
        if (recordingEnabled == enabled) return
        // Atribui o valor calculado a partir desta expressão: recordingEnabled = enabled
        recordingEnabled = enabled
        // Controla este caminho condicional: if (enabled) startRecording() else recording?.stop()
        if (enabled) startRecording() else recording?.stop()
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: private fun startRecording() {
    private fun startRecording() {
        // Controla este caminho condicional: if (!recordingEnabled || recording != null) return
        if (!recordingEnabled || recording != null) return
        // Continua a instrução iniciada nas linhas anteriores: val capture = videoCapture ?: return
        val capture = videoCapture ?: return
        // Continua a instrução iniciada nas linhas anteriores: val directory = File(context.cacheDir, "mova-exercise-videos")
        val directory = File(context.cacheDir, "mova-exercise-videos")
        // Controla este caminho condicional: if (!directory.exists() && !directory.mkdirs()) {
        if (!directory.exists() && !directory.mkdirs()) {
            // Continua a instrução iniciada nas linhas anteriores: onRecording(mapOf("state" to "error", "message" to "Não foi possível preparar o armazenamento do vídeo."))
            onRecording(mapOf("state" to "error", "message" to "Não foi possível preparar o armazenamento do vídeo."))
            // Devolve o resultado desta função: return
            return
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Continua a instrução iniciada nas linhas anteriores: val file = File(directory, "${UUID.randomUUID()}.mp4")
        val file = File(directory, "${UUID.randomUUID()}.mp4")
        // Continua a instrução iniciada nas linhas anteriores: val recordingSession = session
        val recordingSession = session
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Continua a instrução iniciada nas linhas anteriores: val output = FileOutputOptions.Builder(file).build()
            val output = FileOutputOptions.Builder(file).build()
            // Atribui o valor calculado a partir desta expressão: recording = capture.output.prepareRecording(context, output)
            recording = capture.output.prepareRecording(context, output)
                // Continua a instrução iniciada nas linhas anteriores: .start(ContextCompat.getMainExecutor(context)) { event ->
                .start(ContextCompat.getMainExecutor(context)) { event ->
                    // Continua a instrução iniciada nas linhas anteriores: when (event) {
                    when (event) {
                        // Continua a instrução iniciada nas linhas anteriores: is VideoRecordEvent.Start -> {
                        is VideoRecordEvent.Start -> {
                            // Controla este caminho condicional: if (recordingSession == session) onRecording(mapOf("state" to "recording"))
                            if (recordingSession == session) onRecording(mapOf("state" to "recording"))
                        // Fecha a estrutura aberta nas linhas anteriores.
                        }
                        // Continua a instrução iniciada nas linhas anteriores: is VideoRecordEvent.Finalize -> {
                        is VideoRecordEvent.Finalize -> {
                            // Controla este caminho condicional: if (recordingSession == session) recording = null
                            if (recordingSession == session) recording = null
                            // Controla este caminho condicional: if (event.hasError()) {
                            if (event.hasError()) {
                                // Continua a instrução iniciada nas linhas anteriores: file.delete()
                                file.delete()
                                // Controla este caminho condicional: if (recordingSession == session) onRecording(mapOf(
                                if (recordingSession == session) onRecording(mapOf(
                                    // Continua a instrução iniciada nas linhas anteriores: "state" to "error",
                                    "state" to "error",
                                    // Continua a instrução iniciada nas linhas anteriores: "message" to (event.cause?.message ?: "Falha ao gravar o vídeo."),
                                    "message" to (event.cause?.message ?: "Falha ao gravar o vídeo."),
                                // Fecha a estrutura aberta nas linhas anteriores.
                                ))
                            // Continua a instrução iniciada nas linhas anteriores: } else if (recordingEnabled || recordingSession != session) {
                            } else if (recordingEnabled || recordingSession != session) {
                                // Câmera desligada ou trocada antes de concluir a execução.
                                // Continua a instrução iniciada nas linhas anteriores: file.delete()
                                file.delete()
                            // Continua a instrução iniciada nas linhas anteriores: } else {
                            } else {
                                // Continua a instrução iniciada nas linhas anteriores: onRecording(mapOf("state" to "finalized", "uri" to Uri.fromFile(file).toString()))
                                onRecording(mapOf("state" to "finalized", "uri" to Uri.fromFile(file).toString()))
                            // Fecha a estrutura aberta nas linhas anteriores.
                            }
                        // Fecha a estrutura aberta nas linhas anteriores.
                        }
                    // Fecha a estrutura aberta nas linhas anteriores.
                    }
                // Fecha a estrutura aberta nas linhas anteriores.
                }
        // Continua a instrução iniciada nas linhas anteriores: } catch (error: Exception) {
        } catch (error: Exception) {
            // Continua a instrução iniciada nas linhas anteriores: file.delete()
            file.delete()
            // Continua a instrução iniciada nas linhas anteriores: Log.e(TAG, "Falha ao iniciar gravação", error)
            Log.e(TAG, "Falha ao iniciar gravação", error)
            // Continua a instrução iniciada nas linhas anteriores: onRecording(mapOf("state" to "error", "message" to (error.message ?: "Falha ao gravar o vídeo.")))
            onRecording(mapOf("state" to "error", "message" to (error.message ?: "Falha ao gravar o vídeo.")))
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: private fun startWhenLaidOut() {
    private fun startWhenLaidOut() {
        // Controla este caminho condicional: if (isAttachedToWindow && width > 0 && height > 0 && !cameraStarted) {
        if (isAttachedToWindow && width > 0 && height > 0 && !cameraStarted) {
            // Continua a instrução iniciada nas linhas anteriores: startCamera()
            startCamera()
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: private fun startCamera() {
    private fun startCamera() {
        // Continua a instrução iniciada nas linhas anteriores: stopCamera()
        stopCamera()
        // Atribui o valor calculado a partir desta expressão: cameraStarted = true
        cameraStarted = true
        // Continua a instrução iniciada nas linhas anteriores: Log.d(TAG, "Iniciando câmera: view=${width}x${height}, preview=${previewView.width}x${previewView.height}")
        Log.d(TAG, "Iniciando câmera: view=${width}x${height}, preview=${previewView.width}x${previewView.height}")
        // Continua a instrução iniciada nas linhas anteriores: val activity = appContext.currentActivity
        val activity = appContext.currentActivity
        // Controla este caminho condicional: if (activity !is LifecycleOwner) {
        if (activity !is LifecycleOwner) {
            // Continua a instrução iniciada nas linhas anteriores: emitStatus("error", 0, "Não foi possível acessar o ciclo de vida da câmera.")
            emitStatus("error", 0, "Não foi possível acessar o ciclo de vida da câmera.")
            // Devolve o resultado desta função: return
            return
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Continua a instrução iniciada nas linhas anteriores: val currentSession = session
        val currentSession = session
        // Continua a instrução iniciada nas linhas anteriores: val newSession = AnalysisSession(Executors.newSingleThreadExecutor())
        val newSession = AnalysisSession(Executors.newSingleThreadExecutor())
        // Atribui o valor calculado a partir desta expressão: analysisSession = newSession
        analysisSession = newSession
        // Continua a instrução iniciada nas linhas anteriores: emitStatus("starting", 0)
        emitStatus("starting", 0)

        // Continua a instrução iniciada nas linhas anteriores: val timeout = Runnable {
        val timeout = Runnable {
            // Controla este caminho condicional: if (currentSession == session && !newSession.receivedFrame) {
            if (currentSession == session && !newSession.receivedFrame) {
                // Continua a instrução iniciada nas linhas anteriores: emitStatus("error", 0, "A câmera não enviou imagem. Tente novamente ou feche outros aplicativos que usam a câm
                emitStatus("error", 0, "A câmera não enviou imagem. Tente novamente ou feche outros aplicativos que usam a câmera.")
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Atribui o valor calculado a partir desta expressão: startupTimeout = timeout
        startupTimeout = timeout
        // Continua a instrução iniciada nas linhas anteriores: mainHandler.postDelayed(timeout, 15_000L)
        mainHandler.postDelayed(timeout, 15_000L)

        // Continua a instrução iniciada nas linhas anteriores: val future = try {
        val future = try {
            // Continua a instrução iniciada nas linhas anteriores: ProcessCameraProvider.getInstance(context)
            ProcessCameraProvider.getInstance(context)
        // Continua a instrução iniciada nas linhas anteriores: } catch (error: Exception) {
        } catch (error: Exception) {
            // Continua a instrução iniciada nas linhas anteriores: Log.e(TAG, "Falha ao obter o provedor da câmera", error)
            Log.e(TAG, "Falha ao obter o provedor da câmera", error)
            // Continua a instrução iniciada nas linhas anteriores: emitStatus("error", 0, error.message ?: "Falha ao acessar a câmera.")
            emitStatus("error", 0, error.message ?: "Falha ao acessar a câmera.")
            // Devolve o resultado desta função: return
            return
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Continua a instrução iniciada nas linhas anteriores: future.addListener({
        future.addListener({
            // Controla este caminho condicional: if (currentSession != session || !isAttachedToWindow) return@addListener
            if (currentSession != session || !isAttachedToWindow) return@addListener
            // Organiza o tratamento de erros neste trecho: try {
            try {
                // Continua a instrução iniciada nas linhas anteriores: val provider = future.get()
                val provider = future.get()
                // Atribui o valor calculado a partir desta expressão: cameraProvider = provider
                cameraProvider = provider
                // Continua a instrução iniciada nas linhas anteriores: val newPreview = Preview.Builder()
                val newPreview = Preview.Builder()
                    // Continua a instrução iniciada nas linhas anteriores: .setTargetResolution(Size(640, 480))
                    .setTargetResolution(Size(640, 480))
                    // Continua a instrução iniciada nas linhas anteriores: .build()
                    .build()
                // Continua a instrução iniciada nas linhas anteriores: newPreview.setSurfaceProvider(previewView.surfaceProvider)
                newPreview.setSurfaceProvider(previewView.surfaceProvider)

                // Continua a instrução iniciada nas linhas anteriores: val newAnalysis = ImageAnalysis.Builder()
                val newAnalysis = ImageAnalysis.Builder()
                    // Continua a instrução iniciada nas linhas anteriores: .setTargetResolution(Size(640, 480))
                    .setTargetResolution(Size(640, 480))
                    // Continua a instrução iniciada nas linhas anteriores: .setBackpressureStrategy(ImageAnalysis.STRATEGY_KEEP_ONLY_LATEST)
                    .setBackpressureStrategy(ImageAnalysis.STRATEGY_KEEP_ONLY_LATEST)
                    // Continua a instrução iniciada nas linhas anteriores: .build()
                    .build()
                // Continua a instrução iniciada nas linhas anteriores: newAnalysis.setAnalyzer(newSession.executor) { imageProxy ->
                newAnalysis.setAnalyzer(newSession.executor) { imageProxy ->
                    // Organiza o tratamento de erros neste trecho: try {
                    try {
                        // Controla este caminho condicional: if (currentSession != session || newSession.failed) return@setAnalyzer
                        if (currentSession != session || newSession.failed) return@setAnalyzer
                        // Continua a instrução iniciada nas linhas anteriores: val analysisStartedMs = SystemClock.uptimeMillis()
                        val analysisStartedMs = SystemClock.uptimeMillis()
                        // Controla este caminho condicional: if (newSession.lastAnalysisStartedMs > 0L
                        if (newSession.lastAnalysisStartedMs > 0L
                            // Continua a instrução iniciada nas linhas anteriores: && analysisStartedMs - newSession.lastAnalysisStartedMs < newSession.analysisIntervalMs
                            && analysisStartedMs - newSession.lastAnalysisStartedMs < newSession.analysisIntervalMs
                        // Continua a instrução iniciada nas linhas anteriores: ) return@setAnalyzer
                        ) return@setAnalyzer
                        // Atribui o valor calculado a partir desta expressão: newSession.lastAnalysisStartedMs = analysisStartedMs
                        newSession.lastAnalysisStartedMs = analysisStartedMs
                        // Controla este caminho condicional: if (!newSession.receivedFrame) {
                        if (!newSession.receivedFrame) {
                            // Atribui o valor calculado a partir desta expressão: newSession.receivedFrame = true
                            newSession.receivedFrame = true
                            // Continua a instrução iniciada nas linhas anteriores: post {
                            post {
                                // Controla este caminho condicional: if (currentSession == session) {
                                if (currentSession == session) {
                                    // Continua a instrução iniciada nas linhas anteriores: clearStartupTimeout()
                                    clearStartupTimeout()
                                    // Continua a instrução iniciada nas linhas anteriores: emitStatus("detecting", 0)
                                    emitStatus("detecting", 0)
                                // Fecha a estrutura aberta nas linhas anteriores.
                                }
                            // Fecha a estrutura aberta nas linhas anteriores.
                            }
                        // Fecha a estrutura aberta nas linhas anteriores.
                        }
                        // Controla este caminho condicional: if (newSession.detector == null) {
                        if (newSession.detector == null) {
                            // Atribui o valor calculado a partir desta expressão: newSession.detector = PoseLandmarkerHelper(context)
                            newSession.detector = PoseLandmarkerHelper(context)
                        // Fecha a estrutura aberta nas linhas anteriores.
                        }
                        // Continua a instrução iniciada nas linhas anteriores: val frame = newSession.detector!!.detect(imageProxy)
                        val frame = newSession.detector!!.detect(imageProxy)
                        // Continua a instrução iniciada nas linhas anteriores: val points = frame.points
                        val points = frame.points
                        // Continua a instrução iniciada nas linhas anteriores: val analysisMs = SystemClock.uptimeMillis() - analysisStartedMs
                        val analysisMs = SystemClock.uptimeMillis() - analysisStartedMs
                        // Leave headroom on slower phones instead of continuously saturating CPU.
                        // Continua a instrução iniciada nas linhas anteriores: val targetInterval = (analysisMs * 1.25).toLong().coerceIn(50L, 250L)
                        val targetInterval = (analysisMs * 1.25).toLong().coerceIn(50L, 250L)
                        // Atribui o valor calculado a partir desta expressão: newSession.analysisIntervalMs = (newSession.analysisIntervalMs * 0.8 + targetInterval * 0.2).toLong(
                        newSession.analysisIntervalMs = (newSession.analysisIntervalMs * 0.8 + targetInterval * 0.2).toLong()
                        // Controla este caminho condicional: if (newSession.lastFrameTimestampMs > 0L) {
                        if (newSession.lastFrameTimestampMs > 0L) {
                            // Continua a instrução iniciada nas linhas anteriores: val interval = (frame.timestampMs - newSession.lastFrameTimestampMs).toDouble()
                            val interval = (frame.timestampMs - newSession.lastFrameTimestampMs).toDouble()
                            // Atribui o valor calculado a partir desta expressão: newSession.averageFrameIntervalMs = if (newSession.averageFrameIntervalMs == 0.0) interval
                            newSession.averageFrameIntervalMs = if (newSession.averageFrameIntervalMs == 0.0) interval
                            // Controla este caminho condicional: else newSession.averageFrameIntervalMs * 0.8 + interval * 0.2
                            else newSession.averageFrameIntervalMs * 0.8 + interval * 0.2
                        // Fecha a estrutura aberta nas linhas anteriores.
                        }
                        // Atribui o valor calculado a partir desta expressão: newSession.lastFrameTimestampMs = frame.timestampMs
                        newSession.lastFrameTimestampMs = frame.timestampMs
                        // Continua a instrução iniciada nas linhas anteriores: val fps = if (newSession.averageFrameIntervalMs > 0.0) 1000.0 / newSession.averageFrameIntervalMs else 0.0
                        val fps = if (newSession.averageFrameIntervalMs > 0.0) 1000.0 / newSession.averageFrameIntervalMs else 0.0

                        // Continua a instrução iniciada nas linhas anteriores: post {
                        post {
                            // Controla este caminho condicional: if (currentSession != session || !isAttachedToWindow) return@post
                            if (currentSession != session || !isAttachedToWindow) return@post
                            // Continua a instrução iniciada nas linhas anteriores: overlayView.setPose(
                            overlayView.setPose(
                                // Continua a instrução iniciada nas linhas anteriores: points,
                                points,
                                // Atribui o valor calculado a partir desta expressão: cameraPosition == "front",
                                cameraPosition == "front",
                                // Continua a instrução iniciada nas linhas anteriores: frame.imageWidth,
                                frame.imageWidth,
                                // Continua a instrução iniciada nas linhas anteriores: frame.imageHeight,
                                frame.imageHeight,
                                // Continua a instrução iniciada nas linhas anteriores: frame.timestampMs,
                                frame.timestampMs,
                            // Fecha a estrutura aberta nas linhas anteriores.
                            )
                            // Continua a instrução iniciada nas linhas anteriores: val now = SystemClock.uptimeMillis()
                            val now = SystemClock.uptimeMillis()
                            // Controla este caminho condicional: if (now - lastPoseEventMs >= 45L) {
                            if (now - lastPoseEventMs >= 45L) {
                                // Atribui o valor calculado a partir desta expressão: lastPoseEventMs = now
                                lastPoseEventMs = now
                                // Continua a instrução iniciada nas linhas anteriores: val landmarks = points.map { it.toEvent() }
                                val landmarks = points.map { it.toEvent() }
                                // Continua a instrução iniciada nas linhas anteriores: onPose(buildMap {
                                onPose(buildMap {
                                    // Continua a instrução iniciada nas linhas anteriores: put("points", landmarks)
                                    put("points", landmarks)
                                    // Continua a instrução iniciada nas linhas anteriores: put("landmarks", landmarks)
                                    put("landmarks", landmarks)
                                    // Continua a instrução iniciada nas linhas anteriores: put("worldLandmarks", frame.worldLandmarks.map { it.toEvent() })
                                    put("worldLandmarks", frame.worldLandmarks.map { it.toEvent() })
                                    // Continua a instrução iniciada nas linhas anteriores: put("timestampMs", frame.timestampMs)
                                    put("timestampMs", frame.timestampMs)
                                    // Continua a instrução iniciada nas linhas anteriores: put("imageWidth", frame.imageWidth)
                                    put("imageWidth", frame.imageWidth)
                                    // Continua a instrução iniciada nas linhas anteriores: put("imageHeight", frame.imageHeight)
                                    put("imageHeight", frame.imageHeight)
                                    // Continua a instrução iniciada nas linhas anteriores: put("inferenceMs", frame.inferenceMs)
                                    put("inferenceMs", frame.inferenceMs)
                                    // Continua a instrução iniciada nas linhas anteriores: put("fps", fps)
                                    put("fps", fps)
                                    // Continua a instrução iniciada nas linhas anteriores: put("delegate", "cpu")
                                    put("delegate", "cpu")
                                    // Continua a instrução iniciada nas linhas anteriores: frame.brightness?.let { put("brightness", it) }
                                    frame.brightness?.let { put("brightness", it) }
                                // Fecha a estrutura aberta nas linhas anteriores.
                                })
                            // Fecha a estrutura aberta nas linhas anteriores.
                            }
                            // Controla este caminho condicional: if (now - lastStatusEventMs >= 250L) {
                            if (now - lastStatusEventMs >= 250L) {
                                // Atribui o valor calculado a partir desta expressão: lastStatusEventMs = now
                                lastStatusEventMs = now
                                // Continua a instrução iniciada nas linhas anteriores: emitStatus(if (points.isEmpty()) "searching" else "pose", points.size)
                                emitStatus(if (points.isEmpty()) "searching" else "pose", points.size)
                            // Fecha a estrutura aberta nas linhas anteriores.
                            }
                        // Fecha a estrutura aberta nas linhas anteriores.
                        }
                    // Continua a instrução iniciada nas linhas anteriores: } catch (error: Exception) {
                    } catch (error: Exception) {
                        // Atribui o valor calculado a partir desta expressão: newSession.failed = true
                        newSession.failed = true
                        // Continua a instrução iniciada nas linhas anteriores: Log.e(TAG, "Falha na análise de pose", error)
                        Log.e(TAG, "Falha na análise de pose", error)
                        // Continua a instrução iniciada nas linhas anteriores: post {
                        post {
                            // Controla este caminho condicional: if (currentSession == session) {
                            if (currentSession == session) {
                                // Continua a instrução iniciada nas linhas anteriores: emitStatus(
                                emitStatus(
                                    // Continua a instrução iniciada nas linhas anteriores: "error",
                                    "error",
                                    // Continua a instrução iniciada nas linhas anteriores: 0,
                                    0,
                                    // Continua a instrução iniciada nas linhas anteriores: error.message ?: "Falha na análise de pose.",
                                    error.message ?: "Falha na análise de pose.",
                                // Fecha a estrutura aberta nas linhas anteriores.
                                )
                            // Fecha a estrutura aberta nas linhas anteriores.
                            }
                        // Fecha a estrutura aberta nas linhas anteriores.
                        }
                    // Continua a instrução iniciada nas linhas anteriores: } finally {
                    } finally {
                        // Continua a instrução iniciada nas linhas anteriores: imageProxy.close()
                        imageProxy.close()
                    // Fecha a estrutura aberta nas linhas anteriores.
                    }
                // Fecha a estrutura aberta nas linhas anteriores.
                }

                // Continua a instrução iniciada nas linhas anteriores: val selector = if (cameraPosition == "front") {
                val selector = if (cameraPosition == "front") {
                    // Continua a instrução iniciada nas linhas anteriores: CameraSelector.DEFAULT_FRONT_CAMERA
                    CameraSelector.DEFAULT_FRONT_CAMERA
                // Continua a instrução iniciada nas linhas anteriores: } else {
                } else {
                    // Continua a instrução iniciada nas linhas anteriores: CameraSelector.DEFAULT_BACK_CAMERA
                    CameraSelector.DEFAULT_BACK_CAMERA
                // Fecha a estrutura aberta nas linhas anteriores.
                }
                // Atribui o valor calculado a partir desta expressão: preview = newPreview
                preview = newPreview
                // Atribui o valor calculado a partir desta expressão: analysis = newAnalysis
                analysis = newAnalysis
                // Continua a instrução iniciada nas linhas anteriores: val recorder = Recorder.Builder()
                val recorder = Recorder.Builder()
                    // Continua a instrução iniciada nas linhas anteriores: .setQualitySelector(QualitySelector.from(Quality.LOWEST))
                    .setQualitySelector(QualitySelector.from(Quality.LOWEST))
                    // Continua a instrução iniciada nas linhas anteriores: .build()
                    .build()
                // Continua a instrução iniciada nas linhas anteriores: val newVideoCapture = VideoCapture.withOutput(recorder)
                val newVideoCapture = VideoCapture.withOutput(recorder)
                // Atribui o valor calculado a partir desta expressão: videoCapture = newVideoCapture
                videoCapture = newVideoCapture
                // Continua a instrução iniciada nas linhas anteriores: val useCases = UseCaseGroup.Builder()
                val useCases = UseCaseGroup.Builder()
                    // Continua a instrução iniciada nas linhas anteriores: .addUseCase(newPreview)
                    .addUseCase(newPreview)
                    // Continua a instrução iniciada nas linhas anteriores: .addUseCase(newAnalysis)
                    .addUseCase(newAnalysis)
                    // Continua a instrução iniciada nas linhas anteriores: .addUseCase(newVideoCapture)
                    .addUseCase(newVideoCapture)
                // Continua a instrução iniciada nas linhas anteriores: previewView.viewPort?.let(useCases::setViewPort)
                previewView.viewPort?.let(useCases::setViewPort)
                // Continua a instrução iniciada nas linhas anteriores: provider.bindToLifecycle(activity, selector, useCases.build())
                provider.bindToLifecycle(activity, selector, useCases.build())
                // Continua a instrução iniciada nas linhas anteriores: startRecording()
                startRecording()
            // Continua a instrução iniciada nas linhas anteriores: } catch (error: Exception) {
            } catch (error: Exception) {
                // Continua a instrução iniciada nas linhas anteriores: Log.e(TAG, "Falha ao iniciar a câmera", error)
                Log.e(TAG, "Falha ao iniciar a câmera", error)
                // Continua a instrução iniciada nas linhas anteriores: clearStartupTimeout()
                clearStartupTimeout()
                // Continua a instrução iniciada nas linhas anteriores: emitStatus("error", 0, error.message ?: "Falha ao iniciar a câmera.")
                emitStatus("error", 0, error.message ?: "Falha ao iniciar a câmera.")
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Continua a instrução iniciada nas linhas anteriores: }, ContextCompat.getMainExecutor(context))
        }, ContextCompat.getMainExecutor(context))
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: private fun stopCamera() {
    private fun stopCamera() {
        // Continua a instrução iniciada nas linhas anteriores: session++
        session++
        // Atribui o valor calculado a partir desta expressão: cameraStarted = false
        cameraStarted = false
        // Continua a instrução iniciada nas linhas anteriores: recording?.stop()
        recording?.stop()
        // Atribui o valor calculado a partir desta expressão: recording = null
        recording = null
        // Continua a instrução iniciada nas linhas anteriores: clearStartupTimeout()
        clearStartupTimeout()
        // Atribui o valor calculado a partir desta expressão: lastPoseEventMs = 0L
        lastPoseEventMs = 0L
        // Atribui o valor calculado a partir desta expressão: lastStatusEventMs = 0L
        lastStatusEventMs = 0L
        // Continua a instrução iniciada nas linhas anteriores: analysis?.clearAnalyzer()
        analysis?.clearAnalyzer()
        // Continua a instrução iniciada nas linhas anteriores: listOfNotNull(preview, analysis, videoCapture).takeIf { it.isNotEmpty() }?.let { useCases ->
        listOfNotNull(preview, analysis, videoCapture).takeIf { it.isNotEmpty() }?.let { useCases ->
            // Continua a instrução iniciada nas linhas anteriores: cameraProvider?.unbind(*useCases.toTypedArray())
            cameraProvider?.unbind(*useCases.toTypedArray())
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Atribui o valor calculado a partir desta expressão: preview = null
        preview = null
        // Atribui o valor calculado a partir desta expressão: analysis = null
        analysis = null
        // Atribui o valor calculado a partir desta expressão: videoCapture = null
        videoCapture = null
        // Atribui o valor calculado a partir desta expressão: cameraProvider = null
        cameraProvider = null
        // Continua a instrução iniciada nas linhas anteriores: overlayView.setPose(emptyList(), cameraPosition == "front", 0, 0)
        overlayView.setPose(emptyList(), cameraPosition == "front", 0, 0)
        // Continua a instrução iniciada nas linhas anteriores: analysisSession?.let { oldSession ->
        analysisSession?.let { oldSession ->
            // Continua a instrução iniciada nas linhas anteriores: oldSession.executor.execute {
            oldSession.executor.execute {
                // Continua a instrução iniciada nas linhas anteriores: oldSession.detector?.close()
                oldSession.detector?.close()
                // Atribui o valor calculado a partir desta expressão: oldSession.detector = null
                oldSession.detector = null
            // Fecha a estrutura aberta nas linhas anteriores.
            }
            // Continua a instrução iniciada nas linhas anteriores: oldSession.executor.shutdown()
            oldSession.executor.shutdown()
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Atribui o valor calculado a partir desta expressão: analysisSession = null
        analysisSession = null
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: private fun clearStartupTimeout() {
    private fun clearStartupTimeout() {
        // Continua a instrução iniciada nas linhas anteriores: startupTimeout?.let(mainHandler::removeCallbacks)
        startupTimeout?.let(mainHandler::removeCallbacks)
        // Atribui o valor calculado a partir desta expressão: startupTimeout = null
        startupTimeout = null
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: private fun emitStatus(state: String, pointCount: Int, message: String? = null) {
    private fun emitStatus(state: String, pointCount: Int, message: String? = null) {
        // Continua a instrução iniciada nas linhas anteriores: onStatus(buildMap {
        onStatus(buildMap {
            // Continua a instrução iniciada nas linhas anteriores: put("state", state)
            put("state", state)
            // Continua a instrução iniciada nas linhas anteriores: put("pointCount", pointCount)
            put("pointCount", pointCount)
            // Controla este caminho condicional: if (message != null) put("message", message)
            if (message != null) put("message", message)
        // Fecha a estrutura aberta nas linhas anteriores.
        })
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
}
