// Metro 2574 · beginMediaTrace
module.exports = function(H) {
  // F2575
  function make2575(env) {
    return H.capture(function module2574(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.beginMediaTrace = make17488(scope);
      exports.bindMediaTrace = make17492(scope);
      exports.carryMediaTrace = make17494(scope);
      exports.mediaTraceLive = make17489(scope);
      exports.mediaTraceMark = make17490(scope);
      exports.mediaTraceOf = make17493(scope);
      exports.mediaTracePhase = make17491(scope);
      scope[2] = 0;
      const global_WeakMap = H.globalValue("WeakMap");
      const value2 = Reflect.construct(global_WeakMap, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[3] = value3;
      return void 0;
    }, env);
  }

  // F17488 · beginMediaTrace
  function make17488(env) {
    return H.capture(function beginMediaTrace(arg1) {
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
      r8 = arg1;
      r3 = {work: null, recording: null, id: null, index: 0};
      r3.work = r7;
      r7 = r5[0];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = r7.actionTraceStartedAt;
      r7 = Reflect.apply(r7, r1, []);
      r3.recording = r7;
      r2 = r4[2];
      r0 = H.inc(r2);
      r4[2] = r0;
      r3.id = r0;
      if (!(!(r8 === r1))) {
        r8 = "";
      }
      r4 = globalThis;
      r9 = H.globalValue("Boolean");
      r7 = r5[0];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = r7.actionTraceActive;
      r7 = Reflect.apply(r7, r1, []);
      if (r7) {
        r10 = r3.work;
        r11 = r10.run;
        r10 = r5[0];
        r10 = Reflect.apply(r6, r1, [r10]);
        r10 = r10.actionTraceGeneration;
        r10 = Reflect.apply(r10, r1, []);
        r7 = r11 === r10;
      }
      r7 = Reflect.apply(r9, r1, [r7]);
      if (r7) {
        r5 = r5[0];
        r5 = Reflect.apply(r6, r1, [r5]);
        r7 = r5.traceMark;
        r4 = H.globalValue("HermesInternal");
        r6 = r4.concat;
        r5 = "picker-open";
        r4 = "media:";
        r6 = Reflect.apply(r6, r4, [r5]);
        r5 = r3.id;
        r4 = r3.index;
        if (!(r4)) {
          r4 = 0;
        }
        r16 = void 0;
        r15 = r6;
        r14 = r5;
        r13 = r4;
        r12 = r8;
        r4 = Reflect.apply(r7, r16, [r15, r14, r13, r12]);
      }
      return r3;
    }, env);
  }

  // F17489 · mediaTraceLive
  function make17489(env) {
    return H.capture(function mediaTraceLive(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Boolean");
      r1 = r4;
      if (r1) {
        r6 = r3[0];
        r5 = r3[1];
        r5 = r5[0];
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r5]);
        r5 = r5.actionTraceActive;
        r1 = Reflect.apply(r5, r0, []);
      }
      if (r1) {
        r4 = r4.work;
        r4 = r4.run;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[0];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.actionTraceGeneration;
        r3 = Reflect.apply(r3, r0, []);
        r1 = r4 === r3;
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F17490 · mediaTraceMark
  function make17490(env) {
    return H.capture(function mediaTraceMark(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r8 = arguments[2];
      r1 = void 0;
      if (!(!(r8 === r1))) {
        r8 = 0;
      }
      r7 = arguments[3];
      if (!(!(r7 === r1))) {
        r7 = "";
      }
      r5 = env;
      r3 = arg1;
      r4 = globalThis;
      r9 = H.globalValue("Boolean");
      r6 = r3;
      if (r6) {
        r11 = r5[0];
        r10 = r5[1];
        r10 = r10[0];
        r10 = Reflect.apply(r11, r1, [r10]);
        r10 = r10.actionTraceActive;
        r6 = Reflect.apply(r10, r1, []);
      }
      if (r6) {
        r10 = r3.work;
        r11 = r10.run;
        r12 = r5[0];
        r10 = r5[1];
        r10 = r10[0];
        r10 = Reflect.apply(r12, r1, [r10]);
        r10 = r10.actionTraceGeneration;
        r10 = Reflect.apply(r10, r1, []);
        r6 = r11 === r10;
      }
      r6 = Reflect.apply(r9, r1, [r6]);
      if (r6) {
        r9 = arg2;
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[0];
        r5 = Reflect.apply(r6, r1, [r5]);
        r6 = r5.traceMark;
        r4 = H.globalValue("HermesInternal");
        r5 = r4.concat;
        r4 = "media:";
        r5 = Reflect.apply(r5, r4, [r9]);
        r4 = r3.id;
        r3 = r3.index;
        if (!(r3)) {
          r3 = r8;
        }
        r17 = void 0;
        r16 = r5;
        r15 = r4;
        r14 = r3;
        r13 = r7;
        r3 = Reflect.apply(r6, r17, [r16, r15, r14, r13]);
      }
      return r1;
    }, env);
  }

  // F17491 · mediaTracePhase
  function make17491(env) {
    return H.capture(function mediaTracePhase(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r6 = arg1;
      r1 = globalThis;
      r4 = H.globalValue("Boolean");
      r3 = r6;
      if (r3) {
        r7 = r2[0];
        r5 = r2[1];
        r5 = r5[0];
        r0 = void 0;
        r5 = Reflect.apply(r7, r0, [r5]);
        r5 = r5.actionTraceActive;
        r3 = Reflect.apply(r5, r0, []);
      }
      if (r3) {
        r5 = r6.work;
        r7 = r5.run;
        r8 = r2[0];
        r5 = r2[1];
        r5 = r5[0];
        r0 = void 0;
        r5 = Reflect.apply(r8, r0, [r5]);
        r5 = r5.actionTraceGeneration;
        r5 = Reflect.apply(r5, r0, []);
        r3 = r7 === r5;
      }
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      if (r3) {
        r7 = arg2;
        r11 = arg3;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r2 = Reflect.apply(r3, r0, [r2]);
        r4 = r2.endActionPhase;
        r2 = H.globalValue("HermesInternal");
        r3 = r2.concat;
        r2 = "media:";
        r3 = Reflect.apply(r3, r2, [r7]);
        r10 = r6.id;
        r7 = r6.index;
        r1 = H.globalValue("HermesInternal");
        r6 = r1.concat;
        r1 = "image=";
        r9 = Reflect.apply(r6, r1, [r7]);
        r13 = void 0;
        r12 = r3;
        r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9]);
      }
      return r0;
    }, env);
  }

  // F17492 · bindMediaTrace
  function make17492(env) {
    return H.capture(function bindMediaTrace(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r6 = arg2;
      r2 = globalThis;
      r3 = H.globalValue("Boolean");
      r2 = r6;
      if (r2) {
        r5 = r1[0];
        r4 = r1[1];
        r4 = r4[0];
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r4 = r4.actionTraceActive;
        r2 = Reflect.apply(r4, r0, []);
      }
      if (r2) {
        r4 = r6.work;
        r5 = r4.run;
        r7 = r1[0];
        r4 = r1[1];
        r4 = r4[0];
        r0 = void 0;
        r4 = Reflect.apply(r7, r0, [r4]);
        r4 = r4.actionTraceGeneration;
        r4 = Reflect.apply(r4, r0, []);
        r2 = r5 === r4;
      }
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      if (r2) {
        r4 = arg1;
        r5 = arg3;
        r3 = r1[3];
        r2 = r3.set;
        r1 = {};
        r9 = r1;
        r8 = r6;
        r6 = H.spread(r9, r8);
        H.own(r1, "index", r5);
        r1 = Reflect.apply(r2, r3, [r4, r1]);
      }
      return r0;
    }, env);
  }

  // F17493 · mediaTraceOf
  function make17493(env) {
    return H.capture(function mediaTraceOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r3 = r4[3];
      r2 = r3.get;
      r1 = arg1;
      r2 = Reflect.apply(r2, r3, [r1]);
      r1 = globalThis;
      r3 = H.globalValue("Boolean");
      r1 = r2;
      if (r2) {
        r6 = r4[0];
        r5 = r4[1];
        r5 = r5[0];
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r5]);
        r5 = r5.actionTraceActive;
        r1 = Reflect.apply(r5, r0, []);
      }
      if (r1) {
        r5 = r2.work;
        r5 = r5.run;
        r6 = r4[0];
        r4 = r4[1];
        r4 = r4[0];
        r0 = void 0;
        r4 = Reflect.apply(r6, r0, [r4]);
        r4 = r4.actionTraceGeneration;
        r4 = Reflect.apply(r4, r0, []);
        r1 = r5 === r4;
      }
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r1 = void 0;
      if (r3) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F17494 · carryMediaTrace
  function make17494(env) {
    return H.capture(function carryMediaTrace(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r4 = r5[3];
      r2 = r4.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r4, [r1]);
      r2 = globalThis;
      r3 = H.globalValue("Boolean");
      r2 = r1;
      if (r1) {
        r7 = r5[0];
        r6 = r5[1];
        r6 = r6[0];
        r0 = void 0;
        r6 = Reflect.apply(r7, r0, [r6]);
        r6 = r6.actionTraceActive;
        r2 = Reflect.apply(r6, r0, []);
      }
      if (r2) {
        r6 = r1.work;
        r6 = r6.run;
        r7 = r5[0];
        r5 = r5[1];
        r5 = r5[0];
        r0 = void 0;
        r5 = Reflect.apply(r7, r0, [r5]);
        r5 = r5.actionTraceGeneration;
        r5 = Reflect.apply(r5, r0, []);
        r2 = r6 === r5;
      }
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = void 0;
      if (r2) {
        r3 = r1;
      }
      if (r3) {
        r2 = arg2;
        r1 = r4.set;
        r1 = Reflect.apply(r1, r4, [r2, r3]);
      }
      return r0;
    }, env);
  }

  return make2575(void 0);
};
