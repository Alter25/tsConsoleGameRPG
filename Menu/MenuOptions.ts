import { welcome } from "../data/gameData";
import getSelectedOption from "./getSelectedOptions";
import type { MENUCHOISE, OptionsTypes } from "../types/types";
import Mapa from "../Map/map";
import { print } from "../inputs/IO";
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
  const startOptions: OptionsTypes[] = ["nueva partida", "continuar partida", "ayuda", "salir"];
  startActions.salir = () => salir = !salir;
  const map = new Mapa();
  let salir = false;
  let justStarted = true;

  do {
    if (justStarted) {
      print(welcome);
    }
    await getSelectedOption(startOptions, startActions);
  } while (!salir);
}






////
