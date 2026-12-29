// Metro 1087 · useSpringPresence
module.exports = function(H) {
  // F1088
  function make1088(env) {
    return H.capture(function module1087(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make8081(scope);
      const fn_useSpringPresence = make8083(scope);
      scope[15] = fn_useSpringPresence;
      const fn_SpringPresence = make8085(scope);
      scope[16] = fn_SpringPresence;
      scope[26] = make8090(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MenuPresence = make8086(scope);
      exports.SpringCollapse = make8091(scope);
      exports.SpringFold = make8087(scope);
      exports.SpringGrow = make8092(scope);
      exports.SpringMount = make8082(scope);
      exports.SpringPresence = fn_SpringPresence;
      exports.SpringRotate = make8088(scope);
      exports.SpringSwap = make8089(scope);
      exports.SuppressExiting = make8079(scope);
      exports.useExitSuppressed = make8080(scope);
      exports.useMenuPresence = make8084(scope);
      exports.useSpringPresence = fn_useSpringPresence;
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
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      scope[6] = 180;
      const get_createContext = value4.createContext;
      const value10 = get_createContext(false);
      scope[7] = value10;
      const global_Set = H.globalValue("Set");
      const value11 = ["flex", "flexGrow", "flexShrink", "flexBasis", "alignSelf", "width", "height", "minWidth", "minHeight", "maxWidth", "maxHeight", "margin", "marginTop", "marginBottom", "marginLeft", "marginRight", "marginHorizontal", "marginVertical", "marginStart", "marginEnd", "position", "top", "right", "bottom", "left", "zIndex"];
      const value12 = Reflect.construct(global_Set, [value11]);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[8] = value13;
      const value14 = {code: "(function SpringMotionTsx1(){let[progress,fade,fromX,fromY,fromScale]=this.__closure;const missing=1-progress.value;return{opacity:fade?progress.value:1,transform:[{translateX:fromX*missing},{translateY:fromY*missing},{scale:1-missing*(1-fromScale)}]};})"};
      scope[10] = value14;
      const value15 = {shadowOpacity: 0, shadowRadius: 0, elevation: 0};
      scope[11] = value15;
      const value16 = {code: "(function SpringMotionTsx2(finished){let[runOnJS,finish]=this.__closure;if(finished)runOnJS(finish)();})"};
      scope[12] = value16;
      const value17 = {code: "(function SpringMotionTsx3(){let[progress]=this.__closure;return{opacity:progress.value};})"};
      scope[13] = value17;
      const value18 = {code: "(function SpringMotionTsx4(){let[progress,fade,fromX,fromY,fromScale]=this.__closure;const missing=1-progress.value;return{opacity:fade?progress.value:1,transform:[{translateX:fromX*missing},{translateY:fromY*missing},{scale:1-missing*(1-fromScale)}]};})"};
      scope[14] = value18;
      const value19 = {code: "(function SpringMotionTsx5(_finished){let[runOnJS,finishOpen,id_2]=this.__closure;runOnJS(finishOpen)(id_2);})"};
      scope[17] = value19;
      const value20 = {code: "(function SpringMotionTsx6(finished){let[runOnJS,finishClose,id_2]=this.__closure;if(finished)runOnJS(finishClose)(id_2);})"};
      scope[18] = value20;
      const value21 = {code: "(function SpringMotionTsx7(){let[clipping,fold,measured]=this.__closure;if(!clipping.value)return{height:null,overflow:'visible'};return{height:fold.value*measured.value,overflow:'hidden'};})"};
      scope[19] = value21;
      const value22 = {code: "(function SpringMotionTsx8(){let[clipping,anchor,fold]=this.__closure;return{position:clipping.value?'absolute':'relative',top:clipping.value&&anchor!=='bottom'?0:null,bottom:clipping.value&&anchor==='bottom'?0:null,left:clipping.value?0:null,width:clipping.value?'100%':null,opacity:!clipping.value||anchor==='bottom'?1:fold.value,transform:[{translateY:!clipping.value||anchor==='bottom'?0:6*(1-fold.value)}]};})"};
      scope[20] = value22;
      const value23 = {code: "(function SpringMotionTsx9(){let[runOnJS,finishOpen,id_4]=this.__closure;runOnJS(finishOpen)(id_4);})"};
      scope[21] = value23;
      const value24 = {code: "(function SpringMotionTsx10(){let[rotation]=this.__closure;return{transform:[{rotate:rotation.value+\"deg\"}]};})"};
      scope[22] = value24;
      const value25 = {code: "(function SpringMotionTsx11(finished){let[runOnJS,settle]=this.__closure;if(finished)runOnJS(settle)();})"};
      scope[23] = value25;
      const value26 = {code: "(function SpringMotionTsx12(){let[enter]=this.__closure;return{opacity:enter.value,transform:[{scale:0.8+0.2*enter.value}]};})"};
      scope[24] = value26;
      const value27 = {code: "(function SpringMotionTsx13(){let[leave]=this.__closure;return{opacity:leave.value,transform:[{scale:1-0.15*(1-leave.value)}]};})"};
      scope[25] = value27;
      const value28 = {code: "(function SpringMotionTsx14(finished){let[open,unboundedWhenOpen,unbounded,runOnJS,setRendered]=this.__closure;if(finished&&open&&unboundedWhenOpen){unbounded.value=true;}if(finished&&!open){runOnJS(setRendered)(false);}})"};
      scope[27] = value28;
      const value29 = {code: "(function SpringMotionTsx15(){let[progress,unbounded,maxHeight]=this.__closure;const value=Math.min(1,Math.max(0,progress.value));return{maxHeight:unbounded.value?undefined:value*maxHeight,opacity:value};})"};
      scope[28] = value29;
      const value30 = {code: "(function SpringMotionTsx16(){let[progress,measured]=this.__closure;return{height:progress.value*measured.value};})"};
      scope[29] = value30;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value31 = {collapseClip: null, foldClip: null, foldMeasure: null, swapHost: null, swapLayer: null};
      const value32 = {overflow: "hidden"};
      value31.collapseClip = value32;
      const value33 = {overflow: "hidden"};
      value31.foldClip = value33;
      const value34 = {position: "absolute", top: 0, left: 0, width: "100%"};
      value31.foldMeasure = value34;
      const value35 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0};
      value31.swapHost = value35;
      const value36 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0, alignItems: "center", justifyContent: "center"};
      value31.swapLayer = value36;
      const value37 = Reflect.apply(get_create, get_StyleSheet, [value31]);
      scope[30] = value37;
      return void 0;
    }, env);
  }

  // F8079 · SuppressExiting
  function make8079(env) {
    return H.capture(function SuppressExiting(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[5];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 3;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2.when;
            r6 = r2.children;
            r2 = r4[0];
            if (!(r2 === r6)) { block = 71; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 71; continue; }
            r2 = r4[2];
            block = 133; continue;
          case 71:
            r7 = r3[5];
            r8 = r7.jsx;
            r3 = r3[7];
            r7 = r3.Provider;
            r3 = {value: null, children: null};
            r3.value = r5;
            r3.children = r6;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 133:
            return r2;
        }
      }
    }, env);
  }

  // F8080 · useExitSuppressed
  function make8080(env) {
    return H.capture(function useExitSuppressed() {
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[7];
      return get_useContext(value2);
    }, env);
  }

  // F8081 · pickLayoutStyle
  function make8081(env) {
    return H.capture(function pickLayoutStyle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r0 = void 0;
              r2 = void 0;
              r8 = void 0;
              r1 = r9[3];
              r4 = r1.StyleSheet;
              r3 = r4.flatten;
              r1 = arg1;
              r7 = Reflect.apply(r3, r4, [r1]);
              if (r7) { block = 37; continue; }
              return r0;
            case 37:
              handler = -1;
              r1 = {};
              r3 = 0;
              r2 = 0;
              r4 = globalThis;
              r5 = H.globalValue("Object");
              r4 = r5.keys;
              r4 = Reflect.apply(r4, r5, [r7]);
              r6 = r4;
              r5 = H.begin(r6);
              r4 = 1;
            case 70:
              handler = -1;
              r10 = r6;
              step = H.next(r5); if (step) { r12 = step.value; } else { r5 = r12 = void 0; };
              r10 = r5;
              if (r10 === r0) { block = 133; continue; }
              handler = 126;
              r8 = r12;
              r11 = r9[8];
              r10 = r11.has;
              r10 = Reflect.apply(r10, r11, [r12]);
              if (r10) { block = 106; continue; }
              block = 70; continue;
            case 106:
              handler = 126;
              r11 = r8;
              r10 = r7[r11];
              r1[r11] = r10;
              r10 = r2;
              r2 = r10 + r4;
              block = 70; continue;
            case 126:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 133:
              handler = -1;
              r0 = void 0;
              if (!(r2 > r3)) { block = 142; continue; }
              r0 = r1;
            case 142:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F8082 · SpringMount
  function make8082(env) {
    return H.capture(function SpringMount(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r30 = arg1;
            r15 = r12[0];
            r7 = r12[1];
            r6 = r7[5];
            r3 = void 0;
            r6 = Reflect.apply(r15, r3, [r6]);
            r6 = r6.c;
            r0 = 37;
            r8 = Reflect.apply(r6, r3, [r0]);
            r6 = r8[0];
            if (!(r6 === r30)) { block = 91; continue; }
            r11 = r8[1];
            r9 = r8[2];
            r6 = r8[3];
            r10 = r8[4];
            r13 = r8[5];
            r19 = r8[6];
            r18 = r8[7];
            r20 = r8[8];
            r17 = r8[9];
            r16 = r8[10];
            block = 271; continue;
          case 91:
            r14 = r30.children;
            r24 = r30.style;
            r25 = r30.fromScale;
            r26 = r30.fromX;
            r27 = r30.fromY;
            r28 = r30.preset;
            r29 = r30.fade;
            r22 = r30.exiting;
            r21 = r30.entering;
            r34 = {};
            r5 = null;
            r32 = Object.setPrototypeOf({children: 0, style: 0, fromScale: 0, fromX: 0, fromY: 0, preset: 0, fade: 0, exiting: 0, entering: 0}, r5);
            r33 = r30;
            r23 = H.spread(r34, r33, r32);
            r0 = 0;
            r8[r0] = r30;
            r0 = 1;
            r8[r0] = r14;
            r0 = 2;
            r8[r0] = r21;
            r0 = 3;
            r8[r0] = r22;
            r0 = 4;
            r8[r0] = r23;
            r0 = 5;
            r8[r0] = r24;
            r0 = 6;
            r8[r0] = r25;
            r0 = 7;
            r8[r0] = r26;
            r0 = 8;
            r8[r0] = r27;
            r0 = 9;
            r8[r0] = r28;
            r0 = 10;
            r8[r0] = r29;
            r16 = r29;
            r17 = r28;
            r20 = r27;
            r18 = r26;
            r19 = r25;
            r13 = r24;
            r10 = r23;
            r6 = r22;
            r9 = r21;
            r11 = r14;
          case 271:
            r0 = 1;
            r14 = r0;
            if (r19 === r3) { block = 284; continue; }
            r14 = r19;
          case 284:
            r19 = 0;
            if (r18 === r3) { block = 293; continue; }
            r19 = r18;
          case 293:
            r18 = 0;
            if (r20 === r3) { block = 302; continue; }
            r18 = r20;
          case 302:
            r25 = "panel";
            if (r17 === r3) { block = 313; continue; }
            r25 = r17;
          case 313:
            r23 = H.scope(env);
            r23[0] = r25;
            r20 = true;
            if (r16 === r3) { block = 329; continue; }
            r20 = r16;
          case 329:
            r7 = r7[6];
            r7 = Reflect.apply(r15, r3, [r7]);
            r7 = r7.useReduceMotionPreference;
            r7 = Reflect.apply(r7, r3, []);
            r5 = false;
            r5 = r7 === r5;
            r23[1] = r5;
            r16 = r12[2];
            r15 = r16.useContext;
            r7 = r12[7];
            r15 = Reflect.apply(r15, r3, [r7]);
            r7 = r12[4];
            r17 = r7.useSharedValue;
            if (!r5) { block = 391; continue; }
            r0 = 0;
          case 391:
            r21 = Reflect.apply(r17, r3, [r0]);
            r23[2] = r21;
            r17 = r8[11];
            if (!(r17 === r5)) { block = 434; continue; }
            r17 = r8[12];
            if (!(r17 === r25)) { block = 434; continue; }
            r17 = r8[13];
            if (!(r17 === r21)) { block = 434; continue; }
            r22 = r8[14];
            r17 = r8[15];
            block = 496; continue;
          case 434:
            r23 = make21194(r23);
            r24 = [];
            r24[0] = r5;
            r24[1] = r25;
            r24[2] = r21;
            r0 = 11;
            r8[r0] = r5;
            r0 = 12;
            r8[r0] = r25;
            r0 = 13;
            r8[r0] = r21;
            r0 = 14;
            r8[r0] = r23;
            r0 = 15;
            r8[r0] = r24;
            r17 = r24;
            r22 = r23;
          case 496:
            r16 = r16.useEffect;
            r16 = Reflect.apply(r16, r3, [r22, r17]);
            r16 = r7.useAnimatedStyle;
            r22 = r12[10];
            r17 = [];
            r17[0] = r22;
            r17[1] = r21;
            r17[2] = r20;
            r17[3] = r19;
            r17[4] = r18;
            r17[5] = r14;
            r14 = H.scope(null);
            r14[0] = r3;
            r14[1] = r3;
            r14[2] = r3;
            r14[3] = r3;
            r14[4] = r3;
            r24 = r17;
            r18 = H.begin(r24);
            r17 = r24;
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r17 = r18;
            r2 = r17 === r3;
            r17 = void 0;
            if (r2) { block = 599; continue; }
            r17 = r19;
          case 599:
            r23 = void 0;
            if (r2) { block = 632; continue; }
            r19 = r24;
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r20 = r18;
            r4 = r20 === r3;
            r23 = void 0;
            r2 = r4;
            if (r4) { block = 632; continue; }
            r23 = r19;
            r2 = r4;
          case 632:
            r14[0] = r23;
            r22 = void 0;
            if (r2) { block = 669; continue; }
            r19 = r24;
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r20 = r18;
            r4 = r20 === r3;
            r22 = void 0;
            r2 = r4;
            if (r4) { block = 669; continue; }
            r22 = r19;
            r2 = r4;
          case 669:
            r14[1] = r22;
            r21 = void 0;
            if (r2) { block = 706; continue; }
            r19 = r24;
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r20 = r18;
            r4 = r20 === r3;
            r21 = void 0;
            r2 = r4;
            if (r4) { block = 706; continue; }
            r21 = r19;
            r2 = r4;
          case 706:
            r14[2] = r21;
            r20 = void 0;
            if (r2) { block = 743; continue; }
            r19 = r24;
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r25 = r18;
            r4 = r25 === r3;
            r20 = void 0;
            r2 = r4;
            if (r4) { block = 743; continue; }
            r20 = r19;
            r2 = r4;
          case 743:
            r14[3] = r20;
            r19 = void 0;
            if (r2) { block = 777; continue; }
            step = H.next(r18); if (step) { r24 = step.value; } else { r18 = r24 = void 0; };
            r25 = r18;
            r4 = r25 === r3;
            r19 = void 0;
            r2 = r4;
            if (r4) { block = 777; continue; }
            r19 = r24;
            r2 = r4;
          case 777:
            r14[4] = r19;
            if (r2) { block = 787; continue; }
            H.close(r18, false);
          case 787:
            r14 = make31082(r14);
            r18 = [];
            r18[0] = r23;
            r18[1] = r22;
            r18[2] = r21;
            r18[3] = r20;
            r18[4] = r19;
            r14.__closure = r18;
            r0 = 17372240809206.0;
            r14.__workletHash = r0;
            r14.__initData = r17;
            r14 = Reflect.apply(r16, r3, [r14]);
            r18 = void 0;
            if (!r5) { block = 857; continue; }
            r18 = r9;
          case 857:
            r17 = void 0;
            if (!r5) { block = 870; continue; }
            r17 = void 0;
            if (r15) { block = 870; continue; }
            r17 = r6;
          case 870:
            if (!(r9 === r3)) { block = 881; continue; }
            if (r6 === r3) { block = 1218; continue; }
          case 881:
            r6 = r8[23];
            if (!(r6 === r13)) { block = 895; continue; }
            r15 = r8[24];
            block = 921; continue;
          case 895:
            r6 = r12[9];
            r6 = Reflect.apply(r6, r3, [r13]);
            r0 = 23;
            r8[r0] = r13;
            r0 = 24;
            r8[r0] = r6;
            r15 = r6;
          case 921:
            r6 = r8[25];
            if (!(r6 === r14)) { block = 943; continue; }
            r6 = r8[26];
            if (!(r6 === r13)) { block = 943; continue; }
            r9 = r8[27];
            block = 979; continue;
          case 943:
            r6 = [];
            r6[0] = r13;
            r6[1] = r14;
            r0 = 25;
            r8[r0] = r14;
            r0 = 26;
            r8[r0] = r13;
            r0 = 27;
            r8[r0] = r6;
            r9 = r6;
          case 979:
            r6 = r8[28];
            if (!(r6 === r11)) { block = 1001; continue; }
            r6 = r8[29];
            if (!(r6 === r9)) { block = 1001; continue; }
            r16 = r8[30];
            block = 1064; continue;
          case 1001:
            r6 = r12[5];
            r20 = r6.jsx;
            r6 = r7.default;
            r19 = r6.View;
            r6 = {style: null, children: null};
            r6.style = r9;
            r6.children = r11;
            r6 = Reflect.apply(r20, r3, [r19, r6]);
            r0 = 28;
            r8[r0] = r11;
            r0 = 29;
            r8[r0] = r9;
            r0 = 30;
            r8[r0] = r6;
            r16 = r6;
          case 1064:
            r6 = r8[31];
            if (!(r6 === r18)) { block = 1110; continue; }
            r6 = r8[32];
            if (!(r6 === r17)) { block = 1110; continue; }
            r6 = r8[33];
            if (!(r6 === r10)) { block = 1110; continue; }
            r6 = r8[34];
            if (!(r6 === r16)) { block = 1110; continue; }
            r6 = r8[35];
            if (!(r6 === r15)) { block = 1110; continue; }
            r6 = r8[36];
            block = 1216; continue;
          case 1110:
            r9 = r12[5];
            r20 = r9.jsx;
            r9 = r7.default;
            r19 = r9.View;
            r9 = {};
            r34 = r9;
            r33 = r10;
            r21 = H.spread(r34, r33);
            H.own(r9, "entering", r18);
            H.own(r9, "exiting", r17);
            H.own(r9, "style", r15);
            H.own(r9, "children", r16);
            r9 = Reflect.apply(r20, r3, [r19, r9]);
            r0 = 31;
            r8[r0] = r18;
            r0 = 32;
            r8[r0] = r17;
            r0 = 33;
            r8[r0] = r10;
            r0 = 34;
            r8[r0] = r16;
            r0 = 35;
            r8[r0] = r15;
            r0 = 36;
            r8[r0] = r9;
            r6 = r9;
          case 1216:
            return r6;
          case 1218:
            r6 = r8[16];
            if (!(r6 === r14)) { block = 1240; continue; }
            r6 = r8[17];
            if (!(r6 === r13)) { block = 1240; continue; }
            r9 = r8[18];
            block = 1276; continue;
          case 1240:
            r6 = [];
            r6[0] = r13;
            r6[1] = r14;
            r0 = 16;
            r8[r0] = r14;
            r0 = 17;
            r8[r0] = r13;
            r0 = 18;
            r8[r0] = r6;
            r9 = r6;
          case 1276:
            r6 = r8[19];
            if (!(r6 === r11)) { block = 1306; continue; }
            r6 = r8[20];
            if (!(r6 === r10)) { block = 1306; continue; }
            r6 = r8[21];
            if (!(r6 === r9)) { block = 1306; continue; }
            r6 = r8[22];
            block = 1386; continue;
          case 1306:
            r12 = r12[5];
            r13 = r12.jsx;
            r7 = r7.default;
            r12 = r7.View;
            r7 = {};
            r34 = r7;
            r33 = r10;
            r14 = H.spread(r34, r33);
            H.own(r7, "style", r9);
            H.own(r7, "children", r11);
            r7 = Reflect.apply(r13, r3, [r12, r7]);
            r0 = 19;
            r8[r0] = r11;
            r0 = 20;
            r8[r0] = r10;
            r0 = 21;
            r8[r0] = r9;
            r0 = 22;
            r8[r0] = r7;
            r6 = r7;
          case 1386:
            return r6;
        }
      }
    }, env);
  }

  // F8083 · useSpringPresence
  function make8083(env) {
    return H.capture(function useSpringPresence(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      r11 = H.scope(env);
      r9 = arg1;
      r11[0] = r9;
      r7 = arguments[1];
      r3 = void 0;
      if (!(!(r7 === r3))) {
        r7 = {};
      }
      r11[1] = r3;
      r11[2] = r3;
      r11[3] = r3;
      r11[4] = r3;
      r11[5] = r3;
      r11[6] = r3;
      r11[7] = r3;
      r6 = r7.fromScale;
      if (!(!(r6 === r3))) {
        r6 = 1;
      }
      r14 = r7.fromX;
      if (!(!(r14 === r3))) {
        r14 = 0;
      }
      r13 = r7.fromY;
      if (!(!(r13 === r3))) {
        r13 = 0;
      }
      r18 = r7.preset;
      if (!(!(r18 === r3))) {
        r18 = "panel";
      }
      r11[1] = r18;
      r15 = r7.fade;
      if (!(!(r15 === r3))) {
        r15 = true;
      }
      r8 = env;
      r19 = r7.onHidden;
      r10 = r8[0];
      r7 = r8[1];
      r7 = r7[6];
      r7 = Reflect.apply(r10, r3, [r7]);
      r7 = r7.useReduceMotionPreference;
      r7 = Reflect.apply(r7, r3, []);
      r2 = false;
      r2 = r7 === r2;
      r11[2] = r2;
      r12 = r8[2];
      r7 = r12.useState;
      r10 = Reflect.apply(r7, r3, [r9]);
      r17 = r10;
      r7 = H.begin(r17);
      r10 = r17;
      step = H.next(r7); if (step) { r16 = step.value; } else { r7 = r16 = void 0; };
      r10 = r7;
      r4 = r10 === r3;
      r10 = void 0;
      if (!(r4)) {
        r10 = r16;
      }
      r16 = void 0;
      if (!(r4)) {
        step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
        r20 = r7;
        r5 = r20 === r3;
        r16 = void 0;
        r4 = r5;
        if (!(r5)) {
          r16 = r17;
          r4 = r5;
        }
      }
      r11[3] = r16;
      if (!(r4)) {
        H.close(r7, false);
      }
      r7 = r8[4];
      r16 = r7.useSharedValue;
      r0 = 0;
      if (r9) {
        r0 = 1;
      }
      r16 = Reflect.apply(r16, r3, [r0]);
      r11[4] = r16;
      r17 = r12.useRef;
      r17 = Reflect.apply(r17, r3, [r10]);
      r11[5] = r17;
      r17.current = r10;
      r17 = r12.useRef;
      r17 = Reflect.apply(r17, r3, [r19]);
      r11[6] = r17;
      r17.current = r19;
      r20 = r12.useCallback;
      r19 = [];
      r17 = make21195(r11);
      r19 = Reflect.apply(r20, r3, [r17, r19]);
      r11[7] = r19;
      r17 = r12.useEffect;
      r12 = [];
      r12[0] = r2;
      r12[1] = r19;
      r12[2] = r18;
      r12[3] = r16;
      r12[4] = r9;
      r11 = make21196(r11);
      r11 = Reflect.apply(r17, r3, [r11, r12]);
      r12 = r7.useAnimatedStyle;
      r11 = r8[13];
      r17 = [];
      r17[0] = r11;
      r17[1] = r16;
      r11 = H.scope(null);
      r11[0] = r3;
      r20 = r17;
      r18 = H.begin(r20);
      r17 = r20;
      step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
      r17 = r18;
      r2 = r17 === r3;
      r17 = void 0;
      if (!(r2)) {
        r17 = r19;
      }
      r19 = void 0;
      if (!(r2)) {
        step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
        r21 = r18;
        r4 = r21 === r3;
        r19 = void 0;
        r2 = r4;
        if (!(r4)) {
          r19 = r20;
          r2 = r4;
        }
      }
      r11[0] = r19;
      if (!(r2)) {
        H.close(r18, false);
      }
      r11 = make31083(r11);
      r18 = [];
      r18[0] = r19;
      r11.__closure = r18;
      r0 = 311862069685.0;
      r11.__workletHash = r0;
      r11.__initData = r17;
      r11 = Reflect.apply(r12, r3, [r11]);
      r7 = r7.useAnimatedStyle;
      r17 = r8[14];
      r12 = [];
      r12[0] = r17;
      r12[1] = r16;
      r12[2] = r15;
      r12[3] = r14;
      r12[4] = r13;
      r12[5] = r6;
      r6 = H.scope(null);
      r6[0] = r3;
      r6[1] = r3;
      r6[2] = r3;
      r6[3] = r3;
      r6[4] = r3;
      r19 = r12;
      r13 = H.begin(r19);
      r12 = r19;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r12 = r13;
      r2 = r12 === r3;
      r12 = void 0;
      if (!(r2)) {
        r12 = r14;
      }
      r18 = void 0;
      if (!(r2)) {
        r14 = r19;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r4 = r15 === r3;
        r18 = void 0;
        r2 = r4;
        if (!(r4)) {
          r18 = r14;
          r2 = r4;
        }
      }
      r6[0] = r18;
      r17 = void 0;
      if (!(r2)) {
        r14 = r19;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r4 = r15 === r3;
        r17 = void 0;
        r2 = r4;
        if (!(r4)) {
          r17 = r14;
          r2 = r4;
        }
      }
      r6[1] = r17;
      r16 = void 0;
      if (!(r2)) {
        r14 = r19;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r4 = r15 === r3;
        r16 = void 0;
        r2 = r4;
        if (!(r4)) {
          r16 = r14;
          r2 = r4;
        }
      }
      r6[2] = r16;
      r15 = void 0;
      if (!(r2)) {
        r14 = r19;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r20 = r13;
        r4 = r20 === r3;
        r15 = void 0;
        r2 = r4;
        if (!(r4)) {
          r15 = r14;
          r2 = r4;
        }
      }
      r6[3] = r15;
      r14 = void 0;
      if (!(r2)) {
        step = H.next(r13); if (step) { r19 = step.value; } else { r13 = r19 = void 0; };
        r20 = r13;
        r4 = r20 === r3;
        r14 = void 0;
        r2 = r4;
        if (!(r4)) {
          r14 = r19;
          r2 = r4;
        }
      }
      r6[4] = r14;
      if (!(r2)) {
        H.close(r13, false);
      }
      r6 = make31084(r6);
      r13 = [];
      r13[0] = r18;
      r13[1] = r17;
      r13[2] = r16;
      r13[3] = r15;
      r13[4] = r14;
      r6.__closure = r13;
      r0 = 1030983766931.0;
      r6.__workletHash = r0;
      r6.__initData = r12;
      r7 = Reflect.apply(r7, r3, [r6]);
      r6 = {mounted: null, retreating: null, backdropStyle: null, contentStyle: null, shadowOffStyle: null};
      r6.mounted = r10;
      r12 = r10;
      if (r12) {
        r12 = !r9;
      }
      r6.retreating = r12;
      r6.backdropStyle = r11;
      r6.contentStyle = r7;
      r7 = null;
      if (r10) {
        r7 = null;
        if (!(r9)) {
          r7 = r8[11];
        }
      }
      r6.shadowOffStyle = r7;
      return r6;
    }, env);
  }

  // F8084 · useMenuPresence
  function make8084(env) {
    return H.capture(function useMenuPresence(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r4 = arg2;
      r8 = r2[0];
      r7 = r2[1];
      r3 = r7[5];
      r1 = void 0;
      r3 = Reflect.apply(r8, r1, [r3]);
      r3 = r3.c;
      r0 = 4;
      r5 = Reflect.apply(r3, r1, [r0]);
      r3 = r5[0];
      if (!(!(r3 === r4))) {
        r6 = r5[1];
      } else {
        r3 = r4;
        if (!(!(r3 === r1))) {
          r3 = {};
        }
        r0 = 0;
        r5[r0] = r4;
        r0 = 1;
        r5[r0] = r3;
        r6 = r3;
      }
      r3 = r5[2];
      if (!(!(r3 === r6))) {
        r4 = r5[3];
      } else {
        r3 = {};
        r7 = r7[7];
        r7 = Reflect.apply(r8, r1, [r7]);
        r10 = r7.MENU_PRESENCE;
        r11 = r3;
        r7 = H.spread(r11, r10);
        r11 = r3;
        r10 = r6;
        r7 = H.spread(r11, r10);
        r0 = 2;
        r5[r0] = r6;
        r0 = 3;
        r5[r0] = r3;
        r4 = r3;
      }
      r3 = arg1;
      r2 = r2[15];
      r2 = Reflect.apply(r2, r1, [r3, r4]);
      return r2;
    }, env);
  }

  // F8085 · SpringPresence
  function make8085(env) {
    return H.capture(function SpringPresence(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = env;
      r6 = arg1;
      r7 = r6.visible;
      r5 = r6.children;
      r11 = r6.style;
      r9 = r6.pointerEvents;
      r14 = {};
      r1 = null;
      r12 = Object.setPrototypeOf({visible: 0, children: 0, style: 0, pointerEvents: 0}, r1);
      r13 = r6;
      r4 = H.spread(r14, r13, r12);
      r3 = r2[15];
      r0 = void 0;
      r10 = Reflect.apply(r3, r0, [r7, r4]);
      r3 = r2[2];
      r3 = r3.useRef;
      r6 = Reflect.apply(r3, r0, [r5]);
      if (r7) {
        r6.current = r5;
      }
      r3 = r10.mounted;
      if (!(r3)) {
        return r1;
      }
      r3 = r2[5];
      r4 = r3.jsx;
      r2 = r2[4];
      r2 = r2.default;
      r3 = r2.View;
      r2 = {style: null, pointerEvents: null, children: null};
      r8 = [];
      r8[0] = r11;
      r11 = r10.contentStyle;
      r8[1] = r11;
      r10 = r10.shadowOffStyle;
      r8[2] = r10;
      r2.style = r8;
      r8 = "none";
      if (r7) {
        if (!(!(r9 == r1))) {
          r9 = "auto";
        }
        r8 = r9;
      }
      r2.pointerEvents = r8;
      if (!(r7)) {
        r5 = r6.current;
      }
      r2.children = r5;
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      return r2;
    }, env);
  }

  // F8086 · MenuPresence
  function make8086(env) {
    return H.capture(function MenuPresence(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r12 = r3[0];
            r11 = r3[1];
            r4 = r11[5];
            r1 = void 0;
            r4 = Reflect.apply(r12, r1, [r4]);
            r4 = r4.c;
            r0 = 5;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2.visible;
            r8 = r2.children;
            r6 = r2.style;
            r7 = r2.pointerEvents;
            r2 = r4[0];
            if (!(r2 === r8)) { block = 96; continue; }
            r2 = r4[1];
            if (!(r2 === r7)) { block = 96; continue; }
            r2 = r4[2];
            if (!(r2 === r6)) { block = 96; continue; }
            r2 = r4[3];
            if (!(r2 === r5)) { block = 96; continue; }
            r2 = r4[4];
            block = 202; continue;
          case 96:
            r9 = r3[5];
            r10 = r9.jsx;
            r9 = r3[16];
            r3 = {visible: null};
            r3.visible = r5;
            r11 = r11[7];
            r11 = Reflect.apply(r12, r1, [r11]);
            r13 = r11.MENU_PRESENCE;
            r14 = r3;
            r11 = H.spread(r14, r13);
            H.own(r3, "style", r6);
            H.own(r3, "pointerEvents", r7);
            H.own(r3, "children", r8);
            r3 = Reflect.apply(r10, r1, [r9, r3]);
            r0 = 0;
            r4[r0] = r8;
            r0 = 1;
            r4[r0] = r7;
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r3;
            r2 = r3;
          case 202:
            return r2;
        }
      }
    }, env);
  }

  // F8087 · SpringFold
  function make8087(env) {
    return H.capture(function SpringFold(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var step;
      r18 = H.scope(env);
      r13 = arg1;
      r17 = r13.open;
      r18[0] = r17;
      r21 = r13.style;
      r15 = r13.children;
      r25 = r13.onSettled;
      r24 = r13.snapClose;
      r4 = void 0;
      if (!(!(r24 === r4))) {
        r24 = false;
      }
      r18[1] = r24;
      r10 = r13.instant;
      if (!(!(r10 === r4))) {
        r10 = false;
      }
      r22 = r13.anchor;
      if (!(!(r22 === r4))) {
        r22 = "top";
      }
      r27 = r13.openPreset;
      if (!(!(r27 === r4))) {
        r27 = "panel";
      }
      r18[2] = r27;
      r30 = r13.closePreset;
      if (!(!(r30 === r4))) {
        r30 = "page";
      }
      r9 = env;
      r18[3] = r30;
      r33 = {};
      r8 = null;
      r31 = Object.setPrototypeOf({open: 0, style: 0, children: 0, onSettled: 0, snapClose: 0, instant: 0, anchor: 0, openPreset: 0, closePreset: 0}, r8);
      r32 = r13;
      r14 = H.spread(r33, r32, r31);
      r18[4] = r4;
      r18[5] = r4;
      r18[6] = r4;
      r18[7] = r4;
      r18[8] = r4;
      r18[9] = r4;
      r18[10] = r4;
      r18[11] = r4;
      r18[12] = r4;
      r18[13] = r4;
      r18[14] = r4;
      r18[15] = r4;
      r18[16] = r4;
      r12 = r9[0];
      r11 = r9[1];
      r11 = r11[6];
      r11 = Reflect.apply(r12, r4, [r11]);
      r11 = r11.useReduceMotionPreference;
      r11 = Reflect.apply(r11, r4, []);
      r5 = false;
      r3 = r11 === r5;
      if (r3) {
        r3 = !r10;
      }
      r18[4] = r3;
      r20 = r9[2];
      r10 = r20.useState;
      r10 = Reflect.apply(r10, r4, [r17]);
      r13 = r10;
      r11 = H.begin(r13);
      r10 = r13;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r10 = r11;
      r6 = r10 === r4;
      r10 = void 0;
      if (!(r6)) {
        r10 = r12;
      }
      r12 = void 0;
      if (!(r6)) {
        step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
        r16 = r11;
        r7 = r16 === r4;
        r12 = void 0;
        r6 = r7;
        if (!(r7)) {
          r12 = r13;
          r6 = r7;
        }
      }
      r18[5] = r12;
      if (!(r6)) {
        H.close(r11, false);
      }
      r12 = r9[4];
      r11 = r12.useSharedValue;
      r1 = 0;
      r13 = Reflect.apply(r11, r4, [r1]);
      r18[6] = r13;
      r11 = r12.useSharedValue;
      r0 = 0;
      if (r17) {
        r0 = 1;
      }
      r11 = Reflect.apply(r11, r4, [r0]);
      r18[7] = r11;
      r16 = r20.useRef;
      r16 = Reflect.apply(r16, r4, [r5]);
      r18[8] = r16;
      r16 = r12.useSharedValue;
      r23 = Reflect.apply(r16, r4, [r5]);
      r18[9] = r23;
      r16 = r20.useRef;
      r16 = Reflect.apply(r16, r4, [r17]);
      r18[10] = r16;
      r16 = r20.useRef;
      r16 = Reflect.apply(r16, r4, [r15]);
      if (r17) {
        r16.current = r15;
      }
      r19 = r20.useRef;
      r19 = Reflect.apply(r19, r4, [r25]);
      r18[11] = r19;
      r19.current = r25;
      r19 = r20.useRef;
      r19 = Reflect.apply(r19, r4, [r1]);
      r18[12] = r19;
      r19 = r20.useRef;
      r19 = Reflect.apply(r19, r4, [r3]);
      r18[13] = r19;
      r26 = r20.useCallback;
      r25 = [];
      r19 = make21197(r18);
      r19 = Reflect.apply(r26, r4, [r19, r25]);
      r18[14] = r19;
      r28 = r20.useCallback;
      r26 = [];
      r26[0] = r23;
      r26[1] = r19;
      r25 = make21198(r18);
      r28 = Reflect.apply(r28, r4, [r25, r26]);
      r18[15] = r28;
      r29 = r20.useCallback;
      r26 = [];
      r26[0] = r19;
      r25 = make21199(r18);
      r29 = Reflect.apply(r29, r4, [r25, r26]);
      r18[16] = r29;
      r26 = r20.useLayoutEffect;
      r25 = [];
      r25[0] = r3;
      r25[1] = r23;
      r25[2] = r30;
      r25[3] = r29;
      r25[4] = r28;
      r25[5] = r11;
      r25[6] = r13;
      r25[7] = r19;
      r25[8] = r17;
      r25[9] = r27;
      r25[10] = r24;
      r24 = make21200(r18);
      r24 = Reflect.apply(r26, r4, [r24, r25]);
      r24 = r20.useEffect;
      r20 = [];
      r20[0] = r3;
      r20[1] = r23;
      r20[2] = r11;
      r20[3] = r19;
      r20[4] = r17;
      r20[5] = r10;
      r19 = make21201(r18);
      r19 = Reflect.apply(r24, r4, [r19, r20]);
      r19 = r12.useAnimatedStyle;
      r24 = r9[19];
      r20 = [];
      r20[0] = r24;
      r20[1] = r23;
      r20[2] = r11;
      r20[3] = r13;
      r13 = H.scope(null);
      r13[0] = r4;
      r13[1] = r4;
      r13[2] = r4;
      r28 = r20;
      r24 = H.begin(r28);
      r20 = r28;
      step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
      r20 = r24;
      r3 = r20 === r4;
      r20 = void 0;
      if (!(r3)) {
        r20 = r25;
      }
      r27 = void 0;
      if (!(r3)) {
        r25 = r28;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r26 = r24;
        r5 = r26 === r4;
        r27 = void 0;
        r3 = r5;
        if (!(r5)) {
          r27 = r25;
          r3 = r5;
        }
      }
      r13[0] = r27;
      r26 = void 0;
      if (!(r3)) {
        r25 = r28;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r29 = r24;
        r5 = r29 === r4;
        r26 = void 0;
        r3 = r5;
        if (!(r5)) {
          r26 = r25;
          r3 = r5;
        }
      }
      r13[1] = r26;
      r25 = void 0;
      if (!(r3)) {
        step = H.next(r24); if (step) { r28 = step.value; } else { r24 = r28 = void 0; };
        r29 = r24;
        r5 = r29 === r4;
        r25 = void 0;
        r3 = r5;
        if (!(r5)) {
          r25 = r28;
          r3 = r5;
        }
      }
      r13[2] = r25;
      if (!(r3)) {
        H.close(r24, false);
      }
      r13 = make31087(r13);
      r24 = [];
      r24[0] = r27;
      r24[1] = r26;
      r24[2] = r25;
      r13.__closure = r24;
      r1 = 16143618456575.0;
      r13.__workletHash = r1;
      r13.__initData = r20;
      r20 = Reflect.apply(r19, r4, [r13]);
      r13 = r12.useAnimatedStyle;
      r24 = r9[20];
      r19 = [];
      r19[0] = r24;
      r19[1] = r23;
      r19[2] = r22;
      r19[3] = r11;
      r11 = H.scope(null);
      r11[0] = r4;
      r11[1] = r4;
      r11[2] = r4;
      r26 = r19;
      r22 = H.begin(r26);
      r19 = r26;
      step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
      r19 = r22;
      r3 = r19 === r4;
      r19 = void 0;
      if (!(r3)) {
        r19 = r23;
      }
      r25 = void 0;
      if (!(r3)) {
        r23 = r26;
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
      r11[0] = r25;
      r24 = void 0;
      if (!(r3)) {
        r23 = r26;
        step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
        r27 = r22;
        r5 = r27 === r4;
        r24 = void 0;
        r3 = r5;
        if (!(r5)) {
          r24 = r23;
          r3 = r5;
        }
      }
      r11[1] = r24;
      r23 = void 0;
      if (!(r3)) {
        step = H.next(r22); if (step) { r26 = step.value; } else { r22 = r26 = void 0; };
        r27 = r22;
        r5 = r27 === r4;
        r23 = void 0;
        r3 = r5;
        if (!(r5)) {
          r23 = r26;
          r3 = r5;
        }
      }
      r11[2] = r23;
      if (!(r3)) {
        H.close(r22, false);
      }
      r11 = make31088(r11);
      r22 = [];
      r22[0] = r25;
      r22[1] = r24;
      r22[2] = r23;
      r11.__closure = r22;
      r1 = 17005011487089.0;
      r11.__workletHash = r1;
      r11.__initData = r19;
      r19 = Reflect.apply(r13, r4, [r11]);
      if (!(r10)) {
        return r8;
      }
      r13 = r9[5];
      r11 = r13.jsx;
      r9 = r12.default;
      r10 = r9.View;
      r9 = {};
      r33 = r9;
      r32 = r14;
      r14 = H.spread(r33, r32);
      r14 = [];
      r14[0] = r21;
      r14[1] = r20;
      H.own(r9, "style", r14);
      r14 = "none";
      if (r17) {
        r14 = "auto";
      }
      r18 = make21202(r18);
      H.own(r9, "pointerEvents", r14);
      r14 = r13.jsx;
      r12 = r12.default;
      r13 = r12.View;
      r12 = {collapsable: false, style: null, onLayout: null, children: null};
      r12.style = r19;
      r12.onLayout = r18;
      if (!(r17)) {
        r15 = r16.current;
      }
      r12.children = r15;
      r12 = Reflect.apply(r14, r4, [r13, r12]);
      H.own(r9, "children", r12);
      r9 = Reflect.apply(r11, r4, [r10, r9]);
      return r9;
    }, env);
  }

  // F8088 · SpringRotate
  function make8088(env) {
    return H.capture(function SpringRotate(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r7 = H.scope(env);
            r10 = arg1;
            r5 = r9[0];
            r4 = r9[1];
            r6 = r4[5];
            r1 = void 0;
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.c;
            r0 = 11;
            r6 = Reflect.apply(r6, r1, [r0]);
            r15 = r10.degrees;
            r7[0] = r15;
            r11 = r10.animate;
            r8 = r10.children;
            r10 = r10.style;
            r14 = true;
            if (r11 === r1) { block = 76; continue; }
            r14 = r11;
          case 76:
            r4 = r4[6];
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.useReduceMotionPreference;
            r4 = Reflect.apply(r4, r1, []);
            if (!r14) { block = 104; continue; }
            r2 = false;
            r14 = r4 === r2;
          case 104:
            r7[1] = r14;
            r5 = r9[4];
            r4 = r5.useSharedValue;
            r4 = Reflect.apply(r4, r1, [r15]);
            r7[2] = r4;
            r11 = r6[0];
            if (!(r11 === r15)) { block = 160; continue; }
            r11 = r6[1];
            if (!(r11 === r14)) { block = 160; continue; }
            r11 = r6[2];
            if (!(r11 === r4)) { block = 160; continue; }
            r12 = r6[3];
            r11 = r6[4];
            block = 221; continue;
          case 160:
            r7 = make21203(r7);
            r13 = [];
            r13[0] = r15;
            r13[1] = r14;
            r13[2] = r4;
            r0 = 0;
            r6[r0] = r15;
            r0 = 1;
            r6[r0] = r14;
            r0 = 2;
            r6[r0] = r4;
            r0 = 3;
            r6[r0] = r7;
            r0 = 4;
            r6[r0] = r13;
            r11 = r13;
            r12 = r7;
          case 221:
            r7 = r9[2];
            r7 = r7.useEffect;
            r7 = Reflect.apply(r7, r1, [r12, r11]);
            r7 = r5.useAnimatedStyle;
            r12 = r9[22];
            r11 = [];
            r11[0] = r12;
            r11[1] = r4;
            r4 = H.scope(null);
            r4[0] = r1;
            r14 = r11;
            r12 = H.begin(r14);
            r11 = r14;
            step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
            r11 = r12;
            r2 = r11 === r1;
            r11 = void 0;
            if (r2) { block = 296; continue; }
            r11 = r13;
          case 296:
            r13 = void 0;
            if (r2) { block = 326; continue; }
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r15 = r12;
            r3 = r15 === r1;
            r13 = void 0;
            r2 = r3;
            if (r3) { block = 326; continue; }
            r13 = r14;
            r2 = r3;
          case 326:
            r4[0] = r13;
            if (r2) { block = 336; continue; }
            H.close(r12, false);
          case 336:
            r4 = make31089(r4);
            r12 = [];
            r12[0] = r13;
            r4.__closure = r12;
            r0 = 4347808062908.0;
            r4.__workletHash = r0;
            r4.__initData = r11;
            r11 = Reflect.apply(r7, r1, [r4]);
            r4 = r6[5];
            if (!(r4 === r11)) { block = 404; continue; }
            r4 = r6[6];
            if (!(r4 === r10)) { block = 404; continue; }
            r7 = r6[7];
            block = 440; continue;
          case 404:
            r4 = [];
            r4[0] = r10;
            r4[1] = r11;
            r0 = 5;
            r6[r0] = r11;
            r0 = 6;
            r6[r0] = r10;
            r0 = 7;
            r6[r0] = r4;
            r7 = r4;
          case 440:
            r4 = r6[8];
            if (!(r4 === r8)) { block = 462; continue; }
            r4 = r6[9];
            if (!(r4 === r7)) { block = 462; continue; }
            r4 = r6[10];
            block = 525; continue;
          case 462:
            r9 = r9[5];
            r10 = r9.jsx;
            r5 = r5.default;
            r9 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r7;
            r5.children = r8;
            r5 = Reflect.apply(r10, r1, [r9, r5]);
            r0 = 8;
            r6[r0] = r8;
            r0 = 9;
            r6[r0] = r7;
            r0 = 10;
            r6[r0] = r5;
            r4 = r5;
          case 525:
            return r4;
        }
      }
    }, env);
  }

  // F8089 · SpringSwap
  function make8089(env) {
    return H.capture(function SpringSwap(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      r10 = H.scope(null);
      r5 = arg1;
      r15 = r5.token;
      r10[0] = r15;
      r8 = r5.children;
      r14 = r5.style;
      r12 = r5.inMs;
      r1 = void 0;
      if (!(!(r12 === r1))) {
        r12 = 130;
      }
      r11 = r5.outMs;
      if (!(!(r11 === r1))) {
        r11 = 100;
      }
      r5 = env;
      r10[1] = r1;
      r10[2] = r1;
      r10[3] = r1;
      r10[4] = r1;
      r7 = r5[0];
      r6 = r5[1];
      r6 = r6[6];
      r6 = Reflect.apply(r7, r1, [r6]);
      r6 = r6.useReduceMotionPreference;
      r6 = Reflect.apply(r6, r1, []);
      r10[1] = r6;
      r7 = r5[2];
      r9 = r7.useState;
      r4 = null;
      r13 = Reflect.apply(r9, r1, [r4]);
      r17 = r13;
      r9 = H.begin(r17);
      r13 = r17;
      step = H.next(r9); if (step) { r16 = step.value; } else { r9 = r16 = void 0; };
      r13 = r9;
      r2 = r13 === r1;
      r13 = void 0;
      if (!(r2)) {
        r13 = r16;
      }
      r16 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r17 = step.value; } else { r9 = r17 = void 0; };
        r18 = r9;
        r3 = r18 === r1;
        r16 = void 0;
        r2 = r3;
        if (!(r3)) {
          r16 = r17;
          r2 = r3;
        }
      }
      r10[2] = r16;
      if (!(r2)) {
        H.close(r9, false);
      }
      r16 = r7.useRef;
      r9 = {token: null, node: null};
      r9.token = r15;
      r9.node = r8;
      r9 = Reflect.apply(r16, r1, [r9]);
      r10[3] = r9;
      r9 = r7.useRef;
      r9 = Reflect.apply(r9, r1, [r8]);
      r10[4] = r9;
      r9.current = r8;
      r9 = r7.useLayoutEffect;
      r7 = [];
      r7[0] = r15;
      r7[1] = r6;
      r6 = make21204(r10);
      r6 = Reflect.apply(r9, r1, [r6, r7]);
      if (!(r13 == r4)) {
        r6 = r5[5];
        r9 = r6.jsx;
        r7 = r5[26];
        r6 = {style: null, outgoing: null, inMs: null, outMs: null, onDone: null, children: null};
        r6.style = r14;
        r6.outgoing = r13;
        r6.inMs = r12;
        r6.outMs = r11;
        r10 = make21205(r10);
        r6.onDone = r10;
        r6.children = r8;
        r6 = Reflect.apply(r9, r1, [r7, r6]);
        return r6;
      }
      r5 = r5[5];
      r7 = r5.jsx;
      r6 = r5.Fragment;
      r5 = {children: null};
      r5.children = r8;
      r5 = Reflect.apply(r7, r1, [r6, r5]);
      return r5;
    }, env);
  }

  // F8090 · SwapLayers
  function make8090(env) {
    return H.capture(function SwapLayers(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      r7 = env;
      r6 = H.scope(env);
      r4 = arg1;
      r10 = r4.style;
      r15 = r4.outgoing;
      r14 = r4.inMs;
      r6[0] = r14;
      r13 = r4.outMs;
      r6[1] = r13;
      r16 = r4.onDone;
      r11 = r4.children;
      r2 = void 0;
      r6[2] = r2;
      r6[3] = r2;
      r6[4] = r2;
      r8 = r7[4];
      r4 = r8.useSharedValue;
      r0 = 0;
      r5 = Reflect.apply(r4, r2, [r0]);
      r6[2] = r5;
      r4 = r8.useSharedValue;
      r0 = 1;
      r4 = Reflect.apply(r4, r2, [r0]);
      r6[3] = r4;
      r9 = r7[2];
      r12 = r9.useRef;
      r12 = Reflect.apply(r12, r2, [r16]);
      r6[4] = r12;
      r12.current = r16;
      r12 = r9.useEffect;
      r9 = [];
      r9[0] = r15;
      r9[1] = r5;
      r9[2] = r4;
      r9[3] = r14;
      r9[4] = r13;
      r6 = make21206(r6);
      r6 = Reflect.apply(r12, r2, [r6, r9]);
      r6 = r8.useAnimatedStyle;
      r12 = r7[24];
      r9 = [];
      r9[0] = r12;
      r9[1] = r5;
      r5 = H.scope(null);
      r5[0] = r2;
      r14 = r9;
      r12 = H.begin(r14);
      r9 = r14;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r9 = r12;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r13;
      }
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
        r16 = r12;
        r3 = r16 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r14;
          r1 = r3;
        }
      }
      r5[0] = r13;
      if (!(r1)) {
        H.close(r12, false);
      }
      r5 = make31091(r5);
      r12 = [];
      r12[0] = r13;
      r5.__closure = r12;
      r0 = 10230837106875.0;
      r5.__workletHash = r0;
      r5.__initData = r9;
      r13 = Reflect.apply(r6, r2, [r5]);
      r5 = r8.useAnimatedStyle;
      r9 = r7[25];
      r6 = [];
      r6[0] = r9;
      r6[1] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r14 = r6;
      r9 = H.begin(r14);
      r6 = r14;
      step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
      r6 = r9;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r12;
      }
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
        r16 = r9;
        r3 = r16 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r14;
          r1 = r3;
        }
      }
      r4[0] = r12;
      if (!(r1)) {
        H.close(r9, false);
      }
      r4 = make31092(r4);
      r9 = [];
      r9[0] = r12;
      r4.__closure = r9;
      r0 = 10856949558931.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r17 = Reflect.apply(r5, r2, [r4]);
      r9 = r7[5];
      r6 = r9.jsxs;
      r4 = r8.default;
      r5 = r4.View;
      r4 = {style: null, pointerEvents: "none", children: null};
      r12 = r7[30];
      r14 = r12.swapHost;
      r7 = [];
      r7[0] = r14;
      r7[1] = r10;
      r4.style = r7;
      r14 = r9.jsx;
      r7 = r8.default;
      r10 = r7.View;
      r7 = {style: null, children: null};
      r18 = r12.swapLayer;
      r16 = [];
      r16[0] = r18;
      r16[1] = r17;
      r7.style = r16;
      r7.children = r15;
      r10 = Reflect.apply(r14, r2, [r10, r7]);
      r7 = [];
      r7[0] = r10;
      r10 = r9.jsx;
      r8 = r8.default;
      r9 = r8.View;
      r8 = {style: null, children: null};
      r14 = r12.swapLayer;
      r12 = [];
      r12[0] = r14;
      r12[1] = r13;
      r8.style = r12;
      r8.children = r11;
      r8 = Reflect.apply(r10, r2, [r9, r8]);
      r7[1] = r8;
      r4.children = r7;
      r4 = Reflect.apply(r6, r2, [r5, r4]);
      return r4;
    }, env);
  }

  // F8091 · SpringCollapse
  function make8091(env) {
    return H.capture(function SpringCollapse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r18 = H.scope(env);
            r7 = arg1;
            r8 = r11[0];
            r6 = r11[1];
            r6 = r6[5];
            r4 = void 0;
            r6 = Reflect.apply(r8, r4, [r6]);
            r6 = r6.c;
            r0 = 13;
            r8 = Reflect.apply(r6, r4, [r0]);
            r21 = r7.open;
            r18[0] = r21;
            r22 = r7.enabled;
            r18[1] = r22;
            r9 = r7.maxHeight;
            r6 = r7.unboundedWhenOpen;
            r12 = r7.style;
            r10 = r7.children;
            r20 = false;
            if (r6 === r4) { block = 93; continue; }
            r20 = r6;
          case 93:
            r18[2] = r20;
            r13 = r11[2];
            r6 = r13.useState;
            r6 = Reflect.apply(r6, r4, [r21]);
            r15 = r6;
            r7 = H.begin(r15);
            r6 = r15;
            step = H.next(r7); if (step) { r14 = step.value; } else { r7 = r14 = void 0; };
            r6 = r7;
            r3 = r6 === r4;
            r6 = void 0;
            if (r3) { block = 139; continue; }
            r6 = r14;
          case 139:
            r14 = void 0;
            if (r3) { block = 169; continue; }
            step = H.next(r7); if (step) { r15 = step.value; } else { r7 = r15 = void 0; };
            r16 = r7;
            r5 = r16 === r4;
            r14 = void 0;
            r3 = r5;
            if (r5) { block = 169; continue; }
            r14 = r15;
            r3 = r5;
          case 169:
            r18[3] = r14;
            if (r3) { block = 179; continue; }
            H.close(r7, false);
          case 179:
            r7 = r11[4];
            r14 = r7.useSharedValue;
            r0 = 0;
            r1 = 0;
            if (!r21) { block = 198; continue; }
            r1 = 1;
          case 198:
            r16 = Reflect.apply(r14, r4, [r1]);
            r18[4] = r16;
            r15 = r7.useSharedValue;
            r14 = r21;
            if (!r14) { block = 221; continue; }
            r14 = r20;
          case 221:
            r15 = Reflect.apply(r15, r4, [r14]);
            r18[5] = r15;
            r14 = r8[0];
            if (!(r14 === r22)) { block = 280; continue; }
            r14 = r8[1];
            if (!(r14 === r21)) { block = 280; continue; }
            r14 = r8[2];
            if (!(r14 === r16)) { block = 280; continue; }
            r14 = r8[3];
            if (!(r14 === r15)) { block = 280; continue; }
            r14 = r8[4];
            if (!(r14 === r20)) { block = 280; continue; }
            r17 = r8[5];
            r14 = r8[6];
            block = 361; continue;
          case 280:
            r18 = make21207(r18);
            r19 = [];
            r19[0] = r21;
            r19[1] = r22;
            r19[2] = r16;
            r19[3] = r15;
            r19[4] = r20;
            r8[r0] = r22;
            r0 = 1;
            r8[r0] = r21;
            r0 = 2;
            r8[r0] = r16;
            r0 = 3;
            r8[r0] = r15;
            r0 = 4;
            r8[r0] = r20;
            r0 = 5;
            r8[r0] = r18;
            r0 = 6;
            r8[r0] = r19;
            r14 = r19;
            r17 = r18;
          case 361:
            r13 = r13.useEffect;
            r13 = Reflect.apply(r13, r4, [r17, r14]);
            r13 = r7.useAnimatedStyle;
            r17 = r11[28];
            r14 = [];
            r14[0] = r17;
            r14[1] = r16;
            r14[2] = r15;
            r14[3] = r9;
            r9 = H.scope(null);
            r9[0] = r4;
            r9[1] = r4;
            r9[2] = r4;
            r19 = r14;
            r15 = H.begin(r19);
            r14 = r19;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r14 = r15;
            r3 = r14 === r4;
            r14 = void 0;
            if (r3) { block = 448; continue; }
            r14 = r16;
          case 448:
            r18 = void 0;
            if (r3) { block = 481; continue; }
            r16 = r19;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r17 = r15;
            r5 = r17 === r4;
            r18 = void 0;
            r3 = r5;
            if (r5) { block = 481; continue; }
            r18 = r16;
            r3 = r5;
          case 481:
            r9[0] = r18;
            r17 = void 0;
            if (r3) { block = 518; continue; }
            r16 = r19;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r20 = r15;
            r5 = r20 === r4;
            r17 = void 0;
            r3 = r5;
            if (r5) { block = 518; continue; }
            r17 = r16;
            r3 = r5;
          case 518:
            r9[1] = r17;
            r16 = void 0;
            if (r3) { block = 552; continue; }
            step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
            r20 = r15;
            r5 = r20 === r4;
            r16 = void 0;
            r3 = r5;
            if (r5) { block = 552; continue; }
            r16 = r19;
            r3 = r5;
          case 552:
            r9[2] = r16;
            if (r3) { block = 562; continue; }
            H.close(r15, false);
          case 562:
            r9 = make31093(r9);
            r15 = [];
            r15[0] = r18;
            r15[1] = r17;
            r15[2] = r16;
            r9.__closure = r15;
            r0 = 4340971577624.0;
            r9.__workletHash = r0;
            r9.__initData = r14;
            r13 = Reflect.apply(r13, r4, [r9]);
            if (r6) { block = 623; continue; }
            r3 = null;
            return r3;
          case 623:
            r6 = r8[7];
            if (!(r6 === r13)) { block = 645; continue; }
            r6 = r8[8];
            if (!(r6 === r12)) { block = 645; continue; }
            r9 = r8[9];
            block = 695; continue;
          case 645:
            r6 = r11[30];
            r14 = r6.collapseClip;
            r6 = [];
            r6[0] = r14;
            r6[1] = r12;
            r6[2] = r13;
            r0 = 7;
            r8[r0] = r13;
            r0 = 8;
            r8[r0] = r12;
            r0 = 9;
            r8[r0] = r6;
            r9 = r6;
          case 695:
            r6 = r8[10];
            if (!(r6 === r10)) { block = 717; continue; }
            r6 = r8[11];
            if (!(r6 === r9)) { block = 717; continue; }
            r6 = r8[12];
            block = 780; continue;
          case 717:
            r11 = r11[5];
            r12 = r11.jsx;
            r7 = r7.default;
            r11 = r7.View;
            r7 = {style: null, children: null};
            r7.style = r9;
            r7.children = r10;
            r7 = Reflect.apply(r12, r4, [r11, r7]);
            r0 = 10;
            r8[r0] = r10;
            r0 = 11;
            r8[r0] = r9;
            r0 = 12;
            r8[r0] = r7;
            r6 = r7;
          case 780:
            return r6;
        }
      }
    }, env);
  }

  // F8092 · SpringGrow
  function make8092(env) {
    return H.capture(function SpringGrow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      r13 = env;
      r9 = H.scope(env);
      r10 = arg1;
      r7 = r10.grow;
      r16 = r10.style;
      r12 = r10.children;
      r24 = {};
      r3 = null;
      r22 = Object.setPrototypeOf({grow: 0, style: 0, children: 0}, r3);
      r23 = r10;
      r14 = H.spread(r24, r23, r22);
      r2 = void 0;
      r9[0] = r2;
      r9[1] = r2;
      r9[2] = r2;
      r9[3] = r2;
      r9[4] = r2;
      r9[5] = r2;
      r9[6] = r2;
      r8 = r13[0];
      r6 = r13[1];
      r6 = r6[6];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.useReduceMotionPreference;
      r8 = Reflect.apply(r6, r2, []);
      r11 = r13[2];
      r6 = r11.useRef;
      if (r7) {
        r4 = false;
        r7 = r8 === r4;
      }
      r6 = Reflect.apply(r6, r2, [r7]);
      r6 = r6.current;
      r7 = r11.useState;
      r8 = Reflect.apply(r7, r2, [r6]);
      r10 = r8;
      r7 = H.begin(r10);
      r8 = r10;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r15 = r7;
      r4 = r15 === r2;
      r15 = void 0;
      if (!(r4)) {
        r15 = r8;
      }
      r9[0] = r15;
      r8 = void 0;
      if (!(r4)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r17 = r7;
        r5 = r17 === r2;
        r8 = void 0;
        r4 = r5;
        if (!(r5)) {
          r8 = r10;
          r4 = r5;
        }
      }
      r9[1] = r8;
      if (!(r4)) {
        H.close(r7, false);
      }
      r10 = r13[4];
      r7 = r10.useSharedValue;
      r0 = 1;
      if (r6) {
        r0 = 0;
      }
      r17 = Reflect.apply(r7, r2, [r0]);
      r9[2] = r17;
      r7 = r10.useSharedValue;
      r0 = 0;
      r7 = Reflect.apply(r7, r2, [r0]);
      r9[3] = r7;
      r8 = r11.useRef;
      r4 = false;
      r8 = Reflect.apply(r8, r2, [r4]);
      r9[4] = r8;
      r8 = r11.useRef;
      r8 = Reflect.apply(r8, r2, [r3]);
      r9[5] = r8;
      r19 = r11.useCallback;
      r18 = [];
      r8 = make21208(r9);
      r8 = Reflect.apply(r19, r2, [r8, r18]);
      r9[6] = r8;
      r18 = r11.useLayoutEffect;
      r11 = [];
      r11[0] = r15;
      r11[1] = r8;
      r8 = make21209(r9);
      r8 = Reflect.apply(r18, r2, [r8, r11]);
      r8 = r10.useAnimatedStyle;
      r18 = r13[29];
      r11 = [];
      r11[0] = r18;
      r11[1] = r17;
      r11[2] = r7;
      r7 = H.scope(null);
      r7[0] = r2;
      r7[1] = r2;
      r20 = r11;
      r17 = H.begin(r20);
      r11 = r20;
      step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
      r11 = r17;
      r3 = r11 === r2;
      r11 = void 0;
      if (!(r3)) {
        r11 = r18;
      }
      r19 = void 0;
      if (!(r3)) {
        r18 = r20;
        step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
        r21 = r17;
        r4 = r21 === r2;
        r19 = void 0;
        r3 = r4;
        if (!(r4)) {
          r19 = r18;
          r3 = r4;
        }
      }
      r7[0] = r19;
      r18 = void 0;
      if (!(r3)) {
        step = H.next(r17); if (step) { r20 = step.value; } else { r17 = r20 = void 0; };
        r21 = r17;
        r4 = r21 === r2;
        r18 = void 0;
        r3 = r4;
        if (!(r4)) {
          r18 = r20;
          r3 = r4;
        }
      }
      r7[1] = r18;
      if (!(r3)) {
        H.close(r17, false);
      }
      r7 = make31096(r7);
      r17 = [];
      r17[0] = r19;
      r17[1] = r18;
      r7.__closure = r17;
      r0 = 14113814411044.0;
      r7.__workletHash = r0;
      r7.__initData = r11;
      r17 = Reflect.apply(r8, r2, [r7]);
      r11 = r13[5];
      r8 = r11.jsx;
      if (!(r6)) {
        r7 = r11.Fragment;
        r6 = {children: null};
        r6.children = r12;
        r6 = Reflect.apply(r8, r2, [r7, r6]);
        return r6;
      }
      r6 = r10.default;
      r7 = r6.View;
      r6 = {};
      r24 = r6;
      r23 = r14;
      r14 = H.spread(r24, r23);
      r14 = [];
      r14[0] = r16;
      r16 = void 0;
      if (r15) {
        r18 = r13[30];
        r16 = r18.foldClip;
      }
      r14[1] = r16;
      r16 = void 0;
      if (r15) {
        r16 = r17;
      }
      r14[2] = r16;
      H.own(r6, "style", r14);
      r11 = r11.jsx;
      r10 = r10.default;
      r10 = r10.View;
      r14 = void 0;
      if (r15) {
        r13 = r13[30];
        r14 = r13.foldMeasure;
      }
      r13 = make21210(r9);
      r9 = {collapsable: false, style: null, onLayout: null, children: null};
      r9.style = r14;
      r9.onLayout = r13;
      r9.children = r12;
      r9 = Reflect.apply(r11, r2, [r10, r9]);
      H.own(r6, "children", r9);
      r6 = Reflect.apply(r8, r2, [r7, r6]);
      return r6;
    }, env);
  }

  // F21194 · t6
  function make21194(env) {
    return H.capture(function t6() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r1 = r2[1];
      r3 = r2[2];
      if (!(r1)) {
        r0 = 1;
        r3.value = r0;
        r1 = void 0;
        return r1;
      }
      r5 = env.p;
      r4 = r5[4];
      r4 = r4.withSpring;
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[7];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r5.SPRING;
      r2 = r2[0];
      r2 = r5[r2];
      r0 = 1;
      r2 = Reflect.apply(r4, r1, [r0, r2]);
      r3.value = r2;
      return r1;
    }, env);
  }

  // F21195
  function make21195(env) {
    return H.capture(function fn21195() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[3];
      r1 = false;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r2 = r2[6];
      r2 = r2.current;
      if (r2) {
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F21196
  function make21196(env) {
    return H.capture(function fn21196() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r3 = r5[2];
            if (r3) { block = 76; continue; }
            r7 = r5[4];
            r6 = r5[0];
            r0 = 0;
            if (!r6) { block = 26; continue; }
            r0 = 1;
          case 26:
            r7.value = r0;
            if (r6) { block = 59; continue; }
            r6 = r5[5];
            r6 = r6.current;
            if (!r6) { block = 72; continue; }
            r6 = r5[7];
            r3 = void 0;
            r6 = Reflect.apply(r6, r3, []);
            block = 72; continue;
          case 59:
            r6 = r5[3];
            r2 = true;
            r3 = void 0;
            r6 = Reflect.apply(r6, r3, [r2]);
          case 72:
            r3 = void 0;
            return r3;
          case 76:
            r6 = r5[0];
            if (r6) { block = 367; continue; }
            r6 = r5[5];
            r6 = r6.current;
            if (r6) { block = 102; continue; }
            r3 = void 0;
            return r3;
          case 102:
            r7 = r5[4];
            r6 = env.p;
            r8 = r6[4];
            r9 = r8.withSpring;
            r10 = r6[0];
            r8 = r6[1];
            r8 = r8[7];
            r3 = void 0;
            r8 = Reflect.apply(r10, r3, [r8]);
            r10 = r8.SPRING;
            r8 = r5[1];
            r8 = r10[r8];
            r11 = r6[12];
            r10 = [];
            r10[0] = r11;
            r6 = r6[4];
            r6 = r6.runOnJS;
            r10[1] = r6;
            r6 = r5[7];
            r10[2] = r6;
            r6 = H.scope(null);
            r6[0] = r3;
            r6[1] = r3;
            r14 = r10;
            r11 = H.begin(r14);
            r10 = r14;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r10 = r11;
            r2 = r10 === r3;
            r10 = void 0;
            if (r2) { block = 228; continue; }
            r10 = r12;
          case 228:
            r13 = void 0;
            if (r2) { block = 261; continue; }
            r12 = r14;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r15 = r11;
            r4 = r15 === r3;
            r13 = void 0;
            r2 = r4;
            if (r4) { block = 261; continue; }
            r13 = r12;
            r2 = r4;
          case 261:
            r6[0] = r13;
            r12 = void 0;
            if (r2) { block = 295; continue; }
            step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
            r15 = r11;
            r4 = r15 === r3;
            r12 = void 0;
            r2 = r4;
            if (r4) { block = 295; continue; }
            r12 = r14;
            r2 = r4;
          case 295:
            r6[1] = r12;
            if (r2) { block = 305; continue; }
            H.close(r11, false);
          case 305:
            r6 = make36212(r6);
            r11 = [];
            r11[0] = r13;
            r11[1] = r12;
            r6.__closure = r11;
            r0 = 16626516480892.0;
            r6.__workletHash = r0;
            r6.__initData = r10;
            r0 = 0;
            r6 = Reflect.apply(r9, r3, [r0, r8, r6]);
            r7.value = r6;
            return r3;
          case 367:
            r6 = r5[3];
            r2 = true;
            r3 = void 0;
            r6 = Reflect.apply(r6, r3, [r2]);
            r6 = r5[4];
            r8 = env.p;
            r7 = r8[4];
            r7 = r7.withSpring;
            r9 = r8[0];
            r8 = r8[1];
            r8 = r8[7];
            r8 = Reflect.apply(r9, r3, [r8]);
            r8 = r8.SPRING;
            r5 = r5[1];
            r5 = r8[r5];
            r0 = 1;
            r5 = Reflect.apply(r7, r3, [r0, r5]);
            r6.value = r5;
            return r3;
        }
      }
    }, env);
  }

  // F21197
  function make21197(env) {
    return H.capture(function fn21197(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[12];
      r3 = r2.current;
      r2 = arg1;
      if (!(!(r2 === r3))) {
        r1 = r1[11];
        r1 = r1.current;
        if (r1) {
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, []);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21198
  function make21198(env) {
    return H.capture(function fn21198(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = arg1;
      r3 = r1[12];
      r3 = r3.current;
      if (!(!(r2 === r3))) {
        r3 = r1[10];
        r3 = r3.current;
        if (r3) {
          r3 = r1[8];
          r0 = false;
          r3.current = r0;
          r3 = r1[9];
          r3.value = r0;
          r1 = r1[14];
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, [r2]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21199
  function make21199(env) {
    return H.capture(function fn21199(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arg1;
      r4 = r2[12];
      r4 = r4.current;
      if (!(!(r3 === r4))) {
        r4 = r2[10];
        r4 = r4.current;
        if (!(r4)) {
          r4 = r2[5];
          r1 = false;
          r0 = void 0;
          r4 = Reflect.apply(r4, r0, [r1]);
          r2 = r2[14];
          r2 = Reflect.apply(r2, r0, [r3]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21200
  function make21200(env) {
    return H.capture(function fn21200() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      r12 = env;
      r11 = r12[10];
      r8 = r11.current;
      r9 = r12[0];
      r10 = r12[13];
      r7 = r10.current;
      if (r7) {
        r1 = r12[4];
        r7 = !r1;
      }
      r11.current = r9;
      r4 = r12[4];
      r10.current = r4;
      if (!(!(r8 === r9))) {
        if (!(r7)) {
          r1 = void 0;
          return r1;
        }
      }
      r8 = r12[12];
      r7 = r8.current;
      r7 = H.inc(r7);
      r8.current = r7;
      r8 = r12[9];
      r2 = true;
      r8.value = r2;
      if (!(r9)) {
        r9 = r12[8];
        r6 = false;
        r9.current = r6;
        if (!(r4)) {
          r9 = r12[7];
          r0 = 0;
          r9.value = r0;
          r9 = r12[5];
          r1 = void 0;
          r9 = Reflect.apply(r9, r1, [r6]);
          return r1;
        }
        r10 = r12[1];
        r9 = r12[7];
        if (!(r10)) {
          r10 = env.p;
          r11 = r10[4];
          r13 = r11.withSpring;
          r14 = r10[0];
          r11 = r10[1];
          r11 = r11[7];
          r1 = void 0;
          r11 = Reflect.apply(r14, r1, [r11]);
          r14 = r11.SPRING;
          r11 = r12[3];
          r11 = r14[r11];
          r15 = r10[18];
          r14 = [];
          r14[0] = r15;
          r10 = r10[4];
          r10 = r10.runOnJS;
          r14[1] = r10;
          r10 = r12[16];
          r14[2] = r10;
          r14[3] = r7;
          r10 = H.scope(null);
          r10[0] = r1;
          r10[1] = r1;
          r10[2] = r1;
          r19 = r14;
          r15 = H.begin(r19);
          r14 = r19;
          step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
          r14 = r15;
          r3 = r14 === r1;
          r14 = void 0;
          if (!(r3)) {
            r14 = r16;
          }
          r18 = void 0;
          if (!(r3)) {
            r16 = r19;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r17 = r15;
            r5 = r17 === r1;
            r18 = void 0;
            r3 = r5;
            if (!(r5)) {
              r18 = r16;
              r3 = r5;
            }
          }
          r10[0] = r18;
          r17 = void 0;
          if (!(r3)) {
            r16 = r19;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r20 = r15;
            r5 = r20 === r1;
            r17 = void 0;
            r3 = r5;
            if (!(r5)) {
              r17 = r16;
              r3 = r5;
            }
          }
          r10[1] = r17;
          r16 = void 0;
          if (!(r3)) {
            step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
            r20 = r15;
            r5 = r20 === r1;
            r16 = void 0;
            r3 = r5;
            if (!(r5)) {
              r16 = r19;
              r3 = r5;
            }
          }
          r10[2] = r16;
          if (!(r3)) {
            H.close(r15, false);
          }
          r10 = make36214(r10);
          r15 = [];
          r15[0] = r18;
          r15[1] = r17;
          r15[2] = r16;
          r10.__closure = r15;
          r0 = 4296373723092.0;
          r10.__workletHash = r0;
          r10.__initData = r14;
          r0 = 0;
          r10 = Reflect.apply(r13, r1, [r0, r11, r10]);
          r9.value = r10;
          return r1;
        }
        r0 = 0;
        r9.value = r0;
        r9 = r12[5];
        r1 = void 0;
        r9 = Reflect.apply(r9, r1, [r6]);
        r9 = r12[14];
        r9 = Reflect.apply(r9, r1, [r7]);
        return r1;
      }
      r9 = r12[5];
      r1 = void 0;
      r9 = Reflect.apply(r9, r1, [r2]);
      if (!(r4)) {
        r9 = r12[7];
        r0 = 1;
        r9.value = r0;
        r9 = r12[8];
        r4 = false;
        r9.current = r4;
        r8.value = r4;
        return r1;
      }
      r8 = r12[6];
      r8 = r8.value;
      r0 = 0;
      if (!(r8 > r0)) {
        r8 = r12[7];
        r8.value = r0;
        r8 = r12[8];
        r8.current = r2;
      } else {
        r8 = r12[7];
        r13 = env.p;
        r9 = r13[4];
        r10 = r9.withSpring;
        r11 = r13[0];
        r9 = r13[1];
        r9 = r9[7];
        r9 = Reflect.apply(r11, r1, [r9]);
        r11 = r9.SPRING;
        r9 = r12[2];
        r9 = r11[r9];
        r14 = r13[17];
        r11 = [];
        r11[0] = r14;
        r13 = r13[4];
        r13 = r13.runOnJS;
        r11[1] = r13;
        r12 = r12[15];
        r11[2] = r12;
        r11[3] = r7;
        r7 = H.scope(null);
        r7[0] = r1;
        r7[1] = r1;
        r7[2] = r1;
        r16 = r11;
        r12 = H.begin(r16);
        r11 = r16;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r11 = r12;
        r2 = r11 === r1;
        r11 = void 0;
        if (!(r2)) {
          r11 = r13;
        }
        r15 = void 0;
        if (!(r2)) {
          r13 = r16;
          step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
          r14 = r12;
          r4 = r14 === r1;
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
          r4 = r17 === r1;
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
          r4 = r17 === r1;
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
        r7 = make36213(r7);
        r12 = [];
        r12[0] = r15;
        r12[1] = r14;
        r12[2] = r13;
        r7.__closure = r12;
        r0 = 15905350927156.0;
        r7.__workletHash = r0;
        r7.__initData = r11;
        r0 = 1;
        r7 = Reflect.apply(r10, r1, [r0, r9, r7]);
        r8.value = r7;
      }
      return r1;
    }, env);
  }

  // F21201
  function make21201(env) {
    return H.capture(function fn21201() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r0 = r3[4];
            if (!r0) { block = 29; continue; }
            r2 = r3[0];
            if (!r2) { block = 29; continue; }
            r2 = r3[8];
            r2 = r2.current;
            if (r2) { block = 33; continue; }
          case 29:
            r0 = void 0;
            return r0;
          case 33:
            r2 = H.scope(env);
            r3 = r3[12];
            r3 = r3.current;
            r2[0] = r3;
            r3 = globalThis;
            r4 = H.globalValue("setTimeout");
            r3 = env.p;
            r1 = r3[6];
            r0 = void 0;
            r3 = make31085(r2);
            r3 = Reflect.apply(r4, r0, [r3, r1]);
            r2[1] = r3;
            r2 = make31086(r2);
            return r2;
        }
      }
    }, env);
  }

  // F21202 · onContentLayout
  function make21202(env) {
    return H.capture(function onContentLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r4 = arg1;
      r4 = r4.nativeEvent;
      r4 = r4.layout;
      r5 = r4.height;
      r0 = 0.5;
      if (!(r5 < r0)) {
        r9 = env;
        r4 = r9[6];
        r4.value = r5;
        r4 = r9[0];
        if (!(r4)) {
          r2 = void 0;
          return r2;
        }
        r2 = r9[4];
        if (!(r2)) {
          r4 = r9[7];
          r0 = 1;
          r4.value = r0;
          r2 = void 0;
          return r2;
        }
        r4 = r9[8];
        r5 = r4.current;
        if (r5) {
          r2 = false;
          r4.current = r2;
          r4 = r9[12];
          r4 = r4.current;
          r5 = r9[7];
          r8 = env.p;
          r10 = r8[4];
          r7 = r10.withSpring;
          r11 = r8[0];
          r6 = r8[1];
          r6 = r6[7];
          r2 = void 0;
          r6 = Reflect.apply(r11, r2, [r6]);
          r11 = r6.SPRING;
          r6 = r9[2];
          r6 = r11[r6];
          r11 = r8[21];
          r8 = [];
          r8[0] = r11;
          r10 = r10.runOnJS;
          r8[1] = r10;
          r9 = r9[15];
          r8[2] = r9;
          r8[3] = r4;
          r4 = H.scope(null);
          r4[0] = r2;
          r4[1] = r2;
          r4[2] = r2;
          r13 = r8;
          r9 = H.begin(r13);
          r8 = r13;
          step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
          r8 = r9;
          r1 = r8 === r2;
          r8 = void 0;
          if (!(r1)) {
            r8 = r10;
          }
          r12 = void 0;
          if (!(r1)) {
            r10 = r13;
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
          r4[0] = r12;
          r11 = void 0;
          if (!(r1)) {
            r10 = r13;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r14 = r9;
            r3 = r14 === r2;
            r11 = void 0;
            r1 = r3;
            if (!(r3)) {
              r11 = r10;
              r1 = r3;
            }
          }
          r4[1] = r11;
          r10 = void 0;
          if (!(r1)) {
            step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
            r14 = r9;
            r3 = r14 === r2;
            r10 = void 0;
            r1 = r3;
            if (!(r3)) {
              r10 = r13;
              r1 = r3;
            }
          }
          r4[2] = r10;
          if (!(r1)) {
            H.close(r9, false);
          }
          r4 = make36215(r4);
          r9 = [];
          r9[0] = r12;
          r9[1] = r11;
          r9[2] = r10;
          r4.__closure = r9;
          r0 = 56247134549.0;
          r4.__workletHash = r0;
          r4.__initData = r8;
          r0 = 1;
          r4 = Reflect.apply(r7, r2, [r0, r6, r4]);
          r5.value = r4;
        }
        r2 = void 0;
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F21203 · t2
  function make21203(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r2 = r4[2];
      r1 = r4[1];
      if (!(r1)) {
        r1 = r4[0];
      } else {
        r3 = env.p;
        r5 = r3[4];
        r5 = r5.withSpring;
        r4 = r4[0];
        r6 = r3[0];
        r3 = r3[1];
        r3 = r3[7];
        r0 = void 0;
        r3 = Reflect.apply(r6, r0, [r3]);
        r3 = r3.SPRING;
        r3 = r3.control;
        r1 = Reflect.apply(r5, r0, [r4, r3]);
      }
      r2.value = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21204
  function make21204(env) {
    return H.capture(function fn21204() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = r3[3];
      r1 = r2.current;
      r1 = r1.token;
      r4 = r3[0];
      if (!(r1 === r4)) {
        r1 = r2.current;
        r6 = r1.node;
        r1 = {token: null, node: null};
        r1.token = r4;
        r5 = r3[4];
        r5 = r5.current;
        r1.node = r5;
        r2.current = r1;
        r5 = r3[2];
        r7 = r3[1];
        r0 = false;
        r1 = null;
        if (!(!(r7 === r0))) {
          r1 = r6;
        }
        r0 = void 0;
        r1 = Reflect.apply(r5, r0, [r1]);
        return r0;
      }
      r1 = {token: null, node: null};
      r1.token = r4;
      r3 = r3[4];
      r3 = r3.current;
      r1.node = r3;
      r2.current = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21205 · onDone
  function make21205(env) {
    return H.capture(function onDone() {
      const value = env[2];
      return value(null);
    }, env);
  }

  // F21206
  function make21206(env) {
    return H.capture(function fn21206() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r5 = env;
      r8 = r5[2];
      r1 = 0;
      r8.value = r1;
      r6 = r5[3];
      r0 = 1;
      r6.value = r0;
      r9 = env.p;
      r10 = r9[4];
      r11 = r10.withTiming;
      r7 = {duration: null};
      r12 = r5[0];
      r7.duration = r12;
      r3 = void 0;
      r7 = Reflect.apply(r11, r3, [r0, r7]);
      r8.value = r7;
      r8 = r10.withTiming;
      r7 = {duration: null};
      r11 = r5[1];
      r7.duration = r11;
      r11 = r9[23];
      r9 = [];
      r9[0] = r11;
      r10 = r10.runOnJS;
      r9[1] = r10;
      r5 = make31090(r5);
      r9[2] = r5;
      r5 = H.scope(null);
      r5[0] = r3;
      r5[1] = r3;
      r13 = r9;
      r10 = H.begin(r13);
      r9 = r13;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r2 = r9 === r3;
      r9 = void 0;
      if (!(r2)) {
        r9 = r11;
      }
      r12 = void 0;
      if (!(r2)) {
        r11 = r13;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r14 = r10;
        r4 = r14 === r3;
        r12 = void 0;
        r2 = r4;
        if (!(r4)) {
          r12 = r11;
          r2 = r4;
        }
      }
      r5[0] = r12;
      r11 = void 0;
      if (!(r2)) {
        step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
        r14 = r10;
        r4 = r14 === r3;
        r11 = void 0;
        r2 = r4;
        if (!(r4)) {
          r11 = r13;
          r2 = r4;
        }
      }
      r5[1] = r11;
      if (!(r2)) {
        H.close(r10, false);
      }
      r5 = make36216(r5);
      r10 = [];
      r10[0] = r12;
      r10[1] = r11;
      r5.__closure = r10;
      r0 = 10271123845998.0;
      r5.__workletHash = r0;
      r5.__initData = r9;
      r5 = Reflect.apply(r8, r3, [r1, r7, r5]);
      r6.value = r5;
      return r3;
    }, env);
  }

  // F21207 · t2
  function make21207(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      r6 = env;
      r13 = r6[0];
      if (r13) {
        r7 = r6[3];
        r3 = true;
        r4 = void 0;
        r7 = Reflect.apply(r7, r4, [r3]);
      }
      r12 = r6[5];
      r8 = r6[1];
      r7 = !r8;
      if (!(r8)) {
        r7 = r13;
      }
      if (r7) {
        r7 = r6[2];
      }
      r12.value = r7;
      r7 = r6[4];
      if (!(r8)) {
        r1 = 0;
        if (r13) {
          r1 = 1;
        }
        r7.value = r1;
        if (!(r13)) {
          r8 = r6[3];
          r3 = false;
          r4 = void 0;
          r8 = Reflect.apply(r8, r4, [r3]);
        }
        r4 = void 0;
        return r4;
      }
      r10 = env.p;
      r11 = r10[4];
      r9 = r11.withSpring;
      r0 = 0;
      if (r13) {
        r0 = 1;
      }
      r14 = r10[0];
      r8 = r10[1];
      r8 = r8[7];
      r4 = void 0;
      r8 = Reflect.apply(r14, r4, [r8]);
      r8 = r8.SPRING;
      r8 = r8.panel;
      r14 = r10[27];
      r10 = [];
      r10[0] = r14;
      r10[1] = r13;
      r13 = r6[2];
      r10[2] = r13;
      r10[3] = r12;
      r11 = r11.runOnJS;
      r10[4] = r11;
      r6 = r6[3];
      r10[5] = r6;
      r6 = H.scope(null);
      r6[0] = r4;
      r6[1] = r4;
      r6[2] = r4;
      r6[3] = r4;
      r6[4] = r4;
      r17 = r10;
      r11 = H.begin(r17);
      r10 = r17;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r10 = r11;
      r3 = r10 === r4;
      r10 = void 0;
      if (!(r3)) {
        r10 = r12;
      }
      r16 = void 0;
      if (!(r3)) {
        r12 = r17;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r5 = r13 === r4;
        r16 = void 0;
        r3 = r5;
        if (!(r5)) {
          r16 = r12;
          r3 = r5;
        }
      }
      r6[0] = r16;
      r15 = void 0;
      if (!(r3)) {
        r12 = r17;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r5 = r13 === r4;
        r15 = void 0;
        r3 = r5;
        if (!(r5)) {
          r15 = r12;
          r3 = r5;
        }
      }
      r6[1] = r15;
      r14 = void 0;
      if (!(r3)) {
        r12 = r17;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r5 = r13 === r4;
        r14 = void 0;
        r3 = r5;
        if (!(r5)) {
          r14 = r12;
          r3 = r5;
        }
      }
      r6[2] = r14;
      r13 = void 0;
      if (!(r3)) {
        r12 = r17;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r18 = r11;
        r5 = r18 === r4;
        r13 = void 0;
        r3 = r5;
        if (!(r5)) {
          r13 = r12;
          r3 = r5;
        }
      }
      r6[3] = r13;
      r12 = void 0;
      if (!(r3)) {
        step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
        r18 = r11;
        r5 = r18 === r4;
        r12 = void 0;
        r3 = r5;
        if (!(r5)) {
          r12 = r17;
          r3 = r5;
        }
      }
      r6[4] = r12;
      if (!(r3)) {
        H.close(r11, false);
      }
      r6 = make36217(r6);
      r11 = [];
      r11[0] = r16;
      r11[1] = r15;
      r11[2] = r14;
      r11[3] = r13;
      r11[4] = r12;
      r6.__closure = r11;
      r1 = 679799174630.0;
      r6.__workletHash = r1;
      r6.__initData = r10;
      r6 = Reflect.apply(r9, r4, [r0, r8, r6]);
      r7.value = r6;
      return r4;
    }, env);
  }

  // F21208
  function make21208(env) {
    return H.capture(function fn21208() {
      const value = env[1];
      return value(false);
    }, env);
  }

  // F21209
  function make21209(env) {
    return H.capture(function fn21209() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[0];
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r2 = H.scope(env);
      r4 = globalThis;
      r5 = H.globalValue("setTimeout");
      r4 = env.p;
      r1 = r4[6];
      r0 = void 0;
      r4 = make31094(r3);
      r4 = Reflect.apply(r5, r0, [r4, r1]);
      r2[0] = r4;
      r3 = r3[5];
      r3.current = r4;
      r2 = make31095(r2);
      return r2;
    }, env);
  }

  // F21210 · onContentLayout
  function make21210(env) {
    return H.capture(function onContentLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arg1;
      r3 = r3.nativeEvent;
      r3 = r3.layout;
      r6 = r3.height;
      r0 = 0.5;
      if (!(r6 < r0)) {
        r3 = env;
        r4 = r3[4];
        r5 = r4.current;
        if (!(r5)) {
          r5 = r3[5];
          r7 = r5.current;
          r1 = null;
          if (!(r7 === r1)) {
            r7 = globalThis;
            r8 = H.globalValue("clearTimeout");
            r7 = r5.current;
            r2 = void 0;
            r7 = Reflect.apply(r8, r2, [r7]);
            r5.current = r1;
          }
          r1 = true;
          r4.current = r1;
          r4 = r3[3];
          r4.value = r6;
          r5 = r3[2];
          r4 = env.p;
          r7 = r4[4];
          r7 = r7.withSpring;
          r8 = r4[0];
          r4 = r4[1];
          r4 = r4[7];
          r1 = void 0;
          r4 = Reflect.apply(r8, r1, [r4]);
          r4 = r4.SPRING;
          r4 = r4.grow;
          r0 = 1;
          r4 = Reflect.apply(r7, r1, [r0, r4]);
          r5.value = r4;
          return r1;
        }
        r4 = r3[3];
        r3 = env.p;
        r5 = r3[4];
        r5 = r5.withSpring;
        r7 = r3[0];
        r3 = r3[1];
        r3 = r3[7];
        r1 = void 0;
        r3 = Reflect.apply(r7, r1, [r3]);
        r3 = r3.SPRING;
        r3 = r3.grow;
        r3 = Reflect.apply(r5, r1, [r6, r3]);
        r4.value = r3;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F31082 · SpringMotionTsx1
  function make31082(env) {
    return H.capture(function SpringMotionTsx1() {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r6 = env;
      r3 = r6[0];
      r4 = r3.value;
      r1 = 1;
      r2 = r1 - r4;
      r5 = r6[1];
      r4 = r1;
      if (r5) {
        r4 = r3.value;
      }
      r3 = {opacity: null, transform: null};
      r3.opacity = r4;
      r5 = {translateX: null};
      r4 = r6[2];
      r0 = r4 * r2;
      r5.translateX = r0;
      r4 = [];
      r4[0] = r5;
      r5 = {translateY: null};
      r7 = r6[3];
      r0 = r7 * r2;
      r5.translateY = r0;
      r4[1] = r5;
      r5 = {scale: null};
      r6 = r6[4];
      r0 = r1 - r6;
      r0 = r2 * r0;
      r0 = r1 - r0;
      r5.scale = r0;
      r4[2] = r5;
      r3.transform = r4;
      return r3;
    }, env);
  }

  // F31083 · SpringMotionTsx3
  function make31083(env) {
    return H.capture(function SpringMotionTsx3() {
      const value = {opacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      return value;
    }, env);
  }

  // F31084 · SpringMotionTsx4
  function make31084(env) {
    return H.capture(function SpringMotionTsx4() {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r6 = env;
      r3 = r6[0];
      r4 = r3.value;
      r1 = 1;
      r2 = r1 - r4;
      r5 = r6[1];
      r4 = r1;
      if (r5) {
        r4 = r3.value;
      }
      r3 = {opacity: null, transform: null};
      r3.opacity = r4;
      r5 = {translateX: null};
      r4 = r6[2];
      r0 = r4 * r2;
      r5.translateX = r0;
      r4 = [];
      r4[0] = r5;
      r5 = {translateY: null};
      r7 = r6[3];
      r0 = r7 * r2;
      r5.translateY = r0;
      r4[1] = r5;
      r5 = {scale: null};
      r6 = r6[4];
      r0 = r1 - r6;
      r0 = r2 * r0;
      r0 = r1 - r0;
      r5.scale = r0;
      r4[2] = r5;
      r3.transform = r4;
      return r3;
    }, env);
  }

  // F31085
  function make31085(env) {
    return H.capture(function fn31085() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[0];
      r2 = env.p;
      r4 = r2[12];
      r4 = r4.current;
      if (!(!(r3 === r4))) {
        r4 = r2[8];
        r5 = r4.current;
        if (r5) {
          r1 = false;
          r4.current = r1;
          r4 = r2[7];
          r0 = 1;
          r4.value = r0;
          r4 = r2[9];
          r4.value = r1;
          r2 = r2[14];
          r1 = void 0;
          r2 = Reflect.apply(r2, r1, [r3]);
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F31086
  function make31086(env) {
    return H.capture(function fn31086() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[1];
      return global_clearTimeout(value);
    }, env);
  }

  // F31087 · SpringMotionTsx7
  function make31087(env) {
    return H.capture(function SpringMotionTsx7() {
      var r0, r1, r2;
      r1 = env;
      r0 = r1[0];
      r0 = r0.value;
      if (!(r0)) {
        r0 = {height: null, overflow: "visible"};
        return r0;
      }
      r0 = {height: null, overflow: "hidden"};
      r2 = r1[1];
      r2 = r2.value;
      r1 = r1[2];
      r1 = r1.value;
      r1 = r2 * r1;
      r0.height = r1;
      return r0;
    }, env);
  }

  // F31088 · SpringMotionTsx8
  function make31088(env) {
    return H.capture(function SpringMotionTsx8() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r5 = env;
      r6 = r5[0];
      r4 = r6.value;
      r7 = "relative";
      if (r4) {
        r7 = "absolute";
      }
      r4 = {position: null, top: null, bottom: null, left: null, width: null, opacity: null, transform: null};
      r4.position = r7;
      r8 = r6.value;
      r3 = null;
      if (r8) {
        r9 = r5[1];
        r8 = "bottom";
        r3 = null;
        if (!(r9 === r8)) {
          r3 = 0;
        }
      }
      r4.top = r3;
      r8 = r6.value;
      r3 = null;
      if (r8) {
        r9 = r5[1];
        r8 = "bottom";
        r3 = null;
        if (!(!(r9 === r8))) {
          r3 = 0;
        }
      }
      r4.bottom = r3;
      r8 = r6.value;
      r3 = null;
      if (r8) {
        r3 = 0;
      }
      r4.left = r3;
      r8 = r6.value;
      r7 = null;
      if (r8) {
        r7 = "100%";
      }
      r4.width = r7;
      r8 = r6.value;
      r1 = 1;
      r7 = r1;
      if (r8) {
        r9 = r5[1];
        r8 = "bottom";
        r7 = r1;
        if (!(r9 === r8)) {
          r8 = r5[2];
          r7 = r8.value;
        }
      }
      r4.opacity = r7;
      r6 = r6.value;
      r0 = 0;
      if (r6) {
        r7 = r5[1];
        r6 = "bottom";
        r0 = 0;
        if (!(r7 === r6)) {
          r5 = r5[2];
          r5 = r5.value;
          r2 = r1 - r5;
          r1 = 6;
          r0 = r1 * r2;
        }
      }
      r6 = {translateY: null};
      r6.translateY = r0;
      r5 = [];
      r5[0] = r6;
      r4.transform = r5;
      return r4;
    }, env);
  }

  // F31089 · SpringMotionTsx10
  function make31089(env) {
    return H.capture(function SpringMotionTsx10() {
      const value = {transform: null};
      const value2 = {rotate: null};
      const value3 = env[0];
      const get_value = value3.value;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value4 = Reflect.apply(get_concat, "", [get_value, "deg"]);
      value2.rotate = value4;
      const value5 = [];
      value5[0] = value2;
      value.transform = value5;
      return value;
    }, env);
  }

  // F31090 · settle
  function make31090(env) {
    return H.capture(function settle() {
      const value = env[4];
      const get_current = value.current;
      Reflect.apply(get_current, value, []);
      return void 0;
    }, env);
  }

  // F31091 · SpringMotionTsx12
  function make31091(env) {
    return H.capture(function SpringMotionTsx12() {
      const value = {opacity: null, transform: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      const value3 = {scale: null};
      const get_value2 = value2.value;
      const get_2 = 0.2;
      const value4 = get_2 * get_value2;
      const get_8 = 0.8;
      const value5 = get_8 + value4;
      value3.scale = value5;
      const value6 = [];
      value6[0] = value3;
      value.transform = value6;
      return value;
    }, env);
  }

  // F31092 · SpringMotionTsx13
  function make31092(env) {
    return H.capture(function SpringMotionTsx13() {
      const value = {opacity: null, transform: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      const value3 = {scale: null};
      const get_value2 = value2.value;
      const value4 = 1 - get_value2;
      const get_15 = 0.15;
      const value5 = get_15 * value4;
      const value6 = 1 - value5;
      value3.scale = value6;
      const value7 = [];
      value7[0] = value3;
      value.transform = value7;
      return value;
    }, env);
  }

  // F31093 · SpringMotionTsx15
  function make31093(env) {
    return H.capture(function SpringMotionTsx15() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = globalThis;
      r4 = H.globalValue("Math");
      r3 = r4.min;
      r6 = H.globalValue("Math");
      r5 = r6.max;
      r2 = r1[0];
      r2 = r2.value;
      r0 = 0;
      r2 = Reflect.apply(r5, r6, [r0, r2]);
      r0 = 1;
      r2 = Reflect.apply(r3, r4, [r0, r2]);
      r3 = r1[1];
      r4 = r3.value;
      r3 = void 0;
      if (!(r4)) {
        r1 = r1[2];
        r3 = r2 * r1;
      }
      r1 = {maxHeight: null, opacity: null};
      r1.maxHeight = r3;
      r1.opacity = r2;
      return r1;
    }, env);
  }

  // F31094
  function make31094(env) {
    return H.capture(function fn31094() {
      const value = env[4];
      value.current = true;
      const value2 = env[6];
      value2();
      return void 0;
    }, env);
  }

  // F31095
  function make31095(env) {
    return H.capture(function fn31095() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = globalThis;
      r2 = H.globalValue("clearTimeout");
      r3 = env;
      r4 = r3[0];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r4]);
      r2 = env.p;
      r2 = r2[5];
      r3 = r2.current;
      if (!(!(r3 === r4))) {
        r1 = null;
        r2.current = r1;
      }
      return r0;
    }, env);
  }

  // F31096 · SpringMotionTsx16
  function make31096(env) {
    return H.capture(function SpringMotionTsx16() {
      const value = {height: null};
      const value2 = env[0];
      const get_value = value2.value;
      const value3 = env[1];
      const get_value2 = value3.value;
      const value4 = get_value * get_value2;
      value.height = value4;
      return value;
    }, env);
  }

  // F36212 · SpringMotionTsx2
  function make36212(env) {
    return H.capture(function SpringMotionTsx2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      if (r1) {
        r1 = env;
        r2 = r1[0];
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36213 · SpringMotionTsx5
  function make36213(env) {
    return H.capture(function SpringMotionTsx5(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value(value2);
      const value4 = env[2];
      value3(value4);
      return void 0;
    }, env);
  }

  // F36214 · SpringMotionTsx6
  function make36214(env) {
    return H.capture(function SpringMotionTsx6(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      if (r1) {
        r1 = env;
        r3 = r1[0];
        r2 = r1[1];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r1 = r1[2];
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36215 · SpringMotionTsx9
  function make36215(env) {
    return H.capture(function SpringMotionTsx9() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value(value2);
      const value4 = env[2];
      value3(value4);
      return void 0;
    }, env);
  }

  // F36216 · SpringMotionTsx11
  function make36216(env) {
    return H.capture(function SpringMotionTsx11(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      if (r1) {
        r1 = env;
        r2 = r1[0];
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36217 · SpringMotionTsx14
  function make36217(env) {
    return H.capture(function SpringMotionTsx14(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arg1;
      if (r3) {
        r4 = r2[0];
        if (r4) {
          r4 = r2[1];
          if (r4) {
            r4 = r2[2];
            r0 = true;
            r4.value = r0;
          }
        }
      }
      if (r3) {
        r3 = r2[0];
        if (!(r3)) {
          r3 = r2[3];
          r2 = r2[4];
          r1 = void 0;
          r2 = Reflect.apply(r3, r1, [r2]);
          r0 = false;
          r2 = Reflect.apply(r2, r1, [r0]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1088(void 0);
};
