// Metro 1965 · mathPageHtml
module.exports = function(H) {
  // F1966
  function make1966(env) {
    return H.capture(function module1965(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MATH_BASE_FONT = void 0;
      exports.mathPageHtml = make13767(scope);
      exports.MATH_BASE_FONT = 16;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = Reflect.apply(get_concat, "\nhtml,body{margin:0;padding:0;background:transparent;overflow:hidden}\n#stage{position:absolute;left:0;top:0;font-size:", [16, "px;line-height:normal;color:#000;white-space:nowrap}\n#stage mjx-container{margin:0 !important;color:#000}\n"]);
      scope[2] = value2;
      const value3 = H.text[22];
      const value4 = H.text[23];
      const value5 = H.template(43, false, "\n(function () {\n  var stage = document.getElementById('stage');\n\n  function post(payload) {\n    if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify(payload));\n  }\n\n  // 1ex 在当前字号下是多少 px：depth 要按 MathJax 给的 ex 偏移换算成像素。\n  function exPx() {\n    var probe = document.createElement('div');\n    probe.style.cssText = 'position:absolute;left:0;top:0;width:0;height:1ex;visibility:hidden';\n    stage.appendChild(probe);\n    var h = probe.getBoundingClientRect().height;\n    stage.removeChild(probe);\n    return h || ", value4, "\n(function () {\n  var stage = document.getElementById('stage');\n\n  function post(payload) {\n    if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify(payload));\n  }\n\n  // 1ex 在当前字号下是多少 px：depth 要按 MathJax 给的 ex 偏移换算成像素。\n  function exPx() {\n    var probe = document.createElement('div');\n    probe.style.cssText = 'position:absolute;left:0;top:0;width:0;height:1ex;visibility:hidden';\n    stage.appendChild(probe);\n    var h = probe.getBoundingClientRect().height;\n    stage.removeChild(probe);\n    return h || ", value3);
      const global_String = H.globalValue("String");
      const get_raw = global_String.raw;
      const value6 = Reflect.apply(get_raw, global_String, [value5, 16]);
      scope[3] = value6;
      scope[4] = null;
      return void 0;
    }, env);
  }

  // F13767 · mathPageHtml
  function make13767(env) {
    return H.capture(function mathPageHtml() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r1 = r3[4];
      if (!(r1)) {
        r7 = r3[2];
        r2 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r6 = r4.concat;
        r5 = "</style></head><body><div id=\"stage\"></div>";
        r4 = "<style>";
        r4 = Reflect.apply(r6, r4, [r7, r5]);
        r5 = ["<!doctype html><html><head><meta charset=\"utf-8\">", "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, maximum-scale=1\">"];
        r5[2] = r4;
        r4 = "<script>window.MathJax = { svg: { fontCache: 'none' }, startup: { typeset: false } };</script>";
        r5[3] = r4;
        r6 = r3[0];
        r4 = r3[1];
        r4 = r4[0];
        r0 = void 0;
        r4 = Reflect.apply(r6, r0, [r4]);
        r8 = r4.MATHJAX_SOURCE;
        r4 = H.globalValue("HermesInternal");
        r4 = r4.concat;
        r7 = "</script>";
        r6 = "<script>";
        r4 = Reflect.apply(r4, r6, [r8, r7]);
        r5[4] = r4;
        r4 = r3[3];
        r2 = H.globalValue("HermesInternal");
        r2 = r2.concat;
        r2 = Reflect.apply(r2, r6, [r4, r7]);
        r5[5] = r2;
        r2 = "</body></html>";
        r5[6] = r2;
        r4 = r5.join;
        r2 = "";
        r2 = Reflect.apply(r4, r5, [r2]);
        r3[4] = r2;
        return r2;
      }
      return r1;
    }, env);
  }

  return make1966(void 0);
};
