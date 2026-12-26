// One operation owns its paired API and local file handle until cleanup.
// Only a single base64 chunk crosses the JS/native boundary at a time.
function codeexTransferTask(api, files, action, notify) {
  const task = {};
  const control = new AbortController();
  const item = action.item;
  let local = null;
  let remote = null;
  let committed = false;
  let selecting = false;
  const maxBytes = 134217728;
  const block = 262144;
  function codeexReject(code) {
    const error = {};
    error.code = code;
    return Promise.reject(error);
  }
  function codeexPost(op, data, cleanup) {
    if (control.signal.aborted && !cleanup) return codeexReject('cancelled');
    data.op = op;
    const request = {};
    request.method = 'POST';
    request.headers = api.headers(true);
    request.body = JSON.stringify(data);
    if (!cleanup) request.signal = control.signal;
    return api.request(api.base('/api/mobile/v1/transfer'), request)
      .then(function codeexTransferUnwrap(response) { return api.unwrap(response); })
      .then(function codeexTransferResponse(reply) {
        if (!reply || reply.ok === false) return Promise.reject(reply && reply.error);
        return reply;
      });
  }
  function codeexTransferIgnore() {}
  function codeexTransferRelease() {
    if (local) files.close(local).catch(codeexTransferIgnore);
    if (remote && !committed) {
      const data = {};
      data.id = remote;
      codeexPost('remove', data, true).catch(codeexTransferIgnore);
    }
  }
  task.cancel = function codeexTransferAbort() {
    if (committed || control.signal.aborted) return;
    control.abort();
    if (selecting) files.cancel().catch(codeexTransferIgnore);
  };
  function codeexPush(source) {
    selecting = false;
    local = source.id;
    if (source.size > maxBytes) return codeexReject('transfer-size');
    const data = {};
    data.name = source.name;
    data.size = source.size;
    return codeexPost('begin', data).then(function codeexTransferStarted(reply) {
      remote = reply.id;
      const chunk = reply.chunkSize;
      if (!remote || !Number.isSafeInteger(chunk) || chunk <= 0 || chunk > block) return codeexReject('transfer-invalid');
      function codeexPushPart(offset) {
        if (control.signal.aborted) return codeexReject('cancelled');
        if (offset === source.size) {
          const finish = {};
          finish.id = remote;
          finish.sha256 = source.sha256;
          // A lost acknowledgement must not cause a completed file to be deleted.
          committed = true;
          notify('正在校验文件…', 100, true);
          return codeexPost('finish', finish).then(function codeexTransferReceipt(result) {
            const receipt = result.item;
            if (!receipt || receipt.id !== remote || receipt.size !== source.size ||
                receipt.sha256 !== source.sha256) return codeexReject('transfer-checksum');
            return result;
          });
        }
        notify('正在发送 · ' + source.name, Math.floor(offset / source.size * 100));
        const length = Math.min(chunk, source.size - offset);
        return files.read(local, offset, length).then(function codeexSendPart(base64) {
          const write = {};
          write.id = remote;
          write.offset = offset;
          write.data = base64;
          return codeexPost('write', write);
        }).then(function codeexAdvanceUpload(result) {
          if (result.offset !== offset + length) return codeexReject('transfer-offset');
          return codeexPushPart(result.offset);
        });
      }
      return codeexPushPart(0);
    });
  }
  function codeexPullPart(offset) {
    if (control.signal.aborted) return codeexReject('cancelled');
    const data = {};
    data.id = item.id;
    if (offset === item.size) {
      committed = true;
      notify('正在校验并保存…', 100, true);
      return files.finish(local, item.sha256).then(function codeexTransferSaved() {
        local = null;
        return codeexPost('saved', data).catch(function codeexSavedOffline() {
          return '已保存到手机，电脑端状态未同步';
        });
      });
    }
    notify('正在接收 · ' + item.name, Math.floor(offset / item.size * 100));
    data.offset = offset;
    return codeexPost('read', data).then(function codeexReceivePart(reply) {
      if (control.signal.aborted) return codeexReject('cancelled');
      const next = reply.offset;
      if (!Number.isSafeInteger(next) || next <= offset || next > item.size || next - offset > block ||
          typeof reply.data !== 'string' || reply.data.length !== Math.ceil((next - offset) / 3) * 4) {
        return codeexReject('transfer-offset');
      }
      return files.write(local, offset, reply.data).then(function codeexAdvanceDownload() {
        return codeexPullPart(next);
      });
    });
  }
  task.promise = Promise.resolve().then(function codeexTransferStart() {
    if (control.signal.aborted) return codeexReject('cancelled');
    if (action.op === 'list') return codeexPost('list', {});
    if (action.op === 'send') {
      selecting = true;
      return files.pick().then(codeexPush);
    }
    if (action.op === 'save' && item && item.direction === 'toPhone') {
      if (item.size > maxBytes) return codeexReject('transfer-size');
      if (!Number.isSafeInteger(item.size) || item.size < 0 ||
          typeof item.sha256 !== 'string' || item.sha256.length !== 64) return codeexReject('transfer-invalid');
      for (let i = 0; i < item.sha256.length; i++) {
        if (!'0123456789abcdef'.includes(item.sha256[i])) return codeexReject('transfer-invalid');
      }
      selecting = true;
      return files.create(item.name, item.size).then(function codeexTransferDestination(id) {
        selecting = false;
        local = id;
        return codeexPullPart(0);
      });
    }
    if (action.op === 'remove' && item) {
      const data = {};
      data.id = item.id;
      return codeexPost('remove', data);
    }
    return codeexReject('transfer-invalid');
  }).then(function codeexTransferComplete(value) {
    codeexTransferRelease();
    return value;
  }, function codeexTransferFailed(error) {
    codeexTransferRelease();
    if (control.signal.aborted) return codeexReject('cancelled');
    return Promise.reject(error);
  });
  return task;
}
