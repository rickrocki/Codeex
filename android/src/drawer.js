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
  const colors = theme.colors;
  const t = env[3].useT();
  const icons = env[4];
  const bottom = env[5].useSafeAreaInsets().bottom;
  const row = {};
  const style = JSON.parse('{"flexDirection":"row","alignItems":"center","paddingHorizontal":12,"paddingTop":4,"borderTopWidth":0.5}');
  style.backgroundColor = colors.sidebarBackground;
  style.borderTopColor = colors.border;
  style.paddingBottom = bottom + 4;
  row.style = style;
  row.onLayout = function codeexFooterLayout(event) {
    if (props.onContentHeight) props.onContentHeight(event.nativeEvent.layout.height);
  };
  const title = {};
  title.style = JSON.parse('{"flex":1,"fontSize":15,"fontWeight":"600","paddingLeft":8}');
  title.style.color = colors.text;
  function codeexFooterButton(label, icon, action) {
    const button = {};
    button.style = JSON.parse('{"width":44,"height":44,"justifyContent":"center","alignItems":"center"}');
    button.accessibilityRole = 'button';
    button.accessibilityLabel = label;
    button.onPress = action;
    const glyph = {};
    glyph.color = colors.text;
    glyph.size = 19;
    return el(ui.Pressable, button, el(icon, glyph));
  }
  return el(ui.View, row, el(ui.Text, title, 'Codeex'),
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

// Let the native composer run its normal send guard and handle attachments.
// Codex routes a normal send during a live turn to the same turn via steer.
function codeexImmediate(sessionId, skip) {
  return skip || (typeof sessionId === 'string' && sessionId.startsWith('codex-'));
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

// Use the same session rows, gestures and virtualized scroll window as the
// attention list. Do not reorder the workspace arrays or the pinned list.
function codeexSessionTabs(react, props, selecting) {
  const source = props.groups || [];
  const groups = source[0];
  const devices = source[1];
  const state = react.useState(0);
  const available = !source[2] && !selecting;
  const recent = available && state[0] !== 0;
  const expanded = state[0] === 2;
  const rows = react.useMemo(function codeexRecentSessions() {
    if (!recent) return null;
    const byId = new Map();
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
          const time = session.updatedAt || session.createdAt || 0;
          const stamp = typeof time === 'number' ? time : Number(time) || Date.parse(time) || 0;
          const previous = byId.get(key);
          if (previous && previous.updatedAt >= stamp) continue;
          const item = {};
          item.session = session;
          if (deviceId && !session.deviceId) {
            item.session = Object.assign({}, session);
            item.session.deviceId = deviceId;
          }
          item.updatedAt = stamp;
          item.workspace = group.name || '';
          item.workspaceKey = group.nameKey;
          item.status = 'recent';
          byId.set(key, item);
        }
      }
    }
    if (Array.isArray(devices) && devices.length) {
      for (let d = 0; d < devices.length; d++) {
        if (devices[d]) codeexAddGroups(devices[d].groups, devices[d]);
      }
    }
    if (!byId.size) codeexAddGroups(groups, null);
    return Array.from(byId.values()).sort(function codeexNewest(a, b) {
      return b.updatedAt - a.updatedAt;
    });
  }, [recent, groups, devices]);
  const visible = react.useMemo(function codeexVisibleRecent() {
    return rows && !expanded && rows.length > 5 ? rows.slice(0, 5) : rows;
  }, [rows, expanded]);

  function codeexTabsHeader(ui, toggleAttention, title) {
    const el = react.createElement;
    const colors = props.colors;
    const bar = {};
    bar.style = JSON.parse('{"height":"100%","alignItems":"center","flexDirection":"row"}');
    if (recent) bar.style.flex = 1;
    function codeexSessionTab(text, active, press) {
      const button = {};
      button.accessibilityRole = 'tab';
      button.accessibilityState = {};
      button.accessibilityState.selected = active;
      button.accessibilityLabel = text;
      button.onPress = press;
      button.style = JSON.parse('{"height":"100%","justifyContent":"center","marginRight":14,"borderBottomWidth":2,"paddingTop":2}');
      button.style.borderBottomColor = active ? colors.accent : 'transparent';
      const label = {};
      label.style = JSON.parse('{"fontSize":14,"lineHeight":20}');
      label.style.color = active ? colors.text : colors.textSecondary;
      label.style.fontWeight = active ? '600' : '400';
      label.numberOfLines = 1;
      return el(ui.Pressable, button, el(ui.Text, label, text));
    }
    const focus = codeexSessionTab(title, !recent, function codeexSelectAttention() {
      if (recent) state[1](0);
      else toggleAttention();
    });
    const latest = available ? codeexSessionTab('最近会话', recent, function codeexSelectRecent() {
      if (!recent) state[1](1);
    }) : null;
    let more = null;
    if (recent && rows.length > 5) {
      const button = {};
      button.accessibilityRole = 'button';
      button.accessibilityState = {};
      button.accessibilityState.expanded = expanded;
      button.style = JSON.parse('{"height":"100%","justifyContent":"center","alignItems":"flex-end","flex":1,"paddingRight":4}');
      button.onPress = function codeexToggleRecent() { state[1](expanded ? 1 : 2); };
      const label = {};
      label.style = JSON.parse('{"fontSize":12,"lineHeight":18}');
      label.style.color = colors.accent;
      label.numberOfLines = 1;
      more = el(ui.Pressable, button, el(ui.Text, label, expanded ? '收起' : '展开全部'));
    }
    return el(ui.View, bar, focus, latest, more);
  }
  return [visible, codeexTabsHeader];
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
function codeexHeader(style, props) {
  const spacing = {};
  spacing.marginTop = Math.max(8, props.topInset || 0);
  return [style, spacing];
}

function codeexTab(selected, color) {
  const style = {};
  style.fontWeight = selected ? '700' : '500';
  style.fontSize = 15;
  // The stock pressables already add side padding. Reclaim some of it so
  // Deepseek, Codex, search and filter fit on the same row at 320dp.
  style.minWidth = 73;
  style.marginHorizontal = -5;
  style.textAlign = 'center';
  style.paddingVertical = 5;
  style.borderRadius = 9;
  style.backgroundColor = selected ? color : 'transparent';
  style.color = selected ? '#ffffff' : color;
  return style;
}

// The original note sat beside the device name. Stack it below the name so
// host names and explicit ports have the whole text column, even at 360dp.
function codeexDeviceStyle(note) {
  const style = {};
  if (note) {
    style.fontSize = 10;
    style.lineHeight = 14;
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
