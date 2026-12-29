// Metro 2784 · useAgentDrawerGesture
module.exports = function(H) {
  // F2785
  function make2785(env) {
    return H.capture(function module2784(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useAgentDrawerGesture = make18309(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = {active: false, startY: 0, startProgress: 0};
      scope[3] = value3;
      const value4 = {code: "(function useAgentDrawerGestureTs1(takeover,velocityY,cancelled,animate_0){let[progress,agentDrawerSettleTarget,agentProgressVelocity,travelSV,runOnJS,commit]=this.__closure;if(!takeover.value.active)return;takeover.value={...takeover.value,active:false};const target_2=cancelled?progress.value>=0.5?1:0:agentDrawerSettleTarget(progress.value,velocityY);const velocity_0=cancelled?0:agentProgressVelocity(velocityY,travelSV.value);runOnJS(commit)(target_2,velocity_0,animate_0);})"};
      scope[4] = value4;
      const value5 = {code: "(function useAgentDrawerGestureTs2(event){let[attentionHeightSV,listOffsetSV,listPull,agentListAtEnd,listContentSV,listLayoutSV,progress,agentDragProgress,travelSV]=this.__closure;const inAttention=event.y<=attentionHeightSV.value-listOffsetSV.value;if(!listPull.value.active&&inAttention)return;const listCanScrollDown=!agentListAtEnd(listOffsetSV.value,listContentSV.value,listLayoutSV.value);if(!listPull.value.active&&listCanScrollDown)return;if(!listPull.value.active){if(event.translationY>=0)return;listPull.value={active:true,startY:event.translationY,startProgress:progress.value};}const delta=event.translationY-listPull.value.startY;progress.value=agentDragProgress(listPull.value.startProgress,delta,travelSV.value);})"};
      scope[5] = value5;
      const value6 = {code: "(function useAgentDrawerGestureTs3(event_0){let[finish,listPull,motionEnabled]=this.__closure;return finish(listPull,event_0.velocityY,false,motionEnabled);})"};
      scope[6] = value6;
      const value7 = {code: "(function useAgentDrawerGestureTs4(){let[finish,listPull,motionEnabled]=this.__closure;return finish(listPull,0,true,motionEnabled);})"};
      scope[7] = value7;
      const value8 = {code: "(function useAgentDrawerGestureTs5(event_1){let[drawerPush,drawerAtStartSV,progress,agentDragProgress,travelSV]=this.__closure;if(!drawerPush.value.active&&!drawerAtStartSV.value)return;if(!drawerPush.value.active){if(event_1.translationY<=0)return;drawerPush.value={active:true,startY:event_1.translationY,startProgress:progress.value};}const delta_0=event_1.translationY-drawerPush.value.startY;progress.value=agentDragProgress(drawerPush.value.startProgress,delta_0,travelSV.value);})"};
      scope[8] = value8;
      const value9 = {code: "(function useAgentDrawerGestureTs6(event_2){let[finish,drawerPush,motionEnabled]=this.__closure;return finish(drawerPush,event_2.velocityY,false,motionEnabled);})"};
      scope[9] = value9;
      const value10 = {code: "(function useAgentDrawerGestureTs7(){let[finish,drawerPush,motionEnabled]=this.__closure;return finish(drawerPush,0,true,motionEnabled);})"};
      scope[10] = value10;
      const value11 = {code: "(function useAgentDrawerGestureTs8(event_3){let[handleDrag,progress,agentDragProgress,travelSV]=this.__closure;if(!handleDrag.value.active){handleDrag.value={active:true,startY:event_3.translationY,startProgress:progress.value};}const delta_1=event_3.translationY-handleDrag.value.startY;progress.value=agentDragProgress(handleDrag.value.startProgress,delta_1,travelSV.value);})"};
      scope[11] = value11;
      const value12 = {code: "(function useAgentDrawerGestureTs9(event_4){let[finish,handleDrag,motionEnabled]=this.__closure;return finish(handleDrag,event_4.velocityY,false,motionEnabled);})"};
      scope[12] = value12;
      const value13 = {code: "(function useAgentDrawerGestureTs10(){let[finish,handleDrag,motionEnabled]=this.__closure;return finish(handleDrag,0,true,motionEnabled);})"};
      scope[13] = value13;
      const value14 = {code: "(function useAgentDrawerGestureTs11(){let[totalSV,travelSV,clampAgentProgress,progress]=this.__closure;return{height:totalSV.value-travelSV.value+clampAgentProgress(progress.value)*travelSV.value};})"};
      scope[14] = value14;
      const value15 = {code: "(function useAgentDrawerGestureTs12(){let[clampAgentProgress,progress,travelSV,topInsetSV]=this.__closure;return{transform:[{translateY:-clampAgentProgress(progress.value)*(travelSV.value-topInsetSV.value)}]};})"};
      scope[15] = value15;
      const value16 = {code: "(function useAgentDrawerGestureTs13(){let[totalSV,travelSV,clampAgentProgress,progress,topInsetSV,footerSafeSV]=this.__closure;return{marginTop:totalSV.value-travelSV.value+clampAgentProgress(progress.value)*(topInsetSV.value-footerSafeSV.value)};})"};
      scope[16] = value16;
      return void 0;
    }, env);
  }

  // F18309 · useAgentDrawerGesture
  function make18309(env) {
    return H.capture(function useAgentDrawerGesture(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, step;
      r21 = env;
      r12 = H.scope(env);
      r7 = arg1;
      r8 = r7.scrollAreaHeight;
      r12[0] = r8;
      r11 = r7.agentFooterHeight;
      r12[1] = r11;
      r35 = r7.agentFooterContentHeight;
      r12[2] = r35;
      r27 = r7.attentionHeight;
      r12[3] = r27;
      r9 = r7.topInset;
      r12[4] = r9;
      r4 = void 0;
      r12[5] = r4;
      r12[6] = r4;
      r12[7] = r4;
      r12[8] = r4;
      r12[9] = r4;
      r12[10] = r4;
      r12[11] = r4;
      r12[12] = r4;
      r12[13] = r4;
      r12[14] = r4;
      r12[15] = r4;
      r12[16] = r4;
      r12[17] = r4;
      r12[18] = r4;
      r12[19] = r4;
      r12[20] = r4;
      r12[21] = r4;
      r12[22] = r4;
      r12[23] = r4;
      r12[24] = r4;
      r12[25] = r4;
      r12[26] = r4;
      r24 = r21[0];
      r23 = r21[1];
      r7 = r23[1];
      r7 = Reflect.apply(r24, r4, [r7]);
      r7 = r7.useAgentDrawerOpen;
      r15 = Reflect.apply(r7, r4, []);
      r12[5] = r15;
      r7 = r23[2];
      r7 = Reflect.apply(r24, r4, [r7]);
      r7 = r7.useReduceMotionPreference;
      r7 = Reflect.apply(r7, r4, []);
      r5 = false;
      r3 = r7 === r5;
      r12[6] = r3;
      r7 = r23[3];
      r7 = Reflect.apply(r24, r4, [r7]);
      r7 = r7.useSharedValue;
      r0 = 0;
      r1 = 0;
      if (r15) {
        r1 = 1;
      }
      r20 = Reflect.apply(r7, r4, [r1]);
      r12[7] = r20;
      r7 = r23[3];
      r7 = Reflect.apply(r24, r4, [r7]);
      r7 = r7.useSharedValue;
      r25 = Reflect.apply(r7, r4, [r0]);
      r12[8] = r25;
      r7 = r23[3];
      r7 = Reflect.apply(r24, r4, [r7]);
      r7 = r7.useSharedValue;
      r26 = Reflect.apply(r7, r4, [r0]);
      r12[9] = r26;
      r7 = r23[3];
      r7 = Reflect.apply(r24, r4, [r7]);
      r7 = r7.useSharedValue;
      r22 = Reflect.apply(r7, r4, [r0]);
      r12[10] = r22;
      r7 = r23[3];
      r7 = Reflect.apply(r24, r4, [r7]);
      r7 = r7.useSharedValue;
      r7 = Reflect.apply(r7, r4, [r0]);
      r12[11] = r7;
      r10 = r23[3];
      r10 = Reflect.apply(r24, r4, [r10]);
      r10 = r10.useSharedValue;
      r33 = Reflect.apply(r10, r4, [r0]);
      r12[12] = r33;
      r10 = r23[3];
      r10 = Reflect.apply(r24, r4, [r10]);
      r10 = r10.useSharedValue;
      r18 = Reflect.apply(r10, r4, [r0]);
      r12[13] = r18;
      r10 = r23[3];
      r10 = Reflect.apply(r24, r4, [r10]);
      r10 = r10.useSharedValue;
      r30 = Reflect.apply(r10, r4, [r0]);
      r12[14] = r30;
      r10 = r23[3];
      r10 = Reflect.apply(r24, r4, [r10]);
      r10 = r10.useSharedValue;
      r28 = Reflect.apply(r10, r4, [r0]);
      r12[15] = r28;
      r10 = r23[3];
      r10 = Reflect.apply(r24, r4, [r10]);
      r10 = r10.useSharedValue;
      r31 = Reflect.apply(r10, r4, [r0]);
      r12[16] = r31;
      r10 = r23[3];
      r10 = Reflect.apply(r24, r4, [r10]);
      r10 = r10.useSharedValue;
      r34 = Reflect.apply(r10, r4, [r0]);
      r12[17] = r34;
      r10 = r23[3];
      r10 = Reflect.apply(r24, r4, [r10]);
      r10 = r10.useSharedValue;
      r32 = Reflect.apply(r10, r4, [r0]);
      r12[18] = r32;
      r10 = r23[3];
      r10 = Reflect.apply(r24, r4, [r10]);
      r10 = r10.useSharedValue;
      r6 = true;
      r29 = Reflect.apply(r10, r4, [r6]);
      r12[19] = r29;
      r10 = r23[3];
      r10 = Reflect.apply(r24, r4, [r10]);
      r10 = r10.useSharedValue;
      r16 = r21[3];
      r14 = Reflect.apply(r10, r4, [r16]);
      r12[20] = r14;
      r10 = r23[3];
      r10 = Reflect.apply(r24, r4, [r10]);
      r10 = r10.useSharedValue;
      r13 = Reflect.apply(r10, r4, [r16]);
      r12[21] = r13;
      r10 = r23[3];
      r10 = Reflect.apply(r24, r4, [r10]);
      r10 = r10.useSharedValue;
      r19 = Reflect.apply(r10, r4, [r16]);
      r12[22] = r19;
      r17 = r21[2];
      r10 = r17.useRef;
      r6 = null;
      r10 = Reflect.apply(r10, r4, [r6]);
      r12[23] = r10;
      r10 = r17.useRef;
      r10 = Reflect.apply(r10, r4, [r5]);
      r12[24] = r10;
      r16 = r17.useEffect;
      r10 = [];
      r10[0] = r8;
      r10[1] = r11;
      r10[2] = r35;
      r10[3] = r27;
      r10[4] = r9;
      r10[5] = r25;
      r10[6] = r26;
      r10[7] = r22;
      r10[8] = r7;
      r10[9] = r33;
      r9 = make28995(r12);
      r9 = Reflect.apply(r16, r4, [r9, r10]);
      r16 = r17.useCallback;
      r10 = [];
      r10[0] = r20;
      r9 = make28996(r12);
      r35 = Reflect.apply(r16, r4, [r9, r10]);
      r12[25] = r35;
      r10 = r17.useEffect;
      r9 = [];
      r9[0] = r15;
      r9[1] = r11;
      r9[2] = r8;
      r9[3] = r20;
      r8 = make28997(r12);
      r8 = Reflect.apply(r10, r4, [r8, r9]);
      r10 = r17.useCallback;
      r9 = [];
      r9[0] = r30;
      r9[1] = r28;
      r9[2] = r18;
      r8 = make28998(r12);
      r11 = Reflect.apply(r10, r4, [r8, r9]);
      r10 = r17.useCallback;
      r9 = [];
      r9[0] = r34;
      r9[1] = r32;
      r9[2] = r31;
      r8 = make28999(r12);
      r10 = Reflect.apply(r10, r4, [r8, r9]);
      r15 = r17.useCallback;
      r9 = [];
      r9[0] = r29;
      r8 = make29000(r12);
      r9 = Reflect.apply(r15, r4, [r8, r9]);
      r16 = r17.useCallback;
      r15 = [];
      r15[0] = r35;
      r15[1] = r3;
      r15[2] = r20;
      r8 = make29001(r12);
      r8 = Reflect.apply(r16, r4, [r8, r15]);
      r27 = r17.useCallback;
      r16 = r21[4];
      r15 = [];
      r15[0] = r16;
      r15[1] = r20;
      r16 = r23[6];
      r16 = Reflect.apply(r24, r4, [r16]);
      r16 = r16.agentDrawerSettleTarget;
      r15[2] = r16;
      r16 = r23[6];
      r16 = Reflect.apply(r24, r4, [r16]);
      r16 = r16.agentProgressVelocity;
      r15[3] = r16;
      r15[4] = r25;
      r16 = r23[3];
      r16 = Reflect.apply(r24, r4, [r16]);
      r16 = r16.runOnJS;
      r15[5] = r16;
      r15[6] = r35;
      r16 = H.scope(null);
      r16[0] = r4;
      r16[1] = r4;
      r16[2] = r4;
      r16[3] = r4;
      r16[4] = r4;
      r16[5] = r4;
      r43 = r15;
      r36 = H.begin(r43);
      r15 = r43;
      step = H.next(r36); if (step) { r37 = step.value; } else { r36 = r37 = void 0; };
      r15 = r36;
      r5 = r15 === r4;
      r15 = void 0;
      if (!(r5)) {
        r15 = r37;
      }
      r42 = void 0;
      if (!(r5)) {
        r37 = r43;
        step = H.next(r36); if (step) { r37 = step.value; } else { r36 = r37 = void 0; };
        r38 = r36;
        r6 = r38 === r4;
        r42 = void 0;
        r5 = r6;
        if (!(r6)) {
          r42 = r37;
          r5 = r6;
        }
      }
      r16[0] = r42;
      r41 = void 0;
      if (!(r5)) {
        r37 = r43;
        step = H.next(r36); if (step) { r37 = step.value; } else { r36 = r37 = void 0; };
        r38 = r36;
        r6 = r38 === r4;
        r41 = void 0;
        r5 = r6;
        if (!(r6)) {
          r41 = r37;
          r5 = r6;
        }
      }
      r16[1] = r41;
      r40 = void 0;
      if (!(r5)) {
        r37 = r43;
        step = H.next(r36); if (step) { r37 = step.value; } else { r36 = r37 = void 0; };
        r38 = r36;
        r6 = r38 === r4;
        r40 = void 0;
        r5 = r6;
        if (!(r6)) {
          r40 = r37;
          r5 = r6;
        }
      }
      r16[2] = r40;
      r39 = void 0;
      if (!(r5)) {
        r37 = r43;
        step = H.next(r36); if (step) { r37 = step.value; } else { r36 = r37 = void 0; };
        r38 = r36;
        r6 = r38 === r4;
        r39 = void 0;
        r5 = r6;
        if (!(r6)) {
          r39 = r37;
          r5 = r6;
        }
      }
      r16[3] = r39;
      r38 = void 0;
      if (!(r5)) {
        r37 = r43;
        step = H.next(r36); if (step) { r37 = step.value; } else { r36 = r37 = void 0; };
        r44 = r36;
        r6 = r44 === r4;
        r38 = void 0;
        r5 = r6;
        if (!(r6)) {
          r38 = r37;
          r5 = r6;
        }
      }
      r16[4] = r38;
      r37 = void 0;
      if (!(r5)) {
        step = H.next(r36); if (step) { r43 = step.value; } else { r36 = r43 = void 0; };
        r44 = r36;
        r6 = r44 === r4;
        r37 = void 0;
        r5 = r6;
        if (!(r6)) {
          r37 = r43;
          r5 = r6;
        }
      }
      r16[5] = r37;
      if (!(r5)) {
        H.close(r36, false);
      }
      r16 = make35105(r16);
      r36 = [];
      r36[0] = r42;
      r36[1] = r41;
      r36[2] = r40;
      r36[3] = r39;
      r36[4] = r38;
      r36[5] = r37;
      r16.__closure = r36;
      r0 = 12275214488945.0;
      r16.__workletHash = r0;
      r16.__initData = r15;
      r15 = [];
      r15[0] = r35;
      r15[1] = r20;
      r15[2] = r25;
      r27 = Reflect.apply(r27, r4, [r16, r15]);
      r12[26] = r27;
      r16 = r17.useMemo;
      r15 = [];
      r15[0] = r34;
      r15[1] = r33;
      r15[2] = r32;
      r15[3] = r31;
      r15[4] = r27;
      r15[5] = r30;
      r15[6] = r28;
      r15[7] = r18;
      r15[8] = r14;
      r15[9] = r3;
      r15[10] = r20;
      r15[11] = r25;
      r14 = make29002(r12);
      r14 = Reflect.apply(r16, r4, [r14, r15]);
      r16 = r14.listScrollGesture;
      r15 = r14.listNativeGesture;
      r14 = r14.attentionNativeGesture;
      r28 = r17.useMemo;
      r18 = [];
      r18[0] = r29;
      r18[1] = r13;
      r18[2] = r27;
      r18[3] = r3;
      r18[4] = r20;
      r18[5] = r25;
      r13 = make29003(r12);
      r13 = Reflect.apply(r28, r4, [r13, r18]);
      r18 = r17.useMemo;
      r17 = [];
      r17[0] = r27;
      r17[1] = r19;
      r17[2] = r3;
      r17[3] = r20;
      r17[4] = r25;
      r12 = make29004(r12);
      r12 = Reflect.apply(r18, r4, [r12, r17]);
      r17 = r23[3];
      r17 = Reflect.apply(r24, r4, [r17]);
      r18 = r17.useAnimatedStyle;
      r17 = r21[14];
      r19 = [];
      r19[0] = r17;
      r19[1] = r26;
      r19[2] = r25;
      r17 = r23[6];
      r17 = Reflect.apply(r24, r4, [r17]);
      r17 = r17.clampAgentProgress;
      r19[3] = r17;
      r19[4] = r20;
      r17 = H.scope(null);
      r17[0] = r4;
      r17[1] = r4;
      r17[2] = r4;
      r17[3] = r4;
      r32 = r19;
      r27 = H.begin(r32);
      r19 = r32;
      step = H.next(r27); if (step) { r28 = step.value; } else { r27 = r28 = void 0; };
      r19 = r27;
      r3 = r19 === r4;
      r19 = void 0;
      if (!(r3)) {
        r19 = r28;
      }
      r31 = void 0;
      if (!(r3)) {
        r28 = r32;
        step = H.next(r27); if (step) { r28 = step.value; } else { r27 = r28 = void 0; };
        r29 = r27;
        r5 = r29 === r4;
        r31 = void 0;
        r3 = r5;
        if (!(r5)) {
          r31 = r28;
          r3 = r5;
        }
      }
      r17[0] = r31;
      r30 = void 0;
      if (!(r3)) {
        r28 = r32;
        step = H.next(r27); if (step) { r28 = step.value; } else { r27 = r28 = void 0; };
        r29 = r27;
        r5 = r29 === r4;
        r30 = void 0;
        r3 = r5;
        if (!(r5)) {
          r30 = r28;
          r3 = r5;
        }
      }
      r17[1] = r30;
      r29 = void 0;
      if (!(r3)) {
        r28 = r32;
        step = H.next(r27); if (step) { r28 = step.value; } else { r27 = r28 = void 0; };
        r33 = r27;
        r5 = r33 === r4;
        r29 = void 0;
        r3 = r5;
        if (!(r5)) {
          r29 = r28;
          r3 = r5;
        }
      }
      r17[2] = r29;
      r28 = void 0;
      if (!(r3)) {
        step = H.next(r27); if (step) { r32 = step.value; } else { r27 = r32 = void 0; };
        r33 = r27;
        r5 = r33 === r4;
        r28 = void 0;
        r3 = r5;
        if (!(r5)) {
          r28 = r32;
          r3 = r5;
        }
      }
      r17[3] = r28;
      if (!(r3)) {
        H.close(r27, false);
      }
      r17 = make35106(r17);
      r27 = [];
      r27[0] = r31;
      r27[1] = r30;
      r27[2] = r29;
      r27[3] = r28;
      r17.__closure = r27;
      r0 = 4182246490980.0;
      r17.__workletHash = r0;
      r17.__initData = r19;
      r19 = Reflect.apply(r18, r4, [r17]);
      r17 = r23[3];
      r17 = Reflect.apply(r24, r4, [r17]);
      r18 = r17.useAnimatedStyle;
      r17 = r21[15];
      r27 = [];
      r27[0] = r17;
      r17 = r23[6];
      r17 = Reflect.apply(r24, r4, [r17]);
      r17 = r17.clampAgentProgress;
      r27[1] = r17;
      r27[2] = r20;
      r27[3] = r25;
      r27[4] = r22;
      r17 = H.scope(null);
      r17[0] = r4;
      r17[1] = r4;
      r17[2] = r4;
      r17[3] = r4;
      r33 = r27;
      r28 = H.begin(r33);
      r27 = r33;
      step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
      r27 = r28;
      r3 = r27 === r4;
      r27 = void 0;
      if (!(r3)) {
        r27 = r29;
      }
      r32 = void 0;
      if (!(r3)) {
        r29 = r33;
        step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
        r30 = r28;
        r5 = r30 === r4;
        r32 = void 0;
        r3 = r5;
        if (!(r5)) {
          r32 = r29;
          r3 = r5;
        }
      }
      r17[0] = r32;
      r31 = void 0;
      if (!(r3)) {
        r29 = r33;
        step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
        r30 = r28;
        r5 = r30 === r4;
        r31 = void 0;
        r3 = r5;
        if (!(r5)) {
          r31 = r29;
          r3 = r5;
        }
      }
      r17[1] = r31;
      r30 = void 0;
      if (!(r3)) {
        r29 = r33;
        step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
        r34 = r28;
        r5 = r34 === r4;
        r30 = void 0;
        r3 = r5;
        if (!(r5)) {
          r30 = r29;
          r3 = r5;
        }
      }
      r17[2] = r30;
      r29 = void 0;
      if (!(r3)) {
        step = H.next(r28); if (step) { r33 = step.value; } else { r28 = r33 = void 0; };
        r34 = r28;
        r5 = r34 === r4;
        r29 = void 0;
        r3 = r5;
        if (!(r5)) {
          r29 = r33;
          r3 = r5;
        }
      }
      r17[3] = r29;
      if (!(r3)) {
        H.close(r28, false);
      }
      r17 = make35107(r17);
      r28 = [];
      r28[0] = r32;
      r28[1] = r31;
      r28[2] = r30;
      r28[3] = r29;
      r17.__closure = r28;
      r0 = 14891262663694.0;
      r17.__workletHash = r0;
      r17.__initData = r27;
      r18 = Reflect.apply(r18, r4, [r17]);
      r17 = r23[3];
      r17 = Reflect.apply(r24, r4, [r17]);
      r17 = r17.useAnimatedStyle;
      r27 = r21[16];
      r21 = [];
      r21[0] = r27;
      r21[1] = r26;
      r21[2] = r25;
      r23 = r23[6];
      r23 = Reflect.apply(r24, r4, [r23]);
      r23 = r23.clampAgentProgress;
      r21[3] = r23;
      r21[4] = r20;
      r21[5] = r22;
      r21[6] = r7;
      r7 = H.scope(null);
      r7[0] = r4;
      r7[1] = r4;
      r7[2] = r4;
      r7[3] = r4;
      r7[4] = r4;
      r7[5] = r4;
      r29 = r21;
      r22 = H.begin(r29);
      r21 = r29;
      step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
      r21 = r22;
      r3 = r21 === r4;
      r21 = void 0;
      if (!(r3)) {
        r21 = r23;
      }
      r28 = void 0;
      if (!(r3)) {
        r23 = r29;
        step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
        r24 = r22;
        r5 = r24 === r4;
        r28 = void 0;
        r3 = r5;
        if (!(r5)) {
          r28 = r23;
          r3 = r5;
        }
      }
      r7[0] = r28;
      r27 = void 0;
      if (!(r3)) {
        r23 = r29;
        step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
        r24 = r22;
        r5 = r24 === r4;
        r27 = void 0;
        r3 = r5;
        if (!(r5)) {
          r27 = r23;
          r3 = r5;
        }
      }
      r7[1] = r27;
      r26 = void 0;
      if (!(r3)) {
        r23 = r29;
        step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
        r24 = r22;
        r5 = r24 === r4;
        r26 = void 0;
        r3 = r5;
        if (!(r5)) {
          r26 = r23;
          r3 = r5;
        }
      }
      r7[2] = r26;
      r25 = void 0;
      if (!(r3)) {
        r23 = r29;
        step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
        r24 = r22;
        r5 = r24 === r4;
        r25 = void 0;
        r3 = r5;
        if (!(r5)) {
          r25 = r23;
          r3 = r5;
        }
      }
      r7[3] = r25;
      r24 = void 0;
      if (!(r3)) {
        r23 = r29;
        step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
        r30 = r22;
        r5 = r30 === r4;
        r24 = void 0;
        r3 = r5;
        if (!(r5)) {
          r24 = r23;
          r3 = r5;
        }
      }
      r7[4] = r24;
      r23 = void 0;
      if (!(r3)) {
        step = H.next(r22); if (step) { r29 = step.value; } else { r22 = r29 = void 0; };
        r30 = r22;
        r5 = r30 === r4;
        r23 = void 0;
        r3 = r5;
        if (!(r5)) {
          r23 = r29;
          r3 = r5;
        }
      }
      r7[5] = r23;
      if (!(r3)) {
        H.close(r22, false);
      }
      r7 = make35108(r7);
      r22 = [];
      r22[0] = r28;
      r22[1] = r27;
      r22[2] = r26;
      r22[3] = r25;
      r22[4] = r24;
      r22[5] = r23;
      r7.__closure = r22;
      r0 = 6086900045336.0;
      r7.__workletHash = r0;
      r7.__initData = r21;
      r17 = Reflect.apply(r17, r4, [r7]);
      r7 = {progress: null, bodyStyle: null, barStyle: null, innerStyle: null, listScrollGesture: null, listNativeGesture: null, attentionNativeGesture: null, drawerScrollGesture: null, handleGesture: null, reportListBounds: null, reportAttentionBounds: null, reportDrawerOffset: null, toggle: null};
      r7.progress = r20;
      r7.bodyStyle = r19;
      r7.barStyle = r18;
      r7.innerStyle = r17;
      r7.listScrollGesture = r16;
      r7.listNativeGesture = r15;
      r7.attentionNativeGesture = r14;
      r7.drawerScrollGesture = r13;
      r7.handleGesture = r12;
      r7.reportListBounds = r11;
      r7.reportAttentionBounds = r10;
      r7.reportDrawerOffset = r9;
      r7.toggle = r8;
      return r7;
    }, env);
  }

  // F28995
  function make28995(env) {
    return H.capture(function fn28995() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r6 = r2[8];
      r4 = globalThis;
      r9 = H.globalValue("Math");
      r8 = r9.max;
      r3 = r2[0];
      r7 = r2[4];
      r5 = r3 + r7;
      r0 = 0;
      r5 = Reflect.apply(r8, r9, [r0, r5]);
      r6.value = r5;
      r5 = r2[9];
      r8 = H.globalValue("Math");
      r6 = r8.max;
      r3 = r3 + r7;
      r9 = r2[1];
      r3 = r3 + r9;
      r3 = Reflect.apply(r6, r8, [r0, r3]);
      r5.value = r3;
      r5 = r2[10];
      r6 = H.globalValue("Math");
      r3 = r6.max;
      r3 = Reflect.apply(r3, r6, [r0, r7]);
      r5.value = r3;
      r5 = r2[11];
      r6 = r2[2];
      r1 = r6 > r0;
      r3 = 0;
      if (r1) {
        r8 = H.globalValue("Math");
        r7 = r8.max;
        r6 = r9 - r6;
        r3 = Reflect.apply(r7, r8, [r0, r6]);
      }
      r5.value = r3;
      r3 = r2[12];
      r5 = H.globalValue("Math");
      r4 = r5.max;
      r2 = r2[3];
      r2 = Reflect.apply(r4, r5, [r0, r2]);
      r3.value = r2;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28996
  function make28996(env) {
    return H.capture(function fn28996(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r4 = arg1;
      r5 = r3[23];
      r5.current = r4;
      r5 = r3[7];
      r6 = arg3;
      r3 = r4;
      if (r6) {
        r8 = arg2;
        r9 = env.p;
        r7 = r9[0];
        r6 = r9[1];
        r6 = r6[3];
        r1 = void 0;
        r6 = Reflect.apply(r7, r1, [r6]);
        r7 = r6.withSpring;
        r6 = {};
        r10 = r9[0];
        r9 = r9[1];
        r9 = r9[4];
        r9 = Reflect.apply(r10, r1, [r9]);
        r9 = r9.SPRING;
        r11 = r9.agentDrawer;
        r12 = r6;
        r9 = H.spread(r12, r11);
        H.own(r6, "velocity", r8);
        r3 = Reflect.apply(r7, r1, [r4, r6]);
      }
      r5.value = r3;
      r3 = env.p;
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[5];
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.setAgentDrawerOpen;
      r0 = 1;
      r2 = r4 === r0;
      r3 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F28997
  function make28997(env) {
    return H.capture(function fn28997() {
      var r0, r1, r2, r3, r4, r5, r6;
      r5 = env;
      r4 = r5[5];
      r1 = 0;
      r0 = 0;
      if (r4) {
        r0 = 1;
      }
      r4 = r5[24];
      r6 = r4.current;
      if (!(r6)) {
        r6 = r5[1];
        if (!(r6 <= r1)) {
          r6 = r5[0];
          if (!(r6 <= r1)) {
            r3 = true;
            r4.current = r3;
            r4 = r5[7];
            r4.value = r0;
            r3 = void 0;
            return r3;
          }
        }
        r3 = void 0;
        return r3;
      }
      r4 = r5[23];
      r6 = r4.current;
      if (!(r6 === r0)) {
        r5 = r5[7];
        r5.value = r0;
        r3 = void 0;
        return r3;
      }
      r3 = null;
      r4.current = r3;
      r3 = void 0;
      return r3;
    }, env);
  }

  // F28998
  function make28998(env) {
    return H.capture(function fn28998(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r4 = arg2;
      r5 = r2[13];
      r3 = arg1;
      r5.value = r3;
      r0 = 0;
      if (!(!(r4 > r0))) {
        r3 = r2[14];
        r3.value = r4;
      }
      r3 = arg3;
      if (!(!(r3 > r0))) {
        r2 = r2[15];
        r2.value = r3;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28999
  function make28999(env) {
    return H.capture(function fn28999(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = arg2;
            r4 = arg3;
            r0 = 0;
            if (!(r5 <= r0)) { block = 19; continue; }
            if (r4 <= r0) { block = 64; continue; }
          case 19:
            r6 = arg1;
            r3 = r2[16];
            r3.value = r6;
            if (!(r5 > r0)) { block = 46; continue; }
            r3 = r2[17];
            r3.value = r5;
          case 46:
            if (!(r4 > r0)) { block = 60; continue; }
            r3 = r2[18];
            r3.value = r4;
          case 60:
            r1 = void 0;
            return r1;
          case 64:
            r3 = r2[16];
            r3.value = r0;
            r3 = r2[17];
            r3.value = r0;
            r2 = r2[18];
            r2.value = r0;
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F29000
  function make29000(env) {
    return H.capture(function fn29000(arg1) {
      const value = env[19];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[6];
      const value5 = value2(value4);
      const get_agentListAtStart = value5.agentListAtStart;
      const value6 = get_agentListAtStart(arg1);
      value.value = value6;
      return void 0;
    }, env);
  }

  // F29001
  function make29001(env) {
    return H.capture(function fn29001() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r4 = r5[7];
      r4 = r4.value;
      r1 = 0.5;
      r2 = r4 >= r1;
      r0 = 1;
      if (r2) {
        r0 = 0;
      }
      r4 = r5[25];
      r3 = r5[6];
      r1 = 0;
      r2 = void 0;
      r4 = Reflect.apply(r4, r2, [r0, r1, r3]);
      return r2;
    }, env);
  }

  // F29002
  function make29002(env) {
    return H.capture(function fn29002() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      r8 = env;
      r10 = env.p;
      r14 = r10[0];
      r9 = r10[1];
      r5 = r9[7];
      r3 = void 0;
      r5 = Reflect.apply(r14, r3, [r5]);
      r6 = r5.Gesture;
      r5 = r6.Native;
      r7 = Reflect.apply(r5, r6, []);
      r5 = r9[7];
      r5 = Reflect.apply(r14, r3, [r5]);
      r6 = r5.Gesture;
      r5 = r6.Native;
      r6 = Reflect.apply(r5, r6, []);
      r5 = r9[7];
      r5 = Reflect.apply(r14, r3, [r5]);
      r11 = r5.Gesture;
      r5 = r11.Pan;
      r12 = Reflect.apply(r5, r11, []);
      r11 = r12.activeOffsetY;
      r5 = [-4, 4];
      r12 = Reflect.apply(r11, r12, [r5]);
      r11 = r12.failOffsetX;
      r5 = [-16, 16];
      r11 = Reflect.apply(r11, r12, [r5]);
      r5 = r11.simultaneousWithExternalGesture;
      r11 = Reflect.apply(r5, r11, [r7]);
      r5 = r11.simultaneousWithExternalGesture;
      r12 = Reflect.apply(r5, r11, [r6]);
      r11 = r12.onUpdate;
      r5 = r10[5];
      r13 = [];
      r13[0] = r5;
      r5 = r8[12];
      r13[1] = r5;
      r5 = r8[13];
      r13[2] = r5;
      r5 = r8[20];
      r13[3] = r5;
      r15 = r9[6];
      r15 = Reflect.apply(r14, r3, [r15]);
      r15 = r15.agentListAtEnd;
      r13[4] = r15;
      r15 = r8[14];
      r13[5] = r15;
      r15 = r8[15];
      r13[6] = r15;
      r15 = r8[7];
      r13[7] = r15;
      r9 = r9[6];
      r9 = Reflect.apply(r14, r3, [r9]);
      r9 = r9.agentDragProgress;
      r13[8] = r9;
      r9 = r8[8];
      r13[9] = r9;
      r9 = H.scope(null);
      r9[0] = r3;
      r9[1] = r3;
      r9[2] = r3;
      r9[3] = r3;
      r9[4] = r3;
      r9[5] = r3;
      r9[6] = r3;
      r9[7] = r3;
      r9[8] = r3;
      r24 = r13;
      r14 = H.begin(r24);
      r13 = r24;
      step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
      r13 = r14;
      r1 = r13 === r3;
      r13 = void 0;
      if (!(r1)) {
        r13 = r15;
      }
      r23 = void 0;
      if (!(r1)) {
        r15 = r24;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r2 = r16 === r3;
        r23 = void 0;
        r1 = r2;
        if (!(r2)) {
          r23 = r15;
          r1 = r2;
        }
      }
      r9[0] = r23;
      r22 = void 0;
      if (!(r1)) {
        r15 = r24;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r2 = r16 === r3;
        r22 = void 0;
        r1 = r2;
        if (!(r2)) {
          r22 = r15;
          r1 = r2;
        }
      }
      r9[1] = r22;
      r21 = void 0;
      if (!(r1)) {
        r15 = r24;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r2 = r16 === r3;
        r21 = void 0;
        r1 = r2;
        if (!(r2)) {
          r21 = r15;
          r1 = r2;
        }
      }
      r9[2] = r21;
      r20 = void 0;
      if (!(r1)) {
        r15 = r24;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r2 = r16 === r3;
        r20 = void 0;
        r1 = r2;
        if (!(r2)) {
          r20 = r15;
          r1 = r2;
        }
      }
      r9[3] = r20;
      r19 = void 0;
      if (!(r1)) {
        r15 = r24;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r2 = r16 === r3;
        r19 = void 0;
        r1 = r2;
        if (!(r2)) {
          r19 = r15;
          r1 = r2;
        }
      }
      r9[4] = r19;
      r18 = void 0;
      if (!(r1)) {
        r15 = r24;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r2 = r16 === r3;
        r18 = void 0;
        r1 = r2;
        if (!(r2)) {
          r18 = r15;
          r1 = r2;
        }
      }
      r9[5] = r18;
      r17 = void 0;
      if (!(r1)) {
        r15 = r24;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r2 = r16 === r3;
        r17 = void 0;
        r1 = r2;
        if (!(r2)) {
          r17 = r15;
          r1 = r2;
        }
      }
      r9[6] = r17;
      r16 = void 0;
      if (!(r1)) {
        r15 = r24;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r25 = r14;
        r2 = r25 === r3;
        r16 = void 0;
        r1 = r2;
        if (!(r2)) {
          r16 = r15;
          r1 = r2;
        }
      }
      r9[7] = r16;
      r15 = void 0;
      if (!(r1)) {
        step = H.next(r14); if (step) { r24 = step.value; } else { r14 = r24 = void 0; };
        r25 = r14;
        r2 = r25 === r3;
        r15 = void 0;
        r1 = r2;
        if (!(r2)) {
          r15 = r24;
          r1 = r2;
        }
      }
      r9[8] = r15;
      if (!(r1)) {
        H.close(r14, false);
      }
      r9 = make37845(r9);
      r14 = [];
      r14[0] = r23;
      r14[1] = r22;
      r14[2] = r21;
      r14[3] = r20;
      r14[4] = r19;
      r14[5] = r18;
      r14[6] = r17;
      r14[7] = r16;
      r14[8] = r15;
      r9.__closure = r14;
      r0 = 7419994817581.0;
      r9.__workletHash = r0;
      r9.__initData = r13;
      r12 = Reflect.apply(r11, r12, [r9]);
      r9 = r12.onEnd;
      r11 = r10[6];
      r13 = [];
      r13[0] = r11;
      r11 = r8[26];
      r13[1] = r11;
      r13[2] = r5;
      r1 = r8[6];
      r13[3] = r1;
      r8 = H.scope(null);
      r8[0] = r3;
      r8[1] = r3;
      r8[2] = r3;
      r18 = r13;
      r14 = H.begin(r18);
      r13 = r18;
      step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
      r13 = r14;
      r2 = r13 === r3;
      r13 = void 0;
      if (!(r2)) {
        r13 = r15;
      }
      r17 = void 0;
      if (!(r2)) {
        r15 = r18;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r4 = r16 === r3;
        r17 = void 0;
        r2 = r4;
        if (!(r4)) {
          r17 = r15;
          r2 = r4;
        }
      }
      r8[0] = r17;
      r16 = void 0;
      if (!(r2)) {
        r15 = r18;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r19 = r14;
        r4 = r19 === r3;
        r16 = void 0;
        r2 = r4;
        if (!(r4)) {
          r16 = r15;
          r2 = r4;
        }
      }
      r8[1] = r16;
      r15 = void 0;
      if (!(r2)) {
        step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
        r19 = r14;
        r4 = r19 === r3;
        r15 = void 0;
        r2 = r4;
        if (!(r4)) {
          r15 = r18;
          r2 = r4;
        }
      }
      r8[2] = r15;
      if (!(r2)) {
        H.close(r14, false);
      }
      r8 = make37846(r8);
      r14 = [];
      r14[0] = r17;
      r14[1] = r16;
      r14[2] = r15;
      r8.__closure = r14;
      r0 = 8469179495608.0;
      r8.__workletHash = r0;
      r8.__initData = r13;
      r9 = Reflect.apply(r9, r12, [r8]);
      r8 = r9.onFinalize;
      r12 = r10[7];
      r10 = [];
      r10[0] = r12;
      r10[1] = r11;
      r10[2] = r5;
      r10[3] = r1;
      r5 = H.scope(null);
      r5[0] = r3;
      r5[1] = r3;
      r5[2] = r3;
      r15 = r10;
      r11 = H.begin(r15);
      r10 = r15;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r10 = r11;
      r1 = r10 === r3;
      r10 = void 0;
      if (!(r1)) {
        r10 = r12;
      }
      r14 = void 0;
      if (!(r1)) {
        r12 = r15;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r2 = r13 === r3;
        r14 = void 0;
        r1 = r2;
        if (!(r2)) {
          r14 = r12;
          r1 = r2;
        }
      }
      r5[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r12 = r15;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r16 = r11;
        r2 = r16 === r3;
        r13 = void 0;
        r1 = r2;
        if (!(r2)) {
          r13 = r12;
          r1 = r2;
        }
      }
      r5[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
        r16 = r11;
        r2 = r16 === r3;
        r12 = void 0;
        r1 = r2;
        if (!(r2)) {
          r12 = r15;
          r1 = r2;
        }
      }
      r5[2] = r12;
      if (!(r1)) {
        H.close(r11, false);
      }
      r5 = make37847(r5);
      r11 = [];
      r11[0] = r14;
      r11[1] = r13;
      r11[2] = r12;
      r5.__closure = r11;
      r0 = 14614786738756.0;
      r5.__workletHash = r0;
      r5.__initData = r10;
      r8 = Reflect.apply(r8, r9, [r5]);
      r5 = r7.simultaneousWithExternalGesture;
      r5 = Reflect.apply(r5, r7, [r8]);
      r5 = r6.simultaneousWithExternalGesture;
      r5 = Reflect.apply(r5, r6, [r8]);
      r5 = {listScrollGesture: null, listNativeGesture: null, attentionNativeGesture: null};
      r5.listScrollGesture = r8;
      r5.listNativeGesture = r7;
      r5.attentionNativeGesture = r6;
      return r5;
    }, env);
  }

  // F29003
  function make29003(env) {
    return H.capture(function fn29003() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      r9 = env;
      r11 = env.p;
      r15 = r11[0];
      r10 = r11[1];
      r5 = r10[7];
      r3 = void 0;
      r5 = Reflect.apply(r15, r3, [r5]);
      r8 = r5.Gesture;
      r7 = r8.Simultaneous;
      r5 = r10[7];
      r5 = Reflect.apply(r15, r3, [r5]);
      r6 = r5.Gesture;
      r5 = r6.Native;
      r6 = Reflect.apply(r5, r6, []);
      r5 = r10[7];
      r5 = Reflect.apply(r15, r3, [r5]);
      r12 = r5.Gesture;
      r5 = r12.Pan;
      r13 = Reflect.apply(r5, r12, []);
      r12 = r13.activeOffsetY;
      r5 = [-4, 4];
      r13 = Reflect.apply(r12, r13, [r5]);
      r12 = r13.failOffsetX;
      r5 = [-16, 16];
      r13 = Reflect.apply(r12, r13, [r5]);
      r12 = r13.onUpdate;
      r5 = r11[8];
      r14 = [];
      r14[0] = r5;
      r5 = r9[21];
      r14[1] = r5;
      r16 = r9[19];
      r14[2] = r16;
      r16 = r9[7];
      r14[3] = r16;
      r10 = r10[6];
      r10 = Reflect.apply(r15, r3, [r10]);
      r10 = r10.agentDragProgress;
      r14[4] = r10;
      r10 = r9[8];
      r14[5] = r10;
      r10 = H.scope(null);
      r10[0] = r3;
      r10[1] = r3;
      r10[2] = r3;
      r10[3] = r3;
      r10[4] = r3;
      r21 = r14;
      r15 = H.begin(r21);
      r14 = r21;
      step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
      r14 = r15;
      r1 = r14 === r3;
      r14 = void 0;
      if (!(r1)) {
        r14 = r16;
      }
      r20 = void 0;
      if (!(r1)) {
        r16 = r21;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r2 = r17 === r3;
        r20 = void 0;
        r1 = r2;
        if (!(r2)) {
          r20 = r16;
          r1 = r2;
        }
      }
      r10[0] = r20;
      r19 = void 0;
      if (!(r1)) {
        r16 = r21;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r2 = r17 === r3;
        r19 = void 0;
        r1 = r2;
        if (!(r2)) {
          r19 = r16;
          r1 = r2;
        }
      }
      r10[1] = r19;
      r18 = void 0;
      if (!(r1)) {
        r16 = r21;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r2 = r17 === r3;
        r18 = void 0;
        r1 = r2;
        if (!(r2)) {
          r18 = r16;
          r1 = r2;
        }
      }
      r10[2] = r18;
      r17 = void 0;
      if (!(r1)) {
        r16 = r21;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r22 = r15;
        r2 = r22 === r3;
        r17 = void 0;
        r1 = r2;
        if (!(r2)) {
          r17 = r16;
          r1 = r2;
        }
      }
      r10[3] = r17;
      r16 = void 0;
      if (!(r1)) {
        step = H.next(r15); if (step) { r21 = step.value; } else { r15 = r21 = void 0; };
        r22 = r15;
        r2 = r22 === r3;
        r16 = void 0;
        r1 = r2;
        if (!(r2)) {
          r16 = r21;
          r1 = r2;
        }
      }
      r10[4] = r16;
      if (!(r1)) {
        H.close(r15, false);
      }
      r10 = make37848(r10);
      r15 = [];
      r15[0] = r20;
      r15[1] = r19;
      r15[2] = r18;
      r15[3] = r17;
      r15[4] = r16;
      r10.__closure = r15;
      r0 = 8141215704842.0;
      r10.__workletHash = r0;
      r10.__initData = r14;
      r13 = Reflect.apply(r12, r13, [r10]);
      r10 = r13.onEnd;
      r12 = r11[9];
      r14 = [];
      r14[0] = r12;
      r12 = r9[26];
      r14[1] = r12;
      r14[2] = r5;
      r1 = r9[6];
      r14[3] = r1;
      r9 = H.scope(null);
      r9[0] = r3;
      r9[1] = r3;
      r9[2] = r3;
      r19 = r14;
      r15 = H.begin(r19);
      r14 = r19;
      step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
      r14 = r15;
      r2 = r14 === r3;
      r14 = void 0;
      if (!(r2)) {
        r14 = r16;
      }
      r18 = void 0;
      if (!(r2)) {
        r16 = r19;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r4 = r17 === r3;
        r18 = void 0;
        r2 = r4;
        if (!(r4)) {
          r18 = r16;
          r2 = r4;
        }
      }
      r9[0] = r18;
      r17 = void 0;
      if (!(r2)) {
        r16 = r19;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r20 = r15;
        r4 = r20 === r3;
        r17 = void 0;
        r2 = r4;
        if (!(r4)) {
          r17 = r16;
          r2 = r4;
        }
      }
      r9[1] = r17;
      r16 = void 0;
      if (!(r2)) {
        step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
        r20 = r15;
        r4 = r20 === r3;
        r16 = void 0;
        r2 = r4;
        if (!(r4)) {
          r16 = r19;
          r2 = r4;
        }
      }
      r9[2] = r16;
      if (!(r2)) {
        H.close(r15, false);
      }
      r9 = make37849(r9);
      r15 = [];
      r15[0] = r18;
      r15[1] = r17;
      r15[2] = r16;
      r9.__closure = r15;
      r0 = 14066464569501.0;
      r9.__workletHash = r0;
      r9.__initData = r14;
      r10 = Reflect.apply(r10, r13, [r9]);
      r9 = r10.onFinalize;
      r13 = r11[10];
      r11 = [];
      r11[0] = r13;
      r11[1] = r12;
      r11[2] = r5;
      r11[3] = r1;
      r5 = H.scope(null);
      r5[0] = r3;
      r5[1] = r3;
      r5[2] = r3;
      r16 = r11;
      r12 = H.begin(r16);
      r11 = r16;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r11 = r12;
      r1 = r11 === r3;
      r11 = void 0;
      if (!(r1)) {
        r11 = r13;
      }
      r15 = void 0;
      if (!(r1)) {
        r13 = r16;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r14 = r12;
        r2 = r14 === r3;
        r15 = void 0;
        r1 = r2;
        if (!(r2)) {
          r15 = r13;
          r1 = r2;
        }
      }
      r5[0] = r15;
      r14 = void 0;
      if (!(r1)) {
        r13 = r16;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r17 = r12;
        r2 = r17 === r3;
        r14 = void 0;
        r1 = r2;
        if (!(r2)) {
          r14 = r13;
          r1 = r2;
        }
      }
      r5[1] = r14;
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
        r17 = r12;
        r2 = r17 === r3;
        r13 = void 0;
        r1 = r2;
        if (!(r2)) {
          r13 = r16;
          r1 = r2;
        }
      }
      r5[2] = r13;
      if (!(r1)) {
        H.close(r12, false);
      }
      r5 = make37850(r5);
      r12 = [];
      r12[0] = r15;
      r12[1] = r14;
      r12[2] = r13;
      r5.__closure = r12;
      r0 = 9437952476391.0;
      r5.__workletHash = r0;
      r5.__initData = r11;
      r5 = Reflect.apply(r9, r10, [r5]);
      r5 = Reflect.apply(r7, r8, [r6, r5]);
      return r5;
    }, env);
  }

  // F29004
  function make29004(env) {
    return H.capture(function fn29004() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r6 = env;
      r8 = env.p;
      r12 = r8[0];
      r7 = r8[1];
      r5 = r7[7];
      r3 = void 0;
      r5 = Reflect.apply(r12, r3, [r5]);
      r9 = r5.Gesture;
      r5 = r9.Pan;
      r10 = Reflect.apply(r5, r9, []);
      r9 = r10.activeOffsetY;
      r5 = [-4, 4];
      r10 = Reflect.apply(r9, r10, [r5]);
      r9 = r10.failOffsetX;
      r5 = [-16, 16];
      r10 = Reflect.apply(r9, r10, [r5]);
      r9 = r10.onUpdate;
      r5 = r8[11];
      r11 = [];
      r11[0] = r5;
      r5 = r6[22];
      r11[1] = r5;
      r13 = r6[7];
      r11[2] = r13;
      r7 = r7[6];
      r7 = Reflect.apply(r12, r3, [r7]);
      r7 = r7.agentDragProgress;
      r11[3] = r7;
      r7 = r6[8];
      r11[4] = r7;
      r7 = H.scope(null);
      r7[0] = r3;
      r7[1] = r3;
      r7[2] = r3;
      r7[3] = r3;
      r17 = r11;
      r12 = H.begin(r17);
      r11 = r17;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r11 = r12;
      r1 = r11 === r3;
      r11 = void 0;
      if (!(r1)) {
        r11 = r13;
      }
      r16 = void 0;
      if (!(r1)) {
        r13 = r17;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r14 = r12;
        r2 = r14 === r3;
        r16 = void 0;
        r1 = r2;
        if (!(r2)) {
          r16 = r13;
          r1 = r2;
        }
      }
      r7[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r13 = r17;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r14 = r12;
        r2 = r14 === r3;
        r15 = void 0;
        r1 = r2;
        if (!(r2)) {
          r15 = r13;
          r1 = r2;
        }
      }
      r7[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        r13 = r17;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r18 = r12;
        r2 = r18 === r3;
        r14 = void 0;
        r1 = r2;
        if (!(r2)) {
          r14 = r13;
          r1 = r2;
        }
      }
      r7[2] = r14;
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
        r18 = r12;
        r2 = r18 === r3;
        r13 = void 0;
        r1 = r2;
        if (!(r2)) {
          r13 = r17;
          r1 = r2;
        }
      }
      r7[3] = r13;
      if (!(r1)) {
        H.close(r12, false);
      }
      r7 = make37851(r7);
      r12 = [];
      r12[0] = r16;
      r12[1] = r15;
      r12[2] = r14;
      r12[3] = r13;
      r7.__closure = r12;
      r0 = 4182278907198.0;
      r7.__workletHash = r0;
      r7.__initData = r11;
      r10 = Reflect.apply(r9, r10, [r7]);
      r7 = r10.onEnd;
      r9 = r8[12];
      r11 = [];
      r11[0] = r9;
      r9 = r6[26];
      r11[1] = r9;
      r11[2] = r5;
      r1 = r6[6];
      r11[3] = r1;
      r6 = H.scope(null);
      r6[0] = r3;
      r6[1] = r3;
      r6[2] = r3;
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
      r6[0] = r15;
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
      r6[1] = r14;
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
      r6[2] = r13;
      if (!(r2)) {
        H.close(r12, false);
      }
      r6 = make37852(r6);
      r12 = [];
      r12[0] = r15;
      r12[1] = r14;
      r12[2] = r13;
      r6.__closure = r12;
      r0 = 1964070975890.0;
      r6.__workletHash = r0;
      r6.__initData = r11;
      r7 = Reflect.apply(r7, r10, [r6]);
      r6 = r7.onFinalize;
      r10 = r8[13];
      r8 = [];
      r8[0] = r10;
      r8[1] = r9;
      r8[2] = r5;
      r8[3] = r1;
      r5 = H.scope(null);
      r5[0] = r3;
      r5[1] = r3;
      r5[2] = r3;
      r13 = r8;
      r9 = H.begin(r13);
      r8 = r13;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r1 = r8 === r3;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
      }
      r12 = void 0;
      if (!(r1)) {
        r10 = r13;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r2 = r11 === r3;
        r12 = void 0;
        r1 = r2;
        if (!(r2)) {
          r12 = r10;
          r1 = r2;
        }
      }
      r5[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        r10 = r13;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r14 = r9;
        r2 = r14 === r3;
        r11 = void 0;
        r1 = r2;
        if (!(r2)) {
          r11 = r10;
          r1 = r2;
        }
      }
      r5[1] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
        r14 = r9;
        r2 = r14 === r3;
        r10 = void 0;
        r1 = r2;
        if (!(r2)) {
          r10 = r13;
          r1 = r2;
        }
      }
      r5[2] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r5 = make37853(r5);
      r9 = [];
      r9[0] = r12;
      r9[1] = r11;
      r9[2] = r10;
      r5.__closure = r9;
      r0 = 4930862122385.0;
      r5.__workletHash = r0;
      r5.__initData = r8;
      r5 = Reflect.apply(r6, r7, [r5]);
      return r5;
    }, env);
  }

  // F35105 · useAgentDrawerGestureTs1
  function make35105(env) {
    return H.capture(function useAgentDrawerGestureTs1(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = arg1;
      r3 = r6.value;
      r3 = r3.active;
      if (!(r3)) {
        r2 = void 0;
        return r2;
      }
      r3 = env;
      r8 = arg2;
      r4 = arg3;
      r5 = {};
      r10 = r6.value;
      r11 = r5;
      r7 = H.spread(r11, r10);
      r2 = false;
      H.own(r5, "active", r2);
      r6.value = r5;
      if (!(r4)) {
        r6 = r3[1];
        r5 = r3[0];
        r5 = r5.value;
        r2 = void 0;
        r6 = Reflect.apply(r6, r2, [r5, r8]);
      } else {
        r5 = r3[0];
        r5 = r5.value;
        r0 = 0.5;
        r2 = r5 >= r0;
        r0 = 0;
        if (r2) {
          r0 = 1;
        }
        r6 = r0;
      }
      r5 = 0;
      if (!(r4)) {
        r7 = r3[2];
        r4 = r3[3];
        r4 = r4.value;
        r2 = void 0;
        r5 = Reflect.apply(r7, r2, [r8, r4]);
      }
      r4 = arg4;
      r7 = r3[4];
      r3 = r3[5];
      r2 = void 0;
      r3 = Reflect.apply(r7, r2, [r3]);
      r3 = Reflect.apply(r3, r2, [r6, r5, r4]);
      return r2;
    }, env);
  }

  // F35106 · useAgentDrawerGestureTs11
  function make35106(env) {
    return H.capture(function useAgentDrawerGestureTs11() {
      const value = {height: null};
      const value2 = env[0];
      const get_value = value2.value;
      const value3 = env[1];
      const get_value2 = value3.value;
      const value4 = get_value - get_value2;
      const value5 = env[2];
      const value6 = env[3];
      const get_value3 = value6.value;
      const value7 = value5(get_value3);
      const get_value4 = value3.value;
      const value8 = value7 * get_value4;
      const value9 = value4 + value8;
      value.height = value9;
      return value;
    }, env);
  }

  // F35107 · useAgentDrawerGestureTs12
  function make35107(env) {
    return H.capture(function useAgentDrawerGestureTs12() {
      const value = {transform: null};
      const value2 = {translateY: null};
      const value3 = env[0];
      const value4 = env[1];
      const get_value = value4.value;
      const value5 = value3(get_value);
      const value6 = -value5;
      const value7 = env[2];
      const get_value2 = value7.value;
      const value8 = env[3];
      const get_value3 = value8.value;
      const value9 = get_value2 - get_value3;
      const value10 = value6 * value9;
      value2.translateY = value10;
      const value11 = [];
      value11[0] = value2;
      value.transform = value11;
      return value;
    }, env);
  }

  // F35108 · useAgentDrawerGestureTs13
  function make35108(env) {
    return H.capture(function useAgentDrawerGestureTs13() {
      const value = {marginTop: null};
      const value2 = env[0];
      const get_value = value2.value;
      const value3 = env[1];
      const get_value2 = value3.value;
      const value4 = get_value - get_value2;
      const value5 = env[2];
      const value6 = env[3];
      const get_value3 = value6.value;
      const value7 = value5(get_value3);
      const value8 = env[4];
      const get_value4 = value8.value;
      const value9 = env[5];
      const get_value5 = value9.value;
      const value10 = get_value4 - get_value5;
      const value11 = value7 * value10;
      const value12 = value4 + value11;
      value.marginTop = value12;
      return value;
    }, env);
  }

  // F37845 · useAgentDrawerGestureTs2
  function make37845(env) {
    return H.capture(function useAgentDrawerGestureTs2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r4 = arg1;
      r7 = r4.y;
      r5 = r3[0];
      r8 = r5.value;
      r6 = r3[1];
      r5 = r6.value;
      r5 = r8 - r5;
      r1 = r7 <= r5;
      r5 = r3[2];
      r7 = r5.value;
      r7 = r7.active;
      if (!(r7)) {
        if (r1) {
          r1 = void 0;
          return r1;
        }
      }
      r9 = r3[3];
      r8 = r6.value;
      r6 = r3[4];
      r7 = r6.value;
      r6 = r3[5];
      r6 = r6.value;
      r1 = void 0;
      r6 = Reflect.apply(r9, r1, [r8, r7, r6]);
      r2 = !r6;
      r7 = r5.value;
      r7 = r7.active;
      if (!(r7)) {
        if (!(r6)) {
          return r1;
        }
      }
      r6 = r5.value;
      r6 = r6.active;
      if (!(r6)) {
        r6 = r4.translationY;
        r0 = 0;
        if (!(r6 >= r0)) {
          r6 = {active: true, startY: null, startProgress: null};
          r7 = r4.translationY;
          r6.startY = r7;
          r7 = r3[6];
          r7 = r7.value;
          r6.startProgress = r7;
          r5.value = r6;
        } else {
          return r1;
        }
      }
      r6 = r4.translationY;
      r4 = r5.value;
      r4 = r4.startY;
      r7 = r6 - r4;
      r4 = r3[6];
      r6 = r3[7];
      r5 = r5.value;
      r5 = r5.startProgress;
      r3 = r3[8];
      r3 = r3.value;
      r3 = Reflect.apply(r6, r1, [r5, r7, r3]);
      r4.value = r3;
      return r1;
    }, env);
  }

  // F37846 · useAgentDrawerGestureTs3
  function make37846(env) {
    return H.capture(function useAgentDrawerGestureTs3(arg1) {
      const value = env[0];
      const value2 = env[1];
      const get_velocityY = arg1.velocityY;
      const value3 = env[2];
      return value(value2, get_velocityY, false, value3);
    }, env);
  }

  // F37847 · useAgentDrawerGestureTs4
  function make37847(env) {
    return H.capture(function useAgentDrawerGestureTs4() {
      const value = env[0];
      const value2 = env[1];
      const value3 = env[2];
      return value(value2, 0, true, value3);
    }, env);
  }

  // F37848 · useAgentDrawerGestureTs5
  function make37848(env) {
    return H.capture(function useAgentDrawerGestureTs5(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r4 = r2[0];
      r3 = r4.value;
      r3 = r3.active;
      if (!(r3)) {
        r3 = r2[1];
        r3 = r3.value;
        if (!(r3)) {
          r1 = void 0;
          return r1;
        }
      }
      r3 = arg1;
      r5 = r4.value;
      r5 = r5.active;
      if (!(r5)) {
        r5 = r3.translationY;
        r0 = 0;
        if (!(r5 <= r0)) {
          r5 = {active: true, startY: null, startProgress: null};
          r6 = r3.translationY;
          r5.startY = r6;
          r6 = r2[2];
          r6 = r6.value;
          r5.startProgress = r6;
          r4.value = r5;
        } else {
          r1 = void 0;
          return r1;
        }
      }
      r5 = r3.translationY;
      r3 = r4.value;
      r3 = r3.startY;
      r6 = r5 - r3;
      r3 = r2[2];
      r5 = r2[3];
      r4 = r4.value;
      r4 = r4.startProgress;
      r2 = r2[4];
      r2 = r2.value;
      r1 = void 0;
      r2 = Reflect.apply(r5, r1, [r4, r6, r2]);
      r3.value = r2;
      return r1;
    }, env);
  }

  // F37849 · useAgentDrawerGestureTs6
  function make37849(env) {
    return H.capture(function useAgentDrawerGestureTs6(arg1) {
      const value = env[0];
      const value2 = env[1];
      const get_velocityY = arg1.velocityY;
      const value3 = env[2];
      return value(value2, get_velocityY, false, value3);
    }, env);
  }

  // F37850 · useAgentDrawerGestureTs7
  function make37850(env) {
    return H.capture(function useAgentDrawerGestureTs7() {
      const value = env[0];
      const value2 = env[1];
      const value3 = env[2];
      return value(value2, 0, true, value3);
    }, env);
  }

  // F37851 · useAgentDrawerGestureTs8
  function make37851(env) {
    return H.capture(function useAgentDrawerGestureTs8(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = arg1;
      r3 = r1[0];
      r4 = r3.value;
      r4 = r4.active;
      if (!(r4)) {
        r4 = {active: true, startY: null, startProgress: null};
        r5 = r2.translationY;
        r4.startY = r5;
        r5 = r1[1];
        r5 = r5.value;
        r4.startProgress = r5;
        r3.value = r4;
      }
      r4 = r2.translationY;
      r2 = r3.value;
      r2 = r2.startY;
      r5 = r4 - r2;
      r2 = r1[1];
      r4 = r1[2];
      r3 = r3.value;
      r3 = r3.startProgress;
      r1 = r1[3];
      r1 = r1.value;
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r3, r5, r1]);
      r2.value = r1;
      return r0;
    }, env);
  }

  // F37852 · useAgentDrawerGestureTs9
  function make37852(env) {
    return H.capture(function useAgentDrawerGestureTs9(arg1) {
      const value = env[0];
      const value2 = env[1];
      const get_velocityY = arg1.velocityY;
      const value3 = env[2];
      return value(value2, get_velocityY, false, value3);
    }, env);
  }

  // F37853 · useAgentDrawerGestureTs10
  function make37853(env) {
    return H.capture(function useAgentDrawerGestureTs10() {
      const value = env[0];
      const value2 = env[1];
      const value3 = env[2];
      return value(value2, 0, true, value3);
    }, env);
  }

  return make2785(void 0);
};
