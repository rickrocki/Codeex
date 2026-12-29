"""Inspect DEX descriptors exposed to React Native and check a local APK."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import struct
import zipfile

ROOT = Path(__file__).resolve().parent
REACT_METHOD = "Lcom/facebook/react/bridge/ReactMethod;"
PREFIX = "Lcom/dsh/mobile/"


class Dex:
    def __init__(self, raw):
        if not raw.startswith(b"dex\n"):
            raise ValueError("Invalid DEX magic")
        self.data = raw
        self.strings = [self.string(self.u32(self.u32(60) + i*4)) for i in range(self.u32(56))]
        self.types = [self.strings[self.u32(self.u32(68) + i*4)] for i in range(self.u32(64))]
        self.protos = [self.proto(self.u32(76) + i*12) for i in range(self.u32(72))]
        self.methods = []
        for i in range(self.u32(88)):
            owner, proto, name = struct.unpack_from("<HHI", self.data, self.u32(92) + i*8)
            self.methods.append((self.types[owner], self.strings[name] + self.protos[proto]))

    def u32(self, offset):
        return struct.unpack_from("<I",self.data,offset)[0]

    def leb(self, pos):
        value = 0
        for shift in range(0, 35, 7):
            byte = self.data[pos]
            pos += 1
            value |= (byte & 127) << shift
            if byte < 128:
                return value, pos
        raise ValueError("Bad DEX index")

    def string(self, pos):
        _, start = self.leb(pos)
        end = self.data.index(b"\0",start)
        return self.data[start:end].decode("utf-8","replace")

    def proto(self, pos):
        result = self.types[self.u32(pos+4)]
        params = self.u32(pos+8)
        if not params:
            return "()" + result
        types = struct.unpack_from(f"<{self.u32(params)}H",self.data,params+4)
        return "(" + "".join(self.types[t] for t in types) + ")" + result

    def classes(self):
        for i in range(self.u32(96)):
            p = self.u32(100) + i*32
            yield self.types[self.u32(p)], p

    def annotated(self, position):
        pos = self.u32(position+20)
        if not pos:
            return
        entries = pos + 16 + self.u32(pos+4)*8
        for n in range(self.u32(pos+8)):
            m, annotations = struct.unpack_from("<II", self.data, entries+n*8)
            for k in range(self.u32(annotations)):
                item = self.u32(annotations+4+k*4)
                type_index, p = self.leb(item+1)
                if self.types[type_index] != REACT_METHOD:
                    continue
                count, p = self.leb(p)
                sync = False
                for _ in range(count):
                    label, p = self.leb(p)
                    tag = self.data[p]
                    if self.strings[label] != "isBlockingSynchronousMethod" or (tag & 31) != 31:
                        raise ValueError("Unexpected ReactMethod attribute")
                    sync = bool(tag >> 5)
                    p += 1
                yield self.methods[m][1], sync


def describe(apk):
    classes, exports = set(), {}
    with zipfile.ZipFile(apk) as z:
        dex = sorted(name for name in z.namelist() if re.fullmatch(r"classes\d*\.dex", name))
        for entry in dex:
            data = Dex(z.read(entry))
            for cls, pos in data.classes():
                if cls in classes:
                    raise ValueError("Duplicate class " + cls)
                classes.add(cls)
                if cls.startswith(PREFIX):
                    methods = dict(data.annotated(pos))
                    if methods:
                        exports[cls[len(PREFIX):-1]] = methods
        libs = {name:hashlib.sha256(z.read(name)).hexdigest() for name in z.namelist() if name.endswith(".so")}
    return classes, exports, libs


def check(apk, bundle=None):
    reference = json.loads((ROOT/"native-api.json").read_text(encoding="utf-8"))
    classes, exports, libs = describe(apk)
    problems = []
    for name, info in reference["modules"].items():
        for cls in (info["implementation"], info["package"]):
            if PREFIX + cls + ";" not in classes:
                problems.append("Missing class " + cls)
        actual = exports.get(info["declaredBy"], {})
        for method, sync in info["methods"].items():
            if actual.get(method) != sync:
                problems.append("Missing or changed method " + name + "." + method)
    if reference["libraries"] != libs:
        problems.append("Native library digest mismatch")
    for signature in ("MainActivity","MainApplication"):
        if PREFIX + signature + ";" not in classes:
            problems.append("Missing " + signature)
    with zipfile.ZipFile(apk) as z:
        meta = json.loads(z.read("assets/dsh-build.json"))
        if meta.get("packageId") != "app.codeex.mobile" or meta.get("nativeBuild") != meta.get("embeddedJsBuild"):
            problems.append("Unexpected Pilot identity")
        components = Dex(z.read("classes3.dex"))
        types = {cls for cls, _ in components.classes()}
        needed = ("com/dsh/mobile/TaskKeepAliveService", "com/dsh/mobile/QuestionIsland",
                  "com/dsh/mobile/LiveTasks", "com/dsh/mobile/IslandArt",
                  "app/codeex/mobile/updates/UpdatesActivity", "app/codeex/mobile/updates/UpdateJob",
                  "app/codeex/mobile/updates/UpdateProvider", "app/codeex/mobile/updates/DrawerFrost",
                  "app/codeex/mobile/updates/FrostedDialogs", "app/codeex/mobile/transfer/TransferActivity",
                  "app/codeex/mobile/transfer/TransferProvider", "app/codeex/mobile/transfer/TransferFile")
        for name in needed:
            if "L" + name + ";" not in types:
                problems.append("Missing Pilot implementation in classes3.dex: " + name)
        if "rickrocki/Codeex-Updates" not in components.strings:
            problems.append("Missing Pilot update repository")
        for qualifier in ("v26", "v33"):
            for icon in ("ic_launcher", "ic_launcher_round"):
                z.getinfo(f"res/mipmap-anydpi-{qualifier}/{icon}.xml")
        z.getinfo("res/drawable/codeex_mono.xml")
        for density in ("mdpi", "hdpi", "xhdpi", "xxhdpi", "xxxhdpi"):
            for prefix, name in (("drawable", "splash_icon"), ("drawable-night", "splash_icon"),
                                 ("mipmap", "ic_launcher"), ("mipmap", "ic_launcher_round"),
                                 ("drawable", "ic_stat_task")):
                z.getinfo(f"res/{prefix}-{density}/{name}.png")
        with z.open("assets/index.android.bundle") as f:
            embedded = hashlib.file_digest(f, "sha256").hexdigest()
        if embedded != meta["embeddedJsSha256"]:
            problems.append("Stale embedded JS metadata")
        if bundle:
            with bundle.open("rb") as f:
                if embedded != hashlib.file_digest(f, "sha256").hexdigest():
                    problems.append("Packaged bundle mismatch")
    if problems:
        raise ValueError("\n".join(problems))
    total = sum(len(i["methods"]) for i in reference["modules"].values())
    print(f'{len(classes)} classes, {len(libs)} libraries, {len(reference["modules"])} packages, {total} React methods. OK')


if __name__ == "__main__":
    args=argparse.ArgumentParser(description=__doc__)
    args.add_argument("--apk",type=Path,default=ROOT/"app/build/outputs/apk/debug/app-debug.apk")
    args.add_argument("--bundle",type=Path)
    opts=args.parse_args()
    check(opts.apk, opts.bundle)
