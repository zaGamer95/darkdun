#!/usr/bin/env python3
"""Read-only decoder for Darkest Dungeon 1 save files (persist.*.json).

DD1 saves are "binary JSON": a 64-byte header, a table of objects (meta1),
a table of fields (meta2) and a data block. Layout (documented by the
community save-editor project robojumper/DarkestDungeonSaveEditor; this is
an independent implementation of that description):

header (16 x u32): magic 0x0000B101, version, header_len(64), 0,
    meta1_size, meta1_count, meta1_offset, 0,0,0,0,
    meta2_count, meta2_offset, 0, data_len, data_offset
meta1 entry (4 x i32): parent_meta1, meta2_index, direct_children, all_children
meta2 entry (3 x u32): name_hash, data_offset, info
    info bit0 = is_object, bits 2..10 = name length (incl. NUL),
    bits 11..30 = meta1 index (objects), bit 31 = flag
data: at each field offset the NUL-terminated name, then the value.
Values >= 4 bytes are 4-byte aligned (relative to data start).
Types are not stored, so values are guessed from their size/contents:
1 byte -> bool/char, 4 bytes -> int or float (by plausibility),
u32 length + text + NUL -> string, u32 count + n*4 -> int array,
string whose payload is another binary file -> decoded recursively.

Usage:
    python3 -I tools/dd1_save.py <profile dir or persist.*.json> [out_dir]
Writes <name>.decoded.json next to out_dir (default: ./decoded).
"""
import json
import os
import struct
import sys

MAGIC = 0xB101


HASH_NAMES = {"class", "quest", "rtti", "dungeon_type", "tree", "type_hash"}


def _num(buf, name=""):
    """4 bytes: int or float. Small ints stay ints; a 'nice' float wins
    over a huge int (hashes are huge ints that make ugly floats)."""
    i = struct.unpack("<i", buf)[0]
    if abs(i) < 10_000_000 or name in HASH_NAMES or name.endswith("id") or name.endswith("_hash"):
        return i
    f = struct.unpack("<f", buf)[0]
    if f == f and 1e-4 <= abs(f) < 1e7 and abs(round(f, 4) - f) < 1e-6 * max(1, abs(f)):
        return round(f, 4)
    return i


def _align(pos, base):
    rel = pos - base
    return base + ((rel + 3) & ~3)


def _is_text(b):
    try:
        s = b.decode("utf-8")
    except UnicodeDecodeError:
        return None
    if all(c.isprintable() or c in "\t\r\n" for c in s):
        return s
    return None


def _value(name, raw, start, end, data_base):
    size = end - start
    if size <= 0:
        return None
    if size == 1:
        b = raw[start]
        if b in (0, 1):
            return bool(b)
        return chr(b)
    vs = _align(start, data_base)
    if vs >= end:
        return raw[start:end].hex()
    buf = raw[vs:end]
    n = len(buf)
    if n == 4:
        return _num(buf, name)
    if n >= 4:
        cnt = struct.unpack("<I", buf[:4])[0]
        body = buf[4:]
        # string: length incl NUL
        if cnt == len(body) and cnt >= 1:
            if body[:4] == struct.pack("<I", MAGIC):
                try:
                    return {"__embedded__": decode(body)}
                except Exception as e:  # noqa
                    return {"__embedded_error__": str(e)}
            if body[-1] == 0:
                t = _is_text(body[:-1])
                if t is not None:
                    return t
        # some strings are padded: try exact length prefix
        if 1 <= cnt <= len(body) and body[cnt - 1:cnt] == b"\0" and cnt + 4 > len(body) - 4:
            t = _is_text(body[:cnt - 1])
            if t is not None:
                return t
        # int array
        if len(body) == cnt * 4:
            return list(struct.unpack("<%di" % cnt, body))
        # string array: count then (len, text) items
        if cnt and len(body) >= 4:
            out, p, ok = [], 0, True
            for _ in range(cnt):
                p = (p + 3) & ~3
                if p + 4 > len(body):
                    ok = False
                    break
                ln = struct.unpack("<I", body[p:p + 4])[0]
                s = body[p + 4:p + 4 + ln]
                if ln == 0 or len(s) != ln or s[-1] != 0:
                    ok = False
                    break
                t = _is_text(s[:-1])
                if t is None:
                    ok = False
                    break
                out.append(t)
                p += 4 + ln
            if ok and (len(body) - p) < 4:
                return out
        if n == 8:
            return list(struct.unpack("<ii", buf))
        if n % 4 == 0:
            return {"__ints__": list(struct.unpack("<%di" % (n // 4), buf))}
    return {"__hex__": buf.hex()}


def decode(raw):
    h = struct.unpack("<16I", raw[:64])
    if h[0] != MAGIC:
        raise ValueError("not a DD1 binary save (magic %x)" % h[0])
    m1_count, m1_off = h[5], h[6]
    m2_count, m2_off = h[11], h[12]
    data_len, data_off = h[14], h[15]
    meta1 = [struct.unpack_from("<4i", raw, m1_off + 16 * i) for i in range(m1_count)]
    meta2 = []
    for i in range(m2_count):
        nh, off, info = struct.unpack_from("<3I", raw, m2_off + 12 * i)
        meta2.append((off, bool(info & 1), (info >> 2) & 0x1FF, (info >> 11) & 0xFFFFF))
    ends = [meta2[i + 1][0] if i + 1 < m2_count else data_len for i in range(m2_count)]

    pos = [0]

    def read_field():
        i = pos[0]
        pos[0] += 1
        off, is_obj, nlen, m1 = meta2[i]
        a = data_off + off
        name = raw[a:a + nlen - 1].decode("utf-8", "replace")
        if is_obj:
            obj = {}
            for _ in range(meta1[m1][2]):
                k, v = read_field()
                if k in obj:  # duplicate keys: keep all
                    j = 2
                    while "%s#%d" % (k, j) in obj:
                        j += 1
                    k = "%s#%d" % (k, j)
                obj[k] = v
            return name, obj
        return name, _value(name, raw, a + nlen, data_off + ends[i], data_off)

    k, v = read_field()
    return {k: v}


def decode_file(path):
    with open(path, "rb") as f:
        raw = f.read()
    if raw[:4] != struct.pack("<I", MAGIC):
        return json.loads(raw.decode("utf-8"))
    return decode(raw)


def main():
    src = sys.argv[1]
    out = sys.argv[2] if len(sys.argv) > 2 else "decoded"
    os.makedirs(out, exist_ok=True)
    files = []
    if os.path.isdir(src):
        for root, _, names in os.walk(src):
            if os.sep + "backup" in root:
                continue
            files += [os.path.join(root, n) for n in names if n.endswith(".json")]
    else:
        files = [src]
    for p in sorted(files):
        rel = os.path.relpath(p, src if os.path.isdir(src) else os.path.dirname(p))
        dst = os.path.join(out, rel.replace(os.sep, "__").replace(".json", ".decoded.json"))
        try:
            data = decode_file(p)
        except Exception as e:  # noqa
            print("FAIL", p, e)
            continue
        with open(dst, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=1)
        print("ok", dst)


if __name__ == "__main__":
    main()
