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
        { name: 'Reynauld', cls: 'Crusader', cls_ko: '성전사', lvl: 0 },
        { name: 'Dismas', cls: 'Highwayman', cls_ko: '노상강도', lvl: 0 },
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
          en: 'Reynauld and Dismas are the fixed starting heroes. Both at weapon 1 / armor 1, resolve level 0.',
          ko: '레이놀드와 디스마스는 고정 시작 영웅. 둘 다 무기 1 / 방어구 1, 결의 레벨 0.',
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
  ],
});
