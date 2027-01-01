'use strict';

// A separate, read-only projection. Never copy commands, paths, tool arguments,
// output, reasoning, or provider-supplied titles into a phone status line.
const labels = new Map([
  ['reasoning', ['正在思考']],
  ['commandExecution', ['正在运行命令', '运行了命令', '命令']],
  ['powershell', ['正在运行 PowerShell 命令', '运行了命令', '命令']],
  ['read', ['正在读取文件', '读取了文件', '读取']],
  ['listFiles', ['正在查看目录', '查看了目录', '查看目录']],
  ['search', ['正在搜索文件', '搜索了文件', '搜索']],
  ['fileChange', ['正在编辑文件', '编辑了文件', '编辑']],
  ['webSearch', ['正在搜索网页', '搜索了网页', '网页搜索']],
  ['imageView', ['正在查看图片', '查看了图片', '查看图片']],
  ['imageGeneration', ['正在生成图片', '生成了图片', '生成图片']],
  ['contextCompaction', ['正在整理上下文', '整理了上下文', '整理上下文']],
  ['tool', ['正在调用工具', '调用了工具', '工具调用']],
  ['test', ['正在运行测试', '运行了测试', '测试']],
  ['build', ['正在构建项目', '构建了项目', '构建']],
]);

function kindOf(item) {
  if (!item || typeof item.type !== 'string') return;
  // Rollout uses PascalCase, app-server uses camelCase.
  const type = item.type[0]?.toLowerCase() + item.type.slice(1);
  if (type === 'extension' && item.kind === 'image_gen.generation') return 'imageGeneration';
  if (type === 'mcpToolCall' || type === 'dynamicToolCall' || type === 'collabAgentToolCall') return 'tool';
  if (type === 'commandExecution') {
    const actions = item.commandActions ?? item.parsed_cmd;
    const action = Array.isArray(actions) && actions.length === 1 ? actions[0]?.type : item.action;
    if (['read', 'listFiles', 'search', 'test', 'build', 'powershell'].includes(action)) return action;
    if (action === 'list_files') return 'listFiles';
    // Only fixed categories can leave this function, never a matched substring.
    const raw = item.command;
    const command = Array.isArray(raw) ? raw.slice(0, 8).filter(s => typeof s === 'string')
      .map(s => s.slice(0, 4096)).join(' ').slice(0, 4096) : typeof raw === 'string' ? raw.slice(0, 4096) : '';
    if (command) {
      if (/\b(?:node(?:\.exe)?\s+--test|npm\s+test|pytest|cargo\s+test|go\s+test|python\s+-m\s+(?:unittest|pytest))\b/i.test(command)) return 'test';
      if (/\b(?:npm\s+run\s+build|gradlew(?:\.bat)?\s+\w*assemble\w*|cargo\s+build|build_codeex\.py)\b/i.test(command)) return 'build';
      if (/^\s*"?[^"\r\n]*?\b(?:powershell|pwsh)(?:\.exe)?"?(?:\s|$)/i.test(command)) return 'powershell';
    }
  }
  if (labels.has(type)) return type;
}

function summaryOf(counts) {
  if (!counts) return '';
  const parts = [];
  for (const [label, n] of counts) {
    parts.push(n === 1 ? label : label + ' ×' + n);
  }
  return parts.join(' · ');
}

let version = 0;
class Activity {
  constructor() {
    this.groups = new Map();
    this.tools = new Map();
    this.toolsVersion = 0;
    this.sequences = [];
    this.pending = new Map();
    this.listeners = new Set();
    this.seq = 0;
    this.changed();
  }

  changed() {
    this.version = ++version;
    for (const done of this.listeners) done();
  }

  connection(reconnecting) {
    if (!!this.reconnecting === reconnecting) return;
    this.reconnecting = reconnecting;
    this.changed();
  }

  // Attach to the last visible row. Neither starting nor finishing an action
  // advances the durable event cursor or changes any message ID.
  anchor(seq) {
    this.seq = seq;
    this.changed();
  }

  begin(item) {
    const kind = kindOf(item);
    if (!kind || !item.id || this.pending.has(item.id)) return;
    this.pending.set(item.id, kind);
    this.changed();
  }

  add(label) {
    if (!label || !this.seq) return;
    if (!this.groups.has(this.seq)) {
      if (this.sequences.length === this.groups.size) this.sequences.push(this.seq);
      this.groups.set(this.seq, new Map());
    }
    const group = this.groups.get(this.seq);
    group.set(label, (group.get(label) || 0) + 1);
  }

  complete(item) {
    const pending = this.pending.get(item.id);
    const kind = pending || kindOf(item);
    if (!kind || (!pending && kind === 'reasoning')) return false;
    if (item.status === 'inProgress' || item.status === 'in_progress') {
      this.begin(item);
      return false;
    }
    this.pending.delete(item.id);
    const tool = typeof item.tool === 'string' && item.tool ? item.tool.slice(0,128) : kind;
    if (this.seq && !['reasoning','contextCompaction'].includes(kind)) {
      const counts = this.tools.get(this.seq) || new Map();
      counts.set(tool,(counts.get(tool) || 0) + 1);
      this.tools.set(this.seq,counts);
      this.toolsVersion++;
    }
    const [, done, name] = labels.get(kind);
    const status = item.status;
    if (status === 'failed' || item.success === false || (item.exitCode ?? item.exit_code ?? 0) !== 0) {
      if (name) this.add(name + '失败');
    } else if (status === 'declined' || status === 'interrupted' || status === 'cancelled') {
      if (name) this.add(name + (status === 'declined' ? '未获批准' : '已停止'));
    } else if (done && (pending || status === 'completed' || ['imageView', 'contextCompaction', 'webSearch'].includes(kind))) {
      this.add(kind === 'tool' && tool !== kind ? tool : done);
    }
    if (pending || done) this.changed();
    return true;
  }

  end(status) {
    this.reconnecting = false;
    for (const kind of this.pending.values()) {
      const name = labels.get(kind)[2];
      if (name && status !== 'completed') this.add(name + '已停止');
    }
    this.pending.clear();
    this.anchor(0);
  }

  // One outstanding, abortable long poll per visible chat. A disconnected
  // client never holds an active turn, event cursor or RPC connection open.
  wait(since, signal, timeout = 3200) {
    if (since !== this.version || signal.aborted || this.listeners.size >= 24) return;
    return new Promise(resolve => {
      const done = () => {
        clearTimeout(timer);
        this.listeners.delete(done);
        signal.removeEventListener('abort', done);
        resolve();
      };
      const timer = setTimeout(done, timeout);
      this.listeners.add(done);
      signal.addEventListener('abort', done, { once: true });
    });
  }

  page(from, before, running, owner) {
    const items = [];
    const stage = running && (kindOf(owner?.activity) || [...this.pending.values()].at(-1));
    const reconnecting = running && (this.reconnecting || owner?.reconnecting);
    const live = reconnecting ? '电脑 Codex 正在重新连接，等待网络恢复' : stage ? labels.get(stage)[0] : '';
    const include = seq => seq >= from && (!before || seq < before);
    // Groups follow durable message order. Fork/rollback may replace or
    // truncate the map. Rebuild lazily, then seek the exclusive page end.
    if (this.sequences.length !== this.groups.size) this.sequences = [...this.groups.keys()];
    const seqs = this.sequences;
    let lo = 0, hi = seqs.length;
    if (before) {
      while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        if (seqs[mid] < before) lo = mid + 1;
        else hi = mid;
      }
    }
    const extra = live && this.seq && !this.groups.has(this.seq) && include(this.seq);
    const start = Math.max(0, hi - (extra ? 127 : 128));
    const hasMore = start > 0 && seqs[start - 1] >= from;
    for (let i = hi - 1; i >= start && seqs[i] >= from; i--) {
      const seq = seqs[i];
      items.push({ seq, text: summaryOf(this.groups.get(seq)), live: this.seq === seq ? live : '' });
    }
    items.reverse();
    if (extra) items.push({ seq: this.seq, text: '', live });
    if (reconnecting) {
      const anchor = items.find(item => item.seq === this.seq);
      if (anchor) anchor.reconnecting = true;
    }
    return { version: this.version, running, live, seq: this.seq, items, hasMore };
  }
}

module.exports = { Activity };
