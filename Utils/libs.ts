export const isAnagram = (words: string[]): boolean => {
  let [firstWord, secondWord] = words;
  let coincidence: number = 0;
  firstWord.split("").forEach((letra, index) => {
    if (secondWord.includes(letra)) {
      coincidence++;
      secondWord = secondWord.split("").splice(index).join("");
    }
  })
  if (coincidence === firstWord.length) {
    return true;
  }
  if (coincidence > firstWord.length - 2) {
    return true;
  }
  return false;
}
export function itExist(word: string, wordList: string[]) {
  const result = wordList.filter(w => isAnagram([word, w]));
  return result[0];
}
