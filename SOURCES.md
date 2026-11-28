# Data sources

| Data | Source | Notes |
|---|---|---|
| Quirks, diseases, Crimson Curse | [Darkest Dungeon Wiki: Quirks](https://darkestdungeon.wiki.gg/wiki/Quirks), [Disease](https://darkestdungeon.wiki.gg/wiki/Diseases), [Crimson Curse](https://darkestdungeon.wiki.gg/wiki/Crimson_Curse) (CC BY-SA), read Nov 2026 | Transcribed into `tools/quirks.tsv`. Effect text kept as on the wiki. |
| Curios | [Darkest Companion](https://github.com/ArnaudRinquin/darkest-companion) data (MIT, © Arnaud Rinquin), which was checked against [wiki.gg Curios](https://darkestdungeon.wiki.gg/wiki/Curios) in Nov 2026 | Raw files copied to `tools/source/`; the project's own wiki corrections are re-applied in `tools/port_curios.py`. Only data was copied, no code was run. |
| Base-region loadouts | @damp's community spreadsheet, via Darkest Companion | The spreadsheet has since changed slightly (e.g. long food 20→24); not applied yet. |
| Region tips | Darkest Companion (base regions: community; Courtyard/Farmstead: wiki.gg, gamepressure) | Translated. |
| Korean text | Unofficial translation for this page | May not match the official in-game Korean names. |

## Judgement calls (not game data)

- **★ 추천 잠금 / ✚ 우선 치료** on quirks: common community advice, not from the wiki.
- **▲/▼ outcome colors and ★ recommended item** on curios: keyword classifier + odds in `tools/build.py`/`app.js`.
- The wiki lists Tippler, Gambler, Love Interest etc. as *positive* treatment quirks; the Moonshine Barrel curio calls Tippler a negative quirk. Kept as the wiki has it, with a note.

## Known gaps

- Quest-only base curios (Reliquary, Corrupted Altar, etc.) are not listed.
- Some curio odds are flagged ⚠ on the page where the wiki itself is inconsistent.
