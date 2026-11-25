import { MAXCHAR, FRAMECHAR } from "../gameConfigs/globalConfig";
export default function frame(text: string): string {
  const resultText = [];
  const tempText = text.split("");
  const tab = " ".repeat(2);
  resultText.push(FRAMECHAR.repeat(MAXCHAR + 6), "\n");
  resultText.push(FRAMECHAR, tab, " ".repeat(MAXCHAR), tab, FRAMECHAR, "\n");
  while (tempText.length > 0) {
    const rightMargin = MAXCHAR - tempText.length;
    resultText.push(FRAMECHAR, tab, tempText.splice(0, MAXCHAR).join(""), tempText.length < 1 ? " ".repeat(rightMargin) : "", tab, FRAMECHAR, "\n");
  }
  resultText.push(FRAMECHAR, tab, " ".repeat(MAXCHAR), tab, FRAMECHAR, "\n");
  resultText.push(FRAMECHAR.repeat(MAXCHAR + 6), "\n");
  return resultText.join("");
}
