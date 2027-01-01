// Data shown to the local Windows application. Never return a registration
// secret, license, pairing code, ticket, or credential in a panel snapshot.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const bad = () => Object.assign(new Error('INVALID_PANEL_REQUEST'), { code: 'INVALID_PANEL_REQUEST' });

export function addresses(urls) {
  if (!Array.isArray(urls) || urls.length > 64) throw bad();
  return [...new Set(urls.map(url => {
    if (typeof url !== 'string' || url.length > 500 ||
        !/^https?:\/\/[^/?#\\\s]/i.test(url) || /[?#\\\s]/.test(url)) throw bad();
    let u;
    try { u = new URL(url); } catch { throw bad(); }
    if (!/^https?:$/.test(u.protocol) || u.username || u.password || !u.hostname) throw bad();
    return url.replace(/\/+$/, '');
  }))];
}

export function makeConfig(body, previous) {
  const urls = addresses(body.relayUrls);
  if (typeof body.lan !== 'boolean' || (!urls.length && !body.lan)) throw bad();
  if (typeof body.pairing !== 'boolean') throw bad();
  const next = { relayUrls: urls, lanEnabled: body.lan, pairingPolicy: body.pairing ? 'code' : 'deny' };
  // A changed destination must never receive the previous operator's secret.
  const changed = JSON.stringify(urls) !== JSON.stringify(previous.relayUrls);
  for (const [key, max] of [['registerSecret', 512], ['license', 200]]) {
    if (body[key] != null) {
      if (typeof body[key] !== 'string' || body[key].length > max) throw bad();
      next[key] = body[key];
    } else if (changed) next[key] = '';
  }
  return next;
}

export async function input(req) {
  const chunks = [];
  let length = 0;
  if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) throw bad();
  for await (const chunk of req) {
    if ((length += chunk.length) > 48000) throw bad();
    chunks.push(chunk);
  }
  try {
    const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (body && typeof body === 'object' && !Array.isArray(body)) return body;
  } catch {}
  throw bad();
}

// Only the local authenticated mux knows which paired devices hold a live
// channel. A relay tunnel, a LAN listener or a recent request cannot prove it.
function connectedPhones(read) {
  try {
    const ids = read?.();
    if (Array.isArray(ids)) return new Set(ids.filter(id => typeof id === 'string' && id));
  } catch {}
  return null;
}

export async function panel(call, saved, readConnections) {
  const [{ devices }, status] = await Promise.all([call('devices'), call('status')]);
  const { TIERS } = require('../lib/mobile/permissions.js');
  const live = connectedPhones(readConnections);
  const now = Date.now();
  const time = at => Number.isSafeInteger(at) && at > 0 && at <= now ? at : 0;
  const stale = status.sidecar?.state && status.sidecar.state !== 'healthy';
  return {
    engine: 'codex', name: saved.name, relayUrls: addresses(saved.relayUrls),
    relay: stale ? 'unknown' : status.tunnel?.state || 'unknown',
    lan: stale ? 'unknown' : status.lan?.state || 'unknown',
    connected: live ? devices.filter(d => live.has(d.deviceId)).length : null,
    lanEnabled: !!saved.lanEnabled, pairing: saved.pairingPolicy === 'code',
    enabled: !!saved.enabled, hasSecret: !!saved.registerSecret, hasLicense: !!saved.license,
    devices: devices.map(d => ({
      id: d.deviceId,
      connected: live ? live.has(d.deviceId) : null,
      lastSeenAt: time(d.lastSeenAt),
      lastInteractionAt: time(status.interactions?.[d.deviceId]),
      name: String(d.name || d.model || d.platform || '手机').replace(/[\x00-\x1f\u202a-\u202e]/g,'').slice(0,80),
      tier: !Array.isArray(d.permissions) ? 'full' : Object.keys(TIERS).find(tier =>
        TIERS[tier].length === d.permissions.length && TIERS[tier].every(p => d.permissions.includes(p))) || 'custom',
    })),
  };
}
