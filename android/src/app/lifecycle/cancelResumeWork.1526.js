// Metro 1526 · cancelResumeWork
module.exports = function(H) {
  // F1527
  function make1527(env) {
    return H.capture(function module1526(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make10991(scope);
      const fn_cancelResumeWork = make10994(scope);
      scope[8] = fn_cancelResumeWork;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.cancelResumeWork = fn_cancelResumeWork;
      exports.runResumeWork = make10992(scope);
      exports.setResumeWorkActive = make10993(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[3] = value6;
      const value7 = [];
      scope[4] = value7;
      scope[5] = 0;
      scope[6] = true;
      return void 0;
    }, env);
  }

  // F10991 · drain
  function make10991(env) {
    return H.capture(function drain() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r8 = globalThis;
            r10 = H.globalValue("Math");
            r7 = r10.max;
            r12 = H.globalValue("Math");
            r11 = r12.min;
            r13 = r9[0];
            r6 = r9[1];
            r6 = r6[2];
            r3 = void 0;
            r6 = Reflect.apply(r13, r3, [r6]);
            r6 = r6.currentLoadBudget;
            r6 = Reflect.apply(r6, r3, []);
            r6 = r6.resumeChannelLimit;
            r2 = 3;
            r6 = Reflect.apply(r11, r12, [r2, r6]);
            r0 = 1;
            r7 = Reflect.apply(r7, r10, [r0, r6]);
            r6 = r9[6];
            if (!r6) { block = 257; continue; }
            r5 = r9[5];
            if (!(r5 < r7)) { block = 257; continue; }
            r6 = r9[4];
            r6 = r6.length;
            r2 = 0;
            r5 = true;
            if (!(r6 > r2)) { block = 257; continue; }
          case 121:
            r10 = H.scope(env);
            r6 = r9[4];
            r11 = r6.shift;
            r11 = Reflect.apply(r11, r6, []);
            r10[0] = r11;
            r12 = r11.controller;
            r12 = r12.signal;
            r12 = r12.aborted;
            if (r12) { block = 230; continue; }
            r11.started = r5;
            r4 = r9[5];
            r1 = r4 + r0;
            r9[5] = r1;
            r13 = H.globalValue("setTimeout");
            r12 = r11.timeoutMs;
            r11 = make31851(r10);
            r11 = Reflect.apply(r13, r3, [r11, r12]);
            r10[1] = r11;
            r11 = r9[2];
            r11 = r11.default;
            r10 = make31852(r10);
            r10 = Reflect.apply(r11, r3, [r10]);
            r10 = Reflect.apply(r10, r3, []);
          case 230:
            r10 = r9[6];
            if (!r10) { block = 257; continue; }
            r4 = r9[5];
            if (!(r4 < r7)) { block = 257; continue; }
            r6 = r6.length;
            if (r6 > r2) { block = 121; continue; }
          case 257:
            return r3;
        }
      }
    }, env);
  }

  // F10992 · runResumeWork
  function make10992(env) {
    return H.capture(function runResumeWork(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r11 = H.scope(env);
      r10 = arg1;
      r11[0] = r10;
      r7 = arguments[2];
      r1 = void 0;
      if (!(!(r7 === r1))) {
        r7 = {};
      }
      r6 = env;
      r11[1] = r7;
      r11[2] = r1;
      r11[3] = r1;
      r11[4] = r1;
      r11[5] = r1;
      r11[6] = r1;
      r8 = r6[3];
      r4 = r8.get;
      r4 = Reflect.apply(r4, r8, [r10]);
      if (!(r4)) {
        r5 = r6[6];
        if (r5) {
          r9 = r7.signal;
          r2 = null;
          r3 = r9 == r2;
          r5 = void 0;
          if (!(r3)) {
            r5 = r9.aborted;
          }
          if (!(r5)) {
            r12 = arg2;
            r5 = globalThis;
            r9 = H.globalValue("AbortController");
            r13 = void 0;
            r18 = r13;
            r9 = Reflect.construct(r9, []);
            r13 = H.isObject(r9) ? r9 : r13;
            r11[2] = r13;
            r14 = H.globalValue("Promise");
            r9 = void 0;
            r17 = make22915(r11);
            r18 = r9;
            r5 = Reflect.construct(r14, [r17]);
            r5 = H.isObject(r5) ? r5 : r9;
            r9 = {key: null, controller: null, run: null, promise: null, resolve: null, reject: null, started: false, timeoutMs: null, detach: null};
            r9.key = r10;
            r9.controller = r13;
            r9.run = r12;
            r9.promise = r5;
            r12 = r11[3];
            r9.resolve = r12;
            r12 = r11[4];
            r9.reject = r12;
            r12 = r7.timeoutMs;
            if (!(!(r12 == r2))) {
              r12 = 20000;
            }
            r9.timeoutMs = r12;
            r12 = make22916(r11);
            r9.detach = r12;
            r11[5] = r9;
            r14 = make22917(r11);
            r11[6] = r14;
            r13 = r7.signal;
            if (!(r13 == r2)) {
              r12 = r13.addEventListener;
              r11 = "abort";
              r7 = {once: true};
              r7 = Reflect.apply(r12, r13, [r11, r14, r7]);
            }
            r7 = r8.set;
            r7 = Reflect.apply(r7, r8, [r10, r9]);
            r8 = r6[4];
            r7 = r8.push;
            r7 = Reflect.apply(r7, r8, [r9]);
            r6 = r6[7];
            r2 = Reflect.apply(r6, r1, []);
            return r5;
          }
        }
        r5 = globalThis;
        r6 = H.globalValue("Promise");
        r5 = r6.resolve;
        r5 = Reflect.apply(r5, r6, [r1]);
        return r5;
      }
      r4 = r4.promise;
      return r4;
    }, env);
  }

  // F10993 · setResumeWorkActive
  function make10993(env) {
    return H.capture(function setResumeWorkActive(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = arg1;
      r1[6] = r2;
      if (!(r2)) {
        r2 = r1[8];
        r0 = void 0;
        r0 = Reflect.apply(r2, r0, []);
      } else {
        r1 = r1[7];
        r0 = void 0;
        r0 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F10994 · cancelResumeWork
  function make10994(env) {
    return H.capture(function cancelResumeWork() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = arguments[0];
              r0 = void 0;
              if (!(r9 === r0)) { block = 13; continue; }
              r9 = "";
            case 13:
              handler = -1;
              r7 = env;
              r6 = void 0;
              r5 = void 0;
              r2 = r7[3];
              r8 = r2;
              r1 = r2.values;
              r15 = Reflect.apply(r1, r2, []);
              r1 = [];
              r4 = 0;
              r16 = r1;
              r14 = 0;
              r2 = H.append(r16, r15, r14);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 1;
            case 60:
              handler = -1;
              r10 = r3;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r11 = r2;
              if (r11 === r0) { block = 257; continue; }
              handler = 250;
              r6 = r10;
              r11 = r10.key;
              r10 = r11.startsWith;
              r10 = Reflect.apply(r10, r11, [r9]);
              if (r10) { block = 100; continue; }
              block = 60; continue;
            case 100:
              handler = 250;
              r10 = r6;
              r12 = r10.controller;
              r11 = r12.abort;
              r11 = Reflect.apply(r11, r12, []);
              r10 = r10.started;
              if (r10) { block = 245; continue; }
              r12 = r7[4];
              r11 = r12.indexOf;
              r10 = r6;
              r10 = Reflect.apply(r11, r12, [r10]);
              r5 = r10;
              if (!(r10 >= r4)) { block = 167; continue; }
              r11 = r12.splice;
              r10 = r5;
              r10 = Reflect.apply(r11, r12, [r10, r1]);
            case 167:
              handler = 250;
              r13 = r7[3];
              r8 = r13;
              r12 = r13.get;
              r11 = r6;
              r10 = r11.key;
              r10 = Reflect.apply(r12, r13, [r10]);
              if (!(r10 === r11)) { block = 217; continue; }
              r12 = r8;
              r11 = r12.delete;
              r10 = r6;
              r10 = r10.key;
              r10 = Reflect.apply(r11, r12, [r10]);
            case 217:
              handler = 250;
              r11 = r6;
              r10 = r11.detach;
              r10 = Reflect.apply(r10, r11, []);
              r10 = r11.resolve;
              r10 = Reflect.apply(r10, r11, [r0]);
              block = 60; continue;
            case 245:
              handler = 250;
              block = 60; continue;
            case 250:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 257:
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

  // F22915
  function make22915(env) {
    return H.capture(function fn22915(arg1, arg2) {
      env[3] = arg1;
      env[4] = arg2;
      return void 0;
    }, env);
  }

  // F22916 · detach
  function make22916(env) {
    return H.capture(function detach() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = r2[1];
      r5 = r1.signal;
      r0 = null;
      r0 = r5 == r0;
      r1 = void 0;
      if (!(r0)) {
        r4 = r5.removeEventListener;
        r3 = r2[6];
        r2 = "abort";
        r1 = Reflect.apply(r4, r5, [r2, r3]);
      }
      return r1;
    }, env);
  }

  // F22917 · abort
  function make22917(env) {
    return H.capture(function abort() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r4 = r2[2];
      r3 = r4.abort;
      r3 = Reflect.apply(r3, r4, []);
      r4 = r2[5];
      r3 = r4.started;
      if (!(r3)) {
        r3 = env.p;
        r7 = r3[4];
        r5 = r7.indexOf;
        r6 = Reflect.apply(r5, r7, [r4]);
        r0 = 0;
        if (!(!(r6 >= r0))) {
          r5 = r7.splice;
          r0 = 1;
          r5 = Reflect.apply(r5, r7, [r6, r0]);
        }
        r6 = r3[3];
        r3 = r6.get;
        r5 = r2[0];
        r3 = Reflect.apply(r3, r6, [r5]);
        if (!(!(r3 === r4))) {
          r3 = r6.delete;
          r3 = Reflect.apply(r3, r6, [r5]);
        }
        r3 = r4.detach;
        r3 = Reflect.apply(r3, r4, []);
        r2 = r2[3];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r1]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F31851
  function make31851(env) {
    return H.capture(function fn31851() {
      const value = env[0];
      const get_controller = value.controller;
      const get_abort = get_controller.abort;
      return Reflect.apply(get_abort, get_controller, []);
    }, env);
  }

  // F31852
  function make31852(env) {
    return H.capture(function fn31852() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36585(scope));
    }, env);
  }

  // F36585 · ?anon_0_
  function make36585(env) {
    return H.capture(function fn36585() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 907; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = globalThis;
              r10 = env.p;
              r9 = false;
              r8 = true;
              if (r14 === r7) { block = 873; continue; }
            case 55:
              handler = 825;
              r2 = r4;
              r1[5] = r4;
              r14 = r1[4];
              if (r13 === r14) { block = 438; continue; }
              if (r5 === r14) { block = 298; continue; }
              if (r4 === r14) { block = 270; continue; }
              if (r3 === r5) { block = 261; continue; }
              if (r3 === r4) { block = 111; continue; }
              r14 = r1[0];
              r14[0] = r0;
              block = 563; continue;
            case 111:
              handler = 825;
              r1[3] = r13;
              r14 = r1[1];
              r16 = H.globalValue("clearTimeout");
              r15 = r14[1];
              r15 = Reflect.apply(r16, r12, [r15]);
              r16 = r14[0];
              r15 = r16.detach;
              r15 = Reflect.apply(r15, r16, []);
              r15 = r14.p;
              r17 = r15[3];
              r16 = r17.get;
              r15 = r14[0];
              r15 = r15.key;
              r15 = Reflect.apply(r16, r17, [r15]);
              r14 = r14[0];
              if (!(r15 === r14)) { block = 214; continue; }
              r14 = r1[1];
              r15 = r14.p;
              r16 = r15[3];
              r15 = r16.delete;
              r14 = r14[0];
              r14 = r14.key;
              r14 = Reflect.apply(r15, r16, [r14]);
            case 214:
              handler = 825;
              r14 = r1[1];
              r14 = r14.p;
              r15 = r14[5];
              r15 = r15 - r5;
              r14[5] = r15;
              r14 = r14[7];
              r14 = Reflect.apply(r14, r12, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 261:
              handler = 825;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 270:
              handler = 825;
              r14 = r1[0];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r5;
              r14[1] = r15;
              r14[2] = r8;
              block = 567; continue;
            case 298:
              handler = 825;
              r15 = r1[1];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r13;
              r17 = H.globalValue("clearTimeout");
              r16 = r15[1];
              r16 = Reflect.apply(r17, r12, [r16]);
              r17 = r15[0];
              r16 = r17.detach;
              r16 = Reflect.apply(r16, r17, []);
              r16 = r15.p;
              r18 = r16[3];
              r17 = r18.get;
              r16 = r15[0];
              r16 = r16.key;
              r16 = Reflect.apply(r17, r18, [r16]);
              r15 = r15[0];
              if (!(r16 === r15)) { block = 408; continue; }
              r15 = r1[1];
              r16 = r15.p;
              r17 = r16[3];
              r16 = r17.delete;
              r15 = r15[0];
              r15 = r15.key;
              r15 = Reflect.apply(r16, r17, [r15]);
            case 408:
              handler = 825;
              r15 = r1[1];
              r15 = r15.p;
              r16 = r15[5];
              r16 = r16 - r5;
              r15[5] = r16;
              r15 = r15[7];
              r15 = Reflect.apply(r15, r12, []);
              throw r14;
            case 438:
              handler = 825;
              if (r3 === r5) { block = 816; continue; }
              if (r3 === r4) { block = 797; continue; }
              r1[1] = r10;
              r14 = H.scope(null);
              r1[0] = r14;
              r14[0] = r12;
              r14[1] = r12;
              r14[2] = r9;
              r1[3] = r4;
              r14 = r10[0];
              r14 = r14.controller;
              r14 = r14.signal;
              r14 = r14.aborted;
              if (r14) { block = 563; continue; }
              r16 = r10[0];
              r15 = r16.run;
              r14 = r10[0];
              r14 = r14.controller;
              r14 = r14.signal;
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 563:
              handler = 825;
              r1[3] = r5;
            case 567:
              handler = 825;
              r1[3] = r13;
              r14 = r1[1];
              r16 = H.globalValue("clearTimeout");
              r15 = r14[1];
              r15 = Reflect.apply(r16, r12, [r15]);
              r16 = r14[0];
              r15 = r16.detach;
              r15 = Reflect.apply(r15, r16, []);
              r15 = r14.p;
              r17 = r15[3];
              r16 = r17.get;
              r15 = r14[0];
              r15 = r15.key;
              r15 = Reflect.apply(r16, r17, [r15]);
              r14 = r14[0];
              if (!(r15 === r14)) { block = 670; continue; }
              r14 = r1[1];
              r15 = r14.p;
              r16 = r15[3];
              r15 = r16.delete;
              r14 = r14[0];
              r14 = r14.key;
              r14 = Reflect.apply(r15, r16, [r14]);
            case 670:
              handler = 825;
              r14 = r1[1];
              r14 = r14.p;
              r15 = r14[5];
              r15 = r15 - r5;
              r14[5] = r15;
              r14 = r14[7];
              r14 = Reflect.apply(r14, r12, []);
              r14 = r1[0];
              r17 = r14[2];
              r15 = r1[1];
              r16 = r15[0];
              if (r17) { block = 763; continue; }
              r17 = r16.resolve;
              r15 = r15[0];
              r15 = r15.controller;
              r15 = r15.signal;
              r18 = r15.aborted;
              r15 = void 0;
              if (r18) { block = 756; continue; }
              r18 = r1[0];
              r15 = r18[0];
            case 756:
              handler = 825;
              r15 = Reflect.apply(r17, r16, [r15]);
              block = 778; continue;
            case 763:
              handler = 825;
              r15 = r16.reject;
              r14 = r14[1];
              r14 = Reflect.apply(r15, r16, [r14]);
            case 778:
              handler = 825;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 797:
              handler = 825;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 816:
              handler = 825;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 825:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 864; continue; }
              if (r5 === r14) { block = 855; continue; }
              r1[4] = r4;
              block = 55; continue;
            case 855:
              handler = -1;
              r1[4] = r5;
              block = 55; continue;
            case 864:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 873:
              handler = -1;
              if (r3 === r5) { block = 905; continue; }
              if (r3 === r4) { block = 893; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 893:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 905:
              handler = -1;
              throw r0;
            case 907:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1527(void 0);
};
