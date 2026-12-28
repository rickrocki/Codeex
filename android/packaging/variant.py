"""Build the Codeex Android variant from one pinned, user-supplied base APK."""

import hashlib
import json
import re
import struct
import zipfile
from pathlib import Path

BASE_DIGEST = "cf8d4ee06335ea65262e3f28d79d339c4b4a9c5ce4bed6d4c4bab13700a0e1d1"
BUNDLE_DIGEST = "20fb9d182bc1cc7ee6c9d8c8a2b2a9563c6256c4ab76d51c5333a712e1a96b70"
BASE_PACKAGE = "com.dsh.mobile"
PACKAGE = "app.codeex.mobile"
NAME = "Pilot"
BASE_BUILD = 603
BASE_VERSION = "0.5.183"
V1_BUILD = 612
V2_BUILD = 623
MANIFEST = "AndroidManifest.xml"
RESOURCES = "resources.arsc"
BUNDLE = "assets/index.android.bundle"
METADATA = "assets/dsh-build.json"
SIGNATURE = re.compile(r"^META-INF/(?:MANIFEST\.MF|[^/]+\.(?:SF|RSA|DSA|EC))$", re.I)
# Component names in this package are absolute DEX class references. Only
# provider authorities, task groups and application permissions are relocated.
SUFFIXES = (
    "", ".DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION", ".androidx-startup",
    ".browser", ".extension", ".fileprovider", ".imagepickerprovider",
    ".mlkitinitprovider", ".provider",
)


def require(ok, message):
    if not ok:
        raise ValueError(message)


def digest(data):
    return hashlib.sha256(data).hexdigest()


def file_digest(path):
    with Path(path).open("rb") as source:
        sha = hashlib.sha256()
        for chunk in iter(lambda: source.read(1024 * 1024), b""):
            sha.update(chunk)
        return sha.hexdigest()


def chunks(data, offset):
    while offset < len(data):
        kind, header, size = struct.unpack_from("<HHI", data, offset)
        require(size >= header >= 8 and offset + size <= len(data), "Invalid Android resource chunk")
        yield offset, kind, header, size
        offset += size


def version_name(build):
    require(BASE_BUILD < build < 2100000000, "Build number must be 604 or greater and below 2100000000")
    if build >= V2_BUILD:
        return f"v2.{build - V2_BUILD}"
    if build >= V1_BUILD:
        return f"v1.{build - V1_BUILD}"
    return f"{BASE_VERSION}-codeex.{build - BASE_BUILD}"


def client_manifest(source, build):
    """Rebuild the AXML string pool, preserving every original string index."""
    out = bytearray(source)
    require(struct.unpack_from("<HHI", source) == (3, 8, len(source)), "Unexpected AXML")
    at, kind, header, size = next(chunks(source, 8))
    n, styles, flags, start, style_start = struct.unpack_from("<5I", source, at + 8)
    require((kind, header, styles, flags, start, style_start) == (1, 28, 0, 0, 28 + 4 * n, 0),
            "Expected a simple UTF-16 AXML string pool")
    offsets = struct.unpack_from(f"<{n}I", source, at + header)
    replacements = {BASE_PACKAGE + suffix: PACKAGE + suffix for suffix in SUFFIXES}
    replacements[BASE_VERSION] = version_name(build)
    names = []
    raw = bytearray()
    indices = []
    for offset in offsets:
        pos = at + start + offset
        count, = struct.unpack_from("<H", source, pos)
        require(count < 32768 and pos + 4 + count * 2 <= at + size, "Invalid AXML string")
        value = source[pos + 2:pos + 2 + count * 2].decode("utf-16le")
        names.append(value)
        data = replacements.get(value, value).encode("utf-16le")
        indices.append(len(raw))
        raw.extend(struct.pack("<H", len(data) // 2) + data + b"\0\0")
    require(all(names.count(value) == 1 for value in replacements), "Unexpected Android app identity")
    raw.extend(bytes(-len(raw) % 4))
    changed = 0
    # Match whole XML elements. Do not remove camera permissions, outbound
    # Android share targets, playback, or ordinary file picker operations.
    removed = set()
    omit = {("uses-permission", "android.permission.RECORD_AUDIO"),
            ("uses-feature", "android.hardware.microphone"),
            ("activity", "com.dsh.mobile.ExtensionActivity")}
    skip = 0
    body = bytearray()
    for pos, kind, header, length in chunks(source, at + size):
        if skip:
            skip += (kind == 0x102) - (kind == 0x103)
            continue
        if kind != 0x102:
            body.extend(source[pos:pos + length])
            continue
        ext = pos + header
        name, first, stride, count = struct.unpack_from("<IHHH", source, ext + 4)
        element = names[name]
        for i in range(count):
            attr = ext + first + i * stride
            field, = struct.unpack_from("<I", source, attr + 4)
            if names[field] == "name" and source[attr + 15] == 3:
                value = names[struct.unpack_from("<I", source, attr + 16)[0]]
                if (element, value) in omit:
                    removed.add((element, value))
                    skip = 1
                    break
            if element == "manifest" and names[field] == "versionCode":
                require(struct.unpack_from("<I", source, attr + 16)[0] == BASE_BUILD, "Invalid build code")
                struct.pack_into("<I", out, attr + 16, build)
                changed += 1
        if not skip:
            body.extend(out[pos:pos + length])
    require(skip == 0 and removed == omit, "Unexpected optional Android components")
    out[at + size:] = body
    require(changed == 1, "Missing Android build field")
    struct.pack_into(f"<{n}I", out, at + 28, *indices)
    out[at + start:at + size] = raw
    struct.pack_into("<I", out, at + 4, start + len(raw))
    struct.pack_into("<I", out, 4, len(out))
    return bytes(out)


def client_resources(source):
    """The base's label occupies exactly six UTF-8 and six UTF-16 code units."""
    out = bytearray(source)
    require(struct.unpack_from("<HHII", source) == (2, 12, len(source), 1), "Unexpected ARSC format")
    packages = 0
    for pos, kind, header, _ in chunks(source, 12):
        if kind != 0x200:
            continue
        require(header >= 268, "Invalid ARSC package")
        prefix = pos + 12
        old = BASE_PACKAGE.encode("utf-16le").ljust(256, b"\0")
        require(source[prefix:prefix + 256] == old, "Unexpected resource package")
        out[prefix:prefix + 256] = PACKAGE.encode("utf-16le").ljust(256, b"\0")
        packages += 1
    old = b"\x06\x06AI-HUB\0"
    # Both UTF-16 and UTF-8 lengths are one byte for this ASCII name.
    # Keep the pool's original offsets and pad after the terminator.
    name = NAME.encode("ascii")
    new = bytes([len(name), len(name)]) + name + b"\0"
    require(packages == 1 and out.count(old) == 1 and len(new) <= len(old), "Unexpected Android label")
    return bytes(out.replace(old, new.ljust(len(old), b"\0")))


def make_variant(base, bundle, destination, build, icon_files, update_dex=None, primary_dex=None):
    from icons import apply_icons, OLD_FOREGROUNDS, REMOVED_DRAWABLES
    require(file_digest(base) == BASE_DIGEST, "Unknown base APK. This patch supports only AI-HUB 0.5.183 build 603.")
    require(bundle[:12] == bytes.fromhex("c61fbc03c103191f63000000"), "Expected a Hermes v99 bundle")
    require(struct.unpack_from("<I", bundle, 32)[0] == len(bundle), "Incorrect Hermes file length")
    require(hashlib.sha1(bundle[:-20]).digest() == bundle[-20:], "Hermes bundle footer mismatch")
    with zipfile.ZipFile(base) as original:
        require(digest(original.read(BUNDLE)) == BUNDLE_DIGEST, "Unexpected embedded bundle")
        metadata = json.loads(original.read(METADATA))
        require(metadata["packageId"] == BASE_PACKAGE and metadata["nativeBuild"] == BASE_BUILD,
                "Unexpected embedded build identity")
        metadata.update(packageId=PACKAGE, versionName=version_name(build), nativeBuild=build,
                        embeddedJsBuild=build, embeddedJsSha256=digest(bundle))
        changes = {
            MANIFEST: client_manifest(original.read(MANIFEST), build),
            RESOURCES: apply_icons(client_resources(original.read(RESOURCES))),
            BUNDLE: bundle,
            METADATA: (json.dumps(metadata, ensure_ascii=False, separators=(",", ":")) + "\n").encode(),
            **icon_files,
        }
        if primary_dex is not None:
            changes["classes.dex"] = primary_dex
        if update_dex:
            import updates
            require(updates.DEX not in original.namelist(), "Unexpected DEX slot")
            changes[MANIFEST] = updates.manifest(changes[MANIFEST])
            icon_files = {**icon_files, updates.DEX: update_dex}
        # The original APK has case-sensitive resource names. Extraction to a
        # Windows directory would merge 14 pairs. Operate on ZIP entries only.
        hashes = {}
        with zipfile.ZipFile(destination, "x") as target:
            for entry in original.infolist():
                name = entry.filename
                if SIGNATURE.fullmatch(name) or name in OLD_FOREGROUNDS or name in REMOVED_DRAWABLES:
                    continue
                require(name not in hashes, "Duplicate entry in base APK")
                data = changes[name] if name in changes else original.read(entry)
                hashes[name] = digest(data)
                new = zipfile.ZipInfo(name, entry.date_time)
                new.compress_type = entry.compress_type
                new.create_system = entry.create_system
                new.external_attr = entry.external_attr
                target.writestr(new, data, compresslevel=6)
            for name, data in icon_files.items():
                if name not in hashes:
                    item = zipfile.ZipInfo(name)
                    item.compress_type = zipfile.ZIP_DEFLATED
                    target.writestr(item, data, compresslevel=6)
                    hashes[name] = digest(data)
    return hashes


def verify_payload(path, hashes):
    with zipfile.ZipFile(path) as apk:
        names = apk.namelist()
        require(len(names) == len(hashes) and set(names) == hashes.keys(), "Signed APK inventory changed")
        require(apk.getinfo(RESOURCES).compress_type == zipfile.ZIP_STORED, "ARSC must be stored")
        for entry in apk.infolist():
            require(digest(apk.read(entry)) == hashes[entry.filename], "Signed APK payload changed")
        return len(names) - len({name.casefold() for name in names})
