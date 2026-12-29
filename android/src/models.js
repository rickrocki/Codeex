// The original Windows bridge sent only the Codex group. An explicit allowlist
// (including []) wins. A missing list never grants routes to arbitrary providers.
function codeexRoutable(groups, providers) {
  if (!Array.isArray(groups)) return [];
  if (!Array.isArray(providers)) {
    if (groups.length === 1 && groups[0] && groups[0].id === 'codex') return groups;
    return [];
  }
  return groups.filter(function codeexRoute(group) {
    return !!group && providers.indexOf(group.id) >= 0;
  });
}

// The previous release may have queued a team preference before creating a
// thread. Consume it locally. Never call the DeepSeek team endpoint for Codex.
function codeexGuardTeam(sessionId) {
  if (typeof sessionId === 'string' && sessionId.startsWith('codex-')) return Promise.resolve(false);
  return null;
}

// This is the same model-specific effort sent by Codex's /persistent command.
// Never turn it into a prompt, an automatic retry, or a team request.
// ModelPicker owns the ref, so draft and open conversation picks cannot collide.
function codeexModelControls(props, react, t) {
  const previous = react.useRef(null);
  const choices = props.effortChoices || [];
  const groups = props.allGroups || props.groups || [];
  const isCodex = props.currentProviderId === 'codex' ||
    (!props.currentProviderId && groups.length === 1 && groups[0].id === 'codex');
  if (!isCodex) {
    return [!!props.teamAvailable && !!props.currentProviderId, props.teamEnabled,
      props.teamPending, props.onToggleTeam, t, choices, props.currentReasoning];
  }
  const reasoning = props.currentReasoning;
  const options = (reasoning && reasoning.efforts) || [];
  const active = props.effectiveEffort === 'persistent';
  const model = props.currentModelId;
  let supported = false;
  let fallback;
  let preferred;
  let remembered;
  const last = previous.current;
  for (let i = 0; i < options.length; i++) {
    const id = options[i].id;
    if (id === 'persistent') supported = true;
    else if (id) {
      if (!fallback) fallback = id;
      if (id === reasoning.defaultEffort) preferred = id;
      if (last && model === last[0] && id === last[1]) remembered = id;
    }
  }
  const restore = remembered || preferred || fallback;
  const allowed = !!props.onPickEffort && !!model && (active ? !!restore : supported);
  function codeexTogglePersistent(next) {
    if (!allowed || next === active) return;
    if (next) previous.current = [model, props.effectiveEffort];
    return props.onPickEffort(next ? 'persistent' : restore, true);
  }
  function codeexModelText(key, params) {
    if (key === 'models.picker.team') return allowed ? 'Persistent' : 'Persistent · 不可用';
    if (key === 'models.picker.teamInfoLabel') return '关于 Persistent';
    if (key === 'models.picker.teamInfo') {
      return allowed ? '让 Codex 持续处理任务。关闭后恢复常规推理等级。' :
        '当前模型或电脑端未提供 Persistent 推理等级。请选择支持该模式的模型。';
    }
    return t(key, params);
  }
  const regular = choices.filter(function codeexRegularEffort(choice) {
    return choice.effort !== 'persistent';
  });
  return [isCodex, active, !allowed, allowed ? codeexTogglePersistent : undefined, codeexModelText, regular,
    active ? undefined : reasoning];
}

// Exports for Metro and the local JavaScript tests.
if (typeof module !== "undefined") module.exports = {
  codeexRoutable,
  codeexGuardTeam,
  codeexModelControls
};
