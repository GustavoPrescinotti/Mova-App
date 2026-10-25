// Continua a instrução iniciada nas linhas anteriores: package expo.modules.movaposecamera
package expo.modules.movaposecamera

// Importa os módulos ou valores indicados: import android.content.Context
import android.content.Context
// Importa os módulos ou valores indicados: import android.graphics.Bitmap
import android.graphics.Bitmap
// Importa os módulos ou valores indicados: import android.graphics.Canvas
import android.graphics.Canvas
// Importa os módulos ou valores indicados: import android.graphics.Matrix
import android.graphics.Matrix
// Importa os módulos ou valores indicados: import android.os.SystemClock
import android.os.SystemClock
// Importa os módulos ou valores indicados: import androidx.camera.core.ImageProxy
import androidx.camera.core.ImageProxy
// Importa os módulos ou valores indicados: import com.google.mediapipe.framework.image.BitmapImageBuilder
import com.google.mediapipe.framework.image.BitmapImageBuilder
// Importa os módulos ou valores indicados: import com.google.mediapipe.tasks.core.BaseOptions
import com.google.mediapipe.tasks.core.BaseOptions
// Importa os módulos ou valores indicados: import com.google.mediapipe.tasks.core.Delegate
import com.google.mediapipe.tasks.core.Delegate
// Importa os módulos ou valores indicados: import com.google.mediapipe.tasks.vision.core.RunningMode
import com.google.mediapipe.tasks.vision.core.RunningMode
// Importa os módulos ou valores indicados: import com.google.mediapipe.tasks.vision.poselandmarker.PoseLandmarker
import com.google.mediapipe.tasks.vision.poselandmarker.PoseLandmarker

// Continua a instrução iniciada nas linhas anteriores: data class PosePoint(
data class PosePoint(
    // Continua a instrução iniciada nas linhas anteriores: val x: Float,
    val x: Float,
    // Continua a instrução iniciada nas linhas anteriores: val y: Float,
    val y: Float,
    // Continua a instrução iniciada nas linhas anteriores: val z: Float,
    val z: Float,
    // Continua a instrução iniciada nas linhas anteriores: val visibility: Float,
    val visibility: Float,
    // Continua a instrução iniciada nas linhas anteriores: val presence: Float = 0f,
    val presence: Float = 0f,
// Fecha a estrutura aberta nas linhas anteriores.
)

// Continua a instrução iniciada nas linhas anteriores: data class PoseFrame(
data class PoseFrame(
    // Continua a instrução iniciada nas linhas anteriores: val points: List<PosePoint>,
    val points: List<PosePoint>,
    // Continua a instrução iniciada nas linhas anteriores: val worldLandmarks: List<PosePoint>,
    val worldLandmarks: List<PosePoint>,
    // Continua a instrução iniciada nas linhas anteriores: val timestampMs: Long,
    val timestampMs: Long,
    // Continua a instrução iniciada nas linhas anteriores: val imageWidth: Int,
    val imageWidth: Int,
    // Continua a instrução iniciada nas linhas anteriores: val imageHeight: Int,
    val imageHeight: Int,
    // Continua a instrução iniciada nas linhas anteriores: val inferenceMs: Double,
    val inferenceMs: Double,
    // Continua a instrução iniciada nas linhas anteriores: val brightness: Float?,
    val brightness: Float?,
// Fecha a estrutura aberta nas linhas anteriores.
)

// Continua a instrução iniciada nas linhas anteriores: class PoseLandmarkerHelper(context: Context) {
class PoseLandmarkerHelper(context: Context) {
    // Continua a instrução iniciada nas linhas anteriores: companion object {
    companion object {
        // Continua a instrução iniciada nas linhas anteriores: private const val MODEL_NAME = "pose_landmarker.task"
        private const val MODEL_NAME = "pose_landmarker.task"
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: private val poseLandmarker = PoseLandmarker.createFromOptions(
    private val poseLandmarker = PoseLandmarker.createFromOptions(
        // Continua a instrução iniciada nas linhas anteriores: context,
        context,
        // Continua a instrução iniciada nas linhas anteriores: PoseLandmarker.PoseLandmarkerOptions.builder()
        PoseLandmarker.PoseLandmarkerOptions.builder()
            // Continua a instrução iniciada nas linhas anteriores: .setBaseOptions(
            .setBaseOptions(
                // Continua a instrução iniciada nas linhas anteriores: BaseOptions.builder()
                BaseOptions.builder()
                    // Continua a instrução iniciada nas linhas anteriores: .setModelAssetPath(MODEL_NAME)
                    .setModelAssetPath(MODEL_NAME)
                    // CPU stays on this analysis executor throughout the detector lifecycle.
                    // Continua a instrução iniciada nas linhas anteriores: .setDelegate(Delegate.CPU)
                    .setDelegate(Delegate.CPU)
                    // Continua a instrução iniciada nas linhas anteriores: .build(),
                    .build(),
            // Fecha a estrutura aberta nas linhas anteriores.
            )
            // Continua a instrução iniciada nas linhas anteriores: .setRunningMode(RunningMode.VIDEO)
            .setRunningMode(RunningMode.VIDEO)
            // Continua a instrução iniciada nas linhas anteriores: .setNumPoses(1)
            .setNumPoses(1)
            // Continua a instrução iniciada nas linhas anteriores: .setMinPoseDetectionConfidence(0.5f)
            .setMinPoseDetectionConfidence(0.5f)
            // Continua a instrução iniciada nas linhas anteriores: .setMinPosePresenceConfidence(0.5f)
            .setMinPosePresenceConfidence(0.5f)
            // Continua a instrução iniciada nas linhas anteriores: .setMinTrackingConfidence(0.5f)
            .setMinTrackingConfidence(0.5f)
            // Continua a instrução iniciada nas linhas anteriores: .build(),
            .build(),
    // Fecha a estrutura aberta nas linhas anteriores.
    )

    // Continua a instrução iniciada nas linhas anteriores: private val rotationMatrix = Matrix()
    private val rotationMatrix = Matrix()
    // Continua a instrução iniciada nas linhas anteriores: private var lastTimestampMs = -1L
    private var lastTimestampMs = -1L

    // Continua a instrução iniciada nas linhas anteriores: @Synchronized
    @Synchronized
    // Continua a instrução iniciada nas linhas anteriores: fun detect(imageProxy: ImageProxy): PoseFrame {
    fun detect(imageProxy: ImageProxy): PoseFrame {
        // Continua a instrução iniciada nas linhas anteriores: val brightness = sampleBrightness(imageProxy)
        val brightness = sampleBrightness(imageProxy)
        // Continua a instrução iniciada nas linhas anteriores: val sourceBitmap = imageProxy.toBitmap()
        val sourceBitmap = imageProxy.toBitmap()
        // Continua a instrução iniciada nas linhas anteriores: val rotationDegrees = imageProxy.imageInfo.rotationDegrees
        val rotationDegrees = imageProxy.imageInfo.rotationDegrees
        // Continua a instrução iniciada nas linhas anteriores: val crop = imageProxy.cropRect
        val crop = imageProxy.cropRect
        // Continua a instrução iniciada nas linhas anteriores: val rotated = rotationDegrees == 90 || rotationDegrees == 270
        val rotated = rotationDegrees == 90 || rotationDegrees == 270
        // Continua a instrução iniciada nas linhas anteriores: val imageWidth = if (rotated) crop.height() else crop.width()
        val imageWidth = if (rotated) crop.height() else crop.width()
        // Continua a instrução iniciada nas linhas anteriores: val imageHeight = if (rotated) crop.width() else crop.height()
        val imageHeight = if (rotated) crop.width() else crop.height()
        // Continua a instrução iniciada nas linhas anteriores: val bitmap = Bitmap.createBitmap(imageWidth, imageHeight, Bitmap.Config.ARGB_8888)
        val bitmap = Bitmap.createBitmap(imageWidth, imageHeight, Bitmap.Config.ARGB_8888)

        // Devolve o resultado desta função: return try {
        return try {
            // The ViewPort crop is shared with the preview, so overlay and analyzed image match.
            // Continua a instrução iniciada nas linhas anteriores: rotationMatrix.setTranslate(-crop.left.toFloat(), -crop.top.toFloat())
            rotationMatrix.setTranslate(-crop.left.toFloat(), -crop.top.toFloat())
            // Continua a instrução iniciada nas linhas anteriores: rotationMatrix.postRotate(rotationDegrees.toFloat(), crop.width() / 2f, crop.height() / 2f)
            rotationMatrix.postRotate(rotationDegrees.toFloat(), crop.width() / 2f, crop.height() / 2f)
            // Continua a instrução iniciada nas linhas anteriores: rotationMatrix.postTranslate((imageWidth - crop.width()) / 2f, (imageHeight - crop.height()) / 2f)
            rotationMatrix.postTranslate((imageWidth - crop.width()) / 2f, (imageHeight - crop.height()) / 2f)
            // Continua a instrução iniciada nas linhas anteriores: Canvas(bitmap).drawBitmap(sourceBitmap, rotationMatrix, null)
            Canvas(bitmap).drawBitmap(sourceBitmap, rotationMatrix, null)
            // Continua a instrução iniciada nas linhas anteriores: val mpImage = BitmapImageBuilder(bitmap).build()
            val mpImage = BitmapImageBuilder(bitmap).build()
            // Camera timestamps are monotonic, but strict growth is required by MediaPipe.
            // Continua a instrução iniciada nas linhas anteriores: val timestampMs = maxOf(lastTimestampMs + 1L, imageProxy.imageInfo.timestamp / 1_000_000L)
            val timestampMs = maxOf(lastTimestampMs + 1L, imageProxy.imageInfo.timestamp / 1_000_000L)
            // Atribui o valor calculado a partir desta expressão: lastTimestampMs = timestampMs
            lastTimestampMs = timestampMs
            // Continua a instrução iniciada nas linhas anteriores: val startedNs = SystemClock.elapsedRealtimeNanos()
            val startedNs = SystemClock.elapsedRealtimeNanos()
            // Organiza o tratamento de erros neste trecho: try {
            try {
                // Continua a instrução iniciada nas linhas anteriores: val result = poseLandmarker.detectForVideo(mpImage, timestampMs)
                val result = poseLandmarker.detectForVideo(mpImage, timestampMs)
                // Continua a instrução iniciada nas linhas anteriores: val inferenceMs = (SystemClock.elapsedRealtimeNanos() - startedNs) / 1_000_000.0
                val inferenceMs = (SystemClock.elapsedRealtimeNanos() - startedNs) / 1_000_000.0
                // Continua a instrução iniciada nas linhas anteriores: val points = result.landmarks().firstOrNull()?.map { landmark ->
                val points = result.landmarks().firstOrNull()?.map { landmark ->
                    // Continua a instrução iniciada nas linhas anteriores: PosePoint(
                    PosePoint(
                        // Atribui o valor calculado a partir desta expressão: x = landmark.x(),
                        x = landmark.x(),
                        // Atribui o valor calculado a partir desta expressão: y = landmark.y(),
                        y = landmark.y(),
                        // Atribui o valor calculado a partir desta expressão: z = landmark.z(),
                        z = landmark.z(),
                        // Atribui o valor calculado a partir desta expressão: visibility = landmark.visibility().orElse(0.0f),
                        visibility = landmark.visibility().orElse(0.0f),
                        // Atribui o valor calculado a partir desta expressão: presence = landmark.presence().orElse(0.0f),
                        presence = landmark.presence().orElse(0.0f),
                    // Fecha a estrutura aberta nas linhas anteriores.
                    )
                // Continua a instrução iniciada nas linhas anteriores: } ?: emptyList()
                } ?: emptyList()
                // Continua a instrução iniciada nas linhas anteriores: val worldLandmarks = result.worldLandmarks().firstOrNull()?.mapIndexed { index, landmark ->
                val worldLandmarks = result.worldLandmarks().firstOrNull()?.mapIndexed { index, landmark ->
                    // Continua a instrução iniciada nas linhas anteriores: PosePoint(
                    PosePoint(
                        // Atribui o valor calculado a partir desta expressão: x = landmark.x(),
                        x = landmark.x(),
                        // Atribui o valor calculado a partir desta expressão: y = landmark.y(),
                        y = landmark.y(),
                        // Atribui o valor calculado a partir desta expressão: z = landmark.z(),
                        z = landmark.z(),
                        // These confidence values refer to the same detected joint.
                        // Atribui o valor calculado a partir desta expressão: visibility = landmark.visibility().orElse(points.getOrNull(index)?.visibility ?: 0f),
                        visibility = landmark.visibility().orElse(points.getOrNull(index)?.visibility ?: 0f),
                        // Atribui o valor calculado a partir desta expressão: presence = landmark.presence().orElse(points.getOrNull(index)?.presence ?: 0f),
                        presence = landmark.presence().orElse(points.getOrNull(index)?.presence ?: 0f),
                    // Fecha a estrutura aberta nas linhas anteriores.
                    )
                // Continua a instrução iniciada nas linhas anteriores: } ?: emptyList()
                } ?: emptyList()
                // Continua a instrução iniciada nas linhas anteriores: PoseFrame(points, worldLandmarks, timestampMs, imageWidth, imageHeight, inferenceMs, brightness)
                PoseFrame(points, worldLandmarks, timestampMs, imageWidth, imageHeight, inferenceMs, brightness)
            // Continua a instrução iniciada nas linhas anteriores: } finally {
            } finally {
                // MPImage owns and recycles its Bitmap. Never reuse it after close().
                // Continua a instrução iniciada nas linhas anteriores: mpImage.close()
                mpImage.close()
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: sourceBitmap.recycle()
            sourceBitmap.recycle()
            // Also release the buffer if creation or image conversion failed before MPImage took ownership.
            // Controla este caminho condicional: if (!bitmap.isRecycled) bitmap.recycle()
            if (!bitmap.isRecycled) bitmap.recycle()
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: private fun sampleBrightness(image: ImageProxy): Float? {
    private fun sampleBrightness(image: ImageProxy): Float? {
        // This is measured scene luma, not a confidence score or an exposure estimate.
        // Controla este caminho condicional: if (image.format != android.graphics.ImageFormat.YUV_420_888 || image.planes.isEmpty()) return null
        if (image.format != android.graphics.ImageFormat.YUV_420_888 || image.planes.isEmpty()) return null
        // Continua a instrução iniciada nas linhas anteriores: val plane = image.planes[0]
        val plane = image.planes[0]
        // Continua a instrução iniciada nas linhas anteriores: val buffer = plane.buffer.duplicate()
        val buffer = plane.buffer.duplicate()
        // Continua a instrução iniciada nas linhas anteriores: val crop = image.cropRect
        val crop = image.cropRect
        // Continua a instrução iniciada nas linhas anteriores: val stepX = maxOf(1, crop.width() / 16)
        val stepX = maxOf(1, crop.width() / 16)
        // Continua a instrução iniciada nas linhas anteriores: val stepY = maxOf(1, crop.height() / 16)
        val stepY = maxOf(1, crop.height() / 16)
        // Declara ou atualiza os dados usados por este trecho: var total = 0L
        var total = 0L
        // Declara ou atualiza os dados usados por este trecho: var count = 0
        var count = 0
        // Repete este bloco conforme a condição indicada: for (y in crop.top until crop.bottom step stepY) {
        for (y in crop.top until crop.bottom step stepY) {
            // Repete este bloco conforme a condição indicada: for (x in crop.left until crop.right step stepX) {
            for (x in crop.left until crop.right step stepX) {
                // Continua a instrução iniciada nas linhas anteriores: val offset = y * plane.rowStride + x * plane.pixelStride
                val offset = y * plane.rowStride + x * plane.pixelStride
                // Controla este caminho condicional: if (offset < buffer.limit()) {
                if (offset < buffer.limit()) {
                    // Atribui o valor calculado a partir desta expressão: total += buffer.get(offset).toInt() and 0xff
                    total += buffer.get(offset).toInt() and 0xff
                    // Continua a instrução iniciada nas linhas anteriores: count++
                    count++
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Devolve o resultado desta função: return if (count > 0) total.toFloat() / count / 255f else null
        return if (count > 0) total.toFloat() / count / 255f else null
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: @Synchronized
    @Synchronized
    // Continua a instrução iniciada nas linhas anteriores: fun close() {
    fun close() {
        // Continua a instrução iniciada nas linhas anteriores: poseLandmarker.close()
        poseLandmarker.close()
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
}
