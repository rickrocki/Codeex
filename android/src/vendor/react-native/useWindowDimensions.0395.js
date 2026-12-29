// Metro 395 · useWindowDimensions
module.exports = function(H) {
  // F396
  function make396(env) {
    return H.capture(function module395(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make5366(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      return void 0;
    }, env);
  }

  // F5366 · useWindowDimensions
  function make5366(env) {
    return H.capture(function useWindowDimensions() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r3 = env;
      r5 = r3[1];
      r4 = r5.useState;
      r1 = void 0;
      r3 = make19851(r3);
      r3 = Reflect.apply(r4, r1, [r3]);
      r8 = r3;
      r6 = H.begin(r8);
      r3 = r8;
      step = H.next(r6); if (step) { r4 = step.value; } else { r6 = r4 = void 0; };
      r3 = r6;
      r0 = r3 === r1;
      r3 = void 0;
      if (!(r0)) {
        r3 = r4;
      }
      r4 = H.scope(env);
      r4[0] = r3;
      r7 = void 0;
      if (!(r0)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r2 = r9 === r1;
        r7 = void 0;
        r0 = r2;
        if (!(r2)) {
          r7 = r8;
          r0 = r2;
        }
      }
      r4[1] = r7;
      if (!(r0)) {
        H.close(r6, false);
      }
      r6 = r5.useEffect;
      r5 = [];
      r5[0] = r3;
      r4 = make19852(r4);
      r4 = Reflect.apply(r6, r1, [r4, r5]);
      return r3;
    }, env);
  }

  // F19851
  function make19851(env) {
    return H.capture(function fn19851() {
      const value = env[0];
      const get_default = value.default;
      const get_get = get_default.get;
      return Reflect.apply(get_get, get_default, ["window"]);
    }, env);
  }

  // F19852
  function make19852(env) {
    return H.capture(function fn19852() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = H.scope(env);
            r3 = env.p;
            r3 = r3[0];
            r7 = r3.default;
            r6 = r7.addEventListener;
            r5 = "change";
            r4 = make30560(r2);
            r4 = Reflect.apply(r6, r7, [r5, r4]);
            r1[0] = r4;
            r5 = r3.default;
            r4 = r5.get;
            r3 = "window";
            r3 = Reflect.apply(r4, r5, [r3]);
            r4 = r2[0];
            r6 = r4.width;
            r5 = r3.width;
            if (!(r6 === r5)) { block = 126; continue; }
            r6 = r4.height;
            r5 = r3.height;
            if (!(r6 === r5)) { block = 126; continue; }
            r6 = r4.scale;
            r5 = r3.scale;
            if (!(r6 === r5)) { block = 126; continue; }
            r5 = r4.fontScale;
            r4 = r3.fontScale;
            if (r5 === r4) { block = 137; continue; }
          case 126:
            r2 = r2[1];
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r3]);
          case 137:
            r1 = make30561(r1);
            return r1;
        }
      }
    }, env);
  }

  // F30560 · handleChange
  function make30560(env) {
    return H.capture(function handleChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = arg1;
            r2 = r2.window;
            r3 = r1[0];
            r5 = r3.width;
            r4 = r2.width;
            if (!(r5 === r4)) { block = 76; continue; }
            r5 = r3.height;
            r4 = r2.height;
            if (!(r5 === r4)) { block = 76; continue; }
            r5 = r3.scale;
            r4 = r2.scale;
            if (!(r5 === r4)) { block = 76; continue; }
            r4 = r3.fontScale;
            r3 = r2.fontScale;
            if (r4 === r3) { block = 87; continue; }
          case 76:
            r1 = r1[1];
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, [r2]);
          case 87:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F30561
  function make30561(env) {
    return H.capture(function fn30561() {
      const value = env[0];
      const get_remove = value.remove;
      Reflect.apply(get_remove, value, []);
      return void 0;
    }, env);
  }

  return make396(void 0);
};
