#!/usr/bin/env python3
"""Read DD1 .loc2 localization files (binary) into {id_hash: text}.

Layout (worked out 2026-12-09 from W's game files):
  u32 a, b, c; 1024-bucket table at 4..4108;
  records (hash, idxA, count) from 4108 to a;
  table A (firstString, count) pairs from a to b;
  string table (offset, length, flag) triplets from b to c; text from c.
ID hash: h = (h*53 + byte) mod 2^32 as signed int32, over the UTF-8 id,
e.g. str_quirk_name_<id>, str_inventory_title_trinket<id>,
hero_class_name_<id>, combat_skill_name_<class>_<id>,
camping_skill_name_<id>, town_name_<id>, dungeon_name_<id>.
"""
import struct


def dd_hash(s):
    x = 0
    for c in s.encode("utf-8"):
        x = (x * 53 + c) & 0xFFFFFFFF
    return x - (1 << 32) if x >= 1 << 31 else x


def read_loc2(path):
    d = open(path, "rb").read()
    a, b, c = struct.unpack_from("<3I", d, 0)
    out = {}
    for p in range(4108, a, 12):
        h, ia, cnt = struct.unpack_from("<iII", d, p)
        if cnt == 0:
            continue
        first, n = struct.unpack_from("<II", d, a + 8 * ia)
        off, ln, _flag = struct.unpack_from("<III", d, b + 12 * first)
        out[h] = d[c + off:c + off + ln].decode("utf-8", "replace")
    return out
