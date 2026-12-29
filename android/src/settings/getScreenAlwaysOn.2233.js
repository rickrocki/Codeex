// Metro 2233 · getScreenAlwaysOn
module.exports = function(H) {
  // F2234
  function make2234(env) {
    return H.capture(function module2233(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make15741(scope);
      scope[9] = make15742(scope);
      scope[10] = make15746(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SCREEN_ALWAYS_ON_DEFAULT = void 0;
      exports.SCREEN_ALWAYS_ON_KEY = void 0;
      exports.getScreenAlwaysOn = make15743(scope);
      exports.parseScreenAlwaysOn = make15747(void 0);
      exports.setScreenAlwaysOn = make15745(scope);
      exports.subscribeScreenAlwaysOn = make15744(scope);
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
      exports.SCREEN_ALWAYS_ON_KEY = "dsh.ui.screenAlwaysOn.v1";
      scope[4] = "dsh.ui.screenAlwaysOn.v1";
      exports.SCREEN_ALWAYS_ON_DEFAULT = false;
      scope[5] = false;
      scope[6] = false;
      const global_Set = H.globalValue("Set");
      const value8 = Reflect.construct(global_Set, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[7] = value9;
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value10 = Reflect.apply(get_resolve, global_Promise, []);
      const get_then = value10.then;
      const value11 = make15748(scope);
      const value12 = Reflect.apply(get_then, value10, [value11]);
      const get_then2 = value12.then;
      const value13 = make15749(scope);
      const value14 = Reflect.apply(get_then2, value12, [value13]);
      const get_catch = value14.catch;
      const value15 = make15750(void 0);
      Reflect.apply(get_catch, value14, [value15]);
      return void 0;
    }, env);
  }

  // F15741 · emit
  function make15741(env) {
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
              r0 = r0[7];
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

  // F15742 · syncNative
  function make15742(env) {
    return H.capture(function syncNative() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[5];
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[3];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      if (!(r2)) {
        r2 = r1.releaseKeepAwake;
        r2 = Reflect.apply(r2, r0, []);
      } else {
        r1 = r1.acquireKeepAwake;
        r1 = Reflect.apply(r1, r0, []);
      }
      return r0;
    }, env);
  }

  // F15743 · getScreenAlwaysOn
  function make15743(env) {
    return H.capture(function getScreenAlwaysOn() {
      return env[5];
    }, env);
  }

  // F15744 · subscribeScreenAlwaysOn
  function make15744(env) {
    return H.capture(function subscribeScreenAlwaysOn(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[7];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make26138(scope);
    }, env);
  }

  // F15745 · setScreenAlwaysOn
  function make15745(env) {
    return H.capture(function setScreenAlwaysOn(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F15746 · _setScreenAlwaysOn
  function make15746(env) {
    return H.capture(function _setScreenAlwaysOn() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26139(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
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

  // F15747 · parseScreenAlwaysOn
  function make15747(env) {
    return H.capture(function parseScreenAlwaysOn(arg1) {
      return arg1 === "true";
    }, env);
  }

  // F15748
  function make15748(env) {
    return H.capture(function fn15748() {
      const value = env[3];
      const get_default = value.default;
      const get_getItem = get_default.getItem;
      const value2 = env[4];
      return Reflect.apply(get_getItem, get_default, [value2]);
    }, env);
  }

  // F15749
  function make15749(env) {
    return H.capture(function fn15749(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = r2[6];
      if (!(r0)) {
        r4 = arg1;
        r3 = "true";
        r0 = r4 === r3;
        r3 = r2[5];
        if (!(r0 === r3)) {
          r2[5] = r0;
          r3 = r2[8];
          r0 = void 0;
          r1 = Reflect.apply(r3, r0, []);
          r3 = r2[5];
          r4 = r2[0];
          r2 = r2[1];
          r2 = r2[3];
          r2 = Reflect.apply(r4, r0, [r2]);
          if (!(r3)) {
            r3 = r2.releaseKeepAwake;
            r3 = Reflect.apply(r3, r0, []);
          } else {
            r2 = r2.acquireKeepAwake;
            r2 = Reflect.apply(r2, r0, []);
          }
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15750
  function make15750(env) {
    return H.capture(function fn15750() {
      return void 0;
    }, env);
  }

  // F26138
  function make26138(env) {
    return H.capture(function fn26138() {
      const get_p = env.p;
      const value = get_p[7];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F26139
  function make26139(env) {
    return H.capture(function fn26139(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make33596(scope));
    }, env);
  }

  // F33596 · ?anon_0_
  function make33596(env) {
    return H.capture(function fn33596(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 345; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = globalThis;
              r10 = void 0;
              r9 = env.p;
              r8 = true;
              if (r6 === r7) { block = 311; continue; }
            case 53:
              handler = 283;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r12 === r6) { block = 141; continue; }
              if (r5 === r6) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (r3 === r4) { block = 86; continue; }
              r1[3] = r12;
              block = 122; continue;
            case 86:
              handler = 283;
              r1[3] = r12;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 109:
              handler = 283;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 118:
              handler = 283;
              r1[3] = r12;
            case 122:
              handler = 283;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 141:
              handler = 283;
              if (r3 === r5) { block = 274; continue; }
              if (r3 === r4) { block = 255; continue; }
              r16 = r1[0];
              r9[6] = r8;
              r6 = r9[5];
              if (r16 === r6) { block = 188; continue; }
              r9[5] = r16;
              r6 = r9[8];
              r6 = Reflect.apply(r6, r10, []);
              r6 = r9[9];
              r6 = Reflect.apply(r6, r10, []);
            case 188:
              handler = 283;
              r1[3] = r5;
              r6 = r9[3];
              r15 = r6.default;
              r14 = r15.setItem;
              r13 = r9[4];
              r6 = H.globalValue("String");
              r6 = Reflect.apply(r6, r10, [r16]);
              r13 = Reflect.apply(r14, r15, [r13, r6]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 255:
              handler = 283;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 274:
              handler = 283;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 283:
              handler = -1;
              r6 = caught;
              r13 = r1[3];
              if (r12 === r13) { block = 302; continue; }
              r1[2] = r5;
              block = 53; continue;
            case 302:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 311:
              handler = -1;
              if (r3 === r5) { block = 343; continue; }
              if (r3 === r4) { block = 331; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 331:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 343:
              handler = -1;
              throw r0;
            case 345:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2234(void 0);
};
