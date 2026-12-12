"""DD1 regular monsters per region/difficulty and the status effects they inflict.

Source: darkestdungeon.wiki.gg, each monster's page (Abilities tabs Apprentice/Veteran/Champion),
read 2026-12-12 through the wiki API, plus the "Enemies (Darkest Dungeon)" list page for regions.
Values are per difficulty tuple (Apprentice, Veteran, Champion); None = does not appear at that level.
  bleed/blight = highest DoT per turn of any skill, disease = highest % chance, stress = highest single hit,
  horror = Horror stress per turn, curse = Crimson Curse chance %, stun/torch/healcut = has it.
Korean names: data/official-names.json (game localization files). Never invent one.
group: native = this region's own monsters; common = shared monster the wiki calls common here;
       shared = can appear in any base region; infest = Crimson Court bloodsuckers (base regions only
       when Infestation is active).
"""

A = (1, 1, 1)          # present at all levels
V = (None, 1, 1)       # Veteran+ ("does not appear in Apprentice level dungeons")
C = (None, None, 1)    # Champion only

def m(en, ko, lv, **fx):
    return dict(en=en, ko=ko, lv=lv, fx=fx)

MON = {
 # ---- shared (all base regions) ----
 'cultist_brawler': m('Cultist Brawler', '광신도 싸움꾼', A, bleed=(1, 2, 3)),
 'cultist_acolyte': m('Cultist Acolyte', '수도사 광신도', A, stress=(15, 17, 20), torch=A),
 'brigand_cutthroat': m('Brigand Cutthroat', '살인자 도적', A, bleed=(1, 2, 3)),
 'brigand_fusilier': m('Brigand Fusilier', '도적 총포수', A),
 'brigand_bloodletter': m('Brigand Bloodletter', '도적 출혈기술자', A, bleed=(2, 3, 4), stress=(5, 5, 5)),
 'brigand_raider': m('Brigand Raider', '도적 약탈자', C, bleed=(None, None, 3)),
 'brigand_hunter': m('Brigand Hunter', '도적 사냥꾼', C, stress=(None, None, 4)),
 'madman': m('Madman', '광인', A, stress=(7, 9, 9), horror=(3, 4, 4)),
 'maggot': m('Maggot', '구더기', A, stun=A, disease=(15, 15, 15), stress=(5, 5, 5)),
 'webber': m('Webber', '그물 잣는 거미', A, blight=(1, 2, 3), stun=A),
 'spitter': m('Spitter', '침 뱉는 거미', A, blight=(1, 2, 3)),
 'bone_rabble': m('Bone Rabble', '해골 폭도', A),
 'ghoul': m('Ghoul', '구울', V, bleed=(None, 3, 4), stun=V, stress=(None, 15, 15), horror=(None, 3, 3), torch=V, disease=(None, 5, 5)),
 'gargoyle': m('Gargoyle', '가고일', V, stun=V),
 # ---- Crimson Court bloodsuckers ----
 'supplicant': m('Supplicant', '기생충', A, curse=(31, 31, 31), blight=(2, 3, 4)),
 'sycophant': m('Sycophant', '각다귀', A, curse=(31, 31, 31), bleed=(2, 3, 3), stun=A, stress=(12, 12, 13)),
 'gatekeeper': m('Gatekeeper', '문지기', A, stress=(10, 12, 14), horror=(3, 3, 3)),
 'chevalier': m('Chevalier', '기사', V, stun=V, bleed=(None, 3, 3)),
 # ---- Ruins ----
 'bone_soldier': m('Bone Soldier', '해골 병사', A),
 'bone_courtier': m('Bone Courtier', '해골 보좌관', A, stress=(15, 15, 15)),
 'bone_arbalist': m('Bone Arbalist', '해골 석궁병', A),
 'bone_defender': m('Bone Defender', '해골 수비병', A, stun=A),
 'bone_spearman': m('Bone Spearman', '해골 창병', V),
 'bone_captain': m('Bone Captain', '해골 대장', V, stun=V),
 'bone_bearer': m('Bone Bearer', '해골 기수', C),
 # ---- Warrens ----
 'swine_chopper': m('Swine Chopper', '도살자 돼지', A, bleed=(2, 3, 4), stun=A, healcut=V),
 'swine_slasher': m('Swine Slasher', '살인자 돼지', A),
 'swine_wretch': m('Swine Wretch', '뒤틀린 돼지', A, disease=(33, 33, 33), stress=(10, 10, 10)),
 'swine_drummer': m('Swine Drummer', '돼지 고수', A, stress=(5, 5, 5)),
 'carrion_eater': m('Carrion Eater', '청소부 구더기', A, blight=(1, 2, 3), disease=(None, 7, 9)),
 'large_carrion_eater': m('Large Carrion Eater', '거대 청소부 구더기', V),
 'swinetaur': m('Swinetaur', '돼지타우로스', V, stun=V),
 'swine_skiver': m('Swine Skiver', '돼지 가죽 사냥꾼', C, stun=C, blight=(None, None, 3)),
 # ---- Weald ----
 'ectoplasm': m('Ectoplasm', '엑토플라즘', A, stress=(10, 10, 10)),
 'large_ectoplasm': m('Large Ectoplasm', '대형 엑토플라즘', A, stun=A),
 'rabid_gnasher': m('Rabid Gnasher', '맹렬한 광견', A, bleed=(1, 2, 3), disease=(10, 10, 10)),
 'fungal_scratcher': m('Fungal Scratcher', '긁어대는 곰팡이', A, blight=(None, 2, 3)),
 'fungal_artillery': m('Fungal Artillery', '포자 박격포', A, blight=(2, 3, 4), disease=(15, 15, 15)),
 'crone': m('Crone', '노파', V, blight=(None, 3, 4), disease=(None, 7, 9), stress=(None, 10, 10), torch=V),
 'unclean_giant': m('Unclean Giant', '더러운 거인', V, blight=(None, 3, 4)),
 'hateful_virago': m('Hateful Virago', '증오에 찬 악녀', C, blight=(None, None, 3)),
 # ---- Cove ----
 'pelagic_grouper': m('Pelagic Grouper', '농어 대양인', A),
 'pelagic_shaman': m('Pelagic Shaman', '대양인 주술사', A, stress=(15, 15, 15)),
 'pelagic_guardian': m('Pelagic Guardian', '대양인 수호자', A, bleed=(2, 2, 4)),
 'sea_maggot': m('Sea Maggot', '바다 구더기', A, disease=(8, 8, 8)),
 'deep_stinger': m('Deep Stinger', '심해의 가시 해파리', A, bleed=(2, 3, 4), stun=A, disease=(6, 6, 6)),
 'drowned_thrall': m('Drowned Thrall', '익사한 노예', A, stress=(10, 10, 13)),
 'uca_major': m('Uca Major', '농게', V, bleed=(None, 8, 10), stun=V, healcut=V),
 'squiffy_ghast': m('Squiffy Ghast', '술에 절은 망자', C, stress=(None, None, 9), horror=(None, None, 5)),
 # ---- Courtyard (Crimson Court) ----
 'manservant': m('Manservant', '하인', A, curse=(31, 31, 31), bleed=(2, 3, 3), stun=A, stress=(12, 12, 14)),
 'esquire': m('Esquire', '향사', A, curse=(45, 45, 45), bleed=(2, 3, 4), stress=(12, 12, 12)),
 'courtesan': m('Courtesan', '춘희', V, curse=(None, 45, 45), horror=(None, 4, 4), blight=(None, 3, 4), stress=(None, 12, 12)),
 # ---- Farmstead (Color of Madness) ----
 'farmhand': m('Farmhand', '농부', A, blight=(2, 3, 4), stress=(10, 10, 15)),
 'foreman': m('Foreman', '십장', A, bleed=(2, 3, 4)),
 'scarecrow': m('Scarecrow', '허수아비', A, horror=(3, 4, 4), blight=(2, 3, 4)),
 'plow_horse': m('Plow Horse', '밭 가는 말', A, bleed=(1, 2, 3), stun=A, stress=(8, 8, 8)),
 'crystalline_aberration': m('Crystalline Aberration', '수정의 유해', A, blight=(2, 2, 3), horror=(3, 3, 3), stress=(8, 8, 8)),
 'sleepers_herald': m("Sleeper's Herald", '잠든 자의 전조', A, stress=(8, 8, 8), healcut=A),
}

SHARED = ['cultist_brawler', 'cultist_acolyte', 'brigand_cutthroat', 'brigand_fusilier', 'brigand_bloodletter',
          'brigand_raider', 'brigand_hunter', 'madman', 'maggot', 'webber', 'spitter', 'bone_rabble', 'ghoul', 'gargoyle']
INFEST = ['supplicant', 'sycophant', 'gatekeeper', 'chevalier']

# region -> (native, common-shared). Common = the wiki says the shared monster is common there.
REGIONS = {
 'ruins': (['bone_soldier', 'bone_courtier', 'bone_arbalist', 'bone_defender', 'bone_spearman', 'bone_captain', 'bone_bearer'],
           ['bone_rabble', 'gargoyle']),
 'warrens': (['swine_chopper', 'swine_slasher', 'swine_wretch', 'swine_drummer', 'carrion_eater', 'large_carrion_eater', 'swinetaur', 'swine_skiver'], []),
 'weald': (['ectoplasm', 'large_ectoplasm', 'rabid_gnasher', 'fungal_scratcher', 'fungal_artillery', 'crone', 'unclean_giant', 'hateful_virago'],
           ['brigand_cutthroat', 'brigand_fusilier', 'brigand_bloodletter']),
 'cove': (['pelagic_grouper', 'pelagic_shaman', 'pelagic_guardian', 'sea_maggot', 'deep_stinger', 'drowned_thrall', 'uca_major', 'squiffy_ghast'], []),
 'courtyard': (['manservant', 'esquire', 'courtesan', 'supplicant', 'sycophant', 'gatekeeper', 'chevalier', 'carrion_eater', 'large_carrion_eater'], []),
 'farmstead': (['farmhand', 'foreman', 'scarecrow', 'plow_horse', 'crystalline_aberration', 'sleepers_herald'], []),
}

MONSTERS = dict(mon=MON, shared=SHARED, infest=INFEST, regions={k: dict(native=a, common=b) for k, (a, b) in REGIONS.items()})
