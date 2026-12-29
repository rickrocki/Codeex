// Metro 135 · parseErrorStack
module.exports = function(H) {
  // F136
  function make136(env) {
    return H.capture(function module135(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = global;
      scope[1] = metroRequire;
      scope[2] = dependencies;
      scope[3] = make4140(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make4141(scope);
      return void 0;
    }, env);
  }

  // F4140 · convertHermesStack
  function make4140(env) {
    return H.capture(function convertHermesStack(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r0 = [];
              r1 = arg1;
              r1 = r1.entries;
              r7 = r1;
              r2 = H.begin(r7);
              r6 = 1;
              r5 = "SOURCE";
              r4 = "INTERNAL_BYTECODE";
              r3 = "NATIVE";
              r1 = "FRAME";
            case 53:
              handler = -1;
              r12 = r7;
              step = H.next(r2); if (step) { r12 = step.value; } else { r2 = r12 = void 0; };
              r13 = r2;
              if (r13 === r8) { block = 233; continue; }
              handler = 226;
              r11 = r12;
              r12 = r12.type;
              if (!(r12 === r1)) { block = 221; continue; }
              r13 = r11;
              r12 = r13.location;
              r10 = r12;
              r9 = r13.functionName;
              r12 = r12.type;
              if (r12 === r3) { block = 216; continue; }
              r12 = r10;
              r12 = r12.type;
              if (r12 === r4) { block = 216; continue; }
              r13 = r0.push;
              r12 = {methodName: null, file: null, lineNumber: null, column: null};
              r14 = r9;
              r12.methodName = r14;
              r14 = r10;
              r15 = r14.sourceUrl;
              r12.file = r15;
              r15 = r14.line1Based;
              r12.lineNumber = r15;
              r14 = r14.type;
              if (r14 === r5) { block = 189; continue; }
              r14 = r10;
              r14 = r14.virtualOffset0Based;
              block = 202; continue;
            case 189:
              handler = 226;
              r15 = r10;
              r15 = r15.column1Based;
              r14 = r15 - r6;
            case 202:
              handler = 226;
              r12.column = r14;
              r12 = Reflect.apply(r13, r0, [r12]);
              block = 53; continue;
            case 216:
              handler = 226;
              block = 53; continue;
            case 221:
              handler = 226;
              block = 53; continue;
            case 226:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 233:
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

  // F4141 · parseErrorStack
  function make4141(env) {
    return H.capture(function parseErrorStack(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arg1;
      r1 = null;
      if (!(r7 == r1)) {
        r5 = env;
        r6 = r5[1];
        r4 = r5[2];
        r2 = r4[0];
        r1 = void 0;
        r8 = Reflect.apply(r6, r1, [r2]);
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r3 = Reflect.apply(r2, r3, [r7]);
        r2 = r7;
        if (!(r3)) {
          r3 = r5[0];
          r3 = r3.HermesInternal;
          if (!(r3)) {
            r3 = r8.parse;
            r9 = Reflect.apply(r3, r8, [r7]);
            r8 = r9.map;
            r3 = make19411(r1);
            r3 = Reflect.apply(r8, r9, [r3]);
          } else {
            r5 = r5[3];
            r4 = r4[1];
            r6 = Reflect.apply(r6, r1, [r4]);
            r4 = r6.default;
            r4 = Reflect.apply(r4, r6, [r7]);
            r0 = 0;
            r3 = Reflect.apply(r5, r0, [r4]);
          }
          r2 = r3;
        }
        return r2;
      }
      r2 = [];
      return r2;
    }, env);
  }

  // F19411
  function make19411(env) {
    return H.capture(function fn19411(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = {};
      r7 = r3;
      r6 = r4;
      r5 = H.spread(r7, r6);
      r5 = r4.column;
      r1 = null;
      r2 = r5 != r1;
      if (r2) {
        r4 = r4.column;
        r0 = 1;
        r1 = r4 - r0;
      }
      H.own(r3, "column", r1);
      return r3;
    }, env);
  }

  return make136(void 0);
};
