// Metro 1310 · installWorkletsSupport
module.exports = function(H) {
  // F1311
  function make1311(env) {
    return H.capture(function module1310(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.installWorkletsSupport = make9961(scope);
      const value2 = {code: "(function determine_Pnpm_installWorkletsSupportTs1(value){let[boxedNitroProxy]=this.__closure;const nitroProxy=boxedNitroProxy.unbox();return nitroProxy.isHybridObject(value);})"};
      scope[2] = value2;
      const value3 = {code: "(function pack_Pnpm_installWorkletsSupportTs2(value){let[boxedNitroProxy]=this.__closure;const nitroProxy=boxedNitroProxy.unbox();return nitroProxy.box(value);})"};
      scope[3] = value3;
      const value4 = {code: "(function unpack_Pnpm_installWorkletsSupportTs3(value){return value.unbox();})"};
      scope[4] = value4;
      return void 0;
    }, env);
  }

  // F9961 · installWorkletsSupport
  function make9961(env) {
    return H.capture(function installWorkletsSupport() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 172;
              r3 = env;
              r6 = r3[0];
              r0 = r3[1];
              r1 = r0[0];
              r2 = void 0;
              r1 = Reflect.apply(r6, r2, [r1]);
              r1 = r1.registerCustomSerializable;
              r4 = r0[1];
              r4 = Reflect.apply(r6, r2, [r4]);
              r5 = r4.NitroModules;
              r4 = r5.box;
              r0 = r0[1];
              r0 = Reflect.apply(r6, r2, [r0]);
              r0 = r0.NitroModules;
              r4 = Reflect.apply(r4, r5, [r0]);
              r0 = {name: "nitro.HybridObject", determine: null, pack: null, unpack: null};
              r5 = r3[2];
              r6 = [];
              r6[0] = r5;
              r6[1] = r4;
              r5 = make22389(r2);
              r5 = Reflect.apply(r5, r2, [r6]);
              r0.determine = r5;
              r6 = r3[3];
              r5 = [];
              r5[0] = r6;
              r5[1] = r4;
              r4 = make22390(r2);
              r4 = Reflect.apply(r4, r2, [r5]);
              r0.pack = r4;
              r3 = r3[4];
              r4 = [];
              r4[0] = r3;
              r3 = make22391(r2);
              r3 = Reflect.apply(r3, r2, [r4]);
              r0.unpack = r3;
              r0 = Reflect.apply(r1, r2, [r0]);
              block = 174; continue;
            case 172:
              handler = -1;
              r0 = caught;
            case 174:
              handler = -1;
              r0 = void 0;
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

  // F22389 · determine_Pnpm_installWorkletsSupportTs1Factory
  function make22389(env) {
    return H.capture(function determine_Pnpm_installWorkletsSupportTs1Factory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, step;
      r4 = arg1;
      r6 = H.begin(r4);
      r5 = r4;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r2 = void 0;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r4 = step.value; } else { r6 = r4 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r4;
          r1 = r3;
        }
      }
      r4 = H.scope(env);
      r4[0] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make31597(r4);
      r6 = [];
      r6[0] = r7;
      r4.__closure = r6;
      r0 = 9405163704609.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F22390 · pack_Pnpm_installWorkletsSupportTs2Factory
  function make22390(env) {
    return H.capture(function pack_Pnpm_installWorkletsSupportTs2Factory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, step;
      r4 = arg1;
      r6 = H.begin(r4);
      r5 = r4;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r2 = void 0;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r4 = step.value; } else { r6 = r4 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r4;
          r1 = r3;
        }
      }
      r4 = H.scope(env);
      r4[0] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make31598(r4);
      r6 = [];
      r6[0] = r7;
      r4.__closure = r6;
      r0 = 10245349147904.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F22391 · unpack_Pnpm_installWorkletsSupportTs3Factory
  function make22391(env) {
    return H.capture(function unpack_Pnpm_installWorkletsSupportTs3Factory(arg1) {
      var r0, r1, r2, r3, r4, r5, step;
      r4 = arg1;
      r3 = H.begin(r4);
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r4 = r3;
      r1 = void 0;
      r2 = r4 === r1;
      r4 = void 0;
      if (!(r2)) {
        r4 = r5;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make31599(r1);
      r0 = 12389898692263.0;
      r3.__workletHash = r0;
      r3.__initData = r4;
      return r3;
    }, env);
  }

  // F31597 · determine
  function make31597(env) {
    return H.capture(function determine(arg1) {
      const value = env[0];
      const get_unbox = value.unbox;
      const value2 = Reflect.apply(get_unbox, value, []);
      const get_isHybridObject = value2.isHybridObject;
      return Reflect.apply(get_isHybridObject, value2, [arg1]);
    }, env);
  }

  // F31598 · pack
  function make31598(env) {
    return H.capture(function pack(arg1) {
      const value = env[0];
      const get_unbox = value.unbox;
      const value2 = Reflect.apply(get_unbox, value, []);
      const get_box = value2.box;
      return Reflect.apply(get_box, value2, [arg1]);
    }, env);
  }

  // F31599 · unpack
  function make31599(env) {
    return H.capture(function unpack(arg1) {
      const get_unbox = arg1.unbox;
      return Reflect.apply(get_unbox, arg1, []);
    }, env);
  }

  return make1311(void 0);
};
