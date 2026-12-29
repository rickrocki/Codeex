// Metro 1209 · isHapticAvailable
module.exports = function(H) {
  // F1210
  function make1210(env) {
    return H.capture(function module1209(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[6] = make9240(scope);
      scope[7] = make9244(scope);
      scope[8] = make9246(scope);
      const fn_isHapticAvailable = make9247(scope);
      scope[10] = fn_isHapticAvailable;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.HAPTIC_DEFAULT = void 0;
      exports.HAPTIC_KEY = void 0;
      exports.getHapticEnabled = make9241(scope);
      exports.isHapticAvailable = fn_isHapticAvailable;
      exports.parseHapticEnabled = make9245(void 0);
      exports.playHaptic = make9249(scope);
      exports.prepareHaptic = make9248(scope);
      exports.setHapticEnabled = make9243(scope);
      exports.subscribeHapticEnabled = make9242(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[2] = value10;
      exports.HAPTIC_KEY = "dsh.ui.haptic.v1";
      scope[3] = "dsh.ui.haptic.v1";
      exports.HAPTIC_DEFAULT = true;
      scope[4] = true;
      const global_Set = H.globalValue("Set");
      const value11 = Reflect.construct(global_Set, []);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[5] = value12;
      scope[9] = null;
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value13 = Reflect.apply(get_resolve, global_Promise, []);
      const get_then = value13.then;
      const value14 = make9250(scope);
      const value15 = Reflect.apply(get_then, value13, [value14]);
      const get_then2 = value15.then;
      const value16 = make9251(scope);
      const value17 = Reflect.apply(get_then2, value15, [value16]);
      const get_catch = value17.catch;
      const value18 = make9252(void 0);
      Reflect.apply(get_catch, value17, [value18]);
      return void 0;
    }, env);
  }

  // F9240 · emit
  function make9240(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.from;
              r0 = env;
              r0 = r0[5];
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 33:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 60; continue; }
              handler = 53;
              r3 = Reflect.apply(r3, r0, []);
              block = 33; continue;
            case 53:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 60:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F9241 · getHapticEnabled
  function make9241(env) {
    return H.capture(function getHapticEnabled() {
      return env[4];
    }, env);
  }

  // F9242 · subscribeHapticEnabled
  function make9242(env) {
    return H.capture(function subscribeHapticEnabled(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[5];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make21915(scope);
    }, env);
  }

  // F9243 · setHapticEnabled
  function make9243(env) {
    return H.capture(function setHapticEnabled(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F9244 · _setHapticEnabled
  function make9244(env) {
    return H.capture(function _setHapticEnabled() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make21916(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F9245 · parseHapticEnabled
  function make9245(env) {
    return H.capture(function parseHapticEnabled(arg1) {
      return arg1 !== "false";
    }, env);
  }

  // F9246 · nativeModule
  function make9246(env) {
    return H.capture(function nativeModule() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[2];
      r2 = r1.NativeModules;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.DSHHaptic;
      }
      return r1;
    }, env);
  }

  // F9247 · isHapticAvailable
  function make9247(env) {
    return H.capture(function isHapticAvailable() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = void 0;
              r2 = void 0;
              r4 = r1[9];
              r0 = r4;
              r5 = null;
              if (!(r4 === r5)) { block = 137; continue; }
              r4 = false;
              r0 = false;
              r1[9] = r4;
              handler = 126;
              r4 = r1[8];
              r4 = Reflect.apply(r4, r3, []);
              r2 = r4;
              r5 = r4 == r5;
              r3 = void 0;
              if (r5) { block = 54; continue; }
              r3 = r4.play;
            case 54:
              handler = 126;
              if (!(typeof r3 === "function")) { block = 117; continue; }
              r3 = r2;
              r3 = r3.isSupported;
              if (!(typeof r3 === "function")) { block = 98; continue; }
              r3 = r2;
              r2 = r3.isSupported;
              r3 = Reflect.apply(r2, r3, []);
              r2 = true;
              if (!(r3 === r2)) { block = 108; continue; }
            case 98:
              handler = 126;
              r2 = true;
              r0 = true;
              r1[9] = r2;
              block = 128; continue;
            case 108:
              handler = 126;
              r2 = r1[9];
              r0 = r2;
              handler = -1;
              return r2;
            case 117:
              handler = 126;
              r2 = r1[9];
              r0 = r2;
              handler = -1;
              return r2;
            case 126:
              handler = -1;
              r2 = caught;
            case 128:
              handler = -1;
              r1 = r1[9];
              r0 = r1;
              return r1;
            case 137:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F9248 · prepareHaptic
  function make9248(env) {
    return H.capture(function prepareHaptic(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              if (!r0) { block = 23; continue; }
              r2 = r1[10];
              r0 = void 0;
              r2 = Reflect.apply(r2, r0, []);
              if (r2) { block = 27; continue; }
            case 23:
              handler = -1;
              r2 = void 0;
              return r2;
            case 27:
              handler = 61;
              r1 = r1[8];
              r3 = Reflect.apply(r1, r0, []);
              r1 = null;
              if (r3 == r1) { block = 59; continue; }
              r2 = r3.prepare;
              if (r2 == r1) { block = 59; continue; }
              r1 = arg1;
              r1 = Reflect.apply(r2, r3, [r1]);
            case 59:
              handler = 61;
              block = 63; continue;
            case 61:
              handler = -1;
              r1 = caught;
            case 63:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F9249 · playHaptic
  function make9249(env) {
    return H.capture(function playHaptic(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = r1[4];
              r0 = void 0;
              if (r2) { block = 14; continue; }
              return r0;
            case 14:
              handler = -1;
              r2 = r1[10];
              r2 = Reflect.apply(r2, r0, []);
              if (r2) { block = 27; continue; }
              return r0;
            case 27:
              handler = 61;
              r1 = r1[8];
              r3 = Reflect.apply(r1, r0, []);
              r1 = null;
              if (r3 == r1) { block = 59; continue; }
              r2 = r3.play;
              if (r2 == r1) { block = 59; continue; }
              r1 = arg1;
              r1 = Reflect.apply(r2, r3, [r1]);
            case 59:
              handler = 61;
              block = 63; continue;
            case 61:
              handler = -1;
              r1 = caught;
            case 63:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F9250
  function make9250(env) {
    return H.capture(function fn9250() {
      const value = env[1];
      const get_default = value.default;
      const get_getItem = get_default.getItem;
      const value2 = env[3];
      return Reflect.apply(get_getItem, get_default, [value2]);
    }, env);
  }

  // F9251
  function make9251(env) {
    return H.capture(function fn9251(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r4 = "false";
      r3 = arg1;
      r0 = r3 !== r4;
      r3 = r2[4];
      if (!(r0 === r3)) {
        r2[4] = r0;
        r2 = r2[6];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F9252
  function make9252(env) {
    return H.capture(function fn9252() {
      return void 0;
    }, env);
  }

  // F21915
  function make21915(env) {
    return H.capture(function fn21915() {
      const get_p = env.p;
      const value = get_p[5];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F21916
  function make21916(env) {
    return H.capture(function fn21916(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make31367(scope));
    }, env);
  }

  // F31367 · ?anon_0_
  function make31367(env) {
    return H.capture(function fn31367(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 320; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r6 === r7) { block = 286; continue; }
            case 51:
              handler = 258;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 139; continue; }
              if (r5 === r6) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (r3 === r4) { block = 84; continue; }
              r1[3] = r11;
              block = 120; continue;
            case 84:
              handler = 258;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 107:
              handler = 258;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 116:
              handler = 258;
              r1[3] = r11;
            case 120:
              handler = 258;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 139:
              handler = 258;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 230; continue; }
              r15 = r1[0];
              r10[4] = r15;
              r6 = r10[6];
              r6 = Reflect.apply(r6, r9, []);
              r1[3] = r5;
              r6 = r10[1];
              r14 = r6.default;
              r13 = r14.setItem;
              r12 = r10[3];
              r6 = H.globalValue("String");
              r6 = Reflect.apply(r6, r9, [r15]);
              r12 = Reflect.apply(r13, r14, [r12, r6]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 230:
              handler = 258;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 249:
              handler = 258;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 258:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 277; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 277:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 286:
              handler = -1;
              if (r3 === r5) { block = 318; continue; }
              if (r3 === r4) { block = 306; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 306:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 318:
              handler = -1;
              throw r0;
            case 320:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1210(void 0);
};
