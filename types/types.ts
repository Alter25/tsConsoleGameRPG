export type OtherOptions = "x";
export type OptionsTypes = "nueva partida" | "continuar partida" | "ayuda" | "salir" | "default";
export type MENUCHOISE = Partial<Record<OptionsTypes, () => void>>;
