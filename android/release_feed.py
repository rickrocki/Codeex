#!/usr/bin/env python3
"""Create a public, minimal GitHub Releases manifest from a signed Codeex APK."""
import argparse
import json
from pathlib import Path
import re
import sys

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent / "packaging"))
sys.path.insert(0, str(Path(__file__).resolve().parent / "android"))
import build
import signing


def metadata(apk, report, notes):
    build.require(report.get("signed") == ["v2", "v3"] and report.get("certificateSha256"),
                    "Unsigned builds are not valid release assets")
    build.require(not report.get("testCertificate", True), "Do not publish a test certificate")
    build.require(report.get("packageId") == build.PACKAGE, "Invalid package")
    build.require(report.get("versionName") == build.version_name(report["versionCode"]), "Invalid version")
    build.require(0 < apk.stat().st_size <= 300 * 1024 * 1024, "Installation file exceeds the mobile limit")
    build.require(re.fullmatch(r"(?:Pilot|Codeex)-[a-zA-Z0-9._-]{1,110}\.apk", apk.name), "Invalid release filename")
    digest = build.digest(apk)
    build.require(digest == report.get("apkSha256"), "APK checksum does not match the verified build")
    notes = notes.strip()
    build.require(len(notes.encode("utf-16le")) <= 8192, "Release notes are too long")
    return {"schema": 1, "packageId": build.PACKAGE, "versionCode": report["versionCode"],
            "versionName": report["versionName"], "apk": apk.name, "size": apk.stat().st_size,
            "sha256": digest, "notes": notes}


def create(apk, notes, tools):
    report = json.loads(apk.with_suffix(".json").read_text(encoding="utf-8"))
    data = metadata(apk, report, notes)
    aapt, _, signer = signing.tools_dir(tools, False)
    result = signing.run(build.java_tool("java"), "-jar", signer, "verify", "--verbose", "--print-certs", apk)
    cert = re.search(r"(?:Signer #1|V3\.0 Signer:) certificate SHA-256 digest: ([0-9a-fA-F]{64})", result)
    build.require(cert and "Number of signers: 1" in result and cert[1].lower() == report["certificateSha256"],
                    "Invalid release signature")
    pin = signing.SIGNING_DIR / "certificate.sha256"
    if pin.exists():
        build.require(cert[1].lower() == pin.read_text(encoding="ascii").strip(), "Not signed with the pinned key")
    identity = f"package: name='{build.PACKAGE}' versionCode='{data['versionCode']}' versionName='{data['versionName']}'"
    build.require(identity in signing.run(aapt, "dump", "badging", apk), "APK identity mismatch")
    payload = (json.dumps(data, ensure_ascii=False, indent=2) + "\n").encode("utf-8")
    build.require(len(payload) <= 32768, "Manifest is too large")
    with apk.with_name("codeex-update.json").open("xb") as f:
        f.write(payload)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("apk", type=Path)
    parser.add_argument("--notes", default="")
    parser.add_argument("--build-tools", type=Path)
    opts = parser.parse_args()
    create(opts.apk.resolve(strict=True), opts.notes, opts.build_tools)
    print("GitHub Release assets:", opts.apk.name, "codeex-update.json")
