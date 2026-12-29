// Metro 2785 · clampAgentProgress
module.exports = function(H) {
  // F2786
  function make2786(env) {
    return H.capture(function module2785(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      r10 = exports;
      r9 = globalThis;
      r13 = H.globalValue("Object");
      r12 = r13.defineProperty;
      r11 = "__esModule";
      r9 = {value: true};
      r9 = Reflect.apply(r12, r13, [r10, r11, r9]);
      r7 = void 0;
      r10.AGENT_EDGE_SLACK = r7;
      r10.AGENT_FLING_VELOCITY = r7;
      r10.AGENT_MAX_PROGRESS_VELOCITY = r7;
      r10.AGENT_NO_ROOM_SLACK = r7;
      r10.AGENT_SNAP_RATIO = r7;
      r10.agentDragProgress = r7;
      r10.agentDrawerSettleTarget = r7;
      r10.agentListAtEnd = r7;
      r10.agentListAtStart = r7;
      r10.agentProgressVelocity = r7;
      r10.agentPullDelta = r7;
      r10.clampAgentProgress = r7;
      r0 = 2;
      r10.AGENT_EDGE_SLACK = r0;
      r1 = 24;
      r10.AGENT_NO_ROOM_SLACK = r1;
      r5 = 420;
      r10.AGENT_FLING_VELOCITY = r5;
      r3 = 2.2;
      r10.AGENT_MAX_PROGRESS_VELOCITY = r3;
      r2 = 0.5;
      r10.AGENT_SNAP_RATIO = r2;
      r12 = [];
      r9 = {code: "(function clampAgentProgress_agentDrawerGestureTs1(value){if(!Number.isFinite(value))return 0;return value<0?0:value>1?1:value;})"};
      r12[0] = r9;
      r9 = r12;
      r11 = H.begin(r9);
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r9 = r11;
      r6 = r9 === r7;
      r9 = void 0;
      if (!(r6)) {
        r9 = r12;
      }
      if (!(r6)) {
        H.close(r11, false);
      }
      r12 = make29005(r7);
      r4 = 2924468606029.0;
      r12.__workletHash = r4;
      r12.__initData = r9;
      r10.clampAgentProgress = r12;
      r11 = [];
      r9 = {code: "(function agentListAtEnd_agentDrawerGestureTs2(offset,content,layout){let[AGENT_NO_ROOM_SLACK,AGENT_EDGE_SLACK]=this.__closure;if(content<=layout+AGENT_NO_ROOM_SLACK)return true;return offset+layout>=content-AGENT_EDGE_SLACK;})"};
      r11[0] = r9;
      r11[1] = r1;
      r11[2] = r0;
      r9 = H.scope(env);
      r9[0] = r7;
      r9[1] = r7;
      r16 = r11;
      r13 = H.begin(r16);
      r11 = r16;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r11 = r13;
      r6 = r11 === r7;
      r11 = void 0;
      if (!(r6)) {
        r11 = r14;
      }
      r15 = void 0;
      if (!(r6)) {
        r14 = r16;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r17 = r13;
        r8 = r17 === r7;
        r15 = void 0;
        r6 = r8;
        if (!(r8)) {
          r15 = r14;
          r6 = r8;
        }
      }
      r9[0] = r15;
      r14 = void 0;
      if (!(r6)) {
        step = H.next(r13); if (step) { r16 = step.value; } else { r13 = r16 = void 0; };
        r17 = r13;
        r8 = r17 === r7;
        r14 = void 0;
        r6 = r8;
        if (!(r8)) {
          r14 = r16;
          r6 = r8;
        }
      }
      r9[1] = r14;
      if (!(r6)) {
        H.close(r13, false);
      }
      r9 = make29006(r9);
      r13 = [];
      r13[0] = r15;
      r13[1] = r14;
      r9.__closure = r13;
      r1 = 4393017512429.0;
      r9.__workletHash = r1;
      r9.__initData = r11;
      r10.agentListAtEnd = r9;
      r11 = [];
      r9 = {code: "(function agentListAtStart_agentDrawerGestureTs3(offset){let[AGENT_EDGE_SLACK]=this.__closure;return offset<=AGENT_EDGE_SLACK;})"};
      r11[0] = r9;
      r11[1] = r0;
      r9 = H.scope(env);
      r9[0] = r7;
      r15 = r11;
      r13 = H.begin(r15);
      r11 = r15;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r11 = r13;
      r6 = r11 === r7;
      r11 = void 0;
      if (!(r6)) {
        r11 = r14;
      }
      r14 = void 0;
      if (!(r6)) {
        step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
        r16 = r13;
        r8 = r16 === r7;
        r14 = void 0;
        r6 = r8;
        if (!(r8)) {
          r14 = r15;
          r6 = r8;
        }
      }
      r9[0] = r14;
      if (!(r6)) {
        H.close(r13, false);
      }
      r9 = make29007(r9);
      r13 = [];
      r13[0] = r14;
      r9.__closure = r13;
      r0 = 1523649717115.0;
      r9.__workletHash = r0;
      r9.__initData = r11;
      r10.agentListAtStart = r9;
      r13 = [];
      r9 = {code: "(function agentPullDelta_agentDrawerGestureTs4(deltaY,travel){if(travel<=0)return 0;return-deltaY/travel;})"};
      r13[0] = r9;
      r11 = r13;
      r9 = H.begin(r11);
      step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
      r11 = r9;
      r6 = r11 === r7;
      r11 = void 0;
      if (!(r6)) {
        r11 = r13;
      }
      if (!(r6)) {
        H.close(r9, false);
      }
      r9 = make29008(r7);
      r0 = 8083250127003.0;
      r9.__workletHash = r0;
      r9.__initData = r11;
      r10.agentPullDelta = r9;
      r11 = [];
      r13 = {code: "(function agentDragProgress_agentDrawerGestureTs5(startProgress,deltaY,travel){let[clampAgentProgress,agentPullDelta]=this.__closure;return clampAgentProgress(startProgress+agentPullDelta(deltaY,travel));})"};
      r11[0] = r13;
      r11[1] = r12;
      r11[2] = r9;
      r9 = H.scope(env);
      r9[0] = r7;
      r9[1] = r7;
      r15 = r11;
      r12 = H.begin(r15);
      r11 = r15;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r11 = r12;
      r6 = r11 === r7;
      r11 = void 0;
      if (!(r6)) {
        r11 = r13;
      }
      r14 = void 0;
      if (!(r6)) {
        r13 = r15;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r16 = r12;
        r8 = r16 === r7;
        r14 = void 0;
        r6 = r8;
        if (!(r8)) {
          r14 = r13;
          r6 = r8;
        }
      }
      r9[0] = r14;
      r13 = void 0;
      if (!(r6)) {
        step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
        r16 = r12;
        r8 = r16 === r7;
        r13 = void 0;
        r6 = r8;
        if (!(r8)) {
          r13 = r15;
          r6 = r8;
        }
      }
      r9[1] = r13;
      if (!(r6)) {
        H.close(r12, false);
      }
      r9 = make29009(r9);
      r12 = [];
      r12[0] = r14;
      r12[1] = r13;
      r9.__closure = r12;
      r0 = 8216837470605.0;
      r9.__workletHash = r0;
      r9.__initData = r11;
      r10.agentDragProgress = r9;
      r11 = [];
      r9 = {code: "(function agentDrawerSettleTarget_agentDrawerGestureTs6(progress,velocityY){let[AGENT_FLING_VELOCITY,AGENT_SNAP_RATIO]=this.__closure;if(velocityY<-AGENT_FLING_VELOCITY)return 1;if(velocityY>AGENT_FLING_VELOCITY)return 0;return progress>=AGENT_SNAP_RATIO?1:0;})"};
      r11[0] = r9;
      r11[1] = r5;
      r11[2] = r2;
      r9 = H.scope(env);
      r9[0] = r7;
      r9[1] = r7;
      r15 = r11;
      r12 = H.begin(r15);
      r11 = r15;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r11 = r12;
      r6 = r11 === r7;
      r11 = void 0;
      if (!(r6)) {
        r11 = r13;
      }
      r14 = void 0;
      if (!(r6)) {
        r13 = r15;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r16 = r12;
        r8 = r16 === r7;
        r14 = void 0;
        r6 = r8;
        if (!(r8)) {
          r14 = r13;
          r6 = r8;
        }
      }
      r9[0] = r14;
      r13 = void 0;
      if (!(r6)) {
        step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
        r16 = r12;
        r8 = r16 === r7;
        r13 = void 0;
        r6 = r8;
        if (!(r8)) {
          r13 = r15;
          r6 = r8;
        }
      }
      r9[1] = r13;
      if (!(r6)) {
        H.close(r12, false);
      }
      r9 = make29010(r9);
      r12 = [];
      r12[0] = r14;
      r12[1] = r13;
      r9.__closure = r12;
      r2 = 8818799875826.0;
      r9.__workletHash = r2;
      r9.__initData = r11;
      r10.agentDrawerSettleTarget = r9;
      r11 = [];
      r9 = {code: "(function agentProgressVelocity_agentDrawerGestureTs7(velocityY,travel){let[AGENT_MAX_PROGRESS_VELOCITY]=this.__closure;if(travel<=0)return 0;const raw=-velocityY/travel;return Math.max(-AGENT_MAX_PROGRESS_VELOCITY,Math.min(AGENT_MAX_PROGRESS_VELOCITY,raw));})"};
      r11[0] = r9;
      r11[1] = r3;
      r9 = H.scope(env);
      r9[0] = r7;
      r14 = r11;
      r12 = H.begin(r14);
      r11 = r14;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r11 = r12;
      r6 = r11 === r7;
      r11 = void 0;
      if (!(r6)) {
        r11 = r13;
      }
      r13 = void 0;
      if (!(r6)) {
        step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
        r15 = r12;
        r8 = r15 === r7;
        r13 = void 0;
        r6 = r8;
        if (!(r8)) {
          r13 = r14;
          r6 = r8;
        }
      }
      r9[0] = r13;
      if (!(r6)) {
        H.close(r12, false);
      }
      r9 = make29011(r9);
      r12 = [];
      r12[0] = r13;
      r9.__closure = r12;
      r3 = 16444292886595.0;
      r9.__workletHash = r3;
      r9.__initData = r11;
      r10.agentProgressVelocity = r9;
      return r7;
    }, env);
  }

  // F29005 · clampAgentProgress
  function make29005(env) {
    return H.capture(function clampAgentProgress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Number");
      r1 = r2.isFinite;
      r2 = Reflect.apply(r1, r2, [r3]);
      r1 = 0;
      if (!(r2)) {
        return r1;
      }
      r0 = r3 < r1;
      r1 = 0;
      if (!(r0)) {
        r2 = 1;
        r0 = r3 > r2;
        if (!(r0)) {
          r2 = r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F29006 · agentListAtEnd
  function make29006(env) {
    return H.capture(function agentListAtEnd(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4;
      r1 = env;
      r3 = arg2;
      r4 = arg3;
      r2 = r1[0];
      r2 = r4 + r2;
      if (!(r3 <= r2)) {
        r2 = arg1;
        r2 = r2 + r4;
        r1 = r1[1];
        r1 = r3 - r1;
        r0 = r2 >= r1;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F29007 · agentListAtStart
  function make29007(env) {
    return H.capture(function agentListAtStart(arg1) {
      const value = env[0];
      return arg1 <= value;
    }, env);
  }

  // F29008 · agentPullDelta
  function make29008(env) {
    return H.capture(function agentPullDelta(arg1, arg2) {
      var r0, r1, r2;
      r2 = arg2;
      r0 = 0;
      if (!(r2 <= r0)) {
        r1 = arg1;
        r1 = -r1;
        r1 = r1 / r2;
        return r1;
      }
      return r0;
    }, env);
  }

  // F29009 · agentDragProgress
  function make29009(env) {
    return H.capture(function agentDragProgress(arg1, arg2, arg3) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2(arg2, arg3);
      const value4 = arg1 + value3;
      return value(value4);
    }, env);
  }

  // F29010 · agentDrawerSettleTarget
  function make29010(env) {
    return H.capture(function agentDrawerSettleTarget(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6;
      r3 = env;
      r5 = arg2;
      r4 = r3[0];
      r6 = -r4;
      if (!(r5 < r6)) {
        if (!(r5 > r4)) {
          r4 = arg1;
          r3 = r3[1];
          r2 = r4 >= r3;
          r0 = 0;
          if (r2) {
            r0 = 1;
          }
          return r0;
        }
        r0 = 0;
        return r0;
      }
      r0 = 1;
      return r0;
    }, env);
  }

  // F29011 · agentProgressVelocity
  function make29011(env) {
    return H.capture(function agentProgressVelocity(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg2;
      r0 = 0;
      if (!(r3 <= r0)) {
        r2 = env;
        r1 = arg1;
        r1 = -r1;
        r7 = r1 / r3;
        r1 = globalThis;
        r4 = H.globalValue("Math");
        r3 = r4.max;
        r6 = r2[0];
        r2 = -r6;
        r5 = H.globalValue("Math");
        r1 = r5.min;
        r1 = Reflect.apply(r1, r5, [r6, r7]);
        r1 = Reflect.apply(r3, r4, [r2, r1]);
        return r1;
      }
      return r0;
    }, env);
  }

  return make2786(void 0);
};
