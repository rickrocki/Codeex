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
  const owner = react.useRef(null);
  react.useEffect(function codeexRefocusDraft() {
    if (!accepted[0] || owner.current !== session) return;
    // Let Android finish blurring the previous native editor before focusing
    // the replacement. A screen change must not pull up another keyboard.
    const timer = setTimeout(function codeexFocusDraft() { focused[1](accepted[0]); }, 140);
    return function codeexCancelFocus() { clearTimeout(timer); };
  }, [session, accepted[0]]);
  const enabled = entry && entry[0] === chat[0] && entry[1] === session && chat[1] === session &&
    session && session.startsWith('codex-') && !input && !header && !args[6] && !args[7] && !args[8] &&
    !(args[9] && args[9].length) && !(args[10] && args[10].length);
  react.useLayoutEffect(function codeexGuardPrediction() {
    guard.current = enabled ? entry : null;
    return function codeexDropPrediction() { guard.current = null; };
  }, [entry, enabled, session]);
  if (!enabled) return [change, header, placeholder, revision, focus];
  const text = entry[2];
  function codeexFillPrediction() {
    if (guard.current !== entry) return;
    guard.current = null;
    owner.current = session;
    change(text);
    accepted[1](accepted[0] + 1);
    chat[3](null);
  }
  function codeexPredictionInput(next) {
    // Use committed text, not key-down: IMEs also use Space to choose words.
    if (next === ' ' && guard.current === entry) return codeexFillPrediction();
    guard.current = null;
    change(next);
  }
  const tap = {};
  tap.onPress = codeexFillPrediction;
  tap.accessibilityRole = 'button';
  tap.accessibilityLabel = '填入预测 · ' + text;
  tap.style = JSON.parse('{"minHeight":32,"paddingHorizontal":12,"alignSelf":"flex-end","justifyContent":"center"}');
  const label = {};
  label.style = JSON.parse('{"fontSize":12,"fontWeight":"500"}');
  label.style.color = colors.accent;
  const action = react.createElement(ui.Pressable, tap, react.createElement(ui.Text, label, '点击或按空格填入'));
  return [codeexPredictionInput, action, text, revision, focus];
}
