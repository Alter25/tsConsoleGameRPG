import { print } from "../inputs/IO";
import type { OptionsTypes } from "../types/types";
import { isCoincident } from "../Utils/libs";
import frame from "../Ui/Ui";
import { readLine } from "../inputs/IO";
import type { MENUCHOISE } from "../types/types";
export default async function getSelectedOption(optionList: OptionsTypes[], fnList: MENUCHOISE) {
  let opList = "";
  optionList.forEach((element, index) => {
    opList = opList.concat(element as string);
    index > 3 && !opList.includes("\n") ? opList = opList.concat("\n") : opList = opList.concat("\t");
  })
  print(frame(opList, opList.length));
  const selectedOption = await readLine();
  fnList[isCoincident(selectedOption, optionList)]?.();
} 
