#!/usr/bin/env python3
"""Build a Pilot APK from the checked out Android project."""
import argparse
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parent
sys.path[:0] = [str(ROOT / "android"), str(ROOT / "packaging")]
import build
import signing


def arguments(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--build", type=int, default=build.DEFAULT_BUILD)
    parser.add_argument("--build-tools", type=Path)
    parser.add_argument("--android-jar", type=Path)
    parser.add_argument("--fetch-tools", action="store_true", help="Install locked npm tools and locate the SDK")
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--init-key", action="store_true")
    group.add_argument("--keystore", type=Path)
    group.add_argument("--test-key", action="store_true")
    group.add_argument("--unsigned", action="store_true")
    parser.add_argument("--alias", default="codeex")
    parser.add_argument("--verify-ui-only", action="store_true")
    opts = parser.parse_args(argv)
    opts.output = opts.output.resolve()
    opts.report = opts.output.with_suffix(".json")
    build.require(opts.output.suffix.lower() == ".apk" and not opts.output.exists() and not opts.report.exists(),
                  "Choose a new APK output path")
    build.require(opts.keystore or opts.alias == "codeex", "A custom alias requires --keystore")
    build.version_name(opts.build)
    return opts


def main():
    opts = arguments()
    if opts.fetch_tools:
        npm = "npm.cmd" if os.name == "nt" else "npm"
        build.run(npm, "ci", "--ignore-scripts", "--no-audit", "--no-fund", cwd=ROOT)
    ui = build.compile_js(opts.build)
    if opts.verify_ui_only:
        return
    aapt, _, _ = signing.tools_dir(opts.build_tools, opts.fetch_tools)
    opts.output.parent.mkdir(parents=True, exist_ok=True)
    release = not opts.unsigned and not opts.test_key

    def sign(source, target, signer):
        signing.sign(opts, source, target, signer)

    with tempfile.TemporaryDirectory(prefix="pilot-", dir=opts.output.parent) as folder:
        apk = Path(folder) / "verified.apk"
        result = build.build(build.MAIN / build.BUNDLE, apk, build=opts.build, unsigned=opts.unsigned,
                             build_tools=aapt.parent, android_jar=opts.android_jar,
                             sign_release=sign if release else None)
        build.require(result["bundleSha256"] == ui["bundle"], "Unexpected JS payload")
        if release and not opts.keystore:
            signing.verify_pin(result["certificateSha256"])
        result["ui"] = ui
        with apk.open("rb") as src, opts.output.open("xb") as dest:
            shutil.copyfileobj(src, dest)
        build.require(build.digest(opts.output) == result["apkSha256"], "Output copy failed hash verification")
        with opts.report.open("x", encoding="utf-8") as f:
            json.dump(result, f, indent=2)
            f.write("\n")
    print(f"Pilot {result['versionName']} · {opts.output.name} · SHA-256 {result['apkSha256']}")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, RuntimeError, subprocess.SubprocessError, zipfile.BadZipFile) as err:
        sys.exit(f"Pilot build failed: {err}")
