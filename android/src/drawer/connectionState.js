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

function connectionState(device, relay, reported) {
  const local = device.connectionChannel === 'lan';
  const remote = device.connectionChannel === 'relay';
  if (device.credentialState) return {mode:'需要配对', relay, computer:undefined};
  if (local && device.online === true) return {mode:'局域网模式', relay, computer:true};
  // A disconnected tunnel says nothing about a separate LAN connection.
  if (relay === true && (reported === true || (remote && reported === false))) {
    return {mode:reported ? '中继模式' : '未连接', relay, computer:reported};
  }
  let computer = device.online;
  if (remote && relay !== true && (relay === false || computer !== true)) computer = undefined;
  const mode = computer === true && remote ? '中继模式'
    : device.online === false || (remote && relay === false) ? '未连接' : '连接中';
  return {mode, relay, computer};
}

module.exports = {relayHealthUrl, checkRelay, readHealth, useStartupHealth, connectionState};
