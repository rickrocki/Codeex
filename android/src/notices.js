// Observe the same per-device snapshots as the drawer. Opening the app or
// reconnecting a computer establishes the baseline for subsequent changes.
function codeexNoticeQueue(source, app, chats, show) {
  const devices = new Map();
  let queue = [];
  let visible = null;
  let timer;
  let active = app.currentState === 'active';

  function codeexReading(item) {
    const chat = chats.getActiveChat();
    return chat && chat.sessionId === item.sessionId &&
      (!chat.deviceId || chat.deviceId === item.deviceId);
  }
  function codeexNextNotice() {
    queue = queue.filter(function codeexRelevant(item) {
      const device = devices.get(item.deviceId);
      const row = device && device.rows.get(item.sessionId);
      if (!row || codeexReading(item)) return false;
      if (item.type === 'question') return row.pendingInteraction === 'question';
      return !row.running && !row.pendingInteraction && !row.lastTurnError &&
        (!row.lastTurn || row.lastTurn.status === 'completed');
    });
    const next = queue[0] || null;
    if (visible === next) return;
    clearTimeout(timer);
    visible = next;
    show(next);
    if (next) timer = setTimeout(function codeexExpireNotice() { codeexDismissNotice(next); }, 4000);
  }
  function codeexDismissNotice(item) {
    if (!item || visible !== item) return false;
    queue.shift();
    codeexNextNotice();
    return true;
  }
  function codeexAddNotice(row, deviceId, type) {
    const item = {};
    item.sessionId = row.sessionId;
    item.deviceId = deviceId;
    item.title = row.title || '未命名会话';
    item.type = type;
    if (codeexReading(item)) return;
    queue = queue.filter(function codeexReplaceNotice(old) {
      return old.deviceId !== deviceId || old.sessionId !== row.sessionId;
    });
    queue.push(item);
  }
  function codeexFinished(row, prior) {
    if (!prior || row.running || row.pendingInteraction || row.lastTurnError) return false;
    const turn = row.lastTurn;
    const old = prior.lastTurn;
    if (!turn) return row.completed && !prior.completed;
    if (turn.status !== 'completed') return false;
    if (!old) return prior.running || (row.completed && !prior.completed);
    if (turn.endedAt && old.endedAt && turn.endedAt !== old.endedAt) return turn.endedAt > old.endedAt;
    // The turn receipt may arrive before the running flag clears.
    return turn.turn > old.turn || (prior.running && row.completed && !prior.completed);
  }
  function codeexCheckDevice(deviceId, snapshot) {
    if (!snapshot || snapshot.online === false || snapshot.dataReady === false ||
        !Array.isArray(snapshot.items)) {
      devices.delete(deviceId);
      return;
    }
    const previous = devices.get(deviceId);
    if (previous && previous.items === snapshot.items) return;
    const rows = new Map();
    const device = {};
    device.items = snapshot.items;
    device.rows = rows;
    devices.set(deviceId, device);
    for (let i = 0; i < snapshot.items.length; i++) {
      const row = snapshot.items[i];
      if (!row || !row.sessionId || row.archived || rows.has(row.sessionId)) continue;
      rows.set(row.sessionId, row);
      if (!previous) continue;
      const prior = previous.rows.get(row.sessionId);
      if (row.pendingInteraction === 'question') {
        const rpc = row.pendingCard && row.pendingCard.rpcId;
        const last = prior && prior.pendingCard && prior.pendingCard.rpcId;
        if (!prior || prior.pendingInteraction !== 'question' || (rpc && last && rpc !== last)) {
          codeexAddNotice(row, deviceId, 'question');
        }
      } else if (codeexFinished(row, prior)) {
        codeexAddNotice(row, deviceId, 'completed');
      }
    }
  }
  function codeexReadNotices() {
    if (!active || app.currentState !== 'active') return;
    const snapshots = source.getSnapshot();
    devices.forEach(function codeexForgetDevice(device, id) {
      if (!snapshots[id]) devices.delete(id);
    });
    const ids = Object.keys(snapshots);
    for (let i = 0; i < ids.length; i++) codeexCheckDevice(ids[i], snapshots[ids[i]]);
    codeexNextNotice();
  }
  const unsubscribe = source.subscribe(codeexReadNotices);
  const listener = app.addEventListener('change', function codeexNoticeFocus(state) {
    if (active === (state === 'active')) return;
    active = state === 'active';
    devices.clear();
    codeexNextNotice();
    if (active) codeexReadNotices();
  });
  codeexReadNotices();
  return [codeexNextNotice, codeexDismissNotice, function codeexStopNotices() {
    active = false;
    clearTimeout(timer);
    listener.remove();
    unsubscribe();
    visible = null;
    queue = [];
    devices.clear();
  }];
}

function codeexNoticeHost(react, ui, args) {
  const slot = Symbol.for('app.codeex.notices');
  if (!globalThis[slot]) {
    const el = react.createElement;
    const styles = JSON.parse(`{
      "layer":{"position":"absolute","left":12,"right":12,"alignItems":"center","zIndex":1000},
      "bar":{"width":"100%","maxWidth":440,"flexDirection":"row","alignItems":"center","borderRadius":20,
        "borderWidth":0.5,"boxShadow":"0px 5px 18px rgba(19,36,66,0.18)"},
      "open":{"flex":1,"flexDirection":"row","alignItems":"center","paddingVertical":12,"paddingLeft":14},
      "badge":{"width":36,"height":36,"borderRadius":18,"alignItems":"center","justifyContent":"center"},
      "glyph":{"fontSize":21,"fontWeight":"700","lineHeight":26},
      "body":{"flex":1,"minWidth":0,"marginLeft":11},
      "status":{"fontSize":13,"fontWeight":"600","lineHeight":18},
      "title":{"fontSize":15,"fontWeight":"500","lineHeight":21,"marginTop":2},
      "dismiss":{"width":44,"minHeight":48,"alignItems":"center","justifyContent":"center"},
      "close":{"fontSize":22,"lineHeight":28}
    }`);
    globalThis[slot] = function codeexForegroundNotice(props) {
      const context = props.value;
      const source = context[0];
      const open = context[1];
      const chats = context[2];
      const colors = context[3];
      const insets = context[4].useSafeAreaInsets();
      const reduce = context[5];
      const createQueue = context[6];
      const chat = chats.useActiveChat();
      const state = react.useState(null);
      const controller = react.useRef(null);
      const item = state[0];
      const opacity = react.useMemo(function codeexNoticeOpacity() {
        return new ui.Animated.Value(1);
      }, []);
      react.useEffect(function codeexSubscribeNotices() {
        const queue = createQueue(source, ui.AppState, chats, state[1]);
        controller.current = queue;
        return function codeexUnsubscribeNotices() {
          controller.current = null;
          queue[2]();
        };
      }, [source, chats]);
      react.useLayoutEffect(function codeexCheckCurrentChat() {
        if (controller.current) controller.current[0]();
      }, [chat]);
      react.useLayoutEffect(function codeexFadeNotice() {
        if (!item || reduce) { opacity.setValue(1); return; }
        opacity.setValue(0);
        const options = {};
        options.toValue = 1;
        options.duration = 160;
        options.useNativeDriver = true;
        const animation = ui.Animated.timing(opacity, options);
        animation.start();
        return function codeexStopFade() { animation.stop(); };
      }, [item, reduce, opacity]);
      if (!item) return null;
      const ask = item.type === 'question';
      const dark = colors.background === '#000000';
      const accent = {};
      accent.color = ask ? colors.accent : (dark ? '#61DCA5' : '#087A52');
      const badge = {};
      badge.backgroundColor = ask ? (dark ? '#173757' : '#E3F0FF') : (dark ? '#133C30' : '#DEF7ED');
      const bar = {};
      bar.backgroundColor = colors.cardBg;
      bar.borderColor = colors.menuBorder;
      bar.opacity = opacity;
      const top = {};
      top.top = insets.top + 6;
      const layer = {};
      layer.style = [styles.layer, top];
      layer.pointerEvents = 'box-none';
      const main = {};
      main.style = styles.open;
      main.accessibilityRole = 'button';
      main.accessibilityLiveRegion = 'polite';
      const status = ask ? '等你回答' : '任务已完成';
      main.accessibilityLabel = status + '，' + item.title + '，打开会话';
      main.onPress = function codeexVisitNotice() {
        if (controller.current && controller.current[1](item)) open(item.sessionId, item.title, item.deviceId);
      };
      const close = {};
      close.style = styles.dismiss;
      close.accessibilityRole = 'button';
      close.accessibilityLabel = '关闭提示';
      close.onPress = function codeexCloseNotice() {
        if (controller.current) controller.current[1](item);
      };
      const title = {};
      title.color = colors.text;
      const muted = {};
      muted.color = colors.textMuted;
      function codeexStyled(style) {
        const result = {};
        result.style = style;
        return result;
      }
      const line = codeexStyled([styles.title, title]);
      line.numberOfLines = 1;
      return el(ui.View, layer, el(ui.Animated.View, codeexStyled([styles.bar, bar]),
        el(ui.Pressable, main,
          el(ui.View, codeexStyled([styles.badge, badge]),
            el(ui.Text, codeexStyled([styles.glyph, accent]), ask ? '?' : '✓')),
          el(ui.View, codeexStyled(styles.body),
            el(ui.Text, codeexStyled([styles.status, accent]), status),
            el(ui.Text, line, item.title))),
        el(ui.Pressable, close, el(ui.Text, codeexStyled([styles.close, muted]), '×'))));
    };
  }
  const props = {};
  props.value = args;
  return react.createElement(globalThis[slot], props);
}

// Exports for Metro and the local JavaScript tests.
if (typeof module !== "undefined") module.exports = {
  codeexNoticeQueue,
  codeexNoticeHost
};
