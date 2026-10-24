package expo.modules.movaposecamera

import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Matrix
import android.os.SystemClock
import androidx.camera.core.ImageProxy
import com.google.mediapipe.framework.image.BitmapImageBuilder
import com.google.mediapipe.tasks.core.BaseOptions
import com.google.mediapipe.tasks.core.Delegate
import com.google.mediapipe.tasks.vision.core.RunningMode
import com.google.mediapipe.tasks.vision.poselandmarker.PoseLandmarker

data class PosePoint(
    val x: Float,
    val y: Float,
    val z: Float,
    val visibility: Float,
    val presence: Float = 0f,
)

data class PoseFrame(
    val points: List<PosePoint>,
    val worldLandmarks: List<PosePoint>,
    val timestampMs: Long,
    val imageWidth: Int,
    val imageHeight: Int,
    val inferenceMs: Double,
    val brightness: Float?,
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
                    // CPU stays on this analysis executor throughout the detector lifecycle.
                    .setDelegate(Delegate.CPU)
                    .build(),
            )
            .setRunningMode(RunningMode.VIDEO)
            .setNumPoses(1)
            .setMinPoseDetectionConfidence(0.5f)
            .setMinPosePresenceConfidence(0.5f)
            .setMinTrackingConfidence(0.5f)
            .build(),
    )

    private val rotationMatrix = Matrix()
    private var lastTimestampMs = -1L

    @Synchronized
    fun detect(imageProxy: ImageProxy): PoseFrame {
        val brightness = sampleBrightness(imageProxy)
        val sourceBitmap = imageProxy.toBitmap()
        val rotationDegrees = imageProxy.imageInfo.rotationDegrees
        val crop = imageProxy.cropRect
        val rotated = rotationDegrees == 90 || rotationDegrees == 270
        val imageWidth = if (rotated) crop.height() else crop.width()
        val imageHeight = if (rotated) crop.width() else crop.height()
        val bitmap = Bitmap.createBitmap(imageWidth, imageHeight, Bitmap.Config.ARGB_8888)

        return try {
            // The ViewPort crop is shared with the preview, so overlay and analyzed image match.
            rotationMatrix.setTranslate(-crop.left.toFloat(), -crop.top.toFloat())
            rotationMatrix.postRotate(rotationDegrees.toFloat(), crop.width() / 2f, crop.height() / 2f)
            rotationMatrix.postTranslate((imageWidth - crop.width()) / 2f, (imageHeight - crop.height()) / 2f)
            Canvas(bitmap).drawBitmap(sourceBitmap, rotationMatrix, null)
            val mpImage = BitmapImageBuilder(bitmap).build()
            // Camera timestamps are monotonic, but strict growth is required by MediaPipe.
            val timestampMs = maxOf(lastTimestampMs + 1L, imageProxy.imageInfo.timestamp / 1_000_000L)
            lastTimestampMs = timestampMs
            val startedNs = SystemClock.elapsedRealtimeNanos()
            try {
                val result = poseLandmarker.detectForVideo(mpImage, timestampMs)
                val inferenceMs = (SystemClock.elapsedRealtimeNanos() - startedNs) / 1_000_000.0
                val points = result.landmarks().firstOrNull()?.map { landmark ->
                    PosePoint(
                        x = landmark.x(),
                        y = landmark.y(),
                        z = landmark.z(),
                        visibility = landmark.visibility().orElse(0.0f),
                        presence = landmark.presence().orElse(0.0f),
                    )
                } ?: emptyList()
                val worldLandmarks = result.worldLandmarks().firstOrNull()?.mapIndexed { index, landmark ->
                    PosePoint(
                        x = landmark.x(),
                        y = landmark.y(),
                        z = landmark.z(),
                        // These confidence values refer to the same detected joint.
                        visibility = landmark.visibility().orElse(points.getOrNull(index)?.visibility ?: 0f),
                        presence = landmark.presence().orElse(points.getOrNull(index)?.presence ?: 0f),
                    )
                } ?: emptyList()
                PoseFrame(points, worldLandmarks, timestampMs, imageWidth, imageHeight, inferenceMs, brightness)
            } finally {
                // MPImage owns and recycles its Bitmap. Never reuse it after close().
                mpImage.close()
            }
        } finally {
            sourceBitmap.recycle()
            // Also release the buffer if creation or image conversion failed before MPImage took ownership.
            if (!bitmap.isRecycled) bitmap.recycle()
        }
    }

    private fun sampleBrightness(image: ImageProxy): Float? {
        // This is measured scene luma, not a confidence score or an exposure estimate.
        if (image.format != android.graphics.ImageFormat.YUV_420_888 || image.planes.isEmpty()) return null
        val plane = image.planes[0]
        val buffer = plane.buffer.duplicate()
        val crop = image.cropRect
        val stepX = maxOf(1, crop.width() / 16)
        val stepY = maxOf(1, crop.height() / 16)
        var total = 0L
        var count = 0
        for (y in crop.top until crop.bottom step stepY) {
            for (x in crop.left until crop.right step stepX) {
                val offset = y * plane.rowStride + x * plane.pixelStride
                if (offset < buffer.limit()) {
                    total += buffer.get(offset).toInt() and 0xff
                    count++
                }
            }
        }
        return if (count > 0) total.toFloat() / count / 255f else null
    }

    @Synchronized
    fun close() {
        poseLandmarker.close()
    }
}
