// Metro 2715 · appendDebugEvent
module.exports = function(H) {
  // F2716
  function make2716(env) {
    return H.capture(function module2715(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEBUG_MAX_EVENTS = void 0;
      exports.appendDebugEvent = make18053(scope);
      exports.clockOf = make18054(void 0);
      exports.dropReasonKey = make18056(void 0);
      exports.parseDebugLine = make18055(void 0);
      exports.DEBUG_MAX_EVENTS = 200;
      scope[0] = 200;
      return void 0;
    }, env);
  }

  // F18053 · appendDebugEvent
  function make18053(env) {
    return H.capture(function appendDebugEvent(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = [];
      r2 = arg2;
      r4[0] = r2;
      r5 = 1;
      r6 = arg1;
      r7 = r4;
      r0 = H.append(r7, r6, r5);
      r3 = r4.length;
      r2 = env;
      r1 = r2[0];
      r2 = r4;
      if (!(!(r3 > r1))) {
        r3 = r4.slice;
        r0 = 0;
        r2 = Reflect.apply(r3, r4, [r0, r1]);
      }
      return r2;
    }, env);
  }

  // F18054 · clockOf
  function make18054(env) {
    return H.capture(function clockOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = globalThis;
      r5 = H.globalValue("Date");
      r4 = void 0;
      r13 = arg1;
      r14 = r4;
      r3 = Reflect.construct(r5, [r13]);
      r4 = H.isObject(r3) ? r3 : r4;
      r3 = r4.getHours;
      r6 = Reflect.apply(r3, r4, []);
      r0 = 10;
      if (!(r6 < r0)) {
        r3 = H.globalValue("String");
        r1 = void 0;
        r7 = Reflect.apply(r3, r1, [r6]);
      } else {
        r3 = H.globalValue("HermesInternal");
        r5 = r3.concat;
        r3 = "0";
        r7 = Reflect.apply(r5, r3, [r6]);
      }
      r3 = r4.getMinutes;
      r8 = Reflect.apply(r3, r4, []);
      if (!(r8 < r0)) {
        r3 = H.globalValue("String");
        r1 = void 0;
        r6 = Reflect.apply(r3, r1, [r8]);
      } else {
        r3 = H.globalValue("HermesInternal");
        r5 = r3.concat;
        r3 = "0";
        r6 = Reflect.apply(r5, r3, [r8]);
      }
      r3 = r4.getSeconds;
      r8 = Reflect.apply(r3, r4, []);
      if (!(r8 < r0)) {
        r3 = H.globalValue("String");
        r1 = void 0;
        r5 = Reflect.apply(r3, r1, [r8]);
      } else {
        r3 = H.globalValue("HermesInternal");
        r4 = r3.concat;
        r3 = "0";
        r5 = Reflect.apply(r4, r3, [r8]);
      }
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r3 = ":";
      r14 = "";
      r13 = r7;
      r12 = r3;
      r11 = r6;
      r10 = r3;
      r9 = r5;
      r2 = Reflect.apply(r4, r14, [r13, r12, r11, r10, r9]);
      return r2;
    }, env);
  }

  // F18055 · parseDebugLine
  function make18055(env) {
    return H.capture(function parseDebugLine(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r0 = void 0;
              if (!(typeof r4 === "string")) { block = 237; continue; }
              r2 = r4.includes;
              r1 = "\"debug\"";
              r1 = Reflect.apply(r2, r4, [r1]);
              if (!r1) { block = 237; continue; }
              handler = 231;
              r1 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r0 = Reflect.apply(r2, r3, [r4]);
              handler = -1;
              r2 = r0;
              if (!r2) { block = 227; continue; }
              r2 = r0;
              if (!(typeof r2 === "object")) { block = 227; continue; }
              r3 = H.globalValue("Array");
              r2 = r3.isArray;
              r1 = r0;
              r1 = Reflect.apply(r2, r3, [r1]);
              if (r1) { block = 227; continue; }
              r2 = r0;
              r1 = r2.kind;
              r0 = "debug";
              if (!(r1 === r0)) { block = 223; continue; }
              r1 = r2.level;
              r0 = "error";
              if (r1 === r0) { block = 160; continue; }
              r1 = r2.level;
              r0 = "warn";
              if (r1 === r0) { block = 160; continue; }
              r3 = r2.level;
              r1 = "log";
              r0 = "info";
              if (!(r3 === r0)) { block = 166; continue; }
            case 160:
              handler = -1;
              r1 = r2.level;
            case 166:
              handler = -1;
              r0 = {level: null, text: null};
              r0.level = r1;
              r3 = r2.text;
              r1 = "";
              if (!(typeof r3 === "string")) { block = 217; continue; }
              r5 = r2.text;
              r4 = r5.slice;
              r3 = 1000;
              r2 = 0;
              r1 = Reflect.apply(r4, r5, [r2, r3]);
            case 217:
              handler = -1;
              r0.text = r1;
              return r0;
            case 223:
              handler = -1;
              r0 = null;
              return r0;
            case 227:
              handler = -1;
              r0 = null;
              return r0;
            case 231:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 237:
              handler = -1;
              r0 = null;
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

  // F18056 · dropReasonKey
  function make18056(env) {
    return H.capture(function dropReasonKey(arg1) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "extensions.debug.drop.", [arg1]);
    }, env);
  }

  return make2716(void 0);
};
