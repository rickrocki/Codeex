// Metro 200 · exitApp
module.exports = function(H) {
  // F201
  function make201(env) {
    return H.capture(function module200(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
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
      const value8 = [];
      scope[3] = value8;
      const get_default3 = value7.default;
      const get_addListener = get_default3.addListener;
      const value9 = make4452(scope);
      Reflect.apply(get_addListener, get_default3, ["hardwareBackPress", value9]);
      const value10 = {exitApp: null, addEventListener: null};
      value10.exitApp = make4453(scope);
      value10.addEventListener = make4454(scope);
      scope[4] = value10;
      exports.default = value10;
      return void 0;
    }, env);
  }

  // F4452
  function make4452(env) {
    return H.capture(function fn4452(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r5 = null;
            r6 = r7 == r5;
            r4 = void 0;
            r9 = void 0;
            if (r6) { block = 22; continue; }
            r9 = r7.timeStamp;
          case 22:
            r7 = env;
            r10 = {};
            if (r9 == r5) { block = 60; continue; }
            r11 = r7[0];
            r8 = r7[1];
            r8 = r8[3];
            r8 = Reflect.apply(r11, r4, [r8]);
            r8 = r8.setEventInitTimeStamp;
            r8 = Reflect.apply(r8, r4, [r10, r9]);
          case 60:
            r9 = r7[0];
            r8 = r7[1];
            r8 = r8[4];
            r8 = Reflect.apply(r9, r4, [r8]);
            r8 = r8.HardwareBackPressEvent;
            r9 = void 0;
            r14 = r9;
            r13 = r10;
            r8 = Reflect.construct(r8, [r13]);
            r8 = H.isObject(r8) ? r8 : r9;
            r9 = r7[3];
            r9 = r9.length;
            r2 = 1;
            r0 = r9 - r2;
            r3 = 0;
            if (!(r3 <= r0)) { block = 159; continue; }
          case 123:
            r11 = r7[3];
            r10 = r11[r0];
            r6 = r10 == r5;
            r1 = r0;
            r9 = void 0;
            if (r6) { block = 148; continue; }
            r9 = Reflect.apply(r10, r11, [r8]);
          case 148:
            if (r9) { block = 175; continue; }
            r0 = r1 - r2;
            if (r3 <= r0) { block = 123; continue; }
          case 159:
            r8 = r7[4];
            r7 = r8.exitApp;
            r7 = Reflect.apply(r7, r8, []);
            return r4;
          case 175:
            return r4;
        }
      }
    }, env);
  }

  // F4453 · exitApp
  function make4453(env) {
    return H.capture(function exitApp() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r1 = r1[2];
      r2 = r1.default;
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r2 = r1.default;
      r1 = r2.invokeDefaultBackPressHandler;
      r1 = Reflect.apply(r1, r2, []);
      return r0;
    }, env);
  }

  // F4454 · addEventListener
  function make4454(env) {
    return H.capture(function addEventListener(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = H.scope(env);
      r4 = arg2;
      r2[0] = r4;
      r1 = env;
      r3 = r1[3];
      r1 = r3.indexOf;
      r1 = Reflect.apply(r1, r3, [r4]);
      r0 = -1;
      if (!(!(r1 === r0))) {
        r1 = r3.push;
        r1 = Reflect.apply(r1, r3, [r4]);
      }
      r1 = {remove: null};
      r2 = make19527(r2);
      r1.remove = r2;
      return r1;
    }, env);
  }

  // F19527 · remove
  function make19527(env) {
    return H.capture(function remove() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env.p;
      r4 = r2[3];
      r3 = r4.indexOf;
      r2 = env;
      r2 = r2[0];
      r3 = Reflect.apply(r3, r4, [r2]);
      r0 = -1;
      if (!(r3 === r0)) {
        r2 = r4.splice;
        r0 = 1;
        r2 = Reflect.apply(r2, r4, [r3, r0]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make201(void 0);
};
