/**
 * Emberfall — Roguelike Deckbuilder (game logic entry)
 *
 * This is the TypeScript logic entry for the make.fun submission.
 * The playable single-file build is `index.html` (zero dependencies,
 * open it in any browser). The pure logic below mirrors the logic
 * embedded in index.html so it can be imported and unit-tested
 * outside the browser.
 */

export type CardType = "attack" | "skill" | "power";

export interface Card {
  name: string;
  type: CardType;
  cost: number;
  art: string;
  text: string;
  dmg?: number;
  hits?: number;
  block?: number;
  vuln?: number;
  poison?: number;
  draw?: number;
  energy?: number;
  strength?: number;
  dex?: number;
  heal?: number;
  execute?: boolean;
}

export interface EnemyDef {
  name: string;
  art: string;
  hp: number;
  atk: number;
}

export interface Enemy extends EnemyDef {
  maxHp: number;
  block: number;
  poison: number;
  vuln: number;
  strength: number;
  isElite: boolean;
  isBoss: boolean;
  turn: number;
  intent: { kind: "attack" | "defend" | "buff"; dmg?: number; label: string } | null;
}

/* ===== CORE LOGIC (pure helpers, unit-tested) ===== */

export function shuffle<T>(a: T[], rng: () => number = Math.random): T[] {
  const out = a.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function calcDamage(base: number, strength = 0, vulnerable = false): number {
  let d = base + strength;
  if (vulnerable) d = Math.floor(d * 1.5);
  return Math.max(0, d);
}

export function applyBlockDamage(
  hp: number,
  block: number,
  dmg: number,
): { hp: number; block: number; dealt: number } {
  const absorbed = Math.min(block, dmg);
  return {
    hp: Math.max(0, hp - (dmg - absorbed)),
    block: block - absorbed,
    dealt: dmg - absorbed,
  };
}

export function enemyHpForFloor(base: number, floor: number): number {
  return Math.round(base * (1 + (floor - 1) * 0.16));
}

export function rewardGold(floor: number, isElite: boolean, isBoss: boolean): number {
  return (isBoss ? 100 : isElite ? 45 : 18) + floor * 2;
}

/* ===== CARD POOL ===== */

export const CARDS: Record<string, Card> = {
  strike: { name: "Strike", type: "attack", cost: 1, art: "🗡️", text: "Deal 6 damage.", dmg: 6 },
  defend: { name: "Defend", type: "skill", cost: 1, art: "🛡️", text: "Gain 5 Block.", block: 5 },
  bash: { name: "Bash", type: "attack", cost: 2, art: "🔨", text: "Deal 8 damage. Apply 2 Vulnerable.", dmg: 8, vuln: 2 },
  quick: { name: "Quick Jab", type: "attack", cost: 0, art: "👊", text: "Deal 3 damage. Draw 1 card.", dmg: 3, draw: 1 },
  heavy: { name: "Heavy Blow", type: "attack", cost: 2, art: "🪓", text: "Deal 14 damage.", dmg: 14 },
  flurry: { name: "Flurry", type: "attack", cost: 1, art: "🌪️", text: "Deal 4 damage twice.", dmg: 4, hits: 2 },
  venom: { name: "Venom Dart", type: "attack", cost: 1, art: "☠️", text: "Deal 3 damage. Apply 4 Poison.", dmg: 3, poison: 4 },
  ironwall: { name: "Iron Wall", type: "skill", cost: 2, art: "🧱", text: "Gain 14 Block.", block: 14 },
  surge: { name: "Surge", type: "skill", cost: 0, art: "⚡", text: "Gain 1 Energy. Draw 1 card.", energy: 1, draw: 1 },
  focus: { name: "Battle Focus", type: "power", cost: 1, art: "🔥", text: "Gain 2 Strength.", strength: 2 },
  aegis: { name: "Aegis Form", type: "power", cost: 1, art: "✨", text: "Gain 2 Dexterity (Block cards +2).", dex: 2 },
  drain: { name: "Soul Drain", type: "attack", cost: 2, art: "🩸", text: "Deal 9 damage. Heal 4 HP.", dmg: 9, heal: 4 },
  execute: { name: "Execute", type: "attack", cost: 2, art: "💀", text: "Deal 10 damage. Double if enemy below half HP.", dmg: 10, execute: true },
  shrug: { name: "Shrug It Off", type: "skill", cost: 1, art: "💪", text: "Gain 8 Block. Draw 1 card.", block: 8, draw: 1 },
  adrenaline: { name: "Adrenaline", type: "skill", cost: 0, art: "💨", text: "Gain 2 Energy.", energy: 2 },
};

export const REWARD_POOL: string[] = [
  "quick", "heavy", "flurry", "venom", "ironwall", "surge", "focus",
  "aegis", "drain", "execute", "shrug", "adrenaline", "bash",
];

export const STARTER_DECK: string[] = [
  "strike", "strike", "strike", "strike", "strike",
  "defend", "defend", "defend", "defend", "bash",
];

export const ENEMIES: EnemyDef[] = [
  { name: "Ash Goblin", art: "👺", hp: 34, atk: 7 },
  { name: "Cave Brute", art: "👹", hp: 46, atk: 9 },
  { name: "Hex Witch", art: "🧙‍♀️", hp: 38, atk: 8 },
  { name: "Stone Golem", art: "🗿", hp: 62, atk: 10 },
  { name: "Thorn Dryad", art: "🌿", hp: 44, atk: 9 },
  { name: "Crypt Wraith", art: "👻", hp: 42, atk: 11 },
  { name: "Ember Imp", art: "😈", hp: 40, atk: 10 },
  { name: "Frost Revenant", art: "💀", hp: 52, atk: 11 },
];

export const ELITE: EnemyDef = { name: "Dread Ogre", art: "🧌", hp: 95, atk: 14 };
export const BOSS: EnemyDef = { name: "The Ember King", art: "👑", hp: 150, atk: 16 };

/* ===== RUN STATE ===== */

export interface Player {
  hp: number;
  maxHp: number;
  block: number;
  strength: number;
  dex: number;
  poison: number;
}

export interface RunState {
  floor: number;
  gold: number;
  player: Player;
  deck: string[];
  drawPile: string[];
  hand: string[];
  discard: string[];
  energy: number;
  enemy: Enemy | null;
  over: boolean;
}

export function pickEnemy(floor: number, rng: () => number = Math.random): Enemy {
  const base =
    floor === 10 ? BOSS : floor === 5 ? ELITE : ENEMIES[Math.floor(rng() * ENEMIES.length)];
  const hp = enemyHpForFloor(base.hp, floor);
  return {
    ...base,
    hp,
    maxHp: hp,
    atk: base.atk + Math.floor((floor - 1) / 2),
    block: 0,
    poison: 0,
    vuln: 0,
    strength: 0,
    isElite: floor === 5,
    isBoss: floor === 10,
    turn: 0,
    intent: null,
  };
}

export function rollIntent(enemy: Enemy, rng: () => number = Math.random): Enemy["intent"] {
  enemy.turn++;
  const r = rng();
  if (enemy.turn % 4 === 0) {
    enemy.intent = { kind: "buff", label: "Intent: Buffing itself" };
  } else if (r < 0.22) {
    enemy.intent = { kind: "defend", label: "Intent: Defending" };
  } else {
    const dmg = enemy.atk + enemy.strength + (rng() < 0.3 ? 3 : 0);
    enemy.intent = { kind: "attack", dmg, label: `Intent: Attack for ${dmg}` };
  }
  return enemy.intent;
}

export function newRun(rng: () => number = Math.random): RunState {
  const state: RunState = {
    floor: 1,
    gold: 0,
    player: { hp: 72, maxHp: 72, block: 0, strength: 0, dex: 0, poison: 0 },
    deck: STARTER_DECK.slice(),
    drawPile: [],
    hand: [],
    discard: [],
    energy: 3,
    enemy: null,
    over: false,
  };
  state.enemy = pickEnemy(state.floor, rng);
  state.drawPile = shuffle(state.deck, rng);
  return state;
}

/** Draw `n` cards, reshuffling the discard pile when the draw pile runs out. */
export function drawCards(state: RunState, n: number, rng: () => number = Math.random): string[] {
  const drawn: string[] = [];
  for (let i = 0; i < n; i++) {
    if (state.drawPile.length === 0) {
      if (state.discard.length === 0) break;
      state.drawPile = shuffle(state.discard, rng);
      state.discard = [];
    }
    const card = state.drawPile.pop()!;
    state.hand.push(card);
    drawn.push(card);
  }
  return drawn;
}

/** Three distinct reward choices from the reward pool. */
export function rollRewards(rng: () => number = Math.random): string[] {
  return shuffle(REWARD_POOL, rng).slice(0, 3);
}

export default { CARDS, ENEMIES, ELITE, BOSS, newRun, drawCards, rollRewards };
