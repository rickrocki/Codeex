// Metro 2734 · useTabletLayoutMotion
module.exports = function(H) {
  // F2735
  function make2735(env) {
    return H.capture(function module2734(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useTabletLayoutMotion = make18139(scope);
      const value2 = {code: "(function useTabletLayoutMotionTs1(){let[leftOut,right]=this.__closure;return leftOut.value>=0.5||right.value>=0.5;})"};
      scope[2] = value2;
      const value3 = {code: "(function useTabletLayoutMotionTs2(hidden,wasHidden){let[runOnJS,setSidebarHidden]=this.__closure;if(wasHidden===null||wasHidden===undefined||hidden!==wasHidden)runOnJS(setSidebarHidden)(hidden);})"};
      scope[3] = value3;
      const value4 = {code: "(function useTabletLayoutMotionTs3(){let[dragActive,parked,leftOut,right]=this.__closure;return dragActive.value>0||!parked(leftOut.value)||!parked(right.value);})"};
      scope[4] = value4;
      const value5 = {code: "(function useTabletLayoutMotionTs4(moving,wasMoving){let[cardSettled,runOnJS,setSplitMotionMoving]=this.__closure;if(moving!==wasMoving)cardSettled.value=moving?0:1;if(moving!==wasMoving)runOnJS(setSplitMotionMoving)(moving);})"};
      scope[5] = value5;
      const value6 = {code: "(function useTabletLayoutMotionTs5(){let[right,gestureSettled]=this.__closure;return right.value>=1&&gestureSettled.value;})"};
      scope[6] = value6;
      const value7 = {code: "(function useTabletLayoutMotionTs6(shown,wasShown){let[handleOpacity,withSpring,springConfig]=this.__closure;if(shown&&!wasShown)handleOpacity.value=withSpring(1,springConfig(0));})"};
      scope[7] = value7;
      const value8 = {code: "(function useTabletLayoutMotionTs7(){let[leftOut,right,metrics]=this.__closure;return{transform:[{translateX:-((leftOut.value*(1-right.value)+right.value)*metrics.value.sidebarWidth)}]};})"};
      scope[8] = value8;
      const value9 = {code: "(function useTabletLayoutMotionTs8(){let[metrics,leftOut,right,chatW]=this.__closure;const{sidebarWidth:sbw,maxChatWidth:maxW,compact:isCompact}=metrics.value;const left=isCompact?0:leftOut.value;return{width:(sbw*left+maxW)*(1-right.value)+chatW.value*right.value};})"};
      scope[9] = value9;
      const value10 = {code: "(function useTabletLayoutMotionTs9(){let[metrics,chatW]=this.__closure;return{width:Math.max(0,metrics.value.width-chatW.value)};})"};
      scope[10] = value10;
      const value11 = {code: "(function useTabletLayoutMotionTs10(){let[handleOpacity]=this.__closure;return{opacity:handleOpacity.value};})"};
      scope[11] = value11;
      return void 0;
    }, env);
  }

  // F18139 · useTabletLayoutMotion
  function make18139(env) {
    return H.capture(function useTabletLayoutMotion(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      r9 = env;
      r5 = arg1;
      r14 = r5.leftOut;
      r7 = r5.right;
      r6 = r5.chatW;
      r13 = r5.metrics;
      r4 = r5.handleOpacity;
      r12 = r5.dragActive;
      r11 = r5.gestureSettled;
      r8 = r5.cardSettled;
      r15 = r5.setSidebarHidden;
      r10 = r9[0];
      r5 = r9[1];
      r16 = r5[0];
      r2 = void 0;
      r16 = Reflect.apply(r10, r2, [r16]);
      r17 = r16.useAnimatedReaction;
      r16 = r9[2];
      r18 = [];
      r18[0] = r16;
      r18[1] = r14;
      r18[2] = r7;
      r16 = H.scope(null);
      r16[0] = r2;
      r16[1] = r2;
      r22 = r18;
      r19 = H.begin(r22);
      r18 = r22;
      step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
      r18 = r19;
      r1 = r18 === r2;
      r18 = void 0;
      if (!(r1)) {
        r18 = r20;
      }
      r21 = void 0;
      if (!(r1)) {
        r20 = r22;
        step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
        r23 = r19;
        r3 = r23 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r20;
          r1 = r3;
        }
      }
      r16[0] = r21;
      r20 = void 0;
      if (!(r1)) {
        step = H.next(r19); if (step) { r22 = step.value; } else { r19 = r22 = void 0; };
        r23 = r19;
        r3 = r23 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r22;
          r1 = r3;
        }
      }
      r16[1] = r20;
      if (!(r1)) {
        H.close(r19, false);
      }
      r16 = make34958(r16);
      r19 = [];
      r19[0] = r21;
      r19[1] = r20;
      r16.__closure = r19;
      r0 = 8102754549281.0;
      r16.__workletHash = r0;
      r16.__initData = r18;
      r19 = r9[3];
      r18 = [];
      r18[0] = r19;
      r19 = r5[0];
      r19 = Reflect.apply(r10, r2, [r19]);
      r19 = r19.runOnJS;
      r18[1] = r19;
      r18[2] = r15;
      r15 = H.scope(null);
      r15[0] = r2;
      r15[1] = r2;
      r22 = r18;
      r19 = H.begin(r22);
      r18 = r22;
      step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
      r18 = r19;
      r1 = r18 === r2;
      r18 = void 0;
      if (!(r1)) {
        r18 = r20;
      }
      r21 = void 0;
      if (!(r1)) {
        r20 = r22;
        step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
        r23 = r19;
        r3 = r23 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r20;
          r1 = r3;
        }
      }
      r15[0] = r21;
      r20 = void 0;
      if (!(r1)) {
        step = H.next(r19); if (step) { r22 = step.value; } else { r19 = r22 = void 0; };
        r23 = r19;
        r3 = r23 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r22;
          r1 = r3;
        }
      }
      r15[1] = r20;
      if (!(r1)) {
        H.close(r19, false);
      }
      r15 = make34959(r15);
      r19 = [];
      r19[0] = r21;
      r19[1] = r20;
      r15.__closure = r19;
      r0 = 5472689762144.0;
      r15.__workletHash = r0;
      r15.__initData = r18;
      r15 = Reflect.apply(r17, r2, [r16, r15]);
      r15 = r5[0];
      r15 = Reflect.apply(r10, r2, [r15]);
      r15 = r15.useAnimatedReaction;
      r17 = r9[4];
      r16 = [];
      r16[0] = r17;
      r16[1] = r12;
      r12 = r5[1];
      r12 = Reflect.apply(r10, r2, [r12]);
      r12 = r12.parked;
      r16[2] = r12;
      r16[3] = r14;
      r16[4] = r7;
      r12 = H.scope(null);
      r12[0] = r2;
      r12[1] = r2;
      r12[2] = r2;
      r12[3] = r2;
      r22 = r16;
      r17 = H.begin(r22);
      r16 = r22;
      step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
      r16 = r17;
      r1 = r16 === r2;
      r16 = void 0;
      if (!(r1)) {
        r16 = r18;
      }
      r21 = void 0;
      if (!(r1)) {
        r18 = r22;
        step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
        r19 = r17;
        r3 = r19 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r18;
          r1 = r3;
        }
      }
      r12[0] = r21;
      r20 = void 0;
      if (!(r1)) {
        r18 = r22;
        step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
        r19 = r17;
        r3 = r19 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r18;
          r1 = r3;
        }
      }
      r12[1] = r20;
      r19 = void 0;
      if (!(r1)) {
        r18 = r22;
        step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
        r23 = r17;
        r3 = r23 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r18;
          r1 = r3;
        }
      }
      r12[2] = r19;
      r18 = void 0;
      if (!(r1)) {
        step = H.next(r17); if (step) { r22 = step.value; } else { r17 = r22 = void 0; };
        r23 = r17;
        r3 = r23 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r22;
          r1 = r3;
        }
      }
      r12[3] = r18;
      if (!(r1)) {
        H.close(r17, false);
      }
      r12 = make34960(r12);
      r17 = [];
      r17[0] = r21;
      r17[1] = r20;
      r17[2] = r19;
      r17[3] = r18;
      r12.__closure = r17;
      r0 = 12602145049921.0;
      r12.__workletHash = r0;
      r12.__initData = r16;
      r17 = r9[5];
      r16 = [];
      r16[0] = r17;
      r16[1] = r8;
      r8 = r5[0];
      r8 = Reflect.apply(r10, r2, [r8]);
      r8 = r8.runOnJS;
      r16[2] = r8;
      r8 = r5[2];
      r8 = Reflect.apply(r10, r2, [r8]);
      r8 = r8.setSplitMotionMoving;
      r16[3] = r8;
      r8 = H.scope(null);
      r8[0] = r2;
      r8[1] = r2;
      r8[2] = r2;
      r21 = r16;
      r17 = H.begin(r21);
      r16 = r21;
      step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
      r16 = r17;
      r1 = r16 === r2;
      r16 = void 0;
      if (!(r1)) {
        r16 = r18;
      }
      r20 = void 0;
      if (!(r1)) {
        r18 = r21;
        step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
        r19 = r17;
        r3 = r19 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r18;
          r1 = r3;
        }
      }
      r8[0] = r20;
      r19 = void 0;
      if (!(r1)) {
        r18 = r21;
        step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
        r22 = r17;
        r3 = r22 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r18;
          r1 = r3;
        }
      }
      r8[1] = r19;
      r18 = void 0;
      if (!(r1)) {
        step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
        r22 = r17;
        r3 = r22 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r21;
          r1 = r3;
        }
      }
      r8[2] = r18;
      if (!(r1)) {
        H.close(r17, false);
      }
      r8 = make34961(r8);
      r17 = [];
      r17[0] = r20;
      r17[1] = r19;
      r17[2] = r18;
      r8.__closure = r17;
      r0 = 7202362980108.0;
      r8.__workletHash = r0;
      r8.__initData = r16;
      r8 = Reflect.apply(r15, r2, [r12, r8]);
      r8 = r5[0];
      r8 = Reflect.apply(r10, r2, [r8]);
      r12 = r8.useAnimatedReaction;
      r15 = r9[6];
      r8 = [];
      r8[0] = r15;
      r8[1] = r7;
      r8[2] = r11;
      r11 = H.scope(null);
      r11[0] = r2;
      r11[1] = r2;
      r18 = r8;
      r15 = H.begin(r18);
      r8 = r18;
      step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
      r8 = r15;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r16;
      }
      r17 = void 0;
      if (!(r1)) {
        r16 = r18;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r19 = r15;
        r3 = r19 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r16;
          r1 = r3;
        }
      }
      r11[0] = r17;
      r16 = void 0;
      if (!(r1)) {
        step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
        r19 = r15;
        r3 = r19 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r18;
          r1 = r3;
        }
      }
      r11[1] = r16;
      if (!(r1)) {
        H.close(r15, false);
      }
      r11 = make34962(r11);
      r15 = [];
      r15[0] = r17;
      r15[1] = r16;
      r11.__closure = r15;
      r0 = 10957112760695.0;
      r11.__workletHash = r0;
      r11.__initData = r8;
      r8 = r9[7];
      r15 = [];
      r15[0] = r8;
      r15[1] = r4;
      r8 = r5[0];
      r8 = Reflect.apply(r10, r2, [r8]);
      r8 = r8.withSpring;
      r15[2] = r8;
      r8 = r5[1];
      r8 = Reflect.apply(r10, r2, [r8]);
      r8 = r8.springConfig;
      r15[3] = r8;
      r8 = H.scope(null);
      r8[0] = r2;
      r8[1] = r2;
      r8[2] = r2;
      r20 = r15;
      r16 = H.begin(r20);
      r15 = r20;
      step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
      r15 = r16;
      r1 = r15 === r2;
      r15 = void 0;
      if (!(r1)) {
        r15 = r17;
      }
      r19 = void 0;
      if (!(r1)) {
        r17 = r20;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r17;
          r1 = r3;
        }
      }
      r8[0] = r19;
      r18 = void 0;
      if (!(r1)) {
        r17 = r20;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r21 = r16;
        r3 = r21 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r17;
          r1 = r3;
        }
      }
      r8[1] = r18;
      r17 = void 0;
      if (!(r1)) {
        step = H.next(r16); if (step) { r20 = step.value; } else { r16 = r20 = void 0; };
        r21 = r16;
        r3 = r21 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r20;
          r1 = r3;
        }
      }
      r8[2] = r17;
      if (!(r1)) {
        H.close(r16, false);
      }
      r8 = make34963(r8);
      r16 = [];
      r16[0] = r19;
      r16[1] = r18;
      r16[2] = r17;
      r8.__closure = r16;
      r0 = 10012964965078.0;
      r8.__workletHash = r0;
      r8.__initData = r15;
      r8 = Reflect.apply(r12, r2, [r11, r8]);
      r8 = r5[0];
      r8 = Reflect.apply(r10, r2, [r8]);
      r11 = r8.useAnimatedStyle;
      r8 = r9[8];
      r12 = [];
      r12[0] = r8;
      r12[1] = r14;
      r12[2] = r7;
      r12[3] = r13;
      r8 = H.scope(null);
      r8[0] = r2;
      r8[1] = r2;
      r8[2] = r2;
      r19 = r12;
      r15 = H.begin(r19);
      r12 = r19;
      step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
      r12 = r15;
      r1 = r12 === r2;
      r12 = void 0;
      if (!(r1)) {
        r12 = r16;
      }
      r18 = void 0;
      if (!(r1)) {
        r16 = r19;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r3 = r17 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r16;
          r1 = r3;
        }
      }
      r8[0] = r18;
      r17 = void 0;
      if (!(r1)) {
        r16 = r19;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r20 = r15;
        r3 = r20 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r16;
          r1 = r3;
        }
      }
      r8[1] = r17;
      r16 = void 0;
      if (!(r1)) {
        step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
        r20 = r15;
        r3 = r20 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r19;
          r1 = r3;
        }
      }
      r8[2] = r16;
      if (!(r1)) {
        H.close(r15, false);
      }
      r8 = make34964(r8);
      r15 = [];
      r15[0] = r18;
      r15[1] = r17;
      r15[2] = r16;
      r8.__closure = r15;
      r0 = 5882745103526.0;
      r8.__workletHash = r0;
      r8.__initData = r12;
      r8 = Reflect.apply(r11, r2, [r8]);
      r11 = r5[0];
      r11 = Reflect.apply(r10, r2, [r11]);
      r11 = r11.useAnimatedStyle;
      r15 = r9[9];
      r12 = [];
      r12[0] = r15;
      r12[1] = r13;
      r12[2] = r14;
      r12[3] = r7;
      r12[4] = r6;
      r7 = H.scope(null);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r7[3] = r2;
      r19 = r12;
      r14 = H.begin(r19);
      r12 = r19;
      step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
      r12 = r14;
      r1 = r12 === r2;
      r12 = void 0;
      if (!(r1)) {
        r12 = r15;
      }
      r18 = void 0;
      if (!(r1)) {
        r15 = r19;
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
      r7[0] = r18;
      r17 = void 0;
      if (!(r1)) {
        r15 = r19;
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
      r7[1] = r17;
      r16 = void 0;
      if (!(r1)) {
        r15 = r19;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r20 = r14;
        r3 = r20 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r15;
          r1 = r3;
        }
      }
      r7[2] = r16;
      r15 = void 0;
      if (!(r1)) {
        step = H.next(r14); if (step) { r19 = step.value; } else { r14 = r19 = void 0; };
        r20 = r14;
        r3 = r20 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r19;
          r1 = r3;
        }
      }
      r7[3] = r15;
      if (!(r1)) {
        H.close(r14, false);
      }
      r7 = make34965(r7);
      r14 = [];
      r14[0] = r18;
      r14[1] = r17;
      r14[2] = r16;
      r14[3] = r15;
      r7.__closure = r14;
      r0 = 11024136619375.0;
      r7.__workletHash = r0;
      r7.__initData = r12;
      r7 = Reflect.apply(r11, r2, [r7]);
      r11 = r5[0];
      r11 = Reflect.apply(r10, r2, [r11]);
      r11 = r11.useAnimatedStyle;
      r14 = r9[10];
      r12 = [];
      r12[0] = r14;
      r12[1] = r13;
      r12[2] = r6;
      r6 = H.scope(null);
      r6[0] = r2;
      r6[1] = r2;
      r16 = r12;
      r13 = H.begin(r16);
      r12 = r16;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r12 = r13;
      r1 = r12 === r2;
      r12 = void 0;
      if (!(r1)) {
        r12 = r14;
      }
      r15 = void 0;
      if (!(r1)) {
        r14 = r16;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r17 = r13;
        r3 = r17 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r14;
          r1 = r3;
        }
      }
      r6[0] = r15;
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r13); if (step) { r16 = step.value; } else { r13 = r16 = void 0; };
        r17 = r13;
        r3 = r17 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r16;
          r1 = r3;
        }
      }
      r6[1] = r14;
      if (!(r1)) {
        H.close(r13, false);
      }
      r6 = make34966(r6);
      r13 = [];
      r13[0] = r15;
      r13[1] = r14;
      r6.__closure = r13;
      r0 = 5438301009249.0;
      r6.__workletHash = r0;
      r6.__initData = r12;
      r6 = Reflect.apply(r11, r2, [r6]);
      r5 = r5[0];
      r5 = Reflect.apply(r10, r2, [r5]);
      r5 = r5.useAnimatedStyle;
      r10 = r9[11];
      r9 = [];
      r9[0] = r10;
      r9[1] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r12 = r9;
      r10 = H.begin(r12);
      r9 = r12;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
        r13 = r10;
        r3 = r13 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r12;
          r1 = r3;
        }
      }
      r4[0] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r4 = make34967(r4);
      r10 = [];
      r10[0] = r11;
      r4.__closure = r10;
      r0 = 16434731561405.0;
      r4.__workletHash = r0;
      r4.__initData = r9;
      r5 = Reflect.apply(r5, r2, [r4]);
      r4 = {trackStyle: null, contentStyle: null, rightColumnStyle: null, handleStyle: null};
      r4.trackStyle = r8;
      r4.contentStyle = r7;
      r4.rightColumnStyle = r6;
      r4.handleStyle = r5;
      return r4;
    }, env);
  }

  // F34958 · useTabletLayoutMotionTs1
  function make34958(env) {
    return H.capture(function useTabletLayoutMotionTs1() {
      var r0, r1, r2, r3, r4;
      r3 = env;
      r4 = r3[0];
      r4 = r4.value;
      r0 = 0.5;
      r1 = r4 >= r0;
      if (!(r1)) {
        r3 = r3[1];
        r3 = r3.value;
        r1 = r3 >= r0;
      }
      return r1;
    }, env);
  }

  // F34959 · useTabletLayoutMotionTs2
  function make34959(env) {
    return H.capture(function useTabletLayoutMotionTs2(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r1 = arg2;
            r0 = null;
            if (r1 === r0) { block = 22; continue; }
            r0 = void 0;
            if (r1 === r0) { block = 22; continue; }
            if (r2 === r1) { block = 45; continue; }
          case 22:
            r1 = env;
            r3 = r1[0];
            r1 = r1[1];
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r1]);
            r1 = Reflect.apply(r1, r0, [r2]);
          case 45:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F34960 · useTabletLayoutMotionTs3
  function make34960(env) {
    return H.capture(function useTabletLayoutMotionTs3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[0];
      r4 = r4.value;
      r0 = 0;
      r1 = r4 > r0;
      if (!(r1)) {
        r5 = r3[1];
        r4 = r3[2];
        r4 = r4.value;
        r2 = void 0;
        r4 = Reflect.apply(r5, r2, [r4]);
        r1 = !r4;
      }
      if (!(r1)) {
        r4 = r3[1];
        r3 = r3[3];
        r3 = r3.value;
        r2 = void 0;
        r3 = Reflect.apply(r4, r2, [r3]);
        r1 = !r3;
      }
      return r1;
    }, env);
  }

  // F34961 · useTabletLayoutMotionTs4
  function make34961(env) {
    return H.capture(function useTabletLayoutMotionTs4(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = arg1;
      r5 = arg2;
      r2 = r4 !== r5;
      if (r2) {
        r5 = r3[0];
        r0 = 1;
        if (r4) {
          r0 = 0;
        }
        r5.value = r0;
      }
      if (r2) {
        r5 = r3[1];
        r3 = r3[2];
        r2 = void 0;
        r3 = Reflect.apply(r5, r2, [r3]);
        r3 = Reflect.apply(r3, r2, [r4]);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F34962 · useTabletLayoutMotionTs5
  function make34962(env) {
    return H.capture(function useTabletLayoutMotionTs5() {
      var r0, r1, r2;
      r2 = env;
      r1 = r2[0];
      r1 = r1.value;
      r0 = 1;
      r1 = r1 >= r0;
      if (r1) {
        r2 = r2[1];
        r1 = r2.value;
      }
      return r1;
    }, env);
  }

  // F34963 · useTabletLayoutMotionTs6
  function make34963(env) {
    return H.capture(function useTabletLayoutMotionTs6(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      if (r2) {
        r2 = arg2;
        if (!(r2)) {
          r2 = env;
          r3 = r2[0];
          r4 = r2[1];
          r2 = r2[2];
          r0 = 0;
          r1 = void 0;
          r2 = Reflect.apply(r2, r1, [r0]);
          r0 = 1;
          r2 = Reflect.apply(r4, r1, [r0, r2]);
          r3.value = r2;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F34964 · useTabletLayoutMotionTs7
  function make34964(env) {
    return H.capture(function useTabletLayoutMotionTs7() {
      const value = {transform: null};
      const value2 = {translateX: null};
      const value3 = env[0];
      const get_value = value3.value;
      const value4 = env[1];
      const get_value2 = value4.value;
      const value5 = 1 - get_value2;
      const value6 = get_value * value5;
      const get_value3 = value4.value;
      const value7 = value6 + get_value3;
      const value8 = env[2];
      const get_value4 = value8.value;
      const get_sidebarWidth = get_value4.sidebarWidth;
      const value9 = value7 * get_sidebarWidth;
      const value10 = -value9;
      value2.translateX = value10;
      const value11 = [];
      value11[0] = value2;
      value.transform = value11;
      return value;
    }, env);
  }

  // F34965 · useTabletLayoutMotionTs8
  function make34965(env) {
    return H.capture(function useTabletLayoutMotionTs8() {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r1 = r3[0];
      r1 = r1.value;
      r5 = r1.sidebarWidth;
      r4 = r1.maxChatWidth;
      r1 = r1.compact;
      r2 = 0;
      if (!(r1)) {
        r1 = r3[1];
        r2 = r1.value;
      }
      r1 = {width: null};
      r2 = r5 * r2;
      r4 = r2 + r4;
      r2 = r3[2];
      r5 = r2.value;
      r0 = 1;
      r0 = r0 - r5;
      r0 = r4 * r0;
      r3 = r3[3];
      r3 = r3.value;
      r2 = r2.value;
      r2 = r3 * r2;
      r0 = r0 + r2;
      r1.width = r0;
      return r1;
    }, env);
  }

  // F34966 · useTabletLayoutMotionTs9
  function make34966(env) {
    return H.capture(function useTabletLayoutMotionTs9() {
      const value = {width: null};
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value2 = env[0];
      const get_value = value2.value;
      const get_width = get_value.width;
      const value3 = env[1];
      const get_value2 = value3.value;
      const value4 = get_width - get_value2;
      const value5 = Reflect.apply(get_max, global_Math, [0, value4]);
      value.width = value5;
      return value;
    }, env);
  }

  // F34967 · useTabletLayoutMotionTs10
  function make34967(env) {
    return H.capture(function useTabletLayoutMotionTs10() {
      const value = {opacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      return value;
    }, env);
  }

  return make2735(void 0);
};
