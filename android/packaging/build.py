#!/usr/bin/env python3
"""Build and verify a locally signed Codeex Android package."""

import argparse
import ctypes
import hashlib
import json
import os
import re
import secrets
import shutil
import subprocess
import sys
import tempfile
import urllib.request
import zipfile
import zlib
from pathlib import Path

sys.dont_write_bytecode = True
import variant as v
import icons

SDK_URL = "https://dl.google.com/android/repository/build-tools_r37_windows.zip"
SDK_SHA256 = "68075aa319ed8a01cf1a565ed1e61a3c1a801dd49191c35851248dc293c33b1a"
SDK_VERSION = "37.0.0"
EXE = ".exe" if os.name == "nt" else ""
ALIAS = "codeex"
PASS_VAR = "CODEEX_SIGNING_PASSWORD"
SIGNING_DIR = Path(os.environ.get("LOCALAPPDATA", Path.home() / ".local" / "share")) / "Codeex" / "signing"
BUILD_TOOLS = SIGNING_DIR.parent / "build-tools" / SDK_VERSION


def run(*args, password=None):
    env = os.environ.copy()
    if password is not None:
        env[PASS_VAR] = password
    else:
        env.pop(PASS_VAR, None)
    result = subprocess.run(
        [str(item) for item in args], cwd=None, stdin=subprocess.DEVNULL, capture_output=True,
        encoding="utf-8", errors="replace", timeout=150, env=env,
    )
    if result.returncode != 0:
        name = Path(args[0]).stem
        if password is not None:
            raise RuntimeError(f"{name} could not complete signing. Check the signing directory and JDK.")
        raise RuntimeError(f"{name} exited with code {result.returncode}: {(result.stderr or result.stdout)[-500:]}")
    return result.stdout


def java_tool(name):
    folder = os.environ.get("JAVA_HOME")
    binary = Path(folder) / "bin" / (name + EXE) if folder else None
    if binary is not None and binary.is_file():
        return str(binary)
    found = shutil.which(name)
    v.require(found, f"Missing {name}. Install a JDK and set JAVA_HOME.")
    return found


def tools_dir(path, fetch):
    if path is not None:
        directory = path.resolve()
    elif os.environ.get("CODEEX_BUILD_TOOLS"):
        directory = Path(os.environ["CODEEX_BUILD_TOOLS"]).resolve()
    else:
        directory = BUILD_TOOLS
        for env in ("ANDROID_SDK_ROOT", "ANDROID_HOME"):
            if os.environ.get(env):
                sdk = Path(os.environ[env]) / "build-tools" / SDK_VERSION
                if sdk.is_dir():
                    directory = sdk
                    break
    if fetch and not directory.is_dir():
        v.require(os.name == "nt" and directory == BUILD_TOOLS, "Automatic SDK setup targets the Codeex Windows cache only")
        directory.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory(prefix="sdk-", dir=directory.parent) as root:
            archive = Path(root) / "tools.zip"
            with urllib.request.urlopen(SDK_URL, timeout=150) as source, archive.open("xb") as f:
                shutil.copyfileobj(source, f)
            v.require(v.file_digest(archive) == SDK_SHA256, "Build Tools checksum mismatch")
            with zipfile.ZipFile(archive) as sdk:
                for filename in ["aapt2.exe", "zipalign.exe", "libwinpthread-1.dll", "lib/apksigner.jar", "lib/d8.jar", "NOTICE.txt",
                                 "source.properties"]:
                    sdk.extract("android-37.0/" + filename, root)
            (Path(root) / "android-37.0").rename(directory)
    tools = (directory / ("aapt2" + EXE), directory / ("zipalign" + EXE), directory / "lib" / "apksigner.jar")
    v.require(all(p.is_file() for p in tools), "Supply --build-tools <SDK build-tools directory> or --fetch-tools on Windows")
    return tools


def dpapi(data, protect):
    """Bind the generated local signing password to the current Windows account."""
    from ctypes import wintypes

    class Blob(ctypes.Structure):
        _fields_ = [("length", wintypes.DWORD), ("data", ctypes.c_void_p)]

    raw = ctypes.create_string_buffer(data)
    src = Blob(len(data), ctypes.addressof(raw))
    dst = Blob()
    api = ctypes.WinDLL("crypt32", use_last_error=True)
    operation = api.CryptProtectData if protect else api.CryptUnprotectData
    operation.argtypes = [ctypes.POINTER(Blob), ctypes.c_void_p, ctypes.c_void_p, ctypes.c_void_p,
                          ctypes.c_void_p, wintypes.DWORD, ctypes.POINTER(Blob)]
    operation.restype = wintypes.BOOL
    if not operation(ctypes.byref(src), None, None, None, None, 1, ctypes.byref(dst)):
        raise ctypes.WinError(ctypes.get_last_error())
    try:
        return ctypes.string_at(dst.data, dst.length)
    finally:
        ctypes.memset(dst.data, 0, dst.length)
        free = ctypes.WinDLL("kernel32").LocalFree
        free.argtypes = [ctypes.c_void_p]
        free.restype = ctypes.c_void_p
        free(dst.data)


def generate_key(path, password):
    v.require(not path.exists(), "Refusing to overwrite a signing key")
    run(java_tool("keytool"), "-genkeypair", "-alias", ALIAS, "-keyalg", "RSA", "-keysize", "3072",
        "-validity", "10000", "-dname", "CN=Codeex Local", "-storetype", "PKCS12", "-keystore", path,
        "-storepass:env", PASS_VAR, "-noprompt", password=password)


def signing_key(options, work):
    if options.keystore:
        password = os.environ.get(PASS_VAR)
        v.require(options.keystore.is_file() and password, "Provide an existing keystore and CODEEX_SIGNING_PASSWORD")
        return options.keystore.resolve(), password
    if options.test_key:
        path = work / "test.p12"
        password = secrets.token_urlsafe(42)
        generate_key(path, password)
        return path, password
    v.require(os.name == "nt", "Use --keystore on this operating system")
    directory = SIGNING_DIR
    path = directory / "codeex.p12"
    context = directory / "password.dpapi"
    if not directory.exists():
        v.require(options.init_key, "No local signing key. Restore the original key or use --init-key on the first build.")
        directory.parent.mkdir(exist_ok=True, parents=True)
        with tempfile.TemporaryDirectory(prefix=".new-key-", dir=directory.parent) as root:
            new = Path(root) / "signing"
            new.mkdir()
            password = secrets.token_urlsafe(42)
            (new / context.name).write_bytes(dpapi(password.encode(), True))
            generate_key(new / path.name, password)
            new.rename(directory)
    v.require(path.is_file() and context.is_file(), "Incomplete signing folder. Restore it before building.")
    return path, dpapi(context.read_bytes(), False).decode()


def verify_apk(path, tools, hashes, build, *, unsigned=False):
    aapt, align, signer = tools
    run(align, "-c", "-P", "16", "4", path)
    fingerprint = None
    if not unsigned:
        signature = run(java_tool("java"), "-jar", signer, "verify", "--verbose", "--print-certs", path)
        v.require(all(re.search(fr"Verified using v{i} scheme .*: true", signature) for i in (2, 3)),
                  "Expected APK v2 and v3 signatures")
        certificate = re.search(r"(?:Signer #1|V3\.0 Signer:) certificate SHA-256 digest: ([0-9a-fA-F]{64})", signature)
        v.require(certificate and "Number of signers: 1" in signature, "Unexpected APK certificate")
        fingerprint = certificate[1].lower()
    report = run(aapt, "dump", "badging", path)
    for marker in (f"package: name='{v.PACKAGE}' versionCode='{build}' versionName='{v.version_name(build)}'",
                   f"application-label:'{v.NAME}'", f"launchable-activity: name='{v.BASE_PACKAGE}.MainActivity'",
                   "minSdkVersion:'24'", "targetSdkVersion:'37'", "native-code: 'arm64-v8a'"):
        v.require(marker in report, f"Badging check failed: {marker}")
    tree = run(aapt, "dump", "xmltree", "--file", v.MANIFEST, path)
    for removed in ("android.permission.RECORD_AUDIO", "android.hardware.microphone",
                    v.BASE_PACKAGE + ".ExtensionActivity", v.PACKAGE + ".extension"):
        v.require(f'"{removed}"' not in tree, f"Retired component present: {removed}")
    for suffix in v.SUFFIXES:
        if suffix == ".extension":
            continue  # Task affinity belonged to ExtensionActivity.
        v.require(f'"{v.PACKAGE + suffix}"' in tree and f'"{v.BASE_PACKAGE + suffix}"' not in tree,
                  f"Application identity check failed: {suffix}")
    collisions = v.verify_payload(path, hashes)
    v.require(collisions == 14, "Case-sensitive resources missing")
    icons.verify_icons(run, aapt, path)
    return {
        "name": v.NAME, "packageId": v.PACKAGE, "versionName": v.version_name(build), "versionCode": build,
        "minSdk": 24, "targetSdk": 37, "abi": "arm64-v8a", "launchActivity": v.BASE_PACKAGE + ".MainActivity",
        "baseSha256": v.BASE_DIGEST, "bundleSha256": hashes[v.BUNDLE], "apkSha256": v.file_digest(path),
        "certificateSha256": fingerprint, "signed": [] if unsigned else ["v2", "v3"], "zipAligned": True,
        "launcherIcons": {"normalAndRoundDensities": 5, "adaptive": True, "monochrome": True},
        "brandingIcons": {"dayAndNightSplashDensities": 5, "notificationDensities": 5, "inAppLogos": 2},
        "payloadEntries": len(hashes), "caseSensitiveEntriesPreserved": collisions,
    }


def album_dex(base, aapt, work):
    """Rename only the three ImageSaveModule literals from the pinned 603 base."""
    with zipfile.ZipFile(base) as source:
        code = bytearray(source.read("classes.dex"))
    labels = (b"AI-HUB", b"/AI-HUB", "相册/AI-HUB/".encode())
    v.require(code.startswith(b"dex\n037\0") and code.count(labels[0]) == len(labels)
              and all(code.count(bytes([len(x.decode())]) + x + b"\0") == 1 for x in labels),
              "Unexpected native image album strings")
    # Encode the short string_data_item lengths in UTF-16 units. Keep the
    # input offsets stable until D8 re-serializes and sorts the string pool.
    brand = v.NAME.encode("ascii")
    v.require(0 < len(brand) <= len(labels[0]), "Image album name exceeds the original slot")
    for label in labels:
        old = bytes([len(label.decode())]) + label + b"\0"
        renamed = label.replace(labels[0], brand)
        new = bytes([len(renamed.decode())]) + renamed + b"\0"
        code = code.replace(old, new.ljust(len(old), b"\0"))
    code[12:32] = hashlib.sha1(code[32:]).digest()
    code[8:12] = zlib.adler32(code[12:]).to_bytes(4, "little")
    src = work / "album.dex"
    src.write_bytes(code)
    dest = work / "album"
    dest.mkdir()
    d8 = aapt.parent / "lib/d8.jar"
    v.require(d8.is_file(), "Missing Android Build Tools lib/d8.jar")
    run(java_tool("java"), "-cp", d8, "com.android.tools.r8.D8", "--release", "--min-api", "24",
        "--no-desugaring", "--output", dest, src)
    result = (dest / "classes.dex").read_bytes()
    v.require(result[96:100] == code[96:100] and len(list(dest.glob("*.dex"))) == 1
              and labels[0] not in result and all(x.replace(labels[0], brand) in result for x in labels),
              "Image album rewrite failed")
    return result


def build(opts):
    no_sign = getattr(opts, "unsigned", False)
    v.require(not no_sign or not (opts.keystore or opts.test_key or opts.init_key),
              "Unsigned builds cannot take signing options")
    base = opts.base.resolve(strict=True)
    bundle = opts.bundle.resolve(strict=True)
    v.require(v.file_digest(base) == v.BASE_DIGEST, "Expected the original AI-HUB 0.5.183 build 603 APK.")
    output = opts.output.resolve()
    v.require(output.suffix.lower() == ".apk" and not output.exists(), "Choose a new APK output filename")
    if opts.report:
        v.require(opts.report.suffix == ".json" and not opts.report.exists(), "Choose a new JSON report filename")
    v.version_name(opts.build)
    tools = tools_dir(opts.build_tools, opts.fetch_tools)
    aapt, align, signer = tools
    run(java_tool("java"), "-jar", signer, "verify", base)
    data = bundle.read_bytes()
    v.require(opts.test_key or v.digest(data) != v.BUNDLE_DIGEST, "Compile the Codeex UI before packaging")
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="codeex-apk-") as folder:
        work = Path(folder)
        unsigned = work / "unsigned.apk"
        aligned = work / "aligned.apk"
        signed = work / "Codeex.apk"
        icon_files = icons.compile_icons(run, aapt, opts.android_jar, work)
        primary = album_dex(base, aapt, work) if opts.build > v.V1_BUILD else None
        update_dex = None
        if getattr(opts, "codeex_updates", False):
            import updates
            primary, update_dex = updates.compile_dex(run, java_tool, opts.android_jar, aapt, work, primary)
        hashes = v.make_variant(base, data, unsigned, opts.build, icon_files, update_dex, primary)
        run(align, "-P", "16", "4", unsigned, aligned)
        result = aligned
        if not no_sign:
            path, password = signing_key(opts, work)
            run(java_tool("java"), "-jar", signer, "sign", "--ks", path, "--ks-key-alias", opts.alias,
                "--ks-pass", "env:" + PASS_VAR, "--key-pass", "env:" + PASS_VAR,
                "--v1-signing-enabled", "false", "--v2-signing-enabled", "true", "--v3-signing-enabled", "true",
                "--v4-signing-enabled", "false", "--out", signed, aligned, password=password)
            result = signed
        report = verify_apk(result, tools, hashes, opts.build, unsigned=no_sign)
        if update_dex:
            tree = run(aapt, "dump", "xmltree", "--file", v.MANIFEST, result)
            for entry in ("UpdatesActivity", "UpdateProvider", "UpdateJob"):
                v.require(updates.NAMESPACE + entry in tree, "Missing update component")
            v.require(updates.ACTION in tree and updates.AUTHORITY in tree, "Missing settings route")
            report["updates"] = {"channel": "github-releases", "dexSha256": v.digest(update_dex)}
        report["testCertificate"] = opts.test_key
        if not no_sign and not opts.keystore and not opts.test_key:
            pin = SIGNING_DIR / "certificate.sha256"
            if pin.exists():
                v.require(pin.read_text(encoding="ascii").strip() == report["certificateSha256"],
                          "Unexpected Codeex release certificate. Restore the previous signing key.")
            else:
                with pin.open("x", encoding="ascii") as f:
                    f.write(report["certificateSha256"] + "\n")
        with result.open("rb") as src, output.open("xb") as dst:
            shutil.copyfileobj(src, dst)
        v.require(v.file_digest(output) == report["apkSha256"], "Output copy failed hash verification")
        if opts.report:
            opts.report.parent.mkdir(exist_ok=True, parents=True)
            with opts.report.open("x", encoding="utf-8") as f:
                json.dump(report, f, indent=2)
                f.write("\n")
        return report


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base", type=Path, required=True)
    parser.add_argument("--bundle", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--build", default=v.BASE_BUILD + 1, type=int)
    parser.add_argument("--report", type=Path)
    parser.add_argument("--build-tools", type=Path)
    parser.add_argument("--android-jar", type=Path, help="Android 33+ platform android.jar for compiling icon XML")
    parser.add_argument("--fetch-tools", action="store_true", help="Fetch pinned Windows SDK tools into the Codeex user cache")
    auth = parser.add_mutually_exclusive_group()
    auth.add_argument("--keystore", type=Path, help="Use an external keystore with CODEEX_SIGNING_PASSWORD")
    auth.add_argument("--init-key", action="store_true", help="Initialize the local signing folder only if absent")
    auth.add_argument("--test-key", action="store_true", help="Use a disposable signing key for a smoke build only")
    auth.add_argument("--unsigned", action="store_true", help="Only prepare an aligned unsigned build")
    parser.add_argument("--alias", default=ALIAS)
    opts = parser.parse_args()
    v.require(opts.alias == ALIAS or opts.keystore, "--alias applies only to an external keystore")
    print(json.dumps(build(opts), indent=2))


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, RuntimeError, subprocess.TimeoutExpired, zipfile.BadZipFile) as e:
        sys.exit(f"Build failed: {e}")
