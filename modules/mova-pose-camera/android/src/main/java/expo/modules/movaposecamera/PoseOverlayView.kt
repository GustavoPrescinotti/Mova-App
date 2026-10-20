package expo.modules.movaposecamera

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.view.View

class PoseOverlayView(context: Context) : View(context) {
    private var points: List<PosePoint> = emptyList()
    private var mirrored = false
    private var imageWidth = 0
    private var imageHeight = 0
    private var selectedPoints = intArrayOf()

    private val pointPaint = Paint().apply {
        color = Color.rgb(0, 232, 143)
        strokeWidth = 10f
        style = Paint.Style.FILL
        isAntiAlias = true
    }

    private val linePaint = Paint().apply {
        color = Color.rgb(0, 232, 143)
        strokeWidth = 6f
        style = Paint.Style.STROKE
        isAntiAlias = true
    }

    private val selectedPaint = Paint().apply {
        color = Color.YELLOW
        strokeWidth = 7f
        style = Paint.Style.STROKE
        isAntiAlias = true
    }

    private val connections = arrayOf(
        intArrayOf(11, 12),
        intArrayOf(11, 13),
        intArrayOf(13, 15),
        intArrayOf(12, 14),
        intArrayOf(14, 16),
        intArrayOf(11, 23),
        intArrayOf(12, 24),
        intArrayOf(23, 24),
        intArrayOf(23, 25),
        intArrayOf(25, 27),
        intArrayOf(27, 29),
        intArrayOf(29, 31),
        intArrayOf(24, 26),
        intArrayOf(26, 28),
        intArrayOf(28, 30),
        intArrayOf(30, 32),
    )

    fun setSelectedPoints(indices: IntArray) {
        selectedPoints = indices
        invalidate()
    }

    fun setPose(newPoints: List<PosePoint>, mirror: Boolean, width: Int, height: Int) {
        points = newPoints
        mirrored = mirror
        imageWidth = width
        imageHeight = height
        invalidate()
    }

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)
        if (points.size < 33 || imageWidth <= 0 || imageHeight <= 0) return

        connections.forEach { connection ->
            val first = points[connection[0]]
            val second = points[connection[1]]
            if (first.visibility >= 0.6f && second.visibility >= 0.6f) {
                canvas.drawLine(
                    convertX(first.x),
                    convertY(first.y),
                    convertX(second.x),
                    convertY(second.y),
                    linePaint,
                )
            }
        }

        points.forEach { point ->
            if (point.visibility >= 0.6f) {
                canvas.drawCircle(convertX(point.x), convertY(point.y), 8f, pointPaint)
            }
        }

        if (selectedPoints.size == 3 && selectedPoints.all { it in points.indices }) {
            val selected = selectedPoints.map { points[it] }
            if (selected.all { it.visibility >= 0.6f }) {
                canvas.drawLine(
                    convertX(selected[0].x),
                    convertY(selected[0].y),
                    convertX(selected[1].x),
                    convertY(selected[1].y),
                    selectedPaint,
                )
                canvas.drawLine(
                    convertX(selected[1].x),
                    convertY(selected[1].y),
                    convertX(selected[2].x),
                    convertY(selected[2].y),
                    selectedPaint,
                )
                canvas.drawCircle(
                    convertX(selected[1].x),
                    convertY(selected[1].y),
                    17f,
                    selectedPaint,
                )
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
