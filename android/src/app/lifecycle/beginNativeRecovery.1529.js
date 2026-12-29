// Metro 1529 · beginNativeRecovery
module.exports = function(H) {
  // F1530
  function make1530(env) {
    return H.capture(function module1529(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_beginNativeRecovery = make11010(scope);
      scope[14] = fn_beginNativeRecovery;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.RECOVERY_EVENT = void 0;
      exports.beginNativeRecovery = fn_beginNativeRecovery;
      exports.cancelNativeRecovery = make11011(scope);
      exports.currentRecovery = make11008(scope);
      exports.hasNativeRecovery = make11006(scope);
      exports.preferRecoveryDevice = make11007(scope);
      exports.recoverNetwork = make11009(scope);
      exports.recoveryDevice = make11005(scope);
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
      exports.RECOVERY_EVENT = "dsh.cadence.recovery";
      scope[4] = "dsh.cadence.recovery";
      const global_Map = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[5] = value7;
      scope[6] = null;
      scope[7] = null;
      scope[8] = null;
      scope[9] = "";
      const global_Set = H.globalValue("Set");
      const value8 = Reflect.construct(global_Set, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[10] = value9;
      const global_Set2 = H.globalValue("Set");
      const value10 = Reflect.construct(global_Set2, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[11] = value11;
      scope[12] = 0;
      scope[13] = 0;
      return void 0;
    }, env);
  }

  // F11005 · recoveryDevice
  function make11005(env) {
    return H.capture(function recoveryDevice(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = H.scope(env);
      r5 = arg1;
      r1[0] = r5;
      r7 = arg2;
      r1[1] = r7;
      r6 = arg3;
      r1[2] = r6;
      r2 = env;
      r4 = r2[5];
      r2 = r4.get;
      r3 = Reflect.apply(r2, r4, [r5]);
      r0 = null;
      if (!(!(r3 == r0))) {
        r2 = globalThis;
        r2 = H.globalValue("Map");
        r8 = void 0;
        r11 = r8;
        r2 = Reflect.construct(r2, []);
        r3 = H.isObject(r2) ? r2 : r8;
      }
      r1[3] = r3;
      r2 = r3.set;
      r2 = Reflect.apply(r2, r3, [r7, r6]);
      r2 = r4.set;
      r2 = Reflect.apply(r2, r4, [r5, r3]);
      r1 = make22925(r1);
      return r1;
    }, env);
  }

  // F11006 · hasNativeRecovery
  function make11006(env) {
    return H.capture(function hasNativeRecovery() {
      var r0, r1, r2, r3;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r2 = r1.DSHCadence;
      r0 = null;
      r1 = null;
      if (r2) {
        r3 = r2.recover;
        r1 = null;
        if (!(!(typeof r3 === "function"))) {
          r3 = r2.finishRecovery;
          r1 = null;
          if (!(!(typeof r3 === "function"))) {
            r3 = r2.cancelRecovery;
            r1 = null;
            if (!(!(typeof r3 === "function"))) {
              r1 = r2;
            }
          }
        }
      }
      r0 = r1 !== r0;
      return r0;
    }, env);
  }

  // F11007 · preferRecoveryDevice
  function make11007(env) {
    return H.capture(function preferRecoveryDevice(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      if (!(r2)) {
        r2 = "";
      }
      r1 = env;
      r1[9] = r2;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F11008 · currentRecovery
  function make11008(env) {
    return H.capture(function currentRecovery() {
      var r0, r1, r2, r3;
      r3 = env;
      r2 = r3[10];
      r2 = r2.size;
      r0 = 0;
      r1 = r2 > r0;
      r2 = null;
      if (r1) {
        r2 = r3[6];
      }
      return r2;
    }, env);
  }

  // F11009 · recoverNetwork
  function make11009(env) {
    return H.capture(function recoverNetwork(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arguments[2];
      r1 = void 0;
      if (!(!(r6 === r1))) {
        r6 = 0;
      }
      r2 = env;
      r5 = arg1;
      r4 = arg2;
      r3 = r2[14];
      r2 = {generation: null, kind: "long", gapMs: 0, manual: false, lanPossible: null};
      r2.generation = r6;
      r2.lanPossible = r5;
      r1 = Reflect.apply(r3, r1, [r2, r4]);
      return r1;
    }, env);
  }

  // F11010 · beginNativeRecovery
  function make11010(env) {
    return H.capture(function beginNativeRecovery(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r5 = r10[3];
            r4 = r5.NativeModules;
            r4 = r4.DSHCadence;
            r2 = null;
            r6 = null;
            if (!r4) { block = 76; continue; }
            r7 = r4.recover;
            r6 = null;
            if (!(typeof r7 === "function")) { block = 76; continue; }
            r7 = r4.finishRecovery;
            r6 = null;
            if (!(typeof r7 === "function")) { block = 76; continue; }
            r7 = r4.cancelRecovery;
            r6 = null;
            if (!(typeof r7 === "function")) { block = 76; continue; }
            r6 = r4;
          case 76:
            r4 = H.scope(env);
            r4[0] = r6;
            if (r6) { block = 90; continue; }
            r3 = false;
            return r3;
          case 90:
            r7 = r10[7];
            if (r7 === r6) { block = 169; continue; }
            r8 = r10[8];
            if (r8 == r2) { block = 116; continue; }
            r7 = r8.remove;
            r7 = Reflect.apply(r7, r8, []);
          case 116:
            r5 = r5.NativeEventEmitter;
            r7 = void 0;
            r17 = r7;
            r16 = r6;
            r5 = Reflect.construct(r5, [r16]);
            r8 = H.isObject(r5) ? r5 : r7;
            r7 = r8.addListener;
            r5 = r10[4];
            r4 = make22926(r4);
            r4 = Reflect.apply(r7, r8, [r5, r4]);
            r10[8] = r4;
            r10[7] = r6;
          case 169:
            r5 = arg1;
            r4 = r10[10];
            r4 = r4.size;
            r0 = 0;
            if (!(r4 > r0)) { block = 259; continue; }
            r4 = r10[6];
            if (!r4) { block = 259; continue; }
            r4 = r5.manual;
            if (r4) { block = 259; continue; }
            r4 = r10[6];
            r7 = r4.generation;
            r4 = r5.generation;
            if (!(r7 === r4)) { block = 259; continue; }
            r4 = r5.lanPossible;
            r2 = void 0;
            if (r4 === r2) { block = 255; continue; }
            r4 = r10[6];
            r7 = r4.lanPossible;
            r4 = r5.lanPossible;
            if (!(r7 === r4)) { block = 259; continue; }
          case 255:
            r2 = true;
            return r2;
          case 259:
            r4 = r10[6];
            if (!r4) { block = 302; continue; }
            r7 = r10[0];
            r4 = r10[1];
            r4 = r4[3];
            r2 = void 0;
            r4 = Reflect.apply(r7, r2, [r4]);
            r7 = r4.cancelResumeWork;
            r4 = "device:";
            r4 = Reflect.apply(r7, r2, [r4]);
          case 302:
            r11 = arg2;
            r4 = {};
            r16 = r4;
            r15 = r5;
            r5 = H.spread(r16, r15);
            r10[6] = r4;
            r2 = r10[12];
            r1 = H.inc(r2);
            r10[12] = r1;
            r10[13] = r1;
            r5 = r10[11];
            r4 = r5.clear;
            r4 = Reflect.apply(r4, r5, []);
            r9 = globalThis;
            r7 = H.globalValue("Set");
            r5 = r10[5];
            r4 = r5.keys;
            r16 = Reflect.apply(r4, r5, []);
            r5 = void 0;
            r17 = r5;
            r4 = Reflect.construct(r7, [r16]);
            r4 = H.isObject(r4) ? r4 : r5;
            r10[10] = r4;
            r5 = r6.recover;
            r8 = H.globalValue("JSON");
            r7 = r8.stringify;
            r4 = {};
            r15 = r10[6];
            r16 = r4;
            r12 = H.spread(r16, r15);
            r2 = r10[13];
            H.own(r4, "generation", r2);
            r15 = r10[10];
            r12 = [];
            r16 = r12;
            r14 = 0;
            r0 = H.append(r16, r15, r14);
            H.own(r4, "ids", r12);
            r10 = r10[9];
            H.own(r4, "preferred", r10);
            r10 = H.globalValue("Math");
            r9 = r10.max;
            r0 = 1;
            r9 = Reflect.apply(r9, r10, [r0, r11]);
            H.own(r4, "concurrency", r9);
            r4 = Reflect.apply(r7, r8, [r4]);
            r4 = Reflect.apply(r5, r6, [r4]);
            r2 = true;
            return r2;
        }
      }
    }, env);
  }

  // F11011 · cancelNativeRecovery
  function make11011(env) {
    return H.capture(function cancelNativeRecovery() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[3];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.cancelResumeWork;
      r3 = "device:";
      r3 = Reflect.apply(r4, r1, [r3]);
      r0 = null;
      r2[6] = r0;
      r4 = r2[10];
      r3 = r4.clear;
      r3 = Reflect.apply(r3, r4, []);
      r4 = r2[11];
      r3 = r4.clear;
      r3 = Reflect.apply(r3, r4, []);
      r2 = r2[3];
      r2 = r2.NativeModules;
      r2 = r2.DSHCadence;
      r3 = null;
      if (r2) {
        r4 = r2.recover;
        r3 = null;
        if (!(!(typeof r4 === "function"))) {
          r4 = r2.finishRecovery;
          r3 = null;
          if (!(!(typeof r4 === "function"))) {
            r4 = r2.cancelRecovery;
            r3 = null;
            if (!(!(typeof r4 === "function"))) {
              r3 = r2;
            }
          }
        }
      }
      if (!(r3 == r0)) {
        r2 = r3.cancelRecovery;
        r2 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F22925
  function make22925(env) {
    return H.capture(function fn22925() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[3];
      r4 = r3.get;
      r5 = r2[1];
      r6 = Reflect.apply(r4, r3, [r5]);
      r4 = r2[2];
      if (!(!(r6 === r4))) {
        r4 = r3.delete;
        r4 = Reflect.apply(r4, r3, [r5]);
        r3 = r3.size;
        r0 = 0;
        if (!(!(r3 === r0))) {
          r3 = env.p;
          r4 = r3[5];
          r3 = r4.delete;
          r2 = r2[0];
          r2 = Reflect.apply(r3, r4, [r2]);
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F22926
  function make22926(env) {
    return H.capture(function fn22926(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = H.scope(env);
            r4 = arg1;
            r6[0] = r4;
            r5 = r4.expired;
            if (!r5) { block = 46; continue; }
            r5 = env.p;
            r7 = r5[6];
            if (!r7) { block = 46; continue; }
            r1 = r5[13];
            r7 = r4.generation;
            if (r1 === r7) { block = 396; continue; }
          case 46:
            r10 = env.p;
            r7 = r10[6];
            if (!r7) { block = 392; continue; }
            r7 = r4.generation;
            r1 = r10[13];
            if (!(r7 === r1)) { block = 392; continue; }
            r9 = r10[11];
            r8 = r9.has;
            r7 = r4.id;
            r7 = Reflect.apply(r8, r9, [r7]);
            if (r7) { block = 392; continue; }
            r8 = r9.add;
            r7 = r4.id;
            r7 = Reflect.apply(r8, r9, [r7]);
            r7 = r10[6];
            r6[1] = r7;
            r9 = r10[5];
            r8 = r9.get;
            r7 = r4.id;
            r9 = Reflect.apply(r8, r9, [r7]);
            r2 = null;
            r3 = r9 == r2;
            r1 = void 0;
            r7 = void 0;
            if (r3) { block = 170; continue; }
            r11 = r9.get;
            r8 = "route";
            r7 = Reflect.apply(r11, r9, [r8]);
          case 170:
            r6[2] = r7;
            r3 = r9 == r2;
            r7 = void 0;
            if (r3) { block = 192; continue; }
            r8 = r9.entries;
            r7 = Reflect.apply(r8, r9, []);
          case 192:
            if (!(r7 == r2)) { block = 200; continue; }
            r7 = [];
          case 200:
            r9 = [];
            r14 = 0;
            r16 = r9;
            r15 = r7;
            r0 = H.append(r16, r15, r14);
            r8 = r9.filter;
            r7 = make31853(r1);
            r9 = Reflect.apply(r8, r9, [r7]);
            r8 = r9.map;
            r7 = make31854(r1);
            r7 = Reflect.apply(r8, r9, [r7]);
            r6[3] = r7;
            r8 = r10[0];
            r7 = r10[1];
            r7 = r7[3];
            r7 = Reflect.apply(r8, r1, [r7]);
            r9 = r7.runResumeWork;
            r13 = r4.id;
            r12 = r4.generation;
            r7 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r11 = r7.concat;
            r8 = ":";
            r7 = "device:";
            r8 = Reflect.apply(r11, r7, [r13, r8, r12]);
            r7 = H.scope(r6);
            r7[0] = r1;
            r10 = r10[2];
            r11 = r10.default;
            r10 = make36586(r7);
            r10 = Reflect.apply(r11, r1, [r10]);
            r7[0] = r10;
            r7 = make36587(r7);
            r9 = Reflect.apply(r9, r1, [r8, r7]);
            r8 = r9.catch;
            r7 = make31855(r1);
            r8 = Reflect.apply(r8, r9, [r7]);
            r7 = r8.finally;
            r6 = make31856(r6);
            r6 = Reflect.apply(r7, r8, [r6]);
            return r1;
          case 392:
            r1 = void 0;
            return r1;
          case 396:
            r7 = r5[0];
            r6 = r5[1];
            r6 = r6[3];
            r1 = void 0;
            r6 = Reflect.apply(r7, r1, [r6]);
            r7 = r6.cancelResumeWork;
            r11 = r4.id;
            r10 = r4.generation;
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r9 = r6.concat;
            r8 = ":";
            r6 = "device:";
            r6 = Reflect.apply(r9, r6, [r11, r8, r10]);
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r5[10];
            r5 = r6.delete;
            r4 = r4.id;
            r4 = Reflect.apply(r5, r6, [r4]);
            return r1;
        }
      }
    }, env);
  }

  // F31853
  function make31853(env) {
    return H.capture(function fn31853(arg1) {
      var r0, r1, r2, r3, r4, step;
      r2 = arg1;
      r1 = H.begin(r2);
      step = H.next(r1); if (step) { r3 = step.value; } else { r1 = r3 = void 0; };
      r4 = r1;
      r2 = void 0;
      r0 = r4 === r2;
      if (!(r0)) {
        r2 = r3;
      }
      if (!(r0)) {
        H.close(r1, false);
      }
      r1 = "route";
      r0 = r2 !== r1;
      return r0;
    }, env);
  }

  // F31854
  function make31854(env) {
    return H.capture(function fn31854(arg1) {
      var r0, r1, r2, r3, r4, r5, step, caught;
      r3 = arg1;
      r1 = H.begin(r3);
      r0 = r3;
      step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
      r0 = r1;
      r5 = void 0;
      r2 = r0 === r5;
      r0 = void 0;
      if (!(r2)) {
        step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
        r3 = r1;
        r3 = r3 === r5;
        r0 = void 0;
        r2 = r3;
        if (!(r3)) {
          r0 = r4;
          r2 = r3;
        }
      }
      if (!(r2)) {
        r2 = r1;
        H.close(r2, false);
      }
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  // F31855
  function make31855(env) {
    return H.capture(function fn31855() {
      return void 0;
    }, env);
  }

  // F31856
  function make31856(env) {
    return H.capture(function fn31856() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = env.p.p;
      r4 = r2[6];
      r3 = r1[1];
      if (!(!(r4 === r3))) {
        r4 = r2[10];
        r3 = r4.delete;
        r2 = r1[0];
        r2 = r2.id;
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r2 = env.p;
      r4 = r2[0];
      r3 = r4.finishRecovery;
      r1 = r1[0];
      r2 = r1.id;
      r1 = r1.generation;
      r1 = Reflect.apply(r3, r4, [r2, r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36586
  function make36586(env) {
    return H.capture(function fn36586(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make38283(scope));
    }, env);
  }

  // F36587
  function make36587(env) {
    return H.capture(function fn36587(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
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

  // F38283 · ?anon_0_
  function make38283(env) {
    return H.capture(function fn38283(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 344; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 307; continue; }
              handler = 296;
              r2 = r4;
              r1[2] = r4;
              r5 = r1[3];
              r7 = 0;
              if (r7 === r5) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 296;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 296;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 296;
              r5 = 1;
              if (r3 === r5) { block = 287; continue; }
              if (r3 === r4) { block = 268; continue; }
              r8 = env.p;
              r10 = r8.p;
              r8 = H.scope(r10);
              r9 = r1[0];
              r8[0] = r9;
              r12 = make38905(r8);
              r8 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r1[1] = r7;
              r11 = r10[2];
              r7 = void 0;
              r11 = Reflect.apply(r12, r7, [r11]);
              r7 = [];
              r7[0] = r11;
              r11 = r1[1];
              r11 = r11 + r5;
              r1[1] = r11;
              r11 = r10[3];
              r10 = r11.map;
              r14 = Reflect.apply(r10, r11, [r12]);
              r13 = r1[1];
              r15 = r7;
              r10 = H.append(r15, r14, r13);
              r1[1] = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 268:
              handler = 296;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 287:
              handler = 296;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 296:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 307:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 342; continue; }
              if (r3 === r4) { block = 330; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 330:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 342:
              handler = -1;
              throw r0;
            case 344:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38905 · run
  function make38905(env) {
    return H.capture(function run(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env.p.p.p;
              r0 = r0[6];
              r1 = env.p;
              r5 = r1[1];
              if (!(r0 === r5)) { block = 121; continue; }
              r0 = env;
              r0 = r0[0];
              r1 = r0.aborted;
              if (r1) { block = 121; continue; }
              r4 = arg1;
              if (!r4) { block = 121; continue; }
              handler = 100;
              r1 = globalThis;
              r3 = H.globalValue("Promise");
              r2 = r3.resolve;
              r1 = {};
              r7 = r1;
              r6 = r5;
              r5 = H.spread(r7, r6);
              H.own(r1, "signal", r0);
              r0 = void 0;
              r1 = Reflect.apply(r4, r0, [r1]);
              r2 = Reflect.apply(r2, r3, [r1]);
              r1 = r2.catch;
              r0 = make39188(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
              handler = -1;
              return r0;
            case 100:
              handler = -1;
              r0 = caught;
              r0 = globalThis;
              r1 = H.globalValue("Promise");
              r0 = r1.resolve;
              r0 = Reflect.apply(r0, r1, []);
              return r0;
            case 121:
              handler = -1;
              r0 = globalThis;
              r1 = H.globalValue("Promise");
              r0 = r1.resolve;
              r0 = Reflect.apply(r0, r1, []);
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

  // F39188
  function make39188(env) {
    return H.capture(function fn39188() {
      return void 0;
    }, env);
  }

  return make1530(void 0);
};
