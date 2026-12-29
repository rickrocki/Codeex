// Metro 1891 · readerStyleCss
module.exports = function(H) {
  // F1892
  function make1892(env) {
    return H.capture(function module1891(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_readerStyleCss = make13378(scope);
      scope[3] = fn_readerStyleCss;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.READER_DEFAULTS = void 0;
      exports.READER_FONT_SIZES = void 0;
      exports.READER_KIND = void 0;
      exports.READER_WIDTHS = void 0;
      exports.readerFailureOf = make13377(scope);
      exports.readerStyleCss = fn_readerStyleCss;
      exports.readerToggleScript = make13379(scope);
      exports.readerUpdateScript = make13380(scope);
      exports.READER_KIND = "dsh-reader";
      scope[0] = "dsh-reader";
      const value2 = {small: 16, medium: 18, large: 22};
      exports.READER_FONT_SIZES = value2;
      const value3 = {narrow: 480, normal: 720, wide: 960};
      exports.READER_WIDTHS = value3;
      const value4 = {fontSize: null, theme: "sepia", width: null};
      const get_medium = value2.medium;
      value4.fontSize = get_medium;
      const get_normal = value3.normal;
      value4.width = get_normal;
      exports.READER_DEFAULTS = value4;
      scope[1] = value4;
      const value5 = {light: null, sepia: null, dark: null};
      const value6 = {background: "#ffffff", text: "#111111", muted: "#5f6368", link: "#0a6cff", codeBackground: "#f1f3f4"};
      value5.light = value6;
      const value7 = {background: "#f7f6f3", text: "#1d1d1f", muted: "#666666", link: "#0a6cff", codeBackground: "#eeeeee"};
      value5.sepia = value7;
      const value8 = {background: "#1c1c1e", text: "#e8e8ed", muted: "#98989f", link: "#6ea8ff", codeBackground: "#2c2c2e"};
      value5.dark = value8;
      scope[2] = value5;
      return void 0;
    }, env);
  }

  // F13377 · readerFailureOf
  function make13377(env) {
    return H.capture(function readerFailureOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r1 = void 0;
              if (!(typeof r3 === "string")) { block = 109; continue; }
              r2 = r3.length;
              r0 = 0;
              if (r2 === r0) { block = 109; continue; }
              handler = 103;
              r0 = globalThis;
              r2 = H.globalValue("JSON");
              r0 = r2.parse;
              r1 = Reflect.apply(r0, r2, [r3]);
              handler = -1;
              r2 = r1;
              r0 = null;
              if (r2 === r0) { block = 99; continue; }
              r0 = r1;
              if (!(typeof r0 === "object")) { block = 99; continue; }
              r0 = env;
              r2 = r1.kind;
              r0 = r0[0];
              r0 = r2 === r0;
              if (!r0) { block = 97; continue; }
              r2 = r1.event;
              r1 = "reader-failed";
              r0 = r2 === r1;
            case 97:
              handler = -1;
              return r0;
            case 99:
              handler = -1;
              r0 = false;
              return r0;
            case 103:
              handler = -1;
              r0 = caught;
              r0 = false;
              return r0;
            case 109:
              handler = -1;
              r0 = false;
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

  // F13378 · readerStyleCss
  function make13378(env) {
    return H.capture(function readerStyleCss(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arg1;
      r2 = env;
      r4 = r2[2];
      r2 = r3.theme;
      r2 = r4[r2];
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = r4.sepia;
      }
      r7 = r3.fontSize;
      r4 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.round;
      r0 = 1.55;
      r0 = r7 * r0;
      r5 = Reflect.apply(r5, r6, [r0]);
      r6 = H.globalValue("Math");
      r4 = r6.round;
      r0 = 1.22;
      r0 = r7 * r0;
      r4 = Reflect.apply(r4, r6, [r0]);
      r8 = r2.background;
      r6 = "html{background:";
      r9 = r6 + r8;
      r8 = r2.background;
      r6 = ";-webkit-text-size-adjust:100%;-moz-text-size-adjust:100%;text-size-adjust:100%;}#dsh-reader-wrap{margin:0;padding:24px 18px 64px;background:";
      r6 = r9 + r6;
      r9 = r6 + r8;
      r8 = r2.text;
      r6 = ";color:";
      r6 = r9 + r6;
      r8 = r6 + r8;
      r6 = ";font:";
      r6 = r8 + r6;
      r7 = r6 + r7;
      r6 = r3.width;
      r3 = "px/1.75 -apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;}#dsh-reader{max-width:";
      r3 = r7 + r3;
      r6 = r3 + r6;
      r3 = "px;margin:0 auto;}#dsh-reader h1{font-size:";
      r3 = r6 + r3;
      r5 = r3 + r5;
      r3 = "px;line-height:1.3;margin:0 0 18px;}#dsh-reader h2{font-size:";
      r3 = r5 + r3;
      r5 = r3 + r4;
      r4 = r2.link;
      r3 = "px;line-height:1.35;margin:28px 0 10px;}#dsh-reader p{margin:0 0 16px;}#dsh-reader img{max-width:100%;height:auto;}#dsh-reader a{color:";
      r3 = r5 + r3;
      r5 = r3 + r4;
      r4 = r2.codeBackground;
      r3 = ";}#dsh-reader pre{overflow:auto;padding:12px;background:";
      r3 = r5 + r3;
      r4 = r3 + r4;
      r3 = r2.muted;
      r2 = ";border-radius:8px;}#dsh-reader figure{margin:18px 0;}#dsh-reader figcaption{font-size:13px;color:";
      r2 = r4 + r2;
      r3 = r2 + r3;
      r2 = ";}";
      r2 = r3 + r2;
      return r2;
    }, env);
  }

  // F13379 · readerToggleScript
  function make13379(env) {
    return H.capture(function readerToggleScript() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r5 = arguments[0];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = r2[1];
      }
      r1 = globalThis;
      r6 = H.globalValue("JSON");
      r4 = r6.stringify;
      r3 = r2[0];
      r6 = Reflect.apply(r4, r6, [r3]);
      r4 = H.globalValue("JSON");
      r3 = r4.stringify;
      r2 = r2[3];
      r2 = Reflect.apply(r2, r0, [r5]);
      r8 = Reflect.apply(r3, r4, [r2]);
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r7 = ";\n    document.head.appendChild(style);\n    document.documentElement.appendChild(wrap);\n    body.style.display = 'none';\n    window.__DSH_READER__ = {\n      restore: function(){\n        if (wrap && wrap.parentNode) wrap.parentNode.removeChild(wrap);\n        if (style && style.parentNode) style.parentNode.removeChild(style);\n        body.style.display = prevDisplay;\n        delete window.__DSH_READER__;\n      },\n      update: function(css){ style.textContent = css; }\n    };\n    return true;\n  } catch (e) {\n    rollback();\n    post('reader-failed', { stage: 'enter', message: String(e && e.message ? e.message : e) });\n    return false;\n  }\n})();";
      r9 = H.text[21];
      r11 = "(function(){\n  var wrap = null;\n  var style = null;\n  var body = null;\n  var prevDisplay = null;\n  function post(event, payload) {\n    try {\n      var bridge = window.ReactNativeWebView;\n      if (!bridge || typeof bridge.postMessage !== 'function') return;\n      bridge.postMessage(JSON.stringify({ kind: ";
      r10 = r6;
      r1 = Reflect.apply(r4, r11, [r10, r9, r8, r7]);
      return r1;
    }, env);
  }

  // F13380 · readerUpdateScript
  function make13380(env) {
    return H.capture(function readerUpdateScript(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = globalThis;
      r4 = H.globalValue("JSON");
      r3 = r4.stringify;
      r2 = env;
      r5 = r2[3];
      r0 = void 0;
      r2 = arg1;
      r2 = Reflect.apply(r5, r0, [r2]);
      r4 = Reflect.apply(r3, r4, [r2]);
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = ");\n    return true;\n  } catch (e) { return false; }\n})();";
      r1 = "(function(){\n  try {\n    var reader = window && window.__DSH_READER__;\n    if (!reader || typeof reader.update !== 'function') return false;\n    reader.update(";
      r1 = Reflect.apply(r3, r1, [r4, r2]);
      return r1;
    }, env);
  }

  return make1892(void 0);
};
