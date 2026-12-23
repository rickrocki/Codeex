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
        const label = device.name || (device.device && device.device.name);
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
    const label = multi ? (device.name || (device.device && device.device.name)) : '';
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
    if (device && Array.isArray(device.groups) && device.groups.length) return device.groups;
  }
  return flat;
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
