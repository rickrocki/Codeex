'use strict';

const { supportsThumbnails, supportsStreaming } = require('./pilotSync');
const resources = new WeakMap();

// Keep preview jobs and cache files separate from the viewer and album saver.
// The resource scheduler coalesces prefetch, render and retry for each tile.
function register(create, config, fs) {
  const full = create(config);
  resources.set(full, { create, config, fs, byDevice: new WeakMap() });
  return full;
}

function previewFor(full, api, source) {
  const registration = resources.get(full);
  if (!registration || !api || source?.seedData || !supportsThumbnails(api.session)) return full;
  const { create, config, fs, byDevice } = registration;
  if (!byDevice.has(api)) {
    byDevice.set(api, create({
      ...config,
      fetch: (scope, image, client, signal) => fetchPreview(fs, scope, image, client, signal, config.fetch),
    }));
  }
  return byDevice.get(api);
}

// Reuse the native attachment downloader and its existing authentication,
// route selection, cancellation and verified file writer. Keep the JSON
// fallback for older hosts and devices without the native transfer module.
async function nativeFile(api, scope, image, folder, file, signal, thumbnail, load = globalThis.__r) {
  if (!supportsStreaming(api.session) || typeof load !== 'function' || !api.sessionAttachmentTarget) return;
  const transfer = load(1247);
  if (!transfer.canFetchAttachmentFile(api)) return;
  const client = Object.create(api);
  client.sessionAttachmentTarget = (sessionId, attachmentId) => {
    const target = api.sessionAttachmentTarget(sessionId,attachmentId);
    return thumbnail ? {...target,body:JSON.stringify({...JSON.parse(target.body),thumbnail:true})} : target;
  };
  const sessionId = image.id ? 'pilot-inline' : scope.sessionId;
  const attachmentId = image.id ? 'pilot:' + image.id : image.attachmentId;
  try {
    const result = await transfer.fetchAttachmentToFile(client,sessionId,attachmentId,folder,()=>file,signal);
    if (result?.path === file) return {uri:'file://' + file};
  } catch (error) {
    if (signal?.aborted) throw error;
  }
}

async function fetchPreview(fs, scope, image, api, signal, original) {
  const local = !!image.id;
  const payload = local ? {id:image.id} : {sessionId:scope.sessionId,attachmentId:image.attachmentId};
  const parts = [api.session.deviceId,api.session.instanceId,payload.sessionId || 'inline',image.id || image.attachmentId];
  const name = parts.map(p => encodeURIComponent(p).replace(/_/g,'%5F')).join('_');
  const folder = fs?.dirs?.CacheDir + '/dsh-local-images';
  const file = folder + '/hq-preview-' + name + '.img';
  const cacheable = fs?.dirs?.CacheDir && name.length <= 220;
  const uri = 'file://' + file;
  if (cacheable && await fs.exists(file).catch(()=>false)) {
    const images = globalThis[Symbol.for('app.codeex.images')];
    if (!images || await images.check(uri)) return {uri};
  }
  if (!local && original?.cachedAttachment) {
    const cached = await original.cachedAttachment(scope, image);
    if (cached) return cached;
  }
  if (signal?.aborted) throw new Error('图片加载已取消');
  if (cacheable) {
    const localFile = await nativeFile(api,scope,image,folder,file,signal,true);
    if (localFile) return localFile;
  }
  const path = '/api/mobile/v1/session/' + (local ? 'local-image' : 'attachment');
  const response = await api.request(api.base(path), {
    method:'POST', headers:api.headers(true), signal, body:JSON.stringify({...payload, thumbnail:true}),
  });
  let result;
  try {
    result = await api.unwrap(response, false, signal);
  } catch (error) {
    // A failed conversion does not mean the attachment is gone. Use the
    // regular attachment reader, with the same scope and cancellation.
    if (!local && original && !signal?.aborted &&
        (response?.status === 422 || error?.code === 'thumbnail-unavailable')) {
      return original(scope, image, api, signal);
    }
    throw error;
  }
  if (!result?.thumbnail || !['image/jpeg','image/png'].includes(result.mediaType) || !result.data || result.data.length>1400000)
    throw new Error('压缩预览图不可用');
  if (cacheable) {
    try {
      await fs.mkdir(folder).catch(()=>{});
      await fs.writeFile(file,result.data,'base64');
      return {uri};
    } catch { /* The current tile can render without persistent storage. */ }
  }
  return {uri:'data:'+result.mediaType+';base64,'+result.data};
}

// The existing viewer resolves dsh-local-image links through the original
// resource. Wait for that exact cache entry before opening the zoom view.
function openOriginal(full, scope, source, api, open) {
  const images = globalThis[Symbol.for('app.codeex.images')];
  const load = async signal => {
    const current = full.peek(scope,source);
    if (current?.phase === 'missing') full.forget(full.key(scope,source));
    await full.ensure(scope,source,api,{signal,autoRetry:false});
    const view = full.peek(scope,source);
    if (view?.phase !== 'ready' || !view.uri) throw new Error('原图不可用');
    return view;
  };
  const task = images ? images.show(load) : load().catch(()=>null);
  return task.then(result=>{ if (result?.uri) open(result.uri); });
}
async function originalFile(fs, image, api, signal) {
  if (!fs?.dirs?.CacheDir || !image?.id || !/^[a-f0-9]{16}$/i.test(image.id) ||
      !supportsStreaming(api.session)) return;
  const folder = fs.dirs.CacheDir + '/dsh-local-images';
  const name = [api.session.deviceId, api.session.instanceId, image.id].map(encodeURIComponent).join('_');
  if (name.length > 220) return;
  const file = folder + '/original-' + name + '.img';
  const uri = 'file://' + file;
  const viewer = globalThis[Symbol.for('app.codeex.images')];
  if (await fs.exists(file).catch(()=>false) && await viewer?.check?.(uri)) return {uri};
  return nativeFile(api,null,image,folder,file,signal,false);
}

module.exports = { register, previewFor, fetchPreview, openOriginal, nativeFile, originalFile };
