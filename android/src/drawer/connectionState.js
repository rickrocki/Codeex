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

async function checkRelay(url, signal) {
  try {
    const response = await fetch(url, {
      signal, redirect: 'error', credentials: 'omit', headers: {'Cache-Control': 'no-cache'},
    });
    if (!response.ok || response.redirected || (response.url && response.url !== url)) return false;
    const health = await response.json();
    return health?.ok === true && health.service === 'dsh-mobile-relay';
  } catch {
    return false;
  }
}

// A failed relay cannot tell us whether the computer behind it is up.
// A working direct connection remains independent of relay availability.
function connectionState(device, relay) {
  const channel = device.connectionChannel;
  const local = channel === 'lan';
  const remote = channel === 'relay';
  let computer = device.credentialState ? undefined : device.online;
  if (remote && relay !== true && (relay === false || computer !== true)) computer = undefined;
  const mode = computer === true && (local || remote) ? (local ? '局域网模式' : '中继模式')
    : device.credentialState ? '需要配对' : device.online === false || (remote && relay === false) ? '未连接' : '连接中';
  return {mode, relay, computer};
}

module.exports = {relayHealthUrl, checkRelay, connectionState};
