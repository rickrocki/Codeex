// Metro 1315 · useCameraSession
module.exports = function(H) {
  // F1316
  function make1316(env) {
    return H.capture(function module1315(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useCameraSession = make9971(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      return void 0;
    }, env);
  }

  // F9971 · useCameraSession
  function make9971(env) {
    return H.capture(function useCameraSession(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r6 = env;
      r4 = H.scope(env);
      r3 = arg1;
      r9 = r3.enableMultiCamSupport;
      r4[0] = r9;
      r7 = r3.onError;
      r1 = void 0;
      r4[1] = r1;
      r4[2] = r1;
      r4[3] = r1;
      r5 = r6[3];
      r3 = r5.useState;
      r3 = Reflect.apply(r3, r1, []);
      r11 = r3;
      r8 = H.begin(r11);
      r3 = r11;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r3 = r8;
      r0 = r3 === r1;
      r3 = void 0;
      if (!(r0)) {
        r3 = r10;
      }
      r4[1] = r3;
      r10 = void 0;
      if (!(r0)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r2 = r12 === r1;
        r10 = void 0;
        r0 = r2;
        if (!(r2)) {
          r10 = r11;
          r0 = r2;
        }
      }
      r4[2] = r10;
      if (!(r0)) {
        H.close(r8, false);
      }
      r8 = r6[0];
      r6 = r6[1];
      r6 = r6[3];
      r6 = Reflect.apply(r8, r1, [r6]);
      r6 = r6.useStableCallback;
      r6 = Reflect.apply(r6, r1, [r7]);
      r4[3] = r6;
      r8 = r5.useEffect;
      r7 = [];
      r7[0] = r9;
      r7[1] = r6;
      r6 = make22399(r4);
      r6 = Reflect.apply(r8, r1, [r6, r7]);
      r6 = r5.useEffect;
      r5 = [];
      r5[0] = r3;
      r4 = make22400(r4);
      r4 = Reflect.apply(r6, r1, [r4, r5]);
      return r3;
    }, env);
  }

  // F22399
  function make22399(env) {
    return H.capture(function fn22399() {
      const scope = H.scope(env);
      scope[0] = false;
      const scope2 = H.scope(scope);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make36431(scope2);
      const value3 = get_default(value2);
      scope2[0] = value3;
      const fn_load = make36432(scope2);
      fn_load();
      return make31600(scope);
    }, env);
  }

  // F22400
  function make22400(env) {
    return H.capture(function fn22400() {
      return make31601(env);
    }, env);
  }

  // F31600
  function make31600(env) {
    return H.capture(function fn31600() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F31601
  function make31601(env) {
    return H.capture(function fn31601() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[1];
      r0 = null;
      if (!(r3 == r0)) {
        r1 = r3.stop;
        r1 = Reflect.apply(r1, r3, []);
      }
      if (!(r3 == r0)) {
        r2 = r3.configure;
        r1 = [];
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36431
  function make36431(env) {
    return H.capture(function fn36431() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38222(scope));
    }, env);
  }

  // F36432 · load
  function make36432(env) {
    return H.capture(function load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F38222 · ?anon_0_
  function make38222(env) {
    return H.capture(function fn38222() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 446; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = r11.p.p.p;
              r8 = r11.p.p;
              if (r13 === r7) { block = 412; continue; }
            case 57:
              handler = 377;
              r2 = r4;
              r1[5] = r4;
              r13 = r1[4];
              if (r12 === r13) { block = 252; continue; }
              if (r5 === r13) { block = 205; continue; }
              if (r3 === r5) { block = 196; continue; }
              if (r3 === r4) { block = 173; continue; }
              r13 = r1[0];
              r14 = r1[1];
              r13[0] = r0;
              r15 = r14.p;
              r15 = r15[0];
              if (r15) { block = 136; continue; }
              r14 = r14.p.p;
              r15 = r14[2];
              r14 = r13[0];
              r14 = Reflect.apply(r15, r10, [r14]);
              r1[3] = r12;
              block = 233; continue;
            case 136:
              handler = 377;
              r14 = r13[0];
              r13 = r14.dispose;
              r13 = Reflect.apply(r13, r14, []);
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 173:
              handler = 377;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 196:
              handler = 377;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 205:
              handler = 377;
              r13 = r1[1];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r12;
              r13 = r13.p.p;
              r13 = r13[3];
              r13 = Reflect.apply(r13, r10, [r14]);
            case 233:
              handler = 377;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 252:
              handler = 377;
              if (r3 === r5) { block = 368; continue; }
              if (r3 === r4) { block = 349; continue; }
              r1[1] = r11;
              r13 = H.scope(null);
              r1[0] = r13;
              r13[0] = r10;
              r1[3] = r5;
              r14 = r9[0];
              r13 = r9[1];
              r13 = r13[4];
              r13 = Reflect.apply(r14, r10, [r13]);
              r15 = r13.VisionCamera;
              r14 = r15.createCameraSession;
              r13 = r8[0];
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 349:
              handler = 377;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 368:
              handler = 377;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 377:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[2] = r13;
              r13 = r1[3];
              if (r12 === r13) { block = 403; continue; }
              r1[4] = r5;
              block = 57; continue;
            case 403:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 412:
              handler = -1;
              if (r3 === r5) { block = 444; continue; }
              if (r3 === r4) { block = 432; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 432:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 444:
              handler = -1;
              throw r0;
            case 446:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1316(void 0);
};
