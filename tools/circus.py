"""The Butcher's Circus (PvP) data: heroes, skills and Ringmaster trinkets.

Numbers: darkestdungeon.wiki.gg "<Hero>/Butcher's Circus" pages and
"Trinkets (Darkest Dungeon)/Butcher's Circus" (CC BY-SA), read 2026-12-22.
Korean names: data/official-names.json (game localization files) only.
"""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))

# Circus skills the wiki lists under a new name -> the campaign skill they replace.
# The game files give us no separate Korean name for these, so the page shows the campaign one.
RENAMED = {
    'Take Cover': 'Get Down!', 'Rejuvenating Vapours': 'Fortifying Vapours', 'Illuminating Flare': 'Rallying Flare',
    'Bulwark of Light': 'Bulwark of Faith', 'Rally to the Flame': 'Battle Heal', 'Panic Darts': 'Poison Darts',
    'Terrifying YAWP!': 'Barbaric YAWP!', 'Vendetta': 'Tracking Shot', 'Mortal Wound': 'Slice Off',
    'Quickdraw': 'Sidearm', 'Ranging Shot': 'Skeet Shot',
}

# id: hp, dodge, prot%, crit%, dmg, resists (stun, move, blight, bleed, debuff, deathblow), one-line role, skills
# skill line: name | damage mod | accuracy | crit mod | effect   ("-" = not applicable)
HEROES = {
'crusader': (45, 5, 15, 7, '10-16', (20, 25, 10, 70, 10, 75),
 '앞줄 탱커 겸 스트레스 회복 담당. 스트레스 파티를 상대하는 핵심 카드.', '''
Smite|0|90|8|
Zealous Accusation|-30|90|0|스트레스 +20
Stunning Blow|-50|100|4|기절
Bulwark of Light|-|-|-|아군 전체 방어 +20% (전투 내내) · 전투당 1회
Rally to the Flame|-|-|-|대상 약 4~6 회복, 자신 약 4 회복, 둘 다 약화 해제 · 혼자 남으면 사용 불가
Holy Lance|0|90|10.5|앞으로 1칸
Inspiring Cry|-|-|-|스트레스 -25, 공포 해제, 미덕 확률 +15% (5라운드)'''),
'highwayman': (36, 15, 0, 9, '7-14', (20, 25, 30, 30, 30, 75),
 '반격과 단일 피해 담당. 복수(Vendetta)로 명중을 올린 뒤 싸움.', '''
Wicked Slice|15|90|9|죽음의 일격 확률 +20%
Pistol Shot|-15|90|11.5|표식 대상에게 피해 +70%
Point Blank Shot|50|110|9|밀치기 1, 죽음의 일격 확률 +30%, 자신은 뒤로 1칸
Grapeshot Blast|-50|80|-5|스트레스 +15
Vendetta|-80|125|1|은신 무시, 대상 회피 -20. 자신 명중 +10·치명타 +8%·피해 +30% (전투 내내) · 전투당 1회
Duelist's Advance|-20|100|9|앞으로 1칸, 반격 3라운드 (피해 -15%, 치명타 +5%, 기본 명중 85)
Open Vein|-15|100|4|출혈 4 × 3라운드'''),
'plague_doctor': (31, 5, 0, 6, '6-11', (20, 5, 70, 10, 35, 75),
 '중독과 스트레스를 같이 거는 뒷줄. 기절이 전부 사라져 본편보다 약해졌다는 평이 많음.', '''
Noxious Blast|-80|95|9|중독 6 × 3라운드, 스트레스 +20
Plague Grenade|-90|95|4|중독 5 × 3라운드, 스트레스 +8
Blinding Gas|-100|95|-|스트레스 +25, 명중 -20
Incision|0|85|9|출혈 4 × 3라운드
Battlefield Medicine|-|-|-|3 회복, 중독·출혈 해제
Emboldening Vapours|-|-|-|피해 +25%, 명중 +10 (전투 내내) · 전투당 2회
Disorienting Blast|-100|95|-|스트레스 +30, 위치 섞기, 멍해짐 1라운드, 적 시체 제거'''),
'vestal': (37, 5, 0, 5, '7-12', (25, 20, 40, 40, 10, 75),
 '회복량이 가장 안정적인 힐러. 이리 오너라 같은 끌기에 앞줄로 나오면 약해짐.', '''
Mace Bash|0|90|4|멍해짐
Judgement|-25|90|9|자신 5 회복
Dazzling Light|-75|100|9|기절, 스트레스 +8
Illumination|-75|100|-|은신 해제, 회피 -30, 스트레스 +10
Hand of Light|-30|90|5|자신의 근접 기술에 명중 +10·피해 +35%·죽음의 일격 확률 +15% (4라운드)
Divine Grace|-|-|-|11~14 회복, 공포 해제
Divine Comfort|-|-|-|4~5 회복'''),
'hellion': (39, 10, 0, 9, '8-17', (55, 15, 10, 10, 50, 75),
 '함성이 스트레스 공격으로 바뀜. 돌파와 출혈은 쓰면 자신이 멍해짐.', '''
Wicked Hack|0|90|8|죽음의 일격 확률 +30%
Iron Swan|0|90|7|죽음의 일격 확률 +40%
Terrifying YAWP!|-100|110|-|스트레스 +20, 명중 -15
If It Bleeds|-35|80|4|출혈 4 × 3라운드
Breakthrough|-50|90|3|앞으로 1칸, 자신 피해 -10%·멍해짐 1라운드
Bleed Out|20|80|10|출혈 5 × 3라운드, 죽음의 일격 저항 -20%. 자신 피해 -20%·멍해짐 1라운드
Adrenaline Rush|-|-|-|4 회복, 중독·출혈·약화 해제, 명중 +10, 피해 +30% · 전투당 4회'''),
'grave_robber': (30, 20, 0, 10, '8-13', (5, 15, 60, 25, 25, 75),
 '돌진 마무리와 단일 스트레스(+30)를 다 가진 직업. 은신과 회피로 버팀.', '''
Pick to the Face|0|100|5|방어 관통
Lunge|40|110|12|죽음의 일격 확률 +20%, 앞으로 2칸
Flashing Daggers|-20|100|-1|여러 명 공격, 출혈 저항 -33%
Shadow Fade|-|-|-|뒤로 2칸, 은신 2라운드. 은신 중 피해 +100%·치명타 +8%·주는 스트레스 +50%·죽음의 일격 확률 +20% · 전투당 3회
Thrown Dagger|0|120|12|표식 대상에게 피해 +60%
Panic Darts|-60|95|11.5|중독 4 × 4라운드, 스트레스 +30
Toxin Trickery|-|-|-|중독·출혈·약화 해제, 회피 +15 (전투 내내) · 전투당 1회'''),
'man_at_arms': (43, 5, 10, 6, '6-13', (70, 25, 5, 35, 10, 75),
 '포효로 적 전체에 스트레스와 피해 감소. 보호·반격·버프까지 되는 만능 전략가.', '''
Crush|0|90|9|방어 -10%
Rampart|-60|110|9|밀치기 1, 멍해짐 1라운드, 앞으로 1칸
Bellow|-100|100|-|적 전체 스트레스 +12, 피해 -20%
Defender|-|-|-|아군 보호 3라운드. 대상 방어 +30%·출혈/중독 저항 +50%, 자신 방어 +30%
Retribution|-75|90|6.5|반격 3라운드 (피해 -20%, 치명타 +4%)
Command|-|-|-|명중 +20, 치명타 +4%, 보호받는 중이면 피해 +25%
Bolster|-|-|-|회피 +10, 받는 스트레스 -15% (전투 내내) · 전투당 1회'''),
'occultist': (29, 15, 0, 10, '6-11', (10, 5, 30, 15, 70, 75),
 '스트레스 +30짜리 저주 두 개와 끌기. 회복은 0~24로 도박.', '''
Sacrificial Stab|0|85|13|붕괴한 대상에게 죽음의 일격 확률 +40%
Abyssal Artillery|-33|90|4|스트레스 +8, 공포 8
Weakening Curse|-75|110|9|피해 -20%, 방어 -20%, 스트레스 +30
Wyrd Reconstruction|-|-|-|0~24 회복, 출혈 3 × 3라운드 (기본 확률 50%)
Vulnerability Hex|-90|110|9|표식 3라운드, 회피 -20, 스트레스 +30
Stygian Embrace|-|-|-|1~2 회복, 은신 2라운드, 은신 중 주는 스트레스 +50% · 전투당 3회
Daemon's Pull|-50|120|9|끌기 2, 공포 10, 적 시체 제거'''),
'leper': (48, 0, 10, 5, '13-24', (50, 60, 25, 15, 5, 75),
 '체력과 피해는 최고, 명중은 최하. 명중 버프가 있어야 제값을 함.', '''
Chop|0|80|7|
Hew|-40|80|0|여러 명 공격
Purge|-40|110|4|밀치기 3, 시체 제거, 자신 명중 +10 (4라운드)
Revenge|-|-|-|명중 +15·피해 +35%·치명타 +11%, 대신 회피 -10·받는 피해 +15% (전투 내내) · 전투당 1회
Withstand|-|-|-|방어 +30%, 중독·출혈·약화 저항 +30% (전투 내내) · 전투당 1회
Solemnity|-|-|-|자신 22 회복, 스트레스 -15 · 전투당 2회
Intimidate|-80|110|-|은신 해제, 피해 -33%, 스트레스 +25'''),
'flagellant': (36, 0, 0, 6, '4-9', (55, 40, 15, 5, 25, 80),
 '출혈을 퍼뜨리는 담당. 체력 40% 미만에서 쓰는 큰 회복이 두 개.', '''
Punish|0|100|9|출혈 6 × 3라운드, 스트레스 +12
Rain of Sorrows|-67|95|6|여러 명 출혈 4 × 3라운드, 스트레스 +12
Exsanguinate|0|85|7|출혈 9 × 3라운드. 자신 최대 체력 50% 회복·회복 기술 -50%·멍해짐 1라운드 · 체력 40% 미만, 전투당 3회
Reclaim|-|-|-|대상 라운드당 6 회복 × 3라운드, 자신은 출혈 5 × 3라운드
Redeem|-|-|-|대상 43%·자신 50% 최대 체력 회복, 회복 기술 -50%·멍해짐 1라운드 · 체력 40% 미만, 전투당 2회
Endure|-|-|-|대상 스트레스 -30, 자신 스트레스 +20
Suffer|-|-|-|대상의 표식·중독·출혈을 자신이 가져옴. 받는 스트레스 -40%, 죽음의 일격 저항 +10% (4라운드)'''),
'arbalest': (38, 5, 5, 10, '8-14', (10, 50, 10, 45, 10, 75),
 '표식 파티의 주포이자 보조 힐러. 신호탄이 아군 전체의 기절·멍해짐을 풀어 줌.', '''
Sniper Shot|25|110|9|표식 대상에게 피해 +50%·치명타 +13%·죽음의 일격 확률 +30%
Suppressing Fire|-80|110|-6|스트레스 +12, 대상이 받는 스트레스 +25%·주는 스트레스 -25%
Sniper's Mark|-100|130|-|표식 3라운드, 회피 -30
Bola|-50|110|6|밀치기 1 (기본 확률 85%), 자신은 뒤로 1칸
Blindfire|-10|80|4|무작위 대상, 은신 무시
Battlefield Bandage|-|-|-|7~9 회복, 출혈 해제
Illuminating Flare|-100|110|-|은신 해제. 아군 전체의 기절·멍해짐·표식·약화 해제'''),
'bounty_hunter': (38, 10, 0, 8, '7-14', (50, 35, 10, 35, 10, 75),
 '끌기·표식·마무리를 혼자 다 하는 직업. 어느 파티에나 무난.', '''
Collect Bounty|0|90|11|표식 대상에게 피해 +90%
Mark for Death|-100|130|-|표식 4라운드, 죽음의 일격 저항 -30%
Come Hither|-80|120|4|표식 2라운드, 끌기 2
Uppercut|-67|110|4|밀치기 2, 멍해짐 1라운드
Flashbang|-100|110|-|회피 -25, 위치 섞기
Finish Him|0|90|9|기절 대상 피해 +60%, 멍해진 대상 피해 +30%, 죽음의 일격 확률 +50%
Caltrops|-90|200|9|출혈 2 × 25라운드, 받는 스트레스 +5% · 전투당 1회'''),
'abomination': (37, 5, 0, 6, '9-17', (25, 25, 60, 15, 10, 75),
 '변신할 때 적 전체에 공포. 본편과 달리 아군 스트레스 부담이 없음.', '''
Transform|-|-|-|야수로: 적 전체 공포 8 × 3라운드, 자신 피해 +25%·이동 저항 +40%. 인간으로: 자신 멍해짐 1라운드 · 방향마다 전투당 2회
Manacles|-60|110|5|기절
Beast's Bile|-90|95|6|중독 3 × 3라운드, 자신 스트레스 +12, 반격 2라운드 (중독 2 × 3라운드)
Absolution|-|-|-|자신 13 회복, 스트레스 -25 · 전투당 2회
Rake|-50|100|1|(야수) 자신 피해 +25% (4라운드)
Rage|0|90|11.5|(야수)
Slam|-25|100|5|(야수) 보호 무시·해제, 2라운드 동안 보호 불가, 밀치기 2, 앞으로 1칸'''),
'antiquarian': (29, 15, 0, 5, '6-11', (10, 20, 45, 10, 45, 75),
 '본편과 달리 강한 지원가. 적 전체 중독과 아군 전체 지속 회복을 가짐.', '''
Nervous Stab|0|90|7|
Festering Vapours|-80|90|4|적 전체 중독 2 × 3라운드, 스트레스 +8
Take Cover|-|-|-|뒤로 2칸, 은신 2라운드, 죽음의 일격 저항 +20% · 전투당 3회
Flashpowder|-100|110|-|명중 -15, 은신 해제, 스트레스 +20
Rejuvenating Vapours|-|-|-|아군 전체 라운드당 3 회복 × 3라운드
Invigorating Vapours|-|-|-|회피 +10
Protect Me|-|-|-|아군이 자신을 보호하게 함 (2라운드). 회피 +10, 방어 +20% · 전투당 3회'''),
'houndmaster': (31, 15, 0, 8, '6-12', (40, 25, 20, 5, 45, 75),
 '사냥개 습격으로 스트레스와 출혈을 같이 퍼뜨림. 경비견은 스트레스까지 막아 줌.', '''
Hound's Rush|0|90|9|출혈 2 × 3라운드, 표식 대상에게 피해 +100%
Hound's Harry|-80|85|-1|출혈 2 × 3라운드, 스트레스 +12
Target Whistle|-100|120|-|표식 3라운드, 방어 -30%
Cry Havoc|-|-|-|스트레스 -15 (기본 확률 88%)
Guard Dog|-|-|-|아군 보호 3라운드. 보호 중 받는 스트레스 -70%·약화 저항 +50%, 회피 +20
Lick Wounds|-|-|-|자신 5 회복 후 라운드당 4 회복 × 3라운드 · 전투당 2회
Blackjack|-65|110|9|기절'''),
'jester': (30, 25, 0, 8, '6-11', (5, 10, 30, 25, 55, 75),
 '대단원은 죽음의 문턱 판정 없이 바로 죽일 수 있음. 준비 기술을 쌓고 한 방.', '''
Dirk Stab|0|90|9|보호 무시, 죽음의 일격 확률 +10%, 앞으로 1칸, 대단원 피해 +40%
Harvest|-50|85|4|출혈 4 × 3라운드, 대단원 피해 +40%
Finale|0|150|9|죽음의 문턱 무시. 뒤로 3칸, 자신 회피 -25·받는 스트레스 +100% (전투 내내)·멍해짐 3라운드 · 전투당 1회
Solo|-100|130|-|스트레스 +12, 앞으로 3칸, 자신에게 표식, 회피 +15, 대단원 피해 +40%·치명타 +8% · 전투당 4회
Mortal Wound|-33|110|12|죽음의 일격 저항 -20%, 대단원 피해 +40%
Battle Ballad|-|-|-|명중 +20 (전투 내내), 대단원 피해 +40%·치명타 +8% · 전투당 1회
Inspiring Tune|-|-|-|스트레스 -30, 받는 스트레스 -20%, 대단원 피해 +40%·치명타 +8%'''),
'musketeer': (39, 5, 0, 10, '8-14', (10, 50, 20, 35, 10, 75),
 '석궁사수와 비슷한 표식 저격수. 아군 전체 스트레스 회복이 있어 지원도 가능.', '''
Aimed Shot|25|110|9|표식 대상에게 피해 +50%·치명타 +13%·죽음의 일격 확률 +30%
Smokescreen|-80|110|-6|스트레스 +12, 명중 -20, 치명타 -20% (2라운드)
Call the Shot|-100|130|-|표식 3라운드, 회피 -30 (2라운드)
Buckshot|-50|110|6|밀치기 1 (기본 확률 85%), 자신은 뒤로 이동
Quickdraw|-10|80|4|무작위 대상, 가장 먼저 행동하면 피해 +30%
Patch Up|-|-|-|7~9 회복, 받는 회복 +25%
Ranging Shot|-100|110|-|은신 해제. 아군 전체 스트레스 -12 (확률 85%), 명중 +10, 받는 스트레스 -10%'''),
'shieldbreaker': (30, 20, 0, 10, '8-15', (10, 35, 10, 35, 30, 75),
 '보호를 깨고 대상을 끌어내는 담당. 중독과 막기도 있음.', '''
Pierce|-10|100|9|방어 관통, 앞으로 1칸
Puncture|-50|120|0|보호 무시·해제, 2라운드 동안 보호 불가, 끌기 2, 앞으로 1칸
Adder's Kiss|-20|85|9|중독 5 × 5라운드, 뒤로 1칸
Impale|-70|90|-2|중독 2 × 3라운드, 뒤로 1칸
Expose|-40|100|6.5|은신 해제, 치명타 받을 확률 +20%, 스트레스 +20, 뒤로 1칸
Captivate|-30|80|8|중독 4 × 4라운드, 멍해짐 1라운드
Serpent Sway|-|-|-|앞으로 1칸, 막기 2회, 회피 +15 · 전투당 2회'''),
}

# prestige level | name | effects (English, as the wiki lists them)
SHARED = '''
1|Rancid Cure All|+40% Blight Resist; +40% Bleed Resist; +30% Debuff Resist
2|Jagged Chopper|+15% DMG Melee Skills; +3% CRIT
3|Nepenthe|-15% Stress; +25% Virtue Chance; +15% Debuff Resist
4|Bloodstained Gambeson|+8 MAX HP; +4% Death Blow Resist
5|Numbing Incense|-35% Stress; +20% Stun Resist; -4 DODGE
6|Eagle Eye Talisman|+10% DMG; +10 ACC
7|Brass Bugle|+50% Stress Skills
8|Carnival Masque|+20% Stress Dealt; +4 ACC
9|Spiked Bat|+10% DMG; +20% Bleed Skill Chance
10|Silver Syringe|+35% Healing Skills
11|Pitfighter's Helm|+20% PROT; +10% Stress Dealt
12|Brass Knuckles|+10% DMG; +20% Stun/Daze Skill Chance
13|Crimson Hook|+25% Stress Dealt vs Bleeding; +15% Bleed Skill Chance; +3% CRIT
14|Treated Bandage|+30% Healing Received; +15% Bleed Resist; +15% Blight Resist
15|Hunter's Charm|+15% DMG; +4 ACC
16|Ankh of Life|+8% Death Blow Resist; +10 DODGE at Death's Door
17|Rotting Trophy|+15% Stress Dealt; +30% Blight Skill Chance; -20% Blight Resist
18|The Finisher|+25% Death Blow Dealt Chance; +20 ACC vs HP below 40%
19|Retiarius' Net|+20% Move Skill Chance; +6 ACC
20|Sanity's Bane|+15% DMG vs Afflicted; +10 ACC vs Afflicted; +25% Death Blow Dealt Chance vs Afflicted; +25% Stun/Daze Skill Chance vs Afflicted
21|Eerie Eye|+12 ACC; +20% Debuff Skill Chance; Ignores Stealth
22|Crushed Hemlock|+20% Blight Skill Chance; On Melee Attack Hit: Blight (100% base) 2 pts/rd for 2 rds
23|Monkey's Paw|+15 DODGE; +8 ACC; +3% Crits Received; +10% Stress
24|Exotic Snuff|+30% Stun Resist; +30% Move Resist; +10% DMG when acting First; -4 ACC
25|Gladiator Helmet|+10% PROT; +5 MAX HP'''

OWN = {
'abomination': '''
29|Shattered Padlock|+15% DMG Melee Skills; +15% Move Skill Chance; +3% CRIT; On Melee Attack Hit: Bleed (120% base) 1 pt/rd for 2 rds
34|Spiked Chain|+20% DMG Ranged Skills; +15% Stun/Daze Skill Chance; +20% Blight Skill Chance
42|Wretch's Cloak|+20% Stress Dealt; +10 ACC; +33% Horror Duration
62|Taste of Grandeur|+10% DMG; +4 ACC; +25% Virtue Chance; On Miss: Self Stress +8
66|Clasp of the Beast|+10% PROT; +10% MAX HP; On Melee Attack Hit: Stress +5''',
'antiquarian': '''
8|Black Diamond Mirror|+15% MAX HP; +15 DODGE; +10% Stress
36|Tears of the Lost|+30% Virtue Chance; -15% Stress; +20% Debuff Resist; +33% Restoration Duration
44|Ghoul Claw|+25% DMG Melee Skills; +6% CRIT Melee Skills; +10 ACC; On Melee Attack Hit: Horror 6/rd for 2 rds
65|Impossible Glyph|+20% Stress Dealt; +30% Debuff Skill Chance; +6 ACC
69|Materia Pestis|+20% Blight Skill Chance; +33% Blight Duration''',
'arbalest': '''
26|Piercing Quarrel|+10% DMG Ranged Skills; +7% CRIT Ranged Skills; +20% Armor Piercing
30|Medic's Fullplate|+33% Healing Skills; +15% PROT; -15% Stress
46|Stabilizing Tiller|+15% DMG when acting Last; +12 ACC when acting Last; +15% DMG vs Marked; +5% CRIT vs Marked; Bypass Guard vs Marked
54|Weighted Bolas|+30% Move Skill Chance; +20% Debuff Skill Chance; +12 ACC''',
'bounty_hunter': '''
28|Bounty Notice|+20% DMG vs Marked; +10 ACC vs Marked; +4% CRIT vs Marked
36|Grappling Mits|+25% Move Skill Chance; +20% Stun/Daze Skill Chance; +8 ACC
43|Heart Seeker|+25% DMG Melee Skills; +10% Death Blow Dealt Chance
61|Infamous Visage|+20% DMG vs Afflicted; +10% CRIT vs Afflicted; +5 ACC vs Afflicted; On Melee Attack Hit: Stress +15''',
'crusader': '''
18|Writ of Execution|+10% DMG; +8 ACC; +15% Stress Dealt; +10% Death Blow Dealt Chance
31|Glorious Standard|+33% Healing Skills; +30% Stress Skills; +30% Move Resist; -15% Stress
50|Sacred Blade|+15% DMG Melee Skills; +20% Stun/Daze Skill Chance; +30% Virtue Chance
57|Battle Scarred Helm|+5% PROT; +15% MAX HP; +8% Death Blow Resist''',
'flagellant': '''
20|Confessor's Gauntlet|+15% DMG vs Bleeding; +5% CRIT vs Bleeding; +6 ACC
40|Crown of Thorns|+15 ACC; +15% DMG while Bleeding; +15% DMG Taken while Bleeding; On Melee Attack: Self Bleed (50% base) 2 pts/rd for 3 rds
48|Madman's Collar|+10% Healing Received; +30% Bleed Skill Chance if Afflicted; +25% DMG if Afflicted; +20% Stress; +100% Heart Attack Stress Heal
63|Gauntlet of Absolution|+33% Healing Skills; +10% PROT; When Hit: Stress -10
66|Last Breath Collar|+12% Death Blow Resist; +20 DODGE at Death's Door; +30% Healing Received below 20% HP''',
'grave_robber': '''
16|Well Balanced Stiletto|+10% DMG; On Melee Hit: +20% DMG and +6% CRIT Ranged Skills; On Ranged Hit: +15 ACC and +20% Death Blow Chance Melee Skills
32|Cloak and Dagger|+15% DMG Melee Skills; +10% Death Blow Chance Melee Skills; +20 DODGE while Stealthed; Bypass Guard while Stealthed
53|Leather Bandolier|+10% DMG Ranged Skills; +8 DODGE; +5% CRIT
58|Satchel of Dirty Tricks|+10 ACC; +4 DODGE; +20% Blight Skill Chance; +10% Stress Dealt''',
'hellion': '''
6|Razor Pin|+10 ACC; +20% Bleed Skill Chance
32|Bone Vest|+10% PROT; +8% Death Blow Resist; +20% Stress Dealt; +10% Stress
52|Savage Gauntlets|+8 ACC; +5% CRIT; +25% DMG if Afflicted; +15% Stress
59|Executioner's Halberd|+15% DMG; +3% CRIT; +10% Death Blow Dealt Chance''',
'highwayman': '''
28|Grim Bandana|+10% DMG; +3% CRIT; +20% Stress Dealt; +10% Stress
33|Parrying Dagger|+10% DMG Melee Skills; +5 ACC Melee Skills; +30% Bleed Skill Chance; Riposte: +10% DMG, +3% CRIT
42|Powder Flask|+20% DMG Ranged Skills; +15 ACC Ranged Skills; -20% Stun Resist
64|Sturdy Buckle|+4 DODGE; +15% MAX HP; -10% Stress; +30% Stun Resist
68|Duelist's Pistol|+10% DMG Ranged Skills; +5% CRIT Ranged Skills; +30% Move Skill Chance; +10 ACC if in Position 1''',
'houndmaster': '''
12|Attack Whistle|+20% Bleed Skill Chance; +12 ACC
34|Tattered Chewtoy|-15% Stress; +50% Stress Skills while Guarding; +15% Healing Received; +33% Restoration Duration
49|Padded Armguard|+15% PROT while Guarding; +12 DODGE; +33% Guard Duration
64|Training Whistle|+15% DMG vs Marked; +15% DMG Ranged Skills; +8% CRIT Ranged Skills''',
'jester': '''
14|Reaper Shroud|+15% DMG; +3% CRIT; +20 ACC vs HP below 35%
35|Well Tuned Lute|+30% Stress Skills; -20% Stress
50|Blood-red Coin|+20% Bleed Skill Chance; +25% DMG vs Bleeding; +10 ACC vs Bleeding
56|Harlequin Masque|+20% MAX HP; On Melee Attack Hit: Self Stress -10''',
'leper': '''
2|Gladiator's Mask|+15% DMG; +3% CRIT
37|Durable Armlet|+10% MAX HP; +12 ACC
44|Invigorating Balm|+20% Healing Received; +20% Blight Resist; +20% Bleed Resist; +8% Death Blow Resist
60|Sharpening Stone|+6% CRIT; On Melee Attack Hit: Bleed (100% base) 1 pt/rd for 3 rds''',
'man_at_arms': '''
10|Insignia of Rank|+12 ACC; +3% CRIT; +20% Debuff Skill Chance; On Attack Crit: Party +8 ACC
38|Protector's Kite|+5% PROT; +15% MAX HP; +33% Guard Duration
52|Survivor's Eyepatch|+12 DODGE; +20% Blight Resist; +15% Healing Received while Guarding
58|Veteran's Gauntlet|+10% DMG; +20% Stun/Daze Skill Chance; +20% Move Skill Chance; On Melee Attack Hit: Daze (50% base)
68|Shield Spike|Riposte: +25% DMG, +10 ACC, +8% CRIT; On Riposte Hit: Bleed (100% base) 1 pt/rd for 4 rds''',
'musketeer': '''
26|Minié Ball|+10% DMG Ranged Skills; +7% CRIT Ranged Skills; +20% Armor Piercing
30|Tincture of Iodine|+33% Healing Skills; -15% Stress; On Heal: Cure Blight, +25% Blight Resist (2 rds)
46|Iron Sights|+15% DMG when acting Last; +12 ACC when acting Last; +15% DMG vs Marked; +5% CRIT vs Marked; Bypass Guard vs Marked
54|Buckshot Cartridge|+30% Move Skill Chance; +20% Debuff Skill Chance; +12 ACC''',
'occultist': '''
24|Fleshbound Grimoire|+15 ACC Ranged Skills; +20% Move Skill Chance; +33% Horror Duration
39|Calling Saltes|+15% DMG Ranged Skills; +4% CRIT Ranged Skills; +15% DMG vs Marked; +10 ACC vs Marked
48|Hand of Glory|+20% Stress Dealt; +30% Debuff Skill Chance
55|Bleeding Skull|+15% MAX HP; +4 HP Healed; On Heal, debuffed target: -10% Death Blow Resist
67|Sacrificial Kris|+20% DMG Melee Skills; +10 ACC Melee Skills; +25% Stress Dealt vs Marked; +10% Death Blow Chance vs Marked; On Melee Attack Hit: Mark Target (4 rds)''',
'plague_doctor': '''
4|Volatile Concoction|+20% Blight Skill Chance; +15 ACC
40|Hazard Mask|+8 ACC; +15% MAX HP; +15% Healing Received; +20% Blight Resist
51|Acrid Vial|+20% Stress Dealt; +20% Debuff Skill Chance; +30% Move Skill Chance
60|Amputation Saw|+30% DMG Melee Skills; +30% Bleed Skill Chance; +10 ACC vs Bleeding''',
'shieldbreaker': '''
24|Graceful Anklet|+15 DODGE; +4 ACC
41|Viper Spear Tip|+10 ACC; +20% Blight Skill Chance
45|Scaled Shoulder|+5% PROT; +10% MAX HP; +12% Death Blow Resist
62|Fang Talisman|+15% DMG; +3% CRIT; +10% DMG vs Blighted''',
'vestal': '''
27|Idol of Purity|+33% Healing Skills; -15% Stress
38|Gleaming Breastplate|+15% PROT; +8% Death Blow Resist; -4% Crits Received
47|Purgation Talisman|+25% DMG Melee Skills; +7% CRIT Melee Skills; +12 ACC; +20% Debuff Skill Chance
56|Tome of Fury|+15 ACC Ranged Skills; +40% Debuff Skill Chance; +30% Stun/Daze Skill Chance''',
}


def build():
    names = json.load(open(os.path.join(HERE, '..', 'data', 'official-names.json'), encoding='utf-8'))
    key = lambda s: re.sub(r'[^a-zé]', '', s.lower())  # the wiki and the game differ in hyphens
    short = {key(k): v for k, v in names['all_short_strings'].items()}
    skill_ko = {(x['cls'], key(x['en'])): x['ko'] for x in names['combat_skills']}
    cls = {re.sub(r'[ -]', '_', x['en'].lower()): x for x in names['classes']}
    missing = []

    def trinkets(block, hero):
        out = []
        for line in block.strip().split('\n'):
            lv, name, fx = line.split('|')
            ko = short.get(key(name))
            if not ko: missing.append(name)
            out.append(dict(name=name, ko=ko, lv=int(lv), hero=hero, fx=fx))
        return out

    heroes, items = [], trinkets(SHARED, None)
    for cid, (hp, dodge, prot, crit, dmg, res, role, block) in HEROES.items():
        skills = []
        for line in block.strip().split('\n'):
            name, d, acc, cr, fx = line.split('|')
            base = RENAMED.get(name)
            ko = skill_ko.get((cid, key(base or name))) or short.get(key(base or name))
            if not ko: missing.append('%s: %s' % (cid, name))
            skills.append(dict(name=name, ko=ko, base=base, dmg=d, acc=acc, crit=cr, fx=fx))
        heroes.append(dict(id=cid, en=cls[cid]['en'], ko=cls[cid]['ko'], hp=hp, dodge=dodge, prot=prot, crit=crit, dmg=dmg,
                           res=list(res), role=role, skills=skills))
        items += trinkets(OWN[cid], cid)
    if missing: raise SystemExit('circus.py: no official Korean name for %s' % missing)
    items.sort(key=lambda t: t['lv'])
    return dict(heroes=heroes, trinkets=items)


if __name__ == '__main__':
    d = build()
    print(len(d['heroes']), sum(len(h['skills']) for h in d['heroes']), len(d['trinkets']))
