# Data sources

| Data | Source | Notes |
|---|---|---|
| Quirks, diseases, Crimson Curse | [Darkest Dungeon Wiki: Quirks](https://darkestdungeon.wiki.gg/wiki/Quirks), [Disease](https://darkestdungeon.wiki.gg/wiki/Diseases), [Crimson Curse](https://darkestdungeon.wiki.gg/wiki/Crimson_Curse) (CC BY-SA), read Nov 2026 | Transcribed into `tools/quirks.tsv`. Effect text kept as on the wiki. |
| Curios | [Darkest Companion](https://github.com/ArnaudRinquin/darkest-companion) data (MIT, © Arnaud Rinquin), which was checked against [wiki.gg Curios](https://darkestdungeon.wiki.gg/wiki/Curios) in Nov 2026 | Maintained in `data/curios.json` (one entry per curio: items, outcomes, %, sources, `checked` date, `unsure` when sources disagree). Audited 2026-12-02: shared + Ruins against wiki.gg Curios; Warrens, Weald, Cove, Courtyard against [Gamepressure](https://www.gamepressure.com/darkestdungeon/warrens-1/z38362) (the wiki's later sections could not be read). Original Companion files kept in `tools/source/`. Only data was copied, no code was run. |
| Base-region loadouts | @damp's community spreadsheet, via Darkest Companion | Two sets: the classic (v1) numbers, and the spreadsheet's current values (long food 20→24 etc., listed in Darkest Companion's SOURCES.md) behind the 최신 시트 수량 toggle, in `tools/dlc_loadouts.py` `SHEET_NOW`. |
| Courtyard quest / Farmstead mode loadouts | Darkest Companion `src/data/loadouts.dlc.ts` (MIT), built from gamepressure, ludo.guide, wiki.gg and a Steam thread | Ported to `tools/dlc_loadouts.py` with Korean reasons. Each is labelled Community (a guide gives numbers) or Estimate (no guide gives counts). Quest names in Korean are unofficial. |
| Region tips | Darkest Companion (base regions: community; Courtyard/Farmstead: wiki.gg, gamepressure) | Translated. |
| Korean text | Unofficial translation for this page | May not match the official in-game Korean names. |

## Judgement calls (not game data)

- **Quirk advice** (`tools/quirk_advice.py`): ✚ treat ASAP / ◆ treat soon / ○ can ignore tiers, ★ lock-worthy, and the **Class picks** tab. Built from community guides, read Dec 2026, plus our own reasoning (marked `J` on the page):
  - GP: [gamepressure, Recommended positive and negative quirks](https://www.gamepressure.com/darkestdungeon/recommended-positive-and-negative-quirks/z08431) and [Negative quirks](https://www.gamepressure.com/darkestdungeon/negative/zf8430)
  - H: [High Ground Gaming, Best quirks for each class](https://www.highgroundgaming.com/darkest-dungeon-best-quirks-each-class/) (2023/24, covers DLC)
  - G: [Gamers Decide, Best quirks for every hero](https://gamersdecide.com/articles/darkest-dungeon-best-quirks-every-hero) (2019)
  - O: [GOG forum, "Quirks: my list of preferred ones"](https://gog.com/forum/darkest_dungeon/quirks_my_list_of_preferred_ones) (2018, before Color of Madness)
  - S: [Steam discussion, quirks to lock per class](https://steamcommunity.com/app/262060/discussions/0/2592234299554865534) (2017)
  - None of these lists class-specific negatives, so every "avoid" entry tagged `J` is reasoning from the class's skills.
- **▲/▼ outcome colors and ★ recommended item** on curios: keyword classifier + odds in `tools/build.py`/`app.js`.
- Town-activity quirks (God Fearing, Enlightened, Flagellant, Tippler, Gambler, Love Interest and their opposites) are all **negative**: the in-game character sheet shows them in the negative column, and gamepressure's negative list agrees. (An earlier version of this page had the first six as positive.)

- **Recruit score** (`app.js`, `tools/quirk_advice.py` RECRUIT): our own weighting on top of the quirk tiers and class picks above. "Core" skills per class are our judgement; Abomination and Musketeer have no skill list yet.

- **Shieldbreaker skill set** (Class picks): Steam discussions [Best way to build a Shieldbreaker](https://steamcommunity.com/app/262060/discussions/0/1500126447408301500), [Is Shieldbreaker OP?](https://steamcommunity.com/app/262060/discussions/0/1709564118768435060) (2017-18), skill list from [wiki.gg Shieldbreaker](https://darkestdungeon.wiki.gg/wiki/Shieldbreaker).
- **Duelist** (The Fire's Edge DLC, 2026): skills from [wiki.gg Duelist](https://darkestdungeon.wiki.gg/wiki/Duelist_(Darkest_Dungeon)), DLC info from [Shacknews](https://www.shacknews.com/article/150100/darkest-dungeon-the-fires-edge-dlc-announcement). Lock/avoid picks are our reasoning (J); no community guides yet. The Runaway is not added yet.

- **Positive lock tiers** (★★ must / ★ recommended / △ situational / ✗ not worth a lock, general and per class; `tools/quirk_advice.py` POS_TIER, CLASS_TIER), read Dec 2026:
  - T: [dera112's quirk tier sheet](https://docs.google.com/spreadsheets/d/1htY2nkPxlGWpc7ML0ePLfmjPT5AdrEhJi-UhYd1QVXo/edit)
  - ST: Steam discussions [1](https://steamcommunity.com/app/262060/discussions/0/135508489633793792), [2](https://steamcommunity.com/app/262060/discussions/0/4841941418356337919), [3](https://steamcommunity.com/app/262060/discussions/0/2592234299535800548), [4](https://steamcommunity.com/app/262060/discussions/0/135509823671531073) (2017-2022)
  - [gamepressure, Positive quirks](https://www.gamepressure.com/darkestdungeon/positive/z4842f), plus the H/G/O/S guides above.
  - Role-mismatch skips (melee-only quirks on ranged classes etc.) are generated in `tools/build.py`.

## Known gaps

- Quest-only curios: only Reliquary and Corrupted Altar are listed so far.
- Farmstead and special curios are not re-checked yet (Gamepressure gives no odds for Farmstead).
- Some curio odds are flagged ⚠ on the page where the wiki itself is inconsistent.
- Runaway class picks (The Fire's Edge, 2026-12-02): darkestdungeon.wiki.gg "Runaway (Darkest Dungeon)" and its /Strategy page (skill order, speed quirks, partners); 9Puz Fire's Edge Runaway guide (2026-08-19) for cross-checks.
- Town events tab (2026-12-02): darkestdungeon.fandom.com Town Events (wiki.gg page unreachable), wiki.gg Courtyard for Burn the Hives.

## Quests tab (2026-12-02)
Fixed/recurring quests and rewards (`#tab=quests`): darkestdungeon.wiki.gg pages Expeditions, Choosing a quest, Bosses (Darkest Dungeon), Trinkets (Darkest Dungeon) (Trophies, Trinket Sets), Courtyard and its quest pages, Farmstead, Comet Shard, Darkest Dungeon (location), Wolves at the Door, The Shrieker, Blueprint, Game Modes, The Fire's Edge, Districts. Read through the wiki API on 2026-12-02. "Boss quest stays until killed" is an inference, marked in the page.

## Trinkets (2026-12-03)
- `data/trinkets.json`: all 323 DD1 trinkets (generic, hero, Crimson Court, sets, Color of Madness, Fire's Edge, ancestral, trophies, enemy, Shrieker, special) copied from the rendered tables of https://darkestdungeon.wiki.gg/wiki/Trinkets_(Darkest_Dungeon) (CC BY-SA). Effects kept in English as in game.
- `data/my-trinkets.json`: the 2026 Dec playthrough trinket inventory (from the playthrough state record). `tools/build.py` fails if a name there isn't in trinkets.json.

## Official Korean names (2026-12-09)
`data/official-names.json`: Korean ↔ English names paired from the game's own localization files (koreana/english .loc2 for the base game, Crimson Court, Color of Madness, Shieldbreaker, Butcher's Circus and rd), matched by string-ID hash. All `ko` names on the site follow this file. Includes The Fire's Edge (rd) and the Duelist/Runaway feature files.

## Butcher's Circus tab (2026-12-22)
`#tab=arena`, data in `tools/circus.py` (18 heroes, 126 skills, all Ringmaster trinkets), copied into `data.js` by `tools/build.py`.
- Numbers: darkestdungeon.wiki.gg "Butcher's Circus", each "<Hero>/Butcher's Circus" page and "Trinkets (Darkest Dungeon)/Butcher's Circus" (CC BY-SA). Skill ranks are images there, so the page leaves them out.
- Korean names and the in-game explanations of ranks, prestige and the timer: the game's own localization files.
- Bots, practice, duels by lobby ID, seasons: official Steam posts of Jul-Aug 2020. They replace the wiki's older "no bots yet" text.
- Teams, trinket picks, achievements: the Steam guides and discussions linked on the page (2020-2025), namu wiki for counters.
- Not confirmed: whether seasons still run, how many people still play, the size of the town event's stress relief.
