'use strict';

const offlineMessage = 'that host is not connected to this relay';
const isOffline = e => e?.code === 'http-503' || e?.status === 503 || e?.details?.status === 503;
const cancelled = () => Object.assign(new Error('Aborted'), {name:'AbortError'});

function wait(ms, signal) {
  if (signal?.aborted) throw cancelled();
  return new Promise((resolve, reject) => {
    function cancel() {
      clearTimeout(timer);
      reject(cancelled());
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener?.('abort', cancel);
      resolve();
    }, ms);
    signal?.addEventListener?.('abort', cancel, {once:true});
  });
}

function freshPage(path) {
  const [resource, query = ''] = path.split('?');
  const params = query.split('&').filter(p => p && !/^(rev|pilotSince|fresh)=/.test(p));
  return resource + '?' + params.concat('fresh=1').join('&');
}

// Retry reads through the original authenticated transport. Never reuse a
// response, a sealed request, or a cursor from an unverified page.
async function readPage(api, path, send, signal) {
  const delays = [250, 1000];
  for (let attempt = 0; ; attempt++) {
    try {
      return await send(attempt ? freshPage(path) : path);
    } catch (error) {
      if (signal?.aborted) throw cancelled();
      if (attempt >= delays.length || !(isOffline(error) || error?.code === 'e2ee-bad-envelope')) throw error;
      if (!attempt) api.autoRoute?.reset?.();
      await wait(delays[attempt], signal);
    }
  }
}

// A timeout or an unreadable success could mean the message reached Codex.
// Only the relay's explicit no-host reply is safe to retry.
async function sendMessage(api, url, options) {
  const {instanceId, deviceId} = api.session;
  const current = () => instanceId && deviceId && api.session?.instanceId === instanceId &&
    api.session?.deviceId === deviceId && !options.signal?.aborted;
  let response, rejected = false;
  try {
    response = await api.request(url, {...options});
  } catch (error) {
    if (!isOffline(error) || !error.message?.includes(offlineMessage) || !current()) throw error;
    rejected = true;
  }
  if (!rejected) {
    if (response?.status !== 503 || !current()) return response;
    let info;
    try { info = await response.clone().json(); } catch { return response; }
    if (info?.ok !== false || info.error !== offlineMessage) return response;
  }
  if (!current()) throw cancelled();
  api.autoRoute?.reset?.();
  await wait(1000, options.signal);
  if (!current()) throw cancelled();
  return api.request(url, {...options});
}

module.exports = {readPage, isOffline, sendMessage};
