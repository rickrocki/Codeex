// Metro 2324 · webFontScalePercent
module.exports = function(H) {
  // F2325
  function make2325(env) {
    return H.capture(function module2324(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.webFontScalePercent = make16255(scope);
      exports.webFontScalePercentOfLevel = make16256(scope);
      exports.webFontScaleScript = make16257(scope);
      scope[2] = 100;
      scope[3] = "__dsh_web_font_scale";
      return void 0;
    }, env);
  }

  // F16255 · webFontScalePercent
  function make16255(env) {
    return H.capture(function webFontScalePercent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = null;
      if (!(r4 == r1)) {
        r2 = globalThis;
        r5 = H.globalValue("Number");
        r3 = r5.isFinite;
        r3 = Reflect.apply(r3, r5, [r4]);
        if (r3) {
          r0 = 0;
          if (!(r4 <= r0)) {
            r3 = H.globalValue("Math");
            r2 = r3.round;
            r0 = 100;
            r0 = r4 * r0;
            r2 = Reflect.apply(r2, r3, [r0]);
            return r2;
          }
        }
      }
      r2 = env;
      r1 = r2[2];
      return r1;
    }, env);
  }

  // F16256 · webFontScalePercentOfLevel
  function make16256(env) {
    return H.capture(function webFontScalePercentOfLevel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = arg1;
            r2 = null;
            if (r6 == r2) { block = 124; continue; }
            r7 = r3[0];
            r4 = r3[1];
            r5 = r4[0];
            r1 = void 0;
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.fontScaleOf;
            r4 = r4[0];
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.parseFontScaleLevel;
            r4 = Reflect.apply(r4, r1, [r6]);
            r6 = Reflect.apply(r5, r1, [r4]);
            if (r6 == r2) { block = 118; continue; }
            r4 = globalThis;
            r7 = H.globalValue("Number");
            r5 = r7.isFinite;
            r5 = Reflect.apply(r5, r7, [r6]);
            if (!r5) { block = 118; continue; }
            r0 = 0;
            if (r6 <= r0) { block = 118; continue; }
            r5 = H.globalValue("Math");
            r4 = r5.round;
            r0 = 100;
            r0 = r6 * r0;
            r4 = Reflect.apply(r4, r5, [r0]);
            block = 122; continue;
          case 118:
            r4 = r3[2];
          case 122:
            return r4;
          case 124:
            r2 = r3[2];
            return r2;
        }
      }
    }, env);
  }

  // F16257 · webFontScaleScript
  function make16257(env) {
    return H.capture(function webFontScaleScript(arg1) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value = Reflect.apply(get_concat, "html,body{-webkit-text-size-adjust:", [arg1, "%!important;text-size-adjust:", arg1, "%!important;}"]);
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value2 = Reflect.apply(get_stringify, global_JSON, [value]);
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value3 = Reflect.apply(get_concat2, "var rule=", [value2, ";"]);
      const value4 = ["(function(){", "try{"];
      value4[2] = value3;
      const global_JSON2 = H.globalValue("JSON");
      const get_stringify2 = global_JSON2.stringify;
      const value5 = env[3];
      const value6 = Reflect.apply(get_stringify2, global_JSON2, [value5]);
      const global_HermesInternal3 = H.globalValue("HermesInternal");
      const get_concat3 = global_HermesInternal3.concat;
      const value7 = Reflect.apply(get_concat3, "var id=", [value6, ";"]);
      value4[3] = value7;
      value4[4] = "var style=document.getElementById(id);";
      value4[5] = "if(!style){style=document.createElement(\"style\");style.id=id;(document.head||document.documentElement).appendChild(style);}";
      value4[6] = "style.textContent=rule;";
      value4[7] = "}catch(error){}";
      value4[8] = "})();";
      value4[9] = "true;";
      const get_join = value4.join;
      return Reflect.apply(get_join, value4, ["\n"]);
    }, env);
  }

  return make2325(void 0);
};
