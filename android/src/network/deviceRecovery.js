'use strict';

// Only successful paired requests and decoded events can confirm the host.
// A relay heartbeat by itself says nothing about the PC at the other end.
const traffic = new WeakMap();
const resets = new WeakMap();
const PROBE_MS = 12000;
const RECENT_MS = 15000;
const RESET_INTERVAL = 30000;

function received(api) {
  if (!api || !api.session || api.session.credentialRevokedAt) return;
  traffic.set(api, {at:Date.now(), instance:api.session.instanceId, device:api.session.deviceId});
}

function active(api) {
  const last = traffic.get(api);
  if (!last || !api.session || api.session.credentialRevokedAt ||
      last.instance !== api.session.instanceId || last.device !== api.session.deviceId) return false;
  const age = Date.now() - last.at;
  return age >= 0 && age < RECENT_MS;
}

// The round timer in useDeviceProbe does not release an individual device's
// in-flight slot. Bound each await even when native fetch ignores cancellation.
async function bounded(operation, ms = 3000, controller) {
  let handle;
  try {
    const deadline = new Promise((_, reject) => {
      handle = setTimeout(() => {
        reject(Object.assign(new Error('Device probe timed out'), {code:'probe-timeout'}));
        controller?.abort();
      }, ms);
    });
    return await Promise.race([operation(), deadline]);
  } finally {
    clearTimeout(handle);
  }
}

function status(api, options) {
  const controller = new AbortController();
  return bounded(() => api.status({...options, signal:controller.signal}), PROBE_MS, controller);
}

function recover(api, misses) {
  if (!api?.session || api.session.credentialRevokedAt || misses < 2 || active(api)) return;
  const now = Date.now();
  const last = resets.get(api);
  if (last != null && now >= last && now - last < RESET_INTERVAL) return;
  const mux = api.muxManager;
  // Do not tear down a write awaiting confirmation. On a second failed round
  // a silent subscription may be the only thing keeping the old socket busy.
  if (mux?.requests || mux?.connection?.client?.pending?.size) return;
  resets.set(api, now);
  api.resetRouteWindows?.();
  if (last != null && mux?.isOpen && mux.connection?.client?.streams?.size) mux.wake(true);
  if (mux?.retained) api.muxWarm?.();
}

function canIgnoreMiss(api, error) {
  if (!active(api)) return false;
  const status = error?.status || error?.details?.status;
  return status !== 401 && status !== 403 &&
    !/^(e2ee-|auth|device-|http-40[13])/.test(error?.code || '');
}

module.exports = {status, received, canIgnoreMiss, bounded, recover};
