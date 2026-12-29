// Images open directly in the chat viewer. Other files still require an
// explicit choice before transfer. Always keep the original API and session.
function codeexLink(open, service, kinds) {
  return function codeexTapLink(api, sessionId, path, translate, options) {
    const show = globalThis[Symbol.for('app.codeex.file.show')];
    if (!show) return Promise.resolve({});
    const file = {};
    file.name = service.fileNameOfPath(path);
    file.path = path;
    file.kind = kinds.deliverableKindOf(file.name);
    const images = globalThis[Symbol.for('app.codeex.images')];
    if (file.kind === 'image' && images) return images.open(api, sessionId, file, service, translate, options);
    return show(api, sessionId, file).then(function codeexLinkChoice(result) {
      const choice = result[0], meta = result[1];
      file.presentation = 'link' + result[2];
      if (meta && meta.name && !meta.name.includes('/') && !meta.name.includes('\\')) {
        if (sessionId.startsWith('codex-') && !path.startsWith('file:')) {
          path = path.slice(0, path.length - file.name.length) + meta.name;
        }
        file.name = meta.name;
        file.size = meta.size;
        file.mtime = meta.mtime;
      }
      if (choice === 'open') return open(api, sessionId, path, translate, options);
      if (choice !== 'save') return {};
      const task = options || {};
      const limit = service.deliverableTooLargeError(file.kind, file.size, translate, 'save');
      if (limit) return Promise.reject(limit);
      return service.fetchDeliverableFile(api, sessionId, file, task.onProgress, translate,
        task.onStart, undefined, task.signal, false).then(function codeexWriteFile(local) {
        if (task.onFetched) task.onFetched();
        return service.saveDeliverableFile(file, local, translate);
      });
    });
  };
}

function codeexCard(action, api, sessionId, viewer) {
  return function codeexTapCard(file, kind, source, version, app) {
    if (kind !== 'open' && kind !== 'save') return action(file, kind, source, version, app);
    const images = globalThis[Symbol.for('app.codeex.images')];
    if (kind === 'open' && file.kind === 'image' && images && viewer) {
      return images.open(api, sessionId, file, viewer[0], viewer[1]).then(function codeexViewCard(result) {
        if (result.uri) viewer[2](result.uri, file.name);
      });
    }
    const show = globalThis[Symbol.for('app.codeex.file.show')];
    if (!show) return Promise.resolve();
    return show(api, sessionId, file).then(function codeexCardChoice(result) {
      if (!result[0]) return;
      if (result[2]) {
        source += result[2];
        file = Object.assign({}, file);
        file.size = result[1].size;
        file.mtime = result[1].mtime;
      }
      if (sessionId && sessionId.startsWith('codex-')) version = undefined;
      return action(file, result[0], source, version, app);
    });
  };
}

function codeexFileHost(react, ui, context) {
  const slot = Symbol.for('app.codeex.file.component');
  const props = {};
  props.colors = context[0];
  if (!globalThis[slot]) {
    const present = Symbol.for('app.codeex.file.show');
    const imageSlot = Symbol.for('app.codeex.images');
    const el = react.createElement;
    const styles = JSON.parse(`{
      "backdrop":{"flex":1,"justifyContent":"flex-end","backgroundColor":"rgba(0,0,0,0.24)"},
      "panel":{"width":"100%","maxWidth":540,"maxHeight":"88%","alignSelf":"center","borderTopWidth":1,"borderTopLeftRadius":28,"borderTopRightRadius":28,"paddingHorizontal":20},
      "compact":{"maxHeight":"95%"},
      "horizontal":{"flexDirection":"row","alignItems":"center","gap":14},
      "small":{"width":88,"height":88},
      "header":{"flexDirection":"row","alignItems":"center","justifyContent":"space-between","paddingTop":14},
      "center":{"alignItems":"center","paddingVertical":16},
      "loading":{"flex":1,"alignItems":"center","justifyContent":"center","backgroundColor":"#101114"},
      "dismiss":{"minHeight":48,"justifyContent":"center","paddingHorizontal":28,"marginTop":10},
      "icon":{"minWidth":76,"height":76,"borderRadius":19,"alignItems":"center","justifyContent":"center","paddingHorizontal":10},
      "action":{"borderRadius":14,"minHeight":50,"alignItems":"center","justifyContent":"center","marginTop":10,"padding":12},
      "cancel":{"minWidth":52,"minHeight":46,"alignItems":"flex-end","justifyContent":"center"},
      "title":{"fontSize":22,"fontWeight":"600"},
      "name":{"fontSize":18,"lineHeight":25,"fontWeight":"600","textAlign":"center","marginTop":15},
      "meta":{"fontSize":14,"lineHeight":21,"textAlign":"center","marginTop":6},
      "hint":{"fontSize":13,"lineHeight":19,"textAlign":"center","marginTop":12},
      "badge":{"fontSize":19,"fontWeight":"700"},
      "actionText":{"fontSize":17,"fontWeight":"600"},
      "preview":{"height":138,"width":"100%","borderRadius":12},
      "spacer":{"flex":1},
      "blue":{"backgroundColor":"#0064D2"},
      "tint":{"backgroundColor":"rgba(0,122,255,0.12)"}
    }`);
    globalThis[slot] = function codeexDetails(props) {
      const screen = ui.useWindowDimensions();
      const insets = context[1].useSafeAreaInsets();
      const state = react.useState(null);
      const current = state[0];
      const update = state[1];
      react.useEffect(function codeexSubscribe() {
        let active = null;
        const images = context[2] && context[2](update, ui);
        globalThis[imageSlot] = images;
        globalThis[present] = function codeexShow(api, sessionId, file) {
          if (active) return Promise.resolve([]);
          return new Promise(function codeexWait(done) {
            const pending = {};
            active = pending;
            const control = new AbortController();
            function codeexFinish(choice) {
              if (active !== pending) return;
              active = null;
              control.abort();
              update(null);
              // The native cache key is (session, presentation, path).
              // Replacing a file in place does not change any of those.
              const meta = pending.meta;
              const stamp = meta && Number.isFinite(meta.mtime) ? ':' + meta.size + ':' + meta.mtime : '';
              done([choice, meta, stamp]);
            }
            function codeexRefresh(meta) {
              if (active !== pending) return;
              pending.meta = meta;
              const next = {};
              next.file = file;
              next.meta = meta;
              next.finish = codeexFinish;
              update(next);
            }
            pending.close = codeexFinish;
            codeexRefresh(null);
            Promise.resolve().then(function codeexInspect() {
              const query = {};
              query.sessionId = sessionId;
              query.paths = [file.path];
              query.preview = true;
              const req = {};
              req.method = 'POST';
              req.signal = control.signal;
              req.headers = api.headers(true);
              req.body = JSON.stringify(query);
              return api.request(api.base('/api/mobile/v1/session/artifacts'), req);
            }).then(function codeexUnwrap(res) {
              return api.unwrap(res);
            }).then(function codeexReceived(response) {
              codeexRefresh(response.items[0] || {});
            }).catch(function codeexOffline() {
              codeexRefresh({});
            });
          });
        };
        return function codeexUnsubscribe() {
          if (active) active.close(null);
          if (images) images.close();
          globalThis[imageSlot] = undefined;
          globalThis[present] = undefined;
        };
      }, []);
      if (!current) return null;
      if (current.image) {
        const screenProps = {};
        screenProps.onRequestClose = current.close;
        const background = {};
        background.style = styles.loading;
        const spinner = {};
        spinner.color = '#FFFFFF';
        spinner.size = 'large';
        function codeexLoadingAction(label, onPress) {
          const button = {};
          button.accessibilityRole = 'button';
          button.onPress = onPress;
          button.style = styles.dismiss;
          return el(ui.Pressable, button, codeexLabel(label, styles.actionText, '#A9C6FF'));
        }
        return el(ui.Modal, screenProps, el(ui.View, background,
          current.error ? null : el(ui.ActivityIndicator, spinner),
          codeexLabel(current.error || '正在加载图片…', styles.name, '#FFFFFF'),
          current.error ? codeexLoadingAction('重试', current.retry) : null,
          codeexLoadingAction('关闭', current.close)));
      }
      const short = screen.height < 460;
      const row = short && screen.width >= 360;
      const palette = props.colors;
      const file = current.file;
      const meta = current.meta;
      const name = meta && meta.name || file.name || '文件';
      const dot = name.lastIndexOf('.');
      const ext = dot > 0 ? name.slice(dot + 1).toUpperCase() : '文件';
      const size = meta && Number.isFinite(meta.size) ? meta.size : file.size;
      const missing = meta && meta.status === 'missing';
      const denied = meta && meta.status === 'denied';
      const tooLarge = size > 536870912;
      const canOpen = file.kind !== 'archive' && file.kind !== 'other';
      const blocked = missing || denied || tooLarge;
      const accent = palette.accent || '#326BEE';
      const primary = palette.text;
      const muted = palette.textMuted;
      const panel = {};
      panel.backgroundColor = palette.background === '#000000' ?
        'rgba(24,24,28,0.92)' : 'rgba(245,246,251,0.92)';
      panel.borderTopColor = palette.menuBorder;
      panel.paddingBottom = Math.max(screen.width >= 600 ? 74 : 26, insets.bottom + 14);
      function codeexLabel(text, style, color) {
        const p = {};
        const tint = {};
        tint.color = color;
        p.style = [style, tint];
        return el(ui.Text, p, text);
      }
      function codeexButton(title, action, style, color) {
        const button = {};
        button.style = style;
        button.accessibilityRole = 'button';
        button.onPress = function codeexPress() { current.finish(action); };
        return el(ui.Pressable, button, codeexLabel(title, styles.actionText, color));
      }
      let preview = null;
      if (meta && String(meta.preview).startsWith('data:image/png;base64,')) {
        const pic = {};
        pic.style = short ? styles.small : styles.preview;
        pic.resizeMode = 'contain';
        const src = {};
        src.uri = meta.preview;
        pic.source = src;
        preview = el(ui.Image, pic);
      } else {
        const badge = {};
        badge.style = [styles.icon, styles.tint];
        preview = el(ui.View, badge, codeexLabel(ext.slice(0, 7), styles.badge, accent));
      }
      let amount = meta ? '大小未知' : '正在读取文件信息…';
      if (Number.isFinite(size)) {
        if (size < 1024) amount = size + ' B';
        else if (size < 1048576) amount = (size / 1024).toFixed(1) + ' KB';
        else amount = (size / 1048576).toFixed(2) + ' MB';
      }
      const note = missing ? '电脑上的原文件已移动或删除' : denied ? '这条会话无法访问该文件' :
        meta && !meta.status ? '未能读取详情，请检查电脑连接，或尝试打开缓存' :
        tooLarge ? '超过 512 MB，请在电脑上查看' : canOpen ? '查看时按需缓存，下载可另存到手机' :
        '此格式暂不支持预览，可以下载到手机';
      const modal = {};
      modal.transparent = true;
      modal.animationType = 'fade';
      modal.onRequestClose = function codeexBack() { current.finish(null); };
      const shade = {};
      shade.testID = 'codeex.frosted';
      shade.style = styles.backdrop;
      const spacer = {};
      spacer.style = styles.spacer;
      spacer.onPress = modal.onRequestClose;
      const sheet = {};
      sheet.style = [styles.panel, panel, short && styles.compact];
      const head = {};
      head.style = styles.header;
      const center = {};
      center.style = row ? styles.horizontal : styles.center;
      const details = {};
      details.style = row ? styles.spacer : null;
      const controls = {};
      controls.style = row ? styles.horizontal : null;
      return el(ui.Modal, modal, el(ui.View, shade, el(ui.Pressable, spacer),
        el(ui.View, sheet, el(ui.View, head, codeexLabel('文件详情', styles.title, primary),
          codeexButton('关闭', null, styles.cancel, accent)),
        el(ui.ScrollView, null, el(ui.View, center, short && !row ? null : preview, el(ui.View, details,
          codeexLabel(name, styles.name, primary), codeexLabel(ext + '  ·  ' + amount, styles.meta, muted),
          codeexLabel(note, styles.hint, muted)))),
        el(ui.View, controls,
          canOpen && meta && !blocked ? codeexButton('查看文件', 'open', [styles.action, styles.tint, row && styles.spacer], accent) : null,
          meta && !blocked ? codeexButton('下载到手机', 'save', [styles.action, styles.blue, row && styles.spacer], '#FFFFFF') : null))));
    };
  }
  return react.createElement(globalThis[slot], props);
}

// Exports for Metro and the local JavaScript tests.
if (typeof module !== "undefined") module.exports = {
  codeexLink,
  codeexCard,
  codeexFileHost
};
