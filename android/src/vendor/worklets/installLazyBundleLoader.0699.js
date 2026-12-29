// Metro 699 · installLazyBundleLoader
module.exports = function(H) {
  // F700
  function make700(env) {
    return H.capture(function module699(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r3 = H.scope(env);
      r9 = metroRequire;
      r3[0] = r9;
      r4 = exports;
      r6 = dependencies;
      r3[1] = r6;
      r5 = make6493(r3);
      r3[7] = r5;
      r5 = make6494(r3);
      r3[8] = r5;
      r5 = make6495(r3);
      r3[9] = r5;
      r5 = make6496(r3);
      r3[10] = r5;
      r1 = void 0;
      r5 = make6497(r1);
      r3[11] = r5;
      r5 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r8 = "__esModule";
      r7 = {value: true};
      r7 = Reflect.apply(r10, r11, [r4, r8, r7]);
      r7 = make6491(r3);
      r4.installLazyBundleLoader = r7;
      r4.installLazyBundleRegistrar = r1;
      r7 = make6492(r1);
      r4.makeLazyBundleRegistrar = r7;
      r7 = r6[0];
      r8 = Reflect.apply(r9, r1, [r7]);
      r7 = r8.default;
      r6 = r6[1];
      r6 = Reflect.apply(r9, r1, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[2] = r6;
      r6 = "http://localhost:8081/";
      r3[3] = r6;
      r6 = H.globalValue("Map");
      r7 = void 0;
      r15 = r7;
      r6 = Reflect.construct(r6, []);
      r6 = H.isObject(r6) ? r6 : r7;
      r3[4] = r6;
      r5 = H.globalValue("Set");
      r6 = void 0;
      r15 = r6;
      r5 = Reflect.construct(r5, []);
      r5 = H.isObject(r5) ? r5 : r6;
      r3[5] = r5;
      r2 = null;
      r3[6] = r2;
      r6 = [];
      r3 = {code: "(function installLazyBundleRegistrar_Pnpm_lazyBundlesNativeTs1(registrar){if(registrar){globalThis.__workletsLazyBundleRegistrar=registrar;}})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make20529(r1);
      r0 = 8572727082306.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.installLazyBundleRegistrar = r3;
      return r1;
    }, env);
  }

  // F6491 · installLazyBundleLoader
  function make6491(env) {
    return H.capture(function installLazyBundleLoader() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r3 = r5[0];
      r2 = r5[1];
      r2 = r2[2];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.isWorkletRuntime;
      r2 = Reflect.apply(r2, r0, []);
      r3 = globalThis;
      if (!(r2)) {
        r6 = H.globalValue("Error");
        r4 = void 0;
        r10 = "[Worklets] installLazyBundleLoader can be used only on Worklet Runtimes.";
        r11 = r4;
        r2 = Reflect.construct(r6, [r10]);
        r2 = H.isObject(r2) ? r2 : r4;
        throw r2;
      }
      r2 = H.globalValue("globalThis");
      r6 = r2.__METRO_GLOBAL_PREFIX__;
      r1 = null;
      if (!(!(r6 == r1))) {
        r6 = "";
      }
      r4 = H.globalValue("globalThis");
      r2 = H.globalValue("HermesInternal");
      r8 = r2.concat;
      r2 = "__loadBundleAsync";
      r7 = "";
      r8 = Reflect.apply(r8, r7, [r6, r2]);
      r2 = r4[r8];
      if (!(!(r2 === r0))) {
        r2 = H.scope(env);
        r5 = r5[7];
        r4[r8] = r5;
        r3 = H.globalValue("HermesInternal");
        r5 = r3.concat;
        r3 = "__d";
        r3 = Reflect.apply(r5, r7, [r6, r3]);
        r5 = r4[r3];
        r2[0] = r5;
        r2 = make20526(r2);
        r4[r3] = r2;
        return r0;
      }
      return r0;
    }, env);
  }

  // F6492 · makeLazyBundleRegistrar
  function make6492(env) {
    return H.capture(function makeLazyBundleRegistrar() {
      "use strict";
      return void 0;
    }, env);
  }

  // F6493 · loadBundleFromServer
  function make6493(env) {
    return H.capture(function loadBundleFromServer(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = H.scope(env);
      r9 = arg1;
      r4[0] = r9;
      r5 = globalThis;
      r3 = H.globalValue("globalThis");
      r8 = r3._WORKLETS_SOURCE_URL;
      r1 = null;
      r2 = r8 == r1;
      r0 = void 0;
      r7 = void 0;
      if (!(r2)) {
        r6 = r8.match;
        r3 = new RegExp("^https?:\\/\\/.*?\\/", "");
        r3 = Reflect.apply(r6, r8, [r3]);
        r2 = r3 == r1;
        r7 = void 0;
        if (!(r2)) {
          r7 = r3[0];
        }
      }
      r10 = env;
      if (!(!(r7 == r1))) {
        r7 = r10[3];
      }
      r6 = r7.replace;
      r8 = "";
      r3 = new RegExp("\\/+$", "");
      r6 = Reflect.apply(r6, r7, [r3, r8]);
      r3 = "/";
      r6 = r6 + r3;
      r7 = r9.replace;
      r3 = new RegExp("^\\/+", "");
      r3 = Reflect.apply(r7, r9, [r3, r8]);
      r7 = r6 + r3;
      r4[1] = r7;
      r6 = r10[4];
      r3 = r6.get;
      r3 = Reflect.apply(r3, r6, [r7]);
      if (!(r3)) {
        r5 = H.globalValue("fetch");
        r9 = Reflect.apply(r5, r0, [r7]);
        r8 = r9.then;
        r5 = H.scope(r4);
        r5[0] = r0;
        r10 = r10[2];
        r11 = r10.default;
        r10 = make30893(r5);
        r10 = Reflect.apply(r11, r0, [r10]);
        r5[0] = r10;
        r5 = make30894(r5);
        r8 = Reflect.apply(r8, r9, [r5]);
        r5 = r8.catch;
        r4 = make20527(r4);
        r4 = Reflect.apply(r5, r8, [r4]);
        r5 = r6.set;
        r5 = Reflect.apply(r5, r6, [r7, r4]);
        return r4;
      }
      return r3;
    }, env);
  }

  // F6494 · registerLazyBundle
  function make6494(env) {
    return H.capture(function registerLazyBundle(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = globalThis;
      r1 = H.globalValue("globalThis");
      r3 = r1.__workletsLazyBundleRegistrar;
      if (r3) {
        r1 = env;
        r2 = arg1;
        r4 = r1[0];
        r1 = r1[1];
        r1 = r1[4];
        r0 = void 0;
        r1 = Reflect.apply(r4, r0, [r1]);
        r1 = r1.scheduleOnRN;
        r1 = Reflect.apply(r1, r0, [r3, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F6495 · evaluateBundle
  function make6495(env) {
    return H.capture(function evaluateBundle(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = [];
              r2[6] = r0;
              handler = 73;
              r5 = arg1;
              r3 = globalThis;
              r1 = H.globalValue("globalThis");
              r1 = r1.evalWithSourceUrl;
              r4 = H.globalValue("globalThis");
              if (r1) { block = 50; continue; }
              r1 = r4.eval;
              r1 = Reflect.apply(r1, r4, [r5]);
              block = 65; continue;
            case 50:
              handler = 73;
              r3 = arg2;
              r1 = r4.evalWithSourceUrl;
              r1 = Reflect.apply(r1, r4, [r5, r3]);
            case 65:
              handler = -1;
              r1 = null;
              r2[6] = r1;
              return r0;
            case 73:
              handler = -1;
              r0 = caught;
              r1 = null;
              r2[6] = r1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F6496 · markChunkRoot
  function make6496(env) {
    return H.capture(function markChunkRoot(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(null);
      r5 = arg1;
      r6 = arg2;
      r4 = r6.replace;
      r7 = "";
      r2 = new RegExp("\\?.*$", "");
      r6 = Reflect.apply(r4, r6, [r2, r7]);
      r4 = r6.replace;
      r2 = new RegExp("^\\/+", "");
      r6 = Reflect.apply(r4, r6, [r2, r7]);
      r4 = r6.replace;
      r2 = new RegExp("\\.bundle$", "");
      r2 = Reflect.apply(r4, r6, [r2, r7]);
      r3[0] = r2;
      r2 = globalThis;
      r4 = H.globalValue("globalThis");
      r6 = r4.__r;
      r4 = r6.getModules;
      r4 = Reflect.apply(r4, r6, []);
      r3[1] = r4;
      r4 = r5.find;
      r3 = make20528(r3);
      r4 = Reflect.apply(r4, r5, [r3]);
      r1 = void 0;
      if (!(r4 === r1)) {
        r3 = env;
        r5 = r3[5];
        r3 = r5.add;
        r3 = Reflect.apply(r3, r5, [r4]);
        r2 = H.globalValue("globalThis");
        r3 = r2.__r;
        r2 = r3.getModules;
        r3 = Reflect.apply(r2, r3, []);
        r2 = r3.get;
        r3 = Reflect.apply(r2, r3, [r4]);
        r0 = null;
        r0 = r3 == r0;
        r2 = void 0;
        if (!(r0)) {
          r2 = r3.hot;
        }
        if (r2) {
          r0 = true;
          r2._didAccept = r0;
        }
        return r1;
      }
      return r1;
    }, env);
  }

  // F6497 · acceptHotUpdates
  function make6497(env) {
    return H.capture(function acceptHotUpdates(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = globalThis;
      r2 = H.globalValue("globalThis");
      r3 = r2.__r;
      r2 = r3.getModules;
      r4 = Reflect.apply(r2, r3, []);
      r3 = r4.get;
      r2 = arg1;
      r3 = Reflect.apply(r3, r4, [r2]);
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.hot;
      }
      if (r2) {
        r1 = true;
        r2._didAccept = r1;
      }
      return r0;
    }, env);
  }

  // F20526
  function make20526(env) {
    return H.capture(function fn20526(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = arg2;
      r11 = 3;
      r10 = H.rest(arguments, r11);
      r2 = env.p;
      r6 = r2[5];
      r5 = r6.forEach;
      r3 = r2[11];
      r3 = Reflect.apply(r5, r6, [r3]);
      r3 = env;
      r6 = r3[0];
      r5 = r6.call;
      r3 = [];
      r8 = this;
      r3[0] = r8;
      r8 = arg1;
      r3[1] = r8;
      r3[2] = r4;
      r8 = arg3;
      r3[3] = r8;
      r9 = 4;
      r11 = r3;
      r0 = H.append(r11, r10, r9);
      r11 = r5;
      r10 = r3;
      r9 = r6;
      r3 = Reflect.apply(r11, r9, r10);
      r3 = r2[6];
      r1 = null;
      if (!(r3 == r1)) {
        r2 = r3.push;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F20527
  function make20527(env) {
    return H.capture(function fn20527(arg1) {
      "use strict";
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[1];
      Reflect.apply(get_delete, value, [value2]);
      throw arg1;
    }, env);
  }

  // F20528
  function make20528(env) {
    return H.capture(function fn20528(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r5 = r2[1];
      r4 = r5.get;
      r3 = arg1;
      r4 = Reflect.apply(r4, r5, [r3]);
      r0 = null;
      r1 = r4 == r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r4.verboseName;
      }
      r0 = r7 == r0;
      r3 = void 0;
      if (!(r0)) {
        r6 = r7.replace;
        r5 = "";
        r4 = new RegExp("\\.[^/.]+$", "");
        r3 = Reflect.apply(r6, r7, [r4, r5]);
      }
      r2 = r2[0];
      r0 = r3 === r2;
      return r0;
    }, env);
  }

  // F20529 · installLazyBundleRegistrar
  function make20529(env) {
    return H.capture(function installLazyBundleRegistrar(arg1) {
      "use strict";
      var r0, r1, r2;
      r2 = arg1;
      if (r2) {
        r1 = globalThis;
        r1 = H.globalValue("globalThis");
        r1.__workletsLazyBundleRegistrar = r2;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30893
  function make30893(env) {
    return H.capture(function fn30893(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make36064(scope));
    }, env);
  }

  // F30894
  function make30894(env) {
    return H.capture(function fn30894(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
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

  // F36064 · ?anon_0_
  function make36064(env) {
    return H.capture(function fn36064(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 556; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 519; continue; }
              handler = 508;
              r2 = r4;
              r1[5] = r4;
              r5 = r1[4];
              r11 = 0;
              if (r11 === r5) { block = 394; continue; }
              r5 = 1;
              if (r3 === r5) { block = 385; continue; }
              if (r3 === r4) { block = 366; continue; }
              r5 = r1[2];
              r5[1] = r0;
              r5 = r5[0];
              r8 = r5.headers;
              r7 = r8.get;
              r5 = "Content-Type";
              r10 = Reflect.apply(r7, r8, [r5]);
              r8 = null;
              r7 = r10 == r8;
              r5 = void 0;
              if (r7) { block = 134; continue; }
              r9 = r10.includes;
              r7 = "application/json";
              r5 = Reflect.apply(r9, r10, [r7]);
            case 134:
              handler = 508;
              r7 = r1[2];
              if (r5) { block = 225; continue; }
              r5 = r1[3];
              r9 = r5.p.p;
              r12 = r9[8];
              r5 = r5.p;
              r10 = r5[1];
              r10 = Reflect.apply(r12, r11, [r10]);
              r13 = r9[9];
              r12 = r7[1];
              r10 = r5[1];
              r10 = Reflect.apply(r13, r11, [r12, r10]);
              r7[3] = r10;
              r10 = r9[10];
              r9 = r7[3];
              r5 = r5[0];
              r5 = Reflect.apply(r10, r11, [r9, r5]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 225:
              handler = 508;
              r5 = globalThis;
              r10 = H.globalValue("JSON");
              r9 = r10.parse;
              r7 = r7[1];
              r7 = Reflect.apply(r9, r10, [r7]);
              r7 = r7.message;
              r1[1] = r7;
              if (!(r7 == r8)) { block = 270; continue; }
              r7 = "unknown error";
              r1[1] = r7;
            case 270:
              handler = 508;
              r7 = r1[2];
              r9 = r1[3];
              r8 = r1[1];
              r7[2] = r8;
              r8 = H.globalValue("Error");
              r9 = r9.p;
              r18 = r9[1];
              r9 = H.globalValue("globalThis");
              r16 = r9.__RUNTIME_NAME;
              r14 = r7[2];
              r5 = H.globalValue("HermesInternal");
              r10 = r5.concat;
              r15 = " Runtime: ";
              r17 = "\" on the ";
              r19 = "[Worklets] Could not load the bundle \"";
              r18 = Reflect.apply(r10, r19, [r18, r17, r16, r15, r14]);
              r7 = void 0;
              r19 = r7;
              r5 = Reflect.construct(r8, [r18]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 366:
              handler = 508;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 385:
              handler = 508;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 394:
              handler = 508;
              r5 = 1;
              if (r3 === r5) { block = 499; continue; }
              if (r3 === r4) { block = 480; continue; }
              r7 = env.p;
              r1[3] = r7;
              r9 = H.scope(null);
              r1[2] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r7 = void 0;
              r9[1] = r7;
              r9[2] = r7;
              r9[3] = r7;
              r7 = r8.text;
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 480:
              handler = 508;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 499:
              handler = 508;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 508:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 519:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 554; continue; }
              if (r3 === r4) { block = 542; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 542:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 554:
              handler = -1;
              throw r0;
            case 556:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make700(void 0);
};
