// Metro 2888 · useActionTraceInteraction
module.exports = function(H) {
  // F2889
  function make2889(env) {
    return H.capture(function module2888(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useActionTraceInteraction = make18666(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      scope[3] = imported2;
      scope[4] = 0;
      const value4 = {code: "(function useActionTraceInteractionTs1(){let[runOnJS,actionTraceUi,recording,event,token,sent,reached]=this.__closure;const at=Date.now();runOnJS(actionTraceUi)(recording,at,\"interaction:\"+event+\":ui-frame\",token,0,at-sent,\"after=dispatch toUI=\"+Math.max(0,reached-sent)+\"ms frameWait=\"+Math.max(0,at-reached)+\"ms\",at);})"};
      scope[5] = value4;
      const value5 = {code: "(function useActionTraceInteractionTs2(recording,token,event,sent){let[_worklet_6888949577720_init_data,runOnJS,actionTraceUi]=this.__closure;const reached=Date.now();requestAnimationFrame(function useActionTraceInteractionTs1Factory([_worklet_6888949577720_init_data,runOnJS,actionTraceUi,recording,event,token,sent,reached]){const useActionTraceInteractionTs1=function(){const at=Date.now();runOnJS(actionTraceUi)(recording,at,\"interaction:\"+event+\":ui-frame\",token,0,at-sent,\"after=dispatch toUI=\"+Math.max(0,reached-sent)+\"ms frameWait=\"+Math.max(0,at-reached)+\"ms\",at);};useActionTraceInteractionTs1.__closure=[runOnJS,actionTraceUi,recording,event,token,sent,reached];useActionTraceInteractionTs1.__workletHash=6888949577720;useActionTraceInteractionTs1.__initData=_worklet_6888949577720_init_data;return useActionTraceInteractionTs1;}([_worklet_6888949577720_init_data,runOnJS,actionTraceUi,recording,event,token,sent,reached]));})"};
      scope[6] = value5;
      return void 0;
    }, env);
  }

  // F18666 · useActionTraceInteraction
  function make18666(env) {
    return H.capture(function useActionTraceInteraction(arg1) {
      const scope = H.scope(env);
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_usePageVisible = value4.usePageVisible;
      const value5 = get_usePageVisible();
      scope[0] = value5;
      const value6 = env[2];
      const get_useRef = value6.useRef;
      const value7 = {identity: null, visible: null};
      value7.identity = arg1;
      value7.visible = value5;
      const value8 = get_useRef(value7);
      scope[1] = value8;
      const value9 = {identity: null, visible: null};
      value9.identity = arg1;
      value9.visible = value5;
      value8.current = value9;
      const get_useCallback = value6.useCallback;
      const value10 = [];
      const value11 = make29509(scope);
      const value12 = get_useCallback(value11, value10);
      scope[2] = value12;
      const get_useCallback2 = value6.useCallback;
      const value13 = [];
      const value14 = make29510(scope);
      const value15 = get_useCallback2(value14, value13);
      const get_useEffect = value6.useEffect;
      const value16 = [];
      value16[0] = value12;
      value16[1] = arg1;
      value16[2] = value5;
      const value17 = make29511(scope);
      get_useEffect(value17, value16);
      const get_useCallback3 = value6.useCallback;
      const value18 = [];
      value18[0] = value12;
      const value19 = make29512(scope);
      const value20 = get_useCallback3(value19, value18);
      const value21 = {send: null, layout: null};
      value21.send = value20;
      value21.layout = value15;
      return value21;
    }, env);
  }

  // F29509
  function make29509(env) {
    return H.capture(function fn29509(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      r5 = env;
      r8 = r5[1];
      r5 = r8.current;
      r5 = r5.visible;
      if (!(r5)) {
        r3 = null;
        return r3;
      }
      r13 = env.p;
      r12 = r13[0];
      r7 = r13[1];
      r5 = r7[3];
      r3 = void 0;
      r5 = Reflect.apply(r12, r3, [r5]);
      r6 = r5.beginActionWork;
      r5 = "center";
      r6 = Reflect.apply(r6, r3, [r5]);
      if (!(r6)) {
        r2 = null;
        return r2;
      }
      r9 = arg1;
      r2 = r13[4];
      r1 = H.inc(r2);
      r13[4] = r1;
      r5 = r7[3];
      r5 = Reflect.apply(r12, r3, [r5]);
      r11 = r5.traceMark;
      r5 = globalThis;
      r10 = H.globalValue("HermesInternal");
      r14 = r10.concat;
      r10 = "interaction:";
      r21 = Reflect.apply(r14, r10, [r9]);
      r8 = r8.current;
      r18 = r8.identity;
      r19 = 0;
      r22 = void 0;
      r20 = r1;
      r8 = Reflect.apply(r11, r22, [r21, r20, r19, r18]);
      r8 = r7[3];
      r8 = Reflect.apply(r12, r3, [r8]);
      r8 = r8.actionTraceStartedAt;
      r8 = Reflect.apply(r8, r3, []);
      r10 = r7[4];
      r10 = Reflect.apply(r12, r3, [r10]);
      r10 = r10.runOnUI;
      r14 = r13[6];
      r11 = [];
      r11[0] = r14;
      r13 = r13[5];
      r11[1] = r13;
      r13 = r7[4];
      r13 = Reflect.apply(r12, r3, [r13]);
      r13 = r13.runOnJS;
      r11[2] = r13;
      r7 = r7[3];
      r7 = Reflect.apply(r12, r3, [r7]);
      r7 = r7.actionTraceUi;
      r11[3] = r7;
      r7 = H.scope(null);
      r7[0] = r3;
      r7[1] = r3;
      r7[2] = r3;
      r16 = r11;
      r12 = H.begin(r16);
      r11 = r16;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r11 = r12;
      r2 = r11 === r3;
      r11 = void 0;
      if (!(r2)) {
        r11 = r13;
      }
      r15 = void 0;
      if (!(r2)) {
        r13 = r16;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r14 = r12;
        r4 = r14 === r3;
        r15 = void 0;
        r2 = r4;
        if (!(r4)) {
          r15 = r13;
          r2 = r4;
        }
      }
      r7[0] = r15;
      r14 = void 0;
      if (!(r2)) {
        r13 = r16;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r17 = r12;
        r4 = r17 === r3;
        r14 = void 0;
        r2 = r4;
        if (!(r4)) {
          r14 = r13;
          r2 = r4;
        }
      }
      r7[1] = r14;
      r13 = void 0;
      if (!(r2)) {
        step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
        r17 = r12;
        r4 = r17 === r3;
        r13 = void 0;
        r2 = r4;
        if (!(r4)) {
          r13 = r16;
          r2 = r4;
        }
      }
      r7[2] = r13;
      if (!(r2)) {
        H.close(r12, false);
      }
      r7 = make37902(r7);
      r12 = [];
      r12[0] = r15;
      r12[1] = r14;
      r12[2] = r13;
      r7.__closure = r12;
      r0 = 9863373116999.0;
      r7.__workletHash = r0;
      r7.__initData = r11;
      r7 = Reflect.apply(r10, r3, [r7]);
      r10 = H.globalValue("Date");
      r5 = r10.now;
      r18 = Reflect.apply(r5, r10, []);
      r22 = void 0;
      r21 = r8;
      r20 = r1;
      r19 = r9;
      r5 = Reflect.apply(r7, r22, [r21, r20, r19, r18]);
      r5 = {work: null, id: null};
      r5.work = r6;
      r5.id = r1;
      return r5;
    }, env);
  }

  // F29510
  function make29510(env) {
    return H.capture(function fn29510() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = arguments[0];
      r1 = void 0;
      if (!(!(r6 === r1))) {
        r6 = "dock";
      }
      r5 = arguments[1];
      if (!(!(r5 === r1))) {
        r5 = 0;
      }
      r4 = arguments[2];
      if (!(!(r4 === r1))) {
        r4 = 0;
      }
      r2 = env;
      r2 = r2[1];
      r2 = r2.current;
      r2 = r2.visible;
      if (r2) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r7 = r2[3];
        r7 = Reflect.apply(r3, r1, [r7]);
        r8 = r7.actionTraceTargetEnabled;
        r7 = "center";
        r7 = Reflect.apply(r8, r1, [r7]);
        if (r7) {
          r2 = r2[3];
          r2 = Reflect.apply(r3, r1, [r2]);
          r3 = r2.traceMark;
          r12 = "composer:layout-js";
          r13 = void 0;
          r11 = r5;
          r10 = r4;
          r9 = r6;
          r2 = Reflect.apply(r3, r13, [r12, r11, r10, r9]);
        }
      }
      return r1;
    }, env);
  }

  // F29511
  function make29511(env) {
    return H.capture(function fn29511() {
      const scope = H.scope(env);
      const fn_update = make35335(scope);
      fn_update();
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_subscribeActionTraceState = value4.subscribeActionTraceState;
      const value5 = get_subscribeActionTraceState(fn_update);
      scope[3] = value5;
      return make35336(scope);
    }, env);
  }

  // F29512
  function make29512(env) {
    return H.capture(function fn29512(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[2];
              r0 = "send";
              r5 = void 0;
              r1 = Reflect.apply(r1, r5, [r0]);
              handler = 80;
              r0 = arg1;
              r0 = Reflect.apply(r0, r5, []);
              handler = -1;
              if (!r1) { block = 78; continue; }
              r0 = env.p;
              r2 = r0[0];
              r0 = r0[1];
              r0 = r0[3];
              r0 = Reflect.apply(r2, r5, [r0]);
              r4 = r0.endActionPhase;
              r3 = r1.work;
              r2 = r1.id;
              r0 = "interaction:send:handler";
              r0 = Reflect.apply(r4, r5, [r0, r3, r2]);
            case 78:
              handler = -1;
              return r5;
            case 80:
              handler = -1;
              r0 = caught;
              if (!r1) { block = 135; continue; }
              r2 = env.p;
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[3];
              r2 = Reflect.apply(r3, r5, [r2]);
              r4 = r2.endActionPhase;
              r3 = r1.work;
              r2 = r1.id;
              r1 = "interaction:send:handler";
              r1 = Reflect.apply(r4, r5, [r1, r3, r2]);
            case 135:
              handler = -1;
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

  // F35335 · update
  function make35335(env) {
    return H.capture(function update() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = r4[0];
            r0 = null;
            if (r3 == r0) { block = 23; continue; }
            r2 = r3.remove;
            r2 = Reflect.apply(r2, r3, []);
          case 23:
            r3 = r4[1];
            if (r3 == r0) { block = 41; continue; }
            r2 = r3.remove;
            r2 = Reflect.apply(r2, r3, []);
          case 41:
            r2 = r4[2];
            if (r2 == r0) { block = 55; continue; }
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, []);
          case 55:
            r6 = env.p;
            r0 = void 0;
            r4[1] = r0;
            r4[0] = r0;
            r4[2] = r0;
            r2 = r6[0];
            if (!r2) { block = 117; continue; }
            r7 = env.p.p;
            r5 = r7[0];
            r3 = r7[1];
            r2 = r3[3];
            r2 = Reflect.apply(r5, r0, [r2]);
            r8 = r2.actionTraceTargetEnabled;
            r2 = "center";
            r2 = Reflect.apply(r8, r0, [r2]);
            if (r2) { block = 119; continue; }
          case 117:
            return r0;
          case 119:
            r2 = H.scope(r6);
            r7 = r7[3];
            r11 = r7.Keyboard;
            r10 = r11.addListener;
            r9 = "keyboardDidShow";
            r8 = make37903(r6);
            r8 = Reflect.apply(r10, r11, [r9, r8]);
            r4[0] = r8;
            r9 = r7.Keyboard;
            r8 = r9.addListener;
            r7 = "keyboardDidHide";
            r6 = make37904(r6);
            r6 = Reflect.apply(r8, r9, [r7, r6]);
            r4[1] = r6;
            r1 = true;
            r2[0] = r1;
            r3 = r3[5];
            r3 = Reflect.apply(r5, r0, [r3]);
            r5 = r3.subscribeKeyboardDockSettled;
            r3 = make37905(r2);
            r3 = Reflect.apply(r5, r0, [r3]);
            r4[2] = r3;
            r1 = false;
            r2[0] = r1;
            return r0;
        }
      }
    }, env);
  }

  // F35336
  function make35336(env) {
    return H.capture(function fn35336() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[3];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      r4 = r2[0];
      r1 = null;
      if (!(r4 == r1)) {
        r3 = r4.remove;
        r3 = Reflect.apply(r3, r4, []);
      }
      r4 = r2[1];
      if (!(r4 == r1)) {
        r3 = r4.remove;
        r3 = Reflect.apply(r3, r4, []);
      }
      r3 = r2[2];
      if (!(r3 == r1)) {
        r3 = Reflect.apply(r3, r0, []);
      }
      r2[1] = r0;
      r2[0] = r0;
      r2[2] = r0;
      return r0;
    }, env);
  }

  // F37902 · useActionTraceInteractionTs2
  function make37902(env) {
    return H.capture(function useActionTraceInteractionTs2(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r7 = env;
      r5 = globalThis;
      r6 = H.globalValue("Date");
      r4 = r6.now;
      r4 = Reflect.apply(r4, r6, []);
      r5 = H.globalValue("requestAnimationFrame");
      r8 = r7[0];
      r6 = [];
      r6[0] = r8;
      r8 = r7[1];
      r6[1] = r8;
      r7 = r7[2];
      r6[2] = r7;
      r7 = arg1;
      r6[3] = r7;
      r7 = arg3;
      r6[4] = r7;
      r7 = arg2;
      r6[5] = r7;
      r7 = arg4;
      r6[6] = r7;
      r6[7] = r4;
      r4 = H.scope(null);
      r2 = void 0;
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r15 = r6;
      r7 = H.begin(r15);
      r6 = r15;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r14 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r8;
          r1 = r3;
        }
      }
      r4[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r8 = r15;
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
      r4[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        r8 = r15;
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
      r4[2] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r15;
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
      r4[3] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r15;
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
      r4[4] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r16 = r7;
        r3 = r16 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[5] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r15 = step.value; } else { r7 = r15 = void 0; };
        r16 = r7;
        r3 = r16 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r15;
          r1 = r3;
        }
      }
      r4[6] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make39140(r4);
      r7 = [];
      r7[0] = r14;
      r7[1] = r13;
      r7[2] = r12;
      r7[3] = r11;
      r7[4] = r10;
      r7[5] = r9;
      r7[6] = r8;
      r4.__closure = r7;
      r0 = 6888949577720.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r4 = Reflect.apply(r5, r2, [r4]);
      return r2;
    }, env);
  }

  // F37903
  function make37903(env) {
    return H.capture(function fn37903() {
      const value = env[2];
      return value("keyboard-shown-js");
    }, env);
  }

  // F37904
  function make37904(env) {
    return H.capture(function fn37904() {
      const value = env[2];
      return value("keyboard-hidden-js");
    }, env);
  }

  // F37905
  function make37905(env) {
    return H.capture(function fn37905(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r1 = r2[0];
      r0 = void 0;
      if (!(r1)) {
        r2 = env.p;
        r3 = r2[2];
        r2 = "keyboard-dock-js";
        r3 = Reflect.apply(r3, r0, [r2]);
        if (r3) {
          r2 = arg1;
          r4 = env.p.p;
          r5 = r4[0];
          r4 = r4[1];
          r4 = r4[3];
          r4 = Reflect.apply(r5, r0, [r4]);
          r6 = r4.traceMark;
          r9 = r3.id;
          r8 = r2.height;
          r7 = r2.reason;
          r10 = "keyboard:dock-received";
          r11 = void 0;
          r2 = Reflect.apply(r6, r11, [r10, r9, r8, r7]);
        }
        return r0;
      }
      return r0;
    }, env);
  }

  // F39140 · useActionTraceInteractionTs1
  function make39140(env) {
    return H.capture(function useActionTraceInteractionTs1() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value2(value3);
      const value5 = env[2];
      const value6 = env[3];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value7 = Reflect.apply(get_concat, "interaction:", [value6, ":ui-frame"]);
      const value8 = env[4];
      const value9 = env[5];
      const value10 = value - value9;
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value11 = env[6];
      const value12 = value11 - value9;
      const value13 = Reflect.apply(get_max, global_Math, [0, value12]);
      const global_Math2 = H.globalValue("Math");
      const get_max2 = global_Math2.max;
      const value14 = value - value11;
      const value15 = Reflect.apply(get_max2, global_Math2, [0, value14]);
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value16 = Reflect.apply(get_concat2, "after=dispatch toUI=", [value13, "ms frameWait=", value15, "ms"]);
      value4(value5, value, value7, value8, 0, value10, value16, value);
      return void 0;
    }, env);
  }

  return make2889(void 0);
};
