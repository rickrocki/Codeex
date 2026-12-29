// Metro 897 · ScreenTransition
module.exports = function(H) {
  // F898
  function make898(env) {
    return H.capture(function module897(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r4 = exports;
      r3 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r6, r7, [r4, r5, r3]);
      r1 = void 0;
      r4.ScreenTransition = r1;
      r6 = [];
      r3 = {code: "(function pnpm_presetsTs1(event){return{transform:[{translateX:event.translationX}]};})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r6 = r3;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r5;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = {code: "(function pnpm_presetsTs2(event,screenSize){return{transform:[{translateX:(event.translationX-screenSize.width)*0.3}]};})"};
      r12 = {topScreenStyle: null, belowTopScreenStyle: null};
      r5 = make20963(r1);
      r0 = 4629151054119.0;
      r5.__workletHash = r0;
      r5.__initData = r6;
      r12.topScreenStyle = r5;
      r6 = [];
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make20964(r1);
      r0 = 7375465108043.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r12.belowTopScreenStyle = r3;
      r6 = [];
      r3 = {code: "(function pnpm_presetsTs3(event){return{transform:[{translateX:event.translationX}]};})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r6 = r3;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r5;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = {code: "(function pnpm_presetsTs4(event,screenSize){return{transform:[{translateX:(event.translationX+screenSize.width)*0.3}]};})"};
      r11 = {topScreenStyle: null, belowTopScreenStyle: null};
      r5 = make20965(r1);
      r0 = 2762335275941.0;
      r5.__workletHash = r0;
      r5.__initData = r6;
      r11.topScreenStyle = r5;
      r6 = [];
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make20966(r1);
      r0 = 17301737520139.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r11.belowTopScreenStyle = r3;
      r6 = [];
      r3 = {code: "(function pnpm_presetsTs5(event){return{transform:[{translateY:event.translationY}]};})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r6 = r3;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r5;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = {code: "(function pnpm_presetsTs6(event,screenSize){return{transform:[{translateY:(event.translationY-screenSize.height)*0.3}]};})"};
      r10 = {topScreenStyle: null, belowTopScreenStyle: null};
      r5 = make20967(r1);
      r0 = 7640759720003.0;
      r5.__workletHash = r0;
      r5.__initData = r6;
      r10.topScreenStyle = r5;
      r6 = [];
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make20968(r1);
      r0 = 12722744113750.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r10.belowTopScreenStyle = r3;
      r6 = [];
      r3 = {code: "(function pnpm_presetsTs7(event){return{transform:[{translateY:event.translationY}]};})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r6 = r3;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r5;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = {code: "(function pnpm_presetsTs8(event,screenSize){return{transform:[{translateY:(event.translationY+screenSize.height)*0.3}]};})"};
      r9 = {topScreenStyle: null, belowTopScreenStyle: null};
      r5 = make20969(r1);
      r0 = 15381200570305.0;
      r5.__workletHash = r0;
      r5.__initData = r6;
      r9.topScreenStyle = r5;
      r6 = [];
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make20970(r1);
      r0 = 6175952613406.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r9.belowTopScreenStyle = r3;
      r6 = [];
      r3 = {code: "(function pnpm_presetsTs9(event,_screenSize){return{transform:[{translateX:event.translationX},{translateY:event.translationY}]};})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r6 = r3;
      r2 = r6 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r5;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = {code: "(function pnpm_presetsTs10(_event,_screenSize){return{};})"};
      r6 = {topScreenStyle: null, belowTopScreenStyle: null};
      r5 = make20971(r1);
      r0 = 8024801444266.0;
      r5.__workletHash = r0;
      r5.__initData = r7;
      r6.topScreenStyle = r5;
      r7 = [];
      r7[0] = r3;
      r5 = r7;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r7;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make20972(r1);
      r0 = 133951609489.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r6.belowTopScreenStyle = r3;
      r7 = [];
      r3 = {code: "(function pnpm_presetsTs11(event,_screenSize){return{transform:[{translateX:event.translationX}]};})"};
      r7[0] = r3;
      r5 = r7;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r7 = r3;
      r2 = r7 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r5;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = {code: "(function pnpm_presetsTs12(_event,_screenSize){return{};})"};
      r8 = {topScreenStyle: null, belowTopScreenStyle: null};
      r5 = make20973(r1);
      r0 = 7012112004332.0;
      r5.__workletHash = r0;
      r5.__initData = r7;
      r8.topScreenStyle = r5;
      r7 = [];
      r7[0] = r3;
      r5 = r7;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r7;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make20974(r1);
      r0 = 16975516219603.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r8.belowTopScreenStyle = r3;
      r7 = [];
      r3 = {code: "(function pnpm_presetsTs13(event,_screenSize){return{transform:[{translateY:event.translationY}]};})"};
      r7[0] = r3;
      r5 = r7;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r7 = r3;
      r2 = r7 === r1;
      r13 = void 0;
      if (!(r2)) {
        r13 = r5;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = {code: "(function pnpm_presetsTs14(_event,_screenSize){return{};})"};
      r7 = {topScreenStyle: null, belowTopScreenStyle: null};
      r5 = make20975(r1);
      r0 = 3755188854286.0;
      r5.__workletHash = r0;
      r5.__initData = r13;
      r7.topScreenStyle = r5;
      r13 = [];
      r13[0] = r3;
      r5 = r13;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r13 = step.value; } else { r3 = r13 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r13;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make20976(r1);
      r0 = 6774886824469.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r7.belowTopScreenStyle = r3;
      r13 = [];
      r3 = {code: "(function pnpm_presetsTs15(event,screenSize){return{opacity:1-Math.abs(event.translationX/screenSize.width)};})"};
      r13[0] = r3;
      r5 = r13;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r13 = r3;
      r2 = r13 === r1;
      r14 = void 0;
      if (!(r2)) {
        r14 = r5;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = {code: "(function pnpm_presetsTs16(_event,_screenSize){return{};})"};
      r5 = {topScreenStyle: null, belowTopScreenStyle: null};
      r13 = make20977(r1);
      r0 = 3613241494875.0;
      r13.__workletHash = r0;
      r13.__initData = r14;
      r5.topScreenStyle = r13;
      r14 = [];
      r14[0] = r3;
      r13 = r14;
      r3 = H.begin(r13);
      step = H.next(r3); if (step) { r14 = step.value; } else { r3 = r14 = void 0; };
      r13 = r3;
      r2 = r13 === r1;
      r13 = void 0;
      if (!(r2)) {
        r13 = r14;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make20978(r1);
      r0 = 6019970422871.0;
      r3.__workletHash = r0;
      r3.__initData = r13;
      r5.belowTopScreenStyle = r3;
      r3 = {SwipeRight: null, SwipeLeft: null, SwipeDown: null, SwipeUp: null, Horizontal: null, Vertical: null, TwoDimensional: null, SwipeRightFade: null};
      r3.SwipeRight = r12;
      r3.SwipeLeft = r11;
      r3.SwipeDown = r10;
      r3.SwipeUp = r9;
      r3.Horizontal = r8;
      r3.Vertical = r7;
      r3.TwoDimensional = r6;
      r3.SwipeRightFade = r5;
      r4.ScreenTransition = r3;
      return r1;
    }, env);
  }

  // F20963 · pnpm_presetsTs1
  function make20963(env) {
    return H.capture(function pnpm_presetsTs1(arg1) {
      "use strict";
      const value = {transform: null};
      const value2 = {translateX: null};
      const get_translationX = arg1.translationX;
      value2.translateX = get_translationX;
      const value3 = [];
      value3[0] = value2;
      value.transform = value3;
      return value;
    }, env);
  }

  // F20964 · pnpm_presetsTs2
  function make20964(env) {
    return H.capture(function pnpm_presetsTs2(arg1, arg2) {
      "use strict";
      const value = {transform: null};
      const value2 = {translateX: null};
      const get_translationX = arg1.translationX;
      const get_width = arg2.width;
      const value3 = get_translationX - get_width;
      const get_3 = 0.3;
      const value4 = value3 * get_3;
      value2.translateX = value4;
      const value5 = [];
      value5[0] = value2;
      value.transform = value5;
      return value;
    }, env);
  }

  // F20965 · pnpm_presetsTs3
  function make20965(env) {
    return H.capture(function pnpm_presetsTs3(arg1) {
      "use strict";
      const value = {transform: null};
      const value2 = {translateX: null};
      const get_translationX = arg1.translationX;
      value2.translateX = get_translationX;
      const value3 = [];
      value3[0] = value2;
      value.transform = value3;
      return value;
    }, env);
  }

  // F20966 · pnpm_presetsTs4
  function make20966(env) {
    return H.capture(function pnpm_presetsTs4(arg1, arg2) {
      "use strict";
      const value = {transform: null};
      const value2 = {translateX: null};
      const get_translationX = arg1.translationX;
      const get_width = arg2.width;
      const value3 = get_translationX + get_width;
      const get_3 = 0.3;
      const value4 = value3 * get_3;
      value2.translateX = value4;
      const value5 = [];
      value5[0] = value2;
      value.transform = value5;
      return value;
    }, env);
  }

  // F20967 · pnpm_presetsTs5
  function make20967(env) {
    return H.capture(function pnpm_presetsTs5(arg1) {
      "use strict";
      const value = {transform: null};
      const value2 = {translateY: null};
      const get_translationY = arg1.translationY;
      value2.translateY = get_translationY;
      const value3 = [];
      value3[0] = value2;
      value.transform = value3;
      return value;
    }, env);
  }

  // F20968 · pnpm_presetsTs6
  function make20968(env) {
    return H.capture(function pnpm_presetsTs6(arg1, arg2) {
      "use strict";
      const value = {transform: null};
      const value2 = {translateY: null};
      const get_translationY = arg1.translationY;
      const get_height = arg2.height;
      const value3 = get_translationY - get_height;
      const get_3 = 0.3;
      const value4 = value3 * get_3;
      value2.translateY = value4;
      const value5 = [];
      value5[0] = value2;
      value.transform = value5;
      return value;
    }, env);
  }

  // F20969 · pnpm_presetsTs7
  function make20969(env) {
    return H.capture(function pnpm_presetsTs7(arg1) {
      "use strict";
      const value = {transform: null};
      const value2 = {translateY: null};
      const get_translationY = arg1.translationY;
      value2.translateY = get_translationY;
      const value3 = [];
      value3[0] = value2;
      value.transform = value3;
      return value;
    }, env);
  }

  // F20970 · pnpm_presetsTs8
  function make20970(env) {
    return H.capture(function pnpm_presetsTs8(arg1, arg2) {
      "use strict";
      const value = {transform: null};
      const value2 = {translateY: null};
      const get_translationY = arg1.translationY;
      const get_height = arg2.height;
      const value3 = get_translationY + get_height;
      const get_3 = 0.3;
      const value4 = value3 * get_3;
      value2.translateY = value4;
      const value5 = [];
      value5[0] = value2;
      value.transform = value5;
      return value;
    }, env);
  }

  // F20971 · pnpm_presetsTs9
  function make20971(env) {
    return H.capture(function pnpm_presetsTs9(arg1, arg2) {
      "use strict";
      const value = {transform: null};
      const value2 = {translateX: null};
      const get_translationX = arg1.translationX;
      value2.translateX = get_translationX;
      const value3 = [];
      value3[0] = value2;
      const value4 = {translateY: null};
      const get_translationY = arg1.translationY;
      value4.translateY = get_translationY;
      value3[1] = value4;
      value.transform = value3;
      return value;
    }, env);
  }

  // F20972 · pnpm_presetsTs10
  function make20972(env) {
    return H.capture(function pnpm_presetsTs10(arg1, arg2) {
      "use strict";
      return {};
    }, env);
  }

  // F20973 · pnpm_presetsTs11
  function make20973(env) {
    return H.capture(function pnpm_presetsTs11(arg1, arg2) {
      "use strict";
      const value = {transform: null};
      const value2 = {translateX: null};
      const get_translationX = arg1.translationX;
      value2.translateX = get_translationX;
      const value3 = [];
      value3[0] = value2;
      value.transform = value3;
      return value;
    }, env);
  }

  // F20974 · pnpm_presetsTs12
  function make20974(env) {
    return H.capture(function pnpm_presetsTs12(arg1, arg2) {
      "use strict";
      return {};
    }, env);
  }

  // F20975 · pnpm_presetsTs13
  function make20975(env) {
    return H.capture(function pnpm_presetsTs13(arg1, arg2) {
      "use strict";
      const value = {transform: null};
      const value2 = {translateY: null};
      const get_translationY = arg1.translationY;
      value2.translateY = get_translationY;
      const value3 = [];
      value3[0] = value2;
      value.transform = value3;
      return value;
    }, env);
  }

  // F20976 · pnpm_presetsTs14
  function make20976(env) {
    return H.capture(function pnpm_presetsTs14(arg1, arg2) {
      "use strict";
      return {};
    }, env);
  }

  // F20977 · pnpm_presetsTs15
  function make20977(env) {
    return H.capture(function pnpm_presetsTs15(arg1, arg2) {
      "use strict";
      const value = {opacity: null};
      const global_Math = H.globalValue("Math");
      const get_abs = global_Math.abs;
      const get_translationX = arg1.translationX;
      const get_width = arg2.width;
      const value2 = get_translationX / get_width;
      const value3 = Reflect.apply(get_abs, global_Math, [value2]);
      const value4 = 1 - value3;
      value.opacity = value4;
      return value;
    }, env);
  }

  // F20978 · pnpm_presetsTs16
  function make20978(env) {
    return H.capture(function pnpm_presetsTs16(arg1, arg2) {
      "use strict";
      return {};
    }, env);
  }

  return make898(void 0);
};
