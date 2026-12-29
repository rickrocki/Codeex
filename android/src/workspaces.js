// The single-phone layout may not publish deviceGroups. Preserve the row's
// service identity when its native add button goes through the drawer.
function codeexWorkspaceAction(device, open) {
  if (!open) return open;
  const label = device.hostName || device.name || (device.device && device.device.name);
  let codex = typeof label === 'string' && label.startsWith('Codex · ');
  const groups = device.groups || [];
  for (let i = 0; i < groups.length; i++) {
    const key = groups[i] && groups[i].workspaceId;
    if (key === 'aihub-local-codex' || (typeof key === 'string' && key.startsWith('aihub-local-codex-'))) codex = true;
  }
  return function codeexOpenProject(event) {
    globalThis[Symbol.for('app.codeex.addDevice')] = codex ? device.deviceId : null;
    return open(event);
  };
}

// Use the API resolved by openAddWorkspace for the tapped device, even when
// the visible conversation belongs to another host.
function codeexWorkspaceDialog(react, ui, args) {
  const browser = args[0];
  const api = browser.api;
  const id = args[1];
  const devices = args[2].deviceGroups || args[6] || [];
  let codex = !!id && id === globalThis[Symbol.for('app.codeex.addDevice')];
  for (let i = 0; i < devices.length; i++) {
    const device = devices[i];
    if (!device || !id || (device.deviceId || device.id) !== id) continue;
    const groups = device.groups || [];
    for (let j = 0; j < groups.length; j++) {
      const key = groups[j] && groups[j].workspaceId;
      if (key === 'aihub-local-codex' || (typeof key === 'string' && key.startsWith('aihub-local-codex-'))) codex = true;
    }
    const label = device.name || (device.device && device.device.name);
    if (!groups.length && typeof label === 'string' && label.startsWith('Codex · ')) codex = true;
  }
  const label = api.session && (api.session.deviceName || api.session.name);
  if (!codex && !(typeof label === 'string' && label.startsWith('Codex · '))) {
    return react.createElement(args[3], browser);
  }
  if (!browser.visible) return null;
  const slot = Symbol.for('app.codeex.createWorkspace');
  if (!globalThis[slot]) {
    const el = react.createElement;
    const styles = JSON.parse(`{
      "overlay":{"flex":1,"backgroundColor":"rgba(0,0,0,0.38)","alignItems":"center","justifyContent":"center","padding":22},
      "card":{"padding":20,"borderRadius":20,"width":"100%","maxWidth":420},
      "title":{"fontSize":19,"fontWeight":"600","marginBottom":16},
      "input":{"fontSize":16,"borderWidth":1,"borderRadius":12,"paddingHorizontal":13,"paddingVertical":10,"minHeight":48},
      "note":{"fontSize":13,"lineHeight":19,"marginTop":10},
      "actions":{"flexDirection":"row","justifyContent":"flex-end","marginTop":18},
      "disabled":{"opacity":0.48},
      "button":{"minWidth":84,"minHeight":44,"paddingHorizontal":16,"alignItems":"center","justifyContent":"center","borderRadius":12},
      "text":{"fontSize":15,"fontWeight":"600"}
    }`);
    function codeexNewProject(props) {
      const pair = props.value;
      const target = pair[0].api;
      const device = pair[1];
      const refresh = pair[4];
      const colors = pair[5];
      const close = pair[0].onClose;
      const name = react.useState('');
      const busy = react.useState(false);
      const error = react.useState('');
      const current = react.useRef(null);
      react.useLayoutEffect(function codeexProjectActive() {
        current.current = target;
        return function codeexProjectClosed() { current.current = null; };
      }, [target]);
      function codeexCancelProject() {
        if (current.current === target) close();
      }
      function codeexSubmitProject(event) {
        // Android can deliver Done before React commits the last IME edit.
        const nativeText = event && event.nativeEvent && event.nativeEvent.text;
        const title = (typeof nativeText === 'string' ? nativeText : name[0]).trim();
        if (!title || current.current !== target) return;
        const job = {};
        current.current = job;
        busy[1](true);
        error[1]('');
        Promise.resolve().then(function codeexCreateProject() {
          const data = {};
          data.service = 'codex';
          data.name = title;
          const req = {};
          req.method = 'POST';
          req.body = JSON.stringify(data);
          req.headers = target.headers(true);
          return target.request(target.base('/api/mobile/v1/workspace/create'), req);
        }).then(function codeexUnwrapProject(reply) {
          return target.unwrap(reply);
        }).then(function codeexCreatedProject(body) {
          if (current.current !== job) return;
          const key = body && body.workspace && body.workspace.workspaceId;
          if (typeof key !== 'string' || !key.startsWith('aihub-local-codex-')) return Promise.reject(body && body.error);
          if (device) refresh(function codeexRefreshProjects(old) {
            const next = Object.assign({}, old);
            next[device] = (old[device] || 0) + 1;
            return next;
          });
          close();
        }).catch(function codeexCreateProjectFailed(reason) {
          if (current.current !== job) return;
          current.current = target;
          busy[1](false);
          const code = reason && reason.code;
          error[1](code === 'codex-project-conflict' ? '已存在同名项目或文件夹，请换个名字。' :
            code === 'codex-project-name' ? '请输入有效名称，不要输入路径或保留名。' :
            code === 'bad-request' || code === 'codex-unsupported' ? '请先更新电脑端 Pilot，再创建工作区。' :
            '未能创建工作区，请检查电脑连接和目录权限后重试。');
        });
      }
      function codeexProjectButton(text, confirm) {
        const button = {};
        button.accessibilityRole = 'button';
        button.onPress = confirm ? codeexSubmitProject : codeexCancelProject;
        button.disabled = busy[0] || (confirm && !name[0].trim());
        const background = {};
        background.backgroundColor = confirm ? colors.accent : 'transparent';
        button.style = [styles.button, background, button.disabled && styles.disabled];
        const tint = {};
        tint.color = confirm ? '#ffffff' : colors.textSecondary;
        const caption = {};
        caption.style = [styles.text, tint];
        return el(ui.Pressable, button, el(ui.Text, caption, text));
      }
      const modal = {};
      modal.visible = true;
      modal.transparent = true;
      modal.animationType = 'fade';
      modal.onRequestClose = codeexCancelProject;
      const overlay = {};
      overlay.style = styles.overlay;
      const box = {};
      const bg = {};
      bg.backgroundColor = colors.background;
      box.style = [styles.card, bg];
      const title = {};
      const fg = {};
      fg.color = colors.text;
      title.style = [styles.title, fg];
      const input = {};
      const line = {};
      line.borderColor = colors.accent;
      input.style = [styles.input, line, fg];
      input.autoFocus = true;
      input.autoCorrect = false;
      input.editable = !busy[0];
      input.maxLength = 100;
      input.returnKeyType = 'done';
      input.placeholder = '工作区名称';
      input.placeholderTextColor = colors.textMuted;
      input.accessibilityLabel = input.placeholder;
      input.onChangeText = name[1];
      input.value = name[0];
      input.onSubmitEditing = codeexSubmitProject;
      const note = {};
      const tint = {};
      tint.color = error[0] ? colors.error : colors.textSecondary;
      note.style = [styles.note, tint];
      const actions = {};
      actions.style = styles.actions;
      return el(ui.Modal, modal, el(ui.View, overlay, el(ui.View, box,
        el(ui.Text, title, '创建工作区'), el(ui.TextInput, input),
        el(ui.Text, note, error[0] || '将同步到电脑上的 Codex 项目列表。'),
        el(ui.View, actions, codeexProjectButton('取消', false), codeexProjectButton(busy[0] ? '创建中…' : '创建', true)))));
    }
    globalThis[slot] = codeexNewProject;
  }
  const props = {};
  props.value = args;
  props.key = id;
  return react.createElement(globalThis[slot], props);
}

// Exports for Metro and the local JavaScript tests.
if (typeof module !== "undefined") module.exports = {
  codeexWorkspaceAction,
  codeexWorkspaceDialog
};
