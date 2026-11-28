type Words = "Nueva partida" | "Continuar partida" | "Ayuda" | "Salir";
const wordList: Words[] = ["Nueva partida", "Ayuda"];
function isAnagram(firstWord: string, secondWord: string): boolean {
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

function isSame(word: string, list: Words[]) {
  for (let palabra of list) {
    if (isAnagram(word, palabra)) {
      return palabra;
    }
  }
}
