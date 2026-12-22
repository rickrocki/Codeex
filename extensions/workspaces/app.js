'use strict';

(() => {
  const byId = id => document.getElementById(id);
  const connection = window.__DSH_EXTENSION__ || {};
  const storage = window.__dshExtension?.storage;
  const serviceNames = { dsh: 'DSH', codex: 'Codex' };
  const paths = { lan: '局域网', relay: '中继', direct: '直连', tunnel: '隧道', p2p: '点对点', mux: '复用通道',
    ipv6: 'IPv6 直连', tcp: 'TCP 直连', 'preview-webapp': '预览' };
  const projects = byId('projects');
  const messages = byId('messages');
  const editor = byId('input');
  const search = byId('search');
  const tabState = () => ({ scroll: 0, open: new Set(), limits: new Map(), search: '' });
  const tabs = { dsh: tabState(), codex: tabState() };
  const localDrafts = new Map();
  const outbox = new Map();
  let tab = 'dsh';
  let chosen = false;
  let snapshot;
  let current;
  let createJob;
  let loading = false;
  let refreshTimer;
  let serial = 0;
  const uid = () => 'hub-' + Date.now().toString(36) + '-' + (++serial) + '-' + Math.random().toString(36).slice(2, 12);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function icon(id) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    const use = document.createElementNS(ns, 'use');
    svg.setAttribute('aria-hidden', 'true');
    use.setAttribute('href', '#i-' + id);
    svg.append(use);
    return svg;
  }

  function button(label, click, className = 'link') {
    const b = el('button', className, label);
    b.type = 'button';
    b.addEventListener('click', click);
    return b;
  }

  function busy(b, state) {
    b.disabled = state;
    b.classList.toggle('busy', state);
    b.setAttribute('aria-busy', String(state));
  }

  function notice(id, message, retry) {
    const box = byId(id);
    box.hidden = !message;
    box.replaceChildren();
    if (message) {
      box.append(el('span', '', message));
      if (retry) box.append(button('重试', retry));
      else box.append(button('知道了', () => notice(id)));
    }
  }

  // The bridge sends a single JSON message, then echoes its id on an app event.
  // A transport acknowledgement alone does not mean the inner operation succeeded.
  const pending = new Map();
  window.addEventListener('dsh-extension-reply', event => {
    const reply = event.detail || {};
    const waiting = pending.get(reply.id);
    if (!waiting) return;
    pending.delete(reply.id);
    clearTimeout(waiting.timer);
    const payload = reply.payload ?? reply.result ?? reply;
    const value = payload?.result ?? payload;
    if (reply.ok === false || payload?.ok === false || !value || value.ok !== true) {
      const code = value?.code || payload?.code || reply.code;
      const reason = code === 'extension-action-unknown' ? '电脑端尚未启用工作区扩展，请刷新或更新本机插件。'
        : code === 'message-too-large' ? '内容太长，请分段发送。'
        : code === 'forbidden' ? '当前设备没有执行这项操作的权限。' : '';
      const description = reason || value?.message || payload?.message || '无法完成请求，请检查手机与电脑的连接。';
      waiting.reject(new Error(description));
    } else waiting.resolve(value);
  });

  function action(params) {
    return new Promise((resolve, reject) => {
      const bridge = window.ReactNativeWebView;
      if (!bridge?.postMessage) return reject(new Error('请从 Codeex 的「工作区」扩展打开此页面。'));
      const id = uid();
      const message = JSON.stringify({ kind: 'action', id, action: 'workspace', params });
      if (new TextEncoder().encode(message).length > 64000) return reject(new Error('内容太长，请分段发送。'));
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new Error(['new', 'send', 'approve', 'answer'].includes(params.op)
          ? '电脑暂未回执，请先刷新并核对结果。' : '电脑响应超时，请检查连接。'));
      }, 25000);
      pending.set(id, { timer, resolve, reject });
      try { bridge.postMessage(message); }
      catch {
        clearTimeout(timer);
        pending.delete(id);
        reject(new Error('暂时无法联系电脑，请检查连接。'));
      }
    });
  }

  function age(time) {
    if (!time) return '';
    const d = new Date(Number.isFinite(time) && time < 1e11 ? time * 1000 : time);
    const minutes = Math.floor((Date.now() - d.getTime()) / 60000);
    if (!Number.isFinite(minutes)) return '';
    if (minutes < 1) return '刚刚';
    if (minutes < 60) return minutes + ' 分钟';
    if (minutes < 1440) return Math.floor(minutes / 60) + ' 小时';
    if (minutes < 10080) return Math.floor(minutes / 1440) + ' 天';
    return (d.getFullYear() === new Date().getFullYear() ? '' : d.getFullYear() + '/') + (d.getMonth() + 1) + '/' + d.getDate();
  }

  function deviceInfo() {
    const info = snapshot.connection || {};
    const routes = byId('routes');
    const channel = byId('channel');
    const relays = info.routes || [];
    const via = info.via === 'relay' && relays.length === 1 ? relays[0].kind : paths[info.via] || '已连接';
    channel.className = 'online';
    channel.textContent = via;
    byId('computer').textContent = info.name || connection.device?.name || '已配对的电脑';
    routes.replaceChildren();
    function row(title, value) {
      const node = el('div', 'route');
      node.append(el('span', '', title), el('span', '', value));
      routes.append(node);
    }
    row('当前连接', via);
    for (const relay of relays) row(relay.kind, relay.address);
    if (!relays.length) row('配置的中继', '无');
    row('电脑端 Codex 追加指令', snapshot.desktop ? '已连接' : '等待桌面端连接');
  }

  function setSearch(enabled) {
    byId('searchBar').hidden = !enabled;
    byId('searchToggle').setAttribute('aria-expanded', String(enabled));
    if (enabled) search.focus();
    else {
      tabs[tab].search = search.value = '';
      renderProjects();
    }
  }

  function switchTab(next, user = true) {
    if (!Object.prototype.hasOwnProperty.call(tabs, next)) return;
    tabs[tab].scroll = projects.scrollTop;
    if (next !== tab && snapshot && byId('channel').className === 'online') notice('listNotice');
    tab = next;
    if (user) {
      chosen = true;
      Promise.resolve().then(() => storage?.set('ui.tab', tab)).catch(() => {});
    }
    for (const key of Object.keys(tabs)) {
      byId(key).setAttribute('aria-selected', String(tab === key));
      byId(key).tabIndex = key === tab ? 0 : -1;
    }
    projects.setAttribute('aria-labelledby', tab);
    search.value = tabs[tab].search;
    if (search.value) {
      byId('searchBar').hidden = false;
      byId('searchToggle').setAttribute('aria-expanded', 'true');
    }
    renderProjects();
    projects.scrollTop = tabs[tab].scroll;
  }

  function sessionRow(group, session) {
    const b = button('', () => openChat(group, session), 'session');
    const activity = session.waiting ? '等待确认' : session.running ? '运行中' : '';
    b.setAttribute('aria-label', [session.title, activity].filter(Boolean).join('，'));
    if (session.pinned) b.append(icon('pin'));
    b.append(el('span', 'truncate', session.title));
    if (activity) b.append(el('span', session.waiting ? 'activity attention' : 'activity', activity));
    else b.append(el('time', '', age(session.updatedAt)));
    return b;
  }

  function groupRows(group, sessions, query) {
    const state = tabs[tab];
    const section = el('section');
    const header = el('div', 'folder');
    const children = el('div', 'children');
    const toggle = button('', () => {
      if (children.hidden) state.open.add(group.id);
      else state.open.delete(group.id);
      expand(children.hidden);
      if (!children.hidden && header.getBoundingClientRect) {
        const space = projects.getBoundingClientRect().bottom - header.getBoundingClientRect().bottom;
        const needed = Math.min(Math.max(sessions.length, 1), 2) * 44;
        if (space < needed) projects.scrollTop += needed - space;
      }
    }, 'toggle');
    const sign = icon('folder');
    toggle.append(sign, el('span', 'truncate', group.title));
    if (sessions.some(s => s.waiting || s.running)) {
      const waiting = sessions.some(s => s.waiting);
      const dot = el('span', waiting ? 'dot waiting' : 'dot running');
      dot.setAttribute('aria-label', waiting ? '有请求等待确认' : '有任务在运行');
      toggle.append(dot);
    }
    toggle.append(el('span', 'count', String(sessions.length)));
    header.append(toggle);
    if (snapshot.rights?.create && (tab !== 'codex' || snapshot.codexReady !== false)) {
      const create = button('', () => createChat(group), 'icon');
      create.setAttribute('aria-label', '在' + group.title + '新建对话');
      create.append(icon(createJob?.group === group ? 'refresh' : 'new'));
      create.disabled = !!createJob;
      create.classList.toggle('busy', createJob?.group === group);
      header.append(create);
    }
    function showSessions() {
      children.replaceChildren();
      if (!sessions.length) children.append(el('div', 'hint', '暂无对话'));
      const limit = state.limits.get(group.id) || 12;
      for (const s of sessions.slice(0, limit)) children.append(sessionRow(group, s));
      if (limit < sessions.length) {
        children.append(button('显示更多对话', () => {
          state.limits.set(group.id, limit + 20);
          showSessions();
        }));
      }
    }
    function expand(value) {
      children.hidden = !value;
      toggle.setAttribute('aria-expanded', String(value));
      sign.firstChild.setAttribute('href', value ? '#i-open' : '#i-folder');
      if (value && !children.childNodes.length) showSessions();
    }
    expand(!!query || state.open.has(group.id));
    section.append(header, children);
    return section;
  }

  function renderProjects() {
    if (!snapshot) return;
    const query = tabs[tab].search.trim().toLocaleLowerCase();
    const fragment = document.createDocumentFragment();
    if (tab === 'codex' && snapshot.codexReady === false) {
      const warning = el('div', 'empty', '电脑上的 Codex 暂不可用');
      warning.append(button('重新连接', () => refresh(true)));
      fragment.append(warning);
    }
    for (const group of snapshot.groups[tab]) {
      const direct = !query || group.title.toLocaleLowerCase().includes(query);
      const sessions = direct ? group.sessions : group.sessions.filter(s => s.title.toLocaleLowerCase().includes(query));
      if (direct || sessions.length) fragment.append(groupRows(group, sessions, query));
    }
    if (!fragment.childNodes.length) {
      const hint = el('div', 'empty', query ? '没有匹配的工作区或对话' : '暂无工作区');
      if (query) hint.append(button('清除搜索', () => setSearch(false)));
      fragment.append(hint);
    }
    projects.replaceChildren(fragment);
  }

  async function refresh(fresh = false) {
    if (loading || current || document.hidden) return;
    loading = true;
    clearTimeout(refreshTimer);
    if (fresh || !snapshot) busy(byId('refresh'), true);
    try {
      const result = await action({ op: 'list', fresh });
      if (!Array.isArray(result.groups?.codex) || !Array.isArray(result.groups?.dsh)) throw new Error('工作区数据不完整，请刷新后再试。');
      snapshot = result;
      if (!current) {
        deviceInfo();
        if (!createJob) notice('listNotice');
        renderProjects();
      }
    } catch (e) {
      byId('channel').className = 'stale';
      byId('channel').textContent = '连接异常';
      byId('routes').hidden = true;
      byId('device').setAttribute('aria-expanded', 'false');
      if (!snapshot) projects.replaceChildren();
      notice('listNotice', e.message, () => refresh(true));
    } finally {
      busy(byId('refresh'), false);
      loading = false;
      if (!current) refreshTimer = setTimeout(refresh, 18000);
    }
  }

  async function createChat(group, requestId = uid()) {
    if (createJob || current || !snapshot.rights?.create) return;
    const service = tab;
    createJob = { group, service };
    renderProjects();
    notice('listNotice');
    try {
      const data = await action({ op: 'new', service, workspaceId: group.id, requestId });
      if (!data.sessionId) throw new Error('未收到新对话，请刷新工作区。');
      if (current || service !== tab) return;
      tabs[service].open.add(group.id);
      openChat(group, { id: data.sessionId, title: '新对话' }, true);
    } catch (e) {
      if (service === tab && !current) notice('listNotice', e.message, () => {
        if (tab === service) createChat(group, requestId);
      });
    } finally {
      createJob = null;
      if (!current) renderProjects();
    }
  }

  const address = chat => ({ service: chat.service, sessionId: chat.id });
  const nearBottom = () => messages.scrollHeight - messages.scrollTop - messages.clientHeight < 76;
  const scrollEnd = () => { messages.scrollTop = messages.scrollHeight; byId('bottom').hidden = true; };

  function openChat(group, session, isNew = false) {
    clearTimeout(refreshTimer);
    search.blur();
    tabs[tab].scroll = projects.scrollTop;
    const chat = { id: session.id, service: tab, running: !!session.running, items: new Map(), last: 0,
      first: null, more: false, cardId: null, loaded: false, isNew, key: tab + '/' + session.id };
    current = chat;
    if (!outbox.has(chat.key)) outbox.set(chat.key, []);
    byId('home').hidden = true;
    byId('chat').hidden = false;
    byId('chatName').textContent = session.title;
    byId('location').textContent = serviceNames[tab] + ' · ' + group.title;
    byId('log').replaceChildren(el('div', 'empty', '正在读取对话…'));
    byId('pending').replaceChildren();
    byId('older').hidden = byId('task').hidden = byId('preview').hidden = byId('decision').hidden = true;
    byId('decision').replaceChildren();
    byId('bottom').hidden = true;
    byId('composer').hidden = !snapshot.rights?.send;
    byId('readonly').hidden = !!snapshot.rights?.send;
    editor.value = localDrafts.get(chat.key) || '';
    resizeEditor();
    notice('chatNotice');
    try { history.pushState({ chat: true }, '', '#chat'); } catch { location.hash = 'chat'; }
    updateInput(chat);
    drawPending(chat);
    read(chat);
    if (isNew && snapshot.rights?.send) editor.focus();
  }

  function leaveChat() {
    if (!current) return;
    clearTimeout(current.timer);
    editor.blur();
    current = null;
    byId('home').hidden = false;
    byId('chat').hidden = true;
    byId('log').replaceChildren();
    byId('decision').replaceChildren();
    byId('pending').replaceChildren();
    editor.value = '';
    renderProjects();
    projects.scrollTop = tabs[tab].scroll;
    refresh(true);
  }

  function updateInput(chat) {
    if (current !== chat) return;
    const stop = byId('stop');
    const sending = outbox.get(chat.key).some(p => p.sending);
    const active = chat.running;
    stop.hidden = !active || (chat.service === 'codex' && chat.source !== 'mobile');
    stop.disabled = !!chat.stopping;
    editor.placeholder = active ? '补充指令…' : '发消息…';
    byId('send').setAttribute('aria-label', active ? '追加指令' : '发送');
    byId('send').disabled = !editor.value.trim() || sending;
    byId('task').hidden = !active;
    byId('task').textContent = chat.cardId ? '等待你的答复' : (
      chat.source === 'desktop' ? '电脑正在处理，可追加指令' : '正在处理，可追加指令');
  }

  function resizeEditor() {
    editor.style.height = 'auto';
    editor.style.height = editor.scrollHeight + 'px';
  }

  // Render text directly. Only simple, local formatting is allowed: no HTML,
  // remote images, executable links or external scripts in chat content.
  function richText(node, text) {
    const parts = text.split(/(^```[^\n]*\n[\s\S]*?^```[ \t]*$)/gm);
    for (let i = 0; i < parts.length; i++) {
      if (i % 2) {
        node.append(el('pre', '', parts[i].slice(parts[i].indexOf('\n') + 1, parts[i].lastIndexOf('```')).trimEnd()));
        continue;
      }
      const inline = parts[i].split(/(\*\*[^*\n]+\*\*|`[^`\n]+`)/g);
      for (let j = 0; j < inline.length; j++) {
        const value = inline[j];
        if (!(j % 2)) node.append(value);
        else if (value[0] === '`') node.append(el('code', '', value.slice(1, -1)));
        else node.append(el('strong', '', value.slice(2, -2)));
      }
    }
  }

  function drawMessages(chat) {
    const fragment = document.createDocumentFragment();
    for (const item of [...chat.items.values()].sort((a, b) => a.seq - b.seq)) {
      const user = item.role === 'user';
      const node = el('article', user ? 'bubble' : 'reply');
      node.setAttribute('aria-label', user ? '我' : serviceNames[chat.service]);
      if (user) node.textContent = item.text;
      else richText(node, item.text);
      fragment.append(node);
    }
    if (!chat.items.size && !chat.running && !outbox.get(chat.key).length && !chat.more) {
      fragment.append(el('div', 'empty', '发一条消息开始对话'));
    }
    byId('log').replaceChildren(fragment);
    byId('older').hidden = !chat.more;
  }

  function drawPending(chat) {
    const box = byId('pending');
    box.replaceChildren();
    for (const p of outbox.get(chat.key)) {
      const status = el('div', 'delivery' + (p.error ? ' failed' : ''), p.error || (p.sending ? '发送中…' : '已提交，等待同步'));
      if (p.error) {
        status.append(button('重试', () => submit(chat, p)), button('放回输入框', () => {
          editor.value = [editor.value, p.text].filter(Boolean).join('\n');
          editor.dispatchEvent(new Event('input'));
          outbox.set(chat.key, outbox.get(chat.key).filter(item => item !== p));
          drawPending(chat);
          editor.focus();
        }));
      }
      box.append(el('article', 'bubble', p.text), status);
    }
  }

  function questionSection(question, i) {
    const field = el('fieldset');
    field.append(el('legend', '', question.question || question.header || '请回答'));
    if (question.detail) field.append(el(question.detailFormat ? 'pre' : 'p', '', question.detail));
    for (const option of question.options || []) {
      const label = typeof option === 'string' ? option : option.label;
      if (!label) continue;
      const line = el('label', 'choice');
      const check = el('input');
      check.type = question.multiSelect ? 'checkbox' : 'radio';
      check.name = 'choice-' + i;
      check.value = label;
      const text = el('span', '', label);
      if (option.description) text.append(el('small', '', option.description));
      line.append(check, text);
      field.append(line);
    }
    const custom = el('input', 'custom');
    custom.placeholder = question.options?.length ? '或输入自己的回答' : '输入回答';
    custom.setAttribute('aria-label', custom.placeholder);
    field.append(custom);
    return field;
  }

  function drawDecision(chat, card) {
    const node = byId('decision');
    const key = snapshot.rights?.approve && card?.rpcId ? card.rpcId : null;
    // Do not rebuild a form while the user is choosing or typing an answer.
    if (chat.cardId === key) return;
    chat.cardId = key;
    node.replaceChildren();
    node.hidden = !key;
    if (!key) return;
    async function respond(op, payload) {
      if (current !== chat || key !== chat.cardId || chat.answering) return;
      chat.answering = true;
      const controls = node.querySelectorAll('button, input');
      controls.forEach(control => { control.disabled = true; });
      try {
        await action({ op, ...address(chat), rpcId: key, ...payload });
        if (current === chat && chat.cardId === key) {
          drawDecision(chat, null);
          read(chat);
        }
      } catch (e) {
        if (current === chat) notice('chatNotice', e.message);
      } finally {
        chat.answering = false;
        controls.forEach(control => { control.disabled = false; });
      }
    }
    const tools = el('div', 'actions');
    if (card.type === 'approval/requested') {
      node.append(el('strong', '', card.toolName ? '请求执行 ' + card.toolName : '请求你的授权'));
      if (card.reason) node.append(el('p', '', card.reason));
      if (card.fact) node.append(el('p', '', card.fact));
      if (card.command) node.append(el('pre', '', card.command));
      tools.append(button('拒绝', () => respond('approve', { outcome: 'rejected' }), ''),
        button('仅允许这次', () => respond('approve', { outcome: 'allowed-once' }), 'primary'));
    } else if (card.type === 'question/requested' && card.questions?.length) {
      const forms = card.questions.map(questionSection);
      node.append(...forms);
      tools.append(button('提交回答', () => {
        const answers = forms.map((field, i) => ({
          id: card.questions[i].id,
          selected: Array.from(field.querySelectorAll('input:checked'), choice => choice.value),
          custom: field.querySelector('.custom').value.trim(),
        }));
        const missing = answers.findIndex(a => !a.selected.length && !a.custom);
        if (missing >= 0) {
          notice('chatNotice', '请选择选项或输入回答。');
          forms[missing].scrollIntoView({ block: 'center' });
          return;
        }
        respond('answer', { answers });
      }, 'primary'));
    } else {
      node.append(el('p', '', '请在电脑端处理这项请求。'));
    }
    node.append(tools);
  }

  function schedule(chat, wait) {
    clearTimeout(chat.timer);
    if (current !== chat || document.hidden) return;
    const active = chat.running || outbox.get(chat.key).some(p => !p.error);
    chat.timer = setTimeout(() => read(chat), wait ?? (active ? 1450 : 9000));
  }

  function mergePage(chat, page, mode) {
    const firstRead = !chat.loaded;
    const prepend = mode === 'older';
    const follow = firstRead || (!prepend && nearBottom());
    const height = messages.scrollHeight;
    const y = messages.scrollTop;
    const pendingRows = outbox.get(chat.key);
    const full = mode === 'full' || firstRead;
    if (full) chat.items.clear();
    if (full || prepend) {
      const oldest = page.oldestSeq ?? page.items[0]?.seq;
      chat.more = !!page.hasMore && oldest > 1 && (!prepend || oldest < chat.first);
      chat.first = oldest;
    }
    if (!prepend) chat.last = page.lastSeq ?? chat.last;
    for (const row of page.items) {
      chat.items.set(row.id || row.role + '-' + row.seq, row);
      if (row.role === 'user') {
        const found = pendingRows.findIndex(p => p.id === row.clientMessageId ||
          (!row.clientMessageId && !prepend && row.seq > p.after && row.text === p.text));
        if (found >= 0) pendingRows.splice(found, 1);
      }
    }
    chat.loaded = true;
    chat.running = !!page.running;
    chat.source = page.source;
    if (full || prepend || page.items.length) drawMessages(chat);
    drawPending(chat);
    const preview = byId('preview');
    preview.hidden = !page.draft;
    preview.textContent = page.draft || '';
    drawDecision(chat, page.card);
    updateInput(chat);
    if (prepend) messages.scrollTop = y + messages.scrollHeight - height;
    else if (follow) scrollEnd();
    byId('bottom').hidden = nearBottom();
  }

  async function read(chat, mode = 'next') {
    if (current !== chat || document.hidden) return;
    if (chat.reading) {
      if (mode === 'older' || !chat.queuedRead) chat.queuedRead = mode;
      return;
    }
    clearTimeout(chat.timer);
    chat.reading = true;
    if (mode === 'older') {
      byId('older').disabled = true;
      byId('older').textContent = '读取中…';
    }
    if (!chat.loaded || mode === 'full') busy(byId('reload'), true);
    try {
      const query = mode === 'older' ? { before: chat.first } : mode === 'full' ? {} : { after: chat.last };
      let result = await action({ op: 'read', ...address(chat), ...query });
      if (current !== chat) return;
      if (result.resync) {
        mode = 'full';
        result = await action({ op: 'read', ...address(chat) });
        if (current !== chat) return;
      }
      if (!Array.isArray(result.items)) throw new Error('对话内容格式异常，请刷新重试。');
      mergePage(chat, result, mode);
      if (chat.failedRead) notice('chatNotice');
      chat.failedRead = false;
    } catch (e) {
      if (current !== chat) return;
      chat.failedRead = true;
      if (!chat.loaded) byId('log').replaceChildren();
      notice('chatNotice', e.message, () => read(chat, mode));
    } finally {
      chat.reading = false;
      if (current === chat) {
        busy(byId('reload'), false);
        byId('older').disabled = false;
        byId('older').textContent = '加载更早的消息';
        if (chat.queuedRead) {
          const next = chat.queuedRead;
          chat.queuedRead = null;
          read(chat, next);
        } else schedule(chat, chat.failedRead ? 10000 : undefined);
      }
    }
  }

  async function submit(chat, item) {
    if (current !== chat || item.sending || !snapshot.rights?.send) return;
    item.sending = true;
    item.error = '';
    drawPending(chat);
    updateInput(chat);
    scrollEnd();
    try {
      const result = await action({ op: 'send', ...address(chat), requestId: item.id, text: item.text, steer: chat.running });
      if (result.accepted !== true) throw new Error('未收到发送回执，请刷新核对。');
      chat.running = true;
      if (chat.isNew) {
        chat.isNew = false;
        if (current === chat) byId('chatName').textContent = item.text.trim().slice(0, 80);
      }
    } catch (e) {
      item.error = e.message;
    } finally {
      item.sending = false;
      if (current?.key === chat.key) {
        drawPending(current);
        updateInput(current);
        read(current);
      }
    }
  }

  byId('composer').addEventListener('submit', event => {
    event.preventDefault();
    if (!current || byId('send').disabled || !editor.value.trim() || !snapshot.rights?.send) return;
    const item = { text: editor.value, id: uid(), after: current.last };
    outbox.get(current.key).push(item);
    localDrafts.delete(current.key);
    editor.value = '';
    resizeEditor();
    if (!current.items.size) byId('log').replaceChildren();
    submit(current, item);
  });
  editor.addEventListener('input', () => {
    if (!current) return;
    if (editor.value) localDrafts.set(current.key, editor.value);
    else localDrafts.delete(current.key);
    resizeEditor();
    updateInput(current);
  });
  editor.addEventListener('keydown', event => {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey) && !event.isComposing) {
      event.preventDefault();
      byId('send').click();
    }
  });
  byId('stop').addEventListener('click', async () => {
    const chat = current;
    if (!chat || chat.stopping || !chat.running || byId('stop').hidden) return;
    chat.stopping = true;
    updateInput(chat);
    try { await action({ op: 'stop', ...address(chat) }); }
    catch (e) { if (current === chat) notice('chatNotice', e.message); }
    finally {
      chat.stopping = false;
      if (current === chat) {
        updateInput(chat);
        read(chat);
      }
    }
  });
  byId('back').addEventListener('click', () => {
    if (location.hash === '#chat') history.back();
    else leaveChat();
  });
  window.addEventListener('popstate', leaveChat);
  window.addEventListener('hashchange', () => { if (location.hash !== '#chat') leaveChat(); });
  byId('close').addEventListener('click', () => {
    const bridge = window.ReactNativeWebView;
    if (bridge?.postMessage) bridge.postMessage(JSON.stringify({ kind: 'close' }));
    else history.back();
  });
  byId('older').addEventListener('click', () => { if (current?.more) read(current, 'older'); });
  byId('reload').addEventListener('click', () => { if (current) read(current, 'full'); });
  byId('refresh').addEventListener('click', () => refresh(true));
  // Only a vertical pull started at the very top should trigger a refresh.
  // The host keeps all horizontal gestures and the left-edge back gesture.
  let pull;
  projects.addEventListener('touchstart', event => {
    const point = event.touches[0];
    pull = !loading && projects.scrollTop <= 0 && event.touches.length === 1 && point.clientX > 24
      ? { x: point.clientX, y: point.clientY, distance: 0 } : null;
  }, { passive: true });
  projects.addEventListener('touchmove', event => {
    if (!pull) return;
    const point = event.touches[0];
    const y = point.clientY - pull.y;
    if (projects.scrollTop > 0 || event.touches.length > 1 || Math.abs(point.clientX - pull.x) > 40) {
      pull = null;
      byId('refresh').style.transform = '';
      return;
    }
    pull.distance = Math.max(y, 0);
    byId('refresh').style.transform = 'rotate(' + Math.min(240, pull.distance * 3) + 'deg)';
  }, { passive: true });
  const releasePull = event => {
    byId('refresh').style.transform = '';
    if (event.type === 'touchend' && pull?.distance >= 80 && projects.scrollTop <= 0) refresh(true);
    pull = null;
  };
  projects.addEventListener('touchend', releasePull, { passive: true });
  projects.addEventListener('touchcancel', releasePull, { passive: true });
  byId('bottom').addEventListener('click', scrollEnd);
  messages.addEventListener('scroll', () => { byId('bottom').hidden = nearBottom(); }, { passive: true });
  byId('searchToggle').addEventListener('click', () => setSearch(byId('searchBar').hidden));
  byId('searchCancel').addEventListener('click', () => setSearch(false));
  search.addEventListener('input', () => {
    tabs[tab].search = search.value;
    renderProjects();
    projects.scrollTop = 0;
  });
  byId('device').addEventListener('click', () => {
    const show = byId('routes').hidden;
    byId('routes').hidden = !show;
    byId('device').setAttribute('aria-expanded', String(show));
  });
  for (const key of Object.keys(tabs)) {
    byId(key).addEventListener('click', () => switchTab(key));
    byId(key).addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        switchTab(tab === 'dsh' ? 'codex' : 'dsh');
        byId(tab).focus();
      }
    });
  }
  // Keep the input and its send button visible as the Android keyboard opens.
  function adjustHeight() {
    const end = current && nearBottom();
    const viewport = window.visualViewport;
    const height = viewport?.height || window.innerHeight;
    document.documentElement.style.setProperty('--view-height', height + 'px');
    if (end) scrollEnd();
  }
  window.visualViewport?.addEventListener('resize', adjustHeight);
  window.addEventListener('resize', adjustHeight);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearTimeout(refreshTimer);
      clearTimeout(current?.timer);
    } else if (current) read(current);
    else refresh(true);
  });
  adjustHeight();
  if (connection.device?.name) byId('computer').textContent = connection.device.name;
  switchTab(tab, false);
  window.ReactNativeWebView?.postMessage(JSON.stringify({ kind: 'ready' }));
  Promise.resolve().then(() => storage?.get('ui.tab')).then(previous => {
    if (previous && !chosen && !current) switchTab(previous, false);
  }).catch(() => {});
  refresh();
})();
