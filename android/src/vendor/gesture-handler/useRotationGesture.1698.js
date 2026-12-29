// Metro 1698 · useRotationGesture
module.exports = function(H) {
  // F1699
  function make1699(env) {
    return H.capture(function module1698(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      r4 = H.scope(env);
      r3 = metroRequire;
      r4[0] = r3;
      r6 = exports;
      r3 = dependencies;
      r4[1] = r3;
      r3 = make11767(r4);
      r4[4] = r3;
      r3 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r8, r9, [r6, r7, r5]);
      r5 = make11768(r4);
      r6.useRotationGesture = r5;
      r7 = [];
      r5 = {code: "(function diffCalculator_Pnpm_useRotationGestureTs1(current,previous){return{rotationChange:previous?current.rotation-previous.rotation:current.rotation};})"};
      r7[0] = r5;
      r6 = r7;
      r5 = H.begin(r6);
      step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
      r6 = r5;
      r1 = void 0;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r7;
      }
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = make23306(r1);
      r0 = 4592561053326.0;
      r5.__workletHash = r0;
      r5.__initData = r6;
      r4[2] = r5;
      r7 = [];
      r5 = {code: "(function fillInDefaultValues_Pnpm_useRotationGestureTs2(event){event.rotationChange=0;})"};
      r7[0] = r5;
      r6 = r7;
      r5 = H.begin(r6);
      step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
      r6 = r5;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r7;
      }
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = make23307(r1);
      r0 = 4459233048852.0;
      r5.__workletHash = r0;
      r5.__initData = r6;
      r4[3] = r5;
      r3 = H.globalValue("Map");
      r5 = void 0;
      r13 = r5;
      r3 = Reflect.construct(r3, []);
      r3 = H.isObject(r3) ? r3 : r5;
      r4[5] = r3;
      r3 = {};
      r4[6] = r3;
      return r1;
    }, env);
  }

  // F11767 · transformRotationProps
  function make11767(env) {
    return H.capture(function transformRotationProps(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_getChangeEventCalculator = value4.getChangeEventCalculator;
      const value5 = env[2];
      const value6 = get_getChangeEventCalculator(value5);
      arg1.changeEventCalculator = value6;
      const value7 = env[3];
      arg1.fillInDefaultValues = value7;
      return arg1;
    }, env);
  }

  // F11768 · useRotationGesture
  function make11768(env) {
    return H.capture(function useRotationGesture() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r6 = arguments[0];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = r2[6];
      }
      r4 = r2[0];
      r1 = r2[1];
      r3 = r1[0];
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.useClonedAndRemappedConfig;
      r3 = r2[5];
      r2 = r2[4];
      r3 = Reflect.apply(r5, r0, [r6, r3, r2]);
      r2 = r1[1];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.useGesture;
      r1 = r1[2];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.SingleGestureName;
      r1 = r1.Rotation;
      r1 = Reflect.apply(r2, r0, [r1, r3]);
      return r1;
    }, env);
  }

  // F23306 · diffCalculator
  function make23306(env) {
    return H.capture(function diffCalculator(arg1, arg2) {
      var r0, r1, r2;
      r0 = arg2;
      r1 = arg1;
      r2 = r1.rotation;
      if (!(r0)) {
        r1 = r2;
      } else {
        r0 = r0.rotation;
        r1 = r2 - r0;
      }
      r0 = {rotationChange: null};
      r0.rotationChange = r1;
      return r0;
    }, env);
  }

  // F23307 · fillInDefaultValues
  function make23307(env) {
    return H.capture(function fillInDefaultValues(arg1) {
      arg1.rotationChange = 0;
      return void 0;
    }, env);
  }

  return make1699(void 0);
};
