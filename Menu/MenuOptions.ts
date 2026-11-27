import getSelectedOption from "./getSelectedOptions";
import { isAnagram, itExist } from "../Utils/libs";
import { startedGame } from "..";
import Mapa from "../Map/map";
import { print, readLine } from "../inputs/IO";
import { MENUOPTIONS, MenuChoise } from "../gameConfigs/globalConfig";
export function newGame() {


}

//menu donde se muestran las opciones
//sera una funcion que recibe un array
//de opciones y retorna la opcion seleccionada
export default async function startMenu() {
  // update();
  const map = new Mapa();
  let salir = false;


  do {
  
    print("\t>:");
    const action = (await readLine()).toLowerCase();
    const selection = itExist(action, MENUOPTIONS);
    switch (selection) {
      case "nueva partida": {
        print("newgame");
      } break;
      case "continuar partida": {
        ;
      } break;
      case "mostrar mapa": {
        map.draw();
      } break;
      case "ayuda": {
        ;
      } break;
      case "salir": {
        salir = true;
      }
    }
  } while (!salir);
}
