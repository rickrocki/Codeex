"""Deterministic payload index plus checks on the public distribution boundary."""
import hashlib
import json
import os
import re
import sys
import zipfile
from pathlib import Path


def check(root: Path, name: str, content: bytes) -> None:
    if not re.fullmatch(r"[a-zA-Z0-9_@./-]+", name) or ".." in name:
        raise ValueError("Unexpected file name")
    if name.lower().endswith((".cs", ".ps1", ".map", ".pem", ".pfx", ".key", ".apk", ".jks", ".yaml", ".db", ".log")):
        raise ValueError("Build or source file " + name)
    if name.split("/")[-1].lower() in {"relay.json", "auth.json", "host.json", "installed.json",
                                          "node.path", "original-cli.txt", "relay-device-credentials.json"}:
        raise ValueError("Local configuration " + name)
    if (root / name).is_symlink() or not (root / name).resolve().is_relative_to(root.resolve()):
        raise ValueError("Outside build directory")
    if name.startswith(("lib/", "desktop/", "scripts/", "dsh-mobile-credentials/")):
        if len(content) > 300 or b"module" not in content and b"from " not in content:
            raise ValueError("Unexpected raw implementation " + name)
    if name.startswith("deepseek/") and name.endswith((".js", ".cjs")) and content.count(b"\n") > 300:
        raise ValueError("Uncompiled DSH module")
    if name == "runtime/node.exe":
        if hashlib.sha256(content).hexdigest() != "9a4eb5f1c29c6a2e93852ead46b999e284a6a5ca8bab4d4e241d587d025a52de":
            raise ValueError("Wrong Node runtime")
        return
    values = [str(Path.home()), str(Path.home()).replace("\\", "/"), os.environ.get("COMPUTERNAME", "")]
    for key in filter(None, values):
        if any(key.lower().encode(enc) in content.lower() for enc in ("utf-8", "utf-16le")):
            raise ValueError("Machine-specific identifier " + name)
    if re.search(rb"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[a-zA-Z0-9_]{35,}|sk-[A-Za-z0-9_-]{40,}", content):
        raise ValueError("Possible credential " + name)


def build(base: Path) -> None:
    root = base / "payload"
    hashes = {}
    with zipfile.ZipFile(base / "payload.zip", "x", compression=zipfile.ZIP_DEFLATED) as archive:
        for file in sorted(root.rglob("*")):
            if file.is_dir():
                continue
            rel = file.relative_to(root).as_posix()
            content = file.read_bytes()
            check(root, rel, content)
            hashes[rel] = hashlib.sha256(content).hexdigest()
            info = zipfile.ZipInfo(rel, date_time=(2026, 1, 1, 0, 0, 0))
            archive.writestr(info, content, compress_type=zipfile.ZIP_DEFLATED, compresslevel=6)
    assert {"Pilot.exe", "Pilot.Bridge.exe", "runtime/node.exe", "licenses/AIHub.txt",
            "Pilot.Updater.exe", "entry/Pilot.Start.exe", "entry/Pilot.Bridge.exe",
            "codex-plugin/plugins/codeex/skills/codeex/Pilot.Plugin.exe",
            "deepseek/manifest.json", "scripts/desktop/setup/integrate.cjs", "modules.bin"} <= hashes.keys()
    (base / "payload.json").write_text(json.dumps(hashes), encoding="ascii")
    print("Checked", len(hashes), "entries in the installation archive")


if __name__ == "__main__":
    build(Path(sys.argv[1]).resolve())
