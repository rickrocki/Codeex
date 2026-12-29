// Metro 3025 · installHermesGcSupervisor
module.exports = function(H) {
  // F3026
  function make3026(env) {
    return H.capture(function module3025(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = global;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.installHermesGcSupervisor = make19222(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[1] = imported;
      scope[2] = 4000;
      scope[3] = 201326592;
      scope[4] = 268435456;
      return void 0;
    }, env);
  }

  // F19222 · installHermesGcSupervisor
  function make19222(env) {
    return H.capture(function installHermesGcSupervisor() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = H.scope(env);
      r5 = r4[0];
      r3[0] = r5;
      r5 = r5.gc;
      if (!(!(typeof r5 === "function"))) {
        r1 = null;
        r3[1] = r1;
        r0 = -1;
        r3[2] = r0;
        r6 = make30416(r3);
        r3[3] = r6;
        r5 = make30417(r3);
        r3[4] = r5;
        r5 = make30418(r3);
        r3[5] = r5;
        r5 = globalThis;
        r5 = H.globalValue("setInterval");
        r2 = r4[2];
        r1 = void 0;
        r5 = Reflect.apply(r5, r1, [r6, r2]);
        r3[1] = r5;
        r4 = r4[1];
        r6 = r4.AppState;
        r5 = r6.addEventListener;
        r4 = "change";
        r3 = make30419(r3);
        r3 = Reflect.apply(r5, r6, [r4, r3]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F30416 · tick
  function make30416(env) {
    return H.capture(function tick() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r8 = void 0;
              r1 = void 0;
              r5 = void 0;
              r4 = void 0;
              handler = 224;
              r6 = env;
              r2 = r6[0];
              r10 = r2.HermesInternal;
              r3 = null;
              r7 = r10 == r3;
              r9 = void 0;
              if (r7) { block = 52; continue; }
              r7 = r10.getInstrumentedStats;
              r11 = r7 == r3;
              r9 = void 0;
              if (r11) { block = 52; continue; }
              r9 = Reflect.apply(r7, r10, []);
            case 52:
              handler = 224;
              r8 = r9;
              r10 = -1;
              r7 = r10;
              if (!r9) { block = 96; continue; }
              r9 = r8;
              r9 = r9.js_heapSize;
              r7 = r10;
              if (!(typeof r9 === "number")) { block = 96; continue; }
              r9 = r8;
              r7 = r9.js_heapSize;
            case 96:
              handler = 224;
              r1 = r7;
              r9 = r8;
              r7 = r10;
              if (!r9) { block = 134; continue; }
              r9 = r8;
              r9 = r9.js_totalAllocatedBytes;
              r7 = r10;
              if (!(typeof r9 === "number")) { block = 134; continue; }
              r7 = r8.js_totalAllocatedBytes;
            case 134:
              handler = 224;
              r5 = r7;
              r8 = 0;
              r9 = r7 >= r8;
              r7 = 0;
              if (!r9) { block = 172; continue; }
              r9 = r6[2];
              r9 = r9 >= r8;
              r7 = 0;
              if (!r9) { block = 172; continue; }
              r10 = r5;
              r9 = r6[2];
              r7 = r10 - r9;
            case 172:
              handler = 224;
              r4 = r7;
              r7 = r5;
              if (!(r7 >= r8)) { block = 186; continue; }
              r6[2] = r5;
            case 186:
              handler = 224;
              r6 = r1;
              r1 = env.p;
              r5 = r1[3];
              if (r6 >= r5) { block = 208; continue; }
              r1 = r1[4];
              if (!(r4 >= r1)) { block = 222; continue; }
            case 208:
              handler = 224;
              r1 = r2.gc;
              if (r1 == r3) { block = 222; continue; }
              r1 = Reflect.apply(r1, r2, []);
            case 222:
              handler = 224;
              block = 226; continue;
            case 224:
              handler = -1;
              r1 = caught;
            case 226:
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

  // F30417 · start
  function make30417(env) {
    return H.capture(function start() {
    }, env);
  }

  // F30418 · stop
  function make30418(env) {
    return H.capture(function stop() {
    }, env);
  }

  // F30419
  function make30419(env) {
    return H.capture(function fn30419(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = "active";
            r2 = arg1;
            if (r2 === r4) { block = 71; continue; }
            r2 = r3[5];
            if (typeof r2 === "function") { block = 36; continue; }
            r7 = "Trying to call a non-function";
            r2 = H.invalid(r7);
          case 36:
            r2 = r3[1];
            r0 = null;
            if (r2 === r0) { block = 138; continue; }
            r2 = globalThis;
            r4 = H.globalValue("clearInterval");
            r2 = r3[1];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r3[1] = r0;
            block = 138; continue;
          case 71:
            r4 = r3[3];
            r1 = void 0;
            r0 = Reflect.apply(r4, r1, []);
            r2 = r3[4];
            if (typeof r2 === "function") { block = 103; continue; }
            r7 = "Trying to call a non-function";
            r2 = H.invalid(r7);
          case 103:
            r2 = r3[1];
            r0 = null;
            if (!(r2 === r0)) { block = 138; continue; }
            r2 = globalThis;
            r2 = H.globalValue("setInterval");
            r5 = env.p;
            r0 = r5[2];
            r2 = Reflect.apply(r2, r1, [r4, r0]);
            r3[1] = r2;
          case 138:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  return make3026(void 0);
};
