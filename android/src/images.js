// The viewer already supports zoom, swiping and saving local URIs to the
// album. Only the wait for a URI belongs here. Keep bytes in the app's
// existing, size-limited file and attachment caches.
function codeexImages(update, ui) {
  const tools = {};
  const recent = new Map();
  let active = null;

  // A stalled fetch must release its image slot even when the underlying
  // transport never settles. Forward cancellation in both cases.
  function codeexImageRequest(start, signal, millis) {
    return new Promise(function codeexImageTask(resolve, reject) {
      const control = new AbortController();
      let closed = false;
      let timer;
      function codeexImageDispose() {
        closed = true;
        clearTimeout(timer);
        if (signal) signal.removeEventListener('abort', codeexImageCancel);
      }
      function codeexImageCancel() {
        if (closed) return;
        codeexImageDispose();
        control.abort();
        reject(new Error('图片加载已取消'));
      }
      if (signal && signal.aborted) return codeexImageCancel();
      if (signal) signal.addEventListener('abort', codeexImageCancel);
      timer = setTimeout(function codeexImageTimeout() {
        if (closed) return;
        codeexImageDispose();
        control.abort();
        reject(new Error('图片加载超时'));
      }, millis);
      Promise.resolve().then(function codeexImageStart() {
        if (!closed) return start(control.signal);
      }).then(function codeexImageComplete(value) {
        if (closed) return;
        codeexImageDispose();
        resolve(value);
      }, function codeexImageFailed(error) {
        if (closed) return;
        codeexImageDispose();
        reject(error);
      });
    });
  }
  tools.request = codeexImageRequest;

  function codeexImageShow(start, signal) {
    // One viewer owns the gesture. Rapid taps must not push several modals.
    if (active || (signal && signal.aborted)) return Promise.resolve({});
    return new Promise(function codeexImageWait(done) {
      const task = {};
      const chatKey = Symbol.for('app.codeex.currentChat');
      const chat = globalThis[chatKey];
      active = task;
      let reveal, control;
      function codeexImageFinish(result) {
        if (active !== task) return;
        active = null;
        clearTimeout(reveal);
        if (signal) signal.removeEventListener('abort', codeexImageDismiss);
        if (control) control.abort();
        if (task.visible) update(null);
        const current = globalThis[chatKey];
        done(chat && (!current || current[0] !== chat[0] || current[1] !== chat[1]) ? {} : result);
      }
      function codeexImageDismiss() { codeexImageFinish({}); }
      function codeexImageProgress(error) {
        if (active !== task) return;
        task.visible = true;
        const state = {};
        state.image = true;
        state.error = error;
        state.close = codeexImageDismiss;
        state.retry = codeexImageRetry;
        update(state);
      }
      function codeexImageRetry() {
        if (active !== task || control) return;
        control = new AbortController();
        if (task.error) codeexImageProgress(null);
        else reveal = setTimeout(function codeexImageReveal() { codeexImageProgress(null); }, 250);
        codeexImageRequest(start, control.signal, 45000).then(function codeexImageReady(result) {
          codeexImageFinish(result);
        }, function codeexImageError(error) {
          if (active !== task) return;
          clearTimeout(reveal);
          control = null;
          task.error = true;
          codeexImageProgress(error && error.message === '图片加载超时' ? '图片加载超时' : '图片加载失败');
        });
      }
      task.close = codeexImageDismiss;
      if (signal) signal.addEventListener('abort', codeexImageDismiss);
      codeexImageRetry();
    });
  }
  tools.show = codeexImageShow;
  tools.close = function codeexImageClose() { if (active) active.close(); };

  // The original link opener assigns a fresh presentation on every click.
  // Give the native cache a stable key, including the paired computer and
  // the revision returned by the session's own file access check.
  tools.open = function codeexOpenImageFile(api, sessionId, file, service, translate, options) {
    const task = options || {};
    const session = api.session || {};
    const owner = JSON.stringify([session.deviceId, session.instanceId]);
    const key = JSON.stringify([owner, sessionId, file.path]);
    function codeexImageVersion(info) {
      return 'image:' + owner + ':' + info.size + ':' + info.mtime;
    }
    function codeexReadImage(signal) {
      const cached = recent.get(key);
      function codeexImageMetadata() {
        const query = {};
        query.sessionId = sessionId;
        query.paths = [file.path];
        const req = {};
        req.method = 'POST';
        req.signal = signal;
        req.headers = api.headers(true);
        req.body = JSON.stringify(query);
        return api.request(api.base('/api/mobile/v1/session/artifacts'), req)
          .then(function codeexImageUnwrap(response) { return api.unwrap(response); })
          .then(function codeexImageInspect(response) {
            const info = response.items[0];
            if (!info || info.status !== 'ok' || !Number.isFinite(info.mtime) ||
                !Number.isFinite(info.size) || info.size <= 0) {
              recent.delete(key);
              return Promise.reject(new Error('图片不可用'));
            }
            const limit = service.deliverableTooLargeError('image', info.size, translate, 'open');
            if (limit) {
              recent.delete(key);
              return Promise.reject(limit);
            }
            return info;
          });
      }
      function codeexImageLocal(info) {
        if (signal.aborted) return Promise.reject(new Error('图片加载已取消'));
        const item = Object.assign({}, file);
        item.size = info.size;
        item.mtime = info.mtime;
        item.presentation = codeexImageVersion(info);
        return service.fetchDeliverableFile(api, sessionId, item, task.onProgress, translate,
          task.onStart, undefined, signal, true).then(function codeexImageReceived(local) {
            if (signal.aborted || !local || !local.uri || !local.uri.startsWith('file://')) {
              return Promise.reject(new Error('图片不可用'));
            }
            const result = {};
            result.type = 'image';
            result.uri = local.uri;
            const hit = {};
            hit.result = result;
            hit.time = Date.now();
            hit.presentation = item.presentation;
            recent.delete(key);
            if (recent.size >= 64) recent.delete(recent.keys().next().value);
            recent.set(key, hit);
            if (task.onFetched) task.onFetched();
            return result;
          });
      }
      if (cached) {
        return service.hasLocalDeliverable(sessionId, cached.presentation, file.path)
          .then(function codeexImageHit(exists) {
            if (!exists) {
              recent.delete(key);
              return codeexImageMetadata().then(codeexImageLocal);
            }
            if (Date.now() - cached.time < 15000) return cached.result;
            // Revalidate only the metadata. A connection failure may use
            // the local copy, but a missing or denied file must stay closed.
            return codeexImageMetadata().then(function codeexCompareImage(info) {
              if (cached.presentation !== codeexImageVersion(info)) {
                recent.delete(key);
                return codeexImageLocal(info);
              }
              cached.time = Date.now();
              return cached.result;
            }, function codeexOfflineImage(error) {
              if (signal.aborted || recent.get(key) !== cached ||
                  (error && error.status >= 400 && error.status < 500)) return Promise.reject(error);
              return cached.result;
            });
          });
      }
      return codeexImageMetadata().then(codeexImageLocal);
    }
    return codeexImageShow(codeexReadImage, task.signal);
  };

  // A disk entry from a previous process is usable only if Android can
  // decode it. An interrupted write is a miss, not a permanent broken tile.
  tools.check = function codeexImageCheck(uri) {
    return new Promise(function codeexMeasureImage(resolve) {
      ui.Image.getSize(uri, function codeexImageSize(width, height) { resolve(width > 0 && height > 0); },
        function codeexBadImage() { resolve(false); });
    });
  };
  return tools;
}

function codeexImageFetch(fetch, fs, pathOf) {
  // Sent images can already be on disk under the full attachment key when
  // history returns just an ID. Let the thumbnail reader reuse that file too.
  async function cachedAttachment(scope, source) {
    const images = globalThis[Symbol.for('app.codeex.images')];
    if (!images || !scope || !source.attachmentId?.startsWith('codeex:') ||
        !source.mediaType || source.seedData) return;
    try {
      const path = pathOf(scope.session, scope.sessionId, source.attachmentId, source.mediaType);
      const uri = 'file://' + path;
      if (await fs.exists(path) && await images.check(uri)) return {uri};
    } catch { /* Failed cache probes are misses. */ }
  }
  function codeexFetchCachedImage(scope, source, api, signal) {
    const images = globalThis[Symbol.for('app.codeex.images')];
    if (!images) return fetch(scope, source, api, signal);
    return images.request(function codeexImageLoad(stop) {
      // The default short request budget can time out before the first
      // bytes arrive on a relay. Keep the local-image cache, pass a bounded
      // long request and the resource's cancellation signal to its reader.
      if (!pathOf && api && api.request && api.headers && api.base && api.unwrap) {
        const client = {};
        client.session = api.session;
        client.sessionLocalImage = async function codeexReadInlineImage(id) {
          const query = {};
          query.id = id;
          const req = {};
          req.signal = stop;
          req.longRequest = true;
          req.method = 'POST';
          req.headers = api.headers(true);
          const parts = [];
          let result;
          if (typeof module !== 'undefined' && api.session && require('./pilotSync').supportsThumbnails(api.session)) query.offset = 0;
          do {
            req.body = JSON.stringify(query);
            result = await api.unwrap(await api.request(api.base('/api/mobile/v1/session/local-image'), req));
            if (!result?.data) return result;
            parts.push(result.data);
            if (result.next == null) break;
            if (result.next !== query.offset + 768 * 1024 || result.next >= 24 * 1024 * 1024)
              throw new Error('原图分段无效');
            query.offset = result.next;
          } while (!stop.aborted);
          if (stop.aborted) throw new Error('图片加载已取消');
          return {...result,data:parts.join('')};
        };
        if (fs?.dirs?.CacheDir && typeof module !== 'undefined') {
          return require('./pilotThumbnails').originalFile(fs,source,api,stop)
            .then(local => local || fetch(scope, source, client, stop));
        }
        return fetch(scope, source, client, stop);
      }
      function codeexFetchOriginal() { return fetch(scope, source, api, stop); }
      // Inline Markdown has its own persistent cache. AttachmentResource
      // only checks its in-process index before calling fetch.
      if (!pathOf) return codeexFetchOriginal();
      return cachedAttachment(scope, source).then(local => local || codeexFetchOriginal());
    }, signal, 35000);
  }
  if (pathOf) codeexFetchCachedImage.cachedAttachment = cachedAttachment;
  return codeexFetchCachedImage;
}

// Join the resource already requested by the visible tile. The original
// onPress callback still supplies the animation origin and the image group.
function codeexOpenTile(resource, context, entry, open) {
  const images = globalThis[Symbol.for('app.codeex.images')];
  if (!images || !context || !context.api || !entry.image || !entry.image.attachmentId) return;
  const scope = {};
  scope.session = context.api.session;
  scope.sessionId = context.sessionId;
  const source = entry.image;
  return images.show(function codeexJoinTile(signal) {
    const view = resource.peek(scope, source);
    if (view && view.phase === 'missing') resource.forget(resource.key(scope, source));
    const options = {};
    options.signal = signal;
    options.autoRetry = false;
    return resource.ensure(scope, source, context.api, options).then(function codeexTileReady() {
      const ready = resource.peek(scope, source);
      if (ready && ready.phase === 'ready' && ready.uri) return ready;
      return Promise.reject(new Error('图片不可用'));
    });
  }).then(function codeexShowTile(result) { if (result.uri) open(result.uri); });
}

// Exports for Metro and the local JavaScript tests.
if (typeof module !== "undefined") module.exports = {
  codeexImages,
  codeexImageFetch,
  codeexOpenTile
};
