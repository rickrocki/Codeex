'use strict';

const path = require('node:path');
const { spawn } = require('node:child_process');
const { createHash } = require('node:crypto');
const { imageSizeOf, sniffMediaType } = require('./local-images.js');
const { sendJson } = require('../shared/http-util');
const executable = path.resolve(__dirname,'../../runtime/Pilot.Thumbnail.exe');
const cache = new Map(), inFlight = new Map(), pending = [];
let running = 0, bytes = 0;

function run(input, exe) {
  return new Promise((resolve,reject) => {
    const child = spawn(exe,[],{windowsHide:true,stdio:['pipe','pipe','ignore'],timeout:12000});
    const parts = [];
    let length = 0;
    child.on('error',reject);
    child.stdin.on('error',()=>{}); // Decode failure is reported by exit code.
    child.stdout.on('data',chunk=>{
      length += chunk.length;
      if (length > 1024 * 1024) child.kill();
      else parts.push(chunk);
    });
    child.on('close',code=>{
      const result = Buffer.concat(parts);
      const size = imageSizeOf(result);
      const mediaType = sniffMediaType(result);
      if (code !== 0 || !size || size.width>4096 || size.height>4096 || !['image/jpeg','image/png'].includes(mediaType))
        return reject(new Error('thumbnail-unavailable'));
      resolve({ok:true, thumbnail:true, mediaType, ...size, data:result.toString('base64')});
    });
    child.stdin.end(input);
  });
}

function thumbnail(input, exe=executable) {
  if (!Buffer.isBuffer(input) || input.length>32*1024*1024 || !sniffMediaType(input))
    return Promise.reject(new Error('invalid-image'));
  const key = createHash('sha256').update(input).digest('hex');
  if (cache.has(key)) return Promise.resolve(cache.get(key));
  if (inFlight.has(key)) return inFlight.get(key);
  if (pending.length>=12) return Promise.reject(new Error('thumbnail-busy'));
  const task = new Promise(resolve => {
    const start = () => { running++; resolve(); };
    if (running<2) start();
    else pending.push(start);
  }).then(()=>run(input,exe)).then(result=>{
    cache.set(key,result);
    bytes+=result.data.length;
    while (bytes>12*1024*1024 || cache.size>256) {
      const first=cache.keys().next().value;
      bytes-=cache.get(first).data.length;
      cache.delete(first);
    }
    return result;
  }).finally(()=>{
    running--;
    inFlight.delete(key);
    pending.shift()?.();
  });
  inFlight.set(key,task);
  return task;
}

async function sendThumbnail(res,bytes) {
  try { return sendJson(res,200,await thumbnail(bytes)); }
  catch { return sendJson(res,422,{ok:false,error:{code:'thumbnail-unavailable',message:'暂时无法生成压缩预览图'}}); }
}
module.exports = { thumbnail, sendThumbnail };
