// Metro 219 · observe
module.exports = function(H) {
  // F220
  function make220(env) {
    return H.capture(function module219(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make4524(scope);
      scope[9] = make4529(scope);
      scope[10] = make4530(scope);
      scope[11] = make4531(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.observe = make4527(scope);
      exports.registerObserver = make4525(scope);
      exports.unobserve = make4528(scope);
      exports.unregisterObserver = make4526(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 1;
      scope[4] = false;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[5] = value6;
      const global_WeakMap = H.globalValue("WeakMap");
      const value7 = Reflect.construct(global_WeakMap, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[6] = value8;
      const global_WeakMap2 = H.globalValue("WeakMap");
      const value9 = Reflect.construct(global_WeakMap2, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[8] = value10;
      return void 0;
    }, env);
  }

  // F4524 · getTargetFromInstanceHandle
  function make4524(env) {
    return H.capture(function getTargetFromInstanceHandle(arg1) {
      const value = env[6];
      const get_get = value.get;
      return Reflect.apply(get_get, value, [arg1]);
    }, env);
  }

  // F4525 · registerObserver
  function make4525(env) {
    return H.capture(function registerObserver(arg1, arg2) {
      const value = env[3];
      const value2 = H.inc(value);
      env[3] = value2;
      const value3 = env[5];
      const get_set = value3.set;
      const value4 = {observer: null, callback: null};
      value4.observer = arg1;
      value4.callback = arg2;
      Reflect.apply(get_set, value3, [value, value4]);
      return value;
    }, env);
  }

  // F4526 · unregisterObserver
  function make4526(env) {
    return H.capture(function unregisterObserver(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[5];
      r5 = r3.delete;
      r4 = arg1;
      r4 = Reflect.apply(r5, r3, [r4]);
      if (r4) {
        r3 = r3.size;
        r0 = 0;
        if (!(!(r3 === r0))) {
          r3 = r2[2];
          r4 = r3.default;
          r1 = null;
          if (!(r4 == r1)) {
            r3 = r4.disconnect;
            r3 = Reflect.apply(r3, r4, []);
          }
          r1 = false;
          r2[4] = r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4527 · observe
  function make4527(env) {
    return H.capture(function observe(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r3 = arg1;
      r9 = r3.resizeObserverId;
      r5 = r3.target;
      r7 = r3.box;
      r3 = r2[2];
      r4 = r3.default;
      r0 = null;
      if (!(r4 == r0)) {
        r6 = r2[5];
        r4 = r6.get;
        r4 = Reflect.apply(r4, r6, [r9]);
        if (!(r4 == r0)) {
          r6 = r2[0];
          r4 = r2[1];
          r8 = r4[2];
          r1 = void 0;
          r8 = Reflect.apply(r6, r1, [r8]);
          r8 = r8.getNativeNodeReference;
          r8 = Reflect.apply(r8, r1, [r5]);
          if (!(r8 == r0)) {
            r4 = r4[2];
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.getInstanceHandle;
            r10 = Reflect.apply(r4, r1, [r5]);
            if (!(r10 == r0)) {
              r6 = r2[6];
              r4 = r6.set;
              r4 = Reflect.apply(r4, r6, [r10, r5]);
              r0 = r2[4];
              if (!(r0)) {
                r10 = r3.default;
                r6 = r10.connect;
                r4 = r2[9];
                r4 = Reflect.apply(r6, r10, [r4]);
                r0 = true;
                r2[4] = r0;
              }
              r6 = r3.default;
              r4 = r6.observe;
              r3 = {resizeObserverId: null, targetShadowNode: null, box: null};
              r3.resizeObserverId = r9;
              r3.targetShadowNode = r8;
              r3.box = r7;
              r4 = Reflect.apply(r4, r6, [r3]);
              r3 = r2[8];
              r2 = r3.set;
              r2 = Reflect.apply(r2, r3, [r5, r4]);
              r0 = true;
              return r0;
            }
            r0 = false;
            return r0;
          }
          r0 = false;
          return r0;
        }
        r0 = false;
        return r0;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r12 = "Missing native implementation of ResizeObserver";
      r13 = r3;
      r2 = Reflect.construct(r4, [r12]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F4528 · unobserve
  function make4528(env) {
    return H.capture(function unobserve(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = r2[2];
      r3 = r1.default;
      r0 = null;
      if (!(r3 == r0)) {
        r4 = arg1;
        r5 = r2[5];
        r3 = r5.get;
        r3 = Reflect.apply(r3, r5, [r4]);
        if (!(r3 == r0)) {
          r5 = arg2;
          r3 = r2[8];
          r2 = r3.get;
          r3 = Reflect.apply(r2, r3, [r5]);
          if (!(r3 == r0)) {
            r2 = r1.default;
            r1 = r2.unobserve;
            r1 = Reflect.apply(r1, r2, [r4, r3]);
            r0 = void 0;
            return r0;
          }
          r0 = void 0;
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r7 = "Missing native implementation of ResizeObserver";
      r8 = r2;
      r1 = Reflect.construct(r3, [r7]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F4529 · notifyResizeObservers
  function make4529(env) {
    return H.capture(function notifyResizeObservers(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_trace = value4.trace;
      const value5 = make19543(scope);
      get_trace("ResizeObserverManager.notifyResizeObservers", value5);
      return void 0;
    }, env);
  }

  // F4530 · doNotifyResizeObservers
  function make4530(env) {
    return H.capture(function doNotifyResizeObservers(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r2 = r0[2];
              r3 = r2.default;
              r5 = null;
              if (r3 == r5) { block = 412; continue; }
              r3 = r2.default;
              r2 = r3.takeRecords;
              r15 = Reflect.apply(r2, r3, []);
              r2 = globalThis;
              r3 = H.globalValue("Map");
              r4 = void 0;
              r23 = r4;
              r3 = Reflect.construct(r3, []);
              r4 = H.isObject(r3) ? r3 : r4;
              r3 = r15;
              r11 = H.begin(r3);
            case 83:
              handler = -1;
              r15 = r3;
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r16 = r11;
              if (r16 === r1) { block = 243; continue; }
              handler = 236;
              r14 = r15;
              r16 = r4.get;
              r15 = r15.resizeObserverId;
              r15 = Reflect.apply(r16, r4, [r15]);
              r13 = r15;
              if (!(r15 == r5)) { block = 153; continue; }
              r17 = [];
              r13 = r17;
              r16 = r4.set;
              r15 = r14;
              r15 = r15.resizeObserverId;
              r15 = Reflect.apply(r16, r4, [r15, r17]);
            case 153:
              handler = 236;
              r16 = r0[7];
              r15 = r14;
              r15 = r15.targetInstanceHandle;
              r15 = Reflect.apply(r16, r1, [r15]);
              r12 = r15;
              if (r15 == r5) { block = 231; continue; }
              r17 = r13;
              r16 = r17.push;
              r18 = r0[0];
              r15 = r0[1];
              r15 = r15[4];
              r15 = Reflect.apply(r18, r1, [r15]);
              r19 = r15.createResizeObserverEntry;
              r18 = r14;
              r15 = r12;
              r15 = Reflect.apply(r19, r1, [r18, r15]);
              r15 = Reflect.apply(r16, r17, [r15]);
              block = 83; continue;
            case 231:
              handler = 236;
              block = 83; continue;
            case 236:
              handler = -1;
              r3 = caught;
              H.close(r11, true);
              throw r3;
            case 243:
              handler = -1;
              r11 = H.globalValue("Array");
              r3 = r11.from;
              r2 = r4.keys;
              r2 = Reflect.apply(r2, r4, []);
              r11 = Reflect.apply(r3, r11, [r2]);
              r3 = r11.sort;
              r2 = make19544(r1);
              r11 = Reflect.apply(r3, r11, [r2]);
              r2 = r11;
              r3 = H.begin(r2);
            case 289:
              handler = -1;
              r11 = r2;
              step = H.next(r3); if (step) { r12 = step.value; } else { r3 = r12 = void 0; };
              r11 = r3;
              if (r11 === r1) { block = 410; continue; }
              handler = 403;
              r10 = r12;
              r11 = r4.get;
              r11 = Reflect.apply(r11, r4, [r12]);
              r9 = r11;
              if (r11 == r5) { block = 401; continue; }
              r13 = r0[5];
              r12 = r13.get;
              r11 = r10;
              r11 = Reflect.apply(r12, r13, [r11]);
              r8 = r11;
              if (r11) { block = 348; continue; }
              block = 289; continue;
            case 348:
              handler = 403;
              r11 = r8;
              r7 = r11.observer;
              r6 = r11.callback;
              handler = 397;
              r13 = r6;
              r14 = r13.call;
              r12 = r7;
              r11 = r9;
              if (r14 === Function.prototype.call) { block = 389; continue; }
              r14 = Reflect.apply(r14, r13, [r12, r11, r12]);
              block = 395; continue;
            case 389:
              handler = 397;
              r11 = Reflect.apply(r13, r12, [r11, r12]);
            case 395:
              handler = 397;
              block = 399; continue;
            case 397:
              handler = 403;
              r11 = caught;
            case 399:
              handler = 403;
              block = 289; continue;
            case 401:
              handler = 403;
              block = 289; continue;
            case 403:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 410:
              handler = -1;
              return r1;
            case 412:
              handler = -1;
              r0 = r0[11];
              r0 = Reflect.apply(r0, r1, []);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F4531 · throwIfNoNativeResizeObserver
  function make4531(env) {
    return H.capture(function throwIfNoNativeResizeObserver() {
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["Missing native implementation of ResizeObserver"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F19543
  function make19543(env) {
    return H.capture(function fn19543() {
      const get_p = env.p;
      const value = get_p[10];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  // F19544
  function make19544(env) {
    return H.capture(function fn19544(arg1, arg2) {
      return arg1 - arg2;
    }, env);
  }

  return make220(void 0);
};
