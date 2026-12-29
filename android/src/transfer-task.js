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
  const retries = new Set();
  let progress = 0;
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
  function codeexStopRequests() {
    control.abort();
    for (const wake of retries) wake();
  }
  function codeexRepeatPart(op, data, count) {
    if (control.signal.aborted) return codeexReject('cancelled');
    return codeexPost(op, data).catch(function codeexRetryPart(error) {
      if (control.signal.aborted || count >= 2 || !codeexTransient(error)) return Promise.reject(error);
      notify('连接中断，正在重试（' + (count + 1) + '/2）', progress, committed);
      return new Promise(function codeexRetryDelay(resolve) {
        const wake = () => {
          retries.delete(wake);
          clearTimeout(timer);
          resolve();
        };
        const timer = setTimeout(wake, count ? 1500 : 500);
        retries.add(wake);
      }).then(function codeexResumePart() {
        return codeexRepeatPart(op, data, count + 1);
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
    progress = Math.floor(offset / size * 100);
    notify(title, progress);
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
    codeexStopRequests();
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
      // Only the local read can overlap an upload. The host commits in
      // cursor order and only the immediately preceding write is replayable.
      function readLocal(offset) {
        return files.read(local, offset, Math.min(chunk, source.size - offset))
          .then(data => ({ data }), error => ({ error }));
      }
      function codeexPushPart(offset, pending) {
        if (control.signal.aborted) return codeexReject('cancelled');
        if (offset === source.size) {
          const finish = {};
          finish.id = remote;
          finish.sha256 = source.sha256;
          // A lost acknowledgement must not cause a completed file to be deleted.
          committed = true;
          notify('正在校验文件…', 100, true);
          progress = 100;
          return codeexRepeatPart('finish', finish, 0).catch(function codeexRecoverReceipt(error) {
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
        codeexProgress('正在发送 · ' + source.name, offset, source.size);
        const length = Math.min(chunk, source.size - offset);
        let next;
        return (pending || readLocal(offset)).then(function codeexSendPart(part) {
          if (control.signal.aborted) return codeexReject('cancelled');
          if ('error' in part) throw part.error;
          if (offset + length < source.size) next = readLocal(offset + length);
          const write = {};
          write.id = remote;
          write.offset = offset;
          write.data = part.data;
          return codeexRepeatPart('write', write, 0);
        }).then(function codeexAdvanceUpload(result) {
          if (result.offset !== offset + length) return codeexReject('transfer-offset');
          return codeexPushPart(result.offset, next);
        });
      }
      return codeexPushPart(0);
    });
  }
  // Read-only chunks may finish out of order. Keep at most four in
  // memory and drain them in order through one native writer.
  const parts = [];
  let requested = 0;
  let windowSize = 2;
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
    codeexProgress('正在接收 · ' + item.name, offset, item.size);
    while (requested < item.size && parts.length < windowSize) {
      const pos = requested;
      requested = Math.min(pos + block, item.size);
      // Observe failures immediately, including replies behind a retry.
      parts.push(codeexRepeatPart('read', { id: item.id, offset: pos }, 0)
        .then(reply => ({ reply }), error => ({ error })));
    }
    return parts.shift().then(function codeexReceivePart(part) {
      if (control.signal.aborted) return codeexReject('cancelled');
      if ('error' in part) throw part.error;
      const reply = part.reply;
      const next = reply.offset;
      if (next !== Math.min(offset + block, item.size) ||
          typeof reply.data !== 'string' || reply.data.length !== Math.ceil((next - offset) / 3) * 4) {
        return codeexReject('transfer-offset');
      }
      if (windowSize < 4) windowSize++;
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
    const cancelled = control.signal.aborted;
    codeexStopRequests();
    codeexTransferRelease();
    if (cancelled) return codeexReject('cancelled');
    return Promise.reject(error);
  });
  return task;
}

// Exports for Metro and the local JavaScript tests.
if (typeof module !== "undefined") module.exports = {
  codeexTransferTask
};
