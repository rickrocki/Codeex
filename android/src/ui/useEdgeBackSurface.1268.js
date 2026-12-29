// Metro 1268 · useEdgeBackSurface
module.exports = function(H) {
  // F1269
  function make1269(env) {
    return H.capture(function module1268(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EDGE_SWIPE_IDLE = void 0;
      exports.EDGE_SWIPE_OVERLAY = void 0;
      exports.EdgeBackSurfaceContext = void 0;
      exports.FadeSurfaceContext = void 0;
      exports.consumeSwipePop = make9771(scope);
      exports.edgeSwipeState = make9769(scope);
      exports.markSwipePop = make9770(scope);
      exports.nextEdgeSwipeToken = make9767(scope);
      exports.nextInnerSwipeToken = make9768(scope);
      exports.resetOverlaySwipe = make9775(scope);
      exports.useEdgeBackSurface = make9772(scope);
      exports.useEdgeSwipeAwayStyle = make9774(scope);
      exports.useScreenFadeShadowOff = make9773(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = -2;
      exports.EDGE_SWIPE_IDLE = value3;
      scope[3] = value3;
      const value4 = -1;
      exports.EDGE_SWIPE_OVERLAY = value4;
      scope[4] = value4;
      const value5 = -1000;
      scope[5] = value5;
      scope[6] = 0;
      scope[7] = 0;
      scope[8] = null;
      scope[9] = false;
      const get_createContext = imported.createContext;
      const value6 = get_createContext(null);
      exports.EdgeBackSurfaceContext = value6;
      scope[10] = value6;
      const get_createContext2 = imported.createContext;
      const value7 = get_createContext2(null);
      exports.FadeSurfaceContext = value7;
      scope[11] = value7;
      const value8 = {code: "(function edgeBackSwipeTs1(){let[surface,fade,owner,progress,base]=this.__closure;const fading=surface!==null&&fade.value>0.5&&owner.value===surface&&progress.value>0.001;return fading?{shadowOpacity:0,shadowRadius:0,elevation:0}:{shadowOpacity:base.shadowOpacity,shadowRadius:base.shadowRadius,elevation:base.elevation};})"};
      scope[12] = value8;
      const value9 = {code: "(function edgeBackSwipeTs2(){let[visible,owner,EDGE_SWIPE_OVERLAY,fade,progress,x]=this.__closure;if(!visible){return{opacity:0,transform:[{translateX:0}]};}if(owner.value!==EDGE_SWIPE_OVERLAY){return{opacity:1,transform:[{translateX:0}]};}if(fade.value>0.5){return{opacity:1-progress.value,transform:[{translateX:0}]};}return{opacity:1,transform:[{translateX:x.value}]};})"};
      scope[13] = value9;
      return void 0;
    }, env);
  }

  // F9767 · nextEdgeSwipeToken
  function make9767(env) {
    return H.capture(function nextEdgeSwipeToken() {
      const value = env[6];
      const value2 = value + 1;
      env[6] = value2;
      return value2;
    }, env);
  }

  // F9768 · nextInnerSwipeToken
  function make9768(env) {
    return H.capture(function nextInnerSwipeToken() {
      const value = env[7];
      const value2 = value + 1;
      env[7] = value2;
      const value3 = env[5];
      return value3 - value2;
    }, env);
  }

  // F9769 · edgeSwipeState
  function make9769(env) {
    return H.capture(function edgeSwipeState() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r3 = r5[8];
      r1 = null;
      if (!(!(r3 === r1))) {
        r4 = {owner: null, x: null, progress: null, fade: null};
        r7 = r5[0];
        r6 = r5[1];
        r8 = r6[1];
        r1 = void 0;
        r8 = Reflect.apply(r7, r1, [r8]);
        r8 = r8.makeMutable;
        r2 = r5[3];
        r8 = Reflect.apply(r8, r1, [r2]);
        r4.owner = r8;
        r8 = r6[1];
        r8 = Reflect.apply(r7, r1, [r8]);
        r8 = r8.makeMutable;
        r0 = 0;
        r8 = Reflect.apply(r8, r1, [r0]);
        r4.x = r8;
        r8 = r6[1];
        r8 = Reflect.apply(r7, r1, [r8]);
        r8 = r8.makeMutable;
        r8 = Reflect.apply(r8, r1, [r0]);
        r4.progress = r8;
        r6 = r6[1];
        r6 = Reflect.apply(r7, r1, [r6]);
        r6 = r6.makeMutable;
        r6 = Reflect.apply(r6, r1, [r0]);
        r4.fade = r6;
        r5[8] = r4;
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F9770 · markSwipePop
  function make9770(env) {
    return H.capture(function markSwipePop() {
      env[9] = true;
      return void 0;
    }, env);
  }

  // F9771 · consumeSwipePop
  function make9771(env) {
    return H.capture(function consumeSwipePop() {
      const value = env[9];
      env[9] = false;
      return value;
    }, env);
  }

  // F9772 · useEdgeBackSurface
  function make9772(env) {
    return H.capture(function useEdgeBackSurface() {
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[10];
      return get_useContext(value2);
    }, env);
  }

  // F9773 · useScreenFadeShadowOff
  function make9773(env) {
    return H.capture(function useScreenFadeShadowOff(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r6 = env;
      r4 = r6[2];
      r5 = r4.useContext;
      r4 = r6[11];
      r2 = void 0;
      r10 = Reflect.apply(r5, r2, [r4]);
      r5 = r6[8];
      r1 = null;
      if (!(!(r5 === r1))) {
        r4 = {owner: null, x: null, progress: null, fade: null};
        r8 = r6[0];
        r7 = r6[1];
        r9 = r7[1];
        r9 = Reflect.apply(r8, r2, [r9]);
        r9 = r9.makeMutable;
        r1 = r6[3];
        r9 = Reflect.apply(r9, r2, [r1]);
        r4.owner = r9;
        r9 = r7[1];
        r9 = Reflect.apply(r8, r2, [r9]);
        r9 = r9.makeMutable;
        r0 = 0;
        r9 = Reflect.apply(r9, r2, [r0]);
        r4.x = r9;
        r9 = r7[1];
        r9 = Reflect.apply(r8, r2, [r9]);
        r9 = r9.makeMutable;
        r9 = Reflect.apply(r9, r2, [r0]);
        r4.progress = r9;
        r7 = r7[1];
        r7 = Reflect.apply(r8, r2, [r7]);
        r7 = r7.makeMutable;
        r7 = Reflect.apply(r7, r2, [r0]);
        r4.fade = r7;
        r6[8] = r4;
        r5 = r4;
      }
      r4 = arg1;
      r8 = r5.owner;
      r9 = r5.fade;
      r7 = r5.progress;
      r11 = r6[0];
      r5 = r6[1];
      r5 = r5[1];
      r5 = Reflect.apply(r11, r2, [r5]);
      r5 = r5.useAnimatedStyle;
      r11 = r6[12];
      r6 = [];
      r6[0] = r11;
      r6[1] = r10;
      r6[2] = r9;
      r6[3] = r8;
      r6[4] = r7;
      r6[5] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r13 = r6;
      r7 = H.begin(r13);
      r6 = r13;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r12 = void 0;
      if (!(r1)) {
        r8 = r13;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r8;
          r1 = r3;
        }
      }
      r4[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r13;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r8;
          r1 = r3;
        }
      }
      r4[1] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r13;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r8;
          r1 = r3;
        }
      }
      r4[2] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r13;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r14 = r7;
        r3 = r14 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[3] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r13 = step.value; } else { r7 = r13 = void 0; };
        r14 = r7;
        r3 = r14 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r13;
          r1 = r3;
        }
      }
      r4[4] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make31553(r4);
      r7 = [];
      r7[0] = r12;
      r7[1] = r11;
      r7[2] = r10;
      r7[3] = r9;
      r7[4] = r8;
      r4.__closure = r7;
      r0 = 8060677457565.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r4 = Reflect.apply(r5, r2, [r4]);
      return r4;
    }, env);
  }

  // F9774 · useEdgeSwipeAwayStyle
  function make9774(env) {
    return H.capture(function useEdgeSwipeAwayStyle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r4 = arg1;
      r2 = void 0;
      r11 = true;
      if (!(r4 === r2)) {
        r11 = r4;
      }
      r9 = env;
      r5 = r9[8];
      r1 = null;
      if (!(!(r5 === r1))) {
        r4 = {owner: null, x: null, progress: null, fade: null};
        r7 = r9[0];
        r6 = r9[1];
        r8 = r6[1];
        r8 = Reflect.apply(r7, r2, [r8]);
        r8 = r8.makeMutable;
        r1 = r9[3];
        r8 = Reflect.apply(r8, r2, [r1]);
        r4.owner = r8;
        r8 = r6[1];
        r8 = Reflect.apply(r7, r2, [r8]);
        r8 = r8.makeMutable;
        r0 = 0;
        r8 = Reflect.apply(r8, r2, [r0]);
        r4.x = r8;
        r8 = r6[1];
        r8 = Reflect.apply(r7, r2, [r8]);
        r8 = r8.makeMutable;
        r8 = Reflect.apply(r8, r2, [r0]);
        r4.progress = r8;
        r6 = r6[1];
        r6 = Reflect.apply(r7, r2, [r6]);
        r6 = r6.makeMutable;
        r6 = Reflect.apply(r6, r2, [r0]);
        r4.fade = r6;
        r9[8] = r4;
        r5 = r4;
      }
      r10 = r5.owner;
      r4 = r5.x;
      r7 = r5.progress;
      r8 = r5.fade;
      r6 = r9[0];
      r5 = r9[1];
      r5 = r5[1];
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.useAnimatedStyle;
      r12 = r9[13];
      r6 = [];
      r6[0] = r12;
      r6[1] = r11;
      r6[2] = r10;
      r1 = r9[4];
      r6[3] = r1;
      r6[4] = r8;
      r6[5] = r7;
      r6[6] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r14 = r6;
      r7 = H.begin(r14);
      r6 = r14;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r13 = void 0;
      if (!(r1)) {
        r8 = r14;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r8;
          r1 = r3;
        }
      }
      r4[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        r8 = r14;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r8;
          r1 = r3;
        }
      }
      r4[1] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r14;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r8;
          r1 = r3;
        }
      }
      r4[2] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r14;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r8;
          r1 = r3;
        }
      }
      r4[3] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r14;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r15 = r7;
        r3 = r15 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[4] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r14 = step.value; } else { r7 = r14 = void 0; };
        r15 = r7;
        r3 = r15 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r14;
          r1 = r3;
        }
      }
      r4[5] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make31554(r4);
      r7 = [];
      r7[0] = r13;
      r7[1] = r12;
      r7[2] = r11;
      r7[3] = r10;
      r7[4] = r9;
      r7[5] = r8;
      r4.__closure = r7;
      r0 = 3686249285455.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r4 = Reflect.apply(r5, r2, [r4]);
      return r4;
    }, env);
  }

  // F9775 · resetOverlaySwipe
  function make9775(env) {
    return H.capture(function resetOverlaySwipe() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = env;
      r3 = r7[8];
      r1 = null;
      if (!(!(r3 === r1))) {
        r4 = {owner: null, x: null, progress: null, fade: null};
        r6 = r7[0];
        r5 = r7[1];
        r8 = r5[1];
        r1 = void 0;
        r8 = Reflect.apply(r6, r1, [r8]);
        r8 = r8.makeMutable;
        r2 = r7[3];
        r8 = Reflect.apply(r8, r1, [r2]);
        r4.owner = r8;
        r8 = r5[1];
        r8 = Reflect.apply(r6, r1, [r8]);
        r8 = r8.makeMutable;
        r0 = 0;
        r8 = Reflect.apply(r8, r1, [r0]);
        r4.x = r8;
        r8 = r5[1];
        r8 = Reflect.apply(r6, r1, [r8]);
        r8 = r8.makeMutable;
        r8 = Reflect.apply(r8, r1, [r0]);
        r4.progress = r8;
        r5 = r5[1];
        r5 = Reflect.apply(r6, r1, [r5]);
        r5 = r5.makeMutable;
        r5 = Reflect.apply(r5, r1, [r0]);
        r4.fade = r5;
        r7[8] = r4;
        r3 = r4;
      }
      r6 = r3.owner;
      r5 = r3.x;
      r4 = r3.progress;
      r3 = r3.fade;
      r8 = r6.value;
      r1 = r7[4];
      if (!(!(r8 === r1))) {
        r1 = r7[3];
        r6.value = r1;
        r0 = 0;
        r5.value = r0;
        r4.value = r0;
        r3.value = r0;
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F31553 · edgeBackSwipeTs1
  function make31553(env) {
    return H.capture(function edgeBackSwipeTs1() {
      var r0, r1, r2, r3, r4, r5;
      r4 = env;
      r5 = r4[0];
      r1 = null;
      r1 = r5 !== r1;
      if (r1) {
        r3 = r4[1];
        r3 = r3.value;
        r0 = 0.5;
        r1 = r3 > r0;
      }
      if (r1) {
        r3 = r4[2];
        r3 = r3.value;
        r1 = r3 === r5;
      }
      if (r1) {
        r3 = r4[3];
        r3 = r3.value;
        r0 = 0.001;
        r1 = r3 > r0;
      }
      if (!(r1)) {
        r3 = {shadowOpacity: null, shadowRadius: null, elevation: null};
        r4 = r4[4];
        r5 = r4.shadowOpacity;
        r3.shadowOpacity = r5;
        r5 = r4.shadowRadius;
        r3.shadowRadius = r5;
        r4 = r4.elevation;
        r3.elevation = r4;
      } else {
        r3 = {shadowOpacity: 0, shadowRadius: 0, elevation: 0};
      }
      return r3;
    }, env);
  }

  // F31554 · edgeBackSwipeTs2
  function make31554(env) {
    return H.capture(function edgeBackSwipeTs2() {
      var r0, r1, r2, r3, r4;
      r2 = env;
      r1 = r2[0];
      if (!(r1)) {
        r1 = {opacity: 0, transform: null};
        r3 = [];
        r4 = {translateX: 0};
        r3[0] = r4;
        r1.transform = r3;
        return r1;
      }
      r1 = r2[1];
      r3 = r1.value;
      r1 = r2[2];
      if (!(!(r3 === r1))) {
        r1 = r2[3];
        r1 = r1.value;
        r0 = 0.5;
        if (!(r1 > r0)) {
          r1 = {opacity: 1, transform: null};
          r4 = {translateX: null};
          r3 = r2[5];
          r3 = r3.value;
          r4.translateX = r3;
          r3 = [];
          r3[0] = r4;
          r1.transform = r3;
          return r1;
        }
        r1 = {opacity: null, transform: null};
        r2 = r2[4];
        r2 = r2.value;
        r0 = 1;
        r0 = r0 - r2;
        r1.opacity = r0;
        r2 = [];
        r3 = {translateX: 0};
        r2[0] = r3;
        r1.transform = r2;
        return r1;
      }
      r1 = {opacity: 1, transform: null};
      r2 = [];
      r3 = {translateX: 0};
      r2[0] = r3;
      r1.transform = r2;
      return r1;
    }, env);
  }

  return make1269(void 0);
};
