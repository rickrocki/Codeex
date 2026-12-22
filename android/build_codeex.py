#!/usr/bin/env python3
"""Build the maintained Codeex APK without exporting the upstream client."""
import argparse
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile

sys.dont_write_bytecode = True
from client_ui import ROOT, base, build_bundle, RELEASE_BUILD
from codeex_hbc import Table, check
import build as packager

COMPILER_VERSION = "260318099.0.9"


def compiler(path, fetch):
    if path:
        return path.resolve(strict=True)
    folder = ROOT / "tools"
    if fetch:
        npm = shutil.which("npm.cmd") or shutil.which("npm")
        check(npm, "Install Node.js first or supply --hermesc")
        if not (folder / "node_modules/hermes-compiler").exists():
            subprocess.run([npm, "ci", "--ignore-scripts", "--no-fund", "--no-audit"],
                           cwd=folder, check=True)
    package = folder / "node_modules/hermes-compiler"
    check(package.is_dir(), "Specify --fetch-tools on first build or install tools with npm ci in android/tools")
    check(json.loads((package / "package.json").read_text())["version"] == COMPILER_VERSION, "Compiler version mismatch")
    platform = {"win32": "win64-bin", "darwin": "osx-bin", "linux": "linux64-bin"}[sys.platform]
    return (package / "hermesc" / platform / ("hermesc.exe" if os.name == "nt" else "hermesc")).resolve(strict=True)


def validate_code(hermesc, path, report):
    """Check every changed function with the official v99 disassembler."""
    data = Table(path.read_bytes())
    targets = set(report["components"]) | set(report["helpers"].values())
    verified = set()
    header = re.compile(rb"^(?:NCFunction|Function|Constructor)(?:<|\[)")
    instruction = re.compile(rb"^\[@ (\d+)\] (\w+)\s*(.*)")
    ix = -1
    offsets, jumps = set(), set()

    def finish(index):
        if index in targets:
            check(offsets and 0 in offsets and jumps.issubset(offsets),
                  f"Invalid branch target in {index}: {sorted(jumps - offsets)[:5]}")
            verified.add(index)
        jumps.clear()
        offsets.clear()

    with subprocess.Popen([hermesc, "-b", "-dump-bytecode", "-pretty=false", path],
                          stdout=subprocess.PIPE, stdin=subprocess.DEVNULL) as proc:
        try:
            for line in proc.stdout:
                if line.startswith(b"[@ ") and ix in targets:
                    item = instruction.match(line)
                    check(item, "Unexpected disassembly")
                    pc = int(item[1])
                    offsets.add(pc)
                    for distance in re.findall(rb"(-?\d+)<Addr(?:8|32)>", item[3]):
                        jumps.add(pc + int(distance))
                elif b" params," in line and b" registers," in line and header.match(line):
                    finish(ix)
                    ix += 1
            finish(ix)
            check(proc.wait() == 0 and ix + 1 == data.functions, f"Disassembly incomplete ({ix+1} functions)")
            check(targets == verified, "Missing changed function")
        except BaseException:
            if proc.poll() is None:
                proc.terminate()
            raise
    return len(verified)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--build", type=int, default=RELEASE_BUILD)
    parser.add_argument("--hermesc", type=Path)
    parser.add_argument("--build-tools", type=Path)
    parser.add_argument("--android-jar", type=Path)
    parser.add_argument("--fetch-tools", action="store_true")
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--init-key", action="store_true")
    group.add_argument("--keystore", type=Path)
    group.add_argument("--test-key", action="store_true")
    group.add_argument("--unsigned", action="store_true",
                       help="Produce an aligned APK without opening a signing store (for isolated CI builds)")
    parser.add_argument("--alias", default="codeex")
    parser.add_argument("--verify-ui-only", action="store_true")
    opts = parser.parse_args()
    opts.output = opts.output.resolve()
    opts.report = opts.output.with_suffix(".json")
    check(not opts.output.exists() and not opts.report.exists(), "Choose a new output path")
    check(opts.keystore or opts.alias == "codeex", "A custom alias requires --keystore")
    check(base.file_digest(opts.base) == base.BASE_DIGEST, "Expected AI-HUB 0.5.183 (603)")
    hermesc = compiler(opts.hermesc, opts.fetch_tools)
    with tempfile.TemporaryDirectory(prefix="codeex-build-") as work:
        opts.bundle = Path(work) / "client.hbc"
        binary, details = build_bundle(opts.base, hermesc, opts.build)
        opts.bundle.write_bytes(binary)
        count = validate_code(hermesc, opts.bundle, details)
        print(f"Hermes verified · {details['functions']} functions · {count} updated")
        if opts.verify_ui_only:
            return
        opts.codeex_updates = True
        result = packager.build(opts)
        with zipfile.ZipFile(opts.output) as z:
            check(z.read(base.BUNDLE) == binary, "Unexpected UI payload")
        check(result["bundleSha256"] == details["sha256"], "Payload hash mismatch")
        result["ui"] = details
        result["ui"]["verifiedFunctions"] = count
        opts.report.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
        print(f"Codeex {result['versionName']} · {opts.output.name}" + (" · unsigned" if opts.unsigned else ""))
        print(f"SHA-256 {result['apkSha256']}")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, RuntimeError, subprocess.SubprocessError, zipfile.BadZipFile) as err:
        sys.exit(f"Codeex build failed: {err}")
