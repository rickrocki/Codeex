// Metro 2160 · createEmptyListTracker
module.exports = function(H) {
  // F2161
  function make2161(env) {
    return H.capture(function module2160(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EMPTY_LIST_CONFIRMATIONS = void 0;
      exports.createEmptyListTracker = make15238(scope);
      exports.EMPTY_LIST_CONFIRMATIONS = 2;
      scope[0] = 2;
      return void 0;
    }, env);
  }

  // F15238 · createEmptyListTracker
  function make15238(env) {
    return H.capture(function createEmptyListTracker() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arguments[0];
            r1 = void 0;
            if (!(r4 === r1)) { block = 11; continue; }
            r4 = {};
          case 11:
            r3 = H.scope(null);
            r3[0] = r1;
            r3[1] = r1;
            r3[2] = r1;
            r5 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r2 = r4.confirmations;
            r2 = Reflect.apply(r6, r7, [r2]);
            if (!r2) { block = 68; continue; }
            r2 = r4.confirmations;
            r0 = 0;
            if (r2 > r0) { block = 77; continue; }
          case 68:
            r2 = env;
            r2 = r2[0];
            block = 100; continue;
          case 77:
            r6 = H.globalValue("Math");
            r5 = r6.trunc;
            r4 = r4.confirmations;
            r2 = Reflect.apply(r5, r6, [r4]);
          case 100:
            r3[0] = r2;
            r0 = 0;
            r3[1] = r0;
            r2 = "";
            r3[2] = r2;
            r2 = {decide: null, reset: null, reads: null};
            r4 = make25835(r3);
            r2.decide = r4;
            r4 = make25836(r3);
            r2.reset = r4;
            r3 = make25837(r3);
            r2.reads = r3;
            return r2;
        }
      }
    }, env);
  }

  // F25835 · decide
  function make25835(env) {
    return H.capture(function decide(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arg1;
            r6 = r4.empty;
            r5 = r4.hadData;
            r2 = r4.ownConfirmed;
            r4 = r4.emptyStamp;
            if (!r6) { block = 36; continue; }
            if (r5) { block = 56; continue; }
          case 36:
            r0 = 0;
            r3[1] = r0;
            r5 = "";
            r3[2] = r5;
            r5 = "accept";
            return r5;
          case 56:
            r1 = true;
            if (r2 === r1) { block = 142; continue; }
            if (r4) { block = 69; continue; }
            r4 = "";
          case 69:
            r2 = "";
            if (r4 === r2) { block = 89; continue; }
            r5 = r3[2];
            if (r5 === r2) { block = 89; continue; }
            if (r4 === r5) { block = 134; continue; }
          case 89:
            r1 = r3[1];
            r0 = 1;
            r0 = r1 + r0;
            r3[1] = r0;
            r5 = r3[0];
            if (r0 >= r5) { block = 124; continue; }
            r3[2] = r4;
            r4 = "hold";
            return r4;
          case 124:
            r3[2] = r2;
            r2 = "accept";
            return r2;
          case 134:
            r2 = "hold";
            return r2;
          case 142:
            r0 = 0;
            r3[1] = r0;
            r2 = "";
            r3[2] = r2;
            r2 = "accept";
            return r2;
        }
      }
    }, env);
  }

  // F25836 · reset
  function make25836(env) {
    return H.capture(function reset() {
      env[1] = 0;
      env[2] = "";
      return void 0;
    }, env);
  }

  // F25837 · reads
  function make25837(env) {
    return H.capture(function reads() {
      return env[1];
    }, env);
  }

  return make2161(void 0);
};
