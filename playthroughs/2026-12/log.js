/*
 * 2026 Dec playthrough · 2026년 12월 플레이 기록
 *
 * To add an entry: append an object to `entries` (newest last) and drop its
 * screenshots in ./img/ (webp, ~1280px wide). Every text field has an English
 * and a Korean side. Fields you don't need can be left out.
 *
 *   {
 *     id: 'w02-ruins-short',            // unique, used as the #anchor
 *     date: '2026-12-02',               // real-world date played
 *     week: 2,                          // in-game week
 *     kind: 'town' | 'expedition' | 'event',
 *     title: { en: '', ko: '' },
 *     party: [{ name: 'Reynauld', cls: 'Crusader', cls_ko: '성전사', lvl: 0 }],
 *     stats: [{ en: 'Gold', ko: '금화', value: '6,510' }],
 *     notes: [{ en: '', ko: '' }],      // what happened, as observed
 *     lessons: [{ en: '', ko: '' }],    // takeaways worth reusing in a guide
 *     heroes: [{                         // full character sheet (optional)
 *       name, cls, cls_ko, title, resolve,
 *       quirks: { pos: ['Evasive'], neg: ['Tuckered Out'] },   // English names; KO + effect come from data.js
 *       stats: { hp, dodge, prot, spd, acc, crit, dmg },
 *       res: { stun, blight, disease, deathblow, move, bleed, debuff, trap },
 *       skills: [{ en, ko }], img: 'img/xxx.webp',
 *     }],
 *     images: [{ src: 'img/xxx.webp', en: 'caption', ko: '설명' }],
 *     tags: ['recruit', 'stagecoach'],
 *   }
 */
(window.DD_PLAYTHROUGHS = window.DD_PLAYTHROUGHS || []).push({
  id: '2026-12',
  base: 'playthroughs/2026-12/',
  title: { en: '2026 Dec playthrough', ko: '2026년 12월 플레이 기록' },
  started: '2026-12-01',
  settings: [
    { en: 'Game', ko: '게임', value: 'Darkest Dungeon 1 (Steam, English)' },
    { en: 'Difficulty', ko: '난이도', value: 'Radiant · 래디언트 (쉬움)' },
    { en: 'DLC', ko: 'DLC', value: 'All enabled · 전부 켬 (Crimson Court, Shieldbreaker, Color of Madness, Musketeer)' },
  ],
  entries: [
    {
      id: 'w01-hamlet-start',
      date: '2026-12-01',
      week: 1,
      kind: 'town',
      title: { en: 'Arrival at the Hamlet', ko: '햄릿 도착 (시작 직후)' },
      party: [
        { name: 'Reynauld', cls: 'Crusader', cls_ko: '성전사', lvl: 1 },
        { name: 'Dismas', cls: 'Highwayman', cls_ko: '노상강도', lvl: 1 },
      ],
      stats: [
        { en: 'Gold', ko: '금화', value: '6,510' },
        { en: 'Busts', ko: '흉상', value: '10' },
        { en: 'Portraits', ko: '초상화', value: '10' },
        { en: 'Deeds', ko: '증서', value: '12' },
        { en: 'Crests', ko: '문장', value: '20' },
        { en: 'Shards', ko: '파편', value: '0' },
        { en: 'Roster', ko: '영웅 명단', value: '2 / 12' },
      ],
      notes: [
        {
          en: 'Reynauld and Dismas are the fixed starting heroes. Both at weapon 1 / armor 1, resolve level 1 (the Seeker recruits are level 0).',
          ko: '레이놀드와 디스마스는 고정 시작 영웅. 둘 다 무기 1 / 방어구 1, 결의 레벨 1 (역마차 신병은 레벨 0).',
        },
        {
          en: 'Every hamlet building shows a red "!" marker (new, not yet opened).',
          ko: '햄릿 건물마다 빨간 "!" 표시 (아직 안 열어본 새 건물).',
        },
      ],
      images: [{ src: 'img/d01-hamlet.webp', en: 'The Hamlet, week 1', ko: '1주차 햄릿 화면' }],
      tags: ['start', 'hamlet'],
    },
    {
      id: 'w01-stagecoach',
      date: '2026-12-01',
      week: 1,
      kind: 'town',
      title: { en: 'First Stage Coach: two free recruits', ko: '첫 역마차: 무료 영웅 2명' },
      party: [
        { name: 'Fecamp', cls: 'Plague Doctor', cls_ko: '역병 의사', lvl: 0 },
        { name: 'Claville', cls: 'Vestal', cls_ko: '성녀', lvl: 0 },
      ],
      stats: [
        { en: 'Recruit cost', ko: '고용 비용', value: '0' },
        { en: 'Stage Coach upgraded', ko: '역마차 업그레이드', value: '0%' },
        { en: 'Next Network / Barracks upgrade', ko: '다음 네트워크 / 막사 업그레이드', value: '3 deeds + 4 crests · 증서 3 + 문장 4' },
      ],
      notes: [
        {
          en: 'The coach offered exactly two heroes: Fecamp (Seeker Plague Doctor) and Claville (Seeker Vestal), both free.',
          ko: '역마차에 딱 2명: 페캄 (Seeker 역병 의사), 클라빌 (Seeker 성녀). 둘 다 무료.',
        },
        {
          en: 'The classes match the standard DD1 opening (Plague Doctor + Vestal); the names are random per save. Worth confirming on a second save before stating it as a rule in a guide.',
          ko: '직업 구성은 DD1 표준 시작 (역병 의사 + 성녀)과 같고, 이름은 세이브마다 무작위. 가이드에 "고정"이라고 쓰기 전에 다른 세이브로 한 번 더 확인할 것.',
        },
        {
          en: 'Upgrade screen at 0%: Stagecoach Network (more heroes offered per week) and Hero Barracks (bigger roster) each cost 3 deeds + 4 crests for the first step. Experienced Recruits has nothing available yet.',
          ko: '업그레이드 0% 상태: 역마차 네트워크 (주당 고용 가능 영웅 수 증가)와 영웅 막사 (명단 크기 증가) 첫 단계가 각각 증서 3 + 문장 4. 숙련된 신병은 아직 열린 칸 없음.',
        },
      ],
      lessons: [
        {
          en: 'Take both: they are free and complete a 4-hero party (Crusader, Highwayman, Plague Doctor, Vestal) for the first expedition.',
          ko: '둘 다 고용: 무료이고, 첫 원정용 4인 파티 (성전사, 노상강도, 역병 의사, 성녀)가 바로 완성됨.',
        },
      ],
      images: [
        { src: 'img/d01-stagecoach.webp', en: 'Stage Coach, week 1', ko: '1주차 역마차' },
        { src: 'img/d01-stagecoach-upgrades.webp', en: 'Stage Coach upgrades at 0%', ko: '역마차 업그레이드 0%' },
      ],
      tags: ['recruit', 'stagecoach'],
    },
    {
      id: 'w01-starting-four',
      date: '2026-12-01',
      week: 1,
      kind: 'town',
      title: { en: 'Starting four: character sheets', ko: '시작 4인 캐릭터창' },
      heroes: [
        {
          name: 'Reynauld', cls: 'Crusader', cls_ko: '성전사', title: 'Apprentice Crusader', resolve: 1,
          quirks: { pos: ['Skilled Gambler', 'Warrior of Light'], neg: ['God Fearing', 'Kleptomaniac'] },
          stats: { hp: 33, dodge: 5, prot: '0%', spd: 1, acc: '+0', crit: '3.0%', dmg: '6-12' },
          res: { stun: 50, blight: 40, disease: 30, deathblow: 67, move: 50, bleed: 40, debuff: 40, trap: 20 },
          skills: [
            { en: 'Smite', ko: '강타' }, { en: 'Zealous Accusation', ko: '열성적인 고발' },
            { en: 'Stunning Blow', ko: '기절의 일격' }, { en: 'Holy Lance', ko: '성스러운 창' },
          ],
          img: 'img/d01-hero-reynauld.webp',
        },
        {
          name: 'Dismas', cls: 'Highwayman', cls_ko: '노상강도', title: 'Apprentice Highwayman', resolve: 1,
          quirks: { pos: ['Hard Noggin', 'Quick Reflexes'], neg: ['Bloodthirsty', 'Known Cheat'] },
          stats: { hp: 23, dodge: 10, prot: '0%', spd: 7, acc: '+0', crit: '5.0%', dmg: '5-10' },
          res: { stun: 55, blight: 40, disease: 30, deathblow: 67, move: 40, bleed: 40, debuff: 40, trap: 50 },
          skills: [
            { en: 'Pistol Shot', ko: '권총 사격' }, { en: 'Grapeshot Blast', ko: '산탄 사격' },
            { en: 'Tracking Shot', ko: '추적 사격' }, { en: 'Open Vein', ko: '정맥 절개' },
          ],
          img: 'img/d01-hero-dismas.webp',
        },
        {
          name: 'Fecamp', cls: 'Plague Doctor', cls_ko: '역병 의사', title: 'Seeker Plague Doctor', resolve: 0,
          quirks: { pos: ['Warrior of Light'], neg: ['Enlightened'] },
          stats: { hp: 22, dodge: 0, prot: '0%', spd: 7, acc: '+0', crit: '2.0%', dmg: '4-7' },
          res: { stun: 20, blight: 60, disease: 50, deathblow: 67, move: 20, bleed: 20, debuff: 50, trap: 20 },
          skills: [
            { en: 'Noxious Blast', ko: '유독성 폭발' }, { en: 'Plague Grenade', ko: '역병 수류탄' },
            { en: 'Emboldening Vapours', ko: '고무 증기' }, { en: 'Disorienting Blast', ko: '혼란의 폭발' },
          ],
          img: 'img/d01-hero-fecamp.webp',
        },
        {
          name: 'Claville', cls: 'Vestal', cls_ko: '성녀', title: 'Seeker Vestal', resolve: 0,
          quirks: { pos: ['Evasive', 'Unyielding'], neg: ['Tuckered Out'] },
          stats: { hp: 24, dodge: 5, prot: '0%', spd: 4, acc: '+0', crit: '1.0%', dmg: '4-8' },
          res: { stun: 30, blight: 30, disease: 30, deathblow: 77, move: 30, bleed: 40, debuff: 30, trap: 10 },
          skills: [
            { en: 'Divine Grace', ko: '신의 은총' }, { en: 'Divine Comfort', ko: '신의 위안' },
            { en: 'Illumination', ko: '계시' }, { en: 'Judgement', ko: '심판' },
          ],
          img: 'img/d01-hero-claville.webp',
        },
      ],
      notes: [
        {
          en: 'Quirks are copied from the sheet: left column positive, right column negative. The game lists God Fearing and Enlightened in the negative column.',
          ko: '기벽은 캐릭터창 그대로: 왼쪽 열 긍정, 오른쪽 열 부정. 게임은 God Fearing과 Enlightened를 부정 쪽에 표시함.',
        },
        {
          en: 'Stats line up with the quirks: Dismas SPD 7 (5 + Quick Reflexes), Stun 55% (40 + Hard Noggin); Claville DODGE 5 (Evasive), Death Blow 77% (67 + Unyielding).',
          ko: '능력치가 기벽과 맞아떨어짐: 디스마스 속도 7 (5 + 빠른 반사 신경), 기절 저항 55% (40 + 단단한 머리). 클라빌 회피 5 (회피 능숙), 죽음의 일격 저항 77% (67 + 굴하지 않음).',
        },
        {
          en: 'Combat skill names are read from which slots are equipped (in-game order), not from tooltips. Check in game if one looks off. Camping skills: see the screenshots.',
          ko: '전투 스킬 이름은 장착된 칸 위치(게임 내 순서)로 판단한 것, 툴팁 확인 아님. 이상하면 게임에서 확인. 야영 스킬은 스크린샷 참고.',
        },
      ],
      lessons: [
        {
          en: 'Treat first: Reynauld\'s Kleptomaniac (grabs treasure curios and steals loot). Dismas\'s Bloodthirsty is a torture-curio compulsion, lower priority.',
          ko: '우선 치료: 레이놀드의 도벽 (보물 큐리오 강제 상호작용, 전리품 훔침). 디스마스의 피에 굶주림은 고문 큐리오 강제 상호작용이라 우선순위 낮음.',
        },
        {
          en: 'Worth locking later: Dismas\'s Quick Reflexes (+2 SPD).',
          ko: '나중에 잠금 추천: 디스마스의 빠른 반사 신경 (속도 +2).',
        },
        {
          en: 'Town stress relief is restricted: Reynauld only Prays (God Fearing), Fecamp only Meditates (Enlightened), Dismas can\'t use the Gambling Hall (Known Cheat).',
          ko: '마을 스트레스 해소 제한: 레이놀드는 기도만 (신을 두려워함), 페캄은 명상만 (깨달음), 디스마스는 도박장 불가 (악명 높은 사기꾼).',
        },
      ],
      tags: ['roster', 'quirks', 'skills'],
    },
    {
      id: 'w01-first-embark',
      date: '2026-12-01',
      week: 1,
      kind: 'expedition',
      title: { en: 'First embark: Ruins, Scout (Short)', ko: '첫 출정: 폐허, 정찰 (짧은 원정)' },
      party: [
        { name: 'Reynauld', cls: 'Crusader (rank 1)', cls_ko: '성전사 · 1열', lvl: 1 },
        { name: 'Dismas', cls: 'Highwayman (rank 2)', cls_ko: '노상강도 · 2열', lvl: 1 },
        { name: 'Fecamp', cls: 'Plague Doctor (rank 3)', cls_ko: '역병 의사 · 3열', lvl: 0 },
        { name: 'Claville', cls: 'Vestal (rank 4)', cls_ko: '성녀 · 4열', lvl: 0 },
      ],
      stats: [
        { en: 'Quest', ko: '퀘스트', value: 'Ruins · Scout · 폐허 정찰' },
        { en: 'Length / level', ko: '길이 / 레벨', value: 'Short · Apprentice (Lvl 1)' },
        { en: 'Goal', ko: '목표', value: 'Explore 90% of rooms · 방 90% 탐험' },
        { en: 'Rewards', ko: '보상', value: '3,000 gold + 4 crests + trinket · 금화 3,000 + 문장 4 + 장신구' },
        { en: 'Gold', ko: '금화', value: '6,510' },
        { en: 'Deeds / Crests', ko: '증서 / 문장', value: '6 / 12' },
        { en: 'Roster', ko: '영웅 명단', value: '4 / 15' },
        { en: 'Planned provisions', ko: '준비 보급품', value: 'Food 8, Torch 8, Shovel 1, Holy Water 2, Key 1, Bandage 1' },
      ],
      notes: [
        {
          en: 'Estate Map before the first embark: Ruins, Courtyard, Farmstead and the Darkest Dungeon are open; Warrens, Weald and Cove are still locked. Party name "The Usual Suspects".',
          ko: '첫 출정 전 영지 지도: 폐허, 안뜰, 농장, 다키스트 던전 열림. 사육장, 숲, 해안 동굴은 아직 잠김. 파티 이름 "The Usual Suspects".',
        },
        {
          en: 'Deeds 12 → 6 and crests 20 → 12 since the hamlet start, and the roster cap went 12 → 15: the first Stagecoach Network and Hero Barracks upgrades were bought (3 deeds + 4 crests each).',
          ko: '햄릿 시작 대비 증서 12 → 6, 문장 20 → 12, 명단 한도 12 → 15: 역마차 네트워크와 영웅 막사 첫 단계를 각각 증서 3 + 문장 4로 구매.',
        },
        {
          en: 'Provisions above are the plan before buying (from chat advice). The site\'s Provisions tab suggests a bit more for Ruins / Short: Food 12, Shovel 2, Herbs 1. Update with what was actually taken and what was left over.',
          ko: '위 보급품은 구매 전 계획 (채팅 조언 기준). 사이트 보급품 탭의 폐허 / 짧은 원정 추천은 조금 더 많음: 음식 12, 삽 2, 약초 1. 실제 가져간 양과 남은 양은 나중에 갱신.',
        },
      ],
      lessons: [
        {
          en: 'Week 1 heirloom spend: both first Stagecoach upgrades fit inside the starting heirlooms and leave 6 deeds / 12 crests.',
          ko: '1주차 가보 사용: 역마차 첫 업그레이드 2개를 시작 가보로 사고도 증서 6 / 문장 12가 남음.',
        },
      ],
      images: [{ src: 'img/d01-estate-map.webp', en: 'Estate Map, Ruins Scout quest selected', ko: '영지 지도, 폐허 정찰 퀘스트 선택' }],
      tags: ['embark', 'ruins', 'provisions'],
    },
    {
      id: 'e01-ruins-scout',
      date: '2026-12-01',
      week: 1,
      kind: 'expedition',
      title: { en: 'Expedition 1: Ruins Scout (Victory)', ko: '원정 1: 폐허 정찰 (승리)' },
      stats: [
        { en: 'Gold carried', ko: '소지 금화', value: '200 → 450 → 1,350 → 1,450 → 1,550 → 1,600 → 1,650 → 1,750 (+250 second stack)' },
        { en: 'Torches', ko: '횃불', value: '5' },
        { en: 'Food', ko: '음식', value: '10' },
        { en: 'Result', ko: '결과', value: 'Victory · 승리' },
        { en: 'Quest rewards', ko: '퀘스트 보상', value: '3,000 gold, 4 crests, 1 trinket' },
        { en: 'Collected treasure', ko: '획득 재화', value: '3,205' },
        { en: 'Collected heirlooms', ko: '획득 가보', value: 'Busts 0, Portraits 0, Deeds 2, Crests 12' },
      ],
      notes: [
        {
          en: 'Picked up a torch on the way. Used one torch when light dropped below 75.',
          ko: '가는 길에 횃불 1개 주움. 빛이 75 아래로 떨어졌을 때 횃불 1개 사용.',
        },
        {
          en: 'Room 1: won the first fight, then found an Unlocked Strongbox (opens by hand, no item needed). It gave gold (200 → 450), 4 crests and a shovel.',
          ko: '첫 방: 첫 전투 승리 후 잠기지 않은 금고 발견 (맨손으로 열면 됨, 아이템 불필요). 보상: 금화 (200 → 450), 문장 4, 삽 1개.',
        },
        {
          en: 'Next corridor: Rubble blocking the path. Cleared it with a shovel right away.',
          ko: '다음 복도: 길을 막은 잔해. 바로 삽 1개 써서 치움.',
        },
        {
          en: 'Corridor fight won. Loot: 1,000 gold, The Blood, Jade.',
          ko: '복도 전투 승리. 전리품: 금화 1,000, 피 (The Blood), 옥 (Jade).',
        },
        {
          en: 'After that fight the light was almost 0, and the party order had been shuffled to Reynauld, Claville, Dismas, Fecamp (front to back).',
          ko: '이 전투 후 빛은 거의 0, 파티 순서가 레이놀드, 클라빌, 디스마스, 페캄 (앞에서 뒤로)으로 섞여 있었음.',
        },
        {
          en: 'Treasure: a key, a Move Charm and 100 gold (gold now 1,450).',
          ko: '보물: 열쇠, Move Charm, 금화 100 (현재 금화 1,450).',
        },
        {
          en: 'Library room fight won. Loot: 50 gold plus two other stacks (2 and 4); item names to be confirmed.',
          ko: '서재 방 전투 승리. 전리품: 금화 50 + 다른 아이템 두 묶음 (2개, 4개). 아이템 이름은 확인 예정.',
        },
        {
          en: 'Same room: a locked Heirloom Chest, opened with a key. It gave food (provisions), 50 gold and Onyx. Gold now 1,600.',
          ko: '같은 방: 잠긴 가보 상자 (Heirloom Chest)를 열쇠로 염. 보상: 보급품 (음식), 금화 50, 오닉스 (Onyx). 현재 금화 1,600.',
        },
        {
          en: 'Scouting triggered after that and revealed part of the map (screenshot). Open question: go back now for the curios, or push to the end and pick them up on the way back.',
          ko: '그 뒤 정찰(Scouting)이 발동해 지도 일부가 드러남 (스크린샷). 고민: 지금 돌아가서 큐리오를 먹을지, 끝까지 갔다가 돌아오면서 먹을지.',
        },
        {
          en: 'Route changed so the trap corridor (purple web) is crossed only once. Lower corridor curio gave Holy Water and a torch.',
          ko: '함정 복도 (보라색 거미줄)를 한 번만 지나가도록 경로 변경. 아래쪽 복도 큐리오에서 성수와 횃불 획득.',
        },
        {
          en: 'Curio room: won the room battle, then a Holy Fountain. Fecamp at 17/22 HP, 46 stress. Site data: by hand 50% heal 10 stress + cure + 5 HP, 50% gold or gems; with Holy Water 100% heal 20 stress + cure + 12 HP. Result: used Holy Water with Fecamp selected; Fecamp stress 46 → 26, HP 17/22 → 22/22.',
          ko: '큐리오 방: 방 전투 승리 후 성스러운 분수 (Holy Fountain). 페캄 체력 17/22, 스트레스 46. 사이트 데이터: 맨손 50% 스트레스 10 회복 + 상태이상 치료 + 체력 5, 50% 금화 또는 보석. 성수 사용 시 100% 스트레스 20 회복 + 상태이상 치료 + 체력 12. 결과: 페캄을 선택한 채로 성수 사용. 페캄 스트레스 46 → 26, 체력 17/22 → 22/22.',
        },
        {
          en: 'A scouted trap appeared in the corridor ahead. Selected Dismas and clicked the trap to disarm: success, Dismas stress -8.',
          ko: '앞 복도에 정찰된 함정이 보임. 디스마스를 선택하고 함정을 클릭해 해제: 성공, 디스마스 스트레스 -8.',
        },
        {
          en: 'Quest complete: Victory. Rewards 3,000 gold, 4 crests and a trinket; collected treasure 3,205; heirlooms brought home: 2 deeds and 12 crests. Leftover provisions don\'t carry over to the hamlet.',
          ko: '퀘스트 완료: 승리. 보상 금화 3,000, 문장 4, 장신구 1개. 획득 재화 3,205. 가져온 가보: 증서 2, 문장 12. 남은 보급품은 햄릿으로 이월되지 않음.',
        },
      ],
      lessons: [
        {
          en: 'Keep light at 75+ early (Reynauld and Fecamp have Warrior of Light: +10% DMG above 75 torch).',
          ko: '초반엔 빛 75 이상 유지 (레이놀드와 페캄이 빛의 전사: 횃불 75 초과 시 피해 +10%).',
        },
        {
          en: 'Check rank order after each fight: shuffles can leave the Vestal in rank 2 and the Plague Doctor in rank 4, where most of their skills don\'t work as planned.',
          ko: '전투마다 순서 확인: 섞이면 성녀가 2열, 역병 의사가 4열로 가서 스킬 대부분이 계획대로 안 됨.',
        },
        {
          en: 'Curios and traps act on the selected hero: pick who needs the stress heal before using a fountain, and the best trap-disarmer before clicking a trap.',
          ko: '큐리오와 함정은 선택된 영웅에게 적용됨: 분수는 스트레스 회복이 필요한 영웅을, 함정은 해제율이 높은 영웅을 선택한 뒤 클릭.',
        },
        {
          en: 'Disarm chance for a scouted trap = Trap Resist + 40%; each Resolve level adds 10%. Dismas (Highwayman, Resolve 1, Trap 50%) ≈ 90%. A successful disarm heals 8 stress for that hero.',
          ko: '정찰된 함정 해제 확률 = 함정 저항 + 40%, 결의 레벨당 +10%. 디스마스 (노상강도, 결의 1, 함정 50%) 약 90%. 해제 성공 시 그 영웅 스트레스 8 회복.',
        },
      ],
      sources: [
        { name: 'Trap, Darkest Dungeon Wiki', url: 'https://darkestdungeon.wiki.gg/wiki/Trap' },
        { name: 'Curios data (Darkest Companion / wiki)', url: 'https://darkestdungeon.wiki.gg/wiki/Curios' },
      ],
      images: [
        { src: 'img/e01-strongbox.webp', en: 'Unlocked Strongbox after the first fight', ko: '첫 전투 후 잠기지 않은 금고' },
        { src: 'img/e01-rubble.webp', en: 'Rubble in the corridor', ko: '복도의 잔해' },
        { src: 'img/e01-corridor-loot.webp', en: 'Corridor fight loot: gold, The Blood, Jade', ko: '복도 전투 전리품: 금화, 피, 옥' },
        { src: 'img/e01-treasure.webp', en: 'Treasure: key, Move Charm, 100 gold', ko: '보물: 열쇠, Move Charm, 금화 100' },
        { src: 'img/e01-library-loot.webp', en: 'Library room fight loot', ko: '서재 방 전투 전리품' },
        { src: 'img/e01-heirloom-chest.webp', en: 'Heirloom Chest opened with a key: food, 50 gold, Onyx', ko: '열쇠로 연 가보 상자: 음식, 금화 50, 오닉스' },
        { src: 'img/e01-scouting-map.webp', en: 'Map revealed by scouting (see the map legend entry)', ko: '정찰로 드러난 지도 (지도 범례 항목 참고)' },
        { src: 'img/e01-lower-curio.webp', en: 'Lower corridor curio: Holy Water, torch', ko: '아래쪽 복도 큐리오: 성수, 횃불' },
        { src: 'img/e01-holy-fountain.webp', en: 'Holy Fountain after the room battle', ko: '방 전투 후 성스러운 분수' },
        { src: 'img/e01-trap.webp', en: 'Scouted trap ahead in the corridor', ko: '복도 앞의 정찰된 함정' },
        { src: 'img/e01-victory.webp', en: 'Victory screen: quest rewards, treasure, heirlooms', ko: '승리 화면: 퀘스트 보상, 재화, 가보' },
      ],
      tags: ['expedition', 'ruins', 'curio', 'torch', 'loot', 'trap', 'victory'],
    },
    {
      id: 'e01-quirks-gained',
      date: '2026-12-01',
      week: 1,
      kind: 'expedition',
      title: { en: 'Expedition 1 wrap-up: Resolve XP and new quirks', ko: '원정 1 정리: 결의 경험치와 새 기벽' },
      newQuirks: [
        { hero: 'Reynauld', note: '+2 Resolve XP', pos: ['Beast Hater'] },
        { hero: 'Dismas', note: '+2 Resolve XP', pos: ['Unyielding'] },
        { hero: 'Fecamp', note: '+2 Resolve XP', pos: ['Musical'], neg: ['Soft'] },
        { hero: 'Claville', note: '+2 Resolve XP', neg: ['Shocker'] },
      ],
      notes: [
        {
          en: 'Every hero got +2 Resolve XP. Fecamp and Claville now show Resolve 1 (they started at 0).',
          ko: '영웅 전원 결의 경험치 +2. 페캄과 클라빌도 결의 1로 표시됨 (시작은 0).',
        },
      ],
      images: [{ src: 'img/e01-quirks-gained.webp', en: 'Victory screen: Resolve XP and quirks gained', ko: '승리 화면: 결의 경험치와 획득 기벽' }],
      tags: ['quirks', 'resolve'],
    },
    {
      id: 'w02-locked-buildings',
      date: '2026-12-01',
      week: 2,
      kind: 'town',
      title: { en: 'Back in town: which buildings are open in week 2', ko: '귀환 후 햄릿: 2주차에 열린 건물' },
      notes: [
        {
          en: 'After the first Ruins Scout expedition (week 1 → 2): Abbey, Tavern and Nomad Wagon are open; the Blacksmith and the Sanitarium are still locked.',
          ko: '첫 폐허 정찰 원정 후 (1주차 → 2주차): 수도원, 주점, 유랑 상인은 열려 있음. 대장간과 요양원은 아직 잠김.',
        },
        {
          en: 'Nomad Wagon in week 2: 2 trinkets for sale at 10,000 gold each (e.g. Book of Rage, Uncommon). Wagon Size costs 10 crests, Merchant Network 8 crests for the first step. Ludo.guide says the Nomad Wagon opens in week 10, which is wrong for this run.',
          ko: '2주차 유랑 상인: 장신구 2개 판매, 각 금화 10,000 (예: Book of Rage, 고급). 첫 단계 비용은 Wagon Size 문장 10, Merchant Network 문장 8. Ludo.guide는 10주차에 열린다고 하지만 이번 플레이와 다름.',
        },
      ],
      lessons: [
        {
          en: 'Buildings open over the weeks, not by spending. Guide timings (Ludo.guide) are only a rough reference: Blacksmith/Guild week 3, Sanitarium week 4, first district blueprint week 10, but the Nomad Wagon was already open in week 2 here. Save deeds, portraits and crests for the Blacksmith and Guild before spending crests on the Nomad Wagon.',
          ko: '건물은 주차가 지나면 열림 (비용 없음). 공략(Ludo.guide)의 주차는 대략적인 참고용: 대장간·길드 3주차, 요양원 4주차, 첫 구역 설계도 10주차라지만 유랑 상인은 이번 플레이에서 2주차에 이미 열려 있었음. 유랑 상인에 문장을 쓰기 전에 대장간·길드용 증서·초상화·문장을 먼저 아껴두기.',
        },
      ],
      images: [{ src: 'img/d02-nomad-wagon.webp', en: 'Nomad Wagon, week 2', ko: '2주차 유랑 상인' }],
      tags: ['hamlet', 'unlock'],
    },
    {
      id: 'w02-stagecoach',
      date: '2026-12-01',
      week: 2,
      kind: 'town',
      title: { en: 'Week 2 Stage Coach: upgrades and three new recruits', ko: '2주차 역마차: 업그레이드와 신규 영웅 3명' },
      stats: [
        { en: 'Gold', ko: '금화', value: '10,765' },
        { en: 'Busts / Portraits / Deeds / Crests / Shards', ko: '흉상 / 초상화 / 증서 / 문장 / 파편', value: '10 / 10 / 8 / 28 / 0' },
        { en: 'Roster', ko: '영웅 명단', value: '4 / 15 → 5 / 15' },
        { en: 'Stage Coach upgraded', ko: '역마차 업그레이드', value: '14%' },
        { en: 'Next Network / Barracks step', ko: '다음 네트워크 / 막사 단계', value: '8 deeds + 10 crests each · 각각 증서 8 + 문장 10' },
        { en: 'Recruit cost', ko: '고용 비용', value: '0' },
      ],
      heroes: [
        {
          name: 'Arundel', cls: 'Vestal', cls_ko: '성녀', title: 'Seeker Vestal', resolve: 0,
          quirks: { pos: ['Thick Blooded'], neg: ['Fear of Beasts', 'Hylomania'] },
          stats: { hp: 24, dodge: 0, prot: '0%', spd: 4, acc: '+0', crit: '1.0%', dmg: '4-8' },
          res: { stun: 30, blight: 40, disease: 30, deathblow: 67, move: 30, bleed: 40, debuff: 30, trap: 10 },
          img: 'img/w02-arundel.webp',
        },
        {
          name: 'Tournebulle', cls: 'Vestal', cls_ko: '성녀', title: 'Seeker Vestal', resolve: 0,
          quirks: { pos: ["Healer's Gift", 'Eldritch Slayer'], neg: ['Nervous', 'Shocker'] },
          stats: { hp: 24, dodge: 0, prot: '0%', spd: 4, acc: '+0', crit: '1.0%', dmg: '4-8' },
          res: { stun: 20, blight: 30, disease: 30, deathblow: 67, move: 30, bleed: 40, debuff: 30, trap: 10 },
          img: 'img/w02-tournebulle.webp',
        },
        {
          name: 'Pont', cls: 'Houndmaster', cls_ko: '사냥개 조련사', title: 'Seeker Houndmaster', resolve: 0,
          quirks: { pos: ['Second Wind', 'Robust'], neg: ['Bloodthirsty'] },
          stats: { hp: 21, dodge: 10, prot: '0%', spd: 5, acc: '+0', crit: '4.0%', dmg: '4-7' },
          res: { stun: 40, blight: 40, disease: 45, deathblow: 67, move: 40, bleed: 40, debuff: 30, trap: 40 },
          img: 'img/w02-pont.webp',
        },
      ],
      notes: [
        {
          en: 'Stagecoach Network and Hero Barracks each have 1 level (14% overall). The next level of each costs 8 deeds + 10 crests.',
          ko: '역마차 네트워크와 영웅 막사 각각 1단계 (전체 14%). 다음 단계는 각각 증서 8 + 문장 10.',
        },
        {
          en: 'Three free recruits offered: Arundel and Tournebulle (both Seeker Vestal) and Pont (Seeker Houndmaster). Hired Pont only; passed on both Vestals.',
          ko: '무료 영웅 3명: 아룬델, 투르느뷜 (둘 다 Seeker 성녀), 퐁 (Seeker 사냥개 조련사). 고용 결정: 퐁만 고용, 성녀 2명은 패스.',
        },
        {
          en: 'Recruit scores from the site\'s scoring tab: Pont 53 (hold), Arundel 39 (skip), Tournebulle 38 (skip). The party already has a Vestal (Claville), and both new Vestals carry negative quirks (Hylomania; Nervous + Shocker).',
          ko: '사이트 영입 점수 탭 기준: 퐁 53 (보류), 아룬델 39 (거름), 투르느뷜 38 (거름). 파티에 이미 성녀(클라빌)가 있고, 새 성녀 둘 다 부정 기벽 보유 (Hylomania / Nervous + Shocker).',
        },
      ],
      sources: [{ name: 'Recruit score tab on this site', url: 'index.html#tab=recruit' }],
      images: [{ src: 'img/w02-stagecoach.webp', en: 'Stage Coach, week 2 (14%)', ko: '2주차 역마차 (14%)' }],
      tags: ['stagecoach', 'recruit', 'quirks'],
    },
    {
      id: 'w02-second-embark',
      date: '2026-12-01',
      week: 2,
      kind: 'town',
      title: { en: 'Week 2 prep: Abbey, quest pick, second embark', ko: '2주차 준비: 수도원, 퀘스트 선택, 두 번째 출정' },
      party: [
        { name: 'Reynauld', cls: 'Crusader (rank 1)', cls_ko: '성전사 · 1열', lvl: 1 },
        { name: 'Dismas', cls: 'Highwayman (rank 2)', cls_ko: '노상강도 · 2열', lvl: 1 },
        { name: 'Pont', cls: 'Houndmaster (rank 3)', cls_ko: '사냥개 조련사 · 3열', lvl: 0 },
        { name: 'Claville', cls: 'Vestal (rank 4)', cls_ko: '성녀 · 4열', lvl: 1 },
      ],
      stats: [
        { en: 'Gold', ko: '금화', value: '10,765 → 9,765' },
        { en: 'Busts / Portraits / Deeds / Crests / Shards', ko: '흉상 / 초상화 / 증서 / 문장 / 파편', value: '10 / 10 / 8 / 28 / 0' },
        { en: 'Roster', ko: '영웅 명단', value: '5 / 15' },
        { en: 'Quest', ko: '퀘스트', value: 'Ruins · Scout · Short · Apprentice (Lvl 1)' },
        { en: 'Goal', ko: '목표', value: 'Explore 90% of rooms · 방 90% 탐험' },
        { en: 'Rewards', ko: '보상', value: '3,000 gold, 3 deeds, +1 more (see screenshot)' },
        { en: 'Planned provisions', ko: '준비 보급품', value: 'Food 6, Torch 6, Shovel 1, Key 1, Holy Water 1, Bandage 1, Herbs 1' },
      ],
      notes: [
        {
          en: 'Fecamp went to the Abbey (Meditation, he is Enlightened) for 1,000 gold. His stress was only around 30, so in hindsight he didn\'t need it yet.',
          ko: '페캄을 수도원 (명상, 깨달음 기벽)에 보냄, 금화 1,000. 스트레스가 30 정도라 돌아보면 아직 쉴 필요 없었음.',
        },
        {
          en: 'Claville stays in the party at 62/200 stress (Resolve XP 2/7). On her sheet Shocker is now listed next to Tuckered Out.',
          ko: '클라빌은 스트레스 62/200 상태로 파티 유지 (결의 경험치 2/7). 캐릭터창에 충격에 약함이 녹초 옆에 추가됨.',
        },
        {
          en: 'Four quests were offered (2 short, 2 medium) in the Ruins, plus one in the Farmstead. Also seen: Ruins Cleanse (Medium, complete 100% of room battles) for 4,500 gold and other rewards. Picked the short Scout for the deeds.',
          ko: '폐허에 퀘스트 4개 (짧은 2, 중간 2), 농장에 1개. 폐허 정화 (중간, 방 전투 100% 완료)는 금화 4,500 등. 증서 보상 때문에 짧은 정찰 선택.',
        },
      ],
      lessons: [
        {
          en: 'Under ~50 stress a hero can usually go on another short run; spend on stress relief when it actually gets high.',
          ko: '스트레스 50 미만이면 짧은 원정 한 번은 더 보낼 만함. 스트레스 해소는 실제로 높아졌을 때 돈 쓰기.',
        },
      ],
      images: [
        { src: 'img/w02-claville.webp', en: 'Claville before expedition 2 (stress 62)', ko: '원정 2 전 클라빌 (스트레스 62)' },
        { src: 'img/w02-quest-cleanse.webp', en: 'Option seen: Ruins Cleanse (Medium)', ko: '본 선택지: 폐허 정화 (중간)' },
        { src: 'img/w02-quest-scout.webp', en: 'Picked: Ruins Scout (Short), party set', ko: '선택: 폐허 정찰 (짧은), 파티 구성' },
      ],
      tags: ['abbey', 'quest', 'embark'],
    },
    {
      id: 'e02-ruins-scout',
      date: '2026-12-01',
      week: 2,
      kind: 'expedition',
      title: { en: 'Expedition 2: Ruins Scout (Victory)', ko: '원정 2: 폐허 정찰 (승리)' },
      stats: [
        { en: 'Result', ko: '결과', value: 'Victory · 승리' },
        { en: 'Quest rewards', ko: '퀘스트 보상', value: '3,000 gold, 3 deeds, 1 trinket' },
        { en: 'Collected treasure', ko: '획득 재화', value: '6,455' },
        { en: 'Collected heirlooms', ko: '획득 가보', value: 'Busts 12, Portraits 0, Deeds 0, Crests 12' },
        { en: 'Torches packed', ko: '가져간 횃불', value: '6 (site recommends 8) · 6개 (사이트 추천 8)' },
      ],
      newQuirks: [
        { hero: 'Reynauld', note: '+2 Resolve XP', pos: ['Ruins Adventurer'] },
        { hero: 'Dismas', note: '+2 Resolve XP', pos: ["Healer's Gift"] },
        { hero: 'Pont', note: '+2 Resolve XP · still Abusive' },
        { hero: 'Claville', note: '+2 Resolve XP', pos: ['Ruins Scrounger'] },
      ],
      notes: [
        {
          en: 'Bookshelf (hand only). Site data: Scouting 20%, Stress +15 20%, positive quirk 13.3%, negative quirk 6.7%, Journal entry 20%, Nothing 20%. Used it with Reynauld (stress 18), not Claville (62). Result: Reynauld gained Eldritch Slayer (+10 ACC, +5% CRIT vs Eldritch); he now has 4 positive quirks.',
          ko: '책장 (맨손만 가능). 사이트 데이터: 정찰 20%, 스트레스 +15 20%, 긍정 기벽 13.3%, 부정 기벽 6.7%, 일지 20%, 아무 일 없음 20%. 레이놀드 (스트레스 18)로 사용, 클라빌 (62)은 피함. 결과: 레이놀드가 Eldritch Slayer 획득 (이형 상대 명중 +10, 치명 +5%). 긍정 기벽 4개.',
        },
        {
          en: 'Reynauld\'s God Fearing now has a red icon on his sheet. This matches the wiki\'s locked-in negative quirk: each negative quirk has a 25% chance to lock after every mission. Locked negatives are not replaced by new quirks and cost more to remove at the Sanitarium, but they can still be removed.',
          ko: '레이놀드의 신을 두려워함 옆에 빨간 아이콘이 생김. 위키의 "고정된 부정 기벽"과 일치: 부정 기벽은 원정마다 25% 확률로 고정됨. 고정된 부정 기벽은 새 기벽으로 교체되지 않고 요양원 제거 비용이 더 비싸지만, 제거는 가능.',
        },
        {
          en: 'Confession Booth. Site data: by hand 50% Stress +15, 25% gold or trinket, 25% purge a negative quirk; with Holy Water 100% heal 30 stress. Result: not recorded.',
          ko: '고해실. 사이트 데이터: 맨손 50% 스트레스 +15, 25% 금화 또는 장신구, 25% 부정 기벽 제거. 성수 사용 시 100% 스트레스 30 회복. 결과: 기록 안 됨.',
        },
        {
          en: 'Pont\'s Bloodthirsty fired: he used a torture curio on his own, bare-handed (most likely the Iron Maiden, the Ruins torture curio; name not confirmed in game). Iron Maiden data: by hand 40% loot x2, 20% Claustrophobia, 13% Tetanus, 6% random disease, 20% nothing; Medicinal Herbs = 100% loot. Result: not recorded.',
          ko: '퐁의 피에 굶주림 발동: 고문 큐리오를 맨손으로 멋대로 사용 (폐허의 고문 큐리오인 철의 처녀일 가능성 높음, 게임 내 이름 미확인). 철의 처녀 데이터: 맨손 40% 전리품 x2, 20% 폐소공포증, 13% 파상풍, 6% 무작위 질병, 20% 아무 일 없음. 약초 사용 시 100% 전리품. 결과: 기록 안 됨.',
        },
        {
          en: 'Pont hit 100 stress and became Abusive (affliction): he can act on his own and adds stress to the rest of the party. At 200 stress a hero has a heart attack (Death\'s Door, or death if already there).',
          ko: '퐁 스트레스 100 도달, 고통 상태 "학대적 (Abusive)": 멋대로 행동하고 파티원 스트레스를 올림. 스트레스 200이면 심장마비 (죽음의 문턱, 이미 문턱이면 사망).',
        },
        {
          en: 'Decorative Urn with light at 0, Dismas 9/23 HP, Pont still Abusive, bag full. Site data: by hand 44% gold/trinket x2, 22% Blight, 7% Creeping Cough, 3% random disease, 22% nothing; Holy Water 100% loot; shovel gives Guilty Conscience. No Holy Water left. Result: not recorded.',
          ko: '빛 0 상태에서 장식 항아리 발견. 디스마스 체력 9/23, 퐁은 여전히 학대적, 가방 가득. 사이트 데이터: 맨손 44% 금화/장신구 x2, 22% 중독, 7% 기침병, 3% 무작위 질병, 22% 아무 일 없음. 성수 100% 전리품. 삽은 죄책감 (부정 기벽). 성수 없음. 결과: 기록 안 됨.',
        },
      ],
      lessons: [
        {
          en: 'Treat dangerous negative quirks early: every mission they may lock in, and locked ones cost more at the Sanitarium. Cap is 5 positive + 5 negative; over the cap a random unlocked quirk is replaced.',
          ko: '위험한 부정 기벽은 일찍 치료: 원정마다 고정될 수 있고, 고정되면 요양원 비용 증가. 최대 긍정 5 + 부정 5, 초과 시 고정 안 된 기벽 중 무작위 교체.',
        },
        {
          en: 'Bring an in-combat stress heal on runs: Reynauld\'s Inspiring Cry and Pont\'s Cry Havoc were not among their equipped skills, and Short expeditions have no camp.',
          ko: '원정엔 전투 중 스트레스 회복 스킬을 챙길 것: 레이놀드의 Inspiring Cry, 퐁의 Cry Havoc이 장착 스킬에 없었고, 짧은 원정은 야영도 없음.',
        },
        {
          en: 'Abandoning an expedition (outside battle) keeps the loot carried but forfeits the quest reward, adds stress, and makes negative quirks more likely.',
          ko: '원정 포기 (전투 밖에서만 가능): 들고 있는 전리품은 유지, 퀘스트 보상은 잃음, 스트레스 증가, 부정 기벽 확률 증가.',
        },
        {
          en: 'What went wrong: torches were cut to 6 against the site\'s Ruins / Short recommendation of 8 (the chat advice said 6). Light hit 0 before the end, stress climbed fast in the dark, and Pont broke (Abusive). Pack at least the recommended torches; on a short run spare torches cost little and the dark costs a lot.',
          ko: '잘못된 점: 사이트의 폐허 / 짧은 원정 추천(횃불 8)보다 적은 6개만 챙김 (채팅 조언이 6개였음). 끝나기 전에 빛이 0이 되었고 어둠 속에서 스트레스가 빠르게 올라 퐁이 붕괴 (학대적). 횃불은 최소 추천량만큼 챙길 것. 짧은 원정에서 남는 횃불은 손해가 작지만 어둠의 손해는 큼.',
        },
      ],
      sources: [{ name: 'Quirks, Darkest Dungeon Wiki', url: 'https://darkestdungeon.wiki.gg/wiki/Quirks' }, { name: 'Expeditions (aborting a mission), Darkest Dungeon Wiki', url: 'https://darkestdungeon.wiki.gg/wiki/Expeditions' }],
      images: [
        { src: 'img/e02-bookshelf.webp', en: 'Bookshelf, Reynauld selected', ko: '책장, 레이놀드 선택' },
        { src: 'img/e02-confession-booth.webp', en: 'Confession Booth', ko: '고해실' },
        { src: 'img/e02-pont-bloodthirsty.webp', en: 'Pont forced onto a torture curio (Bloodthirsty)', ko: '퐁이 고문 큐리오에 강제 상호작용 (피에 굶주림)' },
        { src: 'img/e02-pont-abusive.webp', en: 'Pont: Abusive', ko: '퐁: 학대적 (Abusive)' },
        { src: 'img/e02-urn.webp', en: 'Decorative Urn at light 0', ko: '빛 0에서 장식 항아리' },
        { src: 'img/e02-reynauld-after-bookshelf.webp', en: 'Reynauld after the Bookshelf: Eldritch Slayer, red icon on God Fearing', ko: '책장 후 레이놀드: Eldritch Slayer, 신을 두려워함에 빨간 아이콘' },
        { src: 'img/e02-victory.webp', en: 'Victory: quest rewards, treasure, heirlooms', ko: '승리: 퀘스트 보상, 재화, 가보' },
        { src: 'img/e02-quirks-gained.webp', en: 'Resolve XP and new quirks; Pont still Abusive', ko: '결의 경험치와 새 기벽, 퐁은 여전히 학대적' },
      ],
      tags: ['expedition', 'ruins', 'curio', 'affliction', 'torch', 'victory'],
    },
    {
      id: 'w03-blacksmith',
      date: '2026-12-01',
      week: 3,
      kind: 'town',
      title: { en: 'Week 3: Blacksmith and Guild', ko: '3주차: 대장간과 길드' },
      stats: [
        { en: 'Gold', ko: '금화', value: '17,520 → 16,770 → 16,020' },
        { en: 'Busts / Portraits / Deeds / Crests / Shards', ko: '흉상 / 초상화 / 증서 / 문장 / 파편', value: '22 / 10 / 11 / 40 / 0 → 22 / 10 / 3 / 32 / 0' },
        { en: 'Roster', ko: '영웅 명단', value: '5 / 15' },
        { en: 'Blacksmith', ko: '대장간', value: '0%' },
        { en: 'Weaponsmithing / Armorsmithing Lv1', ko: '무기 / 방어구 제작 1단계', value: '8 deeds + 8 crests each' },
        { en: 'Furnace Lv1', ko: '용광로 1단계', value: '4 deeds + 4 crests' },
      ],
      notes: [
        {
          en: 'The Blacksmith opened in week 3 (matches the usual timing). All five heroes are Resolve 1. Pont still shows his affliction on the roster.',
          ko: '3주차에 대장간 개방 (일반적인 시기와 일치). 영웅 5명 모두 결의 1. 퐁은 명단에 여전히 고통 표시.',
        },
        {
          en: 'Wiki rules: Weaponsmithing/Armorsmithing level 1 unlocks rank-2 gear and needs the hero at Resolve 1 (rank 3 needs Resolve 2). Rank-2 weapon or armor costs 750 gold; each Furnace level cuts upgrade costs by 10% (Furnace 1 → 675). Level 2 of Weapon/Armorsmithing costs 20 deeds + 21 crests.',
          ko: '위키 규칙: 무기/방어구 제작 1단계가 2등급 장비를 열고, 영웅 결의 1 필요 (3등급은 결의 2). 2등급 무기·방어구는 금화 750, 용광로 단계마다 비용 10% 감소 (용광로 1 → 675). 무기/방어구 제작 2단계는 증서 20 + 문장 21.',
        },
        {
          en: 'Plan (chat advice): Weaponsmithing 1 first, then weapon upgrades for Reynauld and Dismas; equip Inspiring Cry at the Guild. Bought: Weaponsmithing 1, then rank-2 weapons for Reynauld and Dismas (750 gold each). Blacksmith now 7%.',
          ko: '계획 (채팅 조언): 무기 제작 1단계 먼저, 레이놀드와 디스마스 무기 강화. 길드에서 Inspiring Cry 장착. 실제 구매: 무기 제작 1단계, 이어서 레이놀드와 디스마스 2등급 무기 (각 금화 750). 대장간 7%.',
        },
        {
          en: 'Guild (0%): Instructor Mastery 1 costs 6 portraits + 14 crests, Training Regimen 1 costs 2 portraits + 6 crests. Reynauld has 3 unlearned skills at 1,000 gold each (Bulwark of Faith, Battle Heal, Inspiring Cry by the Crusader kit). Plan: learn and equip Inspiring Cry. Instructor Mastery 1 was bought (see the next entry); Inspiring Cry not recorded.',
          ko: '길드 (0%): 교관 숙련 1단계 초상화 6 + 문장 14, 훈련 과정 1단계 초상화 2 + 문장 6. 레이놀드 미습득 스킬 3개, 각 금화 1,000 (성전사 스킬 구성상 Bulwark of Faith, Battle Heal, Inspiring Cry). 계획: Inspiring Cry 배우고 장착. 교관 숙련 1단계 구매함 (다음 항목 참고). Inspiring Cry는 기록 안 됨.',
        },
      ],
      sources: [{ name: 'Blacksmith, Darkest Dungeon Wiki', url: 'https://darkestdungeon.wiki.gg/wiki/Blacksmith' }],
      images: [
        { src: 'img/w03-blacksmith.webp', en: 'Blacksmith at 0%, week 3', ko: '3주차 대장간 0%' },
        { src: 'img/w03-weapon-upgrade.webp', en: 'Weaponsmithing 1 bought, Reynauld weapon rank 2', ko: '무기 제작 1단계, 레이놀드 무기 2등급' },
        { src: 'img/w03-guild.webp', en: 'Guild at 0%, Reynauld skills', ko: '길드 0%, 레이놀드 스킬' },
      ],
      tags: ['hamlet', 'blacksmith', 'guild'],
    },
    {
      id: 'w03-recruits',
      date: '2026-12-01',
      week: 3,
      kind: 'town',
      title: { en: 'Week 3 Stage Coach recruits', ko: '3주차 역마차 신규 영웅' },
      heroes: [
        {
          name: 'Mont-Canisi', cls: 'Highwayman', cls_ko: '노상강도', title: 'Seeker Highwayman', resolve: 0,
          quirks: { pos: ['Weald Scrounger'], neg: ['Nocturnal', 'Light Sensitive'] },
          stats: { hp: 23, dodge: 10, prot: '0%', spd: 5, acc: '+0', crit: '5.0%', dmg: '5-10' },
          res: { stun: 30, blight: 30, disease: 30, deathblow: 67, move: 30, bleed: 30, debuff: 30, trap: 40 },
          img: 'img/w03-mont-canisi.webp',
        },
        {
          name: 'Tourlaville', cls: 'Occultist', cls_ko: '오컬티스트', title: 'Seeker Occultist', resolve: 0,
          quirks: { pos: ['Balanced'], neg: ['God Fearing'] },
          stats: { hp: 19, dodge: 10, prot: '0%', spd: 6, acc: '+0', crit: '6.0%', dmg: '4-7' },
          res: { stun: 20, blight: 30, disease: 40, deathblow: 67, move: 35, bleed: 40, debuff: 60, trap: 10 },
          img: 'img/w03-tourlaville.webp',
        },
        {
          name: 'Mathan', cls: 'Occultist', cls_ko: '오컬티스트', title: 'Seeker Occultist', resolve: 0,
          quirks: { pos: ['Skilled Gambler'], neg: ['Fear of Unholy'] },
          stats: { hp: 19, dodge: 10, prot: '0%', spd: 6, acc: '+0', crit: '6.0%', dmg: '4-7' },
          res: { stun: 20, blight: 30, disease: 40, deathblow: 67, move: 20, bleed: 40, debuff: 60, trap: 10 },
          img: 'img/w03-mathan.webp',
        },
      ],
      notes: [
        {
          en: 'Recruit scores (site\'s scoring tab): Tourlaville 59, Mathan 50, Mont-Canisi 39. Advice: hire Tourlaville only. Hired Tourlaville (roster 6/15).',
          ko: '영입 점수 (사이트 점수 탭): 투를라빌 59, 마탕 50, 몽카니지 39. 조언: 투를라빌만 고용. 투를라빌 고용 (명단 6/15).',
        },
      ],
      sources: [{ name: 'Recruit score tab on this site', url: 'index.html#tab=recruit' }],
      tags: ['stagecoach', 'recruit', 'quirks'],
    },
    {
      id: 'w03-before-e03',
      date: '2026-12-01',
      week: 3,
      kind: 'town',
      title: { en: 'Week 3: hamlet before expedition 3', ko: '3주차: 원정 3 출발 전 햄릿' },
      party: [
        { name: 'Reynauld', cls: 'Crusader', cls_ko: '성전사', lvl: 1 },
        { name: 'Dismas', cls: 'Highwayman', cls_ko: '노상강도', lvl: 1 },
        { name: 'Fecamp', cls: 'Plague Doctor', cls_ko: '역병 의사', lvl: 1 },
        { name: 'Tourlaville', cls: 'Occultist', cls_ko: '오컬티스트', lvl: 0 },
      ],
      stats: [
        { en: 'Gold', ko: '금화', value: '10,770' },
        { en: 'Busts / Portraits / Deeds / Crests / Shards', ko: '흉상 / 초상화 / 증서 / 문장 / 파편', value: '22 / 4 / 3 / 18 / 0' },
        { en: 'Roster', ko: '영웅 명단', value: '6 / 15' },
        { en: 'Weapons', ko: '무기', value: 'Reynauld 2, Dismas 2, others 1' },
        { en: 'Plan', ko: '계획', value: 'Short Ruins; rest Pont (afflicted) and Claville' },
        { en: 'Planned provisions', ko: '준비 보급품', value: 'Food 10, Torch 10, Shovel 2, Key 1, Holy Water 3, Herbs 1, Bandage 2' },
      ],
      notes: [
        {
          en: 'Portraits 10 → 4 and crests 32 → 18 since the Guild screen, which fits Instructor Mastery 1 (6 portraits + 14 crests).',
          ko: '길드 화면 이후 초상화 10 → 4, 문장 32 → 18. 교관 숙련 1단계 (초상화 6 + 문장 14) 구매와 일치.',
        },
        {
          en: 'Correction: the chat advice said to upgrade Tourlaville\'s gear and skills, but he is Resolve 0, so the Blacksmith and Guild won\'t let him yet.',
          ko: '정정: 채팅 조언이 투를라빌 장비·스킬 강화를 권했지만, 결의 0이라 아직 대장간·길드 강화 불가.',
        },
      ],
      lessons: [
        {
          en: 'Gear and skill ranks are gated by Resolve level (rank 2 needs Resolve 1). Fresh Seeker recruits (Resolve 0) need one expedition before they can be upgraded. Check the Resolve badge before planning upgrades.',
          ko: '장비·스킬 등급은 결의 레벨로 제한됨 (2등급은 결의 1 필요). 갓 고용한 Seeker (결의 0)는 원정 한 번 다녀와야 강화 가능. 강화 계획 전에 결의 표시부터 확인.',
        },
        {
          en: 'Provisions corrected after expedition 2: torches back up to 10 for a short Ruins run.',
          ko: '원정 2 이후 보급품 수정: 짧은 폐허 원정에 횃불 10개로 다시 늘림.',
        },
      ],
      images: [{ src: 'img/w03-hamlet-before-e03.webp', en: 'Hamlet before expedition 3 (6/15, Tourlaville hired)', ko: '원정 3 전 햄릿 (6/15, 투를라빌 고용)' }],
      tags: ['hamlet', 'embark', 'resolve'],
    },
    {
      id: 'e03-ruins-skirmish',
      date: '2026-12-01',
      week: 3,
      kind: 'expedition',
      title: { en: 'Expedition 3: Ruins Skirmish (Victory)', ko: '원정 3: 폐허 소탕전 (승리)' },
      party: [
        { name: 'Reynauld', cls: 'Crusader (rank 1)', cls_ko: '성전사 · 1열', lvl: 1 },
        { name: 'Dismas', cls: 'Highwayman (rank 2)', cls_ko: '노상강도 · 2열', lvl: 1 },
        { name: 'Fecamp', cls: 'Plague Doctor (rank 3)', cls_ko: '역병 의사 · 3열', lvl: 1 },
        { name: 'Tourlaville', cls: 'Occultist (rank 4)', cls_ko: '오컬티스트 · 4열', lvl: 0 },
      ],
      stats: [
        { en: 'Quest', ko: '퀘스트', value: 'Ruins · Skirmish · Short · Apprentice (Lvl 1)' },
        { en: 'Goal', ko: '목표', value: 'Complete 100% of room battles · 방 전투 100% 완료' },
        { en: 'Rewards', ko: '보상', value: '3,000 gold, 2 portraits, 1 trinket' },
        { en: 'Party name', ko: '파티 이름', value: 'Mixed Bag' },
        { en: 'Gold', ko: '금화', value: '10,770 → 6,020 → 3,020 (after provisions)' },
        { en: 'Provisions bought', ko: '구매 보급품', value: 'Food 10, Torch 10, Shovel 2, Key 1, Holy Water 3, Herbs 1, Bandage 2' },
        { en: 'Scouting chance', ko: '정찰 확률', value: '25.0%' },
        { en: 'Resting', ko: '휴식', value: 'Claville (Tavern), Pont (Abbey)' },
        { en: 'Result', ko: '결과', value: 'Victory · 승리' },
        { en: 'Collected treasure', ko: '획득 재화', value: '5,470' },
        { en: 'Collected heirlooms', ko: '획득 가보', value: 'Busts 6, Portraits 0, Deeds 0, Crests 4' },
      ],
      newQuirks: [
        { hero: 'Reynauld', note: '+2 Resolve XP → Resolve 2', neg: ['Known Cheat'] },
        { hero: 'Dismas', note: '+2 Resolve XP → Resolve 2', neg: ['Misses the Spot'] },
        { hero: 'Fecamp', note: '+2 Resolve XP' },
        { hero: 'Tourlaville', note: '+2 Resolve XP → Resolve 1', neg: ['Weak Grip'] },
      ],
      notes: [
        {
          en: 'Fecamp now has a rank-2 weapon too. Torches back to 10 after running out on expedition 2.',
          ko: '페캄도 2등급 무기. 원정 2에서 횃불이 떨어졌던 걸 반영해 횃불 10개.',
        },
        {
          en: 'Bookshelf, used with Fecamp: he gained Beast Slayer (+10 ACC, +5% CRIT vs Beast).',
          ko: '책장을 페캄으로 사용: Beast Slayer 획득 (짐승 상대 명중 +10, 치명 +5%).',
        },
        {
          en: 'Fecamp\'s sheet: Blinding Gas is learned at rank 2 but was not equipped (equipped: Noxious Blast 2, Plague Grenade 2, Emboldening Vapours 1, Disorienting Blast 2). Learned skills can be swapped in and out of the 4 slots anywhere outside combat; learning new skills and ranking up happen only at the Guild.',
          ko: '페캄 캐릭터창: 눈멀게 하는 가스 (Blinding Gas)를 2등급으로 배웠지만 장착 안 되어 있었음 (장착: Noxious Blast 2, Plague Grenade 2, Emboldening Vapours 1, Disorienting Blast 2). 배운 스킬은 전투 밖이면 어디서든 4칸에 바꿔 낄 수 있고, 새로 배우기·등급 올리기만 길드 전용.',
        },
        {
          en: 'Heirloom Chest with a full bag. Site data: key 100% heirlooms x3; bare hand 75% gold/gems x2, 12.5% Bleed, 12.5% Blight. Plan: free a slot, use the key. Result: not recorded.',
          ko: '가방이 가득 찬 상태에서 가보 상자. 사이트 데이터: 열쇠 100% 가보 x3. 맨손 75% 금화/보석 x2, 12.5% 출혈, 12.5% 중독. 계획: 한 칸 비우고 열쇠 사용. 결과: 기록 안 됨.',
        },
        {
          en: 'Alchemy Table. Site data: bare hand 50% Blight, 25% gold/gems, 25% nothing; Medicinal Herbs 100% gold/gems x2; torch sets light to 100. Result: not recorded.',
          ko: '연금술 탁자. 사이트 데이터: 맨손 50% 중독, 25% 금화/보석, 25% 아무 일 없음. 약초 100% 금화/보석 x2. 횃불은 빛을 100으로. 결과: 기록 안 됨.',
        },
        {
          en: 'Stack of Books at light 0 (4 torches left). Site data: bare hand 22.2% positive quirk, 22.2% Stress +25, 11.1% negative quirk, 11.1% light -25, 16.7% journal, 16.7% nothing; torch = Stress +100. Advice: skip it and relight. Result: not recorded.',
          ko: '빛 0 상태에서 책 더미 (횃불 4개 남음). 사이트 데이터: 맨손 22.2% 긍정 기벽, 22.2% 스트레스 +25, 11.1% 부정 기벽, 11.1% 빛 -25, 16.7% 일지, 16.7% 아무 일 없음. 횃불 사용 시 스트레스 +100. 조언: 건너뛰고 횃불 켜기. 결과: 기록 안 됨.',
        },
        {
          en: 'Quest complete: Victory. Rewards 3,000 gold, 2 portraits, 1 trinket. Reynauld and Dismas reached Resolve 2 (rank-3 gear and skills now possible once the buildings are upgraded); Tourlaville reached Resolve 1. Three new negative quirks this time.',
          ko: '퀘스트 완료: 승리. 보상 금화 3,000, 초상화 2, 장신구 1. 레이놀드와 디스마스 결의 2 도달 (건물만 올리면 3등급 장비·스킬 가능), 투를라빌 결의 1. 이번엔 부정 기벽 3개 획득.',
        },
      ],
      lessons: [
        {
          en: 'After Guild upgrades, re-check each hero\'s equipped 4 skills; a newly ranked skill can sit unequipped.',
          ko: '길드 강화 후엔 영웅마다 장착된 4개 스킬을 다시 확인. 새로 올린 스킬이 장착 안 된 채로 있을 수 있음.',
        },
        {
          en: 'Light vs loot (wiki, Radiant): the extra-loot chance is +25% at 51-75 light, +50% at 26-50, +75% at 1-25, and at 0 light 75% for battles (two extra item types) / 95% for curios. It applies to both battles and curios. Low light also brings +10% to +40% stress, a higher chance of the party being surprised, and stronger enemies.',
          ko: '빛과 전리품 (위키, 래디언트): 추가 전리품 확률은 빛 51-75 +25%, 26-50 +50%, 1-25 +75%, 0이면 전투 75% (추가 아이템 종류 2개) / 큐리오 95%. 전투와 큐리오 모두 적용. 대신 빛이 낮으면 스트레스 +10~40%, 기습당할 확률 증가, 적 강화.',
        },
      ],
      images: [
        { src: 'img/e03-quest.webp', en: 'Ruins Skirmish, party "Mixed Bag"', ko: '폐허 소탕전, 파티 "Mixed Bag"' },
        { src: 'img/e03-provisions.webp', en: 'Provisions bought', ko: '구매한 보급품' },
        { src: 'img/e03-bookshelf.webp', en: 'Bookshelf', ko: '책장' },
        { src: 'img/e03-heirloom-chest.webp', en: 'Heirloom Chest, bag full', ko: '가보 상자, 가방 가득' },
        { src: 'img/e03-alchemy-table.webp', en: 'Alchemy Table', ko: '연금술 탁자' },
        { src: 'img/e03-stack-of-books.webp', en: 'Stack of Books at light 0', ko: '빛 0에서 책 더미' },
        { src: 'img/e03-fecamp-sheet.webp', en: 'Fecamp after the Bookshelf: Beast Slayer; Blinding Gas unequipped', ko: '책장 후 페캄: Beast Slayer, Blinding Gas 미장착' },
        { src: 'img/e03-victory.webp', en: 'Victory: quest rewards, treasure, heirlooms', ko: '승리: 퀘스트 보상, 재화, 가보' },
        { src: 'img/e03-quirks-gained.webp', en: 'Resolve XP and new quirks', ko: '결의 경험치와 새 기벽' },
      ],
      sources: [{ name: 'Light Meter, Darkest Dungeon Wiki', url: 'https://darkestdungeon.wiki.gg/wiki/Light_Meter' }],
      tags: ['expedition', 'ruins', 'embark', 'provisions', 'light', 'victory'],
    },
    {
      id: 'w04-desert-wind',
      date: '2026-12-01',
      week: 4,
      kind: 'event',
      title: { en: 'Week 4 report: rest results and A Desert Wind', ko: '4주차 보고: 휴식 결과와 A Desert Wind' },
      stats: [
        { en: 'Roster', ko: '영웅 명단', value: '7 / 15' },
        { en: 'Cost', ko: '비용', value: '0 (joins automatically)' },
      ],
      heroes: [
        {
          name: 'Corbet', cls: 'Shieldbreaker', cls_ko: '실드브레이커', title: 'Seeker Shieldbreaker', resolve: 0,
          quirks: { pos: ['Balanced', 'Unyielding'], neg: ['Deviant Tastes'] },
          stats: { hp: 20, dodge: 8, prot: '0%', spd: 5, acc: '+0', crit: '6.0%', dmg: '5-10' },
          res: { stun: 50, blight: 20, disease: 30, deathblow: 77, move: 65, bleed: 30, debuff: 30, trap: 20 },
          img: 'img/w04-corbet.webp',
        },
      ],
      notes: [
        {
          en: 'Tavern: Claville recovered 45 stress. Abbey: Pont recovered 45 stress and is no longer Abusive, but gained Enlightened (negative: from now on he will only Meditate for stress relief).',
          ko: '주점: 클라빌 스트레스 45 회복. 수도원: 퐁 스트레스 45 회복, 학대적 해제. 대신 깨달음 획득 (부정: 이후 명상으로만 스트레스 해소).',
        },
        {
          en: 'After expedition 3, the town event "A Desert Wind" fired and Corbet (Seeker Shieldbreaker, The Shieldbreaker DLC) joined the roster for free, without the Stage Coach.',
          ko: '원정 3 후 마을 이벤트 "A Desert Wind"가 발생해 코르베 (Seeker 실드브레이커, Shieldbreaker DLC)가 역마차 없이 무료로 합류.',
        },
        {
          en: 'Roster badges now: Reynauld and Dismas Resolve 2, Fecamp, Claville, Pont and Tourlaville Resolve 1, Corbet 0.',
          ko: '현재 결의: 레이놀드·디스마스 2, 페캄·클라빌·퐁·투를라빌 1, 코르베 0.',
        },
      ],
      lessons: [
        {
          en: 'Stress-relief buildings can hand out a "will only use this activity" quirk (Pont got Enlightened at the Abbey). That limits his options later.',
          ko: '스트레스 해소 시설에서 "이 활동만 이용" 기벽이 붙을 수 있음 (퐁이 수도원에서 깨달음 획득). 이후 선택지가 줄어듦.',
        },
      ],
      images: [
        { src: 'img/w04-report.webp', en: 'Week 4 report', ko: '4주차 보고' },
        { src: 'img/w04-desert-wind.webp', en: 'Town event: A Desert Wind', ko: '마을 이벤트: A Desert Wind' },
      ],
      tags: ['event', 'recruit', 'dlc', 'stress', 'quirks'],
    },
    {
      id: 'w04-sanitarium',
      date: '2026-12-01',
      week: 4,
      kind: 'town',
      title: { en: 'Sigman hired, Sanitarium upgraded', ko: '시그먼 영입, 요양원 업그레이드' },
      newQuirks: [
        { hero: 'Reynauld', note: 'before treatment (Kleptomaniac removed afterwards) · 치료 전 (이후 도벽 제거됨)',
          pos: ['Skilled Gambler', 'Warrior of Light', 'Beast Hater', 'Eldritch Slayer', 'Ruins Adventurer'],
          neg: ['God Fearing', 'Kleptomaniac', 'Known Cheat'] },
      ],
      stats: [
        { en: 'Roster', ko: '로스터', value: '8 / 15' },
        { en: 'Gold', ko: '금화', value: '11,490' },
        { en: 'Busts / Portraits / Deeds / Crests / Shards', ko: '흉상 / 초상화 / 증서 / 문장 / 파편', value: '19 / 4 / 3 / 14 / 0' },
        { en: 'Sanitarium upgraded', ko: '요양원 업그레이드', value: '14%' },
        { en: 'Kleptomaniac removal', ko: '도벽 제거 비용', value: '4,000' },
      ],
      notes: [
        { en: 'Hired Sigman (Arbalest, Resolve 0) from the stagecoach. Roster is now 8 of 15.',
          ko: '역마차에서 시그먼(석궁수, 결의 0)을 영입. 로스터 8/15.' },
        { en: 'Bought Sanitarium Treatment Library levels 1 and 2. Removing Kleptomaniac now costs 4,000 gold.',
          ko: '요양원 치료 서고(Treatment Library) 1, 2단계 구매. 도벽(Kleptomaniac) 제거 비용 4,000 금화.' },
        { en: 'Treatment Library level 3 costs 12 busts + 8 crests. Held off to keep crests for Blacksmith Armorsmithing 1. Medical Devices 1 is 3 busts + 3 crests; Patient Cells 1 is 10 busts + 6 crests.',
          ko: '치료 서고 3단계는 흉상 12 + 문장 8. 대장간 방어구 1단계에 쓸 문장을 아끼려고 보류. 의료 기구 1단계는 흉상 3 + 문장 3, 환자 병실 1단계는 흉상 10 + 문장 6.' },
        { en: 'Reynauld went into the Treatment Ward to remove Kleptomaniac. God Fearing is locked (skull icon). Removed for 4,000 gold.',
          ko: '레이널드를 치료 병동에 넣어 도벽 제거. God Fearing은 고정(해골 아이콘). 4,000 금화로 제거 완료.' },
      ],
      images: [
        { src: 'img/w04-sanitarium.webp', en: 'Sanitarium: Treatment Library 2, Reynauld in the Treatment Ward', ko: '요양원: 치료 서고 2단계, 레이널드 치료 병동 배치' },
      ],
      tags: ['sanitarium', 'quirks', 'recruit', 'hamlet'],
    },
    {
      id: 'w04-prep-e04',
      date: '2026-12-01',
      week: 4,
      kind: 'town',
      title: { en: 'Prep for expedition 4: skills, trinkets, Treatment Library 3', ko: '원정 4 준비: 스킬, 장신구, 치료 서고 3단계' },
      party: [
        { name: 'Corbet', cls: 'Shieldbreaker (rank 1)', cls_ko: '실드브레이커 · 1열', lvl: null },
        { name: 'Dismas', cls: 'Highwayman (rank 2)', cls_ko: '노상강도 · 2열', lvl: 2 },
        { name: 'Tourlaville', cls: 'Occultist (rank 3)', cls_ko: '오컬티스트 · 3열', lvl: null },
        { name: 'Claville', cls: 'Vestal (rank 4)', cls_ko: '성녀 · 4열', lvl: null },
      ],
      stats: [
        { en: 'Gold after prep', ko: '준비 후 금화', value: '240' },
        { en: 'Armorsmithing 1', ko: '방어구 1단계', value: '8 deeds + 8 crests (had 3 deeds)' },
        { en: 'Quest', ko: '퀘스트', value: 'Ruins · Medium · Kill the Necromancer Apprentice' },
      ],
      notes: [
        { en: 'Armorsmithing 1 needs 8 deeds and W had only 3, so the crests were not needed for it after all. Treatment Library went to level 3 (12 busts + 8 crests).',
          ko: '방어구 1단계는 증서 8개가 필요한데 3개뿐이라 어차피 못 올림. 그래서 문장을 아낄 이유가 없어져 치료 서고 3단계(흉상 12 + 문장 8)까지 올림.' },
        { en: "Reynauld's Kleptomaniac was removed for 4,000 gold (paid before level 3 was bought). Reynauld learned Inspiring Cry.",
          ko: '레이널드 도벽 제거 4,000 금화 (3단계 구매 전에 지불). 레이널드 Inspiring Cry 습득.' },
        { en: 'Skill loadouts were set for Pont, Claville, Corbet and Dismas. Gold fell to 240.',
          ko: '폰트, 클라빌, 코르벳, 디스마스 스킬 구성 변경. 금화가 240까지 줄어듦.' },
        { en: 'Party: Corbet rank 1, Dismas rank 2, Tourlaville rank 3, Claville rank 4. Trinkets: Protection Stone and Stun Charm on Corbet, Sniper\'s Ring on Claville. The red icon on the roster means "picked for the party".',
          ko: '파티: 1열 코르벳, 2열 디스마스, 3열 투를라빌, 4열 클라빌. 장신구: 코르벳에 Protection Stone + Stun Charm, 클라빌에 Sniper\'s Ring. 로스터의 빨간 아이콘은 "파티에 선택됨" 표시.' },
        { en: 'Quest reward: 4,500 gold, 4 portraits, 6 crests and the Very Rare Pagan Talisman (+25% DMG vs Fanatic, -10% Stress). W kept this quest instead of rerolling.',
          ko: '퀘스트 보상: 금화 4,500, 초상화 4, 문장 6, 매우 희귀 Pagan Talisman(광신자 대상 피해 +25%, 스트레스 -10%). 다시 뽑지 않고 이 퀘스트로 진행.' },
        { en: 'With 240 gold W could not buy the bandage, key or herbs the provision list suggests.',
          ko: '금화 240으로는 보급 추천의 붕대 1개, 열쇠, 약초를 살 수 없었음.' },
      ],
      lessons: [
        { en: 'Check deed count before saving crests for a Blacksmith level: deeds are usually the bottleneck early.',
          ko: '대장간 업그레이드용으로 문장을 아끼기 전에 증서 수부터 확인. 초반엔 증서가 병목.' },
        { en: 'Leave gold for provisions before spending on treatments: running out cost the key and herbs for curios.',
          ko: '치료에 돈 쓰기 전에 보급품 살 돈을 남겨둘 것. 열쇠·약초를 못 사서 큐리오를 놓침.' },
      ],
      images: [
        { src: 'img/w04-blacksmith.webp', en: 'Blacksmith: Armorsmithing 1 needs 8 deeds + 8 crests', ko: '대장간: 방어구 1단계 증서 8 + 문장 8 필요' },
        { src: 'img/w04-trinkets.webp', en: 'Trinkets owned: Disease Charm, Move Charm, Vengeful Boots, Eldritch Slayer\'s Ring, Sniper\'s Ring, Protection Stone, Stun Charm', ko: '보유 장신구 7종' },
        { src: 'img/e04-quest.webp', en: 'Quest: Kill the Necromancer Apprentice (Ruins, Medium), Pagan Talisman reward', ko: '퀘스트: 강령술사 견습생 처치 (폐허, 중간), 보상 Pagan Talisman' },
      ],
      tags: ['town', 'blacksmith', 'sanitarium', 'trinkets', 'skills'],
    },
    {
      id: 'e04-ruins-apprentice',
      date: '2026-12-01',
      week: 4,
      kind: 'expedition',
      title: { en: 'Expedition 4: Ruins, Kill the Necromancer Apprentice (Victory)', ko: '원정 4: 폐허, 강령술사 견습생 처치 (승리)' },
      party: [
        { name: 'Corbet', cls: 'Shieldbreaker (rank 1)', cls_ko: '실드브레이커 · 1열', lvl: null },
        { name: 'Dismas', cls: 'Highwayman (rank 2)', cls_ko: '노상강도 · 2열', lvl: 2 },
        { name: 'Tourlaville', cls: 'Occultist (rank 3)', cls_ko: '오컬티스트 · 3열', lvl: null },
        { name: 'Claville', cls: 'Vestal (rank 4)', cls_ko: '성녀 · 4열', lvl: null },
      ],
      newQuirks: [
        { hero: 'Corbet', note: 'Suit of Armor → Ruins Adventurer; caught Tapeworm · 갑옷에서 폐허 모험가, 촌충 감염', pos: ['Ruins Adventurer', 'Evasive'], neg: ['Soft'] },
        { hero: 'Dismas', pos: ['Skilled Gambler'] },
        { hero: 'Tourlaville', pos: ['Warrior of Light', 'Skilled Gambler'], neg: ['Thanatophobia'] },
      ],
      stats: [
        { en: 'Result', ko: '결과', value: 'Victory · 승리' },
        { en: 'Collected treasure', ko: '획득 재화', value: '8,930' },
        { en: 'Heirlooms (busts / portraits / deeds / crests)', ko: '가보 (흉상/초상화/증서/문장)', value: '12 / 3 / 4 / 8' },
        { en: 'Quest reward', ko: '퀘스트 보상', value: '4,500 gold, 4 portraits, 6 crests, Pagan Talisman' },
        { en: 'Afflictions', ko: '붕괴', value: 'Corbet Hopeless · Tourlaville Masochistic · Claville Fearful' },
      ],
      notes: [
        { en: 'Locked Display Cabinet: needs a key or a shovel. Opened with a shovel.',
          ko: '잠긴 진열장(Locked Display Cabinet): 열쇠나 삽 필요. 삽으로 열었음.' },
        { en: 'Sarcophagus: opened bare-handed (site data: 60% gold or heirlooms, 20% Thanatophobia, 20% nothing).',
          ko: '석관(Sarcophagus): 맨손으로 열었음 (사이트 데이터: 60% 금화/가보, 20% 죽음 공포증, 20% 없음).' },
        { en: 'Alchemy Table skipped: no Medicinal Herbs. Suit of Armor gave Corbet Ruins Adventurer.',
          ko: '연금술 탁자는 약초가 없어서 건너뜀. 갑옷(Suit of Armor)에서 코르벳이 폐허 모험가 획득.' },
        { en: 'Correction: earlier advice to skip the Locked Sarcophagus was wrong. It also opens with a shovel.',
          ko: '정정: 앞서 잠긴 석관(Locked Sarcophagus)은 건너뛰라고 했지만 틀림. 삽으로도 열림.' },
        { en: 'W forgot to camp before the boss and ran out of food and torches. The boss went down, but the party came out with full stress and three afflictions.',
          ko: '보스 전에 캠핑을 잊어서 음식과 횃불이 바닥남. 보스는 잡았지만 스트레스 만땅, 붕괴 3명으로 귀환.' },
      ],
      lessons: [
        { en: 'On a medium dungeon, camp before the boss room: it restores stress, HP and hunger, and an unused camp is wasted.',
          ko: '중간 던전에서는 보스 방 전에 캠핑할 것. 스트레스·체력·허기를 회복하는데, 안 쓰면 그대로 낭비.' },
        { en: 'Without keys or herbs, the shovel is the fallback for locked Ruins curios (Display Cabinet, Locked Sarcophagus).',
          ko: '열쇠·약초가 없으면 폐허의 잠긴 큐리오(진열장, 잠긴 석관)는 삽으로 대신 열 수 있음.' },
      ],
      images: [
        { src: 'img/e04-display-cabinet.webp', en: 'Locked Display Cabinet', ko: '잠긴 진열장' },
        { src: 'img/e04-corbet.webp', en: 'Corbet after the run: Ruins Adventurer, Tapeworm', ko: '원정 후 코르벳: 폐허 모험가, 촌충' },
        { src: 'img/e04-victory.webp', en: 'Victory: 8,930 treasure, heirlooms 12 / 3 / 4 / 8', ko: '승리: 재화 8,930, 가보 12/3/4/8' },
        { src: 'img/e04-results.webp', en: 'New quirks and afflictions', ko: '새 기벽과 붕괴' },
      ],
      tags: ['ruins', 'boss', 'quirks', 'affliction', 'camping'],
    },
    {
      id: 'e05-warrens-skirmish',
      date: '2026-12-02',
      week: 5,
      kind: 'expedition',
      title: { en: 'Expedition 5: Warrens short skirmish (Victory)', ko: '원정 5: 사육장 짧은 소탕전 (승리)' },
      party: [
        { name: 'Reynauld', cls: 'Crusader', cls_ko: '성전사', lvl: 2 },
        { name: 'Pont', cls: 'Houndmaster', cls_ko: '사냥개 조련사', lvl: 1 },
        { name: 'Fecamp', cls: 'Plague Doctor', cls_ko: '역병 의사', lvl: 1 },
        { name: 'Sigman', cls: 'Arbalest', cls_ko: '석궁수', lvl: 0 },
      ],
      newQuirks: [
        { hero: 'Reynauld', note: 'disease: Ennui · 질병: 권태', neg: ['Weald Phobe', 'Ennui'] },
        { hero: 'Pont', neg: ['Winded'] },
        { hero: 'Fecamp', neg: ['Anemic'] },
      ],
      stats: [
        { en: 'Result', ko: '결과', value: 'Victory · 승리' },
        { en: 'Quest', ko: '퀘스트', value: 'Warrens · Short · Skirmish (Apprentice)' },
        { en: 'Quest reward', ko: '퀘스트 보상', value: '3,000 gold + 3 deeds' },
        { en: 'Collected treasure', ko: '획득 재화', value: '6,960' },
        { en: 'Heirlooms (busts / portraits / deeds / crests)', ko: '가보 (흉상/초상화/증서/문장)', value: '2 / 2 / 4 / 12' },
        { en: 'Afflictions', ko: '붕괴', value: 'Sigman Abusive' },
      ],
      notes: [
        { en: 'Curios used: Dinner Cart with Medicinal Herbs (food and gold), Bone Altar, Pile of Bones, Rack of Blades.',
          ko: '사용한 큐리오: 약초를 쓴 Dinner Cart(음식과 금화), Bone Altar, Pile of Bones, Rack of Blades.' },
        { en: 'The run left several negative results: Reynauld caught the disease Ennui and the quirk Weald Phobe; Pont gained Winded and Fecamp Anemic (both negative quirks, not diseases). Sigman came back Abusive.',
          ko: '부정 결과가 많았음: 레이널드는 질병 권태(Ennui)와 기벽 잡목숲 공포증(Weald Phobe), 폰트는 숨참(Winded), 페캉은 빈혈(Anemic) (둘 다 질병이 아니라 부정 기벽). 시그먼은 학대(Abusive) 붕괴로 귀환.' },
        { en: '12 crests and 4 deeds from heirlooms plus 3 deeds from the quest bring deeds up for Blacksmith Armorsmithing.',
          ko: '가보 문장 12, 증서 4에 퀘스트 증서 3까지 더해 대장간 방어구 업그레이드용 증서가 늘어남.' },
      ],
      images: [
        { src: 'img/e05-victory.webp', en: 'Victory: 3,000 gold + 3 deeds, 6,960 treasure, heirlooms 2 / 2 / 4 / 12', ko: '승리: 금화 3,000 + 증서 3, 재화 6,960, 가보 2/2/4/12' },
        { src: 'img/e05-results.webp', en: 'New quirks, disease and affliction', ko: '새 기벽, 질병, 붕괴' },
      ],
      tags: ['warrens', 'skirmish', 'quirks', 'disease', 'affliction'],
    },
    {
      id: 'w06-stress-relief',
      date: '2026-12-02',
      week: 6,
      kind: 'town',
      title: { en: 'Week 6 report: stress relief after expedition 4', ko: '6주차 보고: 원정 4 이후 스트레스 회복' },
      newQuirks: [
        { hero: 'Claville', note: 'from the Abbey (Meditation) · 수도원 명상 중 획득', neg: ['Unquiet Mind'] },
      ],
      stats: [
        { en: 'Corbet (Tavern)', ko: '코르벳 (주점)', value: '-45 stress, no longer Hopeless' },
        { en: 'Tourlaville (Abbey, Prayer)', ko: '투를라빌 (수도원 기도)', value: '-55 stress, no longer Masochistic' },
        { en: 'Claville (Abbey, Meditation)', ko: '클라빌 (수도원 명상)', value: '-56 stress, no longer Fearful' },
      ],
      notes: [
        { en: 'All three afflictions from expedition 4 were cleared by one week of stress relief.',
          ko: '원정 4에서 생긴 붕괴 3개가 스트레스 회복 1주일로 모두 풀림.' },
        { en: 'Tourlaville "has been inspired with holy worship and wishes to remain in Prayer": a town event that keeps the hero in that activity next week too.',
          ko: '투를라빌은 "신앙에 감화되어 기도를 계속하고 싶어 함": 다음 주에도 같은 시설에 머무르는 마을 이벤트.' },
        { en: 'Claville "could not achieve a meditative state" and gained Unquiet Mind (cannot Meditate in the Cloister). Prayer and Flagellation in the Abbey still work, and so does the Tavern.',
          ko: '클라빌은 "명상에 들지 못해" 불안한 마음(Unquiet Mind, 회랑 명상 불가) 획득. 수도원의 기도·채찍질과 주점은 그대로 이용 가능.' },
      ],
      lessons: [
        { en: 'Stress-relief buildings can add a negative quirk or keep a hero for an extra week, so plan around a hero being unavailable.',
          ko: '스트레스 회복 시설은 부정 기벽을 붙이거나 영웅을 한 주 더 붙잡을 수 있음. 그 영웅이 빠질 수 있다고 보고 계획할 것.' },
      ],
      images: [
        { src: 'img/w06-stress-relief.webp', en: 'Week 6 report: Tavern and Abbey results', ko: '6주차 보고: 주점·수도원 결과' },
      ],
      tags: ['town', 'stress', 'affliction', 'quirks'],
    },
    {
      id: 'e06-weald-skirmish',
      date: '2026-12-02',
      week: 6,
      kind: 'expedition',
      title: { en: 'Expedition 6: Weald short skirmish (Victory)', ko: '원정 6: 잡목숲 짧은 소탕전 (승리)' },
      party: [
        { name: 'Dismas', cls: 'Highwayman', cls_ko: '노상강도', lvl: 3 },
        { name: 'Pont', cls: 'Houndmaster', cls_ko: '사냥개 조련사', lvl: 1 },
        { name: 'Fecamp', cls: 'Plague Doctor', cls_ko: '역병 의사', lvl: 2 },
        { name: 'Claville', cls: 'Vestal', cls_ko: '성녀', lvl: 2 },
      ],
      newQuirks: [
        { hero: 'Dismas', note: 'reached Resolve 3; Mankind Hater replaced an existing quirk (swap icon) · 결의 3 달성, 기존 기벽 대체', pos: ['Mankind Hater'] },
        { hero: 'Pont', pos: ['Irrepressible'], neg: ['Germophobe'] },
        { hero: 'Fecamp', note: 'Resolve 2 · 결의 2', pos: ['Cove Tactician'] },
        { hero: 'Claville', note: 'Resolve 2 · 결의 2', neg: ['Calm'] },
      ],
      stats: [
        { en: 'Result', ko: '결과', value: 'Victory · 승리' },
        { en: 'Quest', ko: '퀘스트', value: 'Weald · Short · Skirmish (Apprentice)' },
        { en: 'Quest reward', ko: '퀘스트 보상', value: '3,000 gold + 3 crests + Defender\'s Seal' },
        { en: 'Collected treasure', ko: '획득 재화', value: '6,360' },
        { en: 'Heirlooms (busts / portraits / deeds / crests)', ko: '가보 (흉상/초상화/증서/문장)', value: '2 / 2 / 2 / 20' },
      ],
      notes: [
        { en: 'Curios: Old Tree with Antivenom (100% loot), Eerie Spiderweb with a bandage (gold/gems x2 plus gems or a trinket), Beast Carcass skipped, Ancient Coffin bare-handed, Left Luggage with Antivenom (100% loot).',
          ko: '큐리오: 고목에 해독제(100% 전리품), 으스스한 거미줄에 붕대(금화/보석 x2 + 보석 또는 장신구), 짐승 사체는 건너뜀, 고대 관은 맨손, 버려진 짐에 해독제(100% 전리품).' },
        { en: 'Quirk polarity from the site data: Mankind Hater, Irrepressible and Cove Tactician are positive; Germophobe and Calm are negative.',
          ko: '사이트 데이터 기준 기벽 구분: 인간 혐오·불굴·해안 동굴 전술가는 긍정, 결벽증·느긋함은 부정.' },
        { en: 'A clean run: no disease or affliction this time. 20 crests from heirlooms.',
          ko: '깔끔한 원정: 이번엔 질병·붕괴 없음. 가보 문장 20개 획득.' },
      ],
      lessons: [
        { en: 'Antivenom doubles as a key in the Weald: Old Tree and Left Luggage both give guaranteed loot with it.',
          ko: '잡목숲에서는 해독제가 열쇠 역할: 고목과 버려진 짐 모두 해독제를 쓰면 확정 전리품.' },
      ],
      images: [
        { src: 'img/e06-victory.webp', en: 'Victory: 3,000 gold + 3 crests, 6,360 treasure, heirlooms 2 / 2 / 2 / 20', ko: '승리: 금화 3,000 + 문장 3, 재화 6,360, 가보 2/2/2/20' },
        { src: 'img/e06-defenders-seal.webp', en: 'Quest trinket: Defender\'s Seal (Crusader only, Common, +5% PROT, -3% CRT)', ko: '퀘스트 장신구: Defender\'s Seal (성전사 전용, 일반, 방어 +5%, 치명 -3%)' },
        { src: 'img/e06-results.webp', en: 'New quirks; Dismas reaches Resolve 3', ko: '새 기벽, 디스마스 결의 3' },
      ],
      tags: ['weald', 'skirmish', 'quirks', 'curios'],
    },
    {
      id: 'w06-roster',
      date: '2026-12-02',
      week: 6,
      kind: 'town',
      title: { en: 'Week 6 roster: 15 / 15, character sheets', ko: '6주차 로스터: 15/15, 캐릭터창 갱신' },
      heroes: [
        {
          name: 'Reynauld', cls: 'Crusader', cls_ko: '성전사', title: 'Adventurer Crusader', resolve: 2,
          quirks: { pos: ['Beast Hater', 'Ruins Adventurer', 'Skilled Gambler', 'Eldritch Slayer', 'Warrior of Light'], neg: ['God Fearing', 'Known Cheat', 'Weald Phobe'] },
          locked: ['God Fearing', 'Known Cheat'],
          stats: { hp: 44, dodge: 10, prot: '0%', spd: 1, acc: '+0', crit: '4.0%', dmg: '7-14' },
          res: { stun: 60, blight: 50, disease: 30, deathblow: 67, move: 60, bleed: 50, debuff: 50, trap: 30 },
          img: 'img/w06-reynauld.webp',
        },
        {
          name: 'Dismas', cls: 'Highwayman', cls_ko: '노상강도', title: 'Veteran Highwayman', resolve: 3,
          quirks: { pos: ['Quick Reflexes', "Healer's Gift", 'Hard Noggin', 'Skilled Gambler', 'Mankind Hater'], neg: ['Known Cheat', 'Bloodthirsty', 'Misses the Spot'] },
          locked: ['Quick Reflexes', 'Known Cheat', 'Bloodthirsty', 'Misses the Spot'],
          stats: { hp: 28, dodge: 15, prot: '0%', spd: 7, acc: '+0', crit: '4.0%', dmg: '6-12' },
          res: { stun: 75, blight: 50, disease: 30, deathblow: 67, move: 60, bleed: 50, debuff: 60, trap: 70 },
          img: 'img/w06-dismas.webp',
        },
        {
          name: 'Fecamp', cls: 'Plague Doctor', cls_ko: '역병 의사', title: 'Adventurer Plague Doctor', resolve: 2,
          quirks: { pos: ['Warrior of Light', 'Musical', 'Beast Slayer', 'Cove Tactician'], neg: ['Enlightened', 'Soft', 'Anemic'] },
          locked: ['Soft', 'Anemic'],
          diseases: ['Tetanus'],
          stats: { hp: 21, dodge: 0, prot: '0%', spd: 7, acc: '-5', crit: '0.0%', dmg: '5-8' },
          res: { stun: 40, blight: 80, disease: 50, deathblow: 67, move: 40, bleed: 30, debuff: 70, trap: 40 },
          img: 'img/w06-fecamp.webp',
        },
        {
          name: 'Claville', cls: 'Vestal', cls_ko: '성녀', title: 'Adventurer Vestal', resolve: 2,
          quirks: { pos: ['Evasive', 'Unyielding', 'Ruins Scrounger'], neg: ['Tuckered Out', 'Shocker', 'Unquiet Mind', 'Calm'] },
          locked: ['Tuckered Out'],
          stats: { hp: 24, dodge: 5, prot: '0%', spd: 2, acc: '+0', crit: '1.0%', dmg: '4-8' },
          res: { stun: 40, blight: 50, disease: 30, deathblow: 77, move: 50, bleed: 60, debuff: 50, trap: 30 },
          img: 'img/w06-claville.webp',
        },
        {
          name: 'Pont', cls: 'Houndmaster', cls_ko: '사냥개 조련사', title: 'Apprentice Houndmaster', resolve: 1,
          quirks: { pos: ['Second Wind', 'Robust', 'Irrepressible'], neg: ['Bloodthirsty', 'Enlightened', 'Winded', 'Germophobe'] },
          locked: ['Bloodthirsty'],
          stats: { hp: 21, dodge: 10, prot: '0%', spd: 5, acc: '+0', crit: '4.0%', dmg: '4-7' },
          res: { stun: 50, blight: 50, disease: 45, deathblow: 67, move: 50, bleed: 50, debuff: 40, trap: 50 },
          img: 'img/w06-pont.webp',
        },
        {
          name: 'Tourlaville', cls: 'Occultist', cls_ko: '오컬티스트', title: 'Apprentice Occultist', resolve: 1,
          quirks: { pos: ['Balanced', 'Warrior of Light', 'Skilled Gambler'], neg: ['God Fearing', 'Weak Grip', 'Thanatophobia'] },
          locked: [],
          stats: { hp: 19, dodge: 10, prot: '0%', spd: 6, acc: '+0', crit: '6.0%', dmg: '4-7' },
          res: { stun: 30, blight: 40, disease: 40, deathblow: 67, move: 45, bleed: 50, debuff: 70, trap: 20 },
          img: 'img/w06-tourlaville.webp',
        },
        {
          name: 'Corbet', cls: 'Shieldbreaker', cls_ko: '실드브레이커', title: 'Apprentice Shieldbreaker', resolve: 1,
          quirks: { pos: ['Evasive', 'Balanced', 'Ruins Adventurer', 'Unyielding'], neg: ['Deviant Tastes'] },
          locked: [],
          diseases: ['Tapeworm'],
          stats: { hp: 20, dodge: 11, prot: '5%', spd: 4, acc: '+0', crit: '6.0%', dmg: '5-10' },
          res: { stun: 80, blight: 30, disease: 30, deathblow: 77, move: 75, bleed: 40, debuff: 40, trap: 30 },
          img: 'img/w06-corbet.webp',
        },
        {
          name: 'Sigman', cls: 'Arbalest', cls_ko: '석궁수', title: 'Apprentice Arbalest', resolve: 1,
          quirks: { pos: ['Ruins Adventurer'], neg: ['Ascetic', 'Germophobe'] },
          locked: [],
          stats: { hp: 27, dodge: 0, prot: '0%', spd: 3, acc: '+0', crit: '6.0%', dmg: '4-8' },
          res: { stun: 50, blight: 40, disease: 30, deathblow: 67, move: 50, bleed: 40, debuff: 40, trap: 20 },
          img: 'img/w06-sigman.webp',
        },
      ],
      stats: [
        { en: 'Roster', ko: '로스터', value: '15 / 15' },
        { en: 'Resolve 1+', ko: '결의 1 이상', value: 'Reynauld, Dismas, Fecamp, Claville, Pont, Tourlaville, Corbet, Sigman' },
        { en: 'Resolve 0 (new recruits)', ko: '결의 0 (신병)', value: 'Grancourt, Tourneville, Mallilie, Vaubadon, Brimou' },
        { en: 'Dismissed', ko: '방출', value: 'Tirel (score 49), Paumera (54) this week; Thibault earlier' },
      ],
      notes: [
        { en: 'Kleptomaniac is gone (removed in week 4 for 4,000). God Fearing and Known Cheat are now both locked (skull icon). Weald Phobe came from expedition 5.',
          ko: '도벽은 4주차에 4,000으로 제거 완료. God Fearing과 Known Cheat는 둘 다 고정(해골 아이콘). Weald Phobe는 원정 5에서 생김.' },
        { en: 'The Diseases box is empty: the Ennui from expedition 5 no longer shows.',
          ko: '질병 칸이 비어 있음: 원정 5에서 걸린 권태(Ennui)가 더 이상 표시되지 않음.' },
        { en: 'Weapon and armor are both rank 2.',
          ko: '무기·방어구 모두 2단계.' },
        { en: 'Current diseases: Fecamp Tetanus, Corbet Tapeworm. Locked quirks (🔒): Dismas Quick Reflexes (positive, locked on purpose) plus Known Cheat, Bloodthirsty and Misses the Spot; Fecamp Soft and Anemic; Claville Tuckered Out; Pont Bloodthirsty.',
          ko: '현재 질병: 페캉 파상풍(Tetanus), 코르벳 촌충(Tapeworm). 고정 기벽(🔒): 디스마스 Quick Reflexes(긍정, 일부러 고정) + Known Cheat·Bloodthirsty·Misses the Spot, 페캉 Soft·Anemic, 클라빌 Tuckered Out, 폰트 Bloodthirsty.' },
        { en: 'Not locked yet, so cheaper to remove: Tourlaville Thanatophobia, Weak Grip, God Fearing; Claville Shocker, Unquiet Mind, Calm; Pont Enlightened, Winded, Germophobe; Fecamp Enlightened; Sigman Ascetic, Germophobe; Corbet Deviant Tastes.',
          ko: '아직 고정 안 됨(제거 비용 저렴): 투를라빌 Thanatophobia·Weak Grip·God Fearing, 클라빌 Shocker·Unquiet Mind·Calm, 폰트 Enlightened·Winded·Germophobe, 페캉 Enlightened, 시그먼 Ascetic·Germophobe, 코르벳 Deviant Tastes.' },
      ],
      tags: ['roster', 'quirks', 'recruit'],
    },
    {
      id: 'ref-map-legend',
      date: '2026-12-01',
      week: 1,
      kind: 'reference',
      title: { en: 'Dungeon map legend', ko: '던전 지도 범례' },
      notes: [
        { en: 'Purple spiderweb on a corridor tile: trap.', ko: '복도의 보라색 거미줄: 함정.' },
        { en: 'Open chest on a corridor tile: curio. Crossed swords: corridor battle. Wall: obstacle (needs a shovel or clearing by hand). Golden star: secret room (only when scouted).', ko: '복도의 열린 상자: 큐리오. 교차한 칼: 복도 전투. 벽: 장애물 (삽 또는 맨손). 금색 별: 비밀의 방 (정찰됐을 때만).' },
        { en: 'Room with a cyan (blue) icon: curio room, which usually also has a battle. Treasure-chest icon: treasure room (Heirloom Chest or Unlocked Strongbox, always with a battle). Red icon: battle only. Red skull: boss. Wooden door: entrance, always empty.', ko: '청록(파란) 아이콘 방: 큐리오 방, 보통 전투도 있음. 보물상자 아이콘: 보물방 (가보 상자 또는 잠기지 않은 금고, 항상 전투 포함). 빨간 아이콘: 전투만. 빨간 해골: 보스. 나무 문: 입구, 항상 비어 있음.' },
        { en: 'Dark tiles: not explored yet. Light grey corridor tiles: already walked. Room with a golden outline and a check mark: visited. Blazing torch: where the party is.', ko: '어두운 칸: 아직 안 간 곳. 밝은 회색 복도: 이미 지나감. 금색 테두리 + 체크 표시 방: 방문함. 타오르는 횃불: 파티 위치.' },
        { en: 'Hunger checks are never shown on the map. Walking back through visited corridors can spawn a new battle, trap or hunger check, more often at low light.', ko: '허기 체크는 지도에 안 보임. 지나간 복도를 다시 걸으면 전투, 함정, 허기가 새로 생길 수 있고, 빛이 낮을수록 확률이 올라감.' },
      ],
      lessons: [
        { en: 'Plan routes so trap corridors are crossed once, and backtrack with good light.', ko: '함정 복도는 한 번만 지나가게 경로를 짜고, 되돌아갈 땐 빛을 높게 유지.' },
      ],
      sources: [{ name: 'Dungeon Map, Darkest Dungeon Wiki (wiki.gg)', url: 'https://darkestdungeon.wiki.gg/wiki/Dungeon_Map' }, { name: 'Map legend tab on this site', url: 'index.html#tab=map' }],
      images: [{ src: 'img/e01-scouting-map.webp', en: 'Example: Ruins map after scouting', ko: '예시: 정찰 후 폐허 지도' }],
      tags: ['reference', 'map'],
    },
  ],
});
