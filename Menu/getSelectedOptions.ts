import { readLine } from "../inputs/IO";
import { print } from "../inputs/IO";

export default async function getSelectedOption(optionList: string[], fn: (() => void)[]) {
  let opList = "";
  optionList.forEach((element, index) => {
    opList = opList.concat(element as string);
    index > 3 && !opList.includes("\n") ? opList = opList.concat("\n") : opList = opList.concat("\t");
  })
  print(opList);
  const selectedOption = await readLine();
  switch (selectedOption) {
    
  }
} 
