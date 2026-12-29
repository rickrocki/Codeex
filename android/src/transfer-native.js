// The bundled BlobUtil resolves content: URIs directly through ContentResolver.
// Keep local chunks away from HTTP, network logs and shared storage.
function codeexTransferFiles(rn) {
  const bridge = {};
  let current = null;
  let generation = 0;

  function codeexLocalError(code) {
    const e = new Error('Pilot transfer');
    e.code = code;
    return e;
  }
  function codeexLocalRequest(path) {
    return Promise.resolve().then(function codeexLocalSend() {
      const files = rn.TurboModuleRegistry.get('ReactNativeBlobUtil');
      return files.readFile('content://app.codeex.mobile.transfer/' + path, 'utf8', false);
    }).then(function codeexLocalDecode(body) { return JSON.parse(body); })
    .catch(function codeexLocalFailed() {
      return Promise.reject(codeexLocalError('io'));
    }).then(function codeexLocalReply(reply) {
      if (reply.error) return Promise.reject(codeexLocalError(reply.error));
      return reply;
    });
  }

  function codeexLocalIgnore() { return null; }
  function codeexLocalClose(id) {
    if (current === id) current = null;
    if (!id) return Promise.resolve(null);
    return codeexLocalRequest('close/' + id).then(codeexLocalIgnore, codeexLocalIgnore);
  }
  function codeexLocalWait(id) {
    if (current !== id) return Promise.reject(codeexLocalError('cancelled'));
    return codeexLocalRequest('state/' + id).then(function codeexLocalStatus(result) {
      if (current !== id) return Promise.reject(codeexLocalError('cancelled'));
      if (result.status === 'reading') return result;
      if (result.status === 'done') {
        current = null;
        return null;
      }
      if (result.status !== 'waiting') return Promise.reject(codeexLocalError('invalid'));
      return new Promise(function codeexLocalDelay(wake) {
        setTimeout(wake, 300);
      }).then(function codeexLocalAgain() { return codeexLocalWait(id); });
    });
  }
  function codeexLocalBegin(path, pick) {
    const stamp = generation;
    return codeexLocalRequest(path).then(function codeexLocalBeginResult(result) {
      const id = result.id;
      if (stamp !== generation) {
        codeexLocalClose(id);
        return Promise.reject(codeexLocalError('cancelled'));
      }
      current = id;
      if (!pick) return id;
      return codeexLocalWait(id).catch(function codeexLocalPickError(error) {
        return codeexLocalClose(id).then(function codeexLocalReject() { return Promise.reject(error); });
      });
    });
  }
  bridge.pick = function codeexLocalPick() { return codeexLocalBegin('pick', true); };
  bridge.create = function codeexLocalCreate(name, size) {
    return codeexLocalBegin('create/' + size + '?' + encodeURIComponent(name), false);
  };
  bridge.read = function codeexLocalRead(id, offset, length) {
    return codeexLocalRequest('read/' + id + '/' + offset + '/' + length)
      .then(function codeexLocalBytes(result) { return result.data; });
  };
  bridge.write = function codeexLocalWrite(id, offset, base64) {
    return codeexLocalRequest('write/' + id + '/' + offset + '?' + base64).then(codeexLocalIgnore);
  };
  bridge.finish = function codeexLocalFinish(id, sha256) {
    return codeexLocalRequest('finish/' + id + '/' + sha256)
      .then(function codeexLocalSaving() { return codeexLocalWait(id); });
  };
  bridge.close = codeexLocalClose;
  bridge.cancel = function codeexLocalCancel() {
    generation = generation + 1;
    return codeexLocalClose(current);
  };
  return bridge;
}

// Exports for Metro and the local JavaScript tests.
if (typeof module !== "undefined") module.exports = {
  codeexTransferFiles
};
