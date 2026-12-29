// Metro 2724 · useDirectoryDrag
module.exports = function(H) {
  // F2725
  function make2725(env) {
    return H.capture(function module2724(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDirectoryDrag = make18116(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = {code: "(function useDirectoryDragTs1(event){let[setDragging,callback,beginDirectoryDrag,key,label]=this.__closure;setDragging(true);const commit=callback.current;beginDirectoryDrag(key,commit,{label:label,x:event.absoluteX,y:event.absoluteY});})"};
      scope[3] = value3;
      const value4 = {code: "(function useDirectoryDragTs2(event_0){let[moveDirectoryDrag]=this.__closure;return moveDirectoryDrag(event_0.absoluteX,event_0.absoluteY);})"};
      scope[4] = value4;
      const value5 = {code: "(function useDirectoryDragTs3(event_1){let[finishDirectoryDrag]=this.__closure;return finishDirectoryDrag(event_1.absoluteX,event_1.absoluteY);})"};
      scope[5] = value5;
      const value6 = {code: "(function useDirectoryDragTs4(){let[setDragging,cancelDirectoryDrag]=this.__closure;setDragging(false);cancelDirectoryDrag();})"};
      scope[6] = value6;
      return void 0;
    }, env);
  }

  // F18116 · useDirectoryDrag
  function make18116(env) {
    return H.capture(function useDirectoryDrag(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r7 = env;
      r3 = H.scope(env);
      r8 = arg1;
      r3[0] = r8;
      r9 = arg2;
      r3[1] = r9;
      r5 = arg3;
      r3[2] = r5;
      r10 = arg4;
      r6 = r7[2];
      r4 = r6.useRef;
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r10]);
      r3[3] = r4;
      r4.current = r10;
      r4 = r6.useState;
      r0 = false;
      r4 = Reflect.apply(r4, r1, [r0]);
      r12 = r4;
      r10 = H.begin(r12);
      r4 = r12;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r4 = r10;
      r0 = r4 === r1;
      r4 = void 0;
      if (!(r0)) {
        r4 = r11;
      }
      r11 = void 0;
      if (!(r0)) {
        step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
        r13 = r10;
        r2 = r13 === r1;
        r11 = void 0;
        r0 = r2;
        if (!(r2)) {
          r11 = r12;
          r0 = r2;
        }
      }
      r3[4] = r11;
      if (!(r0)) {
        H.close(r10, false);
      }
      r10 = r6.useContext;
      r11 = r7[0];
      r7 = r7[1];
      r7 = r7[1];
      r7 = Reflect.apply(r11, r1, [r7]);
      r7 = r7.DrawerSwipeGestureContext;
      r11 = Reflect.apply(r10, r1, [r7]);
      r3[5] = r11;
      r10 = r6.useMemo;
      r7 = [];
      r7[0] = r11;
      r7[1] = r9;
      r7[2] = r8;
      r7[3] = r5;
      r5 = make28680(r3);
      r5 = Reflect.apply(r10, r1, [r5, r7]);
      r7 = r6.useEffect;
      r6 = [];
      r6[0] = r9;
      r6[1] = r8;
      r3 = make28681(r3);
      r3 = Reflect.apply(r7, r1, [r3, r6]);
      r3 = {gesture: null, dragging: null};
      r3.gesture = r5;
      r3.dragging = r4;
      return r3;
    }, env);
  }

  // F28680
  function make28680(env) {
    return H.capture(function fn28680() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      r6 = env;
      r9 = env.p;
      r10 = r9[0];
      r4 = r9[1];
      r5 = r4[2];
      r2 = void 0;
      r5 = Reflect.apply(r10, r2, [r5]);
      r7 = r5.Gesture;
      r5 = r7.Pan;
      r8 = Reflect.apply(r5, r7, []);
      r7 = r8.enabled;
      r5 = r6[1];
      r8 = Reflect.apply(r7, r8, [r5]);
      r7 = r8.activateAfterLongPress;
      r0 = 350;
      r8 = Reflect.apply(r7, r8, [r0]);
      r7 = r8.runOnJS;
      r1 = true;
      r12 = Reflect.apply(r7, r8, [r1]);
      r8 = r12.onStart;
      r7 = r9[3];
      r13 = [];
      r13[0] = r7;
      r11 = r6[4];
      r13[1] = r11;
      r7 = r6[3];
      r13[2] = r7;
      r7 = r4[3];
      r7 = Reflect.apply(r10, r2, [r7]);
      r7 = r7.beginDirectoryDrag;
      r13[3] = r7;
      r7 = r6[0];
      r13[4] = r7;
      r7 = r6[2];
      r13[5] = r7;
      r7 = H.scope(null);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r7[3] = r2;
      r7[4] = r2;
      r20 = r13;
      r14 = H.begin(r20);
      r13 = r20;
      step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
      r13 = r14;
      r1 = r13 === r2;
      r13 = void 0;
      if (!(r1)) {
        r13 = r15;
      }
      r19 = void 0;
      if (!(r1)) {
        r15 = r20;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r3 = r16 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r15;
          r1 = r3;
        }
      }
      r7[0] = r19;
      r18 = void 0;
      if (!(r1)) {
        r15 = r20;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r3 = r16 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r15;
          r1 = r3;
        }
      }
      r7[1] = r18;
      r17 = void 0;
      if (!(r1)) {
        r15 = r20;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r3 = r16 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r15;
          r1 = r3;
        }
      }
      r7[2] = r17;
      r16 = void 0;
      if (!(r1)) {
        r15 = r20;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r21 = r14;
        r3 = r21 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r15;
          r1 = r3;
        }
      }
      r7[3] = r16;
      r15 = void 0;
      if (!(r1)) {
        step = H.next(r14); if (step) { r20 = step.value; } else { r14 = r20 = void 0; };
        r21 = r14;
        r3 = r21 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r20;
          r1 = r3;
        }
      }
      r7[4] = r15;
      if (!(r1)) {
        H.close(r14, false);
      }
      r7 = make37791(r7);
      r14 = [];
      r14[0] = r19;
      r14[1] = r18;
      r14[2] = r17;
      r14[3] = r16;
      r14[4] = r15;
      r7.__closure = r14;
      r0 = 6291551313359.0;
      r7.__workletHash = r0;
      r7.__initData = r13;
      r12 = Reflect.apply(r8, r12, [r7]);
      r8 = r12.onUpdate;
      r7 = r9[4];
      r13 = [];
      r13[0] = r7;
      r7 = r4[3];
      r7 = Reflect.apply(r10, r2, [r7]);
      r7 = r7.moveDirectoryDrag;
      r13[1] = r7;
      r7 = H.scope(null);
      r7[0] = r2;
      r16 = r13;
      r14 = H.begin(r16);
      r13 = r16;
      step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
      r13 = r14;
      r1 = r13 === r2;
      r13 = void 0;
      if (!(r1)) {
        r13 = r15;
      }
      r15 = void 0;
      if (!(r1)) {
        step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
        r17 = r14;
        r3 = r17 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r16;
          r1 = r3;
        }
      }
      r7[0] = r15;
      if (!(r1)) {
        H.close(r14, false);
      }
      r7 = make37792(r7);
      r14 = [];
      r14[0] = r15;
      r7.__closure = r14;
      r0 = 14574330417142.0;
      r7.__workletHash = r0;
      r7.__initData = r13;
      r12 = Reflect.apply(r8, r12, [r7]);
      r8 = r12.onEnd;
      r7 = r9[5];
      r13 = [];
      r13[0] = r7;
      r7 = r4[3];
      r7 = Reflect.apply(r10, r2, [r7]);
      r7 = r7.finishDirectoryDrag;
      r13[1] = r7;
      r7 = H.scope(null);
      r7[0] = r2;
      r16 = r13;
      r14 = H.begin(r16);
      r13 = r16;
      step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
      r13 = r14;
      r1 = r13 === r2;
      r13 = void 0;
      if (!(r1)) {
        r13 = r15;
      }
      r15 = void 0;
      if (!(r1)) {
        step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
        r17 = r14;
        r3 = r17 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r16;
          r1 = r3;
        }
      }
      r7[0] = r15;
      if (!(r1)) {
        H.close(r14, false);
      }
      r7 = make37793(r7);
      r14 = [];
      r14[0] = r15;
      r7.__closure = r14;
      r0 = 11643057123062.0;
      r7.__workletHash = r0;
      r7.__initData = r13;
      r8 = Reflect.apply(r8, r12, [r7]);
      r7 = r8.onFinalize;
      r12 = r9[6];
      r9 = [];
      r9[0] = r12;
      r9[1] = r11;
      r4 = r4[3];
      r4 = Reflect.apply(r10, r2, [r4]);
      r4 = r4.cancelDirectoryDrag;
      r9[2] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r13 = r9;
      r10 = H.begin(r13);
      r9 = r13;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r12 = void 0;
      if (!(r1)) {
        r11 = r13;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r14 = r10;
        r3 = r14 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r4[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
        r14 = r10;
        r3 = r14 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r13;
          r1 = r3;
        }
      }
      r4[1] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r4 = make37794(r4);
      r10 = [];
      r10[0] = r12;
      r10[1] = r11;
      r4.__closure = r10;
      r0 = 13279158231935.0;
      r4.__workletHash = r0;
      r4.__initData = r9;
      r4 = Reflect.apply(r7, r8, [r4]);
      r6 = r6[5];
      if (r6) {
        if (r5) {
          r5 = r4.blocksExternalGesture;
          r5 = Reflect.apply(r5, r4, [r6]);
        }
      }
      return r4;
    }, env);
  }

  // F28681
  function make28681(env) {
    return H.capture(function fn28681() {
      return make34942(env);
    }, env);
  }

  // F34942
  function make34942(env) {
    return H.capture(function fn34942() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[1];
      if (r1) {
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[3];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = r1.cancelDirectoryDrag;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37791 · useDirectoryDragTs1
  function make37791(env) {
    return H.capture(function useDirectoryDragTs1(arg1) {
      const value = env[0];
      value(true);
      const value2 = env[1];
      const get_current = value2.current;
      const value3 = env[2];
      const value4 = env[3];
      const value5 = {label: null, x: null, y: null};
      const value6 = env[4];
      value5.label = value6;
      const get_absoluteX = arg1.absoluteX;
      value5.x = get_absoluteX;
      const get_absoluteY = arg1.absoluteY;
      value5.y = get_absoluteY;
      value3(value4, get_current, value5);
      return void 0;
    }, env);
  }

  // F37792 · useDirectoryDragTs2
  function make37792(env) {
    return H.capture(function useDirectoryDragTs2(arg1) {
      const value = env[0];
      const get_absoluteX = arg1.absoluteX;
      const get_absoluteY = arg1.absoluteY;
      return value(get_absoluteX, get_absoluteY);
    }, env);
  }

  // F37793 · useDirectoryDragTs3
  function make37793(env) {
    return H.capture(function useDirectoryDragTs3(arg1) {
      const value = env[0];
      const get_absoluteX = arg1.absoluteX;
      const get_absoluteY = arg1.absoluteY;
      return value(get_absoluteX, get_absoluteY);
    }, env);
  }

  // F37794 · useDirectoryDragTs4
  function make37794(env) {
    return H.capture(function useDirectoryDragTs4() {
      const value = env[0];
      value(false);
      const value2 = env[1];
      value2();
      return void 0;
    }, env);
  }

  return make2725(void 0);
};
