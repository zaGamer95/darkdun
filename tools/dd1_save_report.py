#!/usr/bin/env python3
"""Turn a DD1 profile folder into readable state + play metrics (Korean names).

    python3 -I tools/dd1_save_report.py <profile_0 dir> <out dir> [--loc LOC_JSON] [--types OFFICIAL_NAMES_JSON]

LOC_JSON: {"ko": {hash: text}, "en": {hash: text}} built from the game's .loc2
files (see dd1_loc2.py). Without it names fall back to data/save-names.json
(ids already resolved once) and then to the raw id.
Writes: state.md (current state), metrics.md (play metrics), metrics.json.
Read-only: never writes into the profile folder.
"""
import collections
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from dd1_loc2 import dd_hash  # noqa: E402
from dd1_save import decode_file  # noqa: E402

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(REPO, "data", "save-names.json")

RESOLVE_XP = [0, 2, 6, 13, 21, 31, 40]  # approx. cumulative xp for resolve 0..6 (campaign-log level-ups win)
DUNGEONS = ["crypts", "weald", "warrens", "cove", "courtyard", "darkestdungeon",
            "farm", "farmstead", "town", "tutorial"]
QUEST_TYPES = ["explore", "cleanse", "gather", "activate", "inventory_activate",
               "kill_boss", "wave", "farm_bloodcrate", "tutorial_final_room", "tutorial_room"]
CURRENCY = {"gold": "금화", "bust": "흉상", "portrait": "초상화", "deed": "증서",
            "crest": "문장", "shard": "파편", "memory": "기억", "blueprint": "청사진"}
DISTRICTS = {"bank": "은행", "granary": "곡창", "theater": "인형 극장", "geologic_studyhall": "지질학 연구실",
             "tainted_well": "타락한 우물", "miasmal_orchard": "독기 품은 과수원", "house_of_the_yellow_hand": "흥신소",
             "altar_of_light": "빛의 성소", "training_ring": "훈련장", "outsiders_bonfire": "이방인의 화톳불",
             "craftworks": "공방", "the_mill": "방앗간"}
UNKNOWN_TREES = {802358465: "역마차 교통망 또는 영웅 막사(이름 미확인)", -188906476: "역마차 교통망 또는 영웅 막사(이름 미확인)"}
STATUS = {0: "마을", 1: "출발 대기 파티", 2: "건물 이용 중", 3: "사망"}
DIFF = {1: "견습", 3: "숙련", 5: "챔피언", 6: "가장 어두운"}
LEN = {1: "짧음", 2: "중간", 3: "긴", 5: "특수"}
EVENT = {
    2006063882: "raid", -579125384: "level_up", -317933210: "sanitarium_cure",
    1498671634: "sanitarium_lock", -107445165: "crimson_curse", 844919810: "town_event",
    -37270005: "building_upgrade", 372843624: "stress_relief",
    -1303376741: "stress_relief_affliction", -1613597978: "activity_quirk",
    1114009654: "dungeon_level", -693546947: "hero_story", 1687533395: "activity_blocked",
    -159109830: "tavern_buff", -628615: "gambling_trinket", 829293855: "shards",
    1609870966: "trinket_retention",
}


class Names:
    def __init__(self, loc_path=None, types_path=None):
        self.cache = json.load(open(CACHE, encoding="utf-8")) if os.path.exists(CACHE) else {}
        self.ko = self.en = {}
        if loc_path:
            loc = json.load(open(loc_path, encoding="utf-8"))
            self.ko = {int(k): v for k, v in loc["ko"].items()}
            self.en = {int(k): v for k, v in loc["en"].items()}
        self.qtype = {}
        if types_path and os.path.exists(types_path):
            off = json.load(open(types_path, encoding="utf-8"))
            for grp, t in (("quirks_positive", "긍정"), ("quirks_negative", "부정"), ("diseases", "질병")):
                for e in off.get(grp, []):
                    for k in (e.get("en"), e.get("game_en")):
                        if k:
                            self.qtype[k.lower()] = t
        self.missing = set()
        self.ev_cache = {}

    def _key(self, key):
        if key in self.cache:
            return self.cache[key]
        h = dd_hash(key)
        if h in self.ko:
            v = {"ko": self.ko[h].strip(), "en": self.en.get(h, "").strip()}
            self.cache[key] = v
            return v
        return None

    def get(self, key, fallback):
        v = self._key(key)
        if v and v["ko"]:
            return v["ko"]
        self.missing.add(key)
        return fallback

    def en_of(self, key):
        v = self._key(key)
        return v["en"] if v else ""

    def cls(self, c):
        return self.get("hero_class_name_" + c, c)

    def quirk(self, q):
        return self.get("str_quirk_name_" + q, q)

    def quirk_type(self, q):
        if q.startswith("disease_vampire"):
            return "저주"
        en = self.en_of("str_quirk_name_" + q).lower()
        return self.qtype.get(en, "?")

    def trinket(self, t):
        return self.get("str_inventory_title_trinket" + t, t)

    def skill(self, c, s):
        return self.get("combat_skill_name_%s_%s" % (c, s), s)

    def camp(self, s):
        return self.get("camping_skill_name_" + s, s)

    def dungeon(self, d):
        return self.get("dungeon_name_" + d, d)

    def building(self, b):
        return self.get("town_name_" + b, b)

    def activity(self, a):
        return self.get("town_activity_name_" + a, a)

    def tree(self, t):
        return self.get("upgrade_tree_name_" + t, t)

    def estate(self, kind, i):
        return self.get("str_inventory_title_%s%s" % (kind, i), i)

    def town_event(self, h):
        """Title of a town event stored only as dd_hash(event id).

        loc key is dd_hash("town_event_title_" + id); since the hash is
        h*53^len + hash(suffix) (mod 2^32), try every plausible id length."""
        h = int(h)
        if h in self.ev_cache:
            return self.ev_cache[h]
        base = dd_hash("town_event_title_")
        res = None
        for n in range(1, 64):
            k = (base * pow(53, n, 1 << 32) + h) & 0xFFFFFFFF
            k = k - (1 << 32) if k >= 1 << 31 else k
            if k in self.ko:
                res = self.ko[k].strip()
                break
        self.ev_cache[h] = res or str(h)
        if not res:
            self.missing.add("town_event:%d" % h)
        return self.ev_cache[h]

    def save_cache(self):
        os.makedirs(os.path.dirname(CACHE), exist_ok=True)
        with open(CACHE, "w", encoding="utf-8") as f:
            json.dump(dict(sorted(self.cache.items())), f, ensure_ascii=False, indent=0)


def load(profile, name):
    p = os.path.join(profile, name)
    return decode_file(p)["base_root"] if os.path.exists(p) else {}


def resolve_level(xp):
    lv = 0
    for i, need in enumerate(RESOLVE_XP):
        if xp >= need:
            lv = i
    return lv


def build(profile, out, loc=None, types=None):
    N = Names(loc, types)
    game = load(profile, "persist.game.json")
    estate = load(profile, "persist.estate.json")
    roster = load(profile, "persist.roster.json")
    town = load(profile, "persist.town.json")
    quest = load(profile, "persist.quest.json")
    prog = load(profile, "persist.progression.json")
    upg = load(profile, "persist.upgrades.json")
    clog = load(profile, "persist.campaign_log.json")
    tev = load(profile, "persist.town_event.json")

    # reverse hash table for hashed ids found in the campaign log
    rev = {}
    for s in (DUNGEONS + QUEST_TYPES + ["sanitarium", "abbey", "tavern", "meditation", "prayer",
              "flagellation", "bar", "gambling", "brothel", "treatment", "disease_treatment"]):
        rev[dd_hash(s)] = s
    for q in quest.get("quests", {}).values():
        rev[dd_hash(q["id"])] = q["id"]
    for b in ["kill_necromancer", "kill_hag", "kill_prophet", "kill_brigand_cannon", "kill_swine_prince",
              "kill_formless_flesh", "kill_siren", "kill_drowned_crew", "crimson_court", "darkest_dungeon",
              "color_of_madness", "kill_shrieker", "kill_vvulf", "kill_ghost", "kill_flesh", "kill_cannon"]:
        for i in range(0, 7):
            rev[dd_hash("plot_%s_%d" % (b, i))] = "plot_%s_%d" % (b, i)
    cls_hash = {}

    heroes = {}
    for gid, h in roster.get("heroes", {}).items():
        b = h["hero_file_data"]["raw_data"]["__embedded__"]["base_root"]
        heroes[int(gid)] = b
        cls_hash[dd_hash(b["heroClass"])] = b["heroClass"]

    # skill / gear levels from upgrade purchases
    levels = collections.defaultdict(lambda: collections.defaultdict(int))
    town_tree = collections.defaultdict(int)
    tree_names = {}
    for gid, b in heroes.items():
        c = b["heroClass"]
        sk = b["skills"]
        for s in list(sk["selected_combat_skills"]) + list(sk["selected_camping_skills"]) + ["weapon", "armour"]:
            tree_names[dd_hash("%s.%s" % (c, s))] = s
    for t in ["sanitarium.cost", "sanitarium.slots", "sanitarium.disease_quirk_cost", "abbey.meditation",
              "abbey.prayer", "abbey.flagellation", "tavern.bar", "tavern.gambling", "tavern.brothel",
              "blacksmith.weapon", "blacksmith.armour", "blacksmith.cost", "guild.skill_levels", "guild.cost",
              "camping_trainer.cost", "nomad_wagon.cost", "stage_coach.upgraded_recruits"]:
        tree_names[dd_hash(t)] = t
    for p in upg.get("purchases", {}).values():
        if not p.get("is_purchased"):
            continue
        inst, tid, code = p["instance_number"], p["tree_id"], p["requirement_code"]
        if inst == 0:
            lv = ord(code) - ord("a") + 1 if code.isalpha() else int(code) + 1
            town_tree[tid] = max(town_tree[tid], lv)
        else:
            name = tree_names.get(tid)
            if name:
                lv = int(code) + 1 if code.isdigit() else 1
                levels[inst][name] = max(levels[inst][name], lv)

    # last logged resolve level per hero
    last_level = {}
    raids, deaths, events = [], [], collections.Counter()
    curse, cures, locks, relief = [], [], [], collections.Counter()
    town_events = []
    for ci in sorted(clog.get("chapters", {}), key=int):
        ch = clog["chapters"][ci]
        week = ch.get("chapterIndex", int(ci))
        for k in sorted((k for k in ch if k.isdigit()), key=int):
            e = ch[k]
            kind = EVENT.get(e.get("rtti"), str(e.get("rtti")))
            events[kind] += 1
            if kind == "level_up":
                last_level[e["guid"]] = e["level"]
            elif kind == "raid" and not e.get("start"):
                party = [(x["name"], cls_hash.get(x["class"], "?"), x["died"]) for x in e["heroes"].values()]
                r = {"week": week, "dungeon": rev.get(e["dungeon_type"], str(e["dungeon_type"])),
                     "quest": rev.get(e["quest"], str(e["quest"])),
                     "plot": rev.get(e["quest_id"], "") if e["quest_id"] else "",
                     "difficulty": e["difficulty"], "length": e["length"], "success": e["success"],
                     "party": party, "wave": e.get("is_wave") or e.get("endless_wave"), "score": e.get("score", 0)}
                raids.append(r)
                for n, c, d in party:
                    if d:
                        deaths.append({"week": week, "name": n, "class": c, "dungeon": r["dungeon"]})
            elif kind == "town_event":
                town_events.append((week, e["town_event_result_id"]))
            elif kind == "crimson_curse":
                curse.append((week, e["hero_name"], e["transition_type_id"]))
            elif kind == "sanitarium_cure":
                cures.append((week, e["hero_name"], e["quirk_name"]))
            elif kind == "sanitarium_lock":
                locks.append((week, e["hero_name"], e["quirk_name"]))
            elif kind in ("stress_relief", "stress_relief_affliction"):
                relief[rev.get(e["activity_id"], str(e["activity_id"]))] += 1

    # ---------- state.md ----------
    L = []
    w = {v["type"]: v["amount"] for v in estate.get("wallet", {}).values()}
    L.append("# 세이브 기준 현재 상태")
    L.append("")
    L.append("- 저장 시각(게임 시계): %s · 난이도 %s · 진행 %s주 (마지막 마을 이벤트 %s주차)" % (
        game.get("date_time"), game.get("game_mode"), clog.get("total_weeks"), tev.get("last_town_event_week")))
    L.append("- 재화: " + " · ".join("%s %s" % (CURRENCY.get(k, k), format(v, ",")) for k, v in w.items()))
    items = [(N.estate(i["type"], i["id"]), i["amount"]) for i in estate.get("estate_items", {}).get("items", {}).values()]
    L.append("- 영지 보관품: " + " · ".join("%s %d" % x for x in items))
    L.append("- 지역 레벨(경험치): " + " · ".join("%s %d" % (N.dungeon(k), v["xp"]) for k, v in prog.get("dungeon", {}).items()))
    L.append("- 원정 완료 %s회 (성공 %s), 서사 퀘스트 완료 %s개, 역마차 영입 누계 %s명, 방출 누계 %s명" % (
        prog.get("total_quests_finished"), prog.get("total_successful_quests_finished"),
        len(prog.get("completed_plot_quests_data", {})), prog.get("total_recruited_stage_coach_heroes"),
        roster.get("dismissed_hero_count")))
    L.append("")
    L.append("## 마을 건물 업그레이드 (단계)")
    rows = []
    for tid, lv in sorted(town_tree.items(), key=lambda x: tree_names.get(x[0], "~")):
        t = tree_names.get(tid)
        if t:
            bname = N.building(t.split(".")[0])
            rows.append("%s %s %d" % (bname, N.tree(t) if not t.endswith(".cost") else "비용 할인", lv))
        else:
            rows.append("%s %d" % (UNKNOWN_TREES.get(tid, "미확인 트리 %d" % tid), lv))
    L.append("- " + " · ".join(rows))
    dist = town.get("districts", {}).get("buildings", {})
    built = [k for k, v in dist.items() if v.get("built")]
    L.append("- 지구(district) 건설: " + ", ".join(DISTRICTS.get(k, k) for k in built))
    L.append("")

    # buildings occupancy
    occ = []
    for bname, bd in town.get("buildings", {}).items():
        for act, slots in (bd.get("activities") or {}).items():
            for sk, sl in slots.items():
                if isinstance(sl, dict) and sl.get("hero"):
                    hb = heroes.get(sl["hero"])
                    if hb:
                        occ.append("%s → %s %s" % (hb["actor"]["name"], N.building(bname), N.activity(act)))
            qt = slots.get("quirk_treatment", {}) if isinstance(slots, dict) else {}
            for sk, t in qt.items():
                parts = []
                for pk, lab in (("negative_quirk", "치료"), ("positive_quirk", "고정"), ("disease_quirk", "질병")):
                    if t[pk]["quirk_treatment"]:
                        parts.append("%s %s" % (lab, N.quirk(t[pk]["quirk_treatment"])))
                if parts:
                    hid = slots.get(sk, {}).get("hero")
                    who = heroes[hid]["actor"]["name"] if hid in heroes else "?"
                    occ.append("%s 요양원 예약: %s" % (who, ", ".join(parts)))
    L.append("## 이번 주 건물 배치")
    L.append("- " + (" / ".join(occ) if occ else "없음"))
    L.append("")

    def hero_row(gid, b):
        a = b["actor"]
        c = b["heroClass"]
        lv = last_level.get(gid, resolve_level(b["resolveXp"]))
        q = b["quirks"]
        pos = [N.quirk(k) + ("(고정)" if v["is_locked"] else "") for k, v in q.items() if N.quirk_type(k) == "긍정"]
        neg = [N.quirk(k) + ("(고정)" if v["is_locked"] else "") for k, v in q.items() if N.quirk_type(k) == "부정"]
        dis = [N.quirk(k) for k, v in q.items() if N.quirk_type(k) in ("질병", "저주")]
        unk = [N.quirk(k) for k, v in q.items() if N.quirk_type(k) == "?"]
        lvl = levels.get(gid, {})
        sk = ["%s%d" % (N.skill(c, s), lvl.get(s, 0)) for s in b["skills"]["selected_combat_skills"]]
        cp = [N.camp(s) for s in b["skills"]["selected_camping_skills"]]
        tr = [N.trinket(t["id"]) for t in b["trinkets"]["items"].values()]
        aff = b.get("affliction_type_id") or b.get("virtue_type_id") or ""
        if aff:
            aff = N.get("str_affliction_name_" + aff, N.get("str_virtue_name_" + aff, aff))
        name = a["name"] + (" [농장 전용·파편의 용병]" if "shard_hungry" in q else "")
        return [name, N.cls(c), "%d (xp %d)" % (lv, b["resolveXp"]), "%d" % b["m_Stress"], "%d/%d" % (b["weapon_rank"], b["armour_rank"]),
                ", ".join(pos), ", ".join(neg + (["?" + x for x in unk])), ", ".join(dis),
                ", ".join(sk), ", ".join(cp), ", ".join(tr),
                (STATUS.get(b["roster.status"], b["roster.status"]) + (" " + N.building(b["roster.building_name"]) if b["roster.building_name"] else "")
                 + (" · 고통/미덕 " + aff if aff else "")), str(b["enemies_killed"])]

    head = ["이름", "직업", "결의", "스트레스", "무기/방어구", "긍정 기벽", "부정 기벽", "질병·저주",
            "전투 스킬(레벨)", "캠핑 스킬", "장신구", "상태", "처치"]
    alive = sorted([(g, b) for g, b in heroes.items() if b["roster.status"] != 3],
                   key=lambda x: (-x[1]["resolveXp"], x[1]["heroClass"]))
    L.append("## 로스터 (생존 %d명) — 세이브에서 자동 생성" % len(alive))
    L.append("| " + " | ".join(head) + " |")
    L.append("|" + "---|" * len(head))
    for g, b in alive:
        L.append("| " + " | ".join(x.replace("|", "/") for x in hero_row(g, b)) + " |")
    L.append("")
    dead = [(g, b) for g, b in heroes.items() if b["roster.status"] == 3]
    L.append("## 사망(추모) %d명: " % len(dead) + ", ".join(
        "%s(%s, 결의 %d)" % (b["actor"]["name"], N.cls(b["heroClass"]), last_level.get(g, resolve_level(b["resolveXp"]))) for g, b in dead))
    L.append("")

    inv = collections.Counter(N.trinket(t["id"]) for t in estate.get("trinkets", {}).get("items", {}).values())
    L.append("## 장신구 보관함 (%d개, 영웅 장착분 제외)" % sum(inv.values()))
    L.append("- " + " · ".join("%s%s" % (k, " x%d" % v if v > 1 else "") for k, v in sorted(inv.items())))
    L.append("")
    if town_events:
        L.append("## 최근 마을 이벤트")
        L.append("- " + " · ".join("%s주 %s" % (wk, N.town_event(h)) for wk, h in town_events[-5:]))
        L.append("")
    L.append("## 퀘스트 보드")
    for q in quest.get("quests", {}).values():
        rw = []
        for it in q["completion_reward"]["items_definition"]["items"].values():
            if it["type"] == "gold":
                rw.append("금화 %s" % format(it["amount"], ","))
            elif it["type"] == "heirloom":
                rw.append("%s %d" % (CURRENCY.get(it["id"], it["id"]), it["amount"]))
            elif it["type"] == "trinket":
                rw.append(N.trinket(it["id"]))
            else:
                rw.append(N.estate(it["type"], it["id"]))
        L.append("- %s %s · %s · %s %s · 보상: %s" % (
            "★" if q["is_plot_quest"] else "", N.dungeon(q["dungeon"]), q["id"] if q["is_plot_quest"] else q["type"],
            DIFF.get(q["difficulty"], q["difficulty"]), LEN.get(q["length"], q["length"]), ", ".join(rw)))
    L.append("")
    sc = town.get("buildings", {}).get("stage_coach", {}).get("store", {}).get("hero_recruit", {}).get("generated", {})
    L.append("## 역마차 신병")
    for g, b in sc.items():
        qs = b.get("quirks", {})
        L.append("- %s (%s, 결의 %d): 긍정 %s / 부정 %s" % (
            b["actor"]["name"], N.cls(b["heroClass"]), resolve_level(b["resolveXp"]),
            ", ".join(N.quirk(k) for k in qs if N.quirk_type(k) == "긍정"),
            ", ".join(N.quirk(k) for k in qs if N.quirk_type(k) != "긍정")))
    nw = town.get("buildings", {}).get("nomad_wagon", {}).get("store", {})
    for key, lab in (("trinket_supply", "유목민 마차"), ("shard_trinket_supply", "유목민 마차(파편)")):
        its = nw.get(key, {}).get("inventory", {}).get("items", {})
        if its:
            L.append("- %s 판매: %s" % (lab, ", ".join(N.trinket(i["id"]) for i in its.values())))

    # ---------- metrics ----------
    M = {"raids": raids, "deaths": deaths, "events": dict(events),
         "town_events": [{"week": wk, "id_hash": h, "title": N.town_event(h)} for wk, h in town_events]}
    by_d = collections.defaultdict(lambda: [0, 0])
    by_diff = collections.defaultdict(lambda: [0, 0])
    for r in raids:
        by_d[r["dungeon"]][0] += 1
        by_d[r["dungeon"]][1] += r["success"]
        by_diff[r["difficulty"]][0] += 1
        by_diff[r["difficulty"]][1] += r["success"]
    use = collections.Counter(n for r in raids for n, _, _ in r["party"])
    G = ["# 플레이 지표 (세이브 %s 기준)" % game.get("date_time"), ""]
    G.append("- 원정 %d회 · 성공 %d · 실패/후퇴 %d · 사망 %d명" % (
        len(raids), sum(r["success"] for r in raids), sum(not r["success"] for r in raids), len(deaths)))
    G.append("- 지역별(원정/성공): " + " · ".join("%s %d/%d" % (N.dungeon(k), v[0], v[1]) for k, v in by_d.items()))
    G.append("- 난이도별(원정/성공): " + " · ".join("%s %d/%d" % (DIFF.get(k, k), v[0], v[1]) for k, v in sorted(by_diff.items())))
    G.append("- 스트레스 해소 이용: " + " · ".join("%s %d" % (N.activity(k), v) for k, v in relief.most_common()))
    G.append("- 요양원 치료 %d회 · 긍정 고정 %d회 · 핏빛 저주 단계 변화 %d회" % (len(cures), len(locks), len(curse)))
    G.append("- 많이 출전한 영웅: " + ", ".join("%s %d" % x for x in use.most_common(10)))
    G.append("")
    G.append("## 마을 이벤트 (주차 · 이벤트, 이벤트 없던 주는 빠짐)")
    for wk, h in town_events:
        G.append("- %s주 · %s" % (wk, N.town_event(h)))
    G.append("")
    G.append("## 사망 기록")
    for d in deaths:
        G.append("- %s주차 %s(%s) — %s" % (d["week"], d["name"], N.cls(d["class"]), N.dungeon(d["dungeon"])))
    G.append("")
    G.append("## 원정 전체 (주차 · 지역 · 종류 · 난이도/길이 · 결과 · 파티)")
    for r in raids:
        G.append("- %s주 · %s · %s · %s/%s · %s · %s" % (
            r["week"], N.dungeon(r["dungeon"]), r["plot"] or r["quest"],
            DIFF.get(r["difficulty"], r["difficulty"]), LEN.get(r["length"], r["length"]),
            "성공" if r["success"] else "실패/후퇴",
            ", ".join(n + ("✝" if d else "") for n, _, d in r["party"])))
    os.makedirs(out, exist_ok=True)
    open(os.path.join(out, "state.md"), "w", encoding="utf-8").write("\n".join(L) + "\n")
    open(os.path.join(out, "metrics.md"), "w", encoding="utf-8").write("\n".join(G) + "\n")
    json.dump(M, open(os.path.join(out, "metrics.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    if loc:
        N.save_cache()
    if N.missing:
        print("unresolved names:", len(N.missing), sorted(N.missing)[:40])


if __name__ == "__main__":
    args = sys.argv[1:]
    loc = types = None
    if "--loc" in args:
        i = args.index("--loc")
        loc = args[i + 1]
        del args[i:i + 2]
    if "--types" in args:
        i = args.index("--types")
        types = args[i + 1]
        del args[i:i + 2]
    if types is None:
        cand = os.path.join(REPO, "data", "official-names.json")
        types = cand if os.path.exists(cand) else None
    build(args[0], args[1], loc, types)
