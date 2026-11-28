# Port Darkest Companion (MIT) curio data + its Nov-2026 wiki fixes (src/data/curios.ts) into plain JSON.
import json, sys, copy, os
HERE = os.path.dirname(os.path.abspath(__file__))
leg = json.load(open(os.path.join(HERE, 'source', 'companion-curios-legacy.json'))); dlc = json.load(open(os.path.join(HERE, 'source', 'companion-curios-dlc.json')))
WIKI = 'https://darkestdungeon.wiki.gg/wiki/Curios'
def setopt(c, act, outs):
    for o in c['options']:
        if o['activator'] == act: o['outcomes'] = outs
def relabel(c, m):
    for o in c['options']:
        for x in o['outcomes']: x['label'] = m.get(x['label'], x['label'])
out = []
for c in leg:
    c = copy.deepcopy(c); i = c['id']; fixed = True
    if i == 'eldritch-altar':
        setopt(c, 'nothing', [dict(chance=40,label='Stress +25'),dict(chance=10,label='Purge a negative quirk'),dict(chance=50,label='Nothing')])
    elif i == 'ruins-bookshelf':
        setopt(c,'nothing',[dict(chance=20,label='Scouting'),dict(chance=20,label='Stress +15'),dict(chance=13.3,label='Gain random positive quirk'),dict(chance=6.7,label='Gain random negative quirk'),dict(chance=20,label='Journal entry'),dict(chance=20,label='Nothing')])
    elif i == 'warrens-pile-of-scrolls':
        setopt(c,'nothing',[dict(chance=28.6,label='Scouting'),dict(chance=14.3,label='Stress +15'),dict(chance=9.5,label='Gain random positive quirk'),dict(chance=4.8,label='Gain random negative quirk'),dict(chance=14.3,label='Journal entry'),dict(chance=28.6,label='Nothing')])
    elif i == 'ruins-confession-booth': relabel(c, {'Stress +20':'Stress +15'})
    elif i == 'ruins-suit-of-armor': relabel(c, {'Buff 10 DODGE, 10% PROT until camp':'Buff 10 DODGE, 15% PROT until camp'})
    elif i == 'ruins-stack-of-books': continue
    elif i == 'warrens-stack-of-books':
        c.update(id='stack-of-books', region='shared')
        setopt(c,'nothing',[dict(chance=22.2,label='Gain random positive quirk'),dict(chance=22.2,label='Stress +25'),dict(chance=11.1,label='Gain random negative quirk'),dict(chance=11.1,label='Decrease light by 25'),dict(chance=16.7,label='Journal entry'),dict(chance=16.7,label='Nothing')])
    elif i == 'weald-ancient-coffin':
        first = c['options'][0]['outcomes'][0]
        setopt(c,'nothing',[first,dict(chance=8.3,label='Gain Weald Adventurer positive quirk'),dict(chance=8.3,label='Gain Weald Explorer positive quirk'),dict(chance=33.3,label='Nothing')])
    elif i == 'weald-beast-carcass':
        setopt(c,'nothing',[dict(chance=42.9,label='Food'),dict(chance=19,label='random disease'),dict(chance=9.5,label='Rabies disease'),dict(chance=14.3,label='Gain Zoophobia negative quirk'),dict(chance=14.3,label='Nothing')])
    elif i == 'cove-bas-relief':
        setopt(c,'nothing',[dict(chance=66.7,label='Gain random positive quirk'),dict(chance=22.2,label='Gain random negative quirk'),dict(chance=11.1,label='random disease')])
    elif i == 'cove-brackish-tidepool':
        c['name']='Brackish Tide Pool'; setopt(c,'antivenom',[dict(chance=50,label='Heal 5 HP'),dict(chance=50,label='Stress heal 6')])
    elif i == 'cove-fish-idol':
        relabel(c,{'Debuff -12 DODGE, 3 round Marked until camp':'Debuff -12 DODGE until camp'}); setopt(c,'holyWater',[dict(chance=100,label='Buff 18% DMG until camp')])
    elif i == 'cove-ships-figurehead':
        setopt(c,'nothing',[dict(chance=66.7,label='Stress heal 25-30'),dict(chance=33.3,label='Buff 20% DMG, 4 SPD until camp')])
    elif i == 'cove-giant-fish-carcass':
        c['name']='Fish Carcass'
        for o in c['options']:
            for y in o['outcomes']:
                if y['label']=='Bleed': y['chance']=5.6
        setopt(c,'medicinalHerb',[dict(chance=100,label='Gems or trinkets ×2, gems or gold, supplies ×2')])
    elif i == 'warrens-dinner-cart':
        setopt(c,'nothing',[dict(chance=37.5,label='Food + gold or trinket'),dict(chance=25,label='Blight'),dict(chance=12.5,label='The Black Plague disease'),dict(chance=25,label='Nothing')])
    elif i == 'warrens-makeshift-dining-table':
        c['name']='Makeshift Dining Table'; relabel(c,{'random disease':'Tapeworm disease','Gold, food or trinket':'Food + gold or supplies'})
    elif i == 'warrens-moonshine-barrel': relabel(c,{'Alcoholism disease':'Gain Tippler negative quirk'})
    elif i == 'warrens-occult-scrawlings':
        for o in c['options']:
            for y in o['outcomes']:
                if y['chance']==17.6: y['chance']=16.7
    elif i == 'warrens-sacrifial-stone':
        o0=c['options'][0]['outcomes']; c.update(id='warrens-sacrificial-stone',name='Sacrificial Stone')
        setopt(c,'nothing',[o0[0],o0[1],dict(chance=12.5,label='Gain Warrens Explorer positive quirk'),dict(chance=12.5,label='Gain Warrens Scrounger positive quirk')])
    elif i == 'ruins-decorative-urn':
        c['unsure']='Odds are rounded (they add up to 98%); not yet checked against the wiki.'; fixed=False
    elif i == 'sack': relabel(c,{'Gold or gems':'Gold'})
    elif i == 'heirloom-chest':
        c['unsure']='The wiki lists two variants: one gives heirlooms (key ×4, antivenom ×3), the other any loot (key ×3, shovel 66.7% ×2). Merged here.'
    else: fixed=False
    if fixed: c['sources']=[WIKI]
    for o in c['options']:
        for x in o['outcomes']:
            x['label']=x['label'].replace('heirloooms','heirlooms').replace('herlooms','heirlooms')
            if x['label']=='random disease': x['label']='Random disease'
    out.append(c)
out += dlc
for c in out: c.pop('icon', None)
json.dump(out, open(os.path.join(HERE, 'source', 'curios.json'),'w'), ensure_ascii=False, indent=1)
print(len(out))
