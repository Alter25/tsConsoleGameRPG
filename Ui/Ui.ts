import { MAXCHAR, FRAMECHAR } from "../gameConfigs/globalConfig";
//frame es una funcion que crea un marco usando un caracter elegido al momento en la funcion.
//
export default function frame(text: string, charLength: number = MAXCHAR): string {
  const resultText = [];//array vacio
  const tempText = text.split("");//dividimos y asignamos
  const tab = " ".repeat(2);//simulamos tabulacion
  resultText.push(FRAMECHAR.repeat(charLength + 6), "\n"); // la linea superior.
  resultText.push(FRAMECHAR, tab, " ".repeat(charLength), tab, FRAMECHAR, "\n"); //espacio superior
  while (tempText.length > 0) {
    const rightMargin = charLength - tempText.length;
    resultText.push(FRAMECHAR, tab, tempText.splice(0, charLength).join("")
      , tempText.length < 1 ? " ".repeat(rightMargin) : "", tab, FRAMECHAR, "\n");
  }
  resultText.push(FRAMECHAR, tab, " ".repeat(charLength), tab, FRAMECHAR, "\n"); // espacio inferior
  resultText.push(FRAMECHAR.repeat(charLength + 6), "\n");//linea inferior
  return resultText.join("");
}

function f(text: string, charLength: number) {
  //contar los caracters
  const words = text.length / text.split(" ").length;
  const resultado: string[][] = Array.from({ length:})
}
