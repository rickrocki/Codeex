// Metro 1551 · previewDocProbeScript
module.exports = function(H) {
  // F1552
  function make1552(env) {
    return H.capture(function module1551(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PREVIEW_DOC_PROBE_KIND = void 0;
      exports.PREVIEW_SHIM_MOUNT_KIND = void 0;
      exports.previewDocProbeScript = make11303(scope);
      exports.previewShimScript = make11302(scope);
      exports.PREVIEW_SHIM_MOUNT_KIND = "preview-shim-mount";
      scope[0] = "preview-shim-mount";
      scope[1] = "__dshPreviewShim";
      exports.PREVIEW_DOC_PROBE_KIND = "preview-doc-blank";
      scope[2] = "preview-doc-blank";
      return void 0;
    }, env);
  }

  // F11302 · previewShimScript
  function make11302(env) {
    return H.capture(function previewShimScript(arg1) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = Reflect.apply(get_stringify, global_JSON, [arg1]);
      const get_replace = value.replace;
      const value2 = new RegExp("<", "g");
      const value3 = Reflect.apply(get_replace, value, [value2, "\\u003c"]);
      const get_replace2 = value3.replace;
      const value4 = new RegExp("\\u2028", "g");
      const value5 = Reflect.apply(get_replace2, value3, [value4, "\\u2028"]);
      const get_replace3 = value5.replace;
      const value6 = new RegExp("\\u2029", "g");
      const value7 = Reflect.apply(get_replace3, value5, [value6, "\\u2029"]);
      const value8 = H.text[18];
      const value9 = H.text[19];
      const value10 = H.text[20];
      const value11 = H.template(45, false, "(function () {\n  var table = ", ";\n  var W = window;\n  var S = W.", value10, value8, " = { update: update };\n})();", "(function () {\n  var table = ", ";\n  var W = window;\n  var S = W.", value9, value8, " = { update: update };\n})();");
      const value12 = env[1];
      const value13 = env[0];
      const global_String = H.globalValue("String");
      const get_raw = global_String.raw;
      return Reflect.apply(get_raw, global_String, [value11, value7, value12, value13, value12]);
    }, env);
  }

  // F11303 · previewDocProbeScript
  function make11303(env) {
    return H.capture(function previewDocProbeScript() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = "' }));\n  } catch (err) {\n    // 页面把它自己的 document 弄坏了也不该把 App 那一侧带崩：探针只报结论，不报错。\n  }\n})(); true;";
      r7 = "(function () {\n  try {\n    var body = document.body;\n    if (!body) return;\n    if (body.children.length > 0) return;\n    if ((body.textContent || '').trim() !== '') return;\n    var bridge = window.ReactNativeWebView;\n    if (!bridge || typeof bridge.postMessage !== 'function') return;\n    bridge.postMessage(JSON.stringify({ kind: '";
      r8 = true;
      r9 = 46;
      r5 = H.template(r9, r8, r7, r6);
      r2 = env;
      r4 = r2[2];
      r2 = globalThis;
      r3 = H.globalValue("String");
      r2 = r3.raw;
      r2 = Reflect.apply(r2, r3, [r5, r4]);
      return r2;
    }, env);
  }

  return make1552(void 0);
};
