// Continua a instrução iniciada nas linhas anteriores: package expo.modules.movaposecamera
package expo.modules.movaposecamera

// Importa os módulos ou valores indicados: import android.net.Uri
import android.net.Uri
// Importa os módulos ou valores indicados: import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.Module
// Importa os módulos ou valores indicados: import expo.modules.kotlin.modules.ModuleDefinition
import expo.modules.kotlin.modules.ModuleDefinition
// Importa os módulos ou valores indicados: import java.io.File
import java.io.File

// Continua a instrução iniciada nas linhas anteriores: class MovaPoseCameraModule : Module() {
class MovaPoseCameraModule : Module() {
    // Continua a instrução iniciada nas linhas anteriores: override fun definition() = ModuleDefinition {
    override fun definition() = ModuleDefinition {
        // Continua a instrução iniciada nas linhas anteriores: Name("MovaPoseCamera")
        Name("MovaPoseCamera")

        // Continua a instrução iniciada nas linhas anteriores: AsyncFunction("deleteRecording") { uri: String ->
        AsyncFunction("deleteRecording") { uri: String ->
            // Continua a instrução iniciada nas linhas anteriores: val cacheDir = appContext.reactContext?.cacheDir ?: return@AsyncFunction false
            val cacheDir = appContext.reactContext?.cacheDir ?: return@AsyncFunction false
            // Continua a instrução iniciada nas linhas anteriores: val directory = File(cacheDir, "mova-exercise-videos").canonicalFile
            val directory = File(cacheDir, "mova-exercise-videos").canonicalFile
            // Continua a instrução iniciada nas linhas anteriores: val file = File(Uri.parse(uri).path ?: "").canonicalFile
            val file = File(Uri.parse(uri).path ?: "").canonicalFile
            // Atribui o valor calculado a partir desta expressão: file.parentFile == directory && file.extension == "mp4" && file.delete()
            file.parentFile == directory && file.extension == "mp4" && file.delete()
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Continua a instrução iniciada nas linhas anteriores: View(MovaPoseCameraView::class) {
        View(MovaPoseCameraView::class) {
            // Continua a instrução iniciada nas linhas anteriores: Events("onStatus", "onPose", "onRecording")
            Events("onStatus", "onPose", "onRecording")

            // Continua a instrução iniciada nas linhas anteriores: Prop("recordingEnabled") { view: MovaPoseCameraView, enabled: Boolean? ->
            Prop("recordingEnabled") { view: MovaPoseCameraView, enabled: Boolean? ->
                // Continua a instrução iniciada nas linhas anteriores: view.setRecordingEnabled(enabled == true)
                view.setRecordingEnabled(enabled == true)
            // Fecha a estrutura aberta nas linhas anteriores.
            }

            // Continua a instrução iniciada nas linhas anteriores: Prop("cameraPosition") { view: MovaPoseCameraView, position: String? ->
            Prop("cameraPosition") { view: MovaPoseCameraView, position: String? ->
                // Continua a instrução iniciada nas linhas anteriores: view.setCameraPosition(position ?: "front")
                view.setCameraPosition(position ?: "front")
            // Fecha a estrutura aberta nas linhas anteriores.
            }

            // Continua a instrução iniciada nas linhas anteriores: Prop("selectedPoints") { view: MovaPoseCameraView, points: List<Int>? ->
            Prop("selectedPoints") { view: MovaPoseCameraView, points: List<Int>? ->
                // Continua a instrução iniciada nas linhas anteriores: view.setSelectedPoints(points)
                view.setSelectedPoints(points)
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
}
