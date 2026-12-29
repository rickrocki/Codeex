// Metro 2317 · pullRefreshLabelsScript
module.exports = function(H) {
  // F2318
  function make2318(env) {
    return H.capture(function module2317(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PULL_REFRESH_KIND = void 0;
      exports.pullRefreshLabelsScript = make16226(void 0);
      exports.pullRefreshScript = make16225(scope);
      exports.PULL_REFRESH_KIND = "dsh-pull-refresh";
      scope[0] = "dsh-pull-refresh";
      return void 0;
    }, env);
  }

  // F16225 · pullRefreshScript
  function make16225(env) {
    return H.capture(function pullRefreshScript(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r1 = arg1;
      r0 = globalThis;
      r4 = H.globalValue("JSON");
      r3 = r4.stringify;
      r2 = {pull: null, release: null, refreshing: null};
      r5 = r1.pull;
      r2.pull = r5;
      r5 = r1.release;
      r2.release = r5;
      r5 = r1.refreshing;
      r2.refreshing = r5;
      r9 = Reflect.apply(r3, r4, [r2]);
      r4 = H.globalValue("JSON");
      r3 = r4.stringify;
      r2 = r1.background;
      r15 = Reflect.apply(r3, r4, [r2]);
      r3 = H.globalValue("JSON");
      r2 = r3.stringify;
      r1 = r1.foreground;
      r13 = Reflect.apply(r2, r3, [r1]);
      r1 = env;
      r11 = r1[0];
      r0 = H.globalValue("HermesInternal");
      r5 = r0.concat;
      r10 = "' }));\n        }\n      } catch (e) {}\n      // 页面没换（回报丢了或重载没起来）时，别把「正在刷新」永久挂在页顶。\n      if (hideTimer !== null) clearTimeout(hideTimer);\n      hideTimer = setTimeout(function () {\n        hideTimer = null;\n        refreshing = false;\n        hide();\n      }, 3000);\n    }\n\n    // RN 侧切语言后调一次：文案当场换，当前这次手势的显示态也跟着换。\n    window.__dshPullRefreshSetLabels = function (next) {\n      if (!next) return;\n      LABELS.pull = next.pull || LABELS.pull;\n      LABELS.release = next.release || LABELS.release;\n      LABELS.refreshing = next.refreshing || LABELS.refreshing;\n      if (bar) {\n        if (refreshing) label.textContent = LABELS.refreshing;\n        else if (armed) label.textContent = LABELS.release;\n        else if (startY !== null) label.textContent = LABELS.pull;\n      }\n    };\n\n    document.addEventListener('touchstart', onStart, { capture: true, passive: true });\n    document.addEventListener('touchmove', onMove, { capture: true, passive: true });\n    document.addEventListener('touchend', onEnd, { capture: true, passive: true });\n    document.addEventListener('touchcancel', onEnd, { capture: true, passive: true });\n  } catch (e) {}\n})();";
      r12 = "\n          + ';font-size:12px;font-weight:600;border-radius:0 0 12px 12px;transform:translateY(-' + HEIGHT + 'px);';\n        label = document.createElement('span');\n        bar.appendChild(label);\n        host.appendChild(bar);\n      } catch (e) { bar = null; label = null; }\n      return bar;\n    }\n\n    // shown 是已经换算过的位移：-HEIGHT 整条藏在屏幕上方，0 刚好露满。\n    function paint(text, shown) {\n      var b = ensureBar();\n      if (!b) return;\n      label.textContent = text;\n      b.style.transform = 'translateY(' + (Math.max(0, Math.min(shown, HEIGHT)) - HEIGHT) + 'px)';\n    }\n\n    function hide() {\n      if (bar) bar.style.transform = 'translateY(-' + HEIGHT + 'px)';\n    }\n\n    function reset() {\n      startY = null;\n      armed = false;\n    }\n\n    function onStart(event) {\n      if (refreshing) return;\n      reset();\n      var touch = event.touches && event.touches.length ? event.touches[0] : null;\n      if (!touch) return;\n      if (isEditable(event.target)) return;\n      if (!atTop(touch, event.target)) return;\n      startY = touch.clientY;\n    }\n\n    function onMove(event) {\n      if (startY === null || refreshing) return;\n      var touch = event.touches && event.touches.length ? event.touches[0] : null;\n      if (!touch) return;\n      if (!atTop(touch, event.target)) { hide(); reset(); return; }\n      var delta = touch.clientY - startY;\n      if (delta <= 0) { hide(); return; }\n      armed = delta >= THRESHOLD;\n      paint(armed ? LABELS.release : LABELS.pull, delta * 0.6);\n    }\n\n    function onEnd() {\n      if (startY === null && !armed) return;\n      var shouldRefresh = armed && !refreshing;\n      reset();\n      if (!shouldRefresh) { hide(); return; }\n      refreshing = true;\n      paint(LABELS.refreshing, HEIGHT);\n      try {\n        var bridge = window.ReactNativeWebView;\n        if (bridge && typeof bridge.postMessage === 'function') {\n          bridge.postMessage(JSON.stringify({ kind: '";
      r14 = " + ';color:' + ";
      r16 = H.text[47];
      r18 = "(function () {\n  try {\n    if (!window || window.__dshPullRefresh) return;\n    window.__dshPullRefresh = true;\n    var THRESHOLD = 80;\n    var HEIGHT = 36;\n    var LABELS = ";
      r17 = r9;
      r0 = Reflect.apply(r5, r18, [r17, r16, r15, r14, r13, r12, r11, r10]);
      return r0;
    }, env);
  }

  // F16226 · pullRefreshLabelsScript
  function make16226(env) {
    return H.capture(function pullRefreshLabelsScript(arg1) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = {pull: null, release: null, refreshing: null};
      const get_pull = arg1.pull;
      value.pull = get_pull;
      const get_release = arg1.release;
      value.release = get_release;
      const get_refreshing = arg1.refreshing;
      value.refreshing = get_refreshing;
      const value2 = Reflect.apply(get_stringify, global_JSON, [value]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "(function(){try{if (window.__dshPullRefreshSetLabels) window.__dshPullRefreshSetLabels(", [value2, ");}catch(e){}})();"]);
    }, env);
  }

  return make2318(void 0);
};
