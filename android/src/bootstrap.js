// Metro loader, console and global error handling
module.exports = function(H) {
  // F0 · global
  function make0(env) {
    return H.capture(function global() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            H.declare("__BUNDLE_START_TIME__");
            H.declare("__DEV__");
            H.declare("process");
            H.declare("__METRO_GLOBAL_PREFIX__");
            r5 = globalThis;
            r6 = H.globalValue("globalThis");
            r6 = r6.nativePerformanceNow;
            if (r6) { block = 54; continue; }
            r7 = H.globalValue("Date");
            r6 = r7.now;
            r6 = Reflect.apply(r6, r7, []);
            block = 66; continue;
          case 54:
            r7 = H.globalValue("nativePerformanceNow");
            r3 = void 0;
            r6 = Reflect.apply(r7, r3, []);
          case 66:
            r5.__BUNDLE_START_TIME__ = r6;
            r4 = false;
            r5.__DEV__ = r4;
            r6 = H.globalValue("globalThis");
            r6 = r6.process;
            if (r6) { block = 97; continue; }
            r6 = {};
          case 97:
            r5.process = r6;
            r16 = "";
            r5.__METRO_GLOBAL_PREFIX__ = r16;
            r7 = r5.process;
            r6 = r5.process;
            r6 = r6.env;
            if (r6) { block = 136; continue; }
            r6 = {};
          case 136:
            r7.env = r6;
            r6 = r5.process;
            r7 = r6.env;
            r6 = r5.process;
            r6 = r6.env;
            r6 = r6.NODE_ENV;
            if (r6) { block = 179; continue; }
            r6 = "production";
          case 179:
            r8 = H.thisArg(this);
            r7.NODE_ENV = r6;
            r6 = r5.globalThis;
            if (!(typeof r6 === "undefined")) { block = 247; continue; }
            r6 = r5.global;
            if (!(typeof r6 === "undefined")) { block = 239; continue; }
            r6 = r5.window;
            r14 = r8;
            if (typeof r6 === "undefined") { block = 237; continue; }
            r14 = H.globalValue("window");
          case 237:
            block = 245; continue;
          case 239:
            r14 = H.globalValue("global");
          case 245:
            block = 253; continue;
          case 247:
            r14 = H.globalValue("globalThis");
          case 253:
            r7 = H.scope(env);
            r7[0] = r14;
            r9 = make3031(r7);
            r7[4] = r9;
            r11 = make3032(r7);
            r7[5] = r11;
            r10 = make3033(r7);
            r7[6] = r10;
            r6 = make3034(r7);
            r7[8] = r6;
            r6 = make3035(r7);
            r7[11] = r6;
            r12 = make3038(r7);
            r7[14] = r12;
            r3 = void 0;
            r12 = make3039(r3);
            r7[15] = r12;
            r15 = r5.__METRO_GLOBAL_PREFIX__;
            r12 = H.globalValue("HermesInternal");
            r13 = r12.concat;
            r12 = "__r";
            r12 = Reflect.apply(r13, r16, [r15, r12]);
            r14[r12] = r9;
            r12 = H.globalValue("HermesInternal");
            r13 = r12.concat;
            r12 = "__d";
            r13 = Reflect.apply(r13, r16, [r15, r12]);
            r12 = make3030(r7);
            r14[r13] = r12;
            r12 = H.globalValue("HermesInternal");
            r13 = r12.concat;
            r12 = "__c";
            r13 = Reflect.apply(r13, r16, [r15, r12]);
            r12 = make3029(r7);
            r14[r13] = r12;
            r12 = H.globalValue("HermesInternal");
            r13 = r12.concat;
            r12 = "__registerSegment";
            r13 = Reflect.apply(r13, r16, [r15, r12]);
            r12 = make3037(r7);
            r14[r13] = r12;
            r12 = H.globalValue("Map");
            r13 = void 0;
            r21 = r13;
            r12 = Reflect.construct(r12, []);
            r12 = H.isObject(r12) ? r12 : r13;
            r7[1] = r12;
            r12 = {};
            r7[2] = r12;
            r12 = {};
            r12 = r12.hasOwnProperty;
            r7[3] = r12;
            r9.importDefault = r11;
            r9.importAll = r10;
            r10 = make3040(r3);
            r9.context = r10;
            r10 = make3041(r3);
            r9.resolveWeak = r10;
            r7[7] = r4;
            r1 = 16;
            r7[9] = r1;
            r2 = 65535;
            r7[10] = r2;
            r9.unpackModuleId = r6;
            r6 = make3036(r7);
            r9.packModuleId = r6;
            r6 = [];
            r7[12] = r6;
            r6 = H.globalValue("Map");
            r9 = void 0;
            r21 = r9;
            r6 = Reflect.construct(r6, []);
            r6 = H.isObject(r6) ? r6 : r9;
            r7[13] = r6;
            r6 = r5.globalThis;
            if (!(typeof r6 === "undefined")) { block = 654; continue; }
            r6 = r5.global;
            if (!(typeof r6 === "undefined")) { block = 646; continue; }
            r6 = r5.window;
            r7 = r8;
            if (typeof r6 === "undefined") { block = 644; continue; }
            r7 = H.globalValue("window");
          case 644:
            block = 652; continue;
          case 646:
            r7 = H.globalValue("global");
          case 652:
            block = 660; continue;
          case 654:
            r7 = H.globalValue("globalThis");
          case 660:
            r6 = H.scope(env);
            r6[0] = r7;
            r11 = make3047(r3);
            r10 = make3048(r3);
            r9 = H.scope(env);
            r12 = make19233(r3);
            r9[0] = r12;
            r12 = make19234(r9);
            r9[1] = r12;
            r12 = make19235(r9);
            r9[2] = r12;
            r9 = make19232(r9);
            r6[1] = r9;
            r9 = "(index)";
            r6[2] = r9;
            r15 = {trace: 0, info: 1, warn: 2, error: 3};
            r6[3] = r15;
            r9 = "│";
            r6[4] = r9;
            r9 = "┐";
            r6[5] = r9;
            r9 = "┘";
            r6[6] = r9;
            r9 = [];
            r6[7] = r9;
            r9 = r7.nativeLoggingHook;
            r16 = r7.console;
            if (r9) { block = 958; continue; }
            if (r16) { block = 1329; continue; }
            r12 = r7.print;
            if (r12) { block = 802; continue; }
            r12 = r11;
          case 802:
            r6[10] = r12;
            r9 = {debug: null, error: null, info: null, log: null, trace: null, warn: null, assert: null, clear: null, count: null, countReset: null, dir: null, dirxml: null, group: null, groupCollapsed: null, groupEnd: null, profile: null, profileEnd: null, table: null, time: null, timeEnd: null, timeStamp: null, createTask: null};
            r9.debug = r12;
            r9.error = r12;
            r9.info = r12;
            r9.log = r12;
            r9.trace = r12;
            r9.warn = r12;
            r12 = make3051(r6);
            r9.assert = r12;
            r9.clear = r11;
            r9.count = r11;
            r9.countReset = r11;
            r9.dir = r11;
            r9.dirxml = r11;
            r9.group = r11;
            r9.groupCollapsed = r11;
            r9.groupEnd = r11;
            r9.profile = r11;
            r9.profileEnd = r11;
            r9.table = r11;
            r9.time = r11;
            r9.timeEnd = r11;
            r9.timeStamp = r11;
            r9.createTask = r10;
            r7.console = r9;
            r17 = H.globalValue("Object");
            r14 = r17.defineProperty;
            r13 = H.globalValue("console");
            r12 = "_isPolyfilled";
            r9 = {value: true, enumerable: false};
            r9 = Reflect.apply(r14, r17, [r13, r12, r9]);
            block = 1329; continue;
          case 958:
            r9 = {time: null, timeEnd: null, timeStamp: null, count: null, countReset: null, createTask: null};
            r9.time = r11;
            r9.timeEnd = r11;
            r9.timeStamp = r11;
            r9.count = r11;
            r9.countReset = r11;
            r9.createTask = r10;
            r4 = null;
            if (!(r16 == r4)) { block = 1000; continue; }
            r16 = {};
          case 1000:
            r14 = make3042(r6);
            r13 = make3043(r6);
            r11 = make3044(r6);
            r12 = make3045(r6);
            r10 = make3046(r6);
            r20 = r9;
            r19 = r16;
            r16 = H.spread(r20, r19);
            r17 = r15.error;
            r16 = H.scope(r6);
            r16[0] = r17;
            r16 = make19225(r16);
            H.own(r9, "error", r16);
            r17 = r15.info;
            r16 = H.scope(r6);
            r16[0] = r17;
            r16 = make19225(r16);
            H.own(r9, "info", r16);
            r17 = r15.info;
            r16 = H.scope(r6);
            r16[0] = r17;
            r16 = make19225(r16);
            H.own(r9, "log", r16);
            r17 = r15.warn;
            r16 = H.scope(r6);
            r16[0] = r17;
            r16 = make19225(r16);
            H.own(r9, "warn", r16);
            r17 = r15.trace;
            r16 = H.scope(r6);
            r16[0] = r17;
            r16 = make19225(r16);
            H.own(r9, "trace", r16);
            r16 = r15.trace;
            r15 = H.scope(r6);
            r15[0] = r16;
            r15 = make19225(r15);
            H.own(r9, "debug", r15);
            H.own(r9, "table", r14);
            H.own(r9, "group", r13);
            H.own(r9, "groupEnd", r12);
            H.own(r9, "groupCollapsed", r11);
            H.own(r9, "assert", r10);
            r7.console = r9;
            r7 = r7.RN$useAlwaysAvailableJSErrorHandling;
            r4 = true;
            if (!(r7 === r4)) { block = 1291; continue; }
            r7 = make3049(r6);
            r6[8] = r7;
            r7 = H.globalValue("console");
            r7 = r7.error;
            r6[9] = r7;
            r7 = H.globalValue("console");
            r6 = make3050(r6);
            r7.error = r6;
          case 1291:
            r11 = H.globalValue("Object");
            r10 = r11.defineProperty;
            r9 = H.globalValue("console");
            r7 = "_isPolyfilled";
            r6 = {value: true, enumerable: false};
            r6 = Reflect.apply(r10, r11, [r9, r7, r6]);
          case 1329:
            r6 = r5.globalThis;
            if (!(typeof r6 === "undefined")) { block = 1386; continue; }
            r6 = r5.global;
            if (!(typeof r6 === "undefined")) { block = 1378; continue; }
            r6 = r5.window;
            if (typeof r6 === "undefined") { block = 1376; continue; }
            r8 = H.globalValue("window");
          case 1376:
            block = 1384; continue;
          case 1378:
            r8 = H.globalValue("global");
          case 1384:
            block = 1392; continue;
          case 1386:
            r8 = H.globalValue("globalThis");
          case 1392:
            r9 = H.scope(env);
            r2 = 0;
            r9[0] = r2;
            r6 = r8.RN$useAlwaysAvailableJSErrorHandling;
            r4 = true;
            if (r6 === r4) { block = 1420; continue; }
            r7 = make3052(r3);
            block = 1426; continue;
          case 1420:
            r7 = r8.RN$handleException;
          case 1426:
            r6 = H.scope(env);
            r9[1] = r7;
            r7 = {setGlobalHandler: null, getGlobalHandler: null, reportError: null, reportFatalError: null, applyWithGuard: null, applyWithGuardIfNeeded: null, inGuard: null, guard: null};
            r10 = make3053(r9);
            r7.setGlobalHandler = r10;
            r10 = make3054(r9);
            r7.getGlobalHandler = r10;
            r10 = make3055(r9);
            r7.reportError = r10;
            r10 = make3056(r9);
            r7.reportFatalError = r10;
            r10 = make3057(r9);
            r7.applyWithGuard = r10;
            r10 = make3058(r9);
            r7.applyWithGuardIfNeeded = r10;
            r10 = make3059(r9);
            r7.inGuard = r10;
            r10 = make3060(r9);
            r7.guard = r10;
            r9[2] = r7;
            r8.ErrorUtils = r7;
            return;
        }
      }
    }, env);
  }

  // F3029 · clear
  function make3029(env) {
    return H.capture(function clear() {
      "use strict";
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      const value2 = H.isObject(value) ? value : void 0;
      env[1] = value2;
      return value2;
    }, env);
  }

  // F3030 · define
  function make3030(env) {
    return H.capture(function define(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r4 = arg2;
      r3 = r1[1];
      r2 = r3.has;
      r2 = Reflect.apply(r2, r3, [r4]);
      if (!(r2)) {
        r2 = arg1;
        r5 = arg3;
        r3 = {dependencyMap: null, factory: null, hasError: false, importedAll: null, importedDefault: null, isInitialized: false, publicModule: null};
        r3.dependencyMap = r5;
        r3.factory = r2;
        r2 = r1[2];
        r3.importedAll = r2;
        r3.importedDefault = r2;
        r2 = {exports: null};
        r5 = {};
        r2.exports = r5;
        r3.publicModule = r2;
        r2 = r1[1];
        r1 = r2.set;
        r1 = Reflect.apply(r1, r2, [r4, r3]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3031 · metroRequire
  function make3031(env) {
    return H.capture(function metroRequire(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r1 = null;
            if (r4 === r1) { block = 66; continue; }
            r2 = env;
            r5 = r2[1];
            r3 = r5.get;
            r3 = Reflect.apply(r3, r5, [r4]);
            if (!r3) { block = 38; continue; }
            r5 = r3.isInitialized;
            if (r5) { block = 52; continue; }
          case 38:
            r2 = r2[8];
            r0 = 0;
            r2 = Reflect.apply(r2, r0, [r4, r3]);
            block = 64; continue;
          case 52:
            r3 = r3.publicModule;
            r2 = r3.exports;
          case 64:
            return r2;
          case 66:
            r2 = globalThis;
            r4 = H.globalValue("Error");
            r3 = void 0;
            r7 = "Cannot find module";
            r8 = r3;
            r2 = Reflect.construct(r4, [r7]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
        }
      }
    }, env);
  }

  // F3032 · metroImportDefault
  function make3032(env) {
    return H.capture(function metroImportDefault(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = arg1;
            r3 = r4[1];
            r2 = r3.get;
            r2 = Reflect.apply(r2, r3, [r6]);
            if (!r2) { block = 40; continue; }
            r5 = r2.importedDefault;
            r3 = r4[2];
            if (!(r5 === r3)) { block = 174; continue; }
          case 40:
            r1 = null;
            if (r6 === r1) { block = 143; continue; }
            r5 = r4[1];
            r3 = r5.get;
            r3 = Reflect.apply(r3, r5, [r6]);
            if (!r3) { block = 72; continue; }
            r5 = r3.isInitialized;
            if (r5) { block = 86; continue; }
          case 72:
            r5 = r4[8];
            r0 = 0;
            r5 = Reflect.apply(r5, r0, [r6, r3]);
            block = 98; continue;
          case 86:
            r3 = r3.publicModule;
            r5 = r3.exports;
          case 98:
            r3 = r5;
            if (!r5) { block = 121; continue; }
            r7 = r5.__esModule;
            r3 = r5;
            if (!r7) { block = 121; continue; }
            r3 = r5.default;
          case 121:
            r5 = r4[1];
            r4 = r5.get;
            r4 = Reflect.apply(r4, r5, [r6]);
            r4.importedDefault = r3;
            return r3;
          case 143:
            r3 = globalThis;
            r5 = H.globalValue("Error");
            r4 = void 0;
            r9 = "Cannot find module";
            r10 = r4;
            r3 = Reflect.construct(r5, [r9]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
          case 174:
            r2 = r2.importedDefault;
            return r2;
        }
      }
    }, env);
  }

  // F3033 · metroImportAll
  function make3033(env) {
    return H.capture(function metroImportAll(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r7 = arg1;
            r4 = r5[1];
            r3 = r4.get;
            r3 = Reflect.apply(r3, r4, [r7]);
            if (!r3) { block = 40; continue; }
            r6 = r3.importedAll;
            r4 = r5[2];
            if (!(r6 === r4)) { block = 245; continue; }
          case 40:
            r2 = null;
            if (r7 === r2) { block = 214; continue; }
            r6 = r5[1];
            r4 = r6.get;
            r4 = Reflect.apply(r4, r6, [r7]);
            if (!r4) { block = 75; continue; }
            r6 = r4.isInitialized;
            if (r6) { block = 89; continue; }
          case 75:
            r6 = r5[8];
            r0 = 0;
            r8 = Reflect.apply(r6, r0, [r7, r4]);
            block = 101; continue;
          case 89:
            r4 = r4.publicModule;
            r8 = r4.exports;
          case 101:
            if (!r8) { block = 116; continue; }
            r6 = r8.__esModule;
            r4 = r8;
            if (r6) { block = 192; continue; }
          case 116:
            r6 = {};
            if (!r8) { block = 183; continue; }
            r10 = r8;
            r11 = H.keys(r10); r1 = 0; r0 = r11 && r11.length;
            if (r11 === void 0) { block = 183; continue; }
          case 132:
            r9 = r11[r1++];
            if (r9 === void 0) { block = 183; continue; }
            r13 = r9;
            r14 = r5[3];
            r12 = r14.call;
            if (r12 === Function.prototype.call) { block = 165; continue; }
            r12 = Reflect.apply(r12, r14, [r8, r13]);
            block = 170; continue;
          case 165:
            r12 = Reflect.apply(r14, r8, [r13]);
          case 170:
            if (!r12) { block = 132; continue; }
            r12 = r8[r13];
            r6[r13] = r12;
            block = 132; continue;
          case 183:
            r6.default = r8;
            r4 = r6;
          case 192:
            r6 = r5[1];
            r5 = r6.get;
            r5 = Reflect.apply(r5, r6, [r7]);
            r5.importedAll = r4;
            return r4;
          case 214:
            r4 = globalThis;
            r6 = H.globalValue("Error");
            r5 = void 0;
            r16 = "Cannot find module";
            r17 = r5;
            r4 = Reflect.construct(r6, [r16]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          case 245:
            r3 = r3.importedAll;
            return r3;
        }
      }
    }, env);
  }

  // F3034 · guardedLoadModule
  function make3034(env) {
    return H.capture(function guardedLoadModule(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = arg1;
              r2 = arg2;
              r1 = void 0;
              r4 = r0[7];
              if (r4) { block = 78; continue; }
              r4 = r0[0];
              r5 = r4.ErrorUtils;
              if (!r5) { block = 78; continue; }
              r5 = true;
              r0[7] = r5;
              handler = 51;
              r6 = r0[14];
              r5 = 0;
              r1 = Reflect.apply(r6, r5, [r3, r2]);
              block = 70; continue;
            case 51:
              handler = -1;
              r6 = caught;
              r5 = r4.ErrorUtils;
              r4 = r5.reportFatalError;
              r4 = Reflect.apply(r4, r5, [r6]);
            case 70:
              handler = -1;
              r4 = false;
              r0[7] = r4;
              return r1;
            case 78:
              handler = -1;
              r1 = r0[14];
              r0 = 0;
              r0 = Reflect.apply(r1, r0, [r3, r2]);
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

  // F3035 · unpackModuleId
  function make3035(env) {
    return H.capture(function unpackModuleId(arg1) {
      "use strict";
      const value = env[9];
      const value2 = arg1 >>> value;
      const value3 = env[10];
      const value4 = arg1 & value3;
      const value5 = {segmentId: null, localId: null};
      value5.segmentId = value2;
      value5.localId = value4;
      return value5;
    }, env);
  }

  // F3036 · packModuleId
  function make3036(env) {
    return H.capture(function packModuleId(arg1) {
      "use strict";
      const get_segmentId = arg1.segmentId;
      const value = env[9];
      const value2 = get_segmentId << value;
      const get_localId = arg1.localId;
      return value2 + get_localId;
    }, env);
  }

  // F3037 · registerSegment
  function make3037(env) {
    return H.capture(function registerSegment(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = H.scope(env);
      r5 = arg1;
      r1[0] = r5;
      r3 = arg3;
      r2 = env;
      r4 = r2[12];
      r2 = arg2;
      r4[r5] = r2;
      if (r3) {
        r2 = r3.forEach;
        r1 = make19224(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3038 · loadModuleImplementation
  function make3038(env) {
    return H.capture(function loadModuleImplementation(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r4 = arg1;
              r6 = arg2;
              r1 = r6;
              if (r1) { block = 97; continue; }
              r7 = r3[12];
              r0 = r7.length;
              r8 = 0;
              r1 = r6;
              if (!(r0 > r8)) { block = 97; continue; }
              r5 = r3[13];
              r0 = r5.get;
              r2 = Reflect.apply(r0, r5, [r4]);
              r0 = null;
              if (!(r2 == r0)) { block = 55; continue; }
              r2 = 0;
            case 55:
              handler = -1;
              r2 = r7[r2];
              r1 = r6;
              if (r2 == r0) { block = 97; continue; }
              r0 = void 0;
              r0 = Reflect.apply(r2, r0, [r4]);
              r2 = r3[1];
              r0 = r2.get;
              r1 = Reflect.apply(r0, r2, [r4]);
              r2 = r5.delete;
              r2 = Reflect.apply(r2, r5, [r4]);
            case 97:
              handler = -1;
              r10 = r3[0];
              r6 = r10.nativeRequire;
              r0 = r1;
              if (r1) { block = 164; continue; }
              r0 = r1;
              if (!r6) { block = 164; continue; }
              r1 = r3[11];
              r5 = void 0;
              r1 = Reflect.apply(r1, r5, [r4]);
              r2 = r1.segmentId;
              r1 = r1.localId;
              r1 = Reflect.apply(r6, r5, [r1, r2]);
              r2 = r3[1];
              r1 = r2.get;
              r0 = Reflect.apply(r1, r2, [r4]);
            case 164:
              handler = -1;
              if (r0) { block = 180; continue; }
              r2 = r3[15];
              r1 = 0;
              r1 = Reflect.apply(r2, r1, [r4]);
              throw r1;
            case 180:
              handler = -1;
              r1 = r0.hasError;
              if (r1) { block = 321; continue; }
              r2 = true;
              r0.isInitialized = r2;
              r9 = r0.factory;
              r8 = r0.dependencyMap;
              handler = 279;
              r1 = r0.publicModule;
              r1.id = r4;
              r16 = r3[4];
              r15 = r3[5];
              r14 = r3[6];
              r12 = r1.exports;
              r3 = void 0;
              r18 = void 0;
              r17 = r10;
              r13 = r1;
              r11 = r8;
              r4 = Reflect.apply(r9, r18, [r17, r16, r15, r14, r13, r12, r11]);
              r0.factory = r3;
              r0.dependencyMap = r3;
              r1 = r1.exports;
              handler = -1;
              return r1;
            case 279:
              handler = 317;
              r1 = caught;
              r0.hasError = r2;
              r0.error = r1;
              r2 = false;
              r0.isInitialized = r2;
              r3 = r0.publicModule;
              r2 = void 0;
              r3.exports = r2;
              throw r1;
            case 317:
              handler = -1;
              r1 = caught;
              throw r1;
            case 321:
              handler = -1;
              r0 = r0.error;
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

  // F3039 · unknownModuleError
  function make3039(env) {
    return H.capture(function unknownModuleError(arg1) {
      "use strict";
      const value = "Requiring unknown module \"" + arg1;
      const global_Error = H.globalValue("Error");
      const value2 = value + "\".";
      return global_Error(value2);
    }, env);
  }

  // F3040 · fallbackRequireContext
  function make3040(env) {
    return H.capture(function fallbackRequireContext() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["The experimental Metro feature `require.context` is not enabled in your project."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F3041 · fallbackRequireResolveWeak
  function make3041(env) {
    return H.capture(function fallbackRequireResolveWeak() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["require.resolveWeak cannot be called dynamically."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F3042 · consoleTablePolyfill
  function make3042(env) {
    return H.capture(function consoleTablePolyfill(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r12 = H.scope(env);
            r8 = arg1;
            r5 = globalThis;
            r7 = H.globalValue("Array");
            r6 = r7.isArray;
            r6 = Reflect.apply(r6, r7, [r8]);
            if (r6) { block = 125; continue; }
            r10 = [];
            r12[0] = r10;
            r7 = r8;
            r11 = r10;
            r9 = H.keys(r7); r0 = 0; r1 = r9 && r9.length;
            if (r9 === void 0) { block = 147; continue; }
          case 52:
            r11 = r10;
            r6 = r9[r0++];
            if (r6 === void 0) { block = 147; continue; }
            r13 = r6;
            r14 = r8.hasOwnProperty;
            r14 = Reflect.apply(r14, r8, [r13]);
            if (!r14) { block = 52; continue; }
            r14 = {};
            r15 = r4[2];
            r14[r15] = r13;
            r16 = H.globalValue("Object");
            r15 = r16.assign;
            r13 = r8[r13];
            r13 = Reflect.apply(r15, r16, [r14, r13]);
            r13 = r10.push;
            r13 = Reflect.apply(r13, r10, [r14]);
            block = 52; continue;
          case 125:
            r7 = r8.map;
            r6 = make19227(r4);
            r6 = Reflect.apply(r7, r8, [r6]);
            r12[0] = r6;
            r11 = r6;
          case 147:
            r6 = r11.length;
            r0 = 0;
            if (r6 === r0) { block = 530; continue; }
            r7 = arg2;
            r8 = H.globalValue("Array");
            r6 = r8.isArray;
            r6 = Reflect.apply(r6, r8, [r7]);
            if (r6) { block = 241; continue; }
            r8 = H.globalValue("Array");
            r6 = r8.from;
            r10 = r11.reduce;
            r5 = H.globalValue("Set");
            r9 = void 0;
            r19 = r9;
            r5 = Reflect.construct(r5, []);
            r9 = H.isObject(r5) ? r5 : r9;
            r3 = void 0;
            r5 = make19228(r3);
            r5 = Reflect.apply(r10, r11, [r5, r9]);
            r13 = Reflect.apply(r6, r8, [r5]);
            block = 263; continue;
          case 241:
            r5 = r4[2];
            r6 = [];
            r6[0] = r5;
            r5 = r6.concat;
            r13 = Reflect.apply(r5, r6, [r7]);
          case 263:
            r10 = [];
            r12[1] = r10;
            r7 = [];
            r12[2] = r7;
            r6 = r13.forEach;
            r5 = make19229(r12);
            r5 = Reflect.apply(r6, r13, [r5]);
            r6 = r7.map;
            r5 = make19230(r4);
            r7 = Reflect.apply(r6, r7, [r5]);
            r6 = r7.map;
            r5 = make30422(r12);
            r6 = Reflect.apply(r6, r7, [r5]);
            r5 = r6.join;
            r8 = " | ";
            r5 = Reflect.apply(r5, r6, [r8]);
            r7 = "| ";
            r5 = r7 + r5;
            r9 = r13.map;
            r6 = make30422(r12);
            r9 = Reflect.apply(r9, r13, [r6]);
            r6 = r9.join;
            r6 = Reflect.apply(r6, r9, [r8]);
            r13 = r7 + r6;
            r9 = [];
            r6 = " |";
            r13 = r13 + r6;
            r9[0] = r13;
            r5 = r5 + r6;
            r9[1] = r5;
            r5 = r11.length;
            r3 = r0 < r5;
            r1 = 1;
            r0 = 0;
            if (!r3) { block = 482; continue; }
          case 422:
            r13 = r9.push;
            r15 = r10[r0];
            r14 = r15.map;
            r5 = make30422(r12);
            r14 = Reflect.apply(r14, r15, [r5]);
            r5 = r14.join;
            r5 = Reflect.apply(r5, r14, [r8]);
            r5 = r7 + r5;
            r5 = r5 + r6;
            r5 = Reflect.apply(r13, r9, [r5]);
            r0 = r0 + r1;
            r5 = r11.length;
            if (r0 < r5) { block = 422; continue; }
          case 482:
            r8 = r4[0];
            r7 = r8.nativeLoggingHook;
            r5 = r9.join;
            r6 = "\n";
            r5 = Reflect.apply(r5, r9, [r6]);
            r6 = r6 + r5;
            r5 = r4[3];
            r5 = r5.info;
            r5 = Reflect.apply(r7, r8, [r6, r5]);
            r3 = void 0;
            return r3;
          case 530:
            r7 = r4[0];
            r6 = r7.nativeLoggingHook;
            r4 = r4[3];
            r5 = r4.info;
            r4 = "";
            r4 = Reflect.apply(r6, r7, [r4, r5]);
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F3043 · consoleGroupPolyfill
  function make3043(env) {
    return H.capture(function consoleGroupPolyfill(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r4 = arg1;
      r6 = r1[0];
      r5 = r6.nativeLoggingHook;
      r8 = r1[5];
      r3 = r1[7];
      r7 = r3.join;
      r2 = "";
      r7 = Reflect.apply(r7, r3, [r2]);
      r7 = r7 + r8;
      if (!(r4)) {
        r4 = r2;
      }
      r2 = " ";
      r2 = r7 + r2;
      r4 = r2 + r4;
      r2 = r1[3];
      r2 = r2.info;
      r2 = Reflect.apply(r5, r6, [r4, r2]);
      r2 = r3.push;
      r1 = r1[4];
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3044 · consoleGroupCollapsedPolyfill
  function make3044(env) {
    return H.capture(function consoleGroupCollapsedPolyfill(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r4 = arg1;
      r6 = r1[0];
      r5 = r6.nativeLoggingHook;
      r8 = r1[6];
      r3 = r1[7];
      r7 = r3.join;
      r2 = "";
      r7 = Reflect.apply(r7, r3, [r2]);
      r7 = r7 + r8;
      if (!(r4)) {
        r4 = r2;
      }
      r2 = " ";
      r2 = r7 + r2;
      r4 = r2 + r4;
      r2 = r1[3];
      r2 = r2.info;
      r2 = Reflect.apply(r5, r6, [r4, r2]);
      r2 = r3.push;
      r1 = r1[4];
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3045 · consoleGroupEndPolyfill
  function make3045(env) {
    return H.capture(function consoleGroupEndPolyfill() {
      const value = env[7];
      const get_pop = value.pop;
      Reflect.apply(get_pop, value, []);
      const value2 = env[0];
      const get_nativeLoggingHook = value2.nativeLoggingHook;
      const value3 = env[6];
      const get_join = value.join;
      const value4 = Reflect.apply(get_join, value, [""]);
      const value5 = value4 + value3;
      const value6 = env[3];
      const get_info = value6.info;
      const value7 = value5 + " ";
      Reflect.apply(get_nativeLoggingHook, value2, [value7, get_info]);
      return void 0;
    }, env);
  }

  // F3046 · consoleAssertPolyfill
  function make3046(env) {
    return H.capture(function consoleAssertPolyfill(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      if (!(r1)) {
        r1 = env;
        r5 = arg2;
        r4 = r1[0];
        r3 = r4.nativeLoggingHook;
        r2 = "Assertion failed: ";
        r2 = r2 + r5;
        r1 = r1[3];
        r1 = r1.error;
        r1 = Reflect.apply(r3, r4, [r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3047 · stub
  function make3047(env) {
    return H.capture(function stub() {
      return void 0;
    }, env);
  }

  // F3048 · consoleCreateTaskStub
  function make3048(env) {
    return H.capture(function consoleCreateTaskStub() {
      const value = {run: null};
      value.run = make19231(void 0);
      return value;
    }, env);
  }

  // F3049 · stringifySafe
  function make3049(env) {
    return H.capture(function stringifySafe(arg1) {
    }, env);
  }

  // F3050
  function make3050(env) {
    return H.capture(function fn3050() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r15 = 0;
            r10 = H.rest(arguments, r15);
            r7 = r8[9];
            r6 = r7.apply;
            r5 = H.thisArg(this);
            r5 = Reflect.apply(r6, r7, [r5, r10]);
            r5 = globalThis;
            r6 = H.globalValue("console");
            r6 = r6.reportErrorsAsExceptions;
            r3 = false;
            if (r6 === r3) { block = 220; continue; }
            r7 = r8[0];
            r9 = r7.RN$inExceptionHandler;
            r1 = null;
            r4 = r9 == r1;
            r2 = void 0;
            r6 = void 0;
            if (r4) { block = 76; continue; }
            r6 = Reflect.apply(r9, r7, []);
          case 76:
            if (r6) { block = 218; continue; }
            r12 = r10[0];
            r1 = r12 == r1;
            r9 = void 0;
            if (r1) { block = 101; continue; }
            r9 = r12.stack;
          case 101:
            r6 = r12;
            if (r9) { block = 203; continue; }
            if (!(typeof r12 === "string")) { block = 134; continue; }
            r11 = r12.startsWith;
            r9 = "Warning: ";
            r9 = Reflect.apply(r11, r12, [r9]);
            if (r9) { block = 201; continue; }
          case 134:
            r9 = r10.map;
            r8 = make19236(r8);
            r10 = Reflect.apply(r9, r10, [r8]);
            r9 = r10.join;
            r8 = " ";
            r15 = Reflect.apply(r9, r10, [r8]);
            r5 = H.globalValue("Error");
            r8 = void 0;
            r16 = r8;
            r5 = Reflect.construct(r5, [r15]);
            r5 = H.isObject(r5) ? r5 : r8;
            r8 = "console.error";
            r5.name = r8;
            r6 = r5;
            block = 203; continue;
          case 201:
            return r2;
          case 203:
            r5 = r7.RN$handleException;
            r5 = Reflect.apply(r5, r7, [r6, r3, r3]);
            return r2;
          case 218:
            return r2;
          case 220:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F3051 · assert
  function make3051(env) {
    return H.capture(function assert(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      if (!(r1)) {
        r1 = env;
        r3 = arg2;
        r2 = r1[10];
        r1 = "Assertion failed: ";
        r1 = r1 + r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3052
  function make3052(env) {
    return H.capture(function fn3052(arg1, arg2) {
      throw arg1;
    }, env);
  }

  // F3053 · setGlobalHandler
  function make3053(env) {
    return H.capture(function setGlobalHandler(arg1) {
      env[1] = arg1;
      return void 0;
    }, env);
  }

  // F3054 · getGlobalHandler
  function make3054(env) {
    return H.capture(function getGlobalHandler() {
      return env[1];
    }, env);
  }

  // F3055 · reportError
  function make3055(env) {
    return H.capture(function reportError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[1];
      if (r3) {
        r2 = arg1;
        r1 = false;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3056 · reportFatalError
  function make3056(env) {
    return H.capture(function reportFatalError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[1];
      if (r3) {
        r2 = arg1;
        r1 = true;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3057 · applyWithGuard
  function make3057(env) {
    return H.capture(function applyWithGuard(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              handler = 52;
              r5 = arg1;
              r4 = arg2;
              r1 = arg3;
              r0 = r2[0];
              r3 = 1;
              r0 = r0 + r3;
              r2[0] = r0;
              r0 = r5.apply;
              r0 = Reflect.apply(r0, r5, [r4, r1]);
              handler = -1;
              r1 = r2[0];
              r1 = r1 - r3;
              r2[0] = r1;
              return r0;
            case 52:
              handler = 88;
              r3 = caught;
              r1 = r2[2];
              r0 = r1.reportError;
              r0 = Reflect.apply(r0, r1, [r3]);
              handler = -1;
              r1 = r2[0];
              r0 = 1;
              r0 = r1 - r0;
              r2[0] = r0;
              r0 = null;
              return r0;
            case 88:
              handler = -1;
              r0 = caught;
              r3 = r2[0];
              r1 = 1;
              r1 = r3 - r1;
              r2[0] = r1;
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

  // F3058 · applyWithGuardIfNeeded
  function make3058(env) {
    return H.capture(function applyWithGuardIfNeeded(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r3 = arg2;
      r2 = arg3;
      r1 = env;
      r5 = r1[2];
      r1 = r5.inGuard;
      r1 = Reflect.apply(r1, r5, []);
      if (!(r1)) {
        r1 = r5.applyWithGuard;
        r1 = Reflect.apply(r1, r5, [r4, r3, r2]);
        r0 = null;
        return r0;
      }
      r1 = r4.apply;
      r1 = Reflect.apply(r1, r4, [r3, r2]);
      return r1;
    }, env);
  }

  // F3059 · inGuard
  function make3059(env) {
    return H.capture(function inGuard() {
      const value = env[0];
      const value2 = !value;
      return !value2;
    }, env);
  }

  // F3060 · guard
  function make3060(env) {
    return H.capture(function guard(arg1, arg2, arg3) {
      var r0, r1, r2, r3;
      r3 = H.scope(env);
      r1 = arg1;
      r3[0] = r1;
      r2 = arg3;
      r3[1] = r2;
      if (!(!(typeof r1 === "function"))) {
        r2 = arg2;
        r0 = null;
        if (!(!(r2 == r0))) {
          r2 = r1.name;
        }
        if (!(!(r2 == r0))) {
          r2 = "<generated guard>";
        }
        r1 = make19237(r3);
        r3[2] = r2;
        return r1;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F19224
  function make19224(env) {
    return H.capture(function fn19224(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = env.p;
      r3 = r1[1];
      r2 = r3.has;
      r2 = Reflect.apply(r2, r3, [r4]);
      if (!(r2)) {
        r3 = r1[13];
        r1 = r3.has;
        r1 = Reflect.apply(r1, r3, [r4]);
        if (!(r1)) {
          r1 = env;
          r2 = r3.set;
          r1 = r1[0];
          r1 = Reflect.apply(r2, r3, [r4, r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19225
  function make19225(env) {
    return H.capture(function fn19225() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = void 0;
            r4 = void 0;
            r3 = r4;
            r3 = arguments.length;
            r0 = 1;
            if (!(r3 === r0)) { block = 31; continue; }
            r0 = 0;
            r3 = arguments[r0];
            if (typeof r3 === "string") { block = 105; continue; }
          case 31:
            r3 = globalThis;
            r3 = H.globalValue("Array");
            r3 = r3.prototype;
            r7 = r3.map;
            r6 = r7.call;
            r3 = env.p;
            r5 = make30421(r3);
            if (r6 === Function.prototype.call) { block = 79; continue; }
            r4 = arguments;
            r3 = r4;
            r6 = Reflect.apply(r6, r7, [r3, r5]);
            block = 89; continue;
          case 79:
            r4 = arguments;
            r3 = r4;
            r6 = Reflect.apply(r7, r3, [r5]);
          case 89:
            r5 = r6.join;
            r3 = ", ";
            r9 = Reflect.apply(r5, r6, [r3]);
            block = 109; continue;
          case 105:
            r9 = arguments[r0];
          case 109:
            r3 = env;
            r1 = 0;
            r4 = arguments[r1];
            r5 = r3[0];
            r6 = r5;
            if (!(typeof r4 === "string")) { block = 185; continue; }
            r3 = r4.slice;
            r0 = 9;
            r4 = Reflect.apply(r3, r4, [r1, r0]);
            r3 = "Warning: ";
            r6 = r5;
            if (!(r4 === r3)) { block = 185; continue; }
            r3 = env.p;
            r3 = r3[3];
            r4 = r3.error;
            r6 = r5;
            if (!(r5 >= r4)) { block = 185; continue; }
            r6 = r3.warn;
          case 185:
            r3 = env.p;
            r8 = r3[7];
            r4 = r8.length;
            r5 = r9;
            if (!r4) { block = 241; continue; }
            r7 = r8.join;
            r4 = "";
            r7 = Reflect.apply(r7, r8, [r4]);
            r8 = r7 + "";
            r7 = r9;
            if (r9) { block = 229; continue; }
            r7 = r4;
          case 229:
            r4 = " ";
            r4 = r8 + r4;
            r5 = r4 + r7;
          case 241:
            r4 = r3[0];
            r3 = r4.nativeLoggingHook;
            r3 = Reflect.apply(r3, r4, [r5, r6]);
            return r2;
        }
      }
    }, env);
  }

  // F19226
  function make19226(env) {
    return H.capture(function fn19226() {
      return env[0];
    }, env);
  }

  // F19227
  function make19227(env) {
    return H.capture(function fn19227(arg1, arg2) {
      const value = {};
      const value2 = env[2];
      const global_String = H.globalValue("String");
      const value3 = global_String(arg2);
      value[value2] = value3;
      const global_Object = H.globalValue("Object");
      const get_assign = global_Object.assign;
      Reflect.apply(get_assign, global_Object, [value, arg1]);
      return value;
    }, env);
  }

  // F19228
  function make19228(env) {
    return H.capture(function fn19228(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_Object = H.globalValue("Object");
      const get_keys = global_Object.keys;
      const value = Reflect.apply(get_keys, global_Object, [arg2]);
      const get_forEach = value.forEach;
      const value2 = make30423(scope);
      Reflect.apply(get_forEach, value, [value2]);
      return arg1;
    }, env);
  }

  // F19229
  function make19229(env) {
    return H.capture(function fn19229(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = env;
            r18 = arg1;
            r17 = arg2;
            r7 = r19[2];
            r6 = r18.length;
            r7[r17] = r6;
            r6 = r19[0];
            r6 = r6.length;
            r0 = 0;
            r3 = r0 < r6;
            r16 = globalThis;
            r2 = 1;
            r15 = "'";
            r14 = "null";
            r4 = null;
            r13 = "{…}";
            r5 = void 0;
            r12 = "object";
            r11 = "string";
            r10 = "ƒ";
            r9 = "function";
            r8 = "";
            r7 = env.p;
            if (!r3) { block = 277; continue; }
          case 97:
            r6 = r19[0];
            r21 = r6[r0];
            r20 = r7[2];
            r1 = r0;
            if (r18 === r20) { block = 196; continue; }
            r20 = r21.hasOwnProperty;
            r22 = Reflect.apply(r20, r21, [r18]);
            r20 = r8;
            if (!r22) { block = 200; continue; }
            r22 = r21[r18];
            r23 = typeof r22;
            r20 = r10;
            if (r9 === r23) { block = 200; continue; }
            if (r11 === r23) { block = 186; continue; }
            if (r12 === r23) { block = 168; continue; }
            r23 = H.globalValue("String");
            r20 = Reflect.apply(r23, r5, [r22]);
            block = 200; continue;
          case 168:
            r3 = r22 == r4;
            r23 = r13;
            if (!r3) { block = 181; continue; }
            r23 = r14;
          case 181:
            r20 = r23;
            block = 200; continue;
          case 186:
            r22 = r15 + r22;
            r20 = r22 + r15;
            block = 200; continue;
          case 196:
            r20 = r21[r18];
          case 200:
            r21 = r19[1];
            r22 = r21[r1];
            if (r22) { block = 215; continue; }
            r22 = [];
          case 215:
            r21[r1] = r22;
            r21 = r21[r1];
            r21[r17] = r20;
            r21 = r19[2];
            r24 = H.globalValue("Math");
            r23 = r24.max;
            r22 = r21[r17];
            r20 = r20.length;
            r20 = Reflect.apply(r23, r24, [r22, r20]);
            r21[r17] = r20;
            r0 = r1 + r2;
            r6 = r6.length;
            if (r0 < r6) { block = 97; continue; }
          case 277:
            return r5;
        }
      }
    }, env);
  }

  // F19230
  function make19230(env) {
    return H.capture(function fn19230(arg1) {
      const scope = H.scope(null);
      scope[0] = "-";
      const global_Array = H.globalValue("Array");
      const get_apply = global_Array.apply;
      const global_Array2 = H.globalValue("Array");
      const value = global_Array2(arg1);
      const value2 = Reflect.apply(get_apply, global_Array, [null, value]);
      const get_map = value2.map;
      const value3 = make19226(scope);
      const value4 = Reflect.apply(get_map, value2, [value3]);
      const get_join = value4.join;
      return Reflect.apply(get_join, value4, [""]);
    }, env);
  }

  // F19231 · run
  function make19231(env) {
    return H.capture(function run(arg1) {
      return arg1();
    }, env);
  }

  // F19232 · inspect
  function make19232(env) {
    return H.capture(function inspect(arg1, arg2) {
    }, env);
  }

  // F19233 · stylizeNoColor
  function make19233(env) {
    return H.capture(function stylizeNoColor(arg1, arg2) {
      return arg1;
    }, env);
  }

  // F19234 · formatValue
  function make19234(env) {
    return H.capture(function formatValue(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r24 = env;
            r15 = H.scope(env);
            r10 = arg1;
            r15[0] = r10;
            r14 = arg2;
            r15[1] = r14;
            r23 = arg3;
            r15[2] = r23;
            r11 = r10.formatValueCalls;
            r11 = H.inc(r11);
            r10.formatValueCalls = r11;
            r11 = r10.formatValueCalls;
            r3 = 200;
            if (r11 > r3) { block = 2161; continue; }
            r6 = void 0;
            if (r14 === r6) { block = 316; continue; }
            if (typeof r14 === "string") { block = 175; continue; }
            if (typeof r14 === "number") { block = 151; continue; }
            if (typeof r14 === "boolean") { block = 125; continue; }
            r7 = null;
            r11 = void 0;
            if (!(r14 === r7)) { block = 334; continue; }
            r13 = r10.stylize;
            r12 = "null";
            r11 = Reflect.apply(r13, r10, [r12, r12]);
            block = 334; continue;
          case 125:
            r16 = r10.stylize;
            r13 = r14 + "";
            r12 = "boolean";
            r11 = Reflect.apply(r16, r10, [r13, r12]);
            block = 334; continue;
          case 151:
            r16 = r10.stylize;
            r13 = r14 + "";
            r12 = "number";
            r11 = Reflect.apply(r16, r10, [r13, r12]);
            block = 334; continue;
          case 175:
            r12 = globalThis;
            r13 = H.globalValue("JSON");
            r12 = r13.stringify;
            r17 = Reflect.apply(r12, r13, [r14]);
            r16 = r17.replace;
            r13 = "";
            r12 = new RegExp("^\"|\"$", "g");
            r17 = Reflect.apply(r16, r17, [r12, r13]);
            r16 = r17.replace;
            r13 = "\\'";
            r12 = new RegExp("'", "g");
            r17 = Reflect.apply(r16, r17, [r12, r13]);
            r16 = r17.replace;
            r13 = "\"";
            r12 = new RegExp("\\\\\"", "g");
            r12 = Reflect.apply(r16, r17, [r12, r13]);
            r17 = "'";
            r12 = r17 + r12;
            r16 = r10.stylize;
            r13 = "string";
            r12 = r12 + r17;
            r11 = Reflect.apply(r16, r10, [r12, r13]);
            block = 334; continue;
          case 316:
            r13 = r10.stylize;
            r12 = "undefined";
            r11 = Reflect.apply(r13, r10, [r12, r12]);
          case 334:
            if (r11) { block = 2159; continue; }
            r12 = globalThis;
            r16 = H.globalValue("Object");
            r13 = r16.keys;
            r21 = Reflect.apply(r13, r16, [r14]);
            r13 = H.scope(null);
            r22 = {};
            r13[0] = r22;
            r16 = r21.forEach;
            r13 = make30424(r13);
            r13 = Reflect.apply(r16, r21, [r13]);
            r15[3] = r22;
            r7 = typeof r14 === "object";
            r4 = r7;
            if (!(typeof r14 === "object")) { block = 411; continue; }
            r5 = null;
            r4 = r14 !== r5;
          case 411:
            if (!r4) { block = 476; continue; }
            r13 = H.globalValue("Object");
            r13 = r13.prototype;
            r13 = r13.toString;
            r16 = r13.call;
            if (r16 === Function.prototype.call) { block = 446; continue; }
            r16 = Reflect.apply(r16, r13, [r14]);
            block = 450; continue;
          case 446:
            r16 = Reflect.apply(r13, r14, []);
          case 450:
            r13 = "[object Error]";
            r5 = r16 === r13;
            if (r5) { block = 473; continue; }
            r13 = H.globalValue("Error");
            r5 = r14 instanceof r13;
          case 473:
            r4 = r5;
          case 476:
            if (!r4) { block = 523; continue; }
            r16 = r21.indexOf;
            r13 = "message";
            r13 = Reflect.apply(r16, r21, [r13]);
            r3 = 0;
            if (r13 >= r3) { block = 2103; continue; }
            r16 = r21.indexOf;
            r13 = "description";
            r13 = Reflect.apply(r16, r21, [r13]);
            if (r13 >= r3) { block = 2103; continue; }
          case 523:
            r13 = r21.length;
            r3 = 0;
            if (!(r13 === r3)) { block = 777; continue; }
            if (typeof r14 === "function") { block = 2027; continue; }
            r4 = r7;
            if (!(typeof r14 === "object")) { block = 562; continue; }
            r5 = null;
            r4 = r14 !== r5;
          case 562:
            if (!r4) { block = 611; continue; }
            r13 = H.globalValue("Object");
            r13 = r13.prototype;
            r13 = r13.toString;
            r16 = r13.call;
            if (r16 === Function.prototype.call) { block = 597; continue; }
            r16 = Reflect.apply(r16, r13, [r14]);
            block = 601; continue;
          case 597:
            r16 = Reflect.apply(r13, r14, []);
          case 601:
            r13 = "[object RegExp]";
            r4 = r16 === r13;
          case 611:
            if (r4) { block = 1971; continue; }
            r4 = r7;
            if (!(typeof r14 === "object")) { block = 634; continue; }
            r5 = null;
            r4 = r14 !== r5;
          case 634:
            if (!r4) { block = 683; continue; }
            r13 = H.globalValue("Object");
            r13 = r13.prototype;
            r13 = r13.toString;
            r16 = r13.call;
            if (r16 === Function.prototype.call) { block = 669; continue; }
            r16 = Reflect.apply(r16, r13, [r14]);
            block = 673; continue;
          case 669:
            r16 = Reflect.apply(r13, r14, []);
          case 673:
            r13 = "[object Date]";
            r4 = r16 === r13;
          case 683:
            if (r4) { block = 1917; continue; }
            r4 = r7;
            if (!(typeof r14 === "object")) { block = 706; continue; }
            r5 = null;
            r4 = r14 !== r5;
          case 706:
            if (!r4) { block = 771; continue; }
            r13 = H.globalValue("Object");
            r13 = r13.prototype;
            r13 = r13.toString;
            r16 = r13.call;
            if (r16 === Function.prototype.call) { block = 741; continue; }
            r16 = Reflect.apply(r16, r13, [r14]);
            block = 745; continue;
          case 741:
            r16 = Reflect.apply(r13, r14, []);
          case 745:
            r13 = "[object Error]";
            r5 = r16 === r13;
            if (r5) { block = 768; continue; }
            r13 = H.globalValue("Error");
            r5 = r14 instanceof r13;
          case 768:
            r4 = r5;
          case 771:
            if (r4) { block = 1861; continue; }
          case 777:
            r4 = false;
            r15[4] = r4;
            r13 = ["{", "}"];
            r17 = H.globalValue("Array");
            r16 = r17.isArray;
            r16 = Reflect.apply(r16, r17, [r14]);
            if (!r16) { block = 830; continue; }
            r5 = true;
            r15[4] = r5;
            r13 = ["[", "]"];
            r4 = true;
          case 830:
            r17 = "";
            r16 = r17;
            if (!(typeof r14 === "function")) { block = 900; continue; }
            r18 = r14.name;
            r25 = r17;
            if (!r18) { block = 871; continue; }
            r19 = r14.name;
            r18 = ": ";
            r25 = r18 + r19;
          case 871:
            r18 = H.globalValue("HermesInternal");
            r20 = r18.concat;
            r19 = "]";
            r18 = " [Function";
            r16 = Reflect.apply(r20, r18, [r25, r19]);
          case 900:
            r5 = r7;
            if (!(typeof r14 === "object")) { block = 917; continue; }
            r8 = null;
            r5 = r14 !== r8;
          case 917:
            if (!r5) { block = 966; continue; }
            r18 = H.globalValue("Object");
            r18 = r18.prototype;
            r18 = r18.toString;
            r19 = r18.call;
            if (r19 === Function.prototype.call) { block = 952; continue; }
            r19 = Reflect.apply(r19, r18, [r14]);
            block = 956; continue;
          case 952:
            r19 = Reflect.apply(r18, r14, []);
          case 956:
            r18 = "[object RegExp]";
            r5 = r19 === r18;
          case 966:
            if (!r5) { block = 1013; continue; }
            r18 = H.globalValue("RegExp");
            r18 = r18.prototype;
            r18 = r18.toString;
            r19 = r18.call;
            if (r19 === Function.prototype.call) { block = 1001; continue; }
            r19 = Reflect.apply(r19, r18, [r14]);
            block = 1005; continue;
          case 1001:
            r19 = Reflect.apply(r18, r14, []);
          case 1005:
            r18 = " ";
            r16 = r18 + r19;
          case 1013:
            r5 = r7;
            if (!(typeof r14 === "object")) { block = 1030; continue; }
            r8 = null;
            r5 = r14 !== r8;
          case 1030:
            if (!r5) { block = 1079; continue; }
            r18 = H.globalValue("Object");
            r18 = r18.prototype;
            r18 = r18.toString;
            r19 = r18.call;
            if (r19 === Function.prototype.call) { block = 1065; continue; }
            r19 = Reflect.apply(r19, r18, [r14]);
            block = 1069; continue;
          case 1065:
            r19 = Reflect.apply(r18, r14, []);
          case 1069:
            r18 = "[object Date]";
            r5 = r19 === r18;
          case 1079:
            if (!r5) { block = 1129; continue; }
            r18 = H.globalValue("Date");
            r18 = r18.prototype;
            r18 = r18.toUTCString;
            r19 = r18.call;
            if (r19 === Function.prototype.call) { block = 1117; continue; }
            r19 = Reflect.apply(r19, r18, [r14]);
            block = 1121; continue;
          case 1117:
            r19 = Reflect.apply(r18, r14, []);
          case 1121:
            r18 = " ";
            r16 = r18 + r19;
          case 1129:
            r5 = r7;
            if (!(typeof r14 === "object")) { block = 1146; continue; }
            r8 = null;
            r5 = r14 !== r8;
          case 1146:
            if (!r5) { block = 1211; continue; }
            r18 = H.globalValue("Object");
            r18 = r18.prototype;
            r18 = r18.toString;
            r19 = r18.call;
            if (r19 === Function.prototype.call) { block = 1181; continue; }
            r19 = Reflect.apply(r19, r18, [r14]);
            block = 1185; continue;
          case 1181:
            r19 = Reflect.apply(r18, r14, []);
          case 1185:
            r18 = "[object Error]";
            r8 = r19 === r18;
            if (r8) { block = 1208; continue; }
            r18 = H.globalValue("Error");
            r8 = r14 instanceof r18;
          case 1208:
            r5 = r8;
          case 1211:
            if (!r5) { block = 1285; continue; }
            r18 = H.globalValue("Error");
            r18 = r18.prototype;
            r18 = r18.toString;
            r19 = r18.call;
            if (r19 === Function.prototype.call) { block = 1246; continue; }
            r19 = Reflect.apply(r19, r18, [r14]);
            block = 1250; continue;
          case 1246:
            r19 = Reflect.apply(r18, r14, []);
          case 1250:
            r18 = "[";
            r25 = r18 + r19;
            r18 = H.globalValue("HermesInternal");
            r20 = r18.concat;
            r19 = "]";
            r18 = " ";
            r16 = Reflect.apply(r20, r18, [r25, r19]);
          case 1285:
            r18 = r21.length;
            if (!(r18 === r3)) { block = 1312; continue; }
            if (!r4) { block = 1843; continue; }
            r18 = r14.length;
            if (r18 == r3) { block = 1843; continue; }
          case 1312:
            if (r23 < r3) { block = 1701; continue; }
            r19 = r10.seen;
            r18 = r19.push;
            r18 = Reflect.apply(r18, r19, [r14]);
            if (r4) { block = 1358; continue; }
            r18 = r21.map;
            r15 = make30425(r15);
            r18 = Reflect.apply(r18, r21, [r15]);
            block = 1536; continue;
          case 1358:
            r19 = H.scope(env);
            r19[0] = r10;
            r19[1] = r14;
            r19[2] = r23;
            r19[3] = r22;
            r15 = [];
            r19[4] = r15;
            r20 = r14.length;
            r5 = r3 < r20;
            r2 = 1;
            r0 = 0;
            if (!r5) { block = 1518; continue; }
          case 1402:
            r25 = H.globalValue("String");
            r27 = Reflect.apply(r25, r6, [r0]);
            r25 = H.globalValue("Object");
            r25 = r25.prototype;
            r26 = r25.hasOwnProperty;
            r25 = r26.call;
            r1 = r0;
            if (r25 === Function.prototype.call) { block = 1450; continue; }
            r25 = Reflect.apply(r25, r26, [r14, r27]);
            block = 1455; continue;
          case 1450:
            r25 = Reflect.apply(r26, r14, [r27]);
          case 1455:
            r26 = r15.push;
            if (r25) { block = 1470; continue; }
            r25 = Reflect.apply(r26, r15, [r17]);
            block = 1510; continue;
          case 1470:
            r27 = r24[2];
            r25 = H.globalValue("String");
            r29 = Reflect.apply(r25, r6, [r1]);
            r34 = void 0;
            r33 = r10;
            r32 = r14;
            r31 = r23;
            r30 = r22;
            r28 = true;
            r25 = Reflect.apply(r27, r34, [r33, r32, r31, r30, r29, r28]);
            r25 = Reflect.apply(r26, r15, [r25]);
          case 1510:
            r0 = r1 + r2;
            if (r0 < r20) { block = 1402; continue; }
          case 1518:
            r20 = r21.forEach;
            r19 = make30426(r19);
            r19 = Reflect.apply(r20, r21, [r19]);
            r18 = r15;
          case 1536:
            r19 = r10.seen;
            r15 = r19.pop;
            r15 = Reflect.apply(r15, r19, []);
            r15 = H.scope(null);
            r15[0] = r3;
            r19 = r18.reduce;
            r15 = make30429(r15);
            r15 = Reflect.apply(r19, r18, [r15, r3]);
            r3 = 60;
            r20 = r18;
            if (r15 > r3) { block = 1637; continue; }
            r15 = r13[0];
            r15 = r15 + r16;
            r19 = r20.join;
            r18 = ", ";
            r18 = Reflect.apply(r19, r20, [r18]);
            r19 = " ";
            r15 = r15 + r19;
            r15 = r15 + r18;
            r18 = r13[1];
            r15 = r15 + r19;
            r15 = r15 + r18;
            block = 1699; continue;
          case 1637:
            r18 = r13[0];
            if (r16 === r17) { block = 1655; continue; }
            r19 = "\n ";
            r17 = r16 + r19;
          case 1655:
            r17 = r18 + r17;
            r19 = r20.join;
            r18 = ",\n  ";
            r18 = Reflect.apply(r19, r20, [r18]);
            r19 = " ";
            r17 = r17 + r19;
            r17 = r17 + r18;
            r18 = r13[1];
            r17 = r17 + r19;
            r15 = r17 + r18;
          case 1699:
            return r15;
          case 1701:
            if (!(typeof r14 === "object")) { block = 1715; continue; }
            r4 = null;
            r7 = r14 !== r4;
          case 1715:
            if (!r7) { block = 1764; continue; }
            r15 = H.globalValue("Object");
            r15 = r15.prototype;
            r15 = r15.toString;
            r17 = r15.call;
            if (r17 === Function.prototype.call) { block = 1750; continue; }
            r17 = Reflect.apply(r17, r15, [r14]);
            block = 1754; continue;
          case 1750:
            r17 = Reflect.apply(r15, r14, []);
          case 1754:
            r15 = "[object RegExp]";
            r7 = r17 === r15;
          case 1764:
            r18 = r10.stylize;
            if (r7) { block = 1793; continue; }
            r17 = "special";
            r15 = "[Object]";
            r15 = Reflect.apply(r18, r10, [r15, r17]);
            return r15;
          case 1793:
            r15 = H.globalValue("RegExp");
            r15 = r15.prototype;
            r15 = r15.toString;
            r17 = r15.call;
            if (r17 === Function.prototype.call) { block = 1825; continue; }
            r17 = Reflect.apply(r17, r15, [r14]);
            block = 1829; continue;
          case 1825:
            r17 = Reflect.apply(r15, r14, []);
          case 1829:
            r15 = "regexp";
            r15 = Reflect.apply(r18, r10, [r17, r15]);
            return r15;
          case 1843:
            r15 = r13[0];
            r15 = r15 + r16;
            r13 = r13[1];
            r13 = r15 + r13;
            return r13;
          case 1861:
            r13 = H.globalValue("Error");
            r13 = r13.prototype;
            r13 = r13.toString;
            r15 = r13.call;
            if (r15 === Function.prototype.call) { block = 1893; continue; }
            r15 = Reflect.apply(r15, r13, [r14]);
            block = 1897; continue;
          case 1893:
            r15 = Reflect.apply(r13, r14, []);
          case 1897:
            r13 = "[";
            r15 = r13 + r15;
            r13 = "]";
            r13 = r15 + r13;
            return r13;
          case 1917:
            r16 = r10.stylize;
            r13 = H.globalValue("Date");
            r13 = r13.prototype;
            r13 = r13.toString;
            r15 = r13.call;
            if (r15 === Function.prototype.call) { block = 1955; continue; }
            r15 = Reflect.apply(r15, r13, [r14]);
            block = 1959; continue;
          case 1955:
            r15 = Reflect.apply(r13, r14, []);
          case 1959:
            r13 = "date";
            r13 = Reflect.apply(r16, r10, [r15, r13]);
            return r13;
          case 1971:
            r16 = r10.stylize;
            r13 = H.globalValue("RegExp");
            r13 = r13.prototype;
            r13 = r13.toString;
            r15 = r13.call;
            if (r15 === Function.prototype.call) { block = 2009; continue; }
            r15 = Reflect.apply(r15, r13, [r14]);
            block = 2013; continue;
          case 2009:
            r15 = Reflect.apply(r13, r14, []);
          case 2013:
            r13 = "regexp";
            r13 = Reflect.apply(r16, r10, [r15, r13]);
            return r13;
          case 2027:
            r13 = r14.name;
            r18 = "";
            if (!r13) { block = 2054; continue; }
            r15 = r14.name;
            r13 = ": ";
            r18 = r13 + r15;
          case 2054:
            r16 = r10.stylize;
            r13 = H.globalValue("HermesInternal");
            r17 = r13.concat;
            r15 = "]";
            r13 = "[Function";
            r15 = Reflect.apply(r17, r13, [r18, r15]);
            r13 = "special";
            r13 = Reflect.apply(r16, r10, [r15, r13]);
            return r13;
          case 2103:
            r12 = H.globalValue("Error");
            r12 = r12.prototype;
            r12 = r12.toString;
            r13 = r12.call;
            if (r13 === Function.prototype.call) { block = 2135; continue; }
            r13 = Reflect.apply(r13, r12, [r14]);
            block = 2139; continue;
          case 2135:
            r13 = Reflect.apply(r12, r14, []);
          case 2139:
            r12 = "[";
            r13 = r12 + r13;
            r12 = "]";
            r12 = r13 + r12;
            return r12;
          case 2159:
            return r11;
          case 2161:
            r13 = r10.formatValueCalls;
            r10 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r12 = r10.concat;
            r11 = " exceeded limit of 200]";
            r10 = "[TOO BIG formatValueCalls ";
            r10 = Reflect.apply(r12, r10, [r13, r11]);
            return r10;
        }
      }
    }, env);
  }

  // F19235 · formatProperty
  function make19235(env) {
    return H.capture(function formatProperty(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg2;
            r5 = arg5;
            r7 = globalThis;
            r8 = H.globalValue("Object");
            r4 = r8.getOwnPropertyDescriptor;
            r10 = Reflect.apply(r4, r8, [r6, r5]);
            if (r10) { block = 46; continue; }
            r4 = {value: null};
            r6 = r6[r5];
            r4.value = r6;
            r10 = r4;
          case 46:
            r9 = arg1;
            r4 = r10.get;
            r6 = r10.set;
            if (r4) { block = 93; continue; }
            r4 = void 0;
            if (!r6) { block = 140; continue; }
            r12 = r9.stylize;
            r11 = "special";
            r8 = "[Setter]";
            r4 = Reflect.apply(r12, r9, [r8, r11]);
            block = 140; continue;
          case 93:
            r11 = r9.stylize;
            if (r6) { block = 122; continue; }
            r8 = "special";
            r6 = "[Getter]";
            r4 = Reflect.apply(r11, r9, [r6, r8]);
            block = 140; continue;
          case 122:
            r8 = "special";
            r6 = "[Getter/Setter]";
            r4 = Reflect.apply(r11, r9, [r6, r8]);
          case 140:
            r11 = arg4;
            r6 = H.globalValue("Object");
            r6 = r6.prototype;
            r6 = r6.hasOwnProperty;
            r8 = r6.call;
            if (r8 === Function.prototype.call) { block = 177; continue; }
            r8 = Reflect.apply(r8, r6, [r11, r5]);
            block = 182; continue;
          case 177:
            r8 = Reflect.apply(r6, r11, [r5]);
          case 182:
            r2 = void 0;
            r6 = void 0;
            if (r8) { block = 207; continue; }
            r8 = "[";
            r11 = r8 + r5;
            r8 = "]";
            r6 = r11 + r8;
          case 207:
            r8 = arg6;
            if (r4) { block = 429; continue; }
            r13 = r9.seen;
            r12 = r13.indexOf;
            r11 = r10.value;
            r11 = Reflect.apply(r12, r13, [r11]);
            r0 = 0;
            if (r11 < r0) { block = 272; continue; }
            r13 = r9.stylize;
            r12 = "special";
            r11 = "[Circular]";
            r4 = Reflect.apply(r13, r9, [r11, r12]);
            block = 429; continue;
          case 272:
            r12 = env;
            r14 = arg3;
            r3 = null;
            if (r14 === r3) { block = 309; continue; }
            r13 = r12[1];
            r11 = r10.value;
            r0 = 1;
            r0 = r14 - r0;
            r11 = Reflect.apply(r13, r2, [r9, r11, r0]);
            block = 325; continue;
          case 309:
            r12 = r12[1];
            r10 = r10.value;
            r11 = Reflect.apply(r12, r2, [r9, r10, r3]);
          case 325:
            r10 = r11.indexOf;
            r12 = "\n";
            r10 = Reflect.apply(r10, r11, [r12]);
            r0 = -1;
            r4 = r11;
            if (!(r10 > r0)) { block = 429; continue; }
            r10 = r11.split;
            r13 = Reflect.apply(r10, r11, [r12]);
            r11 = r13.map;
            if (r8) { block = 396; continue; }
            r10 = make30428(r2);
            r14 = Reflect.apply(r11, r13, [r10]);
            r10 = r14.join;
            r10 = Reflect.apply(r10, r14, [r12]);
            r4 = r12 + r10;
            block = 429; continue;
          case 396:
            r10 = make30427(r2);
            r11 = Reflect.apply(r11, r13, [r10]);
            r10 = r11.join;
            r11 = Reflect.apply(r10, r11, [r12]);
            r10 = r11.slice;
            r0 = 2;
            r4 = Reflect.apply(r10, r11, [r0]);
          case 429:
            if (!(r6 === r2)) { block = 667; continue; }
            if (!r8) { block = 470; continue; }
            r10 = r5.match;
            r8 = new RegExp("^\\d+$", "");
            r8 = Reflect.apply(r10, r5, [r8]);
            if (r8) { block = 683; continue; }
          case 470:
            r8 = H.globalValue("JSON");
            r7 = r8.stringify;
            r5 = r5 + "";
            r7 = Reflect.apply(r7, r8, [r5]);
            r8 = r7.match;
            r5 = new RegExp("^\"([a-zA-Z_][a-zA-Z_0-9]*)\"$", "");
            r5 = Reflect.apply(r8, r7, [r5]);
            if (r5) { block = 628; continue; }
            r10 = r7.replace;
            r8 = "\\'";
            r5 = new RegExp("'", "g");
            r11 = Reflect.apply(r10, r7, [r5, r8]);
            r10 = r11.replace;
            r8 = "\"";
            r5 = new RegExp("\\\\\"", "g");
            r11 = Reflect.apply(r10, r11, [r5, r8]);
            r10 = r11.replace;
            r8 = "'";
            r5 = new RegExp("(^\"|\"$)", "g");
            r10 = Reflect.apply(r10, r11, [r5, r8]);
            r8 = r9.stylize;
            r5 = "string";
            r6 = Reflect.apply(r8, r9, [r10, r5]);
            block = 667; continue;
          case 628:
            r5 = r7.slice;
            r8 = r7.length;
            r1 = 1;
            r0 = r8 - r1;
            r8 = Reflect.apply(r5, r7, [r1, r0]);
            r7 = r9.stylize;
            r5 = "name";
            r6 = Reflect.apply(r7, r9, [r8, r5]);
          case 667:
            r5 = ": ";
            r5 = r6 + r5;
            r5 = r5 + r4;
            return r5;
          case 683:
            return r4;
        }
      }
    }, env);
  }

  // F19236
  function make19236(env) {
    return H.capture(function fn19236(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r2 = r5;
      if (!(typeof r2 === "string")) {
        r3 = env;
        r4 = r3[8];
        if (!(typeof r4 === "function")) {
          r9 = "Trying to call a non-function";
          r4 = H.invalid(r9);
        }
        r3 = r3[1];
        if (!(typeof r3 === "function")) {
          r9 = "Trying to call a non-function";
          r4 = H.invalid(r9);
        }
        r3 = H.enclosing(r3);
        r4 = {seen: null, formatValueCalls: 0, stylize: null};
        r6 = [];
        r4.seen = r6;
        r6 = r3[0];
        r4.stylize = r6;
        r3 = r3[1];
        r0 = 10;
        r1 = void 0;
        r6 = Reflect.apply(r3, r1, [r4, r5, r0]);
        r5 = r6.replace;
        r4 = " ";
        r3 = new RegExp("\\n\\s*", "g");
        r2 = Reflect.apply(r5, r6, [r3, r4]);
      }
      return r2;
    }, env);
  }

  // F19237 · guarded
  function make19237(env) {
    return H.capture(function guarded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = env;
      r13 = 0;
      r7 = H.rest(arguments, r13);
      r3 = env.p;
      r6 = r3[2];
      r5 = r6.applyWithGuard;
      r4 = r2[0];
      r3 = r2[1];
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = H.thisArg(this);
      }
      r9 = r2[2];
      r14 = r6;
      r13 = r4;
      r12 = r3;
      r11 = r7;
      r10 = null;
      r2 = Reflect.apply(r5, r14, [r13, r12, r11, r10, r9]);
      return r2;
    }, env);
  }

  // F30421
  function make30421(env) {
    return H.capture(function fn30421(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r2 = r2[1];
      if (!(typeof r2 === "function")) {
        r8 = "Trying to call a non-function";
        r3 = H.invalid(r8);
      }
      r4 = arg1;
      r2 = H.enclosing(r2);
      r3 = {seen: null, formatValueCalls: 0, stylize: null};
      r5 = [];
      r3.seen = r5;
      r5 = r2[0];
      r3.stylize = r5;
      r2 = r2[1];
      r0 = 10;
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r3, r4, r0]);
      return r2;
    }, env);
  }

  // F30422
  function make30422(env) {
    return H.capture(function fn30422(arg1, arg2) {
      const value = env[2];
      const value2 = value[arg2];
      const get_length = arg1.length;
      const value3 = value2 - get_length;
      const scope = H.scope(null);
      scope[0] = " ";
      const global_Array = H.globalValue("Array");
      const get_apply = global_Array.apply;
      const global_Array2 = H.globalValue("Array");
      const value4 = global_Array2(value3);
      const value5 = Reflect.apply(get_apply, global_Array, [null, value4]);
      const get_map = value5.map;
      const value6 = make19226(scope);
      const value7 = Reflect.apply(get_map, value5, [value6]);
      const get_join = value7.join;
      const value8 = Reflect.apply(get_join, value7, [""]);
      return arg1 + value8;
    }, env);
  }

  // F30423
  function make30423(env) {
    return H.capture(function fn30423(arg1) {
      const value = env[0];
      const get_add = value.add;
      return Reflect.apply(get_add, value, [arg1]);
    }, env);
  }

  // F30424
  function make30424(env) {
    return H.capture(function fn30424(arg1, arg2) {
      const value = env[0];
      value[arg1] = true;
      return void 0;
    }, env);
  }

  // F30425
  function make30425(env) {
    return H.capture(function fn30425(arg1) {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = env[2];
      const value5 = env[3];
      const value6 = env[4];
      return value(value2, value3, value4, value5, arg1, value6);
    }, env);
  }

  // F30426
  function make30426(env) {
    return H.capture(function fn30426(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r9 = arg1;
      r3 = r9.match;
      r2 = new RegExp("^\\d+$", "");
      r2 = Reflect.apply(r3, r9, [r2]);
      if (!(r2)) {
        r2 = env;
        r4 = r2[4];
        r3 = r4.push;
        r5 = env.p;
        r8 = r5[2];
        r15 = r2[0];
        r14 = r2[1];
        r13 = r2[2];
        r12 = r2[3];
        r10 = true;
        r16 = void 0;
        r11 = r9;
        r2 = Reflect.apply(r8, r16, [r15, r14, r13, r12, r11, r10]);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30427
  function make30427(env) {
    return H.capture(function fn30427(arg1) {
      return "  " + arg1;
    }, env);
  }

  // F30428
  function make30428(env) {
    return H.capture(function fn30428(arg1) {
      return "   " + arg1;
    }, env);
  }

  // F30429
  function make30429(env) {
    return H.capture(function fn30429(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r6 = arg2;
      r0 = r2[0];
      r1 = 1;
      r0 = r0 + r1;
      r2[0] = r0;
      r4 = r6.indexOf;
      r3 = "\n";
      r3 = Reflect.apply(r4, r6, [r3]);
      r0 = 0;
      if (!(!(r3 >= r0))) {
        r0 = r2[0];
        r0 = r0 + r1;
        r2[0] = r0;
      }
      r3 = arg1;
      r5 = r6.replace;
      r4 = "";
      r2 = new RegExp("\\u001b\\[\\d\\d?m", "g");
      r2 = Reflect.apply(r5, r6, [r2, r4]);
      r2 = r2.length;
      r2 = r3 + r2;
      r2 = r2 + r1;
      return r2;
    }, env);
  }

  return make0(void 0);
};
