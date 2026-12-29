// Metro 2964 · beginSessionTrace
module.exports = function(H) {
  // F2965
  function make2965(env) {
    return H.capture(function module2964(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.beginSessionTrace = make19015(scope);
      exports.sessionTraceMark = make19016(scope);
      exports.sessionTracePhase = make19017(scope);
      scope[2] = 0;
      return void 0;
    }, env);
  }

  // F19015 · beginSessionTrace
  function make19015(env) {
    return H.capture(function beginSessionTrace(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = env;
      r6 = r4[0];
      r5 = r4[1];
      r3 = r5[0];
      r1 = void 0;
      r3 = Reflect.apply(r6, r1, [r3]);
      r7 = r3.beginActionWork;
      r3 = "center";
      r7 = Reflect.apply(r7, r1, [r3]);
      if (!(r7)) {
        r2 = null;
        return r2;
      }
      r11 = arg1;
      r10 = arg2;
      r3 = {work: null, id: null, detail: null};
      r3.work = r7;
      r2 = r4[2];
      r0 = H.inc(r2);
      r4[2] = r0;
      r3.id = r0;
      r4 = globalThis;
      r7 = H.globalValue("HermesInternal");
      r9 = r7.concat;
      r8 = " device=";
      r7 = "page=";
      r7 = Reflect.apply(r9, r7, [r11, r8, r10]);
      r3.detail = r7;
      r7 = r3.work;
      r8 = r7.run;
      r7 = r5[0];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = r7.actionTraceGeneration;
      r7 = Reflect.apply(r7, r1, []);
      if (!(!(r8 === r7))) {
        r5 = r5[0];
        r5 = Reflect.apply(r6, r1, [r5]);
        r7 = r5.traceMark;
        r5 = H.globalValue("HermesInternal");
        r8 = r5.concat;
        r6 = "create-start";
        r5 = "session:";
        r6 = Reflect.apply(r8, r5, [r6]);
        r5 = r3.id;
        r9 = r3.detail;
        r4 = H.globalValue("HermesInternal");
        r8 = r4.concat;
        r4 = "";
        r12 = Reflect.apply(r8, r4, [r9, r4]);
        r13 = 0;
        r16 = void 0;
        r15 = r6;
        r14 = r5;
        r4 = Reflect.apply(r7, r16, [r15, r14, r13, r12]);
      }
      return r3;
    }, env);
  }

  // F19016 · sessionTraceMark
  function make19016(env) {
    return H.capture(function sessionTraceMark(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r11 = arguments[2];
      r1 = void 0;
      if (!(!(r11 === r1))) {
        r11 = "";
      }
      r6 = arg1;
      if (r6) {
        r2 = env;
        r3 = r6.work;
        r5 = r3.run;
        r3 = r2[0];
        r2 = r2[1];
        r4 = r2[0];
        r4 = Reflect.apply(r3, r1, [r4]);
        r4 = r4.actionTraceGeneration;
        r4 = Reflect.apply(r4, r1, []);
        if (!(!(r5 === r4))) {
          r7 = arg2;
          r2 = r2[0];
          r2 = Reflect.apply(r3, r1, [r2]);
          r5 = r2.traceMark;
          r2 = globalThis;
          r3 = H.globalValue("HermesInternal");
          r4 = r3.concat;
          r3 = "session:";
          r4 = Reflect.apply(r4, r3, [r7]);
          r3 = r6.id;
          r8 = r6.detail;
          r7 = "";
          r6 = r7;
          if (r11) {
            r9 = H.globalValue("HermesInternal");
            r10 = r9.concat;
            r9 = " ";
            r6 = Reflect.apply(r10, r9, [r11]);
          }
          r2 = H.globalValue("HermesInternal");
          r2 = r2.concat;
          r12 = Reflect.apply(r2, r7, [r8, r6]);
          r13 = 0;
          r16 = void 0;
          r15 = r4;
          r14 = r3;
          r2 = Reflect.apply(r5, r16, [r15, r14, r13, r12]);
        }
      }
      return r1;
    }, env);
  }

  // F19017 · sessionTracePhase
  function make19017(env) {
    return H.capture(function sessionTracePhase(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = arg1;
      r7 = arguments[2];
      r0 = void 0;
      if (!(!(r7 === r0))) {
        r1 = null;
        r2 = r3 == r1;
        r4 = void 0;
        if (!(r2)) {
          r4 = r3.work;
        }
        if (!(!(r4 == r1))) {
          r4 = null;
        }
        r7 = r4;
      }
      if (r3) {
        r4 = env;
        r5 = r3.work;
        r8 = r5.run;
        r5 = r4[0];
        r4 = r4[1];
        r6 = r4[0];
        r6 = Reflect.apply(r5, r0, [r6]);
        r6 = r6.actionTraceGeneration;
        r6 = Reflect.apply(r6, r0, []);
        if (!(!(r8 === r6))) {
          r8 = arg2;
          r4 = r4[0];
          r4 = Reflect.apply(r5, r0, [r4]);
          r6 = r4.endActionPhase;
          r4 = globalThis;
          r4 = H.globalValue("HermesInternal");
          r5 = r4.concat;
          r4 = "session:";
          r12 = Reflect.apply(r5, r4, [r8]);
          r10 = r3.id;
          r9 = r3.detail;
          r13 = void 0;
          r11 = r7;
          r3 = Reflect.apply(r6, r13, [r12, r11, r10, r9]);
        }
      }
      return r0;
    }, env);
  }

  return make2965(void 0);
};
