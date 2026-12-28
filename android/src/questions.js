// The native submit path otherwise inserts a local reply before delivery.
// Blocking questions have no user-message echo and retain that behavior.
function codeexOmitLocalReply(question) {
  const kind = question.intent && question.intent.kind;
  return kind === 'plan-review' || kind === 'codex-async';
}

// The native dock marks a skipped draft and immediately submits on the last
// question. Confirm before either operation, including on a replayed card.
function codeexQuestionActions(react, ui, args) {
  const card = args[0];
  const index = args[1];
  const submit = args[2];
  const skip = args[3];
  const session = card && card.sessionId;
  const rpc = card && card.rpcId;
  const codex = typeof session === 'string' && session.startsWith('codex-');
  const armed = react.useState(null);
  const state = react.useMemo(function codeexNewCard() {
    const data = {};
    data.skipped = new Set();
    return data;
  }, [session, rpc]);

  react.useLayoutEffect(function codeexWatchCard() {
    if (!codex) return;
    state.active = true;
    state.index = index;
    const sub = ui.AppState.addEventListener('change', function codeexCancelSkip() {
      clearTimeout(state.timer);
      state.pending = null;
      armed[1](null);
    });
    return function codeexLeaveCard() {
      clearTimeout(state.timer);
      state.pending = null;
      state.active = false;
      sub.remove();
    };
  }, [state, index, codex]);

  if (!codex) return [submit, skip];
  function codeexCanAnswer() {
    return state.active && state.index === index && ui.AppState.currentState === 'active';
  }
  const confirming = armed[0] && armed[0] === state.pending && state.index === index;
  function codeexAskToSkip() {
    const question = card.questions[index];
    if (!question || !codeexCanAnswer()) return;
    if (confirming && state.pending === armed[0]) {
      clearTimeout(state.timer);
      state.pending = null;
      armed[1](null);
      state.skipped.add(question.id);
      skip();
      return;
    }
    if (state.pending || confirming) return;
    const token = {};
    state.pending = token;
    armed[1](token);
    state.timer = setTimeout(function codeexExpireSkip() {
      if (state.pending !== token) return;
      state.pending = null;
      armed[1](null);
    }, 4000);
  }
  function codeexSubmitAnswers(answers) {
    if (!codeexCanAnswer()) return;
    clearTimeout(state.timer);
    state.pending = null;
    armed[1](null);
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
        return Promise.reject(new Error('请选择选项、填写回答或点「跳过」确认。'));
      }
    }
    return submit(rows);
  }
  return [codeexSubmitAnswers, codeexAskToSkip, confirming ? '确认跳过' : null];
}
