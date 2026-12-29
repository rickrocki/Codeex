// Metro 2337 · startStepDetailReader
module.exports = function(H) {
  // F2338
  function make2338(env) {
    return H.capture(function module2337(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.startStepDetailReader = make16295(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F16295 · startStepDetailReader
  function make16295(env) {
    return H.capture(function startStepDetailReader(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_AbortController = H.globalValue("AbortController");
      const value = Reflect.construct(global_AbortController, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[1] = value2;
      scope[2] = null;
      scope[3] = false;
      const scope2 = H.scope(scope);
      scope2[0] = void 0;
      const value3 = env[2];
      const get_default = value3.default;
      const value4 = make33914(scope2);
      const value5 = get_default(value4);
      scope2[0] = value5;
      const fn_read = make33915(scope2);
      scope[4] = fn_read;
      fn_read();
      return make26806(scope);
    }, env);
  }

  // F26806
  function make26806(env) {
    return H.capture(function fn26806() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = true;
      r2[3] = r0;
      r4 = r2[1];
      r3 = r4.abort;
      r3 = Reflect.apply(r3, r4, []);
      r3 = r2[2];
      r0 = null;
      if (!(r3 === r0)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2[2];
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
      }
      r2[2] = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33914
  function make33914(env) {
    return H.capture(function fn33914() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make37367(scope));
    }, env);
  }

  // F33915 · read
  function make33915(env) {
    return H.capture(function read() {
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

  // F37367 · ?anon_0_
  function make37367(env) {
    return H.capture(function fn37367() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 758; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = null;
              r12 = env.p;
              r11 = r12.p;
              r10 = globalThis;
              r9 = 1000;
              r8 = "running";
              if (r6 === r7) { block = 724; continue; }
            case 67:
              handler = 696;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r15 === r6) { block = 447; continue; }
              if (r5 === r6) { block = 369; continue; }
              if (r4 === r6) { block = 136; continue; }
              if (r3 === r5) { block = 127; continue; }
              if (!(r3 === r4)) { block = 150; continue; }
              r1[2] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 127:
              handler = 696;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 136:
              handler = 696;
              if (r3 === r5) { block = 360; continue; }
              if (r3 === r4) { block = 337; continue; }
            case 150:
              handler = 696;
              r16 = r1[0];
              r6 = r1[1];
              r16[0] = r0;
              r6 = r6.p;
              r16 = r6[3];
              if (r16) { block = 314; continue; }
              r6 = r6[1];
              r6 = r6.signal;
              r6 = r6.aborted;
              if (r6) { block = 314; continue; }
              r16 = r1[0];
              r6 = r1[1];
              r6 = r6.p;
              r18 = r6[0];
              r17 = r18.onDetail;
              r16 = r16[0];
              r16 = Reflect.apply(r17, r18, [r16]);
              r6 = r6[0];
              r6 = r6.running;
              if (!r6) { block = 308; continue; }
              r6 = r1[0];
              r6 = r6[0];
              r6 = r6.state;
              if (r6 === r14) { block = 271; continue; }
              r6 = r1[0];
              r6 = r6[0];
              r6 = r6.state;
              if (!(r6 === r8)) { block = 308; continue; }
            case 271:
              handler = 696;
              r16 = r1[0];
              r6 = r1[1];
              r17 = H.globalValue("setTimeout");
              r16 = r16.p;
              r16 = make38538(r16);
              r16 = Reflect.apply(r17, r14, [r16, r9]);
              r6 = r6.p;
              r6[2] = r16;
            case 308:
              handler = 696;
              r1[2] = r15;
              block = 428; continue;
            case 314:
              handler = 696;
              r1[2] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 337:
              handler = 696;
              r1[2] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 360:
              handler = 696;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 369:
              handler = 696;
              r6 = r1[1];
              r1[2] = r15;
              r6 = r6.p;
              r16 = r6[3];
              if (r16) { block = 428; continue; }
              r6 = r6[1];
              r6 = r6.signal;
              r6 = r6.aborted;
              if (r6) { block = 428; continue; }
              r6 = r1[1];
              r6 = r6.p;
              r16 = r6[0];
              r6 = r16.onError;
              r6 = Reflect.apply(r6, r16, []);
            case 428:
              handler = 696;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 447:
              handler = 696;
              if (r3 === r5) { block = 687; continue; }
              if (r3 === r4) { block = 668; continue; }
              r1[1] = r12;
              r6 = H.scope(r11);
              r1[0] = r6;
              r6[0] = r14;
              r6 = r11[3];
              if (r6) { block = 649; continue; }
              r1[2] = r5;
              r6 = r11[0];
              r6 = r6.cacheKey;
              if (r6 === r13) { block = 598; continue; }
              r6 = r12.p.p;
              r16 = r6[0];
              r6 = r6[1];
              r6 = r6[2];
              r6 = Reflect.apply(r16, r14, [r6]);
              r18 = r6.loadStepDetailCached;
              r6 = r11[0];
              r17 = r6.cacheKey;
              r6 = r11[0];
              r16 = r6.load;
              r6 = r11[1];
              r6 = r6.signal;
              r16 = Reflect.apply(r18, r14, [r17, r16, r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 598:
              handler = 696;
              r17 = r11[0];
              r16 = r17.load;
              r6 = r11[1];
              r6 = r6.signal;
              r16 = Reflect.apply(r16, r17, [r6]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 649:
              handler = 696;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 668:
              handler = 696;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 687:
              handler = 696;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 696:
              handler = -1;
              r6 = caught;
              r16 = r1[2];
              if (r15 === r16) { block = 715; continue; }
              r1[3] = r5;
              block = 67; continue;
            case 715:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 724:
              handler = -1;
              if (r3 === r5) { block = 756; continue; }
              if (r3 === r4) { block = 744; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 744:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 756:
              handler = -1;
              throw r0;
            case 758:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38538
  function make38538(env) {
    return H.capture(function fn38538() {
      env[2] = null;
      const value = env[4];
      value();
      return void 0;
    }, env);
  }

  return make2338(void 0);
};
