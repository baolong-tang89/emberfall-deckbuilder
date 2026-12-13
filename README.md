# Emberfall — Roguelike Deckbuilder

A complete single-file roguelike deckbuilder. Open `index.html` in any browser — zero dependencies, no build step.

## How to play
- Each turn you have **3 Energy** and draw **5 cards**. Click a card (or press 1–9) to play it; press Enter / End Turn to finish.
- The enemy's **intent** is shown above its HP bar — plan your Block accordingly.
- Win a fight to earn gold and **choose 1 of 3 reward cards** (or skip) to grow your deck.
- Every 3rd floor you rest and heal. **Floor 5 is an Elite, Floor 10 is the boss: The Ember King.**

## Systems
- 15 cards: attacks, skills and powers — multi-hit, poison, vulnerable, strength, dexterity, energy gain, card draw, lifesteal and an execute finisher.
- Statuses: Block, Poison (ticks each turn), Vulnerable (+50% damage taken), Strength, Dexterity.
- Enemies scale in HP and attack as you climb; they attack, defend and buff themselves.
- Deck viewer, draw/discard piles, reshuffle, hand limit, keyboard controls, responsive layout for mobile.

## Repository structure
- `main.ts` — TypeScript game-logic entry (card pool, enemies, pure combat helpers, run state); mirrors the logic embedded in the playable build and can be imported/unit-tested outside the browser.
- `index.html` — playable single-file build, zero dependencies.
- `LICENSE` — MIT.
[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/baolong-tang89/emberfall-deckbuilder/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/baolong-tang89/emberfall-deckbuilder/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
