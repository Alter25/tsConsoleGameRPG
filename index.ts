import { HISTORIA } from "./gameConfigs/globalConfig";
import { type Tilemap } from "./Map/map";
import Base from "./Characters/base";
import { print } from "./inputs/IO";
import startMenu, { frame } from "./Menu/main";
//esto sera un bucle que cumpla ciertas condiciones para seguir.
const personajes: Base[] = [];
const mapas: Tilemap[] = [];
print(frame(HISTORIA));
startMenu();
