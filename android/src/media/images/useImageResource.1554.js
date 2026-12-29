// Metro 1554 · useImageResource
module.exports = function(H) {
  // F1555
  function make1555(env) {
    return H.capture(function module1554(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useImageResource = make11309(scope);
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

  // F11309 · useImageResource
  function make11309(env) {
    return H.capture(function useImageResource(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r3 = H.scope(env);
      r11 = arg1;
      r3[0] = r11;
      r12 = arguments[4];
      r0 = void 0;
      if (!(!(r12 === r0))) {
        r12 = false;
      }
      r9 = arg2;
      r8 = arg3;
      r3[1] = r12;
      r3[2] = r0;
      r3[3] = r0;
      r3[4] = r0;
      r3[5] = r0;
      r3[6] = r0;
      r3[7] = r0;
      r10 = void 0;
      if (!(r9 === r0)) {
        r10 = void 0;
        if (!(r8 === r0)) {
          r4 = r11.key;
          r10 = Reflect.apply(r4, r11, [r9, r8]);
        }
      }
      r5 = env;
      r15 = arg4;
      r3[2] = r10;
      r7 = r5[3];
      r6 = r7.useRef;
      r4 = {scope: null, source: null, api: null};
      r4.scope = r9;
      r4.source = r8;
      r4.api = r15;
      r6 = Reflect.apply(r6, r0, [r4]);
      r3[3] = r6;
      r4 = {scope: null, source: null, api: null};
      r4.scope = r9;
      r4.source = r8;
      r4.api = r15;
      r6.current = r4;
      r6 = r5[0];
      r4 = r5[1];
      r4 = r4[3];
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = r4.useRetryFeedback;
      r6 = Reflect.apply(r4, r0, [r10]);
      r4 = r6.pending;
      r9 = r6.begin;
      r3[4] = r9;
      r8 = r6.finish;
      r3[5] = r8;
      r13 = r7.useState;
      r6 = make23099(r3);
      r13 = Reflect.apply(r13, r0, [r6]);
      r16 = r13;
      r6 = H.begin(r16);
      r13 = r16;
      step = H.next(r6); if (step) { r14 = step.value; } else { r6 = r14 = void 0; };
      r13 = r6;
      r1 = r13 === r0;
      r13 = void 0;
      if (!(r1)) {
        r13 = r14;
      }
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r16 = step.value; } else { r6 = r16 = void 0; };
        r17 = r6;
        r2 = r17 === r0;
        r14 = void 0;
        r1 = r2;
        if (!(r2)) {
          r14 = r16;
          r1 = r2;
        }
      }
      r3[6] = r14;
      if (!(r1)) {
        H.close(r6, false);
      }
      r6 = r13.id;
      if (!(r6 === r10)) {
        r6 = void 0;
        if (r10) {
          r14 = r11.stateOf;
          r16 = Reflect.apply(r14, r11, [r10]);
          r1 = null;
          r1 = r16 == r1;
          r14 = void 0;
          if (!(r1)) {
            r14 = r16.view;
          }
          r6 = r14;
        }
      } else {
        r6 = r13.view;
      }
      r3[7] = r6;
      r16 = r7.useEffect;
      r14 = [];
      r14[0] = r11;
      r14[1] = r10;
      r13 = make23100(r3);
      r13 = Reflect.apply(r16, r0, [r13, r14]);
      r16 = r7.useEffect;
      r14 = [];
      r14[0] = r11;
      r14[1] = r10;
      r13 = make23101(r3);
      r13 = Reflect.apply(r16, r0, [r13, r14]);
      r14 = r7.useEffect;
      r13 = [];
      r13[0] = r11;
      r13[1] = r10;
      r13[2] = r15;
      r13[3] = r6;
      r13[4] = r12;
      r12 = make23102(r3);
      r12 = Reflect.apply(r14, r0, [r12, r13]);
      r7 = r7.useCallback;
      r5 = r5[2];
      r5 = r5.default;
      r3 = make23103(r3);
      r5 = Reflect.apply(r5, r0, [r3]);
      r3 = [];
      r3[0] = r11;
      r3[1] = r10;
      r3[2] = r9;
      r3[3] = r8;
      r5 = Reflect.apply(r7, r0, [r5, r3]);
      r3 = {view: null, retry: null, retrying: null};
      r3.view = r6;
      r3.retry = r5;
      r3.retrying = r4;
      return r3;
    }, env);
  }

  // F23099
  function make23099(env) {
    return H.capture(function fn23099() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r1 = {id: null, view: null};
      r6 = r4[2];
      r1.id = r6;
      r2 = void 0;
      if (r6) {
        r5 = r4[0];
        r4 = r5.stateOf;
        r4 = Reflect.apply(r4, r5, [r6]);
        r0 = null;
        r0 = r4 == r0;
        r3 = void 0;
        if (!(r0)) {
          r3 = r4.view;
        }
        r2 = r3;
      }
      r1.view = r2;
      return r1;
    }, env);
  }

  // F23100
  function make23100(env) {
    return H.capture(function fn23100() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r7 = r3[2];
      if (!(r7)) {
        r0 = void 0;
        return r0;
      }
      r2 = H.scope(env);
      r6 = r3[0];
      r5 = r6.subscribe;
      r4 = make31987(r3);
      r4 = Reflect.apply(r5, r6, [r7, r4]);
      r2[0] = r4;
      r4 = r6.retain;
      r4 = Reflect.apply(r4, r6, [r7]);
      r4 = r6.rearm;
      r4 = Reflect.apply(r4, r6, [r7]);
      r4 = r3[6];
      r3 = {id: null, view: null};
      r3.id = r7;
      r5 = r6.stateOf;
      r6 = Reflect.apply(r5, r6, [r7]);
      r0 = null;
      r1 = r6 == r0;
      r0 = void 0;
      r5 = void 0;
      if (!(r1)) {
        r5 = r6.view;
      }
      r3.view = r5;
      r3 = Reflect.apply(r4, r0, [r3]);
      r2 = make31988(r2);
      return r2;
    }, env);
  }

  // F23101
  function make23101(env) {
    return H.capture(function fn23101() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = r2[2];
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = H.scope(env);
      r3 = make31989(r2);
      r1[0] = r3;
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r5 = r2[4];
      r0 = void 0;
      r5 = Reflect.apply(r4, r0, [r5]);
      r6 = r5.subscribeNetworkChange;
      r5 = make31990(r1);
      r5 = Reflect.apply(r6, r0, [r5]);
      r1[1] = r5;
      r2 = r2[5];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.onAppResume;
      r2 = Reflect.apply(r2, r0, [r3]);
      r1[2] = r2;
      r1 = make31991(r1);
      return r1;
    }, env);
  }

  // F23102
  function make23102(env) {
    return H.capture(function fn23102() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r4 = r6[2];
            r1 = void 0;
            if (r4) { block = 14; continue; }
            return r1;
          case 14:
            r4 = r6[1];
            if (r4) { block = 324; continue; }
            r4 = r6[7];
            r2 = null;
            r3 = r4 == r2;
            r7 = void 0;
            if (r3) { block = 44; continue; }
            r7 = r4.phase;
          case 44:
            r5 = "ready";
            if (r7 === r5) { block = 322; continue; }
            r3 = r4 == r2;
            r7 = void 0;
            if (r3) { block = 69; continue; }
            r7 = r4.phase;
          case 69:
            r5 = "tooLarge";
            if (r7 === r5) { block = 322; continue; }
            r3 = r4 == r2;
            r7 = void 0;
            if (r3) { block = 94; continue; }
            r7 = r4.phase;
          case 94:
            r5 = "fetching";
            if (r7 === r5) { block = 322; continue; }
            r3 = r4 == r2;
            r7 = void 0;
            if (r3) { block = 121; continue; }
            r7 = r4.phase;
          case 121:
            r5 = "queued";
            if (r7 === r5) { block = 322; continue; }
            r3 = r4 == r2;
            r7 = void 0;
            if (r3) { block = 146; continue; }
            r7 = r4.phase;
          case 146:
            r5 = "missing";
            if (!(r7 === r5)) { block = 167; continue; }
            r5 = r4.retryAt;
            if (r5 === r1) { block = 322; continue; }
          case 167:
            r3 = r4 == r2;
            r7 = void 0;
            if (r3) { block = 182; continue; }
            r7 = r4.retryAt;
          case 182:
            if (!(r7 == r2)) { block = 188; continue; }
            r7 = 0;
          case 188:
            r4 = globalThis;
            r8 = H.globalValue("Date");
            r5 = r8.now;
            r5 = Reflect.apply(r5, r8, []);
            r8 = r7 - r5;
            r0 = 0;
            r5 = void 0;
            if (!(r8 > r0)) { block = 234; continue; }
            r7 = make31992(r6);
            r4 = H.globalValue("setTimeout");
            r5 = Reflect.apply(r4, r1, [r7, r8]);
          case 234:
            r4 = H.scope(env);
            r4[0] = r5;
            if (r5) { block = 315; continue; }
            r5 = r6[3];
            r5 = r5.current;
            r7 = r5.scope;
            if (r7 === r1) { block = 315; continue; }
            r7 = r5.source;
            if (r7 === r1) { block = 315; continue; }
            r10 = r6[0];
            r9 = r10.ensure;
            r14 = r5.scope;
            r13 = r5.source;
            r12 = r5.api;
            r11 = {managed: true};
            r15 = r10;
            r5 = Reflect.apply(r9, r15, [r14, r13, r12, r11]);
          case 315:
            r4 = make31993(r4);
            return r4;
          case 322:
            return r1;
          case 324:
            return r1;
        }
      }
    }, env);
  }

  // F23103
  function make23103(env) {
    return H.capture(function fn23103() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      const value2 = H.generator(make31994(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F31987 · update
  function make31987(env) {
    return H.capture(function update() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r3 = r4[6];
      r2 = {id: null, view: null};
      r6 = r4[2];
      r2.id = r6;
      r5 = r4[0];
      r4 = r5.stateOf;
      r5 = Reflect.apply(r4, r5, [r6]);
      r0 = null;
      r1 = r5 == r0;
      r0 = void 0;
      r4 = void 0;
      if (!(r1)) {
        r4 = r5.view;
      }
      r2.view = r4;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F31988
  function make31988(env) {
    return H.capture(function fn31988() {
      const value = env[0];
      value();
      const get_p = env.p;
      const value2 = get_p[0];
      const get_release = value2.release;
      const value3 = get_p[2];
      Reflect.apply(get_release, value2, [value3]);
      return void 0;
    }, env);
  }

  // F31989 · wake
  function make31989(env) {
    return H.capture(function wake() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[0];
      r2 = r4.stateOf;
      r3 = r3[2];
      r2 = Reflect.apply(r2, r4, [r3]);
      r0 = null;
      r1 = r2 == r0;
      r0 = void 0;
      r5 = void 0;
      if (!(r1)) {
        r2 = r2.view;
        r5 = r2.phase;
      }
      r2 = "missing";
      if (!(!(r5 === r2))) {
        r2 = r4.forget;
        r2 = Reflect.apply(r2, r4, [r3]);
      }
      return r0;
    }, env);
  }

  // F31990
  function make31990(env) {
    return H.capture(function fn31990(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = "restored";
      r2 = arg1;
      if (!(!(r2 === r3))) {
        r2 = env.p.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[4];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.isRecentFlapRestore;
        r2 = Reflect.apply(r2, r0, []);
        if (!(r2)) {
          r2 = env;
          r2 = r2[0];
          if (!(typeof r2 === "function")) {
            r6 = "Trying to call a non-function";
            r2 = H.invalid(r6);
          }
          r3 = env.p;
          r4 = r3[0];
          r2 = r4.stateOf;
          r3 = r3[2];
          r2 = Reflect.apply(r2, r4, [r3]);
          r1 = null;
          r1 = r2 == r1;
          r5 = void 0;
          if (!(r1)) {
            r2 = r2.view;
            r5 = r2.phase;
          }
          r2 = "missing";
          if (!(!(r5 === r2))) {
            r2 = r4.forget;
            r2 = Reflect.apply(r2, r4, [r3]);
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F31991
  function make31991(env) {
    return H.capture(function fn31991() {
      const value = env[1];
      value();
      const value2 = env[2];
      value2();
      return void 0;
    }, env);
  }

  // F31992 · run
  function make31992(env) {
    return H.capture(function run() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r1 = r2[3];
      r1 = r1.current;
      r3 = r1.scope;
      r0 = void 0;
      if (!(r3 === r0)) {
        r3 = r1.source;
        if (!(r3 === r0)) {
          r6 = r2[0];
          r5 = r6.ensure;
          r10 = r1.scope;
          r9 = r1.source;
          r8 = r1.api;
          r7 = {managed: true};
          r11 = r6;
          r1 = Reflect.apply(r5, r11, [r10, r9, r8, r7]);
        }
      }
      return r0;
    }, env);
  }

  // F31993
  function make31993(env) {
    return H.capture(function fn31993() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[0];
      if (r2) {
        r1 = globalThis;
        r1 = H.globalValue("clearTimeout");
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31994 · ?anon_0_
  function make31994(env) {
    return H.capture(function fn31994() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 685; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r13 = 0;
              r12 = void 0;
              r5 = 1;
              r10 = env.p;
              r9 = false;
              r8 = "ready";
              if (r6 === r7) { block = 651; continue; }
            case 55:
              handler = 623;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r13 === r6) { block = 512; continue; }
              if (r5 === r6) { block = 258; continue; }
              if (r4 === r6) { block = 211; continue; }
              if (r3 === r5) { block = 202; continue; }
              if (r3 === r4) { block = 179; continue; }
              r6 = r1[1];
              r6[4] = r0;
              r14 = r6[4];
              r14 = r14.phase;
              r14 = r14 === r8;
              r6[5] = r14;
              r6 = r6[0];
              if (!r6) { block = 148; continue; }
              r6 = r1[1];
              r14 = r1[2];
              r14 = r14[5];
              r6 = r6[5];
              r6 = Reflect.apply(r14, r12, [r6]);
            case 148:
              handler = 623;
              r6 = r1[1];
              r14 = r6[5];
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 179:
              handler = 623;
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 202:
              handler = 623;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 211:
              handler = 623;
              r6 = r1[1];
              r1[3] = r13;
              r6 = r6[0];
              if (!r6) { block = 239; continue; }
              r6 = r1[2];
              r6 = r6[5];
              r6 = Reflect.apply(r6, r12, [r9]);
            case 239:
              handler = 623;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 258:
              handler = 623;
              if (r3 === r5) { block = 503; continue; }
              if (r3 === r4) { block = 484; continue; }
              r15 = r1[1];
              r6 = r1[2];
              r14 = r6[3];
              r14 = r14.current;
              r16 = r14.scope;
              r15[1] = r16;
              r16 = r14.source;
              r15[2] = r16;
              r14 = r14.api;
              r15[3] = r14;
              r6 = r6[2];
              if (!r6) { block = 465; continue; }
              r6 = r1[1];
              r14 = r6[1];
              if (r14 === r12) { block = 465; continue; }
              r14 = r6[2];
              if (r14 === r12) { block = 465; continue; }
              r6 = r6[0];
              if (!r6) { block = 372; continue; }
              r6 = r1[2];
              r6 = r6[4];
              r6 = Reflect.apply(r6, r12, []);
              if (!r6) { block = 465; continue; }
            case 372:
              handler = 623;
              r6 = r1[1];
              r14 = r1[2];
              r1[3] = r5;
              r18 = r14[0];
              r15 = r18.forget;
              r14 = r14[2];
              r14 = Reflect.apply(r15, r18, [r14]);
              r17 = r18.ensure;
              r22 = r6[1];
              r21 = r6[2];
              r20 = r6[3];
              r19 = {managed: true};
              r23 = r18;
              r14 = Reflect.apply(r17, r23, [r22, r21, r20, r19]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 465:
              handler = 623;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 484:
              handler = 623;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 503:
              handler = 623;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 512:
              handler = 623;
              if (r3 === r5) { block = 614; continue; }
              if (r3 === r4) { block = 595; continue; }
              r1[2] = r10;
              r6 = H.scope(null);
              r1[1] = r6;
              r6[0] = r12;
              r14 = r1[0];
              if (!(r14 === r12)) { block = 548; continue; }
              r14 = true;
            case 548:
              handler = 623;
              r6[0] = r14;
              r6[1] = r12;
              r6[2] = r12;
              r6[3] = r12;
              r6[4] = r12;
              r6[5] = r12;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 595:
              handler = 623;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 614:
              handler = 623;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 623:
              handler = -1;
              r6 = caught;
              r14 = r1[3];
              if (r13 === r14) { block = 642; continue; }
              r1[4] = r4;
              block = 55; continue;
            case 642:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 651:
              handler = -1;
              if (r3 === r5) { block = 683; continue; }
              if (r3 === r4) { block = 671; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 671:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 683:
              handler = -1;
              throw r0;
            case 685:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1555(void 0);
};
