package expo.modules.movaposecamera

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class MovaPoseCameraModule : Module() {
    override fun definition() = ModuleDefinition {
        Name("MovaPoseCamera")

        View(MovaPoseCameraView::class) {
            Events("onStatus", "onPose")

            Prop("cameraPosition") { view: MovaPoseCameraView, position: String? ->
                view.setCameraPosition(position ?: "front")
            }

            Prop("selectedPoints") { view: MovaPoseCameraView, points: List<Int>? ->
                view.setSelectedPoints(points)
            }
        }
    }
}
