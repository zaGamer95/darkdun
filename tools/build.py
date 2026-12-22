import json, csv, sys, re, os
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from ko_curios import NAMES, ko_label, REGION_KO, ACT
from dlc_loadouts import DLC_LOADOUTS, SHEET_NOW
from monsters import MONSTERS
import circus
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '..', 'data.js')
rows = list(csv.DictReader(open(os.path.join(HERE, 'quirks.tsv')), delimiter='\t'))
qko = {r['name']: r['ko'] for r in rows}
dko = {r['name'].replace('The ', '', 1) if r['name'].startswith('The ') else r['name']: r['ko'] for r in rows if r['type']=='disease'}
dko.update({r['name']: r['ko'] for r in rows if r['type']=='disease'})
import quirk_advice as QA
names = {r['name'] for r in rows}
pos_names = {r['name'] for r in rows if r['type'] == 'positive'}
# Merge per-class lock tiers: lock entries get tier must/rec; skip = class skips + role mismatches.
MELEE_ONLY, RANGED_ONLY = ['Slugger', 'Precise Striker', 'Natural Swing'], ['Unerring', 'Eagle Eye', 'Natural Eye']
for c in QA.CLASSES:
    T = QA.CLASS_TIER.get(c['id'], {})
    lock = list(c['lock'])
    for x in T.get('add', []):
        if x[0] not in [y[0] for y in lock]: lock.append(x)
    for m in T.get('must', []):
        if m not in [y[0] for y in lock]: sys.exit('%s must-lock %s has no lock entry' % (c['id'], m))
    must = T.get('must', [])
    lock.sort(key=lambda x: (x[0] not in must, must.index(x[0]) if x[0] in must else 0))
    c['lock'] = lock
    c['must'] = must
    kind = QA.RECRUIT[c['id']].get('kind', 'hybrid')
    auto = []
    if kind == 'ranged': auto += [(n, 'J', 'Melee-only quirk; this class attacks at range.', '근접 전용 기벽인데 원거리 직업.') for n in MELEE_ONLY]
    if kind == 'melee': auto += [(n, 'J', 'Ranged-only quirk; this class fights in melee.', '원거리 전용 기벽인데 근접 직업.') for n in RANGED_ONLY]
    if not QA.RECRUIT[c['id']].get('healer') and c['id'] not in ('crusader', 'plague_doctor'):
        auto.append(('Hippocratic', 'J', 'Not a healer.', '힐러가 아님.'))
    locked = {x[0] for x in lock}
    skip = [x for x in T.get('skip', []) + auto if x[0] not in locked]
    seen = set(); c['skip'] = [x for x in skip if not (x[0] in seen or seen.add(x[0]))]
bad = [n for n in list(QA.NEG_TIER) + list(QA.POS_TIER) if n not in names]
for c in QA.CLASSES:
    bad += [x[0] for x in c['lock'] + c['avoid'] + c['skip'] if x[0] not in names]
if bad: sys.exit('quirk_advice names not in quirks.tsv: %s' % sorted(set(bad)))
untiered_pos = sorted(pos_names - set(QA.POS_TIER))
if untiered_pos: print('positive quirks without a lock tier:', untiered_pos)
liked = {}
for c in QA.CLASSES:
    for x in c['lock']: liked.setdefault(x[0], []).append(c['id'])
quirks = []
for r in rows:
    q = {k: r[k] for k in ['type','group','name','ko','effects_en','effects_ko','pair','dlc','note_ko'] if r[k]}
    n = re.sub(r'^(추천 잠금|우선 치료)( \(([^)]*)\))?$', r'\3', q.get('note_ko', '')).strip()
    if n: q['note_ko'] = n
    else: q.pop('note_ko', None)
    t = QA.NEG_TIER.get(r['name'])
    if t and r['type'] == 'negative': q.update(tier=t['tier'], why_en=t['why_en'], why_ko=t['why_ko'])
    pt = QA.POS_TIER.get(r['name'])
    if pt and r['type'] == 'positive': q.update(pt)
    if r['name'] in QA.LOCK: q['lock_en'], q['lock_ko'] = QA.LOCK[r['name']]
    if r['name'] in liked: q['classes'] = liked[r['name']]
    quirks.append(q)
classes = [dict(c, recruit=QA.RECRUIT[c['id']], lock=[dict(q=a, src=b, en=e, ko=k, must=a in c['must']) for a, b, e, k in c['lock']],
                avoid=[dict(q=a, src=b, en=e, ko=k) for a, b, e, k in c['avoid']],
                skip=[dict(q=a, src=b, en=e, ko=k) for a, b, e, k in c['skip']]) for c in QA.CLASSES]
untiered = sorted(r['name'] for r in rows if r['type'] == 'negative' and r['name'] not in QA.NEG_TIER)
if untiered: print('negative quirks without a tier:', untiered)
WHERE_KO = {
 "Only during 'Gather the Blood' quest": "'피를 모아라(Gather the Blood)' 퀘스트에서만",
 'Treasure room. Tip: a key swaps the trinkets for random loot.': '보물방. 팁: 열쇠를 쓰면 장신구가 무작위 전리품으로 바뀜',
 'Only during main Courtyard campaign (boss quests)': '안뜰 메인(보스) 퀘스트에서만',
 'Old Road (not in Stygian mode)': '옛 길 (스틱스 모드 제외)', 'Old Road': '옛 길',
 'Darkest Dungeon or Wolves at the Door': '다키스트 던전 또는 문 앞의 늑대들 이벤트',
 'Courtyard boss (epic) quests; four variants, each gives its colored key': '안뜰 보스(에픽) 퀘스트. 4종, 각자 색 열쇠 제공',
 'Darkest Dungeon, quest 2 (cannot interact without Hand of Glory)': '다키스트 던전 2번째 퀘스트 (영광의 손 필요)',
 'Darkest Dungeon, quest 3': '다키스트 던전 3번째 퀘스트',
 'Old Road (Stygian mode only)': '옛 길 (스틱스 모드 전용)',
 'Gather quests': '수집 퀘스트', 'Activate quests': '활성화 퀘스트',
 'Base dungeons (corridor) at high Crimson Court infestation': '진홍의 궁정 감염도가 높을 때 기본 던전 복도',
}
UNSURE_KO = {
 'damned-fountain': "위키의 '전리품 ×2 + 16.7% 출혈'은 '피'의 오타일 수 있음. 위키 그대로 표기.",
 'hooded-shrew': '위키 확률 합계 93.1%. 약 6.9% 결과 하나가 누락된 듯.',
 'wizened-shrew': "위키에 '아무 일 없음'이 두 줄 (33.3% + 16.7%).",
 'fresh-harvest': '영웅 1명인지 파티 전체인지 위키에 없음 (아마 1명).',
 'rotted-fare': '영웅 1명인지 파티 전체인지 위키에 없음 (아마 1명).',
}
GOOD = re.compile(r'loot|gold|gems|heirloom|trinket|supplies|food|heal|buff|purge|positive|scouting|firewood|torch|laudanum|herbs|set light|completes|progress|shards|key for|camp|the blood x|^the blood$|key', re.I)
BAD = re.compile(r'stress \+|disease|bleed|blight|negative|debuff|fight|summon|curse|decrease light|steal', re.I)
def tone(l):
    if l.startswith('Nothing') or l=='Journal entry': return 0
    if l.startswith(('Purge','Buff')): return 1
    if 'Bleed' in l and 'loot' in l: return 0
    b = bool(BAD.search(l)); g = bool(GOOD.search(l))
    if b and not g: return -1
    if g and not b: return 1
    if l.startswith('Any loot +') or l.startswith('Food x') : return 1
    return -1 if b else 0
curios = json.load(open(os.path.join(HERE, '..', 'data', 'curios.json')))['curios']
trinkets = json.load(open(os.path.join(HERE, '..', 'data', 'trinkets.json')))['trinkets']
my_trinkets = json.load(open(os.path.join(HERE, '..', 'data', 'my-trinkets.json')))
_tn = {t['name'] for t in trinkets}
_bad = [i['name'] for i in my_trinkets['items'] if i['name'] not in _tn]
if _bad: raise SystemExit('my-trinkets.json: unknown trinket names %s' % _bad)
missing = set()
for c in curios:
    c['ko'] = c.get('ko') or NAMES.get(c['name']) or missing.add(c['name']) or c['name']
    if c.get('where'): c['where_ko'] = WHERE_KO.get(c['where'], c['where'])
    if c.get('unsure'): c['unsure_ko'] = c.get('unsure_ko') or UNSURE_KO.get(c['id'], c['unsure'])
    for k in ('sources', 'checked'): c.pop(k, None)
    c.pop('description', None)
    for o in c['options']:
        for x in o['outcomes']:
            k = ko_label(x['label'], qko, dko)
            if k is None: missing.add(x['label']); k = x['label']
            x['ko'] = k; x['tone'] = tone(x['label'])
    # sort: item options first, bare hands last
    c['options'].sort(key=lambda o: o['activator']=='nothing')
if missing: print('MISSING KO:', missing)
P = {
 'food': ('Food','음식',75,12),'torches': ('Torch','횃불',75,8),'shovels': ('Shovel','삽',250,4),'antivenoms': ('Antivenom','해독제',150,6),
 'bandages': ('Bandage','붕대',150,6),'herbs': ('Medicinal Herbs','약초',200,6),'keys': ('Skeleton Key','만능 열쇠',200,6),
 'holyWaters': ('Holy Water','성수',150,6),'laudanum': ('Laudanum','아편',100,6),'firewood': ('Firewood','장작',0,1),'theBlood': ('The Blood','피',0,6),
}
provisions = {k: dict(en=a, ko=b, cost=c, stack=d) for k,(a,b,c,d) in P.items()}
LOAD = {
  'ruins': {'short': dict(firewood=0, food=12, torches=8, shovels=2, herbs=1, holyWaters=2, bandages=1, antivenoms=0, keys=1),
            'medium': dict(firewood=1, food=18, torches=13, shovels=3, herbs=2, holyWaters=3, bandages=2, antivenoms=0, keys=2),
            'long': dict(firewood=2, food=20, torches=16, shovels=4, herbs=3, holyWaters=4, bandages=3, antivenoms=0, keys=3)},
  'warrens': {'short': dict(firewood=0, food=12, torches=10, shovels=2, herbs=3, holyWaters=2, bandages=1, antivenoms=0, keys=2),
            'medium': dict(firewood=1, food=18, torches=16, shovels=3, herbs=4, holyWaters=3, bandages=2, antivenoms=1, keys=3),
            'long': dict(firewood=2, food=20, torches=20, shovels=4, herbs=5, holyWaters=4, bandages=3, antivenoms=1, keys=3)},
  'weald': {'short': dict(firewood=0, food=12, torches=8, shovels=3, herbs=1, holyWaters=1, bandages=2, antivenoms=2, keys=1),
            'medium': dict(firewood=1, food=18, torches=13, shovels=5, herbs=2, holyWaters=2, bandages=3, antivenoms=3, keys=2),
            'long': dict(firewood=2, food=20, torches=16, shovels=6, herbs=2, holyWaters=3, bandages=4, antivenoms=4, keys=2)},
  'cove': {'short': dict(firewood=0, food=12, torches=8, shovels=3, herbs=2, holyWaters=0, bandages=2, antivenoms=0, keys=1),
            'medium': dict(firewood=1, food=18, torches=13, shovels=5, herbs=3, holyWaters=1, bandages=4, antivenoms=0, keys=2),
            'long': dict(firewood=2, food=20, torches=16, shovels=6, herbs=4, holyWaters=1, bandages=6, antivenoms=0, keys=3)},
}
data = dict(quirks=quirks, classes=classes, curios=curios, trinkets=trinkets, myTrinkets=my_trinkets, provisions=provisions, loadouts=LOAD, dlcLoadouts=DLC_LOADOUTS, sheetNow=SHEET_NOW, monsters=MONSTERS, regionKo=REGION_KO, circus=circus.build(),
            activators={k: dict(en=a, ko=b) for k,(a,b) in ACT.items()})
open(OUT,'w').write('// Generated by tools/build.py. Data: darkestdungeon.wiki.gg (CC BY-SA) and Darkest Companion (MIT). See SOURCES.md\nwindow.DD_DATA = ' + json.dumps(data, ensure_ascii=False, indent=0) + ';\n')
print(len(quirks), len(curios))
