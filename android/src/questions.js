// The native submit path otherwise inserts a local reply before delivery.
// Blocking questions have no user-message echo and retain that behavior.
function codeexOmitLocalReply(question) {
  const kind = question.intent && question.intent.kind;
  return kind === 'plan-review' || kind === 'codex-async';
}

// The native dock immediately submits on the last question. Only a complete
// hold on the visible card can authorize that action. Replayed presses, timers
// and app lifecycle events cannot provide both ends of a native touch.
function codeexQuestionActions(react, ui, args) {
  const card = args[0];
  const index = args[1];
  const submit = args[2];
  const skip = args[3];
  const session = card && card.sessionId;
  const rpc = card && card.rpcId;
  const codex = typeof session === 'string' && session.startsWith('codex-');
  const question = card && card.questions && card.questions[index];
  const id = question && question.id;
  const state = react.useMemo(function codeexNewCard() {
    const data = {};
    data.skipped = new Set();
    return data;
  }, [session, rpc]);

  react.useLayoutEffect(function codeexWatchCard() {
    if (!codex) return;
    state.active = true;
    state.index = index;
    state.id = id;
    function codeexCancelSkip() {
      state.pending = null;
    }
    const sub = ui.AppState.addEventListener('change', codeexCancelSkip);
    const blur = ui.AppState.addEventListener('blur', codeexCancelSkip);
    const focus = ui.AppState.addEventListener('focus', codeexCancelSkip);
    return function codeexLeaveCard() {
      codeexCancelSkip();
      state.active = false;
      sub.remove();
      blur.remove();
      focus.remove();
    };
  }, [state, index, id, codex]);

  if (!codex) return [submit, skip];
  function codeexCanAnswer() {
    return state.active && state.index === index && state.id === id && ui.AppState.currentState === 'active';
  }
  function codeexBeginSkip(event) {
    state.pending = null;
    const touch = event && event.nativeEvent;
    if (!id || !codeexCanAnswer() || !touch || !Number.isFinite(touch.timestamp) ||
        !Number.isFinite(touch.identifier) || !touch.touches || touch.touches.length !== 1) return;
    state.pending = [touch.identifier, touch.timestamp];
  }
  function codeexReleaseSkip(event) {
    const touch = event && event.nativeEvent;
    const start = state.pending;
    state.pending = null;
    if (!start || !codeexCanAnswer() || !touch || touch.identifier !== start[0] ||
        !Number.isFinite(touch.timestamp) || touch.timestamp - start[1] < 800) return;
    state.skipped.add(id);
    skip();
  }
  function codeexHoldProps(button) {
    button.onPressIn = codeexBeginSkip;
    button.onTouchCancel = function codeexAbortSkip() { state.pending = null; };
    button.accessibilityHint = '按住至少 0.8 秒后松开，跳过当前问题';
  }
  function codeexSubmitAnswers(answers) {
    if (!codeexCanAnswer()) return;
    state.pending = null;
    const rows = [];
    for (let i = 0; i < answers.length; i++) {
      const answer = answers[i];
      const text = answer.custom && answer.custom.trim();
      if (answer.selected.length || (text && text !== '（跳过）')) {
        rows.push(answer);
      } else if (text === '（跳过）' && state.skipped.has(answer.id)) {
        // Keep the native marker for older hosts. The new host also checks
        // the per-answer confirmation, which is never inferred from text.
        rows.push(Object.assign(JSON.parse('{"skipConfirmed":true}'), answer));
      } else {
        return Promise.reject(new Error('请选择选项、填写回答或长按「跳过」确认。'));
      }
    }
    return submit(rows);
  }
  return [codeexSubmitAnswers, codeexReleaseSkip, '长按跳过', ui.Pressable, codeexHoldProps];
}

// Exports for Metro and the local JavaScript tests.
if (typeof module !== "undefined") module.exports = {
  codeexOmitLocalReply,
  codeexQuestionActions
};
