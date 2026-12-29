// Metro 267 · addChangeListener
module.exports = function(H) {
  // F268
  function make268(env) {
    return H.capture(function module267(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.addChangeListener = make4684(scope);
      exports.getColorScheme = make4682(scope);
      exports.setColorScheme = make4683(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      return void 0;
    }, env);
  }

  // F4682 · getColorScheme
  function make4682(env) {
    return H.capture(function getColorScheme() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r3 = r2[4];
      r1 = null;
      if (!(!(r3 == r1))) {
        r4 = H.scope(null);
        r3 = r2[3];
        r3 = r3.default;
        r5 = void 0;
        r11 = r5;
        r3 = Reflect.construct(r3, []);
        r5 = H.isObject(r3) ? r3 : r5;
        r4[0] = r5;
        r6 = r2[0];
        r3 = r2[1];
        r3 = r3[3];
        r0 = void 0;
        r3 = Reflect.apply(r6, r0, [r3]);
        r8 = r3.default;
        if (!(r8 == r1)) {
          r3 = {NativeAppearance: null, appearance: null, eventEmitter: null};
          r3.NativeAppearance = r8;
          r3.eventEmitter = r5;
          r4[1] = r3;
          r6 = r2[2];
          r6 = r6.default;
          r7 = void 0;
          r11 = r7;
          r10 = r8;
          r6 = Reflect.construct(r6, [r10]);
          r8 = H.isObject(r6) ? r6 : r7;
          r7 = r8.addListener;
          r6 = "appearanceChanged";
          r4 = make19556(r4);
          r4 = Reflect.apply(r7, r8, [r6, r4]);
          r2[4] = r3;
        } else {
          r4 = {NativeAppearance: null, appearance: null, eventEmitter: null};
          r4.eventEmitter = r5;
          r2[4] = r4;
          r3 = r4;
        }
      } else {
        r3 = r2[4];
      }
      r6 = r3.NativeAppearance;
      r0 = r6 != r1;
      r2 = null;
      if (r0) {
        r4 = r3.appearance;
        if (!(!(r4 == r1))) {
          r4 = {colorScheme: null};
          r5 = r6.getColorScheme;
          r5 = Reflect.apply(r5, r6, []);
          r4.colorScheme = r5;
          r3.appearance = r4;
        }
        r3 = r3.appearance;
        r2 = r3.colorScheme;
      }
      return r2;
    }, env);
  }

  // F4683 · setColorScheme
  function make4683(env) {
    return H.capture(function setColorScheme(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[4];
            r1 = null;
            if (!(r3 == r1)) { block = 179; continue; }
            r4 = H.scope(null);
            r3 = r2[3];
            r3 = r3.default;
            r5 = void 0;
            r11 = r5;
            r3 = Reflect.construct(r3, []);
            r5 = H.isObject(r3) ? r3 : r5;
            r4[0] = r5;
            r6 = r2[0];
            r3 = r2[1];
            r3 = r3[3];
            r0 = void 0;
            r3 = Reflect.apply(r6, r0, [r3]);
            r8 = r3.default;
            if (r8 == r1) { block = 156; continue; }
            r3 = {NativeAppearance: null, appearance: null, eventEmitter: null};
            r3.NativeAppearance = r8;
            r3.eventEmitter = r5;
            r4[1] = r3;
            r6 = r2[2];
            r6 = r6.default;
            r7 = void 0;
            r11 = r7;
            r10 = r8;
            r6 = Reflect.construct(r6, [r10]);
            r8 = H.isObject(r6) ? r6 : r7;
            r7 = r8.addListener;
            r6 = "appearanceChanged";
            r4 = make19556(r4);
            r4 = Reflect.apply(r7, r8, [r6, r4]);
            r2[4] = r3;
            block = 177; continue;
          case 156:
            r4 = {NativeAppearance: null, appearance: null, eventEmitter: null};
            r4.eventEmitter = r5;
            r2[4] = r4;
            r3 = r4;
          case 177:
            block = 183; continue;
          case 179:
            r3 = r2[4];
          case 183:
            r5 = r3.NativeAppearance;
            if (r5 == r1) { block = 251; continue; }
            r4 = arg1;
            r2 = r5.setColorScheme;
            r2 = Reflect.apply(r2, r5, [r4]);
            r2 = "auto";
            if (r4 === r2) { block = 225; continue; }
            r2 = "unspecified";
            if (!(r4 === r2)) { block = 235; continue; }
          case 225:
            r2 = r5.getColorScheme;
            r4 = Reflect.apply(r2, r5, []);
          case 235:
            r2 = {colorScheme: null};
            r2.colorScheme = r4;
            r3.appearance = r2;
          case 251:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F4684 · addChangeListener
  function make4684(env) {
    return H.capture(function addChangeListener(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r2 = r3[4];
      r1 = null;
      if (!(!(r2 == r1))) {
        r4 = H.scope(null);
        r2 = r3[3];
        r2 = r2.default;
        r5 = void 0;
        r11 = r5;
        r2 = Reflect.construct(r2, []);
        r5 = H.isObject(r2) ? r2 : r5;
        r4[0] = r5;
        r6 = r3[0];
        r2 = r3[1];
        r2 = r2[3];
        r0 = void 0;
        r2 = Reflect.apply(r6, r0, [r2]);
        r8 = r2.default;
        if (!(r8 == r1)) {
          r2 = {NativeAppearance: null, appearance: null, eventEmitter: null};
          r2.NativeAppearance = r8;
          r2.eventEmitter = r5;
          r4[1] = r2;
          r6 = r3[2];
          r6 = r6.default;
          r7 = void 0;
          r11 = r7;
          r10 = r8;
          r6 = Reflect.construct(r6, [r10]);
          r8 = H.isObject(r6) ? r6 : r7;
          r7 = r8.addListener;
          r6 = "appearanceChanged";
          r4 = make19556(r4);
          r4 = Reflect.apply(r7, r8, [r6, r4]);
          r3[4] = r2;
        } else {
          r4 = {NativeAppearance: null, appearance: null, eventEmitter: null};
          r4.eventEmitter = r5;
          r3[4] = r4;
          r2 = r4;
        }
      } else {
        r2 = r3[4];
      }
      r5 = arg1;
      r4 = r2.eventEmitter;
      r3 = r4.addListener;
      r2 = "change";
      r2 = Reflect.apply(r3, r4, [r2, r5]);
      return r2;
    }, env);
  }

  // F19556
  function make19556(env) {
    return H.capture(function fn19556(arg1) {
      const value = env[1];
      const value2 = {colorScheme: null};
      const get_colorScheme = arg1.colorScheme;
      value2.colorScheme = get_colorScheme;
      value.appearance = value2;
      const value3 = env[0];
      const get_emit = value3.emit;
      const get_appearance = value.appearance;
      Reflect.apply(get_emit, value3, ["change", get_appearance]);
      return void 0;
    }, env);
  }

  return make268(void 0);
};
