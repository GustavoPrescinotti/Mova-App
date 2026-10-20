package expo.modules.movaposecamera

import android.net.Uri
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import java.io.File

class MovaPoseCameraModule : Module() {
    override fun definition() = ModuleDefinition {
        Name("MovaPoseCamera")

        AsyncFunction("deleteRecording") { uri: String ->
            val cacheDir = appContext.reactContext?.cacheDir ?: return@AsyncFunction false
            val directory = File(cacheDir, "mova-exercise-videos").canonicalFile
            val file = File(Uri.parse(uri).path ?: "").canonicalFile
            file.parentFile == directory && file.extension == "mp4" && file.delete()
        }

        View(MovaPoseCameraView::class) {
            Events("onStatus", "onPose", "onRecording")

            Prop("recordingEnabled") { view: MovaPoseCameraView, enabled: Boolean? ->
                view.setRecordingEnabled(enabled == true)
            }

            Prop("cameraPosition") { view: MovaPoseCameraView, position: String? ->
                view.setCameraPosition(position ?: "front")
            }

            Prop("selectedPoints") { view: MovaPoseCameraView, points: List<Int>? ->
                view.setSelectedPoints(points)
            }
        }
    }
}
