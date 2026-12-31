const {relayUrls} = require('../network/routes/pilotRoutes');

// Derive only the public health endpoint from this pairing. Never use the
// active chat's API, change its route, or send pairing credentials.
function relayHealthUrl(session) {
  if (session.channelMode === 'lan') return '';
  const active = session.connectionChannel === 'relay'
    ? relayUrls(session, [session.baseUrl])[0] : '';
  const relay = active || relayUrls(session)[0];
  return relay ? relay + '/api/mobile/v1/health' : '';
}

async function checkRelay(url, signal, instance) {
  const headers = {'Cache-Control': 'no-cache'};
  if (instance) headers['X-Dsh-Instance'] = instance;
  try {
    const response = await fetch(url, {signal, redirect:'error', credentials:'omit', headers});
    if (!response.ok || response.redirected || (response.url && response.url !== url)) return {relay:false};
    const health = await response.json();
    if (health?.ok !== true || health.service !== 'dsh-mobile-relay') return {relay:false};
    if (instance && health.instanceId === instance && typeof health.hostConnected === 'boolean') {
      return {relay:true, computer:health.hostConnected};
    }
    return {relay:true};
  } catch {
    return {relay:false};
  }
}

// Share one launch request with the drawer, scoped to the paired computer.
let last;
function readHealth(url, instance) {
  const now = Date.now();
  if (last?.url === url && last.instance === instance && now < last.until) return last.promise;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4000);
  const entry = {url, instance, until:now + 4000};
  entry.promise = checkRelay(url, controller.signal, instance).then(result => {
    clearTimeout(timeout);
    entry.until = result.relay ? Date.now() + 3000 : 0;
    return result;
  });
  last = entry;
  return entry.promise;
}

function useStartupHealth(React, device) {
  const url = device?.relayHealthUrl;
  const instance = device?.relayInstance;
  React.useEffect(() => {
    if (url && instance) readHealth(url, instance);
  }, [url, instance]);
}

function connectionState(device, relay, reported, link = {}) {
  if (device.credentialState || link.phase === 'revoked') return {mode:'需要配对', relay, computer:undefined};
  if (link.phase === 'readonly') return {mode:'仅可查看', relay, computer:undefined};
  if (link.phase === 'network') return {mode:'手机无网络', relay:undefined, computer:undefined};
  if (link.phase === 'ready') {
    const local = link.channel === 'lan';
    return {mode:local ? '局域网模式' : '中继模式', relay:local ? relay : true, computer:true};
  }
  // The edge can report a registered tunnel while this phone is unable to use it.
  const down = link.phase === 'offline';
  const mode = down ? '未连接' : link.phase === 'recovering' ? '正在重连' : '连接中';
  return {mode, relay, computer:down && reported === false && relay === true ? false : undefined};
}

module.exports = {relayHealthUrl, checkRelay, readHealth, useStartupHealth, connectionState};
