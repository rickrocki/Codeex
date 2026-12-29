// Metro 208 · observe
module.exports = function(H) {
  // F209
  function make209(env) {
    return H.capture(function module208(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make4473(scope);
      scope[10] = make4478(scope);
      scope[11] = make4479(scope);
      scope[12] = make4480(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.observe = make4476(scope);
      exports.registerObserver = make4474(scope);
      exports.unobserve = make4477(scope);
      exports.unregisterObserver = make4475(scope);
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
      scope[4] = 1;
      scope[5] = false;
      const global_Map = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[6] = value9;
      const global_WeakMap = H.globalValue("WeakMap");
      const value10 = Reflect.construct(global_WeakMap, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[7] = value11;
      const global_WeakMap2 = H.globalValue("WeakMap");
      const value12 = Reflect.construct(global_WeakMap2, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[9] = value13;
      return void 0;
    }, env);
  }

  // F4473 · getTargetFromInstanceHandle
  function make4473(env) {
    return H.capture(function getTargetFromInstanceHandle(arg1) {
      const value = env[7];
      const get_get = value.get;
      return Reflect.apply(get_get, value, [arg1]);
    }, env);
  }

  // F4474 · registerObserver
  function make4474(env) {
    return H.capture(function registerObserver(arg1, arg2) {
      const value = env[4];
      const value2 = H.inc(value);
      env[4] = value2;
      const value3 = env[6];
      const get_set = value3.set;
      const value4 = {observer: null, callback: null};
      value4.observer = arg1;
      value4.callback = arg2;
      Reflect.apply(get_set, value3, [value, value4]);
      return value;
    }, env);
  }

  // F4475 · unregisterObserver
  function make4475(env) {
    return H.capture(function unregisterObserver(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[6];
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
          r2[5] = r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4476 · observe
  function make4476(env) {
    return H.capture(function observe(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arg1;
            r10 = r4.intersectionObserverId;
            r5 = r4.root;
            r6 = r4.target;
            r4 = r3[2];
            r7 = r4.default;
            r1 = null;
            if (r7 == r1) { block = 351; continue; }
            r8 = r3[6];
            r7 = r8.get;
            r7 = Reflect.apply(r7, r8, [r10]);
            if (r7 == r1) { block = 347; continue; }
            r13 = r3[0];
            r11 = r3[1];
            r8 = r11[3];
            r0 = void 0;
            r8 = Reflect.apply(r13, r0, [r8]);
            r8 = r8.getNativeNodeReference;
            r8 = Reflect.apply(r8, r0, [r6]);
            if (r8 == r1) { block = 343; continue; }
            r9 = r11[3];
            r9 = Reflect.apply(r13, r0, [r9]);
            r9 = r9.getInstanceHandle;
            r12 = Reflect.apply(r9, r0, [r6]);
            if (r12 == r1) { block = 339; continue; }
            r2 = r5 != r1;
            r9 = null;
            if (!r2) { block = 155; continue; }
            r11 = r11[3];
            r11 = Reflect.apply(r13, r0, [r11]);
            r11 = r11.getNativeNodeReference;
            r9 = Reflect.apply(r11, r0, [r5]);
          case 155:
            if (r5 == r1) { block = 166; continue; }
            if (r9 == r1) { block = 335; continue; }
          case 166:
            r11 = r3[7];
            r5 = r11.set;
            r5 = Reflect.apply(r5, r11, [r12, r6]);
            r1 = r3[5];
            if (r1) { block = 214; continue; }
            r12 = r4.default;
            r11 = r12.connect;
            r5 = r3[10];
            r5 = Reflect.apply(r11, r12, [r5]);
            r1 = true;
            r3[5] = r1;
          case 214:
            r5 = r3[3];
            r5 = r5.default;
            r4 = r4.default;
            r4 = r4.observeV2;
            r5 = Reflect.apply(r5, r0, [r4]);
            r4 = {intersectionObserverId: null, rootShadowNode: null, targetShadowNode: null, thresholds: null, rootThresholds: null, rootMargin: null};
            r4.intersectionObserverId = r10;
            r4.rootShadowNode = r9;
            r4.targetShadowNode = r8;
            r8 = r7.observer;
            r8 = r8.thresholds;
            r4.thresholds = r8;
            r8 = r7.observer;
            r8 = r8.rnRootThresholds;
            r4.rootThresholds = r8;
            r7 = r7.observer;
            r7 = r7.rootMargin;
            r4.rootMargin = r7;
            r5 = Reflect.apply(r5, r0, [r4]);
            r4 = r3[9];
            r3 = r4.set;
            r3 = Reflect.apply(r3, r4, [r6, r5]);
            r0 = true;
            return r0;
          case 335:
            r0 = false;
            return r0;
          case 339:
            r0 = false;
            return r0;
          case 343:
            r0 = false;
            return r0;
          case 347:
            r0 = false;
            return r0;
          case 351:
            r3 = globalThis;
            r5 = H.globalValue("Error");
            r4 = void 0;
            r15 = "Missing native implementation of IntersectionObserver";
            r16 = r4;
            r3 = Reflect.construct(r5, [r15]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
        }
      }
    }, env);
  }

  // F4477 · unobserve
  function make4477(env) {
    return H.capture(function unobserve(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r1 = r4[2];
      r2 = r1.default;
      r0 = null;
      if (!(r2 == r0)) {
        r3 = arg1;
        r5 = r4[6];
        r2 = r5.get;
        r2 = Reflect.apply(r2, r5, [r3]);
        if (!(r2 == r0)) {
          r6 = arg2;
          r5 = r4[9];
          r2 = r5.get;
          r2 = Reflect.apply(r2, r5, [r6]);
          if (!(r2 == r0)) {
            r4 = r4[3];
            r4 = r4.default;
            r1 = r1.default;
            r1 = r1.unobserveV2;
            r0 = void 0;
            r1 = Reflect.apply(r4, r0, [r1]);
            r1 = Reflect.apply(r1, r0, [r3, r2]);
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
      r8 = "Missing native implementation of IntersectionObserver";
      r9 = r2;
      r1 = Reflect.construct(r3, [r8]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F4478 · notifyIntersectionObservers
  function make4478(env) {
    return H.capture(function notifyIntersectionObservers() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_trace = value4.trace;
      const value5 = env[11];
      get_trace("IntersectionObserverManager.notifyIntersectionObservers", value5);
      return void 0;
    }, env);
  }

  // F4479 · doNotifyIntersectionObservers
  function make4479(env) {
    return H.capture(function doNotifyIntersectionObservers() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = void 0;
              r4 = void 0;
              r2 = r0[2];
              r3 = r2.default;
              r10 = null;
              if (r3 == r10) { block = 432; continue; }
              r3 = r2.default;
              r2 = r3.takeRecords;
              r14 = Reflect.apply(r2, r3, []);
              r2 = globalThis;
              r2 = H.globalValue("Map");
              r3 = void 0;
              r22 = r3;
              r2 = Reflect.construct(r2, []);
              r9 = H.isObject(r2) ? r2 : r3;
              r2 = r14;
              r3 = H.begin(r2);
            case 83:
              handler = -1;
              r14 = r2;
              step = H.next(r3); if (step) { r14 = step.value; } else { r3 = r14 = void 0; };
              r15 = r3;
              if (r15 === r1) { block = 243; continue; }
              handler = 236;
              r13 = r14;
              r15 = r9.get;
              r14 = r14.intersectionObserverId;
              r14 = Reflect.apply(r15, r9, [r14]);
              r12 = r14;
              if (!(r14 == r10)) { block = 153; continue; }
              r16 = [];
              r12 = r16;
              r15 = r9.set;
              r14 = r13;
              r14 = r14.intersectionObserverId;
              r14 = Reflect.apply(r15, r9, [r14, r16]);
            case 153:
              handler = 236;
              r15 = r0[8];
              r14 = r13;
              r14 = r14.targetInstanceHandle;
              r14 = Reflect.apply(r15, r1, [r14]);
              r11 = r14;
              if (r14 == r10) { block = 231; continue; }
              r16 = r12;
              r15 = r16.push;
              r17 = r0[0];
              r14 = r0[1];
              r14 = r14[5];
              r14 = Reflect.apply(r17, r1, [r14]);
              r18 = r14.createIntersectionObserverEntry;
              r17 = r13;
              r14 = r11;
              r14 = Reflect.apply(r18, r1, [r17, r14]);
              r14 = Reflect.apply(r15, r16, [r14]);
              block = 83; continue;
            case 231:
              handler = 236;
              block = 83; continue;
            case 236:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 243:
              handler = -1;
              r2 = r9;
              r3 = H.begin(r2);
            case 249:
              handler = -1;
              r9 = r2;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r9 = r3;
              if (r9 === r1) { block = 430; continue; }
              handler = 423;
              r12 = r10;
              r9 = H.begin(r12);
              r10 = r12;
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r10 = r9;
              r10 = r10 === r1;
              r11 = void 0;
              if (r10) { block = 294; continue; }
              r11 = r13;
            case 294:
              handler = 423;
              r8 = r11;
              r11 = void 0;
              if (r10) { block = 327; continue; }
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r12 = r9;
              r12 = r12 === r1;
              r11 = void 0;
              r10 = r12;
              if (r12) { block = 327; continue; }
              r11 = r13;
              r10 = r12;
            case 327:
              handler = 423;
              r7 = r11;
              if (r10) { block = 336; continue; }
              H.close(r9, false);
            case 336:
              handler = 423;
              r11 = r0[6];
              r10 = r11.get;
              r9 = r8;
              r9 = Reflect.apply(r10, r11, [r9]);
              r6 = r9;
              if (r9) { block = 367; continue; }
              handler = -1;
              r9 = r3;
              H.close(r9, false);
              return r1;
            case 367:
              handler = 423;
              r9 = r6;
              r5 = r9.observer;
              r4 = r9.callback;
              handler = 416;
              r11 = r4;
              r12 = r11.call;
              r10 = r5;
              r9 = r7;
              if (r12 === Function.prototype.call) { block = 408; continue; }
              r12 = Reflect.apply(r12, r11, [r10, r9, r10]);
              block = 414; continue;
            case 408:
              handler = 416;
              r9 = Reflect.apply(r11, r10, [r9, r10]);
            case 414:
              handler = 416;
              block = 418; continue;
            case 416:
              handler = 423;
              r9 = caught;
            case 418:
              handler = 423;
              block = 249; continue;
            case 423:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 430:
              handler = -1;
              return r1;
            case 432:
              handler = -1;
              r0 = r0[12];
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

  // F4480 · throwIfNoNativeIntersectionObserver
  function make4480(env) {
    return H.capture(function throwIfNoNativeIntersectionObserver() {
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["Missing native implementation of IntersectionObserver"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  return make209(void 0);
};
