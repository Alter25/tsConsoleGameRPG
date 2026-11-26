import { statedGame } from "..";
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

  const opcionesIniciales = () => {
    let opList = "";
    MENUOPTIONS.forEach((element, index) => {
      opList = opList.concat(element);
      index > 3 && !opList.includes("\n") ? opList = opList.concat("\n") : opList = opList.concat("\t");
    })
    print(opList);
  }

  do {

    statedGame ?? opcionesIniciales();
    print("que decision tomaras?:    ");
    const action = (await readLine()).toLowerCase();
    switch (MENUOPTIONS.indexOf(action)) {
      case MenuChoise["continuar partida"]: {
        ;
      } break;
      case MenuChoise["mostrar mapa"]: {
        map.draw();
      }
    }
  } while (!salir);
}
