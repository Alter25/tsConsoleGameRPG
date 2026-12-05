/*
 function que acepta una lista
 divide la lista en palabras/opciones
 mide la cantidad de palabras/opciones en la lista
 mide la cantidad de caracteres de cada palabra para comparar con el limite
 Si la longitud actual de la suma de las longitudes individuales de las palabras/opciones en la lista Resultado
 mas la longitud de la palabra/opcion siguiente en la fila es menor que el limite, entonces esta ultima es agregada a la lista resultado.
 de lo contrario, se adjunta un salto de linea al final de la linea actual.
 se repite el proceso hasta haber terminado con todas las palabras/opciones.
 Al final todo se trata de agregar un salto de linea cuando la linea actual sobrepase el limite.
 */
type OptionTypes = "nuevo juego" | "continuar juego" | "ayuda" | "salir";
const options: string | Partial<OptionTypes>[] = ["nuevo juego", "continuar juego", "ayuda", "salir"];

function innerText(text: string | Partial<OptionTypes>[], fw: number = 20) {
  const wordList = typeof text === "string" ? text.split(" ") : text; //separamos las palabras/opciones
  const tab = 4;//cantidad de espacios entre opciones (en caso de ser)
  let resultado: string = "";
  for (const word of wordList) {
    const len = word.length;
    console.log(len);
    if (resultado.length < fw) {
      resultado = resultado.concat(word + ". ");
      console.log(resultado.length);
    } else {
      resultado.concat("\n");
    }
  }
  console.log(resultado);

  return resultado;

}
console.log(innerText(options, 40));

console.log("hola".split(" "))
