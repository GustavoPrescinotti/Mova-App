package expo.modules.movaposecamera

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.os.SystemClock
import android.view.View
import kotlin.math.exp

class PoseOverlayView(context: Context) : View(context) {
    private var points: List<PosePoint> = emptyList()
    private var mirrored = false
    private var imageWidth = 0
    private var imageHeight = 0
    private var selectedPoints = intArrayOf()
    private var lastTimestampMs = 0L
    private val density = resources.displayMetrics.density

    private val pointPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = Color.rgb(0, 232, 143)
        style = Paint.Style.FILL
    }

    private val linePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = Color.rgb(0, 232, 143)
        strokeWidth = 2f * density
        style = Paint.Style.STROKE
    }

    private val selectedPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = Color.YELLOW
        strokeWidth = 2.5f * density
        style = Paint.Style.STROKE
    }

    private val connections = arrayOf(
        intArrayOf(11, 12), intArrayOf(11, 13), intArrayOf(13, 15),
        intArrayOf(12, 14), intArrayOf(14, 16), intArrayOf(11, 23),
        intArrayOf(12, 24), intArrayOf(23, 24), intArrayOf(23, 25),
        intArrayOf(25, 27), intArrayOf(27, 29), intArrayOf(29, 31),
        intArrayOf(24, 26), intArrayOf(26, 28), intArrayOf(28, 30),
        intArrayOf(30, 32),
    )

    fun setSelectedPoints(indices: IntArray) {
        selectedPoints = indices.filter { it in 0..32 }.distinct().toIntArray()
        invalidate()
    }

    fun setPose(newPoints: List<PosePoint>, mirror: Boolean, width: Int, height: Int, timestampMs: Long = SystemClock.uptimeMillis()) {
        val elapsedMs = timestampMs - lastTimestampMs
        val canSmooth = points.size == newPoints.size && mirrored == mirror
            && imageWidth == width && imageHeight == height && elapsedMs in 1L..200L
        // Display-only EMA; raw coordinates remain intact in the onPose event.
        // Poorly observed points are hidden instead of showing a frozen skeleton.
        points = if (canSmooth) newPoints.mapIndexed { index, point ->
            val previous = points[index]
            if (point.visibility < 0.6f || previous.visibility < 0.6f) point
            else {
                val timeConstantMs = 40.0 + (1.0 - point.visibility.coerceIn(0f, 1f)) * 70.0
                val alpha = (1.0 - exp(-elapsedMs / timeConstantMs)).toFloat()
                point.copy(
                    x = previous.x + alpha * (point.x - previous.x),
                    y = previous.y + alpha * (point.y - previous.y),
                    z = previous.z + alpha * (point.z - previous.z),
                )
            }
        } else newPoints
        mirrored = mirror
        imageWidth = width
        imageHeight = height
        lastTimestampMs = timestampMs
        invalidate()
    }

    private fun visible(point: PosePoint) = point.visibility >= 0.6f
        && point.x.isFinite() && point.y.isFinite()
        && point.x in 0f..1f && point.y in 0f..1f

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)
        if (points.size < 33 || imageWidth <= 0 || imageHeight <= 0) return

        val hasFocus = selectedPoints.size >= 2
        connections.forEach { connection ->
            val first = points[connection[0]]
            val second = points[connection[1]]
            if (visible(first) && visible(second)) {
                val focused = connection[0] in selectedPoints && connection[1] in selectedPoints
                linePaint.alpha = if (hasFocus && !focused) 85 else 235
                canvas.drawLine(convertX(first.x), convertY(first.y), convertX(second.x), convertY(second.y), linePaint)
            }
        }

        points.forEachIndexed { index, point ->
            if (visible(point) && (index >= 11 || index in selectedPoints)) {
                pointPaint.alpha = if (hasFocus && index !in selectedPoints) 100 else 255
                canvas.drawCircle(convertX(point.x), convertY(point.y), 3f * density, pointPaint)
            }
        }

        if (selectedPoints.size == 3 && selectedPoints.all { it in points.indices }) {
            val selected = selectedPoints.map { points[it] }
            if (selected.all(::visible)) {
                canvas.drawLine(convertX(selected[0].x), convertY(selected[0].y), convertX(selected[1].x), convertY(selected[1].y), selectedPaint)
                canvas.drawLine(convertX(selected[1].x), convertY(selected[1].y), convertX(selected[2].x), convertY(selected[2].y), selectedPaint)
                canvas.drawCircle(convertX(selected[1].x), convertY(selected[1].y), 6f * density, selectedPaint)
            }
        }
    }

    private fun convertX(normalizedX: Float): Float {
        val scale = maxOf(width.toFloat() / imageWidth, height.toFloat() / imageHeight)
        val scaledWidth = imageWidth * scale
        val cropX = (scaledWidth - width) / 2f
        val x = if (mirrored) 1f - normalizedX else normalizedX
        return x * scaledWidth - cropX
    }

    private fun convertY(normalizedY: Float): Float {
        val scale = maxOf(width.toFloat() / imageWidth, height.toFloat() / imageHeight)
        val scaledHeight = imageHeight * scale
        val cropY = (scaledHeight - height) / 2f
        return normalizedY * scaledHeight - cropY
    }
}
