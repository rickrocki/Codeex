"""Compile Pilot from Android sources and an independently generated JS bundle."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parent
MAIN = ROOT / "app/src/main"
BUILD = ROOT / "app/build"
TOOLS = ROOT / "tools"
PILOT = ROOT.parent / "src"
MONITOR_STUB = ROOT.parent / "packaging/stubs/TaskKeepAliveService.java"
BUNDLE = "assets/index.android.bundle"
META = "assets/dsh-build.json"
PACKAGE = "app.codeex.mobile"
APKTOOL_SHA256 = "dbf930b076c6b9be08d57c449cacefc3bdd6b71ebd59b3066fc0e1f5b14f9423"
JAVA_OPTS = ["-Dfile.encoding=UTF-8", "-Duser.language=en"]
SMALI = ("smali", "smali_classes2", "smali_classes3")
FEATURES = ("updates", "live", "transfer")
DEFAULT_BUILD = 631


def require(ok, message):
    if not ok:
        raise ValueError(message)


def version_name(code):
    require(type(code) is int and 604 <= code < 2100000000, "Invalid Android version code")
    if code >= 623:
        return f"v2.{code-623}"
    if code >= 612:
        return f"v1.{code-612}"
    return f"0.5.183-codeex.{code-603}"


def run(*args, cwd=ROOT, capture=False):
    result = subprocess.run([str(a) for a in args], check=True, cwd=cwd,
                            stdout=subprocess.PIPE if capture else None)
    if capture:
        return result.stdout.decode("utf-8", "replace")


def digest(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def compile_js(code, test_x86=False):
    """Compile from the same build number used for AndroidManifest and BuildConfig."""
    info = {"code": code, "version": version_name(code)}
    (PILOT / "build-info.json").write_text(json.dumps(info) + "\n", encoding="utf-8")
    run("node", "scripts/build.cjs", *(["--test-x86"] if test_x86 else []), cwd=ROOT.parent)
    report = json.loads((BUILD / "js/bundle.json").read_text(encoding="utf-8"))
    require(report["identity"] == info and report["testX86"] is test_x86 and
            report["bundle"] == digest(MAIN / BUNDLE), "Stale JS bundle")
    return report


def java_tool(name):
    filename = name + (".exe" if os.name == "nt" else "")
    if os.getenv("JAVA_HOME"):
        path = Path(os.environ["JAVA_HOME"]) / "bin" / filename
        if path.is_file():
            return path
    if not shutil.which(name):
        raise RuntimeError("JDK 17+ is required: missing " + name)
    return name


def find_sdk(build_tools=None, android_jar=None):
    exe = ".exe" if os.name == "nt" else ""
    sdk = os.getenv("ANDROID_HOME") or os.getenv("ANDROID_SDK_ROOT")
    home = Path(sdk) if sdk else Path(os.getenv("LOCALAPPDATA", str(Path.home()))) / "Android/Sdk"
    bt = Path(build_tools or home / "build-tools/37.0.0").resolve()
    for name in ("lib/apksigner.jar", "lib/d8.jar", "zipalign"+exe, "aapt2"+exe):
        require((bt/name).is_file(), f"Missing build tool {bt/name}")
    if android_jar:
        return bt, Path(android_jar).resolve(strict=True)
    for folder in dict.fromkeys((home, bt.parent.parent)):
        for api in range(37, 32, -1):
            jar = folder / f"platforms/android-{api}/android.jar"
            if jar.is_file():
                return bt, jar.resolve()
    raise RuntimeError("Install Android SDK Platform 33 through 37, or pass --android-jar")


def compile_java(tmp, bt, sdkjar, service):
    """D8 combines the freshly assembled monitor and Java, excluding the compile-only stubs."""
    stubs, classes, dex = (tmp / name for name in ("stubs", "classes", "dex"))
    for folder in (classes, stubs, dex):
        folder.mkdir()
    javac = [java_tool("javac"), "-encoding", "UTF-8", "--release", "11", "-proc:none", "-g:none"]
    run(*javac, "-cp", sdkjar, "-d", stubs, *sorted((TOOLS / "stubs").rglob("*.java")), MONITOR_STUB)
    sources = sorted((MAIN / "java").rglob("*.java"))
    for feature in FEATURES:
        files = sorted((PILOT / feature).glob("*.java"))
        require(files, f"Missing Pilot Java sources for {feature}")
        sources.extend(files)
    run(*javac, "-cp", os.pathsep.join([str(sdkjar), str(stubs)]), "-d", classes, *sources)
    # Use a class-file archive so Windows process arguments stay short even in a deep checkout.
    jar = tmp / "components.jar"
    with zipfile.ZipFile(jar, "x") as entries:
        for path in sorted(classes.rglob("*.class")):
            entries.write(path, path.relative_to(classes).as_posix())
    run(java_tool("java"), *JAVA_OPTS, "-cp", bt / "lib/d8.jar", "com.android.tools.r8.D8",
        "--release", "--min-api", "24", "--lib", sdkjar, "--classpath", stubs, "--output", dex,
        service, jar)
    require([f.name for f in dex.glob("*.dex")] == ["classes.dex"], "Pilot components exceed one DEX")
    return dex / "classes.dex"


def fingerprint(bt, sdkjar, code):
    # Reuse a local host only while all Android inputs and the selected SDK remain unchanged.
    h = hashlib.sha256()
    h.update(f"{code}:{digest(Path(__file__))}".encode())
    def add(path):
        stat = path.stat()
        h.update(str((str(path), stat.st_size, stat.st_mtime_ns)).encode())
    for file in [sdkjar, bt/"lib/d8.jar", MAIN/"AndroidManifest.xml", MAIN/"apktool.yml", MONITOR_STUB]:
        add(file)
    for folder in [TOOLS, *(MAIN / k for k in ("java", *SMALI, "res", "jniLibs", "resources", "assets")),
                   *(PILOT / k for k in FEATURES)]:
        for parent, dirs, files in os.walk(folder):
            dirs.sort()
            for name in sorted(files):
                path = Path(parent, name)
                if path not in (MAIN/BUNDLE, MAIN/META):
                    add(path)
    return h.hexdigest()


def packed_entries(archive, folder, prefix=""):
    for path in sorted(folder.rglob("*")):
        if not path.is_file():
            continue
        name = prefix + path.relative_to(folder).as_posix()
        if name in (BUNDLE, META, "classes3.dex"):
            continue
        mode = zipfile.ZIP_STORED if path.suffix.lower() in (".png",".jpg",".gif",".tflite",".arsc") else zipfile.ZIP_DEFLATED
        archive.write(path, name, compress_type=mode)


def stage_android(source, code):
    source.mkdir()
    shutil.copyfile(MAIN / "AndroidManifest.xml", source / "AndroidManifest.xml")
    for tree in ("res", *SMALI):
        shutil.copytree(MAIN/tree, source/tree)
    metadata = (MAIN / "apktool.yml").read_text("utf-8")
    config = source / "smali/com/dsh/mobile/BuildConfig.smali"
    body = config.read_text("utf-8")
    for key, value, descriptor, literal in (
            ("versionCode", code, "VERSION_CODE:I", hex(code)),
            ("versionName", version_name(code), "VERSION_NAME:Ljava/lang/String;", json.dumps(version_name(code)))):
        metadata, n = re.subn(fr"^  {key}: [^\n]+$", f"  {key}: {value}", metadata, flags=re.M)
        body, m = re.subn(fr"^\.field public static final {descriptor} = [^\n]+$",
                          f".field public static final {descriptor} = {literal}", body, flags=re.M)
        require(n == m == 1, "Missing version in host source: " + key)
    (source/"apktool.yml").write_text(metadata, encoding="utf-8", newline="\n")
    config.write_text(body, encoding="utf-8", newline="\n")


def build_host(cache, bt, sdkjar, code, force):
    apktool = TOOLS / "apktool.jar"
    require(digest(apktool) == APKTOOL_SHA256, "Expected Apktool 3.0.3")
    stamp = fingerprint(bt, sdkjar, code)
    meta = cache.with_suffix(".json")
    if not force and cache.is_file() and meta.is_file():
        previous = json.loads(meta.read_text(encoding="utf-8"))
        if previous.get("stamp") == stamp and digest(cache) == previous.get("digest"):
            print("Using locally compiled Pilot host.", flush=True)
            return
    print("Compiling Pilot Java, smali and Android resources...", flush=True)
    cache.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=cache.parent, prefix="host-") as d:
        tmp = Path(d)
        source = tmp / "src"
        stage_android(source, code)
        run(java_tool("java"), *JAVA_OPTS, "-Xmx2500m", "-jar", apktool, "b", "-p",
            "app/build/framework", "-j", "6", "--no-apk", source.relative_to(ROOT))
        compiled = source / "build/apk"
        dex3 = compile_java(tmp, bt, sdkjar, compiled/"classes3.dex")
        out = tmp / "native.zip"
        with zipfile.ZipFile(out, "x", compression=zipfile.ZIP_DEFLATED, compresslevel=5) as z:
            packed_entries(z, compiled)
            z.write(dex3, "classes3.dex")
            packed_entries(z, MAIN / "jniLibs", "lib/")
            packed_entries(z, MAIN / "resources")
            packed_entries(z, MAIN / "assets", "assets/")
            for item in ("AndroidManifest.xml","resources.arsc","classes.dex","classes2.dex","classes3.dex",
                         "lib/arm64-v8a/libhermesvm.so", "lib/arm64-v8a/libreactnative.so"):
                z.getinfo(item)
            require(len(z.namelist()) == len(set(z.namelist())), "Duplicate host archive path")
        require(fingerprint(bt, sdkjar, code) == stamp, "Host sources changed during compilation")
        out.replace(cache)
        meta.write_text(json.dumps(dict(stamp=stamp,digest=digest(cache))),encoding="utf-8")


def test_key():
    folder = Path(os.getenv("PILOT_DEBUG_HOME", ROOT / ".local"))
    folder.mkdir(parents=True, exist_ok=True)
    key = folder.resolve() / "pilot-standalone-debug.p12"
    if not key.exists():
        run(java_tool("keytool"), "-genkeypair","-keystore",key,"-storetype","PKCS12",
            "-storepass","android","-keypass","android","-alias","androiddebugkey",
            "-keyalg","RSA","-keysize","2048","-validity","3650","-dname","CN=Android Debug,O=Android,C=US")
    return key


def verify(path, bt, bundle, code, unsigned):
    exe = ".exe" if os.name == "nt" else ""
    aapt = bt / ("aapt2" + exe)
    run(bt/("zipalign"+exe), "-c", "-P", "16", "4", path.name, cwd=path.parent)
    cert = None
    if not unsigned:
        result = run(java_tool("java"), *JAVA_OPTS, "-jar", bt/"lib/apksigner.jar",
                     "verify","--verbose","--print-certs",path, capture=True)
        match = re.search(r"(?:Signer #1|V3\.0 Signer:) certificate SHA-256 digest: ([0-9a-fA-F]{64})", result)
        require(match and "Number of signers: 1" in result and
                all(re.search(rf"Verified using v{i} scheme .*: true", result) for i in (2,3)),
                "Expected a v2/v3 signature")
        cert = match[1].lower()
    badging = run(aapt, "dump", "badging", path.name, cwd=path.parent, capture=True)
    for token in (f"package: name='{PACKAGE}' versionCode='{code}' versionName='{version_name(code)}'",
                  "application-label:'Pilot'", "launchable-activity: name='com.dsh.mobile.MainActivity'",
                  "minSdkVersion:'24'", "targetSdkVersion:'37'", "native-code: 'arm64-v8a'"):
        require(token in badging, "Missing app identity: " + token)
    tree = run(aapt,"dump","xmltree",path.name,"--file","AndroidManifest.xml",cwd=path.parent,capture=True)
    for forbidden in ("android.permission.RECORD_AUDIO", "android.hardware.microphone",
                      "com.dsh.mobile.ExtensionActivity", PACKAGE + ".extension"):
        require(forbidden not in tree, "Retired manifest entry: " + forbidden)
    for token in ("app.codeex.mobile.UPDATES", "app.codeex.mobile.update-files", "app.codeex.mobile.transfer",
                  "UpdatesActivity", "UpdateJob", "UpdateProvider", "TransferProvider", "TransferActivity",
                  "TaskKeepAliveService", "app.codeex.mobile.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION"):
        require(token in tree, "Missing Pilot component: " + token)
    with zipfile.ZipFile(path) as z:
        metadata = json.loads(z.read(META))
        sha = digest(bundle)
        require(metadata["packageId"] == PACKAGE and metadata["nativeBuild"] == metadata["embeddedJsBuild"] == code
                and metadata["versionName"] == version_name(code) and metadata["embeddedJsSha256"] == sha,
                "Embedded identity mismatch")
        with z.open(BUNDLE) as f:
            require(hashlib.file_digest(f,"sha256").hexdigest()==sha, "Bundle mismatch")
        dex = z.read("classes3.dex")
        for marker in (b"UpdatesActivity;",b"UpdateJob;",b"UpdateProvider;",b"TransferProvider;", b"TransferActivity;",
                       b"QuestionIsland;",b"LiveTasks;", b"FrostedDialogs;", b"DrawerFrost;", b"buildForegroundNotification",
                       b"setShortCriticalText",b"rickrocki/Codeex-Updates"):
            require(marker in dex, "Missing feature in classes3.dex: "+marker.decode())
        require("相册/Pilot/".encode() in z.read("classes.dex"), "Missing Pilot album path")
        count = len(z.namelist())
        require(count == len(set(z.namelist())), "Duplicate APK paths")
        require(z.getinfo("resources.arsc").compress_type==zipfile.ZIP_STORED, "Compressed resource table")
        if unsigned:
            with path.open("rb") as stream:
                stream.seek(z.start_dir - 16)
                require(stream.read(16) != b"APK Sig Block 42", "Signature block in unsigned APK")
            require(not any(re.fullmatch(r"META-INF/(MANIFEST\.MF|[^/]+\.(SF|RSA|DSA|EC))", n, re.I)
                            for n in z.namelist()), "Unexpected JAR signature")
    return {"name":"Pilot","packageId":PACKAGE,"versionName":version_name(code),"versionCode":code,
            "minSdk":24,"targetSdk":37,"abi":"arm64-v8a","launchActivity":"com.dsh.mobile.MainActivity",
            "bundleSha256":sha,"apkSha256":digest(path),"certificateSha256":cert,
            "signed":[] if unsigned else ["v2","v3"],"testCertificate":not unsigned,"zipAligned":True,
            "payloadEntries":count,"updates":{"channel":"github-releases","dexSha256":hashlib.sha256(dex).hexdigest()}}


def build(bundle, output, force=False, *, build=DEFAULT_BUILD, unsigned=False, build_tools=None, android_jar=None,
          sign_release=None):
    require(not (unsigned and sign_release), "Unsigned builds cannot take signing options")
    bundle, output = Path(bundle).resolve(), Path(output).resolve()
    name = version_name(build)
    require(bundle.is_file() and bundle.stat().st_size, "Build the JS bundle first")
    require(output.suffix.lower()==".apk" and bundle != output,"Expected an .apk output path")
    bt, sdkjar = find_sdk(build_tools, android_jar)
    host = BUILD / f"intermediates/native-{build}.zip"
    build_host(host, bt, sdkjar, build, force)
    output.parent.mkdir(parents=True, exist_ok=True)
    metadata = json.loads((MAIN/META).read_text(encoding="utf-8"))
    metadata.update(packageId=PACKAGE, versionName=name, nativeBuild=build, embeddedJsBuild=build,
                    embeddedJsSha256=digest(bundle))
    with tempfile.TemporaryDirectory(dir=output.parent, prefix="pilot-") as d:
        tmp = Path(d)
        raw, aligned, signed = (tmp/n for n in ("compiled.apk","aligned.apk","signed.apk"))
        shutil.copyfile(host, raw)
        with zipfile.ZipFile(raw,"a",compression=zipfile.ZIP_DEFLATED,compresslevel=3) as z:
            z.write(bundle,BUNDLE)
            z.writestr(META,json.dumps(metadata,separators=(",",":"))+"\n")
        run(bt/("zipalign.exe" if os.name=="nt" else "zipalign"), "-P","16","4",raw.name,aligned.name,cwd=tmp)
        final = aligned
        if sign_release:
            sign_release(aligned, signed, bt / "lib/apksigner.jar")
            final = signed
        elif not unsigned:
            run(java_tool("java"), *JAVA_OPTS, "-jar", bt/"lib/apksigner.jar","sign","--ks",test_key(),
                "--ks-key-alias","androiddebugkey","--ks-pass","pass:android","--key-pass","pass:android",
                "--v1-signing-enabled","false","--v2-signing-enabled","true",
                "--v3-signing-enabled","true","--v4-signing-enabled","false","--out",signed,aligned)
            final = signed
        report=verify(final,bt,bundle,build,unsigned)
        report["testCertificate"] = not unsigned and not sign_release
        from check import check
        check(final, bundle)
        final.replace(output)
    print("Pilot",name,"unsigned" if unsigned else "release" if sign_release else "debug",output)
    return report


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--bundle-only",action="store_true")
    parser.add_argument("--test-x86",action="store_true")
    parser.add_argument("--build",type=int,default=DEFAULT_BUILD)
    parser.add_argument("--unsigned",action="store_true")
    parser.add_argument("--build-tools",type=Path)
    parser.add_argument("--android-jar",type=Path)
    parser.add_argument("--output",type=Path)
    parser.add_argument("--report",type=Path)
    parser.add_argument("--rebuild-native",action="store_true")
    opts = parser.parse_args()
    output = opts.output or BUILD/("outputs/apk/unsigned/app-unsigned.apk" if opts.unsigned else "outputs/apk/debug/app-debug.apk")
    require(not (opts.test_x86 and opts.unsigned), "Emulator builds are for local testing only")
    ui = compile_js(opts.build, opts.test_x86)
    if opts.bundle_only:
        return
    if opts.report:
        require(opts.report.suffix == ".json","Choose a JSON report path")
    result=build(MAIN/BUNDLE,output,opts.rebuild_native,build=opts.build,unsigned=opts.unsigned,
                 build_tools=opts.build_tools,android_jar=opts.android_jar)
    result["ui"] = ui
    if opts.report:
        opts.report.parent.mkdir(exist_ok=True,parents=True)
        opts.report.write_text(json.dumps(result,indent=2)+"\n", encoding="utf-8")


if __name__ == "__main__":
    try:
        main()
    except (OSError, RuntimeError, ValueError, subprocess.CalledProcessError, zipfile.BadZipFile) as e:
        sys.exit("Android build failed: "+str(e))
