package expo.modules.movaposecamera

import android.content.Context
import android.graphics.Bitmap
import android.graphics.Matrix
import androidx.camera.core.ImageProxy
import com.google.mediapipe.framework.image.BitmapImageBuilder
import com.google.mediapipe.tasks.core.BaseOptions
import com.google.mediapipe.tasks.vision.core.RunningMode
import com.google.mediapipe.tasks.vision.poselandmarker.PoseLandmarker

data class PosePoint(
    val x: Float,
    val y: Float,
    val z: Float,
    val visibility: Float,
)

class PoseLandmarkerHelper(context: Context) {
    companion object {
        private const val MODEL_NAME = "pose_landmarker.task"
    }

    private val poseLandmarker = PoseLandmarker.createFromOptions(
        context,
        PoseLandmarker.PoseLandmarkerOptions.builder()
            .setBaseOptions(
                BaseOptions.builder()
                    .setModelAssetPath(MODEL_NAME)
                    .build(),
            )
            .setRunningMode(RunningMode.VIDEO)
            .setNumPoses(1)
            .setMinPoseDetectionConfidence(0.5f)
            .setMinPosePresenceConfidence(0.5f)
            .setMinTrackingConfidence(0.5f)
            .build(),
    )

    @Synchronized
    fun detect(imageProxy: ImageProxy): List<PosePoint> {
        val sourceBitmap = imageProxy.toBitmap()
        val rotationDegrees = imageProxy.imageInfo.rotationDegrees
        val uprightBitmap = if (rotationDegrees == 0) {
            sourceBitmap
        } else {
            Bitmap.createBitmap(
                sourceBitmap,
                0,
                0,
                sourceBitmap.width,
                sourceBitmap.height,
                Matrix().apply { postRotate(rotationDegrees.toFloat()) },
                true,
            ).also { sourceBitmap.recycle() }
        }
        val bitmap = if (uprightBitmap.config == Bitmap.Config.ARGB_8888) {
            uprightBitmap
        } else {
            uprightBitmap.copy(Bitmap.Config.ARGB_8888, false).also { uprightBitmap.recycle() }
        }

        return try {
            val mpImage = BitmapImageBuilder(bitmap).build()
            val timestampMs = imageProxy.imageInfo.timestamp / 1_000_000L
            val poses = poseLandmarker.detectForVideo(mpImage, timestampMs).landmarks()
            if (poses.isEmpty()) {
                emptyList()
            } else {
                poses[0].map { landmark ->
                    PosePoint(
                        x = landmark.x(),
                        y = landmark.y(),
                        z = landmark.z(),
                        visibility = landmark.visibility().orElse(0.0f),
                    )
                }
            }
        } finally {
            bitmap.recycle()
        }
    }

    fun close() {
        poseLandmarker.close()
    }
}
