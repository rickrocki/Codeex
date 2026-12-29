// Metro 2246 · OnboardingHelp
module.exports = function(H) {
  // F2247
  function make2247(env) {
    return H.capture(function module2246(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15795(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[2];
      const imported4 = metroRequire(value5);
      const value6 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[2] = value6;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      scope[3] = imported5;
      return void 0;
    }, env);
  }

  // F15795 · OnboardingHelp
  function make15795(env) {
    return H.capture(function OnboardingHelp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r2 = arg1;
            r4 = r7[0];
            r3 = r7[1];
            r3 = r3[4];
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.c;
            r0 = 3;
            r4 = Reflect.apply(r3, r1, [r0]);
            r5 = r2.update;
            r6 = r2.onDismissUpdate;
            r2 = r4[0];
            if (!(r2 === r6)) { block = 72; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 72; continue; }
            r2 = r4[2];
            block = 138; continue;
          case 72:
            r3 = null;
            if (!r5) { block = 115; continue; }
            r8 = r7[3];
            r9 = r8.jsx;
            r7 = r7[2];
            r8 = r7.default;
            r7 = {info: null, onClose: null};
            r7.info = r5;
            r7.onClose = r6;
            r3 = Reflect.apply(r9, r1, [r8, r7]);
          case 115:
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 138:
            return r2;
        }
      }
    }, env);
  }

  return make2247(void 0);
};
