// Metro 685 · reportFatalRemoteError
module.exports = function(H) {
  // F686
  function make686(env) {
    return H.capture(function module685(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[1] = make6376(void 0);
      const fn_reportFatalRemoteError = make6377(scope);
      scope[2] = fn_reportFatalRemoteError;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.registerReportFatalRemoteError = make6378(scope);
      exports.registerWorkletStackDetails = make6375(scope);
      exports.reportFatalRemoteError = fn_reportFatalRemoteError;
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      return void 0;
    }, env);
  }

  // F6375 · registerWorkletStackDetails
  function make6375(env) {
    return H.capture(function registerWorkletStackDetails(arg1, arg2) {
      "use strict";
      const value = env[0];
      const get_set = value.set;
      Reflect.apply(get_set, value, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F6376 · getBundleOffset
  function make6376(env) {
    return H.capture(function getBundleOffset(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step, caught;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = arg1;
            r5 = r0.stack;
            r1 = null;
            r0 = r5 == r1;
            r4 = void 0;
            r2 = void 0;
            if (r0) { block = 49; continue; }
            r3 = r5.split;
            r0 = "\n";
            r0 = Reflect.apply(r3, r5, [r0]);
            r1 = r0 == r1;
            r2 = void 0;
            if (r1) { block = 49; continue; }
            r2 = r0[0];
          case 49:
            if (!r2) { block = 79; continue; }
            r1 = new RegExp("@([^@]+):(\\d+):(\\d+)", "");
            r0 = r1.exec;
            r0 = Reflect.apply(r0, r1, [r2]);
            if (r0) { block = 91; continue; }
          case 79:
            r1 = ["unknown", 0, 0];
            return r1;
          case 91:
            r5 = r0;
            r1 = H.begin(r5);
            r0 = r5;
            step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
            r0 = r1;
            r0 = r0 === r4;
            r2 = void 0;
            if (r0) { block = 144; continue; }
            r3 = r5;
            step = H.next(r1); if (step) { r6 = step.value; } else { r1 = r6 = void 0; };
            r3 = r1;
            r3 = r3 === r4;
            r2 = void 0;
            r0 = r3;
            if (r3) { block = 144; continue; }
            r2 = r6;
            r0 = r3;
          case 144:
            r6 = void 0;
            if (r0) { block = 177; continue; }
            r3 = r5;
            step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
            r3 = r1;
            r3 = r3 === r4;
            r6 = void 0;
            r0 = r3;
            if (r3) { block = 177; continue; }
            r6 = r7;
            r0 = r3;
          case 177:
            r3 = void 0;
            if (r0) { block = 207; continue; }
            step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
            r5 = r1;
            r5 = r5 === r4;
            r3 = void 0;
            r0 = r5;
            if (r5) { block = 207; continue; }
            r3 = r7;
            r0 = r5;
          case 207:
            if (r0) { block = 216; continue; }
            r0 = r1;
            H.close(r0, false);
          case 216:
            r0 = [];
            r0[0] = r2;
            r2 = globalThis;
            r5 = H.globalValue("Number");
            r5 = Reflect.apply(r5, r4, [r6]);
            r0[1] = r5;
            r2 = H.globalValue("Number");
            r2 = Reflect.apply(r2, r4, [r3]);
            r0[2] = r2;
            return r0;
            r0 = caught;
            H.close(r1, true);
            throw r0;
        }
      }
    }, env);
  }

  // F6377 · reportFatalRemoteError
  function make6377(env) {
    return H.capture(function reportFatalRemoteError(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = arg1;
      r4 = r2.message;
      r7 = r2.stack;
      r5 = r2.name;
      r3 = globalThis;
      r8 = H.globalValue("Error");
      r6 = void 0;
      r10 = "[Worklets]";
      r11 = r6;
      r2 = Reflect.construct(r8, [r10]);
      r2 = H.isObject(r2) ? r2 : r6;
      r2.message = r4;
      r4 = H.scope(env);
      r0 = void 0;
      r4[0] = r0;
      r8 = "";
      r6 = void 0;
      if (!(r7 === r8)) {
        r6 = void 0;
        if (!(r7 === r6)) {
          r9 = r7.match;
          r8 = new RegExp("worklet_(\\d+):(\\d+):(\\d+)", "g");
          r9 = Reflect.apply(r9, r7, [r8]);
          r4[0] = r7;
          r1 = null;
          if (!(r9 == r1)) {
            r8 = r9.forEach;
            r7 = make20490(r4);
            r7 = Reflect.apply(r8, r9, [r7]);
          }
          r6 = r4[0];
        }
      }
      r4 = arg2;
      r2.stack = r6;
      r2.name = r5;
      if (!(r4)) {
        r3 = H.globalValue("globalThis");
        r4 = r3.ErrorUtils;
        r3 = r4.reportFatalError;
        r3 = Reflect.apply(r3, r4, [r2]);
        return r0;
      }
      throw r2;
    }, env);
  }

  // F6378 · registerReportFatalRemoteError
  function make6378(env) {
    return H.capture(function registerReportFatalRemoteError() {
      "use strict";
      const global_globalThis = H.globalValue("globalThis");
      const value = env[2];
      global_globalThis.__reportFatalRemoteError = value;
      return void 0;
    }, env);
  }

  // F20490
  function make20490(env) {
    return H.capture(function fn20490(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step, caught;
      r6 = arg1;
      r1 = r6.split;
      r0 = new RegExp(":|_", "");
      r3 = Reflect.apply(r1, r6, [r0]);
      r1 = r3.map;
      r2 = globalThis;
      r0 = H.globalValue("Number");
      r0 = Reflect.apply(r1, r3, [r0]);
      r4 = r0;
      r1 = H.begin(r4);
      r0 = r4;
      step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
      r3 = r1;
      r0 = void 0;
      r3 = r3 === r0;
      r8 = void 0;
      if (!(r3)) {
        r5 = r4;
        step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
        r5 = r1;
        r5 = r5 === r0;
        r8 = void 0;
        r3 = r5;
        if (!(r5)) {
          r8 = r7;
          r3 = r5;
        }
      }
      r10 = void 0;
      if (!(r3)) {
        r5 = r4;
        step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
        r5 = r1;
        r5 = r5 === r0;
        r10 = void 0;
        r3 = r5;
        if (!(r5)) {
          r10 = r7;
          r3 = r5;
        }
      }
      r7 = void 0;
      if (!(r3)) {
        step = H.next(r1); if (step) { r5 = step.value; } else { r1 = r5 = void 0; };
        r4 = r1;
        r4 = r4 === r0;
        r7 = void 0;
        r3 = r4;
        if (!(r4)) {
          r7 = r5;
          r3 = r4;
        }
      }
      if (!(r3)) {
        r3 = r1;
        H.close(r3, false);
      }
      r3 = env.p;
      r5 = r3[0];
      r4 = r5.get;
      r5 = Reflect.apply(r4, r5, [r8]);
      if (!(r5)) {
        return r0;
      }
      r12 = r5;
      r4 = H.begin(r12);
      r5 = r12;
      step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
      r8 = r4;
      r11 = r8 === r0;
      r8 = void 0;
      if (!(r11)) {
        r8 = r5;
      }
      r9 = void 0;
      if (!(r11)) {
        r5 = r12;
        step = H.next(r4); if (step) { r13 = step.value; } else { r4 = r13 = void 0; };
        r5 = r4;
        r5 = r5 === r0;
        r9 = void 0;
        r11 = r5;
        if (!(r5)) {
          r9 = r13;
          r11 = r5;
        }
      }
      r5 = void 0;
      if (!(r11)) {
        step = H.next(r4); if (step) { r13 = step.value; } else { r4 = r13 = void 0; };
        r12 = r4;
        r12 = r12 === r0;
        r5 = void 0;
        r11 = r12;
        if (!(r12)) {
          r5 = r13;
          r11 = r12;
        }
      }
      if (!(r11)) {
        H.close(r4, false);
      }
      r4 = r3[1];
      r3 = 0;
      r4 = Reflect.apply(r4, r3, [r8]);
      r13 = r4;
      r3 = H.begin(r13);
      r4 = r13;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r8 = r3;
      r12 = r8 === r0;
      r11 = void 0;
      if (!(r12)) {
        r11 = r4;
      }
      r8 = void 0;
      if (!(r12)) {
        r4 = r13;
        step = H.next(r3); if (step) { r14 = step.value; } else { r3 = r14 = void 0; };
        r4 = r3;
        r4 = r4 === r0;
        r8 = void 0;
        r12 = r4;
        if (!(r4)) {
          r8 = r14;
          r12 = r4;
        }
      }
      r4 = void 0;
      if (!(r12)) {
        step = H.next(r3); if (step) { r14 = step.value; } else { r3 = r14 = void 0; };
        r13 = r3;
        r13 = r13 === r0;
        r4 = void 0;
        r12 = r13;
        if (!(r13)) {
          r4 = r14;
          r12 = r13;
        }
      }
      if (!(r12)) {
        H.close(r3, false);
      }
      r3 = env;
      r8 = r10 + r8;
      r17 = r8 + r9;
      r4 = r7 + r4;
      r15 = r4 + r5;
      r5 = r3[0];
      r4 = r5.replace;
      r2 = H.globalValue("HermesInternal");
      r8 = r2.concat;
      r7 = ":";
      r20 = "";
      r19 = r11;
      r18 = r7;
      r16 = r7;
      r2 = Reflect.apply(r8, r20, [r19, r18, r17, r16, r15]);
      r2 = Reflect.apply(r4, r5, [r6, r2]);
      r3[0] = r2;
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  return make686(void 0);
};
