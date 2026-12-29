// Metro 2441 · useUploadQueue
module.exports = function(H) {
  // F2442
  function make2442(env) {
    return H.capture(function module2441(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useUploadQueue = make16888(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 1000;
      return void 0;
    }, env);
  }

  // F16888 · useUploadQueue
  function make16888(env) {
    return H.capture(function useUploadQueue(arg1) {
      const scope = H.scope(env);
      const get_booted = arg1.booted;
      scope[0] = get_booted;
      const value = env[2];
      const get_useRef = value.useRef;
      const get_resume = arg1.resume;
      const value2 = get_useRef(get_resume);
      scope[1] = value2;
      const get_useRef2 = value.useRef;
      const get_apiFor = arg1.apiFor;
      const value3 = get_useRef2(get_apiFor);
      scope[2] = value3;
      const get_useRef3 = value.useRef;
      const get_getReferencedTransferIds = arg1.getReferencedTransferIds;
      const value4 = get_useRef3(get_getReferencedTransferIds);
      scope[3] = value4;
      const get_resume2 = arg1.resume;
      value2.current = get_resume2;
      const get_apiFor2 = arg1.apiFor;
      value3.current = get_apiFor2;
      const get_getReferencedTransferIds2 = arg1.getReferencedTransferIds;
      value4.current = get_getReferencedTransferIds2;
      const get_useRef4 = value.useRef;
      const value5 = get_useRef4(0);
      scope[4] = value5;
      const get_useEffect = value.useEffect;
      const value6 = [];
      value6[0] = get_booted;
      const get_apiFor3 = arg1.apiFor;
      value6[1] = get_apiFor3;
      const get_resume3 = arg1.resume;
      value6[2] = get_resume3;
      const value7 = make27315(scope);
      get_useEffect(value7, value6);
      return void 0;
    }, env);
  }

  // F27315
  function make27315(env) {
    return H.capture(function fn27315() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = r2[0];
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = H.scope(env);
      r0 = false;
      r1[0] = r0;
      r3 = make34218(r1);
      r1[1] = r3;
      r3 = globalThis;
      r4 = H.globalValue("Date");
      r3 = r4.now;
      r4 = Reflect.apply(r3, r4, []);
      r3 = r2[4];
      r2 = r3.current;
      r5 = r4 - r2;
      r2 = env.p;
      r0 = r2[3];
      if (!(r5 < r0)) {
        r3.current = r4;
        r4 = r2[0];
        r3 = r2[1];
        r3 = r3[1];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.listQueuedSessions;
        r5 = Reflect.apply(r3, r0, []);
        r4 = r5.then;
        r3 = make37514(r1);
        r5 = Reflect.apply(r4, r5, [r3]);
        r4 = r5.catch;
        r3 = make37515(r0);
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r3 = r2[0];
      r2 = r2[1];
      r4 = r2[3];
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r4]);
      r5 = r4.onAppResume;
      r4 = make34219(r1);
      r4 = Reflect.apply(r5, r0, [r4]);
      r1[2] = r4;
      r2 = r2[4];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.subscribeNetworkChange;
      r2 = make34220(r1);
      r2 = Reflect.apply(r3, r0, [r2]);
      r1[3] = r2;
      r1 = make34221(r1);
      return r1;
    }, env);
  }

  // F34218 · run
  function make34218(env) {
    return H.capture(function run() {
    }, env);
  }

  // F34219
  function make34219(env) {
    return H.capture(function fn34219() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[1];
      if (!(typeof r2 === "function")) {
        r6 = "Trying to call a non-function";
        r2 = H.invalid(r6);
      }
      r2 = globalThis;
      r3 = H.globalValue("Date");
      r2 = r3.now;
      r4 = Reflect.apply(r2, r3, []);
      r2 = env.p;
      r3 = r2[4];
      r2 = r3.current;
      r5 = r4 - r2;
      r2 = env.p.p;
      r0 = r2[3];
      if (!(r5 < r0)) {
        r3.current = r4;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[1];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.listQueuedSessions;
        r3 = Reflect.apply(r2, r0, []);
        r2 = r3.then;
        r1 = make37514(r1);
        r3 = Reflect.apply(r2, r3, [r1]);
        r2 = r3.catch;
        r1 = make37515(r0);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34220
  function make34220(env) {
    return H.capture(function fn34220(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = "restored";
      r2 = arg1;
      if (!(!(r2 === r3))) {
        r8 = env.p.p;
        r4 = r8[0];
        r3 = r8[1];
        r2 = r3[4];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.isRecentFlapRestore;
        r2 = Reflect.apply(r2, r0, []);
        if (!(r2)) {
          r2 = env;
          r5 = r2[1];
          if (!(typeof r5 === "function")) {
            r9 = "Trying to call a non-function";
            r5 = H.invalid(r9);
          }
          r5 = globalThis;
          r6 = H.globalValue("Date");
          r5 = r6.now;
          r6 = Reflect.apply(r5, r6, []);
          r5 = env.p;
          r5 = r5[4];
          r7 = r5.current;
          r7 = r6 - r7;
          r1 = r8[3];
          if (!(r7 < r1)) {
            r5.current = r6;
            r3 = r3[1];
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.listQueuedSessions;
            r4 = Reflect.apply(r3, r0, []);
            r3 = r4.then;
            r2 = make37514(r2);
            r4 = Reflect.apply(r3, r4, [r2]);
            r3 = r4.catch;
            r2 = make37515(r0);
            r2 = Reflect.apply(r3, r4, [r2]);
          }
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34221
  function make34221(env) {
    return H.capture(function fn34221() {
      env[0] = true;
      const value = env[2];
      value();
      const value2 = env[3];
      value2();
      return void 0;
    }, env);
  }

  // F37514
  function make37514(env) {
    return H.capture(function fn37514(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r5 = void 0;
              r4 = void 0;
              r1 = env;
              r1 = r1[0];
              if (r1) { block = 243; continue; }
              r6 = arg1;
              r2 = r6.flatMap;
              r1 = make38591(r0);
              r14 = Reflect.apply(r2, r6, [r1]);
              r2 = [];
              r13 = 0;
              r15 = r2;
              r7 = H.append(r15, r14, r13);
              r3 = env.p;
              r9 = r3[3];
              r8 = r9.current;
              r1 = null;
              r10 = r8 == r1;
              r1 = void 0;
              if (r10) { block = 78; continue; }
              r1 = Reflect.apply(r8, r9, []);
            case 78:
              handler = -1;
              if (r1) { block = 85; continue; }
              r1 = [];
            case 85:
              handler = -1;
              r15 = r2;
              r14 = r1;
              r13 = r7;
              r1 = H.append(r15, r14, r13);
              r1 = env.p.p;
              r7 = r1[0];
              r1 = r1[1];
              r1 = r1[2];
              r1 = Reflect.apply(r7, r0, [r1]);
              r1 = r1.pruneUploadSources;
              r7 = Reflect.apply(r1, r0, [r2]);
              r2 = r7.catch;
              r1 = make38592(r0);
              r1 = Reflect.apply(r2, r7, [r1]);
              r1 = r6;
              r2 = H.begin(r1);
            case 150:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r0) { block = 241; continue; }
              handler = 234;
              r5 = r6;
              r8 = r3[2];
              r7 = r8.current;
              r6 = r6.deviceId;
              r6 = Reflect.apply(r7, r8, [r6]);
              r4 = r6;
              if (r6) { block = 194; continue; }
              block = 150; continue;
            case 194:
              handler = 234;
              r11 = r3[1];
              r10 = r11.current;
              r6 = r5;
              r15 = r6.sessionId;
              r14 = r4;
              r13 = r6.files;
              r12 = r6.deviceId;
              r16 = r11;
              r6 = Reflect.apply(r10, r16, [r15, r14, r13, r12]);
              block = 150; continue;
            case 234:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 241:
              handler = -1;
              return r0;
            case 243:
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

  // F37515
  function make37515(env) {
    return H.capture(function fn37515() {
      return void 0;
    }, env);
  }

  // F38591
  function make38591(env) {
    return H.capture(function fn38591(arg1) {
      const get_files = arg1.files;
      const get_flatMap = get_files.flatMap;
      const value = make39073(void 0);
      return Reflect.apply(get_flatMap, get_files, [value]);
    }, env);
  }

  // F38592
  function make38592(env) {
    return H.capture(function fn38592() {
      return void 0;
    }, env);
  }

  // F39073
  function make39073(env) {
    return H.capture(function fn39073(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = r1.transferId;
      if (!(r0)) {
        r0 = [];
      } else {
        r2 = r1.transferId;
        r1 = [];
        r1[0] = r2;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  return make2442(void 0);
};
