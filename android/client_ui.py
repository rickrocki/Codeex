"""Compile Codeex JS and complete, editable Hermes v99 component definitions.

Unmodified dependencies come from the pinned runtime. The linker resolves
symbols by name, never by editing instructions at a fixed position.
"""
import json
from pathlib import Path
import re
import struct
import sys
import zipfile

from codeex_hbc import Linker, Table, check, compile_helpers
ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "packaging"))
import variant as base

RELEASE_BUILD = 624
SOURCE = ROOT / "src" / "components"
DISPLAY_NAME = re.compile(r"(?<![a-zA-Z0-9_])ai[ _\u00a0\u2010-\u2015-]?hub(?![a-zA-Z0-9_])", re.I)
TECHNICAL_NAMES = {
    "ai-hub-logo", "ai-hub-logo-dark", "aihub.lifetime", "aihub.monthly", "aihub.quarter",
    "aihub-local-codex", "aihub-local-codex-", "ai-hub-de-1.wnluo.com", "ai-hub-jd-1.wnluo.com",
}


def verify_brand(table):
    check(table.text(800) == base.NAME, "Unexpected application name")
    for i in range(table.count):
        value = table.text(i)
        if value not in TECHNICAL_NAMES:
            check(not DISPLAY_NAME.search(re.sub(r"[a-zA-Z]+://[^\s]+", "", value)),
                  f"Legacy display text in string {i}")


def compile_component(linker, lines, opcodes, constants):
    """Assemble one complete function. Branch displacements are relative to the instruction."""
    _, fid, name = lines[0].split()
    fid = int(fid)
    check(0 <= fid < linker.functions and fid not in linker.changed, f"Duplicate or invalid function {fid}")
    header = list(linker.full(fid)[1])
    original_length = header[3]
    labels, branches, code = {}, [], bytearray()
    for line in lines[1:]:
        if line.endswith(":"):
            label = line[:-1]
            check(label not in labels, f"Duplicate label {label}")
            labels[label] = len(code)
            continue
        op, *args = line.split()
        if op in ("frame", "writeCache"):
            header[{"frame": 7, "writeCache": 9}[op]] = int(args[0])
            continue
        number, fmt = opcodes[op]
        check(len(fmt) == len(args), f"Wrong operand count for {op}")
        operands = []
        for i, (arg, kind) in enumerate(zip(args, fmt)):
            if arg.startswith(":"):
                check(i == 0 and op.startswith("J") and kind in "bi", f"Invalid label operand in {op}")
                branches.append((len(code), kind, arg[1:]))
                operand = 0
            elif arg.startswith("@"):
                check(op == "CreateClosure" and i == 2, "Invalid function reference")
                operand = linker.helpers[arg[1:]]
            elif arg.startswith("$"):
                check(op == "LoadConstStringLongIndex" and i == 1, "Invalid constant reference")
                operand = linker.constant(constants[arg[1:]])
            else:
                operand = bytes.fromhex(arg[2:]) if kind == "d" else int(arg)
            operands.append(operand)
        code.extend(struct.pack("<B" + fmt.replace("d", "8s"), number, *operands))
    for pc, kind, label in branches:
        check(label in labels and labels[label] < len(code), f"Unresolved label {label} in {name}")
        struct.pack_into("<" + kind, code, pc + 1, labels[label] - pc)
    check(code and (not header[-1] & 0x18 or original_length == len(code)),
          f"Unexpected metadata or empty function {name}")
    linker.headers[fid] = header
    linker.changed[fid] = bytes(code)


def compile_sources(linker, build):
    opcodes = json.loads((SOURCE / "opcodes.json").read_text("utf-8"))
    resources = json.loads((SOURCE / "messages.json").read_text("utf-8"))
    constants = dict(resources["constants"], version=base.version_name(build), build=str(build), package=base.PACKAGE)
    linker.rewritten.update({int(k): v for k, v in resources["strings"].items()})
    link_session_requests(linker, opcodes)
    for path in sorted(SOURCE.glob("*.hasm"), key=lambda file: file.name):
        lines = []
        try:
            for raw in path.read_text("utf-8").splitlines() + ["function"]:
                line = raw.partition("#")[0].strip()
                if not line:
                    continue
                if line.split()[0] == "function" and lines:
                    compile_component(linker, lines, opcodes, constants)
                    lines = []
                lines.append(line)
        except Exception as exc:
            raise ValueError(f"{path.name} {lines[0] if lines else ''}: {exc}") from exc


def link_session_requests(linker, opcodes):
    """Route the native send/stop builders through a turn-aware transport.

    Bind just the request call in each pinned generator. The replacement
    preserves the API receiver, original async handlers and exception table.
    """
    formats = {num: (name, "<" + fmt) for name, (num, fmt) in opcodes.items()}
    for fid, route in [(32295, "send"), (32299, "send"), (38333, "stop")]:
        body = bytearray(linker.body(fid))
        reads, matches, calls = [], [], []
        pc = 0
        while pc < len(body):
            name, fmt = formats[body[pc]]
            args = struct.unpack_from(fmt, body, pc + 1)
            if name in ("GetByIdShort", "GetById"):
                field = linker.text(args[-1])
                reads.append(field)
                if field == "request" and name == "GetByIdShort" and args[:2] == (9, 10):
                    matches.append(pc)
            if name == "Call3" and args[1:3] == (9, 10):
                calls.append(pc)
            pc += 1 + struct.calcsize(fmt)
        check("PATH" in reads and route in reads and len(matches) == len(calls) == 1
              and matches[0] < calls[0] and body[0] == opcodes["GetParentEnvironment"][0] and body[1] == 1,
              f"Unexpected request generator {fid}")
        op, fmt = opcodes["CreateClosure"]
        check(struct.calcsize("<" + fmt) == 4, "Unrecognized closure instruction")
        struct.pack_into("<B" + fmt, body, matches[0], op, 9, 1, linker.helpers["codeexControlRequest"])
        linker.changed[fid] = bytes(body)
        linker.headers[fid] = list(linker.full(fid)[1])


def build_bundle(apk, hermesc, build=RELEASE_BUILD):
    check(base.file_digest(apk) == base.BASE_DIGEST, "Unexpected runtime APK")
    with zipfile.ZipFile(apk) as z:
        blob = z.read(base.BUNDLE)
    check(base.digest(blob) == base.BUNDLE_DIGEST, "Unexpected Metro dependencies")
    linker = Linker(blob)
    check(linker.functions == 39339 and linker.count == 91948, "Unexpected function or string table")
    for filename in ("appearance.js", "drawer.js", "computers.js", "files.js", "images.js", "activity.js", "models.js", "permissions.js", "questions.js",
                     "transfer-native.js", "transfer-task.js", "transfer.js", "workspaces.js", "predictions.js",
                     "resume.js", "notices.js"):
        compile_helpers(linker, hermesc, ROOT / "src" / filename)
    compile_sources(linker, build)
    components = sorted(i for i in linker.changed if i < linker.functions)
    check({609, 1239, 1259, 5618, 9556, 9763, 13746, 15607, 15936, 17170, 17187, 17191, 17476,
           17631, 17656, 17989, 18282, 18298, 18402, 18616, 18648, 18795, 22176, 27978, 28099, 28970, 29265, 38665}
          .issubset(components), "Missing client components")
    output = linker.link()
    table = Table(output)
    verify_brand(table)
    check(table.body(8858) == bytes([150, 0, 118, 0]), "Update policy mismatch")
    report = {"product": base.NAME, "package": base.PACKAGE, "version": base.version_name(build),
              "sha256": base.digest(output), "baseBundle": base.digest(blob), "functions": table.functions,
              "components": components, "helpers": linker.helpers}
    return output, report
