// These functions compile to independent Hermes functions. They have no global
// state and cannot reach the credential store or perform network I/O.

// Ignore an old deep link before SettingsScreen initializes its navigation stack.
function codeexSettingsTarget(page) {
  return page === 'sponsor' ? undefined : page;
}

// SettingsScreen's existing "App update" row. No URL or credentials from JS.
function codeexOpenUpdates(rn) {
  return rn.Linking.sendIntent('app.codeex.mobile.UPDATES', []);
}

// The session drawer stays usable without subscribing to local agent identities.
function codeexFooter(env, props) {
  const el = env[0].createElement;
  const ui = env[1];
  const theme = env[2].useTheme();
  const dark = theme.mode !== 'light';
  const colors = env[7](theme.colors);
  const t = env[3].useT();
  const icons = env[4];
  const bottom = env[5].useSafeAreaInsets().bottom;
  const row = {};
  const style = JSON.parse('{"flexDirection":"row","alignItems":"center","paddingHorizontal":14,"paddingTop":6,"borderTopWidth":0.5}');
  style.backgroundColor = dark ? 'rgba(35,37,43,0.70)' : 'rgba(252,253,255,0.72)';
  style.borderTopColor = colors.border;
  style.paddingBottom = bottom + 4;
  row.style = style;
  row.onLayout = function codeexFooterLayout(event) {
    if (props.onContentHeight) props.onContentHeight(event.nativeEvent.layout.height);
  };
  const title = {};
  title.style = JSON.parse('{"flex":1,"fontSize":17,"fontWeight":"600","paddingLeft":11}');
  title.style.color = colors.text;
  function codeexFooterButton(label, icon, action) {
    const button = {};
    button.style = JSON.parse('{"width":44,"height":44,"justifyContent":"center","alignItems":"center"}');
    button.accessibilityRole = 'button';
    button.accessibilityLabel = label;
    button.onPress = action;
    const glyph = {};
    glyph.color = colors.accent;
    glyph.size = 19;
    return el(ui.Pressable, button, el(icon, glyph));
  }
  return el(ui.View, row, el(ui.Text, title, 'Pilot'),
    codeexFooterButton(t(dark ? 'drawer.logo.themeToLight' : 'drawer.logo.themeToDark'),
      dark ? icons.IconSunOutline16 : icons.IconMoonOutline16, theme.toggle),
    codeexFooterButton(t('drawer.logo.settings'), icons.IconSettingsOutline16, env[6]));
}

// Android 15's Google x86_64 simulator can load the ARM64 client, but the
// optional Go tunnel's CPU probe uses an unsupported ARM system register.
// Never load that native module on the affected image. LAN and relay continue
// through the usual transports. No change on physical ARM64 devices.
function codeexTunnel(rn, peer) {
  const platform = rn.Platform;
  const constants = platform && platform.constants;
  if (constants && constants.Model === 'sdk_gphone64_x86_64') return undefined;
  return peer ? rn.NativeModules.DSHP2P : rn.NativeModules.DSHTailcat;
}

// Group by the host's workspace identity before the original path de-duplication.
// A DSH checkout, a Codex project and a projectless thread can share a cwd.
function codeexGroupKey(byPath, key, item) {
  const id = item.workspaceId;
  if (typeof id === 'string' && (id === 'aihub-local-codex' || id.startsWith('aihub-local-codex-'))) key = id;
  return byPath.has(key) ? null : key;
}

// Both the send key and Enter use the same direct-send flag.
function codeexImmediate(sessionId, skip) {
  return typeof sessionId === 'string' && sessionId.startsWith('codex-') ? true : skip;
}

// The original tab controller stores a boolean and toggles it on every
// selection change. Map its initial value to the first available service,
// keeping that mapping stable while changing the active chat or reconnecting.
// Store one bit only. An explicit tap always flips the selected tab.
function codeexSelected(current, devices, flat) {
  const slot = Symbol.for('app.codeex.firstService');
  if (globalThis[slot] === undefined) {
    let hasCodex = false;
    let hasDsh = false;
    const fallback = {};
    fallback.groups = flat;
    const all = Array.isArray(devices) && devices.length ? devices : [fallback];
    for (let i = 0; i < all.length; i++) {
      const device = all[i] || {};
      const groups = device.groups;
      if (!Array.isArray(groups) || !groups.length) {
        const label = device.hostName || device.name || (device.device && device.device.name);
        if (typeof label === 'string' && label.startsWith('Codex · ')) hasCodex = true;
        continue;
      }
      for (let j = 0; j < groups.length; j++) {
        const id = groups[j] && groups[j].workspaceId;
        if (typeof id === 'string' && (id === 'aihub-local-codex' || id.startsWith('aihub-local-codex-'))) hasCodex = true;
        else hasDsh = true;
      }
    }
    if (hasCodex || hasDsh) globalThis[slot] = hasCodex && !hasDsh;
  }
  return globalThis[slot] ? !current : !!current;
}

// Keep each paired instance only on its own tab. Never mutate upstream data.
function codeexDrawer(rows, codex, multi) {
  if (!Array.isArray(rows)) return rows;
  // Upstream uses immutable snapshots and shallow equality. Preserve that
  // contract when typing or receiving streaming chunks with an open drawer.
  const slot = Symbol.for(multi ? (codex ? 'app.codeex.c.multi' : 'app.codeex.d.multi') :
    (codex ? 'app.codeex.c.flat' : 'app.codeex.d.flat'));
  const cache = globalThis[slot] || (globalThis[slot] = new WeakMap());
  const previous = cache.get(rows);
  if (previous) return previous;
  const devices = multi ? rows : [rows];
  const result = [];
  for (let i = 0; i < devices.length; i++) {
    const device = devices[i];
    if (!device) continue;
    const groups = multi ? device.groups : device;
    const label = multi ? (device.hostName || device.name || (device.device && device.device.name)) : '';
    const standalone = typeof label === 'string' && label.startsWith('Codex · ');
    if (!Array.isArray(groups)) {
      if (!multi || standalone === !!codex) result.push(device);
      continue;
    }
    const visible = [];
    for (let j = 0; j < groups.length; j++) {
      const group = groups[j];
      if (!group) continue;
      const id = group.workspaceId;
      const isCodex = typeof id === 'string' &&
        (id === 'aihub-local-codex' || id.startsWith('aihub-local-codex-'));
      if (isCodex === !!codex) visible.push(group);
    }
    if (!multi) {
      cache.set(rows, visible);
      return visible;
    }
    if (!visible.length && (groups.length || standalone !== !!codex)) continue;
    const copy = Object.assign({}, device);
    copy.groups = visible;
    result.push(copy);
  }
  cache.set(rows, result);
  return result;
}

// After partitioning there may be a single *visible* device although the
// composer still belongs to the other engine. Upstream reads the flat groups
// when only one device is visible, so bind those groups to the same device.
function codeexFlat(flat, devices) {
  if (Array.isArray(devices) && devices.length === 1) {
    const device = devices[0];
    // An offline or newly paired computer can have no rows. Falling through
    // here would expose the open chat's host under the selected computer.
    if (device && Array.isArray(device.groups)) return device.groups;
    return [];
  }
  return flat;
}

// Use the same device identity, overrides and timestamp units on both surfaces.
function codeexSessionRows(groups, devices) {
  const byId = new Map();
  function codeexActivityTime(time) {
    if (!time) return 0;
    const stamp = typeof time === 'number' ? time : Number(time) || Date.parse(time);
    if (!Number.isFinite(stamp) || stamp < 1) return 0;
    // Codex sends epoch milliseconds. Some older snapshots use seconds.
    return stamp / 1000 < 100000000 ? stamp * 1000 : stamp;
  }
  function codeexAddGroups(list, device) {
    if (!Array.isArray(list)) return;
    for (let i = 0; i < list.length; i++) {
      const group = list[i];
      if (!group || !Array.isArray(group.sessions)) continue;
      for (let j = 0; j < group.sessions.length; j++) {
        const session = group.sessions[j];
        if (!session || !session.sessionId || session.archived) continue;
        const deviceId = session.deviceId || group.deviceId || (device && device.deviceId);
        const key = JSON.stringify([deviceId, session.sessionId]);
        const stamp = codeexActivityTime(session.updatedAt) || codeexActivityTime(session.createdAt);
        const previous = byId.get(key);
        // A status-only update can have the same timestamp in two groups.
        if (previous && (previous.updatedAt > stamp || (previous.updatedAt === stamp &&
            (previous.session.running || !session.running)))) continue;
        const item = {};
        item.session = session;
        if (deviceId && !session.deviceId) {
          item.session = Object.assign({}, session);
          item.session.deviceId = deviceId;
        }
        item.updatedAt = stamp;
        item.workspace = group.name || '';
        item.workspaceKey = group.nameKey;
        item.status = session.running ? 'running' : 'recent';
        byId.set(key, item);
      }
    }
  }
  if (Array.isArray(devices) && devices.length) {
    for (let d = 0; d < devices.length; d++) {
      if (devices[d]) codeexAddGroups(devices[d].groups, devices[d]);
    }
  } else codeexAddGroups(groups, null);
  return Array.from(byId.values());
}

// Project the selected service's sessions without changing workspace order,
// manual pins or the full search results.
function codeexRecentSection(react, props, selecting) {
  const source = props.groups || [];
  const groups = source[0];
  const devices = source[1];
  const state = react.useState(false);
  const clock = react.useState(0);
  const available = !source[2] && !selecting;
  const recent = react.useMemo(function codeexRecentSessions() {
    if (!available) return [[], 5];
    const ordered = codeexSessionRows(groups, devices).sort(function codeexNewest(a, b) {
      if (!!a.session.running !== !!b.session.running) return a.session.running ? -1 : 1;
      return b.updatedAt - a.updatedAt;
    });
    // Fill the first five slots, then include every remaining live turn.
    let limit = 5;
    while (limit < ordered.length && ordered[limit].session.running) limit += 1;
    return [ordered, limit];
  }, [available, groups, devices]);
  const rows = recent[0];
  const limit = recent[1];
  // Only the additional idle rows age out. The first five and all live
  // sessions are already covered by the collapsed section.
  const span = 48 * 60 * 60 * 1000;
  const cutoff = Date.now() - span;
  let end = limit;
  while (end < rows.length && rows[end].updatedAt >= cutoff) end += 1;
  const canExpand = end > limit;
  const expanded = canExpand && state[0];
  const count = expanded ? end : limit;
  // Recheck at the next boundary even if the drawer receives no new data.
  const expires = canExpand ? rows[expanded ? end - 1 : limit].updatedAt + span : 0;
  react.useEffect(function codeexRecentExpiry() {
    if (!expires) return;
    const timer = setTimeout(function codeexRefreshRecent() {
      clock[1](Date.now());
    }, Math.max(1, Math.min(span, expires - Date.now() + 1)));
    return function codeexClearRecentExpiry() { clearTimeout(timer); };
  }, [expires, clock[0]]);
  const visible = react.useMemo(function codeexVisibleRecent() {
    return rows.length > count ? rows.slice(0, count) : rows;
  }, [rows, count]);

  function codeexRecentHeader(ui) {
    if (!visible.length) return null;
    const el = react.createElement;
    const colors = props.colors;
    const bar = {};
    bar.style = JSON.parse('{"height":"100%","alignItems":"center","flexDirection":"row","flex":1}');
    const title = {};
    title.style = JSON.parse('{"fontSize":13.5,"lineHeight":20,"fontWeight":"600"}');
    title.style.color = colors.text;
    title.accessibilityRole = 'header';
    title.numberOfLines = 1;
    let more = null;
    if (canExpand) {
      const button = {};
      button.accessibilityRole = 'button';
      button.accessibilityLabel = expanded ? '收起最近会话' : '展开最近48小时的会话';
      button.accessibilityState = {};
      button.accessibilityState.expanded = expanded;
      button.style = JSON.parse('{"height":"100%","justifyContent":"center","alignItems":"flex-end","flex":1,"paddingRight":4}');
      button.onPress = function codeexToggleRecent() { state[1](!expanded); };
      const label = {};
      label.style = JSON.parse('{"fontSize":12,"lineHeight":18}');
      label.style.color = colors.accent;
      label.numberOfLines = 1;
      more = el(ui.Pressable, button, el(ui.Text, label, expanded ? '收起' : '展开全部'));
    }
    return el(ui.View, bar, el(ui.Text, title, '最近会话'), more);
  }
  function codeexRecentLayout(metrics, scale) {
    // Fit both native clips to the displayed rows. The whole drawer scrolls
    // together, so expanding the section immediately reveals the extra rows.
    const height = metrics.attentionRowHeight(scale);
    const rowCount = visible.length;
    const extra = Math.max(0, rowCount - metrics.attentionMaxRows(2)) * height;
    const area = metrics.attentionAreaHeight(rowCount, scale, 2) + extra;
    const list = metrics.attentionRowsHeight(rowCount, scale, 2) + extra;
    return [area, list, height, metrics.attentionListMaxHeight(scale, 2) + extra, rowCount];
  }
  return [visible, codeexRecentHeader, codeexRecentLayout];
}

// Grouped workspaces already use the runtime's five-row limit. Keep their
// existing expand button, gesture and measured height, and show its label.
function codeexGroupDisclosure(react, ui, args) {
  const label = {};
  label.numberOfLines = 1;
  label.style = JSON.parse('{"fontSize":12,"lineHeight":18,"marginRight":4}');
  label.style.color = args[2];
  const container = {};
  container.style = JSON.parse('{"flexDirection":"row","alignItems":"center"}');
  return react.createElement(ui.View, container, react.createElement(ui.Text, label, args[0]), args[1]);
}

function codeexDigestRows(react, ui, args) {
  const chrome = args[0];
  const rows = chrome.flatItems;
  const state = react.useState(false);
  const canFold = !chrome.searching && chrome.groupMode === 'sessions' && rows && rows.length > 5;
  const visible = react.useMemo(function codeexVisibleSessions() {
    return canFold && !state[0] ? rows.slice(0, 5) : rows;
  }, [canFold, state[0], rows]);
  if (!canFold) return [rows, null];
  const button = {};
  button.accessibilityRole = 'button';
  button.accessibilityState = {};
  button.accessibilityState.expanded = state[0];
  button.style = JSON.parse('{"height":34,"alignItems":"center","justifyContent":"center"}');
  button.onPress = function codeexExpandDigest() { state[1](!state[0]); };
  const label = {};
  label.style = JSON.parse('{"fontSize":12,"lineHeight":18}');
  label.style.color = args[1].textSecondary;
  return [visible, react.createElement(ui.Pressable, button,
    react.createElement(ui.Text, label, state[0] ? '收起' : '展开全部'))];
}

// The device list deliberately projects away all session secrets. Share just
// the sanitized label from the authenticated heartbeat with its own device row.
// Symbols stay inside the current JS runtime, never in preferences or a backup.
function codeexRelayNote(device, warning, display) {
  if (warning || !device || device.online === false) return warning;
  const report = display && (display.relayUrl !== undefined || Array.isArray(display.relayUrls));
  const identity = device.instanceId || device.deviceId || (report && display.instanceId);
  const slot = Symbol.for('app.codeex.relay.' + (identity || ''));
  const via = (!report && display && display.kind) || device.connectionChannel;
  let publicUrl = '';
  const routes = (report && display.customRoutes) || device.customRoutes;
  const publicSlot = Symbol.for('app.codeex.public.' + (identity || ''));
  if (Array.isArray(routes)) {
    for (let j = 0; j < routes.length; j++) {
      const route = routes[j];
      if (route && route.transport === 'public' && typeof route.url === 'string') {
        publicUrl = route.url.toLowerCase();
        break;
      }
    }
  }
  // The list projection omits route metadata. Cache only the public origin's
  // host, scoped to this device. A later empty heartbeat must forget it.
  let publicHost = (publicUrl.split('/')[2] || '').split('?')[0].split('#')[0];
  if (publicHost.includes('@') || publicHost.includes('\\')) publicHost = '';
  if (identity && report) globalThis[publicSlot] = publicHost;
  if (!report && !publicHost && identity) publicHost = globalThis[publicSlot] || '';
  const actual = device.originBaseUrl || device.baseUrl;
  const isPublic = !!publicHost && typeof actual === 'string' &&
    actual.toLowerCase().split('/')[2] === publicHost;
  const remote = via === 'relay' || via === 'public' || (via === 'custom' && isPublic);
  const userRoutes = device.relayConfiguredUrls || device.relayUrls;
  // Treat an empty or disabled authoritative report as a reset. In
  // particular, never resurrect a retired route from a stale session.
  const candidate = report ? (display.remoteEnabled === false ? '' :
    display.relayUrl || (display.relayUrls && display.relayUrls[0]) ||
    (display.relayConfiguredUrls && display.relayConfiguredUrls[0]) || publicUrl) :
    (remote && actual) || device.connectedRelayUrl || (userRoutes && userRoutes[0]) ||
    device.relayUrl || device.relayBaseUrl || publicUrl;
  const channel = via === 'lan' ? '局域网直连' : via === 'ipv6' ? 'IPv6 直连' :
    via === 'p2p' ? '点对点' : via === 'tcp' ? 'TCP 直连' : via === 'tunnel' ? '隧道' :
    via === 'cloudflare' ? 'Cloudflare' : via === 'custom' ? '自定义线路' : '';
  if (!candidate || typeof candidate !== 'string') {
    if (report) {
      if (identity) globalThis[slot] = '';
      return;
    }
    const saved = identity && globalThis[slot];
    if (saved) return remote ? '当前 · ' + saved : (channel || '已连接') + ' · ' + saved;
    return remote ? '中继 · 地址未上报' : channel || warning;
  }
  // Exclude credentials, route paths, queries and fragments even on older hosts.
  const pieces = candidate.trim().split('://');
  if (pieces.length !== 2) return warning;
  const scheme = pieces[0].toLowerCase();
  if (scheme !== 'https' && scheme !== 'http' && scheme !== 'wss' && scheme !== 'ws') return warning;
  const parts = pieces[1].split('/')[0].split('?')[0].split('#')[0].split('@');
  const host = parts[parts.length - 1].toLowerCase();
  if (!host || host.includes(' ') || host.includes('\\') || host.includes('\n') || host.includes('\r')) return warning;
  const official = publicHost === host || via === 'public';
  const wasOfficial = host === 'ai-hub-de-1.wnluo.com' || host === 'ai-hub-jd-1.wnluo.com' ||
    host === 'dsh.iouf.cn' || host === 'dsh.yfyidc.cn';
  const kind = official ? '官方中继' : wasOfficial ? '官方中继（已停用）' : '自建中继';
  const label = kind + '\n' + scheme + '://' + host;
  if (report) {
    if (identity) globalThis[slot] = label;
    return;
  }
  return remote ? '当前 · ' + label : (channel || '已连接') + ' · ' + label;
}

// The top inset varies with the display cutout and split-screen mode.
function codeexHeader(style, props, panelWidth) {
  const spacing = {};
  // The mobile drawer already lives within the safe area.
  spacing.marginTop = panelWidth > 0 ? 10 : Math.max(8, props.topInset || 0);
  return [style, spacing];
}

// The original note sat beside the device name. Stack it below the name so
// host names and explicit ports have the whole text column, even at 360dp.
function codeexDeviceStyle(note) {
  const style = {};
  if (note) {
    style.fontSize = 12;
    style.lineHeight = 16;
    style.marginTop = 2;
    style.flexShrink = 1;
  } else {
    style.flexDirection = 'column';
    style.alignItems = 'stretch';
    style.marginLeft = 5;
    style.flex = 1;
    style.minWidth = 0;
  }
  return style;
}

// Exports for Metro and the local JavaScript tests.
if (typeof module !== "undefined") module.exports = {
  codeexSettingsTarget,
  codeexOpenUpdates,
  codeexFooter,
  codeexTunnel,
  codeexGroupKey,
  codeexImmediate,
  codeexSelected,
  codeexDrawer,
  codeexFlat,
  codeexSessionRows,
  codeexRecentSection,
  codeexGroupDisclosure,
  codeexDigestRows,
  codeexRelayNote,
  codeexHeader,
  codeexDeviceStyle
};
