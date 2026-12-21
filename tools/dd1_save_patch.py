#!/usr/bin/env python3
"""Patch fixed-size integer fields of a DD1 binary save in place (no re-encoding).

    python3 -I tools/dd1_save_patch.py <in persist.estate.json> <out file> gold=9999999 bust=9999 ...

Keys are wallet currency types (gold bust portrait deed crest shard memory blueprint)
or estate_items ids (the_blood snake_scale crimson_court_invitation_A ...).
Only 4-byte int values are touched, so the file layout stays identical.
Never point <out> at the live save: write a copy, check it, then replace by hand.
"""
import struct
import sys
import os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from dd1_save import decode  # noqa: E402


def int_fields(raw):
    """Yield (path tuple, absolute offset) of every 4-byte field."""
    h = struct.unpack("<16I", raw[:64])
    m1_off, m2_count, m2_off, data_len, data_off = h[6], h[11], h[12], h[14], h[15]
    meta2 = []
    for i in range(m2_count):
        _, off, info = struct.unpack_from("<3I", raw, m2_off + 12 * i)
        meta2.append((off, info & 1, (info >> 2) & 0x1FF, (info >> 11) & 0xFFFFF))
    ends = [meta2[i + 1][0] if i + 1 < m2_count else data_len for i in range(m2_count)]
    pos = [0]
    out = []

    def walk(path):
        i = pos[0]
        pos[0] += 1
        off, is_obj, nlen, m1 = meta2[i]
        a = data_off + off
        name = raw[a:a + nlen - 1].decode("utf-8", "replace")
        if is_obj:
            n = struct.unpack_from("<4i", raw, m1_off + 16 * m1)[2]
            for _ in range(n):
                walk(path + (name,))
        else:
            vs = a + nlen
            vs = data_off + ((vs - data_off + 3) & ~3)
            if data_off + ends[i] - vs == 4:
                out.append((path + (name,), vs))
    walk(())
    return out


def main():
    src, dst = sys.argv[1], sys.argv[2]
    want = dict(a.split("=") for a in sys.argv[3:])
    raw = bytearray(open(src, "rb").read())
    data = decode(bytes(raw))["base_root"]
    fields = {p: o for p, o in int_fields(raw)}
    done = set()
    for section, idkey in (("wallet", "type"), ("estate_items", "id")):
        sec = data.get(section, {})
        items = sec.get("items", sec) if section == "estate_items" else sec
        for k, v in items.items():
            key = v.get(idkey)
            if key in want:
                path = ("base_root", section) + (("items",) if section == "estate_items" else ()) + (k, "amount")
                off = fields[path]
                old = struct.unpack_from("<i", raw, off)[0]
                struct.pack_into("<i", raw, off, int(want[key]))
                print("%s: %d -> %s" % (key, old, want[key]))
                done.add(key)
    missing = set(want) - done
    if missing:
        sys.exit("not found: %s" % ", ".join(sorted(missing)))
    open(dst, "wb").write(raw)
    check = decode(bytes(raw))["base_root"]
    assert {k: v for k, v in check.items() if k not in ("wallet", "estate_items")} == \
        {k: v for k, v in data.items() if k not in ("wallet", "estate_items")}
    print("ok, size", len(raw))


if __name__ == "__main__":
    main()
