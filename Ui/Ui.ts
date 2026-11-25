import { MAXCHAR, FRAMECHAR } from "../gameConfigs/globalConfig";
export default function frame(text: string, maxchar: number = MAXCHAR): string {
  const resultText = [];
  const tempText = text.split("");
  const tab = " ".repeat(2);
  resultText.push(FRAMECHAR.repeat(maxchar + 6), "\n");
  resultText.push(FRAMECHAR, tab, " ".repeat(maxchar), tab, FRAMECHAR, "\n");
  while (tempText.length > 0) {
    const rightMargin = maxchar - tempText.length;
    resultText.push(FRAMECHAR, tab, tempText.splice(0, maxchar).join(""), tempText.length < 1 ? " ".repeat(rightMargin) : "", tab, FRAMECHAR, "\n");
  }
  resultText.push(FRAMECHAR, tab, " ".repeat(maxchar), tab, FRAMECHAR, "\n");
  resultText.push(FRAMECHAR.repeat(maxchar + 6), "\n");
  return resultText.join("");
}
