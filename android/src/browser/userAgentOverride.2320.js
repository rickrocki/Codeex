// Metro 2320 · userAgentOverride
module.exports = function(H) {
  // F2321
  function make2321(env) {
    return H.capture(function module2320(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = H.scope(env);
      r1 = metroRequire;
      r2[0] = r1;
      r3 = exports;
      r1 = dependencies;
      r2[1] = r1;
      r0 = void 0;
      r1 = make16243(r0);
      r2[5] = r1;
      r1 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r6, r7, [r3, r5, r4]);
      r3.DESKTOP_USER_AGENT = r0;
      r3.ERUDA_GLOBAL = r0;
      r3.PREVIEW_FIND_KIND = r0;
      r4 = make16239(r2);
      r3.previewErudaOffScript = r4;
      r4 = make16238(r2);
      r3.previewErudaOnScript = r4;
      r4 = make16241(r2);
      r3.previewFindClearScript = r4;
      r4 = make16242(r2);
      r3.previewFindResultOf = r4;
      r4 = make16240(r2);
      r3.previewFindScript = r4;
      r4 = make16244(r2);
      r3.userAgentOverride = r4;
      r4 = "eruda";
      r3.ERUDA_GLOBAL = r4;
      r2[2] = r4;
      r6 = "preview-find";
      r3.PREVIEW_FIND_KIND = r6;
      r2[3] = r6;
      r5 = H.globalValue("JSON");
      r4 = r5.stringify;
      r6 = Reflect.apply(r4, r5, [r6]);
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r4 = H.text[49];
      r1 = "\n  var KEY = '__dshFind';\n  var KIND = ";
      r1 = Reflect.apply(r5, r1, [r6, r4]);
      r2[4] = r1;
      r1 = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
      r3.DESKTOP_USER_AGENT = r1;
      r2[6] = r1;
      return r0;
    }, env);
  }

  // F16238 · previewErudaOnScript
  function make16238(env) {
    return H.capture(function previewErudaOnScript() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48;
      r7 = arguments[0];
      r1 = void 0;
      if (!(!(r7 === r1))) {
        r7 = 1;
      }
      r8 = arguments[1];
      if (!(!(r8 === r1))) {
        r8 = "Minimize";
      }
      r5 = arguments[2];
      if (!(!(r5 === r1))) {
        r5 = true;
      }
      r4 = arguments[3];
      if (!(!(r4 === r1))) {
        r4 = true;
      }
      r3 = globalThis;
      r9 = H.globalValue("JSON");
      r6 = r9.stringify;
      r22 = Reflect.apply(r6, r9, [r7]);
      r21 = "";
      if (r5) {
        r21 = "current.show();";
      }
      r5 = env;
      r20 = r5[2];
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[0];
      r5 = Reflect.apply(r6, r1, [r5]);
      r19 = r5.ERUDA_SOURCE;
      r6 = H.globalValue("JSON");
      r5 = r6.stringify;
      r18 = Reflect.apply(r5, r6, [r8]);
      r6 = H.globalValue("JSON");
      r5 = r6.stringify;
      r17 = Reflect.apply(r5, r6, [r8]);
      r6 = H.globalValue("JSON");
      r5 = r6.stringify;
      r16 = Reflect.apply(r5, r6, [r7]);
      r15 = "e.hide();";
      if (r4) {
        r15 = "api.show();";
      }
      r4 = H.globalValue("HermesInternal");
      r14 = r4.concat;
      r23 = "\n      } catch (err) {\n        var bridge = window.ReactNativeWebView;\n        if (bridge) bridge.postMessage(JSON.stringify({ kind: 'preview-debug', state: 'error' }));\n      }\n    }\n    if (document.body) boot();\n    else document.addEventListener('DOMContentLoaded', boot, { once: true });\n  ";
      r25 = ",\n          show: function () { e.show(); if (entry) entry.hide(); },\n          resize: function () { e.scale(1 / api.scale); },\n          setScale: function (scale) { api.scale = scale; api.resize(); }\n        };\n        if (panel) {\n          panel.insertBefore(button, panel.firstChild);\n          var style = document.createElement('style');\n          style.textContent = '.eruda-dev-tools{padding-top:calc(76px * var(--dsh-debug-scale))!important;box-sizing:border-box}' +\n            '.eruda-dev-tools>.eruda-tab{top:calc(36px * var(--dsh-debug-scale))!important}' +\n            '.dsh-debug-minimize{position:absolute;right:0;top:0;height:calc(36px * var(--dsh-debug-scale));padding:0 calc(12px * var(--dsh-debug-scale));font-size:calc(13px * var(--dsh-debug-scale));font-family:inherit;color:inherit;background:transparent;border:0;cursor:pointer}';\n          shadow.appendChild(style);\n          button.className = 'dsh-debug-minimize';\n          var resize = api.resize;\n          api.resize = function () {\n            resize();\n            root.style.setProperty('--dsh-debug-scale', String(1 / api.scale));\n          };\n        }\n        button.addEventListener('click', function (event) { event.stopPropagation(); e.hide(); });\n        tools.on('show', function () { if (entry) entry.hide(); report('open'); });\n        tools.on('hide', function () { if (entry) entry.show(); report('minimized'); });\n        api.resize();\n        ";
      r27 = ");\n        function report(state) {\n          var bridge = window.ReactNativeWebView;\n          if (bridge) bridge.postMessage(JSON.stringify({ kind: 'preview-debug', state: state }));\n        }\n        var api = window.__dshPreviewDebug = {\n          scale: ";
      r29 = ";\n        button.setAttribute('aria-label', ";
      r31 = ";\n      try {\n        e.init({ autoScale: false, defaults: { displaySize: 60 } });\n        var entry = e.get('entryBtn');\n        var tools = e.get();\n        var root = document.getElementById('eruda');\n        var shadow = root && (root.shadowRoot || root);\n        var panel = shadow && shadow.querySelector('.eruda-dev-tools');\n        var button = document.createElement('button');\n        button.textContent = ";
      r33 = "\n    }\n    function boot() {\n      if (window.__dshPreviewDebug) return;\n      var e = window.";
      r35 = ") {\n";
      r37 = "\n      return;\n    }\n    if (!window.";
      r39 = ");\n      ";
      r41 = "\n    var current = window.__dshPreviewDebug;\n    if (current) {\n      current.setScale(";
      r40 = r22;
      r38 = r21;
      r36 = r20;
      r34 = r19;
      r32 = r20;
      r30 = r18;
      r28 = r17;
      r26 = r16;
      r24 = r15;
      r6 = Reflect.apply(r14, r41, [r40, r39, r38, r37, r36, r35, r34, r33, r32, r31, r30, r29, r28, r27, r26, r25, r24, r23]);
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = "\n})();true;";
      r3 = "(function(){\n";
      r3 = Reflect.apply(r5, r3, [r6, r4]);
      return r3;
    }, env);
  }

  // F16239 · previewErudaOffScript
  function make16239(env) {
    return H.capture(function previewErudaOffScript() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = env;
      r4 = r0[2];
      r0 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = ";\n    if (!e) return;\n    try { if (e.destroy) e.destroy(); else if (e.hide) e.hide(); } catch (err) {}\n    delete window.__dshPreviewDebug;\n  ";
      r1 = "\n    var e = window.";
      r3 = Reflect.apply(r3, r1, [r4, r2]);
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = "\n})();true;";
      r0 = "(function(){\n";
      r0 = Reflect.apply(r2, r0, [r3, r1]);
      return r0;
    }, env);
  }

  // F16240 · previewFindScript
  function make16240(env) {
    return H.capture(function previewFindScript(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      r8 = arguments[2];
      r2 = void 0;
      if (!(!(r8 === r2))) {
        r8 = false;
      }
      r7 = arguments[3];
      if (!(!(r7 === r2))) {
        r7 = false;
      }
      r13 = arg1;
      r6 = arg2;
      r4 = globalThis;
      r9 = H.globalValue("JSON");
      r5 = r9.stringify;
      r17 = Reflect.apply(r5, r9, [r13]);
      r0 = 1;
      r5 = "prev";
      if (!(!(r6 === r5))) {
        r0 = -1;
      }
      r5 = env;
      r10 = H.globalValue("JSON");
      r9 = r10.stringify;
      r6 = H.globalValue("HermesInternal");
      r12 = r6.concat;
      r11 = "\u0000";
      r30 = "";
      r29 = r13;
      r28 = r11;
      r27 = r8;
      r26 = r11;
      r25 = r7;
      r6 = Reflect.apply(r12, r30, [r29, r28, r27, r26, r25]);
      r25 = Reflect.apply(r9, r10, [r6]);
      r15 = r5[4];
      r6 = H.globalValue("JSON");
      r5 = r6.stringify;
      r23 = Reflect.apply(r5, r6, [r8]);
      r6 = H.globalValue("JSON");
      r5 = r6.stringify;
      r21 = Reflect.apply(r5, r6, [r7]);
      r5 = H.globalValue("HermesInternal");
      r12 = r5.concat;
      r18 = " + state.marks.length) % state.marks.length;\n    var active = state.marks[state.index];\n    active.style.background = '#ffb400';\n    try { active.scrollIntoView({ block: 'center', inline: 'nearest' }); } catch (e) {}\n    report();\n  ";
      r20 = ");\n    }\n    if (!state.marks.length) { report(); return; }\n    for (var i = 0; i < state.marks.length; i += 1) state.marks[i].style.background = '#ffe58f';\n    state.index = (state.index + ";
      r22 = ", ";
      r24 = ";\n    if (state.query !== signature) {\n      clearMarks(); state.query = signature; collect(query, ";
      r26 = ";\n    if (!query) { clearMarks(); state.query = ''; report(); return; }\n    var signature = ";
      r28 = "\n    var query = ";
      r30 = "\n    ";
      r29 = r15;
      r27 = r17;
      r19 = r0;
      r7 = Reflect.apply(r12, r30, [r29, r28, r27, r26, r25, r24, r23, r22, r21, r20, r19, r18]);
      r4 = H.globalValue("HermesInternal");
      r6 = r4.concat;
      r5 = "\n})();true;";
      r4 = "(function(){\n";
      r4 = Reflect.apply(r6, r4, [r7, r5]);
      return r4;
    }, env);
  }

  // F16241 · previewFindClearScript
  function make16241(env) {
    return H.capture(function previewFindClearScript() {
      const value = env[4];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = Reflect.apply(get_concat, "\n    ", [value, "\n    clearMarks();\n    state.query = '';\n    report();\n  "]);
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      return Reflect.apply(get_concat2, "(function(){\n", [value2, "\n})();true;"]);
    }, env);
  }

  // F16242 · previewFindResultOf
  function make16242(env) {
    return H.capture(function previewFindResultOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = arg1;
              r4 = void 0;
              r1 = void 0;
              r3 = void 0;
              if (!(typeof r7 === "string")) { block = 184; continue; }
              if (!r7) { block = 184; continue; }
              r0 = null;
              r1 = null;
              handler = 180;
              r5 = globalThis;
              r6 = H.globalValue("JSON");
              r2 = r6.parse;
              r6 = Reflect.apply(r2, r6, [r7]);
              r3 = r6;
              r2 = null;
              if (!r6) { block = 93; continue; }
              r6 = r3;
              r2 = null;
              if (!(typeof r6 === "object")) { block = 93; continue; }
              r7 = H.globalValue("Array");
              r6 = r7.isArray;
              r5 = r3;
              r5 = Reflect.apply(r6, r7, [r5]);
              r2 = null;
              if (r5) { block = 93; continue; }
              r2 = r3;
            case 93:
              handler = 180;
              r1 = r2;
              handler = -1;
              r2 = r1;
              if (!r2) { block = 178; continue; }
              r2 = env;
              r3 = r1;
              r5 = r3.kind;
              r3 = r2[3];
              if (!(r5 === r3)) { block = 178; continue; }
              r2 = r2[5];
              r3 = r1.matches;
              r3 = Reflect.apply(r2, r4, [r3]);
              r1 = r1.index;
              r2 = Reflect.apply(r2, r4, [r1]);
              if (r3 == r0) { block = 176; continue; }
              if (r2 == r0) { block = 176; continue; }
              if (r2 > r3) { block = 174; continue; }
              r1 = {matches: null, index: null};
              r1.matches = r3;
              r1.index = r2;
              return r1;
            case 174:
              handler = -1;
              return r0;
            case 176:
              handler = -1;
              return r0;
            case 178:
              handler = -1;
              return r0;
            case 180:
              handler = -1;
              r1 = caught;
              return r0;
            case 184:
              handler = -1;
              r0 = null;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F16243 · countField
  function make16243(env) {
    return H.capture(function countField(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = null;
      if (!(!(typeof r4 === "number"))) {
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isSafeInteger;
        r5 = Reflect.apply(r5, r6, [r4]);
        r3 = null;
        if (r5) {
          r0 = 0;
          r2 = r4 >= r0;
          r3 = null;
          if (r2) {
            r3 = r4;
          }
        }
      }
      return r3;
    }, env);
  }

  // F16244 · userAgentOverride
  function make16244(env) {
    return H.capture(function userAgentOverride(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = void 0;
      if (r1) {
        r1 = env;
        r0 = r1[6];
      }
      return r0;
    }, env);
  }

  return make2321(void 0);
};
