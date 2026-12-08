"""Original schematic of the fixed Courtyard map for "Morbid Entertainment" (Baron).

Room positions and corridors were transcribed by hand from the numbered
Gamepressure walkthrough map (z59e3d) and redrawn here in our own style.
Run: python3 tools/baron_map.py  -> guides/baron-map.svg
"""
import os

# id: (x, y, kind)   kind: S start, B battle, C curio, E empty/unknown, T gold icon, X secret
R = {
 'A1':(92,75,'T'),'A2':(150,75,'E'),'A3':(222,75,'C'),'A4':(297,75,'E'),'A5':(186,114,'E'),
 'A6':(222,150,'E'),'A7':(297,135,'E'),'A8':(222,180,'E'),'A9':(167,207,'B'),'A10':(209,207,'E'),
 'A11':(297,207,'B'),'A12':(209,244,'E'),'A13':(297,244,'E'),'A14':(47,229,'E'),'A15':(107,229,'B'),
 'n1':(11,280,'S'),'A16':(107,280,'B'),'A17':(144,262,'X'),'A18':(167,280,'C'),'n3':(217,280,'G'),
 'A19':(269,280,'E'),'n4':(321,280,'M'),
 'B1':(343,90,'E'),'C1':(47,326,'E'),'C2':(167,354,'E'),'C3':(209,354,'E'),'C4':(254,354,'C'),
 'C5':(209,391,'B'),'C6':(292,391,'E'),'C7':(321,316,'E'),'C8':(321,354,'E'),'C9':(260,420,'E'),
 'E2':(358,316,'E'),'E4':(358,354,'E'),'E5':(358,391,'E'),'E6':(402,391,'E'),'n2':(358,442,'K'),
 'E7':(407,435,'E'),'E8':(460,435,'B'),'E9':(460,470,'E'),
 'n6':(507,64,'M'),'B2':(417,94,'B'),'B3':(469,94,'C'),'B4':(543,94,'E'),'B5':(597,94,'E'),
 'B6':(385,131,'E'),'B7':(507,131,'B'),'B8':(625,131,'C'),'B9':(415,167,'E'),'B10':(595,167,'B'),
 'B11':(428,205,'C'),'B12':(507,205,'E'),'B13':(580,205,'C'),
 'B15':(366,280,'E'),'B16':(507,280,'B'),'n7':(558,280,'G'),'D10':(595,280,'E'),
 'F1':(507,354,'C'),'F8':(507,433,'B'),'F9':(548,433,'E'),'F10':(599,433,'B'),'F11':(548,470,'B'),
 'n5':(507,493,'K'),
 'n8':(742,160,'K'),'D5':(690,184,'X'),'D6':(672,205,'B'),'D7':(717,205,'C'),'D8':(778,227,'C'),
 'D9':(644,242,'C'),'n9':(713,280,'G'),'n10':(663,280,'Boss'),'n11':(626,280,'K'),
 'F2':(644,316,'C'),'F3':(778,331,'E'),'F4':(672,354,'E'),'F5':(717,354,'C'),
 'F6':(702,399,'B'),'F7':(762,399,'C'),'n12':(749,431,'G'),
}
# edges: (a, b, route)  route: '' straight, 'hv' horizontal first, 'vh' vertical first
EDGES = """A1 A2|A2 A5 vh|A3 A5 vh|A3 A4|A4 A7|A5 A6 vh|A6 A7 hv|A6 A8|A8 A10 vh|A9 A10|A10 A11|A11 A7
A11 A13|A10 A12|A9 A18|A14 A15|A15 A16|n1 A16|A16 A18|A18 n3|n3 A19|A19 n4|A7 B1 hv
A16 C1 vh|A18 C2|C2 C3|C3 C4|C3 C5|C5 C6|C6 C8 vh|C6 C9 vh|A19 C7 vh|C7 C8|C7 E2|C8 E4|E2 E4|E4 E5|E5 E6|E5 n2
n4 B15|B15 B16|B16 n7|n7 D10|B16 B12|B12 B7|B7 n6|B3 B7 vh|B4 B7 vh|B12 B11|B11 B9 vh|B6 B9 vh|B6 B2 hv
B12 B13|B13 B10 hv|B10 B8 hv|B5 B8 vh|B16 F1|F1 F8|F8 n5|F8 F9|F9 F10|F9 F11|E8 F8|E7 E8|E8 E9
D10 D9 vh|D9 n9 hv|D6 D9 hv|D6 D7|D6 n8 vh|D7 D8 hv|D8 F3|F3 F5 vh|F4 F5|F2 F4 vh|D10 F2 vh|F2 n9 hv
F4 F6 vh|F6 F7|F6 n12 vh|n9 n10|n10 n11"""
EDGES = [tuple(l.split()) for l in EDGES.replace('\n', '|').split('|')]
MAIN = {('n1','A16'),('A16','A18'),('A18','n3'),('n3','A19'),('A19','n4'),('n4','B15'),('B15','B16'),
        ('B16','F1'),('F1','F8'),('F8','n5'),('B16','B12'),('B12','B7'),('B7','n6'),('B16','n7'),
        ('n7','D10'),('D10','D9'),('D6','D9'),('D6','n8'),('D9','n9'),('n9','n10')}
BYPASS = {('A18','C2'),('C2','C3'),('C3','C5'),('C5','C6'),('C6','C8'),('C7','C8'),('A19','C7')}

S = 1.6; OX = 14; OY = 10
def P(k):
    x, y, _ = R[k]; return (OX + x * S, OY + y * S)
def path(a, b, route):
    (x1, y1), (x2, y2) = P(a), P(b)
    if route == 'hv': pts = [(x1, y1), (x2, y1), (x2, y2)]
    elif route == 'vh': pts = [(x1, y1), (x1, y2), (x2, y2)]
    else: pts = [(x1, y1), (x2, y2)]
    return 'M' + ' L'.join(f'{x:.0f},{y:.0f}' for x, y in pts)

NUM = {  # number: (label ko, label en, color)
 1:('시작','Start','#8a8f98'), 2:('빨간 열쇠 (선택)','Red key, optional','#d9534f'),
 3:('빨간 문 (아래로 우회 가능)','Red gate, bypass below','#d9534f'),
 4:('악어충 미니보스','Crocodilian','#9b59b6'), 5:('파란 열쇠','Blue key','#3b82f6'),
 6:('파란 문 + 악어충 → 노란 열쇠','Blue gate + Crocodilian, drops yellow key','#3b82f6'),
 7:('노란 문','Yellow gate','#e0b021'), 8:('초록 열쇠','Green key','#22a55a'),
 9:('초록 문','Green gate','#22a55a'), 10:('남작 (보스)','The Baron','#b91c1c'),
 11:('두 번째 빨간 열쇠 (선택)','2nd red key, optional','#d9534f'),
 12:('빨간 문 보물방 (선택)','Red gate treasure, optional','#d9534f'),
}
KIND = {'B':('#5a2323','#c0392b'),'C':('#173d3a','#2bb3a3'),'E':('#2a2d33','#6b7280'),
        'T':('#4a3a12','#e0b021'),'X':('#33204a','#9b6bd6')}

W, H = 1600, 930
o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" '
     'font-family="Noto Sans KR, Malgun Gothic, Apple SD Gothic Neo, WenQuanYi Zen Hei, sans-serif">',
     f'<rect width="{W}" height="{H}" fill="#121417"/>',
     '<text x="24" y="40" font-size="26" font-weight="700" fill="#f1e6c8">남작전 지도 · 병적인 유희 (Morbid Entertainment)</text>',
     '<text x="24" y="66" font-size="15" fill="#9aa0a6">안뜰(Courtyard) 고정 배치 · Gamepressure 번호 지도를 참고해 새로 그린 개략도 (방 위치·연결은 근사치)</text>']
for a, b, r in [(e[0], e[1], e[2] if len(e) > 2 else '') for e in EDGES]:
    if (a, b) in MAIN:
        o.append(f'<path d="{path(a,b,r)}" stroke="#f0c040" stroke-width="11" fill="none" opacity=".55" stroke-linejoin="round"/>')
    elif (a, b) in BYPASS:
        o.append(f'<path d="{path(a,b,r)}" stroke="#f0c040" stroke-width="5" fill="none" opacity=".6" stroke-dasharray="10 8"/>')
for a, b, r in [(e[0], e[1], e[2] if len(e) > 2 else '') for e in EDGES]:
    o.append(f'<path d="{path(a,b,r)}" stroke="#8b8f96" stroke-width="3" fill="none"/>')
x, y = P('A17'); o.append(f'<path d="M{x:.0f},{y:.0f} V{P("A16")[1]:.0f}" stroke="#9b6bd6" stroke-width="3" stroke-dasharray="4 4" fill="none"/>')
x, y = P('D5'); o.append(f'<path d="M{x:.0f},{y:.0f} H{P("D6")[0]:.0f}" stroke="#9b6bd6" stroke-width="3" stroke-dasharray="4 4" fill="none"/>')
for k, (x, y, kind) in R.items():
    cx, cy = P(k)
    if k.startswith('n'):
        n = int(k[1:]); col = NUM[n][2]; rr = 22 if n == 10 else 17
        o.append(f'<circle cx="{cx:.0f}" cy="{cy:.0f}" r="{rr}" fill="{col}" stroke="#fff" stroke-width="2.5"/>')
        o.append(f'<text x="{cx:.0f}" y="{cy+6:.0f}" font-size="{19 if n<10 else 16}" font-weight="700" fill="#fff" text-anchor="middle">{n}</text>')
    else:
        f, s = KIND[kind]
        o.append(f'<rect x="{cx-13:.0f}" y="{cy-13:.0f}" width="26" height="26" rx="4" fill="{f}" stroke="{s}" stroke-width="2.5"/>')
        if kind == 'X':
            o.append(f'<text x="{cx:.0f}" y="{cy+5:.0f}" font-size="14" fill="#e0b021" text-anchor="middle">★</text>')
# legend
lx = 1300; ly = 120
o.append(f'<rect x="{lx-16}" y="{ly-34}" width="316" height="820" rx="10" fill="#1b1e23" stroke="#33373e"/>')
o.append(f'<text x="{lx}" y="{ly-8}" font-size="18" font-weight="700" fill="#f1e6c8">번호 (Legend)</text>')
y = ly + 22
for n, (ko, en, col) in NUM.items():
    o.append(f'<circle cx="{lx+12}" cy="{y-6}" r="12" fill="{col}" stroke="#fff" stroke-width="1.5"/>')
    o.append(f'<text x="{lx+12}" y="{y-1}" font-size="12" font-weight="700" fill="#fff" text-anchor="middle">{n}</text>')
    o.append(f'<text x="{lx+32}" y="{y-6}" font-size="14.5" fill="#e8e8e8">{ko}</text>')
    o.append(f'<text x="{lx+32}" y="{y+11}" font-size="11.5" fill="#8f959c">{en}</text>')
    y += 42
y += 6
for kind, ko in [('B','전투 방 (붉은 아이콘)'),('C','큐리오 방 (청록 아이콘)'),('E','빈 방 / 미확인'),('T','금색 아이콘 방 (보물 추정)'),('X','비밀방 (복도의 ★로 연결)')]:
    f, s = KIND[kind]
    o.append(f'<rect x="{lx}" y="{y-16}" width="22" height="22" rx="4" fill="{f}" stroke="{s}" stroke-width="2.5"/>')
    o.append(f'<text x="{lx+32}" y="{y}" font-size="14" fill="#e8e8e8">{ko}</text>'); y += 32
o.append(f'<path d="M{lx} {y-6} h22" stroke="#f0c040" stroke-width="9" opacity=".55"/><text x="{lx+32}" y="{y}" font-size="14" fill="#e8e8e8">추천 경로</text>'); y += 28
o.append(f'<path d="M{lx} {y-6} h22" stroke="#f0c040" stroke-width="4" opacity=".7" stroke-dasharray="7 5"/><text x="{lx+32}" y="{y}" font-size="14" fill="#e8e8e8">빨간 열쇠 없을 때 우회로</text>'); y += 30
o.append(f'<text x="{lx}" y="{y}" font-size="12" fill="#8f959c">복도 안의 전투·함정·큐리오는 생략.</text>'); y += 18
o.append(f'<text x="{lx}" y="{y}" font-size="12" fill="#8f959c">출처: gamepressure.com z59e3d 지도</text>')
o.append('</svg>')
out = os.path.join(os.path.dirname(__file__), '..', 'guides', 'baron-map.svg')
os.makedirs(os.path.dirname(out), exist_ok=True)
open(out, 'w', encoding='utf-8').write('\n'.join(o))
print('wrote', os.path.normpath(out))
