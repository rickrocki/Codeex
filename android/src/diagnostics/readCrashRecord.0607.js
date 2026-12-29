// Metro 607 · readCrashRecord
module.exports = function(H) {
  // F608
  function make608(env) {
    return H.capture(function module607(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make5824(void 0);
      scope[11] = make5825(scope);
      scope[12] = make5826(scope);
      scope[13] = make5827(scope);
      const fn_readCrashRecord = make5829(scope);
      scope[14] = fn_readCrashRecord;
      scope[15] = make5830(scope);
      scope[16] = make5832(scope);
      scope[17] = make5834(scope);
      scope[18] = make5835(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CRASH_FIELD_MAX = void 0;
      exports.CRASH_RECORD_KEY = void 0;
      exports.CRASH_TEXT_MAX = void 0;
      exports.acknowledgeCrashRecord = make5833(scope);
      exports.crashReportText = make5836(scope);
      exports.readCrashRecord = fn_readCrashRecord;
      exports.readPreviousCrashRecord = make5831(scope);
      exports.recordCrash = make5828(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      exports.CRASH_RECORD_KEY = "dsh.crashRecord.v1";
      scope[4] = "dsh.crashRecord.v1";
      exports.CRASH_FIELD_MAX = 6000;
      scope[5] = 6000;
      exports.CRASH_TEXT_MAX = 12000;
      scope[6] = 12000;
      scope[7] = "…";
      scope[8] = null;
      scope[9] = 0;
      return void 0;
    }, env);
  }

  // F5824 · isCrashKind
  function make5824(env) {
    return H.capture(function isCrashKind(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = "uncaught";
      r0 = r3 === r2;
      if (!(r0)) {
        r2 = "root";
        r0 = r3 === r2;
      }
      if (!(r0)) {
        r2 = "region";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F5825 · clip
  function make5825(env) {
    return H.capture(function clip(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r5 = arg2;
      r2 = r1.length;
      if (!(r2 <= r5)) {
        r2 = env;
        r4 = r1.slice;
        r3 = r2[7];
        r2 = r3.length;
        r2 = r5 - r2;
        r0 = 0;
        r2 = Reflect.apply(r4, r1, [r0, r2]);
        r2 = r2 + r3;
        return r2;
      }
      return r1;
    }, env);
  }

  // F5826 · optionalText
  function make5826(env) {
    return H.capture(function optionalText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arg1;
      if (!(!(typeof r6 === "string"))) {
        r3 = r6.length;
        r0 = 0;
        if (!(r3 === r0)) {
          r5 = env;
          r2 = r5[5];
          r4 = r6.length;
          r3 = r6;
          if (!(r4 <= r2)) {
            r4 = r6.slice;
            r5 = r5[7];
            r7 = r5.length;
            r1 = r2 - r7;
            r4 = Reflect.apply(r4, r6, [r0, r1]);
            r3 = r4 + r5;
          }
          return r3;
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F5827 · parseCrashRecord
  function make5827(env) {
    return H.capture(function parseCrashRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r4 = void 0;
              r1 = void 0;
              if (r5) { block = 14; continue; }
              r0 = null;
              return r0;
            case 14:
              handler = 416;
              r0 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r1 = Reflect.apply(r2, r3, [r5]);
              handler = -1;
              r2 = r1;
              if (!r2) { block = 412; continue; }
              r2 = r1;
              if (!(typeof r2 === "object")) { block = 412; continue; }
              r5 = H.globalValue("Array");
              r3 = r5.isArray;
              r2 = r1;
              r2 = Reflect.apply(r3, r5, [r2]);
              if (r2) { block = 412; continue; }
              r2 = r1.at;
              if (!(typeof r2 === "number")) { block = 408; continue; }
              r3 = H.globalValue("Number");
              r2 = r3.isFinite;
              r0 = r1.at;
              r0 = Reflect.apply(r2, r3, [r0]);
              if (!r0) { block = 408; continue; }
              r0 = r1.at;
              r3 = 0;
              if (r0 <= r3) { block = 408; continue; }
              r0 = r1.message;
              if (!(typeof r0 === "string")) { block = 404; continue; }
              r0 = r1.message;
              r0 = r0.length;
              if (r0 === r3) { block = 404; continue; }
              r0 = env;
              r2 = r0[10];
              r0 = r1.kind;
              r0 = Reflect.apply(r2, r4, [r0]);
              if (r0) { block = 185; continue; }
              r0 = null;
              return r0;
            case 185:
              handler = -1;
              r0 = {at: null, kind: null, message: null, acknowledged: null};
              r2 = r1.at;
              r0.at = r2;
              r2 = r1.kind;
              r0.kind = r2;
              r2 = r1.message;
              r0.message = r2;
              r4 = r1.acknowledged;
              r2 = true;
              r2 = r4 === r2;
              r0.acknowledged = r2;
              r2 = r1.stack;
              if (!(typeof r2 === "string")) { block = 279; continue; }
              r2 = r1.stack;
              r2 = r2.length;
              if (!(r2 > r3)) { block = 279; continue; }
              r2 = r1.stack;
              r0.stack = r2;
            case 279:
              handler = -1;
              r2 = r1.componentStack;
              if (!(typeof r2 === "string")) { block = 320; continue; }
              r2 = r1.componentStack;
              r2 = r2.length;
              if (!(r2 > r3)) { block = 320; continue; }
              r2 = r1.componentStack;
              r0.componentStack = r2;
            case 320:
              handler = -1;
              r2 = r1.appVersion;
              if (!(typeof r2 === "string")) { block = 361; continue; }
              r2 = r1.appVersion;
              r2 = r2.length;
              if (!(r2 > r3)) { block = 361; continue; }
              r2 = r1.appVersion;
              r0.appVersion = r2;
            case 361:
              handler = -1;
              r2 = r1.runtimeVersion;
              if (!(typeof r2 === "string")) { block = 402; continue; }
              r2 = r1.runtimeVersion;
              r2 = r2.length;
              if (!(r2 > r3)) { block = 402; continue; }
              r1 = r1.runtimeVersion;
              r0.runtimeVersion = r1;
            case 402:
              handler = -1;
              return r0;
            case 404:
              handler = -1;
              r0 = null;
              return r0;
            case 408:
              handler = -1;
              r0 = null;
              return r0;
            case 412:
              handler = -1;
              r0 = null;
              return r0;
            case 416:
              handler = -1;
              r0 = caught;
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

  // F5828 · recordCrash
  function make5828(env) {
    return H.capture(function recordCrash(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r7 = void 0;
              r4 = void 0;
              r3 = void 0;
              r6 = void 0;
              r1 = void 0;
              handler = 426;
              r8 = arg1;
              if (!r8) { block = 424; continue; }
              if (!(typeof r8 === "object")) { block = 424; continue; }
              r2 = env;
              r9 = r2[10];
              r5 = r8.kind;
              r5 = Reflect.apply(r9, r0, [r5]);
              if (r5) { block = 51; continue; }
              handler = -1;
              return r0;
            case 51:
              handler = 426;
              r10 = r2[11];
              r5 = r8.message;
              r14 = "";
              r9 = r14;
              if (!(typeof r5 === "string")) { block = 80; continue; }
              r9 = r8.message;
            case 80:
              handler = 426;
              r5 = r2[5];
              r9 = Reflect.apply(r10, r0, [r9, r5]);
              r7 = r9;
              r5 = r9.trim;
              r5 = Reflect.apply(r5, r9, []);
              r9 = r5.length;
              r5 = 0;
              if (r9 === r5) { block = 422; continue; }
              r10 = r2[12];
              r5 = r8.stack;
              r9 = Reflect.apply(r10, r0, [r5]);
              r4 = r9;
              r5 = r8.componentStack;
              r3 = Reflect.apply(r10, r0, [r5]);
              r13 = r8.kind;
              r12 = r7;
              r5 = null;
              r11 = r9;
              if (!(r11 == r5)) { block = 165; continue; }
              r11 = r14;
            case 165:
              handler = 426;
              r5 = globalThis;
              r9 = H.globalValue("HermesInternal");
              r10 = r9.concat;
              r9 = "\u0000";
              r20 = r14;
              r19 = r13;
              r18 = r9;
              r17 = r12;
              r16 = r9;
              r15 = r11;
              r10 = Reflect.apply(r10, r20, [r19, r18, r17, r16, r15]);
              r6 = r10;
              r9 = r2[8];
              if (r10 === r9) { block = 420; continue; }
              r2[8] = r6;
              r9 = r2[9];
              r6 = 1;
              r6 = r9 + r6;
              r2[9] = r6;
              r6 = {at: null, kind: null, message: null, appVersion: null, runtimeVersion: null, acknowledged: false};
              r10 = H.globalValue("Date");
              r9 = r10.now;
              r9 = Reflect.apply(r9, r10, []);
              r6.at = r9;
              r8 = r8.kind;
              r6.kind = r8;
              r6.message = r7;
              r8 = r2[0];
              r7 = r2[1];
              r9 = r7[3];
              r9 = Reflect.apply(r8, r0, [r9]);
              r9 = r9.APP_VERSION;
              r6.appVersion = r9;
              r7 = r7[3];
              r7 = Reflect.apply(r8, r0, [r7]);
              r7 = r7.RUNTIME_VERSION;
              r6.runtimeVersion = r7;
              r1 = r6;
              r6 = r4;
              if (r6 === r0) { block = 346; continue; }
              r6 = r1;
              r6.stack = r4;
            case 346:
              handler = 426;
              r4 = r3;
              if (r4 === r0) { block = 362; continue; }
              r4 = r1;
              r4.componentStack = r3;
            case 362:
              handler = 426;
              r3 = r2[3];
              r4 = r3.default;
              r3 = r4.setItem;
              r2 = r2[4];
              r6 = H.globalValue("JSON");
              r5 = r6.stringify;
              r1 = Reflect.apply(r5, r6, [r1]);
              r3 = Reflect.apply(r3, r4, [r2, r1]);
              r2 = r3.catch;
              r1 = make20263(r0);
              r1 = Reflect.apply(r2, r3, [r1]);
              block = 428; continue;
            case 420:
              handler = -1;
              return r0;
            case 422:
              handler = -1;
              return r0;
            case 424:
              handler = -1;
              return r0;
            case 426:
              handler = -1;
              r1 = caught;
            case 428:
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

  // F5829 · readCrashRecord
  function make5829(env) {
    return H.capture(function readCrashRecord() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[15];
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

  // F5830 · _readCrashRecord
  function make5830(env) {
    return H.capture(function _readCrashRecord() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make20264(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[15] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F5831 · readPreviousCrashRecord
  function make5831(env) {
    return H.capture(function readPreviousCrashRecord() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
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

  // F5832 · _readPreviousCrashRecord
  function make5832(env) {
    return H.capture(function _readPreviousCrashRecord() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make20265(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F5833 · acknowledgeCrashRecord
  function make5833(env) {
    return H.capture(function acknowledgeCrashRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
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

  // F5834 · _acknowledgeCrashRecord
  function make5834(env) {
    return H.capture(function _acknowledgeCrashRecord() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make20266(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F5835 · isoAt
  function make5835(env) {
    return H.capture(function isoAt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              if (!(typeof r2 === "number")) { block = 85; continue; }
              r0 = globalThis;
              r3 = H.globalValue("Number");
              r1 = r3.isFinite;
              r1 = Reflect.apply(r1, r3, [r2]);
              if (!r1) { block = 85; continue; }
              handler = 68;
              r1 = H.globalValue("Date");
              r3 = void 0;
              r5 = r3;
              r4 = r2;
              r1 = Reflect.construct(r1, [r4]);
              r3 = H.isObject(r1) ? r1 : r3;
              r1 = r3.toISOString;
              r1 = Reflect.apply(r1, r3, []);
              handler = -1;
              return r1;
            case 68:
              handler = -1;
              r1 = caught;
              r1 = H.globalValue("String");
              r0 = void 0;
              r0 = Reflect.apply(r1, r0, [r2]);
              return r0;
            case 85:
              handler = -1;
              r0 = "";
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

  // F5836 · crashReportText
  function make5836(env) {
    return H.capture(function crashReportText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r1 = void 0;
              r4 = void 0;
              r8 = void 0;
              r9 = void 0;
              handler = 514;
              r2 = arg1;
              if (!r2) { block = 508; continue; }
              if (!(typeof r2 === "object")) { block = 508; continue; }
              r0 = env;
              r1 = [];
              r6 = r0[18];
              r5 = r2.at;
              r5 = Reflect.apply(r6, r3, [r5]);
              r4 = r5;
              if (!r5) { block = 94; continue; }
              r6 = r1;
              r5 = r6.push;
              r10 = r4;
              r4 = globalThis;
              r4 = H.globalValue("HermesInternal");
              r7 = r4.concat;
              r4 = "at: ";
              r4 = Reflect.apply(r7, r4, [r10]);
              r4 = Reflect.apply(r5, r6, [r4]);
            case 94:
              handler = 514;
              r5 = r0[10];
              r4 = r2.kind;
              r4 = Reflect.apply(r5, r3, [r4]);
              if (!r4) { block = 153; continue; }
              r6 = r1;
              r5 = r6.push;
              r10 = r2.kind;
              r4 = globalThis;
              r4 = H.globalValue("HermesInternal");
              r7 = r4.concat;
              r4 = "kind: ";
              r4 = Reflect.apply(r7, r4, [r10]);
              r4 = Reflect.apply(r5, r6, [r4]);
            case 153:
              handler = 514;
              r5 = r2.appVersion;
              r6 = "";
              r4 = r6;
              if (!(typeof r5 === "string")) { block = 180; continue; }
              r4 = r2.appVersion;
            case 180:
              handler = 514;
              r8 = r4;
              r5 = r2.runtimeVersion;
              r4 = r6;
              if (!(typeof r5 === "string")) { block = 206; continue; }
              r4 = r2.runtimeVersion;
            case 206:
              handler = 514;
              r9 = r4;
              r4 = r8;
              if (!r4) { block = 302; continue; }
              r7 = r1;
              r5 = r7.push;
              r4 = r9;
              r13 = r8;
              r8 = globalThis;
              if (r4) { block = 258; continue; }
              r4 = H.globalValue("HermesInternal");
              r10 = r4.concat;
              r4 = "app: ";
              r4 = Reflect.apply(r10, r4, [r13]);
              block = 297; continue;
            case 258:
              handler = 514;
              r15 = r9;
              r8 = H.globalValue("HermesInternal");
              r11 = r8.concat;
              r14 = ")";
              r16 = " (runtime ";
              r18 = "app: ";
              r17 = r13;
              r4 = Reflect.apply(r11, r18, [r17, r16, r15, r14]);
            case 297:
              handler = 514;
              r4 = Reflect.apply(r5, r7, [r4]);
            case 302:
              handler = 514;
              r4 = r2.message;
              if (!(typeof r4 === "string")) { block = 373; continue; }
              r4 = r2.message;
              r5 = r4.length;
              r4 = 0;
              if (!(r5 > r4)) { block = 373; continue; }
              r7 = r1;
              r5 = r7.push;
              r9 = r2.message;
              r4 = globalThis;
              r4 = H.globalValue("HermesInternal");
              r8 = r4.concat;
              r4 = "message: ";
              r4 = Reflect.apply(r8, r4, [r9]);
              r4 = Reflect.apply(r5, r7, [r4]);
            case 373:
              handler = 514;
              r4 = r2.stack;
              if (!(typeof r4 === "string")) { block = 424; continue; }
              r4 = r2.stack;
              r5 = r4.length;
              r4 = 0;
              if (!(r5 > r4)) { block = 424; continue; }
              r7 = r1;
              r5 = r7.push;
              r4 = r2.stack;
              r4 = Reflect.apply(r5, r7, [r6, r4]);
            case 424:
              handler = 514;
              r4 = r2.componentStack;
              if (!(typeof r4 === "string")) { block = 475; continue; }
              r4 = r2.componentStack;
              r5 = r4.length;
              r4 = 0;
              if (!(r5 > r4)) { block = 475; continue; }
              r5 = r1;
              r4 = r5.push;
              r2 = r2.componentStack;
              r2 = Reflect.apply(r4, r5, [r6, r2]);
            case 475:
              handler = 514;
              r2 = r0[11];
              r5 = r1;
              r4 = r5.join;
              r1 = "\n";
              r1 = Reflect.apply(r4, r5, [r1]);
              r0 = r0[6];
              r0 = Reflect.apply(r2, r3, [r1, r0]);
              handler = -1;
              return r0;
            case 508:
              handler = -1;
              r0 = "";
              return r0;
            case 514:
              handler = -1;
              r0 = caught;
              r0 = "";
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

  // F20263
  function make20263(env) {
    return H.capture(function fn20263() {
      return void 0;
    }, env);
  }

  // F20264
  function make20264(env) {
    return H.capture(function fn20264() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make30804(scope));
    }, env);
  }

  // F20265
  function make20265(env) {
    return H.capture(function fn20265() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make30805(scope));
    }, env);
  }

  // F20266
  function make20266(env) {
    return H.capture(function fn20266(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make30806(scope));
    }, env);
  }

  // F30804 · ?anon_0_
  function make30804(env) {
    return H.capture(function fn30804() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 320; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 286; continue; }
            case 49:
              handler = 258;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r10 === r6) { block = 159; continue; }
              if (r5 === r6) { block = 140; continue; }
              if (r3 === r5) { block = 131; continue; }
              if (r3 === r4) { block = 108; continue; }
              r6 = r1[0];
              r11 = Reflect.apply(r6, r8, [r0]);
              r1[2] = r10;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 108:
              handler = 258;
              r1[2] = r10;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 131:
              handler = 258;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 140:
              handler = 258;
              r1[2] = r10;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 159:
              handler = 258;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 230; continue; }
              r1[2] = r5;
              r6 = r9[13];
              r1[0] = r6;
              r6 = r9[3];
              r12 = r6.default;
              r11 = r12.getItem;
              r6 = r9[4];
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 230:
              handler = 258;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 249:
              handler = 258;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 258:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 277; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 277:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 286:
              handler = -1;
              if (r3 === r5) { block = 318; continue; }
              if (r3 === r4) { block = 306; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 306:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 318:
              handler = -1;
              throw r0;
            case 320:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F30805 · ?anon_0_
  function make30805(env) {
    return H.capture(function fn30805() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 308; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 271; continue; }
              handler = 260;
              r2 = r4;
              r1[3] = r4;
              r5 = r1[2];
              r10 = 0;
              if (r10 === r5) { block = 140; continue; }
              r5 = 1;
              if (r3 === r5) { block = 131; continue; }
              if (r3 === r4) { block = 112; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[9];
              r7 = null;
              if (!(r8 === r10)) { block = 93; continue; }
              r7 = r5[0];
            case 93:
              handler = 260;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 112:
              handler = 260;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 131:
              handler = 260;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 140:
              handler = 260;
              r5 = 1;
              if (r3 === r5) { block = 251; continue; }
              if (r3 === r4) { block = 232; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9 = r7[9];
              if (!(r9 === r10)) { block = 217; continue; }
              r7 = r7[14];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 217:
              handler = 260;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 232:
              handler = 260;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 251:
              handler = 260;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 260:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 271:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 306; continue; }
              if (r3 === r4) { block = 294; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 294:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 306:
              handler = -1;
              throw r0;
            case 308:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F30806 · ?anon_0_
  function make30806(env) {
    return H.capture(function fn30806(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 582; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = globalThis;
              r8 = true;
              if (r6 === r7) { block = 548; continue; }
            case 53:
              handler = 520;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r12 === r6) { block = 411; continue; }
              if (r5 === r6) { block = 388; continue; }
              if (r4 === r6) { block = 131; continue; }
              if (r3 === r5) { block = 122; continue; }
              if (r3 === r4) { block = 99; continue; }
              r1[3] = r12;
              block = 392; continue;
            case 99:
              handler = 520;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 122:
              handler = 520;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 131:
              handler = 520;
              if (r3 === r5) { block = 379; continue; }
              if (r3 === r4) { block = 356; continue; }
              r6 = r1[1];
              r6[2] = r0;
              r13 = r6[2];
              if (!r13) { block = 333; continue; }
              r13 = r6[2];
              r13 = r13.at;
              r6 = r6[0];
              if (!(r13 === r6)) { block = 333; continue; }
              r6 = r1[1];
              r6 = r6[2];
              r6 = r6.acknowledged;
              if (r6) { block = 333; continue; }
              r18 = r1[1];
              r6 = r1[2];
              r14 = r6[9];
              r13 = r18[1];
              if (!(r14 === r13)) { block = 310; continue; }
              r13 = r6[3];
              r15 = r13.default;
              r14 = r15.setItem;
              r13 = r6[4];
              r17 = H.globalValue("JSON");
              r16 = r17.stringify;
              r6 = {};
              r19 = r18[2];
              r20 = r6;
              r18 = H.spread(r20, r19);
              H.own(r6, "acknowledged", r8);
              r6 = Reflect.apply(r16, r17, [r6]);
              r13 = Reflect.apply(r14, r15, [r13, r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 310:
              handler = 520;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 333:
              handler = 520;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 356:
              handler = 520;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 379:
              handler = 520;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 388:
              handler = 520;
              r1[3] = r12;
            case 392:
              handler = 520;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 411:
              handler = 520;
              if (r3 === r5) { block = 511; continue; }
              if (r3 === r4) { block = 492; continue; }
              r1[2] = r11;
              r13 = H.scope(null);
              r1[1] = r13;
              r6 = r1[0];
              r13[0] = r6;
              r13[2] = r10;
              r1[3] = r5;
              r6 = r11[9];
              r13[1] = r6;
              r6 = r11[14];
              r13 = Reflect.apply(r6, r10, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 492:
              handler = 520;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 511:
              handler = 520;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 520:
              handler = -1;
              r6 = caught;
              r13 = r1[3];
              if (r12 === r13) { block = 539; continue; }
              r1[4] = r5;
              block = 53; continue;
            case 539:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 548:
              handler = -1;
              if (r3 === r5) { block = 580; continue; }
              if (r3 === r4) { block = 568; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 568:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 580:
              handler = -1;
              throw r0;
            case 582:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make608(void 0);
};
