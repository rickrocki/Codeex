// Metro 2731 · useDrawerTrace
module.exports = function(H) {
  // F2732
  function make2732(env) {
    return H.capture(function module2731(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make18134(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDrawerTrace = make18133(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = {code: "(function useDrawerTraceTs1(){let[run,position,touching]=this.__closure;return{id:run.value,position:position.value,touching:touching.value};})"};
      scope[3] = value3;
      const value4 = {code: "(function useDrawerTraceTs2(next,previous){let[layout,side,previousPosition,runOnJS,actionTraceUi,pressedAt,moving,serial,lastMove,began]=this.__closure;if(!next.id)return;const at=Date.now();const tag=\"drawer:\"+layout+\":\"+side;if(!previous||previous.id!==next.id){previousPosition.value=next.position;runOnJS(actionTraceUi)(next.id,at,tag+\":initial\",Math.round(next.position*1000));return;}const value=next.position<0.001?0:next.position>0.999?1:next.position;const changed=Math.abs(value-previousPosition.value)>0.0001;if(next.touching&&!previous.touching){pressedAt.value=at;if(moving.value){runOnJS(actionTraceUi)(next.id,at,tag+\":interrupted\",serial.value);moving.value=false;}}if(changed&&!moving.value){serial.value+=1;moving.value=true;lastMove.value=0;began.value=next.touching&&pressedAt.value?pressedAt.value:at;runOnJS(actionTraceUi)(next.id,began.value,tag+\":begin\",serial.value,0,0,next.touching?'gesture':'motion',at);}if(changed){if(!lastMove.value)runOnJS(actionTraceUi)(next.id,at,tag+\":first-move\",serial.value,0,at-began.value);lastMove.value=at;}if(moving.value&&!next.touching&&previous.touching)runOnJS(actionTraceUi)(next.id,at,tag+\":release\",serial.value);if(moving.value&&!next.touching&&(value===0||value===1)){moving.value=false;runOnJS(actionTraceUi)(next.id,at,tag+\":settled\",serial.value,Math.round(value),at-began.value);}if(!next.touching)pressedAt.value=0;previousPosition.value=value;})"};
      scope[4] = value4;
      return void 0;
    }, env);
  }

  // F18133 · useDrawerTrace
  function make18133(env) {
    return H.capture(function useDrawerTrace(arg1, arg2, arg3, arg4, arg5) {
      const value = env[5];
      value(arg1, "left", arg2, arg4, arg5);
      value(arg1, "right", arg3, arg4, arg5);
      return void 0;
    }, env);
  }

  // F18134 · useDrawerSideTrace
  function make18134(env) {
    return H.capture(function useDrawerSideTrace(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      r7 = env;
      r6 = H.scope(env);
      r15 = arg2;
      r6[0] = r15;
      r18 = arg5;
      r6[1] = r18;
      r13 = r7[0];
      r12 = r7[1];
      r4 = r12[1];
      r2 = void 0;
      r4 = Reflect.apply(r13, r2, [r4]);
      r4 = r4.useSharedValue;
      r0 = 0;
      r5 = Reflect.apply(r4, r2, [r0]);
      r6[2] = r5;
      r4 = r12[1];
      r4 = Reflect.apply(r13, r2, [r4]);
      r4 = r4.useSharedValue;
      r9 = Reflect.apply(r4, r2, [r0]);
      r6[3] = r9;
      r4 = r12[1];
      r4 = Reflect.apply(r13, r2, [r4]);
      r4 = r4.useSharedValue;
      r1 = false;
      r10 = Reflect.apply(r4, r2, [r1]);
      r6[4] = r10;
      r4 = r12[1];
      r4 = Reflect.apply(r13, r2, [r4]);
      r4 = r4.useSharedValue;
      r14 = Reflect.apply(r4, r2, [r0]);
      r4 = r12[1];
      r4 = Reflect.apply(r13, r2, [r4]);
      r4 = r4.useSharedValue;
      r8 = Reflect.apply(r4, r2, [r0]);
      r4 = r12[1];
      r4 = Reflect.apply(r13, r2, [r4]);
      r4 = r4.useSharedValue;
      r4 = Reflect.apply(r4, r2, [r0]);
      r6[5] = r4;
      r11 = r12[1];
      r11 = Reflect.apply(r13, r2, [r11]);
      r11 = r11.useSharedValue;
      r11 = Reflect.apply(r11, r2, [r0]);
      r6[6] = r11;
      r16 = r7[2];
      r17 = r16.useEffect;
      r16 = [];
      r16[0] = r4;
      r16[1] = r18;
      r16[2] = r10;
      r16[3] = r11;
      r16[4] = r5;
      r16[5] = r9;
      r16[6] = r15;
      r6 = make28710(r6);
      r6 = Reflect.apply(r17, r2, [r6, r16]);
      r6 = r12[1];
      r6 = Reflect.apply(r13, r2, [r6]);
      r6 = r6.useAnimatedReaction;
      r16 = r7[3];
      r17 = [];
      r17[0] = r16;
      r17[1] = r5;
      r5 = arg3;
      r17[2] = r5;
      r5 = arg4;
      r17[3] = r5;
      r5 = H.scope(null);
      r5[0] = r2;
      r5[1] = r2;
      r5[2] = r2;
      r18 = r17;
      r16 = H.begin(r18);
      r17 = r18;
      step = H.next(r16); if (step) { r19 = step.value; } else { r16 = r19 = void 0; };
      r17 = r16;
      r1 = r17 === r2;
      r17 = void 0;
      if (!(r1)) {
        r17 = r19;
      }
      r21 = void 0;
      if (!(r1)) {
        r19 = r18;
        step = H.next(r16); if (step) { r19 = step.value; } else { r16 = r19 = void 0; };
        r20 = r16;
        r3 = r20 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r19;
          r1 = r3;
        }
      }
      r5[0] = r21;
      r20 = void 0;
      if (!(r1)) {
        r19 = r18;
        step = H.next(r16); if (step) { r19 = step.value; } else { r16 = r19 = void 0; };
        r22 = r16;
        r3 = r22 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r19;
          r1 = r3;
        }
      }
      r5[1] = r20;
      r19 = void 0;
      if (!(r1)) {
        step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
        r22 = r16;
        r3 = r22 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r18;
          r1 = r3;
        }
      }
      r5[2] = r19;
      if (!(r1)) {
        H.close(r16, false);
      }
      r16 = arg1;
      r5 = make34955(r5);
      r18 = [];
      r18[0] = r21;
      r18[1] = r20;
      r18[2] = r19;
      r5.__closure = r18;
      r0 = 12692555495389.0;
      r5.__workletHash = r0;
      r5.__initData = r17;
      r17 = r7[4];
      r7 = [];
      r7[0] = r17;
      r7[1] = r16;
      r7[2] = r15;
      r7[3] = r14;
      r14 = r12[1];
      r14 = Reflect.apply(r13, r2, [r14]);
      r14 = r14.runOnJS;
      r7[4] = r14;
      r12 = r12[2];
      r12 = Reflect.apply(r13, r2, [r12]);
      r12 = r12.actionTraceUi;
      r7[5] = r12;
      r7[6] = r11;
      r7[7] = r10;
      r7[8] = r9;
      r7[9] = r8;
      r7[10] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r4[7] = r2;
      r4[8] = r2;
      r4[9] = r2;
      r19 = r7;
      r8 = H.begin(r19);
      r7 = r19;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r18 = void 0;
      if (!(r1)) {
        r9 = r19;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r9;
          r1 = r3;
        }
      }
      r4[0] = r18;
      r17 = void 0;
      if (!(r1)) {
        r9 = r19;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r9;
          r1 = r3;
        }
      }
      r4[1] = r17;
      r16 = void 0;
      if (!(r1)) {
        r9 = r19;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r9;
          r1 = r3;
        }
      }
      r4[2] = r16;
      r15 = void 0;
      if (!(r1)) {
        r9 = r19;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r9;
          r1 = r3;
        }
      }
      r4[3] = r15;
      r14 = void 0;
      if (!(r1)) {
        r9 = r19;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r9;
          r1 = r3;
        }
      }
      r4[4] = r14;
      r13 = void 0;
      if (!(r1)) {
        r9 = r19;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r9;
          r1 = r3;
        }
      }
      r4[5] = r13;
      r12 = void 0;
      if (!(r1)) {
        r9 = r19;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r9;
          r1 = r3;
        }
      }
      r4[6] = r12;
      r11 = void 0;
      if (!(r1)) {
        r9 = r19;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r9;
          r1 = r3;
        }
      }
      r4[7] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r19;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r20 = r8;
        r3 = r20 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[8] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r19 = step.value; } else { r8 = r19 = void 0; };
        r20 = r8;
        r3 = r20 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r19;
          r1 = r3;
        }
      }
      r4[9] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make34956(r4);
      r8 = [];
      r8[0] = r18;
      r8[1] = r17;
      r8[2] = r16;
      r8[3] = r15;
      r8[4] = r14;
      r8[5] = r13;
      r8[6] = r12;
      r8[7] = r11;
      r8[8] = r10;
      r8[9] = r9;
      r4.__closure = r8;
      r0 = 8846964535842.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r4 = Reflect.apply(r6, r2, [r5, r4]);
      return r2;
    }, env);
  }

  // F28710
  function make28710(env) {
    return H.capture(function fn28710() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r5 = r2[2];
      r3 = r2[1];
      r0 = 0;
      r4 = 0;
      if (r3) {
        r3 = env.p;
        r7 = r3[0];
        r6 = r3[1];
        r6 = r6[2];
        r1 = void 0;
        r6 = Reflect.apply(r7, r1, [r6]);
        r7 = r6.actionTraceTargetEnabled;
        r6 = r2[0];
        r6 = Reflect.apply(r7, r1, [r6]);
        r4 = 0;
        if (r6) {
          r6 = r3[0];
          r3 = r3[1];
          r3 = r3[2];
          r3 = Reflect.apply(r6, r1, [r3]);
          r3 = r3.actionTraceStartedAt;
          r4 = Reflect.apply(r3, r1, []);
        }
      }
      r3 = make34954(r2);
      r5.value = r4;
      r4 = r2[3];
      r4.value = r0;
      r4 = r2[4];
      r1 = false;
      r4.value = r1;
      r4 = r2[5];
      r4.value = r0;
      r2 = r2[6];
      r2.value = r0;
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[2];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.subscribeActionTraceState;
      r2 = Reflect.apply(r2, r1, [r3]);
      return r2;
    }, env);
  }

  // F34954 · update
  function make34954(env) {
    return H.capture(function update() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r4 = r2[2];
      r5 = r2[1];
      r0 = 0;
      r3 = 0;
      if (r5) {
        r5 = env.p;
        r6 = r5[0];
        r5 = r5[1];
        r7 = r5[2];
        r1 = void 0;
        r7 = Reflect.apply(r6, r1, [r7]);
        r8 = r7.actionTraceTargetEnabled;
        r7 = r2[0];
        r7 = Reflect.apply(r8, r1, [r7]);
        r3 = 0;
        if (r7) {
          r5 = r5[2];
          r5 = Reflect.apply(r6, r1, [r5]);
          r5 = r5.actionTraceStartedAt;
          r3 = Reflect.apply(r5, r1, []);
        }
      }
      r4.value = r3;
      r3 = r2[3];
      r3.value = r0;
      r3 = r2[4];
      r1 = false;
      r3.value = r1;
      r3 = r2[5];
      r3.value = r0;
      r2 = r2[6];
      r2.value = r0;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F34955 · useDrawerTraceTs1
  function make34955(env) {
    return H.capture(function useDrawerTraceTs1() {
      const value = {id: null, position: null, touching: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.id = get_value;
      const value3 = env[1];
      const get_value2 = value3.value;
      value.position = get_value2;
      const value4 = env[2];
      const get_value3 = value4.value;
      value.touching = get_value3;
      return value;
    }, env);
  }

  // F34956 · useDrawerTraceTs2
  function make34956(env) {
    return H.capture(function useDrawerTraceTs2(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg1;
            r4 = r10.id;
            if (r4) { block = 15; continue; }
            r2 = void 0;
            return r2;
          case 15:
            r5 = env;
            r11 = arg2;
            r4 = globalThis;
            r7 = H.globalValue("Date");
            r6 = r7.now;
            r8 = Reflect.apply(r6, r7, []);
            r13 = r5[0];
            r12 = r5[1];
            r6 = H.globalValue("HermesInternal");
            r9 = r6.concat;
            r7 = ":";
            r6 = "drawer:";
            r12 = Reflect.apply(r9, r6, [r13, r7, r12]);
            if (!r11) { block = 887; continue; }
            r7 = r11.id;
            r6 = r10.id;
            if (!(r7 === r6)) { block = 887; continue; }
            r6 = r10.position;
            r0 = 0.001;
            r2 = r6 < r0;
            r0 = 0;
            r7 = 0;
            if (r2) { block = 156; continue; }
            r6 = r10.position;
            r1 = 0.999;
            r2 = r6 > r1;
            r6 = 1;
            if (r2) { block = 153; continue; }
            r6 = r10.position;
          case 153:
            r7 = r6;
          case 156:
            r14 = H.globalValue("Math");
            r13 = r14.abs;
            r6 = r5[2];
            r9 = r6.value;
            r9 = r7 - r9;
            r9 = Reflect.apply(r13, r14, [r9]);
            r1 = 0.0001;
            r2 = r9 > r1;
            r9 = r10.touching;
            if (!r9) { block = 315; continue; }
            r9 = r11.touching;
            if (r9) { block = 315; continue; }
            r9 = r5[5];
            r9.value = r8;
            r9 = r5[6];
            r13 = r9.value;
            if (!r13) { block = 315; continue; }
            r14 = r5[3];
            r13 = r5[4];
            r3 = void 0;
            r16 = Reflect.apply(r14, r3, [r13]);
            r15 = r10.id;
            r13 = H.globalValue("HermesInternal");
            r17 = r13.concat;
            r14 = ":interrupted";
            r13 = "";
            r24 = Reflect.apply(r17, r13, [r12, r14]);
            r13 = r5[7];
            r23 = r13.value;
            r27 = void 0;
            r26 = r15;
            r25 = r8;
            r13 = Reflect.apply(r16, r27, [r26, r25, r24, r23]);
            r3 = false;
            r9.value = r3;
          case 315:
            if (!r2) { block = 520; continue; }
            r13 = r5[6];
            r9 = r13.value;
            if (r9) { block = 520; continue; }
            r9 = r5[7];
            r14 = r9.value;
            r1 = 1;
            r14 = r14 + r1;
            r9.value = r14;
            r3 = true;
            r13.value = r3;
            r13 = r5[8];
            r13.value = r0;
            r13 = r5[9];
            r15 = r10.touching;
            r14 = r8;
            if (!r15) { block = 412; continue; }
            r15 = r5[5];
            r16 = r15.value;
            r14 = r8;
            if (!r16) { block = 412; continue; }
            r14 = r15.value;
          case 412:
            r13.value = r14;
            r15 = r5[3];
            r14 = r5[4];
            r3 = void 0;
            r17 = Reflect.apply(r15, r3, [r14]);
            r16 = r10.id;
            r15 = r13.value;
            r13 = H.globalValue("HermesInternal");
            r18 = r13.concat;
            r14 = ":begin";
            r13 = "";
            r14 = Reflect.apply(r18, r13, [r12, r14]);
            r13 = r9.value;
            r18 = r10.touching;
            r9 = "motion";
            if (!r18) { block = 492; continue; }
            r9 = "gesture";
          case 492:
            r27 = void 0;
            r26 = r16;
            r25 = r15;
            r24 = r14;
            r23 = r13;
            r22 = 0;
            r21 = 0;
            r20 = r9;
            r19 = r8;
            r9 = Reflect.apply(r17, r27, [r26, r25, r24, r23, r22, r21, r20, r19]);
          case 520:
            if (!r2) { block = 624; continue; }
            r9 = r5[8];
            r13 = r9.value;
            if (r13) { block = 618; continue; }
            r14 = r5[3];
            r13 = r5[4];
            r2 = void 0;
            r17 = Reflect.apply(r14, r2, [r13]);
            r16 = r10.id;
            r13 = H.globalValue("HermesInternal");
            r15 = r13.concat;
            r14 = ":first-move";
            r13 = "";
            r24 = Reflect.apply(r15, r13, [r12, r14]);
            r13 = r5[7];
            r23 = r13.value;
            r13 = r5[9];
            r13 = r13.value;
            r21 = r8 - r13;
            r27 = void 0;
            r26 = r16;
            r25 = r8;
            r22 = 0;
            r13 = Reflect.apply(r17, r27, [r26, r25, r24, r23, r22, r21]);
          case 618:
            r9.value = r8;
          case 624:
            r9 = r5[6];
            r13 = r9.value;
            if (!r13) { block = 722; continue; }
            r13 = r10.touching;
            if (r13) { block = 722; continue; }
            r11 = r11.touching;
            if (!r11) { block = 722; continue; }
            r13 = r5[3];
            r11 = r5[4];
            r2 = void 0;
            r15 = Reflect.apply(r13, r2, [r11]);
            r14 = r10.id;
            r11 = H.globalValue("HermesInternal");
            r16 = r11.concat;
            r13 = ":release";
            r11 = "";
            r24 = Reflect.apply(r16, r11, [r12, r13]);
            r11 = r5[7];
            r23 = r11.value;
            r27 = void 0;
            r26 = r14;
            r25 = r8;
            r11 = Reflect.apply(r15, r27, [r26, r25, r24, r23]);
          case 722:
            r11 = r9.value;
            if (!r11) { block = 858; continue; }
            r11 = r10.touching;
            if (r11) { block = 858; continue; }
            if (r7 === r0) { block = 753; continue; }
            r1 = 1;
            if (!(r7 === r1)) { block = 858; continue; }
          case 753:
            r2 = false;
            r9.value = r2;
            r11 = r5[3];
            r9 = r5[4];
            r2 = void 0;
            r16 = Reflect.apply(r11, r2, [r9]);
            r15 = r10.id;
            r9 = H.globalValue("HermesInternal");
            r13 = r9.concat;
            r11 = ":settled";
            r9 = "";
            r24 = Reflect.apply(r13, r9, [r12, r11]);
            r9 = r5[7];
            r23 = r9.value;
            r11 = H.globalValue("Math");
            r9 = r11.round;
            r22 = Reflect.apply(r9, r11, [r7]);
            r9 = r5[9];
            r9 = r9.value;
            r21 = r8 - r9;
            r27 = void 0;
            r26 = r15;
            r25 = r8;
            r9 = Reflect.apply(r16, r27, [r26, r25, r24, r23, r22, r21]);
          case 858:
            r9 = r10.touching;
            if (r9) { block = 877; continue; }
            r9 = r5[5];
            r9.value = r0;
          case 877:
            r6.value = r7;
            r2 = void 0;
            return r2;
          case 887:
            r7 = r5[2];
            r6 = r10.position;
            r7.value = r6;
            r6 = r5[3];
            r5 = r5[4];
            r2 = void 0;
            r7 = Reflect.apply(r6, r2, [r5]);
            r6 = r10.id;
            r5 = H.globalValue("HermesInternal");
            r11 = r5.concat;
            r9 = ":initial";
            r5 = "";
            r24 = Reflect.apply(r11, r5, [r12, r9]);
            r9 = H.globalValue("Math");
            r4 = r9.round;
            r10 = r10.position;
            r0 = 1000;
            r0 = r10 * r0;
            r23 = Reflect.apply(r4, r9, [r0]);
            r27 = void 0;
            r26 = r6;
            r25 = r8;
            r4 = Reflect.apply(r7, r27, [r26, r25, r24, r23]);
            return r2;
        }
      }
    }, env);
  }

  return make2732(void 0);
};
