// Metro 115 · PerformanceObserverEntryList
module.exports = function(H) {
  // F116
  function make116(env) {
    return H.capture(function module115(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = H.scope(env);
      r7 = metroRequire;
      r6[0] = r7;
      r4 = exports;
      r1 = dependencies;
      r6[1] = r1;
      r2 = make4063(r6);
      r6[12] = r2;
      r2 = make4064(r6);
      r6[13] = r2;
      r3 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r5 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r8, r9, [r4, r5, r2]);
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r5 = {enumerable: true, get: null};
      r2 = make4065(r6);
      r5.get = r2;
      r2 = "PerformanceEntry";
      r2 = Reflect.apply(r8, r9, [r4, r2, r5]);
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r5 = {enumerable: true, get: null};
      r2 = make4066(r6);
      r5.get = r2;
      r2 = "PerformanceEventTiming";
      r2 = Reflect.apply(r8, r9, [r4, r2, r5]);
      r0 = void 0;
      r4.PerformanceObserver = r0;
      r4.PerformanceObserverEntryList = r0;
      r4.PerformanceObserverEntryList_public = r0;
      r2 = r1[2];
      r8 = Reflect.apply(r7, r0, [r2]);
      r5 = r8.default;
      r2 = r1[3];
      r2 = Reflect.apply(r7, r0, [r2]);
      r2 = Reflect.apply(r5, r8, [r2]);
      r6[2] = r2;
      r2 = r1[2];
      r8 = Reflect.apply(r7, r0, [r2]);
      r5 = r8.default;
      r2 = r1[4];
      r2 = Reflect.apply(r7, r0, [r2]);
      r2 = Reflect.apply(r5, r8, [r2]);
      r5 = r1[2];
      r9 = Reflect.apply(r7, r0, [r5]);
      r8 = r9.default;
      r5 = r1[5];
      r5 = Reflect.apply(r7, r0, [r5]);
      r5 = Reflect.apply(r8, r9, [r5]);
      r6[3] = r5;
      r8 = r1[2];
      r10 = Reflect.apply(r7, r0, [r8]);
      r9 = r10.default;
      r8 = r1[6];
      r8 = Reflect.apply(r7, r0, [r8]);
      r8 = Reflect.apply(r9, r10, [r8]);
      r6[4] = r8;
      r8 = Symbol("#entries");
      r6[14] = r8;
      r8 = make4067(r6); r9 = r8.prototype;
      r11 = r9;
      r10 = "getEntries";
      r9 = make4068(r6);
      H.own(r11, r10, r9, false);
      r10 = "getEntriesByType";
      r9 = make4069(r6);
      H.own(r11, r10, r9, false);
      r10 = "getEntriesByName";
      r9 = make4070(r6);
      H.own(r11, r10, r9, false);
      r6[5] = r8;
      r4.PerformanceObserverEntryList = r8;
      r9 = make4071(r0);
      r4.PerformanceObserverEntryList_public = r9;
      r8 = r8.prototype;
      r9.prototype = r8;
      r9 = r2.default;
      r8 = "nativeObserverHandle";
      r8 = Reflect.apply(r9, r0, [r8]);
      r6[6] = r8;
      r9 = r2.default;
      r8 = "callback";
      r8 = Reflect.apply(r9, r0, [r8]);
      r6[7] = r8;
      r9 = r2.default;
      r8 = "type";
      r8 = Reflect.apply(r9, r0, [r8]);
      r6[8] = r8;
      r9 = r2.default;
      r8 = "calledAtLeastOnce";
      r8 = Reflect.apply(r9, r0, [r8]);
      r6[9] = r8;
      r9 = r2.default;
      r8 = "createNativeObserver";
      r8 = Reflect.apply(r9, r0, [r8]);
      r6[10] = r8;
      r8 = r2.default;
      r2 = "validateObserveOptions";
      r2 = Reflect.apply(r8, r0, [r2]);
      r6[11] = r2;
      r2 = make4072(r6); r8 = r2.prototype;
      r9 = r8;
      r10 = "observe";
      r8 = make4073(r6);
      H.own(r9, r10, r8, false);
      r10 = "disconnect";
      r8 = make4074(r6);
      H.own(r9, r10, r8, false);
      r8 = "takeRecords";
      r6 = make4075(r6);
      H.own(r9, r8, r6, false);
      r4.PerformanceObserver = r2;
      r4 = H.globalValue("Object");
      r3 = r4.freeze;
      r6 = r5.default;
      r5 = r6.getSupportedPerformanceEntryTypes;
      r6 = Reflect.apply(r5, r6, []);
      r5 = r6.map;
      r1 = r1[7];
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = r1.rawToPerformanceEntryType;
      r1 = Reflect.apply(r5, r6, [r1]);
      r1 = Reflect.apply(r3, r4, [r1]);
      r2.supportedEntryTypes = r1;
      return r0;
    }, env);
  }

  // F4063 · _createNativeObserver2
  function make4063(env) {
    return H.capture(function _createNativeObserver2() {
      const value = H.thisArg(this);
      const scope = H.scope(env);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = env[9];
      const value4 = get_default(value, value3);
      value4[value3] = false;
      const value5 = env[3];
      const get_default2 = value5.default;
      const get_createObserver = get_default2.createObserver;
      const value6 = make19381(scope);
      const value7 = Reflect.apply(get_createObserver, get_default2, [value6]);
      scope[0] = value7;
      return value7;
    }, env);
  }

  // F4064 · _validateObserveOptions2
  function make4064(env) {
    return H.capture(function _validateObserveOptions2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r1 = null;
            if (r4 == r1) { block = 322; continue; }
            r7 = r4.type;
            r3 = r4.entryTypes;
            r2 = r4.durationThreshold;
            r4 = r4.buffered;
            if (r7) { block = 72; continue; }
            if (r3) { block = 72; continue; }
            r5 = globalThis;
            r8 = H.globalValue("TypeError");
            r6 = void 0;
            r11 = "Failed to execute 'observe' on 'PerformanceObserver': An observe() call must include either entryTypes or type arguments.";
            r12 = r6;
            r5 = Reflect.construct(r8, [r11]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 72:
            if (!r3) { block = 81; continue; }
            if (r7) { block = 291; continue; }
          case 81:
            if (!r3) { block = 91; continue; }
            if (!(r4 == r1)) { block = 260; continue; }
          case 91:
            r6 = H.thisArg(this);
            r5 = env;
            r4 = r5[2];
            r8 = r4.default;
            r5 = r5[8];
            r0 = void 0;
            r8 = Reflect.apply(r8, r0, [r6, r5]);
            r9 = r8[r5];
            r8 = "multiple";
            if (!(r9 === r8)) { block = 132; continue; }
            if (r7) { block = 229; continue; }
          case 132:
            r4 = r4.default;
            r4 = Reflect.apply(r4, r0, [r6, r5]);
            r5 = r4[r5];
            r4 = "single";
            if (!(r5 === r4)) { block = 158; continue; }
            if (r3) { block = 198; continue; }
          case 158:
            if (!r3) { block = 165; continue; }
            if (!(r2 == r1)) { block = 167; continue; }
          case 165:
            return r0;
          case 167:
            r2 = globalThis;
            r4 = H.globalValue("TypeError");
            r3 = void 0;
            r11 = "Failed to execute 'observe' on 'PerformanceObserver': An observe() call must not include both entryTypes and durationThreshold arguments.";
            r12 = r3;
            r2 = Reflect.construct(r4, [r11]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
          case 198:
            r2 = globalThis;
            r4 = H.globalValue("Error");
            r3 = void 0;
            r11 = "Failed to execute 'observe' on 'PerformanceObserver': This PerformanceObserver has performed observe({type:...}, therefore it cannot perform observe({entryTypes:...})";
            r12 = r3;
            r2 = Reflect.construct(r4, [r11]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
          case 229:
            r2 = globalThis;
            r4 = H.globalValue("Error");
            r3 = void 0;
            r11 = "Failed to execute 'observe' on 'PerformanceObserver': This observer has performed observe({entryTypes:...}, therefore it cannot perform observe({type:...})";
            r12 = r3;
            r2 = Reflect.construct(r4, [r11]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
          case 260:
            r2 = globalThis;
            r4 = H.globalValue("TypeError");
            r3 = void 0;
            r11 = "Failed to execute 'observe' on 'PerformanceObserver': An observe() call must not include both entryTypes and buffered arguments.";
            r12 = r3;
            r2 = Reflect.construct(r4, [r11]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
          case 291:
            r2 = globalThis;
            r4 = H.globalValue("TypeError");
            r3 = void 0;
            r11 = "Failed to execute 'observe' on 'PerformanceObserver': An observe() call must not include both entryTypes and type arguments.";
            r12 = r3;
            r2 = Reflect.construct(r4, [r11]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
          case 322:
            r2 = globalThis;
            r4 = H.globalValue("TypeError");
            r3 = void 0;
            r11 = "Failed to execute 'observe' on 'PerformanceObserver': 1 argument required, but only 0 present.";
            r12 = r3;
            r2 = Reflect.construct(r4, [r11]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
        }
      }
    }, env);
  }

  // F4065 · get
  function make4065(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.PerformanceEntry;
    }, env);
  }

  // F4066 · get
  function make4066(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.PerformanceEventTiming;
    }, env);
  }

  // F4067 · PerformanceObserverEntryList
  function make4067(env) {
    return H.capture(function PerformanceObserverEntryList(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = new.target;
      r1 = r1.prototype;
      r1 = H.objectOf(r1);
      r2 = env;
      r3 = r2[14];
      r0 = r3 in r1;
      if (!(r0)) {
        r0 = void 0;
        H.own(r1, r3, r0, false);
        r2 = arg1;
        H.setPrivate(r1, r3, r2);
        return r1;
      }
      r4 = "Cannot initialize private field twice.";
      r1 = H.invalid(r4);
    }, env);
  }

  // F4068 · getEntries
  function make4068(env) {
    return H.capture(function getEntries() {
      "use strict";
      const value = env[14];
      return H.readPrivate(this, value);
    }, env);
  }

  // F4069 · getEntriesByType
  function make4069(env) {
    return H.capture(function getEntriesByType(arg1) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[14];
      const value2 = H.readPrivate(this, value);
      const get_filter = value2.filter;
      const value3 = make19382(scope);
      return Reflect.apply(get_filter, value2, [value3]);
    }, env);
  }

  // F4070 · getEntriesByName
  function make4070(env) {
    return H.capture(function getEntriesByName(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = this;
      r2 = env;
      r1 = H.scope(null);
      r4 = arg1;
      r1[0] = r4;
      r4 = arg2;
      r1[1] = r4;
      r0 = void 0;
      if (!(r4 === r0)) {
        r4 = r2[14];
        r6 = H.readPrivate(r3, r4);
        r5 = r6.filter;
        r4 = make19384(r1);
        r4 = Reflect.apply(r5, r6, [r4]);
        return r4;
      }
      r2 = r2[14];
      r3 = H.readPrivate(r3, r2);
      r2 = r3.filter;
      r1 = make19383(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F4071 · PerformanceObserverEntryList
  function make4071(env) {
    return H.capture(function PerformanceObserverEntryList() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'PerformanceObserverEntryList': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F4072 · PerformanceObserver
  function make4072(env) {
    return H.capture(function PerformanceObserver(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r1 = void 0;
      r5 = void 0;
      r4 = env;
      r2 = new.target;
      r2 = r2.prototype;
      r3 = H.objectOf(r2);
      r2 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = r4[11];
      r6 = {value: null};
      r10 = r4[13];
      r6.value = r10;
      r6 = Reflect.apply(r8, r9, [r3, r7, r6]);
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = r4[10];
      r6 = {value: null};
      r10 = r4[12];
      r6.value = r10;
      r6 = Reflect.apply(r8, r9, [r3, r7, r6]);
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = r4[6];
      r6 = {writable: true, value: null};
      r6 = Reflect.apply(r8, r9, [r3, r7, r6]);
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r6 = r4[7];
      r7 = {writable: true, value: void 0};
      r7 = Reflect.apply(r8, r9, [r3, r6, r7]);
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = r4[8];
      r7 = {writable: true, value: void 0};
      r7 = Reflect.apply(r9, r10, [r3, r8, r7]);
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = r4[9];
      r7 = {writable: true, value: false};
      r7 = Reflect.apply(r9, r10, [r3, r8, r7]);
      r5 = arguments.length;
      r0 = 0;
      if (!(r5 === r0)) {
        r5 = arg1;
        if (!(!(typeof r5 === "function"))) {
          r4 = r4[2];
          r4 = r4.default;
          r4 = Reflect.apply(r4, r1, [r3, r6]);
          r4[r6] = r5;
          return r3;
        }
        r5 = H.globalValue("TypeError");
        r4 = void 0;
        r13 = "Failed to construct 'PerformanceObserver': parameter 1 is not of type 'Function'.";
        r14 = r4;
        r3 = Reflect.construct(r5, [r13]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      r4 = H.globalValue("TypeError");
      r3 = void 0;
      r13 = "Failed to construct 'PerformanceObserver': 1 argument required, but only 0 present.";
      r14 = r3;
      r2 = Reflect.construct(r4, [r13]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F4073 · observe
  function make4073(env) {
    return H.capture(function observe(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = this;
            r6 = env;
            r7 = arg1;
            r2 = r6[2];
            r5 = r2.default;
            r4 = r6[11];
            r0 = void 0;
            r5 = Reflect.apply(r5, r0, [r3, r4]);
            r4 = r5[r4];
            r4 = Reflect.apply(r4, r5, [r7]);
            r4 = r2.default;
            r8 = r6[6];
            r4 = Reflect.apply(r4, r0, [r3, r8]);
            r4 = r4[r8];
            r1 = null;
            if (!(r4 == r1)) { block = 102; continue; }
            r4 = r2.default;
            r5 = Reflect.apply(r4, r0, [r3, r8]);
            r9 = r2.default;
            r4 = r6[10];
            r9 = Reflect.apply(r9, r0, [r3, r4]);
            r4 = r9[r4];
            r4 = Reflect.apply(r4, r9, []);
            r5[r8] = r4;
          case 102:
            r4 = r6[4];
            r5 = r4.default;
            r4 = r2.default;
            r4 = Reflect.apply(r4, r0, [r3, r8]);
            r4 = r4[r8];
            r5 = Reflect.apply(r5, r0, [r4]);
            r4 = r7.entryTypes;
            if (r4) { block = 267; continue; }
            r4 = r7.type;
            if (!r4) { block = 360; continue; }
            r4 = r2.default;
            r9 = r6[8];
            r8 = Reflect.apply(r4, r0, [r3, r9]);
            r4 = "single";
            r8[r9] = r4;
            r4 = r6[3];
            r9 = r4.default;
            r8 = r9.observe;
            r4 = {type: null, buffered: null, durationThreshold: null};
            r11 = r6[0];
            r10 = r6[1];
            r10 = r10[7];
            r10 = Reflect.apply(r11, r0, [r10]);
            r11 = r10.performanceEntryTypeToRaw;
            r10 = r7.type;
            r10 = Reflect.apply(r11, r0, [r10]);
            r4.type = r10;
            r10 = r7.buffered;
            r4.buffered = r10;
            r10 = r7.durationThreshold;
            r4.durationThreshold = r10;
            r4 = Reflect.apply(r8, r9, [r5, r4]);
            block = 360; continue;
          case 267:
            r2 = r2.default;
            r4 = r6[8];
            r3 = Reflect.apply(r2, r0, [r3, r4]);
            r2 = "multiple";
            r3[r4] = r2;
            r2 = r6[3];
            r4 = r2.default;
            r3 = r4.observe;
            r2 = {entryTypes: null};
            r8 = r7.entryTypes;
            r7 = r8.map;
            r9 = r6[0];
            r6 = r6[1];
            r6 = r6[7];
            r6 = Reflect.apply(r9, r0, [r6]);
            r6 = r6.performanceEntryTypeToRaw;
            r6 = Reflect.apply(r7, r8, [r6]);
            r2.entryTypes = r6;
            r2 = Reflect.apply(r3, r4, [r5, r2]);
          case 360:
            return r0;
        }
      }
    }, env);
  }

  // F4074 · disconnect
  function make4074(env) {
    return H.capture(function disconnect() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = this;
      r3 = env;
      r2 = r3[2];
      r4 = r2.default;
      r5 = r3[6];
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r6, r5]);
      r4 = r4[r5];
      r1 = null;
      if (!(r4 == r1)) {
        r3 = r3[3];
        r4 = r3.default;
        r3 = r4.disconnect;
        r2 = r2.default;
        r2 = Reflect.apply(r2, r0, [r6, r5]);
        r2 = r2[r5];
        r2 = Reflect.apply(r3, r4, [r2]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F4075 · takeRecords
  function make4075(env) {
    return H.capture(function takeRecords() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r10 = this;
      r4 = env;
      r7 = [];
      r5 = r4[2];
      r3 = r5.default;
      r9 = r4[6];
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r10, r9]);
      r6 = r3[r9];
      r2 = null;
      r3 = r7;
      if (!(r6 == r2)) {
        r6 = r4[3];
        r8 = r6.default;
        r6 = r8.takeRecords;
        r5 = r5.default;
        r5 = Reflect.apply(r5, r1, [r10, r9]);
        r5 = r5[r9];
        r2 = true;
        r6 = Reflect.apply(r6, r8, [r5, r2]);
        r3 = r7;
        if (r6) {
          r5 = r6.length;
          r0 = 0;
          r3 = r7;
          if (!(!(r5 > r0))) {
            r5 = r6.map;
            r7 = r4[0];
            r4 = r4[1];
            r4 = r4[7];
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.rawToPerformanceEntry;
            r3 = Reflect.apply(r5, r6, [r4]);
          }
        }
      }
      return r3;
    }, env);
  }

  // F19381
  function make19381(env) {
    return H.capture(function fn19381() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = env;
      r3 = env.p;
      r5 = r3[3];
      r7 = r5.default;
      r4 = r7.takeRecords;
      r11 = r6[0];
      r1 = true;
      r9 = Reflect.apply(r4, r7, [r11, r1]);
      if (r9) {
        r4 = r9.length;
        r8 = 0;
        if (!(r4 === r8)) {
          r7 = r9.map;
          r10 = r3[0];
          r4 = r3[1];
          r4 = r4[7];
          r0 = void 0;
          r4 = Reflect.apply(r10, r0, [r4]);
          r4 = r4.rawToPerformanceEntry;
          r9 = Reflect.apply(r7, r9, [r4]);
          r4 = r3[5];
          r7 = void 0;
          if (!(typeof r4 === "function")) {
            r14 = "Trying to call a non-function";
            r7 = H.invalid(r14);
          }
          r4 = r4.prototype;
          r7 = H.objectOf(r4);
          r4 = r3[14];
          r2 = r4 in r7;
          if (!(r2)) {
            H.own(r7, r4, r0, false);
            H.setPrivate(r7, r4, r9);
            r4 = r3[2];
            r9 = r4.default;
            r6 = r6[1];
            r10 = r3[9];
            r9 = Reflect.apply(r9, r0, [r6, r10]);
            r9 = r9[r10];
            r8 = 0;
            if (!(r9)) {
              r9 = r5.default;
              r5 = r9.getDroppedEntriesCount;
              r8 = Reflect.apply(r5, r9, [r11]);
              r9 = r4.default;
              r9 = Reflect.apply(r9, r0, [r6, r10]);
              r9[r10] = r1;
            }
            r4 = r4.default;
            r3 = r3[7];
            r5 = Reflect.apply(r4, r0, [r6, r3]);
            r4 = r5[r3];
            r3 = {droppedEntriesCount: null};
            r3.droppedEntriesCount = r8;
            r3 = Reflect.apply(r4, r5, [r7, r6, r3]);
            return r0;
          }
          r14 = "Cannot initialize private field twice.";
          r3 = H.invalid(r14);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19382
  function make19382(env) {
    return H.capture(function fn19382(arg1) {
      "use strict";
      const get_entryType = arg1.entryType;
      const value = env[0];
      return get_entryType === value;
    }, env);
  }

  // F19383
  function make19383(env) {
    return H.capture(function fn19383(arg1) {
      "use strict";
      const get_name = arg1.name;
      const value = env[0];
      return get_name === value;
    }, env);
  }

  // F19384
  function make19384(env) {
    return H.capture(function fn19384(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.name;
      r4 = r2[0];
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.entryType;
        r2 = r2[1];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  return make116(void 0);
};
