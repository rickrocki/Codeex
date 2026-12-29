// Metro 213 · observe
module.exports = function(H) {
  // F214
  function make214(env) {
    return H.capture(function module213(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make4502(scope);
      scope[8] = make4503(scope);
      scope[9] = make4504(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.observe = make4500(scope);
      exports.registerObserver = make4498(scope);
      exports.unobserveAll = make4501(scope);
      exports.unregisterObserver = make4499(scope);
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
      return void 0;
    }, env);
  }

  // F4498 · registerObserver
  function make4498(env) {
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

  // F4499 · unregisterObserver
  function make4499(env) {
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
          r3 = r2[3];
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

  // F4500 · observe
  function make4500(env) {
    return H.capture(function observe(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = env;
      r3 = arg1;
      r8 = r3.mutationObserverId;
      r7 = r3.target;
      r6 = r3.subtree;
      r3 = r2[3];
      r4 = r3.default;
      r1 = null;
      if (!(r4 == r1)) {
        r5 = r2[6];
        r4 = r5.get;
        r4 = Reflect.apply(r4, r5, [r8]);
        if (!(r4 == r1)) {
          r11 = r2[0];
          r4 = r2[1];
          r5 = r4[3];
          r0 = void 0;
          r5 = Reflect.apply(r11, r0, [r5]);
          r5 = r5.getNativeNodeReference;
          r7 = Reflect.apply(r5, r0, [r7]);
          if (!(r7 == r1)) {
            r1 = r2[5];
            if (!(r1)) {
              r10 = r3.default;
              r9 = r10.connect;
              r5 = r2[7];
              r4 = r4[4];
              r4 = Reflect.apply(r11, r0, [r4]);
              r4 = r4.getPublicInstanceFromInternalInstanceHandle;
              r4 = Reflect.apply(r9, r10, [r5, r4]);
              r1 = true;
              r2[5] = r1;
            }
            r5 = r3.default;
            r4 = r5.observe;
            r3 = {mutationObserverId: null, targetShadowNode: null, subtree: null};
            r3.mutationObserverId = r8;
            r3.targetShadowNode = r7;
            r3.subtree = r6;
            r3 = Reflect.apply(r4, r5, [r3]);
            return r0;
          }
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r2 = r2[2];
      r4 = r2.default;
      r3 = "Missing native implementation of MutationObserver";
      r2 = "missing-native-mutation-observer";
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2, r3]);
      return r0;
    }, env);
  }

  // F4501 · unobserveAll
  function make4501(env) {
    return H.capture(function unobserveAll(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[3];
      r3 = r2.default;
      r0 = null;
      if (!(r3 == r0)) {
        r4 = arg1;
        r5 = r1[6];
        r3 = r5.get;
        r3 = Reflect.apply(r3, r5, [r4]);
        if (!(r3 == r0)) {
          r3 = r2.default;
          r2 = r3.unobserveAll;
          r2 = Reflect.apply(r2, r3, [r4]);
          r0 = void 0;
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r1 = r1[2];
      r3 = r1.default;
      r2 = "Missing native implementation of MutationObserver";
      r1 = "missing-native-mutation-observer";
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1, r2]);
      return r0;
    }, env);
  }

  // F4502 · notifyMutationObservers
  function make4502(env) {
    return H.capture(function notifyMutationObservers() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_trace = value4.trace;
      const value5 = env[8];
      get_trace("MutationObserverManager.notifyMutationObservers", value5);
      return void 0;
    }, env);
  }

  // F4503 · doNotifyMutationObservers
  function make4503(env) {
    return H.capture(function doNotifyMutationObservers() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r12 = void 0;
              r11 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = void 0;
              r4 = void 0;
              r2 = r1[3];
              r3 = r2.default;
              r10 = null;
              if (r3 == r10) { block = 390; continue; }
              r3 = r2.default;
              r2 = r3.takeRecords;
              r13 = Reflect.apply(r2, r3, []);
              r2 = globalThis;
              r2 = H.globalValue("Map");
              r3 = void 0;
              r20 = r3;
              r2 = Reflect.construct(r2, []);
              r9 = H.isObject(r2) ? r2 : r3;
              r2 = r13;
              r3 = H.begin(r2);
            case 81:
              handler = -1;
              r13 = r2;
              step = H.next(r3); if (step) { r13 = step.value; } else { r3 = r13 = void 0; };
              r14 = r3;
              if (r14 === r0) { block = 201; continue; }
              handler = 194;
              r12 = r13;
              r14 = r9.get;
              r13 = r13.mutationObserverId;
              r13 = Reflect.apply(r14, r9, [r13]);
              r11 = r13;
              if (!(r13 == r10)) { block = 148; continue; }
              r15 = [];
              r11 = r15;
              r14 = r9.set;
              r13 = r12;
              r13 = r13.mutationObserverId;
              r13 = Reflect.apply(r14, r9, [r13, r15]);
            case 148:
              handler = 194;
              r15 = r11;
              r14 = r15.push;
              r16 = r1[0];
              r13 = r1[1];
              r13 = r13[6];
              r13 = Reflect.apply(r16, r0, [r13]);
              r16 = r13.createMutationRecord;
              r13 = r12;
              r13 = Reflect.apply(r16, r0, [r13]);
              r13 = Reflect.apply(r14, r15, [r13]);
              block = 81; continue;
            case 194:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 201:
              handler = -1;
              r2 = r9;
              r3 = H.begin(r2);
            case 207:
              handler = -1;
              r9 = r2;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r9 = r3;
              if (r9 === r0) { block = 388; continue; }
              handler = 381;
              r12 = r10;
              r9 = H.begin(r12);
              r10 = r12;
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r10 = r9;
              r10 = r10 === r0;
              r11 = void 0;
              if (r10) { block = 252; continue; }
              r11 = r13;
            case 252:
              handler = 381;
              r8 = r11;
              r11 = void 0;
              if (r10) { block = 285; continue; }
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r12 = r9;
              r12 = r12 === r0;
              r11 = void 0;
              r10 = r12;
              if (r12) { block = 285; continue; }
              r11 = r13;
              r10 = r12;
            case 285:
              handler = 381;
              r7 = r11;
              if (r10) { block = 294; continue; }
              H.close(r9, false);
            case 294:
              handler = 381;
              r11 = r1[6];
              r10 = r11.get;
              r9 = r8;
              r9 = Reflect.apply(r10, r11, [r9]);
              r6 = r9;
              if (r9) { block = 325; continue; }
              handler = -1;
              r9 = r3;
              H.close(r9, false);
              return r0;
            case 325:
              handler = 381;
              r9 = r6;
              r5 = r9.observer;
              r4 = r9.callback;
              handler = 374;
              r11 = r4;
              r12 = r11.call;
              r10 = r5;
              r9 = r7;
              if (r12 === Function.prototype.call) { block = 366; continue; }
              r12 = Reflect.apply(r12, r11, [r10, r9, r10]);
              block = 372; continue;
            case 366:
              handler = 374;
              r9 = Reflect.apply(r11, r10, [r9, r10]);
            case 372:
              handler = 374;
              block = 376; continue;
            case 374:
              handler = 381;
              r9 = caught;
            case 376:
              handler = 381;
              block = 207; continue;
            case 381:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 388:
              handler = -1;
              return r0;
            case 390:
              handler = -1;
              r1 = r1[9];
              r1 = Reflect.apply(r1, r0, []);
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

  // F4504 · warnNoNativeMutationObserver
  function make4504(env) {
    return H.capture(function warnNoNativeMutationObserver() {
      const value = env[2];
      const get_default = value.default;
      get_default("missing-native-mutation-observer", "Missing native implementation of MutationObserver");
      return void 0;
    }, env);
  }

  return make214(void 0);
};
