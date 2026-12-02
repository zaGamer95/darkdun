# DD1 Expedition Notes · 다키스트 던전 1 도우미

Darkest Dungeon **1** helper page, English names first with Korean alongside (영문 / 한국어 병행).

- **Quirks 기벽**: 213 entries — positive, negative, curio compulsions, town-activity quirks, Corvid, Prismatic, diseases and Crimson Curse stages. Search by name or effect in either language, filter by type/group/DLC, ★ lock-worthy and ✚/◆/○ treatment-priority filters, click an opposite quirk to jump to it.
- **Class picks 직업별 기벽**: for each of the 18 classes, quirks worth locking and quirks to avoid/remove, with reasons and sources. Negative quirks are graded ✚ treat ASAP / ◆ treat soon / ○ can ignore.
- **Recruit score 영입 점수**: enter a Stage Coach recruit's class, quirks, unlocked skills and level to get a score with a line-by-line breakdown. Score is a 0-100 percentile against simulated level-0 recruits of the same class; level and roster context are added on top. 65+ recruit, 35–64 hold, under 35 skip.
- **Curios 큐리오**: 80 curios (base regions, Courtyard, Farmstead, special/quest), kept in [`data/curios.json`](data/curios.json). Filter by region or by the item you're holding; each item shows its outcomes and odds, ★ marks the item that clearly beats bare hands.
- **Provisions 보급품**: pick region + expedition length → recommended loadout with stack slots, gold cost and an in-game style 16-slot inventory, region tips, and a list of curios in that region each item pays off on. Switch between the classic and current community-sheet numbers. Courtyard quests and Farmstead modes each get their own loadout, labelled 커뮤니티 권장 (Community) or 추정치 (Estimate), with a “왜 이 수량?” panel listing reasons and sources.
- **Hamlet 마을 업그레이드**: community-consensus building upgrade order (Stagecoach → Blacksmith/Guild → Abbey → Sanitarium → rest), Radiant-mode differences, and a patch check (as of 2026-12-01, incl. The Fire's Edge DLC).
- **Map 지도 범례**: what each dungeon-map icon and tile state means (trap, curio, battle, obstacle, secret room, hunger; curio/treasure/battle/boss rooms; dark / scouted / visited tiles), from the wiki's Dungeon Map page.
- **Playthrough 플레이 기록** (`playthrough.html`): a real run logged week by week with screenshots, stats and takeaways, as reference material for future guides. Current run: 2026 Dec (Radiant, all DLC).

## Use it

Plain static files, no build step, no dependencies. Open `index.html` directly, or serve the repo root with GitHub Pages (Settings → Pages → Deploy from branch → `main` / root).

Filters are stored in the URL hash, so a link like `index.html#tab=provisions&p.region=cove&p.length=long` opens that view (DLC areas use `p.quest=<id>`, e.g. `p.region=courtyard&p.quest=epic-baron`). The 🔗 링크 복사 button copies it. Opening the page without a hash restores your last view (browser storage); a shared link always wins.

## Data

See [SOURCES.md](SOURCES.md). `data.js` is generated:

```
python3 tools/build.py         # quirks.tsv + data/curios.json + provisions -> data.js
```

Edit `tools/quirks.tsv` (quirks), `data/curios.json` (curio items, outcomes, odds) or `tools/ko_curios.py` (Korean curio text) and rerun `build.py`.

### Adding playthrough entries

Each run lives in `playthroughs/<id>/` — `log.js` (data) and `img/` (screenshots, webp ~1280px). To log something new, append an object to `entries` in `log.js`; the field list is in the comment at the top of that file. A new run gets its own folder plus one `<script>` line in `playthrough.html`.

Korean names are **unofficial translations** and may differ from the in-game Korean text.

Darkest Dungeon © Red Hook Studios. Unofficial fan project.
