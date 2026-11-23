import type { Position } from "../types/types";

type TileSpot = "free" | "wall" | "player" | "enemy";

enum TILES {
  "free",
  "wall",
  "player",
  "enemy",
}

type Tilemap = Record<TileSpot, TILES>;

export default class Mapa {
  static mapsize = 32;
  map: Tilemap[][] = [];
  constructor() {
    for (let i = 0; i < Mapa.mapsize; i++) {
      const row = new Array(Mapa.mapsize).fill(TILES.free);
      this.map.push(row);
    }
  }
  draw(): void {

  }
  update(): void {

  }
  isFree(position: Position): boolean {
    if (this.map ?? this.map[position.x][position.y] === TILES.free) return true;
    return false;
  }
}


