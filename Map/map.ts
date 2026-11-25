import { print } from "../inputs/IO";
import type { Position } from "../Utils/Position.ts";

type TileSpot = "free" | "wall" | "player" | "enemy";

export enum TILES {
  Free = "□",
  Wall = "█",
}

export type Tilemap = Record<TileSpot, TILES>;

export default class Mapa {
  static mapsize = 32;
  map: Tilemap[][] = [];
  constructor() {
    for (let i = 0; i < Mapa.mapsize; i++) {
      const row = new Array(Mapa.mapsize).fill(TILES.Free);
      this.map.push(row);
    }
  }
  draw(): void {
    for (let i = 0; i < Mapa.mapsize; i++) {
      print(this.map[i]!.join("  "));
    }
  }
  update(): void {

  }
  isFree(position: Position): boolean {
    if (this.map ?? this.map[position.x][position.y] === TILES.Free) return true;
    return false;
  }
}


