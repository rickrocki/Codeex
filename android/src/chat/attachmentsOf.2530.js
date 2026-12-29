// Metro 2530 · attachmentsOf
module.exports = function(H) {
  // F2531
  function make2531(env) {
    return H.capture(function module2530(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make17274(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.attachmentsOf = make17275(scope);
      exports.initializeAttachments = make17277(scope);
      exports.subscribeAttachments = make17276(scope);
      exports.writeAttachments = make17278(scope);
      const value2 = [];
      scope[0] = value2;
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[1] = value4;
      const global_Map2 = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map2, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[2] = value6;
      return void 0;
    }, env);
  }

  // F17274 · notify
  function make17274(env) {
    return H.capture(function notify(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[2];
              r1 = r2.get;
              r0 = arg1;
              r2 = Reflect.apply(r1, r2, [r0]);
              if (r2) { block = 27; continue; }
              r0 = void 0;
              return r0;
            case 27:
              handler = -1;
              r0 = [];
              r5 = 0;
              r7 = r0;
              r6 = r2;
              r1 = H.append(r7, r6, r5);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 51:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 78; continue; }
              handler = 71;
              r3 = Reflect.apply(r3, r0, []);
              block = 51; continue;
            case 71:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 78:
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

  // F17275 · attachmentsOf
  function make17275(env) {
    return H.capture(function attachmentsOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[1];
      r3 = r4.get;
      r1 = arg1;
      r1 = Reflect.apply(r3, r4, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[0];
      }
      return r1;
    }, env);
  }

  // F17276 · subscribeAttachments
  function make17276(env) {
    return H.capture(function subscribeAttachments(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = H.scope(env);
      r7 = arg1;
      r1[0] = r7;
      r4 = arg2;
      r1[1] = r4;
      if (!(r7)) {
        r0 = void 0;
        r2 = make27737(r0);
        return r2;
      }
      r2 = env;
      r6 = r2[2];
      r2 = r6.get;
      r2 = Reflect.apply(r2, r6, [r7]);
      r1[2] = r2;
      r3 = r2;
      if (!(r3)) {
        r2 = globalThis;
        r2 = H.globalValue("Set");
        r5 = void 0;
        r10 = r5;
        r2 = Reflect.construct(r2, []);
        r2 = H.isObject(r2) ? r2 : r5;
        r1[2] = r2;
        r5 = r6.set;
        r5 = Reflect.apply(r5, r6, [r7, r2]);
        r3 = r2;
      }
      r2 = r3.add;
      r2 = Reflect.apply(r2, r3, [r4]);
      r1 = make27738(r1);
      return r1;
    }, env);
  }

  // F17277 · initializeAttachments
  function make17277(env) {
    return H.capture(function initializeAttachments(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      if (r5) {
        r2 = env;
        r4 = r2[1];
        r2 = r4.has;
        r2 = Reflect.apply(r2, r4, [r5]);
        if (!(r2)) {
          r6 = arg2;
          if (r6) {
            r2 = r6.length;
            r0 = 0;
            if (!(r2 === r0)) {
              r3 = r4.set;
              r2 = [];
              r9 = r2;
              r8 = r6;
              r7 = 0;
              r0 = H.append(r9, r8, r7);
              r2 = Reflect.apply(r3, r4, [r5, r2]);
              r1 = void 0;
              return r1;
            }
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F17278 · writeAttachments
  function make17278(env) {
    return H.capture(function writeAttachments(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r2 = env;
      r6 = r2[1];
      r4 = r6.get;
      r4 = Reflect.apply(r4, r6, [r3]);
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = r2[0];
      }
      r7 = arg2;
      r5 = r7;
      if (!(!(typeof r5 === "function"))) {
        r0 = void 0;
        r5 = Reflect.apply(r7, r0, [r4]);
      }
      if (!(r5 === r4)) {
        r4 = r6.set;
        r4 = Reflect.apply(r4, r6, [r3, r5]);
        r2 = r2[3];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27737
  function make27737(env) {
    return H.capture(function fn27737() {
      return void 0;
    }, env);
  }

  // F27738
  function make27738(env) {
    return H.capture(function fn27738() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[2];
      r5 = r3.delete;
      r4 = r2[1];
      r4 = Reflect.apply(r5, r3, [r4]);
      r3 = r3.size;
      r0 = 0;
      if (!(!(r3 === r0))) {
        r3 = env.p;
        r4 = r3[2];
        r3 = r4.delete;
        r2 = r2[0];
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make2531(void 0);
};
