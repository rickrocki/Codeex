// Metro 2884 · ReasoningEffortSlider
module.exports = function(H) {
  // F2885
  function make2885(env) {
    return H.capture(function module2884(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make18649(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18650(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[5];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const value16 = dependencies[8];
      const imported11 = metroRequire(value16);
      const get_EFFORT_TRACK_HEIGHT = imported11.EFFORT_TRACK_HEIGHT;
      const value17 = get_EFFORT_TRACK_HEIGHT + 8;
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      const get_EFFORT_TRACK_HEIGHT2 = imported12.EFFORT_TRACK_HEIGHT;
      const value19 = value17 - get_EFFORT_TRACK_HEIGHT2;
      scope[8] = 4;
      const value20 = {code: "(function ReasoningEffortSliderTsx1(){let[clock,rate,phaseOffset,index,count,brightness,width,size]=this.__closure;const cycle=(clock.value*rate+phaseOffset)%1;const fade=cycle<0.06?cycle/0.06:cycle>0.94?(1-cycle)/0.06:1;const shown=index<count.value?1:0;return{opacity:fade*brightness*shown,transform:[{translateX:width.value*(1-cycle)-size/2}]};})"};
      scope[9] = value20;
      const value21 = {code: "(function ReasoningEffortSliderTsx2(){let[effortOffset,widthShared,position]=this.__closure;return effortOffset(widthShared.value,position.value);})"};
      scope[11] = value21;
      const value22 = {code: "(function ReasoningEffortSliderTsx3(){let[effortStarCount,position]=this.__closure;return effortStarCount(position.value);})"};
      scope[12] = value22;
      const value23 = {code: "(function ReasoningEffortSliderTsx4(){let[effortSpeed,position]=this.__closure;return effortSpeed(position.value);})"};
      scope[13] = value23;
      const value24 = {code: "(function ReasoningEffortSliderTsx5(pct){let[position]=this.__closure;position.value=Math.max(0,Math.min(1,pct));})"};
      scope[14] = value24;
      const value25 = {code: "(function ReasoningEffortSliderTsx6(frame){let[slowMotion,EFFORT_REDUCED_MOTION_SLOWDOWN,starClock,speedShared,STAR_CLOCK_SCALE]=this.__closure;var _frame$timeSincePrevi;const dt=(_frame$timeSincePrevi=frame.timeSincePreviousFrame)!==null&&_frame$timeSincePrevi!==void 0?_frame$timeSincePrevi:16;const slow=slowMotion.value===1?1/EFFORT_REDUCED_MOTION_SLOWDOWN:1;starClock.value=(starClock.value+dt*speedShared.value*STAR_CLOCK_SCALE*slow)%100000;})"};
      scope[15] = value25;
      const value26 = {code: "(function ReasoningEffortSliderTsx7(pct,velocityX=0){let[effortIndexFromFling,count,widthShared,effortPctFromIndex,position,withTiming,Easing,runOnJS,settle]=this.__closure;const index=effortIndexFromFling(pct,count,velocityX,widthShared.value);const snapped=effortPctFromIndex(index,count);position.value=withTiming(snapped,{duration:180,easing:Easing.out(Easing.cubic)});runOnJS(settle)(index,snapped);})"};
      scope[16] = value26;
      const value27 = {code: "(function ReasoningEffortSliderTsx8(localX){let[commitPct,effortPctAt,widthShared]=this.__closure;commitPct(effortPctAt(localX,widthShared.value));})"};
      scope[17] = value27;
      const value28 = {code: "(function ReasoningEffortSliderTsx9(event){let[pressing,releaseVelocity,runOnJS,stopFrames,cancelAnimation,position,effortPctAt,widthShared,effortIndexFromPct,count,lastNotifiedIndex,notifyIndex]=this.__closure;pressing.value=1;releaseVelocity.value=0;runOnJS(stopFrames)();cancelAnimation(position);const pct=effortPctAt(event.x,widthShared.value);const index=effortIndexFromPct(pct,count);if(index!==lastNotifiedIndex.value){lastNotifiedIndex.value=index;runOnJS(notifyIndex)(index,false);}})"};
      scope[18] = value28;
      const value29 = {code: "(function ReasoningEffortSliderTsx10(event){let[activated,runOnJS,notifyIndex,effortIndexFromPct,effortPctAt,widthShared,count,applyPosition]=this.__closure;activated.value=1;runOnJS(notifyIndex)(effortIndexFromPct(effortPctAt(event.x,widthShared.value),count));applyPosition(effortPctAt(event.x,widthShared.value));})"};
      scope[19] = value29;
      const value30 = {code: "(function ReasoningEffortSliderTsx11(event){let[effortPctAt,widthShared,applyPosition,releaseVelocity,effortIndexFromPct,count,lastNotifiedIndex,runOnJS,notifyIndex]=this.__closure;const pct=effortPctAt(event.x,widthShared.value);applyPosition(pct);releaseVelocity.value=Number.isFinite(event.velocityX)?event.velocityX:0;const index=effortIndexFromPct(pct,count);if(index!==lastNotifiedIndex.value){lastNotifiedIndex.value=index;runOnJS(notifyIndex)(index);}})"};
      scope[20] = value30;
      const value31 = {code: "(function ReasoningEffortSliderTsx12(){let[pressing,activated,commitPct,position,releaseVelocity]=this.__closure;pressing.value=0;const didDrag=activated.value===1;activated.value=0;if(didDrag)commitPct(position.value,releaseVelocity.value);})"};
      scope[21] = value31;
      const value32 = {code: "(function ReasoningEffortSliderTsx13(event,success){let[pressing,runOnJS,stopFrames,commitAt]=this.__closure;if(!success)return;pressing.value=0;runOnJS(stopFrames)();commitAt(event.x);})"};
      scope[22] = value32;
      const value33 = {code: "(function ReasoningEffortSliderTsx14(){let[fillWidth]=this.__closure;return{width:fillWidth.value};})"};
      scope[23] = value33;
      const value34 = {code: "(function ReasoningEffortSliderTsx15(){let[effortFillMix,position]=this.__closure;return{opacity:effortFillMix(position.value).violet};})"};
      scope[24] = value34;
      const value35 = {code: "(function ReasoningEffortSliderTsx16(){let[effortFillMix,position]=this.__closure;return{opacity:effortFillMix(position.value).deep};})"};
      scope[25] = value35;
      const value36 = {code: "(function ReasoningEffortSliderTsx17(){let[effortOffset,widthShared,position]=this.__closure;return{left:effortOffset(widthShared.value,position.value)};})"};
      scope[26] = value36;
      const value37 = {code: "(function ReasoningEffortSliderTsx18(){let[effortEnergy,position]=this.__closure;return{opacity:effortEnergy(position.value)};})"};
      scope[27] = value37;
      const value38 = {code: "(function ReasoningEffortSliderTsx19(){let[effortEnergy,position]=this.__closure;const energy=effortEnergy(position.value);return{opacity:energy,shadowOpacity:energy*0.5,shadowRadius:energy*16};})"};
      scope[28] = value38;
      const value39 = {code: "(function ReasoningEffortSliderTsx20(){let[starCountShared,effortStarLayerOpacity,position]=this.__closure;return{opacity:starCountShared.value>0?effortStarLayerOpacity(position.value):0};})"};
      scope[29] = value39;
      const value40 = {code: "(function ReasoningEffortSliderTsx21(){let[widthShared,sweepProgress]=this.__closure;return{transform:[{translateX:widthShared.value*(1-2*sweepProgress.value)}]};})"};
      scope[30] = value40;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value41 = {container: null, inlineContainer: null, heading: null, title: null, value: null, touchArea: null, hidden: null, track: null, halo: null, clip: null, fillInner: null, layer: null, sweep: null, starDot: null, tick: null, knob: null, empty: null};
      const value42 = {paddingHorizontal: 12, paddingTop: 12, paddingBottom: 14};
      value41.container = value42;
      const value43 = {paddingTop: 2, paddingBottom: 8};
      value41.inlineContainer = value43;
      const value44 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 10};
      value41.heading = value44;
      const value45 = {fontSize: 13, lineHeight: 18, fontWeight: "500"};
      value41.title = value45;
      const value46 = {flexShrink: 1, fontSize: 14, lineHeight: 20, fontWeight: "600"};
      value41.value = value46;
      const value47 = {height: null, justifyContent: "center", overflow: "visible"};
      value47.height = value17;
      value41.touchArea = value47;
      const value48 = {opacity: 0};
      value41.hidden = value48;
      const value49 = {position: "absolute", left: 0, right: 0, height: null, borderRadius: null};
      const value50 = dependencies[8];
      const imported13 = metroRequire(value50);
      const get_EFFORT_TRACK_HEIGHT3 = imported13.EFFORT_TRACK_HEIGHT;
      value49.height = get_EFFORT_TRACK_HEIGHT3;
      const value51 = dependencies[8];
      const imported14 = metroRequire(value51);
      const get_EFFORT_TRACK_HEIGHT4 = imported14.EFFORT_TRACK_HEIGHT;
      const value52 = get_EFFORT_TRACK_HEIGHT4 / 2;
      value49.borderRadius = value52;
      value41.track = value49;
      const value53 = {shadowOffset: null, elevation: 2};
      const value54 = {width: 0, height: 0};
      value53.shadowOffset = value54;
      value41.halo = value53;
      const value55 = {position: "absolute", left: 0, top: null, height: null, borderTopLeftRadius: null, borderBottomLeftRadius: null, overflow: "hidden"};
      const value56 = value19 / 2;
      value55.top = value56;
      const value57 = dependencies[8];
      const imported15 = metroRequire(value57);
      const get_EFFORT_TRACK_HEIGHT5 = imported15.EFFORT_TRACK_HEIGHT;
      value55.height = get_EFFORT_TRACK_HEIGHT5;
      const value58 = dependencies[8];
      const imported16 = metroRequire(value58);
      const get_EFFORT_TRACK_HEIGHT6 = imported16.EFFORT_TRACK_HEIGHT;
      const value59 = get_EFFORT_TRACK_HEIGHT6 / 2;
      value55.borderTopLeftRadius = value59;
      const value60 = dependencies[8];
      const imported17 = metroRequire(value60);
      const get_EFFORT_TRACK_HEIGHT7 = imported17.EFFORT_TRACK_HEIGHT;
      const value61 = get_EFFORT_TRACK_HEIGHT7 / 2;
      value55.borderBottomLeftRadius = value61;
      value41.clip = value55;
      const value62 = {position: "absolute", left: 0, top: 0, height: null};
      const value63 = dependencies[8];
      const imported18 = metroRequire(value63);
      const get_EFFORT_TRACK_HEIGHT8 = imported18.EFFORT_TRACK_HEIGHT;
      value62.height = get_EFFORT_TRACK_HEIGHT8;
      value41.fillInner = value62;
      const value64 = {position: "absolute", left: 0, top: 0, right: 0, bottom: 0};
      value41.layer = value64;
      const value65 = {position: "absolute", top: 0, bottom: 0, left: 0};
      value41.sweep = value65;
      const value66 = {position: "absolute", left: 0, shadowOpacity: 0.85, shadowRadius: 4, elevation: 2};
      value41.starDot = value66;
      const value67 = {position: "absolute", top: "50%", marginLeft: -1.5, marginTop: -1.5, width: 3, height: 3, borderRadius: 2, opacity: 0.3};
      value41.tick = value67;
      const value68 = {position: "absolute", top: null, marginLeft: null, width: null, height: null, borderRadius: null, backgroundColor: null, shadowColor: null, shadowOpacity: 0.34, shadowRadius: 5, shadowOffset: null, elevation: 4};
      const value69 = dependencies[8];
      const imported19 = metroRequire(value69);
      const get_EFFORT_KNOB_SIZE = imported19.EFFORT_KNOB_SIZE;
      const value70 = value17 - get_EFFORT_KNOB_SIZE;
      const value71 = value70 / 2;
      value68.top = value71;
      const value72 = dependencies[8];
      const imported20 = metroRequire(value72);
      const get_EFFORT_KNOB_RADIUS = imported20.EFFORT_KNOB_RADIUS;
      const value73 = -get_EFFORT_KNOB_RADIUS;
      value68.marginLeft = value73;
      const value74 = dependencies[8];
      const imported21 = metroRequire(value74);
      const get_EFFORT_KNOB_SIZE2 = imported21.EFFORT_KNOB_SIZE;
      value68.width = get_EFFORT_KNOB_SIZE2;
      const value75 = dependencies[8];
      const imported22 = metroRequire(value75);
      const get_EFFORT_KNOB_SIZE3 = imported22.EFFORT_KNOB_SIZE;
      value68.height = get_EFFORT_KNOB_SIZE3;
      const value76 = dependencies[8];
      const imported23 = metroRequire(value76);
      const get_EFFORT_KNOB_RADIUS2 = imported23.EFFORT_KNOB_RADIUS;
      value68.borderRadius = get_EFFORT_KNOB_RADIUS2;
      const value77 = dependencies[16];
      const imported24 = metroRequire(value77);
      const get_colors = imported24.colors;
      const get_white = get_colors.white;
      value68.backgroundColor = get_white;
      const value78 = dependencies[17];
      const imported25 = metroRequire(value78);
      const get_ink = imported25.ink;
      const get_shadow = get_ink.shadow;
      value68.shadowColor = get_shadow;
      const value79 = {width: 0, height: 1};
      value68.shadowOffset = value79;
      value41.knob = value68;
      const value80 = {fontSize: 13, paddingHorizontal: 16, paddingVertical: 16};
      value41.empty = value80;
      const value81 = Reflect.apply(get_create, get_StyleSheet, [value41]);
      scope[31] = value81;
      return void 0;
    }, env);
  }

  // F18649 · Star
  function make18649(env) {
    return H.capture(function Star(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r10 = arg1;
            r9 = r14[0];
            r7 = r14[1];
            r6 = r7[9];
            r4 = void 0;
            r6 = Reflect.apply(r9, r4, [r6]);
            r6 = r6.c;
            r0 = 9;
            r8 = Reflect.apply(r6, r4, [r0]);
            r18 = r10.index;
            r20 = r10.rate;
            r13 = r10.size;
            r12 = r10.brightness;
            r16 = r10.top;
            r17 = r10.count;
            r21 = r10.clock;
            r6 = r10.width;
            r15 = r10.color;
            r11 = r10.shadowOff;
            r7 = r7[8];
            r7 = Reflect.apply(r9, r4, [r7]);
            r7 = r7.effortStarPhase;
            r19 = Reflect.apply(r7, r4, [r18]);
            r7 = r14[5];
            r9 = r7.useAnimatedStyle;
            r22 = r14[9];
            r10 = [];
            r10[0] = r22;
            r10[1] = r21;
            r10[2] = r20;
            r10[3] = r19;
            r10[4] = r18;
            r10[5] = r17;
            r10[6] = r12;
            r10[7] = r6;
            r10[8] = r13;
            r6 = H.scope(null);
            r6[0] = r4;
            r6[1] = r4;
            r6[2] = r4;
            r6[3] = r4;
            r6[4] = r4;
            r6[5] = r4;
            r6[6] = r4;
            r6[7] = r4;
            r25 = r10;
            r12 = H.begin(r25);
            r10 = r25;
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r10 = r12;
            r3 = r10 === r4;
            r10 = void 0;
            if (r3) { block = 232; continue; }
            r10 = r17;
          case 232:
            r24 = void 0;
            if (r3) { block = 265; continue; }
            r17 = r25;
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r18 = r12;
            r5 = r18 === r4;
            r24 = void 0;
            r3 = r5;
            if (r5) { block = 265; continue; }
            r24 = r17;
            r3 = r5;
          case 265:
            r6[0] = r24;
            r23 = void 0;
            if (r3) { block = 302; continue; }
            r17 = r25;
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r18 = r12;
            r5 = r18 === r4;
            r23 = void 0;
            r3 = r5;
            if (r5) { block = 302; continue; }
            r23 = r17;
            r3 = r5;
          case 302:
            r6[1] = r23;
            r22 = void 0;
            if (r3) { block = 339; continue; }
            r17 = r25;
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r18 = r12;
            r5 = r18 === r4;
            r22 = void 0;
            r3 = r5;
            if (r5) { block = 339; continue; }
            r22 = r17;
            r3 = r5;
          case 339:
            r6[2] = r22;
            r21 = void 0;
            if (r3) { block = 376; continue; }
            r17 = r25;
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r18 = r12;
            r5 = r18 === r4;
            r21 = void 0;
            r3 = r5;
            if (r5) { block = 376; continue; }
            r21 = r17;
            r3 = r5;
          case 376:
            r6[3] = r21;
            r20 = void 0;
            if (r3) { block = 413; continue; }
            r17 = r25;
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r18 = r12;
            r5 = r18 === r4;
            r20 = void 0;
            r3 = r5;
            if (r5) { block = 413; continue; }
            r20 = r17;
            r3 = r5;
          case 413:
            r6[4] = r20;
            r19 = void 0;
            if (r3) { block = 450; continue; }
            r17 = r25;
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r18 = r12;
            r5 = r18 === r4;
            r19 = void 0;
            r3 = r5;
            if (r5) { block = 450; continue; }
            r19 = r17;
            r3 = r5;
          case 450:
            r6[5] = r19;
            r18 = void 0;
            if (r3) { block = 487; continue; }
            r17 = r25;
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r26 = r12;
            r5 = r26 === r4;
            r18 = void 0;
            r3 = r5;
            if (r5) { block = 487; continue; }
            r18 = r17;
            r3 = r5;
          case 487:
            r6[6] = r18;
            r17 = void 0;
            if (r3) { block = 521; continue; }
            step = H.next(r12); if (step) { r25 = step.value; } else { r12 = r25 = void 0; };
            r26 = r12;
            r5 = r26 === r4;
            r17 = void 0;
            r3 = r5;
            if (r5) { block = 521; continue; }
            r17 = r25;
            r3 = r5;
          case 521:
            r6[7] = r17;
            if (r3) { block = 531; continue; }
            H.close(r12, false);
          case 531:
            r6 = make35311(r6);
            r12 = [];
            r12[0] = r24;
            r12[1] = r23;
            r12[2] = r22;
            r12[3] = r21;
            r12[4] = r20;
            r12[5] = r19;
            r12[6] = r18;
            r12[7] = r17;
            r6.__closure = r12;
            r0 = 14181149222922.0;
            r6.__workletHash = r0;
            r6.__initData = r10;
            r10 = Reflect.apply(r9, r4, [r6]);
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r12 = r6.concat;
            r9 = "%";
            r6 = "";
            r12 = Reflect.apply(r12, r6, [r16, r9]);
            r6 = -r13;
            r0 = 2;
            r2 = r6 / r0;
            r6 = r8[0];
            if (!(r6 === r15)) { block = 682; continue; }
            r6 = r8[1];
            if (!(r6 === r13)) { block = 682; continue; }
            r6 = r8[2];
            if (!(r6 === r12)) { block = 682; continue; }
            r6 = r8[3];
            if (!(r6 === r2)) { block = 682; continue; }
            r9 = r8[4];
            block = 754; continue;
          case 682:
            r6 = {top: null, width: null, height: null, marginTop: null, borderRadius: null, backgroundColor: null, shadowColor: null};
            r6.top = r12;
            r6.width = r13;
            r6.height = r13;
            r6.marginTop = r2;
            r6.borderRadius = r13;
            r6.backgroundColor = r15;
            r6.shadowColor = r15;
            r1 = 0;
            r8[r1] = r15;
            r1 = 1;
            r8[r1] = r13;
            r8[r0] = r12;
            r0 = 3;
            r8[r0] = r2;
            r0 = 4;
            r8[r0] = r6;
            r9 = r6;
          case 754:
            r6 = r8[5];
            if (!(r6 === r11)) { block = 784; continue; }
            r6 = r8[6];
            if (!(r6 === r10)) { block = 784; continue; }
            r6 = r8[7];
            if (!(r6 === r9)) { block = 784; continue; }
            r6 = r8[8];
            block = 884; continue;
          case 784:
            r12 = r14[7];
            r13 = r12.jsx;
            r7 = r7.default;
            r12 = r7.View;
            r7 = {pointerEvents: "none", style: null};
            r14 = r14[31];
            r15 = r14.starDot;
            r14 = [];
            r14[0] = r15;
            r14[1] = r9;
            r14[2] = r10;
            r14[3] = r11;
            r7.style = r14;
            r7 = Reflect.apply(r13, r4, [r12, r7]);
            r0 = 5;
            r8[r0] = r11;
            r0 = 6;
            r8[r0] = r10;
            r0 = 7;
            r8[r0] = r9;
            r0 = 8;
            r8[r0] = r7;
            r6 = r7;
          case 884:
            return r6;
        }
      }
    }, env);
  }

  // F18650 · ReasoningEffortSlider
  function make18650(env) {
    return H.capture(function ReasoningEffortSlider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, step;
      r25 = H.scope(env);
      r10 = arg1;
      r30 = r10.choices;
      r18 = r10.selectedEffort;
      r25[0] = r18;
      r9 = r10.position;
      r25[1] = r9;
      r47 = r10.textColor;
      r15 = r10.mutedColor;
      r25[2] = r15;
      r42 = r10.trackColor;
      r66 = r10.lowColor;
      r69 = r10.highColor;
      r67 = r10.maxColor;
      r43 = r10.glowColor;
      r11 = r10.starColor;
      r25[3] = r11;
      r59 = r10.energyColors;
      r14 = r10.showHeading;
      r4 = void 0;
      if (!(!(r14 === r4))) {
        r14 = true;
      }
      r12 = env;
      r27 = r10.shadowOff;
      r25[4] = r27;
      r20 = r10.onPreview;
      r25[5] = r20;
      r21 = r10.onSelect;
      r25[6] = r4;
      r25[7] = r4;
      r25[8] = r4;
      r25[9] = r4;
      r25[10] = r4;
      r25[11] = r4;
      r25[12] = r4;
      r25[13] = r4;
      r25[14] = r4;
      r25[15] = r4;
      r25[16] = r4;
      r25[17] = r4;
      r25[18] = r4;
      r25[19] = r4;
      r25[20] = r4;
      r25[21] = r4;
      r25[22] = r4;
      r25[23] = r4;
      r25[24] = r4;
      r25[25] = r4;
      r25[26] = r4;
      r25[27] = r4;
      r25[28] = r4;
      r25[29] = r4;
      r25[30] = r4;
      r25[31] = r4;
      r25[32] = r4;
      r25[33] = r4;
      r25[34] = r4;
      r25[35] = r4;
      r25[36] = r4;
      r25[37] = r4;
      r25[38] = r4;
      r37 = r12[0];
      r33 = r12[1];
      r10 = r33[10];
      r10 = Reflect.apply(r37, r4, [r10]);
      r10 = r10.useT;
      r13 = Reflect.apply(r10, r4, []);
      r44 = r30.length;
      r25[6] = r44;
      r34 = globalThis;
      r16 = H.globalValue("Math");
      r11 = r16.max;
      r17 = r30.findIndex;
      r10 = make29480(r25);
      r10 = Reflect.apply(r17, r30, [r10]);
      r1 = 0;
      r28 = Reflect.apply(r11, r16, [r1, r10]);
      r25[7] = r28;
      r10 = r33[8];
      r10 = Reflect.apply(r37, r4, [r10]);
      r10 = r10.effortPctFromIndex;
      r19 = Reflect.apply(r10, r4, [r28, r44]);
      r25[8] = r19;
      r11 = r12[2];
      r10 = r11.useId;
      r17 = Reflect.apply(r10, r4, []);
      r16 = r17.replace;
      r60 = "";
      r10 = new RegExp("[^A-Za-z0-9_-]", "g");
      r55 = Reflect.apply(r16, r17, [r10, r60]);
      r10 = r33[11];
      r10 = Reflect.apply(r37, r4, [r10]);
      r10 = r10.useReduceMotionPreference;
      r10 = Reflect.apply(r10, r4, []);
      r25[9] = r10;
      r16 = r11.useState;
      r17 = Reflect.apply(r16, r4, [r28]);
      r22 = r17;
      r16 = H.begin(r22);
      r17 = r22;
      step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
      r23 = r16;
      r6 = r23 === r4;
      r31 = void 0;
      if (!(r6)) {
        r31 = r17;
      }
      r25[10] = r31;
      r17 = void 0;
      if (!(r6)) {
        step = H.next(r16); if (step) { r22 = step.value; } else { r16 = r22 = void 0; };
        r23 = r16;
        r8 = r23 === r4;
        r17 = void 0;
        r6 = r8;
        if (!(r8)) {
          r17 = r22;
          r6 = r8;
        }
      }
      r25[11] = r17;
      if (!(r6)) {
        H.close(r16, false);
      }
      r16 = r11.useState;
      r17 = Reflect.apply(r16, r4, [r1]);
      r22 = r17;
      r16 = H.begin(r22);
      r17 = r22;
      step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
      r23 = r16;
      r6 = r23 === r4;
      r52 = void 0;
      if (!(r6)) {
        r52 = r17;
      }
      r25[12] = r52;
      r17 = void 0;
      if (!(r6)) {
        step = H.next(r16); if (step) { r22 = step.value; } else { r16 = r22 = void 0; };
        r23 = r16;
        r8 = r23 === r4;
        r17 = void 0;
        r6 = r8;
        if (!(r8)) {
          r17 = r22;
          r6 = r8;
        }
      }
      r25[13] = r17;
      if (!(r6)) {
        H.close(r16, false);
      }
      r6 = r52 > r1;
      r17 = r11.useRef;
      r16 = {choices: null, onSelect: null, onPreview: null, selectedIndex: null, selectedPosition: null, selectedEffort: null};
      r16.choices = r30;
      r16.onSelect = r21;
      r16.onPreview = r20;
      r16.selectedIndex = r28;
      r16.selectedPosition = r19;
      r16.selectedEffort = r18;
      r17 = Reflect.apply(r17, r4, [r16]);
      r25[14] = r17;
      r16 = {choices: null, onSelect: null, onPreview: null, selectedIndex: null, selectedPosition: null, selectedEffort: null};
      r16.choices = r30;
      r16.onSelect = r21;
      r16.onPreview = r20;
      r16.selectedIndex = r28;
      r16.selectedPosition = r19;
      r16.selectedEffort = r18;
      r17.current = r16;
      r16 = r11.useRef;
      r16 = Reflect.apply(r16, r4, [r28]);
      r25[15] = r16;
      r16 = r11.useRef;
      r16 = Reflect.apply(r16, r4, [r28]);
      r25[16] = r16;
      r16 = r11.useRef;
      r8 = null;
      r16 = Reflect.apply(r16, r4, [r8]);
      r25[17] = r16;
      r17 = r11.useRef;
      r16 = {x: null, v: 0, a: 0, target: null};
      r16.x = r19;
      r16.target = r19;
      r16 = Reflect.apply(r17, r4, [r16]);
      r25[18] = r16;
      r16 = r11.useRef;
      r3 = false;
      r16 = Reflect.apply(r16, r4, [r3]);
      r25[19] = r16;
      r23 = r12[5];
      r16 = r23.useSharedValue;
      r16 = Reflect.apply(r16, r4, [r1]);
      r25[20] = r16;
      r17 = r23.useSharedValue;
      r24 = Reflect.apply(r17, r4, [r1]);
      r25[21] = r24;
      r17 = r23.useSharedValue;
      r36 = Reflect.apply(r17, r4, [r28]);
      r25[22] = r36;
      r17 = r23.useSharedValue;
      r22 = Reflect.apply(r17, r4, [r1]);
      r25[23] = r22;
      r17 = r23.useSharedValue;
      r18 = Reflect.apply(r17, r4, [r1]);
      r25[24] = r18;
      r20 = r23.useDerivedValue;
      r17 = r12[11];
      r21 = [];
      r21[0] = r17;
      r17 = r33[8];
      r17 = Reflect.apply(r37, r4, [r17]);
      r17 = r17.effortOffset;
      r21[1] = r17;
      r21[2] = r16;
      r21[3] = r9;
      r17 = H.scope(null);
      r17[0] = r4;
      r17[1] = r4;
      r17[2] = r4;
      r38 = r21;
      r26 = H.begin(r38);
      r21 = r38;
      step = H.next(r26); if (step) { r29 = step.value; } else { r26 = r29 = void 0; };
      r21 = r26;
      r3 = r21 === r4;
      r21 = void 0;
      if (!(r3)) {
        r21 = r29;
      }
      r35 = void 0;
      if (!(r3)) {
        r29 = r38;
        step = H.next(r26); if (step) { r29 = step.value; } else { r26 = r29 = void 0; };
        r32 = r26;
        r5 = r32 === r4;
        r35 = void 0;
        r3 = r5;
        if (!(r5)) {
          r35 = r29;
          r3 = r5;
        }
      }
      r17[0] = r35;
      r32 = void 0;
      if (!(r3)) {
        r29 = r38;
        step = H.next(r26); if (step) { r29 = step.value; } else { r26 = r29 = void 0; };
        r39 = r26;
        r5 = r39 === r4;
        r32 = void 0;
        r3 = r5;
        if (!(r5)) {
          r32 = r29;
          r3 = r5;
        }
      }
      r17[1] = r32;
      r29 = void 0;
      if (!(r3)) {
        step = H.next(r26); if (step) { r38 = step.value; } else { r26 = r38 = void 0; };
        r39 = r26;
        r5 = r39 === r4;
        r29 = void 0;
        r3 = r5;
        if (!(r5)) {
          r29 = r38;
          r3 = r5;
        }
      }
      r17[2] = r29;
      if (!(r3)) {
        H.close(r26, false);
      }
      r17 = make35312(r17);
      r26 = [];
      r26[0] = r35;
      r26[1] = r32;
      r26[2] = r29;
      r17.__closure = r26;
      r0 = 4878477560987.0;
      r17.__workletHash = r0;
      r17.__initData = r21;
      r17 = Reflect.apply(r20, r4, [r17]);
      r25[25] = r17;
      r21 = r23.useDerivedValue;
      r20 = r12[12];
      r26 = [];
      r26[0] = r20;
      r20 = r33[8];
      r20 = Reflect.apply(r37, r4, [r20]);
      r20 = r20.effortStarCount;
      r26[1] = r20;
      r26[2] = r9;
      r20 = H.scope(null);
      r20[0] = r4;
      r20[1] = r4;
      r38 = r26;
      r29 = H.begin(r38);
      r26 = r38;
      step = H.next(r29); if (step) { r32 = step.value; } else { r29 = r32 = void 0; };
      r26 = r29;
      r3 = r26 === r4;
      r26 = void 0;
      if (!(r3)) {
        r26 = r32;
      }
      r35 = void 0;
      if (!(r3)) {
        r32 = r38;
        step = H.next(r29); if (step) { r32 = step.value; } else { r29 = r32 = void 0; };
        r39 = r29;
        r5 = r39 === r4;
        r35 = void 0;
        r3 = r5;
        if (!(r5)) {
          r35 = r32;
          r3 = r5;
        }
      }
      r20[0] = r35;
      r32 = void 0;
      if (!(r3)) {
        step = H.next(r29); if (step) { r38 = step.value; } else { r29 = r38 = void 0; };
        r39 = r29;
        r5 = r39 === r4;
        r32 = void 0;
        r3 = r5;
        if (!(r5)) {
          r32 = r38;
          r3 = r5;
        }
      }
      r20[1] = r32;
      if (!(r3)) {
        H.close(r29, false);
      }
      r20 = make35313(r20);
      r29 = [];
      r29[0] = r35;
      r29[1] = r32;
      r20.__closure = r29;
      r0 = 12560738153407.0;
      r20.__workletHash = r0;
      r20.__initData = r26;
      r20 = Reflect.apply(r21, r4, [r20]);
      r25[26] = r20;
      r26 = r23.useDerivedValue;
      r21 = r12[13];
      r29 = [];
      r29[0] = r21;
      r21 = r33[8];
      r21 = Reflect.apply(r37, r4, [r21]);
      r21 = r21.effortSpeed;
      r29[1] = r21;
      r29[2] = r9;
      r21 = H.scope(null);
      r21[0] = r4;
      r21[1] = r4;
      r39 = r29;
      r32 = H.begin(r39);
      r29 = r39;
      step = H.next(r32); if (step) { r35 = step.value; } else { r32 = r35 = void 0; };
      r29 = r32;
      r3 = r29 === r4;
      r29 = void 0;
      if (!(r3)) {
        r29 = r35;
      }
      r38 = void 0;
      if (!(r3)) {
        r35 = r39;
        step = H.next(r32); if (step) { r35 = step.value; } else { r32 = r35 = void 0; };
        r40 = r32;
        r5 = r40 === r4;
        r38 = void 0;
        r3 = r5;
        if (!(r5)) {
          r38 = r35;
          r3 = r5;
        }
      }
      r21[0] = r38;
      r35 = void 0;
      if (!(r3)) {
        step = H.next(r32); if (step) { r39 = step.value; } else { r32 = r39 = void 0; };
        r40 = r32;
        r5 = r40 === r4;
        r35 = void 0;
        r3 = r5;
        if (!(r5)) {
          r35 = r39;
          r3 = r5;
        }
      }
      r21[1] = r35;
      if (!(r3)) {
        H.close(r32, false);
      }
      r21 = make35314(r21);
      r32 = [];
      r32[0] = r38;
      r32[1] = r35;
      r21.__closure = r32;
      r0 = 492423559352.0;
      r21.__workletHash = r0;
      r21.__initData = r29;
      r21 = Reflect.apply(r26, r4, [r21]);
      r26 = r23.useSharedValue;
      r3 = true;
      r0 = 0;
      if (!(!(r10 === r3))) {
        r0 = 1;
      }
      r39 = Reflect.apply(r26, r4, [r0]);
      r25[27] = r39;
      r32 = r11.useEffect;
      r29 = [];
      r29[0] = r10;
      r29[1] = r39;
      r26 = make29481(r25);
      r26 = Reflect.apply(r32, r4, [r26, r29]);
      r26 = r23.useSharedValue;
      r38 = Reflect.apply(r26, r4, [r1]);
      r25[28] = r38;
      r32 = r11.useCallback;
      r29 = r12[14];
      r26 = [];
      r26[0] = r29;
      r26[1] = r9;
      r29 = H.scope(null);
      r29[0] = r4;
      r41 = r26;
      r35 = H.begin(r41);
      r26 = r41;
      step = H.next(r35); if (step) { r40 = step.value; } else { r35 = r40 = void 0; };
      r26 = r35;
      r5 = r26 === r4;
      r26 = void 0;
      if (!(r5)) {
        r26 = r40;
      }
      r40 = void 0;
      if (!(r5)) {
        step = H.next(r35); if (step) { r41 = step.value; } else { r35 = r41 = void 0; };
        r45 = r35;
        r7 = r45 === r4;
        r40 = void 0;
        r5 = r7;
        if (!(r7)) {
          r40 = r41;
          r5 = r7;
        }
      }
      r29[0] = r40;
      if (!(r5)) {
        H.close(r35, false);
      }
      r29 = make35315(r29);
      r35 = [];
      r35[0] = r40;
      r29.__closure = r35;
      r0 = 16224950784028.0;
      r29.__workletHash = r0;
      r29.__initData = r26;
      r26 = [];
      r26[0] = r9;
      r35 = Reflect.apply(r32, r4, [r29, r26]);
      r25[29] = r35;
      r32 = r11.useCallback;
      r29 = [];
      r29[0] = r35;
      r26 = make29482(r25);
      r41 = Reflect.apply(r32, r4, [r26, r29]);
      r25[30] = r41;
      r32 = r11.useCallback;
      r29 = [];
      r26 = make29483(r25);
      r32 = Reflect.apply(r32, r4, [r26, r29]);
      r25[31] = r32;
      r40 = r11.useCallback;
      r29 = [];
      r29[0] = r41;
      r29[1] = r24;
      r26 = make29484(r25);
      r26 = Reflect.apply(r40, r4, [r26, r29]);
      r25[32] = r26;
      r40 = r11.useCallback;
      r29 = [];
      r29[0] = r41;
      r29[1] = r26;
      r26 = make29485(r25);
      r26 = Reflect.apply(r40, r4, [r26, r29]);
      r25[33] = r26;
      r26 = r23.useFrameCallback;
      r40 = r12[15];
      r29 = [];
      r29[0] = r40;
      r29[1] = r39;
      r39 = r33[8];
      r39 = Reflect.apply(r37, r4, [r39]);
      r39 = r39.EFFORT_REDUCED_MOTION_SLOWDOWN;
      r29[2] = r39;
      r29[3] = r38;
      r29[4] = r21;
      r5 = r12[8];
      r29[5] = r5;
      r21 = H.scope(null);
      r21[0] = r4;
      r21[1] = r4;
      r21[2] = r4;
      r21[3] = r4;
      r21[4] = r4;
      r48 = r29;
      r38 = H.begin(r48);
      r29 = r48;
      step = H.next(r38); if (step) { r39 = step.value; } else { r38 = r39 = void 0; };
      r29 = r38;
      r5 = r29 === r4;
      r29 = void 0;
      if (!(r5)) {
        r29 = r39;
      }
      r46 = void 0;
      if (!(r5)) {
        r39 = r48;
        step = H.next(r38); if (step) { r39 = step.value; } else { r38 = r39 = void 0; };
        r40 = r38;
        r7 = r40 === r4;
        r46 = void 0;
        r5 = r7;
        if (!(r7)) {
          r46 = r39;
          r5 = r7;
        }
      }
      r21[0] = r46;
      r45 = void 0;
      if (!(r5)) {
        r39 = r48;
        step = H.next(r38); if (step) { r39 = step.value; } else { r38 = r39 = void 0; };
        r40 = r38;
        r7 = r40 === r4;
        r45 = void 0;
        r5 = r7;
        if (!(r7)) {
          r45 = r39;
          r5 = r7;
        }
      }
      r21[1] = r45;
      r41 = void 0;
      if (!(r5)) {
        r39 = r48;
        step = H.next(r38); if (step) { r39 = step.value; } else { r38 = r39 = void 0; };
        r40 = r38;
        r7 = r40 === r4;
        r41 = void 0;
        r5 = r7;
        if (!(r7)) {
          r41 = r39;
          r5 = r7;
        }
      }
      r21[2] = r41;
      r40 = void 0;
      if (!(r5)) {
        r39 = r48;
        step = H.next(r38); if (step) { r39 = step.value; } else { r38 = r39 = void 0; };
        r49 = r38;
        r7 = r49 === r4;
        r40 = void 0;
        r5 = r7;
        if (!(r7)) {
          r40 = r39;
          r5 = r7;
        }
      }
      r21[3] = r40;
      r39 = void 0;
      if (!(r5)) {
        step = H.next(r38); if (step) { r48 = step.value; } else { r38 = r48 = void 0; };
        r49 = r38;
        r7 = r49 === r4;
        r39 = void 0;
        r5 = r7;
        if (!(r7)) {
          r39 = r48;
          r5 = r7;
        }
      }
      r21[4] = r39;
      if (!(r5)) {
        H.close(r38, false);
      }
      r21 = make35317(r21);
      r38 = [];
      r38[0] = r46;
      r38[1] = r45;
      r38[2] = r41;
      r38[3] = r40;
      r38[4] = r39;
      r21.__closure = r38;
      r0 = 17149296397697.0;
      r21.__workletHash = r0;
      r21.__initData = r29;
      r21 = Reflect.apply(r26, r4, [r21, r3]);
      r26 = r11.useEffect;
      r21 = [];
      r21[0] = r28;
      r21[1] = r19;
      r19 = make29486(r25);
      r19 = Reflect.apply(r26, r4, [r19, r21]);
      r26 = r11.useEffect;
      r21 = [];
      r21[0] = r32;
      r19 = make29487(r25);
      r19 = Reflect.apply(r26, r4, [r19, r21]);
      r26 = r11.useCallback;
      r21 = [];
      r19 = make29488(r25);
      r29 = Reflect.apply(r26, r4, [r19, r21]);
      r25[34] = r29;
      r26 = r11.useCallback;
      r21 = [];
      r19 = make29489(r25);
      r28 = Reflect.apply(r26, r4, [r19, r21]);
      r26 = r11.useCallback;
      r21 = r12[16];
      r19 = [];
      r19[0] = r21;
      r21 = r33[8];
      r21 = Reflect.apply(r37, r4, [r21]);
      r21 = r21.effortIndexFromFling;
      r19[1] = r21;
      r19[2] = r44;
      r19[3] = r16;
      r21 = r33[8];
      r21 = Reflect.apply(r37, r4, [r21]);
      r21 = r21.effortPctFromIndex;
      r19[4] = r21;
      r19[5] = r9;
      r21 = r23.withTiming;
      r19[6] = r21;
      r21 = r23.Easing;
      r19[7] = r21;
      r21 = r23.runOnJS;
      r19[8] = r21;
      r19[9] = r28;
      r21 = H.scope(null);
      r21[0] = r4;
      r21[1] = r4;
      r21[2] = r4;
      r21[3] = r4;
      r21[4] = r4;
      r21[5] = r4;
      r21[6] = r4;
      r21[7] = r4;
      r21[8] = r4;
      r53 = r19;
      r38 = H.begin(r53);
      r19 = r53;
      step = H.next(r38); if (step) { r39 = step.value; } else { r38 = r39 = void 0; };
      r19 = r38;
      r3 = r19 === r4;
      r19 = void 0;
      if (!(r3)) {
        r19 = r39;
      }
      r51 = void 0;
      if (!(r3)) {
        r39 = r53;
        step = H.next(r38); if (step) { r39 = step.value; } else { r38 = r39 = void 0; };
        r40 = r38;
        r5 = r40 === r4;
        r51 = void 0;
        r3 = r5;
        if (!(r5)) {
          r51 = r39;
          r3 = r5;
        }
      }
      r21[0] = r51;
      r50 = void 0;
      if (!(r3)) {
        r39 = r53;
        step = H.next(r38); if (step) { r39 = step.value; } else { r38 = r39 = void 0; };
        r40 = r38;
        r5 = r40 === r4;
        r50 = void 0;
        r3 = r5;
        if (!(r5)) {
          r50 = r39;
          r3 = r5;
        }
      }
      r21[1] = r50;
      r49 = void 0;
      if (!(r3)) {
        r39 = r53;
        step = H.next(r38); if (step) { r39 = step.value; } else { r38 = r39 = void 0; };
        r40 = r38;
        r5 = r40 === r4;
        r49 = void 0;
        r3 = r5;
        if (!(r5)) {
          r49 = r39;
          r3 = r5;
        }
      }
      r21[2] = r49;
      r48 = void 0;
      if (!(r3)) {
        r39 = r53;
        step = H.next(r38); if (step) { r39 = step.value; } else { r38 = r39 = void 0; };
        r40 = r38;
        r5 = r40 === r4;
        r48 = void 0;
        r3 = r5;
        if (!(r5)) {
          r48 = r39;
          r3 = r5;
        }
      }
      r21[3] = r48;
      r46 = void 0;
      if (!(r3)) {
        r39 = r53;
        step = H.next(r38); if (step) { r39 = step.value; } else { r38 = r39 = void 0; };
        r40 = r38;
        r5 = r40 === r4;
        r46 = void 0;
        r3 = r5;
        if (!(r5)) {
          r46 = r39;
          r3 = r5;
        }
      }
      r21[4] = r46;
      r45 = void 0;
      if (!(r3)) {
        r39 = r53;
        step = H.next(r38); if (step) { r39 = step.value; } else { r38 = r39 = void 0; };
        r40 = r38;
        r5 = r40 === r4;
        r45 = void 0;
        r3 = r5;
        if (!(r5)) {
          r45 = r39;
          r3 = r5;
        }
      }
      r21[5] = r45;
      r41 = void 0;
      if (!(r3)) {
        r39 = r53;
        step = H.next(r38); if (step) { r39 = step.value; } else { r38 = r39 = void 0; };
        r40 = r38;
        r5 = r40 === r4;
        r41 = void 0;
        r3 = r5;
        if (!(r5)) {
          r41 = r39;
          r3 = r5;
        }
      }
      r21[6] = r41;
      r40 = void 0;
      if (!(r3)) {
        r39 = r53;
        step = H.next(r38); if (step) { r39 = step.value; } else { r38 = r39 = void 0; };
        r54 = r38;
        r5 = r54 === r4;
        r40 = void 0;
        r3 = r5;
        if (!(r5)) {
          r40 = r39;
          r3 = r5;
        }
      }
      r21[7] = r40;
      r39 = void 0;
      if (!(r3)) {
        step = H.next(r38); if (step) { r53 = step.value; } else { r38 = r53 = void 0; };
        r54 = r38;
        r5 = r54 === r4;
        r39 = void 0;
        r3 = r5;
        if (!(r5)) {
          r39 = r53;
          r3 = r5;
        }
      }
      r21[8] = r39;
      if (!(r3)) {
        H.close(r38, false);
      }
      r21 = make35319(r21);
      r38 = [];
      r38[0] = r51;
      r38[1] = r50;
      r38[2] = r49;
      r38[3] = r48;
      r38[4] = r46;
      r38[5] = r45;
      r38[6] = r41;
      r38[7] = r40;
      r38[8] = r39;
      r21.__closure = r38;
      r0 = 16203005650883.0;
      r21.__workletHash = r0;
      r21.__initData = r19;
      r19 = [];
      r19[0] = r44;
      r19[1] = r9;
      r19[2] = r28;
      r19[3] = r16;
      r26 = Reflect.apply(r26, r4, [r21, r19]);
      r25[35] = r26;
      r28 = r11.useCallback;
      r21 = r12[17];
      r19 = [];
      r19[0] = r21;
      r19[1] = r26;
      r21 = r33[8];
      r21 = Reflect.apply(r37, r4, [r21]);
      r21 = r21.effortPctAt;
      r19[2] = r21;
      r19[3] = r16;
      r21 = H.scope(null);
      r21[0] = r4;
      r21[1] = r4;
      r21[2] = r4;
      r45 = r19;
      r38 = H.begin(r45);
      r19 = r45;
      step = H.next(r38); if (step) { r39 = step.value; } else { r38 = r39 = void 0; };
      r19 = r38;
      r3 = r19 === r4;
      r19 = void 0;
      if (!(r3)) {
        r19 = r39;
      }
      r41 = void 0;
      if (!(r3)) {
        r39 = r45;
        step = H.next(r38); if (step) { r39 = step.value; } else { r38 = r39 = void 0; };
        r40 = r38;
        r5 = r40 === r4;
        r41 = void 0;
        r3 = r5;
        if (!(r5)) {
          r41 = r39;
          r3 = r5;
        }
      }
      r21[0] = r41;
      r40 = void 0;
      if (!(r3)) {
        r39 = r45;
        step = H.next(r38); if (step) { r39 = step.value; } else { r38 = r39 = void 0; };
        r46 = r38;
        r5 = r46 === r4;
        r40 = void 0;
        r3 = r5;
        if (!(r5)) {
          r40 = r39;
          r3 = r5;
        }
      }
      r21[1] = r40;
      r39 = void 0;
      if (!(r3)) {
        step = H.next(r38); if (step) { r45 = step.value; } else { r38 = r45 = void 0; };
        r46 = r38;
        r5 = r46 === r4;
        r39 = void 0;
        r3 = r5;
        if (!(r5)) {
          r39 = r45;
          r3 = r5;
        }
      }
      r21[2] = r39;
      if (!(r3)) {
        H.close(r38, false);
      }
      r21 = make35320(r21);
      r38 = [];
      r38[0] = r41;
      r38[1] = r40;
      r38[2] = r39;
      r21.__closure = r38;
      r0 = 15184844264095.0;
      r21.__workletHash = r0;
      r21.__initData = r19;
      r19 = [];
      r19[0] = r26;
      r19[1] = r16;
      r28 = Reflect.apply(r28, r4, [r21, r19]);
      r25[36] = r28;
      r21 = r11.useMemo;
      r19 = [];
      r19[0] = r44;
      r19[1] = r9;
      r19[2] = r16;
      r19[3] = r36;
      r19[4] = r35;
      r19[5] = r32;
      r19[6] = r29;
      r19[7] = r28;
      r19[8] = r26;
      r19[9] = r24;
      r19[10] = r22;
      r19[11] = r18;
      r18 = make29490(r25);
      r19 = Reflect.apply(r21, r4, [r18, r19]);
      r18 = r33[14];
      r18 = Reflect.apply(r37, r4, [r18]);
      r18 = r18.useDrawerSwipeGuard;
      r0 = 1;
      r3 = r44 > r0;
      r19 = Reflect.apply(r18, r4, [r19, r3]);
      r18 = r23.useAnimatedStyle;
      r22 = r12[23];
      r21 = [];
      r21[0] = r22;
      r21[1] = r17;
      r17 = H.scope(null);
      r17[0] = r4;
      r26 = r21;
      r22 = H.begin(r26);
      r21 = r26;
      step = H.next(r22); if (step) { r24 = step.value; } else { r22 = r24 = void 0; };
      r21 = r22;
      r3 = r21 === r4;
      r21 = void 0;
      if (!(r3)) {
        r21 = r24;
      }
      r24 = void 0;
      if (!(r3)) {
        step = H.next(r22); if (step) { r26 = step.value; } else { r22 = r26 = void 0; };
        r28 = r22;
        r5 = r28 === r4;
        r24 = void 0;
        r3 = r5;
        if (!(r5)) {
          r24 = r26;
          r3 = r5;
        }
      }
      r17[0] = r24;
      if (!(r3)) {
        H.close(r22, false);
      }
      r17 = make35321(r17);
      r22 = [];
      r22[0] = r24;
      r17.__closure = r22;
      r2 = 7540137498686.0;
      r17.__workletHash = r2;
      r17.__initData = r21;
      r38 = Reflect.apply(r18, r4, [r17]);
      r18 = r23.useAnimatedStyle;
      r17 = r12[24];
      r21 = [];
      r21[0] = r17;
      r17 = r33[8];
      r17 = Reflect.apply(r37, r4, [r17]);
      r17 = r17.effortFillMix;
      r21[1] = r17;
      r21[2] = r9;
      r17 = H.scope(null);
      r17[0] = r4;
      r17[1] = r4;
      r28 = r21;
      r22 = H.begin(r28);
      r21 = r28;
      step = H.next(r22); if (step) { r24 = step.value; } else { r22 = r24 = void 0; };
      r21 = r22;
      r3 = r21 === r4;
      r21 = void 0;
      if (!(r3)) {
        r21 = r24;
      }
      r26 = void 0;
      if (!(r3)) {
        r24 = r28;
        step = H.next(r22); if (step) { r24 = step.value; } else { r22 = r24 = void 0; };
        r29 = r22;
        r5 = r29 === r4;
        r26 = void 0;
        r3 = r5;
        if (!(r5)) {
          r26 = r24;
          r3 = r5;
        }
      }
      r17[0] = r26;
      r24 = void 0;
      if (!(r3)) {
        step = H.next(r22); if (step) { r28 = step.value; } else { r22 = r28 = void 0; };
        r29 = r22;
        r5 = r29 === r4;
        r24 = void 0;
        r3 = r5;
        if (!(r5)) {
          r24 = r28;
          r3 = r5;
        }
      }
      r17[1] = r24;
      if (!(r3)) {
        H.close(r22, false);
      }
      r17 = make35322(r17);
      r22 = [];
      r22[0] = r26;
      r22[1] = r24;
      r17.__closure = r22;
      r2 = 2333211960334.0;
      r17.__workletHash = r2;
      r17.__initData = r21;
      r51 = Reflect.apply(r18, r4, [r17]);
      r18 = r23.useAnimatedStyle;
      r17 = r12[25];
      r21 = [];
      r21[0] = r17;
      r17 = r33[8];
      r17 = Reflect.apply(r37, r4, [r17]);
      r17 = r17.effortFillMix;
      r21[1] = r17;
      r21[2] = r9;
      r17 = H.scope(null);
      r17[0] = r4;
      r17[1] = r4;
      r28 = r21;
      r22 = H.begin(r28);
      r21 = r28;
      step = H.next(r22); if (step) { r24 = step.value; } else { r22 = r24 = void 0; };
      r21 = r22;
      r3 = r21 === r4;
      r21 = void 0;
      if (!(r3)) {
        r21 = r24;
      }
      r26 = void 0;
      if (!(r3)) {
        r24 = r28;
        step = H.next(r22); if (step) { r24 = step.value; } else { r22 = r24 = void 0; };
        r29 = r22;
        r5 = r29 === r4;
        r26 = void 0;
        r3 = r5;
        if (!(r5)) {
          r26 = r24;
          r3 = r5;
        }
      }
      r17[0] = r26;
      r24 = void 0;
      if (!(r3)) {
        step = H.next(r22); if (step) { r28 = step.value; } else { r22 = r28 = void 0; };
        r29 = r22;
        r5 = r29 === r4;
        r24 = void 0;
        r3 = r5;
        if (!(r5)) {
          r24 = r28;
          r3 = r5;
        }
      }
      r17[1] = r24;
      if (!(r3)) {
        H.close(r22, false);
      }
      r17 = make35323(r17);
      r22 = [];
      r22[0] = r26;
      r22[1] = r24;
      r17.__closure = r22;
      r2 = 13204536270036.0;
      r17.__workletHash = r2;
      r17.__initData = r21;
      r50 = Reflect.apply(r18, r4, [r17]);
      r18 = r23.useAnimatedStyle;
      r17 = r12[26];
      r21 = [];
      r21[0] = r17;
      r17 = r33[8];
      r17 = Reflect.apply(r37, r4, [r17]);
      r17 = r17.effortOffset;
      r21[1] = r17;
      r21[2] = r16;
      r21[3] = r9;
      r17 = H.scope(null);
      r17[0] = r4;
      r17[1] = r4;
      r17[2] = r4;
      r29 = r21;
      r22 = H.begin(r29);
      r21 = r29;
      step = H.next(r22); if (step) { r24 = step.value; } else { r22 = r24 = void 0; };
      r21 = r22;
      r3 = r21 === r4;
      r21 = void 0;
      if (!(r3)) {
        r21 = r24;
      }
      r28 = void 0;
      if (!(r3)) {
        r24 = r29;
        step = H.next(r22); if (step) { r24 = step.value; } else { r22 = r24 = void 0; };
        r26 = r22;
        r5 = r26 === r4;
        r28 = void 0;
        r3 = r5;
        if (!(r5)) {
          r28 = r24;
          r3 = r5;
        }
      }
      r17[0] = r28;
      r26 = void 0;
      if (!(r3)) {
        r24 = r29;
        step = H.next(r22); if (step) { r24 = step.value; } else { r22 = r24 = void 0; };
        r32 = r22;
        r5 = r32 === r4;
        r26 = void 0;
        r3 = r5;
        if (!(r5)) {
          r26 = r24;
          r3 = r5;
        }
      }
      r17[1] = r26;
      r24 = void 0;
      if (!(r3)) {
        step = H.next(r22); if (step) { r29 = step.value; } else { r22 = r29 = void 0; };
        r32 = r22;
        r5 = r32 === r4;
        r24 = void 0;
        r3 = r5;
        if (!(r5)) {
          r24 = r29;
          r3 = r5;
        }
      }
      r17[2] = r24;
      if (!(r3)) {
        H.close(r22, false);
      }
      r17 = make35324(r17);
      r22 = [];
      r22[0] = r28;
      r22[1] = r26;
      r22[2] = r24;
      r17.__closure = r22;
      r2 = 16736989244424.0;
      r17.__workletHash = r2;
      r17.__initData = r21;
      r28 = Reflect.apply(r18, r4, [r17]);
      r18 = r23.useAnimatedStyle;
      r17 = r12[27];
      r21 = [];
      r21[0] = r17;
      r17 = r33[8];
      r17 = Reflect.apply(r37, r4, [r17]);
      r17 = r17.effortEnergy;
      r21[1] = r17;
      r21[2] = r9;
      r17 = H.scope(null);
      r17[0] = r4;
      r17[1] = r4;
      r29 = r21;
      r22 = H.begin(r29);
      r21 = r29;
      step = H.next(r22); if (step) { r24 = step.value; } else { r22 = r24 = void 0; };
      r21 = r22;
      r3 = r21 === r4;
      r21 = void 0;
      if (!(r3)) {
        r21 = r24;
      }
      r26 = void 0;
      if (!(r3)) {
        r24 = r29;
        step = H.next(r22); if (step) { r24 = step.value; } else { r22 = r24 = void 0; };
        r32 = r22;
        r5 = r32 === r4;
        r26 = void 0;
        r3 = r5;
        if (!(r5)) {
          r26 = r24;
          r3 = r5;
        }
      }
      r17[0] = r26;
      r24 = void 0;
      if (!(r3)) {
        step = H.next(r22); if (step) { r29 = step.value; } else { r22 = r29 = void 0; };
        r32 = r22;
        r5 = r32 === r4;
        r24 = void 0;
        r3 = r5;
        if (!(r5)) {
          r24 = r29;
          r3 = r5;
        }
      }
      r17[1] = r24;
      if (!(r3)) {
        H.close(r22, false);
      }
      r17 = make35325(r17);
      r22 = [];
      r22[0] = r26;
      r22[1] = r24;
      r17.__closure = r22;
      r2 = 167420960576.0;
      r17.__workletHash = r2;
      r17.__initData = r21;
      r40 = Reflect.apply(r18, r4, [r17]);
      r18 = r23.useAnimatedStyle;
      r17 = r12[28];
      r21 = [];
      r21[0] = r17;
      r17 = r33[8];
      r17 = Reflect.apply(r37, r4, [r17]);
      r17 = r17.effortEnergy;
      r21[1] = r17;
      r21[2] = r9;
      r17 = H.scope(null);
      r17[0] = r4;
      r17[1] = r4;
      r29 = r21;
      r22 = H.begin(r29);
      r21 = r29;
      step = H.next(r22); if (step) { r24 = step.value; } else { r22 = r24 = void 0; };
      r21 = r22;
      r3 = r21 === r4;
      r21 = void 0;
      if (!(r3)) {
        r21 = r24;
      }
      r26 = void 0;
      if (!(r3)) {
        r24 = r29;
        step = H.next(r22); if (step) { r24 = step.value; } else { r22 = r24 = void 0; };
        r32 = r22;
        r5 = r32 === r4;
        r26 = void 0;
        r3 = r5;
        if (!(r5)) {
          r26 = r24;
          r3 = r5;
        }
      }
      r17[0] = r26;
      r24 = void 0;
      if (!(r3)) {
        step = H.next(r22); if (step) { r29 = step.value; } else { r22 = r29 = void 0; };
        r32 = r22;
        r5 = r32 === r4;
        r24 = void 0;
        r3 = r5;
        if (!(r5)) {
          r24 = r29;
          r3 = r5;
        }
      }
      r17[1] = r24;
      if (!(r3)) {
        H.close(r22, false);
      }
      r17 = make35326(r17);
      r22 = [];
      r22[0] = r26;
      r22[1] = r24;
      r17.__closure = r22;
      r2 = 16885844708687.0;
      r17.__workletHash = r2;
      r17.__initData = r21;
      r41 = Reflect.apply(r18, r4, [r17]);
      r17 = r23.useAnimatedStyle;
      r21 = r12[29];
      r18 = [];
      r18[0] = r21;
      r18[1] = r20;
      r20 = r33[8];
      r20 = Reflect.apply(r37, r4, [r20]);
      r20 = r20.effortStarLayerOpacity;
      r18[2] = r20;
      r18[3] = r9;
      r9 = H.scope(null);
      r9[0] = r4;
      r9[1] = r4;
      r9[2] = r4;
      r26 = r18;
      r20 = H.begin(r26);
      r18 = r26;
      step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
      r18 = r20;
      r3 = r18 === r4;
      r18 = void 0;
      if (!(r3)) {
        r18 = r21;
      }
      r24 = void 0;
      if (!(r3)) {
        r21 = r26;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r5 = r22 === r4;
        r24 = void 0;
        r3 = r5;
        if (!(r5)) {
          r24 = r21;
          r3 = r5;
        }
      }
      r9[0] = r24;
      r22 = void 0;
      if (!(r3)) {
        r21 = r26;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r29 = r20;
        r5 = r29 === r4;
        r22 = void 0;
        r3 = r5;
        if (!(r5)) {
          r22 = r21;
          r3 = r5;
        }
      }
      r9[1] = r22;
      r21 = void 0;
      if (!(r3)) {
        step = H.next(r20); if (step) { r26 = step.value; } else { r20 = r26 = void 0; };
        r29 = r20;
        r5 = r29 === r4;
        r21 = void 0;
        r3 = r5;
        if (!(r5)) {
          r21 = r26;
          r3 = r5;
        }
      }
      r9[2] = r21;
      if (!(r3)) {
        H.close(r20, false);
      }
      r9 = make35327(r9);
      r20 = [];
      r20[0] = r24;
      r20[1] = r22;
      r20[2] = r21;
      r9.__closure = r20;
      r2 = 13299471077369.0;
      r9.__workletHash = r2;
      r9.__initData = r18;
      r36 = Reflect.apply(r17, r4, [r9]);
      r9 = r33[8];
      r9 = Reflect.apply(r37, r4, [r9]);
      r9 = r9.effortPctFromIndex;
      r17 = Reflect.apply(r9, r4, [r31, r44]);
      r9 = r33[8];
      r9 = Reflect.apply(r37, r4, [r9]);
      r9 = r9.effortEnergy;
      r9 = Reflect.apply(r9, r4, [r17]);
      r3 = r9 > r1;
      r25[37] = r3;
      r9 = r23.useSharedValue;
      r9 = Reflect.apply(r9, r4, [r1]);
      r25[38] = r9;
      r17 = r11.useEffect;
      r11 = [];
      r11[0] = r3;
      r11[1] = r10;
      r11[2] = r9;
      r10 = make29491(r25);
      r10 = Reflect.apply(r17, r4, [r10, r11]);
      r10 = r23.useAnimatedStyle;
      r17 = r12[30];
      r11 = [];
      r11[0] = r17;
      r11[1] = r16;
      r11[2] = r9;
      r9 = H.scope(null);
      r9[0] = r4;
      r9[1] = r4;
      r20 = r11;
      r16 = H.begin(r20);
      r11 = r20;
      step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
      r11 = r16;
      r3 = r11 === r4;
      r11 = void 0;
      if (!(r3)) {
        r11 = r17;
      }
      r18 = void 0;
      if (!(r3)) {
        r17 = r20;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r21 = r16;
        r5 = r21 === r4;
        r18 = void 0;
        r3 = r5;
        if (!(r5)) {
          r18 = r17;
          r3 = r5;
        }
      }
      r9[0] = r18;
      r17 = void 0;
      if (!(r3)) {
        step = H.next(r16); if (step) { r20 = step.value; } else { r16 = r20 = void 0; };
        r21 = r16;
        r5 = r21 === r4;
        r17 = void 0;
        r3 = r5;
        if (!(r5)) {
          r17 = r20;
          r3 = r5;
        }
      }
      r9[1] = r17;
      if (!(r3)) {
        H.close(r16, false);
      }
      r9 = make35329(r9);
      r16 = [];
      r16[0] = r18;
      r16[1] = r17;
      r9.__closure = r16;
      r2 = 7992237515056.0;
      r9.__workletHash = r2;
      r9.__initData = r11;
      r46 = Reflect.apply(r10, r4, [r9]);
      r9 = r33[15];
      r9 = Reflect.apply(r37, r4, [r9]);
      r10 = r9.reasoningEffortLabel;
      r11 = r30[r31];
      r3 = r11 == r8;
      r9 = void 0;
      if (!(r3)) {
        r9 = r11.label;
      }
      if (!(!(r9 == r8))) {
        r9 = r60;
      }
      r29 = Reflect.apply(r10, r4, [r9]);
      if (!(r44 === r1)) {
        r24 = r12[7];
        r11 = r24.jsxs;
        r35 = r12[3];
        r10 = r35.View;
        r26 = r12[31];
        r9 = r26.container;
        r16 = [];
        r16[0] = r9;
        r17 = !r14;
        if (!(r14)) {
          r17 = r26.inlineContainer;
        }
        r9 = {style: null, children: null};
        r16[1] = r17;
        r9.style = r16;
        r16 = null;
        if (r14) {
          r18 = r24.jsxs;
          r17 = r35.View;
          r14 = {style: null, children: null};
          r20 = r26.heading;
          r14.style = r20;
          r32 = r24.jsx;
          r21 = r12[6];
          r22 = r21.default;
          r20 = {style: null, children: null};
          r45 = r26.title;
          r39 = [];
          r39[0] = r45;
          r45 = {color: null};
          r45.color = r47;
          r39[1] = r45;
          r20.style = r39;
          r39 = "chat.effort.title";
          r39 = Reflect.apply(r13, r4, [r39]);
          r20.children = r39;
          r22 = Reflect.apply(r32, r4, [r22, r20]);
          r20 = [];
          r20[0] = r22;
          r32 = r24.jsx;
          r22 = r21.default;
          r21 = {style: null, numberOfLines: 1, children: null};
          r45 = r26.value;
          r39 = [];
          r39[0] = r45;
          r45 = {color: null};
          r45.color = r15;
          r39[1] = r45;
          r21.style = r39;
          r21.children = r29;
          r21 = Reflect.apply(r32, r4, [r22, r21]);
          r20[1] = r21;
          r14.children = r20;
          r16 = Reflect.apply(r18, r4, [r17, r14]);
        }
        r14 = [];
        r14[0] = r16;
        r18 = r24.jsx;
        r16 = r33[13];
        r16 = Reflect.apply(r37, r4, [r16]);
        r17 = r16.GestureDetector;
        r16 = {gesture: null, children: null};
        r16.gesture = r19;
        r21 = r24.jsxs;
        r20 = r35.View;
        r19 = r26.touchArea;
        r22 = [];
        r22[0] = r19;
        r32 = null;
        if (!(r6)) {
          r32 = r26.hidden;
        }
        r19 = {style: null, onLayout: null, accessibilityRole: "adjustable", accessibilityLabel: null, accessibilityValue: null, accessibilityActions: null, onAccessibilityAction: null, children: null};
        r22[1] = r32;
        r19.style = r22;
        r22 = make29492(r25);
        r19.onLayout = r22;
        r22 = "chat.effort.title";
        r22 = Reflect.apply(r13, r4, [r22]);
        r19.accessibilityLabel = r22;
        r22 = {min: 0, max: null, now: null, text: null};
        r39 = H.globalValue("Math");
        r32 = r39.max;
        r0 = r44 - r0;
        r32 = Reflect.apply(r32, r39, [r1, r0]);
        r22.max = r32;
        r22.now = r31;
        r22.text = r29;
        r19.accessibilityValue = r22;
        r22 = [];
        r29 = {name: "increment"};
        r22[0] = r29;
        r29 = {name: "decrement"};
        r22[1] = r29;
        r19.accessibilityActions = r22;
        r22 = make29493(r25);
        r19.onAccessibilityAction = r22;
        r31 = r24.jsx;
        r29 = r35.View;
        r22 = {style: null};
        r39 = r26.track;
        r32 = [];
        r32[0] = r39;
        r39 = {backgroundColor: null};
        r39.backgroundColor = r42;
        r32[1] = r39;
        r22.style = r32;
        r29 = Reflect.apply(r31, r4, [r29, r22]);
        r22 = [];
        r22[0] = r29;
        r32 = r24.jsx;
        r29 = r23.default;
        r31 = r29.View;
        r29 = {pointerEvents: "none", style: null};
        r42 = r26.track;
        r39 = [];
        r39[0] = r42;
        r42 = r26.halo;
        r39[1] = r42;
        r42 = {shadowColor: null};
        r42.shadowColor = r43;
        r39[2] = r42;
        r39[3] = r41;
        r39[4] = r27;
        r29.style = r39;
        r29 = Reflect.apply(r32, r4, [r31, r29]);
        r22[1] = r29;
        r32 = r24.jsx;
        r29 = r23.default;
        r31 = r29.View;
        r29 = {pointerEvents: "none", style: null, children: null};
        r41 = r26.clip;
        r39 = [];
        r39[0] = r41;
        r39[1] = r38;
        r29.style = r39;
        r42 = r24.jsxs;
        r41 = r35.View;
        r39 = {style: null, children: null};
        r44 = r26.fillInner;
        r43 = [];
        r43[0] = r44;
        r44 = {width: null};
        r44.width = r52;
        r43[1] = r44;
        r39.style = r43;
        r45 = r24.jsx;
        r49 = r12[4];
        r44 = r49.default;
        r43 = {width: null, height: null, children: null};
        r43.width = r52;
        r47 = r33[8];
        r47 = Reflect.apply(r37, r4, [r47]);
        r47 = r47.EFFORT_TRACK_HEIGHT;
        r43.height = r47;
        r53 = r24.jsx;
        r48 = r49.Rect;
        r47 = {width: null, height: null, fill: null};
        r47.width = r52;
        r54 = r33[8];
        r54 = Reflect.apply(r37, r4, [r54]);
        r54 = r54.EFFORT_TRACK_HEIGHT;
        r47.height = r54;
        r47.fill = r66;
        r47 = Reflect.apply(r53, r4, [r48, r47]);
        r43.children = r47;
        r44 = Reflect.apply(r45, r4, [r44, r43]);
        r43 = [];
        r43[0] = r44;
        r47 = r24.jsx;
        r44 = r23.default;
        r45 = r44.View;
        r44 = {style: null, children: null};
        r53 = r26.layer;
        r48 = [];
        r48[0] = r53;
        r48[1] = r51;
        r44.style = r48;
        r53 = r24.jsxs;
        r51 = r49.default;
        r48 = {width: null, height: null, children: null};
        r48.width = r52;
        r54 = r33[8];
        r54 = Reflect.apply(r37, r4, [r54]);
        r54 = r54.EFFORT_TRACK_HEIGHT;
        r48.height = r54;
        r57 = r24.jsx;
        r56 = r49.Defs;
        r54 = {children: null};
        r62 = r24.jsxs;
        r61 = r49.LinearGradient;
        r58 = {id: null, x1: "0", y1: "0", x2: "1", y2: "0", children: null};
        r63 = H.globalValue("HermesInternal");
        r64 = r63.concat;
        r63 = "violet";
        r63 = Reflect.apply(r64, r60, [r55, r63]);
        r58.id = r63;
        r65 = r24.jsx;
        r64 = r49.Stop;
        r63 = {offset: "0", stopColor: null};
        r63.stopColor = r66;
        r64 = Reflect.apply(r65, r4, [r64, r63]);
        r63 = [];
        r63[0] = r64;
        r68 = r24.jsx;
        r65 = r49.Stop;
        r64 = {offset: "1", stopColor: null};
        r64.stopColor = r69;
        r64 = Reflect.apply(r68, r4, [r65, r64]);
        r63[1] = r64;
        r58.children = r63;
        r58 = Reflect.apply(r62, r4, [r61, r58]);
        r54.children = r58;
        r54 = Reflect.apply(r57, r4, [r56, r54]);
        r56 = [];
        r56[0] = r54;
        r61 = r24.jsx;
        r58 = r49.Rect;
        r57 = {width: null, height: null, fill: null};
        r57.width = r52;
        r54 = r33[8];
        r54 = Reflect.apply(r37, r4, [r54]);
        r54 = r54.EFFORT_TRACK_HEIGHT;
        r57.height = r54;
        r54 = H.globalValue("HermesInternal");
        r63 = r54.concat;
        r62 = "violet)";
        r54 = "url(#";
        r62 = Reflect.apply(r63, r54, [r55, r62]);
        r57.fill = r62;
        r57 = Reflect.apply(r61, r4, [r58, r57]);
        r56[1] = r57;
        r48.children = r56;
        r48 = Reflect.apply(r53, r4, [r51, r48]);
        r44.children = r48;
        r44 = Reflect.apply(r47, r4, [r45, r44]);
        r43[1] = r44;
        r47 = r24.jsx;
        r44 = r23.default;
        r45 = r44.View;
        r44 = {style: null, children: null};
        r51 = r26.layer;
        r48 = [];
        r48[0] = r51;
        r48[1] = r50;
        r44.style = r48;
        r51 = r24.jsxs;
        r50 = r49.default;
        r48 = {width: null, height: null, children: null};
        r48.width = r52;
        r53 = r33[8];
        r53 = Reflect.apply(r37, r4, [r53]);
        r53 = r53.EFFORT_TRACK_HEIGHT;
        r48.height = r53;
        r57 = r24.jsx;
        r56 = r49.Defs;
        r53 = {children: null};
        r62 = r24.jsxs;
        r61 = r49.LinearGradient;
        r58 = {id: null, x1: "0", y1: "0", x2: "1", y2: "0", children: null};
        r63 = H.globalValue("HermesInternal");
        r64 = r63.concat;
        r63 = "deep";
        r63 = Reflect.apply(r64, r60, [r55, r63]);
        r58.id = r63;
        r65 = r24.jsx;
        r64 = r49.Stop;
        r63 = {offset: "0", stopColor: null};
        r63.stopColor = r66;
        r64 = Reflect.apply(r65, r4, [r64, r63]);
        r63 = [];
        r63[0] = r64;
        r66 = r24.jsx;
        r65 = r49.Stop;
        r64 = {offset: "1", stopColor: null};
        r64.stopColor = r67;
        r64 = Reflect.apply(r66, r4, [r65, r64]);
        r63[1] = r64;
        r58.children = r63;
        r58 = Reflect.apply(r62, r4, [r61, r58]);
        r53.children = r58;
        r56 = Reflect.apply(r57, r4, [r56, r53]);
        r53 = [];
        r53[0] = r56;
        r58 = r24.jsx;
        r57 = r49.Rect;
        r56 = {width: null, height: null, fill: null};
        r56.width = r52;
        r61 = r33[8];
        r61 = Reflect.apply(r37, r4, [r61]);
        r61 = r61.EFFORT_TRACK_HEIGHT;
        r56.height = r61;
        r61 = H.globalValue("HermesInternal");
        r62 = r61.concat;
        r61 = "deep)";
        r61 = Reflect.apply(r62, r54, [r55, r61]);
        r56.fill = r61;
        r56 = Reflect.apply(r58, r4, [r57, r56]);
        r53[1] = r56;
        r48.children = r53;
        r48 = Reflect.apply(r51, r4, [r50, r48]);
        r44.children = r48;
        r44 = Reflect.apply(r47, r4, [r45, r44]);
        r43[2] = r44;
        r39.children = r43;
        r39 = Reflect.apply(r42, r4, [r41, r39]);
        r29.children = r39;
        r29 = Reflect.apply(r32, r4, [r31, r29]);
        r22[2] = r29;
        r32 = r24.jsx;
        r29 = r23.default;
        r31 = r29.View;
        r29 = {pointerEvents: "none", style: null, children: null};
        r41 = r26.clip;
        r39 = [];
        r39[0] = r41;
        r39[1] = r38;
        r39[2] = r40;
        r29.style = r39;
        r40 = r24.jsxs;
        r39 = r35.View;
        r35 = {style: null, children: null};
        r42 = r26.fillInner;
        r41 = [];
        r41[0] = r42;
        r42 = {width: null};
        r42.width = r52;
        r41[1] = r42;
        r35.style = r41;
        r43 = r24.jsxs;
        r42 = r49.default;
        r41 = {width: null, height: null, children: null};
        r41.width = r52;
        r44 = r33[8];
        r44 = Reflect.apply(r37, r4, [r44]);
        r44 = r44.EFFORT_TRACK_HEIGHT;
        r41.height = r44;
        r47 = r24.jsx;
        r45 = r49.Defs;
        r44 = {children: null};
        r51 = r24.jsxs;
        r50 = r49.LinearGradient;
        r48 = {id: null, x1: "0", y1: "0", x2: "1", y2: "0", children: null};
        r53 = H.globalValue("HermesInternal");
        r56 = r53.concat;
        r53 = "nebula";
        r53 = Reflect.apply(r56, r60, [r55, r53]);
        r48.id = r53;
        r57 = r24.jsx;
        r56 = r49.Stop;
        r53 = {offset: "0", stopColor: null};
        r58 = r59[0];
        r53.stopColor = r58;
        r56 = Reflect.apply(r57, r4, [r56, r53]);
        r53 = [];
        r53[0] = r56;
        r58 = r24.jsx;
        r57 = r49.Stop;
        r56 = {offset: "0.3", stopColor: null};
        r61 = r59[1];
        r56.stopColor = r61;
        r56 = Reflect.apply(r58, r4, [r57, r56]);
        r53[1] = r56;
        r58 = r24.jsx;
        r57 = r49.Stop;
        r56 = {offset: "0.62", stopColor: null};
        r61 = r59[2];
        r56.stopColor = r61;
        r56 = Reflect.apply(r58, r4, [r57, r56]);
        r53[2] = r56;
        r58 = r24.jsx;
        r57 = r49.Stop;
        r56 = {offset: "1", stopColor: null};
        r59 = r59[3];
        r56.stopColor = r59;
        r56 = Reflect.apply(r58, r4, [r57, r56]);
        r53[3] = r56;
        r48.children = r53;
        r48 = Reflect.apply(r51, r4, [r50, r48]);
        r44.children = r48;
        r45 = Reflect.apply(r47, r4, [r45, r44]);
        r44 = [];
        r44[0] = r45;
        r48 = r24.jsx;
        r47 = r49.Rect;
        r45 = {width: null, height: null, fill: null};
        r45.width = r52;
        r50 = r33[8];
        r50 = Reflect.apply(r37, r4, [r50]);
        r50 = r50.EFFORT_TRACK_HEIGHT;
        r45.height = r50;
        r50 = H.globalValue("HermesInternal");
        r51 = r50.concat;
        r50 = "nebula)";
        r50 = Reflect.apply(r51, r54, [r55, r50]);
        r45.fill = r50;
        r45 = Reflect.apply(r48, r4, [r47, r45]);
        r44[1] = r45;
        r41.children = r44;
        r42 = Reflect.apply(r43, r4, [r42, r41]);
        r41 = [];
        r41[0] = r42;
        r44 = r24.jsx;
        r42 = r23.default;
        r43 = r42.View;
        r42 = {style: null, children: null};
        r47 = r26.sweep;
        r45 = [];
        r45[0] = r47;
        r47 = {width: null};
        r47.width = r52;
        r45[1] = r47;
        r45[2] = r46;
        r42.style = r45;
        r47 = r24.jsxs;
        r46 = r49.default;
        r45 = {width: null, height: null, children: null};
        r45.width = r52;
        r48 = r33[8];
        r48 = Reflect.apply(r37, r4, [r48]);
        r48 = r48.EFFORT_TRACK_HEIGHT;
        r45.height = r48;
        r51 = r24.jsx;
        r50 = r49.Defs;
        r48 = {children: null};
        r57 = r24.jsxs;
        r56 = r49.LinearGradient;
        r53 = {id: null, x1: "0", y1: "0", x2: "1", y2: "0", children: null};
        r58 = H.globalValue("HermesInternal");
        r59 = r58.concat;
        r58 = "sweep";
        r58 = Reflect.apply(r59, r60, [r55, r58]);
        r53.id = r58;
        r60 = r24.jsx;
        r59 = r49.Stop;
        r58 = {offset: "0.18", stopColor: null, stopOpacity: 0};
        r61 = r33[16];
        r61 = Reflect.apply(r37, r4, [r61]);
        r61 = r61.colors;
        r61 = r61.white;
        r58.stopColor = r61;
        r59 = Reflect.apply(r60, r4, [r59, r58]);
        r58 = [];
        r58[0] = r59;
        r61 = r24.jsx;
        r60 = r49.Stop;
        r59 = {offset: "0.5", stopColor: null, stopOpacity: 0.3};
        r62 = r33[16];
        r62 = Reflect.apply(r37, r4, [r62]);
        r62 = r62.colors;
        r62 = r62.white;
        r59.stopColor = r62;
        r59 = Reflect.apply(r61, r4, [r60, r59]);
        r58[1] = r59;
        r61 = r24.jsx;
        r60 = r49.Stop;
        r59 = {offset: "0.82", stopColor: null, stopOpacity: 0};
        r62 = r33[16];
        r62 = Reflect.apply(r37, r4, [r62]);
        r62 = r62.colors;
        r62 = r62.white;
        r59.stopColor = r62;
        r59 = Reflect.apply(r61, r4, [r60, r59]);
        r58[2] = r59;
        r53.children = r58;
        r53 = Reflect.apply(r57, r4, [r56, r53]);
        r48.children = r53;
        r50 = Reflect.apply(r51, r4, [r50, r48]);
        r48 = [];
        r48[0] = r50;
        r51 = r24.jsx;
        r50 = r49.Rect;
        r49 = {width: null, height: null, fill: null};
        r49.width = r52;
        r52 = r33[8];
        r52 = Reflect.apply(r37, r4, [r52]);
        r52 = r52.EFFORT_TRACK_HEIGHT;
        r49.height = r52;
        r52 = H.globalValue("HermesInternal");
        r53 = r52.concat;
        r52 = "sweep)";
        r52 = Reflect.apply(r53, r54, [r55, r52]);
        r49.fill = r52;
        r49 = Reflect.apply(r51, r4, [r50, r49]);
        r48[1] = r49;
        r45.children = r48;
        r45 = Reflect.apply(r47, r4, [r46, r45]);
        r42.children = r45;
        r42 = Reflect.apply(r44, r4, [r43, r42]);
        r41[1] = r42;
        r35.children = r41;
        r35 = Reflect.apply(r40, r4, [r39, r35]);
        r29.children = r35;
        r29 = Reflect.apply(r32, r4, [r31, r29]);
        r22[3] = r29;
        r32 = r24.jsx;
        r29 = r23.default;
        r31 = r29.View;
        r29 = {pointerEvents: "none", style: null, children: null};
        r39 = r26.clip;
        r35 = [];
        r35[0] = r39;
        r35[1] = r38;
        r35[2] = r36;
        r29.style = r35;
        r36 = H.globalValue("Array");
        r35 = r36.from;
        r34 = {length: null};
        r33 = r33[8];
        r33 = Reflect.apply(r37, r4, [r33]);
        r33 = r33.EFFORT_STAR_COUNT;
        r34.length = r33;
        r33 = make29494(r25);
        r33 = Reflect.apply(r35, r36, [r34, r33]);
        r29.children = r33;
        r29 = Reflect.apply(r32, r4, [r31, r29]);
        r22[4] = r29;
        r29 = r30.map;
        r25 = make29495(r25);
        r25 = Reflect.apply(r29, r30, [r25]);
        r22[5] = r25;
        r25 = r24.jsx;
        r23 = r23.default;
        r24 = r23.View;
        r23 = {pointerEvents: "none", style: null};
        r29 = r26.knob;
        r26 = [];
        r26[0] = r29;
        r26[1] = r28;
        r26[2] = r27;
        r23.style = r26;
        r23 = Reflect.apply(r25, r4, [r24, r23]);
        r22[6] = r23;
        r19.children = r22;
        r19 = Reflect.apply(r21, r4, [r20, r19]);
        r16.children = r19;
        r16 = Reflect.apply(r18, r4, [r17, r16]);
        r14[1] = r16;
        r9.children = r14;
        r9 = Reflect.apply(r11, r4, [r10, r9]);
        return r9;
      }
      r9 = r12[7];
      r11 = r9.jsx;
      r9 = r12[6];
      r10 = r9.default;
      r9 = {style: null, children: null};
      r12 = r12[31];
      r14 = r12.empty;
      r12 = [];
      r12[0] = r14;
      r14 = {color: null};
      r14.color = r15;
      r12[1] = r14;
      r9.style = r12;
      r12 = "chat.effort.empty";
      r12 = Reflect.apply(r13, r4, [r12]);
      r9.children = r12;
      r9 = Reflect.apply(r11, r4, [r10, r9]);
      return r9;
    }, env);
  }

  // F29480
  function make29480(env) {
    return H.capture(function fn29480(arg1) {
      const get_effort = arg1.effort;
      const value = env[0];
      return get_effort === value;
    }, env);
  }

  // F29481
  function make29481(env) {
    return H.capture(function fn29481() {
      var r0, r1, r2, r3, r4;
      r4 = env;
      r3 = r4[27];
      r4 = r4[9];
      r2 = true;
      r0 = 0;
      if (!(!(r4 === r2))) {
        r0 = 1;
      }
      r3.value = r0;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F29482
  function make29482(env) {
    return H.capture(function fn29482(arg1) {
      const value = env[29];
      value(arg1);
      return void 0;
    }, env);
  }

  // F29483
  function make29483(env) {
    return H.capture(function fn29483() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r2 = r2[17];
      r3 = r2.current;
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("cancelAnimationFrame");
        r3 = r2.current;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2.current = r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29484
  function make29484(env) {
    return H.capture(function fn29484() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[17];
      r2 = r3.current;
      r1 = null;
      if (!(!(r2 === r1))) {
        r2 = H.scope(env);
        r0 = 0;
        r2[0] = r0;
        r4 = make35316(r2);
        r2[1] = r4;
        r2 = globalThis;
        r2 = H.globalValue("requestAnimationFrame");
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r4]);
        r3.current = r2;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29485
  function make29485(env) {
    return H.capture(function fn29485(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r2 = r3[18];
      r2 = r2.current;
      r4 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.max;
      r8 = H.globalValue("Math");
      r7 = r8.min;
      r0 = 1;
      r4 = arg1;
      r4 = Reflect.apply(r7, r8, [r0, r4]);
      r0 = 0;
      r4 = Reflect.apply(r5, r6, [r0, r4]);
      r2.target = r4;
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[8];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = r4.effortMotionSettled;
      r4 = Reflect.apply(r4, r1, [r2]);
      if (!(r4)) {
        r4 = r3[32];
        r4 = Reflect.apply(r4, r1, []);
        return r1;
      }
      r4 = r2.target;
      r2.x = r4;
      r3 = r3[30];
      r2 = r2.x;
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F29486
  function make29486(env) {
    return H.capture(function fn29486() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r4 = r3[21];
      r4 = r4.value;
      r0 = 1;
      if (!(r4 === r0)) {
        r4 = r3[15];
        r5 = r3[7];
        r4.current = r5;
        r4 = r3[16];
        r4.current = r5;
        r4 = r3[11];
        r1 = void 0;
        r4 = Reflect.apply(r4, r1, [r5]);
        r4 = r3[22];
        r4.value = r5;
        r4 = r3[18];
        r4 = r4.current;
        r5 = r3[19];
        r6 = r5.current;
        if (!(r6)) {
          r2 = true;
          r5.current = r2;
          r6 = r3[8];
          r4.x = r6;
          r0 = 0;
          r4.v = r0;
          r4.a = r0;
          r4.target = r6;
          r5 = r3[30];
          r5 = Reflect.apply(r5, r1, [r6]);
        } else {
          r5 = globalThis;
          r7 = H.globalValue("Math");
          r6 = r7.abs;
          r4 = r4.target;
          r5 = r3[8];
          r4 = r4 - r5;
          r4 = Reflect.apply(r6, r7, [r4]);
          r0 = 0.0005;
          if (!(!(r4 > r0))) {
            r4 = r3[33];
            r4 = Reflect.apply(r4, r1, [r5]);
          }
        }
        r3 = r3[5];
        r2 = null;
        if (!(r3 == r2)) {
          r3 = Reflect.apply(r3, r1, [r1]);
        }
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29487
  function make29487(env) {
    return H.capture(function fn29487() {
      return env[31];
    }, env);
  }

  // F29488
  function make29488(env) {
    return H.capture(function fn29488(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r8 = arguments[1];
      r1 = void 0;
      if (!(!(r8 === r1))) {
        r8 = true;
      }
      r3 = env;
      r4 = r3[14];
      r5 = r4.current;
      r4 = r5.choices;
      r4 = r4.length;
      r0 = 0;
      if (!(r4 === r0)) {
        r10 = arg1;
        r4 = env.p;
        r7 = r4[0];
        r4 = r4[1];
        r6 = r4[8];
        r6 = Reflect.apply(r7, r1, [r6]);
        r9 = r6.effortSafeIndex;
        r6 = r5.choices;
        r6 = r6.length;
        r6 = Reflect.apply(r9, r1, [r10, r6]);
        if (r8) {
          r8 = r3[16];
          r9 = r8.current;
          if (!(r6 === r9)) {
            r8.current = r6;
            r4 = r4[12];
            r4 = Reflect.apply(r7, r1, [r4]);
            r7 = r4.playHaptic;
            r4 = "tick";
            r4 = Reflect.apply(r7, r1, [r4]);
          }
        }
        r4 = r3[15];
        r4.current = r6;
        r3 = r3[11];
        r3 = Reflect.apply(r3, r1, [r6]);
        r4 = r5.onPreview;
        r2 = null;
        if (!(r4 == r2)) {
          r3 = r5.choices;
          r3 = r3[r6];
          r3 = Reflect.apply(r4, r5, [r3]);
        }
        return r1;
      }
      return r1;
    }, env);
  }

  // F29489
  function make29489(env) {
    return H.capture(function fn29489(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = H.scope(null);
            r5 = r4[14];
            r5 = r5.current;
            r6[0] = r5;
            r7 = r5.choices;
            r7 = r7.length;
            r0 = 0;
            if (r7 === r0) { block = 345; continue; }
            r11 = arg1;
            r7 = env.p;
            r8 = r7[0];
            r7 = r7[1];
            r9 = r7[8];
            r1 = void 0;
            r9 = Reflect.apply(r8, r1, [r9]);
            r10 = r9.effortSafeIndex;
            r9 = r5.choices;
            r9 = r9.length;
            r9 = Reflect.apply(r10, r1, [r11, r9]);
            r10 = r5.choices;
            r10 = r10[r9];
            r3 = null;
            r2 = r10 == r3;
            r11 = void 0;
            if (r2) { block = 117; continue; }
            r11 = r10.effort;
          case 117:
            r10 = r5.selectedEffort;
            r2 = r11 === r10;
            if (r2) { block = 173; continue; }
            r10 = r4[16];
            r11 = r10.current;
            if (r9 === r11) { block = 173; continue; }
            r10.current = r9;
            r7 = r7[12];
            r7 = Reflect.apply(r8, r1, [r7]);
            r8 = r7.playHaptic;
            r7 = "tick";
            r7 = Reflect.apply(r8, r1, [r7]);
          case 173:
            r8 = arg2;
            r7 = r4[18];
            r7 = r7.current;
            r7.x = r8;
            r7.v = r0;
            r7.a = r0;
            r7.target = r8;
            r7 = r4[15];
            r7.current = r9;
            r4 = r4[11];
            r4 = Reflect.apply(r4, r1, [r9]);
            r4 = r5.onPreview;
            if (r2) { block = 334; continue; }
            if (r4 == r3) { block = 256; continue; }
            r7 = r5.choices;
            r7 = r7[r9];
            r7 = Reflect.apply(r4, r5, [r7]);
          case 256:
            r8 = r5.onSelect;
            r7 = r5.choices;
            r7 = r7[r9];
            r7 = r7.effort;
            r8 = Reflect.apply(r8, r5, [r7]);
            if (!r8) { block = 299; continue; }
            r7 = r8.then;
            if (typeof r7 === "function") { block = 316; continue; }
          case 299:
            r7 = r5.onPreview;
            if (r7 == r3) { block = 332; continue; }
            r7 = Reflect.apply(r7, r5, [r1]);
            block = 332; continue;
          case 316:
            r7 = make35318(r6);
            r6 = r8.then;
            r6 = Reflect.apply(r6, r8, [r7, r7]);
          case 332:
            return r1;
          case 334:
            if (r4 == r3) { block = 343; continue; }
            r4 = Reflect.apply(r4, r5, [r1]);
          case 343:
            return r1;
          case 345:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F29490
  function make29490(env) {
    return H.capture(function fn29490() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, step;
      r7 = env;
      r11 = env.p;
      r6 = r11[0];
      r5 = r11[1];
      r8 = r5[13];
      r3 = void 0;
      r8 = Reflect.apply(r6, r3, [r8]);
      r9 = r8.Gesture;
      r8 = r9.Pan;
      r9 = Reflect.apply(r8, r9, []);
      r8 = r9.enabled;
      r15 = r7[6];
      r0 = 1;
      r2 = r15 > r0;
      r18 = Reflect.apply(r8, r9, [r2]);
      r16 = r18.onBegin;
      r8 = r11[18];
      r19 = [];
      r19[0] = r8;
      r14 = r7[21];
      r19[1] = r14;
      r8 = r7[24];
      r19[2] = r8;
      r13 = r11[5];
      r9 = r13.runOnJS;
      r19[3] = r9;
      r12 = r7[31];
      r19[4] = r12;
      r9 = r13.cancelAnimation;
      r19[5] = r9;
      r17 = r7[1];
      r19[6] = r17;
      r9 = r5[8];
      r9 = Reflect.apply(r6, r3, [r9]);
      r9 = r9.effortPctAt;
      r19[7] = r9;
      r22 = r7[20];
      r19[8] = r22;
      r9 = r5[8];
      r9 = Reflect.apply(r6, r3, [r9]);
      r9 = r9.effortIndexFromPct;
      r19[9] = r9;
      r19[10] = r15;
      r20 = r7[22];
      r19[11] = r20;
      r9 = r7[34];
      r19[12] = r9;
      r10 = H.scope(null);
      r10[0] = r3;
      r10[1] = r3;
      r10[2] = r3;
      r10[3] = r3;
      r10[4] = r3;
      r10[5] = r3;
      r10[6] = r3;
      r10[7] = r3;
      r10[8] = r3;
      r10[9] = r3;
      r10[10] = r3;
      r10[11] = r3;
      r35 = r19;
      r21 = H.begin(r35);
      r19 = r35;
      step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
      r19 = r21;
      r2 = r19 === r3;
      r19 = void 0;
      if (!(r2)) {
        r19 = r23;
      }
      r34 = void 0;
      if (!(r2)) {
        r23 = r35;
        step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
        r24 = r21;
        r4 = r24 === r3;
        r34 = void 0;
        r2 = r4;
        if (!(r4)) {
          r34 = r23;
          r2 = r4;
        }
      }
      r10[0] = r34;
      r33 = void 0;
      if (!(r2)) {
        r23 = r35;
        step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
        r24 = r21;
        r4 = r24 === r3;
        r33 = void 0;
        r2 = r4;
        if (!(r4)) {
          r33 = r23;
          r2 = r4;
        }
      }
      r10[1] = r33;
      r32 = void 0;
      if (!(r2)) {
        r23 = r35;
        step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
        r24 = r21;
        r4 = r24 === r3;
        r32 = void 0;
        r2 = r4;
        if (!(r4)) {
          r32 = r23;
          r2 = r4;
        }
      }
      r10[2] = r32;
      r31 = void 0;
      if (!(r2)) {
        r23 = r35;
        step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
        r24 = r21;
        r4 = r24 === r3;
        r31 = void 0;
        r2 = r4;
        if (!(r4)) {
          r31 = r23;
          r2 = r4;
        }
      }
      r10[3] = r31;
      r30 = void 0;
      if (!(r2)) {
        r23 = r35;
        step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
        r24 = r21;
        r4 = r24 === r3;
        r30 = void 0;
        r2 = r4;
        if (!(r4)) {
          r30 = r23;
          r2 = r4;
        }
      }
      r10[4] = r30;
      r29 = void 0;
      if (!(r2)) {
        r23 = r35;
        step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
        r24 = r21;
        r4 = r24 === r3;
        r29 = void 0;
        r2 = r4;
        if (!(r4)) {
          r29 = r23;
          r2 = r4;
        }
      }
      r10[5] = r29;
      r28 = void 0;
      if (!(r2)) {
        r23 = r35;
        step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
        r24 = r21;
        r4 = r24 === r3;
        r28 = void 0;
        r2 = r4;
        if (!(r4)) {
          r28 = r23;
          r2 = r4;
        }
      }
      r10[6] = r28;
      r27 = void 0;
      if (!(r2)) {
        r23 = r35;
        step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
        r24 = r21;
        r4 = r24 === r3;
        r27 = void 0;
        r2 = r4;
        if (!(r4)) {
          r27 = r23;
          r2 = r4;
        }
      }
      r10[7] = r27;
      r26 = void 0;
      if (!(r2)) {
        r23 = r35;
        step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
        r24 = r21;
        r4 = r24 === r3;
        r26 = void 0;
        r2 = r4;
        if (!(r4)) {
          r26 = r23;
          r2 = r4;
        }
      }
      r10[8] = r26;
      r25 = void 0;
      if (!(r2)) {
        r23 = r35;
        step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
        r24 = r21;
        r4 = r24 === r3;
        r25 = void 0;
        r2 = r4;
        if (!(r4)) {
          r25 = r23;
          r2 = r4;
        }
      }
      r10[9] = r25;
      r24 = void 0;
      if (!(r2)) {
        r23 = r35;
        step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
        r36 = r21;
        r4 = r36 === r3;
        r24 = void 0;
        r2 = r4;
        if (!(r4)) {
          r24 = r23;
          r2 = r4;
        }
      }
      r10[10] = r24;
      r23 = void 0;
      if (!(r2)) {
        step = H.next(r21); if (step) { r35 = step.value; } else { r21 = r35 = void 0; };
        r36 = r21;
        r4 = r36 === r3;
        r23 = void 0;
        r2 = r4;
        if (!(r4)) {
          r23 = r35;
          r2 = r4;
        }
      }
      r10[11] = r23;
      if (!(r2)) {
        H.close(r21, false);
      }
      r10 = make37893(r10);
      r21 = [];
      r21[0] = r34;
      r21[1] = r33;
      r21[2] = r32;
      r21[3] = r31;
      r21[4] = r30;
      r21[5] = r29;
      r21[6] = r28;
      r21[7] = r27;
      r21[8] = r26;
      r21[9] = r25;
      r21[10] = r24;
      r21[11] = r23;
      r10.__closure = r21;
      r1 = 15511637273985.0;
      r10.__workletHash = r1;
      r10.__initData = r19;
      r19 = Reflect.apply(r16, r18, [r10]);
      r16 = r19.onStart;
      r10 = r11[19];
      r23 = [];
      r23[0] = r10;
      r18 = r7[23];
      r23[1] = r18;
      r10 = r13.runOnJS;
      r23[2] = r10;
      r23[3] = r9;
      r10 = r5[8];
      r10 = Reflect.apply(r6, r3, [r10]);
      r10 = r10.effortIndexFromPct;
      r23[4] = r10;
      r10 = r5[8];
      r10 = Reflect.apply(r6, r3, [r10]);
      r10 = r10.effortPctAt;
      r23[5] = r10;
      r23[6] = r22;
      r23[7] = r15;
      r21 = r7[29];
      r23[8] = r21;
      r10 = H.scope(null);
      r10[0] = r3;
      r10[1] = r3;
      r10[2] = r3;
      r10[3] = r3;
      r10[4] = r3;
      r10[5] = r3;
      r10[6] = r3;
      r10[7] = r3;
      r33 = r23;
      r24 = H.begin(r33);
      r23 = r33;
      step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
      r23 = r24;
      r2 = r23 === r3;
      r23 = void 0;
      if (!(r2)) {
        r23 = r25;
      }
      r32 = void 0;
      if (!(r2)) {
        r25 = r33;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r26 = r24;
        r4 = r26 === r3;
        r32 = void 0;
        r2 = r4;
        if (!(r4)) {
          r32 = r25;
          r2 = r4;
        }
      }
      r10[0] = r32;
      r31 = void 0;
      if (!(r2)) {
        r25 = r33;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r26 = r24;
        r4 = r26 === r3;
        r31 = void 0;
        r2 = r4;
        if (!(r4)) {
          r31 = r25;
          r2 = r4;
        }
      }
      r10[1] = r31;
      r30 = void 0;
      if (!(r2)) {
        r25 = r33;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r26 = r24;
        r4 = r26 === r3;
        r30 = void 0;
        r2 = r4;
        if (!(r4)) {
          r30 = r25;
          r2 = r4;
        }
      }
      r10[2] = r30;
      r29 = void 0;
      if (!(r2)) {
        r25 = r33;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r26 = r24;
        r4 = r26 === r3;
        r29 = void 0;
        r2 = r4;
        if (!(r4)) {
          r29 = r25;
          r2 = r4;
        }
      }
      r10[3] = r29;
      r28 = void 0;
      if (!(r2)) {
        r25 = r33;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r26 = r24;
        r4 = r26 === r3;
        r28 = void 0;
        r2 = r4;
        if (!(r4)) {
          r28 = r25;
          r2 = r4;
        }
      }
      r10[4] = r28;
      r27 = void 0;
      if (!(r2)) {
        r25 = r33;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r26 = r24;
        r4 = r26 === r3;
        r27 = void 0;
        r2 = r4;
        if (!(r4)) {
          r27 = r25;
          r2 = r4;
        }
      }
      r10[5] = r27;
      r26 = void 0;
      if (!(r2)) {
        r25 = r33;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r34 = r24;
        r4 = r34 === r3;
        r26 = void 0;
        r2 = r4;
        if (!(r4)) {
          r26 = r25;
          r2 = r4;
        }
      }
      r10[6] = r26;
      r25 = void 0;
      if (!(r2)) {
        step = H.next(r24); if (step) { r33 = step.value; } else { r24 = r33 = void 0; };
        r34 = r24;
        r4 = r34 === r3;
        r25 = void 0;
        r2 = r4;
        if (!(r4)) {
          r25 = r33;
          r2 = r4;
        }
      }
      r10[7] = r25;
      if (!(r2)) {
        H.close(r24, false);
      }
      r10 = make37894(r10);
      r24 = [];
      r24[0] = r32;
      r24[1] = r31;
      r24[2] = r30;
      r24[3] = r29;
      r24[4] = r28;
      r24[5] = r27;
      r24[6] = r26;
      r24[7] = r25;
      r10.__closure = r24;
      r1 = 7926246130875.0;
      r10.__workletHash = r1;
      r10.__initData = r23;
      r16 = Reflect.apply(r16, r19, [r10]);
      r10 = r16.onUpdate;
      r23 = r11[20];
      r19 = [];
      r19[0] = r23;
      r23 = r5[8];
      r23 = Reflect.apply(r6, r3, [r23]);
      r23 = r23.effortPctAt;
      r19[1] = r23;
      r19[2] = r22;
      r19[3] = r21;
      r19[4] = r8;
      r21 = r5[8];
      r21 = Reflect.apply(r6, r3, [r21]);
      r21 = r21.effortIndexFromPct;
      r19[5] = r21;
      r19[6] = r15;
      r19[7] = r20;
      r20 = r13.runOnJS;
      r19[8] = r20;
      r19[9] = r9;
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
      r30 = r19;
      r20 = H.begin(r30);
      r19 = r30;
      step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
      r19 = r20;
      r2 = r19 === r3;
      r19 = void 0;
      if (!(r2)) {
        r19 = r21;
      }
      r29 = void 0;
      if (!(r2)) {
        r21 = r30;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r4 = r22 === r3;
        r29 = void 0;
        r2 = r4;
        if (!(r4)) {
          r29 = r21;
          r2 = r4;
        }
      }
      r9[0] = r29;
      r28 = void 0;
      if (!(r2)) {
        r21 = r30;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r4 = r22 === r3;
        r28 = void 0;
        r2 = r4;
        if (!(r4)) {
          r28 = r21;
          r2 = r4;
        }
      }
      r9[1] = r28;
      r27 = void 0;
      if (!(r2)) {
        r21 = r30;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r4 = r22 === r3;
        r27 = void 0;
        r2 = r4;
        if (!(r4)) {
          r27 = r21;
          r2 = r4;
        }
      }
      r9[2] = r27;
      r26 = void 0;
      if (!(r2)) {
        r21 = r30;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r4 = r22 === r3;
        r26 = void 0;
        r2 = r4;
        if (!(r4)) {
          r26 = r21;
          r2 = r4;
        }
      }
      r9[3] = r26;
      r25 = void 0;
      if (!(r2)) {
        r21 = r30;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r4 = r22 === r3;
        r25 = void 0;
        r2 = r4;
        if (!(r4)) {
          r25 = r21;
          r2 = r4;
        }
      }
      r9[4] = r25;
      r24 = void 0;
      if (!(r2)) {
        r21 = r30;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r4 = r22 === r3;
        r24 = void 0;
        r2 = r4;
        if (!(r4)) {
          r24 = r21;
          r2 = r4;
        }
      }
      r9[5] = r24;
      r23 = void 0;
      if (!(r2)) {
        r21 = r30;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r4 = r22 === r3;
        r23 = void 0;
        r2 = r4;
        if (!(r4)) {
          r23 = r21;
          r2 = r4;
        }
      }
      r9[6] = r23;
      r22 = void 0;
      if (!(r2)) {
        r21 = r30;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r31 = r20;
        r4 = r31 === r3;
        r22 = void 0;
        r2 = r4;
        if (!(r4)) {
          r22 = r21;
          r2 = r4;
        }
      }
      r9[7] = r22;
      r21 = void 0;
      if (!(r2)) {
        step = H.next(r20); if (step) { r30 = step.value; } else { r20 = r30 = void 0; };
        r31 = r20;
        r4 = r31 === r3;
        r21 = void 0;
        r2 = r4;
        if (!(r4)) {
          r21 = r30;
          r2 = r4;
        }
      }
      r9[8] = r21;
      if (!(r2)) {
        H.close(r20, false);
      }
      r9 = make37895(r9);
      r20 = [];
      r20[0] = r29;
      r20[1] = r28;
      r20[2] = r27;
      r20[3] = r26;
      r20[4] = r25;
      r20[5] = r24;
      r20[6] = r23;
      r20[7] = r22;
      r20[8] = r21;
      r9.__closure = r20;
      r1 = 17057085381840.0;
      r9.__workletHash = r1;
      r9.__initData = r19;
      r10 = Reflect.apply(r10, r16, [r9]);
      r9 = r10.onFinalize;
      r19 = r11[21];
      r16 = [];
      r16[0] = r19;
      r16[1] = r14;
      r16[2] = r18;
      r18 = r7[35];
      r16[3] = r18;
      r16[4] = r17;
      r16[5] = r8;
      r8 = H.scope(null);
      r8[0] = r3;
      r8[1] = r3;
      r8[2] = r3;
      r8[3] = r3;
      r8[4] = r3;
      r23 = r16;
      r17 = H.begin(r23);
      r16 = r23;
      step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
      r16 = r17;
      r2 = r16 === r3;
      r16 = void 0;
      if (!(r2)) {
        r16 = r18;
      }
      r22 = void 0;
      if (!(r2)) {
        r18 = r23;
        step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
        r19 = r17;
        r4 = r19 === r3;
        r22 = void 0;
        r2 = r4;
        if (!(r4)) {
          r22 = r18;
          r2 = r4;
        }
      }
      r8[0] = r22;
      r21 = void 0;
      if (!(r2)) {
        r18 = r23;
        step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
        r19 = r17;
        r4 = r19 === r3;
        r21 = void 0;
        r2 = r4;
        if (!(r4)) {
          r21 = r18;
          r2 = r4;
        }
      }
      r8[1] = r21;
      r20 = void 0;
      if (!(r2)) {
        r18 = r23;
        step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
        r19 = r17;
        r4 = r19 === r3;
        r20 = void 0;
        r2 = r4;
        if (!(r4)) {
          r20 = r18;
          r2 = r4;
        }
      }
      r8[2] = r20;
      r19 = void 0;
      if (!(r2)) {
        r18 = r23;
        step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
        r24 = r17;
        r4 = r24 === r3;
        r19 = void 0;
        r2 = r4;
        if (!(r4)) {
          r19 = r18;
          r2 = r4;
        }
      }
      r8[3] = r19;
      r18 = void 0;
      if (!(r2)) {
        step = H.next(r17); if (step) { r23 = step.value; } else { r17 = r23 = void 0; };
        r24 = r17;
        r4 = r24 === r3;
        r18 = void 0;
        r2 = r4;
        if (!(r4)) {
          r18 = r23;
          r2 = r4;
        }
      }
      r8[4] = r18;
      if (!(r2)) {
        H.close(r17, false);
      }
      r8 = make37896(r8);
      r17 = [];
      r17[0] = r22;
      r17[1] = r21;
      r17[2] = r20;
      r17[3] = r19;
      r17[4] = r18;
      r8.__closure = r17;
      r1 = 9354184886617.0;
      r8.__workletHash = r1;
      r8.__initData = r16;
      r8 = Reflect.apply(r9, r10, [r8]);
      r9 = r5[13];
      r9 = Reflect.apply(r6, r3, [r9]);
      r10 = r9.Gesture;
      r9 = r10.Tap;
      r10 = Reflect.apply(r9, r10, []);
      r9 = r10.enabled;
      r2 = r15 > r0;
      r10 = Reflect.apply(r9, r10, [r2]);
      r9 = r10.maxDuration;
      r0 = 5000;
      r10 = Reflect.apply(r9, r10, [r0]);
      r9 = r10.onEnd;
      r15 = r11[22];
      r11 = [];
      r11[0] = r15;
      r11[1] = r14;
      r13 = r13.runOnJS;
      r11[2] = r13;
      r11[3] = r12;
      r7 = r7[36];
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
      r2 = r11 === r3;
      r11 = void 0;
      if (!(r2)) {
        r11 = r13;
      }
      r16 = void 0;
      if (!(r2)) {
        r13 = r17;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r14 = r12;
        r4 = r14 === r3;
        r16 = void 0;
        r2 = r4;
        if (!(r4)) {
          r16 = r13;
          r2 = r4;
        }
      }
      r7[0] = r16;
      r15 = void 0;
      if (!(r2)) {
        r13 = r17;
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
      r7[1] = r15;
      r14 = void 0;
      if (!(r2)) {
        r13 = r17;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r18 = r12;
        r4 = r18 === r3;
        r14 = void 0;
        r2 = r4;
        if (!(r4)) {
          r14 = r13;
          r2 = r4;
        }
      }
      r7[2] = r14;
      r13 = void 0;
      if (!(r2)) {
        step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
        r18 = r12;
        r4 = r18 === r3;
        r13 = void 0;
        r2 = r4;
        if (!(r4)) {
          r13 = r17;
          r2 = r4;
        }
      }
      r7[3] = r13;
      if (!(r2)) {
        H.close(r12, false);
      }
      r7 = make37897(r7);
      r12 = [];
      r12[0] = r16;
      r12[1] = r15;
      r12[2] = r14;
      r12[3] = r13;
      r7.__closure = r12;
      r0 = 3994458536141.0;
      r7.__workletHash = r0;
      r7.__initData = r11;
      r7 = Reflect.apply(r9, r10, [r7]);
      r5 = r5[13];
      r5 = Reflect.apply(r6, r3, [r5]);
      r6 = r5.Gesture;
      r5 = r6.Race;
      r5 = Reflect.apply(r5, r6, [r8, r7]);
      return r5;
    }, env);
  }

  // F29491
  function make29491(env) {
    return H.capture(function fn29491() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r1 = r3[37];
      if (r1) {
        r4 = r3[9];
        r1 = true;
        if (!(r4 === r1)) {
          r5 = r3[38];
          r8 = env.p;
          r4 = r8[5];
          r6 = r4.withRepeat;
          r4 = r8[5];
          r7 = r4.withTiming;
          r4 = {duration: 2400, easing: null};
          r8 = r8[5];
          r8 = r8.Easing;
          r8 = r8.linear;
          r4.easing = r8;
          r0 = 1;
          r2 = void 0;
          r4 = Reflect.apply(r7, r2, [r0, r4]);
          r1 = false;
          r0 = -1;
          r4 = Reflect.apply(r6, r2, [r4, r0, r1]);
          r5.value = r4;
          r4 = make35328(r3);
          return r4;
        }
      }
      r4 = env.p;
      r4 = r4[5];
      r4 = r4.cancelAnimation;
      r3 = r3[38];
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r3]);
      r0 = 0;
      r3.value = r0;
      return r1;
    }, env);
  }

  // F29492 · onLayout
  function make29492(env) {
    return H.capture(function onLayout(arg1) {
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      const value = env[20];
      value.value = get_width;
      const value2 = env[13];
      value2(get_width);
      return void 0;
    }, env);
  }

  // F29493 · onAccessibilityAction
  function make29493(env) {
    return H.capture(function onAccessibilityAction(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r5 = r4[14];
      r6 = r5.current;
      r5 = arg1;
      r5 = r5.nativeEvent;
      r7 = r5.actionName;
      r0 = -1;
      r5 = "increment";
      if (!(!(r7 === r5))) {
        r0 = 1;
      }
      r5 = globalThis;
      r9 = H.globalValue("Math");
      r8 = r9.max;
      r11 = H.globalValue("Math");
      r10 = r11.min;
      r5 = r6.choices;
      r5 = r5.length;
      r1 = 1;
      r1 = r5 - r1;
      r5 = r4[15];
      r7 = r5.current;
      r7 = r7 + r0;
      r7 = Reflect.apply(r10, r11, [r1, r7]);
      r1 = 0;
      r7 = Reflect.apply(r8, r9, [r1, r7]);
      r8 = r5.current;
      if (!(r7 === r8)) {
        r8 = r4[16];
        r8.current = r7;
        r8 = env.p;
        r9 = r8[0];
        r8 = r8[1];
        r8 = r8[12];
        r2 = void 0;
        r8 = Reflect.apply(r9, r2, [r8]);
        r9 = r8.playHaptic;
        r8 = "tick";
        r8 = Reflect.apply(r9, r2, [r8]);
      }
      r5.current = r7;
      r5 = r4[22];
      r5.value = r7;
      r8 = r4[33];
      r5 = env.p;
      r9 = r5[0];
      r5 = r5[1];
      r5 = r5[8];
      r2 = void 0;
      r5 = Reflect.apply(r9, r2, [r5]);
      r9 = r5.effortPctFromIndex;
      r5 = r6.choices;
      r5 = r5.length;
      r5 = Reflect.apply(r9, r2, [r7, r5]);
      r5 = Reflect.apply(r8, r2, [r5]);
      r4 = r4[11];
      r4 = Reflect.apply(r4, r2, [r7]);
      r5 = r6.onPreview;
      r3 = null;
      if (!(r5 == r3)) {
        r4 = r6.choices;
        r4 = r4[r7];
        r4 = Reflect.apply(r5, r6, [r4]);
      }
      r5 = r6.onSelect;
      r4 = r6.choices;
      r4 = r4[r7];
      r4 = r4.effort;
      r4 = Reflect.apply(r5, r6, [r4]);
      return r2;
    }, env);
  }

  // F29494
  function make29494(env) {
    return H.capture(function fn29494(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[10];
      const value3 = {index: null, rate: null, size: null, brightness: null, top: null, count: null, clock: null, width: null, color: null, shadowOff: null};
      value3.index = arg2;
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[8];
      const value7 = value4(value6);
      const get_effortStarCycleRate = value7.effortStarCycleRate;
      const value8 = get_effortStarCycleRate(arg2);
      value3.rate = value8;
      const value9 = value5[8];
      const value10 = value4(value9);
      const get_effortStarBrightness = value10.effortStarBrightness;
      const value11 = get_effortStarBrightness(arg2);
      const value12 = 3 * value11;
      value3.size = value12;
      const value13 = value5[8];
      const value14 = value4(value13);
      const get_effortStarBrightness2 = value14.effortStarBrightness;
      const value15 = get_effortStarBrightness2(arg2);
      value3.brightness = value15;
      const value16 = value5[8];
      const value17 = value4(value16);
      const get_effortStarTop = value17.effortStarTop;
      const value18 = get_effortStarTop(arg2);
      value3.top = value18;
      const value19 = env[26];
      value3.count = value19;
      const value20 = env[28];
      value3.clock = value20;
      const value21 = env[25];
      value3.width = value21;
      const value22 = env[3];
      value3.color = value22;
      const value23 = env[4];
      value3.shadowOff = value23;
      return get_jsx(value2, value3, arg2);
    }, env);
  }

  // F29495
  function make29495(env) {
    return H.capture(function fn29495(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r8 = env;
      r13 = arg2;
      r1 = r8[10];
      r0 = r13 <= r1;
      r1 = null;
      if (!(r0)) {
        r2 = arg1;
        r9 = env.p;
        r3 = r9[7];
        r5 = r3.jsx;
        r3 = r9[3];
        r4 = r3.View;
        r3 = {style: null};
        r6 = r9[31];
        r7 = r6.tick;
        r6 = [];
        r6[0] = r7;
        r7 = {left: null, backgroundColor: null};
        r12 = r9[0];
        r9 = r9[1];
        r10 = r9[8];
        r0 = void 0;
        r10 = Reflect.apply(r12, r0, [r10]);
        r11 = r10.effortOffset;
        r10 = r8[12];
        r9 = r9[8];
        r9 = Reflect.apply(r12, r0, [r9]);
        r12 = r9.effortPctFromIndex;
        r9 = r8[6];
        r9 = Reflect.apply(r12, r0, [r13, r9]);
        r9 = Reflect.apply(r11, r0, [r10, r9]);
        r7.left = r9;
        r8 = r8[2];
        r7.backgroundColor = r8;
        r6[1] = r7;
        r3.style = r6;
        r2 = r2.key;
        r1 = Reflect.apply(r5, r0, [r4, r3, r2]);
      }
      return r1;
    }, env);
  }

  // F35311 · ReasoningEffortSliderTsx1
  function make35311(env) {
    return H.capture(function ReasoningEffortSliderTsx1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r7 = env;
      r6 = r7[0];
      r8 = r6.value;
      r6 = r7[1];
      r8 = r8 * r6;
      r6 = r7[2];
      r6 = r8 + r6;
      r3 = 1;
      r2 = r6 % r3;
      r1 = 0.06;
      if (!(r2 < r1)) {
        r4 = 0.94;
        r0 = r3;
        if (!(!(r4 < r2))) {
          r4 = r3 - r2;
          r0 = r4 / r1;
        }
      } else {
        r0 = r2 / r1;
      }
      r8 = r7[3];
      r6 = r7[4];
      r6 = r6.value;
      r5 = r8 < r6;
      r1 = 0;
      if (r5) {
        r1 = r3;
      }
      r6 = {opacity: null, transform: null};
      r8 = r7[5];
      r0 = r0 * r8;
      r0 = r0 * r1;
      r6.opacity = r0;
      r8 = {translateX: null};
      r9 = r7[6];
      r9 = r9.value;
      r2 = r3 - r2;
      r3 = r9 * r2;
      r7 = r7[7];
      r2 = 2;
      r2 = r7 / r2;
      r2 = r3 - r2;
      r8.translateX = r2;
      r7 = [];
      r7[0] = r8;
      r6.transform = r7;
      return r6;
    }, env);
  }

  // F35312 · ReasoningEffortSliderTsx2
  function make35312(env) {
    return H.capture(function ReasoningEffortSliderTsx2() {
      const value = env[0];
      const value2 = env[1];
      const get_value = value2.value;
      const value3 = env[2];
      const get_value2 = value3.value;
      return value(get_value, get_value2);
    }, env);
  }

  // F35313 · ReasoningEffortSliderTsx3
  function make35313(env) {
    return H.capture(function ReasoningEffortSliderTsx3() {
      const value = env[0];
      const value2 = env[1];
      const get_value = value2.value;
      return value(get_value);
    }, env);
  }

  // F35314 · ReasoningEffortSliderTsx4
  function make35314(env) {
    return H.capture(function ReasoningEffortSliderTsx4() {
      const value = env[0];
      const value2 = env[1];
      const get_value = value2.value;
      return value(get_value);
    }, env);
  }

  // F35315 · ReasoningEffortSliderTsx5
  function make35315(env) {
    return H.capture(function ReasoningEffortSliderTsx5(arg1) {
      const value = env[0];
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_Math2 = H.globalValue("Math");
      const get_min = global_Math2.min;
      const value2 = Reflect.apply(get_min, global_Math2, [1, arg1]);
      const value3 = Reflect.apply(get_max, global_Math, [0, value2]);
      value.value = value3;
      return void 0;
    }, env);
  }

  // F35316 · step
  function make35316(env) {
    return H.capture(function step(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env.p;
      r5 = r4[21];
      r5 = r5.value;
      r0 = 1;
      if (!(r5 === r0)) {
        r9 = env;
        r5 = arg1;
        r6 = r9[0];
        r10 = 0.016666666666666666;
        r0 = 0;
        if (!(r6 === r0)) {
          r6 = globalThis;
          r8 = H.globalValue("Math");
          r7 = r8.min;
          r11 = H.globalValue("Math");
          r6 = r11.max;
          r12 = r9[0];
          r12 = r5 - r12;
          r0 = 1000;
          r1 = r12 / r0;
          r0 = 0.001;
          r6 = Reflect.apply(r6, r11, [r0, r1]);
          r0 = 0.05;
          r10 = Reflect.apply(r7, r8, [r0, r6]);
        }
        r9[0] = r5;
        r5 = r4[18];
        r5 = r5.current;
        r6 = env.p.p;
        r8 = r6[0];
        r7 = r6[1];
        r6 = r7[8];
        r2 = void 0;
        r6 = Reflect.apply(r8, r2, [r6]);
        r6 = r6.effortMotionStep;
        r6 = Reflect.apply(r6, r2, [r5, r10]);
        r10 = r4[30];
        r6 = r5.x;
        r6 = Reflect.apply(r10, r2, [r6]);
        r6 = r7[8];
        r6 = Reflect.apply(r8, r2, [r6]);
        r6 = r6.effortMotionSettled;
        r10 = Reflect.apply(r6, r2, [r5]);
        r6 = r4[17];
        if (!(r10)) {
          r10 = globalThis;
          r10 = H.globalValue("requestAnimationFrame");
          r9 = r9[1];
          r9 = Reflect.apply(r10, r2, [r9]);
          r6.current = r9;
          return r2;
        }
        r3 = null;
        r6.current = r3;
        r6 = r5.target;
        r5.x = r6;
        r6 = r4[14];
        r6 = r6.current;
        r7 = r7[8];
        r7 = Reflect.apply(r8, r2, [r7]);
        r8 = r7.effortIndexFromPct;
        r7 = r5.x;
        r5 = r6.choices;
        r5 = r5.length;
        r7 = Reflect.apply(r8, r2, [r7, r5]);
        r5 = r4[15];
        r5.current = r7;
        r5 = r4[11];
        r5 = Reflect.apply(r5, r2, [r7]);
        r5 = r6.onPreview;
        if (!(r5 == r3)) {
          r5 = Reflect.apply(r5, r6, [r2]);
        }
        return r2;
      }
      r4 = r4[17];
      r2 = null;
      r4.current = r2;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F35317 · ReasoningEffortSliderTsx6
  function make35317(env) {
    return H.capture(function ReasoningEffortSliderTsx6(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r3 = arg1;
      r7 = r3.timeSincePreviousFrame;
      r2 = null;
      if (!(!(r7 == r2))) {
        r7 = 16;
      }
      r5 = env;
      r3 = r5[0];
      r3 = r3.value;
      r1 = 1;
      r0 = r1;
      if (!(!(r3 === r0))) {
        r3 = r5[1];
        r0 = r1 / r3;
      }
      r3 = r5[2];
      r4 = r3.value;
      r6 = r5[3];
      r6 = r6.value;
      r6 = r7 * r6;
      r5 = r5[4];
      r5 = r6 * r5;
      r0 = r5 * r0;
      r4 = r4 + r0;
      r0 = 100000;
      r0 = r4 % r0;
      r3.value = r0;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F35318 · clearPreview
  function make35318(env) {
    return H.capture(function clearPreview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r3 = r4.onPreview;
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = Reflect.apply(r3, r4, [r0]);
      }
      return r2;
    }, env);
  }

  // F35319 · ReasoningEffortSliderTsx7
  function make35319(env) {
    return H.capture(function ReasoningEffortSliderTsx7(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = arguments[1];
      r1 = void 0;
      if (!(!(r7 === r1))) {
        r7 = 0;
      }
      r2 = env;
      r14 = arg1;
      r4 = r2[0];
      r5 = r2[1];
      r3 = r2[2];
      r11 = r3.value;
      r15 = void 0;
      r13 = r5;
      r12 = r7;
      r4 = Reflect.apply(r4, r15, [r14, r13, r12, r11]);
      r3 = r2[3];
      r3 = Reflect.apply(r3, r1, [r4, r5]);
      r6 = r2[4];
      r7 = r2[5];
      r5 = {duration: 180, easing: null};
      r10 = r2[6];
      r9 = r10.out;
      r8 = r10.cubic;
      r8 = Reflect.apply(r9, r10, [r8]);
      r5.easing = r8;
      r5 = Reflect.apply(r7, r1, [r3, r5]);
      r6.value = r5;
      r5 = r2[7];
      r2 = r2[8];
      r2 = Reflect.apply(r5, r1, [r2]);
      r2 = Reflect.apply(r2, r1, [r4, r3]);
      return r1;
    }, env);
  }

  // F35320 · ReasoningEffortSliderTsx8
  function make35320(env) {
    return H.capture(function ReasoningEffortSliderTsx8(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = env[2];
      const get_value = value3.value;
      const value4 = value2(arg1, get_value);
      value(value4);
      return void 0;
    }, env);
  }

  // F35321 · ReasoningEffortSliderTsx14
  function make35321(env) {
    return H.capture(function ReasoningEffortSliderTsx14() {
      const value = {width: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.width = get_value;
      return value;
    }, env);
  }

  // F35322 · ReasoningEffortSliderTsx15
  function make35322(env) {
    return H.capture(function ReasoningEffortSliderTsx15() {
      const value = {opacity: null};
      const value2 = env[0];
      const value3 = env[1];
      const get_value = value3.value;
      const value4 = value2(get_value);
      const get_violet = value4.violet;
      value.opacity = get_violet;
      return value;
    }, env);
  }

  // F35323 · ReasoningEffortSliderTsx16
  function make35323(env) {
    return H.capture(function ReasoningEffortSliderTsx16() {
      const value = {opacity: null};
      const value2 = env[0];
      const value3 = env[1];
      const get_value = value3.value;
      const value4 = value2(get_value);
      const get_deep = value4.deep;
      value.opacity = get_deep;
      return value;
    }, env);
  }

  // F35324 · ReasoningEffortSliderTsx17
  function make35324(env) {
    return H.capture(function ReasoningEffortSliderTsx17() {
      const value = {left: null};
      const value2 = env[0];
      const value3 = env[1];
      const get_value = value3.value;
      const value4 = env[2];
      const get_value2 = value4.value;
      const value5 = value2(get_value, get_value2);
      value.left = value5;
      return value;
    }, env);
  }

  // F35325 · ReasoningEffortSliderTsx18
  function make35325(env) {
    return H.capture(function ReasoningEffortSliderTsx18() {
      const value = {opacity: null};
      const value2 = env[0];
      const value3 = env[1];
      const get_value = value3.value;
      const value4 = value2(get_value);
      value.opacity = value4;
      return value;
    }, env);
  }

  // F35326 · ReasoningEffortSliderTsx19
  function make35326(env) {
    return H.capture(function ReasoningEffortSliderTsx19() {
      const value = env[0];
      const value2 = env[1];
      const get_value = value2.value;
      const value3 = value(get_value);
      const value4 = {opacity: null, shadowOpacity: null, shadowRadius: null};
      value4.opacity = value3;
      const get_5 = 0.5;
      const value5 = value3 * get_5;
      value4.shadowOpacity = value5;
      const value6 = value3 * 16;
      value4.shadowRadius = value6;
      return value4;
    }, env);
  }

  // F35327 · ReasoningEffortSliderTsx20
  function make35327(env) {
    return H.capture(function ReasoningEffortSliderTsx20() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      r3 = r2.value;
      r2 = 0;
      r0 = r3 > r2;
      if (r0) {
        r3 = r1[1];
        r1 = r1[2];
        r1 = r1.value;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r1]);
      }
      r1 = {opacity: null};
      r1.opacity = r2;
      return r1;
    }, env);
  }

  // F35328
  function make35328(env) {
    return H.capture(function fn35328() {
      const get_p = env.p;
      const value = get_p[5];
      const get_cancelAnimation = value.cancelAnimation;
      const value2 = env[38];
      return get_cancelAnimation(value2);
    }, env);
  }

  // F35329 · ReasoningEffortSliderTsx21
  function make35329(env) {
    return H.capture(function ReasoningEffortSliderTsx21() {
      const value = {transform: null};
      const value2 = {translateX: null};
      const value3 = env[0];
      const get_value = value3.value;
      const value4 = env[1];
      const get_value2 = value4.value;
      const value5 = 2 * get_value2;
      const value6 = 1 - value5;
      const value7 = get_value * value6;
      value2.translateX = value7;
      const value8 = [];
      value8[0] = value2;
      value.transform = value8;
      return value;
    }, env);
  }

  // F37893 · ReasoningEffortSliderTsx9
  function make37893(env) {
    return H.capture(function ReasoningEffortSliderTsx9(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r4 = r3[0];
      r0 = 1;
      r4.value = r0;
      r4 = r3[1];
      r0 = 0;
      r4.value = r0;
      r5 = r3[2];
      r4 = r3[3];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = Reflect.apply(r4, r1, []);
      r6 = r3[4];
      r4 = r3[5];
      r4 = Reflect.apply(r6, r1, [r4]);
      r7 = r3[6];
      r4 = arg1;
      r6 = r4.x;
      r4 = r3[7];
      r4 = r4.value;
      r7 = Reflect.apply(r7, r1, [r6, r4]);
      r6 = r3[8];
      r4 = r3[9];
      r4 = Reflect.apply(r6, r1, [r7, r4]);
      r6 = r3[10];
      r7 = r6.value;
      if (!(r4 === r7)) {
        r6.value = r4;
        r3 = r3[11];
        r3 = Reflect.apply(r5, r1, [r3]);
        r2 = false;
        r3 = Reflect.apply(r3, r1, [r4, r2]);
      }
      return r1;
    }, env);
  }

  // F37894 · ReasoningEffortSliderTsx10
  function make37894(env) {
    return H.capture(function ReasoningEffortSliderTsx10(arg1) {
      const value = env[0];
      value.value = 1;
      const value2 = env[1];
      const value3 = env[2];
      const value4 = value2(value3);
      const value5 = env[3];
      const value6 = env[4];
      const get_x = arg1.x;
      const value7 = env[5];
      const get_value = value7.value;
      const value8 = value6(get_x, get_value);
      const value9 = env[6];
      const value10 = value5(value8, value9);
      value4(value10);
      const value11 = env[7];
      const get_x2 = arg1.x;
      const get_value2 = value7.value;
      const value12 = value6(get_x2, get_value2);
      value11(value12);
      return void 0;
    }, env);
  }

  // F37895 · ReasoningEffortSliderTsx11
  function make37895(env) {
    return H.capture(function ReasoningEffortSliderTsx11(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r5 = arg1;
      r4 = r1[0];
      r3 = r5.x;
      r2 = r1[1];
      r2 = r2.value;
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r3, r2]);
      r2 = r1[2];
      r2 = Reflect.apply(r2, r0, [r4]);
      r3 = r1[3];
      r2 = globalThis;
      r7 = H.globalValue("Number");
      r6 = r7.isFinite;
      r2 = r5.velocityX;
      r6 = Reflect.apply(r6, r7, [r2]);
      r2 = 0;
      if (r6) {
        r2 = r5.velocityX;
      }
      r3.value = r2;
      r3 = r1[4];
      r2 = r1[5];
      r2 = Reflect.apply(r3, r0, [r4, r2]);
      r3 = r1[6];
      r4 = r3.value;
      if (!(r2 === r4)) {
        r3.value = r2;
        r3 = r1[7];
        r1 = r1[8];
        r1 = Reflect.apply(r3, r0, [r1]);
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      return r0;
    }, env);
  }

  // F37896 · ReasoningEffortSliderTsx12
  function make37896(env) {
    return H.capture(function ReasoningEffortSliderTsx12() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[0];
      r0 = 0;
      r3.value = r0;
      r4 = r2[1];
      r3 = r4.value;
      r4.value = r0;
      r0 = 1;
      if (!(!(r3 === r0))) {
        r4 = r2[2];
        r3 = r2[3];
        r3 = r3.value;
        r2 = r2[4];
        r2 = r2.value;
        r1 = void 0;
        r2 = Reflect.apply(r4, r1, [r3, r2]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F37897 · ReasoningEffortSliderTsx13
  function make37897(env) {
    return H.capture(function ReasoningEffortSliderTsx13(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg2;
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r3 = env;
      r2 = arg1;
      r4 = r3[0];
      r0 = 0;
      r4.value = r0;
      r5 = r3[1];
      r4 = r3[2];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = Reflect.apply(r4, r1, []);
      r3 = r3[3];
      r2 = r2.x;
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  return make2885(void 0);
};
