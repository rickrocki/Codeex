// The native drawer flattens a local nickname and the original name into
// one string. Preserve host identity for empty/offline lists. Only public
// display fields and the current device id belong in this context.
function codeexComputerDirectory(react, child, args) {
  const key = Symbol.for('app.codeex.computerDirectory');
  const scope = globalThis[key] || (globalThis[key] = react.createContext(null));
  const entries = args[0];
  const active = args[1];
  const snapshots = args[2];
  const props = {};
  props.value = react.useMemo(function codeexComputerNames() {
    const names = new Map();
    for (let i = 0; i < entries.length; i++) {
      const entry = entries[i];
      const snapshot = snapshots && snapshots[entry.deviceId];
      const name = (snapshot && snapshot.name) || entry.hostName || (entry.session && entry.session.name);
      names.set(entry.deviceId, [name, entry.label, entry.deviceId === active]);
    }
    return names;
  }, [entries, active, snapshots]);
  return react.createElement(scope.Provider, props, child);
}

function codeexIdentifyComputers(react, rows) {
  const key = Symbol.for('app.codeex.computerDirectory');
  const scope = globalThis[key] || (globalThis[key] = react.createContext(null));
  const names = react.useContext(scope);
  return react.useMemo(function codeexNamedComputers() {
    if (!names || !Array.isArray(rows)) return rows;
    return rows.map(function codeexNamedComputer(row) {
      const fields = row && names.get(row.deviceId);
      if (!fields) return row;
      const copy = Object.assign({}, row);
      copy.hostName = fields[0] || row.hostName;
      copy.remark = fields[1] || row.remark;
      copy.active = fields[2];
      return copy;
    });
  }, [names, rows]);
}

// Scope the picker to this drawer. Keep the complete list in the parent so
// other connections, active conversations and their drafts stay untouched.
function codeexComputers(react, ui, args) {
  const devices = args[0];
  const codex = args[1];
  const slot = Symbol.for('app.codeex.computerPicker');
  if (!globalThis[slot]) {
    const scope = react.createContext(null);
    const el = react.createElement;
    const styles = JSON.parse(`{
      "overlay":{"flex":1,"backgroundColor":"rgba(0,0,0,0.16)"},
      "close":{"position":"absolute","top":0,"bottom":0,"left":0,"right":0},
      "card":{"borderRadius":22,"borderWidth":1,"boxShadow":"0px 5px 16px rgba(22,35,60,0.20)","overflow":"hidden","paddingVertical":6},
      "heading":{"fontSize":13,"fontWeight":"600","paddingHorizontal":16,"paddingVertical":8},
      "row":{"flexDirection":"row","alignItems":"center","minHeight":54,"paddingHorizontal":16,"paddingVertical":8},
      "body":{"flex":1,"minWidth":0},
      "title":{"fontSize":16,"fontWeight":"600","lineHeight":22},
      "detail":{"fontSize":12,"lineHeight":18,"marginTop":1},
      "status":{"marginLeft":8,"fontSize":12},
      "check":{"marginLeft":8,"width":16,"fontSize":17,"fontWeight":"700"}
    }`);
    function codeexComputerPicker(props) {
      const model = react.useContext(scope);
      const position = react.useState(null);
      const size = ui.useWindowDimensions();
      const original = props.children;
      const colors = props.colors;
      if (!model) return original;
      const all = model[0];
      const current = model[1];
      const pick = model[2];
      const open = position[0];
      function codeexCloseComputers() { position[1](null); }
      function codeexHostTitle(device) {
        const name = device.hostName || device.name;
        return name && name !== device.deviceId ? name : 'Codex';
      }
      const button = {};
      button.disabled = false;
      button.accessibilityRole = 'button';
      button.accessibilityLabel = '切换 Codex 电脑，当前为' + (current.remark || codeexHostTitle(current));
      button.accessibilityState = {};
      button.accessibilityState.expanded = !!open;
      button.onPress = function codeexOpenComputers(event) {
        const point = event && event.nativeEvent;
        const y = point && point.pageY - point.locationY;
        const x = point && point.pageX - point.locationX;
        position[1]([x || 100, (y || 32) + 40]);
      };
      const label = react.cloneElement(original.props.children, null, open ? 'Codex ▴' : 'Codex ▾');
      const tab = react.cloneElement(original, button, label);
      if (!open) return tab;
      const width = Math.min(310, size.width - 24);
      const left = Math.max(12, Math.min(open[0] + 36 - width / 2, size.width - width - 12));
      const top = Math.max(8, Math.min(open[1], size.height - 180));
      const card = {};
      const layout = {};
      layout.marginLeft = left;
      layout.marginTop = top;
      layout.width = width;
      layout.maxHeight = size.height - top - 24;
      layout.backgroundColor = colors.menuBg || colors.cardBg || colors.background;
      layout.borderColor = colors.menuBorder || colors.border;
      card.style = [styles.card, layout];
      const secondary = {};
      secondary.color = colors.textSecondary;
      const accent = {};
      accent.color = colors.accent;
      const heading = {};
      heading.style = [styles.heading, secondary];
      const items = all.map(function codeexComputerRow(device, index) {
        const selected = device.deviceId === current.deviceId;
        const name = codeexHostTitle(device);
        const text = device.remark || name;
        const offline = device.online === false;
        const item = {};
        item.key = device.deviceId;
        item.accessibilityRole = 'button';
        item.accessibilityState = {};
        item.accessibilityState.selected = selected;
        item.onPress = function codeexSelectComputer() {
          codeexCloseComputers();
          pick(device.deviceId);
        };
        const bg = {};
        if (selected) bg.backgroundColor = 'rgba(28,126,246,0.10)';
        item.style = [styles.row, bg];
        const body = {};
        body.style = styles.body;
        const title = {};
        const tint = {};
        tint.color = selected ? colors.accent : colors.text;
        title.style = [styles.title, tint];
        title.numberOfLines = 2;
        const subtitle = {};
        subtitle.style = [styles.detail, secondary];
        subtitle.numberOfLines = 1;
        const status = {};
        status.style = [styles.status, offline ? secondary : accent];
        const check = {};
        check.style = [styles.check, accent];
        // Duplicated Windows names and aliases are valid. Do not expose the
        // pairing identifier, URLs or other connection metadata in the label.
        let detail = device.remark && device.remark !== name ? name : '';
        for (let j = 0; j < all.length; j++) {
          const other = all[j];
          if (j !== index && (other.remark || codeexHostTitle(other)) === text && codeexHostTitle(other) === name) {
            detail = (detail ? detail + ' · ' : '') + '电脑 ' + (index + 1);
            break;
          }
        }
        return el(ui.Pressable, item, el(ui.View, body, el(ui.Text, title, text),
          detail ? el(ui.Text, subtitle, detail) : null),
          el(ui.Text, status, offline ? '离线' : device.online ? '在线' : '连接中'),
          el(ui.Text, check, selected ? '✓' : ''));
      });
      const overlay = {};
      overlay.testID = 'codeex.frosted';
      overlay.style = styles.overlay;
      const close = {};
      close.style = styles.close;
      close.accessibilityLabel = '关闭电脑列表';
      close.onPress = codeexCloseComputers;
      const modal = {};
      modal.transparent = true;
      modal.visible = true;
      modal.animationType = 'fade';
      modal.onRequestClose = codeexCloseComputers;
      const menu = el(ui.Modal, modal, el(ui.View, overlay, el(ui.Pressable, close),
        el(ui.View, card, el(ui.Text, heading, '切换 Codex 电脑'), el(ui.ScrollView, null, items))));
      return el(react.Fragment, null, tab, menu);
    }
    function codeexWrapComputerTab(child, colors) {
      const props = {};
      props.colors = colors;
      return el(codeexComputerPicker, props, child);
    }
    globalThis[slot] = [scope, codeexWrapComputerTab];
  }

  const selection = react.useState(null);
  const active = codex && Array.isArray(devices) && devices.length > 0;
  const current = react.useMemo(function codeexSelectedComputer() {
    if (!active) return null;
    let owner = null;
    for (let i = 0; i < devices.length; i++) {
      const d = devices[i];
      if (d.deviceId === selection[0]) return d;
      if (d.active) owner = d;
    }
    return owner || devices[0];
  }, [active, devices, selection[0]]);
  // Follow the active chat until the first explicit selection. Keep that
  // pairing across refresh, reordering and offline status changes.
  const id = current && current.deviceId;
  react.useEffect(function codeexRememberComputer() {
    if (id && selection[0] && id !== selection[0]) selection[1](id);
  }, [id, selection[0]]);
  const multiple = active && devices.length > 1;
  const visible = react.useMemo(function codeexVisibleComputer() {
    return multiple ? [current] : devices;
  }, [multiple, current, devices]);
  const model = react.useMemo(function codeexComputerModel() {
    return multiple ? [devices, current, selection[1]] : null;
  }, [multiple, devices, current]);
  function codeexProvideComputers(child) {
    const props = {};
    props.value = model;
    return react.createElement(globalThis[slot][0].Provider, props, child);
  }
  return [visible, codeexProvideComputers];
}

// Called by the existing tab renderer, which is memoized independently from
// device updates. React context keeps the menu and its names live.
function codeexComputerTab(child, colors) {
  const picker = globalThis[Symbol.for('app.codeex.computerPicker')];
  return picker ? picker[1](child, colors) : child;
}

// Exports for Metro and the local JavaScript tests.
if (typeof module !== "undefined") module.exports = {
  codeexComputerDirectory,
  codeexIdentifyComputers,
  codeexComputers,
  codeexComputerTab
};
