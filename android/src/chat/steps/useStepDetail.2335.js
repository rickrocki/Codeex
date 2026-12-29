// Metro 2335 · useStepDetail
module.exports = function(H) {
  // F2336
  function make2336(env) {
    return H.capture(function module2335(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useStepDetail = make16287(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F16287 · useStepDetail
  function make16287(env) {
    return H.capture(function useStepDetail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      r6 = env;
      r7 = H.scope(env);
      r8 = arg1;
      r16 = r8.api;
      r7[0] = r16;
      r14 = r8.sessionId;
      r7[1] = r14;
      r15 = r8.step;
      r13 = r8.address;
      r10 = r6[0];
      r8 = r6[1];
      r9 = r8[1];
      r2 = void 0;
      r9 = Reflect.apply(r10, r2, [r9]);
      r11 = r9.stepKeyOf;
      r9 = r8[2];
      r9 = Reflect.apply(r10, r2, [r9]);
      r12 = r9.sessionDeviceId;
      r9 = r16.session;
      r22 = Reflect.apply(r12, r2, [r9]);
      r23 = void 0;
      r21 = r14;
      r20 = r15;
      r19 = r13;
      r9 = Reflect.apply(r11, r23, [r22, r21, r20, r19]);
      r7[2] = r9;
      r11 = r15.kind;
      r12 = "think";
      r3 = r11 !== r12;
      if (!(r3)) {
        r11 = r15.seq;
        r3 = r11 !== r2;
      }
      r7[3] = r3;
      r11 = r15.kind;
      r4 = r11 === r12;
      if (r4) {
        r12 = r15.state;
        r11 = "running";
        r4 = r12 === r11;
      }
      r7[4] = r4;
      r8 = r8[3];
      r8 = Reflect.apply(r10, r2, [r8]);
      r8 = r8.useRetryFeedback;
      r8 = Reflect.apply(r8, r2, [r9]);
      r11 = r8.begin;
      r7[5] = r11;
      r10 = r8.finish;
      r7[6] = r10;
      r8 = r6[2];
      r12 = r8.useRef;
      r6 = {step: null, address: null};
      r6.step = r15;
      r6.address = r13;
      r12 = Reflect.apply(r12, r2, [r6]);
      r7[7] = r12;
      r6 = {step: null, address: null};
      r6.step = r15;
      r6.address = r13;
      r12.current = r6;
      r6 = r8.useRef;
      r1 = null;
      r6 = Reflect.apply(r6, r2, [r1]);
      r7[8] = r6;
      r12 = r8.useState;
      r6 = make26801(r7);
      r6 = Reflect.apply(r12, r2, [r6]);
      r15 = r6;
      r12 = H.begin(r15);
      r6 = r15;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r6 = r12;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r13;
      }
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
        r17 = r12;
        r5 = r17 === r2;
        r13 = void 0;
        r1 = r5;
        if (!(r5)) {
          r13 = r15;
          r1 = r5;
        }
      }
      r7[9] = r13;
      if (!(r1)) {
        H.close(r12, false);
      }
      r12 = r8.useState;
      r0 = 0;
      r13 = Reflect.apply(r12, r2, [r0]);
      r17 = r13;
      r12 = H.begin(r17);
      r13 = r17;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r15 = r12;
      r1 = r15 === r2;
      r15 = void 0;
      if (!(r1)) {
        r15 = r13;
      }
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
        r18 = r12;
        r5 = r18 === r2;
        r13 = void 0;
        r1 = r5;
        if (!(r5)) {
          r13 = r17;
          r1 = r5;
        }
      }
      r7[10] = r13;
      if (!(r1)) {
        H.close(r12, false);
      }
      r13 = r8.useEffect;
      r12 = [];
      r12[0] = r16;
      r12[1] = r9;
      r12[2] = r15;
      r12[3] = r14;
      r12[4] = r3;
      r12[5] = r4;
      r12[6] = r10;
      r10 = make26802(r7);
      r10 = Reflect.apply(r13, r2, [r10, r12]);
      r10 = r8.useCallback;
      r8 = [];
      r8[0] = r9;
      r8[1] = r11;
      r7 = make26803(r7);
      r7 = Reflect.apply(r10, r2, [r7, r8]);
      r8 = r6.key;
      if (!(r8 === r9)) {
        r8 = {status: "loading"};
      } else {
        r8 = r6.view;
      }
      r6 = {view: null, retry: null};
      r6.view = r8;
      r6.retry = r7;
      return r6;
    }, env);
  }

  // F26801
  function make26801(env) {
    return H.capture(function fn26801() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = r2[3];
      r4 = null;
      if (r0) {
        r1 = env.p;
        r3 = r1[0];
        r1 = r1[1];
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
        r3 = r1.peekStepDetail;
        r1 = r2[2];
        r4 = Reflect.apply(r3, r0, [r1]);
      }
      r1 = {key: null, view: null};
      r2 = r2[2];
      r1.key = r2;
      if (!(r4)) {
        r2 = {status: "loading"};
      } else {
        r3 = {status: "ready", detail: null};
        r3.detail = r4;
        r2 = r3;
      }
      r1.view = r2;
      return r1;
    }, env);
  }

  // F26802
  function make26802(env) {
    return H.capture(function fn26802() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r1 = r3[3];
      r4 = null;
      if (r1) {
        r2 = env.p;
        r5 = r2[0];
        r2 = r2[1];
        r2 = r2[1];
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r2]);
        r5 = r2.peekStepDetail;
        r2 = r3[2];
        r4 = Reflect.apply(r5, r0, [r2]);
      }
      r2 = H.scope(env);
      r2[0] = r4;
      r5 = r3[9];
      r0 = void 0;
      r4 = make33903(r2);
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[4];
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.startStepDetailReader;
      r6 = null;
      if (r1) {
        r6 = r3[2];
      }
      r4 = {cacheKey: null, running: null, load: null, onDetail: null, onError: null};
      r4.cacheKey = r6;
      r1 = r3[4];
      r4.running = r1;
      r6 = make33904(r3);
      r4.load = r6;
      r6 = make33905(r3);
      r4.onDetail = r6;
      r6 = make33906(r3);
      r4.onError = r6;
      r4 = Reflect.apply(r5, r0, [r4]);
      r2[1] = r4;
      r3 = r3[8];
      r3.current = r4;
      r2 = make33907(r2);
      return r2;
    }, env);
  }

  // F26803
  function make26803(env) {
    return H.capture(function fn26803() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[5];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      if (!(r3)) {
        return r0;
      }
      r4 = r2[8];
      r3 = r4.current;
      r1 = null;
      if (!(r3 == r1)) {
        r3 = Reflect.apply(r3, r4, []);
      }
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[1];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.forgetStepDetail;
      r5 = r2[2];
      r3 = Reflect.apply(r3, r0, [r5]);
      r4 = r2[9];
      r3 = {key: null, view: null};
      r3.key = r5;
      r5 = {status: "loading"};
      r3.view = r5;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r2[10];
      r2 = make33908(r0);
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F33903
  function make33903(env) {
    return H.capture(function fn33903(arg1) {
      var r0, r1, r2, r3, r4;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = {key: null, view: null};
            r1 = env.p;
            r4 = r1[2];
            r0.key = r4;
            r1 = env;
            r3 = r1[0];
            if (r3) { block = 78; continue; }
            r2 = arg1;
            r1 = r2.key;
            if (!(r1 === r4)) { block = 58; continue; }
            r1 = r2.view;
            r4 = r1.status;
            r1 = "ready";
            if (r4 === r1) { block = 70; continue; }
          case 58:
            r1 = {status: "loading"};
            block = 76; continue;
          case 70:
            r1 = r2.view;
          case 76:
            block = 95; continue;
          case 78:
            r2 = {status: "ready", detail: null};
            r2.detail = r3;
            r1 = r2;
          case 95:
            r0.view = r1;
            return r0;
        }
      }
    }, env);
  }

  // F33904 · load
  function make33904(env) {
    return H.capture(function load(arg1) {
      const value = env[0];
      const get_sessionStep = value.sessionStep;
      const value2 = env[1];
      const value3 = env[7];
      const get_current = value3.current;
      const get_step = get_current.step;
      const get_current2 = value3.current;
      const get_address = get_current2.address;
      return Reflect.apply(get_sessionStep, value, [value2, get_step, get_address, arg1]);
    }, env);
  }

  // F33905 · onDetail
  function make33905(env) {
    return H.capture(function onDetail(arg1) {
      const value = env[9];
      const value2 = {key: null, view: null};
      const value3 = env[2];
      value2.key = value3;
      const value4 = {status: "ready", detail: null};
      value4.detail = arg1;
      value2.view = value4;
      value(value2);
      const value5 = env[6];
      value5(true);
      return void 0;
    }, env);
  }

  // F33906 · onError
  function make33906(env) {
    return H.capture(function onError() {
      const value = env[9];
      const value2 = {key: null, view: null};
      const value3 = env[2];
      value2.key = value3;
      const value4 = {status: "error"};
      value2.view = value4;
      value(value2);
      const value5 = env[6];
      value5(false);
      return void 0;
    }, env);
  }

  // F33907
  function make33907(env) {
    return H.capture(function fn33907() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r4 = r2[1];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, []);
      r2 = env.p;
      r2 = r2[8];
      r3 = r2.current;
      if (!(!(r3 === r4))) {
        r1 = null;
        r2.current = r1;
      }
      return r0;
    }, env);
  }

  // F33908
  function make33908(env) {
    return H.capture(function fn33908(arg1) {
      return arg1 + 1;
    }, env);
  }

  return make2336(void 0);
};
