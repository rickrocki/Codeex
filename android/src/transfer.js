// Keep the menu independent of pairing and the sheet's transfer lifecycle.
function codeexTransferMenuAction(close) {
  return function codeexOpenTransfer() {
    close();
    const show = globalThis[Symbol.for('app.codeex.transfer.show')];
    if (show) show();
  };
}

// Keep credentials in the paired API. The sheet receives only display names,
// device IDs and the corresponding API objects. It never falls back to the
// current conversation's API, which may belong to a different computer.
function codeexTransferHost(react, ui, context) {
  const slot = Symbol.for('app.codeex.transfer');
  const props = {};
  const layout = context[2];
  const apis = layout.deviceApis;
  props.colors = context[0];
  props.deviceId = layout.activeDeviceId || context[4];
  props.devices = [];
  const seen = new Set();
  const directory = new Map();
  const entries = context[3];
  if (Array.isArray(entries)) {
    for (let i = 0; i < entries.length; i++) {
      const entry = entries[i];
      if (!entry || !entry.deviceId) continue;
      const snapshot = context[7] && context[7][entry.deviceId];
      directory.set(entry.deviceId, [(snapshot && snapshot.name) || entry.hostName ||
        (entry.session && entry.session.name), entry.label, entry.enabled]);
    }
  }
  function codeexTransferDevices(devices) {
    if (!Array.isArray(devices) || !apis || typeof apis.get !== 'function') return;
    for (let i = 0; i < devices.length; i++) {
      const device = devices[i];
      if (!device || device.enabled === false) continue;
      const id = device.deviceId || device.id;
      if (!id || seen.has(id)) continue;
      const api = apis.get(id);
      if (!api) continue;
      const fields = directory.get(id);
      if (fields && fields[2] === false) continue;
      const name = (fields && fields[0]) || device.hostName || device.name || (device.device && device.device.name) || device.deviceName ||
        (api.session && api.session.deviceName) || '';
      let match = typeof name === 'string' && name.startsWith('Codex · ');
      const groups = device.groups;
      if (!match && Array.isArray(groups)) {
        for (let j = 0; j < groups.length; j++) {
          const key = groups[j] && groups[j].workspaceId;
          if (typeof key === 'string' && (key === 'aihub-local-codex' || key.startsWith('aihub-local-codex-'))) match = true;
        }
      }
      if (!match) continue;
      const target = {};
      target.id = id;
      target.api = api;
      const label = (fields && fields[1]) || device.remark || device.label || name;
      target.name = label && label !== id ? label : 'Codex';
      props.devices.push(target);
      seen.add(id);
    }
  }
  codeexTransferDevices(layout.deviceGroups);
  codeexTransferDevices(context[3]);
  const counts = new Map();
  for (let i = 0; i < props.devices.length; i++) {
    const title = props.devices[i].name;
    counts.set(title, (counts.get(title) || 0) + 1);
  }
  for (let i = 0; i < props.devices.length; i++) {
    const target = props.devices[i];
    if (counts.get(target.name) > 1) target.name = target.name + ' · 电脑 ' + (i + 1);
  }
  if (!globalThis[slot]) {
    const present = Symbol.for('app.codeex.transfer.show');
    const safe = context[1];
    const native = context[5];
    const run = context[6];
    const el = react.createElement;
    const styles = JSON.parse(`{
      "backdrop":{"flex":1,"justifyContent":"flex-end","backgroundColor":"rgba(0,0,0,0.24)"},
      "spacer":{"flex":1},
      "panel":{"alignSelf":"center","width":"100%","maxWidth":540,"maxHeight":"91%","borderTopWidth":1,"borderTopLeftRadius":28,"borderTopRightRadius":28,"paddingHorizontal":20},
      "header":{"flexDirection":"row","alignItems":"center","justifyContent":"space-between","minHeight":60},
      "title":{"fontSize":22,"lineHeight":28,"fontWeight":"600","flexShrink":1},
      "action":{"alignItems":"center","justifyContent":"center","minHeight":44,"minWidth":44,"paddingHorizontal":4},
      "actionText":{"fontSize":15,"lineHeight":22,"fontWeight":"500","textAlign":"center"},
      "chip":{"minHeight":48,"borderRadius":14,"paddingVertical":10,"paddingHorizontal":14,"alignItems":"center","justifyContent":"center","marginBottom":6,"borderWidth":1},
      "button":{"borderRadius":15,"minHeight":50,"alignItems":"center","justifyContent":"center","marginVertical":8,"padding":12,"backgroundColor":"#0064D2"},
      "buttonText":{"fontSize":17,"lineHeight":22,"fontWeight":"600","textAlign":"center","color":"#FFFFFF"},
      "disabled":{"opacity":0.5},
      "caption":{"fontSize":13,"lineHeight":19,"marginTop":3},
      "warning":{"fontSize":15,"lineHeight":21,"marginVertical":8},
      "section":{"fontSize":17,"lineHeight":23,"fontWeight":"600","marginVertical":12},
      "card":{"borderRadius":17,"paddingHorizontal":14,"paddingTop":14,"paddingBottom":2,"marginBottom":10},
      "file":{"flexDirection":"row","alignItems":"center","gap":12,"paddingBottom":10,"borderBottomWidth":0.5},
      "badge":{"width":46,"height":46,"borderRadius":13,"alignItems":"center","justifyContent":"center"},
      "suffix":{"fontSize":12,"fontWeight":"700"},
      "name":{"fontSize":16,"lineHeight":22,"fontWeight":"600"},
      "row":{"flexDirection":"row","flexWrap":"wrap","alignItems":"center","justifyContent":"space-between"},
      "track":{"height":5,"borderRadius":3,"overflow":"hidden","marginTop":8},
      "fill":{"height":"100%","borderRadius":3},
      "empty":{"fontSize":15,"lineHeight":22,"paddingVertical":24,"textAlign":"center","paddingHorizontal":16,"borderRadius":17},
      "tint":{"backgroundColor":"rgba(0,122,255,0.12)"}
    }`);
    function codeexTransferLabel(value, style, color) {
      const label = {};
      const ink = {};
      ink.color = color;
      label.style = color ? [style, ink] : style;
      return el(ui.Text, label, value);
    }
    function codeexTransferButton(title, action, color, disabled, style, key) {
      const button = {};
      button.accessibilityRole = 'button';
      button.accessibilityLabel = title;
      button.disabled = !!disabled;
      button.onPress = action;
      button.style = [style || styles.action, disabled && styles.disabled];
      if (key) button.key = key;
      return el(ui.Pressable, button, codeexTransferLabel(title,
        color ? styles.actionText : styles.buttonText, color));
    }
    function codeexTransferView(style, key) {
      const view = {};
      if (key) view.key = key;
      view.style = style;
      return view;
    }
    function codeexTransferError(error) {
      const code = error && (error.code || error.error && error.error.code);
      const status = error && error.status;
      if (code === 'cancelled') return '已取消';
      if (code === 'too-large' || code === 'transfer-size') return '文件过大，单个文件不能超过 128 MB。';
      if (code === 'transfer-full') return '电脑上的文件互传空间已满，请先移除不再需要的文件。';
      if (code === 'transfer-missing') return '文件已过期或已移除，请刷新列表。';
      if (code === 'transfer-unconfirmed') return '文件可能已送达。请刷新「已发到电脑」列表，确认后再决定是否重发。';
      if (code === 'transfer-permission' || status === 403) return '需要电脑端的完整读写权限。';
      if (code === 'transfer-checksum' || code === 'checksum' || code === 'transfer-offset') return '文件校验失败，请重新传输。';
      if (code === 'transfer-storage') return '无法写入电脑，请检查磁盘空间。';
      if (code === 'transfer-unsupported' || status === 404) return '请将电脑端 Pilot 升级至 v1.6 或更高版本。';
      if (code === 'busy') return '另一个文件操作正在进行中，请稍后重试。';
      if (code === 'io' || code === 'invalid') return '手机无法读写该文件，请重新选择文件或保存位置。';
      if (code === 'transfer-invalid') return '文件信息无效，请刷新后重试。';
      return '连接中断，请检查电脑是否在线，然后重试。';
    }
    function codeexTransferSize(bytes) {
      if (bytes < 1024) return bytes + ' B';
      if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
      return (bytes / 1048576).toFixed(2) + ' MB';
    }

    // Keying this component by device discards stale rows, requests and status
    // together on switch. The lock prevents double taps between React renders.
    function codeexTransferPanel(props) {
      const insets = safe.useSafeAreaInsets();
      const colors = props.colors;
      const accent = colors.accent || '#326BEE';
      const muted = colors.textMuted || colors.textSecondary;
      const list = react.useState(null);
      const notice = react.useState('');
      const failure = react.useState('');
      const state = react.useState(null);
      const current = state[0];
      const operation = react.useRef(null);
      const loading = react.useRef(null);
      const api = props.api;
      const target = react.useRef(api);
      target.current = api;
      function codeexStopLoading() {
        if (loading.current) loading.current.cancel();
        loading.current = null;
      }
      function codeexLoadTransferList() {
        if (!target.current || operation.current || loading.current) return;
        const action = {};
        action.op = 'list';
        const task = run(target.current, null, action);
        loading.current = task;
        task.promise.then(function codeexLoadedTransfers(result) {
          if (loading.current !== task) return;
          loading.current = null;
          failure[1]('');
          list[1](result.items || []);
        }, function codeexListFailed(error) {
          if (loading.current !== task) return;
          loading.current = null;
          failure[1](codeexTransferError(error));
        });
      }
      react.useEffect(function codeexWatchTransfers() {
        codeexLoadTransferList();
        const timer = setInterval(function codeexPollTransfers() {
          if (ui.AppState.currentState === 'active') codeexLoadTransferList();
        }, 8000);
        return function codeexUnwatchTransfers() {
          clearInterval(timer);
          target.current = null;
          codeexStopLoading();
          if (operation.current) operation.current.cancel();
          operation.current = null;
        };
      }, []);
      function codeexTransferAction(op, item) {
        if (operation.current || !target.current) return;
        codeexStopLoading();
        const action = {};
        action.op = op;
        action.item = item;
        const task = run(target.current, native(ui), action, function codeexTransferProgress(message, percent, final) {
          if (operation.current === task) state[1]([message, percent, final]);
        });
        operation.current = task;
        notice[1]('');
        state[1]([op === 'send' ? '请选择文件…' : op === 'save' ? '请选择保存位置…' : '正在移除…', 0, op === 'remove']);
        function codeexTransferEnd(message) {
          if (operation.current !== task) return;
          operation.current = null;
          state[1](null);
          notice[1](message);
          codeexLoadTransferList();
        }
        task.promise.then(function codeexTransferSuccess(result) {
          codeexTransferEnd(typeof result === 'string' ? result : op === 'save' ? '已保存到手机' :
            op === 'send' ? '已发送到电脑' : '已从文件互传列表移除');
        }, function codeexTransferFailure(error) {
          codeexTransferEnd(codeexTransferError(error));
        });
      }
      function codeexCloseTransfer() {
        if (!operation.current) props.close();
      }
      const card = {};
      card.backgroundColor = colors.background === '#000000' ?
        'rgba(59,59,65,0.74)' : 'rgba(255,255,255,0.83)';
      const rule = {};
      rule.borderBottomColor = colors.border;
      function codeexTransferCard(item) {
        const incoming = item.direction === 'toPhone';
        const minutes = Math.max(1, Math.ceil((item.expiresAt - Date.now()) / 60000));
        const expiry = minutes > 60 ? Math.ceil(minutes / 60) + ' 小时后过期' : minutes + ' 分钟后过期';
        const status = incoming ? (item.savedAt ? '已保存' : '待接收') : '已发送';
        function codeexRemoveTransfer() {
          const cancel = {};
          cancel.text = '取消';
          cancel.style = 'cancel';
          const remove = {};
          remove.style = 'destructive';
          remove.text = '移除';
          remove.onPress = function codeexConfirmRemove() { codeexTransferAction('remove', item); };
          ui.Alert.alert('从文件互传列表移除？', item.name + '\n已另存的副本不会被删除。', [cancel, remove]);
        }
        const dot = item.name.lastIndexOf('.');
        const ext = dot > 0 && dot + 1 < item.name.length ? item.name.slice(dot + 1, dot + 5).toUpperCase() : '文件';
        return el(ui.View, codeexTransferView([styles.card, card], item.id),
          el(ui.View, codeexTransferView([styles.file, rule]),
            el(ui.View, codeexTransferView([styles.badge, styles.tint]),
              codeexTransferLabel(ext, styles.suffix, accent)),
            el(ui.View, codeexTransferView(styles.spacer),
              codeexTransferLabel(item.name, styles.name, colors.text),
              codeexTransferLabel(codeexTransferSize(item.size) + '  ·  ' + status + '  ·  ' + expiry, styles.caption, muted))),
          el(ui.View, codeexTransferView(styles.row),
            codeexTransferButton('移除', codeexRemoveTransfer, muted, current),
            incoming ? codeexTransferButton(item.savedAt ? '再次保存' : '保存到手机',
              function codeexSaveTransfer() { codeexTransferAction('save', item); }, accent, current) : null));
      }
      let sendTitle = '选择文件发到电脑';
      const devices = props.devices.map(function codeexTransferChip(device) {
        const selected = device.id === props.deviceId;
        if (selected && props.devices.length > 1) sendTitle = '发送到 ' + device.name;
        const tint = {};
        tint.borderColor = selected ? accent : 'transparent';
        return codeexTransferButton(device.name, function codeexSelectTransferTarget() {
          if (!selected && !operation.current) props.select(device.id);
        }, selected ? accent : colors.text, current, [styles.chip, selected ? styles.tint : card, tint], device.id);
      });
      const received = [];
      const sent = [];
      if (list[0]) {
        for (let i = 0; i < list[0].length; i++) {
          const item = list[0][i];
          if (item.direction === 'toPhone') received.push(codeexTransferCard(item));
          else if (item.direction === 'toDesktop') sent.push(codeexTransferCard(item));
        }
      }
      let progress = null;
      if (current) {
        const fill = {};
        fill.width = current[1] + '%';
        fill.backgroundColor = accent;
        progress = el(ui.View, null,
          codeexTransferLabel(current[0], styles.warning, colors.text),
          el(ui.View, codeexTransferView([styles.track, styles.tint]), el(ui.View, codeexTransferView([styles.fill, fill]))),
          el(ui.View, codeexTransferView(styles.row),
            codeexTransferLabel(current[1] + '%', styles.caption, muted),
            current[2] ? null : codeexTransferButton('取消传输', function codeexTransferCancelButton() {
              if (operation.current) operation.current.cancel();
            }, accent)));
      }
      const modal = {};
      modal.transparent = true;
      modal.animationType = 'slide';
      modal.onRequestClose = codeexCloseTransfer;
      const background = codeexTransferView(styles.spacer);
      background.onPress = codeexCloseTransfer;
      const panel = {};
      panel.backgroundColor = colors.background === '#000000' ?
        'rgba(24,24,28,0.92)' : 'rgba(245,246,251,0.92)';
      panel.borderTopColor = colors.menuBorder;
      panel.paddingTop = 6;
      panel.paddingBottom = Math.max(18, insets.bottom + 8);
      panel.paddingLeft = Math.max(20, insets.left || 0);
      panel.paddingRight = Math.max(20, insets.right || 0);
      const blank = !api ? '请先扫描电脑端 Pilot 的 Codex 配对码。' :
        failure[0] ? '' : !list[0] ? '正在连接电脑…' :
        !received.length && !sent.length ? '还没有文件。可在电脑端打开「文件互传」发送文件到手机。' : '';
      const shade = codeexTransferView(styles.backdrop);
      shade.testID = 'codeex.frosted';
      return el(ui.Modal, modal, el(ui.View, shade,
        el(ui.Pressable, background),
        el(ui.View, codeexTransferView([styles.panel, panel]),
          el(ui.View, codeexTransferView(styles.header),
            codeexTransferLabel('文件互传', styles.title, colors.text),
            codeexTransferButton('关闭', codeexCloseTransfer, accent, current)),
          el(ui.ScrollView, null, devices,
            api ? codeexTransferButton(sendTitle, function codeexSendTransfer() {
              codeexTransferAction('send');
            }, null, current || !list[0] || failure[0], styles.button) : null,
            api ? codeexTransferLabel('单个文件不超过 128 MB，保留 24 小时。', styles.caption, muted) : null,
            progress,
            notice[0] ? codeexTransferLabel(notice[0], styles.warning, accent) : null,
            failure[0] ? codeexTransferLabel(failure[0], styles.warning, colors.text) : null,
            api ? el(ui.View, codeexTransferView(styles.row),
              codeexTransferLabel('电脑发来', styles.section, colors.text),
              codeexTransferButton('刷新', codeexLoadTransferList, accent, current)) : null,
            blank ? codeexTransferLabel(blank, [styles.empty, card], muted) : null,
            received.length || !sent.length ? received : codeexTransferLabel('暂无待接收文件', styles.caption, muted),
            sent.length ? codeexTransferLabel('已发到电脑', styles.section, colors.text) : null, sent))));
    }

    globalThis[slot] = function codeexTransferEntry(props) {
      const state = react.useState(null);
      const devices = props.devices;
      const opened = state[0] !== null;
      const id = opened ? state[0] : props.deviceId;
      let selected = null;
      for (let i = 0; i < devices.length; i++) {
        if (devices[i].id === id) selected = devices[i];
      }
      if (!opened && !selected) selected = devices[0];
      const targetId = selected ? selected.id : '';
      react.useLayoutEffect(function codeexBindTransferMenu() {
        if (opened) return;
        function codeexShowTransfer() { state[1](targetId); }
        globalThis[present] = codeexShowTransfer;
        return function codeexUnbindTransferMenu() {
          if (globalThis[present] === codeexShowTransfer) globalThis[present] = null;
        };
      }, [opened, targetId]);
      if (opened) {
        const sheet = {};
        sheet.key = selected ? state[0] : '';
        sheet.colors = props.colors;
        sheet.devices = devices;
        sheet.deviceId = id;
        sheet.api = selected && selected.api;
        sheet.close = function codeexDismissTransfer() { state[1](null); };
        sheet.select = state[1];
        return el(codeexTransferPanel, sheet);
      }
      return null;
    };
  }
  return react.createElement(globalThis[slot], props);
}

// Exports for Metro and the local JavaScript tests.
if (typeof module !== "undefined") module.exports = {
  codeexTransferMenuAction,
  codeexTransferHost
};
