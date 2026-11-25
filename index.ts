import { HISTORIA } from "./gameConfigs/globalConfig";
import { type Tilemap } from "./Map/map";
import Base from "./Characters/base";
import { print } from "./inputs/IO";
import frame from "./Ui/Ui";
import startMenu from "./Menu/MenuOptions";
//esto sera un bucle que cumpla ciertas condiciones para seguir.
const personajes: Base[] = [];
const mapas: Tilemap[] = [];
print(frame(HISTORIA));
startMenu();
