// Metro 2404 · flushNativeActionTrace
module.exports = function(H) {
  // F2405
  function make2405(env) {
    return H.capture(function module2404(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make16609(scope);
      scope[5] = make16614(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.flushNativeActionTrace = make16613(scope);
      exports.pauseNativeActionTrace = make16611(scope);
      exports.startNativeActionTrace = make16610(scope);
      exports.traceNativeMediaPicker = make16612(scope);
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

  // F16609 · moduleOf
  function make16609(env) {
    return H.capture(function moduleOf() {
      var r0, r1, r2, r3, r4;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r2 = r1.DSHFrameTrace;
      r0 = null;
      r0 = r2 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r2.startAction;
      }
      r1 = void 0;
      if (!(!(typeof r3 === "function"))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F16610 · startNativeActionTrace
  function make16610(env) {
    return H.capture(function startNativeActionTrace(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r6 = env;
      r7 = r6[3];
      r7 = r7.NativeModules;
      r7 = r7.DSHFrameTrace;
      r4 = null;
      r5 = r7 == r4;
      r3 = void 0;
      r8 = void 0;
      if (!(r5)) {
        r8 = r7.startAction;
      }
      r9 = void 0;
      if (!(!(typeof r8 === "function"))) {
        r9 = r7;
      }
      r10 = r6[0];
      r6 = r6[1];
      r7 = r6[3];
      r7 = Reflect.apply(r10, r3, [r7]);
      r11 = r7.traceMark;
      r0 = 0;
      if (r9) {
        r0 = 1;
      }
      r8 = "unavailable";
      if (r9) {
        r8 = "native-clock";
      }
      r15 = "observer:native";
      r16 = void 0;
      r14 = r0;
      r13 = 0;
      r12 = r8;
      r7 = Reflect.apply(r11, r16, [r15, r14, r13, r12]);
      if (!(r9 == r4)) {
        r8 = arg1;
        r7 = r9.startAction;
        r6 = r6[3];
        r6 = Reflect.apply(r10, r3, [r6]);
        r6 = r6.actionTraceStartedAt;
        r6 = Reflect.apply(r6, r3, []);
        r6 = Reflect.apply(r7, r9, [r6, r8]);
      }
      return r3;
    }, env);
  }

  // F16611 · pauseNativeActionTrace
  function make16611(env) {
    return H.capture(function pauseNativeActionTrace(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r3 = r3[3];
      r3 = r3.NativeModules;
      r3 = r3.DSHFrameTrace;
      r1 = null;
      r2 = r3 == r1;
      r0 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r3.startAction;
      }
      r5 = void 0;
      if (!(!(typeof r4 === "function"))) {
        r5 = r3;
      }
      if (!(r5 == r1)) {
        r4 = arg1;
        r3 = r5.pauseAction;
        r3 = Reflect.apply(r3, r5, [r4]);
      }
      return r0;
    }, env);
  }

  // F16612 · traceNativeMediaPicker
  function make16612(env) {
    return H.capture(function traceNativeMediaPicker(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r3 = r3[3];
      r3 = r3.NativeModules;
      r3 = r3.DSHFrameTrace;
      r1 = null;
      r2 = r3 == r1;
      r0 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r3.startAction;
      }
      r5 = void 0;
      if (!(!(typeof r4 === "function"))) {
        r5 = r3;
      }
      if (!(r5 == r1)) {
        r4 = arg1;
        r3 = r5.watchMediaPicker;
        r3 = Reflect.apply(r3, r5, [r4]);
      }
      return r0;
    }, env);
  }

  // F16613 · flushNativeActionTrace
  function make16613(env) {
    return H.capture(function flushNativeActionTrace() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F16614 · _flushNativeActionTrace
  function make16614(env) {
    return H.capture(function _flushNativeActionTrace() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27166(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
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

  // F27166
  function make27166(env) {
    return H.capture(function fn27166() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      const value2 = arguments[1];
      scope[1] = value2;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      const value3 = H.generator(make34112(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F34112 · ?anon_0_
  function make34112(env) {
    return H.capture(function fn34112() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1164; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r21 = r2;
              r7 = 3;
              r20 = 4;
              r5 = 1;
              r19 = 0;
              r18 = void 0;
              r16 = env.p;
              r15 = globalThis;
              r14 = "observer:native-error";
              r13 = "finish";
              r12 = "drain";
              r11 = "observer:native-drain";
              r10 = "ms";
              r9 = " buffered=";
              r8 = "";
              if (r21 === r7) { block = 1130; continue; }
            case 88:
              handler = 1082;
              r2 = r4;
              r1[9] = r4;
              r21 = r1[8];
              if (r19 === r21) { block = 933; continue; }
              if (r5 === r21) { block = 763; continue; }
              if (r4 === r21) { block = 638; continue; }
              if (r7 === r21) { block = 144; continue; }
              r21 = r1[6];
              r6 = r21;
              r1[7] = r19;
              r22 = r1[2];
              H.close(r22, true);
              throw r21;
            case 144:
              handler = 1082;
              if (r3 === r5) { block = 629; continue; }
              if (r3 === r4) { block = 606; continue; }
              r21 = r1[4];
              r21[3] = r0;
              r1[7] = r19;
              r22 = r21[3];
              r22 = r22.run;
              r21 = r21[1];
              if (!(r22 === r21)) { block = 587; continue; }
              r21 = r1[4];
              r21 = r21[3];
              r21 = r21.rows;
              r1[3] = r21;
              r22 = r21;
              r21 = H.begin(r22);
              r1[3] = r22;
              r1[2] = r21;
            case 223:
              handler = 1082;
              r22 = r1[3];
              r21 = r1[2];
              step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
              r1[2] = r21;
              if (r21 === r18) { block = 475; continue; }
              r21 = r1[4];
              r22 = r1[5];
              r1[7] = r4;
              r21[4] = r23;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r18, [r22]);
              r29 = r22.actionTraceUi;
              r28 = r21[1];
              r22 = r21[4];
              r27 = r22.at;
              r22 = r21[4];
              r26 = r22.tag;
              r22 = r21[4];
              r25 = r22.a;
              r22 = r21[4];
              r37 = r22.b;
              r22 = r21[4];
              r36 = r22.ms;
              r22 = r21[4];
              r31 = r22.detail;
              r32 = H.globalValue("Math");
              r30 = r32.max;
              r22 = r21[3];
              r33 = r22.sentAt;
              r22 = r21[4];
              r22 = r22.at;
              r33 = r33 - r22;
              r22 = r21[4];
              r22 = r22.ms;
              r22 = r33 - r22;
              r30 = Reflect.apply(r30, r32, [r19, r22]);
              r22 = r30.toFixed;
              r39 = Reflect.apply(r22, r30, [r19]);
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r42 = r8;
              r41 = r31;
              r40 = r9;
              r38 = r10;
              r35 = Reflect.apply(r22, r42, [r41, r40, r39, r38]);
              r21 = r21[3];
              r34 = r21.sentAt;
              r42 = void 0;
              r41 = r28;
              r40 = r27;
              r39 = r26;
              r38 = r25;
              r21 = Reflect.apply(r29, r42, [r41, r40, r39, r38, r37, r36, r35, r34]);
              r1[7] = r19;
              block = 223; continue;
            case 475:
              handler = 1082;
              r21 = r1[4];
              r22 = r1[5];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r18, [r22]);
              r26 = r22.actionTraceUi;
              r41 = r21[1];
              r22 = r21[3];
              r40 = r22.sentAt;
              r22 = r21[3];
              r22 = r22.rows;
              r38 = r22.length;
              r22 = r21[3];
              r37 = r22.dropped;
              r21 = r21[3];
              r34 = r21.sentAt;
              r42 = void 0;
              r39 = r11;
              r36 = 0;
              r35 = void 0;
              r21 = Reflect.apply(r26, r42, [r41, r40, r39, r38, r37, r36, r35, r34]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 587:
              handler = 1082;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 606:
              handler = 1082;
              r1[7] = r19;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 629:
              handler = 1082;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 638:
              handler = 1082;
              r21 = r1[4];
              r22 = r1[5];
              r1[7] = r19;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r18, [r22]);
              r25 = r22.actionTraceUi;
              r24 = r21[1];
              r23 = H.globalValue("Date");
              r22 = r23.now;
              r23 = Reflect.apply(r22, r23, []);
              r21 = r21[0];
              r22 = r12;
              if (!r21) { block = 705; continue; }
              r22 = r13;
            case 705:
              handler = 1082;
              r26 = H.globalValue("Date");
              r21 = r26.now;
              r34 = Reflect.apply(r21, r26, []);
              r42 = void 0;
              r41 = r24;
              r40 = r23;
              r39 = r14;
              r38 = 0;
              r37 = 0;
              r36 = 0;
              r35 = r22;
              r21 = Reflect.apply(r25, r42, [r41, r40, r39, r38, r37, r36, r35, r34]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 763:
              handler = 1082;
              if (r3 === r5) { block = 924; continue; }
              if (r3 === r4) { block = 905; continue; }
              r21 = r1[4];
              r22 = r1[5];
              r22 = r22[4];
              r22 = Reflect.apply(r22, r18, []);
              r21[2] = r22;
              r21 = r21[2];
              if (r21) { block = 823; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 823:
              handler = 1082;
              r21 = r1[4];
              r1[7] = r5;
              r22 = r21[0];
              r24 = r21[2];
              if (r22) { block = 861; continue; }
              r23 = r24.drainAction;
              r22 = r21[1];
              r22 = Reflect.apply(r23, r24, [r22]);
              block = 878; continue;
            case 861:
              handler = 1082;
              r23 = r24.finishAction;
              r21 = r21[1];
              r22 = Reflect.apply(r23, r24, [r21]);
            case 878:
              handler = 1082;
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 905:
              handler = 1082;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 924:
              handler = 1082;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 933:
              handler = 1082;
              if (r3 === r5) { block = 1073; continue; }
              if (r3 === r4) { block = 1054; continue; }
              r1[5] = r16;
              r21 = H.scope(null);
              r1[4] = r21;
              r21[0] = r18;
              r21[1] = r18;
              r22 = r1[0];
              if (!(r22 === r18)) { block = 976; continue; }
              r22 = false;
            case 976:
              handler = 1082;
              r21[0] = r22;
              r22 = r1[1];
              if (!(r22 === r18)) { block = 1015; continue; }
              r24 = r16[0];
              r23 = r16[1];
              r23 = r23[3];
              r23 = Reflect.apply(r24, r18, [r23]);
              r23 = r23.actionTraceStartedAt;
              r22 = Reflect.apply(r23, r18, []);
            case 1015:
              handler = 1082;
              r21[1] = r22;
              r21[2] = r18;
              r21[3] = r18;
              r21[4] = r18;
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: void 0, done: false};
              return r21;
            case 1054:
              handler = 1082;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1073:
              handler = 1082;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1082:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[6] = r21;
              r21 = r1[7];
              if (r19 === r21) { block = 1121; continue; }
              if (r5 === r21) { block = 1112; continue; }
              r1[8] = r20;
              block = 88; continue;
            case 1112:
              handler = -1;
              r1[8] = r4;
              block = 88; continue;
            case 1121:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1130:
              handler = -1;
              if (r3 === r5) { block = 1162; continue; }
              if (r3 === r4) { block = 1150; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1150:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1162:
              handler = -1;
              throw r0;
            case 1164:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r41 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r41);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2405(void 0);
};
