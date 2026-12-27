"""Link the supplied Codeex icon set into the pinned Android resource table."""

import io
import os
from pathlib import Path
import shutil
import struct
import zipfile
from variant import require, chunks

ROOT = Path(__file__).resolve().parent / "icons" / "res"
DENSITIES = ("mdpi", "hdpi", "xhdpi", "xxhdpi", "xxxhdpi")
NORMAL = ("9w", "yn", "FS", "RJ", "o-")
ROUND = ("zR", "8c", "wb", "fO", "Gc")
SPLASH_DAY = ("4n", "Bl", "Xt", "ce", "pK")
SPLASH_NIGHT = ("Ng", "jF", "Gi", "Ud", "Mi")
NOTIFICATION = ("9T", "MT", "Lt", "JK", "F8")
LOGO = ("nv", "yc")
REMOVED_DRAWABLES = {"res/Pi.gif"}
OLD_FOREGROUNDS = {"res/" + file + ".png" for file in ("bB", "yi", "tP", "BM", "CH")}
FG = "res/drawable/codeex_fg.xml"
MONO = "res/drawable/codeex_mono.xml"
ADAPTIVE = "res/mipmap-anydpi-v26/ic_codeex.xml"
THEMED = "res/mipmap-anydpi-v33/ic_codeex.xml"
# Reuse the original drawable and launcher IDs. Add one new vector at the end
# of the drawable table for Android 13's themed launcher icon.
IDS = """app.codeex.mobile:drawable/codeex_fg = 0x7f08007c
app.codeex.mobile:drawable/codeex_mono = 0x7f08009e
app.codeex.mobile:mipmap/ic_codeex = 0x7f0d0000
"""


def framework_jar(option, work):
    if option:
        return option.resolve(strict=True)
    roots = [Path(os.environ[k]) for k in ("ANDROID_SDK_ROOT", "ANDROID_HOME") if os.environ.get(k)]
    if os.name == "nt" and os.environ.get("LOCALAPPDATA"):
        roots.append(Path(os.environ["LOCALAPPDATA"]) / "Codeex")
    for root in roots:
        for version in range(37, 32, -1):
            jar = root / "platforms" / f"android-{version}" / "android.jar"
            if jar.is_file():
                return jar
    # Apktool 3 also ships the framework resource definitions needed for link.
    # Read its archive as data, without changing the global Apktool cache.
    jar = Path(os.environ.get("APKTOOL_JAR", Path.home() / "tools" / "apktool" / "apktool_3.0.3.jar"))
    require(jar.is_file(), "Supply --android-jar <platforms/android-37/android.jar> or APKTOOL_JAR")
    framework = work / "android-framework.jar"
    with zipfile.ZipFile(jar) as source:
        framework.write_bytes(source.read("prebuilt/android-framework.jar"))
    return framework


def branding_icons():
    """Keep the original resource IDs, dimensions and Android density buckets."""
    try:
        from PIL import Image, ImageOps
    except ImportError as exc:
        raise RuntimeError("Install android/packaging/requirements.txt first") from exc

    changes = {}

    def add(name, image):
        png = io.BytesIO()
        image.save(png, format="PNG")
        changes[f"res/{name}.png"] = png.getvalue()

    with Image.open(ROOT.parent / "Google-Play.png") as original:
        logo = original.convert("RGB").resize((384, 384), Image.Resampling.LANCZOS)
    add(LOGO[0], logo)
    add(LOGO[1], ImageOps.invert(logo))
    with Image.open(ROOT.parent / "Codeex-dot.png") as original:
        mark = original.convert("RGBA")
    alpha = mark.getchannel("A")
    silhouette = alpha.crop(alpha.getbbox())
    for scale, day, night, small in zip((1, 1.5, 2, 3, 4), SPLASH_DAY, SPLASH_NIGHT, NOTIFICATION):
        # Keep the mark inside the circular safe area on Android 12+.
        size, edge = int(288 * scale), int(192 * scale)
        pad = (size - edge) // 2
        image = Image.new("RGBA", (size, size))
        image.paste(mark.resize((edge, edge), Image.Resampling.LANCZOS), (pad, pad))
        add(day, image)
        dark = ImageOps.invert(image.convert("RGB"))
        dark.putalpha(image.getchannel("A"))
        add(night, dark)
        # Android recolors status icons using only their alpha channel.
        size, edge = int(24 * scale), int(20 * scale)
        shape = ImageOps.contain(silhouette, (edge, edge), Image.Resampling.LANCZOS)
        mask = Image.new("L", (size, size))
        mask.paste(shape, ((size - shape.width) // 2, (size - shape.height) // 2))
        image = Image.new("RGB", (size, size), "white")
        image.putalpha(mask)
        add(small, image)
    return changes


def compile_icons(run, aapt, option, work):
    framework = framework_jar(option, work)
    manifest = work / "icon-manifest" / "AndroidManifest.xml"
    manifest.parent.mkdir()
    manifest.write_text('<manifest xmlns:android="http://schemas.android.com/apk/res/android" '
                        'package="app.codeex.mobile"><uses-sdk android:minSdkVersion="24"/>'
                        '<application/></manifest>', encoding="utf-8")
    ids = work / "ids.txt"
    ids.write_text(IDS, encoding="utf-8")
    compiled = work / "icons.zip"
    linked = work / "resources.apk"
    # Windows aapt2 cannot open some non-ASCII checkout paths.
    resources = ROOT
    if os.name == "nt" and not str(ROOT).isascii():
        resources = shutil.copytree(ROOT, work / "icon-res")
    run(aapt, "compile", "--dir", resources, "--no-crunch", "-o", compiled)
    run(aapt, "link", "-I", framework, "--manifest", manifest, "--no-auto-version",
        "--no-version-vectors", "--stable-ids", ids, "-o", linked, compiled)
    with zipfile.ZipFile(linked) as apk:
        changes = {name: apk.read(name) for name in (FG, MONO, THEMED)}
        changes["res/BW.xml"] = changes["res/0K.xml"] = apk.read(ADAPTIVE)
    for density, normal, rounded in zip(DENSITIES, NORMAL, ROUND):
        image = (ROOT / ("mipmap-" + density) / "ic_codeex.png").read_bytes()
        changes[f"res/{normal}.png"] = changes[f"res/{rounded}.png"] = image
    changes.update(branding_icons())
    return changes


def extend_pool(pool, names):
    """Append to a plain UTF-8 ResStringPool without renumbering existing entries."""
    n, styles, flags, start, style_start = struct.unpack_from("<5I", pool, 8)
    require((styles, flags, start, style_start) == (0, 256, 28 + n * 4, 0), "Unexpected ARSC string pool")
    data = bytearray(pool[start:])
    extra = bytearray()
    for name in names:
        require(name.isascii() and len(name) < 128, "Expected a short ASCII resource path")
        extra.extend(struct.pack("<I", len(data)))
        data.extend(bytes([len(name), len(name)]) + name.encode() + b"\0")
    data.extend(bytes(-len(data) % 4))
    out = bytearray(pool[:start]) + extra + data
    struct.pack_into("<II", out, 4, len(out), n + len(names))
    struct.pack_into("<I", out, 20, start + len(extra))
    return out, n


def file_field(chunk, entry, header):
    offset, = struct.unpack_from("<I", chunk, header + 4 * entry)
    if offset == 0xFFFFFFFF:
        return None
    start, = struct.unpack_from("<I", chunk, 16)
    field = start + offset
    require(chunk[field:field+4] == b"\x08\0\0\0" and chunk[field+8:field+12] == b"\x08\0\0\x03",
            "Expected a simple file resource entry")
    return field + 12


def apply_icons(table):
    # This base contains one global string pool and one package with dense
    # 32-bit resource offsets. The input version and SHA are validated first.
    (strings, _, _, length), (pkg, _, header, _) = list(chunks(table, 12))
    pool, fg_idx = extend_pool(table[strings:strings+length], (FG, MONO, THEMED))
    package = table[pkg:]
    key_at, = struct.unpack_from("<I", package, 276)
    out = bytearray(package[:header])
    removed = set()
    replaced = set()
    new_vector = added_variant = False
    key_idx = None
    for pos, kind, size, count in chunks(package, header):
        part = bytearray(package[pos:pos+count])
        if pos == key_at:
            part, key_idx = extend_pool(part, ("codeex_mono",))
        elif kind == 0x202 and part[8] == 8:  # ResTable_typeSpec for drawable
            require(struct.unpack_from("<I", part, 12)[0] == 158, "Unexpected drawable resource count")
            part += bytes(4)
            struct.pack_into("<I", part, 12, 159)
        elif kind == 0x201 and part[8] == 8:  # ResTable_type
            entries, data_at = struct.unpack_from("<II", part, 12)
            require(entries == 158 and part[9] == 0 and data_at == size + entries * 4, "Unexpected drawable type")
            # Drop the obsolete notice artwork without shifting other drawable IDs.
            field = file_field(part, 0x54, size)
            if field is not None:
                index, = struct.unpack_from("<I", part, field)
                offset, = struct.unpack_from("<I", table, strings + 28 + 4 * index)
                start = strings + struct.unpack_from("<I", table, strings + 20)[0] + offset
                path = table[start+2:start+2+table[start+1]].decode()
                require(path in REMOVED_DRAWABLES, "Unexpected notice drawable")
                removed.add(path)
                struct.pack_into("<I", part, size + 4 * 0x54, 0xFFFFFFFF)
            field = file_field(part, 0x7C, size)
            if field is not None:
                # Replace each density's foreground with the supplied scalable vector.
                index, = struct.unpack_from("<I", part, field)
                str_offset, = struct.unpack_from("<I", table, strings + 28 + 4 * index)
                base, = struct.unpack_from("<I", table, strings + 20)
                begin = strings + base + str_offset
                path = table[begin+2:begin+2+table[begin+1]].decode()
                require(path in OLD_FOREGROUNDS, "Unexpected launcher foreground")
                replaced.add(path)
                struct.pack_into("<I", part, field, fg_idx)
            entry_offset = 0xFFFFFFFF
            if not any(part[24:size]):  # Default resource configuration
                require(not new_vector and key_idx is not None, "Unexpected default drawable configuration")
                entry_offset = len(part) - data_at
                part += struct.pack("<HHIHBBI", 8, 0, key_idx, 8, 0, 3, fg_idx + 1)
                new_vector = True
            part[data_at:data_at] = struct.pack("<I", entry_offset)
            struct.pack_into("<II", part, 12, entries + 1, data_at + 4)
        elif kind == 0x201 and part[8] == 13 and struct.unpack_from("<H", part, 44)[0] == 26:
            # Add the vendor-provided v33 variant for both normal and round icons.
            require(not added_variant and struct.unpack_from("<H", part, 34)[0] == 65534, "Expected anydpi-v26")
            out.extend(part)
            struct.pack_into("<H", part, 44, 33)
            for i in (0, 1):
                struct.pack_into("<I", part, file_field(part, i, size), fg_idx + 2)
            added_variant = True
        struct.pack_into("<I", part, 4, len(part))
        out.extend(part)
    require(removed == REMOVED_DRAWABLES, "Missing notice artwork")
    require(replaced == OLD_FOREGROUNDS and new_vector and added_variant, "Incomplete icon overlay")
    struct.pack_into("<I", out, 4, len(out))
    full = bytearray(table[:12]) + pool + out
    struct.pack_into("<I", full, 4, len(full))
    return bytes(full)


def verify_icons(run, aapt, apk):
    table = run(aapt, "dump", "resources", apk)
    for name, ids in (("splash_icon", SPLASH_DAY + SPLASH_NIGHT), ("ic_stat_task", NOTIFICATION),
                      ("assets_aihublogo", LOGO[:1]), ("assets_aihublogodark", LOGO[1:])):
        paths = table.split(f"drawable/{name}\n", 1)[-1].split("    resource ", 1)[0]
        require(all(f"res/{item}.png " in paths for item in ids), f"Invalid drawable mapping for {name}")
    require(table.count("@drawable/splash_icon") >= 2, "Missing day or night splash theme")
    background = run(aapt, "dump", "xmltree", apk, "--file", "res/aT.xml")
    require("@0x7f080095" in background, "Splash image missing from launch background")
    require(table.count(FG) == 5 and MONO in table and table.count(THEMED) == 2,
            "Missing launcher resource variants")
    for name in ("res/BW.xml", "res/0K.xml", THEMED):
        xml = run(aapt, "dump", "xmltree", apk, "--file", name)
        require("E: foreground" in xml and "@0x7f08007c" in xml and "@0x0106000b" in xml,
                "Missing adaptive launcher icon")
        if name == THEMED:
            require("E: monochrome" in xml and "@0x7f08009e" in xml, "Missing themed launcher icon")
    for name in (FG, MONO):
        xml = run(aapt, "dump", "xmltree", apk, "--file", name)
        require("E: vector" in xml and xml.count("E: path") == 2, "Missing Codeex vector icon")
