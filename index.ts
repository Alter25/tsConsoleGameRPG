import { HISTORIA } from "./gameConfigs/globalConfig";
import { type Tilemap } from "./Map/map";
import Base from "./Characters/base";
import { print } from "./inputs/IO";
import frame from "./Ui/Ui";
import startMenu from "./Menu/MenuOptions";
//esto sera un bucle que cumpla ciertas condiciones para seguir.
export const startedGame = false; // para mostrar el menu principal o no segun haya comenzado la partida.
const personajes: Base[] = [];
const mapas: Tilemap[] = [];
//Menu principal
startMenu();
