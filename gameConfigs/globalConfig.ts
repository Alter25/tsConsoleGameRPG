export const MAXCHAR = 48;
export const FRAMECHAR = "%";
interface Mision {
  nivel: number;
  story?: string;
  description: string;
}
type Misions = Record<string, Mision>;
type OptionsTypes = "nueva partida" | "continuar partida" | "mostrar mapa" | "ayuda" | "salir";
export enum MenuChoise {
  "nueva partida",
  "continuar partida",
  "mostrar mapa",
  "ayuda",
  "salir"
}
export const MENUOPTIONS: OptionsTypes[] = ["nueva partida", "continuar partida", "mostrar mapa", "ayuda", "salir"];


export const MISIONES: Misions[] = [
  { "Busca tu nombre": { nivel: 1, story: "En tu pueblo, el nombre se les asigna a las personas a partir de los 12; antes de eso es un desperdicio pues pocos superan esa edad.", description: "Busca al sacerdote local para que te asigne tu nombre." } }
];

export const HISTORIA = `Eres una persona de a penas 12 primaveras, aun no tienes un nombre
y  mucho menos un centavo. 
Tu madre y tu unica hermana han muerto en la ultima plaga.
Tu padre te ha presentado a tu nueva madre y tu no la has aceptado.
Has discutido con tu padre y ahora te has quedado sin refugio.
Te han corrido de casa para que te busques la vida.
Procedes de un pueblo de solo 300 habitantes, en su mayoria campesinos, casi nadie sabe leer o escribir y tu tampoco,
pero eres bastante bueno para buscar pelea y lo que eso representa.`;
