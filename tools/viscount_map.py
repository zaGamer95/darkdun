"""Original schematic of the fixed Courtyard map for "Served Cold" (Viscount).

Room positions and corridors were transcribed by hand from the Gamepressure
walkthrough map (z69e3e) and the annotated wiki.gg File:Viscount_map.png
(keys, chests, Wine Crates, secret rooms), then redrawn here in our own style.
Run: python3 tools/viscount_map.py  -> guides/viscount-map.svg
"""
import os

# id: (x, y, kind)  kind: S start, B battle, C curio, E empty, T treasure, X secret,
#                   K key, G gate, M crocodilian, Boss
R = {
 # north
 'T1':(649,35,'C'),'T2':(717,35,'E'),'T3':(622,95,'E'),'T4':(553,84,'E'),'T5':(505,131,'C'),
 'T6':(417,150,'E'),'T7':(397,215,'E'),'T8':(476,232,'C'),'T9':(525,187,'E'),'T10':(611,168,'E'),
 'T11':(707,123,'E'),'T12':(744,190,'E'),'T13':(696,220,'C'),'T14':(648,259,'E'),'T15':(628,347,'C'),
 # west
 'n1':(318,435,'S'),'W3':(447,435,'B'),'W4':(457,358,'C'),'W5':(388,347,'E'),'W6':(398,281,'B'),
 'W7':(466,300,'E'),'W8':(447,502,'E'),'W9':(368,502,'E'),
 # centre / south-west
 'M1':(618,435,'B'),'M13':(618,612,'B'),'W2':(551,612,'E'),'W10':(551,545,'C'),'W11':(484,545,'B'),
 'W12':(484,612,'E'),'W13':(418,612,'E'),'W15':(350,681,'B'),'W16':(350,750,'C'),'W17':(418,682,'E'),
 'W18':(484,681,'C'),'W19':(551,681,'E'),
 # south-east loop (before the yellow gate)
 'M8':(685,545,'C'),'M12':(685,612,'E'),'M11':(685,680,'C'),'M10':(752,680,'E'),'M9':(752,610,'B'),
 'M14':(822,680,'C'),'M15':(890,680,'C'),'M16':(822,744,'B'),'M17':(822,813,'E'),'M19':(890,744,'E'),
 # east (behind the yellow gate)
 'M7':(800,545,'C'),'M6':(800,485,'B'),'M5':(888,435,'C'),'M4':(740,435,'E'),'M2':(674,435,'B'),
 'T18':(674,347,'C'),'T16':(723,280,'C'),'T17':(788,280,'E'),'U1':(788,196,'B'),'U3':(836,262,'C'),
 'U4':(935,195,'C'),'U5':(982,195,'B'),'U6':(982,281,'E'),'U7':(1039,281,'B'),'U8':(1090,347,'E'),
 'U10':(1025,435,'B'),
 # numbered points
 'n2':(651,131,'K'),'n3':(591,225,'M'),'n4':(522,435,'G'),'n5':(618,533,'T'),'n6':(350,613,'T'),
 'n7':(418,752,'K'),'n8':(462,735,'X'),'n9':(890,813,'T'),'n10':(752,545,'G'),'n11':(879,486,'X'),
 'n12':(1090,435,'T'),'n13':(935,262,'K'),'n14':(836,196,'T'),'n15':(788,130,'G'),'n16':(982,130,'G'),
 'n17':(885,130,'Boss'),
}
EDGES = """T1 T2|T1 T3 hv|T3 T4|T4 T5 vh|T5 T6|T6 T7 vh|T7 T8|T8 T9 vh|T9 T10|T10 n2 hv|T10 n3 vh
n2 T11|T11 T2 vh|T11 T12 vh|T12 T13 hv|T13 T14 hv|T14 T15 vh|T15 M1 vh
n1 W3|W3 n4|n4 M1|W3 W4 vh|W4 W5 hv|W5 W6 vh|W6 W7 hv|W7 T8 hv|W3 W8|W8 W9
M1 n5|n5 M13|M13 W2|W2 W10|W10 W11|W11 W12|W12 W13|W13 n6|n6 W15|W15 W16|W16 n7|W13 W17|W17 n7
W12 W18|W18 W19|W19 W2|M13 M12
M8 n10|M8 M12|M12 M11|M11 M10|M10 M9|M9 n10|M10 M14|M14 M15|M14 M16|M16 M17|M17 n9|M15 M19|M19 n9
n10 M7|M7 M6|M6 M5 vh|M5 M4|M4 M2|M2 T18|T18 T16 hv|T16 T17|T17 U1|U1 n15|U1 n14|n14 U3|U3 n13
n13 U4|U4 U5|U5 n16|U5 U6|U6 U7|U7 U8 hv|U8 n12|n12 U10|U10 M5|n15 n17|n17 n16"""
EDGES = [tuple(l.split()) for l in EDGES.replace('\n', '|').split('|')]
def key(a, b): return tuple(sorted((a, b)))
RUN1 = """n1 W3|W3 W4|W4 W5|W5 W6|W6 W7|W7 T8|T8 T9|T9 T10|T10 n2|n2 T11|T11 T12|T12 T13|T13 T14|T14 T15
T15 M1|M1 n5|n5 M13|M13 W2|W2 W10|W10 W11|W11 W12|W12 W13|W13 n6|n6 W15|W15 W16|W16 n7|W13 W17|W17 n7
M13 M12|M12 M11|M11 M10|M10 M14|M14 M16|M16 M17|M17 n9|M15 M19|M19 n9|M14 M15|M10 M9|M9 n10|M8 M12"""
RUN2 = """n10 M7|M7 M6|M6 M5|M5 U10|U10 n12|n12 U8|U8 U7|U7 U6|U6 U5|U5 U4|U4 n13|n13 U3|U3 n14|n14 U1
U1 n15|n15 n17"""
RUN1 = {key(*l.split()) for l in RUN1.replace('\n', '|').split('|')}
RUN2 = {key(*l.split()) for l in RUN2.replace('\n', '|').split('|')}

# Wine Crates (wiki.gg map labels) and shovel obstacles, approximate positions
WINE = [(812,196),(982,240),(822,435),(812,505),(812,560),(700,530),(630,575),(698,580),
        (350,645),(418,645),(335,750),(385,752)]
PILLAR = [(611,197),(848,470),(782,680),(418,502),(1010,281)]

S = 1.25; OX = -330; OY = 60
def P(k):
    x, y, _ = R[k]; return (OX + x * S, OY + y * S)
def path(a, b, route):
    (x1, y1), (x2, y2) = P(a), P(b)
    if route == 'hv': pts = [(x1, y1), (x2, y1), (x2, y2)]
    elif route == 'vh': pts = [(x1, y1), (x1, y2), (x2, y2)]
    else: pts = [(x1, y1), (x2, y2)]
    return 'M' + ' L'.join(f'{x:.0f},{y:.0f}' for x, y in pts)

NUM = {
 1:('시작','Start','#8a8f98'),
 2:('파란 열쇠 (반향의 열쇠)','Blue key','#3b82f6'),
 3:('악어충 (선택, 삽 장애물 뒤)','Crocodilian, optional','#9b59b6'),
 4:('파란 문 (지름길일 뿐, 선택)','Blue gate, optional shortcut','#3b82f6'),
 5:('보물방 (위키 지도에 표기 없음)','Treasure room, unlabeled','#e0b021'),
 6:('보물방: 핏빛 궁정 외 장신구','Treasure: non-CC trinket','#e0b021'),
 7:('노란 열쇠 (죄책감의 열쇠)','Yellow key','#e0b021'),
 8:('비밀방 A (★, 포로 영웅)','Secret room A','#9b6bd6'),
 9:('보물방: 핏빛 궁정 장신구','Treasure: Crimson Court trinket','#e0b021'),
 10:('노란 문','Yellow gate','#e0b021'),
 11:('비밀방 B (★, 포로 영웅)','Secret room B','#9b6bd6'),
 12:('보물방: 핏빛 궁정 장신구','Treasure: Crimson Court trinket','#e0b021'),
 13:('빨간 열쇠 (분노의 열쇠)','Red key','#d9534f'),
 14:('보물방: 핏빛 궁정 외 장신구','Treasure: non-CC trinket','#e0b021'),
 15:('빨간 문 (서쪽)','Red gate, west','#d9534f'),
 16:('빨간 문 (동쪽)','Red gate, east','#d9534f'),
 17:('자작 (보스)','The Viscount','#b91c1c'),
}
KIND = {'B':('#5a2323','#c0392b'),'C':('#173d3a','#2bb3a3'),'E':('#2a2d33','#6b7280'),
        'T':('#4a3a12','#e0b021'),'X':('#33204a','#9b6bd6')}

W, H = 1660, 1150
o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" '
     'font-family="Noto Sans KR, Malgun Gothic, Apple SD Gothic Neo, WenQuanYi Zen Hei, sans-serif">',
     f'<rect width="{W}" height="{H}" fill="#121417"/>',
     '<text x="24" y="40" font-size="26" font-weight="700" fill="#f1e6c8">자작전 지도 · 차가운 대접 (Served Cold)</text>',
     '<text x="24" y="66" font-size="15" fill="#9aa0a6">안뜰 고정 배치 · Gamepressure 지도와 wiki.gg 주석 지도를 참고해 새로 그린 개략도 (위치는 근사치)</text>']
edges = [(e[0], e[1], e[2] if len(e) > 2 else '') for e in EDGES]
for a, b, r in edges:
    if key(a, b) in RUN1:
        o.append(f'<path d="{path(a,b,r)}" stroke="#f0c040" stroke-width="12" fill="none" opacity=".45" stroke-linejoin="round"/>')
    elif key(a, b) in RUN2:
        o.append(f'<path d="{path(a,b,r)}" stroke="#ff5a5a" stroke-width="12" fill="none" opacity=".45" stroke-linejoin="round"/>')
for a, b, r in edges:
    o.append(f'<path d="{path(a,b,r)}" stroke="#8b8f96" stroke-width="3" fill="none"/>')
# secret-room links (dashed)
for room, anchor in (('n8', (418, 735)), ('n11', (879, 435))):
    x, y = P(room); ax, ay = OX + anchor[0] * S, OY + anchor[1] * S
    o.append(f'<path d="M{ax:.0f},{ay:.0f} L{x:.0f},{y:.0f}" stroke="#9b6bd6" stroke-width="3" stroke-dasharray="4 4" fill="none"/>')
    o.append(f'<text x="{(ax+x)/2:.0f}" y="{(ay+y)/2+5:.0f}" font-size="15" fill="#e0b021" text-anchor="middle">★</text>')
for (x, y) in WINE:
    cx, cy = OX + x * S, OY + y * S
    o.append(f'<path d="M{cx:.0f},{cy-9:.0f} l8,9 l-8,9 l-8,-9 z" fill="#7a1f3d" stroke="#f3a6c0" stroke-width="2"/>')
for (x, y) in PILLAR:
    cx, cy = OX + x * S, OY + y * S
    o.append(f'<rect x="{cx-7:.0f}" y="{cy-7:.0f}" width="14" height="14" fill="#1e3a8a" stroke="#93c5fd" stroke-width="2"/>')
for k, (x, y, kind) in R.items():
    cx, cy = P(k)
    if k.startswith('n'):
        n = int(k[1:]); col = NUM[n][2]; rr = 22 if n == 17 else 17
        o.append(f'<circle cx="{cx:.0f}" cy="{cy:.0f}" r="{rr}" fill="{col}" stroke="#fff" stroke-width="2.5"/>')
        o.append(f'<text x="{cx:.0f}" y="{cy+6:.0f}" font-size="{19 if n<10 else 16}" font-weight="700" fill="#fff" text-anchor="middle">{n}</text>')
    else:
        f, s = KIND[kind] if kind in KIND else KIND['E']
        if kind == 'S':
            f, s = '#24301f', '#9ccc65'
        o.append(f'<rect x="{cx-13:.0f}" y="{cy-13:.0f}" width="26" height="26" rx="4" fill="{f}" stroke="{s}" stroke-width="2.5"/>')
x, y = P('n1'); o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="17" fill="#8a8f98" stroke="#fff" stroke-width="2.5"/><text x="{x:.0f}" y="{y+6:.0f}" font-size="19" font-weight="700" fill="#fff" text-anchor="middle">1</text>')
# legend
lx = 1290; ly = 110
o.append(f'<rect x="{lx-16}" y="{ly-34}" width="370" height="1040" rx="10" fill="#1b1e23" stroke="#33373e"/>')
o.append(f'<text x="{lx}" y="{ly-8}" font-size="18" font-weight="700" fill="#f1e6c8">번호 (Legend)</text>')
y = ly + 20
for n, (ko, en, col) in NUM.items():
    o.append(f'<circle cx="{lx+12}" cy="{y-6}" r="12" fill="{col}" stroke="#fff" stroke-width="1.5"/>')
    o.append(f'<text x="{lx+12}" y="{y-1}" font-size="12" font-weight="700" fill="#fff" text-anchor="middle">{n}</text>')
    o.append(f'<text x="{lx+32}" y="{y-6}" font-size="14" fill="#e8e8e8">{ko}</text>')
    o.append(f'<text x="{lx+32}" y="{y+10}" font-size="11" fill="#8f959c">{en}</text>')
    y += 40
y += 4
for kind, ko in [('B','전투 방'),('C','큐리오 방 (전투 있을 수 있음)'),('E','빈 방')]:
    f, s = KIND[kind]
    o.append(f'<rect x="{lx}" y="{y-16}" width="22" height="22" rx="4" fill="{f}" stroke="{s}" stroke-width="2.5"/>')
    o.append(f'<text x="{lx+32}" y="{y}" font-size="14" fill="#e8e8e8">{ko}</text>'); y += 30
o.append(f'<path d="M{lx+11},{y-17} l8,9 l-8,9 l-8,-9 z" fill="#7a1f3d" stroke="#f3a6c0" stroke-width="2"/><text x="{lx+32}" y="{y}" font-size="14" fill="#e8e8e8">포도주 상자 (삽 → 장작) 12개</text>'); y += 30
o.append(f'<rect x="{lx+4}" y="{y-14}" width="14" height="14" fill="#1e3a8a" stroke="#93c5fd" stroke-width="2"/><text x="{lx+32}" y="{y}" font-size="14" fill="#e8e8e8">취약한 기둥 장애물 (삽)</text>'); y += 30
o.append(f'<path d="M{lx} {y-6} h22" stroke="#f0c040" stroke-width="10" opacity=".55"/><text x="{lx+32}" y="{y}" font-size="14" fill="#e8e8e8">1차: 서쪽·남쪽 (노란 문 앞까지)</text>'); y += 28
o.append(f'<path d="M{lx} {y-6} h22" stroke="#ff5a5a" stroke-width="10" opacity=".55"/><text x="{lx+32}" y="{y}" font-size="14" fill="#e8e8e8">2차: 노란 문 → 상자 2개 → 자작</text>'); y += 30
o.append(f'<text x="{lx}" y="{y}" font-size="12" fill="#8f959c">복도의 전투·함정·일반 큐리오는 생략.</text>'); y += 18
o.append(f'<text x="{lx}" y="{y}" font-size="12" fill="#8f959c">출처: gamepressure.com z69e3e,</text>'); y += 16
o.append(f'<text x="{lx}" y="{y}" font-size="12" fill="#8f959c">darkestdungeon.wiki.gg File:Viscount_map.png</text>')
o.append('</svg>')
out = os.path.join(os.path.dirname(__file__), '..', 'guides', 'viscount-map.svg')
os.makedirs(os.path.dirname(out), exist_ok=True)
open(out, 'w', encoding='utf-8').write('\n'.join(o))
print('wrote', os.path.normpath(out))
