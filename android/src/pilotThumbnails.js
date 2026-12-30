'use strict';

const { supportsThumbnails } = require('./pilotSync');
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
      fetch: (scope, image, client, signal) => fetchPreview(fs, scope, image, client, signal),
    }));
  }
  return byDevice.get(api);
}

async function fetchPreview(fs, scope, image, api, signal) {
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
  const path = '/api/mobile/v1/session/' + (local ? 'local-image' : 'attachment');
  const response = await api.request(api.base(path), {
    method:'POST', headers:api.headers(true), signal, body:JSON.stringify({...payload, thumbnail:true}),
  });
  const result = await api.unwrap(response, false, signal);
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
module.exports = { register, previewFor, fetchPreview, openOriginal };
