'use strict';

// Private stdio only. The phone never supplies an executable, RPC name, profile or server URL.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawn } = require('node:child_process');
const { EventEmitter } = require('node:events');
const { createInterface } = require('node:readline');

class CodexError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

function executable() {
  if (process.platform !== 'win32') return 'codex';
  // Prefer the CLI shipped with Codex Desktop: an older global npm install
  // cannot decode some items written by a newer Desktop app-server.
  const desktop = path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local'),
    'OpenAI', 'Codex', 'bin');
  let builds = [];
  try {
    builds = fs.readdirSync(desktop, { withFileTypes: true })
      .filter(entry => entry.isDirectory() && /^[0-9a-f]{12,64}$/i.test(entry.name))
      .map(entry => path.join(desktop, entry.name, 'codex.exe'))
      .filter(file => fs.existsSync(file))
      .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
  } catch { /* npm-only install */ }
  // A desktop host does not necessarily inherit npm.cmd's interactive PATH.
  const npm = path.join(process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming'), 'npm');
  const arch = process.arch === 'arm64' ? 'arm64' : 'x64';
  const triple = arch === 'arm64' ? 'aarch64-pc-windows-msvc' : 'x86_64-pc-windows-msvc';
  const vendor = path.join(npm, 'node_modules', '@openai', 'codex', 'node_modules',
    '@openai', 'codex-win32-' + arch, 'vendor', triple);
  const candidates = [
    ...builds,
    path.join(vendor, 'bin', 'codex.exe'), path.join(vendor, 'codex', 'codex.exe'),
    ...String(process.env.PATH || '').split(';').filter(p => path.isAbsolute(p)).map(p => path.join(p, 'codex.exe')),
  ];
  const binary = candidates.find(p => fs.existsSync(p));
  if (!binary) throw new CodexError('codex-missing', '电脑上没有找到 Codex CLI，请检查安装。');
  return binary;
}

const unavailable = () => new CodexError('codex-disconnected', '本机 Codex 已断开，重新打开会话后再试。');

function rpcError(error) {
  // The upstream error may include prompts, provider URLs or authorization headers.
  const message = String(error?.message || '');
  if (/^thread [\da-f-]+ already has an active writer\b/i.test(message)) {
    return new CodexError('codex-writer', '此会话已在桌面打开。请在当前任务结束后完全退出并重新打开 Codex，再从手机继续。');
  }
  if (/account|log[ -]?in|unauthori[sz]ed|authenticat|401\b/i.test(message)) {
    return new CodexError('codex-auth', '请先在电脑上登录 Codex。');
  }
  if (/thread not found|no rollout|not materialized|not loaded|no conversation/i.test(message)) {
    return new CodexError('session-not-found', '此 Codex 会话已移除，或尚未保存。');
  }
  if (/(?:thread|turn|conversation).{0,80}(?:already.{0,32}(?:active|running)|in progress|busy)/i.test(message)) {
    return new CodexError('codex-busy', '此会话正在处理另一条消息，请稍后再试。');
  }
  return new CodexError('codex-rpc', '本机 Codex 未能执行本次操作，请检查电脑端状态。');
}

class CodexClient extends EventEmitter {
  constructor({ command, args, cwd, env } = {}) {
    super();
    this.command = command;
    this.args = args || ['app-server', '--listen', 'stdio://'];
    this.cwd = cwd || os.homedir();
    this.env = env;
    this.seq = 0;
    this.pending = new Map();
    this.child = null;
    this.ready = null;
    this.disposed = false;
  }

  async connect() {
    if (this.disposed) throw unavailable();
    if (this.ready) return this.ready;
    const child = spawn(this.command || executable(), this.args, {
      shell: false, windowsHide: true, cwd: this.cwd, env: this.env,
      stdio: ['pipe', 'pipe', 'ignore'],
    });
    this.child = child;
    const lines = createInterface({ input: child.stdout, crlfDelay: Infinity });
    const disconnected = () => {
      if (this.child !== child) return;
      this.child = null;
      this.ready = null;
      lines.close();
      child.stdin.destroy();
      child.stdout.destroy();
      for (const { reject } of this.pending.values()) reject(unavailable());
      this.pending.clear();
      this.emit('disconnect');
      if (child.exitCode == null && !child.killed) child.kill();
    };
    child.on('error', disconnected);
    child.stdin.on('error', disconnected);
    child.stdout.on('error', disconnected);
    child.once('exit', disconnected);
    lines.once('close', disconnected);
    lines.on('line', line => {
      if (this.child !== child || !line) return;
      let frame;
      try { frame = JSON.parse(line); } catch { return; }
      if (frame.method) {
        if (frame.id == null) this.emit('notification', frame.method, frame.params || {});
        else {
          const respond = (result, error) => {
            if (this.child === child) this.write({ id: frame.id, ...(error ? { error } : { result }) });
          };
          if (!this.emit('request', frame.method, frame.params || {}, respond, frame.id)) {
            respond(null, { code: -32601, message: 'Unsupported request' });
          }
        }
        return;
      }
      const entry = this.pending.get(frame.id);
      if (!entry) return;
      this.pending.delete(frame.id);
      if (frame.error) entry.reject(rpcError(frame.error));
      else entry.resolve(frame.result);
    });
    this.ready = this.request('initialize', {
      clientInfo: { name: 'aihub_mobile', title: 'Codeex', version: '1.0.0' },
      // Current Codex Desktop rollouts require thread/turns/list for history.
      capabilities: { experimentalApi: true },
    }, 12000).then(() => this.write({ method: 'initialized' })).catch(error => {
      disconnected();
      throw error;
    });
    return this.ready;
  }

  write(message) {
    const stream = this.child?.stdin;
    if (!stream?.writable) throw unavailable();
    stream.write(JSON.stringify(message) + '\n');
  }

  request(method, params, timeout) {
    const id = ++this.seq;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new CodexError('codex-timeout', '等待本机 Codex 超时，请先刷新会话确认进度。'));
      }, timeout);
      timer.unref?.();
      this.pending.set(id, {
        resolve: value => { clearTimeout(timer); resolve(value); },
        reject: err => { clearTimeout(timer); reject(err); },
      });
      try { this.write({ id, method, params }); }
      catch (err) {
        clearTimeout(timer);
        this.pending.delete(id);
        reject(err);
      }
    });
  }

  async call(method, params = {}, timeout = 20000) {
    await this.connect();
    return this.request(method, params, timeout);
  }

  dispose() {
    this.disposed = true;
    const child = this.child;
    if (!child) return;
    child.stdin.end();
    const timer = setTimeout(() => {
      if (this.child === child && child.exitCode == null && !child.killed) child.kill();
    }, 2000);
    timer.unref?.();
    child.once('exit', () => clearTimeout(timer));
  }
}

module.exports = { CodexClient, CodexError, executable };
