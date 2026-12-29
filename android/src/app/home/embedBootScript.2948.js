// Metro 2948 · embedBootScript
module.exports = function(H) {
  // F2949
  function make2949(env) {
    return H.capture(function module2948(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.embedBootScript = make18984(void 0);
      return void 0;
    }, env);
  }

  // F18984 · embedBootScript
  function make18984(env) {
    return H.capture(function embedBootScript(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = r3.replace;
      r1 = "";
      r0 = new RegExp("[<>&\"']", "g");
      r3 = Reflect.apply(r2, r3, [r0, r1]);
      r0 = globalThis;
      r2 = H.globalValue("JSON");
      r1 = r2.stringify;
      r3 = Reflect.apply(r1, r2, [r3]);
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = " };\n    var topStyle = d.createElement('style');\n    topStyle.setAttribute('data-dsh-mobile-chat-topbar', '');\n    var hiddenTopBar = 'header[data-window-drag],[data-shell-leading]{display:none!important}';\n    function mountTopStyle() {\n      var parent = d.head || d.documentElement;\n      if (parent && !topStyle.parentNode) parent.appendChild(topStyle);\n    }\n    globalThis.__DSH_MOBILE_CHAT_EMBED__ = {\n      version: 1,\n      surface: 'chat',\n      setTopBarVisible: function (visible) {\n        topStyle.textContent = visible === true ? '' : hiddenTopBar;\n        mountTopStyle();\n      }\n    };\n    globalThis.__DSH_MOBILE_CHAT_EMBED__.setTopBarVisible(false);\n    function frame() {\n      var root = d.getElementById('root');\n      if (!root) return null;\n      return root.querySelector('[style*=\"grid-template-columns\"]') || root.firstElementChild;\n    }\n    function hideSidebar() {\n      mountTopStyle();\n      var f = frame(), masks = d.querySelectorAll('[data-sidebar-mask]'), i;\n      for (i = 0; i < masks.length; i++) masks[i].style.setProperty('display', 'none', 'important');\n      var toggle = d.querySelector('[data-sidebar-toggle]'), col = toggle;\n      while (col && f && col.parentElement !== f) col = col.parentElement;\n      // 顶部入口也可能带侧栏开关；它的可见性只交给上面的顶部规则。\n      if (col && col !== f && !col.matches('header[data-window-drag],[data-shell-leading]')) col.style.setProperty('display', 'none', 'important');\n      if (f && f.style && typeof f.style.gridTemplateColumns === 'string') {\n        f.style.gridTemplateColumns = f.style.gridTemplateColumns.replace(/^\\s*\\S+/, '0px');\n      }\n    }\n    function tick() {\n      n++;\n      hideSidebar();\n      if (n < MAX) setTimeout(tick, 150);\n    }\n    function start() { setTimeout(tick, 240); }\n    if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start, { once: true });\n    else start();\n  })();\n  true;";
      r0 = "(function () {\n    var d = document, n = 0, MAX = 60;\n    globalThis.__DSH_CHAT_EMBED_TARGET__ = { sessionId: ";
      r0 = Reflect.apply(r2, r0, [r3, r1]);
      return r0;
    }, env);
  }

  return make2949(void 0);
};
