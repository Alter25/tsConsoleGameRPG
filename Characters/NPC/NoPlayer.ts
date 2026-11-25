import Base from "../base";

export default class NPC extends Base {

  constructor(name: string, health: number = 100, mana: number = 100, ad: number = 20, def: number = 5, story: string, movesLeft: number = 4) {
    super(name, health, mana, ad, def, story, movesLeft);
    this.isAlive = true;
    this.name = name;
    this.health = health;
    this.mana = mana;
    this.ad = ad;
    this.def = def;
    this.story = story;
    this.lucky = Math.random() * 10;
    this.movesLeft = movesLeft;
  }
}
