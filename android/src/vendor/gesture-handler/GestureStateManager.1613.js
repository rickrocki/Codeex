// Metro 1613 · GestureStateManager
module.exports = function(H) {
  // F1614
  function make1614(env) {
    return H.capture(function module1613(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r7 = metroRequire;
      r5 = exports;
      r6 = dependencies;
      r4 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r9, r10, [r5, r8, r4]);
      r2 = void 0;
      r5.GestureStateManager = r2;
      r4 = [];
      r8 = {code: "(function pnpm_gestureStateManagerTs1(handlerTag,state){let[tagMessage]=this.__closure;if(globalThis._setGestureStateSync){globalThis._setGestureStateSync(handlerTag,state);}else if(globalThis._setGestureStateAsync){globalThis._setGestureStateAsync(handlerTag,state);}else{throw new Error(tagMessage('Failed to set gesture state'));}})"};
      r4[0] = r8;
      r8 = r6[0];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.tagMessage;
      r4[1] = r8;
      r8 = H.scope(env);
      r8[0] = r2;
      r11 = r4;
      r9 = H.begin(r11);
      r4 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r4 = r9;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r10;
      }
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r3 = r12 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r11;
          r1 = r3;
        }
      }
      r8[0] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r8 = make23175(r8);
      r9 = [];
      r9[0] = r10;
      r8.__closure = r9;
      r0 = 7329582373210.0;
      r8.__workletHash = r0;
      r8.__initData = r4;
      r4 = [];
      r9 = {code: "(function create_Pnpm_gestureStateManagerTs6(handlerTag){let[_worklet_6494069506170_init_data,wrappedSetGestureState,State,_worklet_17183802392248_init_data,_worklet_3384142329904_init_data,_worklet_16876533708221_init_data]=this.__closure;return{handlerTag:handlerTag,begin:function create_Pnpm_gestureStateManagerTs6([_worklet_6494069506170_init_data,wrappedSetGestureState,handlerTag,State]){const pnpm_gestureStateManagerTs2=function(){wrappedSetGestureState(handlerTag,State.BEGAN);};pnpm_gestureStateManagerTs2.__closure=[wrappedSetGestureState,handlerTag,State];pnpm_gestureStateManagerTs2.__workletHash=6494069506170;pnpm_gestureStateManagerTs2.__initData=_worklet_6494069506170_init_data;return pnpm_gestureStateManagerTs2;}([_worklet_6494069506170_init_data,wrappedSetGestureState,handlerTag,State]),activate:function pnpm_gestureStateManagerTs3Factory([_worklet_17183802392248_init_data,wrappedSetGestureState,handlerTag,State]){const pnpm_gestureStateManagerTs3=function(){wrappedSetGestureState(handlerTag,State.ACTIVE);};pnpm_gestureStateManagerTs3.__closure=[wrappedSetGestureState,handlerTag,State];pnpm_gestureStateManagerTs3.__workletHash=17183802392248;pnpm_gestureStateManagerTs3.__initData=_worklet_17183802392248_init_data;return pnpm_gestureStateManagerTs3;}([_worklet_17183802392248_init_data,wrappedSetGestureState,handlerTag,State]),fail:function pnpm_gestureStateManagerTs4Factory([_worklet_3384142329904_init_data,wrappedSetGestureState,handlerTag,State]){const pnpm_gestureStateManagerTs4=function(){wrappedSetGestureState(handlerTag,State.FAILED);};pnpm_gestureStateManagerTs4.__closure=[wrappedSetGestureState,handlerTag,State];pnpm_gestureStateManagerTs4.__workletHash=3384142329904;pnpm_gestureStateManagerTs4.__initData=_worklet_3384142329904_init_data;return pnpm_gestureStateManagerTs4;}([_worklet_3384142329904_init_data,wrappedSetGestureState,handlerTag,State]),end:function pnpm_gestureStateManagerTs5Factory([_worklet_16876533708221_init_data,wrappedSetGestureState,handlerTag,State]){const pnpm_gestureStateManagerTs5=function(){wrappedSetGestureState(handlerTag,State.END);};pnpm_gestureStateManagerTs5.__closure=[wrappedSetGestureState,handlerTag,State];pnpm_gestureStateManagerTs5.__workletHash=16876533708221;pnpm_gestureStateManagerTs5.__initData=_worklet_16876533708221_init_data;return pnpm_gestureStateManagerTs5;}([_worklet_16876533708221_init_data,wrappedSetGestureState,handlerTag,State])};})"};
      r4[0] = r9;
      r9 = {code: "(function pnpm_gestureStateManagerTs2(){let[wrappedSetGestureState,handlerTag,State]=this.__closure;wrappedSetGestureState(handlerTag,State.BEGAN);})"};
      r4[1] = r9;
      r4[2] = r8;
      r6 = r6[1];
      r6 = Reflect.apply(r7, r2, [r6]);
      r6 = r6.State;
      r4[3] = r6;
      r6 = {code: "(function pnpm_gestureStateManagerTs3(){let[wrappedSetGestureState,handlerTag,State]=this.__closure;wrappedSetGestureState(handlerTag,State.ACTIVE);})"};
      r4[4] = r6;
      r6 = {code: "(function pnpm_gestureStateManagerTs4(){let[wrappedSetGestureState,handlerTag,State]=this.__closure;wrappedSetGestureState(handlerTag,State.FAILED);})"};
      r4[5] = r6;
      r6 = {code: "(function pnpm_gestureStateManagerTs5(){let[wrappedSetGestureState,handlerTag,State]=this.__closure;wrappedSetGestureState(handlerTag,State.END);})"};
      r4[6] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r6[1] = r2;
      r6[2] = r2;
      r6[3] = r2;
      r6[4] = r2;
      r6[5] = r2;
      r14 = r4;
      r7 = H.begin(r14);
      r4 = r14;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r4 = r7;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r8;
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
      r6[0] = r13;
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
      r6[1] = r12;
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
      r6[2] = r11;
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
      r6[3] = r10;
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
      r6[4] = r9;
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
      r6[5] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r6 = make23176(r6);
      r7 = [];
      r7[0] = r13;
      r7[1] = r12;
      r7[2] = r11;
      r7[3] = r10;
      r7[4] = r9;
      r7[5] = r8;
      r6.__closure = r7;
      r0 = 3926110185280.0;
      r6.__workletHash = r0;
      r6.__initData = r4;
      r4 = {create: null};
      r4.create = r6;
      r5.GestureStateManager = r4;
      return r2;
    }, env);
  }

  // F23175 · pnpm_gestureStateManagerTs1
  function make23175(env) {
    return H.capture(function pnpm_gestureStateManagerTs1(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r3 = arg2;
      r1 = globalThis;
      r2 = H.globalValue("globalThis");
      r5 = r2._setGestureStateSync;
      r2 = H.globalValue("globalThis");
      if (!(r5)) {
        r5 = r2._setGestureStateAsync;
        if (!(r5)) {
          r5 = env;
          r7 = H.globalValue("Error");
          r6 = r5[0];
          r5 = "Failed to set gesture state";
          r0 = void 0;
          r9 = Reflect.apply(r6, r0, [r5]);
          r6 = void 0;
          r10 = r6;
          r5 = Reflect.construct(r7, [r9]);
          r5 = H.isObject(r5) ? r5 : r6;
          throw r5;
        }
        r5 = H.globalValue("globalThis");
        r1 = r5._setGestureStateAsync;
        r1 = Reflect.apply(r1, r5, [r4, r3]);
      } else {
        r1 = r2._setGestureStateSync;
        r1 = Reflect.apply(r1, r2, [r4, r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23176 · create
  function make23176(env) {
    return H.capture(function create(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      r6 = env;
      r7 = arg1;
      r4 = {handlerTag: null, begin: null, activate: null, fail: null, end: null};
      r4.handlerTag = r7;
      r5 = r6[0];
      r9 = [];
      r9[0] = r5;
      r8 = r6[1];
      r9[1] = r8;
      r9[2] = r7;
      r5 = r6[2];
      r9[3] = r5;
      r15 = r9;
      r11 = H.begin(r15);
      r9 = r15;
      step = H.next(r11); if (step) { r9 = step.value; } else { r11 = r9 = void 0; };
      r10 = r11;
      r2 = void 0;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r9;
      }
      r14 = void 0;
      if (!(r1)) {
        r9 = r15;
        step = H.next(r11); if (step) { r9 = step.value; } else { r11 = r9 = void 0; };
        r12 = r11;
        r3 = r12 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r9;
          r1 = r3;
        }
      }
      r9 = H.scope(null);
      r9[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r12 = r15;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r16 = r11;
        r3 = r16 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r12;
          r1 = r3;
        }
      }
      r9[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
        r16 = r11;
        r3 = r16 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r15;
          r1 = r3;
        }
      }
      r9[2] = r12;
      if (!(r1)) {
        H.close(r11, false);
      }
      r9 = make36695(r9);
      r11 = [];
      r11[0] = r14;
      r11[1] = r13;
      r11[2] = r12;
      r9.__closure = r11;
      r0 = 6494069506170.0;
      r9.__workletHash = r0;
      r9.__initData = r10;
      r4.begin = r9;
      r9 = r6[3];
      r10 = [];
      r10[0] = r9;
      r10[1] = r8;
      r10[2] = r7;
      r10[3] = r5;
      r9 = H.scope(null);
      r9[0] = r2;
      r9[1] = r2;
      r9[2] = r2;
      r15 = r10;
      r11 = H.begin(r15);
      r10 = r15;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r10 = r11;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r12;
      }
      r14 = void 0;
      if (!(r1)) {
        r12 = r15;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r12;
          r1 = r3;
        }
      }
      r9[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r12 = r15;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r16 = r11;
        r3 = r16 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r12;
          r1 = r3;
        }
      }
      r9[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
        r16 = r11;
        r3 = r16 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r15;
          r1 = r3;
        }
      }
      r9[2] = r12;
      if (!(r1)) {
        H.close(r11, false);
      }
      r9 = make36696(r9);
      r11 = [];
      r11[0] = r14;
      r11[1] = r13;
      r11[2] = r12;
      r9.__closure = r11;
      r0 = 17183802392248.0;
      r9.__workletHash = r0;
      r9.__initData = r10;
      r4.activate = r9;
      r9 = r6[4];
      r10 = [];
      r10[0] = r9;
      r10[1] = r8;
      r10[2] = r7;
      r10[3] = r5;
      r9 = H.scope(null);
      r9[0] = r2;
      r9[1] = r2;
      r9[2] = r2;
      r15 = r10;
      r11 = H.begin(r15);
      r10 = r15;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r10 = r11;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r12;
      }
      r14 = void 0;
      if (!(r1)) {
        r12 = r15;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r12;
          r1 = r3;
        }
      }
      r9[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r12 = r15;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r16 = r11;
        r3 = r16 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r12;
          r1 = r3;
        }
      }
      r9[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
        r16 = r11;
        r3 = r16 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r15;
          r1 = r3;
        }
      }
      r9[2] = r12;
      if (!(r1)) {
        H.close(r11, false);
      }
      r9 = make36697(r9);
      r11 = [];
      r11[0] = r14;
      r11[1] = r13;
      r11[2] = r12;
      r9.__closure = r11;
      r0 = 3384142329904.0;
      r9.__workletHash = r0;
      r9.__initData = r10;
      r4.fail = r9;
      r9 = r6[5];
      r6 = [];
      r6[0] = r9;
      r6[1] = r8;
      r6[2] = r7;
      r6[3] = r5;
      r5 = H.scope(null);
      r5[0] = r2;
      r5[1] = r2;
      r5[2] = r2;
      r11 = r6;
      r7 = H.begin(r11);
      r6 = r11;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r10 = void 0;
      if (!(r1)) {
        r8 = r11;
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
      r5[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r11;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r5[1] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r11;
          r1 = r3;
        }
      }
      r5[2] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r5 = make36698(r5);
      r7 = [];
      r7[0] = r10;
      r7[1] = r9;
      r7[2] = r8;
      r5.__closure = r7;
      r0 = 16876533708221.0;
      r5.__workletHash = r0;
      r5.__initData = r6;
      r4.end = r5;
      return r4;
    }, env);
  }

  // F36695 · pnpm_gestureStateManagerTs2
  function make36695(env) {
    return H.capture(function pnpm_gestureStateManagerTs2() {
      const value = env[0];
      const value2 = env[1];
      const value3 = env[2];
      const get_BEGAN = value3.BEGAN;
      value(value2, get_BEGAN);
      return void 0;
    }, env);
  }

  // F36696 · pnpm_gestureStateManagerTs3
  function make36696(env) {
    return H.capture(function pnpm_gestureStateManagerTs3() {
      const value = env[0];
      const value2 = env[1];
      const value3 = env[2];
      const get_ACTIVE = value3.ACTIVE;
      value(value2, get_ACTIVE);
      return void 0;
    }, env);
  }

  // F36697 · pnpm_gestureStateManagerTs4
  function make36697(env) {
    return H.capture(function pnpm_gestureStateManagerTs4() {
      const value = env[0];
      const value2 = env[1];
      const value3 = env[2];
      const get_FAILED = value3.FAILED;
      value(value2, get_FAILED);
      return void 0;
    }, env);
  }

  // F36698 · pnpm_gestureStateManagerTs5
  function make36698(env) {
    return H.capture(function pnpm_gestureStateManagerTs5() {
      const value = env[0];
      const value2 = env[1];
      const value3 = env[2];
      const get_END = value3.END;
      value(value2, get_END);
      return void 0;
    }, env);
  }

  return make1614(void 0);
};
