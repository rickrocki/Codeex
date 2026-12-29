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
  let cancelWait = null;
  let retryTimer;
  let started = 0;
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
  // Never replay begin: it allocates a new transfer. The server accepts an
  // identical previous write and repeated finish for the same file id.
  function codeexTransient(error) {
    const status = error && error.status;
    if (status) return status === 408 || status === 429 || status === 500 ||
      status === 502 || status === 503 || status === 504;
    const code = error && (error.code || error.error && error.error.code);
    if (code) return code === 'network' || code === 'timeout' || code === 'ECONNRESET' ||
      code === 'ETIMEDOUT' || code === 'offline' || code === 'network-error';
    return !!error && (status === 0 || error.name === 'TypeError' || error.name === 'Error');
  }
  function codeexRepeatPart(op, data, percent, count) {
    return codeexPost(op, data).catch(function codeexRetryPart(error) {
      if (control.signal.aborted || count >= 2 || !codeexTransient(error)) return Promise.reject(error);
      notify('连接中断，正在重试（' + (count + 1) + '/2）', percent, committed);
      return new Promise(function codeexRetryDelay(resolve) {
        retryTimer = setTimeout(resolve, count ? 1500 : 500);
        cancelWait = resolve;
      }).then(function codeexResumePart() {
        cancelWait = null;
        return codeexRepeatPart(op, data, percent, count + 1);
      });
    });
  }
  function codeexProgress(title, offset, size) {
    const now = Date.now();
    if (!started) started = now;
    const elapsed = now - started;
    if (elapsed >= 1000 && offset) {
      const rate = offset * 1000 / elapsed / 1024;
      title = title + ' · ' + (rate >= 1024 ? (rate / 1024).toFixed(1) + ' MB/s' : Math.round(rate) + ' KB/s');
    }
    const percent = Math.floor(offset / size * 100);
    notify(title, percent);
    return percent;
  }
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
    if (cancelWait) {
      clearTimeout(retryTimer);
      cancelWait();
    }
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
          return codeexRepeatPart('finish', finish, 100, 0).catch(function codeexRecoverReceipt(error) {
            if (!codeexTransient(error)) return Promise.reject(error);
            return codeexPost('list', {}).then(function codeexFindReceipt(reply) {
              const items = reply.items || [];
              for (let i = 0; i < items.length; i++) {
                if (items[i].id !== remote || items[i].direction !== 'toDesktop') continue;
                const result = {};
                result.item = items[i];
                return result;
              }
              return codeexReject('transfer-unconfirmed');
            }, function codeexMissingReceipt() { return codeexReject('transfer-unconfirmed'); });
          }).then(function codeexTransferReceipt(result) {
            const receipt = result.item;
            if (!receipt || receipt.id !== remote || receipt.size !== source.size ||
                receipt.sha256 !== source.sha256) return codeexReject('transfer-checksum');
            return result;
          });
        }
        const percent = codeexProgress('正在发送 · ' + source.name, offset, source.size);
        const length = Math.min(chunk, source.size - offset);
        return files.read(local, offset, length).then(function codeexSendPart(base64) {
          const write = {};
          write.id = remote;
          write.offset = offset;
          write.data = base64;
          return codeexRepeatPart('write', write, percent, 0);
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
    const percent = codeexProgress('正在接收 · ' + item.name, offset, item.size);
    data.offset = offset;
    return codeexRepeatPart('read', data, percent, 0).then(function codeexReceivePart(reply) {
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

// Exports for Metro and the local JavaScript tests.
if (typeof module !== "undefined") module.exports = {
  codeexTransferTask
};
