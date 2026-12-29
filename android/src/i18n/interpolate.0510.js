// Metro 510 · interpolate
module.exports = function(H) {
  // F511
  function make511(env) {
    return H.capture(function module510(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.interpolate = make5788(void 0);
      exports.placeholders = make5787(void 0);
      exports.translate = make5789(void 0);
      return void 0;
    }, env);
  }

  // F5787 · placeholders
  function make5787(env) {
    return H.capture(function placeholders(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r0 = [];
            r2 = new RegExp("\\{([a-zA-Z0-9_]+)\\}", "g");
            r1 = r2.exec;
            r1 = Reflect.apply(r1, r2, [r3]);
            if (!r1) { block = 81; continue; }
          case 34:
            r5 = r0.includes;
            r4 = r1[1];
            r5 = Reflect.apply(r5, r0, [r4]);
            r4 = r1;
            if (r5) { block = 68; continue; }
            r5 = r0.push;
            r4 = r4[1];
            r4 = Reflect.apply(r5, r0, [r4]);
          case 68:
            r4 = r2.exec;
            r1 = Reflect.apply(r4, r2, [r3]);
            if (r1) { block = 34; continue; }
          case 81:
            return r0;
        }
      }
    }, env);
  }

  // F5788 · interpolate
  function make5788(env) {
    return H.capture(function interpolate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = H.scope(env);
      r3 = arg1;
      r1 = arg2;
      r0[0] = r1;
      if (!(r1)) {
        return r3;
      }
      r2 = r3.replace;
      r1 = make20245(r0);
      r0 = new RegExp("\\{([a-zA-Z0-9_]+)\\}", "g");
      r0 = Reflect.apply(r2, r3, [r0, r1]);
      return r0;
    }, env);
  }

  // F5789 · translate
  function make5789(env) {
    return H.capture(function translate(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r1 = arg3;
      r2 = arg2;
      r2 = r3[r2];
      r3 = r3["zh-Hans"];
      r6 = r2;
      if (r6) {
        r6 = r2[r1];
      }
      if (!(r6)) {
        r2 = r3;
        if (r2) {
          r2 = r3[r1];
        }
        r6 = r2;
      }
      if (!(!(typeof r6 === "string"))) {
        r2 = r6.length;
        r0 = 0;
        if (!(r2 === r0)) {
          r4 = arg4;
          r3 = H.scope(env);
          r3[0] = r4;
          r2 = r6;
          if (r4) {
            r5 = r6.replace;
            r4 = make20245(r3);
            r3 = new RegExp("\\{([a-zA-Z0-9_]+)\\}", "g");
            r2 = Reflect.apply(r5, r6, [r3, r4]);
          }
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F20245
  function make20245(env) {
    return H.capture(function fn20245(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[0];
      r2 = arg2;
      r3 = r3[r2];
      r0 = void 0;
      if (!(r3 === r0)) {
        r1 = null;
        if (!(r3 === r1)) {
          r2 = globalThis;
          r2 = H.globalValue("String");
          r2 = Reflect.apply(r2, r0, [r3]);
          return r2;
        }
      }
      r2 = arg1;
      return r2;
    }, env);
  }

  return make511(void 0);
};
