// Metro 2732 · pushShared
module.exports = function(H) {
  // F2733
  function make2733(env) {
    return H.capture(function module2732(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r6 = H.scope(env);
      r9 = metroRequire;
      r6[0] = r9;
      r4 = exports;
      r8 = dependencies;
      r6[1] = r8;
      r5 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r7 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r10, r11, [r4, r7, r5]);
      r2 = void 0;
      r4.HANDLE_HIT_H = r2;
      r4.HANDLE_HIT_W = r2;
      r4.parked = r2;
      r5 = make18135(r6);
      r4.pushShared = r5;
      r4.spring = r2;
      r4.springConfig = r2;
      r10 = [];
      r5 = {code: "(function springConfig_TabletMotionTs1(velocity=0){return{velocity:velocity,damping:22,stiffness:260,mass:0.8,overshootClamping:true};})"};
      r10[0] = r5;
      r7 = r10;
      r5 = H.begin(r7);
      step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
      r7 = r5;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r10;
      }
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = make28711(r2);
      r0 = 3395395126997.0;
      r5.__workletHash = r0;
      r5.__initData = r7;
      r4.springConfig = r5;
      r7 = [];
      r10 = {code: "(function spring_TabletMotionTs2(toValue,velocity=0){let[withSpring,springConfig]=this.__closure;return withSpring(toValue,springConfig(velocity));})"};
      r7[0] = r10;
      r8 = r8[0];
      r8 = Reflect.apply(r9, r2, [r8]);
      r8 = r8.withSpring;
      r7[1] = r8;
      r7[2] = r5;
      r5 = H.scope(env);
      r5[0] = r2;
      r5[1] = r2;
      r11 = r7;
      r8 = H.begin(r11);
      r7 = r11;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r10 = void 0;
      if (!(r1)) {
        r9 = r11;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r5[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r11;
          r1 = r3;
        }
      }
      r5[1] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r5 = make28712(r5);
      r8 = [];
      r8[0] = r10;
      r8[1] = r9;
      r5.__closure = r8;
      r0 = 9147215347384.0;
      r5.__workletHash = r0;
      r5.__initData = r7;
      r4.spring = r5;
      r8 = [];
      r5 = {code: "(function parked_TabletMotionTs3(v){return v<=0.0005||v>=0.9995;})"};
      r8[0] = r5;
      r7 = r8;
      r5 = H.begin(r7);
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r7 = r5;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r8;
      }
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = make28713(r2);
      r0 = 7624539507257.0;
      r5.__workletHash = r0;
      r5.__initData = r7;
      r4.parked = r5;
      r5 = {code: "(function TabletMotionTs4(sv,value){sv.value=value;})"};
      r6[2] = r5;
      r0 = 40;
      r4.HANDLE_HIT_W = r0;
      r0 = 96;
      r4.HANDLE_HIT_H = r0;
      return r2;
    }, env);
  }

  // F18135 · pushShared
  function make18135(env) {
    return H.capture(function pushShared(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      r3 = env;
      r5 = r3[0];
      r4 = r3[1];
      r4 = r4[0];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r6 = r4.runOnUI;
      r3 = r3[2];
      r5 = [];
      r5[0] = r3;
      r4 = r5;
      r3 = H.begin(r4);
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r4;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r5 = arg1;
      r4 = arg2;
      r3 = make34957(r1);
      r0 = 10930890084491.0;
      r3.__workletHash = r0;
      r3.__initData = r7;
      r3 = Reflect.apply(r6, r1, [r3]);
      r3 = Reflect.apply(r3, r1, [r5, r4]);
      return r1;
    }, env);
  }

  // F28711 · springConfig
  function make28711(env) {
    return H.capture(function springConfig() {
      var r0, r1, r2, r3;
      r3 = arguments[0];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r3 = 0;
      }
      r2 = {velocity: null, damping: 22, stiffness: 260, mass: 0.8, overshootClamping: true};
      r2.velocity = r3;
      return r2;
    }, env);
  }

  // F28712 · spring
  function make28712(env) {
    return H.capture(function spring(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arguments[1];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r5 = 0;
      }
      r2 = env;
      r4 = arg1;
      r3 = r2[0];
      r2 = r2[1];
      r2 = Reflect.apply(r2, r1, [r5]);
      r2 = Reflect.apply(r3, r1, [r4, r2]);
      return r2;
    }, env);
  }

  // F28713 · parked
  function make28713(env) {
    return H.capture(function parked(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = 0.0005;
      r1 = r3 <= r0;
      if (!(r1)) {
        r0 = 0.9995;
        r1 = r3 >= r0;
      }
      return r1;
    }, env);
  }

  // F34957 · TabletMotionTs4
  function make34957(env) {
    return H.capture(function TabletMotionTs4(arg1, arg2) {
      arg1.value = arg2;
      return void 0;
    }, env);
  }

  return make2733(void 0);
};
