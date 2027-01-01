"""Check the built Android package, source inputs and optional Gradle test reports.
Uses Python 3.10+ and the Android SDK build tools. Never connects to a device.
"""
import argparse
import os
from pathlib import Path
import re
import struct
import subprocess
import xml.etree.ElementTree as ET
import zipfile

ROOT = Path(__file__).resolve().parent
APP = ROOT / "app"
OLD_LIBS = re.compile(r"(hermes|reactnative|react_native|jsi(?:\.so|_render)|libjsc|libv8|yoga|libexpo|libfbjni)", re.I)
OLD_FILES = re.compile(r"\.(?:hbc|bundle|smali|js|jsx|mjs|cjs|ts|tsx)$", re.I)
OLD_TYPES = (b"Lcom/facebook/react/", b"Lcom/facebook/hermes/", b"Lcom/facebook/yoga/",
             b"Lexpo/modules/", b"Lorg/reactnative/", b"Lio/flutter/", b"Lorg/webkit/androidjsc/")


def require(condition, detail):
    if not condition:
        raise SystemExit(detail)


def inspect_source():
    sources = [f for f in (APP / "src").rglob("*") if f.is_file()]
    bad = [str(f.relative_to(ROOT)) for f in sources if OLD_FILES.search(f.name) or f.suffix in {".apk", ".dex"}]
    require(not bad, f"Unexpected application inputs {bad}")
    print("Source inputs verified", len(sources))


def dex_classes(data):
    require(data.startswith(b"dex\n"), "Expected standard DEX")
    u32 = lambda offset: struct.unpack_from("<I", data, offset)[0]
    strings = u32(60)
    types = u32(68)
    count = u32(96)
    offset = u32(100)
    for i in range(count):
        type_index = u32(offset + 32*i)
        string_index = u32(types + 4*type_index)
        pos = u32(strings + 4*string_index)
        while data[pos] & 0x80:
            pos += 1
        pos += 1
        yield data[pos:data.index(b"\0", pos)]


def inspect_apk(apk, build_tools, variant):
    require(apk.is_file(), f"Missing APK {apk}")
    with zipfile.ZipFile(apk) as z:
        names = z.namelist()
        require(z.testzip() is None, "APK CRC failure")
        bad = [n for n in names if OLD_FILES.search(n) or n.endswith(".so") and OLD_LIBS.search(n)]
        require(not bad, f"Unexpected packaged assets {bad}")
        dex = [n for n in names if re.fullmatch(r"classes\d*\.dex", n)]
        require(dex, "No DEX files")
        classes = {c for n in dex for c in dex_classes(z.read(n))}
        bad = [c for c in classes if c.startswith(OLD_TYPES)]
        require(not bad, f"Unexpected DEX classes {bad[:10]}")
        require(b"Lcom/dsh/mobile/MainActivity;" in classes, "Missing native entry point")
        libs = sorted({Path(n).name for n in names if n.endswith(".so")})
    win = os.name == "nt"
    aapt = build_tools / ("aapt.exe" if win else "aapt")
    signer = build_tools / ("apksigner.bat" if win else "apksigner")
    # Older Windows build tools interpret absolute Chinese paths using the system
    # code page. Run in the APK's directory and pass only its ASCII file name.
    out = subprocess.check_output([str(aapt.resolve()),"dump","badging",apk.name],cwd=apk.parent).decode("utf-8","replace")
    expected = "app.codeex.mobile" + (".nativepreview" if variant == "preview" else "")
    require(f"package: name='{expected}'" in out, f"Wrong application id for {variant}")
    require("application-debuggable" not in out, "The optimized build must not be debuggable")
    require("launchable-activity: name='com.dsh.mobile.MainActivity'" in out, "Missing launcher")
    if variant == "preview":
        subprocess.run([str(signer.resolve()),"verify","--verbose",apk.name],cwd=apk.parent,check=True)
    print(apk.name, out.splitlines()[0])
    print(f"{apk.stat().st_size} bytes, {len(dex)} DEX files, {len(classes)} classes, libraries {libs}")
    print("No React Native/Hermes runtime, application JS bundle or smali inputs found")


def inspect_tests(interop):
    suites = [ET.parse(f).getroot() for f in (APP / "build/test-results/testDebugUnitTest").glob("TEST-*.xml")]
    require(suites, "Run :app:testDebugUnitTest first")
    def total(key, rows=suites):
        return sum(int(row.get(key,"0")) for row in rows)
    require(total("failures") + total("errors") == 0, "Test suite failures")
    desktop = [s for s in suites if s.get("name","").endswith(".DesktopInteropTest")]
    if interop:
        require(total("tests",desktop)>0 and total("skipped")==0, "Desktop tests missing or skipped")
    print("JVM tests passed", total("tests")-total("skipped"), "skipped",total("skipped"),
          "desktop included",total("tests",desktop)-total("skipped",desktop))
    lint = APP/"build/reports/lint-results-debug.xml"
    require(lint.exists(),"Run :app:lintDebug first")
    issues=list(ET.parse(lint).iter("issue"))
    errors = [i for i in issues if i.get("severity") in ("Fatal","Error")]
    require(not errors, f"Lint errors {len(errors)}")
    print("Lint errors 0, warnings",sum(i.get("severity")=="Warning" for i in issues))


if __name__ == "__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--variant",choices=["preview","release","both"],default="preview")
    parser.add_argument("--reports",action="store_true")
    parser.add_argument("--interop",action="store_true")
    parser.add_argument("--build-tools",type=Path)
    args=parser.parse_args()
    sdk=os.getenv("ANDROID_HOME") or os.getenv("ANDROID_SDK_ROOT")
    require(args.build_tools or sdk, "Set ANDROID_HOME or pass --build-tools")
    tools = args.build_tools or (Path(sdk)/"build-tools"/"35.0.0")
    inspect_source()
    for target in (["preview","release"] if args.variant=="both" else [args.variant]):
        name = "app-preview.apk" if target=="preview" else "app-release-unsigned.apk"
        inspect_apk(APP/"build/outputs/apk"/target/name,tools,target)
    if args.reports or args.interop:
        inspect_tests(args.interop)
