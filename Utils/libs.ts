import { OptionsTypes } from "../types/types";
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
