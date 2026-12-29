// Metro 46 · RCTDeviceEventEmitterImpl
module.exports = function(H) {
  // F47
  function make47(env) {
    return H.capture(function module46(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = H.scope(env);
      r7 = metroRequire;
      r5[0] = r7;
      r2 = exports;
      r1 = dependencies;
      r5[1] = r1;
      r3 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r8, r9, [r2, r6, r4]);
      r0 = void 0;
      r2.default = r0;
      r4 = r1[0];
      r6 = Reflect.apply(r7, r0, [r4]);
      r4 = r6.default;
      r1 = r1[1];
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = Reflect.apply(r4, r6, [r1]);
      r1 = r1.default;
      r1 = H.derived(make3279(r5), r1); r4 = r1.prototype;
      r7 = "emit";
      r6 = make3280(r5);
      H.own(r4, r7, r6, false);
      r5[3] = r1;
      r5[2] = r4;
      r13 = void 0;
      r1 = Reflect.construct(r1, []);
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = {configurable: true, value: null};
      r5.value = r1;
      r4 = "__rctDeviceEventEmitter";
      r3 = global;
      r3 = Reflect.apply(r6, r7, [r3, r4, r5]);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F3279 · RCTDeviceEventEmitterImpl
  function make3279(env) {
    return H.capture(function RCTDeviceEventEmitterImpl() {
      "use strict";
      const value = env[3];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F3280 · emit
  function make3280(env) {
    return H.capture(function emit(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = this;
              r0 = env;
              r8 = arg1;
              r7 = 1;
              r13 = r7;
              r6 = H.rest(arguments, r13);
              r3 = r0[0];
              r1 = r0[1];
              r4 = r1[2];
              r2 = void 0;
              r4 = Reflect.apply(r3, r2, [r4]);
              r4 = r4.isEnabled;
              r4 = Reflect.apply(r4, r2, []);
              if (r4) { block = 103; continue; }
              r4 = r0[2];
              r4 = H.proto(r4);
              r9 = Reflect.get(r4, "emit", r5);
              r4 = [];
              r4[0] = r8;
              r13 = r4;
              r12 = r6;
              r11 = r7;
              r10 = H.append(r13, r12, r11);
              r13 = r9;
              r12 = r4;
              r11 = r5;
              r4 = Reflect.apply(r13, r11, r12);
              block = 216; continue;
            case 103:
              handler = -1;
              r4 = r1[2];
              r4 = Reflect.apply(r3, r2, [r4]);
              r9 = r4.beginEvent;
              r4 = globalThis;
              r4 = H.globalValue("HermesInternal");
              r10 = r4.concat;
              r4 = "RCTDeviceEventEmitter.emit#";
              r4 = Reflect.apply(r10, r4, [r8]);
              r4 = Reflect.apply(r9, r2, [r4]);
              handler = 218;
              r0 = r0[2];
              r0 = H.proto(r0);
              r4 = Reflect.get(r0, "emit", r5);
              r0 = [];
              r0[0] = r8;
              r13 = r0;
              r12 = r6;
              r11 = r7;
              r6 = H.append(r13, r12, r11);
              r13 = r4;
              r12 = r0;
              r11 = r5;
              r0 = Reflect.apply(r13, r11, r12);
              handler = -1;
              r0 = r1[2];
              r0 = Reflect.apply(r3, r2, [r0]);
              r0 = r0.endEvent;
              r0 = Reflect.apply(r0, r2, []);
            case 216:
              handler = -1;
              return r2;
            case 218:
              handler = -1;
              r0 = caught;
              r1 = r1[2];
              r1 = Reflect.apply(r3, r2, [r1]);
              r1 = r1.endEvent;
              r1 = Reflect.apply(r1, r2, []);
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make47(void 0);
};
