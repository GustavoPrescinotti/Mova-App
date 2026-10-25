// Continua a instrução iniciada nas linhas anteriores: package expo.modules.movaposecamera
package expo.modules.movaposecamera

// Importa os módulos ou valores indicados: import android.content.Context
import android.content.Context
// Importa os módulos ou valores indicados: import android.graphics.Canvas
import android.graphics.Canvas
// Importa os módulos ou valores indicados: import android.graphics.Color
import android.graphics.Color
// Importa os módulos ou valores indicados: import android.graphics.Paint
import android.graphics.Paint
// Importa os módulos ou valores indicados: import android.os.SystemClock
import android.os.SystemClock
// Importa os módulos ou valores indicados: import android.view.View
import android.view.View
// Importa os módulos ou valores indicados: import kotlin.math.exp
import kotlin.math.exp

// Continua a instrução iniciada nas linhas anteriores: class PoseOverlayView(context: Context) : View(context) {
class PoseOverlayView(context: Context) : View(context) {
    // Continua a instrução iniciada nas linhas anteriores: private var points: List<PosePoint> = emptyList()
    private var points: List<PosePoint> = emptyList()
    // Continua a instrução iniciada nas linhas anteriores: private var mirrored = false
    private var mirrored = false
    // Continua a instrução iniciada nas linhas anteriores: private var imageWidth = 0
    private var imageWidth = 0
    // Continua a instrução iniciada nas linhas anteriores: private var imageHeight = 0
    private var imageHeight = 0
    // Continua a instrução iniciada nas linhas anteriores: private var selectedPoints = intArrayOf()
    private var selectedPoints = intArrayOf()
    // Continua a instrução iniciada nas linhas anteriores: private var lastTimestampMs = 0L
    private var lastTimestampMs = 0L
    // Continua a instrução iniciada nas linhas anteriores: private val density = resources.displayMetrics.density
    private val density = resources.displayMetrics.density

    // Continua a instrução iniciada nas linhas anteriores: private val pointPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
    private val pointPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        // Atribui o valor calculado a partir desta expressão: color = Color.rgb(0, 232, 143)
        color = Color.rgb(0, 232, 143)
        // Atribui o valor calculado a partir desta expressão: style = Paint.Style.FILL
        style = Paint.Style.FILL
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: private val linePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
    private val linePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        // Atribui o valor calculado a partir desta expressão: color = Color.rgb(0, 232, 143)
        color = Color.rgb(0, 232, 143)
        // Atribui o valor calculado a partir desta expressão: strokeWidth = 2f * density
        strokeWidth = 2f * density
        // Atribui o valor calculado a partir desta expressão: style = Paint.Style.STROKE
        style = Paint.Style.STROKE
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: private val selectedPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
    private val selectedPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        // Atribui o valor calculado a partir desta expressão: color = Color.YELLOW
        color = Color.YELLOW
        // Atribui o valor calculado a partir desta expressão: strokeWidth = 2.5f * density
        strokeWidth = 2.5f * density
        // Atribui o valor calculado a partir desta expressão: style = Paint.Style.STROKE
        style = Paint.Style.STROKE
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: private val connections = arrayOf(
    private val connections = arrayOf(
        // Continua a instrução iniciada nas linhas anteriores: intArrayOf(11, 12), intArrayOf(11, 13), intArrayOf(13, 15),
        intArrayOf(11, 12), intArrayOf(11, 13), intArrayOf(13, 15),
        // Continua a instrução iniciada nas linhas anteriores: intArrayOf(12, 14), intArrayOf(14, 16), intArrayOf(11, 23),
        intArrayOf(12, 14), intArrayOf(14, 16), intArrayOf(11, 23),
        // Continua a instrução iniciada nas linhas anteriores: intArrayOf(12, 24), intArrayOf(23, 24), intArrayOf(23, 25),
        intArrayOf(12, 24), intArrayOf(23, 24), intArrayOf(23, 25),
        // Continua a instrução iniciada nas linhas anteriores: intArrayOf(25, 27), intArrayOf(27, 29), intArrayOf(29, 31),
        intArrayOf(25, 27), intArrayOf(27, 29), intArrayOf(29, 31),
        // Continua a instrução iniciada nas linhas anteriores: intArrayOf(24, 26), intArrayOf(26, 28), intArrayOf(28, 30),
        intArrayOf(24, 26), intArrayOf(26, 28), intArrayOf(28, 30),
        // Continua a instrução iniciada nas linhas anteriores: intArrayOf(30, 32),
        intArrayOf(30, 32),
    // Fecha a estrutura aberta nas linhas anteriores.
    )

    // Continua a instrução iniciada nas linhas anteriores: fun setSelectedPoints(indices: IntArray) {
    fun setSelectedPoints(indices: IntArray) {
        // Atribui o valor calculado a partir desta expressão: selectedPoints = indices.filter { it in 0..32 }.distinct().toIntArray()
        selectedPoints = indices.filter { it in 0..32 }.distinct().toIntArray()
        // Continua a instrução iniciada nas linhas anteriores: invalidate()
        invalidate()
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: fun setPose(newPoints: List<PosePoint>, mirror: Boolean, width: Int, height: Int, timestampMs: Long = SystemCl
    fun setPose(newPoints: List<PosePoint>, mirror: Boolean, width: Int, height: Int, timestampMs: Long = SystemClock.uptimeMillis()) {
        // Continua a instrução iniciada nas linhas anteriores: val elapsedMs = timestampMs - lastTimestampMs
        val elapsedMs = timestampMs - lastTimestampMs
        // Continua a instrução iniciada nas linhas anteriores: val canSmooth = points.size == newPoints.size && mirrored == mirror
        val canSmooth = points.size == newPoints.size && mirrored == mirror
            // Continua a instrução iniciada nas linhas anteriores: && imageWidth == width && imageHeight == height && elapsedMs in 1L..200L
            && imageWidth == width && imageHeight == height && elapsedMs in 1L..200L
        // Display-only EMA; raw coordinates remain intact in the onPose event.
        // Poorly observed points are hidden instead of showing a frozen skeleton.
        // Atribui o valor calculado a partir desta expressão: points = if (canSmooth) newPoints.mapIndexed { index, point ->
        points = if (canSmooth) newPoints.mapIndexed { index, point ->
            // Continua a instrução iniciada nas linhas anteriores: val previous = points[index]
            val previous = points[index]
            // Controla este caminho condicional: if (point.visibility < 0.6f || previous.visibility < 0.6f) point
            if (point.visibility < 0.6f || previous.visibility < 0.6f) point
            // Controla este caminho condicional: else {
            else {
                // Continua a instrução iniciada nas linhas anteriores: val timeConstantMs = 40.0 + (1.0 - point.visibility.coerceIn(0f, 1f)) * 70.0
                val timeConstantMs = 40.0 + (1.0 - point.visibility.coerceIn(0f, 1f)) * 70.0
                // Continua a instrução iniciada nas linhas anteriores: val alpha = (1.0 - exp(-elapsedMs / timeConstantMs)).toFloat()
                val alpha = (1.0 - exp(-elapsedMs / timeConstantMs)).toFloat()
                // Continua a instrução iniciada nas linhas anteriores: point.copy(
                point.copy(
                    // Atribui o valor calculado a partir desta expressão: x = previous.x + alpha * (point.x - previous.x),
                    x = previous.x + alpha * (point.x - previous.x),
                    // Atribui o valor calculado a partir desta expressão: y = previous.y + alpha * (point.y - previous.y),
                    y = previous.y + alpha * (point.y - previous.y),
                    // Atribui o valor calculado a partir desta expressão: z = previous.z + alpha * (point.z - previous.z),
                    z = previous.z + alpha * (point.z - previous.z),
                // Fecha a estrutura aberta nas linhas anteriores.
                )
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Continua a instrução iniciada nas linhas anteriores: } else newPoints
        } else newPoints
        // Atribui o valor calculado a partir desta expressão: mirrored = mirror
        mirrored = mirror
        // Atribui o valor calculado a partir desta expressão: imageWidth = width
        imageWidth = width
        // Atribui o valor calculado a partir desta expressão: imageHeight = height
        imageHeight = height
        // Atribui o valor calculado a partir desta expressão: lastTimestampMs = timestampMs
        lastTimestampMs = timestampMs
        // Continua a instrução iniciada nas linhas anteriores: invalidate()
        invalidate()
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: private fun visible(point: PosePoint) = point.visibility >= 0.6f
    private fun visible(point: PosePoint) = point.visibility >= 0.6f
        // Continua a instrução iniciada nas linhas anteriores: && point.x.isFinite() && point.y.isFinite()
        && point.x.isFinite() && point.y.isFinite()
        // Continua a instrução iniciada nas linhas anteriores: && point.x in 0f..1f && point.y in 0f..1f
        && point.x in 0f..1f && point.y in 0f..1f

    // Continua a instrução iniciada nas linhas anteriores: override fun onDraw(canvas: Canvas) {
    override fun onDraw(canvas: Canvas) {
        // Continua a instrução iniciada nas linhas anteriores: super.onDraw(canvas)
        super.onDraw(canvas)
        // Controla este caminho condicional: if (points.size < 33 || imageWidth <= 0 || imageHeight <= 0) return
        if (points.size < 33 || imageWidth <= 0 || imageHeight <= 0) return

        // Continua a instrução iniciada nas linhas anteriores: val hasFocus = selectedPoints.size >= 2
        val hasFocus = selectedPoints.size >= 2
        // Continua a instrução iniciada nas linhas anteriores: connections.forEach { connection ->
        connections.forEach { connection ->
            // Continua a instrução iniciada nas linhas anteriores: val first = points[connection[0]]
            val first = points[connection[0]]
            // Continua a instrução iniciada nas linhas anteriores: val second = points[connection[1]]
            val second = points[connection[1]]
            // Controla este caminho condicional: if (visible(first) && visible(second)) {
            if (visible(first) && visible(second)) {
                // Continua a instrução iniciada nas linhas anteriores: val focused = connection[0] in selectedPoints && connection[1] in selectedPoints
                val focused = connection[0] in selectedPoints && connection[1] in selectedPoints
                // Atribui o valor calculado a partir desta expressão: linePaint.alpha = if (hasFocus && !focused) 85 else 235
                linePaint.alpha = if (hasFocus && !focused) 85 else 235
                // Continua a instrução iniciada nas linhas anteriores: canvas.drawLine(convertX(first.x), convertY(first.y), convertX(second.x), convertY(second.y), linePaint)
                canvas.drawLine(convertX(first.x), convertY(first.y), convertX(second.x), convertY(second.y), linePaint)
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Continua a instrução iniciada nas linhas anteriores: points.forEachIndexed { index, point ->
        points.forEachIndexed { index, point ->
            // Controla este caminho condicional: if (visible(point) && (index >= 11 || index in selectedPoints)) {
            if (visible(point) && (index >= 11 || index in selectedPoints)) {
                // Atribui o valor calculado a partir desta expressão: pointPaint.alpha = if (hasFocus && index !in selectedPoints) 100 else 255
                pointPaint.alpha = if (hasFocus && index !in selectedPoints) 100 else 255
                // Continua a instrução iniciada nas linhas anteriores: canvas.drawCircle(convertX(point.x), convertY(point.y), 3f * density, pointPaint)
                canvas.drawCircle(convertX(point.x), convertY(point.y), 3f * density, pointPaint)
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Controla este caminho condicional: if (selectedPoints.size == 3 && selectedPoints.all { it in points.indices }) {
        if (selectedPoints.size == 3 && selectedPoints.all { it in points.indices }) {
            // Continua a instrução iniciada nas linhas anteriores: val selected = selectedPoints.map { points[it] }
            val selected = selectedPoints.map { points[it] }
            // Controla este caminho condicional: if (selected.all(::visible)) {
            if (selected.all(::visible)) {
                // Continua a instrução iniciada nas linhas anteriores: canvas.drawLine(convertX(selected[0].x), convertY(selected[0].y), convertX(selected[1].x), convertY(selected[1
                canvas.drawLine(convertX(selected[0].x), convertY(selected[0].y), convertX(selected[1].x), convertY(selected[1].y), selectedPaint)
                // Continua a instrução iniciada nas linhas anteriores: canvas.drawLine(convertX(selected[1].x), convertY(selected[1].y), convertX(selected[2].x), convertY(selected[2
                canvas.drawLine(convertX(selected[1].x), convertY(selected[1].y), convertX(selected[2].x), convertY(selected[2].y), selectedPaint)
                // Continua a instrução iniciada nas linhas anteriores: canvas.drawCircle(convertX(selected[1].x), convertY(selected[1].y), 6f * density, selectedPaint)
                canvas.drawCircle(convertX(selected[1].x), convertY(selected[1].y), 6f * density, selectedPaint)
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: private fun convertX(normalizedX: Float): Float {
    private fun convertX(normalizedX: Float): Float {
        // Continua a instrução iniciada nas linhas anteriores: val scale = maxOf(width.toFloat() / imageWidth, height.toFloat() / imageHeight)
        val scale = maxOf(width.toFloat() / imageWidth, height.toFloat() / imageHeight)
        // Continua a instrução iniciada nas linhas anteriores: val scaledWidth = imageWidth * scale
        val scaledWidth = imageWidth * scale
        // Continua a instrução iniciada nas linhas anteriores: val cropX = (scaledWidth - width) / 2f
        val cropX = (scaledWidth - width) / 2f
        // Continua a instrução iniciada nas linhas anteriores: val x = if (mirrored) 1f - normalizedX else normalizedX
        val x = if (mirrored) 1f - normalizedX else normalizedX
        // Devolve o resultado desta função: return x * scaledWidth - cropX
        return x * scaledWidth - cropX
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: private fun convertY(normalizedY: Float): Float {
    private fun convertY(normalizedY: Float): Float {
        // Continua a instrução iniciada nas linhas anteriores: val scale = maxOf(width.toFloat() / imageWidth, height.toFloat() / imageHeight)
        val scale = maxOf(width.toFloat() / imageWidth, height.toFloat() / imageHeight)
        // Continua a instrução iniciada nas linhas anteriores: val scaledHeight = imageHeight * scale
        val scaledHeight = imageHeight * scale
        // Continua a instrução iniciada nas linhas anteriores: val cropY = (scaledHeight - height) / 2f
        val cropY = (scaledHeight - height) / 2f
        // Devolve o resultado desta função: return normalizedY * scaledHeight - cropY
        return normalizedY * scaledHeight - cropY
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
}
