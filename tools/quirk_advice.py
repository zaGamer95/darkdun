"""Quirk advice for DD1: treatment priority for negative quirks, universal locks,
and per-class lock / avoid picks. These are judgement calls, not game data.

Source keys (see SOURCES.md):
  W  = darkestdungeon.wiki.gg Quirks (Darkest Dungeon) page (effects, mechanics); for Runaway, its Strategy page
  GP = gamepressure "Recommended positive and negative quirks"
  H  = High Ground Gaming "Best quirks for each class" (2023/24, covers DLC)
  G  = Gamers Decide "Best quirks for every hero" (2019)
  O  = GOG forum, Lexor "Quirks: my list of preferred ones" (2018, pre Color of Madness)
  S  = Steam discussion, Panfilo "Quick rundown of fun quirks to lock on class" (2017)
  J  = this page's own reasoning from the class's skills (no outside source)
"""

# ---------- negative quirk treatment priority ----------
# tier: 1 = treat ASAP, 2 = treat when convenient, 3 = can ignore / situational
NEG_TIER = {}

def _t(tier, names, en, ko):
    for n in names.split(', '):
        NEG_TIER[n] = dict(tier=tier, why_en=en, why_ko=ko)

_t(1, 'Kleptomaniac, Egomania', 'Forced curio interaction AND steals the loot, so the party loses it.',
   '큐리오를 멋대로 건드리고 전리품까지 훔쳐서 파티가 못 가져감.')
_t(1, 'Compulsive, Curious', 'Can force-touch any curio (20%), including the dangerous ones.',
   '모든 큐리오를 20% 확률로 멋대로 건드림. 위험한 큐리오도 포함.')
_t(1, 'Dark Temptation, Demonomania', 'Forced 40% on Unholy curios, whose bad outcomes are mostly stress, diseases and negative quirks.',
   '부정(Unholy) 큐리오에 40% 강제 상호작용. 나쁜 결과가 스트레스, 질병, 부정 기벽 위주.')
_t(1, 'Nervous', '+10% stress from every source: compounds over a whole run.', '모든 스트레스 +10%. 원정 내내 누적됨.')
_t(1, 'Fragile, Weak Grip on Life', 'Less max HP / less Death\'s Door survival: directly raises the risk of losing the hero.',
   '최대 HP 감소 / 죽음의 문턱 저항 감소. 영웅을 잃을 위험이 직접 올라감.')
_t(1, 'Fading', '-2 SPD and -5 DODGE at all times.', '항상 속도 -2, 회피 -5.')
_t(1, 'Claustrophobia', '+20% stress in hallways, where you spend most of the run.', '복도 스트레스 +20%. 원정 대부분이 복도.')
_t(1, 'Stress Eater', 'Doubles food eaten when stress is above 50: food runs out and starvation adds stress.',
   '스트레스 50 이상이면 식량 2배 소모. 식량이 떨어지면 굶주림으로 스트레스 추가.')
_t(2, 'Slow Reflexes, Off Guard, Slowdraw, Winded, Nocturnal, Diurnal', 'Speed loss: the enemy acts first more often (GP).',
   '속도 감소: 적이 먼저 행동하는 일이 잦아짐 (GP).')
_t(2, 'Light Sensitive, Night Blindness, Tuckered Out, Calm, Scattering, Torn Rotator', 'Damage loss (GP). Light Sensitive hurts most if you keep the torch high.',
   '피해 감소 (GP). 횃불을 높게 유지한다면 Light Sensitive가 가장 아픔.')
_t(2, 'The Yips, Lazy Eye, Misses the Spot, Weak Grip, Flawed Release, Clumsy, Imposter Syndrome',
   'Accuracy / crit / dodge loss, or lost turns.', '명중·치명·회피 감소, 또는 턴 날림.')
_t(2, 'Bloodthirsty, Dacnomania, Necromania, Paranormania, Hylomania, Plutomania, Ablutomania, Dipsomania, Sitiomania, Guilty Conscience, Hagiomania, Hieromania',
   'Forced curio interaction (35-40%) on one curio type (GP lists all as avoid). Less bad than the all-curio ones, and no loot theft.',
   '특정 종류 큐리오에 35~40% 강제 상호작용 (GP는 모두 회피 권장). 전체 큐리오형보다 덜 나쁘고, 전리품은 안 훔침.')
_t(2, 'Infirm, Lygophobia, Phengophobia, Thanatophobia, Perfectionist, Ruminator',
   'Less healing received, or extra stress in common situations.', '받는 치유 감소, 또는 흔한 상황에서 스트레스 추가.')
_t(2, 'Ruins Phobe, Warrens Phobe, Weald Phobe, Cove Phobe', '+20% stress in that region. Only matters if the hero goes there.',
   '해당 지역 스트레스 +20%. 그 지역에 갈 영웅이면 치료.')
_t(2, 'Fear of Beasts, Fear of Eldritch, Fear of Mankind, Fear of Unholy, Zoophobia, Automatonophobia, Satanophobia',
   'Extra stress (and -ACC for "Fear of") vs one enemy type. Treat if your region is full of that type.',
   '특정 적 종류 상대로 스트레스 증가 ("Fear of"는 명중도 -10). 그 적이 많은 지역에 간다면 치료.')
_t(2, 'Love Interest', 'Will only use the Brothel (a Tavern upgrade) for stress relief: often unavailable early.',
   '스트레스 해소를 사창가(주점 시설)만 이용. 초반에는 열리지 않았거나 자리가 없을 때가 많음.')
_t(3, 'God Fearing, Enlightened, Flagellant, Tippler, Gambler',
   'Only one stress-relief activity in town. Fine as long as that building has a free slot.',
   '마을 스트레스 해소를 한 시설만 이용. 그 시설에 자리만 있으면 문제 없음.')
_t(3, 'Witness, Unquiet Mind, Faithless, Resolution, Known Cheat, Deviant Tastes',
   'Bans one town activity; the others still work.', '마을 시설 하나만 금지. 나머지는 그대로 이용 가능.')
_t(3, 'Bad Gambler', 'Only matters if you gamble.', '도박을 할 때만 영향.')
_t(3, 'Antsy, Mercurial, Germophobe, Nervous Bleeder, Risktaker, Soft, Sickly, Anemic, Thin Blooded, Ashen, Shocker, Dud Hitter',
   'Small or situational effect. Fix only when nothing worse is waiting.', '효과가 작거나 상황 한정. 더 나쁜 기벽이 없을 때만 치료.')
_t(3, 'Tone Deaf, Scientific, Ascetic', 'Only matters with a Jester / Vestal / Occultist in the party.',
   '파티에 광대 / 성녀 / 오컬티스트가 있을 때만 영향.')
_t(3, 'Bad Healer', 'Treat first on a healer (Vestal, Occultist, Arbalest/Musketeer bandage, Houndmaster); harmless on others.',
   '힐러(성녀, 오컬티스트, 석궁/머스킷 붕대, 사냥개 조련사)라면 우선 치료. 나머지 직업은 무해.')

# ---------- universal positive locks ----------
LOCK = {
    'Quick Reflexes': ('Permanent +2 SPD: acting first matters for every class (GP, S, O).', '항상 속도 +2. 선공은 모든 직업에 중요 (GP, S, O).'),
    'Steady': ('-10% stress from everything (GP, H).', '모든 스트레스 -10% (GP, H).'),
    'Tough': ('+10% max HP (GP, H, G).', '최대 HP +10% (GP, H, G).'),
    'Hard Skinned': ('+10% PROT; best on front-liners (GP, H, O).', '방어 +10%. 전열에 특히 좋음 (GP, H, O).'),
    'Evasive': ('+5 DODGE at all times (GP).', '항상 회피 +5 (GP).'),
    'Luminous': ('+2 SPD and +5 DODGE at all times.', '항상 속도 +2, 회피 +5.'),
    'On Guard': ('+4 SPD, +5 DODGE on round 1 (GP, S). O dislikes first-round speed quirks.', '1라운드 속도 +4, 회피 +5 (GP, S). O는 1라운드 한정 속도 기벽을 비추.'),
    'Quickdraw': ('+4 SPD on round 1 (GP, S).', '1라운드 속도 +4 (GP, S).'),
    'Slugger': ('+10% melee damage (GP, S). Melee heroes only.', '근접 피해 +10% (GP, S). 근접 영웅 전용.'),
    'Precise Striker': ('+5% melee crit (GP, S). Melee heroes only.', '근접 치명 +5% (GP, S). 근접 영웅 전용.'),
    'Unerring': ('+10% ranged damage (GP, H). Ranged heroes only.', '원거리 피해 +10% (GP, H). 원거리 영웅 전용.'),
    'Eagle Eye': ('+5% ranged crit (GP, H). Ranged heroes only.', '원거리 치명 +5% (GP, H). 원거리 영웅 전용.'),
    'Hot to Trot': ('Big round-1 damage/ACC/crit spike (G, H).', '1라운드 피해·명중·치명 대폭 상승 (G, H).'),
}

# ---------- per class ----------
# lock / avoid: list of (quirk, src, why_en, why_ko). Quirk names must exist in quirks.tsv.
MELEE_AVOID = [('Torn Rotator', 'J', 'Melee damage down.', '근접 피해 감소.'),
               ('Weak Grip', 'J', 'Melee crit down.', '근접 치명 감소.')]
RANGED_AVOID = [('Scattering', 'J', 'Ranged damage down.', '원거리 피해 감소.'),
                ('Lazy Eye', 'J', 'Ranged accuracy down.', '원거리 명중 감소.'),
                ('Flawed Release', 'J', 'Ranged crit down.', '원거리 치명 감소.')]
HEALER_AVOID = [('Bad Healer', 'J', '-20% to their heals.', '치유량 -20%.')]
TANK_AVOID = [('Fragile', 'J', 'Less HP on the hero taking the hits.', '맞는 역할인데 HP 감소.'),
              ('Clumsy', 'J', 'Dodge down on the hero taking the hits.', '맞는 역할인데 회피 감소.')]

CLASSES = [
 dict(id='crusader', en='Crusader', ko='성전사', role_en='Front-line melee, anti-Unholy, stress heal (Inspiring Cry)',
      role_ko='전열 근접, 부정(Unholy) 특화, 스트레스 회복 (Inspiring Cry)',
      lock=[('Unholy Slayer', 'H, O', 'His skills already favour Unholy targets; Ruins is full of them.', '스킬이 부정 상대에 강함. 폐허에 부정 적이 많음.'),
            ('Hard Skinned', 'H, G, O', 'He sits in rank 1-2 and takes hits.', '1~2열에서 맞는 역할.'),
            ('Tough', 'H', 'More HP for a tank.', '탱커 HP 증가.'),
            ('Slugger', 'S', 'All main attacks are melee.', '주력 공격이 모두 근접.'),
            ('Warrior of Light', 'S, J', 'Crusader parties usually keep the torch high.', '성전사 파티는 보통 횃불을 높게 유지.')],
      avoid=MELEE_AVOID + TANK_AVOID + [('Slow Reflexes', 'J', 'Already slow (base SPD 1).', '기본 속도 1로 이미 느림.')],
      tip_en='Slow by default, so speed quirks help less than damage/defense ones.', tip_ko='원래 느려서 속도 기벽보다 피해·방어 기벽이 효율적.'),
 dict(id='highwayman', en='Highwayman', ko='노상강도', role_en='Hybrid: Pistol Shot / Grapeshot (ranged) and Wicked Slice / Point Blank (melee)',
      role_ko='혼합형: 권총·산탄 (원거리) + 베기·근접 사격 (근접)',
      lock=[('Quick Reflexes', 'H, O', 'Speed lets him kill before enemies act.', '선공으로 적이 행동하기 전에 처치.'),
            ('Deadly', 'H', 'Crit on both melee and ranged skills.', '근접·원거리 모두 치명 증가.'),
            ('Luminous', 'H', '+2 SPD, +5 DODGE.', '속도 +2, 회피 +5.'),
            ('Natural Swing', 'G', '+5 ACC on all skills.', '모든 스킬 명중 +5.'),
            ('Tough', 'G', 'Low base HP (23 at level 0).', '기본 HP가 낮음 (0레벨 23).')],
      avoid=[('Slow Reflexes', 'J', 'Speed is his main asset.', '속도가 핵심.'), ('Off Guard', 'J', 'Loses the first-round edge.', '1라운드 선공을 잃음.'),
             ('The Yips', 'J', 'Accuracy down on everything.', '모든 명중 감소.'), ('Fragile', 'J', 'Already low HP.', '이미 HP가 낮음.')],
      tip_en='Mixed melee/ranged, so prefer quirks that apply to all skills (Deadly, Natural Swing) over melee-only or ranged-only ones.',
      tip_ko='근접·원거리 혼합이라 한쪽 전용 기벽보다 전체 적용 기벽 (Deadly, Natural Swing)이 낫다.'),
 dict(id='plague_doctor', en='Plague Doctor', ko='역병 의사', role_en='Back-line: blight, stuns (Blinding Gas), small heals, cures bleed/blight',
      role_ko='후열: 중독, 기절 (Blinding Gas), 소량 치유, 출혈·중독 해제',
      lock=[('Quick Reflexes', 'O', 'Blinding Gas must land before the back row acts.', 'Blinding Gas는 적 후열보다 먼저 써야 의미 있음.'),
            ('Early Riser', 'O', '+2 SPD with the torch above 75.', '횃불 75 초과 시 속도 +2.'),
            ('Steady', 'H', 'Less stress; she is often the stress sink.', '스트레스 감소.'),
            ('Photomania', 'H', '-20% stress in bright light.', '밝을 때 스트레스 -20%.'),
            ('Natural Eye', 'G', '+5 ranged ACC for blights/stuns.', '원거리 명중 +5 (중독·기절 적중).')],
      avoid=RANGED_AVOID[1:2] + [('Slow Reflexes', 'J', 'Late stuns are wasted.', '늦은 기절은 의미 없음.'), ('Off Guard', 'J', 'Loses round-1 stun.', '1라운드 기절 타이밍 놓침.'), ('Slowdraw', 'J', 'Same.', '동일.')],
      tip_en='Speed is king: a fast Blinding Gas on round 1 shuts down the enemy back row.',
      tip_ko='속도가 최우선: 1라운드에 Blinding Gas를 먼저 넣으면 적 후열이 묶임.'),
 dict(id='vestal', en='Vestal', ko='성녀', role_en='Main healer, back line (Divine Grace, Divine Comfort)', role_ko='주 힐러, 후열',
      lock=[('Quick Reflexes', 'O', 'Heal before enemies hit again.', '적이 다시 때리기 전에 치유.'),
            ('Early Riser', 'G', 'G\'s top Vestal pick (+2 SPD in bright light).', 'G의 성녀 1순위 (밝을 때 속도 +2).'),
            ('Hippocratic', 'H', '+20% healing done.', '치유량 +20%.'),
            ('Hard Noggin', 'H, O', 'A stunned healer loses a whole turn.', '힐러가 기절하면 한 턴 통째로 손해.'),
            ('Steady', 'G', 'Less stress.', '스트레스 감소.'),
            ('Unyielding', 'O', 'Survive Death\'s Door more often.', '죽음의 문턱 생존률 증가.')],
      avoid=HEALER_AVOID + [('Slow Reflexes', 'J', 'Late heals.', '치유가 늦어짐.'), ('Shocker', 'J', 'Stuns lock out heals.', '기절 저항 감소.')],
      tip_en='Speed and stun resist keep heals flowing; damage quirks are wasted on her.', tip_ko='속도·기절 저항이 핵심. 피해 기벽은 낭비.'),
 dict(id='abomination', en='Abomination', ko='어보미네이션', role_en='Melee bruiser, transforms (party stress)', role_ko='근접 딜러, 변신 (파티 스트레스 유발)',
      lock=[('Steady', 'H, O, S', 'Transforming stresses him.', '변신하면 스트레스를 받음.'),
            ('Photomania', 'H, O', '-20% stress in bright light.', '밝을 때 스트레스 -20%.'),
            ('Hot to Trot', 'G', 'G\'s top pick for burst.', 'G의 1순위 (폭딜).'),
            ('Slugger', 'S', 'Melee damage.', '근접 피해.')],
      avoid=MELEE_AVOID + [('Nervous', 'J', 'He already gains stress.', '이미 스트레스를 받는 직업.')],
      tip_en='Sources split between stress (H, O, S) and damage (G).', tip_ko='출처 의견 갈림: 스트레스 관리 (H, O, S) vs 피해 (G).'),
 dict(id='antiquarian', en='Antiquarian', ko='골동품 수집가', role_en='Support / treasure finder', role_ko='보조 / 보물 수집',
      lock=[('Quick Reflexes', 'G, O', 'She acts for buffs and guards: speed matters.', '버프·보호에 속도 중요.'),
            ('Evasive', 'G', 'Survives in the back row.', '후열 생존.'),
            ('Early Riser', 'O', 'Speed.', '속도.'),
            ('Unyielding', 'O', 'Low HP class.', 'HP가 낮은 직업.')],
      avoid=[('Slow Reflexes', 'J', 'Speed down.', '속도 감소.'), ('Fragile', 'J', 'Very low HP.', 'HP가 매우 낮음.')],
      tip_en='H suggests scouting/scrounger quirks if she is purely a treasure carrier.', tip_ko='보물 수집 전용이면 H는 탐색·수집 기벽 추천.'),
 dict(id='arbalest', en='Arbalest', ko='석궁 저격수', role_en='Back-line ranged damage, bandage heal', role_ko='후열 원거리 딜러, 붕대 치유',
      lock=[('Eagle Eye', 'H, G, O, S', 'All sources agree.', '모든 출처 일치.'), ('Unerring', 'H, G, S', 'Ranged damage.', '원거리 피해.'),
            ('Deadly', 'S', 'Crit.', '치명.'), ('Eldritch Slayer', 'O', 'Cove/Darkest Dungeon.', '해안·다키스트 던전.')],
      avoid=RANGED_AVOID + HEALER_AVOID, tip_en='', tip_ko=''),
 dict(id='bounty_hunter', en='Bounty Hunter', ko='현상금 사냥꾼', role_en='Melee damage, anti-Human, marks', role_ko='근접 딜러, 인간 특화, 표식',
      lock=[('Man Slayer', 'H, O, S', 'Skills already favour Human targets.', '스킬이 인간 상대 특화.'), ('Mankind Hater', 'H, G, S', 'Same.', '동일.'),
            ('Precise Striker', 'G, S', 'Melee crit.', '근접 치명.'), ('Quick Reflexes', 'O', 'Speed.', '속도.')],
      avoid=MELEE_AVOID, tip_en='', tip_ko=''),
 dict(id='grave_robber', en='Grave Robber', ko='도굴꾼', role_en='Hybrid dodge / crit damage', role_ko='회피·치명 혼합 딜러',
      lock=[('Deadly', 'H, S', 'Crit build.', '치명 빌드.'), ('Evasive', 'H', 'Dodge build.', '회피 빌드.'), ('On Guard', 'H, G', 'Round-1 speed + dodge.', '1라운드 속도·회피.'),
            ('Eldritch Slayer', 'H, O', '', ''), ('Natural', 'G', 'Only if you run her without trinkets.', '장신구 없이 쓸 때만.')],
      avoid=[('Clumsy', 'J', 'Dodge build.', '회피 빌드.'), ('Slow Reflexes', 'J', 'Speed.', '속도.')], tip_en='', tip_ko=''),
 dict(id='hellion', en='Hellion', ko='헬리온', role_en='Melee damage', role_ko='근접 딜러',
      lock=[('Precise Striker', 'H, S', 'Melee crit.', '근접 치명.'), ('Slugger', 'G, S', 'Melee damage.', '근접 피해.'), ('Deadly', 'H, G', 'Crit.', '치명.'),
            ('Natural Swing', 'H', 'ACC.', '명중.'), ('Warrior of Light', 'S', 'Bright-light parties.', '밝은 파티.')],
      avoid=MELEE_AVOID, tip_en='', tip_ko=''),
 dict(id='houndmaster', en='Houndmaster', ko='사냥개 조련사', role_en='Anti-Beast, guard, stress heal; ranged-type attacks', role_ko='짐승 특화, 보호, 스트레스 회복',
      lock=[('Beast Slayer', 'H, O', 'Skills favour Beasts; Weald/Warrens.', '짐승 특화. 잡목숲·사육장.'), ('Beast Hater', 'H', '', ''), ('Hard Noggin', 'O', '', ''),
            ('Quick Reflexes', 'O', '', ''), ('Luminous', 'G', '', ''), ('Weald Tactician', 'G', '', '')],
      avoid=[('Fear of Beasts', 'J', 'Fights his favourite targets.', '주력 상대가 짐승.')] + HEALER_AVOID, tip_en='', tip_ko=''),
 dict(id='jester', en='Jester', ko='광대', role_en='Melee/stress heal (Inspiring Tune), speed buffs', role_ko='근접, 스트레스 회복 (Inspiring Tune), 속도 버프',
      lock=[('Evasive', 'H, O', '', ''), ('Quick Reflexes', 'O', '', ''), ('Night Owl', 'G', 'Dark-torch runs.', '어두운 횃불 운영 시.'), ('Lurker', 'G', 'Dark-torch runs.', '어두운 횃불 운영 시.')],
      avoid=MELEE_AVOID, tip_en='Party members with Tone Deaf get less from his stress heal.', tip_ko='파티원 중 Tone Deaf가 있으면 스트레스 회복 효과 감소.'),
 dict(id='leper', en='Leper', ko='나병 환자', role_en='Rank 1 heavy melee, low accuracy', role_ko='1열 고피해 근접, 명중 낮음',
      lock=[('Natural Swing', 'H, O', 'Fixes his accuracy.', '낮은 명중 보완.'), ('Hot to Trot', 'H', '', ''), ('Fated', 'G', 'Turns misses into hits.', '빗나감을 명중으로.'),
            ('Tough', 'S', '', ''), ('Hard Skinned', 'S', '', '')],
      avoid=[('The Yips', 'J', 'Accuracy is his weak point.', '명중이 약점.')] + MELEE_AVOID, tip_en='', tip_ko=''),
 dict(id='man_at_arms', en='Man-at-Arms', ko='병사 (Man-at-Arms)', role_en='Tank / guard / riposte', role_ko='탱커 / 보호 / 반격',
      lock=[('Tough', 'H, G, S', '', ''), ('Hard Skinned', 'H, O, S', '', ''), ('Hard Noggin', 'H, O', '', ''), ('Evasive', 'S', '', '')],
      avoid=TANK_AVOID, tip_en='', tip_ko=''),
 dict(id='musketeer', en='Musketeer', ko='머스킷병', role_en='Back-line ranged (Arbalest variant)', role_ko='후열 원거리 (석궁 저격수 변형)',
      lock=[('Eagle Eye', 'H', '', ''), ('Unerring', 'H', '', ''), ('Hippocratic', 'H', 'If used as a healer.', '힐러로 쓸 때.')],
      avoid=RANGED_AVOID, tip_en='Only H covers her.', tip_ko='H만 다룸.'),
 dict(id='occultist', en='Occultist', ko='오컬티스트', role_en='Healer (Wyrd Reconstruction) / anti-Eldritch / marks', role_ko='힐러 / 이계 특화 / 표식',
      lock=[('Hippocratic', 'H, G', '', ''), ('Eldritch Slayer', 'H, G, O, S', '', ''), ('Quick Reflexes', 'O', '', ''), ('Unyielding', 'O', '', '')],
      avoid=HEALER_AVOID, tip_en='Party members with Ascetic get less from his heal.', tip_ko='파티원 중 Ascetic이 있으면 치유 효과 감소.'),
 dict(id='flagellant', en='Flagellant', ko='고행자', role_en='Low-HP melee damage (Crimson Court)', role_ko='저체력 근접 딜러 (Crimson Court)',
      lock=[('Last Gasp', 'H, G, S', 'He spends time below 50% HP.', '50% HP 미만에서 활동.'), ('Second Wind', 'H, S', '', ''), ('Clutch Hitter', 'H', '', ''),
            ('Clotter', 'H', 'Bleed resist.', '출혈 저항.'), ('Stress Faster', 'G', '', '')],
      avoid=[('Tuckered Out', 'J', 'Hits exactly his low-HP playstyle.', '저체력 운영을 정면으로 방해.'), ('Winded', 'J', '', ''), ('Dud Hitter', 'J', '', '')],
      tip_en='Prefer "below 50% HP" quirks; "above X HP" ones are wasted.', tip_ko='"HP 50% 미만" 기벽 우선, "HP 높을 때" 기벽은 낭비.'),
 dict(id='shieldbreaker', en='Shieldbreaker', ko='방패파괴자', role_en='Armor-piercing melee (Shieldbreaker DLC)', role_ko='방어 관통 근접 (Shieldbreaker DLC)',
      lock=[('Tough', 'H', '', ''), ('Hard Skinned', 'H', '', ''), ('Clotter', 'H', '', ''), ('Thick Blooded', 'H', '', ''), ('Photomania', 'G', '', '')],
      avoid=MELEE_AVOID, tip_en='', tip_ko=''),
 dict(id='duelist', en='Duelist', ko='결투가', role_en="Fast riposte fighter with two stances (The Fire's Edge DLC, 2026). All 7 skills are available; stance decides which are usable.",
      role_ko="반격(Riposte) 특화 고속 딜러, 방어·공격 두 자세 전환 (The Fire's Edge DLC, 2026). 스킬 7개를 모두 쓰고, 자세에 따라 쓸 수 있는 스킬이 바뀜.",
      lock=[('Quick Reflexes', 'J', 'Speed: she is built to act first and reposition.', '선공·자리 이동이 핵심이라 속도.'),
            ('Evasive', 'J', 'Low HP and dodge-based defense (wiki: low HP and DODGE).', 'HP·회피가 낮아 (위키) 회피 보강.'),
            ('Deadly', 'J', 'Mixed melee/ranged skills, so an all-skills crit quirk.', '근접·원거리 혼합이라 전체 치명 기벽.'),
            ('Natural Swing', 'J', '+5 ACC on all skills.', '모든 스킬 명중 +5.'),
            ('Tough', 'J', 'Low max HP.', '최대 HP가 낮음.')],
      avoid=[('Slow Reflexes', 'J', 'Speed down.', '속도 감소.'), ('Clumsy', 'J', 'Dodge down.', '회피 감소.'), ('Fragile', 'J', 'Already low HP.', '이미 HP가 낮음.'),
             ('Off Guard', 'J', 'Round-1 speed and dodge down.', '1라운드 속도·회피 감소.')],
      tip_en='New class: no community build guides yet; picks here are reasoning from the wiki description.', tip_ko='신규 직업이라 커뮤니티 공략이 아직 적음. 여기 추천은 위키 설명을 바탕으로 한 판단.'),
 dict(id='runaway', en='Runaway', ko='도망자', role_en="Burn damage-over-time and torch light, best in ranks 2-3; hides in the back with Run and Hide (The Fire's Edge DLC, 2026).",
      role_ko="화상(Burn) 지속 피해와 횃불 회복, 2~3열이 주 위치. Run and Hide로 뒤로 빠져 은신 (The Fire's Edge DLC, 2026).",
      lock=[('Quick Reflexes', 'W', 'Wiki strategy: speed is key, Burn needs her to act early.', '위키 공략: 속도가 핵심. 먼저 행동해야 화상이 빨리 쌓임.'),
            ('Luminous', 'W', 'Named by the wiki strategy page (+2 SPD, +5 DODGE).', '위키 공략 추천 (속도 +2, 회피 +5).'),
            ('Early Riser', 'W', 'Named by the wiki strategy page; +2 SPD above 75 torch, and her skills add torch.', '위키 공략 추천. 횃불 75 초과 시 속도 +2, 본인 스킬이 횃불을 올림.'),
            ('Eagle Eye', 'W', 'Wiki strategy: boosts Firefly (ranged).', '위키 공략: Firefly(원거리) 강화.'),
            ('Tough', 'J', 'Average HP (22 at level 0).', 'HP 보통 (0레벨 22).')],
      avoid=[('Slow Reflexes', 'W', 'Wiki strategy: remove speed-down quirks early.', '위키 공략: 속도 감소 기벽은 일찍 치료.'),
             ('Off Guard', 'J', 'Round-1 speed down.', '1라운드 속도 감소.'), ('Nocturnal', 'J', '-2 SPD above 75 torch, and her skills raise the torch.', '횃불 75 초과 시 속도 -2인데 본인 스킬이 횃불을 올림.'), ('Fragile', 'J', '', '')],
      tip_en="Stun and enemy-moving partners (Occultist, Plague Doctor, Bounty Hunter) fit her; two Runaways stack Burn for Backdraft (wiki strategy).",
      tip_ko="기절·적 이동 스킬을 가진 동료(오컬티스트, 역병 의사, 현상금 사냥꾼)와 궁합이 좋음. 도망자 2명이면 화상이 더 쌓여 Backdraft가 강해짐 (위키 공략)."),
]

# ---------- recruit scoring inputs ----------
# kind: which attack-type quirks apply (melee / ranged / hybrid). healer: Bad Healer matters.
# skills: the 7 combat skills in the order the game shows them. core: the ones a usable
# standard build needs (J: our judgement). A missing core skill can be bought at the Guild.
RECRUIT = {
 'runaway': dict(rec=['Firefly', 'Run and Hide', 'Hearthlight', 'Controlled Burn'], rec_en="Mid/back ranks. Run and Hide is almost always equipped (wiki strategy). Firefly and Controlled Burn apply Burn from range, Hearthlight lights the torch and buffs the party's ACC/CRIT vs Burning. Searing Strike is her front-rank attack; Backdraft cashes in big Burn stacks.", rec_ko="중·후열용. Run and Hide는 거의 항상 장착 (위키 공략). Firefly·Controlled Burn은 원거리 화상, Hearthlight는 횃불 + 파티 명중·화상 대상 치명 버프. Searing Strike는 앞열 공격, Backdraft는 화상을 많이 쌓은 뒤 터뜨리는 스킬.", kind='hybrid',
                skills=['Searing Strike', 'Firefly', 'Run and Hide', 'Ransack', 'Hearthlight', 'Controlled Burn', 'Backdraft'],
                core=['Firefly', 'Run and Hide', 'Hearthlight']),
 'duelist': dict(kind='hybrid', all_skills=True, skills=['Anticipation', 'Touché', 'Feint', 'Disengage', 'Flèche', 'Coup de Grâce', 'The Boot']),
 'crusader': dict(rec=['Smite', 'Zealous Accusation', 'Stunning Blow', 'Inspiring Cry'], rec_en="Rank 1-2 tank. Inspiring Cry is his stress heal and Death's Door revive (GP). Holy Lance only works from rank 3-4 (GP).", rec_ko='1~2열 탱커. Inspiring Cry는 스트레스 회복 겸 죽음의 문턱 구출용 (GP). Holy Lance는 3~4열에서만 쓸 수 있음 (GP).', kind='melee', skills=['Smite', 'Zealous Accusation', 'Stunning Blow', 'Holy Lance', 'Bulwark of Faith', 'Battle Heal', 'Inspiring Cry'],
                  core=['Smite', 'Zealous Accusation', 'Stunning Blow']),
 'highwayman': dict(rec=['Wicked Slice', 'Pistol Shot', 'Point Blank Shot', 'Open Vein'], rec_en="Point Blank Shot is his strongest hit but needs rank 1 and pushes him back; swap in Duelist's Advance to walk forward again (GP).", rec_ko="Point Blank Shot이 최강 공격이지만 1열에서만 쓸 수 있고 쓰면 뒤로 밀려남. 다시 앞으로 나오려면 Duelist's Advance로 교체 (GP).", kind='hybrid', skills=['Wicked Slice', 'Pistol Shot', 'Point Blank Shot', 'Grapeshot Blast', 'Tracking Shot', "Duelist's Advance", 'Open Vein'],
                    core=['Wicked Slice', 'Pistol Shot', "Duelist's Advance"]),
 'plague_doctor': dict(rec=['Noxious Blast', 'Plague Grenade', 'Blinding Gas', 'Battlefield Medicine'], rec_en='Blinding Gas (back-row stun) is the key skill. Battlefield Medicine heals little but cures blight/bleed; Disorienting Blast is a strong alternative (GP).', rec_ko='Blinding Gas (후열 기절)가 핵심. Battlefield Medicine은 치유량은 적지만 중독·출혈 해제용. Disorienting Blast도 강력한 대안 (GP).', kind='ranged', skills=['Noxious Blast', 'Plague Grenade', 'Blinding Gas', 'Incision', 'Battlefield Medicine', 'Emboldening Vapours', 'Disorienting Blast'],
                       core=['Noxious Blast', 'Blinding Gas', 'Battlefield Medicine']),
 'vestal': dict(rec=['Dazzling Light', 'Divine Grace', 'Divine Comfort', 'Judgement'], rec_en='Judgement heals her when it hits; Dazzling Light stuns and adds torch light (GP). Divine Comfort is weak at low ranks but the only party heal.', rec_ko='Judgement는 적중 시 자기 회복, Dazzling Light는 기절 + 횃불 회복 (GP). Divine Comfort는 초반 랭크에선 약하지만 유일한 광역 치유.', kind='ranged', healer=True, skills=['Mace Bash', 'Dazzling Light', 'Divine Grace', 'Divine Comfort', 'Judgement', 'Illumination', 'Hand of Light'],
                core=['Divine Grace', 'Divine Comfort', 'Judgement']),
 'abomination': dict(kind='melee'),
 'antiquarian': dict(kind='hybrid', skills=['Nervous Stab', 'Festering Vapours', 'Invigorating Vapours', 'Protect Me', 'Flashpowder', 'Get Down!', 'Fortifying Vapours'],
                     core=['Protect Me', 'Invigorating Vapours', 'Fortifying Vapours']),
 'arbalest': dict(kind='ranged', healer=True, skills=['Sniper Shot', 'Suppressing Fire', 'Flashbang', "Sniper's Mark", 'Battlefield Bandage', 'Rallying Flare', 'Blindfire'],
                  core=['Sniper Shot', "Sniper's Mark", 'Battlefield Bandage']),
 'bounty_hunter': dict(kind='melee', skills=['Collect Bounty', 'Mark for Death', 'Come Hither', 'Uppercut', 'Flashbang', 'Finish Him', 'Caltrops'],
                       core=['Collect Bounty', 'Mark for Death', 'Uppercut']),
 'grave_robber': dict(kind='hybrid', skills=['Pick to the Face', 'Lunge', 'Flashing Daggers', 'Poison Dart', 'Thrown Dagger', 'Shadow Fade', 'Toxin Trickery'],
                      core=['Lunge', 'Thrown Dagger', 'Shadow Fade']),
 'hellion': dict(kind='melee', skills=['Wicked Hack', 'Iron Swan', 'Barbaric YAWP!', 'If It Bleeds', 'Breakthrough', 'Adrenaline Rush', 'Bleed Out'],
                 core=['Wicked Hack', 'Iron Swan', 'Adrenaline Rush']),
 'houndmaster': dict(rec=['Hound\'s Rush', 'Target Whistle', 'Cry Havoc', 'Blackjack'], rec_en='Cry Havoc (party stress heal, 65%) is one of his best (GP). Lick Wounds is a fine swap for Blackjack; Guard Dog can backfire (GP).', rec_ko='Cry Havoc (파티 스트레스 회복, 65%)가 핵심 (GP). Blackjack 대신 Lick Wounds도 가능. Guard Dog은 역효과 날 수 있음 (GP).', kind='ranged', healer=True, skills=["Hound's Rush", "Hound's Harry", 'Target Whistle', 'Cry Havoc', 'Guard Dog', 'Lick Wounds', 'Blackjack'],
                     core=["Hound's Rush", 'Target Whistle', 'Cry Havoc']),
 'jester': dict(kind='melee', skills=['Dirk Stab', 'Harvest', 'Slice Off', 'Battle Ballad', 'Inspiring Tune', 'Solo', 'Finale'],
                core=['Dirk Stab', 'Battle Ballad', 'Inspiring Tune']),
 'leper': dict(kind='melee', skills=['Chop', 'Hew', 'Purge', 'Revenge', 'Withstand', 'Solemnity', 'Intimidate'],
               core=['Chop', 'Hew', 'Revenge']),
 'man_at_arms': dict(kind='melee', skills=['Crush', 'Rampart', 'Bellow', 'Defender', 'Retribution', 'Command', 'Bolster'],
                     core=['Rampart', 'Defender', 'Bolster']),
 'musketeer': dict(kind='ranged', healer=True),
 'occultist': dict(kind='ranged', healer=True, skills=['Sacrificial Stab', 'Abyssal Artillery', 'Weakening Curse', 'Wyrd Reconstruction', 'Vulnerability Hex', 'Hands from the Abyss', "Daemon's Pull"],
                   core=['Wyrd Reconstruction', 'Weakening Curse', 'Vulnerability Hex']),
 'flagellant': dict(kind='melee', skills=['Punish', 'Rain of Sorrows', 'Exsanguinate', 'Redeem', 'Suffer', 'Reproach', 'Endure'],
                    core=['Punish', 'Rain of Sorrows', 'Exsanguinate']),
 'shieldbreaker': dict(rec=['Pierce', 'Puncture', "Adder's Kiss", 'Impale'], rec_en="Front line, rank 1-2. Pierce and Puncture step her forward, Adder's Kiss and Impale step her back, so she shuttles between rank 1 and 2. Serpent Sway (2 blocks) is the usual swap; Captivate is rarely used (Steam threads, 2017-18).", rec_ko="전열 1~2열. Pierce·Puncture는 앞으로 1칸, Adder's Kiss·Impale은 뒤로 1칸 이동해서 1열과 2열을 오가며 싸움. 흔한 교체 스킬은 Serpent Sway(공격 2회 막기). Captivate는 잘 안 씀 (Steam 토론, 2017~18).", kind='melee', skills=['Pierce', 'Puncture', "Adder's Kiss", 'Impale', 'Expose', 'Captivate', 'Serpent Sway'],
                       core=['Pierce', 'Puncture', 'Impale']),
}
