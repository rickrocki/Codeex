// Metro 2799 · Swipeable
module.exports = function(H) {
  // F2800
  function make2800(env) {
    return H.capture(function module2799(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = H.scope(env);
      r6 = metroRequire;
      r4[0] = r6;
      r5 = exports;
      r3 = dependencies;
      r4[1] = r3;
      r7 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r7 = {value: true};
      r7 = Reflect.apply(r9, r10, [r5, r8, r7]);
      r1 = void 0;
      r5.default = r1;
      r7 = r3[0];
      r9 = Reflect.apply(r6, r1, [r7]);
      r8 = r9.default;
      r7 = r3[1];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = Reflect.apply(r8, r9, [r7]);
      r4[2] = r7;
      r7 = r3[2];
      r9 = Reflect.apply(r6, r1, [r7]);
      r4[3] = r9;
      r7 = r3[0];
      r10 = Reflect.apply(r6, r1, [r7]);
      r8 = r10.default;
      r7 = r3[3];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = Reflect.apply(r8, r10, [r7]);
      r4[4] = r7;
      r3 = r3[4];
      r3 = Reflect.apply(r6, r1, [r3]);
      r4[5] = r3;
      r0 = 0.05;
      r4[6] = r0;
      r0 = 1;
      r4[7] = r0;
      r4[8] = r0;
      r0 = 10;
      r4[9] = r0;
      r2 = false;
      r4[10] = r2;
      r3 = {code: "(function pnpm_ReanimatedSwipeableTsx4(){let[overshootLeft,leftWidth,overshootRight,rightWidth,rowState,userDrag,friction,appliedTranslation,interpolate,overshootFriction,showLeftProgress,showRightProgress]=this.__closure;var _overshootLeft,_overshootRight;const shouldOvershootLeft=(_overshootLeft=overshootLeft)!==null&&_overshootLeft!==void 0?_overshootLeft:leftWidth.value>0;const shouldOvershootRight=(_overshootRight=overshootRight)!==null&&_overshootRight!==void 0?_overshootRight:rightWidth.value>0;const startOffset=rowState.value===1?leftWidth.value:rowState.value===-1?-rightWidth.value:0;const offsetDrag=userDrag.value/friction+startOffset;appliedTranslation.value=interpolate(offsetDrag,[-rightWidth.value-1,-rightWidth.value,leftWidth.value,leftWidth.value+1],[-rightWidth.value-(shouldOvershootRight?1/overshootFriction:0),-rightWidth.value,leftWidth.value,leftWidth.value+(shouldOvershootLeft?1/overshootFriction:0)]);showLeftProgress.value=leftWidth.value>0?interpolate(appliedTranslation.value,[-1,0,leftWidth.value],[0,0,1]):0;showRightProgress.value=rightWidth.value>0?interpolate(appliedTranslation.value,[-rightWidth.value,0,1],[1,0,0]):0;})"};
      r4[11] = r3;
      r3 = {code: "(function pnpm_ReanimatedSwipeableTsx5(fromValue,toValue){let[onSwipeableWillOpen,scheduleOnRN,SwipeDirection,onSwipeableWillClose]=this.__closure;if(onSwipeableWillOpen&&toValue!==0){scheduleOnRN(onSwipeableWillOpen,toValue>0?SwipeDirection.RIGHT:SwipeDirection.LEFT);}if(onSwipeableWillClose&&toValue===0){scheduleOnRN(onSwipeableWillClose,fromValue>0?SwipeDirection.LEFT:SwipeDirection.RIGHT);}})"};
      r4[12] = r3;
      r3 = {code: "(function pnpm_ReanimatedSwipeableTsx6(fromValue,toValue){let[onSwipeableOpen,scheduleOnRN,SwipeDirection,onSwipeableClose]=this.__closure;if(onSwipeableOpen&&toValue!==0){scheduleOnRN(onSwipeableOpen,toValue>0?SwipeDirection.RIGHT:SwipeDirection.LEFT);}if(onSwipeableClose&&toValue===0){scheduleOnRN(onSwipeableClose,fromValue>0?SwipeDirection.LEFT:SwipeDirection.RIGHT);}})"};
      r4[13] = r3;
      r3 = {code: "(function pnpm_ReanimatedSwipeableTsx7(isFinished){let[endFromState,pendingEndFromState,dispatchEndEvents,toValue]=this.__closure;if(isFinished&&endFromState!==null){pendingEndFromState.value=null;dispatchEndEvents(endFromState,toValue);}})"};
      r4[14] = r3;
      r3 = {code: "(function pnpm_ReanimatedSwipeableTsx8(toValue,velocityX=0,silent=false){let[ReduceMotion,animationOptions,rowState,rightWidth,leftWidth,interpolate,pendingEndFromState,appliedTranslation,withSpring,_worklet_5277877327831_init_data,dispatchEndEvents,showLeftProgress,showRightProgress,dispatchImmediateEvents,shouldEnableTap]=this.__closure;const translationSpringConfig={mass:2,damping:1000,stiffness:700,velocity:velocityX,overshootClamping:true,reduceMotion:ReduceMotion.System,...animationOptions};const isClosing=toValue===0;const moveToRight=isClosing?rowState.value<0:toValue>0;const usedWidth=isClosing?moveToRight?rightWidth.value:leftWidth.value:moveToRight?leftWidth.value:rightWidth.value;const progressSpringConfig={...translationSpringConfig,restDisplacementThreshold:0.01,restSpeedThreshold:0.01,velocity:velocityX&&interpolate(velocityX,[-usedWidth,usedWidth],[-1,1])};const frozenRowState=rowState.value;const endFromState=silent?pendingEndFromState.value:frozenRowState;pendingEndFromState.value=endFromState;appliedTranslation.value=withSpring(toValue,translationSpringConfig,function pnpm_ReanimatedSwipeableTsx7Factory([_worklet_5277877327831_init_data,endFromState,pendingEndFromState,dispatchEndEvents,toValue]){const pnpm_ReanimatedSwipeableTsx7=function(isFinished){if(isFinished&&endFromState!==null){pendingEndFromState.value=null;dispatchEndEvents(endFromState,toValue);}};pnpm_ReanimatedSwipeableTsx7.__closure=[endFromState,pendingEndFromState,dispatchEndEvents,toValue];pnpm_ReanimatedSwipeableTsx7.__workletHash=5277877327831;pnpm_ReanimatedSwipeableTsx7.__initData=_worklet_5277877327831_init_data;return pnpm_ReanimatedSwipeableTsx7;}([_worklet_5277877327831_init_data,endFromState,pendingEndFromState,dispatchEndEvents,toValue]));const progressTarget=toValue===0?0:1*Math.sign(toValue);showLeftProgress.value=withSpring(Math.max(progressTarget,0),progressSpringConfig);showRightProgress.value=withSpring(Math.max(-progressTarget,0),progressSpringConfig);if(!silent){dispatchImmediateEvents(frozenRowState,toValue);}rowState.value=Math.sign(toValue);shouldEnableTap.value=rowState.value!==0;})"};
      r4[15] = r3;
      r3 = {code: "(function pnpm_ReanimatedSwipeableTsx9(){let[measure,leftLayoutRef,leftWrapperLayoutRef,rightLayoutRef,leftWidth,rightWidth,rowWidth]=this.__closure;var _leftLayout$pageX,_leftWrapperLayout$pa,_rightLayout$pageX,_leftWrapperLayout$pa2;const leftLayout=measure(leftLayoutRef);const leftWrapperLayout=measure(leftWrapperLayoutRef);const rightLayout=measure(rightLayoutRef);leftWidth.value=((_leftLayout$pageX=leftLayout===null||leftLayout===void 0?void 0:leftLayout.pageX)!==null&&_leftLayout$pageX!==void 0?_leftLayout$pageX:0)-((_leftWrapperLayout$pa=leftWrapperLayout===null||leftWrapperLayout===void 0?void 0:leftWrapperLayout.pageX)!==null&&_leftWrapperLayout$pa!==void 0?_leftWrapperLayout$pa:0);rightWidth.value=rowWidth.value-((_rightLayout$pageX=rightLayout===null||rightLayout===void 0?void 0:rightLayout.pageX)!==null&&_rightLayout$pageX!==void 0?_rightLayout$pageX:rowWidth.value)+((_leftWrapperLayout$pa2=leftWrapperLayout===null||leftWrapperLayout===void 0?void 0:leftWrapperLayout.pageX)!==null&&_leftWrapperLayout$pa2!==void 0?_leftWrapperLayout$pa2:0);})"};
      r4[16] = r3;
      r3 = {code: "(function pnpm_ReanimatedSwipeableTsx10(){let[animateRow]=this.__closure;animateRow(0);})"};
      r4[17] = r3;
      r3 = {code: "(function close_Pnpm_ReanimatedSwipeableTsx11(){let[isWorkletRuntime,animateRow,scheduleOnUI,_worklet_5083608474645_init_data]=this.__closure;if(isWorkletRuntime()){animateRow(0);return;}scheduleOnUI(function close_Pnpm_ReanimatedSwipeableTsx11([_worklet_5083608474645_init_data,animateRow]){const pnpm_ReanimatedSwipeableTsx10=function(){animateRow(0);};pnpm_ReanimatedSwipeableTsx10.__closure=[animateRow];pnpm_ReanimatedSwipeableTsx10.__workletHash=5083608474645;pnpm_ReanimatedSwipeableTsx10.__initData=_worklet_5083608474645_init_data;return pnpm_ReanimatedSwipeableTsx10;}([_worklet_5083608474645_init_data,animateRow]));})"};
      r4[18] = r3;
      r3 = {code: "(function pnpm_ReanimatedSwipeableTsx12(){let[updateElementWidths,animateRow,leftWidth]=this.__closure;updateElementWidths();animateRow(leftWidth.value);})"};
      r4[19] = r3;
      r3 = {code: "(function openLeft_Pnpm_ReanimatedSwipeableTsx13(){let[isWorkletRuntime,updateElementWidths,animateRow,leftWidth,scheduleOnUI,_worklet_16079186854680_init_data]=this.__closure;if(isWorkletRuntime()){updateElementWidths();animateRow(leftWidth.value);return;}scheduleOnUI(function openLeft_Pnpm_ReanimatedSwipeableTsx13([_worklet_16079186854680_init_data,updateElementWidths,animateRow,leftWidth]){const pnpm_ReanimatedSwipeableTsx12=function(){updateElementWidths();animateRow(leftWidth.value);};pnpm_ReanimatedSwipeableTsx12.__closure=[updateElementWidths,animateRow,leftWidth];pnpm_ReanimatedSwipeableTsx12.__workletHash=16079186854680;pnpm_ReanimatedSwipeableTsx12.__initData=_worklet_16079186854680_init_data;return pnpm_ReanimatedSwipeableTsx12;}([_worklet_16079186854680_init_data,updateElementWidths,animateRow,leftWidth]));})"};
      r4[20] = r3;
      r3 = {code: "(function pnpm_ReanimatedSwipeableTsx14(){let[updateElementWidths,animateRow,rightWidth]=this.__closure;updateElementWidths();animateRow(-rightWidth.value);})"};
      r4[21] = r3;
      r3 = {code: "(function openRight_Pnpm_ReanimatedSwipeableTsx15(){let[isWorkletRuntime,updateElementWidths,animateRow,rightWidth,scheduleOnUI,_worklet_7359076028115_init_data]=this.__closure;if(isWorkletRuntime()){updateElementWidths();animateRow(-rightWidth.value);return;}scheduleOnUI(function openRight_Pnpm_ReanimatedSwipeableTsx15([_worklet_7359076028115_init_data,updateElementWidths,animateRow,rightWidth]){const pnpm_ReanimatedSwipeableTsx14=function(){updateElementWidths();animateRow(-rightWidth.value);};pnpm_ReanimatedSwipeableTsx14.__closure=[updateElementWidths,animateRow,rightWidth];pnpm_ReanimatedSwipeableTsx14.__workletHash=7359076028115;pnpm_ReanimatedSwipeableTsx14.__initData=_worklet_7359076028115_init_data;return pnpm_ReanimatedSwipeableTsx14;}([_worklet_7359076028115_init_data,updateElementWidths,animateRow,rightWidth]));})"};
      r4[22] = r3;
      r3 = {code: "(function reset_Pnpm_ReanimatedSwipeableTsx16(){let[userDrag,showLeftProgress,appliedTranslation,rowState,pendingEndFromState]=this.__closure;userDrag.value=0;showLeftProgress.value=0;appliedTranslation.value=0;rowState.value=0;pendingEndFromState.value=null;})"};
      r4[23] = r3;
      r3 = {code: "(function pnpm_ReanimatedSwipeableTsx17(){let[showLeftProgress]=this.__closure;return{pointerEvents:showLeftProgress.value===0?'none':'auto'};})"};
      r4[24] = r3;
      r3 = {code: "(function pnpm_ReanimatedSwipeableTsx18(){let[showRightProgress]=this.__closure;return{pointerEvents:showRightProgress.value===0?'none':'auto'};})"};
      r4[25] = r3;
      r3 = {code: "(function pnpm_ReanimatedSwipeableTsx19(event){let[rowState,leftWidth,rightWidth,animateRow,userDrag,leftThreshold,rightThreshold,DRAG_TOSS,friction]=this.__closure;var _leftThreshold,_rightThreshold;if(event.canceled){const restingValue=rowState.value===1?leftWidth.value:rowState.value===-1?-rightWidth.value:0;animateRow(restingValue,0,true);return;}const{velocityX:velocityX}=event;userDrag.value=event.translationX;const leftThresholdProp=(_leftThreshold=leftThreshold)!==null&&_leftThreshold!==void 0?_leftThreshold:leftWidth.value/2;const rightThresholdProp=(_rightThreshold=rightThreshold)!==null&&_rightThreshold!==void 0?_rightThreshold:rightWidth.value/2;const translationX=(userDrag.value+DRAG_TOSS*velocityX)/friction;let toValue=0;if(rowState.value===0){if(translationX>leftThresholdProp){toValue=leftWidth.value;}else if(translationX<-rightThresholdProp){toValue=-rightWidth.value;}}else if(rowState.value===1){if(translationX>-leftThresholdProp){toValue=leftWidth.value;}}else{if(translationX<rightThresholdProp){toValue=-rightWidth.value;}}animateRow(toValue,velocityX/friction);})"};
      r4[26] = r3;
      r3 = {code: "(function pnpm_ReanimatedSwipeableTsx20(){let[animateRow]=this.__closure;animateRow(0);})"};
      r4[27] = r3;
      r3 = {code: "(function pnpm_ReanimatedSwipeableTsx21(){let[dragStarted]=this.__closure;dragStarted.value=false;})"};
      r4[28] = r3;
      r3 = {code: "(function pnpm_ReanimatedSwipeableTsx22(event){let[userDrag,rowState,SwipeDirection,dragStarted,onSwipeableOpenStartDrag,scheduleOnRN,onSwipeableCloseStartDrag,updateAnimatedEvent]=this.__closure;userDrag.value=event.translationX;const direction=rowState.value===-1?SwipeDirection.RIGHT:rowState.value===1?SwipeDirection.LEFT:event.translationX>0?SwipeDirection.RIGHT:SwipeDirection.LEFT;if(!dragStarted.value){dragStarted.value=true;if(rowState.value===0&&onSwipeableOpenStartDrag){scheduleOnRN(onSwipeableOpenStartDrag,direction);}else if(onSwipeableCloseStartDrag){scheduleOnRN(onSwipeableCloseStartDrag,direction);}}updateAnimatedEvent();})"};
      r4[29] = r3;
      r3 = {code: "(function pnpm_ReanimatedSwipeableTsx23(){let[rowState,close]=this.__closure;if(rowState.value!==0){close();}})"};
      r4[30] = r3;
      r3 = {code: "(function pnpm_ReanimatedSwipeableTsx24(){let[appliedTranslation,rowState]=this.__closure;return{transform:[{translateX:appliedTranslation.value}],pointerEvents:rowState.value===0?'auto':'box-only'};})"};
      r4[31] = r3;
      r3 = make18353(r4);
      r5.default = r3;
      r6 = r9.StyleSheet;
      r5 = r6.create;
      r3 = {container: null, leftActions: null, rightActions: null};
      r7 = {overflow: "hidden"};
      r3.container = r7;
      r7 = {};
      r8 = r9.StyleSheet;
      r13 = r8.absoluteFill;
      r14 = r7;
      r8 = H.spread(r14, r13);
      r8 = r9.I18nManager;
      r11 = r8.isRTL;
      r10 = "row";
      r8 = r10;
      if (r11) {
        r8 = "row-reverse";
      }
      H.own(r7, "flexDirection", r8);
      r8 = "hidden";
      H.own(r7, "overflow", r8);
      r3.leftActions = r7;
      r7 = {};
      r11 = r9.StyleSheet;
      r13 = r11.absoluteFill;
      r14 = r7;
      r11 = H.spread(r14, r13);
      r9 = r9.I18nManager;
      r11 = r9.isRTL;
      r9 = "row-reverse";
      if (r11) {
        r9 = r10;
      }
      H.own(r7, "flexDirection", r9);
      H.own(r7, "overflow", r8);
      r3.rightActions = r7;
      r3 = Reflect.apply(r5, r6, [r3]);
      r4[32] = r3;
      return r1;
    }, env);
  }

  // F18353 · Swipeable
  function make18353(env) {
    return H.capture(function Swipeable(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, step;
      r6 = env;
      r7 = H.scope(env);
      r17 = arg1;
      r13 = r17.ref;
      r44 = r17.leftThreshold;
      r38 = r17.rightThreshold;
      r33 = r17.enabled;
      r7[0] = r33;
      r22 = r17.containerStyle;
      r23 = r17.childrenContainerStyle;
      r48 = r17.animationOptions;
      r26 = r17.overshootLeft;
      r24 = r17.overshootRight;
      r10 = r17.testID;
      r21 = r17.children;
      r34 = r17.enableTrackpadTwoFingerGesture;
      r2 = void 0;
      if (!(!(r34 === r2))) {
        r34 = r6[10];
      }
      r7[1] = r34;
      r36 = r17.dragOffsetFromLeft;
      if (!(!(r36 === r2))) {
        r36 = r6[9];
      }
      r7[2] = r36;
      r35 = r17.dragOffsetFromRight;
      if (!(!(r35 === r2))) {
        r35 = -10;
      }
      r7[3] = r35;
      r45 = r17.friction;
      if (!(!(r45 === r2))) {
        r45 = r6[7];
      }
      r40 = r17.overshootFriction;
      if (!(!(r40 === r2))) {
        r40 = r6[8];
      }
      r16 = r17.onSwipeableOpenStartDrag;
      r15 = r17.onSwipeableCloseStartDrag;
      r14 = r17.onSwipeableWillOpen;
      r12 = r17.onSwipeableWillClose;
      r11 = r17.onSwipeableOpen;
      r9 = r17.onSwipeableClose;
      r46 = r17.renderLeftActions;
      r7[4] = r46;
      r47 = r17.renderRightActions;
      r7[5] = r47;
      r27 = r17.simultaneousWith;
      r7[6] = r27;
      r28 = r17.requireToFail;
      r7[7] = r28;
      r37 = r17.block;
      r7[8] = r37;
      r29 = r17.hitSlop;
      r7[9] = r29;
      r69 = {};
      r1 = null;
      r67 = Object.setPrototypeOf({ref: 0, leftThreshold: 0, rightThreshold: 0, enabled: 0, containerStyle: 0, childrenContainerStyle: 0, animationOptions: 0, overshootLeft: 0, overshootRight: 0, testID: 0, children: 0, enableTrackpadTwoFingerGesture: 0, dragOffsetFromLeft: 0, dragOffsetFromRight: 0, friction: 0, overshootFriction: 0, onSwipeableOpenStartDrag: 0, onSwipeableCloseStartDrag: 0, onSwipeableWillOpen: 0, onSwipeableWillClose: 0, onSwipeableOpen: 0, onSwipeableClose: 0, renderLeftActions: 0, renderRightActions: 0, simultaneousWith: 0, requireToFail: 0, block: 0, hitSlop: 0}, r1);
      r68 = r17;
      r25 = H.spread(r69, r68, r67);
      r5 = H.scope(null);
      r5[0] = r2;
      r8 = r6[2];
      r17 = r8.useRef;
      r17 = Reflect.apply(r17, r2, [r16]);
      r5[0] = r17;
      r17.current = r16;
      r18 = r8.useCallback;
      r17 = [];
      r5 = make29088(r5);
      r5 = Reflect.apply(r18, r2, [r5, r17]);
      r41 = void 0;
      if (r16) {
        r41 = r5;
      }
      r5 = H.scope(null);
      r16 = r8.useRef;
      r16 = Reflect.apply(r16, r2, [r15]);
      r5[0] = r16;
      r16.current = r15;
      r17 = r8.useCallback;
      r16 = [];
      r5 = make29088(r5);
      r5 = Reflect.apply(r17, r2, [r5, r16]);
      r42 = void 0;
      if (r15) {
        r42 = r5;
      }
      r5 = H.scope(null);
      r15 = r8.useRef;
      r15 = Reflect.apply(r15, r2, [r14]);
      r5[0] = r15;
      r15.current = r14;
      r16 = r8.useCallback;
      r15 = [];
      r5 = make29088(r5);
      r5 = Reflect.apply(r16, r2, [r5, r15]);
      r32 = void 0;
      if (r14) {
        r32 = r5;
      }
      r5 = H.scope(null);
      r14 = r8.useRef;
      r14 = Reflect.apply(r14, r2, [r12]);
      r5[0] = r14;
      r14.current = r12;
      r15 = r8.useCallback;
      r14 = [];
      r5 = make29088(r5);
      r5 = Reflect.apply(r15, r2, [r5, r14]);
      r50 = void 0;
      if (r12) {
        r50 = r5;
      }
      r5 = H.scope(null);
      r12 = r8.useRef;
      r12 = Reflect.apply(r12, r2, [r11]);
      r5[0] = r12;
      r12.current = r11;
      r14 = r8.useCallback;
      r12 = [];
      r5 = make29088(r5);
      r5 = Reflect.apply(r14, r2, [r5, r12]);
      r30 = void 0;
      if (r11) {
        r30 = r5;
      }
      r5 = H.scope(null);
      r11 = r8.useRef;
      r11 = Reflect.apply(r11, r2, [r9]);
      r5[0] = r11;
      r11.current = r9;
      r12 = r8.useCallback;
      r11 = [];
      r5 = make29088(r5);
      r5 = Reflect.apply(r12, r2, [r5, r11]);
      r49 = void 0;
      if (r9) {
        r49 = r5;
      }
      r18 = r6[4];
      r5 = r18.useSharedValue;
      r4 = false;
      r12 = Reflect.apply(r5, r2, [r4]);
      r7[10] = r12;
      r5 = r18.useSharedValue;
      r0 = 0;
      r5 = Reflect.apply(r5, r2, [r0]);
      r7[11] = r5;
      r9 = r18.useSharedValue;
      r39 = Reflect.apply(r9, r2, [r0]);
      r7[12] = r39;
      r9 = r18.useSharedValue;
      r9 = Reflect.apply(r9, r2, [r0]);
      r7[13] = r9;
      r11 = r18.useSharedValue;
      r19 = Reflect.apply(r11, r2, [r0]);
      r7[14] = r19;
      r11 = r18.useSharedValue;
      r43 = Reflect.apply(r11, r2, [r0]);
      r7[15] = r43;
      r11 = r18.useSharedValue;
      r31 = Reflect.apply(r11, r2, [r0]);
      r7[16] = r31;
      r11 = r18.useSharedValue;
      r14 = Reflect.apply(r11, r2, [r0]);
      r7[17] = r14;
      r11 = r18.useSharedValue;
      r17 = Reflect.apply(r11, r2, [r0]);
      r7[18] = r17;
      r11 = r18.useSharedValue;
      r20 = Reflect.apply(r11, r2, [r1]);
      r7[19] = r20;
      r16 = r8.useCallback;
      r15 = r6[11];
      r11 = [];
      r11[0] = r15;
      r11[1] = r26;
      r11[2] = r43;
      r11[3] = r24;
      r11[4] = r31;
      r11[5] = r5;
      r11[6] = r39;
      r11[7] = r45;
      r11[8] = r9;
      r15 = r18.interpolate;
      r11[9] = r15;
      r11[10] = r40;
      r11[11] = r14;
      r11[12] = r17;
      r15 = H.scope(null);
      r15[0] = r2;
      r15[1] = r2;
      r15[2] = r2;
      r15[3] = r2;
      r15[4] = r2;
      r15[5] = r2;
      r15[6] = r2;
      r15[7] = r2;
      r15[8] = r2;
      r15[9] = r2;
      r15[10] = r2;
      r15[11] = r2;
      r64 = r11;
      r51 = H.begin(r64);
      r11 = r64;
      step = H.next(r51); if (step) { r52 = step.value; } else { r51 = r52 = void 0; };
      r11 = r51;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r52;
      }
      r63 = void 0;
      if (!(r1)) {
        r52 = r64;
        step = H.next(r51); if (step) { r52 = step.value; } else { r51 = r52 = void 0; };
        r53 = r51;
        r3 = r53 === r2;
        r63 = void 0;
        r1 = r3;
        if (!(r3)) {
          r63 = r52;
          r1 = r3;
        }
      }
      r15[0] = r63;
      r62 = void 0;
      if (!(r1)) {
        r52 = r64;
        step = H.next(r51); if (step) { r52 = step.value; } else { r51 = r52 = void 0; };
        r53 = r51;
        r3 = r53 === r2;
        r62 = void 0;
        r1 = r3;
        if (!(r3)) {
          r62 = r52;
          r1 = r3;
        }
      }
      r15[1] = r62;
      r61 = void 0;
      if (!(r1)) {
        r52 = r64;
        step = H.next(r51); if (step) { r52 = step.value; } else { r51 = r52 = void 0; };
        r53 = r51;
        r3 = r53 === r2;
        r61 = void 0;
        r1 = r3;
        if (!(r3)) {
          r61 = r52;
          r1 = r3;
        }
      }
      r15[2] = r61;
      r60 = void 0;
      if (!(r1)) {
        r52 = r64;
        step = H.next(r51); if (step) { r52 = step.value; } else { r51 = r52 = void 0; };
        r53 = r51;
        r3 = r53 === r2;
        r60 = void 0;
        r1 = r3;
        if (!(r3)) {
          r60 = r52;
          r1 = r3;
        }
      }
      r15[3] = r60;
      r59 = void 0;
      if (!(r1)) {
        r52 = r64;
        step = H.next(r51); if (step) { r52 = step.value; } else { r51 = r52 = void 0; };
        r53 = r51;
        r3 = r53 === r2;
        r59 = void 0;
        r1 = r3;
        if (!(r3)) {
          r59 = r52;
          r1 = r3;
        }
      }
      r15[4] = r59;
      r58 = void 0;
      if (!(r1)) {
        r52 = r64;
        step = H.next(r51); if (step) { r52 = step.value; } else { r51 = r52 = void 0; };
        r53 = r51;
        r3 = r53 === r2;
        r58 = void 0;
        r1 = r3;
        if (!(r3)) {
          r58 = r52;
          r1 = r3;
        }
      }
      r15[5] = r58;
      r57 = void 0;
      if (!(r1)) {
        r52 = r64;
        step = H.next(r51); if (step) { r52 = step.value; } else { r51 = r52 = void 0; };
        r53 = r51;
        r3 = r53 === r2;
        r57 = void 0;
        r1 = r3;
        if (!(r3)) {
          r57 = r52;
          r1 = r3;
        }
      }
      r15[6] = r57;
      r56 = void 0;
      if (!(r1)) {
        r52 = r64;
        step = H.next(r51); if (step) { r52 = step.value; } else { r51 = r52 = void 0; };
        r53 = r51;
        r3 = r53 === r2;
        r56 = void 0;
        r1 = r3;
        if (!(r3)) {
          r56 = r52;
          r1 = r3;
        }
      }
      r15[7] = r56;
      r55 = void 0;
      if (!(r1)) {
        r52 = r64;
        step = H.next(r51); if (step) { r52 = step.value; } else { r51 = r52 = void 0; };
        r53 = r51;
        r3 = r53 === r2;
        r55 = void 0;
        r1 = r3;
        if (!(r3)) {
          r55 = r52;
          r1 = r3;
        }
      }
      r15[8] = r55;
      r54 = void 0;
      if (!(r1)) {
        r52 = r64;
        step = H.next(r51); if (step) { r52 = step.value; } else { r51 = r52 = void 0; };
        r53 = r51;
        r3 = r53 === r2;
        r54 = void 0;
        r1 = r3;
        if (!(r3)) {
          r54 = r52;
          r1 = r3;
        }
      }
      r15[9] = r54;
      r53 = void 0;
      if (!(r1)) {
        r52 = r64;
        step = H.next(r51); if (step) { r52 = step.value; } else { r51 = r52 = void 0; };
        r65 = r51;
        r3 = r65 === r2;
        r53 = void 0;
        r1 = r3;
        if (!(r3)) {
          r53 = r52;
          r1 = r3;
        }
      }
      r15[10] = r53;
      r52 = void 0;
      if (!(r1)) {
        step = H.next(r51); if (step) { r64 = step.value; } else { r51 = r64 = void 0; };
        r65 = r51;
        r3 = r65 === r2;
        r52 = void 0;
        r1 = r3;
        if (!(r3)) {
          r52 = r64;
          r1 = r3;
        }
      }
      r15[11] = r52;
      if (!(r1)) {
        H.close(r51, false);
      }
      r15 = make35123(r15);
      r51 = [];
      r51[0] = r63;
      r51[1] = r62;
      r51[2] = r61;
      r51[3] = r60;
      r51[4] = r59;
      r51[5] = r58;
      r51[6] = r57;
      r51[7] = r56;
      r51[8] = r55;
      r51[9] = r54;
      r51[10] = r53;
      r51[11] = r52;
      r15.__closure = r51;
      r0 = 14965618424066.0;
      r15.__workletHash = r0;
      r15.__initData = r11;
      r11 = [];
      r11[0] = r9;
      r11[1] = r45;
      r11[2] = r43;
      r11[3] = r40;
      r11[4] = r31;
      r11[5] = r5;
      r11[6] = r14;
      r11[7] = r17;
      r11[8] = r39;
      r11[9] = r26;
      r11[10] = r24;
      r40 = Reflect.apply(r16, r2, [r15, r11]);
      r26 = r8.useCallback;
      r15 = r6[12];
      r11 = [];
      r11[0] = r15;
      r11[1] = r32;
      r16 = r6[0];
      r15 = r6[1];
      r24 = r15[5];
      r24 = Reflect.apply(r16, r2, [r24]);
      r24 = r24.scheduleOnRN;
      r11[2] = r24;
      r24 = r15[6];
      r24 = Reflect.apply(r16, r2, [r24]);
      r24 = r24.SwipeDirection;
      r11[3] = r24;
      r11[4] = r50;
      r24 = H.scope(null);
      r24[0] = r2;
      r24[1] = r2;
      r24[2] = r2;
      r24[3] = r2;
      r56 = r11;
      r51 = H.begin(r56);
      r11 = r56;
      step = H.next(r51); if (step) { r52 = step.value; } else { r51 = r52 = void 0; };
      r11 = r51;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r52;
      }
      r55 = void 0;
      if (!(r1)) {
        r52 = r56;
        step = H.next(r51); if (step) { r52 = step.value; } else { r51 = r52 = void 0; };
        r53 = r51;
        r3 = r53 === r2;
        r55 = void 0;
        r1 = r3;
        if (!(r3)) {
          r55 = r52;
          r1 = r3;
        }
      }
      r24[0] = r55;
      r54 = void 0;
      if (!(r1)) {
        r52 = r56;
        step = H.next(r51); if (step) { r52 = step.value; } else { r51 = r52 = void 0; };
        r53 = r51;
        r3 = r53 === r2;
        r54 = void 0;
        r1 = r3;
        if (!(r3)) {
          r54 = r52;
          r1 = r3;
        }
      }
      r24[1] = r54;
      r53 = void 0;
      if (!(r1)) {
        r52 = r56;
        step = H.next(r51); if (step) { r52 = step.value; } else { r51 = r52 = void 0; };
        r57 = r51;
        r3 = r57 === r2;
        r53 = void 0;
        r1 = r3;
        if (!(r3)) {
          r53 = r52;
          r1 = r3;
        }
      }
      r24[2] = r53;
      r52 = void 0;
      if (!(r1)) {
        step = H.next(r51); if (step) { r56 = step.value; } else { r51 = r56 = void 0; };
        r57 = r51;
        r3 = r57 === r2;
        r52 = void 0;
        r1 = r3;
        if (!(r3)) {
          r52 = r56;
          r1 = r3;
        }
      }
      r24[3] = r52;
      if (!(r1)) {
        H.close(r51, false);
      }
      r24 = make35124(r24);
      r51 = [];
      r51[0] = r55;
      r51[1] = r54;
      r51[2] = r53;
      r51[3] = r52;
      r24.__closure = r51;
      r0 = 2282054426384.0;
      r24.__workletHash = r0;
      r24.__initData = r11;
      r11 = [];
      r11[0] = r50;
      r11[1] = r32;
      r32 = Reflect.apply(r26, r2, [r24, r11]);
      r26 = r8.useCallback;
      r24 = r6[13];
      r11 = [];
      r11[0] = r24;
      r11[1] = r30;
      r24 = r15[5];
      r24 = Reflect.apply(r16, r2, [r24]);
      r24 = r24.scheduleOnRN;
      r11[2] = r24;
      r24 = r15[6];
      r24 = Reflect.apply(r16, r2, [r24]);
      r24 = r24.SwipeDirection;
      r11[3] = r24;
      r11[4] = r49;
      r24 = H.scope(null);
      r24[0] = r2;
      r24[1] = r2;
      r24[2] = r2;
      r24[3] = r2;
      r55 = r11;
      r50 = H.begin(r55);
      r11 = r55;
      step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
      r11 = r50;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r51;
      }
      r54 = void 0;
      if (!(r1)) {
        r51 = r55;
        step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
        r52 = r50;
        r3 = r52 === r2;
        r54 = void 0;
        r1 = r3;
        if (!(r3)) {
          r54 = r51;
          r1 = r3;
        }
      }
      r24[0] = r54;
      r53 = void 0;
      if (!(r1)) {
        r51 = r55;
        step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
        r52 = r50;
        r3 = r52 === r2;
        r53 = void 0;
        r1 = r3;
        if (!(r3)) {
          r53 = r51;
          r1 = r3;
        }
      }
      r24[1] = r53;
      r52 = void 0;
      if (!(r1)) {
        r51 = r55;
        step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
        r56 = r50;
        r3 = r56 === r2;
        r52 = void 0;
        r1 = r3;
        if (!(r3)) {
          r52 = r51;
          r1 = r3;
        }
      }
      r24[2] = r52;
      r51 = void 0;
      if (!(r1)) {
        step = H.next(r50); if (step) { r55 = step.value; } else { r50 = r55 = void 0; };
        r56 = r50;
        r3 = r56 === r2;
        r51 = void 0;
        r1 = r3;
        if (!(r3)) {
          r51 = r55;
          r1 = r3;
        }
      }
      r24[3] = r51;
      if (!(r1)) {
        H.close(r50, false);
      }
      r24 = make35125(r24);
      r50 = [];
      r50[0] = r54;
      r50[1] = r53;
      r50[2] = r52;
      r50[3] = r51;
      r24.__closure = r50;
      r0 = 737299026611.0;
      r24.__workletHash = r0;
      r24.__initData = r11;
      r11 = [];
      r11[0] = r49;
      r11[1] = r30;
      r30 = Reflect.apply(r26, r2, [r24, r11]);
      r26 = r8.useCallback;
      r24 = r6[15];
      r11 = [];
      r11[0] = r24;
      r24 = r18.ReduceMotion;
      r11[1] = r24;
      r11[2] = r48;
      r11[3] = r5;
      r11[4] = r31;
      r11[5] = r43;
      r24 = r18.interpolate;
      r11[6] = r24;
      r11[7] = r20;
      r11[8] = r9;
      r24 = r18.withSpring;
      r11[9] = r24;
      r24 = r6[14];
      r11[10] = r24;
      r11[11] = r30;
      r11[12] = r14;
      r11[13] = r17;
      r11[14] = r32;
      r11[15] = r12;
      r24 = H.scope(null);
      r24[0] = r2;
      r24[1] = r2;
      r24[2] = r2;
      r24[3] = r2;
      r24[4] = r2;
      r24[5] = r2;
      r24[6] = r2;
      r24[7] = r2;
      r24[8] = r2;
      r24[9] = r2;
      r24[10] = r2;
      r24[11] = r2;
      r24[12] = r2;
      r24[13] = r2;
      r24[14] = r2;
      r65 = r11;
      r49 = H.begin(r65);
      r11 = r65;
      step = H.next(r49); if (step) { r50 = step.value; } else { r49 = r50 = void 0; };
      r11 = r49;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r50;
      }
      r64 = void 0;
      if (!(r1)) {
        r50 = r65;
        step = H.next(r49); if (step) { r50 = step.value; } else { r49 = r50 = void 0; };
        r51 = r49;
        r3 = r51 === r2;
        r64 = void 0;
        r1 = r3;
        if (!(r3)) {
          r64 = r50;
          r1 = r3;
        }
      }
      r24[0] = r64;
      r63 = void 0;
      if (!(r1)) {
        r50 = r65;
        step = H.next(r49); if (step) { r50 = step.value; } else { r49 = r50 = void 0; };
        r51 = r49;
        r3 = r51 === r2;
        r63 = void 0;
        r1 = r3;
        if (!(r3)) {
          r63 = r50;
          r1 = r3;
        }
      }
      r24[1] = r63;
      r62 = void 0;
      if (!(r1)) {
        r50 = r65;
        step = H.next(r49); if (step) { r50 = step.value; } else { r49 = r50 = void 0; };
        r51 = r49;
        r3 = r51 === r2;
        r62 = void 0;
        r1 = r3;
        if (!(r3)) {
          r62 = r50;
          r1 = r3;
        }
      }
      r24[2] = r62;
      r61 = void 0;
      if (!(r1)) {
        r50 = r65;
        step = H.next(r49); if (step) { r50 = step.value; } else { r49 = r50 = void 0; };
        r51 = r49;
        r3 = r51 === r2;
        r61 = void 0;
        r1 = r3;
        if (!(r3)) {
          r61 = r50;
          r1 = r3;
        }
      }
      r24[3] = r61;
      r60 = void 0;
      if (!(r1)) {
        r50 = r65;
        step = H.next(r49); if (step) { r50 = step.value; } else { r49 = r50 = void 0; };
        r51 = r49;
        r3 = r51 === r2;
        r60 = void 0;
        r1 = r3;
        if (!(r3)) {
          r60 = r50;
          r1 = r3;
        }
      }
      r24[4] = r60;
      r59 = void 0;
      if (!(r1)) {
        r50 = r65;
        step = H.next(r49); if (step) { r50 = step.value; } else { r49 = r50 = void 0; };
        r51 = r49;
        r3 = r51 === r2;
        r59 = void 0;
        r1 = r3;
        if (!(r3)) {
          r59 = r50;
          r1 = r3;
        }
      }
      r24[5] = r59;
      r58 = void 0;
      if (!(r1)) {
        r50 = r65;
        step = H.next(r49); if (step) { r50 = step.value; } else { r49 = r50 = void 0; };
        r51 = r49;
        r3 = r51 === r2;
        r58 = void 0;
        r1 = r3;
        if (!(r3)) {
          r58 = r50;
          r1 = r3;
        }
      }
      r24[6] = r58;
      r57 = void 0;
      if (!(r1)) {
        r50 = r65;
        step = H.next(r49); if (step) { r50 = step.value; } else { r49 = r50 = void 0; };
        r51 = r49;
        r3 = r51 === r2;
        r57 = void 0;
        r1 = r3;
        if (!(r3)) {
          r57 = r50;
          r1 = r3;
        }
      }
      r24[7] = r57;
      r56 = void 0;
      if (!(r1)) {
        r50 = r65;
        step = H.next(r49); if (step) { r50 = step.value; } else { r49 = r50 = void 0; };
        r51 = r49;
        r3 = r51 === r2;
        r56 = void 0;
        r1 = r3;
        if (!(r3)) {
          r56 = r50;
          r1 = r3;
        }
      }
      r24[8] = r56;
      r55 = void 0;
      if (!(r1)) {
        r50 = r65;
        step = H.next(r49); if (step) { r50 = step.value; } else { r49 = r50 = void 0; };
        r51 = r49;
        r3 = r51 === r2;
        r55 = void 0;
        r1 = r3;
        if (!(r3)) {
          r55 = r50;
          r1 = r3;
        }
      }
      r24[9] = r55;
      r54 = void 0;
      if (!(r1)) {
        r50 = r65;
        step = H.next(r49); if (step) { r50 = step.value; } else { r49 = r50 = void 0; };
        r51 = r49;
        r3 = r51 === r2;
        r54 = void 0;
        r1 = r3;
        if (!(r3)) {
          r54 = r50;
          r1 = r3;
        }
      }
      r24[10] = r54;
      r53 = void 0;
      if (!(r1)) {
        r50 = r65;
        step = H.next(r49); if (step) { r50 = step.value; } else { r49 = r50 = void 0; };
        r51 = r49;
        r3 = r51 === r2;
        r53 = void 0;
        r1 = r3;
        if (!(r3)) {
          r53 = r50;
          r1 = r3;
        }
      }
      r24[11] = r53;
      r52 = void 0;
      if (!(r1)) {
        r50 = r65;
        step = H.next(r49); if (step) { r50 = step.value; } else { r49 = r50 = void 0; };
        r51 = r49;
        r3 = r51 === r2;
        r52 = void 0;
        r1 = r3;
        if (!(r3)) {
          r52 = r50;
          r1 = r3;
        }
      }
      r24[12] = r52;
      r51 = void 0;
      if (!(r1)) {
        r50 = r65;
        step = H.next(r49); if (step) { r50 = step.value; } else { r49 = r50 = void 0; };
        r66 = r49;
        r3 = r66 === r2;
        r51 = void 0;
        r1 = r3;
        if (!(r3)) {
          r51 = r50;
          r1 = r3;
        }
      }
      r24[13] = r51;
      r50 = void 0;
      if (!(r1)) {
        step = H.next(r49); if (step) { r65 = step.value; } else { r49 = r65 = void 0; };
        r66 = r49;
        r3 = r66 === r2;
        r50 = void 0;
        r1 = r3;
        if (!(r3)) {
          r50 = r65;
          r1 = r3;
        }
      }
      r24[14] = r50;
      if (!(r1)) {
        H.close(r49, false);
      }
      r24 = make35126(r24);
      r49 = [];
      r49[0] = r64;
      r49[1] = r63;
      r49[2] = r62;
      r49[3] = r61;
      r49[4] = r60;
      r49[5] = r59;
      r49[6] = r58;
      r49[7] = r57;
      r49[8] = r56;
      r49[9] = r55;
      r49[10] = r54;
      r49[11] = r53;
      r49[12] = r52;
      r49[13] = r51;
      r49[14] = r50;
      r24.__closure = r49;
      r0 = 5530040996835.0;
      r24.__workletHash = r0;
      r24.__initData = r11;
      r11 = [];
      r11[0] = r5;
      r11[1] = r48;
      r11[2] = r9;
      r11[3] = r14;
      r11[4] = r43;
      r11[5] = r17;
      r11[6] = r31;
      r11[7] = r32;
      r11[8] = r30;
      r11[9] = r20;
      r32 = Reflect.apply(r26, r2, [r24, r11]);
      r7[20] = r32;
      r11 = r18.useAnimatedRef;
      r49 = Reflect.apply(r11, r2, []);
      r7[21] = r49;
      r11 = r18.useAnimatedRef;
      r48 = Reflect.apply(r11, r2, []);
      r7[22] = r48;
      r11 = r18.useAnimatedRef;
      r30 = Reflect.apply(r11, r2, []);
      r7[23] = r30;
      r26 = r8.useCallback;
      r24 = r6[16];
      r11 = [];
      r11[0] = r24;
      r24 = r18.measure;
      r11[1] = r24;
      r11[2] = r49;
      r11[3] = r48;
      r11[4] = r30;
      r11[5] = r43;
      r11[6] = r31;
      r11[7] = r19;
      r24 = H.scope(null);
      r24[0] = r2;
      r24[1] = r2;
      r24[2] = r2;
      r24[3] = r2;
      r24[4] = r2;
      r24[5] = r2;
      r24[6] = r2;
      r58 = r11;
      r50 = H.begin(r58);
      r11 = r58;
      step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
      r11 = r50;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r51;
      }
      r57 = void 0;
      if (!(r1)) {
        r51 = r58;
        step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
        r52 = r50;
        r3 = r52 === r2;
        r57 = void 0;
        r1 = r3;
        if (!(r3)) {
          r57 = r51;
          r1 = r3;
        }
      }
      r24[0] = r57;
      r56 = void 0;
      if (!(r1)) {
        r51 = r58;
        step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
        r52 = r50;
        r3 = r52 === r2;
        r56 = void 0;
        r1 = r3;
        if (!(r3)) {
          r56 = r51;
          r1 = r3;
        }
      }
      r24[1] = r56;
      r55 = void 0;
      if (!(r1)) {
        r51 = r58;
        step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
        r52 = r50;
        r3 = r52 === r2;
        r55 = void 0;
        r1 = r3;
        if (!(r3)) {
          r55 = r51;
          r1 = r3;
        }
      }
      r24[2] = r55;
      r54 = void 0;
      if (!(r1)) {
        r51 = r58;
        step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
        r52 = r50;
        r3 = r52 === r2;
        r54 = void 0;
        r1 = r3;
        if (!(r3)) {
          r54 = r51;
          r1 = r3;
        }
      }
      r24[3] = r54;
      r53 = void 0;
      if (!(r1)) {
        r51 = r58;
        step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
        r52 = r50;
        r3 = r52 === r2;
        r53 = void 0;
        r1 = r3;
        if (!(r3)) {
          r53 = r51;
          r1 = r3;
        }
      }
      r24[4] = r53;
      r52 = void 0;
      if (!(r1)) {
        r51 = r58;
        step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
        r59 = r50;
        r3 = r59 === r2;
        r52 = void 0;
        r1 = r3;
        if (!(r3)) {
          r52 = r51;
          r1 = r3;
        }
      }
      r24[5] = r52;
      r51 = void 0;
      if (!(r1)) {
        step = H.next(r50); if (step) { r58 = step.value; } else { r50 = r58 = void 0; };
        r59 = r50;
        r3 = r59 === r2;
        r51 = void 0;
        r1 = r3;
        if (!(r3)) {
          r51 = r58;
          r1 = r3;
        }
      }
      r24[6] = r51;
      if (!(r1)) {
        H.close(r50, false);
      }
      r24 = make35127(r24);
      r50 = [];
      r50[0] = r57;
      r50[1] = r56;
      r50[2] = r55;
      r50[3] = r54;
      r50[4] = r53;
      r50[5] = r52;
      r50[6] = r51;
      r24.__closure = r50;
      r0 = 14256505017394.0;
      r24.__workletHash = r0;
      r24.__initData = r11;
      r11 = [];
      r11[0] = r49;
      r11[1] = r48;
      r11[2] = r30;
      r11[3] = r43;
      r11[4] = r31;
      r11[5] = r19;
      r11 = Reflect.apply(r26, r2, [r24, r11]);
      r7[24] = r11;
      r26 = r8.useMemo;
      r24 = [];
      r24[0] = r32;
      r24[1] = r11;
      r24[2] = r43;
      r24[3] = r31;
      r24[4] = r39;
      r24[5] = r14;
      r24[6] = r9;
      r24[7] = r5;
      r24[8] = r20;
      r20 = make29089(r7);
      r24 = Reflect.apply(r26, r2, [r20, r24]);
      r7[25] = r24;
      r26 = r8.useCallback;
      r20 = [];
      r20[0] = r19;
      r19 = make29090(r7);
      r20 = Reflect.apply(r26, r2, [r19, r20]);
      r26 = r18.useAnimatedStyle;
      r19 = r6[24];
      r50 = [];
      r50[0] = r19;
      r50[1] = r14;
      r19 = H.scope(null);
      r19[0] = r2;
      r53 = r50;
      r51 = H.begin(r53);
      r50 = r53;
      step = H.next(r51); if (step) { r52 = step.value; } else { r51 = r52 = void 0; };
      r50 = r51;
      r1 = r50 === r2;
      r50 = void 0;
      if (!(r1)) {
        r50 = r52;
      }
      r52 = void 0;
      if (!(r1)) {
        step = H.next(r51); if (step) { r53 = step.value; } else { r51 = r53 = void 0; };
        r54 = r51;
        r3 = r54 === r2;
        r52 = void 0;
        r1 = r3;
        if (!(r3)) {
          r52 = r53;
          r1 = r3;
        }
      }
      r19[0] = r52;
      if (!(r1)) {
        H.close(r51, false);
      }
      r19 = make35128(r19);
      r51 = [];
      r51[0] = r52;
      r19.__closure = r51;
      r0 = 5194842054553.0;
      r19.__workletHash = r0;
      r19.__initData = r50;
      r50 = Reflect.apply(r26, r2, [r19]);
      r7[26] = r50;
      r26 = r8.useCallback;
      r19 = [];
      r19[0] = r9;
      r19[1] = r50;
      r19[2] = r49;
      r19[3] = r48;
      r19[4] = r46;
      r19[5] = r14;
      r19[6] = r24;
      r14 = make29091(r7);
      r14 = Reflect.apply(r26, r2, [r14, r19]);
      r26 = r18.useAnimatedStyle;
      r19 = r6[25];
      r46 = [];
      r46[0] = r19;
      r46[1] = r17;
      r19 = H.scope(null);
      r19[0] = r2;
      r50 = r46;
      r48 = H.begin(r50);
      r46 = r50;
      step = H.next(r48); if (step) { r49 = step.value; } else { r48 = r49 = void 0; };
      r46 = r48;
      r1 = r46 === r2;
      r46 = void 0;
      if (!(r1)) {
        r46 = r49;
      }
      r49 = void 0;
      if (!(r1)) {
        step = H.next(r48); if (step) { r50 = step.value; } else { r48 = r50 = void 0; };
        r51 = r48;
        r3 = r51 === r2;
        r49 = void 0;
        r1 = r3;
        if (!(r3)) {
          r49 = r50;
          r1 = r3;
        }
      }
      r19[0] = r49;
      if (!(r1)) {
        H.close(r48, false);
      }
      r19 = make35129(r19);
      r48 = [];
      r48[0] = r49;
      r19.__closure = r48;
      r0 = 585347980470.0;
      r19.__workletHash = r0;
      r19.__initData = r46;
      r46 = Reflect.apply(r26, r2, [r19]);
      r7[27] = r46;
      r26 = r8.useCallback;
      r19 = [];
      r19[0] = r9;
      r19[1] = r47;
      r19[2] = r46;
      r19[3] = r30;
      r19[4] = r17;
      r19[5] = r24;
      r17 = make29092(r7);
      r17 = Reflect.apply(r26, r2, [r17, r19]);
      r30 = r8.useCallback;
      r26 = r6[26];
      r19 = [];
      r19[0] = r26;
      r19[1] = r5;
      r19[2] = r43;
      r19[3] = r31;
      r19[4] = r32;
      r19[5] = r39;
      r19[6] = r44;
      r19[7] = r38;
      r1 = r6[6];
      r19[8] = r1;
      r19[9] = r45;
      r26 = H.scope(null);
      r26[0] = r2;
      r26[1] = r2;
      r26[2] = r2;
      r26[3] = r2;
      r26[4] = r2;
      r26[5] = r2;
      r26[6] = r2;
      r26[7] = r2;
      r26[8] = r2;
      r56 = r19;
      r46 = H.begin(r56);
      r19 = r56;
      step = H.next(r46); if (step) { r47 = step.value; } else { r46 = r47 = void 0; };
      r19 = r46;
      r1 = r19 === r2;
      r19 = void 0;
      if (!(r1)) {
        r19 = r47;
      }
      r55 = void 0;
      if (!(r1)) {
        r47 = r56;
        step = H.next(r46); if (step) { r47 = step.value; } else { r46 = r47 = void 0; };
        r48 = r46;
        r3 = r48 === r2;
        r55 = void 0;
        r1 = r3;
        if (!(r3)) {
          r55 = r47;
          r1 = r3;
        }
      }
      r26[0] = r55;
      r54 = void 0;
      if (!(r1)) {
        r47 = r56;
        step = H.next(r46); if (step) { r47 = step.value; } else { r46 = r47 = void 0; };
        r48 = r46;
        r3 = r48 === r2;
        r54 = void 0;
        r1 = r3;
        if (!(r3)) {
          r54 = r47;
          r1 = r3;
        }
      }
      r26[1] = r54;
      r53 = void 0;
      if (!(r1)) {
        r47 = r56;
        step = H.next(r46); if (step) { r47 = step.value; } else { r46 = r47 = void 0; };
        r48 = r46;
        r3 = r48 === r2;
        r53 = void 0;
        r1 = r3;
        if (!(r3)) {
          r53 = r47;
          r1 = r3;
        }
      }
      r26[2] = r53;
      r52 = void 0;
      if (!(r1)) {
        r47 = r56;
        step = H.next(r46); if (step) { r47 = step.value; } else { r46 = r47 = void 0; };
        r48 = r46;
        r3 = r48 === r2;
        r52 = void 0;
        r1 = r3;
        if (!(r3)) {
          r52 = r47;
          r1 = r3;
        }
      }
      r26[3] = r52;
      r51 = void 0;
      if (!(r1)) {
        r47 = r56;
        step = H.next(r46); if (step) { r47 = step.value; } else { r46 = r47 = void 0; };
        r48 = r46;
        r3 = r48 === r2;
        r51 = void 0;
        r1 = r3;
        if (!(r3)) {
          r51 = r47;
          r1 = r3;
        }
      }
      r26[4] = r51;
      r50 = void 0;
      if (!(r1)) {
        r47 = r56;
        step = H.next(r46); if (step) { r47 = step.value; } else { r46 = r47 = void 0; };
        r48 = r46;
        r3 = r48 === r2;
        r50 = void 0;
        r1 = r3;
        if (!(r3)) {
          r50 = r47;
          r1 = r3;
        }
      }
      r26[5] = r50;
      r49 = void 0;
      if (!(r1)) {
        r47 = r56;
        step = H.next(r46); if (step) { r47 = step.value; } else { r46 = r47 = void 0; };
        r48 = r46;
        r3 = r48 === r2;
        r49 = void 0;
        r1 = r3;
        if (!(r3)) {
          r49 = r47;
          r1 = r3;
        }
      }
      r26[6] = r49;
      r48 = void 0;
      if (!(r1)) {
        r47 = r56;
        step = H.next(r46); if (step) { r47 = step.value; } else { r46 = r47 = void 0; };
        r57 = r46;
        r3 = r57 === r2;
        r48 = void 0;
        r1 = r3;
        if (!(r3)) {
          r48 = r47;
          r1 = r3;
        }
      }
      r26[7] = r48;
      r47 = void 0;
      if (!(r1)) {
        step = H.next(r46); if (step) { r56 = step.value; } else { r46 = r56 = void 0; };
        r57 = r46;
        r3 = r57 === r2;
        r47 = void 0;
        r1 = r3;
        if (!(r3)) {
          r47 = r56;
          r1 = r3;
        }
      }
      r26[8] = r47;
      if (!(r1)) {
        H.close(r46, false);
      }
      r26 = make35130(r26);
      r46 = [];
      r46[0] = r55;
      r46[1] = r54;
      r46[2] = r53;
      r46[3] = r52;
      r46[4] = r51;
      r46[5] = r50;
      r46[6] = r49;
      r46[7] = r48;
      r46[8] = r47;
      r26.__closure = r46;
      r0 = 4193349076645.0;
      r26.__workletHash = r0;
      r26.__initData = r19;
      r19 = [];
      r19[0] = r32;
      r19[1] = r45;
      r19[2] = r44;
      r19[3] = r43;
      r19[4] = r38;
      r19[5] = r31;
      r19[6] = r5;
      r19[7] = r39;
      r31 = Reflect.apply(r30, r2, [r26, r19]);
      r7[28] = r31;
      r30 = r8.useCallback;
      r26 = r6[27];
      r19 = [];
      r19[0] = r26;
      r19[1] = r32;
      r26 = H.scope(null);
      r26[0] = r2;
      r44 = r19;
      r38 = H.begin(r44);
      r19 = r44;
      step = H.next(r38); if (step) { r43 = step.value; } else { r38 = r43 = void 0; };
      r19 = r38;
      r1 = r19 === r2;
      r19 = void 0;
      if (!(r1)) {
        r19 = r43;
      }
      r43 = void 0;
      if (!(r1)) {
        step = H.next(r38); if (step) { r44 = step.value; } else { r38 = r44 = void 0; };
        r45 = r38;
        r3 = r45 === r2;
        r43 = void 0;
        r1 = r3;
        if (!(r3)) {
          r43 = r44;
          r1 = r3;
        }
      }
      r26[0] = r43;
      if (!(r1)) {
        H.close(r38, false);
      }
      r26 = make35131(r26);
      r38 = [];
      r38[0] = r43;
      r26.__closure = r38;
      r0 = 5179606853494.0;
      r26.__workletHash = r0;
      r26.__initData = r19;
      r19 = [];
      r19[0] = r32;
      r38 = Reflect.apply(r30, r2, [r26, r19]);
      r7[29] = r38;
      r19 = r18.useSharedValue;
      r43 = Reflect.apply(r19, r2, [r4]);
      r30 = r8.useCallback;
      r26 = r6[28];
      r19 = [];
      r19[0] = r26;
      r19[1] = r43;
      r26 = H.scope(null);
      r26[0] = r2;
      r45 = r19;
      r32 = H.begin(r45);
      r19 = r45;
      step = H.next(r32); if (step) { r44 = step.value; } else { r32 = r44 = void 0; };
      r19 = r32;
      r4 = r19 === r2;
      r19 = void 0;
      if (!(r4)) {
        r19 = r44;
      }
      r44 = void 0;
      if (!(r4)) {
        step = H.next(r32); if (step) { r45 = step.value; } else { r32 = r45 = void 0; };
        r46 = r32;
        r1 = r46 === r2;
        r44 = void 0;
        r4 = r1;
        if (!(r1)) {
          r44 = r45;
          r4 = r1;
        }
      }
      r26[0] = r44;
      if (!(r4)) {
        H.close(r32, false);
      }
      r26 = make35132(r26);
      r32 = [];
      r32[0] = r44;
      r26.__closure = r32;
      r0 = 10493802017059.0;
      r26.__workletHash = r0;
      r26.__initData = r19;
      r19 = [];
      r19[0] = r43;
      r32 = Reflect.apply(r30, r2, [r26, r19]);
      r7[30] = r32;
      r30 = r8.useCallback;
      r26 = r6[29];
      r19 = [];
      r19[0] = r26;
      r19[1] = r39;
      r19[2] = r5;
      r26 = r15[6];
      r26 = Reflect.apply(r16, r2, [r26]);
      r26 = r26.SwipeDirection;
      r19[3] = r26;
      r19[4] = r43;
      r19[5] = r41;
      r26 = r15[5];
      r26 = Reflect.apply(r16, r2, [r26]);
      r26 = r26.scheduleOnRN;
      r19[6] = r26;
      r19[7] = r42;
      r19[8] = r40;
      r26 = H.scope(null);
      r26[0] = r2;
      r26[1] = r2;
      r26[2] = r2;
      r26[3] = r2;
      r26[4] = r2;
      r26[5] = r2;
      r26[6] = r2;
      r26[7] = r2;
      r53 = r19;
      r44 = H.begin(r53);
      r19 = r53;
      step = H.next(r44); if (step) { r45 = step.value; } else { r44 = r45 = void 0; };
      r19 = r44;
      r4 = r19 === r2;
      r19 = void 0;
      if (!(r4)) {
        r19 = r45;
      }
      r52 = void 0;
      if (!(r4)) {
        r45 = r53;
        step = H.next(r44); if (step) { r45 = step.value; } else { r44 = r45 = void 0; };
        r46 = r44;
        r1 = r46 === r2;
        r52 = void 0;
        r4 = r1;
        if (!(r1)) {
          r52 = r45;
          r4 = r1;
        }
      }
      r26[0] = r52;
      r51 = void 0;
      if (!(r4)) {
        r45 = r53;
        step = H.next(r44); if (step) { r45 = step.value; } else { r44 = r45 = void 0; };
        r46 = r44;
        r1 = r46 === r2;
        r51 = void 0;
        r4 = r1;
        if (!(r1)) {
          r51 = r45;
          r4 = r1;
        }
      }
      r26[1] = r51;
      r50 = void 0;
      if (!(r4)) {
        r45 = r53;
        step = H.next(r44); if (step) { r45 = step.value; } else { r44 = r45 = void 0; };
        r46 = r44;
        r1 = r46 === r2;
        r50 = void 0;
        r4 = r1;
        if (!(r1)) {
          r50 = r45;
          r4 = r1;
        }
      }
      r26[2] = r50;
      r49 = void 0;
      if (!(r4)) {
        r45 = r53;
        step = H.next(r44); if (step) { r45 = step.value; } else { r44 = r45 = void 0; };
        r46 = r44;
        r1 = r46 === r2;
        r49 = void 0;
        r4 = r1;
        if (!(r1)) {
          r49 = r45;
          r4 = r1;
        }
      }
      r26[3] = r49;
      r48 = void 0;
      if (!(r4)) {
        r45 = r53;
        step = H.next(r44); if (step) { r45 = step.value; } else { r44 = r45 = void 0; };
        r46 = r44;
        r1 = r46 === r2;
        r48 = void 0;
        r4 = r1;
        if (!(r1)) {
          r48 = r45;
          r4 = r1;
        }
      }
      r26[4] = r48;
      r47 = void 0;
      if (!(r4)) {
        r45 = r53;
        step = H.next(r44); if (step) { r45 = step.value; } else { r44 = r45 = void 0; };
        r46 = r44;
        r1 = r46 === r2;
        r47 = void 0;
        r4 = r1;
        if (!(r1)) {
          r47 = r45;
          r4 = r1;
        }
      }
      r26[5] = r47;
      r46 = void 0;
      if (!(r4)) {
        r45 = r53;
        step = H.next(r44); if (step) { r45 = step.value; } else { r44 = r45 = void 0; };
        r54 = r44;
        r1 = r54 === r2;
        r46 = void 0;
        r4 = r1;
        if (!(r1)) {
          r46 = r45;
          r4 = r1;
        }
      }
      r26[6] = r46;
      r45 = void 0;
      if (!(r4)) {
        step = H.next(r44); if (step) { r53 = step.value; } else { r44 = r53 = void 0; };
        r54 = r44;
        r1 = r54 === r2;
        r45 = void 0;
        r4 = r1;
        if (!(r1)) {
          r45 = r53;
          r4 = r1;
        }
      }
      r26[7] = r45;
      if (!(r4)) {
        H.close(r44, false);
      }
      r26 = make35133(r26);
      r44 = [];
      r44[0] = r52;
      r44[1] = r51;
      r44[2] = r50;
      r44[3] = r49;
      r44[4] = r48;
      r44[5] = r47;
      r44[6] = r46;
      r44[7] = r45;
      r26.__closure = r44;
      r0 = 14916009606751.0;
      r26.__workletHash = r0;
      r26.__initData = r19;
      r19 = [];
      r19[0] = r43;
      r19[1] = r42;
      r19[2] = r41;
      r19[3] = r5;
      r19[4] = r40;
      r19[5] = r39;
      r30 = Reflect.apply(r30, r2, [r26, r19]);
      r7[31] = r30;
      r26 = r8.useMemo;
      r19 = [];
      r19[0] = r37;
      r19[1] = r38;
      r19[2] = r28;
      r19[3] = r5;
      r19[4] = r12;
      r19[5] = r27;
      r12 = make29093(r7);
      r19 = Reflect.apply(r26, r2, [r12, r19]);
      r12 = r15[7];
      r12 = Reflect.apply(r16, r2, [r12]);
      r12 = r12.useTapGesture;
      r19 = Reflect.apply(r12, r2, [r19]);
      r26 = r8.useMemo;
      r12 = [];
      r12[0] = r37;
      r12[1] = r36;
      r12[2] = r35;
      r12[3] = r34;
      r12[4] = r33;
      r12[5] = r32;
      r12[6] = r31;
      r12[7] = r30;
      r12[8] = r29;
      r12[9] = r28;
      r12[10] = r27;
      r12[11] = r11;
      r11 = make29094(r7);
      r12 = Reflect.apply(r26, r2, [r11, r12]);
      r11 = r15[7];
      r11 = Reflect.apply(r16, r2, [r11]);
      r11 = r11.usePanGesture;
      r11 = Reflect.apply(r11, r2, [r12]);
      r12 = r8.useImperativeHandle;
      r8 = [];
      r8[0] = r24;
      r7 = make29095(r7);
      r7 = Reflect.apply(r12, r2, [r13, r7, r8]);
      r7 = r18.useAnimatedStyle;
      r12 = r6[31];
      r8 = [];
      r8[0] = r12;
      r8[1] = r9;
      r8[2] = r5;
      r5 = H.scope(null);
      r5[0] = r2;
      r5[1] = r2;
      r24 = r8;
      r9 = H.begin(r24);
      r8 = r24;
      step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
      r8 = r9;
      r4 = r8 === r2;
      r8 = void 0;
      if (!(r4)) {
        r8 = r12;
      }
      r13 = void 0;
      if (!(r4)) {
        r12 = r24;
        step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
        r26 = r9;
        r1 = r26 === r2;
        r13 = void 0;
        r4 = r1;
        if (!(r1)) {
          r13 = r12;
          r4 = r1;
        }
      }
      r5[0] = r13;
      r12 = void 0;
      if (!(r4)) {
        step = H.next(r9); if (step) { r24 = step.value; } else { r9 = r24 = void 0; };
        r26 = r9;
        r1 = r26 === r2;
        r12 = void 0;
        r4 = r1;
        if (!(r1)) {
          r12 = r24;
          r4 = r1;
        }
      }
      r5[1] = r12;
      if (!(r4)) {
        H.close(r9, false);
      }
      r5 = make35134(r5);
      r9 = [];
      r9[0] = r13;
      r9[1] = r12;
      r5.__closure = r9;
      r0 = 9021468125704.0;
      r5.__workletHash = r0;
      r5.__initData = r8;
      r24 = Reflect.apply(r7, r2, [r5, r2]);
      r7 = r6[5];
      r9 = r7.jsx;
      r5 = r15[8];
      r5 = Reflect.apply(r16, r2, [r5]);
      r8 = r5.GestureDetector;
      r5 = {gesture: null, touchAction: "pan-y", children: null};
      r5.gesture = r11;
      r13 = r7.jsxs;
      r11 = r18.default;
      r12 = r11.View;
      r11 = {};
      r69 = r11;
      r68 = r25;
      r25 = H.spread(r69, r68);
      H.own(r11, "onLayout", r20);
      r20 = r6[32];
      r25 = r20.container;
      r20 = [];
      r20[0] = r25;
      r20[1] = r22;
      H.own(r11, "style", r20);
      r20 = Reflect.apply(r14, r2, []);
      r14 = [];
      r14[0] = r20;
      r17 = Reflect.apply(r17, r2, []);
      r14[1] = r17;
      r17 = r7.jsx;
      r15 = r15[8];
      r15 = Reflect.apply(r16, r2, [r15]);
      r16 = r15.GestureDetector;
      r15 = {gesture: null, touchAction: "pan-y", children: null};
      r15.gesture = r19;
      r20 = r7.jsx;
      r18 = r18.default;
      r19 = r18.View;
      r18 = {style: null, children: null};
      r22 = [];
      r22[0] = r24;
      r22[1] = r23;
      r18.style = r22;
      r18.children = r21;
      r18 = Reflect.apply(r20, r2, [r19, r18]);
      r15.children = r18;
      r15 = Reflect.apply(r17, r2, [r16, r15]);
      r14[2] = r15;
      H.own(r11, "children", r14);
      r11 = Reflect.apply(r13, r2, [r12, r11]);
      r5.children = r11;
      r9 = Reflect.apply(r9, r2, [r8, r5]);
      r5 = r9;
      if (r10) {
        r8 = r7.jsx;
        r6 = r6[3];
        r7 = r6.View;
        r6 = {testID: null, children: null};
        r6.testID = r10;
        r6.children = r9;
        r5 = Reflect.apply(r8, r2, [r7, r6]);
      }
      return r5;
    }, env);
  }

  // F29088
  function make29088(env) {
    return H.capture(function fn29088() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r8 = 0;
      r5 = H.rest(arguments, r8);
      r2 = env;
      r4 = r2[0];
      r3 = r4.current;
      r1 = null;
      if (!(r3 == r1)) {
        r2 = [];
        r8 = r2;
        r7 = r5;
        r6 = 0;
        r0 = H.append(r8, r7, r6);
        r8 = r3;
        r7 = r2;
        r6 = r4;
        r2 = Reflect.apply(r8, r6, r7);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29089
  function make29089(env) {
    return H.capture(function fn29089() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      r5 = env;
      r6 = env.p;
      r4 = r6[18];
      r11 = [];
      r11[0] = r4;
      r9 = r6[0];
      r7 = r6[1];
      r4 = r7[5];
      r2 = void 0;
      r4 = Reflect.apply(r9, r2, [r4]);
      r4 = r4.isWorkletRuntime;
      r11[1] = r4;
      r10 = r5[20];
      r11[2] = r10;
      r4 = r7[5];
      r4 = Reflect.apply(r9, r2, [r4]);
      r4 = r4.scheduleOnUI;
      r11[3] = r4;
      r4 = r6[17];
      r11[4] = r4;
      r8 = H.scope(null);
      r8[0] = r2;
      r8[1] = r2;
      r8[2] = r2;
      r8[3] = r2;
      r12 = r11;
      r4 = H.begin(r12);
      r11 = r12;
      step = H.next(r4); if (step) { r13 = step.value; } else { r4 = r13 = void 0; };
      r11 = r4;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r13;
      }
      r16 = void 0;
      if (!(r1)) {
        r13 = r12;
        step = H.next(r4); if (step) { r13 = step.value; } else { r4 = r13 = void 0; };
        r14 = r4;
        r3 = r14 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r13;
          r1 = r3;
        }
      }
      r8[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r13 = r12;
        step = H.next(r4); if (step) { r13 = step.value; } else { r4 = r13 = void 0; };
        r14 = r4;
        r3 = r14 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r13;
          r1 = r3;
        }
      }
      r8[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        r13 = r12;
        step = H.next(r4); if (step) { r13 = step.value; } else { r4 = r13 = void 0; };
        r17 = r4;
        r3 = r17 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r13;
          r1 = r3;
        }
      }
      r8[2] = r14;
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r12 = step.value; } else { r4 = r12 = void 0; };
        r17 = r4;
        r3 = r17 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r12;
          r1 = r3;
        }
      }
      r8[3] = r13;
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = {close: null, openLeft: null, openRight: null, reset: null};
      r8 = make37854(r8);
      r12 = [];
      r12[0] = r16;
      r12[1] = r15;
      r12[2] = r14;
      r12[3] = r13;
      r8.__closure = r12;
      r0 = 13198666060105.0;
      r8.__workletHash = r0;
      r8.__initData = r11;
      r4.close = r8;
      r8 = r6[20];
      r12 = [];
      r12[0] = r8;
      r8 = r7[5];
      r8 = Reflect.apply(r9, r2, [r8]);
      r8 = r8.isWorkletRuntime;
      r12[1] = r8;
      r11 = r5[24];
      r12[2] = r11;
      r12[3] = r10;
      r8 = r5[15];
      r12[4] = r8;
      r8 = r7[5];
      r8 = Reflect.apply(r9, r2, [r8]);
      r8 = r8.scheduleOnUI;
      r12[5] = r8;
      r8 = r6[19];
      r12[6] = r8;
      r8 = H.scope(null);
      r8[0] = r2;
      r8[1] = r2;
      r8[2] = r2;
      r8[3] = r2;
      r8[4] = r2;
      r8[5] = r2;
      r20 = r12;
      r13 = H.begin(r20);
      r12 = r20;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r12 = r13;
      r1 = r12 === r2;
      r12 = void 0;
      if (!(r1)) {
        r12 = r14;
      }
      r19 = void 0;
      if (!(r1)) {
        r14 = r20;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r3 = r15 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r14;
          r1 = r3;
        }
      }
      r8[0] = r19;
      r18 = void 0;
      if (!(r1)) {
        r14 = r20;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r3 = r15 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r14;
          r1 = r3;
        }
      }
      r8[1] = r18;
      r17 = void 0;
      if (!(r1)) {
        r14 = r20;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r3 = r15 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r14;
          r1 = r3;
        }
      }
      r8[2] = r17;
      r16 = void 0;
      if (!(r1)) {
        r14 = r20;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r3 = r15 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r14;
          r1 = r3;
        }
      }
      r8[3] = r16;
      r15 = void 0;
      if (!(r1)) {
        r14 = r20;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r21 = r13;
        r3 = r21 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r14;
          r1 = r3;
        }
      }
      r8[4] = r15;
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r13); if (step) { r20 = step.value; } else { r13 = r20 = void 0; };
        r21 = r13;
        r3 = r21 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r20;
          r1 = r3;
        }
      }
      r8[5] = r14;
      if (!(r1)) {
        H.close(r13, false);
      }
      r8 = make37855(r8);
      r13 = [];
      r13[0] = r19;
      r13[1] = r18;
      r13[2] = r17;
      r13[3] = r16;
      r13[4] = r15;
      r13[5] = r14;
      r8.__closure = r13;
      r0 = 10330927957530.0;
      r8.__workletHash = r0;
      r8.__initData = r12;
      r4.openLeft = r8;
      r12 = r6[22];
      r8 = [];
      r8[0] = r12;
      r12 = r7[5];
      r12 = Reflect.apply(r9, r2, [r12]);
      r12 = r12.isWorkletRuntime;
      r8[1] = r12;
      r8[2] = r11;
      r8[3] = r10;
      r10 = r5[16];
      r8[4] = r10;
      r7 = r7[5];
      r7 = Reflect.apply(r9, r2, [r7]);
      r7 = r7.scheduleOnUI;
      r8[5] = r7;
      r7 = r6[21];
      r8[6] = r7;
      r7 = H.scope(null);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r7[3] = r2;
      r7[4] = r2;
      r7[5] = r2;
      r16 = r8;
      r9 = H.begin(r16);
      r8 = r16;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
      }
      r15 = void 0;
      if (!(r1)) {
        r10 = r16;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r10;
          r1 = r3;
        }
      }
      r7[0] = r15;
      r14 = void 0;
      if (!(r1)) {
        r10 = r16;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r10;
          r1 = r3;
        }
      }
      r7[1] = r14;
      r13 = void 0;
      if (!(r1)) {
        r10 = r16;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r10;
          r1 = r3;
        }
      }
      r7[2] = r13;
      r12 = void 0;
      if (!(r1)) {
        r10 = r16;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r10;
          r1 = r3;
        }
      }
      r7[3] = r12;
      r11 = void 0;
      if (!(r1)) {
        r10 = r16;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r17 = r9;
        r3 = r17 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r7[4] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r16 = step.value; } else { r9 = r16 = void 0; };
        r17 = r9;
        r3 = r17 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r16;
          r1 = r3;
        }
      }
      r7[5] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r7 = make37856(r7);
      r9 = [];
      r9[0] = r15;
      r9[1] = r14;
      r9[2] = r13;
      r9[3] = r12;
      r9[4] = r11;
      r9[5] = r10;
      r7.__closure = r9;
      r0 = 11969484706379.0;
      r7.__workletHash = r0;
      r7.__initData = r8;
      r4.openRight = r7;
      r7 = r6[23];
      r6 = [];
      r6[0] = r7;
      r7 = r5[12];
      r6[1] = r7;
      r7 = r5[17];
      r6[2] = r7;
      r7 = r5[13];
      r6[3] = r7;
      r7 = r5[11];
      r6[4] = r7;
      r5 = r5[19];
      r6[5] = r5;
      r5 = H.scope(null);
      r5[0] = r2;
      r5[1] = r2;
      r5[2] = r2;
      r5[3] = r2;
      r5[4] = r2;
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
      r5[0] = r12;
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
      r5[1] = r11;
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
      r5[2] = r10;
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
      r5[3] = r9;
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
      r5[4] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r5 = make37857(r5);
      r7 = [];
      r7[0] = r12;
      r7[1] = r11;
      r7[2] = r10;
      r7[3] = r9;
      r7[4] = r8;
      r5.__closure = r7;
      r0 = 16242390249003.0;
      r5.__workletHash = r0;
      r5.__initData = r6;
      r4.reset = r5;
      return r4;
    }, env);
  }

  // F29090
  function make29090(env) {
    return H.capture(function fn29090(arg1) {
      const get_nativeEvent = arg1.nativeEvent;
      const value = env[14];
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      value.value = get_width;
      return void 0;
    }, env);
  }

  // F29091
  function make29091(env) {
    return H.capture(function fn29091() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r9 = env;
      r5 = env.p;
      r7 = r5[5];
      r4 = r7.jsxs;
      r6 = r5[4];
      r2 = r6.default;
      r3 = r2.View;
      r2 = {ref: null, style: null, children: null};
      r8 = r9[22];
      r2.ref = r8;
      r5 = r5[32];
      r8 = r5.leftActions;
      r5 = [];
      r5[0] = r8;
      r8 = r9[26];
      r5[1] = r8;
      r2.style = r5;
      r12 = r9[4];
      r0 = null;
      r1 = r12 == r0;
      r0 = void 0;
      r8 = void 0;
      if (!(r1)) {
        r11 = r9[17];
        r10 = r9[13];
        r5 = r9[25];
        r8 = Reflect.apply(r12, r0, [r11, r10, r5]);
      }
      r5 = [];
      r5[0] = r8;
      r8 = r7.jsx;
      r6 = r6.default;
      r7 = r6.View;
      r6 = {ref: null};
      r9 = r9[21];
      r6.ref = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r5[1] = r6;
      r2.children = r5;
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      return r2;
    }, env);
  }

  // F29092
  function make29092(env) {
    return H.capture(function fn29092() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r9 = env;
      r5 = env.p;
      r7 = r5[5];
      r4 = r7.jsxs;
      r6 = r5[4];
      r2 = r6.default;
      r3 = r2.View;
      r2 = {style: null, children: null};
      r5 = r5[32];
      r8 = r5.rightActions;
      r5 = [];
      r5[0] = r8;
      r8 = r9[27];
      r5[1] = r8;
      r2.style = r5;
      r12 = r9[5];
      r0 = null;
      r1 = r12 == r0;
      r0 = void 0;
      r8 = void 0;
      if (!(r1)) {
        r11 = r9[18];
        r10 = r9[13];
        r5 = r9[25];
        r8 = Reflect.apply(r12, r0, [r11, r10, r5]);
      }
      r5 = [];
      r5[0] = r8;
      r8 = r7.jsx;
      r6 = r6.default;
      r7 = r6.View;
      r6 = {ref: null};
      r9 = r9[23];
      r6.ref = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r5[1] = r6;
      r2.children = r5;
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      return r2;
    }, env);
  }

  // F29093
  function make29093(env) {
    return H.capture(function fn29093() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, step;
      r6 = env;
      r4 = {shouldCancelWhenOutside: true, enabled: null, simultaneousWith: null, requireToFail: null, block: null, onActivate: null};
      r5 = r6[10];
      r4.enabled = r5;
      r5 = r6[6];
      r4.simultaneousWith = r5;
      r5 = r6[7];
      r4.requireToFail = r5;
      r5 = r6[8];
      r4.block = r5;
      r5 = env.p;
      r7 = r5[30];
      r5 = [];
      r5[0] = r7;
      r7 = r6[11];
      r5[1] = r7;
      r6 = r6[29];
      r5[2] = r6;
      r10 = r5;
      r7 = H.begin(r10);
      r5 = r10;
      step = H.next(r7); if (step) { r5 = step.value; } else { r7 = r5 = void 0; };
      r6 = r7;
      r2 = void 0;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r5;
      }
      r9 = void 0;
      if (!(r1)) {
        r5 = r10;
        step = H.next(r7); if (step) { r5 = step.value; } else { r7 = r5 = void 0; };
        r8 = r7;
        r3 = r8 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r5;
          r1 = r3;
        }
      }
      r5 = H.scope(null);
      r5[0] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r11 = r7;
        r3 = r11 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r10;
          r1 = r3;
        }
      }
      r5[1] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r5 = make37858(r5);
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      r5.__closure = r7;
      r0 = 15434170266773.0;
      r5.__workletHash = r0;
      r5.__initData = r6;
      r4.onActivate = r5;
      return r4;
    }, env);
  }

  // F29094
  function make29094(env) {
    return H.capture(function fn29094() {
      var r0, r1, r2, r3, r4;
      r2 = env;
      r3 = r2[0];
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = true;
      }
      r1 = {enabled: null, enableTrackpadTwoFingerGesture: null, activeOffsetX: null, simultaneousWith: null, requireToFail: null, block: null, hitSlop: null, onActivate: null, onUpdate: null, onDeactivate: null, onFinalize: null};
      r1.enabled = r3;
      r3 = r2[1];
      r1.enableTrackpadTwoFingerGesture = r3;
      r4 = r2[3];
      r3 = [];
      r3[0] = r4;
      r4 = r2[2];
      r3[1] = r4;
      r1.activeOffsetX = r3;
      r3 = r2[6];
      r1.simultaneousWith = r3;
      r3 = r2[7];
      r1.requireToFail = r3;
      r3 = r2[8];
      r1.block = r3;
      r3 = r2[9];
      r1.hitSlop = r3;
      r3 = r2[24];
      r1.onActivate = r3;
      r3 = r2[31];
      r1.onUpdate = r3;
      r3 = r2[28];
      r1.onDeactivate = r3;
      r2 = r2[30];
      r1.onFinalize = r2;
      return r1;
    }, env);
  }

  // F29095
  function make29095(env) {
    return H.capture(function fn29095() {
      return env[25];
    }, env);
  }

  // F35123 · pnpm_ReanimatedSwipeableTsx4
  function make35123(env) {
    return H.capture(function pnpm_ReanimatedSwipeableTsx4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r6 = env;
      r15 = r6[0];
      r4 = null;
      if (!(!(r15 == r4))) {
        r7 = r6[1];
        r7 = r7.value;
        r2 = 0;
        r15 = r7 > r2;
      }
      r14 = r6[2];
      if (!(!(r14 == r4))) {
        r7 = r6[3];
        r7 = r7.value;
        r2 = 0;
        r14 = r7 > r2;
      }
      r7 = r6[4];
      r8 = r7.value;
      r2 = 1;
      if (!(r8 === r2)) {
        r7 = r7.value;
        r1 = -1;
        r8 = 0;
        if (!(!(r7 === r1))) {
          r7 = r6[3];
          r7 = r7.value;
          r8 = -r7;
        }
      } else {
        r7 = r6[1];
        r8 = r7.value;
      }
      r7 = r6[5];
      r9 = r7.value;
      r7 = r6[6];
      r7 = r9 / r7;
      r13 = r7 + r8;
      r9 = r6[7];
      r11 = r6[8];
      r8 = r6[3];
      r7 = r8.value;
      r7 = -r7;
      r1 = r7 - r2;
      r10 = [];
      r10[0] = r1;
      r7 = r8.value;
      r7 = -r7;
      r10[1] = r7;
      r12 = r6[1];
      r7 = r12.value;
      r10[2] = r7;
      r7 = r12.value;
      r7 = r7 + r2;
      r10[3] = r7;
      r7 = r8.value;
      r7 = -r7;
      r1 = 0;
      r0 = 0;
      if (r14) {
        r14 = r6[9];
        r0 = r2 / r14;
      }
      r0 = r7 - r0;
      r7 = [];
      r7[0] = r0;
      r14 = r8.value;
      r14 = -r14;
      r7[1] = r14;
      r14 = r12.value;
      r7[2] = r14;
      r14 = r12.value;
      r0 = 0;
      if (r15) {
        r15 = r6[9];
        r0 = r2 / r15;
      }
      r14 = r14 + r0;
      r7[3] = r14;
      r4 = void 0;
      r7 = Reflect.apply(r11, r4, [r13, r10, r7]);
      r9.value = r7;
      r10 = r6[10];
      r7 = r12.value;
      r5 = r7 > r1;
      r7 = 0;
      if (r5) {
        r14 = r9.value;
        r12 = r12.value;
        r13 = [-1, 0];
        r13[2] = r12;
        r12 = [0, 0, 1];
        r7 = Reflect.apply(r11, r4, [r14, r13, r12]);
      }
      r10.value = r7;
      r7 = r6[11];
      r6 = r8.value;
      r5 = r6 > r1;
      r6 = 0;
      if (r5) {
        r10 = r9.value;
        r8 = r8.value;
        r8 = -r8;
        r9 = [];
        r9[0] = r8;
        r9[1] = r1;
        r9[2] = r2;
        r8 = [1, 0, 0];
        r6 = Reflect.apply(r11, r4, [r10, r9, r8]);
      }
      r7.value = r6;
      return r4;
    }, env);
  }

  // F35124 · pnpm_ReanimatedSwipeableTsx5
  function make35124(env) {
    return H.capture(function pnpm_ReanimatedSwipeableTsx5(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r2 = arg2;
      r6 = r5[0];
      if (r6) {
        r0 = 0;
        if (!(r2 === r0)) {
          r4 = r5[1];
          if (!(r2 > r0)) {
            r3 = r5[2];
            r3 = r3.LEFT;
          } else {
            r7 = r5[2];
            r3 = r7.RIGHT;
          }
          r1 = void 0;
          r3 = Reflect.apply(r4, r1, [r6, r3]);
        }
      }
      r4 = r5[3];
      if (r4) {
        r0 = 0;
        if (!(!(r2 === r0))) {
          r2 = arg1;
          r3 = r5[1];
          if (!(r2 > r0)) {
            r2 = r5[2];
            r2 = r2.RIGHT;
          } else {
            r5 = r5[2];
            r2 = r5.LEFT;
          }
          r1 = void 0;
          r2 = Reflect.apply(r3, r1, [r4, r2]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F35125 · pnpm_ReanimatedSwipeableTsx6
  function make35125(env) {
    return H.capture(function pnpm_ReanimatedSwipeableTsx6(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r2 = arg2;
      r6 = r5[0];
      if (r6) {
        r0 = 0;
        if (!(r2 === r0)) {
          r4 = r5[1];
          if (!(r2 > r0)) {
            r3 = r5[2];
            r3 = r3.LEFT;
          } else {
            r7 = r5[2];
            r3 = r7.RIGHT;
          }
          r1 = void 0;
          r3 = Reflect.apply(r4, r1, [r6, r3]);
        }
      }
      r4 = r5[3];
      if (r4) {
        r0 = 0;
        if (!(!(r2 === r0))) {
          r2 = arg1;
          r3 = r5[1];
          if (!(r2 > r0)) {
            r2 = r5[2];
            r2 = r2.RIGHT;
          } else {
            r5 = r5[2];
            r2 = r5.LEFT;
          }
          r1 = void 0;
          r2 = Reflect.apply(r3, r1, [r4, r2]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F35126 · pnpm_ReanimatedSwipeableTsx8
  function make35126(env) {
    return H.capture(function pnpm_ReanimatedSwipeableTsx8(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      r15 = arguments[1];
      r4 = void 0;
      if (!(!(r15 === r4))) {
        r15 = 0;
      }
      r10 = arguments[2];
      if (!(!(r10 === r4))) {
        r10 = false;
      }
      r7 = env;
      r11 = arg1;
      r14 = {mass: 2, damping: 1000, stiffness: 700, velocity: null, overshootClamping: true, reduceMotion: null};
      r14.velocity = r15;
      r8 = r7[0];
      r8 = r8.System;
      r14.reduceMotion = r8;
      r26 = r7[1];
      r27 = r14;
      r8 = H.spread(r27, r26);
      r1 = 0;
      r6 = r11 === r1;
      if (!(r6)) {
        r3 = r11 > r1;
      } else {
        r8 = r7[2];
        r8 = r8.value;
        r3 = r8 < r1;
      }
      if (!(r6)) {
        if (!(r3)) {
          r8 = r7[3];
          r9 = r8.value;
        } else {
          r8 = r7[4];
          r9 = r8.value;
        }
      } else {
        if (!(r3)) {
          r8 = r7[4];
          r8 = r8.value;
        } else {
          r12 = r7[3];
          r8 = r12.value;
        }
        r9 = r8;
      }
      r16 = {};
      r27 = r16;
      r26 = r14;
      r8 = H.spread(r27, r26);
      r0 = 0.01;
      H.own(r16, "restDisplacementThreshold", r0);
      H.own(r16, "restSpeedThreshold", r0);
      r8 = r15;
      if (r8) {
        r13 = r7[5];
        r17 = -r9;
        r12 = [];
        r12[0] = r17;
        r12[1] = r9;
        r9 = [-1, 1];
        r8 = Reflect.apply(r13, r4, [r15, r12, r9]);
      }
      H.own(r16, "velocity", r8);
      r8 = r7[2];
      r12 = r8.value;
      r18 = r12;
      if (r10) {
        r9 = r7[6];
        r18 = r9.value;
      }
      r9 = r7[6];
      r9.value = r18;
      r13 = r7[7];
      r15 = r7[8];
      r19 = r7[9];
      r17 = [];
      r17[0] = r19;
      r17[1] = r18;
      r17[2] = r9;
      r9 = r7[10];
      r17[3] = r9;
      r17[4] = r11;
      r9 = H.scope(null);
      r9[0] = r4;
      r9[1] = r4;
      r9[2] = r4;
      r9[3] = r4;
      r23 = r17;
      r18 = H.begin(r23);
      r17 = r23;
      step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
      r17 = r18;
      r3 = r17 === r4;
      r17 = void 0;
      if (!(r3)) {
        r17 = r19;
      }
      r22 = void 0;
      if (!(r3)) {
        r19 = r23;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r20 = r18;
        r5 = r20 === r4;
        r22 = void 0;
        r3 = r5;
        if (!(r5)) {
          r22 = r19;
          r3 = r5;
        }
      }
      r9[0] = r22;
      r21 = void 0;
      if (!(r3)) {
        r19 = r23;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r20 = r18;
        r5 = r20 === r4;
        r21 = void 0;
        r3 = r5;
        if (!(r5)) {
          r21 = r19;
          r3 = r5;
        }
      }
      r9[1] = r21;
      r20 = void 0;
      if (!(r3)) {
        r19 = r23;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r24 = r18;
        r5 = r24 === r4;
        r20 = void 0;
        r3 = r5;
        if (!(r5)) {
          r20 = r19;
          r3 = r5;
        }
      }
      r9[2] = r20;
      r19 = void 0;
      if (!(r3)) {
        step = H.next(r18); if (step) { r23 = step.value; } else { r18 = r23 = void 0; };
        r24 = r18;
        r5 = r24 === r4;
        r19 = void 0;
        r3 = r5;
        if (!(r5)) {
          r19 = r23;
          r3 = r5;
        }
      }
      r9[3] = r19;
      if (!(r3)) {
        H.close(r18, false);
      }
      r9 = make38756(r9);
      r18 = [];
      r18[0] = r22;
      r18[1] = r21;
      r18[2] = r20;
      r18[3] = r19;
      r9.__closure = r18;
      r0 = 5277877327831.0;
      r9.__workletHash = r0;
      r9.__initData = r17;
      r9 = Reflect.apply(r15, r4, [r11, r14, r9]);
      r13.value = r9;
      r0 = 0;
      if (!(r6)) {
        r9 = globalThis;
        r13 = H.globalValue("Math");
        r9 = r13.sign;
        r9 = Reflect.apply(r9, r13, [r11]);
        r2 = 1;
        r0 = r2 * r9;
      }
      r14 = r7[11];
      r9 = globalThis;
      r17 = H.globalValue("Math");
      r13 = r17.max;
      r13 = Reflect.apply(r13, r17, [r0, r1]);
      r13 = Reflect.apply(r15, r4, [r13, r16]);
      r14.value = r13;
      r14 = r7[12];
      r17 = H.globalValue("Math");
      r13 = r17.max;
      r0 = -r0;
      r13 = Reflect.apply(r13, r17, [r0, r1]);
      r13 = Reflect.apply(r15, r4, [r13, r16]);
      r14.value = r13;
      if (!(r10)) {
        r10 = r7[13];
        r10 = Reflect.apply(r10, r4, [r12, r11]);
      }
      r10 = H.globalValue("Math");
      r9 = r10.sign;
      r9 = Reflect.apply(r9, r10, [r11]);
      r8.value = r9;
      r7 = r7[14];
      r8 = r8.value;
      r6 = r8 !== r1;
      r7.value = r6;
      return r4;
    }, env);
  }

  // F35127 · pnpm_ReanimatedSwipeableTsx9
  function make35127(env) {
    return H.capture(function pnpm_ReanimatedSwipeableTsx9() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r8 = r4[0];
      r5 = r4[1];
      r1 = void 0;
      r5 = Reflect.apply(r8, r1, [r5]);
      r6 = r4[2];
      r7 = Reflect.apply(r8, r1, [r6]);
      r6 = r4[3];
      r9 = Reflect.apply(r8, r1, [r6]);
      r6 = r4[4];
      r2 = null;
      r3 = r5 == r2;
      r8 = void 0;
      if (!(r3)) {
        r8 = r5.pageX;
      }
      if (!(!(r8 == r2))) {
        r8 = 0;
      }
      r3 = r7 == r2;
      r5 = void 0;
      if (!(r3)) {
        r5 = r7.pageX;
      }
      if (!(!(r5 == r2))) {
        r5 = 0;
      }
      r5 = r8 - r5;
      r6.value = r5;
      r5 = r4[5];
      r8 = r4[6];
      r6 = r8.value;
      r3 = r9 == r2;
      r4 = void 0;
      if (!(r3)) {
        r4 = r9.pageX;
      }
      if (!(!(r4 == r2))) {
        r4 = r8.value;
      }
      r6 = r6 - r4;
      r3 = r7 == r2;
      r4 = void 0;
      if (!(r3)) {
        r4 = r7.pageX;
      }
      if (!(!(r4 == r2))) {
        r4 = 0;
      }
      r4 = r6 + r4;
      r5.value = r4;
      return r1;
    }, env);
  }

  // F35128 · pnpm_ReanimatedSwipeableTsx17
  function make35128(env) {
    return H.capture(function pnpm_ReanimatedSwipeableTsx17() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[0];
      r1 = r1.value;
      r2 = "auto";
      r0 = 0;
      if (!(!(r1 === r0))) {
        r2 = "none";
      }
      r1 = {pointerEvents: null};
      r1.pointerEvents = r2;
      return r1;
    }, env);
  }

  // F35129 · pnpm_ReanimatedSwipeableTsx18
  function make35129(env) {
    return H.capture(function pnpm_ReanimatedSwipeableTsx18() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[0];
      r1 = r1.value;
      r2 = "auto";
      r0 = 0;
      if (!(!(r1 === r0))) {
        r2 = "none";
      }
      r1 = {pointerEvents: null};
      r1.pointerEvents = r2;
      return r1;
    }, env);
  }

  // F35130 · pnpm_ReanimatedSwipeableTsx19
  function make35130(env) {
    return H.capture(function pnpm_ReanimatedSwipeableTsx19(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = arg1;
            r5 = r6.canceled;
            if (r5) { block = 239; continue; }
            r8 = r6.velocityX;
            r5 = r4[4];
            r6 = r6.translationX;
            r5.value = r6;
            r10 = r4[5];
            r2 = null;
            if (!(r10 == r2)) { block = 66; continue; }
            r6 = r4[1];
            r6 = r6.value;
            r0 = 2;
            r10 = r6 / r0;
          case 66:
            r6 = r4[6];
            if (!(r6 == r2)) { block = 90; continue; }
            r7 = r4[2];
            r7 = r7.value;
            r0 = 2;
            r6 = r7 / r0;
          case 90:
            r7 = r5.value;
            r5 = r4[7];
            r5 = r5 * r8;
            r7 = r7 + r5;
            r5 = r4[8];
            r9 = r7 / r5;
            r7 = r4[0];
            r11 = r7.value;
            r0 = 0;
            if (r11 === r0) { block = 185; continue; }
            r7 = r7.value;
            r1 = 1;
            if (r7 === r1) { block = 165; continue; }
            r2 = r9 < r6;
            r7 = 0;
            if (!r2) { block = 221; continue; }
            r11 = r4[2];
            r11 = r11.value;
            r7 = -r11;
            block = 221; continue;
          case 165:
            r11 = -r10;
            r7 = 0;
            if (!(r9 > r11)) { block = 221; continue; }
            r11 = r4[1];
            r7 = r11.value;
            block = 221; continue;
          case 185:
            if (r9 > r10) { block = 212; continue; }
            r6 = -r6;
            r7 = 0;
            if (!(r9 < r6)) { block = 221; continue; }
            r6 = r4[2];
            r6 = r6.value;
            r7 = -r6;
            block = 221; continue;
          case 212:
            r6 = r4[1];
            r7 = r6.value;
          case 221:
            r6 = r4[3];
            r5 = r8 / r5;
            r2 = void 0;
            r5 = Reflect.apply(r6, r2, [r7, r5]);
            return r2;
          case 239:
            r5 = r4[0];
            r6 = r5.value;
            r0 = 1;
            if (r6 === r0) { block = 286; continue; }
            r6 = r5.value;
            r0 = -1;
            r5 = 0;
            if (!(r6 === r0)) { block = 284; continue; }
            r6 = r4[2];
            r6 = r6.value;
            r5 = -r6;
          case 284:
            block = 295; continue;
          case 286:
            r6 = r4[1];
            r5 = r6.value;
          case 295:
            r4 = r4[3];
            r3 = true;
            r0 = 0;
            r2 = void 0;
            r4 = Reflect.apply(r4, r2, [r5, r0, r3]);
            return r2;
        }
      }
    }, env);
  }

  // F35131 · pnpm_ReanimatedSwipeableTsx20
  function make35131(env) {
    return H.capture(function pnpm_ReanimatedSwipeableTsx20() {
      const value = env[0];
      value(0);
      return void 0;
    }, env);
  }

  // F35132 · pnpm_ReanimatedSwipeableTsx21
  function make35132(env) {
    return H.capture(function pnpm_ReanimatedSwipeableTsx21() {
      const value = env[0];
      value.value = false;
      return void 0;
    }, env);
  }

  // F35133 · pnpm_ReanimatedSwipeableTsx22
  function make35133(env) {
    return H.capture(function pnpm_ReanimatedSwipeableTsx22(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = arg1;
            r5 = r2[0];
            r3 = r4.translationX;
            r5.value = r3;
            r3 = r2[1];
            r5 = r3.value;
            r0 = -1;
            if (r5 === r0) { block = 101; continue; }
            r5 = r3.value;
            r0 = 1;
            if (r5 === r0) { block = 89; continue; }
            r4 = r4.translationX;
            r0 = 0;
            if (r4 > r0) { block = 77; continue; }
            r4 = r2[2];
            r5 = r4.LEFT;
            block = 87; continue;
          case 77:
            r4 = r2[2];
            r5 = r4.RIGHT;
          case 87:
            block = 99; continue;
          case 89:
            r4 = r2[2];
            r5 = r4.LEFT;
          case 99:
            block = 111; continue;
          case 101:
            r4 = r2[2];
            r5 = r4.RIGHT;
          case 111:
            r4 = r2[3];
            r6 = r4.value;
            if (r6) { block = 182; continue; }
            r1 = true;
            r4.value = r1;
            r3 = r3.value;
            r0 = 0;
            if (!(r3 === r0)) { block = 149; continue; }
            r4 = r2[4];
            if (r4) { block = 170; continue; }
          case 149:
            r6 = r2[6];
            if (!r6) { block = 182; continue; }
            r3 = r2[5];
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, [r6, r5]);
            block = 182; continue;
          case 170:
            r3 = r2[5];
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, [r4, r5]);
          case 182:
            r2 = r2[7];
            r1 = void 0;
            r2 = Reflect.apply(r2, r1, []);
            return r1;
        }
      }
    }, env);
  }

  // F35134 · pnpm_ReanimatedSwipeableTsx24
  function make35134(env) {
    return H.capture(function pnpm_ReanimatedSwipeableTsx24() {
      var r0, r1, r2, r3, r4;
      r2 = env;
      r1 = {transform: null, pointerEvents: null};
      r4 = {translateX: null};
      r3 = r2[0];
      r3 = r3.value;
      r4.translateX = r3;
      r3 = [];
      r3[0] = r4;
      r1.transform = r3;
      r2 = r2[1];
      r3 = r2.value;
      r2 = "box-only";
      r0 = 0;
      if (!(!(r3 === r0))) {
        r2 = "auto";
      }
      r1.pointerEvents = r2;
      return r1;
    }, env);
  }

  // F37854 · close
  function make37854(env) {
    return H.capture(function close() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r4 = env;
      r5 = r4[0];
      r2 = void 0;
      r5 = Reflect.apply(r5, r2, []);
      if (!(r5)) {
        r6 = r4[2];
        r5 = r4[3];
        r7 = [];
        r7[0] = r5;
        r5 = r4[1];
        r7[1] = r5;
        r5 = r7;
        r8 = H.begin(r5);
        r7 = r5;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r7 = r8;
        r1 = r7 === r2;
        r7 = void 0;
        if (!(r1)) {
          r7 = r9;
        }
        r9 = void 0;
        if (!(r1)) {
          step = H.next(r8); if (step) { r5 = step.value; } else { r8 = r5 = void 0; };
          r10 = r8;
          r3 = r10 === r2;
          r9 = void 0;
          r1 = r3;
          if (!(r3)) {
            r9 = r5;
            r1 = r3;
          }
        }
        r5 = H.scope(null);
        r5[0] = r9;
        if (!(r1)) {
          H.close(r8, false);
        }
        r5 = make39135(r5);
        r8 = [];
        r8[0] = r9;
        r5.__closure = r8;
        r0 = 5083608474645.0;
        r5.__workletHash = r0;
        r5.__initData = r7;
        r5 = Reflect.apply(r6, r2, [r5]);
        return r2;
      }
      r4 = r4[1];
      r0 = 0;
      r4 = Reflect.apply(r4, r2, [r0]);
      return r2;
    }, env);
  }

  // F37855 · openLeft
  function make37855(env) {
    return H.capture(function openLeft() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r4 = env;
      r5 = r4[0];
      r2 = void 0;
      r5 = Reflect.apply(r5, r2, []);
      if (!(r5)) {
        r6 = r4[4];
        r7 = r4[5];
        r5 = [];
        r5[0] = r7;
        r7 = r4[1];
        r5[1] = r7;
        r7 = r4[2];
        r5[2] = r7;
        r7 = r4[3];
        r5[3] = r7;
        r12 = r5;
        r8 = H.begin(r12);
        r5 = r12;
        step = H.next(r8); if (step) { r5 = step.value; } else { r8 = r5 = void 0; };
        r7 = r8;
        r1 = r7 === r2;
        r7 = void 0;
        if (!(r1)) {
          r7 = r5;
        }
        r11 = void 0;
        if (!(r1)) {
          r5 = r12;
          step = H.next(r8); if (step) { r5 = step.value; } else { r8 = r5 = void 0; };
          r9 = r8;
          r3 = r9 === r2;
          r11 = void 0;
          r1 = r3;
          if (!(r3)) {
            r11 = r5;
            r1 = r3;
          }
        }
        r5 = H.scope(null);
        r5[0] = r11;
        r10 = void 0;
        if (!(r1)) {
          r9 = r12;
          step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
          r13 = r8;
          r3 = r13 === r2;
          r10 = void 0;
          r1 = r3;
          if (!(r3)) {
            r10 = r9;
            r1 = r3;
          }
        }
        r5[1] = r10;
        r9 = void 0;
        if (!(r1)) {
          step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
          r13 = r8;
          r3 = r13 === r2;
          r9 = void 0;
          r1 = r3;
          if (!(r3)) {
            r9 = r12;
            r1 = r3;
          }
        }
        r5[2] = r9;
        if (!(r1)) {
          H.close(r8, false);
        }
        r5 = make39136(r5);
        r8 = [];
        r8[0] = r11;
        r8[1] = r10;
        r8[2] = r9;
        r5.__closure = r8;
        r0 = 16079186854680.0;
        r5.__workletHash = r0;
        r5.__initData = r7;
        r5 = Reflect.apply(r6, r2, [r5]);
        return r2;
      }
      r5 = r4[1];
      r5 = Reflect.apply(r5, r2, []);
      r5 = r4[2];
      r4 = r4[3];
      r4 = r4.value;
      r4 = Reflect.apply(r5, r2, [r4]);
      return r2;
    }, env);
  }

  // F37856 · openRight
  function make37856(env) {
    return H.capture(function openRight() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r4 = env;
      r5 = r4[0];
      r2 = void 0;
      r5 = Reflect.apply(r5, r2, []);
      if (!(r5)) {
        r6 = r4[4];
        r7 = r4[5];
        r5 = [];
        r5[0] = r7;
        r7 = r4[1];
        r5[1] = r7;
        r7 = r4[2];
        r5[2] = r7;
        r7 = r4[3];
        r5[3] = r7;
        r12 = r5;
        r8 = H.begin(r12);
        r5 = r12;
        step = H.next(r8); if (step) { r5 = step.value; } else { r8 = r5 = void 0; };
        r7 = r8;
        r1 = r7 === r2;
        r7 = void 0;
        if (!(r1)) {
          r7 = r5;
        }
        r11 = void 0;
        if (!(r1)) {
          r5 = r12;
          step = H.next(r8); if (step) { r5 = step.value; } else { r8 = r5 = void 0; };
          r9 = r8;
          r3 = r9 === r2;
          r11 = void 0;
          r1 = r3;
          if (!(r3)) {
            r11 = r5;
            r1 = r3;
          }
        }
        r5 = H.scope(null);
        r5[0] = r11;
        r10 = void 0;
        if (!(r1)) {
          r9 = r12;
          step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
          r13 = r8;
          r3 = r13 === r2;
          r10 = void 0;
          r1 = r3;
          if (!(r3)) {
            r10 = r9;
            r1 = r3;
          }
        }
        r5[1] = r10;
        r9 = void 0;
        if (!(r1)) {
          step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
          r13 = r8;
          r3 = r13 === r2;
          r9 = void 0;
          r1 = r3;
          if (!(r3)) {
            r9 = r12;
            r1 = r3;
          }
        }
        r5[2] = r9;
        if (!(r1)) {
          H.close(r8, false);
        }
        r5 = make39137(r5);
        r8 = [];
        r8[0] = r11;
        r8[1] = r10;
        r8[2] = r9;
        r5.__closure = r8;
        r0 = 7359076028115.0;
        r5.__workletHash = r0;
        r5.__initData = r7;
        r5 = Reflect.apply(r6, r2, [r5]);
        return r2;
      }
      r5 = r4[1];
      r5 = Reflect.apply(r5, r2, []);
      r5 = r4[2];
      r4 = r4[3];
      r4 = r4.value;
      r4 = -r4;
      r4 = Reflect.apply(r5, r2, [r4]);
      return r2;
    }, env);
  }

  // F37857 · reset
  function make37857(env) {
    return H.capture(function reset() {
      const value = env[0];
      value.value = 0;
      const value2 = env[1];
      value2.value = 0;
      const value3 = env[2];
      value3.value = 0;
      const value4 = env[3];
      value4.value = 0;
      const value5 = env[4];
      value5.value = null;
      return void 0;
    }, env);
  }

  // F37858 · pnpm_ReanimatedSwipeableTsx23
  function make37858(env) {
    return H.capture(function pnpm_ReanimatedSwipeableTsx23() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r3 = r2[0];
      r3 = r3.value;
      r0 = 0;
      if (!(r3 === r0)) {
        r2 = r2[1];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, []);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F38756 · pnpm_ReanimatedSwipeableTsx7
  function make38756(env) {
    return H.capture(function pnpm_ReanimatedSwipeableTsx7(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      if (r1) {
        r1 = env;
        r3 = r1[0];
        r0 = null;
        if (!(r3 === r0)) {
          r2 = r1[1];
          r2.value = r0;
          r2 = r1[2];
          r1 = r1[3];
          r0 = void 0;
          r1 = Reflect.apply(r2, r0, [r3, r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F39135 · pnpm_ReanimatedSwipeableTsx10
  function make39135(env) {
    return H.capture(function pnpm_ReanimatedSwipeableTsx10() {
      const value = env[0];
      value(0);
      return void 0;
    }, env);
  }

  // F39136 · pnpm_ReanimatedSwipeableTsx12
  function make39136(env) {
    return H.capture(function pnpm_ReanimatedSwipeableTsx12() {
      const value = env[0];
      value();
      const value2 = env[1];
      const value3 = env[2];
      const get_value = value3.value;
      value2(get_value);
      return void 0;
    }, env);
  }

  // F39137 · pnpm_ReanimatedSwipeableTsx14
  function make39137(env) {
    return H.capture(function pnpm_ReanimatedSwipeableTsx14() {
      const value = env[0];
      value();
      const value2 = env[1];
      const value3 = env[2];
      const get_value = value3.value;
      const value4 = -get_value;
      value2(value4);
      return void 0;
    }, env);
  }

  return make2800(void 0);
};
