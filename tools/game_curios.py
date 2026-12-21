"""Parse DD1's curios/curio_type_library.csv (from the user's own game install) into plain data.

Usage: python3 tools/game_curios.py <path to curio_type_library.csv> [out.json]
The game file itself is NOT stored in this repo (Red Hook data); only the facts we derive go into data/curios.json.
Layout per curio block (columns from index 1):
  row0: <num>, <Display Name>, '', <Good|Mixed|Bad>
  row1: header  ID STRING | RESULT TYPES | WEIGHT | % CHANCE | R1 | R1 W | R1 % | R2 ... | R3 ... | TRACKER | STRING
  rows2-9: label col (id, REGION FOUND, region, FULL CURIO?, yes/no, TAGS, tags...) + one result type per row
  'Item Interactions' header row, then rows: ITEM | RESULT TYPE | '' | R1 | R1 W | ... | TRACKER | STRING
Loot results list loot-table codes with '<- # Draws' (the weight column is the number of draws).
"""
import csv, json, sys

TYPES = ['Nothing', 'Loot', 'Quirk', 'Effect', 'Purge', 'Scouting', 'Teleport', 'Disease']

def num(s):
    s = (s or '').strip()
    try: return float(s) if '.' in s else int(s)
    except ValueError: return None

def results(r, start, kind):
    out = []
    for k in range(3):
        name = r[start + 3*k].strip() if start + 3*k < len(r) else ''
        if not name or name == 'N/A': continue
        w = num(r[start + 3*k + 1])
        if kind == 'Loot': out.append(dict(table=name, draws=w))
        else: out.append(dict(result=name, weight=w))
    return out

def parse(path):
    rows = list(csv.reader(open(path, encoding='utf-8-sig')))
    rows = [r + [''] * (20 - len(r)) for r in rows]
    cur = []
    i = 0
    while i < len(rows):
        r = rows[i]
        if r[1].strip().isdigit() and r[2].strip() and rows[i+1][2] == 'ID STRING':
            c = dict(num=int(r[1]), name=r[2].strip(), quality=r[4].strip(), id=rows[i+2][2].strip(),
                     region='', full=None, tags=[], base=[], items=[])
            j = i + 2
            labels = []
            while j < len(rows) and rows[j][2] != 'Item Interactions':
                rr = rows[j]
                labels += [x.strip() for x in (rr[2], rr[3]) if x.strip()]
                t = rr[4].strip()
                if t in TYPES and num(rr[5]):
                    c['base'].append(dict(type=t, weight=num(rr[5]), results=results(rr, 7, t)))
                j += 1
                if j - i > 20: break
            # labels: id, REGION FOUND, region, FULL CURIO?, yes/no, TAGS, tag...
            if 'REGION FOUND' in labels: c['region'] = labels[labels.index('REGION FOUND') + 1]
            if 'FULL CURIO?' in labels: c['full'] = labels[labels.index('FULL CURIO?') + 1] == 'Yes'
            if 'TAGS' in labels: c['tags'] = labels[labels.index('TAGS') + 1:]
            tot = sum(b['weight'] for b in c['base'])
            for b in c['base']:
                b['chance'] = round(b['weight'] / tot, 4)
                if b['type'] != 'Loot':
                    rt = sum(x['weight'] or 0 for x in b['results']) or 1
                    for x in b['results']: x['chance'] = round((x['weight'] or 0) / rt, 4)
            j += 1
            while j < len(rows) and rows[j][4].strip():
                rr = rows[j]
                kind = rr[5].strip()
                it = dict(item=rr[4].strip(), type=kind, results=results(rr, 7, kind), tracker=rr[16].strip(), text=rr[17].strip())
                if kind != 'Loot':
                    rt = sum(x['weight'] or 0 for x in it['results']) or 1
                    for x in it['results']: x['chance'] = round((x['weight'] or 0) / rt, 4)
                c['items'].append(it)
                j += 1
            cur.append(c)
            i = j
        else:
            i += 1
    return cur

if __name__ == '__main__':
    data = parse(sys.argv[1])
    out = json.dumps(data, ensure_ascii=False, indent=1)
    if len(sys.argv) > 2: open(sys.argv[2], 'w').write(out)
    else: print(out)
    print(len(data), 'curios', file=sys.stderr)
