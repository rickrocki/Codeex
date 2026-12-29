// Metro 2018 · chartPageHtml
module.exports = function(H) {
  // F2019
  function make2019(env) {
    return H.capture(function module2018(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.chartPageHtml = make14298(scope);
      exports.chartThemeOf = make14297(void 0);
      scope[2] = "\nhtml,body{margin:0;padding:0;background:transparent;overflow:hidden}\n#chart{position:absolute;left:0;top:0}\n";
      const value2 = H.text[29];
      const value3 = H.template(44, true, value2);
      const global_String = H.globalValue("String");
      const get_raw = global_String.raw;
      const value4 = Reflect.apply(get_raw, global_String, [value3]);
      scope[3] = value4;
      scope[4] = null;
      return void 0;
    }, env);
  }

  // F14297 · chartThemeOf
  function make14297(env) {
    return H.capture(function chartThemeOf(arg1, arg2) {
      const value = {mode: null, background: null, text: null, textSecondary: null, muted: null, border: null, palette: null};
      value.mode = arg1;
      const get_background = arg2.background;
      value.background = get_background;
      const get_text = arg2.text;
      value.text = get_text;
      const get_textSecondary = arg2.textSecondary;
      value.textSecondary = get_textSecondary;
      const get_textMuted = arg2.textMuted;
      value.muted = get_textMuted;
      const get_border = arg2.border;
      value.border = get_border;
      const get_primary = arg2.primary;
      const value2 = [];
      value2[0] = get_primary;
      const get_accent = arg2.accent;
      value2[1] = get_accent;
      const get_success = arg2.success;
      value2[2] = get_success;
      const get_warn = arg2.warn;
      value2[3] = get_warn;
      const get_danger = arg2.danger;
      value2[4] = get_danger;
      value.palette = value2;
      return value;
    }, env);
  }

  // F14298 · chartPageHtml
  function make14298(env) {
    return H.capture(function chartPageHtml(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r7 = arg1;
            r2 = globalThis;
            r4 = H.globalValue("JSON");
            r3 = r4.stringify;
            r4 = Reflect.apply(r3, r4, [r7]);
            r3 = r1[4];
            if (!r3) { block = 43; continue; }
            r3 = r3.key;
            if (r3 === r4) { block = 266; continue; }
          case 43:
            r8 = r1[2];
            r3 = H.globalValue("HermesInternal");
            r6 = r3.concat;
            r5 = "</style></head><body><div id=\"chart\"></div>";
            r3 = "<style>";
            r3 = Reflect.apply(r6, r3, [r8, r5]);
            r5 = ["<!doctype html><html><head><meta charset=\"utf-8\">", "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, maximum-scale=1\">"];
            r5[2] = r3;
            r6 = H.globalValue("JSON");
            r3 = r6.stringify;
            r8 = Reflect.apply(r3, r6, [r7]);
            r3 = H.globalValue("HermesInternal");
            r7 = r3.concat;
            r6 = ";</script>";
            r3 = "<script>window.__DSH_CHART_THEME = ";
            r3 = Reflect.apply(r7, r3, [r8, r6]);
            r5[3] = r3;
            r6 = r1[0];
            r3 = r1[1];
            r3 = r3[0];
            r0 = void 0;
            r3 = Reflect.apply(r6, r0, [r3]);
            r8 = r3.ECHARTS_SOURCE;
            r3 = H.globalValue("HermesInternal");
            r3 = r3.concat;
            r7 = "</script>";
            r6 = "<script>";
            r3 = Reflect.apply(r3, r6, [r8, r7]);
            r5[4] = r3;
            r3 = r1[3];
            r2 = H.globalValue("HermesInternal");
            r2 = r2.concat;
            r2 = Reflect.apply(r2, r6, [r3, r7]);
            r5[5] = r2;
            r2 = "</body></html>";
            r5[6] = r2;
            r3 = r5.join;
            r2 = "";
            r2 = Reflect.apply(r3, r5, [r2]);
            r3 = {key: null, html: null};
            r3.key = r4;
            r3.html = r2;
            r1[4] = r3;
            return r2;
          case 266:
            r1 = r1[4];
            r1 = r1.html;
            return r1;
        }
      }
    }, env);
  }

  return make2019(void 0);
};
