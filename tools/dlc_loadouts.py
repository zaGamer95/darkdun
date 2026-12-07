# Courtyard quest / Farmstead mode loadouts.
# Numbers and reasons from Darkest Companion src/data/loadouts.dlc.ts (MIT, (c) Arnaud Rinquin), Nov 2026,
# which built them from data/dlc-loadouts-research.json. Korean text is this project's translation.
# basis 'community' = at least one guide gives numbers (gaps filled by estimate); 'estimate' = no guide gives counts.

GP_PROV = 'https://www.gamepressure.com/darkestdungeon/recommended-provisions/z09dc0'
GP_CONS = 'https://www.gamepressure.com/darkestdungeon/recommended-consumables/zcb0fd'
LUDO = 'https://www.ludo.guide/guide/darkest-dungeon/courtyard'
W_CY = 'https://darkestdungeon.wiki.gg/wiki/Courtyard'
W_PROV = 'https://darkestdungeon.wiki.gg/wiki/Provisions'
W_FARM = 'https://darkestdungeon.wiki.gg/wiki/Farmstead'
STEAM_FARM = 'https://steamcommunity.com/app/262060/discussions/0/1727575977542238038'

def W(en, ko):
    return dict(en=en, ko=ko)

DLC_LOADOUTS = [
  dict(region='courtyard', id='burn-the-hives', en='Burn the Hives (Short)', ko='벌집을 태워라 (짧음)', basis='estimate',
       items=dict(food=12, torches=8, shovels=3, bandages=3, holyWaters=2, theBlood=6),
       sources=[LUDO, W_CY, W_PROV],
       why=[W('Short quest (ludo.guide): base short food, no firewood.', '짧은 퀘스트 (ludo.guide): 짧은 원정 기준 식량, 장작 없음.'),
            W("Torches don't light the Courtyard; one stack for +3 ACC, hives, cocoons and mist.", '안뜰에선 횃불이 빛을 올리지 않음. 명중 +3, 벌집·고치·안개용으로 1묶음.'),
            W('3 shovels: Pillars, Bloodflowers, Disturbing Diversion, Wine Crate.', '삽 3개: 기둥, 피꽃, 불온한 오락거리, 와인 상자.'),
            W('Extra bandages: Bloodsuckers bleed. Holy water for Damned Fountains.', '흡혈귀가 출혈을 걸어 붕대 추가. 저주받은 분수용 성수.'),
            W('No skeleton keys. One stack of The Blood in case of Crimson Curse.', '만능 열쇠 없음. 진홍의 저주 대비 피 1묶음.'),
            W('No antivenom or herbs: the wiki says almost no Courtyard curio needs antivenom, herbs only add food at Forgotten Delicacies, and Supplicant blight is light. A 2026-12 run used neither.', '해독제·약초 뺌: 위키상 해독제가 필요한 안뜰 큐리오는 사실상 없고, 약초는 잊힌 진미에서 식량만 더 줌. Supplicant 중독도 약함. 2026-12 실제 플레이에서 둘 다 안 씀.')]),
  dict(region='courtyard', id='gather-the-blood', en='Gather the Blood (Short)', ko='피를 모아라 (짧음)', basis='estimate',
       items=dict(food=12, torches=8, shovels=3, bandages=3, antivenoms=1, herbs=2, holyWaters=2, theBlood=6),
       sources=[LUDO, W_CY, W_PROV],
       why=[W('Short quest (ludo.guide): base short food, no firewood.', '짧은 퀘스트 (ludo.guide): 짧은 원정 기준 식량, 장작 없음.'),
            W('One stack of torches; shovels and bandages as for Burn the Hives.', '횃불 1묶음. 삽·붕대는 벌집 퀘스트와 같음.'),
            W('Extra herb for Forgotten Delicacies (more food).', '잊혀진 진미(식량 추가)용 약초 +1.'),
            W('One stack of The Blood; the quest refills it and leftovers go home.', '피 1묶음. 퀘스트 중 다시 채워지고 남은 건 가져감.')]),
  dict(region='courtyard', id='slay-the-garden-guardian', en='Slay the Garden Guardian (Short)', ko='정원 수호자 처치 (짧음)', basis='estimate',
       items=dict(food=12, torches=8, shovels=3, bandages=3, antivenoms=2, herbs=2, holyWaters=2, theBlood=6),
       sources=['https://darkestdungeon.wiki.gg/wiki/Garden_Guardian', W_CY, W_PROV],
       why=[W('One of the shortest Courtyard quests (wiki): base short food, no firewood.', '가장 짧은 안뜰 퀘스트 중 하나 (위키): 짧은 원정 기준 식량, 장작 없음.'),
            W('+1 antivenom and +1 herb for the boss fight (our guess).', '보스전 대비 해독제 +1, 약초 +1 (추정).'),
            W('Rest as for the other short Courtyard quests.', '나머지는 다른 짧은 안뜰 퀘스트와 같음.')]),
  dict(region='courtyard', id='epic-baron', en='Morbid Entertainment (Epic: Baron)', ko='병적인 여흥 (에픽: 남작)', basis='community',
       items=dict(food=36, torches=8, shovels=6, bandages=6, antivenoms=4, herbs=4, holyWaters=2, theBlood=18),
       sources=[GP_PROV, LUDO, W_CY, 'https://itemlevel.net/?p=14896'],
       why=[W("Food, shovels, bandages, herbs, antivenom, holy water: gamepressure's Courtyard list (top of its ranges).", '식량·삽·붕대·약초·해독제·성수: gamepressure 안뜰 목록 (범위 상단값).'),
            W('The Blood: three stacks (ludo.guide).', '피: 3묶음 (ludo.guide).'),
            W('One stack of torches (wiki); gamepressure says "as many as you can carry".', '횃불 1묶음 (위키). gamepressure는 "들 수 있는 만큼".'),
            W('No firewood on epic quests. No skeleton keys: Baron doors use keys found inside.', '에픽 퀘스트엔 장작 없음. 남작 문은 던전 안에서 얻는 열쇠로 열려 만능 열쇠 불필요.'),
            W('Baron is weak to bleed, resists blight.', '남작은 출혈에 약하고 중독에 강함.')]),
  dict(region='courtyard', id='epic-viscount', en='Served Cold (Epic: Viscount)', ko='차갑게 차려진 (에픽: 자작)', basis='community',
       items=dict(food=36, torches=8, shovels=6, bandages=6, antivenoms=4, herbs=4, holyWaters=6, theBlood=18),
       sources=[GP_PROV, LUDO, W_CY, W_PROV],
       why=[W('Same base list as the Baron (gamepressure).', '남작과 같은 기본 목록 (gamepressure).'),
            W('Holy water: a full stack for the fight (ludo.guide); gamepressure says 1-2.', '성수: 보스전용 1묶음 (ludo.guide). gamepressure는 1~2개.'),
            W('Enough shovels for the flower curios (ludo.guide).', '꽃 큐리오용 삽 넉넉히 (ludo.guide).'),
            W('One stack of torches, no firewood, no skeleton keys (wiki).', '횃불 1묶음, 장작·만능 열쇠 없음 (위키).')]),
  dict(region='courtyard', id='epic-countess', en='A Bewitching Predator (Epic: Countess)', ko='매혹적인 포식자 (에픽: 백작부인)', basis='community',
       items=dict(food=36, torches=8, shovels=6, bandages=6, antivenoms=4, herbs=4, holyWaters=2, theBlood=18),
       sources=[GP_PROV, LUDO, W_CY, W_PROV],
       why=[W("No Countess-specific list exists: gamepressure's Courtyard list + three stacks of The Blood.", '백작부인 전용 목록은 없음: gamepressure 안뜰 목록 + 피 3묶음.'),
            W('One stack of torches, no firewood, no skeleton keys (wiki).', '횃불 1묶음, 장작·만능 열쇠 없음 (위키).'),
            W('Only inventory carries over if you leave and resume (costs an Invitation).', '나갔다가 재개하면 인벤토리만 유지됨 (초대장 소모).')]),
  dict(region='farmstead', id='apprentice', en='Apprentice', ko='견습', basis='estimate',
       items=dict(bandages=2, antivenoms=2, herbs=2, keys=1),
       sources=[W_FARM, STEAM_FARM, GP_CONS],
       why=[W('One wave, no boss, 20 kills (wiki). No corridors: no torches or shovels.', '웨이브 1회, 보스 없음, 20처치 (위키). 복도가 없어 횃불·삽 불필요.'),
            W("The Farmstead provisioner sells no food or torches (seen in-game 2026-12-08). Food comes from the Stockpile curio (key) for a Miller's Hearth camp.", '농장 상점은 식량·횃불을 안 팜 (2026-12-08 게임 화면 확인). 방앗간 화로 캠핑 식량은 비축물 큐리오(열쇠)에서 얻음.'),
            W('One key for the Stockpile curio. A few healing and cure items.', '비축품 큐리오용 열쇠 1개. 치료·해제 아이템 약간.'),
            W('All counts are our guess.', '수량은 모두 추정.')]),
  dict(region='farmstead', id='veteran', en='Veteran', ko='베테랑', basis='estimate',
       items=dict(bandages=4, antivenoms=4, herbs=4, holyWaters=3, keys=2),
       sources=[W_FARM, STEAM_FARM, GP_CONS],
       why=[W('A few waves, then The Miller (wiki). Deaths are permanent.', '웨이브 몇 번 뒤 방앗간 주인 보스 (위키). 사망은 영구.'),
            W("The provisioner sells no food or torches here (seen in-game). No shovels or firewood.", '농장 상점은 식량·횃불을 안 팜 (게임 화면 확인). 삽·장작 없음.'),
            W('Holy water helps in the boss fight (gamepressure). Keys for the Stockpile.', '보스전에 성수가 도움 (gamepressure). 비축품용 열쇠.'),
            W('All counts are our guess, about a third of the Endless advice.', '수량은 추정 (무한 수확 권장치의 약 1/3).')]),
  dict(region='farmstead', id='endless-harvest', en='Endless Harvest', ko='무한 수확', basis='community',
       items=dict(food=24, bandages=12, antivenoms=12, herbs=12, holyWaters=12, keys=2),
       sources=[GP_CONS, W_FARM],
       why=[W('Two full stacks each of herbs, holy water, bandages, antivenom, plus up to 24 food (gamepressure).', '약초·성수·붕대·해독제 각 2묶음, 식량 최대 24 (gamepressure).'),
            W('Two keys for Stockpile curios. No torches, shovels or firewood (wiki).', '비축품용 열쇠 2개. 횃불·삽·장작 없음 (위키).'),
            W("A wipe loses the whole inventory: don't overpack.", '전멸하면 인벤토리를 전부 잃으니 과하게 챙기지 말 것.')]),
]

# @damp's spreadsheet as it reads now (Darkest Companion SOURCES.md, Nov 2026): only the cells that differ from v1.
SHEET_NOW = {
  'ruins': {'long': dict(food=24, herbs=2, keys=2)},
  'warrens': {'short': dict(holyWaters=1), 'medium': dict(holyWaters=2), 'long': dict(food=24, holyWaters=3)},
  'weald': {'medium': dict(bandages=2), 'long': dict(food=24, holyWaters=2)},
  'cove': {'long': dict(food=24)},
}
