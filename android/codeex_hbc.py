"""Small linker for the pinned ARM64 client's Hermes bytecode v99.

Only the new, standalone UI helpers are compiled. The original Metro graph,
module IDs, strings used in object shapes and function IDs keep their positions.
No extracted code is shipped with this project.
"""
from dataclasses import dataclass
from hashlib import sha1
from pathlib import Path
import re
import struct
import subprocess
import tempfile

HEADER = 128
FULL = struct.Struct("<8I4B")
SMALL = struct.Struct("<3I")
MAGIC = bytes.fromhex("c61fbc03c103191f63000000")
U32 = struct.Struct("<I")


def check(condition, why):
    if not condition:
        raise ValueError(why)


def read(data, pos):
    return U32.unpack_from(data, pos)[0]


def put(data, pos, value):
    U32.pack_into(data, pos, value)


def align(data):
    data.extend(bytes(-len(data) % 4))


class Table:
    """String pool and function directory, shared by base and compiler output."""
    def __init__(self, data):
        check(data[:12] == MAGIC and len(data) == read(data, 32), "Expected HBC 99")
        check(sha1(memoryview(data)[:-20]).digest() == data[-20:], "Invalid Hermes footer")
        self.data = data
        self.functions, kinds, identifiers, self.count, self.long_count, self.size = struct.unpack_from("<6I", data, 40)
        self.kinds = HEADER + self.functions * SMALL.size
        self.identifiers = self.kinds + kinds * 4
        self.strings = self.identifiers + identifiers * 4
        self.overflow = self.strings + self.count * 4
        self.storage = self.overflow + self.long_count * 8
        self.end = self.storage + self.size
        self.debug = read(data, 108)

    def text(self, index):
        check(0 <= index < self.count, "String ID out of range")
        item = read(self.data, self.strings + index * 4)
        start, length, wide = (item >> 1) & 0x7fffff, item >> 24, item & 1
        if length == 255:
            start, length = struct.unpack_from("<2I", self.data, self.overflow + start * 8)
        a = self.storage + start
        b = a + (length << wide)
        check(b <= self.end, "String extends beyond its table")
        return self.data[a:b].decode("utf-16le" if wide else "latin-1", errors="surrogatepass")

    def full(self, index):
        a, b, c = SMALL.unpack_from(self.data, HEADER + SMALL.size * index)
        check(c == 0x20000000 and a < (1 << 24) and not (b & 0x3fff), "Expected overflow function")
        address = a | ((b >> 14) << 24)
        return address, FULL.unpack_from(self.data, address)

    def body(self, index):
        _, h = self.full(index)
        return self.data[h[0]:h[0] + h[3]]


def pointer(ext):
    return SMALL.pack(ext & 0xffffff, (ext >> 24) << 14, 0x20000000)


class Editor(Table):
    def __init__(self, data):
        super().__init__(data)
        check(self.size % 4 == 0 and read(data, self.identifiers - 4) >> 31, "Unexpected final string kind")
        self.added = []
        self.rewritten = {}
        self.changed = {}
        self.headers = {}
        self.helpers = {}
        self.constants = {}
        # Only identifier references may be used with a GetById instruction.
        self.properties = {}
        pos = 0
        for k in range(self.kinds, self.identifiers, 4):
            run = read(data, k)
            end = pos + (run & 0x7fffffff)
            if run >> 31:
                for j in range(pos, end):
                    self.properties[self.text(j)] = j
            pos = end
        check(pos == self.count, "Invalid string kinds")

    def constant(self, value):
        if value not in self.constants:
            self.constants[value] = self.count + len(self.added)
            self.added.append(value)
        return self.constants[value]

    def helper(self, name, meta, code):
        check(name not in self.helpers, "Duplicate helper")
        fid = self.functions + len(self.helpers)
        self.helpers[name] = fid
        self.headers[fid] = list(meta)
        self.headers[fid][4] = self.constant(name)
        self.changed[fid] = code

    def patch(self, fid, start, end, replacement, *, opcode=None, resize=False):
        if fid not in self.headers:
            self.headers[fid] = list(self.full(fid)[1])
        block = self.changed.get(fid, self.body(fid))
        check(0 <= start <= end <= len(block), f"Invalid splice in {fid}")
        if opcode is not None:
            check(block[start] == opcode, f"Unexpected instruction at {fid}+{start}")
        if len(replacement) != end - start:
            check(resize and not self.headers[fid][-1] & 0x18, f"Cannot relocate {fid} with exception/debug metadata")
        self.changed[fid] = block[:start] + bytes(replacement) + block[end:]

    def link(self):
        # Append a regular string run, retaining the symbol/hash table exactly.
        old = self.data
        n = len(self.added)
        check(n > 0, "No additional strings")
        merged = dict(self.rewritten)
        merged.update({self.count + i: s for i, s in enumerate(self.added)})
        small = bytearray(old[self.strings:self.overflow]) + bytes(n * 4)
        large = bytearray(old[self.overflow:self.storage])
        raw = bytearray(old[self.storage:self.end])
        for idx, value in sorted(merged.items()):
            wide = int(not value.isascii())
            if wide and len(raw) % 2:
                raw.append(0)
            data = value.encode("utf-16le" if wide else "ascii", errors="surrogatepass")
            put(small, idx * 4, (255 << 24) | ((len(large) // 8) << 1) | wide)
            large += struct.pack("<2I", len(raw), len(data) >> wide)
            raw += data
        align(raw)
        added = len(self.helpers)
        out = bytearray(old[:self.kinds])
        out.extend(bytes(added * SMALL.size))
        out.extend(old[self.kinds:self.identifiers])
        out.extend(U32.pack(n))
        out.extend(old[self.identifiers:self.strings])
        out.extend(small)
        out.extend(large)
        out.extend(raw)
        delta = len(out) - self.end
        put(out, 40, self.functions + added)
        put(out, 44, read(old, 44) + 1)
        put(out, 52, self.count + n)
        put(out, 56, len(large) // 8)
        put(out, 60, len(raw))
        code_start = self.full(0)[1][0]
        out.extend(old[self.end:code_start])
        # Use a separate body even when multiple original headers share code.
        for fid, body in sorted(self.changed.items()):
            self.headers[fid][0] = len(out)
            self.headers[fid][3] = len(body)
            out.extend(body)
            align(out)
        delta = len(out) - code_start
        out.extend(old[code_start:self.debug])
        for i in range(self.functions):
            ext, h = self.full(i)
            check(code_start <= h[0] <= self.debug and ext >= code_start, "Unexpected base layout")
            pos = HEADER + SMALL.size * i
            out[pos:pos + SMALL.size] = pointer(ext + delta)
            if i in self.headers:
                FULL.pack_into(out, ext + delta, *self.headers[i])
            else:
                put(out, ext + delta, h[0] + delta)
        for i in self.helpers.values():
            pos = HEADER + SMALL.size * i
            out[pos:pos + SMALL.size] = pointer(len(out))
            out.extend(FULL.pack(*self.headers[i]))
        put(out, 108, len(out))
        out.extend(old[self.debug:-20])
        put(out, 32, len(out) + 20)
        out.extend(sha1(out).digest())
        table = Table(out)
        for i in range(table.functions):
            expected = self.changed[i] if i in self.changed else self.body(i)
            check(table.body(i) == expected, f"Function mismatch at {i}")
        for i, value in merged.items():
            check(table.text(i) == value, f"String mismatch at {i}")
        return bytes(out)


# Translate the small helper module to the base's string IDs. Hermes -pretty=false
# supplies exact typed operands. Reject new opcode families until explicitly reviewed.
SAFE = set("""Add AddN AddS Call1 Call2 Call3 Call4 DefineOwnInDenseArray GetByIndex
GetByVal GetGlobalObject Less LoadConstFalse LoadConstTrue LoadConstNull LoadConstUInt8 LoadConstInt
LoadConstUndefined LoadConstZero LoadParam Mov NewArray NewObject Not Ret StrictEq StrictNeq
Sub TypeOfIs Eq Neq PutByValLoose Greater CreateThisForNew Construct SelectObject
Call GetParentEnvironment GetEnvironment CreateFunctionEnvironment CreateEnvironment
StoreToEnvironment StoreNPToEnvironment LoadFromEnvironment Div GreaterEq""".split())
STRING_OPS = {
    "GetByIdShort": (69, 70), "GetById": (69, 70), "TryGetById": (72, 73),
    "PutByIdLoose": (74, 76), "PutByIdStrict": (75, 77), "LoadConstString": (144, 145),
}


@dataclass
class Instruction:
    pc: int
    raw: bytes
    target: int | None = None


def relocate(block, text, compiled, editor, first):
    listing = re.findall(r"^\[@ (\d+)\] (\w+)(.*)$", text, re.MULTILINE)
    result = []
    for k, (start, name, operands) in enumerate(listing):
        pc = int(start)
        end = int(listing[k + 1][0]) if k + 1 < len(listing) else len(block)
        raw = block[pc:end]
        target = None
        if name in STRING_OPS:
            refs = re.findall(r"(\d+)<UInt(8|16|32)>", operands)
            idx, width = map(int, refs[-1])
            value = compiled.text(idx)
            new = editor.constant(value) if name == "LoadConstString" else editor.properties[value]
            opcode = STRING_OPS[name][int(new > 65535)]
            raw = bytes([opcode]) + raw[1:-width // 8] + new.to_bytes(4 if new > 65535 else 2, "little")
        elif name == "CreateClosure":
            local = int.from_bytes(raw[-2:], "little")
            check(len(raw) == 5 and 0 < local < compiled.functions, "Invalid nested helper")
            raw = raw[:-2] + (first + local - 1).to_bytes(2, "little")
        elif name.startswith("J"):
            match = re.match(r"\s*(-?\d+)<Addr(8|32)>", operands)
            check(match and name not in ("JmpBuiltinIs", "JmpUndefined"), f"Unexpected jump {name}")
            target = pc + int(match[1])
            # v99 has an adjacent long form for each short branch emitted here.
            if match[2] == "8":
                check(name in {"Jmp", "JmpTrue", "JmpFalse", "JLess", "JStrictEqual", "JStrictNotEqual",
                               "JEqual", "JNotEqual", "JGreater", "JGreaterEqual", "JLessEqual",
                               "JNotGreater", "JNotGreaterEqual", "JNotLess", "JNotLessN", "JNotLessEqual"},
                      f"Unknown branch {name}")
                raw = bytes([raw[0] + 1]) + bytes(4) + raw[2:]
        else:
            check(name in SAFE, f"Unsupported helper instruction {name}")
        result.append(Instruction(pc, raw, target))
    code = bytearray()
    positions = {}
    for inst in result:
        positions[inst.pc] = len(code)
        code += inst.raw
    for inst in result:
        if inst.target is not None:
            base = positions[inst.pc]
            struct.pack_into("<i", code, base + 1, positions[inst.target] - base)
    return bytes(code)


def compile_helpers(editor, hermesc, source):
    with tempfile.TemporaryDirectory(prefix="codeex-") as work:
        path = Path(work) / "ui.hbc"
        subprocess.run([hermesc, "-O", "-g0", "-emit-binary", "-out", path, source], check=True)
        module = Table(path.read_bytes())
        listing = subprocess.check_output([hermesc, "-b", "-dump-bytecode", "-pretty=false", path])
    parts = re.split(r"^(?:NC)?Function<", listing.decode("utf-8", errors="replace"), flags=re.MULTILINE)
    check(module.functions + 1 == len(parts) and parts[1].startswith("global>"), "Invalid helper disassembly")
    first = editor.functions + len(editor.helpers)
    for fid in range(1, module.functions):
        a, b, c = SMALL.unpack_from(module.data, HEADER + fid * SMALL.size)
        check(not c & 0xb8800000, "Helper uses unsupported metadata")
        start = a & 0x1ffffff
        length = b & 0x3fff
        name = module.text((b >> 14) & 255)
        check(parts[fid + 1].startswith(name + ">") and name.startswith("codeex"), "Unexpected helper")
        code = relocate(module.data[start:start + length], parts[fid + 1], module, editor, first)
        editor.helper(name, [0, (a >> 25) & 31, a >> 30, 0, 0, (b >> 22) & 31,
                             b >> 27, c & 255, (c >> 8) & 255, (c >> 16) & 127, 0, c >> 24], code)
