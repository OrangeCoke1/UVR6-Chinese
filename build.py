"""Build a Qt Linguist catalog from the local UVR 6.0.1 template. Python 3.9+."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import struct
import xml.etree.ElementTree as ET

BASE = Path(__file__).resolve().parent
TEMPLATE = "3f87b3ec28407aec0eb9feb5c9370fcdcf1856d723d5e95d187e2a56020926e1"
MAGIC = bytes.fromhex("3cb86418caef9c95cd211cbf60a1bddd")


def digest(data):
    return hashlib.sha256(data).hexdigest()


def qt_hash(data):
    # Qt translation lookup uses the ELF hash of UTF-8 source plus comment.
    h = 0
    for b in data:
        h = (h << 4) + b
        h = (h ^ ((h & 0xf0000000) >> 24)) & 0x0fffffff
    return h or 1


def block(tag, data):
    return struct.pack(">BI", tag, len(data)) + data


def compile_qm(messages):
    pool = bytearray()
    offsets = []
    for src, translation in messages:
        key = src.encode("utf-8")
        offsets.append((qt_hash(key), len(pool)))
        pool += block(3, translation.encode("utf-16-be"))
        pool += block(8, b"") + block(6, key) + block(7, b"UVR") + b"\x01"
    table = b"".join(struct.pack(">II", *row) for row in sorted(offsets))
    return MAGIC + block(0xa7, b"zh_CN") + block(0x42, table) + block(0x69, pool)


def fields(text):
    return sorted(re.findall(r"\{[^{}]*\}|<[^<>]+>|%n", text))


def read_messages(root):
    data = (root / "uvr6/ui/translations/uvr6_template.ts").read_bytes()
    if digest(data) != TEMPLATE:
        raise ValueError("Different UVR language template. Check version before porting.")
    catalog = ET.fromstring(data)
    if [x.findtext("name") for x in catalog.findall("context")] != ["UVR"]:
        raise ValueError("Unexpected context")
    rows = json.loads((BASE / "zh-CN.json").read_text(encoding="utf-8"))
    messages = []
    for msg in catalog.findall("./context/message"):
        src = msg.findtext("source")
        key = digest(src.encode())[:20]
        row = rows.pop(key, None)
        if row is None:  # Keep product names, authors, units and URLs unchanged.
            continue
        target = row["zh"].replace("%ORIGINAL%", src)
        if row["en"] != " ".join(src.split())[:64]:
            raise ValueError("English hint mismatch: " + key)
        if not target.strip() or fields(src) != fields(target):
            raise ValueError("Translation or placeholders invalid: " + key)
        messages.append((src, target))
    if rows or len(messages) < 0.9 * len(catalog.findall("./context/message")):
        raise ValueError("Unmatched entries or insufficient coverage")
    return messages


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    default = Path(os.environ.get("LOCALAPPDATA", ".")) / "Programs/Ultimate Vocal Remover 6"
    parser.add_argument("root", nargs="?", type=Path, default=default)
    parser.add_argument("--check", action="store_true", help="Compare instead of writing")
    args = parser.parse_args()
    messages = read_messages(args.root)
    data = compile_qm(messages)
    output = BASE / "uvr6_zh.qm"
    checksum = BASE / "uvr6_zh.sha256"
    if args.check:
        if output.read_bytes() != data or checksum.read_text().strip() != digest(data):
            raise SystemExit("Catalog is out of date")
    else:
        output.write_bytes(data)
        checksum.write_bytes((digest(data) + "\n").encode("ascii"))
    print(len(messages), "entries,", digest(data))


if __name__ == "__main__":
    main()
