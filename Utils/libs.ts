import type { OptionsTypes } from "../types/types";
export function isAnagram(firstWord: string, secondWord: string): boolean {
  const tmp = secondWord.toLowerCase().split("");
  let coincidence = 0;
  firstWord.toLowerCase().split("").forEach(letter => {
    if (tmp.includes(letter)) {
      const index = tmp.indexOf(letter);
      tmp.splice(index, 1);
      coincidence++;
    }
  })
  return coincidence >= firstWord.length - 1 && firstWord.length === secondWord.length;
}

export function isCoincident(word: string, list: OptionsTypes[]): OptionsTypes {
  for (let palabra of list) {
    if (isAnagram(word, palabra)) {
      return palabra;
    }
  }
  return "default";
}

export function innerText(text: string | Partial<OptionTypes>[], fw: number = 20) {
  const wordList = typeof text === "string" ? text.split(" ") : text; //separamos las palabras/opciones
  const tab = 4;//cantidad de espacios entre opciones (en caso de ser)
  let resultado: string = "";
  for (const word of wordList) {
    const len = word.length;
    console.log(len);
    if (resultado.length < fw) {
      resultado = resultado.concat(word + ". ".repeat(typeof text !== "string" ? tab : 0));
      console.log(resultado.length);
    } else {
      resultado.concat("\n");
    }
  }
  console.log(resultado);
  return resultado;
}
