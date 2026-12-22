'use strict';

// Optional, bounded thumbnails for an already authorized file. No shell,
// external model references, temporary files or writes into an archive.
const fs = require('node:fs/promises');
const path = require('node:path');
const zlib = require('node:zlib');
const LIMIT = 96 * 1024;
const PNG = Buffer.from('89504e470d0a1a0a', 'hex');

async function read(handle, at, length) {
  const buffer = Buffer.alloc(length);
  const { bytesRead } = await handle.read(buffer, 0, length, at);
  return buffer.subarray(0, bytesRead);
}

// Read just the central directory and one small, known preview entry.
async function packagedImage(handle, size, apk) {
  const tail = await read(handle, Math.max(0, size - 65557), Math.min(size, 65557));
  const end = tail.lastIndexOf('PK\x05\x06');
  if (end < 0 || end + 22 > tail.length) return;
  const length = tail.readUInt32LE(end + 12);
  const start = tail.readUInt32LE(end + 16);
  if (length > 1024 * 1024 || start + length > size) return;
  const dir = await read(handle, start, length);
  const wanted = apk ? /^res\/(?:RJ|mipmap-(?:x{0,3}h|m)dpi(?:-v\d+)?\/ic_launcher)\.png$/ :
    /^(?:docProps|Metadata|Thumbnails)\/thumbnail\.png$/i;
  for (let i = 0; i + 46 <= dir.length && dir.readUInt32LE(i) === 0x02014b50;) {
    const last = i + 46 + dir.readUInt16LE(i + 28);
    const name = dir.toString('utf8', i + 46, last);
    const method = dir.readUInt16LE(i + 10);
    const packed = dir.readUInt32LE(i + 20);
    const bytes = dir.readUInt32LE(i + 24);
    const offset = dir.readUInt32LE(i + 42);
    i = last + dir.readUInt16LE(i + 30) + dir.readUInt16LE(i + 32);
    if (!wanted.test(name) || packed > LIMIT || bytes > LIMIT || ![0, 8].includes(method)) continue;
    const local = await read(handle, offset, 30);
    if (local.readUInt32LE() !== 0x04034b50) return;
    const pos = offset + 30 + local.readUInt16LE(26) + local.readUInt16LE(28);
    if (pos + packed > start) return;
    const data = await read(handle, pos, packed);
    const image = method ? zlib.inflateRawSync(data, { maxOutputLength: LIMIT }) : data;
    if (image.length === bytes) return image;
  }
}

function chunk(type, data) {
  const out = Buffer.alloc(data.length + 12);
  out.writeUInt32BE(data.length);
  out.write(type, 4);
  data.copy(out, 8);
  out.writeUInt32BE(zlib.crc32(out.subarray(4, -4)), out.length - 4);
  return out;
}

// Isometric wireframe of a small STL/OBJ. Decline partial or unusually
// large meshes instead of showing a misleading fragment of the object.
function meshImage(data, obj) {
  if (!zlib.crc32 || data.length < 24) return;
  const points = [], faces = [];
  function vertex(x, y, z) {
    if (![x,y,z].every(v => Number.isFinite(v) && Math.abs(v) < 1e20)) throw new RangeError();
    points.push([x * .866 - y * .5, (x * .5 + y * .866) * .42 - z * .907]);
  }
  if (!obj && data.length >= 84 && 84 + data.readUInt32LE(80) * 50 === data.length) {
    for (let i = 96; i + 36 <= data.length; i += 50) {
      for (let j = i; j < i + 36; j += 12) vertex(data.readFloatLE(j), data.readFloatLE(j+4), data.readFloatLE(j+8));
    }
  } else {
    for (const row of data.toString().split('\n')) {
      const fields = row.trim().split(/\s+/, 10);
      if (fields[0] === (obj ? 'v' : 'vertex')) vertex(+fields[1], +fields[2], +fields[3]);
      if (obj && fields[0] === 'f' && fields.length >= 4) {
        faces.push(fields.slice(1).map(s => {
          const n = parseInt(s, 10);
          return n < 0 ? points.length + n : n - 1;
        }));
      }
      if (points.length > 18000 || faces.length > 6000) return;
    }
  }
  if (!obj) for (let i = 2; i < points.length; i += 3) faces.push([i-2,i-1,i]);
  if (!faces.length || !points.length || faces.length > 6000) return;
  const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
  const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2;
  const scale = 122 / Math.max(Math.max(...xs)-cx, Math.max(...ys)-cy);
  if (!Number.isFinite(scale)) return;
  const pixels = Buffer.alloc(264 * (264*4+1));
  for (const face of faces) for (let k = 0; k < face.length; k++) {
    const [x,y] = points[face[k]], [u,v] = points[face[(k+1) % face.length]];
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(u-x), Math.abs(v-y))*scale));
    for (let j = 0; j <= n; j++) {
      const px = Math.round(132 + (x-cx + (u-x)*j/n)*scale);
      const py = Math.round(132 + (y-cy + (v-y)*j/n)*scale);
      const pos = py * (264*4+1) + 1 + px * 4;
      pixels.writeUInt32BE(0x477afaff, pos);
      pixels.writeUInt32BE(0x477afaff, pos + 4);
      pixels.writeUInt32BE(0x477afaff, pos + 264*4+1);
    }
  }
  const header = Buffer.from('00000108000001080806000000','hex');
  return Buffer.concat([PNG, chunk('IHDR', header), chunk('IDAT', zlib.deflateSync(pixels)), chunk('IEND', Buffer.alloc(0))]);
}

async function filePreview({ target, size }) {
  const ext = path.extname(target).toLowerCase();
  const mesh = ext === '.stl' || ext === '.obj';
  if (mesh ? size > 300084 : !['.apk','.3mf','.docx','.xlsx','.pptx','.odt','.ods','.odp'].includes(ext)) return;
  let handle;
  try {
    handle = await fs.open(target, 'r');
    const png = mesh ? meshImage(await read(handle, 0, size), ext === '.obj') :
      await packagedImage(handle, size, ext === '.apk');
    if (png && png.length <= LIMIT && png.length > 32 && png.subarray(0,8).equals(PNG) &&
        png.readUInt32BE(16) <= 1024 && png.readUInt32BE(20) <= 1024) return 'data:image/png;base64,' + png.toString('base64');
  } catch { /* No usable thumbnail. File details and save are still available. */ }
  finally { await handle?.close().catch(() => {}); }
}

module.exports = { filePreview };
