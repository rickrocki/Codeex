'use strict';

// The same-user AIHub launcher publishes only its own ephemeral endpoint
// inside this Codex home. No port, system pipe enumeration or Desktop secrets.
const path = require('node:path');
const fs = require('node:fs');
const net = require('node:net');
const os = require('node:os');
const { randomUUID } = require('node:crypto');
const { CodexError } = require('./client.js');
const { idPattern } = require('./registry.js');

const changed = () => new CodexError('codex-turn-changed', '电脑端任务刚刚切换，请刷新对话，确认后再发。');
const probeFailed = () => new CodexError('codex-status-unavailable', '暂时无法确认电脑端连接，消息尚未转发。请稍后重试。');
const uncertain = () => new CodexError('codex-unconfirmed', '尚未收到电脑端回执，请刷新对话核对消息。');
const unavailable = () => new CodexError('codex-owner-missing', '这轮任务由未接入的电脑进程启动。请在本轮结束后重新打开桌面端，后续任务就能接收补充指令。');

// A marker can survive a hard shutdown. Only a missing pipe *before*
// connecting to a status probe can be treated as an absent peer.
const missingPipe = Symbol('missing desktop pipe');

function localRequest(name, request, timeout, stream, retryConnect = true) {
  return new Promise((resolve, reject) => {
    if (!/^AIHub\.Codex\.v1\.[0-9a-f]{32}$/.test(name)) return reject(unavailable());
    const socket = net.createConnection('\\\\.\\pipe\\' + name);
    let sent = false;
    let streaming = false;
    const timer = setTimeout(() => socket.destroy(), timeout);
    const finish = () => {
      clearTimeout(timer);
      if (!socket.destroyed) socket.destroy();
      if (streaming) {
        streaming = false;
        stream.close();
      }
      reject(sent && ['steer', 'start', 'interrupt'].includes(request.op) ? uncertain() : unavailable());
    };
    socket.once('connect', () => {
      sent = true;
      socket.write(JSON.stringify(request) + '\n');
    });
    socket.once('error', error => {
      if (request.op === 'status' && !sent && error.code === 'ENOENT') resolve(missingPipe);
      finish();
    });
    socket.once('close', finish);
    socket.setEncoding('utf8');
    let raw = '';
    socket.on('data', data => {
      raw += data;
      if (raw.length > (stream ? 18 * 1024 * 1024 : 512 * 1024)) return finish();
      let end;
      while ((end = raw.indexOf('\n')) >= 0) {
        let value;
        try { value = JSON.parse(raw.slice(0, end)); } catch { return finish(); }
        raw = raw.slice(end + 1);
        if (streaming) {
          if (value?.params?.threadId === request.threadId) stream.notify(value.method, value.params);
          continue;
        }
        if (stream && value?.ok && !value.duplicate && typeof value.turnId === 'string' && value.turnId) {
          streaming = true;
          clearTimeout(timer);
          socket.setTimeout(35000, () => socket.destroy());
          stream.begin({ name, turnId: value.turnId }, value.startedAt, () => socket.destroy());
        }
        resolve(value);
        if (!streaming) return socket.destroy();
      }
    });
  }).catch(async error => {
    // A named pipe can be between listener instances immediately after the
    // status probe. Only retry opening the same pipe when no write happened.
    // localRequest reports every lost post-write response as codex-unconfirmed.
    if (!retryConnect || error.code !== 'codex-owner-missing' ||
        !['steer', 'start', 'interrupt'].includes(request.op)) throw error;
    await new Promise(resolve => setTimeout(resolve, 70));
    return localRequest(name, request, timeout, stream, false);
  });
}

// Retry only read-only discovery, never a write after a lost receipt.
// An observed live owner vetoes resuming, even if another probe failed.
async function confirmIdle(desktop, threadId) {
  let status = await desktop.status(true);
  if (status.owners.has(threadId)) throw changed();
  if (status.failed) {
    await new Promise(resolve => setTimeout(resolve, 120));
    status = await desktop.status(true);
    if (status.owners.has(threadId)) throw changed();
    if (status.failed) throw probeFailed();
  }
  return status;
}

class Desktop {
  constructor(home) {
    this.folder = path.join(home || process.env.CODEX_HOME || path.join(os.homedir(), '.codex'), 'aihub-local', 'active');
    this.current = { owners: new Map(), connected: false };
    this.at = 0;
  }

  async read() {
    const peers = process.platform === 'win32'
      ? await fs.promises.readdir(this.folder).catch(() => []) : [];
    const names = peers.filter(name => /^AIHub\.Codex\.v1\.[0-9a-f]{32}$/.test(name));
    const owners = new Map();
    const starters = [];
    let shared = false;
    let connected = false;
    let failed = false;
    const probe = name => localRequest(name, { op: 'status' }, 750).catch(() => null);
    const inspect = async name => {
      let value = await probe(name);
      if (value === missingPipe) {
        // A newly started listener may briefly be between pipe instances.
        await new Promise(resolve => setTimeout(resolve, 45));
        value = await probe(name);
        if (value === missingPipe) return;
      }
      if (value?.protocol !== 1 || !value.ok || !value.turns) { failed = true; return; }
      connected = true;
      if (value.shared === true) shared = true;
      if (value.resumeIdle === true) starters.push(name);
      for (const [threadId, turnId] of Object.entries(value.turns)) {
        if (!idPattern.test(threadId) || typeof turnId !== 'string' || !turnId) continue;
        const activity = value.progress?.[threadId];
        owners.set(threadId, owners.has(threadId) ? null : { name, turnId,
          ...(value.reconnecting?.[threadId] === turnId ? { reconnecting: true } : {}),
          ...(activity?.turnId === turnId ? { activity } : {}) });
      }
    };
    // Bound concurrency without hiding the live listener behind old markers.
    for (let i = 0; i < names.length; i += 24) {
      await Promise.all(names.slice(i, i + 24).map(inspect));
    }
    this.current = { connected, owners, failed, starters, shared };
    this.at = Date.now();
    return this.current;
  }

  async status(fresh = false) {
    if (!fresh && Date.now() - this.at < 850) return this.current;
    if (!this.reading) this.reading = this.read().finally(() => { this.reading = null; });
    return this.reading;
  }

  async prediction(threadId, expectedTurnId) {
    const status = await this.status();
    if (!status.connected || status.owners.has(threadId)) return;
    const replies = await Promise.all(status.starters.map(name =>
      localRequest(name, { op: 'prediction', threadId, expectedTurnId }, 500).catch(() => null)));
    const matching = replies.filter(r => r?.ok && r.sourceTurnId === expectedTurnId);
    return matching.find(r => typeof r.text === 'string' && r.text.length <= 2048 && r.text.trim()) ||
      matching.find(r => r.pending) || matching[0];
  }

  async steer(threadId, owner, input, clientUserMessageId) {
    if (!owner) throw changed();
    const reply = await localRequest(owner.name, {
      op: 'steer', threadId, input, expectedTurnId: owner.turnId,
      clientUserMessageId: clientUserMessageId || 'mobile:' + randomUUID(),
    }, 6000);
    if (reply?.ok === true && reply.turnId === owner.turnId) return;
    if (reply?.code === 'uncertain') throw uncertain();
    if (reply?.code === 'rejected') {
      throw new CodexError('codex-steer-rejected', '电脑端当前步骤无法接收补充指令，请稍后重试。');
    }
    throw changed();
  }

  async idleOwner(threadId) {
    const status = await confirmIdle(this, threadId);
    if (!status.starters?.length) return;
    const candidates = await Promise.all(status.starters.map(async name => {
      const reply = await localRequest(name, { op: 'probe', threadId }, 4000);
      if (!reply?.ok) throw probeFailed();
      if (reply.idle && reply.permissionPresets !== true) {
        throw new CodexError('codex-bridge-update', '请更新 Windows 版 Pilot 并重启 Codex，再从手机继续此会话。');
      }
      return reply.idle ? name : null;
    }));
    const matches = candidates.filter(Boolean);
    if (matches.length > 1) throw changed();
    return matches[0];
  }

  async start(name, threadId, expectedTurnId, input, clientUserMessageId, selection, stream, permission) {
    if (!name || !expectedTurnId) throw changed();
    const reply = await localRequest(name, {
      op: 'start', threadId, expectedTurnId, input, permission,
      clientUserMessageId: clientUserMessageId || 'mobile:' + randomUUID(),
      ...(selection ? { model: selection.model, effort: selection.reasoningEffort } : {}),
    }, 13500, stream);
    if (reply?.ok && reply.turnId) return reply;
    if (reply?.code === 'uncertain') throw uncertain();
    if (reply?.code === 'rejected') throw new CodexError('codex-start-rejected', '桌面未接受本次消息，请刷新查看当前会话。');
    throw changed();
  }

  async interrupt(threadId, owner) {
    const reply = await localRequest(owner.name, { op: 'interrupt', threadId, expectedTurnId: owner.turnId }, 6000);
    if (!reply?.ok) throw changed();
  }
}

module.exports = { Desktop, unavailable, changed, confirmIdle };
