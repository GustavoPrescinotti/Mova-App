package expo.modules.movaposecamera

import android.content.Context
import android.util.Log
import android.util.Size
import androidx.camera.core.CameraSelector
import androidx.camera.core.ImageAnalysis
import androidx.camera.core.Preview
import androidx.camera.lifecycle.ProcessCameraProvider
import androidx.camera.view.PreviewView
import androidx.core.content.ContextCompat
import androidx.lifecycle.LifecycleOwner
import expo.modules.kotlin.AppContext
import expo.modules.kotlin.viewevent.EventDispatcher
import expo.modules.kotlin.views.ExpoView
import java.util.concurrent.ExecutorService
import java.util.concurrent.Executors

class MovaPoseCameraView(
    context: Context,
    appContext: AppContext,
) : ExpoView(context, appContext) {
    companion object {
        private const val TAG = "MovaPose"
    }

    private class AnalysisSession(val executor: ExecutorService) {
        var detector: PoseLandmarkerHelper? = null
        var failed = false
    }

    private val onStatus by EventDispatcher()
    private val onPose by EventDispatcher()

    private val previewView = PreviewView(context).apply {
        implementationMode = PreviewView.ImplementationMode.PERFORMANCE
        scaleType = PreviewView.ScaleType.FILL_CENTER
    }
    private val overlayView = PoseOverlayView(context)
    private var cameraPosition = "front"
    private var cameraProvider: ProcessCameraProvider? = null
    private var preview: Preview? = null
    private var analysis: ImageAnalysis? = null
    private var analysisSession: AnalysisSession? = null
    private var session = 0
    private var lastStatusEventMs = 0L
    private var lastPoseEventMs = 0L

    init {
        addView(previewView, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
        addView(overlayView, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
    }

    override fun onAttachedToWindow() {
        super.onAttachedToWindow()
        startCamera()
    }

    override fun onLayout(changed: Boolean, left: Int, top: Int, right: Int, bottom: Int) {
        super.onLayout(changed, left, top, right, bottom)
        layoutCameraChildren()
    }

    override fun onDetachedFromWindow() {
        stopCamera()
        super.onDetachedFromWindow()
    }

    fun setCameraPosition(position: String) {
        if (position !in listOf("front", "back") || cameraPosition == position) return
        cameraPosition = position
        overlayView.setPose(emptyList(), position == "front", 0, 0)
        if (isAttachedToWindow) startCamera()
    }

    fun setSelectedPoints(points: List<Int>?) {
        overlayView.setSelectedPoints(points?.toIntArray() ?: intArrayOf())
    }

    private fun layoutCameraChildren() {
        if (width <= 0 || height <= 0) return
        val widthSpec = MeasureSpec.makeMeasureSpec(width, MeasureSpec.EXACTLY)
        val heightSpec = MeasureSpec.makeMeasureSpec(height, MeasureSpec.EXACTLY)
        previewView.measure(widthSpec, heightSpec)
        previewView.layout(0, 0, width, height)
        overlayView.measure(widthSpec, heightSpec)
        overlayView.layout(0, 0, width, height)
    }

    private fun startCamera() {
        stopCamera()
        val activity = appContext.currentActivity
        if (activity !is LifecycleOwner) {
            emitStatus("error", 0, "Não foi possível acessar o ciclo de vida da câmera.")
            return
        }

        val currentSession = session
        val newSession = AnalysisSession(Executors.newSingleThreadExecutor())
        analysisSession = newSession
        emitStatus("starting", 0)

        val future = ProcessCameraProvider.getInstance(context)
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
                        if (newSession.detector == null) {
                            newSession.detector = PoseLandmarkerHelper(context)
                        }
                        val points = newSession.detector!!.detect(imageProxy)
                        val rotation = imageProxy.imageInfo.rotationDegrees
                        val imageWidth = if (rotation == 90 || rotation == 270) {
                            imageProxy.height
                        } else {
                            imageProxy.width
                        }
                        val imageHeight = if (rotation == 90 || rotation == 270) {
                            imageProxy.width
                        } else {
                            imageProxy.height
                        }

                        post {
                            if (currentSession != session || !isAttachedToWindow) return@post
                            overlayView.setPose(
                                points,
                                cameraPosition == "front",
                                imageWidth,
                                imageHeight,
                            )
                            val now = android.os.SystemClock.uptimeMillis()
                            if (now - lastPoseEventMs >= 100L) {
                                lastPoseEventMs = now
                                onPose(mapOf(
                                    "points" to points.map { point ->
                                        mapOf(
                                            "x" to point.x,
                                            "y" to point.y,
                                            "visibility" to point.visibility,
                                        )
                                    },
                                ))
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
                provider.bindToLifecycle(activity, selector, newPreview, newAnalysis)
                previewView.previewStreamState.observe(activity) { state ->
                    if (currentSession == session && state == PreviewView.StreamState.STREAMING) {
                        emitStatus("searching", 0)
                    }
                }
            } catch (error: Exception) {
                Log.e(TAG, "Falha ao iniciar a câmera", error)
                emitStatus("error", 0, error.message ?: "Falha ao iniciar a câmera.")
            }
        }, ContextCompat.getMainExecutor(context))
    }

    private fun stopCamera() {
        session++
        lastPoseEventMs = 0L
        (appContext.currentActivity as? LifecycleOwner)?.let { owner ->
            previewView.previewStreamState.removeObservers(owner)
        }
        analysis?.clearAnalyzer()
        listOfNotNull(preview, analysis).takeIf { it.isNotEmpty() }?.let { useCases ->
            cameraProvider?.unbind(*useCases.toTypedArray())
        }
        preview = null
        analysis = null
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

    private fun emitStatus(state: String, pointCount: Int, message: String? = null) {
        onStatus(buildMap {
            put("state", state)
            put("pointCount", pointCount)
            if (message != null) put("message", message)
        })
    }
}
