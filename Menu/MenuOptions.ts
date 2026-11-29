import { welcome } from "../data/gameData";
import getSelectedOption from "./getSelectedOptions";
import { MENUCHOISE } from "../types/types";
import type { OptionsTypes } from "../types/types";
import Mapa from "../Map/map";
import { print } from "../inputs/IO";
const startOptions: OptionsTypes[] = ["nueva partida", "continuar partida", "ayuda", "salir"];
function newGame() {


}
function help() {

}

function notAnOption() { }
export let startActions: MENUCHOISE = {
  "nueva partida": newGame,
  "ayuda": help,
  "salir": undefined,
  "default": notAnOption,
}
//menu donde se muestran las opciones
//sera una funcion que recibe un array
//de opciones y retorna la opcion seleccionada
export default async function startMenu() {
  // update();
  print(welcome);
  startActions.salir = () => salir = !salir;
  const map = new Mapa();
  let salir = false;
  let justStarted = true;


  do {
    if (justStarted) {
      getSelectedOption(startOptions, startActions);
    }

  } while (!salir);
}
