"""Build Codeex's Android components and append their manifest elements."""
import os
from pathlib import Path
import struct
from variant import PACKAGE, chunks, require

FOLDER = Path(__file__).resolve().parents[1] / "src" / "updates"
NAMESPACE = PACKAGE + ".updates."
AUTHORITY = PACKAGE + ".update-files"
ACTION = PACKAGE + ".UPDATES"
DEX = "classes3.dex"


def manifest(data):
    at, kind, header, size = next(chunks(data, 8))
    n, styles, flags, start, tail = struct.unpack_from("<5I", data, at + 8)
    require((kind, header, styles, flags, start, tail) == (1, 28, 0, 0, 28 + n * 4, 0), "Unexpected string pool")
    indices = list(struct.unpack_from(f"<{n}I", data, at + header))
    strings = []
    for idx in indices:
        p = at + start + idx
        count, = struct.unpack_from("<H", data, p)
        strings.append(data[p+2:p+2+count*2].decode("utf-16le"))
    raw = bytearray(data[at+start:at+size])
    end, = [p for p,k,h,s in chunks(data, at+size)
            if k == 0x103 and strings[struct.unpack_from("<I", data, p+h+4)[0]] == "application"]
    ns = strings.index("http://schemas.android.com/apk/res/android")
    none = 0xffffffff

    def index(text):
        if text not in strings:
            strings.append(text)
            indices.append(len(raw))
            raw.extend(struct.pack("<H", len(text)) + text.encode("utf-16le") + b"\0\0")
        return strings.index(text)

    def element(tag, attrs, children=b""):
        attr = bytearray()
        for name, value in sorted(attrs.items(), key=lambda pair: strings.index(pair[0])):
            typ = 0x12 if isinstance(value, bool) else 3
            v = (none if value else 0) if typ == 0x12 else index(value)
            attr.extend(struct.pack("<IIIHBBI", ns, strings.index(name), none if typ == 0x12 else v, 8, 0, typ, v))
        idx = strings.index(tag)
        first = struct.pack("<HHIIIIIHHHHHH", 0x102, 16, 36 + len(attr), 1, none, none, idx, 20, 20, len(attrs), 0, 0, 0)
        last = struct.pack("<HHIIIII", 0x103, 16, 24, 1, none, none, idx)
        return first + attr + children + last

    # The activity accepts no incoming URL or payload. Use the existing
    # signature-only permission for the one RN settings action.
    permission = PACKAGE + ".DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION"
    require(permission in strings, "Missing application signature permission")
    intent = element("intent-filter", {}, element("action", {"name": ACTION}) +
                     element("category", {"name": "android.intent.category.DEFAULT"}))
    nodes = element("activity", {"name": NAMESPACE+"UpdatesActivity", "exported": True,
                                 "permission": permission}, intent)
    nodes += element("provider", {"name": NAMESPACE+"UpdateProvider", "exported": False,
                                  "authorities": AUTHORITY, "grantUriPermissions": True})
    nodes += element("service", {"name": NAMESPACE+"UpdateJob", "exported": True,
                                "permission": "android.permission.BIND_JOB_SERVICE"})
    # Explicit same-process file handoff. No intent filter, external grants or
    # filesystem permissions are needed for the Android document picker.
    nodes += element("activity", {"name": PACKAGE+".transfer.TransferActivity", "exported": False})
    nodes += element("provider", {"name": PACKAGE+".transfer.TransferProvider", "exported": False,
                                  "authorities": PACKAGE+".transfer", "grantUriPermissions": False})
    raw.extend(bytes(-len(raw) % 4))
    new_start = header + len(indices)*4
    pool = struct.pack("<HHIIIIII", kind, header, new_start+len(raw), len(indices), 0, 0, new_start, 0)
    out = bytearray(data[:at] + pool + struct.pack(f"<{len(indices)}I", *indices) + raw +
                    data[at+size:end] + nodes + data[end:])
    struct.pack_into("<I", out, 4, len(out))
    return bytes(out)


def monitor_classpath(roots, work):
    """Use the host SDK's dexlib2, without adding libraries to the app."""
    for sdk in dict.fromkeys(roots):
        for folder in sorted((sdk / "cmdline-tools").glob("*/lib/external/com"), reverse=True):
            dex = sorted((folder / "android/tools/smali/smali-dexlib2").glob("*/*.jar"))
            guava = sorted((folder / "google/guava/guava").glob("*/*.jar"))
            if dex and guava:
                return os.pathsep.join(map(str, [work, *dex, *guava]))
    raise ValueError("Install Android SDK cmdline-tools;latest (smali-dexlib2 and guava)")


def link_monitor(run, java_tool, roots, work, primary):
    cp = monitor_classpath(roots, work)
    source = Path(__file__).with_name("LinkQuestionIsland.java")
    run(java_tool("javac"), "-encoding", "UTF-8", "-cp", cp, "-d", work, source)
    src = work / "original.dex"
    src.write_bytes(primary)
    run(java_tool("java"), "-cp", cp, "LinkQuestionIsland", src, work / "primary.dex", work / "monitor.dex")
    result = (work / "primary.dex").read_bytes()
    require(int.from_bytes(result[96:100], "little") + 1 == int.from_bytes(primary[96:100], "little"),
            "Exactly one monitor class must move into the component DEX")
    return result


def compile_dex(run, java_tool, android_jar, aapt, work, primary):
    roots = [Path(os.environ[key]) for key in ("ANDROID_SDK_ROOT","ANDROID_HOME") if os.environ.get(key)]
    if aapt.parent.parent.name == "build-tools":
        roots.append(aapt.parent.parent.parent)
    jars = [Path(android_jar)] if android_jar else [
        root / "platforms" / f"android-{api}" / "android.jar" for root in roots for api in range(37,32,-1)]
    platform = next((j for j in jars if j.is_file()), None)
    require(platform, "Set ANDROID_HOME to a full SDK or specify --android-jar (API 33 or newer)")
    d8 = next((p for p in [aapt.parent / "lib/d8.jar"] +
               [root / "build-tools/37.0.0/lib/d8.jar" for root in roots] if p.is_file()), None)
    require(d8, "Install Android SDK Build Tools 37.0.0 including lib/d8.jar")
    classes = work / "updates"
    classes.mkdir()
    primary = link_monitor(run, java_tool, [*roots, platform.resolve().parents[2]], work, primary)
    # Compile the monitor ABI separately. Only its real implementation from
    # the application DEX goes into D8, never the compile-time stub.
    stubs = work / "stubs"
    stubs.mkdir()
    run(java_tool("javac"), "--release", "8", "-classpath", platform, "-d", stubs,
        Path(__file__).with_name("stubs") / "TaskKeepAliveService.java")
    sources = sorted(file for name in ("updates", "transfer", "live")
                     for file in (FOLDER.parent / name).glob("*.java"))
    require(sources, "Missing Codeex update sources")
    run(java_tool("javac"), "-g:none", "-encoding", "UTF-8", "--release", "8",
        "-classpath", os.pathsep.join(map(str, [platform, stubs])),
        "-d", classes, *sources)
    run(java_tool("java"), "-cp", d8, "com.android.tools.r8.D8", "--release", "--min-api", "24", "--lib", platform,
        "--output", work, work / "monitor.dex", *sorted(classes.rglob("*.class")))
    code = (work / "classes.dex").read_bytes()
    require(code.startswith(b"dex\n") and all(c in code for c in (
        b"UpdatesActivity;", b"UpdateJob;", b"UpdateProvider;", b"TransferActivity;", b"TransferProvider;",
        b"QuestionIsland;", b"buildForegroundNotification", b"setShortCriticalText")),
        "Required Android components missing")
    return primary, code
