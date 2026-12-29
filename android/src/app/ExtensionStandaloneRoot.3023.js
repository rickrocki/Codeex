// Metro 3023 · ExtensionStandaloneRoot
module.exports = function(H) {
  // F3024
  function make3024(env) {
    return H.capture(function module3023(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make19220(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = {flex: 1};
      scope[5] = value9;
      return void 0;
    }, env);
  }

  // F19220 · ExtensionStandaloneRoot
  function make19220(env) {
    return H.capture(function ExtensionStandaloneRoot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      r0 = null;
      return r0;
    }, env);
  }

  // F30410 · t0
  function make30410(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_extensionRequestOfLaunch = value4.extensionRequestOfLaunch;
      const value5 = env[0];
      return get_extensionRequestOfLaunch(value5);
    }, env);
  }

  // F30411 · t1
  function make30411(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[6];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.extensionRequestOfLaunch;
      r3 = r2[0];
      r3 = Reflect.apply(r4, r0, [r3]);
      r1 = null;
      if (!(r3 === r1)) {
        r2 = r2[3];
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F30412 · t3
  function make30412(env) {
    return H.capture(function t3() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_subscribeExtensionIntent = value4.subscribeExtensionIntent;
      const value5 = env[1];
      const value6 = env[3];
      return get_subscribeExtensionIntent(value5, value6);
    }, env);
  }

  // F30413 · t5
  function make30413(env) {
    return H.capture(function t5() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_closeExtensionWindow = value4.closeExtensionWindow;
      const value5 = env[1];
      return get_closeExtensionWindow(value5);
    }, env);
  }

  // F30414 · t6
  function make30414(env) {
    return H.capture(function t6() {
      return make35890(env);
    }, env);
  }

  // F30415 · t8
  function make30415(env) {
    return H.capture(function t8() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[2];
      r0 = null;
      if (!(!(r2 === r0))) {
        r1 = r1[4];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35890
  function make35890(env) {
    return H.capture(function fn35890() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_noteExtensionWindowClosed = value4.noteExtensionWindowClosed;
      const value5 = env[1];
      return get_noteExtensionWindowClosed(value5);
    }, env);
  }

  return make3024(void 0);
};
