// Each visible screen owns its prediction. Sharing only the Context type
// keeps the API, latest reply and input isolated across devices and tabs.
function codeexPredictionScope(react, screen, child) {
  const key = Symbol.for('app.codeex.prediction');
  const scope = globalThis[key] || (globalThis[key] = react.createContext(null));
  const wrapper = Symbol.for('app.codeex.predictionHost');
  if (!globalThis[wrapper]) {
    function codeexPredictionHost(props) {
      const state = react.useState(null);
      const value = {};
      value.value = [props.api, props.sessionId, state[0], state[1]];
      return react.createElement(scope.Provider, value, props.children);
    }
    globalThis[wrapper] = codeexPredictionHost;
  }
  const props = {};
  props.api = screen.api;
  props.sessionId = screen.sessionId;
  return react.createElement(globalThis[wrapper], props, child);
}

function codeexComposerPrediction(react, ui, args) {
  const session = args[0];
  const input = args[1];
  const change = args[2];
  const header = args[3];
  const placeholder = args[4];
  const colors = args[5];
  const key = Symbol.for('app.codeex.prediction');
  const scope = globalThis[key] || (globalThis[key] = react.createContext(null));
  const chat = react.useContext(scope);
  const entry = chat && chat[2];
  const guard = react.useRef(null);
  // DraftInput is an uncontrolled native editor. Its revision and focus
  // counters are how the built-in long-text editor applies an external edit.
  const accepted = react.useState(0);
  const revision = accepted[0] ? args[11] + ':suggestion:' + accepted[0] : args[11];
  const focused = react.useState(0);
  const focus = focused[0] ? (args[12] || 0) + focused[0] : args[12];
  function codeexRequestDraftFocus() {
    focused[1](function codeexNextFocus(value) { return value + 1; });
  }
  const owner = react.useRef(null);
  react.useEffect(function codeexRefocusDraft() {
    if (!accepted[0] || owner.current !== session) return;
    // Let Android finish blurring the previous native editor before focusing
    // the replacement. A screen change must not pull up another keyboard.
    const timer = setTimeout(codeexRequestDraftFocus, 140);
    return function codeexCancelFocus() { clearTimeout(timer); };
  }, [session, accepted[0]]);
  const codex = session && session.startsWith('codex-');
  const empty = codex && !input && !header && !args[6] && !args[7] && !args[8] &&
    !(args[9] && args[9].length) && !(args[10] && args[10].length) && !args[13] && !args[14];
  const enabled = empty && entry && entry[0] === chat[0] && entry[1] === session && chat[1] === session;
  const text = enabled ? entry[2] : empty && placeholder;
  // The ordinary hint may also wrap at larger font sizes. It can focus the
  // editor, but only the current prediction can replace the draft.
  const target = enabled ? entry : text ? session : null;
  function codeexCancelSpace(active) {
    if (active && active.timer != null) {
      clearTimeout(active.timer);
      active.timer = null;
    }
  }
  react.useLayoutEffect(function codeexGuardPrediction() {
    const active = {};
    active.target = target;
    active.text = '';
    guard.current = active;
    return function codeexDropPrediction() {
      codeexCancelSpace(active);
      guard.current = null;
    };
  }, [target]);
  // Android sizes a blank native editor from its empty value, even when its
  // hint wraps. Let Text participate in layout alongside the native editor.
  // Keep the editor in the same child slot when typing starts to retain focus.
  function codeexDraftPreview(editor) {
    if (!codex) return editor;
    let row = null;
    let field = null;
    let extra = null;
    let preview = null;
    if (text) {
      row = {};
      row.style = JSON.parse('{"flexDirection":"row"}');
      field = {};
      field.style = JSON.parse('{"width":"100%","marginLeft":"-100%"}');
      // Only the extra space below the native hit area needs a tap handler.
      // Keep selection, long-press and the IME on the native field itself.
      const rest = {};
      rest.style = JSON.parse('{"flexGrow":1}');
      rest.accessible = false;
      rest.onPress = function codeexFocusPreview() {
        if (guard.current && guard.current.target === target) codeexRequestDraftFocus();
      };
      extra = react.createElement(ui.Pressable, rest);
      const hint = {};
      hint.style = JSON.parse('{"width":"100%","paddingHorizontal":16,"paddingTop":3,"paddingBottom":8,"fontSize":15,"lineHeight":22}');
      hint.style.color = colors.placeholder;
      hint.numberOfLines = 3;
      hint.ellipsizeMode = 'tail';
      hint.pointerEvents = 'none';
      hint.accessible = !enabled;
      preview = react.createElement(ui.Text, hint, text);
    }
    return react.createElement(ui.View, row, preview, react.createElement(ui.View, field, editor, extra));
  }
  if (!enabled) return [change, header, text ? '' : placeholder, revision, focus, codeexDraftPreview];
  function codeexFillPrediction() {
    const active = guard.current;
    if (!active || active.target !== entry || active.text) return;
    codeexCancelSpace(active);
    guard.current = null;
    owner.current = session;
    change(text);
    accepted[1](function codeexNextRevision(value) { return value + 1; });
    // The suggestion belongs to the reply. The draft only controls its
    // visibility, so erasing an accepted suggestion can offer it again.
  }
  function codeexIsSpace(value) {
    return value === ' ' || value === '\u3000' || value === '\u00a0';
  }
  function codeexPredictionInput(next) {
    const active = guard.current;
    if (!active || active.target !== entry) return;
    if (!active.text && codeexIsSpace(next)) return codeexFillPrediction();
    // An empty IME echo on focus must not disarm the next press. Keep
    // ordinary text, including a space inside it, untouched.
    if (next) codeexCancelSpace(active);
    active.text = next;
    change(next);
  }
  // Some keyboards report a Space key without committing a literal space.
  // Give onChangeText priority so an IME committing a word wins the race.
  codeexPredictionInput.onKeyPress = function codeexPredictionKey(key) {
    const active = guard.current;
    if (!active || active.target !== entry || active.text || active.timer != null) return;
    if (!codeexIsSpace(key) && key !== 'Space' && key !== 'Spacebar') return;
    active.timer = setTimeout(function codeexPendingSpace() {
      if (guard.current === active) codeexFillPrediction();
    }, 120);
  };
  const tap = {};
  tap.onPress = codeexFillPrediction;
  tap.accessibilityRole = 'button';
  tap.accessibilityLabel = '填入预测 · ' + text;
  tap.style = JSON.parse('{"minHeight":32,"paddingHorizontal":12,"alignSelf":"flex-end","justifyContent":"center"}');
  const label = {};
  label.style = JSON.parse('{"fontSize":12,"fontWeight":"500"}');
  label.style.color = colors.accent;
  const action = react.createElement(ui.Pressable, tap, react.createElement(ui.Text, label, '点击或按空格填入'));
  return [codeexPredictionInput, action, '', revision, focus, codeexDraftPreview];
}
