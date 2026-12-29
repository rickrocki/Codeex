// Metro 2350 · useMeasuredRowHeight
module.exports = function(H) {
  // F2351
  function make2351(env) {
    return H.capture(function module2350(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make16354(scope);
      scope[6] = make16355(scope);
      const fn_reportRowHeight = make16356(scope);
      scope[7] = fn_reportRowHeight;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.reportRowHeight = fn_reportRowHeight;
      exports.useMeasuredRowHeight = make16358(scope);
      exports.useReportRowHeight = make16359(scope);
      exports.useRowMetrics = make16357(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = {};
      scope[3] = value3;
      const global_Set = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[4] = value5;
      return void 0;
    }, env);
  }

  // F16354 · subscribe
  function make16354(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[4];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make26872(scope);
    }, env);
  }

  // F16355 · getSnapshot
  function make16355(env) {
    return H.capture(function getSnapshot() {
      return env[3];
    }, env);
  }

  // F16356 · reportRowHeight
  function make16356(env) {
    return H.capture(function reportRowHeight(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = r1[0];
              r0 = r1[1];
              r2 = r0[1];
              r0 = void 0;
              r2 = Reflect.apply(r3, r0, [r2]);
              r5 = r2.withRowHeight;
              r4 = r1[3];
              r3 = arg2;
              r2 = arg1;
              r2 = Reflect.apply(r5, r0, [r4, r2, r3]);
              r3 = r1[3];
              if (r2 === r3) { block = 96; continue; }
              r1[3] = r2;
              r3 = r1[4];
              r1 = r3;
              r2 = H.begin(r1);
            case 67:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 94; continue; }
              handler = 87;
              r3 = Reflect.apply(r3, r0, []);
              block = 67; continue;
            case 87:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 94:
              handler = -1;
              return r0;
            case 96:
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

  // F16357 · useRowMetrics
  function make16357(env) {
    return H.capture(function useRowMetrics() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[5];
      const value3 = env[6];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F16358 · useMeasuredRowHeight
  function make16358(env) {
    return H.capture(function useMeasuredRowHeight(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r6 = arg1;
            r7 = r2[0];
            r3 = r2[1];
            r4 = r3[2];
            r1 = void 0;
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.c;
            r0 = 3;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2[2];
            r8 = r5.useSyncExternalStore;
            r5 = r2[5];
            r2 = r2[6];
            r5 = Reflect.apply(r8, r1, [r5, r2, r2]);
            r2 = r4[0];
            if (!(r2 === r6)) { block = 85; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 85; continue; }
            r2 = r4[2];
            block = 129; continue;
          case 85:
            r3 = r3[1];
            r3 = Reflect.apply(r7, r1, [r3]);
            r3 = r3.rowHeightOf;
            r3 = Reflect.apply(r3, r1, [r6, r5]);
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 129:
            return r2;
        }
      }
    }, env);
  }

  // F16359 · useReportRowHeight
  function make16359(env) {
    return H.capture(function useReportRowHeight(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = H.scope(env);
      r5 = arg1;
      r3[0] = r5;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[2];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.c;
      r0 = 2;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = r4[0];
      if (!(!(r2 === r5))) {
        r2 = r4[1];
      } else {
        r3 = make26873(r3);
        r0 = 0;
        r4[r0] = r5;
        r0 = 1;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F26872
  function make26872(env) {
    return H.capture(function fn26872() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F26873 · t0
  function make26873(env) {
    return H.capture(function t0(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const value2 = env[0];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      value(value2, get_height);
      return void 0;
    }, env);
  }

  return make2351(void 0);
};
