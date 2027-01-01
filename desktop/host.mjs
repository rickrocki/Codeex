// Independent Codeex runtime. Set the data home BEFORE importing any mobile
// module. Several original modules capture paths when they are first loaded.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import net from 'node:net';
import { addresses, input, makeConfig, panel } from './panel.mjs';
import { createRequire } from 'node:module';
import { EventEmitter } from 'node:events';
import { once } from 'node:events';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const root = process.env.CODEEX_HOME || path.join(process.env.LOCALAPPDATA ||
  path.join(os.homedir(), '.local', 'share'), 'Codeex');
export const data = path.join(root, 'data');
const settings = path.join(data, 'relay.json');
const activeFile = path.join(data, 'host.json');
const writeFile = (file, obj) => {
  const tmp = file + '.' + randomBytes(8).toString('hex') + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(obj) + '\n', { flag: 'wx', mode: 0o600 });
  fs.renameSync(tmp, file);
};
const json = file => JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
const address = '127.0.0.1';
const failure = (res, status = 404) => {
  if (res.headersSent) { res.destroy(); return; }
  res.writeHead(status, { 'content-type': 'application/json', 'cache-control': 'no-store' });
  res.end('{"ok":false}');
};
const error = code => Object.assign(new Error(code), { code });

function selectHome() {
  if (!path.isAbsolute(root)) throw error('INVALID_HOME');
  fs.mkdirSync(data, { recursive: true, mode: 0o700 });
  process.env.DSH_HOME = data;
  process.env.DEVICE_CREDENTIALS_FILE = path.join(data, 'relay-device-credentials.json');
  for (const key of ['DSH_SIDECAR_TOKEN','DSH_SIDECAR_PARENT_PORT','DSH_WEB_UPSTREAM_CA_FILE',
                    'DSH_WEB_UPSTREAM_SCHEME','DSH_WEB_UPSTREAM_SERVERNAME']) delete process.env[key];
}

// Only the initial transport configuration is copied. In particular we do not
// inherit the identity, device list, history key, LAN secret, QR or LAN port.
export function initialize({ relay = null, name, lan = true, port = 51888, discovery = true } = {}) {
  selectHome();
  const core = require('../lib/relay/core.js');
  if (path.resolve(core.STATE_FILE) !== path.resolve(settings)) throw error('DATA_HOME_MISMATCH');
  if (fs.existsSync(settings)) {
    const saved = json(settings);
    if (!saved.instanceId || !saved.lanSecret || !saved.historyKey || !saved.pairingTicket ||
        saved.instanceId === relay?.instanceId) throw error('CHECK_EXISTING_IDENTITY');
    return false;
  }
  if (fs.existsSync(process.env.DEVICE_CREDENTIALS_FILE)) throw error('MISSING_IDENTITY');
  const state = core.defaultState();
  state.name = name || ('Codex · ' + os.hostname());
  state.historyKey = core.genHistoryKey();
  state.onboarded = true;
  state.pairingPolicy = 'code';
  state.publicRelayFallback = false;
  state.enabled = true;
  state.lanEnabled = lan;
  state.lanDiscoveryEnabled = discovery;
  state.lanPort = Number(relay?.lanPort) === port ? port + 1 : port;
  state.lanPortFixed = false;
  if (relay) {
    const routes = addresses(core.relayAddressesOf(relay).relayUrls);
    core.applyRelayAddressPatch(state, { relayUrls: routes });
    if (relay.registerSecret) state.registerSecret = relay.registerSecret;
    if (relay.license) state.license = relay.license;
    if (relay.ipVersionPolicy) state.ipVersionPolicy = relay.ipVersionPolicy;
    if (relay.pairingTier) state.pairingTier = relay.pairingTier;
    if (relay.pairingPolicy) state.pairingPolicy = relay.pairingPolicy;
    state.lanEnabled = lan && relay.lanEnabled !== false;
    state.lanDiscoveryEnabled = discovery && relay.lanDiscoveryEnabled !== false;
  }
  fs.writeFileSync(settings, JSON.stringify(state) + '\n', { flag: 'wx', mode: 0o600 });
  return true;
}

const ok = value => ({ result: { ok: true, value } });
const unavailable = () => ({ result: { ok: false, error: {
  code: 'codex-only', message: '此设备只连接 Codex。请切换到已配对的 DSH 设备。'
} } });
function codexBase() {
  // A missing optional provider must not block the Codex catalog.
  const empty = async () => ok({ items: [] });
  const wait = async function* (_, signal) {
    if (signal && !signal.aborted) await new Promise(done =>
      signal.addEventListener('abort', done, { once: true }));
  };
  const proxy = {};
  const { ENDPOINTS } = require('../lib/mobile/host-bridge/endpoints.js');
  for (const key of Object.keys(ENDPOINTS)) {
    const [domain, method] = key.split('.');
    (proxy[domain] ||= {})[method] = unavailable;
  }
  Object.assign(proxy.sessions, { list: empty, search: empty });
  proxy.workspace.list = empty;
  for (const key of ['agentPresets', 'skills', 'subagents']) if (proxy[key]) proxy[key].list = empty;
  proxy.events = { mux: wait, host: wait };
  proxy.respond = () => ({ accepted: false });
  return proxy;
}

function context(port, routes, upgrades, releases, errors, isolatedTest) {
  const base = codexBase();
  const plugin = require('../package.json');
  const registry = new Map([['dshMobilePluginRuntime', {
    status: () => ({ version: plugin.version, source: 'codeex', autoUpdate: false,
      swapping: false, checking: false, lastError: null }),
  }]]);
  // Integration tests exercise the local protocol without using a public
  // notification endpoint. Production keeps the original push behavior.
  if (isolatedTest) registry.set('dshMobileTransportControl', {
    client: { snapshot: () => null, sync: async () => {} },
  });
  const events = new EventEmitter();
  const register = table => route => {
    if (!route?.path || typeof route.handler !== 'function' || table.has(route.path)) {
      errors.add('route-registration');
      throw error('DUPLICATE_ROUTE');
    }
    table.set(route.path, route);
    return () => table.delete(route.path);
  };
  const tools = { register: () => () => {} };
  const ctx = {
    webServer: { host: address, port, register: register(routes), registerUpgrade: register(upgrades) },
    logger: { warn: () => {}, info: () => {}, error: () => {}, debug: () => {} },
    isolate: () => ctx,
    reflect: { provide(name, value) { registry.set(name, value); } },
    get(name) { return name === 'apiProxy' ? base : registry.get(name); },
    get apiProxy() { return registry.get('apiProxy'); },
    get tools() { return tools; },
    on(name, fn) { events.on(name, fn); return () => events.off(name, fn); },
    inject() { return () => {}; },
    effect(fn) {
      const close = fn();
      if (typeof close === 'function') releases.push(close);
      return close;
    },
  };
  return ctx;
}

function privateCall(req, key) {
  const given = req.headers['x-codeex-control'];
  return !!given && typeof given === 'string' && given.length === key.length &&
    /^[0-9a-f]{64}$/.test(given) && timingSafeEqual(Buffer.from(given), Buffer.from(key)) &&
    !req.headers.origin && !req.headers['x-dsh-via'] && !req.headers['x-dsh-instance'];
}

const internal = '/api/relay/internal/';
const prefix = '/api/mobile/v1/';
const localApi = new Set(['status','pairing','update/status','config','reconnect','regenerate',
  'devices','devices/revoke','devices/permissions']);
const reply = (res, obj) => {
  res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' });
  res.end(JSON.stringify(obj));
};
async function lockHome() {
  // The OS releases the pipe on process exit, even after a hard crash. No
  // stale lock files or trusting a possibly recycled PID on Windows.
  const lock = net.createServer(socket => socket.destroy());
  const folder = fs.realpathSync.native(data);
  const id = createHash('sha256').update(process.platform === 'win32' ? folder.toLowerCase() : folder)
    .digest('hex').slice(0, 32);
  const pipe = process.platform === 'win32' ? '\\\\.\\pipe\\Codeex.Host.' + id
    : process.platform === 'linux' ? '\0codeex-host-' + id : path.join(data, '.host.sock');
  lock.listen({ path: pipe, exclusive: true });
  try { await once(lock, 'listening'); }
  catch (e) { throw e.code === 'EADDRINUSE' ? error('ALREADY_RUNNING') : e; }
  return lock;
}
const updateProtocol = 1;
function mobileBusy(runtime) {
  return !!(runtime.active.size || runtime.locks.size || runtime.cards.size || runtime.creating.size ||
    runtime.sidebarWrites.size || runtime.pendingInputs.size);
}

// Only work managed by this supervisor blocks an ordinary tray exit.
// Desktop-only conversations can continue in the independent Codex process.
export function trayExitStatus(runtime, inFlight = 0) {
  const transferring = runtime.transfers.busy();
  const queued = Array.from(runtime.control.waiting.values()).some(batch => batch.length);
  const pending = !!(runtime.cards.size || runtime.asyncQuestions.sessions.size || queued);
  const idle = !(inFlight || mobileBusy(runtime) || transferring || pending);
  return {idle, active: runtime.active.size, transferring, pending};
}

// Do not detach a phone-owned turn or drop a pending answer. A compatible
// desktop keeps the shared app-server alive with its own connection.
export function canSwitch(runtime, desktop, protocol, inFlight = 0) {
  if (protocol !== updateProtocol || inFlight || mobileBusy(runtime) || runtime.transfers.busy() ||
      runtime.asyncQuestions.sessions.size || desktop.failed) return false;
  return !desktop.owners.size || (desktop.shared && runtime.client.shared && !!runtime.client.ready);
}

export async function start({ engine = {}, log = () => {}, allowTest = false, onStop, trial = false } = {}) {
  selectHome();
  if (!fs.existsSync(settings)) throw error('INITIALIZE_FIRST');
  initialize();
  const { applyCodeex } = await import('../lib/impl.js');
  const { runtimeOf } = require('../lib/mobile/codex/registry.js');
  const routes = new Map(), upgrades = new Map(), errors = new Set(), releases = [];
  const key = randomBytes(32).toString('hex');
  const lock = await lockHome();
  let ready = false, closing = false, ctx, connectedDeviceIds;
  let inFlight = 0;
  // The installer publishes the selector only after probing this exact
  // worker. No phone request can write to a candidate before that commit.
  const staging = () => {
    if (trial) {
      try {
        const record = json(path.join(root, 'installed.json'));
        if (record.protocol === updateProtocol && record.service === path.basename(process.cwd()) &&
            path.resolve(root, record.service) === process.cwd()) trial = false;
      } catch {}
    }
    return trial;
  };
  const shutdown = async () => {
    if (closing) return;
    closing = true;
    ready = false;
    server.close();
    for (const close of releases.reverse()) {
      try { await close(); } catch { errors.add('cleanup'); }
    }
    server.closeAllConnections();
    for (const s of sockets) s.destroy();
    try { if (json(activeFile).key === key) fs.unlinkSync(activeFile); } catch {}
    lock.close();
  };
  const server = http.createServer(async (req, res) => {
    try {
      const url = req.url.split('?')[0];
      const admin = privateCall(req, key);
      if (!ready && !url.startsWith(internal)) return failure(res, 503);
      if (staging() && !url.startsWith(internal) && !(admin &&
          (url === '/codeex/update-status' || url === '/codeex/stop' || url === '/api/relay/status')))
        return failure(res, 503);
      if (admin && url === '/codeex/island' && req.method === 'GET') {
        const engine = new URL(req.url,'http://127.0.0.1').searchParams.get('engine');
        return reply(res, await require('./workbench.cjs').island(ctx,engine));
      }
      if (admin && url === '/codeex/workbench' && req.method === 'POST') {
        const {readRawBody} = require('../lib/shared/http-util.js');
        const maxBytes = 15 * 1024 * 1024;
        if (Number(req.headers['content-length']) > maxBytes) {
          req.resume();
          return reply(res,{ok:false,error:'指令与附件过大，请拆分发送。'});
        }
        // Decode UTF-8 only after joining chunks. A long paste may split a
        // Chinese file name or instruction in the middle of a character.
        const raw = await readRawBody(req,maxBytes);
        let request;
        try { if(raw) request = JSON.parse(raw.toString('utf8')); } catch {}
        if (!request || typeof request.op !== 'string') return failure(res, 400);
        const write = !['list','history','options','cache','search','imagePreview'].includes(request.op);
        if (write) inFlight++;
        try {
          const data = request.engine === 'deepseek'
            ? await (require('../lib/mobile/agent-registry.js').get(ctx,'deepseek')?.workbench(request)
              ?? require('../lib/mobile/desktop-pipe.js').forward(request))
            : await require('./workbench.cjs').dispatch(ctx,request);
          return reply(res,{ok:true, data});
        } catch (e) {
          return reply(res,{ok:false,error:e.desktopMessage || (e.name==='CodexError' ? e.message : '读取失败，请检查本机 Codex 或刷新会话。')});
        } finally { if (write) inFlight--; }
      }
      if (admin && url === '/codeex/exit-status' && req.method === 'GET') {
        return reply(res, trayExitStatus(runtimeOf(ctx), inFlight));
      }
      if (admin && url === '/codeex/update-status' && req.method === 'GET') {
        const runtime = runtimeOf(ctx);
        const status = await runtime.diagnostics();
        const desktop = await runtime.desktop.status(true);
        const state = await query({ port: server.address().port, key }, 'status');
        return reply(res, { pid: process.pid, protocol: updateProtocol, trial,
          ready: status.ready && state.sidecar?.state === 'healthy' && !desktop.failed,
          shared: Boolean(desktop.shared && runtime.client.shared && runtime.client.ready),
          idle: canSwitch(runtime, desktop, updateProtocol, inFlight) });
      }
      if (admin && url === '/codeex/panel' && req.method === 'GET') {
        return reply(res, await panel(route => query({ port: server.address().port, key }, route), json(settings), connectedDeviceIds));
      }
      if (admin && url === '/codeex/transfer' && req.method === 'POST') {
        const { readJsonBody } = require('../lib/shared/http-util.js');
        return reply(res, runtimeOf(ctx).transfers.run(await readJsonBody(req, 360 * 1024)));
      }
      if (admin && url === '/codeex/config' && req.method === 'POST') {
        const patch = makeConfig(await input(req), json(settings));
        const state = await query({ port: server.address().port, key }, 'config', patch);
        return reply(res, { ok: !state.applyError });
      }
      if (admin && url === '/codeex/status' && req.method === 'GET') {
        const runtime = runtimeOf(ctx);
        const result = await runtime.diagnostics();
        return reply(res, { ...result, engine: 'codex', version: 1, pid: process.pid,
          projects: runtime.catalog.projects.size, warnings: [...errors] });
      }
      if (admin && url === '/codeex/stop' && req.method === 'POST') {
        const runtime = runtimeOf(ctx);
        const options = await input(req);
        if (options.update && !canSwitch(runtime, await runtime.desktop.status(true), options.protocol, inFlight))
          return failure(res, 409);
        if (!ready || (options.tray ? !trayExitStatus(runtime, inFlight).idle : mobileBusy(runtime)))
          return failure(res, 409);
        ready = false;
        res.once('finish', () => setImmediate(onStop || shutdown));
        reply(res, { ok: true });
        return;
      }
      if (admin && url === '/codeex/qr' && req.method === 'GET') {
        const data = await query({ port: server.address().port, key }, 'pairing');
        if (!data.ok || !data.text || json(settings).pairingPolicy !== 'code') return failure(res, 409);
        const qr = await require('qrcode').toBuffer(data.text, { type: 'png', errorCorrectionLevel: 'M', scale: 6, margin: 4 });
        res.writeHead(200, { 'content-type': 'image/png', 'cache-control': 'no-store' });
        return res.end(qr);
      }
      if (!(url.startsWith(prefix) || url === '/__lan_pair' || url.startsWith(internal) ||
          (admin && url.startsWith('/api/relay/') && localApi.has(url.slice(11))))) return failure(res);
      const route = routes.get(url);
      if (!route) return failure(res);
      if (url.startsWith(prefix) && (req.method !== 'GET' || url.endsWith('/session/file'))) {
        inFlight++;
        res.once('close', () => { inFlight--; });
      }
      await route.handler(req, res);
    } catch (e) {
      log('request', e);
      failure(res, e.code === 'INVALID_PANEL_REQUEST' ? 400 : 500);
    }
  });
  const sockets = new Set();
  server.on('connection', socket => {
    sockets.add(socket);
    socket.once('close', () => sockets.delete(socket));
  });
  server.on('upgrade', (req, socket, head) => {
    const url = req.url.split('?')[0];
    const route = upgrades.get(url);
    if (!ready || staging() || !route || !url.startsWith(prefix)) return socket.destroy();
    try { Promise.resolve(route.handler(req, socket, head)).catch(() => socket.destroy()); }
    catch { socket.destroy(); }
  });
  try {
    server.listen(0, address);
    await once(server, 'listening');
    const port = server.address().port;
    ctx = context(port, routes, upgrades, releases, errors, allowTest);
    if ((!allowTest && process.platform === 'win32') || engine.harness) {
      const driver = require('../lib/mobile/local-agents.js').installHarness(ctx,ctx.get('apiProxy'),engine.harness);
      releases.push(driver.close);
    }
    applyCodeex(ctx, { ...engine, independent: true, localOnly: !allowTest || !!engine.localOnly,
      staging, observeMux: read => { connectedDeviceIds = read; } });
    // A candidate update can inspect the shared queue, but only the selected
    // service may submit a deferred turn.
    runtimeOf(ctx).control.canDeliver = () => ready && !closing && !staging();
    const { TransferStore } = require('../lib/mobile/transfer.js');
    const { credentialsEntry } = require('../lib/shared/credentials-entry.js');
    const { instanceId } = json(settings);
    const transfers = new TransferStore(path.join(data, 'transfer-v1'),
      () => credentialsEntry().listDevices(instanceId));
    runtimeOf(ctx).transfers = transfers;
    releases.push(() => transfers.close());
    for (const route of ['sessions','workspaces','status','session/messages','session/send','session/stream','pair']) {
      if (!routes.has(prefix + route)) throw error('ROUTES_INCOMPLETE');
    }
    if (!upgrades.has(prefix + 'mux') || !runtimeOf(ctx)) throw error('NO_RUNTIME');
    ready = true;
    const endpoint = { key, port, pid: process.pid };
    writeFile(activeFile, endpoint);
    return { close: shutdown, endpoint, ...(allowTest ? { ctx, routes, upgrades } : {}) };
  } catch (e) {
    await shutdown();
    throw e;
  }
}

export async function query(endpoint, route, payload) {
  const target = endpoint || json(activeFile);
  if (!Number.isInteger(target.port) || target.port < 1 || target.port > 65535 ||
      !/^[a-f0-9]{64}$/.test(target.key)) throw error('BAD_CONTROL_ENDPOINT');
  const pathName = route.startsWith('/') ? route : '/api/relay/' + route;
  const response = await fetch('http://' + address + ':' + target.port + pathName, {
    redirect: 'error', signal: AbortSignal.timeout(30000),
    method: payload === undefined ? 'GET' : 'POST',
    headers: { 'x-codeex-control': target.key, 'content-type': 'application/json' },
    body: payload === undefined ? undefined : JSON.stringify(payload),
  });
  if (!response.ok) throw error('HTTP_' + response.status);
  return response.json();
}

async function main() {
  const action = process.argv[2];
  if (action === 'init') {
    const source = process.argv[3];
    console.log(initialize({ relay: source ? json(source) : null }) ? 'initialized' : 'preserved');
    return;
  }
  if (action === 'status') {
    const [info, state, devices] = await Promise.all([query(null, '/codeex/status'), query(null, 'status'), query(null, 'devices')]);
    console.log(JSON.stringify({ ...info, relay: state.tunnel?.state, lan: state.lan?.state,
      devices: devices.devices?.length || 0, mirror: state.mirror?.ok, sidecar: state.sidecar?.state }));
    return;
  }
  if (action === 'stop') { await query(null, '/codeex/stop', {}); return; }
  if (action !== 'run') throw error('USAGE');
  // The desktop supervisor owns the single-instance mutex. A dedicated stdin
  // pipe also lets a crashed supervisor take its children down with it.
  let stopping = false;
  const host = await start({ onStop: close, trial: process.argv.includes('--trial') });
  async function close() {
    if (stopping) return;
    stopping = true;
    setTimeout(() => process.exit(0), 5500).unref();
    await host.close();
    process.exit(0);
  }
  process.on('SIGINT', close);
  process.on('SIGTERM', close);
  if (process.argv.includes('--supervised')) {
    if (process.stdin.readableEnded || process.stdin.destroyed) return close();
    process.stdin.on('end', close);
    process.stdin.resume();
  }
}
if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  main().catch(e => {
    process.stderr.write('Pilot startup failed (' + (/^[A-Z0-9_]+$/.test(e.code || '') ? e.code : 'FAILED') + ')\n');
    process.exit(1);
  });
}
