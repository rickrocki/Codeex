// Metro 1131 · pickPlatformUpdate
module.exports = function(H) {
  // F1132
  function make1132(env) {
    return H.capture(function module1131(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.pickPlatformUpdate = make8372(scope);
      return void 0;
    }, env);
  }

  // F8372 · pickPlatformUpdate
  function make8372(env) {
    return H.capture(function pickPlatformUpdate(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg2;
            r3 = null;
            r2 = r6 != r3;
            if (!r2) { block = 56; continue; }
            r5 = r6.minNativeBuildNumber;
            r0 = r5 == r3;
            if (r0) { block = 53; continue; }
            r7 = arg3;
            r5 = globalThis;
            r8 = H.globalValue("Number");
            r5 = r6.minNativeBuildNumber;
            r1 = void 0;
            r5 = Reflect.apply(r8, r1, [r5]);
            r0 = r7 >= r5;
          case 53:
            r2 = r0;
          case 56:
            r9 = env;
            r5 = arg1;
            r8 = null;
            if (!r5) { block = 103; continue; }
            r10 = r9[0];
            r7 = r9[1];
            r7 = r7[0];
            r0 = void 0;
            r7 = Reflect.apply(r10, r0, [r7]);
            r10 = r7.parseBuildNumber;
            r7 = r5.buildNumber;
            r8 = Reflect.apply(r10, r0, [r7]);
          case 103:
            r7 = null;
            if (!r6) { block = 144; continue; }
            r10 = r9[0];
            r9 = r9[1];
            r9 = r9[0];
            r0 = void 0;
            r9 = Reflect.apply(r10, r0, [r9]);
            r10 = r9.parseBuildNumber;
            r9 = r6.buildNumber;
            r7 = Reflect.apply(r10, r0, [r9]);
          case 144:
            r0 = r7 != r3;
            if (!r0) { block = 165; continue; }
            r1 = r8 == r3;
            if (r1) { block = 162; continue; }
            r1 = r7 > r8;
          case 162:
            r0 = r1;
          case 165:
            if (!r2) { block = 185; continue; }
            if (!r0) { block = 185; continue; }
            if (!r5) { block = 183; continue; }
            r7 = r5.forceUpdate;
            if (r7) { block = 185; continue; }
          case 183:
            return r6;
          case 185:
            if (r5) { block = 195; continue; }
            if (r2) { block = 193; continue; }
            return r3;
          case 193:
            return r6;
          case 195:
            return r5;
        }
      }
    }, env);
  }

  return make1132(void 0);
};
