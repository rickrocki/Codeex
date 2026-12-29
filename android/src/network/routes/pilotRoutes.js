'use strict';

// Only paired LAN and relay addresses are eligible. A previous app version may
// have persisted a loopback proxy as baseUrl. Never reuse it as a relay.
function clean(url) {
  const s = typeof url === 'string' ? url.trim().replace(/\/+$/, '') : '';
  return /^https?:\/\/[^/?#@\s]+(?:\/[^\s?#]*)?$/i.test(s) ? s : '';
}
function isLan(url) {
  const host = /^https?:\/\/(\[[^\]]+\]|[^/:]+)/i.exec(clean(url))?.[1] || '';
  return /^(?:10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.|169\.254\.|\[(?:f[cd][\da-f]{2}|fe[89ab][\da-f]):)/i.test(host) ||
    /^(?:[a-z\d-]+\.)+(?:lan|local)$/i.test(host);
}
function modeOf(mode) {
  return mode === 'lan' || mode === 'wan' ? mode : 'auto';
}
function relayUrls(session, values) {
  const urls = values || [session.relayBaseUrl, ...(Array.isArray(session.relayUrls) ? session.relayUrls : [])];
  return [...new Set(urls.map(clean).filter(url => url && !/^https?:\/\/(?:127\.|localhost(?:[:/]|$)|\[::1\])/i.test(url)))];
}
function candidates(session, relay, ledger, includeSuspended = false) {
  const mode = modeOf(session.channelMode);
  const result = [];
  function add(channel, url) {
    if (!url || result.some(item => item.url === url)) return;
    if (!includeSuspended && ledger?.isSuspended(channel, url)) return;
    result.push({channel, url});
  }
  const lan = clean(session.lanBaseUrl);
  if (mode !== 'wan' && isLan(lan)) add('lan', lan);
  if (mode !== 'lan') for (const url of relayUrls(session, relay)) add('relay', url);
  return result;
}
function pairTargets(invite) {
  const lan = [invite.lanBaseUrl, ...(invite.lanUrls || []), invite.mode !== 'relay' && invite.baseUrl];
  const relay = [invite.relayBaseUrl, ...(invite.relayUrls || []), invite.mode === 'relay' && invite.baseUrl];
  const direct = lan.map(clean).filter(isLan).map(base => ({mode: 'lan', base}));
  const remote = relayUrls(invite, relay).map(base => ({mode: 'relay', base}));
  const ordered = invite.mode === 'relay' ? remote.concat(direct) : direct.concat(remote);
  return ordered.filter((item, index) => ordered.findIndex(r => r.base === item.base) === index);
}
function normalize(session) {
  if (!session || typeof session !== 'object') return session;
  for (const key of Object.keys(session)) {
    if (/^(?:p2p|tailcat|tunnel|mqtt|ipv6|manualIpv6|manualTcp|cloudflare|tcp|customRoute|directUrl)/i.test(key)) delete session[key];
  }
  session.channelMode = modeOf(session.channelMode);
  if (session.lanBaseUrl && !isLan(session.lanBaseUrl)) delete session.lanBaseUrl;
  const current = clean(session.baseUrl);
  const previous = session.connectionChannel;
  if (!session.lanBaseUrl && isLan(current) && previous !== 'relay') session.lanBaseUrl = current;
  if (!session.relayBaseUrl && (previous === 'relay' || session.mode === 'relay' && !previous)) {
    session.relayBaseUrl = relayUrls(session, [current])[0];
  }
  const routes = candidates(session);
  const chosen = routes.find(item => item.url === current) || routes[0];
  session.baseUrl = chosen?.url || '';
  session.connectionChannel = chosen?.channel || 'unknown';
  return session;
}

module.exports = {clean, isLan, modeOf, relayUrls, candidates, pairTargets, normalize};
