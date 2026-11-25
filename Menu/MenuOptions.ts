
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
  print("que decision tomaras?:    ");
  const map = new Mapa();
  let action;
  let salir = false;

  const opciones = () => {
    print("");
    MENUOPTIONS.forEach((element: string, index: number) => print(`> [${index + 1}]: ${element}`));
    print("");
  }

  do {
    action = await readLine();
    action = String(action).toLowerCase().trim();
    opciones();

    switch (action) {
      case "1":
      case MenuChoise[1]?.toString().toLowerCase(): {
        ;
      } break;
      case "2":
      case MenuChoise[2]?.toString().toLowerCase(): {
        ;
      } break;
      case "3":
      case MenuChoise[3]?.toString().toLowerCase(): {
        map.draw();
      } break;
      case "4":
      case MenuChoise[4]?.toString().toLowerCase(): {
        ;
      } break;
      case "5":
      case MenuChoise[5]?.toString().toLowerCase(): {
        salir = true;
      } break;
      default: {
        print("No existe esa opcion!")
      }
    }
  } while (!salir);
}
