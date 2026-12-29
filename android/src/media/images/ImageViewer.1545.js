// Metro 1545 · ImageViewer
module.exports = function(H) {
  // F1546
  function make1546(env) {
    return H.capture(function module1545(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[38] = make11209(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make11210(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[2];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[2];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[0];
      const imported12 = metroRequire(value18);
      const get_default6 = imported12.default;
      const value19 = dependencies[8];
      const imported13 = metroRequire(value19);
      const value20 = Reflect.apply(get_default6, imported12, [imported13]);
      scope[8] = value20;
      const value21 = dependencies[9];
      const imported14 = metroRequire(value21);
      scope[9] = imported14;
      scope[10] = 1;
      scope[11] = 5;
      const get_5 = 2.5;
      scope[12] = get_5;
      scope[13] = 60;
      scope[14] = 24;
      scope[15] = 600;
      scope[16] = 120;
      scope[17] = 48;
      scope[18] = 700;
      const get_92 = 0.92;
      scope[19] = get_92;
      scope[20] = 1600;
      scope[21] = 8;
      scope[22] = 4;
      scope[23] = 80;
      scope[24] = 700;
      scope[25] = 120;
      scope[26] = 1200;
      scope[27] = 900;
      scope[28] = 160;
      scope[29] = 140;
      scope[30] = 14;
      scope[31] = 240;
      scope[32] = 450;
      scope[33] = 2000;
      scope[34] = 500;
      scope[35] = 400;
      scope[36] = 12;
      scope[37] = "rgba(0,0,0,0.45)";
      const value22 = {duration: 260, easing: null};
      const get_Easing = value17.Easing;
      const get_out = get_Easing.out;
      const get_Easing2 = value17.Easing;
      const get_cubic = get_Easing2.cubic;
      const value23 = Reflect.apply(get_out, get_Easing, [get_cubic]);
      value22.easing = value23;
      scope[39] = value22;
      const value24 = {code: "(function ImageViewerTsx1(finished){let[runOnJS,finishClose]=this.__closure;if(finished)runOnJS(finishClose)();})"};
      scope[40] = value24;
      const value25 = {code: "(function ImageViewerTsx2(finished_0){let[runOnJS,finishClose]=this.__closure;if(finished_0)runOnJS(finishClose)();})"};
      scope[41] = value25;
      const value26 = {code: "(function ImageViewerTsx3(finished_1){let[runOnJS,landFlight]=this.__closure;if(finished_1)runOnJS(landFlight)();})"};
      scope[42] = value26;
      const value27 = {code: "(function ImageViewerTsx4(){let[pinchStartScale,scale,runOnJS,clearRegion]=this.__closure;pinchStartScale.value=scale.value;runOnJS(clearRegion)();})"};
      scope[43] = value27;
      const value28 = {code: "(function ImageViewerTsx5(event){let[imageSized,scale,MAX_SCALE,MIN_SCALE,pinchStartScale]=this.__closure;if(!imageSized.value)return;scale.value=Math.min(MAX_SCALE,Math.max(MIN_SCALE,pinchStartScale.value*event.scale));})"};
      scope[44] = value28;
      const value29 = {code: "(function ImageViewerTsx6(){let[runOnJS,scheduleRegion,scale,MIN_SCALE,translateX,withSpring,SPRING,translateY,renderedImageWidth,width,renderedImageHeight,height,longScrollY]=this.__closure;runOnJS(scheduleRegion)();if(scale.value<=MIN_SCALE){translateX.value=withSpring(0,SPRING.page);translateY.value=withSpring(0,SPRING.page);return;}const limitX=Math.max(0,(renderedImageWidth.value*scale.value-width)/2);const limitY=Math.max(0,(renderedImageHeight.value*scale.value-height)/2);const baseY=longScrollY.value*scale.value;translateX.value=withSpring(Math.min(limitX,Math.max(-limitX,translateX.value)),SPRING.page);translateY.value=withSpring(Math.min(limitY-baseY,Math.max(-limitY-baseY,translateY.value)),SPRING.page);})"};
      scope[45] = value29;
      const value30 = {code: "(function ImageViewerTsx7(){let[runOnJS,armNeighbors,clearRegion,panStartX,translateX,panStartY,translateY,panStartScrollY,longScrollY,pullDown,cancelAnimation,trackOffset,panStartTrackX,dismissing,dismissCommitted,pagingCommitted,handoff,zoomSwipe,axis]=this.__closure;runOnJS(armNeighbors)();runOnJS(clearRegion)();panStartX.value=translateX.value;panStartY.value=translateY.value;panStartScrollY.value=longScrollY.value;pullDown.value=0;cancelAnimation(trackOffset);panStartTrackX.value=trackOffset.value;dismissing.value=false;dismissCommitted.value=false;pagingCommitted.value=false;handoff.value=0;zoomSwipe.value=0;axis.value=0;})"};
      scope[46] = value30;
      const value31 = {code: "(function ImageViewerTsx8(event_0){let[scale,MIN_SCALE,renderedImageWidth,width,renderedImageHeight,height,panStartX,panStartY,translateX,longScrollY,translateY,previousSource,nextSource,zoomSwipe,HANDOFF_DISTANCE,handoff,trackOffset,currentIndex,axis,AXIS_LOCK_DISTANCE,pullDown,dismissing,longMode,panStartScrollY,longScrollLimit,panStartTrackX]=this.__closure;if(scale.value>MIN_SCALE){const limitX_0=Math.max(0,(renderedImageWidth.value*scale.value-width)/2);const limitY_0=Math.max(0,(renderedImageHeight.value*scale.value-height)/2);const rawX=panStartX.value+event_0.translationX;const rawY=panStartY.value+event_0.translationY;const clampedX=Math.min(limitX_0,Math.max(-limitX_0,rawX));translateX.value=clampedX;const baseY_0=longScrollY.value*scale.value;translateY.value=Math.min(limitY_0-baseY_0,Math.max(-limitY_0-baseY_0,rawY));const over=rawX-clampedX;const neighbor=over>0?previousSource!==null:nextSource!==null;const zoomIntentX=event_0.translationX;zoomSwipe.value=Math.abs(zoomIntentX)>Math.abs(event_0.translationY)?zoomIntentX:0;if(neighbor&&Math.abs(over)>HANDOFF_DISTANCE){handoff.value=over;trackOffset.value=-currentIndex*width+over;}else if(handoff.value!==0){handoff.value=0;trackOffset.value=-currentIndex*width;}return;}if(axis.value===0){const dx=Math.abs(event_0.translationX);const dy=Math.abs(event_0.translationY);if(dx<AXIS_LOCK_DISTANCE&&dy<AXIS_LOCK_DISTANCE)return;axis.value=dx>=dy?1:2;}if(axis.value===2){if(Math.abs(event_0.translationX)>Math.abs(event_0.translationY)+AXIS_LOCK_DISTANCE){axis.value=1;translateY.value=0;pullDown.value=0;dismissing.value=false;}else if(longMode.value===1){const raw=panStartScrollY.value+event_0.translationY;const limit=longScrollLimit.value;const clamped=Math.min(limit,Math.max(-limit,raw));longScrollY.value=clamped;const over_0=raw-clamped;pullDown.value=over_0>0?over_0:0;dismissing.value=over_0>0;translateY.value=over_0>0?over_0:0;return;}else{dismissing.value=true;translateY.value=event_0.translationY;return;}}dismissing.value=false;const requestedX=event_0.translationX;const atEdge=requestedX>0&&previousSource===null||requestedX<0&&nextSource===null;trackOffset.value=panStartTrackX.value+(atEdge?requestedX*0.28:requestedX);})"};
      scope[47] = value31;
      const value32 = {code: "(function ImageViewerTsx9(finished_2){let[runOnJS,endPaging]=this.__closure;if(finished_2)runOnJS(endPaging)();})"};
      scope[48] = value32;
      const value33 = {code: "(function ImageViewerTsx10(finished_3){let[runOnJS,endPaging]=this.__closure;if(finished_3)runOnJS(endPaging)();})"};
      scope[49] = value33;
      const value34 = {code: "(function ImageViewerTsx11(finished_4){let[runOnJS,closeOffscreen]=this.__closure;if(finished_4)runOnJS(closeOffscreen)();})"};
      scope[50] = value34;
      const value35 = {code: "(function ImageViewerTsx12(finished_5){let[runOnJS,closeOffscreen]=this.__closure;if(finished_5)runOnJS(closeOffscreen)();})"};
      scope[51] = value35;
      const value36 = {code: "(function ImageViewerTsx13(finished_6){let[runOnJS,endPaging]=this.__closure;if(finished_6)runOnJS(endPaging)();})"};
      scope[52] = value36;
      const value37 = {code: H.text[17]};
      scope[53] = value37;
      const value38 = {code: "(function ImageViewerTsx15(){let[runOnJS,scheduleRegion,disarmNeighbors,dismissing,handoff,pagingCommitted,trackOffset,withSpring,currentIndex,width,SPRING,dismissCommitted,scale,MIN_SCALE,translateY,pullDown]=this.__closure;runOnJS(scheduleRegion)();runOnJS(disarmNeighbors)();dismissing.value=false;if(handoff.value!==0){handoff.value=0;if(!pagingCommitted.value)trackOffset.value=withSpring(-currentIndex*width,SPRING.page);}if(!dismissCommitted.value&&scale.value<=MIN_SCALE)translateY.value=withSpring(0,SPRING.page);if(!pagingCommitted.value&&scale.value<=MIN_SCALE)trackOffset.value=withSpring(-currentIndex*width,SPRING.page);pullDown.value=0;})"};
      scope[54] = value38;
      const value39 = {code: "(function ImageViewerTsx16(event_2,success){let[runOnJS,scheduleRegion,pageTurnedAt,DOUBLE_TAP_AFTER_TURN_MS,imageSized,scale,MIN_SCALE,withSpring,SPRING,translateX,translateY,renderedImageWidth,DOUBLE_TAP_SCALE,width,renderedImageHeight,height,longScrollY]=this.__closure;if(success)runOnJS(scheduleRegion)();if(!success)return;if(Date.now()-pageTurnedAt.value<DOUBLE_TAP_AFTER_TURN_MS)return;if(!imageSized.value)return;if(scale.value>MIN_SCALE){scale.value=withSpring(MIN_SCALE,SPRING.page);translateX.value=withSpring(0,SPRING.page);translateY.value=withSpring(0,SPRING.page);return;}const limitX_1=Math.max(0,(renderedImageWidth.value*DOUBLE_TAP_SCALE-width)/2);const limitY_1=Math.max(0,(renderedImageHeight.value*DOUBLE_TAP_SCALE-height)/2);const focusX=-(DOUBLE_TAP_SCALE-1)*(event_2.x-width/2);const focusY=-(DOUBLE_TAP_SCALE-1)*(event_2.y-height/2);const baseY_1=longScrollY.value*DOUBLE_TAP_SCALE;scale.value=withSpring(DOUBLE_TAP_SCALE,SPRING.panel);translateX.value=withSpring(Math.min(limitX_1,Math.max(-limitX_1,focusX)),SPRING.panel);translateY.value=withSpring(Math.min(limitY_1-baseY_1,Math.max(-limitY_1-baseY_1,focusY)),SPRING.panel);})"};
      scope[55] = value39;
      const value40 = {code: "(function ImageViewerTsx17(){})"};
      scope[56] = value40;
      const value41 = {code: "(function ImageViewerTsx18(){let[runOnJS,openActions]=this.__closure;runOnJS(openActions)();})"};
      scope[57] = value41;
      const value42 = {code: "(function ImageViewerTsx19(){let[trackOffset,translateY]=this.__closure;return{transform:[{translateX:trackOffset.value},{translateY:translateY.value}]};})"};
      scope[58] = value42;
      const value43 = {code: "(function ImageViewerTsx20(){let[scale,MIN_SCALE,translateX,longScrollY,longScale]=this.__closure;return{transform:[{translateX:scale.value>MIN_SCALE?translateX.value:0},{translateY:longScrollY.value*scale.value},{scale:scale.value*longScale.value}]};})"};
      scope[59] = value43;
      const value44 = {code: "(function ImageViewerTsx21(){let[scale,MIN_SCALE,backdrop,interpolate,translateY,height,DISMISS_MAX_BACKGROUND_OPACITY,Extrapolation]=this.__closure;return{opacity:scale.value<=MIN_SCALE?backdrop.value*interpolate(Math.abs(translateY.value),[0,height],[1,1-DISMISS_MAX_BACKGROUND_OPACITY],Extrapolation.CLAMP):backdrop.value};})"};
      scope[60] = value44;
      const value45 = {code: "(function ImageViewerTsx22(){let[contentOpacity]=this.__closure;return{opacity:contentOpacity.value};})"};
      scope[61] = value45;
      const value46 = {code: "(function ImageViewerTsx23(){let[flyOpacity,flyX,flyY,flyWidth,flyHeight]=this.__closure;return{opacity:flyOpacity.value,left:flyX.value,top:flyY.value,width:flyWidth.value,height:flyHeight.value};})"};
      scope[62] = value46;
      const value47 = {code: "(function ImageViewerTsx24(){let[flyHeight,flyWidth,width,height,longScale]=this.__closure;const ratio=flyHeight.value>0?flyWidth.value/flyHeight.value:1;const fittedWidth=Math.min(width,height*ratio);const long_0=longScale.value>1;const targetWidth=long_0?width:fittedWidth;const fitScale=targetWidth>0?flyWidth.value/targetWidth:1;return{left:(flyWidth.value-width)/2,top:(flyHeight.value-height)/2,transform:[{scale:fitScale*longScale.value}]};})"};
      scope[63] = value47;
      const value48 = {code: "(function ImageViewerTsx25(){let[badgeOpacity]=this.__closure;return{opacity:badgeOpacity.value};})"};
      scope[64] = value48;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value49 = {root: null, backdrop: null, contentLayer: null, flyBox: null, flyInner: null, flyImage: null, pageBadgeRow: null, scrim: null, scrimTop: null, scrimBottom: null, pageBadgePill: null, pageBadgeText: null, imageContainer: null, carousel: null, image: null, imageRegion: null, topRight: null, toolbar: null, toolButton: null, toolButtonDisabled: null, toolText: null, closeText: null, saveError: null, errorLayer: null, error: null, errorBox: null, retryButton: null, retryText: null, actionsLayer: null, actionsRow: null};
      const value50 = {flex: 1, backgroundColor: "transparent", justifyContent: "center", alignItems: "center"};
      value49.root = value50;
      const value51 = {backgroundColor: "rgba(0,0,0,0.92)"};
      value49.backdrop = value51;
      const value52 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0};
      value49.contentLayer = value52;
      const value53 = {position: "absolute", overflow: "hidden"};
      value49.flyBox = value53;
      const value54 = {position: "absolute"};
      value49.flyInner = value54;
      const value55 = {width: "100%", height: "100%"};
      value49.flyImage = value55;
      const value56 = {position: "absolute", left: 0, right: 0, alignItems: "center"};
      value49.pageBadgeRow = value56;
      const value57 = {position: "absolute", left: 0, zIndex: 1};
      value49.scrim = value57;
      const value58 = {top: 0};
      value49.scrimTop = value58;
      const value59 = {bottom: 0};
      value49.scrimBottom = value59;
      const value60 = {paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, borderCurve: "continuous", backgroundColor: "rgba(0,0,0,0.45)"};
      value49.pageBadgePill = value60;
      const value61 = {color: null, fontSize: 12, letterSpacing: 1};
      const value62 = dependencies[28];
      const imported15 = metroRequire(value62);
      const get_ink = imported15.ink;
      const get_onDark = get_ink.onDark;
      value61.color = get_onDark;
      value49.pageBadgeText = value61;
      const value63 = {width: "100%", height: "100%", justifyContent: "center", alignItems: "center", overflow: "hidden"};
      value49.imageContainer = value63;
      const value64 = {position: "absolute", top: 0, left: 0, height: "100%"};
      value49.carousel = value64;
      const value65 = {position: "absolute", top: 0};
      value49.image = value65;
      const value66 = {position: "absolute", top: 0, left: 0};
      value49.imageRegion = value66;
      const value67 = {position: "absolute", zIndex: 2, maxWidth: "80%", alignItems: "flex-end", gap: 10};
      value49.topRight = value67;
      const value68 = {flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: 10};
      value49.toolbar = value68;
      const value69 = {minWidth: 40, height: 40, paddingHorizontal: 12, borderRadius: 20, borderCurve: "continuous", alignItems: "center", justifyContent: "center", backgroundColor: "rgba(255,255,255,0.16)"};
      value49.toolButton = value69;
      const value70 = {opacity: 0.4};
      value49.toolButtonDisabled = value70;
      const value71 = {color: null, fontSize: 14};
      const value72 = dependencies[28];
      const imported16 = metroRequire(value72);
      const get_ink2 = imported16.ink;
      const get_onDark2 = get_ink2.onDark;
      value71.color = get_onDark2;
      value49.toolText = value71;
      const value73 = {color: null, fontSize: 30, fontWeight: "300", lineHeight: 34};
      const value74 = dependencies[28];
      const imported17 = metroRequire(value74);
      const get_ink3 = imported17.ink;
      const get_onDark3 = get_ink3.onDark;
      value73.color = get_onDark3;
      value49.closeText = value73;
      const value75 = {textAlign: "right", color: null, fontSize: 13};
      const value76 = dependencies[28];
      const imported18 = metroRequire(value76);
      const get_ink4 = imported18.ink;
      const get_onDark4 = get_ink4.onDark;
      value75.color = get_onDark4;
      value49.saveError = value75;
      const value77 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0, alignItems: "center", justifyContent: "center", zIndex: 1};
      value49.errorLayer = value77;
      const value78 = {color: null, fontSize: 14};
      const value79 = dependencies[28];
      const imported19 = metroRequire(value79);
      const get_ink5 = imported19.ink;
      const get_onDark5 = get_ink5.onDark;
      value78.color = get_onDark5;
      value49.error = value78;
      const value80 = {alignItems: "center", gap: 12};
      value49.errorBox = value80;
      const value81 = {borderRadius: 16, borderCurve: "continuous", borderWidth: null, borderColor: "rgba(255,255,255,0.4)", paddingHorizontal: 18, paddingVertical: 6};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value81.borderWidth = get_hairlineWidth;
      value49.retryButton = value81;
      const value82 = {color: null, fontSize: 14};
      const value83 = dependencies[28];
      const imported20 = metroRequire(value83);
      const get_ink6 = imported20.ink;
      const get_onDark6 = get_ink6.onDark;
      value82.color = get_onDark6;
      value49.retryText = value82;
      const value84 = {zIndex: 3};
      value49.actionsLayer = value84;
      const value85 = {position: "absolute", left: 0, right: 0, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, paddingHorizontal: 16};
      value49.actionsRow = value85;
      const value86 = Reflect.apply(get_create, get_StyleSheet, [value49]);
      scope[65] = value86;
      return void 0;
    }, env);
  }

  // F11209 · EdgeScrim
  function make11209(env) {
    return H.capture(function EdgeScrim(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = arg1;
            r6 = r4[0];
            r5 = r4[1];
            r5 = r5[11];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.c;
            r0 = 18;
            r5 = Reflect.apply(r5, r1, [r0]);
            r12 = r3.edge;
            r6 = r3.width;
            r10 = r3.height;
            r3 = "top";
            r2 = r12 === r3;
            r9 = r4[65];
            if (r2) { block = 80; continue; }
            r7 = r9.scrimBottom;
            r3 = r9;
            block = 89; continue;
          case 80:
            r7 = r9.scrimTop;
            r3 = r9;
          case 89:
            r8 = r5[0];
            if (!(r8 === r7)) { block = 103; continue; }
            r8 = r5[1];
            block = 137; continue;
          case 103:
            r9 = r3.scrim;
            r3 = [];
            r3[0] = r9;
            r3[1] = r7;
            r0 = 0;
            r5[r0] = r7;
            r0 = 1;
            r5[r0] = r3;
            r8 = r3;
          case 137:
            r3 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r9 = r7.concat;
            r7 = "image-scrim-";
            r14 = Reflect.apply(r9, r7, [r12]);
            r7 = "1";
            r13 = r7;
            if (!r2) { block = 179; continue; }
            r13 = "0";
          case 179:
            r11 = "0";
            if (!r2) { block = 191; continue; }
            r11 = r7;
          case 191:
            r9 = r5[2];
            r16 = H.globalValue("Symbol");
            r15 = r16.for;
            r7 = "react.memo_cache_sentinel";
            r7 = Reflect.apply(r15, r16, [r7]);
            if (r9 === r7) { block = 229; continue; }
            r22 = r5[2];
            r21 = r5[3];
            block = 323; continue;
          case 229:
            r15 = r4[9];
            r18 = r15.jsx;
            r9 = r4[6];
            r16 = r9.Stop;
            r7 = {offset: "0", stopColor: null, stopOpacity: 1};
            r17 = r4[37];
            r7.stopColor = r17;
            r7 = Reflect.apply(r18, r1, [r16, r7]);
            r16 = r15.jsx;
            r15 = r9.Stop;
            r9 = {offset: "1", stopColor: null, stopOpacity: 0};
            r9.stopColor = r17;
            r9 = Reflect.apply(r16, r1, [r15, r9]);
            r0 = 2;
            r5[r0] = r7;
            r0 = 3;
            r5[r0] = r9;
            r21 = r9;
            r22 = r7;
          case 323:
            r7 = r5[4];
            if (!(r7 === r14)) { block = 353; continue; }
            r7 = r5[5];
            if (!(r7 === r13)) { block = 353; continue; }
            r7 = r5[6];
            if (!(r7 === r11)) { block = 353; continue; }
            r7 = r5[7];
            block = 474; continue;
          case 353:
            r18 = r4[9];
            r16 = r18.jsx;
            r17 = r4[6];
            r15 = r17.Defs;
            r9 = {children: null};
            r19 = r18.jsxs;
            r18 = r17.LinearGradient;
            r17 = {id: null, x1: "0", y1: null, x2: "0", y2: null, children: null};
            r17.id = r14;
            r17.y1 = r13;
            r17.y2 = r11;
            r20 = [];
            r20[0] = r22;
            r20[1] = r21;
            r17.children = r20;
            r17 = Reflect.apply(r19, r1, [r18, r17]);
            r9.children = r17;
            r9 = Reflect.apply(r16, r1, [r15, r9]);
            r0 = 4;
            r5[r0] = r14;
            r0 = 5;
            r5[r0] = r13;
            r0 = 6;
            r5[r0] = r11;
            r0 = 7;
            r5[r0] = r9;
            r7 = r9;
          case 474:
            r3 = H.globalValue("HermesInternal");
            r11 = r3.concat;
            r9 = ")";
            r3 = "url(#image-scrim-";
            r11 = Reflect.apply(r11, r3, [r12, r9]);
            r3 = r5[8];
            if (!(r3 === r10)) { block = 533; continue; }
            r3 = r5[9];
            if (!(r3 === r11)) { block = 533; continue; }
            r3 = r5[10];
            if (!(r3 === r6)) { block = 533; continue; }
            r9 = r5[11];
            block = 611; continue;
          case 533:
            r3 = r4[9];
            r13 = r3.jsx;
            r3 = r4[6];
            r12 = r3.Rect;
            r3 = {x: "0", y: "0", width: null, height: null, fill: null};
            r3.width = r6;
            r3.height = r10;
            r3.fill = r11;
            r3 = Reflect.apply(r13, r1, [r12, r3]);
            r0 = 8;
            r5[r0] = r10;
            r0 = 9;
            r5[r0] = r11;
            r0 = 10;
            r5[r0] = r6;
            r0 = 11;
            r5[r0] = r3;
            r9 = r3;
          case 611:
            r3 = r5[12];
            if (!(r3 === r10)) { block = 657; continue; }
            r3 = r5[13];
            if (!(r3 === r9)) { block = 657; continue; }
            r3 = r5[14];
            if (!(r3 === r8)) { block = 657; continue; }
            r3 = r5[15];
            if (!(r3 === r7)) { block = 657; continue; }
            r3 = r5[16];
            if (!(r3 === r6)) { block = 657; continue; }
            r3 = r5[17];
            block = 764; continue;
          case 657:
            r11 = r4[9];
            r12 = r11.jsxs;
            r4 = r4[6];
            r11 = r4.default;
            r4 = {width: null, height: null, style: null, children: null};
            r4.width = r6;
            r4.height = r10;
            r4.style = r8;
            r13 = [];
            r13[0] = r7;
            r13[1] = r9;
            r4.children = r13;
            r4 = Reflect.apply(r12, r1, [r11, r4]);
            r0 = 12;
            r5[r0] = r10;
            r0 = 13;
            r5[r0] = r9;
            r0 = 14;
            r5[r0] = r8;
            r0 = 15;
            r5[r0] = r7;
            r0 = 16;
            r5[r0] = r6;
            r0 = 17;
            r5[r0] = r4;
            r3 = r4;
          case 764:
            return r3;
        }
      }
    }, env);
  }

  // F11210 · ImageViewer
  function make11210(env) {
    return H.capture(function ImageViewer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, r88, r89, r90, r91, r92, r93, r94, r95, r96, r97;
      var r98, r99, r100, r101, r102, r103, r104, r105, r106, r107, r108, r109, r110, r111;
      var r112, r113, r114, r115, r116, r117, r118, r119, r120, r121, r122, r123, r124, r125;
      var r126, r127, r128, r129, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg1;
            r11 = r10.uri;
            r12 = r10.uris;
            r89 = r10.index;
            r4 = void 0;
            if (!(r89 === r4)) { block = 27; continue; }
            r89 = 0;
          case 27:
            r38 = H.scope(env);
            r38[0] = r89;
            r21 = r10.visible;
            if (!(r21 === r4)) { block = 45; continue; }
            r21 = true;
          case 45:
            r25 = r10.requestId;
            if (!(r25 === r4)) { block = 57; continue; }
            r25 = 0;
          case 57:
            r40 = env;
            r38[1] = r25;
            r88 = r10.origin;
            r38[2] = r88;
            r13 = r10.accessibilityLabel;
            r38[3] = r13;
            r27 = r10.bookmarkSource;
            r22 = r10.bookmarkSourceForUri;
            r13 = r10.bookmarkApi;
            r38[4] = r13;
            r10 = r10.onClose;
            r38[5] = r10;
            r38[6] = r4;
            r38[7] = r4;
            r38[8] = r4;
            r38[9] = r4;
            r38[10] = r4;
            r38[11] = r4;
            r38[12] = r4;
            r38[13] = r4;
            r38[14] = r4;
            r38[15] = r4;
            r38[16] = r4;
            r38[17] = r4;
            r38[18] = r4;
            r38[19] = r4;
            r38[20] = r4;
            r38[21] = r4;
            r38[22] = r4;
            r38[23] = r4;
            r38[24] = r4;
            r38[25] = r4;
            r38[26] = r4;
            r38[27] = r4;
            r38[28] = r4;
            r38[29] = r4;
            r38[30] = r4;
            r38[31] = r4;
            r38[32] = r4;
            r38[33] = r4;
            r38[34] = r4;
            r38[35] = r4;
            r38[36] = r4;
            r38[37] = r4;
            r38[38] = r4;
            r38[39] = r4;
            r38[40] = r4;
            r38[41] = r4;
            r38[42] = r4;
            r38[43] = r4;
            r38[44] = r4;
            r38[45] = r4;
            r38[46] = r4;
            r38[47] = r4;
            r38[48] = r4;
            r38[49] = r4;
            r38[50] = r4;
            r38[51] = r4;
            r38[52] = r4;
            r38[53] = r4;
            r38[54] = r4;
            r38[55] = r4;
            r38[56] = r4;
            r38[57] = r4;
            r38[58] = r4;
            r38[59] = r4;
            r38[60] = r4;
            r38[61] = r4;
            r38[62] = r4;
            r38[63] = r4;
            r38[64] = r4;
            r38[65] = r4;
            r38[66] = r4;
            r38[67] = r4;
            r38[68] = r4;
            r38[69] = r4;
            r38[70] = r4;
            r38[71] = r4;
            r38[72] = r4;
            r38[73] = r4;
            r38[74] = r4;
            r38[75] = r4;
            r38[76] = r4;
            r38[77] = r4;
            r38[78] = r4;
            r38[79] = r4;
            r38[80] = r4;
            r38[81] = r4;
            r38[82] = r4;
            r38[83] = r4;
            r38[84] = r4;
            r38[85] = r4;
            r38[86] = r4;
            r38[87] = r4;
            r38[88] = r4;
            r38[89] = r4;
            r38[90] = r4;
            r38[91] = r4;
            r38[92] = r4;
            r38[93] = r4;
            r38[94] = r4;
            r38[95] = r4;
            r18 = r40[0];
            r17 = r40[1];
            r10 = r17[12];
            r10 = Reflect.apply(r18, r4, [r10]);
            r10 = r10.useWindowSize;
            r10 = Reflect.apply(r10, r4, []);
            r46 = r10.width;
            r38[6] = r46;
            r45 = r10.height;
            r38[7] = r45;
            r10 = r17[13];
            r10 = Reflect.apply(r18, r4, [r10]);
            r10 = r10.useSafeAreaInsets;
            r37 = Reflect.apply(r10, r4, []);
            r10 = r17[14];
            r10 = Reflect.apply(r18, r4, [r10]);
            r10 = r10.useReduceMotionPreference;
            r87 = Reflect.apply(r10, r4, []);
            r38[8] = r87;
            r10 = r17[15];
            r10 = Reflect.apply(r18, r4, [r10]);
            r10 = r10.useT;
            r35 = Reflect.apply(r10, r4, []);
            r38[9] = r35;
            r41 = r40[3];
            r10 = r41.useState;
            r7 = true;
            r13 = Reflect.apply(r10, r4, [r7]);
            r14 = r13;
            r10 = H.begin(r14);
            r13 = r14;
            step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
            r15 = r10;
            r7 = r15 === r4;
            r56 = void 0;
            if (r7) { block = 628; continue; }
            r56 = r13;
          case 628:
            r38[10] = r56;
            r13 = void 0;
            if (r7) { block = 662; continue; }
            step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
            r15 = r10;
            r9 = r15 === r4;
            r13 = void 0;
            r7 = r9;
            if (r9) { block = 662; continue; }
            r13 = r14;
            r7 = r9;
          case 662:
            r38[11] = r13;
            if (r7) { block = 672; continue; }
            H.close(r10, false);
          case 672:
            r10 = r41.useState;
            r9 = false;
            r13 = Reflect.apply(r10, r4, [r9]);
            r14 = r13;
            r10 = H.begin(r14);
            r13 = r14;
            step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
            r15 = r10;
            r7 = r15 === r4;
            r60 = void 0;
            if (r7) { block = 712; continue; }
            r60 = r13;
          case 712:
            r38[12] = r60;
            r13 = void 0;
            if (r7) { block = 746; continue; }
            step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
            r15 = r10;
            r6 = r15 === r4;
            r13 = void 0;
            r7 = r6;
            if (r6) { block = 746; continue; }
            r13 = r14;
            r7 = r6;
          case 746:
            r38[13] = r13;
            if (r7) { block = 756; continue; }
            H.close(r10, false);
          case 756:
            r10 = r41.useState;
            r1 = 0;
            r13 = Reflect.apply(r10, r4, [r1]);
            r14 = r13;
            r10 = H.begin(r14);
            r13 = r14;
            step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
            r15 = r10;
            r7 = r15 === r4;
            r26 = void 0;
            if (r7) { block = 796; continue; }
            r26 = r13;
          case 796:
            r38[14] = r26;
            r13 = void 0;
            if (r7) { block = 830; continue; }
            step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
            r15 = r10;
            r6 = r15 === r4;
            r13 = void 0;
            r7 = r6;
            if (r6) { block = 830; continue; }
            r13 = r14;
            r7 = r6;
          case 830:
            r38[15] = r13;
            if (r7) { block = 840; continue; }
            H.close(r10, false);
          case 840:
            r10 = r41.useState;
            r10 = Reflect.apply(r10, r4, [r89]);
            r15 = r10;
            r13 = H.begin(r15);
            r10 = r15;
            step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
            r10 = r13;
            r7 = r10 === r4;
            r10 = void 0;
            if (r7) { block = 878; continue; }
            r10 = r14;
          case 878:
            r14 = void 0;
            if (r7) { block = 908; continue; }
            step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
            r16 = r13;
            r6 = r16 === r4;
            r14 = void 0;
            r7 = r6;
            if (r6) { block = 908; continue; }
            r14 = r15;
            r7 = r6;
          case 908:
            r38[16] = r14;
            if (r7) { block = 918; continue; }
            H.close(r13, false);
          case 918:
            r13 = r41.useState;
            r14 = Reflect.apply(r13, r4, [r25]);
            r15 = r14;
            r13 = H.begin(r15);
            r14 = r15;
            step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
            r16 = r13;
            r7 = r16 === r4;
            r74 = void 0;
            if (r7) { block = 956; continue; }
            r74 = r14;
          case 956:
            r38[17] = r74;
            r14 = void 0;
            if (r7) { block = 990; continue; }
            step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
            r16 = r13;
            r6 = r16 === r4;
            r14 = void 0;
            r7 = r6;
            if (r6) { block = 990; continue; }
            r14 = r15;
            r7 = r6;
          case 990:
            r38[18] = r14;
            if (r7) { block = 1000; continue; }
            H.close(r13, false);
          case 1000:
            r13 = r41.useState;
            r19 = "idle";
            r14 = Reflect.apply(r13, r4, [r19]);
            r16 = r14;
            r13 = H.begin(r16);
            r14 = r16;
            step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
            r14 = r13;
            r7 = r14 === r4;
            r14 = void 0;
            if (r7) { block = 1042; continue; }
            r14 = r15;
          case 1042:
            r38[19] = r14;
            r15 = void 0;
            if (r7) { block = 1076; continue; }
            step = H.next(r13); if (step) { r16 = step.value; } else { r13 = r16 = void 0; };
            r20 = r13;
            r6 = r20 === r4;
            r15 = void 0;
            r7 = r6;
            if (r6) { block = 1076; continue; }
            r15 = r16;
            r7 = r6;
          case 1076:
            r38[20] = r15;
            if (r7) { block = 1086; continue; }
            H.close(r13, false);
          case 1086:
            r13 = r41.useState;
            r7 = null;
            r15 = Reflect.apply(r13, r4, [r7]);
            r16 = r15;
            r13 = H.begin(r16);
            r15 = r16;
            step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
            r20 = r13;
            r6 = r20 === r4;
            r64 = void 0;
            if (r6) { block = 1126; continue; }
            r64 = r15;
          case 1126:
            r15 = void 0;
            if (r6) { block = 1156; continue; }
            step = H.next(r13); if (step) { r16 = step.value; } else { r13 = r16 = void 0; };
            r20 = r13;
            r3 = r20 === r4;
            r15 = void 0;
            r6 = r3;
            if (r3) { block = 1156; continue; }
            r15 = r16;
            r6 = r3;
          case 1156:
            r38[21] = r15;
            if (r6) { block = 1166; continue; }
            H.close(r13, false);
          case 1166:
            r13 = r41.useState;
            r13 = Reflect.apply(r13, r4, [r19]);
            r20 = r13;
            r15 = H.begin(r20);
            r13 = r20;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r13 = r15;
            r6 = r13 === r4;
            r13 = void 0;
            if (r6) { block = 1204; continue; }
            r13 = r16;
          case 1204:
            r38[22] = r13;
            r16 = void 0;
            if (r6) { block = 1238; continue; }
            step = H.next(r15); if (step) { r20 = step.value; } else { r15 = r20 = void 0; };
            r23 = r15;
            r3 = r23 === r4;
            r16 = void 0;
            r6 = r3;
            if (r3) { block = 1238; continue; }
            r16 = r20;
            r6 = r3;
          case 1238:
            r38[23] = r16;
            if (r6) { block = 1248; continue; }
            H.close(r15, false);
          case 1248:
            r15 = r41.useState;
            r16 = Reflect.apply(r15, r4, [r9]);
            r20 = r16;
            r15 = H.begin(r20);
            r16 = r20;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r23 = r15;
            r6 = r23 === r4;
            r62 = void 0;
            if (r6) { block = 1286; continue; }
            r62 = r16;
          case 1286:
            r16 = void 0;
            if (r6) { block = 1316; continue; }
            step = H.next(r15); if (step) { r20 = step.value; } else { r15 = r20 = void 0; };
            r23 = r15;
            r3 = r23 === r4;
            r16 = void 0;
            r6 = r3;
            if (r3) { block = 1316; continue; }
            r16 = r20;
            r6 = r3;
          case 1316:
            r38[24] = r16;
            if (r6) { block = 1326; continue; }
            H.close(r15, false);
          case 1326:
            r15 = r41.useState;
            r15 = Reflect.apply(r15, r4, [r9]);
            r23 = r15;
            r16 = H.begin(r23);
            r15 = r23;
            step = H.next(r16); if (step) { r20 = step.value; } else { r16 = r20 = void 0; };
            r15 = r16;
            r6 = r15 === r4;
            r15 = void 0;
            if (r6) { block = 1364; continue; }
            r15 = r20;
          case 1364:
            r20 = void 0;
            if (r6) { block = 1394; continue; }
            step = H.next(r16); if (step) { r23 = step.value; } else { r16 = r23 = void 0; };
            r24 = r16;
            r3 = r24 === r4;
            r20 = void 0;
            r6 = r3;
            if (r3) { block = 1394; continue; }
            r20 = r23;
            r6 = r3;
          case 1394:
            r38[25] = r20;
            if (r6) { block = 1404; continue; }
            H.close(r16, false);
          case 1404:
            r20 = r41.useState;
            r16 = {};
            r20 = Reflect.apply(r20, r4, [r16]);
            r23 = r20;
            r16 = H.begin(r23);
            r20 = r23;
            step = H.next(r16); if (step) { r24 = step.value; } else { r16 = r24 = void 0; };
            r20 = r16;
            r6 = r20 === r4;
            r20 = void 0;
            if (r6) { block = 1444; continue; }
            r20 = r24;
          case 1444:
            r38[26] = r20;
            r20 = void 0;
            if (r6) { block = 1478; continue; }
            step = H.next(r16); if (step) { r23 = step.value; } else { r16 = r23 = void 0; };
            r24 = r16;
            r3 = r24 === r4;
            r20 = void 0;
            r6 = r3;
            if (r3) { block = 1478; continue; }
            r20 = r23;
            r6 = r3;
          case 1478:
            r38[27] = r20;
            if (r6) { block = 1488; continue; }
            H.close(r16, false);
          case 1488:
            r16 = r41.useState;
            r16 = Reflect.apply(r16, r4, [r9]);
            r24 = r16;
            r20 = H.begin(r24);
            r16 = r24;
            step = H.next(r20); if (step) { r23 = step.value; } else { r20 = r23 = void 0; };
            r16 = r20;
            r6 = r16 === r4;
            r16 = void 0;
            if (r6) { block = 1526; continue; }
            r16 = r23;
          case 1526:
            r23 = void 0;
            if (r6) { block = 1556; continue; }
            step = H.next(r20); if (step) { r24 = step.value; } else { r20 = r24 = void 0; };
            r28 = r20;
            r3 = r28 === r4;
            r23 = void 0;
            r6 = r3;
            if (r3) { block = 1556; continue; }
            r23 = r24;
            r6 = r3;
          case 1556:
            r38[28] = r23;
            if (r6) { block = 1566; continue; }
            H.close(r20, false);
          case 1566:
            r23 = r41.useRef;
            r50 = globalThis;
            r20 = H.globalValue("Set");
            r24 = void 0;
            r122 = r24;
            r20 = Reflect.construct(r20, []);
            r20 = H.isObject(r20) ? r20 : r24;
            r20 = Reflect.apply(r23, r4, [r20]);
            r38[29] = r20;
            r23 = r41.useRef;
            r20 = H.globalValue("Set");
            r24 = void 0;
            r122 = r24;
            r20 = Reflect.construct(r20, []);
            r20 = H.isObject(r20) ? r20 : r24;
            r20 = Reflect.apply(r23, r4, [r20]);
            r38[30] = r20;
            r23 = r41.useRef;
            r20 = H.globalValue("Map");
            r24 = void 0;
            r122 = r24;
            r20 = Reflect.construct(r20, []);
            r20 = H.isObject(r20) ? r20 : r24;
            r20 = Reflect.apply(r23, r4, [r20]);
            r38[31] = r20;
            r20 = r41.useState;
            r23 = Reflect.apply(r20, r4, [r7]);
            r24 = r23;
            r20 = H.begin(r24);
            r23 = r24;
            step = H.next(r20); if (step) { r23 = step.value; } else { r20 = r23 = void 0; };
            r28 = r20;
            r6 = r28 === r4;
            r66 = void 0;
            if (r6) { block = 1711; continue; }
            r66 = r23;
          case 1711:
            r23 = void 0;
            if (r6) { block = 1741; continue; }
            step = H.next(r20); if (step) { r24 = step.value; } else { r20 = r24 = void 0; };
            r28 = r20;
            r3 = r28 === r4;
            r23 = void 0;
            r6 = r3;
            if (r3) { block = 1741; continue; }
            r23 = r24;
            r6 = r3;
          case 1741:
            r38[32] = r23;
            if (r6) { block = 1751; continue; }
            H.close(r20, false);
          case 1751:
            r2 = 320;
            r38[33] = r2;
            r20 = r41.useRef;
            r20 = Reflect.apply(r20, r4, [r1]);
            r38[34] = r20;
            r20 = r41.useRef;
            r20 = Reflect.apply(r20, r4, [r7]);
            r38[35] = r20;
            r20 = r41.useRef;
            r23 = Reflect.apply(r20, r4, [r7]);
            r38[36] = r23;
            r20 = null;
            if (!r12) { block = 1828; continue; }
            r24 = r12.length;
            r2 = 1;
            r6 = r24 > r2;
            r20 = null;
            if (!r6) { block = 1828; continue; }
            r20 = r12;
          case 1828:
            r38[37] = r20;
            r29 = r89;
            if (!(r74 === r25)) { block = 1842; continue; }
            r29 = r10;
          case 1842:
            r51 = 0;
            if (!r20) { block = 1893; continue; }
            r24 = H.globalValue("Math");
            r12 = r24.min;
            r28 = H.globalValue("Math");
            r10 = r28.max;
            r10 = Reflect.apply(r10, r28, [r29, r1]);
            r28 = r20.length;
            r2 = 1;
            r2 = r28 - r2;
            r51 = Reflect.apply(r12, r24, [r10, r2]);
          case 1893:
            r38[38] = r51;
            r24 = r11;
            if (!r20) { block = 1907; continue; }
            r24 = r20[r51];
          case 1907:
            r38[39] = r24;
            r10 = r17[16];
            r10 = Reflect.apply(r18, r4, [r10]);
            r10 = r10.useRetryFeedback;
            r10 = Reflect.apply(r10, r4, [r24]);
            r71 = r10.pending;
            r12 = r10.begin;
            r38[40] = r12;
            r12 = r10.finish;
            r38[41] = r12;
            r10 = r10.cancel;
            r38[42] = r10;
            r6 = r20 == r7;
            r54 = void 0;
            if (r6) { block = 1980; continue; }
            r54 = r20.length;
          case 1980:
            if (!(r54 == r7)) { block = 1987; continue; }
            r54 = 1;
          case 1987:
            r38[43] = r54;
            r81 = null;
            if (!r20) { block = 2016; continue; }
            r6 = r51 > r1;
            r81 = null;
            if (!r6) { block = 2016; continue; }
            r2 = 1;
            r2 = r51 - r2;
            r81 = r20[r2];
          case 2016:
            r80 = null;
            if (!r20) { block = 2050; continue; }
            r28 = r20.length;
            r2 = 1;
            r0 = r28 - r2;
            r6 = r51 < r0;
            r80 = null;
            if (!r6) { block = 2050; continue; }
            r28 = r51 + r2;
            r80 = r20[r28];
          case 2050:
            r28 = r41.useRef;
            r28 = Reflect.apply(r28, r4, [r24]);
            r38[44] = r28;
            r28.current = r24;
            r28 = r17[17];
            r28 = Reflect.apply(r18, r4, [r28]);
            r29 = r28.useChatLocalImage;
            r28 = r17[18];
            r28 = Reflect.apply(r18, r4, [r28]);
            r28 = r28.parseLocalImageUrl;
            r30 = Reflect.apply(r28, r4, [r24]);
            r6 = r30 == r7;
            r28 = void 0;
            if (r6) { block = 2119; continue; }
            r28 = r30.id;
          case 2119:
            r58 = Reflect.apply(r29, r4, [r28]);
            r38[45] = r58;
            r29 = r41.useEffect;
            r30 = r58.failed;
            r28 = [];
            r28[0] = r30;
            r30 = r58.tooLarge;
            r28[1] = r30;
            r28[2] = r12;
            r12 = make23015(r38);
            r12 = Reflect.apply(r29, r4, [r12, r28]);
            r12 = r17[17];
            r12 = Reflect.apply(r18, r4, [r12]);
            r28 = r12.useChatLocalImage;
            r12 = void 0;
            if (!r81) { block = 2229; continue; }
            r29 = r17[18];
            r29 = Reflect.apply(r18, r4, [r29]);
            r29 = r29.parseLocalImageUrl;
            r30 = Reflect.apply(r29, r4, [r81]);
            r6 = r30 == r7;
            r29 = void 0;
            if (r6) { block = 2226; continue; }
            r29 = r30.id;
          case 2226:
            r12 = r29;
          case 2229:
            r29 = Reflect.apply(r28, r4, [r12]);
            r38[46] = r29;
            r12 = r17[17];
            r12 = Reflect.apply(r18, r4, [r12]);
            r28 = r12.useChatLocalImage;
            r12 = void 0;
            if (!r80) { block = 2295; continue; }
            r30 = r17[18];
            r30 = Reflect.apply(r18, r4, [r30]);
            r30 = r30.parseLocalImageUrl;
            r31 = Reflect.apply(r30, r4, [r80]);
            r6 = r31 == r7;
            r30 = void 0;
            if (r6) { block = 2292; continue; }
            r30 = r31.id;
          case 2292:
            r12 = r30;
          case 2295:
            r28 = Reflect.apply(r28, r4, [r12]);
            r38[47] = r28;
            r12 = make23016(r38);
            r38[48] = r12;
            r30 = r24;
            if (!r20) { block = 2323; continue; }
            r30 = r20[r51];
          case 2323:
            r12 = r17[18];
            r12 = Reflect.apply(r18, r4, [r12]);
            r12 = r12.parseLocalImageUrl;
            r12 = Reflect.apply(r12, r4, [r30]);
            r44 = r30;
            if (!r12) { block = 2382; continue; }
            r12 = r58;
            if (r51 === r51) { block = 2366; continue; }
            if (!(r51 < r51)) { block = 2363; continue; }
            r28 = r29;
          case 2363:
            r12 = r28;
          case 2366:
            r12 = r12.uri;
            if (!(r12 == r7)) { block = 2379; continue; }
            r12 = "";
          case 2379:
            r44 = r12;
          case 2382:
            r38[49] = r44;
            r6 = r22 == r7;
            r12 = void 0;
            if (r6) { block = 2400; continue; }
            r12 = Reflect.apply(r22, r4, [r24]);
          case 2400:
            if (!(r12 == r7)) { block = 2416; continue; }
            r22 = void 0;
            if (!(r24 === r11)) { block = 2413; continue; }
            r22 = r27;
          case 2413:
            r12 = r22;
          case 2416:
            r38[50] = r12;
            r27 = H.globalValue("Boolean");
            r22 = r17[18];
            r22 = Reflect.apply(r18, r4, [r22]);
            r22 = r22.parseLocalImageUrl;
            r22 = Reflect.apply(r22, r4, [r24]);
            r59 = Reflect.apply(r27, r4, [r22]);
            r38[51] = r59;
            if (!r21) { block = 2467; continue; }
            r11 = r11.length;
            r21 = r11 > r1;
          case 2467:
            r38[52] = r21;
            r22 = r41.useRef;
            r11 = {source: "", uri: "", visible: false, failed: false, width: 0, height: 0};
            r22 = Reflect.apply(r22, r4, [r11]);
            r38[53] = r22;
            r11 = {source: null, uri: null, visible: null, failed: null, width: null, height: null};
            r11.source = r24;
            r11.uri = r44;
            r11.visible = r21;
            r11.failed = r60;
            r11.width = r46;
            r11.height = r45;
            r22.current = r11;
            r27 = r41.useCallback;
            r22 = [];
            r11 = make23017(r38);
            r55 = Reflect.apply(r27, r4, [r11, r22]);
            r38[54] = r55;
            r27 = r41.useCallback;
            r22 = [];
            r11 = make23018(r38);
            r67 = Reflect.apply(r27, r4, [r11, r22]);
            r38[55] = r67;
            r27 = r41.useEffect;
            r22 = [];
            r22[0] = r21;
            r22[1] = r55;
            r11 = make23019(r38);
            r11 = Reflect.apply(r27, r4, [r11, r22]);
            r22 = r41.useEffect;
            r11 = [];
            r11[0] = r21;
            r11[1] = r10;
            r10 = make23020(r38);
            r10 = Reflect.apply(r22, r4, [r10, r11]);
            r22 = r41.useCallback;
            r11 = [];
            r10 = make23021(r38);
            r22 = Reflect.apply(r22, r4, [r10, r11]);
            r10 = r17[21];
            r10 = Reflect.apply(r18, r4, [r10]);
            r11 = r10.useRemoteImageRetry;
            r10 = r21;
            if (!r10) { block = 2683; continue; }
            r10 = r60;
          case 2683:
            r122 = void 0;
            r121 = r44;
            r120 = r10;
            r119 = r26;
            r118 = r22;
            r57 = Reflect.apply(r11, r122, [r121, r120, r119, r118]);
            r10 = r17[22];
            r10 = Reflect.apply(r18, r4, [r10]);
            r10 = r10.canSaveImageToAlbum;
            r11 = Reflect.apply(r10, r4, []);
            r29 = r40[7];
            r10 = r29.useSharedValue;
            r6 = r40[10];
            r39 = Reflect.apply(r10, r4, [r6]);
            r38[56] = r39;
            r10 = r29.useSharedValue;
            r42 = Reflect.apply(r10, r4, [r1]);
            r38[57] = r42;
            r22 = r29.useSharedValue;
            r10 = -r51;
            r10 = r10 * r46;
            r34 = Reflect.apply(r22, r4, [r10]);
            r38[58] = r34;
            r10 = r29.useSharedValue;
            r27 = Reflect.apply(r10, r4, [r1]);
            r38[59] = r27;
            r10 = r29.useSharedValue;
            r49 = Reflect.apply(r10, r4, [r6]);
            r10 = r29.useSharedValue;
            r84 = Reflect.apply(r10, r4, [r1]);
            r10 = r29.useSharedValue;
            r83 = Reflect.apply(r10, r4, [r1]);
            r10 = r29.useSharedValue;
            r48 = Reflect.apply(r10, r4, [r1]);
            r10 = r29.useSharedValue;
            r79 = Reflect.apply(r10, r4, [r1]);
            r10 = r29.useSharedValue;
            r72 = Reflect.apply(r10, r4, [r9]);
            r38[60] = r72;
            r10 = r29.useSharedValue;
            r68 = Reflect.apply(r10, r4, [r9]);
            r38[61] = r68;
            r10 = r29.useSharedValue;
            r69 = Reflect.apply(r10, r4, [r9]);
            r38[62] = r69;
            r10 = r29.useSharedValue;
            r65 = Reflect.apply(r10, r4, [r1]);
            r38[63] = r65;
            r10 = r29.useSharedValue;
            r70 = Reflect.apply(r10, r4, [r1]);
            r38[64] = r70;
            r10 = r29.useSharedValue;
            r77 = Reflect.apply(r10, r4, [r1]);
            r10 = r29.useSharedValue;
            r75 = Reflect.apply(r10, r4, [r1]);
            r10 = r29.useSharedValue;
            r61 = Reflect.apply(r10, r4, [r46]);
            r38[65] = r61;
            r10 = r29.useSharedValue;
            r43 = Reflect.apply(r10, r4, [r45]);
            r38[66] = r43;
            r10 = r29.useSharedValue;
            r63 = Reflect.apply(r10, r4, [r9]);
            r38[67] = r63;
            r10 = r29.useSharedValue;
            r76 = Reflect.apply(r10, r4, [r1]);
            r38[68] = r76;
            r10 = r29.useSharedValue;
            r52 = Reflect.apply(r10, r4, [r1]);
            r38[69] = r52;
            r10 = r29.useSharedValue;
            r30 = Reflect.apply(r10, r4, [r1]);
            r38[70] = r30;
            r10 = r29.useSharedValue;
            r47 = Reflect.apply(r10, r4, [r1]);
            r38[71] = r47;
            r10 = r29.useSharedValue;
            r2 = 1;
            r22 = Reflect.apply(r10, r4, [r2]);
            r38[72] = r22;
            r10 = {scale: null, longScale: null, translateX: null, translateY: null, longScrollY: null};
            r10.scale = r39;
            r10.longScale = r22;
            r10.translateX = r42;
            r10.translateY = r27;
            r10.longScrollY = r30;
            r23.current = r10;
            r10 = r29.useSharedValue;
            r32 = Reflect.apply(r10, r4, [r1]);
            r38[73] = r32;
            r10 = r29.useSharedValue;
            r23 = Reflect.apply(r10, r4, [r1]);
            r38[74] = r23;
            r10 = r29.useSharedValue;
            r28 = Reflect.apply(r10, r4, [r46]);
            r38[75] = r28;
            r10 = r29.useSharedValue;
            r31 = Reflect.apply(r10, r4, [r45]);
            r38[76] = r31;
            r10 = r29.useSharedValue;
            r33 = Reflect.apply(r10, r4, [r1]);
            r38[77] = r33;
            r10 = r29.useSharedValue;
            r26 = Reflect.apply(r10, r4, [r1]);
            r38[78] = r26;
            r10 = r29.useSharedValue;
            r36 = Reflect.apply(r10, r4, [r1]);
            r38[79] = r36;
            r10 = r29.useSharedValue;
            r10 = Reflect.apply(r10, r4, [r1]);
            r38[80] = r10;
            r53 = r41.useRef;
            r53 = Reflect.apply(r53, r4, [r89]);
            r38[81] = r53;
            r53 = r41.useRef;
            r53 = Reflect.apply(r53, r4, [r9]);
            r38[82] = r53;
            r53 = r41.useRef;
            r53 = Reflect.apply(r53, r4, [r9]);
            r38[83] = r53;
            r53 = r41.useRef;
            r53 = Reflect.apply(r53, r4, [r7]);
            r38[84] = r53;
            r73 = r41.useRef;
            r53 = "";
            r73 = Reflect.apply(r73, r4, [r53]);
            r38[85] = r73;
            r82 = r41.useCallback;
            r78 = [];
            r78[0] = r45;
            r78[1] = r63;
            r78[2] = r76;
            r78[3] = r22;
            r78[4] = r52;
            r78[5] = r30;
            r78[6] = r43;
            r78[7] = r61;
            r78[8] = r46;
            r73 = make23022(r38);
            r73 = Reflect.apply(r82, r4, [r73, r78]);
            r38[86] = r73;
            r82 = r41.useLayoutEffect;
            r78 = [];
            r78[0] = r24;
            r78[1] = r39;
            r78[2] = r42;
            r78[3] = r27;
            r78[4] = r46;
            r78[5] = r45;
            r78[6] = r61;
            r78[7] = r43;
            r78[8] = r72;
            r78[9] = r68;
            r78[10] = r70;
            r78[11] = r63;
            r78[12] = r73;
            r78[13] = r76;
            r78[14] = r52;
            r78[15] = r30;
            r78[16] = r47;
            r78[17] = r22;
            r73 = make23023(r38);
            r73 = Reflect.apply(r82, r4, [r73, r78]);
            r82 = r41.useLayoutEffect;
            r78 = [];
            r78[0] = r25;
            r78[1] = r46;
            r78[2] = r51;
            r78[3] = r69;
            r78[4] = r34;
            r73 = make23024(r38);
            r73 = Reflect.apply(r82, r4, [r73, r78]);
            r73 = r41.useRef;
            r73 = Reflect.apply(r73, r4, [r7]);
            r38[87] = r73;
            r82 = r41.useCallback;
            r78 = [];
            r73 = make23025(r38);
            r86 = Reflect.apply(r82, r4, [r73, r78]);
            r82 = r41.useCallback;
            r78 = [];
            r78[0] = r69;
            r73 = make23026(r38);
            r73 = Reflect.apply(r82, r4, [r73, r78]);
            r38[88] = r73;
            r85 = r41.useEffect;
            r82 = [];
            r82[0] = r21;
            r82[1] = r20;
            r78 = make23027(r38);
            r78 = Reflect.apply(r85, r4, [r78, r82]);
            r82 = r41.useLayoutEffect;
            r78 = [];
            r78[0] = r74;
            r78[1] = r89;
            r78[2] = r25;
            r78[3] = r24;
            r78[4] = r30;
            r78[5] = r47;
            r74 = make23028(r38);
            r74 = Reflect.apply(r82, r4, [r74, r78]);
            r82 = r41.useCallback;
            r78 = [];
            r78[0] = r26;
            r78[1] = r33;
            r74 = make23029(r38);
            r74 = Reflect.apply(r82, r4, [r74, r78]);
            r38[89] = r74;
            r85 = r41.useCallback;
            r82 = [];
            r82[0] = r74;
            r78 = make23030(r38);
            r78 = Reflect.apply(r85, r4, [r78, r82]);
            r38[90] = r78;
            r85 = r41.useCallback;
            r82 = [];
            r82[0] = r74;
            r74 = make23031(r38);
            r74 = Reflect.apply(r85, r4, [r74, r82]);
            r38[91] = r74;
            r74 = make23032(r38);
            r38[92] = r74;
            r85 = r41.useCallback;
            r82 = [];
            r82[0] = r10;
            r82[1] = r54;
            r74 = make23035(r38);
            r74 = Reflect.apply(r85, r4, [r74, r82]);
            r38[93] = r74;
            r85 = r41.useLayoutEffect;
            r82 = [];
            r82[0] = r21;
            r82[1] = r25;
            r82[2] = r89;
            r82[3] = r88;
            r82[4] = r46;
            r82[5] = r45;
            r82[6] = r87;
            r82[7] = r44;
            r82[8] = r78;
            r82[9] = r32;
            r82[10] = r23;
            r82[11] = r28;
            r82[12] = r31;
            r82[13] = r33;
            r82[14] = r26;
            r82[15] = r36;
            r82[16] = r10;
            r82[17] = r65;
            r78 = make23036(r38);
            r78 = Reflect.apply(r85, r4, [r78, r82]);
            r82 = r41.useEffect;
            r78 = [];
            r78[0] = r51;
            r78[1] = r21;
            r78[2] = r74;
            r74 = make23037(r38);
            r74 = Reflect.apply(r82, r4, [r74, r78]);
            r82 = r41.useEffect;
            r78 = [];
            r78[0] = r14;
            r74 = make23038(r38);
            r74 = Reflect.apply(r82, r4, [r74, r78]);
            r82 = r41.useCallback;
            r78 = [];
            r78[0] = r69;
            r74 = make23040(r38);
            r78 = Reflect.apply(r82, r4, [r74, r78]);
            r74 = r17[25];
            r74 = Reflect.apply(r18, r4, [r74]);
            r82 = r74.Gesture;
            r74 = r82.Pinch;
            r82 = Reflect.apply(r74, r82, []);
            r74 = r82.enabled;
            r3 = !r16;
            r85 = Reflect.apply(r74, r82, [r3]);
            r82 = r85.onStart;
            r74 = r40[43];
            r87 = [];
            r87[0] = r74;
            r87[1] = r49;
            r87[2] = r39;
            r74 = r29.runOnJS;
            r87[3] = r74;
            r87[4] = r55;
            r74 = H.scope(null);
            r74[0] = r4;
            r74[1] = r4;
            r74[2] = r4;
            r74[3] = r4;
            r93 = r87;
            r88 = H.begin(r93);
            r87 = r93;
            step = H.next(r88); if (step) { r89 = step.value; } else { r88 = r89 = void 0; };
            r87 = r88;
            r3 = r87 === r4;
            r87 = void 0;
            if (r3) { block = 4027; continue; }
            r87 = r89;
          case 4027:
            r92 = void 0;
            if (r3) { block = 4060; continue; }
            r89 = r93;
            step = H.next(r88); if (step) { r89 = step.value; } else { r88 = r89 = void 0; };
            r90 = r88;
            r5 = r90 === r4;
            r92 = void 0;
            r3 = r5;
            if (r5) { block = 4060; continue; }
            r92 = r89;
            r3 = r5;
          case 4060:
            r74[0] = r92;
            r91 = void 0;
            if (r3) { block = 4097; continue; }
            r89 = r93;
            step = H.next(r88); if (step) { r89 = step.value; } else { r88 = r89 = void 0; };
            r90 = r88;
            r5 = r90 === r4;
            r91 = void 0;
            r3 = r5;
            if (r5) { block = 4097; continue; }
            r91 = r89;
            r3 = r5;
          case 4097:
            r74[1] = r91;
            r90 = void 0;
            if (r3) { block = 4134; continue; }
            r89 = r93;
            step = H.next(r88); if (step) { r89 = step.value; } else { r88 = r89 = void 0; };
            r94 = r88;
            r5 = r94 === r4;
            r90 = void 0;
            r3 = r5;
            if (r5) { block = 4134; continue; }
            r90 = r89;
            r3 = r5;
          case 4134:
            r74[2] = r90;
            r89 = void 0;
            if (r3) { block = 4168; continue; }
            step = H.next(r88); if (step) { r93 = step.value; } else { r88 = r93 = void 0; };
            r94 = r88;
            r5 = r94 === r4;
            r89 = void 0;
            r3 = r5;
            if (r5) { block = 4168; continue; }
            r89 = r93;
            r3 = r5;
          case 4168:
            r74[3] = r89;
            if (r3) { block = 4178; continue; }
            H.close(r88, false);
          case 4178:
            r74 = make31940(r74);
            r88 = [];
            r88[0] = r92;
            r88[1] = r91;
            r88[2] = r90;
            r88[3] = r89;
            r74.__closure = r88;
            r0 = 12483657673984.0;
            r74.__workletHash = r0;
            r74.__initData = r87;
            r82 = Reflect.apply(r82, r85, [r74]);
            r74 = r82.onUpdate;
            r87 = r40[44];
            r85 = [];
            r85[0] = r87;
            r85[1] = r63;
            r85[2] = r39;
            r3 = r40[11];
            r85[3] = r3;
            r85[4] = r6;
            r85[5] = r49;
            r49 = H.scope(null);
            r49[0] = r4;
            r49[1] = r4;
            r49[2] = r4;
            r49[3] = r4;
            r49[4] = r4;
            r93 = r85;
            r87 = H.begin(r93);
            r85 = r93;
            step = H.next(r87); if (step) { r88 = step.value; } else { r87 = r88 = void 0; };
            r85 = r87;
            r3 = r85 === r4;
            r85 = void 0;
            if (r3) { block = 4332; continue; }
            r85 = r88;
          case 4332:
            r92 = void 0;
            if (r3) { block = 4365; continue; }
            r88 = r93;
            step = H.next(r87); if (step) { r88 = step.value; } else { r87 = r88 = void 0; };
            r89 = r87;
            r5 = r89 === r4;
            r92 = void 0;
            r3 = r5;
            if (r5) { block = 4365; continue; }
            r92 = r88;
            r3 = r5;
          case 4365:
            r49[0] = r92;
            r91 = void 0;
            if (r3) { block = 4402; continue; }
            r88 = r93;
            step = H.next(r87); if (step) { r88 = step.value; } else { r87 = r88 = void 0; };
            r89 = r87;
            r5 = r89 === r4;
            r91 = void 0;
            r3 = r5;
            if (r5) { block = 4402; continue; }
            r91 = r88;
            r3 = r5;
          case 4402:
            r49[1] = r91;
            r90 = void 0;
            if (r3) { block = 4439; continue; }
            r88 = r93;
            step = H.next(r87); if (step) { r88 = step.value; } else { r87 = r88 = void 0; };
            r89 = r87;
            r5 = r89 === r4;
            r90 = void 0;
            r3 = r5;
            if (r5) { block = 4439; continue; }
            r90 = r88;
            r3 = r5;
          case 4439:
            r49[2] = r90;
            r89 = void 0;
            if (r3) { block = 4476; continue; }
            r88 = r93;
            step = H.next(r87); if (step) { r88 = step.value; } else { r87 = r88 = void 0; };
            r94 = r87;
            r5 = r94 === r4;
            r89 = void 0;
            r3 = r5;
            if (r5) { block = 4476; continue; }
            r89 = r88;
            r3 = r5;
          case 4476:
            r49[3] = r89;
            r88 = void 0;
            if (r3) { block = 4510; continue; }
            step = H.next(r87); if (step) { r93 = step.value; } else { r87 = r93 = void 0; };
            r94 = r87;
            r5 = r94 === r4;
            r88 = void 0;
            r3 = r5;
            if (r5) { block = 4510; continue; }
            r88 = r93;
            r3 = r5;
          case 4510:
            r49[4] = r88;
            if (r3) { block = 4520; continue; }
            H.close(r87, false);
          case 4520:
            r49 = make31941(r49);
            r87 = [];
            r87[0] = r92;
            r87[1] = r91;
            r87[2] = r90;
            r87[3] = r89;
            r87[4] = r88;
            r49.__closure = r87;
            r0 = 15688216174927.0;
            r49.__workletHash = r0;
            r49.__initData = r85;
            r82 = Reflect.apply(r74, r82, [r49]);
            r74 = r82.onEnd;
            r49 = r40[45];
            r85 = [];
            r85[0] = r49;
            r49 = r29.runOnJS;
            r85[1] = r49;
            r85[2] = r67;
            r85[3] = r39;
            r85[4] = r6;
            r85[5] = r42;
            r49 = r29.withSpring;
            r85[6] = r49;
            r49 = r17[26];
            r49 = Reflect.apply(r18, r4, [r49]);
            r49 = r49.SPRING;
            r85[7] = r49;
            r85[8] = r27;
            r85[9] = r61;
            r85[10] = r46;
            r85[11] = r43;
            r85[12] = r45;
            r85[13] = r30;
            r49 = H.scope(null);
            r49[0] = r4;
            r49[1] = r4;
            r49[2] = r4;
            r49[3] = r4;
            r49[4] = r4;
            r49[5] = r4;
            r49[6] = r4;
            r49[7] = r4;
            r49[8] = r4;
            r49[9] = r4;
            r49[10] = r4;
            r49[11] = r4;
            r49[12] = r4;
            r101 = r85;
            r87 = H.begin(r101);
            r85 = r101;
            step = H.next(r87); if (step) { r88 = step.value; } else { r87 = r88 = void 0; };
            r85 = r87;
            r3 = r85 === r4;
            r85 = void 0;
            if (r3) { block = 4765; continue; }
            r85 = r88;
          case 4765:
            r100 = void 0;
            if (r3) { block = 4798; continue; }
            r88 = r101;
            step = H.next(r87); if (step) { r88 = step.value; } else { r87 = r88 = void 0; };
            r89 = r87;
            r5 = r89 === r4;
            r100 = void 0;
            r3 = r5;
            if (r5) { block = 4798; continue; }
            r100 = r88;
            r3 = r5;
          case 4798:
            r49[0] = r100;
            r99 = void 0;
            if (r3) { block = 4835; continue; }
            r88 = r101;
            step = H.next(r87); if (step) { r88 = step.value; } else { r87 = r88 = void 0; };
            r89 = r87;
            r5 = r89 === r4;
            r99 = void 0;
            r3 = r5;
            if (r5) { block = 4835; continue; }
            r99 = r88;
            r3 = r5;
          case 4835:
            r49[1] = r99;
            r98 = void 0;
            if (r3) { block = 4872; continue; }
            r88 = r101;
            step = H.next(r87); if (step) { r88 = step.value; } else { r87 = r88 = void 0; };
            r89 = r87;
            r5 = r89 === r4;
            r98 = void 0;
            r3 = r5;
            if (r5) { block = 4872; continue; }
            r98 = r88;
            r3 = r5;
          case 4872:
            r49[2] = r98;
            r97 = void 0;
            if (r3) { block = 4909; continue; }
            r88 = r101;
            step = H.next(r87); if (step) { r88 = step.value; } else { r87 = r88 = void 0; };
            r89 = r87;
            r5 = r89 === r4;
            r97 = void 0;
            r3 = r5;
            if (r5) { block = 4909; continue; }
            r97 = r88;
            r3 = r5;
          case 4909:
            r49[3] = r97;
            r96 = void 0;
            if (r3) { block = 4946; continue; }
            r88 = r101;
            step = H.next(r87); if (step) { r88 = step.value; } else { r87 = r88 = void 0; };
            r89 = r87;
            r5 = r89 === r4;
            r96 = void 0;
            r3 = r5;
            if (r5) { block = 4946; continue; }
            r96 = r88;
            r3 = r5;
          case 4946:
            r49[4] = r96;
            r95 = void 0;
            if (r3) { block = 4983; continue; }
            r88 = r101;
            step = H.next(r87); if (step) { r88 = step.value; } else { r87 = r88 = void 0; };
            r89 = r87;
            r5 = r89 === r4;
            r95 = void 0;
            r3 = r5;
            if (r5) { block = 4983; continue; }
            r95 = r88;
            r3 = r5;
          case 4983:
            r49[5] = r95;
            r94 = void 0;
            if (r3) { block = 5020; continue; }
            r88 = r101;
            step = H.next(r87); if (step) { r88 = step.value; } else { r87 = r88 = void 0; };
            r89 = r87;
            r5 = r89 === r4;
            r94 = void 0;
            r3 = r5;
            if (r5) { block = 5020; continue; }
            r94 = r88;
            r3 = r5;
          case 5020:
            r49[6] = r94;
            r93 = void 0;
            if (r3) { block = 5057; continue; }
            r88 = r101;
            step = H.next(r87); if (step) { r88 = step.value; } else { r87 = r88 = void 0; };
            r89 = r87;
            r5 = r89 === r4;
            r93 = void 0;
            r3 = r5;
            if (r5) { block = 5057; continue; }
            r93 = r88;
            r3 = r5;
          case 5057:
            r49[7] = r93;
            r92 = void 0;
            if (r3) { block = 5094; continue; }
            r88 = r101;
            step = H.next(r87); if (step) { r88 = step.value; } else { r87 = r88 = void 0; };
            r89 = r87;
            r5 = r89 === r4;
            r92 = void 0;
            r3 = r5;
            if (r5) { block = 5094; continue; }
            r92 = r88;
            r3 = r5;
          case 5094:
            r49[8] = r92;
            r91 = void 0;
            if (r3) { block = 5131; continue; }
            r88 = r101;
            step = H.next(r87); if (step) { r88 = step.value; } else { r87 = r88 = void 0; };
            r89 = r87;
            r5 = r89 === r4;
            r91 = void 0;
            r3 = r5;
            if (r5) { block = 5131; continue; }
            r91 = r88;
            r3 = r5;
          case 5131:
            r49[9] = r91;
            r90 = void 0;
            if (r3) { block = 5168; continue; }
            r88 = r101;
            step = H.next(r87); if (step) { r88 = step.value; } else { r87 = r88 = void 0; };
            r89 = r87;
            r5 = r89 === r4;
            r90 = void 0;
            r3 = r5;
            if (r5) { block = 5168; continue; }
            r90 = r88;
            r3 = r5;
          case 5168:
            r49[10] = r90;
            r89 = void 0;
            if (r3) { block = 5205; continue; }
            r88 = r101;
            step = H.next(r87); if (step) { r88 = step.value; } else { r87 = r88 = void 0; };
            r102 = r87;
            r5 = r102 === r4;
            r89 = void 0;
            r3 = r5;
            if (r5) { block = 5205; continue; }
            r89 = r88;
            r3 = r5;
          case 5205:
            r49[11] = r89;
            r88 = void 0;
            if (r3) { block = 5239; continue; }
            step = H.next(r87); if (step) { r101 = step.value; } else { r87 = r101 = void 0; };
            r102 = r87;
            r5 = r102 === r4;
            r88 = void 0;
            r3 = r5;
            if (r5) { block = 5239; continue; }
            r88 = r101;
            r3 = r5;
          case 5239:
            r49[12] = r88;
            if (r3) { block = 5249; continue; }
            H.close(r87, false);
          case 5249:
            r49 = make31942(r49);
            r87 = [];
            r87[0] = r100;
            r87[1] = r99;
            r87[2] = r98;
            r87[3] = r97;
            r87[4] = r96;
            r87[5] = r95;
            r87[6] = r94;
            r87[7] = r93;
            r87[8] = r92;
            r87[9] = r91;
            r87[10] = r90;
            r87[11] = r89;
            r87[12] = r88;
            r49.__closure = r87;
            r0 = 2583356986443.0;
            r49.__workletHash = r0;
            r49.__initData = r85;
            r49 = Reflect.apply(r74, r82, [r49]);
            r74 = r17[25];
            r74 = Reflect.apply(r18, r4, [r74]);
            r82 = r74.Gesture;
            r74 = r82.Pan;
            r82 = Reflect.apply(r74, r82, []);
            r74 = r82.minPointers;
            r82 = Reflect.apply(r74, r82, [r2]);
            r74 = r82.maxPointers;
            r82 = Reflect.apply(r74, r82, [r2]);
            r74 = r82.enabled;
            r3 = !r16;
            r82 = Reflect.apply(r74, r82, [r3]);
            r74 = r82.onStart;
            r87 = r40[46];
            r85 = [];
            r85[0] = r87;
            r87 = r29.runOnJS;
            r85[1] = r87;
            r85[2] = r86;
            r85[3] = r55;
            r85[4] = r84;
            r85[5] = r42;
            r85[6] = r83;
            r85[7] = r27;
            r85[8] = r79;
            r85[9] = r30;
            r85[10] = r47;
            r55 = r29.cancelAnimation;
            r85[11] = r55;
            r85[12] = r34;
            r85[13] = r48;
            r85[14] = r72;
            r85[15] = r68;
            r85[16] = r69;
            r85[17] = r70;
            r85[18] = r77;
            r85[19] = r75;
            r55 = H.scope(null);
            r55[0] = r4;
            r55[1] = r4;
            r55[2] = r4;
            r55[3] = r4;
            r55[4] = r4;
            r55[5] = r4;
            r55[6] = r4;
            r55[7] = r4;
            r55[8] = r4;
            r55[9] = r4;
            r55[10] = r4;
            r55[11] = r4;
            r55[12] = r4;
            r55[13] = r4;
            r55[14] = r4;
            r55[15] = r4;
            r55[16] = r4;
            r55[17] = r4;
            r55[18] = r4;
            r106 = r85;
            r86 = H.begin(r106);
            r85 = r106;
            step = H.next(r86); if (step) { r87 = step.value; } else { r86 = r87 = void 0; };
            r85 = r86;
            r3 = r85 === r4;
            r85 = void 0;
            if (r3) { block = 5619; continue; }
            r85 = r87;
          case 5619:
            r105 = void 0;
            if (r3) { block = 5652; continue; }
            r87 = r106;
            step = H.next(r86); if (step) { r87 = step.value; } else { r86 = r87 = void 0; };
            r88 = r86;
            r5 = r88 === r4;
            r105 = void 0;
            r3 = r5;
            if (r5) { block = 5652; continue; }
            r105 = r87;
            r3 = r5;
          case 5652:
            r55[0] = r105;
            r104 = void 0;
            if (r3) { block = 5689; continue; }
            r87 = r106;
            step = H.next(r86); if (step) { r87 = step.value; } else { r86 = r87 = void 0; };
            r88 = r86;
            r5 = r88 === r4;
            r104 = void 0;
            r3 = r5;
            if (r5) { block = 5689; continue; }
            r104 = r87;
            r3 = r5;
          case 5689:
            r55[1] = r104;
            r103 = void 0;
            if (r3) { block = 5726; continue; }
            r87 = r106;
            step = H.next(r86); if (step) { r87 = step.value; } else { r86 = r87 = void 0; };
            r88 = r86;
            r5 = r88 === r4;
            r103 = void 0;
            r3 = r5;
            if (r5) { block = 5726; continue; }
            r103 = r87;
            r3 = r5;
          case 5726:
            r55[2] = r103;
            r102 = void 0;
            if (r3) { block = 5763; continue; }
            r87 = r106;
            step = H.next(r86); if (step) { r87 = step.value; } else { r86 = r87 = void 0; };
            r88 = r86;
            r5 = r88 === r4;
            r102 = void 0;
            r3 = r5;
            if (r5) { block = 5763; continue; }
            r102 = r87;
            r3 = r5;
          case 5763:
            r55[3] = r102;
            r101 = void 0;
            if (r3) { block = 5800; continue; }
            r87 = r106;
            step = H.next(r86); if (step) { r87 = step.value; } else { r86 = r87 = void 0; };
            r88 = r86;
            r5 = r88 === r4;
            r101 = void 0;
            r3 = r5;
            if (r5) { block = 5800; continue; }
            r101 = r87;
            r3 = r5;
          case 5800:
            r55[4] = r101;
            r100 = void 0;
            if (r3) { block = 5837; continue; }
            r87 = r106;
            step = H.next(r86); if (step) { r87 = step.value; } else { r86 = r87 = void 0; };
            r88 = r86;
            r5 = r88 === r4;
            r100 = void 0;
            r3 = r5;
            if (r5) { block = 5837; continue; }
            r100 = r87;
            r3 = r5;
          case 5837:
            r55[5] = r100;
            r99 = void 0;
            if (r3) { block = 5874; continue; }
            r87 = r106;
            step = H.next(r86); if (step) { r87 = step.value; } else { r86 = r87 = void 0; };
            r88 = r86;
            r5 = r88 === r4;
            r99 = void 0;
            r3 = r5;
            if (r5) { block = 5874; continue; }
            r99 = r87;
            r3 = r5;
          case 5874:
            r55[6] = r99;
            r98 = void 0;
            if (r3) { block = 5911; continue; }
            r87 = r106;
            step = H.next(r86); if (step) { r87 = step.value; } else { r86 = r87 = void 0; };
            r88 = r86;
            r5 = r88 === r4;
            r98 = void 0;
            r3 = r5;
            if (r5) { block = 5911; continue; }
            r98 = r87;
            r3 = r5;
          case 5911:
            r55[7] = r98;
            r97 = void 0;
            if (r3) { block = 5948; continue; }
            r87 = r106;
            step = H.next(r86); if (step) { r87 = step.value; } else { r86 = r87 = void 0; };
            r88 = r86;
            r5 = r88 === r4;
            r97 = void 0;
            r3 = r5;
            if (r5) { block = 5948; continue; }
            r97 = r87;
            r3 = r5;
          case 5948:
            r55[8] = r97;
            r96 = void 0;
            if (r3) { block = 5985; continue; }
            r87 = r106;
            step = H.next(r86); if (step) { r87 = step.value; } else { r86 = r87 = void 0; };
            r88 = r86;
            r5 = r88 === r4;
            r96 = void 0;
            r3 = r5;
            if (r5) { block = 5985; continue; }
            r96 = r87;
            r3 = r5;
          case 5985:
            r55[9] = r96;
            r95 = void 0;
            if (r3) { block = 6022; continue; }
            r87 = r106;
            step = H.next(r86); if (step) { r87 = step.value; } else { r86 = r87 = void 0; };
            r88 = r86;
            r5 = r88 === r4;
            r95 = void 0;
            r3 = r5;
            if (r5) { block = 6022; continue; }
            r95 = r87;
            r3 = r5;
          case 6022:
            r55[10] = r95;
            r94 = void 0;
            if (r3) { block = 6059; continue; }
            r87 = r106;
            step = H.next(r86); if (step) { r87 = step.value; } else { r86 = r87 = void 0; };
            r88 = r86;
            r5 = r88 === r4;
            r94 = void 0;
            r3 = r5;
            if (r5) { block = 6059; continue; }
            r94 = r87;
            r3 = r5;
          case 6059:
            r55[11] = r94;
            r93 = void 0;
            if (r3) { block = 6096; continue; }
            r87 = r106;
            step = H.next(r86); if (step) { r87 = step.value; } else { r86 = r87 = void 0; };
            r88 = r86;
            r5 = r88 === r4;
            r93 = void 0;
            r3 = r5;
            if (r5) { block = 6096; continue; }
            r93 = r87;
            r3 = r5;
          case 6096:
            r55[12] = r93;
            r92 = void 0;
            if (r3) { block = 6133; continue; }
            r87 = r106;
            step = H.next(r86); if (step) { r87 = step.value; } else { r86 = r87 = void 0; };
            r88 = r86;
            r5 = r88 === r4;
            r92 = void 0;
            r3 = r5;
            if (r5) { block = 6133; continue; }
            r92 = r87;
            r3 = r5;
          case 6133:
            r55[13] = r92;
            r91 = void 0;
            if (r3) { block = 6170; continue; }
            r87 = r106;
            step = H.next(r86); if (step) { r87 = step.value; } else { r86 = r87 = void 0; };
            r88 = r86;
            r5 = r88 === r4;
            r91 = void 0;
            r3 = r5;
            if (r5) { block = 6170; continue; }
            r91 = r87;
            r3 = r5;
          case 6170:
            r55[14] = r91;
            r90 = void 0;
            if (r3) { block = 6207; continue; }
            r87 = r106;
            step = H.next(r86); if (step) { r87 = step.value; } else { r86 = r87 = void 0; };
            r88 = r86;
            r5 = r88 === r4;
            r90 = void 0;
            r3 = r5;
            if (r5) { block = 6207; continue; }
            r90 = r87;
            r3 = r5;
          case 6207:
            r55[15] = r90;
            r89 = void 0;
            if (r3) { block = 6244; continue; }
            r87 = r106;
            step = H.next(r86); if (step) { r87 = step.value; } else { r86 = r87 = void 0; };
            r88 = r86;
            r5 = r88 === r4;
            r89 = void 0;
            r3 = r5;
            if (r5) { block = 6244; continue; }
            r89 = r87;
            r3 = r5;
          case 6244:
            r55[16] = r89;
            r88 = void 0;
            if (r3) { block = 6281; continue; }
            r87 = r106;
            step = H.next(r86); if (step) { r87 = step.value; } else { r86 = r87 = void 0; };
            r107 = r86;
            r5 = r107 === r4;
            r88 = void 0;
            r3 = r5;
            if (r5) { block = 6281; continue; }
            r88 = r87;
            r3 = r5;
          case 6281:
            r55[17] = r88;
            r87 = void 0;
            if (r3) { block = 6315; continue; }
            step = H.next(r86); if (step) { r106 = step.value; } else { r86 = r106 = void 0; };
            r107 = r86;
            r5 = r107 === r4;
            r87 = void 0;
            r3 = r5;
            if (r5) { block = 6315; continue; }
            r87 = r106;
            r3 = r5;
          case 6315:
            r55[18] = r87;
            if (r3) { block = 6325; continue; }
            H.close(r86, false);
          case 6325:
            r55 = make31943(r55);
            r86 = [];
            r86[0] = r105;
            r86[1] = r104;
            r86[2] = r103;
            r86[3] = r102;
            r86[4] = r101;
            r86[5] = r100;
            r86[6] = r99;
            r86[7] = r98;
            r86[8] = r97;
            r86[9] = r96;
            r86[10] = r95;
            r86[11] = r94;
            r86[12] = r93;
            r86[13] = r92;
            r86[14] = r91;
            r86[15] = r90;
            r86[16] = r89;
            r86[17] = r88;
            r86[18] = r87;
            r55.__closure = r86;
            r0 = 16577999458469.0;
            r55.__workletHash = r0;
            r55.__initData = r85;
            r74 = Reflect.apply(r74, r82, [r55]);
            r55 = r74.onUpdate;
            r85 = r40[47];
            r82 = [];
            r82[0] = r85;
            r82[1] = r39;
            r82[2] = r6;
            r82[3] = r61;
            r82[4] = r46;
            r82[5] = r43;
            r82[6] = r45;
            r82[7] = r84;
            r82[8] = r83;
            r82[9] = r42;
            r82[10] = r30;
            r82[11] = r27;
            r82[12] = r81;
            r82[13] = r80;
            r82[14] = r77;
            r3 = r40[22];
            r82[15] = r3;
            r82[16] = r70;
            r82[17] = r34;
            r82[18] = r51;
            r82[19] = r75;
            r5 = r40[21];
            r82[20] = r5;
            r82[21] = r47;
            r82[22] = r72;
            r82[23] = r76;
            r82[24] = r79;
            r82[25] = r52;
            r82[26] = r48;
            r52 = H.scope(null);
            r52[0] = r4;
            r52[1] = r4;
            r52[2] = r4;
            r52[3] = r4;
            r52[4] = r4;
            r52[5] = r4;
            r52[6] = r4;
            r52[7] = r4;
            r52[8] = r4;
            r52[9] = r4;
            r52[10] = r4;
            r52[11] = r4;
            r52[12] = r4;
            r52[13] = r4;
            r52[14] = r4;
            r52[15] = r4;
            r52[16] = r4;
            r52[17] = r4;
            r52[18] = r4;
            r52[19] = r4;
            r52[20] = r4;
            r52[21] = r4;
            r52[22] = r4;
            r52[23] = r4;
            r52[24] = r4;
            r52[25] = r4;
            r79 = r82;
            r48 = H.begin(r79);
            r82 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r82 = r48;
            r5 = r82 === r4;
            r82 = void 0;
            if (r5) { block = 6711; continue; }
            r82 = r83;
          case 6711:
            r109 = void 0;
            if (r5) { block = 6744; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r109 = void 0;
            r5 = r8;
            if (r8) { block = 6744; continue; }
            r109 = r83;
            r5 = r8;
          case 6744:
            r52[0] = r109;
            r108 = void 0;
            if (r5) { block = 6781; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r108 = void 0;
            r5 = r8;
            if (r8) { block = 6781; continue; }
            r108 = r83;
            r5 = r8;
          case 6781:
            r52[1] = r108;
            r107 = void 0;
            if (r5) { block = 6818; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r107 = void 0;
            r5 = r8;
            if (r8) { block = 6818; continue; }
            r107 = r83;
            r5 = r8;
          case 6818:
            r52[2] = r107;
            r106 = void 0;
            if (r5) { block = 6855; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r106 = void 0;
            r5 = r8;
            if (r8) { block = 6855; continue; }
            r106 = r83;
            r5 = r8;
          case 6855:
            r52[3] = r106;
            r105 = void 0;
            if (r5) { block = 6892; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r105 = void 0;
            r5 = r8;
            if (r8) { block = 6892; continue; }
            r105 = r83;
            r5 = r8;
          case 6892:
            r52[4] = r105;
            r104 = void 0;
            if (r5) { block = 6929; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r104 = void 0;
            r5 = r8;
            if (r8) { block = 6929; continue; }
            r104 = r83;
            r5 = r8;
          case 6929:
            r52[5] = r104;
            r103 = void 0;
            if (r5) { block = 6966; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r103 = void 0;
            r5 = r8;
            if (r8) { block = 6966; continue; }
            r103 = r83;
            r5 = r8;
          case 6966:
            r52[6] = r103;
            r102 = void 0;
            if (r5) { block = 7003; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r102 = void 0;
            r5 = r8;
            if (r8) { block = 7003; continue; }
            r102 = r83;
            r5 = r8;
          case 7003:
            r52[7] = r102;
            r101 = void 0;
            if (r5) { block = 7040; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r101 = void 0;
            r5 = r8;
            if (r8) { block = 7040; continue; }
            r101 = r83;
            r5 = r8;
          case 7040:
            r52[8] = r101;
            r100 = void 0;
            if (r5) { block = 7077; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r100 = void 0;
            r5 = r8;
            if (r8) { block = 7077; continue; }
            r100 = r83;
            r5 = r8;
          case 7077:
            r52[9] = r100;
            r99 = void 0;
            if (r5) { block = 7114; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r99 = void 0;
            r5 = r8;
            if (r8) { block = 7114; continue; }
            r99 = r83;
            r5 = r8;
          case 7114:
            r52[10] = r99;
            r98 = void 0;
            if (r5) { block = 7151; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r98 = void 0;
            r5 = r8;
            if (r8) { block = 7151; continue; }
            r98 = r83;
            r5 = r8;
          case 7151:
            r52[11] = r98;
            r97 = void 0;
            if (r5) { block = 7188; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r97 = void 0;
            r5 = r8;
            if (r8) { block = 7188; continue; }
            r97 = r83;
            r5 = r8;
          case 7188:
            r52[12] = r97;
            r96 = void 0;
            if (r5) { block = 7225; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r96 = void 0;
            r5 = r8;
            if (r8) { block = 7225; continue; }
            r96 = r83;
            r5 = r8;
          case 7225:
            r52[13] = r96;
            r95 = void 0;
            if (r5) { block = 7262; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r95 = void 0;
            r5 = r8;
            if (r8) { block = 7262; continue; }
            r95 = r83;
            r5 = r8;
          case 7262:
            r52[14] = r95;
            r94 = void 0;
            if (r5) { block = 7299; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r94 = void 0;
            r5 = r8;
            if (r8) { block = 7299; continue; }
            r94 = r83;
            r5 = r8;
          case 7299:
            r52[15] = r94;
            r93 = void 0;
            if (r5) { block = 7336; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r93 = void 0;
            r5 = r8;
            if (r8) { block = 7336; continue; }
            r93 = r83;
            r5 = r8;
          case 7336:
            r52[16] = r93;
            r92 = void 0;
            if (r5) { block = 7373; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r92 = void 0;
            r5 = r8;
            if (r8) { block = 7373; continue; }
            r92 = r83;
            r5 = r8;
          case 7373:
            r52[17] = r92;
            r91 = void 0;
            if (r5) { block = 7410; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r91 = void 0;
            r5 = r8;
            if (r8) { block = 7410; continue; }
            r91 = r83;
            r5 = r8;
          case 7410:
            r52[18] = r91;
            r90 = void 0;
            if (r5) { block = 7447; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r90 = void 0;
            r5 = r8;
            if (r8) { block = 7447; continue; }
            r90 = r83;
            r5 = r8;
          case 7447:
            r52[19] = r90;
            r89 = void 0;
            if (r5) { block = 7484; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r89 = void 0;
            r5 = r8;
            if (r8) { block = 7484; continue; }
            r89 = r83;
            r5 = r8;
          case 7484:
            r52[20] = r89;
            r88 = void 0;
            if (r5) { block = 7521; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r88 = void 0;
            r5 = r8;
            if (r8) { block = 7521; continue; }
            r88 = r83;
            r5 = r8;
          case 7521:
            r52[21] = r88;
            r87 = void 0;
            if (r5) { block = 7558; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r87 = void 0;
            r5 = r8;
            if (r8) { block = 7558; continue; }
            r87 = r83;
            r5 = r8;
          case 7558:
            r52[22] = r87;
            r86 = void 0;
            if (r5) { block = 7595; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r86 = void 0;
            r5 = r8;
            if (r8) { block = 7595; continue; }
            r86 = r83;
            r5 = r8;
          case 7595:
            r52[23] = r86;
            r85 = void 0;
            if (r5) { block = 7632; continue; }
            r83 = r79;
            step = H.next(r48); if (step) { r83 = step.value; } else { r48 = r83 = void 0; };
            r84 = r48;
            r8 = r84 === r4;
            r85 = void 0;
            r5 = r8;
            if (r8) { block = 7632; continue; }
            r85 = r83;
            r5 = r8;
          case 7632:
            r52[24] = r85;
            r84 = void 0;
            if (r5) { block = 7666; continue; }
            step = H.next(r48); if (step) { r79 = step.value; } else { r48 = r79 = void 0; };
            r83 = r48;
            r8 = r83 === r4;
            r84 = void 0;
            r5 = r8;
            if (r8) { block = 7666; continue; }
            r84 = r79;
            r5 = r8;
          case 7666:
            r52[25] = r84;
            if (r5) { block = 7676; continue; }
            H.close(r48, false);
          case 7676:
            r48 = make23034(r38);
            r79 = make23039(r38);
            r52 = make31944(r52);
            r83 = [];
            r83[0] = r109;
            r83[1] = r108;
            r83[2] = r107;
            r83[3] = r106;
            r83[4] = r105;
            r83[5] = r104;
            r83[6] = r103;
            r83[7] = r102;
            r83[8] = r101;
            r83[9] = r100;
            r83[10] = r99;
            r83[11] = r98;
            r83[12] = r97;
            r83[13] = r96;
            r83[14] = r95;
            r83[15] = r94;
            r83[16] = r93;
            r83[17] = r92;
            r83[18] = r91;
            r83[19] = r90;
            r83[20] = r89;
            r83[21] = r88;
            r83[22] = r87;
            r83[23] = r86;
            r83[24] = r85;
            r83[25] = r84;
            r52.__closure = r83;
            r0 = 15227435630566.0;
            r52.__workletHash = r0;
            r52.__initData = r82;
            r55 = Reflect.apply(r55, r74, [r52]);
            r52 = r55.onEnd;
            r82 = r40[53];
            r74 = [];
            r74[0] = r82;
            r74[1] = r39;
            r74[2] = r6;
            r74[3] = r70;
            r74[4] = r81;
            r74[5] = r80;
            r5 = r40[23];
            r74[6] = r5;
            r74[7] = r3;
            r3 = r40[24];
            r74[8] = r3;
            r74[9] = r69;
            r74[10] = r65;
            r80 = r29.runOnJS;
            r74[11] = r80;
            r74[12] = r79;
            r74[13] = r34;
            r79 = r29.withSpring;
            r74[14] = r79;
            r74[15] = r51;
            r74[16] = r46;
            r79 = r17[26];
            r79 = Reflect.apply(r18, r4, [r79]);
            r79 = r79.SPRING;
            r74[17] = r79;
            r79 = r40[48];
            r74[18] = r79;
            r74[19] = r78;
            r74[20] = r42;
            r74[21] = r27;
            r74[22] = r77;
            r3 = r40[25];
            r74[23] = r3;
            r3 = r40[14];
            r74[24] = r3;
            r3 = r40[15];
            r74[25] = r3;
            r77 = r40[49];
            r74[26] = r77;
            r74[27] = r76;
            r74[28] = r75;
            r74[29] = r47;
            r74[30] = r72;
            r3 = r40[16];
            r74[31] = r3;
            r3 = r40[17];
            r74[32] = r3;
            r3 = r40[18];
            r74[33] = r3;
            r74[34] = r68;
            r74[35] = r45;
            r75 = r40[50];
            r74[36] = r75;
            r74[37] = r48;
            r48 = r40[51];
            r74[38] = r48;
            r3 = r40[13];
            r74[39] = r3;
            r48 = r40[52];
            r74[40] = r48;
            r48 = H.scope(null);
            r48[0] = r4;
            r48[1] = r4;
            r48[2] = r4;
            r48[3] = r4;
            r48[4] = r4;
            r48[5] = r4;
            r48[6] = r4;
            r48[7] = r4;
            r48[8] = r4;
            r48[9] = r4;
            r48[10] = r4;
            r48[11] = r4;
            r48[12] = r4;
            r48[13] = r4;
            r48[14] = r4;
            r48[15] = r4;
            r48[16] = r4;
            r48[17] = r4;
            r48[18] = r4;
            r48[19] = r4;
            r48[20] = r4;
            r48[21] = r4;
            r48[22] = r4;
            r48[23] = r4;
            r48[24] = r4;
            r48[25] = r4;
            r48[26] = r4;
            r48[27] = r4;
            r48[28] = r4;
            r48[29] = r4;
            r48[30] = r4;
            r48[31] = r4;
            r48[32] = r4;
            r48[33] = r4;
            r48[34] = r4;
            r48[35] = r4;
            r48[36] = r4;
            r48[37] = r4;
            r48[38] = r4;
            r48[39] = r4;
            r116 = r74;
            r75 = H.begin(r116);
            r74 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r74 = r75;
            r3 = r74 === r4;
            r74 = void 0;
            if (r3) { block = 8287; continue; }
            r74 = r76;
          case 8287:
            r115 = void 0;
            if (r3) { block = 8320; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r115 = void 0;
            r3 = r5;
            if (r5) { block = 8320; continue; }
            r115 = r76;
            r3 = r5;
          case 8320:
            r48[0] = r115;
            r114 = void 0;
            if (r3) { block = 8357; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r114 = void 0;
            r3 = r5;
            if (r5) { block = 8357; continue; }
            r114 = r76;
            r3 = r5;
          case 8357:
            r48[1] = r114;
            r113 = void 0;
            if (r3) { block = 8394; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r113 = void 0;
            r3 = r5;
            if (r5) { block = 8394; continue; }
            r113 = r76;
            r3 = r5;
          case 8394:
            r48[2] = r113;
            r112 = void 0;
            if (r3) { block = 8431; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r112 = void 0;
            r3 = r5;
            if (r5) { block = 8431; continue; }
            r112 = r76;
            r3 = r5;
          case 8431:
            r48[3] = r112;
            r111 = void 0;
            if (r3) { block = 8468; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r111 = void 0;
            r3 = r5;
            if (r5) { block = 8468; continue; }
            r111 = r76;
            r3 = r5;
          case 8468:
            r48[4] = r111;
            r110 = void 0;
            if (r3) { block = 8505; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r110 = void 0;
            r3 = r5;
            if (r5) { block = 8505; continue; }
            r110 = r76;
            r3 = r5;
          case 8505:
            r48[5] = r110;
            r109 = void 0;
            if (r3) { block = 8542; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r109 = void 0;
            r3 = r5;
            if (r5) { block = 8542; continue; }
            r109 = r76;
            r3 = r5;
          case 8542:
            r48[6] = r109;
            r108 = void 0;
            if (r3) { block = 8579; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r108 = void 0;
            r3 = r5;
            if (r5) { block = 8579; continue; }
            r108 = r76;
            r3 = r5;
          case 8579:
            r48[7] = r108;
            r107 = void 0;
            if (r3) { block = 8616; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r107 = void 0;
            r3 = r5;
            if (r5) { block = 8616; continue; }
            r107 = r76;
            r3 = r5;
          case 8616:
            r48[8] = r107;
            r106 = void 0;
            if (r3) { block = 8653; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r106 = void 0;
            r3 = r5;
            if (r5) { block = 8653; continue; }
            r106 = r76;
            r3 = r5;
          case 8653:
            r48[9] = r106;
            r105 = void 0;
            if (r3) { block = 8690; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r105 = void 0;
            r3 = r5;
            if (r5) { block = 8690; continue; }
            r105 = r76;
            r3 = r5;
          case 8690:
            r48[10] = r105;
            r104 = void 0;
            if (r3) { block = 8727; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r104 = void 0;
            r3 = r5;
            if (r5) { block = 8727; continue; }
            r104 = r76;
            r3 = r5;
          case 8727:
            r48[11] = r104;
            r103 = void 0;
            if (r3) { block = 8764; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r103 = void 0;
            r3 = r5;
            if (r5) { block = 8764; continue; }
            r103 = r76;
            r3 = r5;
          case 8764:
            r48[12] = r103;
            r102 = void 0;
            if (r3) { block = 8801; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r102 = void 0;
            r3 = r5;
            if (r5) { block = 8801; continue; }
            r102 = r76;
            r3 = r5;
          case 8801:
            r48[13] = r102;
            r101 = void 0;
            if (r3) { block = 8838; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r101 = void 0;
            r3 = r5;
            if (r5) { block = 8838; continue; }
            r101 = r76;
            r3 = r5;
          case 8838:
            r48[14] = r101;
            r100 = void 0;
            if (r3) { block = 8875; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r100 = void 0;
            r3 = r5;
            if (r5) { block = 8875; continue; }
            r100 = r76;
            r3 = r5;
          case 8875:
            r48[15] = r100;
            r99 = void 0;
            if (r3) { block = 8912; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r99 = void 0;
            r3 = r5;
            if (r5) { block = 8912; continue; }
            r99 = r76;
            r3 = r5;
          case 8912:
            r48[16] = r99;
            r98 = void 0;
            if (r3) { block = 8949; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r98 = void 0;
            r3 = r5;
            if (r5) { block = 8949; continue; }
            r98 = r76;
            r3 = r5;
          case 8949:
            r48[17] = r98;
            r97 = void 0;
            if (r3) { block = 8986; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r97 = void 0;
            r3 = r5;
            if (r5) { block = 8986; continue; }
            r97 = r76;
            r3 = r5;
          case 8986:
            r48[18] = r97;
            r96 = void 0;
            if (r3) { block = 9023; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r96 = void 0;
            r3 = r5;
            if (r5) { block = 9023; continue; }
            r96 = r76;
            r3 = r5;
          case 9023:
            r48[19] = r96;
            r95 = void 0;
            if (r3) { block = 9060; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r95 = void 0;
            r3 = r5;
            if (r5) { block = 9060; continue; }
            r95 = r76;
            r3 = r5;
          case 9060:
            r48[20] = r95;
            r94 = void 0;
            if (r3) { block = 9097; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r94 = void 0;
            r3 = r5;
            if (r5) { block = 9097; continue; }
            r94 = r76;
            r3 = r5;
          case 9097:
            r48[21] = r94;
            r93 = void 0;
            if (r3) { block = 9134; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r93 = void 0;
            r3 = r5;
            if (r5) { block = 9134; continue; }
            r93 = r76;
            r3 = r5;
          case 9134:
            r48[22] = r93;
            r92 = void 0;
            if (r3) { block = 9171; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r92 = void 0;
            r3 = r5;
            if (r5) { block = 9171; continue; }
            r92 = r76;
            r3 = r5;
          case 9171:
            r48[23] = r92;
            r91 = void 0;
            if (r3) { block = 9208; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r91 = void 0;
            r3 = r5;
            if (r5) { block = 9208; continue; }
            r91 = r76;
            r3 = r5;
          case 9208:
            r48[24] = r91;
            r90 = void 0;
            if (r3) { block = 9245; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r90 = void 0;
            r3 = r5;
            if (r5) { block = 9245; continue; }
            r90 = r76;
            r3 = r5;
          case 9245:
            r48[25] = r90;
            r89 = void 0;
            if (r3) { block = 9282; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r89 = void 0;
            r3 = r5;
            if (r5) { block = 9282; continue; }
            r89 = r76;
            r3 = r5;
          case 9282:
            r48[26] = r89;
            r88 = void 0;
            if (r3) { block = 9319; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r88 = void 0;
            r3 = r5;
            if (r5) { block = 9319; continue; }
            r88 = r76;
            r3 = r5;
          case 9319:
            r48[27] = r88;
            r87 = void 0;
            if (r3) { block = 9356; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r87 = void 0;
            r3 = r5;
            if (r5) { block = 9356; continue; }
            r87 = r76;
            r3 = r5;
          case 9356:
            r48[28] = r87;
            r86 = void 0;
            if (r3) { block = 9393; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r86 = void 0;
            r3 = r5;
            if (r5) { block = 9393; continue; }
            r86 = r76;
            r3 = r5;
          case 9393:
            r48[29] = r86;
            r85 = void 0;
            if (r3) { block = 9430; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r85 = void 0;
            r3 = r5;
            if (r5) { block = 9430; continue; }
            r85 = r76;
            r3 = r5;
          case 9430:
            r48[30] = r85;
            r84 = void 0;
            if (r3) { block = 9467; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r84 = void 0;
            r3 = r5;
            if (r5) { block = 9467; continue; }
            r84 = r76;
            r3 = r5;
          case 9467:
            r48[31] = r84;
            r83 = void 0;
            if (r3) { block = 9504; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r83 = void 0;
            r3 = r5;
            if (r5) { block = 9504; continue; }
            r83 = r76;
            r3 = r5;
          case 9504:
            r48[32] = r83;
            r82 = void 0;
            if (r3) { block = 9541; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r82 = void 0;
            r3 = r5;
            if (r5) { block = 9541; continue; }
            r82 = r76;
            r3 = r5;
          case 9541:
            r48[33] = r82;
            r81 = void 0;
            if (r3) { block = 9578; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r81 = void 0;
            r3 = r5;
            if (r5) { block = 9578; continue; }
            r81 = r76;
            r3 = r5;
          case 9578:
            r48[34] = r81;
            r80 = void 0;
            if (r3) { block = 9615; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r80 = void 0;
            r3 = r5;
            if (r5) { block = 9615; continue; }
            r80 = r76;
            r3 = r5;
          case 9615:
            r48[35] = r80;
            r79 = void 0;
            if (r3) { block = 9652; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r79 = void 0;
            r3 = r5;
            if (r5) { block = 9652; continue; }
            r79 = r76;
            r3 = r5;
          case 9652:
            r48[36] = r79;
            r78 = void 0;
            if (r3) { block = 9689; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r77 = r75;
            r5 = r77 === r4;
            r78 = void 0;
            r3 = r5;
            if (r5) { block = 9689; continue; }
            r78 = r76;
            r3 = r5;
          case 9689:
            r48[37] = r78;
            r77 = void 0;
            if (r3) { block = 9726; continue; }
            r76 = r116;
            step = H.next(r75); if (step) { r76 = step.value; } else { r75 = r76 = void 0; };
            r117 = r75;
            r5 = r117 === r4;
            r77 = void 0;
            r3 = r5;
            if (r5) { block = 9726; continue; }
            r77 = r76;
            r3 = r5;
          case 9726:
            r48[38] = r77;
            r76 = void 0;
            if (r3) { block = 9760; continue; }
            step = H.next(r75); if (step) { r116 = step.value; } else { r75 = r116 = void 0; };
            r117 = r75;
            r5 = r117 === r4;
            r76 = void 0;
            r3 = r5;
            if (r5) { block = 9760; continue; }
            r76 = r116;
            r3 = r5;
          case 9760:
            r48[39] = r76;
            if (r3) { block = 9770; continue; }
            H.close(r75, false);
          case 9770:
            r48 = make31945(r48);
            r75 = [];
            r75[0] = r115;
            r75[1] = r114;
            r75[2] = r113;
            r75[3] = r112;
            r75[4] = r111;
            r75[5] = r110;
            r75[6] = r109;
            r75[7] = r108;
            r75[8] = r107;
            r75[9] = r106;
            r75[10] = r105;
            r75[11] = r104;
            r75[12] = r103;
            r75[13] = r102;
            r75[14] = r101;
            r75[15] = r100;
            r75[16] = r99;
            r75[17] = r98;
            r75[18] = r97;
            r75[19] = r96;
            r75[20] = r95;
            r75[21] = r94;
            r75[22] = r93;
            r75[23] = r92;
            r75[24] = r91;
            r75[25] = r90;
            r75[26] = r89;
            r75[27] = r88;
            r75[28] = r87;
            r75[29] = r86;
            r75[30] = r85;
            r75[31] = r84;
            r75[32] = r83;
            r75[33] = r82;
            r75[34] = r81;
            r75[35] = r80;
            r75[36] = r79;
            r75[37] = r78;
            r75[38] = r77;
            r75[39] = r76;
            r48.__closure = r75;
            r0 = 12289468899927.0;
            r48.__workletHash = r0;
            r48.__initData = r74;
            r52 = Reflect.apply(r52, r55, [r48]);
            r48 = r52.onFinalize;
            r74 = r40[54];
            r55 = [];
            r55[0] = r74;
            r74 = r29.runOnJS;
            r55[1] = r74;
            r55[2] = r67;
            r55[3] = r73;
            r55[4] = r72;
            r55[5] = r70;
            r55[6] = r69;
            r55[7] = r34;
            r69 = r29.withSpring;
            r55[8] = r69;
            r55[9] = r51;
            r55[10] = r46;
            r69 = r17[26];
            r69 = Reflect.apply(r18, r4, [r69]);
            r69 = r69.SPRING;
            r55[11] = r69;
            r55[12] = r68;
            r55[13] = r39;
            r55[14] = r6;
            r55[15] = r27;
            r55[16] = r47;
            r47 = H.scope(null);
            r47[0] = r4;
            r47[1] = r4;
            r47[2] = r4;
            r47[3] = r4;
            r47[4] = r4;
            r47[5] = r4;
            r47[6] = r4;
            r47[7] = r4;
            r47[8] = r4;
            r47[9] = r4;
            r47[10] = r4;
            r47[11] = r4;
            r47[12] = r4;
            r47[13] = r4;
            r47[14] = r4;
            r47[15] = r4;
            r86 = r55;
            r68 = H.begin(r86);
            r55 = r86;
            step = H.next(r68); if (step) { r69 = step.value; } else { r68 = r69 = void 0; };
            r55 = r68;
            r3 = r55 === r4;
            r55 = void 0;
            if (r3) { block = 10179; continue; }
            r55 = r69;
          case 10179:
            r85 = void 0;
            if (r3) { block = 10212; continue; }
            r69 = r86;
            step = H.next(r68); if (step) { r69 = step.value; } else { r68 = r69 = void 0; };
            r70 = r68;
            r5 = r70 === r4;
            r85 = void 0;
            r3 = r5;
            if (r5) { block = 10212; continue; }
            r85 = r69;
            r3 = r5;
          case 10212:
            r47[0] = r85;
            r84 = void 0;
            if (r3) { block = 10249; continue; }
            r69 = r86;
            step = H.next(r68); if (step) { r69 = step.value; } else { r68 = r69 = void 0; };
            r70 = r68;
            r5 = r70 === r4;
            r84 = void 0;
            r3 = r5;
            if (r5) { block = 10249; continue; }
            r84 = r69;
            r3 = r5;
          case 10249:
            r47[1] = r84;
            r83 = void 0;
            if (r3) { block = 10286; continue; }
            r69 = r86;
            step = H.next(r68); if (step) { r69 = step.value; } else { r68 = r69 = void 0; };
            r70 = r68;
            r5 = r70 === r4;
            r83 = void 0;
            r3 = r5;
            if (r5) { block = 10286; continue; }
            r83 = r69;
            r3 = r5;
          case 10286:
            r47[2] = r83;
            r82 = void 0;
            if (r3) { block = 10323; continue; }
            r69 = r86;
            step = H.next(r68); if (step) { r69 = step.value; } else { r68 = r69 = void 0; };
            r70 = r68;
            r5 = r70 === r4;
            r82 = void 0;
            r3 = r5;
            if (r5) { block = 10323; continue; }
            r82 = r69;
            r3 = r5;
          case 10323:
            r47[3] = r82;
            r81 = void 0;
            if (r3) { block = 10360; continue; }
            r69 = r86;
            step = H.next(r68); if (step) { r69 = step.value; } else { r68 = r69 = void 0; };
            r70 = r68;
            r5 = r70 === r4;
            r81 = void 0;
            r3 = r5;
            if (r5) { block = 10360; continue; }
            r81 = r69;
            r3 = r5;
          case 10360:
            r47[4] = r81;
            r80 = void 0;
            if (r3) { block = 10397; continue; }
            r69 = r86;
            step = H.next(r68); if (step) { r69 = step.value; } else { r68 = r69 = void 0; };
            r70 = r68;
            r5 = r70 === r4;
            r80 = void 0;
            r3 = r5;
            if (r5) { block = 10397; continue; }
            r80 = r69;
            r3 = r5;
          case 10397:
            r47[5] = r80;
            r79 = void 0;
            if (r3) { block = 10434; continue; }
            r69 = r86;
            step = H.next(r68); if (step) { r69 = step.value; } else { r68 = r69 = void 0; };
            r70 = r68;
            r5 = r70 === r4;
            r79 = void 0;
            r3 = r5;
            if (r5) { block = 10434; continue; }
            r79 = r69;
            r3 = r5;
          case 10434:
            r47[6] = r79;
            r78 = void 0;
            if (r3) { block = 10471; continue; }
            r69 = r86;
            step = H.next(r68); if (step) { r69 = step.value; } else { r68 = r69 = void 0; };
            r70 = r68;
            r5 = r70 === r4;
            r78 = void 0;
            r3 = r5;
            if (r5) { block = 10471; continue; }
            r78 = r69;
            r3 = r5;
          case 10471:
            r47[7] = r78;
            r77 = void 0;
            if (r3) { block = 10508; continue; }
            r69 = r86;
            step = H.next(r68); if (step) { r69 = step.value; } else { r68 = r69 = void 0; };
            r70 = r68;
            r5 = r70 === r4;
            r77 = void 0;
            r3 = r5;
            if (r5) { block = 10508; continue; }
            r77 = r69;
            r3 = r5;
          case 10508:
            r47[8] = r77;
            r76 = void 0;
            if (r3) { block = 10545; continue; }
            r69 = r86;
            step = H.next(r68); if (step) { r69 = step.value; } else { r68 = r69 = void 0; };
            r70 = r68;
            r5 = r70 === r4;
            r76 = void 0;
            r3 = r5;
            if (r5) { block = 10545; continue; }
            r76 = r69;
            r3 = r5;
          case 10545:
            r47[9] = r76;
            r75 = void 0;
            if (r3) { block = 10582; continue; }
            r69 = r86;
            step = H.next(r68); if (step) { r69 = step.value; } else { r68 = r69 = void 0; };
            r70 = r68;
            r5 = r70 === r4;
            r75 = void 0;
            r3 = r5;
            if (r5) { block = 10582; continue; }
            r75 = r69;
            r3 = r5;
          case 10582:
            r47[10] = r75;
            r74 = void 0;
            if (r3) { block = 10619; continue; }
            r69 = r86;
            step = H.next(r68); if (step) { r69 = step.value; } else { r68 = r69 = void 0; };
            r70 = r68;
            r5 = r70 === r4;
            r74 = void 0;
            r3 = r5;
            if (r5) { block = 10619; continue; }
            r74 = r69;
            r3 = r5;
          case 10619:
            r47[11] = r74;
            r73 = void 0;
            if (r3) { block = 10656; continue; }
            r69 = r86;
            step = H.next(r68); if (step) { r69 = step.value; } else { r68 = r69 = void 0; };
            r70 = r68;
            r5 = r70 === r4;
            r73 = void 0;
            r3 = r5;
            if (r5) { block = 10656; continue; }
            r73 = r69;
            r3 = r5;
          case 10656:
            r47[12] = r73;
            r72 = void 0;
            if (r3) { block = 10693; continue; }
            r69 = r86;
            step = H.next(r68); if (step) { r69 = step.value; } else { r68 = r69 = void 0; };
            r70 = r68;
            r5 = r70 === r4;
            r72 = void 0;
            r3 = r5;
            if (r5) { block = 10693; continue; }
            r72 = r69;
            r3 = r5;
          case 10693:
            r47[13] = r72;
            r70 = void 0;
            if (r3) { block = 10730; continue; }
            r69 = r86;
            step = H.next(r68); if (step) { r69 = step.value; } else { r68 = r69 = void 0; };
            r87 = r68;
            r5 = r87 === r4;
            r70 = void 0;
            r3 = r5;
            if (r5) { block = 10730; continue; }
            r70 = r69;
            r3 = r5;
          case 10730:
            r47[14] = r70;
            r69 = void 0;
            if (r3) { block = 10764; continue; }
            step = H.next(r68); if (step) { r86 = step.value; } else { r68 = r86 = void 0; };
            r87 = r68;
            r5 = r87 === r4;
            r69 = void 0;
            r3 = r5;
            if (r5) { block = 10764; continue; }
            r69 = r86;
            r3 = r5;
          case 10764:
            r47[15] = r69;
            if (r3) { block = 10774; continue; }
            H.close(r68, false);
          case 10774:
            r47 = make31946(r47);
            r68 = [];
            r68[0] = r85;
            r68[1] = r84;
            r68[2] = r83;
            r68[3] = r82;
            r68[4] = r81;
            r68[5] = r80;
            r68[6] = r79;
            r68[7] = r78;
            r68[8] = r77;
            r68[9] = r76;
            r68[10] = r75;
            r68[11] = r74;
            r68[12] = r73;
            r68[13] = r72;
            r68[14] = r70;
            r68[15] = r69;
            r47.__closure = r68;
            r0 = 15176334853423.0;
            r47.__workletHash = r0;
            r47.__initData = r55;
            r48 = Reflect.apply(r48, r52, [r47]);
            r47 = r17[25];
            r47 = Reflect.apply(r18, r4, [r47]);
            r52 = r47.Gesture;
            r47 = r52.Tap;
            r52 = Reflect.apply(r47, r52, []);
            r47 = r52.numberOfTaps;
            r0 = 2;
            r52 = Reflect.apply(r47, r52, [r0]);
            r47 = r52.maxDelay;
            r3 = r40[31];
            r52 = Reflect.apply(r47, r52, [r3]);
            r47 = r52.maxDistance;
            r3 = r40[30];
            r52 = Reflect.apply(r47, r52, [r3]);
            r47 = r52.requireExternalGestureToFail;
            r52 = Reflect.apply(r47, r52, [r48]);
            r47 = r52.onEnd;
            r68 = r40[55];
            r55 = [];
            r55[0] = r68;
            r68 = r29.runOnJS;
            r55[1] = r68;
            r55[2] = r67;
            r55[3] = r65;
            r3 = r40[32];
            r55[4] = r3;
            r55[5] = r63;
            r55[6] = r39;
            r55[7] = r6;
            r63 = r29.withSpring;
            r55[8] = r63;
            r63 = r17[26];
            r63 = Reflect.apply(r18, r4, [r63]);
            r63 = r63.SPRING;
            r55[9] = r63;
            r55[10] = r42;
            r55[11] = r27;
            r55[12] = r61;
            r3 = r40[12];
            r55[13] = r3;
            r55[14] = r46;
            r55[15] = r43;
            r55[16] = r45;
            r55[17] = r30;
            r43 = H.scope(null);
            r43[0] = r4;
            r43[1] = r4;
            r43[2] = r4;
            r43[3] = r4;
            r43[4] = r4;
            r43[5] = r4;
            r43[6] = r4;
            r43[7] = r4;
            r43[8] = r4;
            r43[9] = r4;
            r43[10] = r4;
            r43[11] = r4;
            r43[12] = r4;
            r43[13] = r4;
            r43[14] = r4;
            r43[15] = r4;
            r43[16] = r4;
            r83 = r55;
            r61 = H.begin(r83);
            r55 = r83;
            step = H.next(r61); if (step) { r63 = step.value; } else { r61 = r63 = void 0; };
            r55 = r61;
            r3 = r55 === r4;
            r55 = void 0;
            if (r3) { block = 11183; continue; }
            r55 = r63;
          case 11183:
            r82 = void 0;
            if (r3) { block = 11216; continue; }
            r63 = r83;
            step = H.next(r61); if (step) { r63 = step.value; } else { r61 = r63 = void 0; };
            r65 = r61;
            r5 = r65 === r4;
            r82 = void 0;
            r3 = r5;
            if (r5) { block = 11216; continue; }
            r82 = r63;
            r3 = r5;
          case 11216:
            r43[0] = r82;
            r81 = void 0;
            if (r3) { block = 11253; continue; }
            r63 = r83;
            step = H.next(r61); if (step) { r63 = step.value; } else { r61 = r63 = void 0; };
            r65 = r61;
            r5 = r65 === r4;
            r81 = void 0;
            r3 = r5;
            if (r5) { block = 11253; continue; }
            r81 = r63;
            r3 = r5;
          case 11253:
            r43[1] = r81;
            r80 = void 0;
            if (r3) { block = 11290; continue; }
            r63 = r83;
            step = H.next(r61); if (step) { r63 = step.value; } else { r61 = r63 = void 0; };
            r65 = r61;
            r5 = r65 === r4;
            r80 = void 0;
            r3 = r5;
            if (r5) { block = 11290; continue; }
            r80 = r63;
            r3 = r5;
          case 11290:
            r43[2] = r80;
            r79 = void 0;
            if (r3) { block = 11327; continue; }
            r63 = r83;
            step = H.next(r61); if (step) { r63 = step.value; } else { r61 = r63 = void 0; };
            r65 = r61;
            r5 = r65 === r4;
            r79 = void 0;
            r3 = r5;
            if (r5) { block = 11327; continue; }
            r79 = r63;
            r3 = r5;
          case 11327:
            r43[3] = r79;
            r78 = void 0;
            if (r3) { block = 11364; continue; }
            r63 = r83;
            step = H.next(r61); if (step) { r63 = step.value; } else { r61 = r63 = void 0; };
            r65 = r61;
            r5 = r65 === r4;
            r78 = void 0;
            r3 = r5;
            if (r5) { block = 11364; continue; }
            r78 = r63;
            r3 = r5;
          case 11364:
            r43[4] = r78;
            r77 = void 0;
            if (r3) { block = 11401; continue; }
            r63 = r83;
            step = H.next(r61); if (step) { r63 = step.value; } else { r61 = r63 = void 0; };
            r65 = r61;
            r5 = r65 === r4;
            r77 = void 0;
            r3 = r5;
            if (r5) { block = 11401; continue; }
            r77 = r63;
            r3 = r5;
          case 11401:
            r43[5] = r77;
            r76 = void 0;
            if (r3) { block = 11438; continue; }
            r63 = r83;
            step = H.next(r61); if (step) { r63 = step.value; } else { r61 = r63 = void 0; };
            r65 = r61;
            r5 = r65 === r4;
            r76 = void 0;
            r3 = r5;
            if (r5) { block = 11438; continue; }
            r76 = r63;
            r3 = r5;
          case 11438:
            r43[6] = r76;
            r75 = void 0;
            if (r3) { block = 11475; continue; }
            r63 = r83;
            step = H.next(r61); if (step) { r63 = step.value; } else { r61 = r63 = void 0; };
            r65 = r61;
            r5 = r65 === r4;
            r75 = void 0;
            r3 = r5;
            if (r5) { block = 11475; continue; }
            r75 = r63;
            r3 = r5;
          case 11475:
            r43[7] = r75;
            r74 = void 0;
            if (r3) { block = 11512; continue; }
            r63 = r83;
            step = H.next(r61); if (step) { r63 = step.value; } else { r61 = r63 = void 0; };
            r65 = r61;
            r5 = r65 === r4;
            r74 = void 0;
            r3 = r5;
            if (r5) { block = 11512; continue; }
            r74 = r63;
            r3 = r5;
          case 11512:
            r43[8] = r74;
            r73 = void 0;
            if (r3) { block = 11549; continue; }
            r63 = r83;
            step = H.next(r61); if (step) { r63 = step.value; } else { r61 = r63 = void 0; };
            r65 = r61;
            r5 = r65 === r4;
            r73 = void 0;
            r3 = r5;
            if (r5) { block = 11549; continue; }
            r73 = r63;
            r3 = r5;
          case 11549:
            r43[9] = r73;
            r72 = void 0;
            if (r3) { block = 11586; continue; }
            r63 = r83;
            step = H.next(r61); if (step) { r63 = step.value; } else { r61 = r63 = void 0; };
            r65 = r61;
            r5 = r65 === r4;
            r72 = void 0;
            r3 = r5;
            if (r5) { block = 11586; continue; }
            r72 = r63;
            r3 = r5;
          case 11586:
            r43[10] = r72;
            r70 = void 0;
            if (r3) { block = 11623; continue; }
            r63 = r83;
            step = H.next(r61); if (step) { r63 = step.value; } else { r61 = r63 = void 0; };
            r65 = r61;
            r5 = r65 === r4;
            r70 = void 0;
            r3 = r5;
            if (r5) { block = 11623; continue; }
            r70 = r63;
            r3 = r5;
          case 11623:
            r43[11] = r70;
            r69 = void 0;
            if (r3) { block = 11660; continue; }
            r63 = r83;
            step = H.next(r61); if (step) { r63 = step.value; } else { r61 = r63 = void 0; };
            r65 = r61;
            r5 = r65 === r4;
            r69 = void 0;
            r3 = r5;
            if (r5) { block = 11660; continue; }
            r69 = r63;
            r3 = r5;
          case 11660:
            r43[12] = r69;
            r68 = void 0;
            if (r3) { block = 11697; continue; }
            r63 = r83;
            step = H.next(r61); if (step) { r63 = step.value; } else { r61 = r63 = void 0; };
            r65 = r61;
            r5 = r65 === r4;
            r68 = void 0;
            r3 = r5;
            if (r5) { block = 11697; continue; }
            r68 = r63;
            r3 = r5;
          case 11697:
            r43[13] = r68;
            r67 = void 0;
            if (r3) { block = 11734; continue; }
            r63 = r83;
            step = H.next(r61); if (step) { r63 = step.value; } else { r61 = r63 = void 0; };
            r65 = r61;
            r5 = r65 === r4;
            r67 = void 0;
            r3 = r5;
            if (r5) { block = 11734; continue; }
            r67 = r63;
            r3 = r5;
          case 11734:
            r43[14] = r67;
            r65 = void 0;
            if (r3) { block = 11771; continue; }
            r63 = r83;
            step = H.next(r61); if (step) { r63 = step.value; } else { r61 = r63 = void 0; };
            r84 = r61;
            r5 = r84 === r4;
            r65 = void 0;
            r3 = r5;
            if (r5) { block = 11771; continue; }
            r65 = r63;
            r3 = r5;
          case 11771:
            r43[15] = r65;
            r63 = void 0;
            if (r3) { block = 11805; continue; }
            step = H.next(r61); if (step) { r83 = step.value; } else { r61 = r83 = void 0; };
            r84 = r61;
            r5 = r84 === r4;
            r63 = void 0;
            r3 = r5;
            if (r5) { block = 11805; continue; }
            r63 = r83;
            r3 = r5;
          case 11805:
            r43[16] = r63;
            if (r3) { block = 11815; continue; }
            H.close(r61, false);
          case 11815:
            r43 = make31947(r43);
            r61 = [];
            r61[0] = r82;
            r61[1] = r81;
            r61[2] = r80;
            r61[3] = r79;
            r61[4] = r78;
            r61[5] = r77;
            r61[6] = r76;
            r61[7] = r75;
            r61[8] = r74;
            r61[9] = r73;
            r61[10] = r72;
            r61[11] = r70;
            r61[12] = r69;
            r61[13] = r68;
            r61[14] = r67;
            r61[15] = r65;
            r61[16] = r63;
            r43.__closure = r61;
            r0 = 9899992598828.0;
            r43.__workletHash = r0;
            r43.__initData = r55;
            r55 = Reflect.apply(r47, r52, [r43]);
            r43 = r17[25];
            r43 = Reflect.apply(r18, r4, [r43]);
            r47 = r43.Gesture;
            r43 = r47.Tap;
            r47 = Reflect.apply(r43, r47, []);
            r43 = r47.numberOfTaps;
            r47 = Reflect.apply(r43, r47, [r2]);
            r43 = r47.requireExternalGestureToFail;
            r52 = Reflect.apply(r43, r47, [r55, r48]);
            r47 = r52.onEnd;
            r43 = r40[56];
            r63 = [];
            r63[0] = r43;
            r61 = r63;
            r43 = H.begin(r61);
            step = H.next(r43); if (step) { r63 = step.value; } else { r43 = r63 = void 0; };
            r61 = r43;
            r3 = r61 === r4;
            r61 = void 0;
            if (r3) { block = 12016; continue; }
            r61 = r63;
          case 12016:
            if (r3) { block = 12022; continue; }
            H.close(r43, false);
          case 12022:
            r43 = make31948(r4);
            r0 = 7406284642183.0;
            r43.__workletHash = r0;
            r43.__initData = r61;
            r52 = Reflect.apply(r47, r52, [r43]);
            r47 = r41.useCallback;
            r43 = [];
            r41 = make23043(r38);
            r41 = Reflect.apply(r47, r4, [r41, r43]);
            r43 = r17[25];
            r43 = Reflect.apply(r18, r4, [r43]);
            r47 = r43.Gesture;
            r43 = r47.LongPress;
            r47 = Reflect.apply(r43, r47, []);
            r43 = r47.minDuration;
            r3 = r40[35];
            r47 = Reflect.apply(r43, r47, [r3]);
            r43 = r47.maxDistance;
            r3 = r40[36];
            r47 = Reflect.apply(r43, r47, [r3]);
            r43 = r47.onStart;
            r63 = r40[57];
            r61 = [];
            r61[0] = r63;
            r63 = r29.runOnJS;
            r61[1] = r63;
            r61[2] = r41;
            r41 = H.scope(null);
            r41[0] = r4;
            r41[1] = r4;
            r68 = r61;
            r63 = H.begin(r68);
            r61 = r68;
            step = H.next(r63); if (step) { r65 = step.value; } else { r63 = r65 = void 0; };
            r61 = r63;
            r3 = r61 === r4;
            r61 = void 0;
            if (r3) { block = 12203; continue; }
            r61 = r65;
          case 12203:
            r67 = void 0;
            if (r3) { block = 12236; continue; }
            r65 = r68;
            step = H.next(r63); if (step) { r65 = step.value; } else { r63 = r65 = void 0; };
            r69 = r63;
            r5 = r69 === r4;
            r67 = void 0;
            r3 = r5;
            if (r5) { block = 12236; continue; }
            r67 = r65;
            r3 = r5;
          case 12236:
            r41[0] = r67;
            r65 = void 0;
            if (r3) { block = 12270; continue; }
            step = H.next(r63); if (step) { r68 = step.value; } else { r63 = r68 = void 0; };
            r69 = r63;
            r5 = r69 === r4;
            r65 = void 0;
            r3 = r5;
            if (r5) { block = 12270; continue; }
            r65 = r68;
            r3 = r5;
          case 12270:
            r41[1] = r65;
            if (r3) { block = 12280; continue; }
            H.close(r63, false);
          case 12280:
            r41 = make31949(r41);
            r63 = [];
            r63[0] = r67;
            r63[1] = r65;
            r41.__closure = r63;
            r0 = 10808324211323.0;
            r41.__workletHash = r0;
            r41.__initData = r61;
            r47 = Reflect.apply(r43, r47, [r41]);
            r41 = r17[25];
            r41 = Reflect.apply(r18, r4, [r41]);
            r43 = r41.Gesture;
            r41 = r43.Exclusive;
            r47 = Reflect.apply(r41, r43, [r47, r55, r52]);
            r41 = r17[25];
            r41 = Reflect.apply(r18, r4, [r41]);
            r43 = r41.Gesture;
            r41 = r43.Simultaneous;
            r49 = Reflect.apply(r41, r43, [r49, r48, r47]);
            r41 = r29.useAnimatedStyle;
            r47 = r40[58];
            r43 = [];
            r43[0] = r47;
            r43[1] = r34;
            r43[2] = r27;
            r34 = H.scope(null);
            r34[0] = r4;
            r34[1] = r4;
            r55 = r43;
            r47 = H.begin(r55);
            r43 = r55;
            step = H.next(r47); if (step) { r48 = step.value; } else { r47 = r48 = void 0; };
            r43 = r47;
            r3 = r43 === r4;
            r43 = void 0;
            if (r3) { block = 12454; continue; }
            r43 = r48;
          case 12454:
            r52 = void 0;
            if (r3) { block = 12487; continue; }
            r48 = r55;
            step = H.next(r47); if (step) { r48 = step.value; } else { r47 = r48 = void 0; };
            r61 = r47;
            r5 = r61 === r4;
            r52 = void 0;
            r3 = r5;
            if (r5) { block = 12487; continue; }
            r52 = r48;
            r3 = r5;
          case 12487:
            r34[0] = r52;
            r48 = void 0;
            if (r3) { block = 12521; continue; }
            step = H.next(r47); if (step) { r55 = step.value; } else { r47 = r55 = void 0; };
            r61 = r47;
            r5 = r61 === r4;
            r48 = void 0;
            r3 = r5;
            if (r5) { block = 12521; continue; }
            r48 = r55;
            r3 = r5;
          case 12521:
            r34[1] = r48;
            if (r3) { block = 12531; continue; }
            H.close(r47, false);
          case 12531:
            r34 = make31950(r34);
            r47 = [];
            r47[0] = r52;
            r47[1] = r48;
            r34.__closure = r47;
            r0 = 16328472069355.0;
            r34.__workletHash = r0;
            r34.__initData = r43;
            r67 = Reflect.apply(r41, r4, [r34]);
            r34 = r29.useAnimatedStyle;
            r43 = r40[59];
            r41 = [];
            r41[0] = r43;
            r41[1] = r39;
            r41[2] = r6;
            r41[3] = r42;
            r41[4] = r30;
            r41[5] = r22;
            r30 = H.scope(null);
            r30[0] = r4;
            r30[1] = r4;
            r30[2] = r4;
            r30[3] = r4;
            r30[4] = r4;
            r61 = r41;
            r42 = H.begin(r61);
            r41 = r61;
            step = H.next(r42); if (step) { r43 = step.value; } else { r42 = r43 = void 0; };
            r41 = r42;
            r3 = r41 === r4;
            r41 = void 0;
            if (r3) { block = 12673; continue; }
            r41 = r43;
          case 12673:
            r55 = void 0;
            if (r3) { block = 12706; continue; }
            r43 = r61;
            step = H.next(r42); if (step) { r43 = step.value; } else { r42 = r43 = void 0; };
            r47 = r42;
            r5 = r47 === r4;
            r55 = void 0;
            r3 = r5;
            if (r5) { block = 12706; continue; }
            r55 = r43;
            r3 = r5;
          case 12706:
            r30[0] = r55;
            r52 = void 0;
            if (r3) { block = 12743; continue; }
            r43 = r61;
            step = H.next(r42); if (step) { r43 = step.value; } else { r42 = r43 = void 0; };
            r47 = r42;
            r5 = r47 === r4;
            r52 = void 0;
            r3 = r5;
            if (r5) { block = 12743; continue; }
            r52 = r43;
            r3 = r5;
          case 12743:
            r30[1] = r52;
            r48 = void 0;
            if (r3) { block = 12780; continue; }
            r43 = r61;
            step = H.next(r42); if (step) { r43 = step.value; } else { r42 = r43 = void 0; };
            r47 = r42;
            r5 = r47 === r4;
            r48 = void 0;
            r3 = r5;
            if (r5) { block = 12780; continue; }
            r48 = r43;
            r3 = r5;
          case 12780:
            r30[2] = r48;
            r47 = void 0;
            if (r3) { block = 12817; continue; }
            r43 = r61;
            step = H.next(r42); if (step) { r43 = step.value; } else { r42 = r43 = void 0; };
            r63 = r42;
            r5 = r63 === r4;
            r47 = void 0;
            r3 = r5;
            if (r5) { block = 12817; continue; }
            r47 = r43;
            r3 = r5;
          case 12817:
            r30[3] = r47;
            r43 = void 0;
            if (r3) { block = 12851; continue; }
            step = H.next(r42); if (step) { r61 = step.value; } else { r42 = r61 = void 0; };
            r63 = r42;
            r5 = r63 === r4;
            r43 = void 0;
            r3 = r5;
            if (r5) { block = 12851; continue; }
            r43 = r61;
            r3 = r5;
          case 12851:
            r30[4] = r43;
            if (r3) { block = 12861; continue; }
            H.close(r42, false);
          case 12861:
            r30 = make31951(r30);
            r42 = [];
            r42[0] = r55;
            r42[1] = r52;
            r42[2] = r48;
            r42[3] = r47;
            r42[4] = r43;
            r30.__closure = r42;
            r0 = 2058373173102.0;
            r30.__workletHash = r0;
            r30.__initData = r41;
            r30 = Reflect.apply(r34, r4, [r30]);
            r38[94] = r30;
            r30 = r29.useAnimatedStyle;
            r41 = r40[60];
            r34 = [];
            r34[0] = r41;
            r34[1] = r39;
            r34[2] = r6;
            r34[3] = r36;
            r36 = r29.interpolate;
            r34[4] = r36;
            r34[5] = r27;
            r34[6] = r45;
            r6 = r40[19];
            r34[7] = r6;
            r27 = r29.Extrapolation;
            r34[8] = r27;
            r27 = H.scope(null);
            r27[0] = r4;
            r27[1] = r4;
            r27[2] = r4;
            r27[3] = r4;
            r27[4] = r4;
            r27[5] = r4;
            r27[6] = r4;
            r27[7] = r4;
            r61 = r34;
            r36 = H.begin(r61);
            r34 = r61;
            step = H.next(r36); if (step) { r39 = step.value; } else { r36 = r39 = void 0; };
            r34 = r36;
            r6 = r34 === r4;
            r34 = void 0;
            if (r6) { block = 13059; continue; }
            r34 = r39;
          case 13059:
            r55 = void 0;
            if (r6) { block = 13092; continue; }
            r39 = r61;
            step = H.next(r36); if (step) { r39 = step.value; } else { r36 = r39 = void 0; };
            r41 = r36;
            r3 = r41 === r4;
            r55 = void 0;
            r6 = r3;
            if (r3) { block = 13092; continue; }
            r55 = r39;
            r6 = r3;
          case 13092:
            r27[0] = r55;
            r52 = void 0;
            if (r6) { block = 13129; continue; }
            r39 = r61;
            step = H.next(r36); if (step) { r39 = step.value; } else { r36 = r39 = void 0; };
            r41 = r36;
            r3 = r41 === r4;
            r52 = void 0;
            r6 = r3;
            if (r3) { block = 13129; continue; }
            r52 = r39;
            r6 = r3;
          case 13129:
            r27[1] = r52;
            r48 = void 0;
            if (r6) { block = 13166; continue; }
            r39 = r61;
            step = H.next(r36); if (step) { r39 = step.value; } else { r36 = r39 = void 0; };
            r41 = r36;
            r3 = r41 === r4;
            r48 = void 0;
            r6 = r3;
            if (r3) { block = 13166; continue; }
            r48 = r39;
            r6 = r3;
          case 13166:
            r27[2] = r48;
            r47 = void 0;
            if (r6) { block = 13203; continue; }
            r39 = r61;
            step = H.next(r36); if (step) { r39 = step.value; } else { r36 = r39 = void 0; };
            r41 = r36;
            r3 = r41 === r4;
            r47 = void 0;
            r6 = r3;
            if (r3) { block = 13203; continue; }
            r47 = r39;
            r6 = r3;
          case 13203:
            r27[3] = r47;
            r43 = void 0;
            if (r6) { block = 13240; continue; }
            r39 = r61;
            step = H.next(r36); if (step) { r39 = step.value; } else { r36 = r39 = void 0; };
            r41 = r36;
            r3 = r41 === r4;
            r43 = void 0;
            r6 = r3;
            if (r3) { block = 13240; continue; }
            r43 = r39;
            r6 = r3;
          case 13240:
            r27[4] = r43;
            r42 = void 0;
            if (r6) { block = 13277; continue; }
            r39 = r61;
            step = H.next(r36); if (step) { r39 = step.value; } else { r36 = r39 = void 0; };
            r41 = r36;
            r3 = r41 === r4;
            r42 = void 0;
            r6 = r3;
            if (r3) { block = 13277; continue; }
            r42 = r39;
            r6 = r3;
          case 13277:
            r27[5] = r42;
            r41 = void 0;
            if (r6) { block = 13314; continue; }
            r39 = r61;
            step = H.next(r36); if (step) { r39 = step.value; } else { r36 = r39 = void 0; };
            r63 = r36;
            r3 = r63 === r4;
            r41 = void 0;
            r6 = r3;
            if (r3) { block = 13314; continue; }
            r41 = r39;
            r6 = r3;
          case 13314:
            r27[6] = r41;
            r39 = void 0;
            if (r6) { block = 13348; continue; }
            step = H.next(r36); if (step) { r61 = step.value; } else { r36 = r61 = void 0; };
            r63 = r36;
            r3 = r63 === r4;
            r39 = void 0;
            r6 = r3;
            if (r3) { block = 13348; continue; }
            r39 = r61;
            r6 = r3;
          case 13348:
            r27[7] = r39;
            if (r6) { block = 13358; continue; }
            H.close(r36, false);
          case 13358:
            r27 = make31952(r27);
            r36 = [];
            r36[0] = r55;
            r36[1] = r52;
            r36[2] = r48;
            r36[3] = r47;
            r36[4] = r43;
            r36[5] = r42;
            r36[6] = r41;
            r36[7] = r39;
            r27.__closure = r36;
            r0 = 16329584292080.0;
            r27.__workletHash = r0;
            r27.__initData = r34;
            r27 = Reflect.apply(r30, r4, [r27]);
            r30 = r29.useAnimatedStyle;
            r36 = r40[61];
            r34 = [];
            r34[0] = r36;
            r34[1] = r26;
            r26 = H.scope(null);
            r26[0] = r4;
            r41 = r34;
            r36 = H.begin(r41);
            r34 = r41;
            step = H.next(r36); if (step) { r39 = step.value; } else { r36 = r39 = void 0; };
            r34 = r36;
            r6 = r34 === r4;
            r34 = void 0;
            if (r6) { block = 13492; continue; }
            r34 = r39;
          case 13492:
            r39 = void 0;
            if (r6) { block = 13522; continue; }
            step = H.next(r36); if (step) { r41 = step.value; } else { r36 = r41 = void 0; };
            r42 = r36;
            r3 = r42 === r4;
            r39 = void 0;
            r6 = r3;
            if (r3) { block = 13522; continue; }
            r39 = r41;
            r6 = r3;
          case 13522:
            r26[0] = r39;
            if (r6) { block = 13532; continue; }
            H.close(r36, false);
          case 13532:
            r26 = make31953(r26);
            r36 = [];
            r36[0] = r39;
            r26.__closure = r36;
            r0 = 17414122013428.0;
            r26.__workletHash = r0;
            r26.__initData = r34;
            r39 = Reflect.apply(r30, r4, [r26]);
            r26 = r29.useAnimatedStyle;
            r34 = r40[62];
            r30 = [];
            r30[0] = r34;
            r30[1] = r33;
            r30[2] = r32;
            r30[3] = r23;
            r30[4] = r28;
            r30[5] = r31;
            r23 = H.scope(null);
            r23[0] = r4;
            r23[1] = r4;
            r23[2] = r4;
            r23[3] = r4;
            r23[4] = r4;
            r43 = r30;
            r32 = H.begin(r43);
            r30 = r43;
            step = H.next(r32); if (step) { r33 = step.value; } else { r32 = r33 = void 0; };
            r30 = r32;
            r6 = r30 === r4;
            r30 = void 0;
            if (r6) { block = 13670; continue; }
            r30 = r33;
          case 13670:
            r42 = void 0;
            if (r6) { block = 13703; continue; }
            r33 = r43;
            step = H.next(r32); if (step) { r33 = step.value; } else { r32 = r33 = void 0; };
            r34 = r32;
            r3 = r34 === r4;
            r42 = void 0;
            r6 = r3;
            if (r3) { block = 13703; continue; }
            r42 = r33;
            r6 = r3;
          case 13703:
            r23[0] = r42;
            r41 = void 0;
            if (r6) { block = 13740; continue; }
            r33 = r43;
            step = H.next(r32); if (step) { r33 = step.value; } else { r32 = r33 = void 0; };
            r34 = r32;
            r3 = r34 === r4;
            r41 = void 0;
            r6 = r3;
            if (r3) { block = 13740; continue; }
            r41 = r33;
            r6 = r3;
          case 13740:
            r23[1] = r41;
            r36 = void 0;
            if (r6) { block = 13777; continue; }
            r33 = r43;
            step = H.next(r32); if (step) { r33 = step.value; } else { r32 = r33 = void 0; };
            r34 = r32;
            r3 = r34 === r4;
            r36 = void 0;
            r6 = r3;
            if (r3) { block = 13777; continue; }
            r36 = r33;
            r6 = r3;
          case 13777:
            r23[2] = r36;
            r34 = void 0;
            if (r6) { block = 13814; continue; }
            r33 = r43;
            step = H.next(r32); if (step) { r33 = step.value; } else { r32 = r33 = void 0; };
            r47 = r32;
            r3 = r47 === r4;
            r34 = void 0;
            r6 = r3;
            if (r3) { block = 13814; continue; }
            r34 = r33;
            r6 = r3;
          case 13814:
            r23[3] = r34;
            r33 = void 0;
            if (r6) { block = 13848; continue; }
            step = H.next(r32); if (step) { r43 = step.value; } else { r32 = r43 = void 0; };
            r47 = r32;
            r3 = r47 === r4;
            r33 = void 0;
            r6 = r3;
            if (r3) { block = 13848; continue; }
            r33 = r43;
            r6 = r3;
          case 13848:
            r23[4] = r33;
            if (r6) { block = 13858; continue; }
            H.close(r32, false);
          case 13858:
            r23 = make31954(r23);
            r32 = [];
            r32[0] = r42;
            r32[1] = r41;
            r32[2] = r36;
            r32[3] = r34;
            r32[4] = r33;
            r23.__closure = r32;
            r0 = 3519779032252.0;
            r23.__workletHash = r0;
            r23.__initData = r30;
            r30 = Reflect.apply(r26, r4, [r23]);
            r23 = r29.useAnimatedStyle;
            r32 = r40[63];
            r26 = [];
            r26[0] = r32;
            r26[1] = r31;
            r26[2] = r28;
            r26[3] = r46;
            r26[4] = r45;
            r26[5] = r22;
            r22 = H.scope(null);
            r22[0] = r4;
            r22[1] = r4;
            r22[2] = r4;
            r22[3] = r4;
            r22[4] = r4;
            r41 = r26;
            r28 = H.begin(r41);
            r26 = r41;
            step = H.next(r28); if (step) { r31 = step.value; } else { r28 = r31 = void 0; };
            r26 = r28;
            r6 = r26 === r4;
            r26 = void 0;
            if (r6) { block = 14012; continue; }
            r26 = r31;
          case 14012:
            r36 = void 0;
            if (r6) { block = 14045; continue; }
            r31 = r41;
            step = H.next(r28); if (step) { r31 = step.value; } else { r28 = r31 = void 0; };
            r32 = r28;
            r3 = r32 === r4;
            r36 = void 0;
            r6 = r3;
            if (r3) { block = 14045; continue; }
            r36 = r31;
            r6 = r3;
          case 14045:
            r22[0] = r36;
            r34 = void 0;
            if (r6) { block = 14082; continue; }
            r31 = r41;
            step = H.next(r28); if (step) { r31 = step.value; } else { r28 = r31 = void 0; };
            r32 = r28;
            r3 = r32 === r4;
            r34 = void 0;
            r6 = r3;
            if (r3) { block = 14082; continue; }
            r34 = r31;
            r6 = r3;
          case 14082:
            r22[1] = r34;
            r33 = void 0;
            if (r6) { block = 14119; continue; }
            r31 = r41;
            step = H.next(r28); if (step) { r31 = step.value; } else { r28 = r31 = void 0; };
            r32 = r28;
            r3 = r32 === r4;
            r33 = void 0;
            r6 = r3;
            if (r3) { block = 14119; continue; }
            r33 = r31;
            r6 = r3;
          case 14119:
            r22[2] = r33;
            r32 = void 0;
            if (r6) { block = 14156; continue; }
            r31 = r41;
            step = H.next(r28); if (step) { r31 = step.value; } else { r28 = r31 = void 0; };
            r42 = r28;
            r3 = r42 === r4;
            r32 = void 0;
            r6 = r3;
            if (r3) { block = 14156; continue; }
            r32 = r31;
            r6 = r3;
          case 14156:
            r22[3] = r32;
            r31 = void 0;
            if (r6) { block = 14190; continue; }
            step = H.next(r28); if (step) { r41 = step.value; } else { r28 = r41 = void 0; };
            r42 = r28;
            r3 = r42 === r4;
            r31 = void 0;
            r6 = r3;
            if (r3) { block = 14190; continue; }
            r31 = r41;
            r6 = r3;
          case 14190:
            r22[4] = r31;
            if (r6) { block = 14200; continue; }
            H.close(r28, false);
          case 14200:
            r22 = make31955(r22);
            r28 = [];
            r28[0] = r36;
            r28[1] = r34;
            r28[2] = r33;
            r28[3] = r32;
            r28[4] = r31;
            r22.__closure = r28;
            r0 = 12611202864986.0;
            r22.__workletHash = r0;
            r22.__initData = r26;
            r42 = Reflect.apply(r23, r4, [r22]);
            r22 = r29.useAnimatedStyle;
            r26 = r40[64];
            r23 = [];
            r23[0] = r26;
            r23[1] = r10;
            r10 = H.scope(null);
            r10[0] = r4;
            r31 = r23;
            r26 = H.begin(r31);
            r23 = r31;
            step = H.next(r26); if (step) { r28 = step.value; } else { r26 = r28 = void 0; };
            r23 = r26;
            r6 = r23 === r4;
            r23 = void 0;
            if (r6) { block = 14322; continue; }
            r23 = r28;
          case 14322:
            r28 = void 0;
            if (r6) { block = 14352; continue; }
            step = H.next(r26); if (step) { r31 = step.value; } else { r26 = r31 = void 0; };
            r32 = r26;
            r3 = r32 === r4;
            r28 = void 0;
            r6 = r3;
            if (r3) { block = 14352; continue; }
            r28 = r31;
            r6 = r3;
          case 14352:
            r10[0] = r28;
            if (r6) { block = 14362; continue; }
            H.close(r26, false);
          case 14362:
            r10 = make31956(r10);
            r26 = [];
            r26[0] = r28;
            r10.__closure = r26;
            r0 = 2033465039827.0;
            r10.__workletHash = r0;
            r10.__initData = r23;
            r41 = Reflect.apply(r22, r4, [r10]);
            r23 = 0;
            if (!r20) { block = 14442; continue; }
            r22 = H.globalValue("Math");
            r10 = r22.max;
            r0 = 0;
            if (!r15) { block = 14432; continue; }
            r0 = r2;
          case 14432:
            r0 = r51 - r0;
            r23 = Reflect.apply(r10, r22, [r1, r0]);
          case 14442:
            r38[95] = r23;
            r10 = 0;
            if (!r20) { block = 14484; continue; }
            r22 = H.globalValue("Math");
            r20 = r22.min;
            r0 = r54 - r2;
            r1 = 0;
            if (!r15) { block = 14474; continue; }
            r1 = r2;
          case 14474:
            r15 = r51 + r1;
            r10 = Reflect.apply(r20, r22, [r0, r15]);
          case 14484:
            r22 = H.globalValue("Array");
            r20 = r22.from;
            r15 = {length: null};
            r10 = r10 - r23;
            r0 = r10 + r2;
            r15.length = r0;
            r10 = make23044(r38);
            r68 = Reflect.apply(r20, r22, [r15, r10]);
            r20 = r56;
            if (r56) { block = 14533; continue; }
            r20 = r60;
          case 14533:
            if (r20) { block = 14540; continue; }
            r20 = r14 !== r19;
          case 14540:
            r10 = r17[24];
            r10 = Reflect.apply(r18, r4, [r10]);
            r10 = r10.canShareImageUri;
            r10 = Reflect.apply(r10, r4, [r44]);
            r15 = r56;
            if (r56) { block = 14569; continue; }
            r15 = r60;
          case 14569:
            if (r15) { block = 14576; continue; }
            r15 = r14 !== r19;
          case 14576:
            if (r15) { block = 14583; continue; }
            r15 = r13 !== r19;
          case 14583:
            r13 = "saved";
            r6 = r14 === r13;
            if (r6) { block = 14624; continue; }
            r13 = "saving";
            if (r14 === r13) { block = 14613; continue; }
            r13 = "chat.image.save";
            r22 = Reflect.apply(r35, r4, [r13]);
            block = 14622; continue;
          case 14613:
            r13 = "chat.image.saving";
            r22 = Reflect.apply(r35, r4, [r13]);
          case 14622:
            block = 14633; continue;
          case 14624:
            r13 = "chat.image.saved";
            r22 = Reflect.apply(r35, r4, [r13]);
          case 14633:
            r13 = r37.top;
            r0 = 12;
            r55 = r13 + r0;
            r19 = H.globalValue("Math");
            r14 = r19.max;
            r13 = r37.right;
            r13 = r13 + r0;
            r0 = 20;
            r52 = Reflect.apply(r14, r19, [r0, r13]);
            r34 = null;
            if (!r12) { block = 14822; continue; }
            r12 = r40[9];
            r19 = r12.jsx;
            r12 = r17[27];
            r12 = Reflect.apply(r18, r4, [r12]);
            r14 = r12.BookmarkCaptureAction;
            r13 = {color: null, style: null, textStyle: null, disabled: null, save: null};
            r12 = r17[28];
            r12 = Reflect.apply(r18, r4, [r12]);
            r12 = r12.ink;
            r12 = r12.onDark;
            r13.color = r12;
            r12 = r40[65];
            r23 = r12.toolButton;
            r13.style = r23;
            r12 = r12.toolText;
            r13.textStyle = r12;
            r12 = r56;
            if (r12) { block = 14774; continue; }
            r12 = r60;
          case 14774:
            if (r12) { block = 14780; continue; }
            r12 = !r44;
          case 14780:
            r13.disabled = r12;
            r12 = make23045(r38);
            r13.save = r12;
            r12 = H.globalValue("HermesInternal");
            r23 = r12.concat;
            r12 = ":";
            r12 = Reflect.apply(r23, r53, [r25, r12, r24]);
            r34 = Reflect.apply(r19, r4, [r14, r13, r12]);
          case 14822:
            r33 = null;
            if (!r11) { block = 15000; continue; }
            r14 = r40[9];
            r13 = r14.jsx;
            r11 = r40[4];
            r12 = r11.Pressable;
            r23 = r40[65];
            r11 = r23.toolButton;
            r24 = [];
            r24[0] = r11;
            r25 = r20;
            if (!r25) { block = 14878; continue; }
            r25 = r23.toolButtonDisabled;
          case 14878:
            r19 = make23041(r38);
            r11 = {style: null, disabled: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, children: null};
            r24[1] = r25;
            r11.style = r24;
            r11.disabled = r20;
            r11.onPress = r19;
            if (r6) { block = 14923; continue; }
            r19 = "chat.image.saveToAlbum";
            r19 = Reflect.apply(r35, r4, [r19]);
            block = 14932; continue;
          case 14923:
            r24 = "chat.image.savedToAlbum";
            r19 = Reflect.apply(r35, r4, [r24]);
          case 14932:
            r11.accessibilityLabel = r19;
            r19 = {disabled: null};
            r19.disabled = r20;
            r11.accessibilityState = r19;
            r20 = r14.jsx;
            r14 = r40[8];
            r19 = r14.default;
            r14 = {style: null, children: null};
            r23 = r23.toolText;
            r14.style = r23;
            r14.children = r22;
            r14 = Reflect.apply(r20, r4, [r19, r14]);
            r11.children = r14;
            r33 = Reflect.apply(r13, r4, [r12, r11]);
          case 15000:
            r32 = null;
            if (!r10) { block = 15185; continue; }
            r13 = r40[9];
            r12 = r13.jsx;
            r10 = r40[4];
            r11 = r10.Pressable;
            r10 = r40[65];
            r14 = r10.toolButton;
            r19 = [];
            r19[0] = r14;
            r20 = r15;
            if (!r20) { block = 15056; continue; }
            r20 = r10.toolButtonDisabled;
          case 15056:
            r14 = make23042(r38);
            r10 = {style: null, disabled: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, children: null};
            r19[1] = r20;
            r10.style = r19;
            r10.disabled = r15;
            r10.onPress = r14;
            r14 = "chat.image.share";
            r14 = Reflect.apply(r35, r4, [r14]);
            r10.accessibilityLabel = r14;
            r14 = {disabled: null};
            r14.disabled = r15;
            r10.accessibilityState = r14;
            r15 = r13.jsx;
            r13 = r17[30];
            r13 = Reflect.apply(r18, r4, [r13]);
            r14 = r13.IconShareOutline16;
            r13 = {size: 16, color: null};
            r19 = r17[28];
            r19 = Reflect.apply(r18, r4, [r19]);
            r19 = r19.ink;
            r19 = r19.onDark;
            r13.color = r19;
            r13 = Reflect.apply(r15, r4, [r14, r13]);
            r10.children = r13;
            r32 = Reflect.apply(r12, r4, [r11, r10]);
          case 15185:
            r36 = make23033(r38);
            r19 = r40[9];
            r12 = r19.jsx;
            r28 = r40[4];
            r11 = r28.Modal;
            r10 = {visible: null, transparent: true, animationType: "none", onRequestClose: null, children: null};
            r10.visible = r21;
            r10.onRequestClose = r36;
            r15 = r19.jsxs;
            r13 = r17[25];
            r13 = Reflect.apply(r18, r4, [r13]);
            r14 = r13.GestureHandlerRootView;
            r13 = {style: null, children: null};
            r31 = r40[65];
            r20 = r31.root;
            r13.style = r20;
            r20 = null;
            if (!r21) { block = 17305; continue; }
            r22 = r19.jsxs;
            r21 = r19.Fragment;
            r25 = r19.jsx;
            r23 = r29.default;
            r24 = r23.View;
            r23 = {pointerEvents: "none", style: null};
            r26 = r28.StyleSheet;
            r43 = r26.absoluteFill;
            r26 = [];
            r26[0] = r43;
            r43 = r31.backdrop;
            r26[1] = r43;
            r26[2] = r27;
            r23.style = r26;
            r24 = Reflect.apply(r25, r4, [r24, r23]);
            r23 = [];
            r23[0] = r24;
            r26 = r19.jsx;
            r25 = r28.Pressable;
            r24 = {style: null, pointerEvents: null, onPress: null, accessibilityLabel: null};
            r27 = r28.StyleSheet;
            r27 = r27.absoluteFill;
            r24.style = r27;
            r27 = "auto";
            if (!r62) { block = 15407; continue; }
            r27 = "none";
          case 15407:
            r24.pointerEvents = r27;
            r27 = void 0;
            if (!r16) { block = 15421; continue; }
            r27 = make23046(r38);
          case 15421:
            r24.onPress = r27;
            r27 = void 0;
            if (!r16) { block = 15439; continue; }
            r43 = "chat.image.actions";
            r27 = Reflect.apply(r35, r4, [r43]);
          case 15439:
            r24.accessibilityLabel = r27;
            r24 = Reflect.apply(r26, r4, [r25, r24]);
            r23[1] = r24;
            r26 = r19.jsxs;
            r24 = r29.default;
            r25 = r24.View;
            r24 = {style: null, pointerEvents: null, children: null};
            r43 = r31.contentLayer;
            r27 = [];
            r27[0] = r43;
            r27[1] = r39;
            r24.style = r27;
            r27 = "box-none";
            if (!r62) { block = 15513; continue; }
            r27 = "none";
          case 15513:
            r24.pointerEvents = r27;
            r43 = r19.jsxs;
            r39 = r28.View;
            r27 = {style: null, pointerEvents: "box-none", children: null};
            r48 = r31.topRight;
            r47 = [];
            r47[0] = r48;
            r48 = {top: null, right: null};
            r48.top = r55;
            r48.right = r52;
            r47[1] = r48;
            r27.style = r47;
            r55 = r19.jsxs;
            r52 = r28.View;
            r48 = {style: null, pointerEvents: "box-none", children: null};
            r47 = r31.toolbar;
            r48.style = r47;
            r47 = null;
            if (r16) { block = 15603; continue; }
            r47 = r34;
          case 15603:
            r61 = [];
            r61[0] = r47;
            r47 = null;
            if (r16) { block = 15619; continue; }
            r47 = r33;
          case 15619:
            r61[1] = r47;
            r47 = null;
            if (r16) { block = 15631; continue; }
            r47 = r32;
          case 15631:
            r61[2] = r47;
            r69 = r19.jsx;
            r65 = r28.Pressable;
            r63 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r47 = r31.toolButton;
            r63.style = r47;
            r63.onPress = r36;
            r36 = "chat.image.closePreview";
            r47 = Reflect.apply(r35, r4, [r36]);
            r63.accessibilityLabel = r47;
            r73 = r19.jsx;
            r47 = r40[8];
            r72 = r47.default;
            r70 = {style: null, children: "×"};
            r74 = r31.closeText;
            r70.style = r74;
            r70 = Reflect.apply(r73, r4, [r72, r70]);
            r63.children = r70;
            r63 = Reflect.apply(r69, r4, [r65, r63]);
            r61[3] = r63;
            r48.children = r61;
            r52 = Reflect.apply(r55, r4, [r52, r48]);
            r48 = [];
            r48[0] = r52;
            r52 = null;
            if (!r64) { block = 15795; continue; }
            r63 = r19.jsx;
            r61 = r47.default;
            r55 = {style: null, children: null};
            r65 = r31.saveError;
            r55.style = r65;
            r55.children = r64;
            r52 = Reflect.apply(r63, r4, [r61, r55]);
          case 15795:
            r48[1] = r52;
            r27.children = r48;
            r39 = Reflect.apply(r43, r4, [r39, r27]);
            r27 = [];
            r27[0] = r39;
            r48 = r19.jsx;
            r39 = r17[25];
            r39 = Reflect.apply(r18, r4, [r39]);
            r43 = r39.GestureDetector;
            r39 = {gesture: null, children: null};
            r39.gesture = r49;
            r55 = r19.jsxs;
            r52 = r28.View;
            r49 = {style: null, children: null};
            r61 = r31.imageContainer;
            r49.style = r61;
            if (r56) { block = 15881; continue; }
            r61 = null;
            if (!r57) { block = 15943; continue; }
          case 15881:
            if (!r59) { block = 15895; continue; }
            r56 = r58.failed;
            r61 = null;
            if (r56) { block = 15943; continue; }
          case 15895:
            r64 = r19.jsx;
            r63 = r28.ActivityIndicator;
            r56 = {color: null};
            r65 = r17[28];
            r65 = Reflect.apply(r18, r4, [r65]);
            r65 = r65.ink;
            r65 = r65.onDark;
            r56.color = r65;
            r61 = Reflect.apply(r64, r4, [r63, r56]);
          case 15943:
            r56 = [];
            r56[0] = r61;
            r64 = r19.jsx;
            r61 = r29.default;
            r63 = r61.View;
            r61 = {style: null, children: null};
            r69 = r31.carousel;
            r65 = [];
            r65[0] = r69;
            r69 = {width: null};
            r70 = r46 * r54;
            r69.width = r70;
            r65[1] = r69;
            r65[2] = r67;
            r61.style = r65;
            r67 = r68.map;
            r65 = make23047(r38);
            r65 = Reflect.apply(r67, r68, [r65]);
            r61.children = r65;
            r61 = Reflect.apply(r64, r4, [r63, r61]);
            r56[1] = r61;
            r61 = null;
            if (!r66) { block = 16143; continue; }
            r61 = null;
            if (r62) { block = 16143; continue; }
            r61 = null;
            if (r60) { block = 16143; continue; }
            r64 = r19.jsx;
            r62 = r29.default;
            r63 = r62.Image;
            r62 = {source: null, resizeMode: "contain", resizeMethod: "none", fadeDuration: 0, pointerEvents: "none", accessible: false, style: null};
            r65 = {uri: null};
            r66 = r66.uri;
            r65.uri = r66;
            r62.source = r65;
            r66 = r31.imageRegion;
            r65 = [];
            r65[0] = r66;
            r66 = {width: null, height: null};
            r66.width = r46;
            r66.height = r45;
            r65[1] = r66;
            r62.style = r65;
            r61 = Reflect.apply(r64, r4, [r63, r62]);
          case 16143:
            r56[2] = r61;
            if (!r60) { block = 16153; continue; }
            if (!r57) { block = 16175; continue; }
          case 16153:
            r57 = null;
            if (!r59) { block = 16446; continue; }
            r58 = r58.failed;
            r57 = null;
            if (!r58) { block = 16446; continue; }
          case 16175:
            r60 = r19.jsx;
            r59 = r28.View;
            r58 = {style: null, pointerEvents: "box-none", children: null};
            r61 = r31.errorLayer;
            r58.style = r61;
            r63 = r19.jsxs;
            r62 = r28.View;
            r61 = {style: null, children: null};
            r64 = r31.errorBox;
            r61.style = r64;
            r66 = r19.jsx;
            r65 = r47.default;
            r64 = {style: null, children: null};
            r67 = r31.error;
            r64.style = r67;
            r67 = "chat.image.originalFailed";
            r67 = Reflect.apply(r35, r4, [r67]);
            r64.children = r67;
            r65 = Reflect.apply(r66, r4, [r65, r64]);
            r64 = [];
            r64[0] = r65;
            r67 = r19.jsx;
            r66 = r28.Pressable;
            r65 = {style: null, onPress: null, disabled: null, accessibilityState: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r68 = r31.retryButton;
            r65.style = r68;
            r68 = make23048(r38);
            r65.onPress = r68;
            r65.disabled = r71;
            r68 = {busy: null, disabled: null};
            r68.busy = r71;
            r68.disabled = r71;
            r65.accessibilityState = r68;
            r68 = "chat.image.retryOriginal";
            r68 = Reflect.apply(r35, r4, [r68]);
            r65.accessibilityLabel = r68;
            r70 = r19.jsx;
            r69 = r47.default;
            r68 = {style: null, children: null};
            r72 = r31.retryText;
            r68.style = r72;
            if (r71) { block = 16393; continue; }
            r71 = "common.retry";
            r71 = Reflect.apply(r35, r4, [r71]);
            block = 16402; continue;
          case 16393:
            r72 = "common.retrying";
            r71 = Reflect.apply(r35, r4, [r72]);
          case 16402:
            r68.children = r71;
            r68 = Reflect.apply(r70, r4, [r69, r68]);
            r65.children = r68;
            r65 = Reflect.apply(r67, r4, [r66, r65]);
            r64[1] = r65;
            r61.children = r64;
            r61 = Reflect.apply(r63, r4, [r62, r61]);
            r58.children = r61;
            r57 = Reflect.apply(r60, r4, [r59, r58]);
          case 16446:
            r56[3] = r57;
            r49.children = r56;
            r49 = Reflect.apply(r55, r4, [r52, r49]);
            r39.children = r49;
            r39 = Reflect.apply(r48, r4, [r43, r39]);
            r27[1] = r39;
            r43 = r19.jsx;
            r49 = r40[38];
            r39 = {edge: "top", width: null, height: null};
            r39.width = r46;
            r48 = r37.top;
            r0 = 96;
            r48 = r48 + r0;
            r39.height = r48;
            r39 = Reflect.apply(r43, r4, [r49, r39]);
            r27[2] = r39;
            r39 = null;
            if (!r16) { block = 16566; continue; }
            r48 = r19.jsx;
            r43 = {edge: "bottom", width: null, height: null};
            r43.width = r46;
            r52 = r37.bottom;
            r52 = r52 + r0;
            r43.height = r52;
            r39 = Reflect.apply(r48, r4, [r49, r43]);
          case 16566:
            r27[3] = r39;
            r24.children = r27;
            r24 = Reflect.apply(r26, r4, [r25, r24]);
            r23[2] = r24;
            r6 = r54 > r2;
            r24 = null;
            if (!r6) { block = 16821; continue; }
            r27 = r19.jsx;
            r25 = r29.default;
            r26 = r25.View;
            r25 = r31.pageBadgeRow;
            r39 = [];
            r39[0] = r25;
            r48 = r37.bottom;
            r0 = 18;
            if (!r16) { block = 16639; continue; }
            r0 = 84;
          case 16639:
            r25 = {pointerEvents: "none", style: null, children: null};
            r43 = {bottom: null};
            r48 = r48 + r0;
            r43.bottom = r48;
            r39[1] = r43;
            r39[2] = r41;
            r25.style = r39;
            r43 = r19.jsx;
            r41 = r28.View;
            r39 = {style: null, children: null};
            r48 = r31.pageBadgePill;
            r39.style = r48;
            r49 = r19.jsx;
            r48 = r47.default;
            r47 = {style: null, accessibilityLabel: null, children: null};
            r52 = r31.pageBadgeText;
            r47.style = r52;
            r55 = {index: null, total: null};
            r52 = r51 + r2;
            r55.index = r52;
            r55.total = r54;
            r52 = "chat.image.positionA11y";
            r52 = Reflect.apply(r35, r4, [r52, r55]);
            r47.accessibilityLabel = r52;
            r52 = r51 + r2;
            r50 = H.globalValue("HermesInternal");
            r51 = r50.concat;
            r50 = " / ";
            r50 = Reflect.apply(r51, r53, [r52, r50, r54]);
            r47.children = r50;
            r47 = Reflect.apply(r49, r4, [r48, r47]);
            r39.children = r47;
            r39 = Reflect.apply(r43, r4, [r41, r39]);
            r25.children = r39;
            r24 = Reflect.apply(r27, r4, [r26, r25]);
          case 16821:
            r23[3] = r24;
            r26 = r19.jsx;
            r24 = r29.default;
            r25 = r24.View;
            r24 = {pointerEvents: "none", style: null, children: null};
            r39 = r31.flyBox;
            r27 = [];
            r27[0] = r39;
            r27[1] = r30;
            r24.style = r27;
            r27 = null;
            if (!r44) { block = 17030; continue; }
            r39 = r19.jsx;
            r29 = r29.default;
            r30 = r29.View;
            r29 = {style: null, children: null};
            r43 = r31.flyInner;
            r41 = [];
            r41[0] = r43;
            r43 = {width: null, height: null};
            r43.width = r46;
            r43.height = r45;
            r41[1] = r43;
            r41[2] = r42;
            r29.style = r41;
            r42 = r19.jsx;
            r40 = r40[5];
            r41 = r40.default;
            r40 = {source: null, resizeMode: "contain", resizeMethod: null, fadeDuration: 0, style: null};
            r43 = {uri: null};
            r43.uri = r44;
            r40.source = r43;
            r43 = r17[33];
            r43 = Reflect.apply(r18, r4, [r43]);
            r43 = r43.imageDecodeResizeMethod;
            r43 = Reflect.apply(r43, r4, [r44, r9]);
            r40.resizeMethod = r43;
            r43 = r31.flyImage;
            r40.style = r43;
            r40 = Reflect.apply(r42, r4, [r41, r40]);
            r29.children = r40;
            r27 = Reflect.apply(r39, r4, [r30, r29]);
          case 17030:
            r24.children = r27;
            r24 = Reflect.apply(r26, r4, [r25, r24]);
            r23[4] = r24;
            r24 = null;
            if (!r16) { block = 17285; continue; }
            r26 = r19.jsxs;
            r25 = r28.View;
            r16 = {style: null, pointerEvents: "box-none", children: null};
            r27 = r28.StyleSheet;
            r29 = r27.absoluteFill;
            r27 = [];
            r27[0] = r29;
            r29 = r31.actionsLayer;
            r27[1] = r29;
            r16.style = r27;
            r30 = r19.jsx;
            r29 = r28.Pressable;
            r27 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null};
            r39 = r28.StyleSheet;
            r39 = r39.absoluteFill;
            r27.style = r39;
            r38 = make23049(r38);
            r27.onPress = r38;
            r36 = Reflect.apply(r35, r4, [r36]);
            r27.accessibilityLabel = r36;
            r29 = Reflect.apply(r30, r4, [r29, r27]);
            r27 = [];
            r27[0] = r29;
            r30 = r19.jsxs;
            r29 = r28.View;
            r28 = {style: null, accessibilityLabel: null, children: null};
            r36 = r31.actionsRow;
            r31 = [];
            r31[0] = r36;
            r36 = {bottom: null};
            r37 = r37.bottom;
            r2 = 28;
            r37 = r37 + r2;
            r36.bottom = r37;
            r31[1] = r36;
            r28.style = r31;
            r31 = "chat.image.actions";
            r31 = Reflect.apply(r35, r4, [r31]);
            r28.accessibilityLabel = r31;
            r31 = [];
            r31[0] = r34;
            r31[1] = r33;
            r31[2] = r32;
            r28.children = r31;
            r28 = Reflect.apply(r30, r4, [r29, r28]);
            r27[1] = r28;
            r16.children = r27;
            r24 = Reflect.apply(r26, r4, [r25, r16]);
          case 17285:
            r16 = {children: null};
            r23[5] = r24;
            r16.children = r23;
            r20 = Reflect.apply(r22, r4, [r21, r16]);
          case 17305:
            r16 = [];
            r16[0] = r20;
            r19 = r19.jsx;
            r17 = r17[34];
            r17 = Reflect.apply(r18, r4, [r17]);
            r18 = r17.ToastStack;
            r17 = {};
            r17 = Reflect.apply(r19, r4, [r18, r17]);
            r16[1] = r17;
            r13.children = r16;
            r13 = Reflect.apply(r15, r4, [r14, r13]);
            r10.children = r13;
            r10 = Reflect.apply(r12, r4, [r11, r10]);
            return r10;
        }
      }
    }, env);
  }

  // F23015
  function make23015(env) {
    return H.capture(function fn23015() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[45];
            r4 = r3.failed;
            if (r4) { block = 25; continue; }
            r3 = r3.tooLarge;
            if (!r3) { block = 38; continue; }
          case 25:
            r2 = r2[41];
            r1 = false;
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r1]);
          case 38:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F23016 · uriAt
  function make23016(env) {
    return H.capture(function uriAt(arg1) {
    }, env);
  }

  // F23017
  function make23017(env) {
    return H.capture(function fn23017() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[35];
      r5 = r4.current;
      if (r5) {
        r5 = globalThis;
        r6 = H.globalValue("clearTimeout");
        r5 = r4.current;
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
        r1 = null;
        r4.current = r1;
      }
      r5 = r3[34];
      r4 = r5.current;
      r0 = 1;
      r4 = r4 + r0;
      r5.current = r4;
      r3 = r3[32];
      r2 = null;
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F23018
  function make23018(env) {
    return H.capture(function fn23018() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = env;
      r4 = r6[35];
      r3 = r4.current;
      if (r3) {
        r3 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r3 = r4.current;
        r1 = void 0;
        r3 = Reflect.apply(r5, r1, [r3]);
      }
      r3 = H.scope(env);
      r5 = r6[34];
      r7 = r5.current;
      r0 = 1;
      r7 = r7 + r0;
      r5.current = r7;
      r5 = r5.current;
      r3[0] = r5;
      r5 = r6[32];
      r2 = null;
      r1 = void 0;
      r5 = Reflect.apply(r5, r1, [r2]);
      r5 = globalThis;
      r5 = H.globalValue("setTimeout");
      r2 = r6[33];
      r3 = make31931(r3);
      r3 = Reflect.apply(r5, r1, [r3, r2]);
      r4.current = r3;
      return r1;
    }, env);
  }

  // F23019
  function make23019(env) {
    return H.capture(function fn23019() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[52];
      if (!(r2)) {
        r1 = r1[54];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23020
  function make23020(env) {
    return H.capture(function fn23020() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[52];
      if (!(r2)) {
        r1 = r1[42];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23021
  function make23021(env) {
    return H.capture(function fn23021() {
      const value = env[11];
      value(true);
      const value2 = env[13];
      value2(false);
      const value3 = env[15];
      const value4 = make31932(void 0);
      value3(value4);
      return void 0;
    }, env);
  }

  // F23022
  function make23022(env) {
    return H.capture(function fn23022(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = env;
      r8 = arg1;
      r13 = arg2;
      r11 = env.p;
      r9 = r4[6];
      r1 = 0;
      r2 = r8 > r1;
      r7 = null;
      if (r2) {
        r2 = r13 > r1;
        r7 = null;
        if (r2) {
          r6 = r8 / r13;
          r10 = r11[0];
          r5 = r11[1];
          r5 = r5[10];
          r2 = void 0;
          r5 = Reflect.apply(r10, r2, [r5]);
          r5 = r5.MESSAGE_IMAGE_MIN_RATIO;
          r2 = r6 >= r5;
          r7 = null;
          if (!(r2)) {
            r5 = {width: null, height: null};
            r5.width = r9;
            r6 = r9 * r13;
            r6 = r6 / r8;
            r5.height = r6;
            r7 = r5;
          }
        }
      }
      if (!(r7)) {
        r5 = globalThis;
        r12 = H.globalValue("Math");
        r10 = r12.min;
        r6 = r9 / r8;
        r5 = r4[7];
        r5 = r5 / r13;
        r5 = Reflect.apply(r10, r12, [r6, r5]);
        r10 = r4[65];
        r6 = r8 * r5;
        r10.value = r6;
        r6 = r4[66];
        r5 = r13 * r5;
        r6.value = r5;
        r5 = r4[69];
        r5.value = r1;
        r5 = r4[72];
        r0 = 1;
        r5.value = r0;
        r5 = r4[68];
        r5.value = r1;
        r5 = r4[70];
        r5.value = r1;
      } else {
        r6 = r4[65];
        r5 = r7.width;
        r6.value = r5;
        r6 = r4[66];
        r5 = r7.height;
        r6.value = r5;
        r6 = r4[69];
        r10 = globalThis;
        r12 = H.globalValue("Math");
        r5 = r12.max;
        r14 = r7.height;
        r7 = r4[7];
        r14 = r14 - r7;
        r0 = 2;
        r0 = r14 / r0;
        r5 = Reflect.apply(r5, r12, [r1, r0]);
        r6.value = r5;
        r6 = r4[72];
        r2 = r8 > r1;
        r0 = 1;
        r5 = r0;
        if (r2) {
          r2 = r13 > r1;
          r5 = r0;
          if (r2) {
            r12 = r8 / r13;
            r14 = r11[0];
            r11 = r11[1];
            r11 = r11[10];
            r2 = void 0;
            r11 = Reflect.apply(r14, r2, [r11]);
            r11 = r11.MESSAGE_IMAGE_MIN_RATIO;
            r2 = r12 >= r11;
            r5 = r0;
            if (!(r2)) {
              r12 = H.globalValue("Math");
              r11 = r12.min;
              r10 = r9 / r8;
              r7 = r7 / r13;
              r7 = Reflect.apply(r11, r12, [r10, r7]);
              r8 = r8 * r7;
              r7 = r0;
              if (!(!(r8 > r1))) {
                r7 = r9 / r8;
              }
              r5 = r7;
            }
          }
        }
        r6.value = r5;
        r5 = r4[68];
        r5.value = r0;
      }
      r4 = r4[67];
      r2 = true;
      r4.value = r2;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F23023
  function make23023(env) {
    return H.capture(function fn23023() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = env;
      r7 = r6[56];
      r8 = env.p;
      r2 = r8[10];
      r7.value = r2;
      r7 = r6[57];
      r0 = 0;
      r7.value = r0;
      r7 = r6[59];
      r7.value = r0;
      r7 = r6[60];
      r4 = false;
      r7.value = r4;
      r7 = r6[61];
      r7.value = r4;
      r7 = r6[64];
      r7.value = r0;
      r7 = r6[70];
      r7.value = r0;
      r7 = r6[71];
      r7.value = r0;
      r7 = r6[28];
      r2 = void 0;
      r7 = Reflect.apply(r7, r2, [r4]);
      r7 = r6[11];
      r8 = r6[29];
      r10 = r8.current;
      r8 = r10.has;
      r9 = r6[39];
      r8 = Reflect.apply(r8, r10, [r9]);
      r3 = !r8;
      if (!(r8)) {
        r8 = r6[30];
        r10 = r8.current;
        r8 = r10.has;
        r8 = Reflect.apply(r8, r10, [r9]);
        r3 = !r8;
      }
      r7 = Reflect.apply(r7, r2, [r3]);
      r8 = r6[13];
      r7 = r6[30];
      r10 = r7.current;
      r7 = r10.has;
      r7 = Reflect.apply(r7, r10, [r9]);
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r6[31];
      r8 = r7.current;
      r7 = r8.get;
      r7 = Reflect.apply(r7, r8, [r9]);
      if (!(r7)) {
        r9 = r6[65];
        r8 = r6[6];
        r9.value = r8;
        r9 = r6[66];
        r8 = r6[7];
        r9.value = r8;
        r8 = r6[69];
        r8.value = r0;
        r8 = r6[72];
        r1 = 1;
        r8.value = r1;
        r8 = r6[68];
        r8.value = r0;
        r8 = r6[67];
        r8.value = r4;
      } else {
        r9 = r6[86];
        r8 = r7.width;
        r7 = r7.height;
        r7 = Reflect.apply(r9, r2, [r8, r7]);
      }
      r7 = r6[15];
      r7 = Reflect.apply(r7, r2, [r0]);
      r8 = r6[20];
      r7 = "idle";
      r8 = Reflect.apply(r8, r2, [r7]);
      r8 = r6[21];
      r4 = null;
      r8 = Reflect.apply(r8, r2, [r4]);
      r6 = r6[23];
      r6 = Reflect.apply(r6, r2, [r7]);
      return r2;
    }, env);
  }

  // F23024
  function make23024(env) {
    return H.capture(function fn23024() {
      var r0, r1, r2, r3;
      r1 = env;
      r2 = r1[62];
      r2 = r2.value;
      if (!(r2)) {
        r2 = r1[58];
        r3 = r1[38];
        r3 = -r3;
        r1 = r1[6];
        r1 = r3 * r1;
        r2.value = r1;
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23025
  function make23025(env) {
    return H.capture(function fn23025() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[87];
      r4 = r3.current;
      if (r4) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3.current;
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r0 = null;
        r3.current = r0;
      }
      r2 = r2[25];
      r1 = true;
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F23026
  function make23026(env) {
    return H.capture(function fn23026() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[87];
      r4 = r3.current;
      if (r4) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3.current;
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
      }
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r5 = env.p;
      r1 = r5[27];
      r0 = void 0;
      r2 = make31933(r2);
      r2 = Reflect.apply(r4, r0, [r2, r1]);
      r3.current = r2;
      return r0;
    }, env);
  }

  // F23027
  function make23027(env) {
    return H.capture(function fn23027() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[52];
            if (!r3) { block = 17; continue; }
            r3 = r2[37];
            if (r3) { block = 72; continue; }
          case 17:
            r3 = r2[87];
            r4 = r3.current;
            if (!r4) { block = 57; continue; }
            r4 = globalThis;
            r5 = H.globalValue("clearTimeout");
            r4 = r3.current;
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r4]);
            r0 = null;
            r3.current = r0;
          case 57:
            r2 = r2[25];
            r1 = false;
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r1]);
            return r0;
          case 72:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F23028
  function make23028(env) {
    return H.capture(function fn23028() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r5 = r4[17];
      r6 = r4[1];
      if (!(r5 === r6)) {
        r7 = r4[16];
        r5 = r4[0];
        r2 = void 0;
        r5 = Reflect.apply(r7, r2, [r5]);
        r5 = r4[18];
        r5 = Reflect.apply(r5, r2, [r6]);
        r5 = r4[11];
        r6 = r4[29];
        r7 = r6.current;
        r6 = r7.has;
        r8 = r4[39];
        r6 = Reflect.apply(r6, r7, [r8]);
        r1 = !r6;
        if (!(r6)) {
          r6 = r4[30];
          r7 = r6.current;
          r6 = r7.has;
          r6 = Reflect.apply(r6, r7, [r8]);
          r1 = !r6;
        }
        r5 = Reflect.apply(r5, r2, [r1]);
        r6 = r4[13];
        r5 = r4[30];
        r7 = r5.current;
        r5 = r7.has;
        r5 = Reflect.apply(r5, r7, [r8]);
        r5 = Reflect.apply(r6, r2, [r5]);
        r5 = r4[15];
        r0 = 0;
        r5 = Reflect.apply(r5, r2, [r0]);
        r5 = r4[20];
        r6 = "idle";
        r5 = Reflect.apply(r5, r2, [r6]);
        r5 = r4[21];
        r1 = null;
        r5 = Reflect.apply(r5, r2, [r1]);
        r5 = r4[23];
        r5 = Reflect.apply(r5, r2, [r6]);
        r5 = r4[70];
        r5.value = r0;
        r5 = r4[71];
        r5.value = r0;
        r4 = r4[28];
        r1 = false;
        r4 = Reflect.apply(r4, r2, [r1]);
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F23029
  function make23029(env) {
    return H.capture(function fn23029() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r4 = r3[82];
      r4 = r4.current;
      if (!(r4)) {
        r4 = r3[78];
        r0 = 1;
        r4.value = r0;
        r4 = r3[77];
        r0 = 0;
        r4.value = r0;
        r3 = r3[24];
        r2 = false;
        r1 = void 0;
        r3 = Reflect.apply(r3, r1, [r2]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F23030
  function make23030(env) {
    return H.capture(function fn23030() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[82];
      r3 = r3.current;
      if (!(r3)) {
        r3 = r2[44];
        r5 = r3.current;
        r3 = r2[29];
        r4 = r3.current;
        r3 = r4.has;
        r3 = Reflect.apply(r3, r4, [r5]);
        if (!(r3)) {
          r3 = r2[30];
          r4 = r3.current;
          r3 = r4.has;
          r3 = Reflect.apply(r3, r4, [r5]);
          if (!(r3)) {
            r3 = r2[83];
            r0 = true;
            r3.current = r0;
            r4 = r2[84];
            r3 = r4.current;
            if (r3) {
              r3 = globalThis;
              r5 = H.globalValue("clearTimeout");
              r3 = r4.current;
              r0 = void 0;
              r3 = Reflect.apply(r5, r0, [r3]);
            }
            r3 = globalThis;
            r5 = H.globalValue("setTimeout");
            r3 = env.p;
            r1 = r3[26];
            r0 = void 0;
            r3 = make31934(r2);
            r3 = Reflect.apply(r5, r0, [r3, r1]);
            r4.current = r3;
            return r0;
          }
        }
        r2 = r2[89];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23031
  function make23031(env) {
    return H.capture(function fn23031() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[83];
      r3 = r2.current;
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r0 = false;
      r2.current = r0;
      r2 = r1[84];
      r3 = r2.current;
      if (r3) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.current;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r0 = null;
        r2.current = r0;
      }
      r1 = r1[89];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F23032 · finishClose
  function make23032(env) {
    return H.capture(function finishClose() {
      const value = env[82];
      value.current = false;
      const value2 = env[5];
      value2();
      return void 0;
    }, env);
  }

  // F23033 · requestClose
  function make23033(env) {
    return H.capture(function requestClose() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r6 = r7[82];
            r8 = r6.current;
            if (r8) { block = 1034; continue; }
            r4 = true;
            r6.current = r4;
            r6 = r7[80];
            r0 = 0;
            r6.value = r0;
            r6 = r7[83];
            r3 = false;
            r6.current = r3;
            r6 = r7[84];
            r8 = r6.current;
            if (!r8) { block = 90; continue; }
            r8 = globalThis;
            r9 = H.globalValue("clearTimeout");
            r8 = r6.current;
            r2 = void 0;
            r8 = Reflect.apply(r9, r2, [r8]);
            r2 = null;
            r6.current = r2;
          case 90:
            r6 = r7[2];
            r9 = null;
            if (!r6) { block = 255; continue; }
            r12 = r6.x;
            r11 = r6.y;
            r10 = r6.width;
            r8 = r6.height;
            r6 = globalThis;
            r14 = H.globalValue("Number");
            r13 = r14.isFinite;
            r13 = Reflect.apply(r13, r14, [r12]);
            r9 = null;
            if (!r13) { block = 255; continue; }
            r14 = H.globalValue("Number");
            r13 = r14.isFinite;
            r13 = Reflect.apply(r13, r14, [r11]);
            r9 = null;
            if (!r13) { block = 255; continue; }
            r14 = H.globalValue("Number");
            r13 = r14.isFinite;
            r13 = Reflect.apply(r13, r14, [r10]);
            r9 = null;
            if (!r13) { block = 255; continue; }
            r13 = H.globalValue("Number");
            r6 = r13.isFinite;
            r6 = Reflect.apply(r6, r13, [r8]);
            r9 = null;
            if (!r6) { block = 255; continue; }
            r2 = r10 <= r0;
            r9 = null;
            if (r2) { block = 255; continue; }
            r2 = r8 <= r0;
            r9 = null;
            if (r2) { block = 255; continue; }
            r6 = {x: null, y: null, width: null, height: null};
            r6.x = r12;
            r6.y = r11;
            r6.width = r10;
            r6.height = r8;
            r9 = r6;
          case 255:
            r2 = !r9;
            r2 = !r2;
            if (!r2) { block = 272; continue; }
            r6 = r7[8];
            r2 = r6 === r3;
          case 272:
            if (!r2) { block = 295; continue; }
            r6 = r7[56];
            r6 = r6.value;
            r8 = env.p;
            r3 = r8[10];
            r2 = r6 <= r3;
          case 295:
            if (!r2) { block = 315; continue; }
            r8 = r7[38];
            r6 = r7[81];
            r6 = r6.current;
            r2 = r8 === r6;
          case 315:
            if (!r9) { block = 324; continue; }
            if (r2) { block = 642; continue; }
          case 324:
            r10 = r7[78];
            r6 = env.p;
            r8 = r6[7];
            r11 = r8.withTiming;
            r8 = {duration: null};
            r3 = r6[29];
            r8.duration = r3;
            r2 = void 0;
            r8 = Reflect.apply(r11, r2, [r0, r8]);
            r10.value = r8;
            r10 = r7[77];
            r8 = r6[7];
            r11 = r8.withTiming;
            r8 = {duration: null};
            r8.duration = r3;
            r8 = Reflect.apply(r11, r2, [r0, r8]);
            r10.value = r8;
            r8 = r7[79];
            r10 = r6[7];
            r11 = r10.withTiming;
            r10 = {duration: null};
            r10.duration = r3;
            r13 = r6[41];
            r12 = [];
            r12[0] = r13;
            r6 = r6[7];
            r6 = r6.runOnJS;
            r12[1] = r6;
            r6 = r7[92];
            r12[2] = r6;
            r6 = H.scope(null);
            r6[0] = r2;
            r6[1] = r2;
            r16 = r12;
            r13 = H.begin(r16);
            r12 = r16;
            step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
            r12 = r13;
            r3 = r12 === r2;
            r12 = void 0;
            if (r3) { block = 505; continue; }
            r12 = r14;
          case 505:
            r15 = void 0;
            if (r3) { block = 538; continue; }
            r14 = r16;
            step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
            r17 = r13;
            r5 = r17 === r2;
            r15 = void 0;
            r3 = r5;
            if (r5) { block = 538; continue; }
            r15 = r14;
            r3 = r5;
          case 538:
            r6[0] = r15;
            r14 = void 0;
            if (r3) { block = 572; continue; }
            step = H.next(r13); if (step) { r16 = step.value; } else { r13 = r16 = void 0; };
            r17 = r13;
            r5 = r17 === r2;
            r14 = void 0;
            r3 = r5;
            if (r5) { block = 572; continue; }
            r14 = r16;
            r3 = r5;
          case 572:
            r6[1] = r14;
            if (r3) { block = 582; continue; }
            H.close(r13, false);
          case 582:
            r6 = make36656(r6);
            r13 = [];
            r13[0] = r15;
            r13[1] = r14;
            r6.__closure = r13;
            r1 = 6662761063310.0;
            r6.__workletHash = r1;
            r6.__initData = r12;
            r6 = Reflect.apply(r11, r2, [r0, r10, r6]);
            r8.value = r6;
            return r2;
          case 642:
            r6 = r7[24];
            r2 = void 0;
            r6 = Reflect.apply(r6, r2, [r4]);
            r6 = r7[78];
            r6.value = r0;
            r6 = r7[77];
            r1 = 1;
            r6.value = r1;
            r11 = r7[73];
            r6 = env.p;
            r8 = r6[7];
            r12 = r8.withTiming;
            r10 = r9.x;
            r8 = r6[39];
            r10 = Reflect.apply(r12, r2, [r10, r8]);
            r11.value = r10;
            r11 = r7[74];
            r10 = r6[7];
            r12 = r10.withTiming;
            r10 = r9.y;
            r10 = Reflect.apply(r12, r2, [r10, r8]);
            r11.value = r10;
            r11 = r7[75];
            r10 = r6[7];
            r12 = r10.withTiming;
            r10 = r9.width;
            r10 = Reflect.apply(r12, r2, [r10, r8]);
            r11.value = r10;
            r10 = r7[76];
            r11 = r6[7];
            r12 = r11.withTiming;
            r11 = r9.height;
            r9 = r6[40];
            r13 = [];
            r13[0] = r9;
            r9 = r6[7];
            r9 = r9.runOnJS;
            r13[1] = r9;
            r9 = r7[92];
            r13[2] = r9;
            r9 = H.scope(null);
            r9[0] = r2;
            r9[1] = r2;
            r17 = r13;
            r14 = H.begin(r17);
            r13 = r17;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r13 = r14;
            r4 = r13 === r2;
            r13 = void 0;
            if (r4) { block = 871; continue; }
            r13 = r15;
          case 871:
            r16 = void 0;
            if (r4) { block = 904; continue; }
            r15 = r17;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r18 = r14;
            r3 = r18 === r2;
            r16 = void 0;
            r4 = r3;
            if (r3) { block = 904; continue; }
            r16 = r15;
            r4 = r3;
          case 904:
            r9[0] = r16;
            r15 = void 0;
            if (r4) { block = 938; continue; }
            step = H.next(r14); if (step) { r17 = step.value; } else { r14 = r17 = void 0; };
            r18 = r14;
            r3 = r18 === r2;
            r15 = void 0;
            r4 = r3;
            if (r3) { block = 938; continue; }
            r15 = r17;
            r4 = r3;
          case 938:
            r9[1] = r15;
            if (r4) { block = 948; continue; }
            H.close(r14, false);
          case 948:
            r9 = make36655(r9);
            r14 = [];
            r14[0] = r16;
            r14[1] = r15;
            r9.__closure = r14;
            r1 = 11741875782125.0;
            r9.__workletHash = r1;
            r9.__initData = r13;
            r9 = Reflect.apply(r12, r2, [r11, r8, r9]);
            r10.value = r9;
            r7 = r7[79];
            r6 = r6[7];
            r6 = r6.withTiming;
            r6 = Reflect.apply(r6, r2, [r0, r8]);
            r7.value = r6;
            return r2;
          case 1034:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F23034 · closeOffscreen
  function make23034(env) {
    return H.capture(function closeOffscreen() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[82];
      r4 = r3.current;
      if (!(r4)) {
        r1 = true;
        r3.current = r1;
        r3 = r2[80];
        r0 = 0;
        r3.value = r0;
        r3 = r2[83];
        r1 = false;
        r3.current = r1;
        r3 = r2[84];
        r4 = r3.current;
        if (r4) {
          r4 = globalThis;
          r5 = H.globalValue("clearTimeout");
          r4 = r3.current;
          r1 = void 0;
          r4 = Reflect.apply(r5, r1, [r4]);
          r1 = null;
          r3.current = r1;
        }
        r2 = r2[5];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, []);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F23035
  function make23035(env) {
    return H.capture(function fn23035() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r5 = r4[43];
      r0 = 2;
      if (!(r5 < r0)) {
        r5 = r4[80];
        r10 = env.p;
        r4 = r10[7];
        r7 = r4.withSequence;
        r8 = r4.withTiming;
        r0 = 1;
        r1 = void 0;
        r6 = {duration: 120};
        r6 = Reflect.apply(r8, r1, [r0, r6]);
        r8 = r4.withDelay;
        r2 = r10[33];
        r9 = r4.withTiming;
        r4 = {duration: null};
        r3 = r10[34];
        r4.duration = r3;
        r0 = 0;
        r4 = Reflect.apply(r9, r1, [r0, r4]);
        r4 = Reflect.apply(r8, r1, [r2, r4]);
        r4 = Reflect.apply(r7, r1, [r6, r4]);
        r5.value = r4;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F23036
  function make23036(env) {
    return H.capture(function fn23036() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r8 = r10[52];
            r1 = 0;
            r0 = 0;
            if (!r8) { block = 17; continue; }
            r0 = 1;
          case 17:
            r13 = r10[1];
            r9 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r12 = r7.concat;
            r11 = ":";
            r7 = "";
            r11 = Reflect.apply(r12, r7, [r0, r11, r13]);
            r7 = r10[85];
            r12 = r7.current;
            if (r12 === r11) { block = 1054; continue; }
            r7.current = r11;
            r7 = r10[82];
            r3 = false;
            r7.current = r3;
            r7 = r10[83];
            r7.current = r3;
            r7 = r10[63];
            r7.value = r1;
            r7 = r10[84];
            r11 = r7.current;
            if (!r11) { block = 141; continue; }
            r12 = H.globalValue("clearTimeout");
            r11 = r7.current;
            r4 = void 0;
            r11 = Reflect.apply(r12, r4, [r11]);
            r4 = null;
            r7.current = r4;
          case 141:
            r7 = r10[24];
            r4 = void 0;
            r11 = Reflect.apply(r7, r4, [r3]);
            r11 = r10[28];
            r11 = Reflect.apply(r11, r4, [r3]);
            if (r8) { block = 254; continue; }
            r8 = r10[77];
            r8.value = r1;
            r8 = r10[78];
            r8.value = r1;
            r8 = r10[79];
            r8.value = r1;
            r8 = r10[80];
            r8.value = r1;
            r8 = r10[73];
            r8.value = r1;
            r8 = r10[74];
            r8.value = r1;
            r11 = r10[75];
            r8 = r10[6];
            r11.value = r8;
            r11 = r10[76];
            r8 = r10[7];
            r11.value = r8;
            return r4;
          case 254:
            r11 = r10[81];
            r8 = r10[0];
            r11.current = r8;
            r11 = r10[2];
            r8 = null;
            if (!r11) { block = 431; continue; }
            r14 = r11.x;
            r13 = r11.y;
            r12 = r11.width;
            r11 = r11.height;
            r16 = H.globalValue("Number");
            r15 = r16.isFinite;
            r15 = Reflect.apply(r15, r16, [r14]);
            r8 = null;
            if (!r15) { block = 431; continue; }
            r16 = H.globalValue("Number");
            r15 = r16.isFinite;
            r15 = Reflect.apply(r15, r16, [r13]);
            r8 = null;
            if (!r15) { block = 431; continue; }
            r16 = H.globalValue("Number");
            r15 = r16.isFinite;
            r15 = Reflect.apply(r15, r16, [r12]);
            r8 = null;
            if (!r15) { block = 431; continue; }
            r15 = H.globalValue("Number");
            r9 = r15.isFinite;
            r9 = Reflect.apply(r9, r15, [r11]);
            r8 = null;
            if (!r9) { block = 431; continue; }
            r6 = r12 <= r1;
            r8 = null;
            if (r6) { block = 431; continue; }
            r6 = r11 <= r1;
            r8 = null;
            if (r6) { block = 431; continue; }
            r9 = {x: null, y: null, width: null, height: null};
            r9.x = r14;
            r9.y = r13;
            r9.width = r12;
            r9.height = r11;
            r8 = r9;
          case 431:
            r9 = r10[8];
            r3 = r9 === r3;
            r17 = r10[73];
            r17.value = r1;
            r16 = r10[74];
            r16.value = r1;
            r14 = r10[75];
            r15 = r10[6];
            r14.value = r15;
            r11 = r10[76];
            r13 = r10[7];
            r11.value = r13;
            if (!r8) { block = 503; continue; }
            if (!r3) { block = 503; continue; }
            r9 = r10[49];
            if (r9) { block = 652; continue; }
          case 503:
            r9 = r10[77];
            r9.value = r1;
            r12 = r10[78];
            if (r3) { block = 541; continue; }
            r0 = 1;
            r12.value = r0;
            r9 = r10[79];
            r9.value = r0;
            return r4;
          case 541:
            r12.value = r1;
            r19 = r10[79];
            r19.value = r1;
            r9 = env.p;
            r18 = r9[7];
            r20 = r18.withTiming;
            r18 = {duration: null};
            r3 = r9[28];
            r18.duration = r3;
            r0 = 1;
            r18 = Reflect.apply(r20, r4, [r0, r18]);
            r19.value = r18;
            r18 = r9[7];
            r18 = r18.withDelay;
            r9 = r9[7];
            r19 = r9.withTiming;
            r9 = {duration: null};
            r9.duration = r3;
            r9 = Reflect.apply(r19, r4, [r0, r9]);
            r0 = 80;
            r9 = Reflect.apply(r18, r4, [r0, r9]);
            r12.value = r9;
            return r4;
          case 652:
            r9 = r8.x;
            r17.value = r9;
            r9 = r8.y;
            r16.value = r9;
            r9 = r8.width;
            r14.value = r9;
            r8 = r8.height;
            r11.value = r8;
            r8 = r10[77];
            r0 = 1;
            r8.value = r0;
            r8 = r10[78];
            r8.value = r1;
            r8 = r10[79];
            r8.value = r1;
            r3 = true;
            r7 = Reflect.apply(r7, r4, [r3]);
            r7 = env.p;
            r9 = r7[7];
            r12 = r9.withTiming;
            r9 = r7[39];
            r12 = Reflect.apply(r12, r4, [r1, r9]);
            r17.value = r12;
            r12 = r7[7];
            r12 = r12.withTiming;
            r12 = Reflect.apply(r12, r4, [r1, r9]);
            r16.value = r12;
            r12 = r7[7];
            r12 = r12.withTiming;
            r12 = Reflect.apply(r12, r4, [r15, r9]);
            r14.value = r12;
            r12 = r7[7];
            r12 = r12.withTiming;
            r15 = r7[42];
            r14 = [];
            r14[0] = r15;
            r15 = r7[7];
            r15 = r15.runOnJS;
            r14[1] = r15;
            r10 = r10[90];
            r14[2] = r10;
            r10 = H.scope(null);
            r10[0] = r4;
            r10[1] = r4;
            r18 = r14;
            r15 = H.begin(r18);
            r14 = r18;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r14 = r15;
            r3 = r14 === r4;
            r14 = void 0;
            if (r3) { block = 895; continue; }
            r14 = r16;
          case 895:
            r17 = void 0;
            if (r3) { block = 928; continue; }
            r16 = r18;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r19 = r15;
            r6 = r19 === r4;
            r17 = void 0;
            r3 = r6;
            if (r6) { block = 928; continue; }
            r17 = r16;
            r3 = r6;
          case 928:
            r10[0] = r17;
            r16 = void 0;
            if (r3) { block = 962; continue; }
            step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
            r19 = r15;
            r6 = r19 === r4;
            r16 = void 0;
            r3 = r6;
            if (r6) { block = 962; continue; }
            r16 = r18;
            r3 = r6;
          case 962:
            r10[1] = r16;
            if (r3) { block = 972; continue; }
            H.close(r15, false);
          case 972:
            r10 = make36657(r10);
            r15 = [];
            r15[0] = r17;
            r15[1] = r16;
            r10.__closure = r15;
            r1 = 9000720503407.0;
            r10.__workletHash = r1;
            r10.__initData = r14;
            r10 = Reflect.apply(r12, r4, [r13, r9, r10]);
            r11.value = r10;
            r7 = r7[7];
            r7 = r7.withTiming;
            r7 = Reflect.apply(r7, r4, [r0, r9]);
            r8.value = r7;
            return r4;
          case 1054:
            r4 = void 0;
            return r4;
        }
      }
    }, env);
  }

  // F23037
  function make23037(env) {
    return H.capture(function fn23037() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[52];
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r1 = r1[93];
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F23038
  function make23038(env) {
    return H.capture(function fn23038() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[19];
      r2 = "saved";
      if (!(!(r4 === r2))) {
        r2 = H.scope(env);
        r4 = globalThis;
        r4 = H.globalValue("setTimeout");
        r5 = env.p;
        r1 = r5[20];
        r0 = void 0;
        r3 = make31935(r3);
        r3 = Reflect.apply(r4, r0, [r3, r1]);
        r2[0] = r3;
        r2 = make31936(r2);
        return r2;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23039 · step
  function make23039(env) {
    return H.capture(function step(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[16];
      const value2 = make31937(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F23040
  function make23040(env) {
    return H.capture(function fn23040() {
      const value = env[62];
      value.value = false;
      return void 0;
    }, env);
  }

  // F23041 · save
  function make23041(env) {
    return H.capture(function save() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[10];
      if (!(r3)) {
        r3 = r2[12];
        if (!(r3)) {
          r3 = r2[19];
          r4 = "idle";
          if (!(!(r3 === r4))) {
            r3 = r2[22];
            if (!(!(r3 === r4))) {
              r3 = r2[49];
              if (r3) {
                r3 = r2[21];
                r1 = null;
                r0 = void 0;
                r3 = Reflect.apply(r3, r0, [r1]);
                r4 = r2[20];
                r3 = "saving";
                r3 = Reflect.apply(r4, r0, [r3]);
                r3 = env.p;
                r3 = r3[2];
                r3 = r3.default;
                r2 = make31938(r2);
                r2 = Reflect.apply(r3, r0, [r2]);
                r2 = Reflect.apply(r2, r0, []);
                return r0;
              }
            }
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23042 · share
  function make23042(env) {
    return H.capture(function share() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[10];
      if (!(r3)) {
        r3 = r2[12];
        if (!(r3)) {
          r3 = r2[19];
          r4 = "idle";
          if (!(!(r3 === r4))) {
            r3 = r2[22];
            if (!(!(r3 === r4))) {
              r3 = r2[49];
              if (r3) {
                r3 = r2[21];
                r1 = null;
                r0 = void 0;
                r3 = Reflect.apply(r3, r0, [r1]);
                r4 = r2[23];
                r3 = "sharing";
                r3 = Reflect.apply(r4, r0, [r3]);
                r3 = env.p;
                r3 = r3[2];
                r3 = r3.default;
                r2 = make31939(r2);
                r2 = Reflect.apply(r3, r0, [r2]);
                r2 = Reflect.apply(r2, r0, []);
                return r0;
              }
            }
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23043
  function make23043(env) {
    return H.capture(function fn23043() {
      const value = env[28];
      return value(true);
    }, env);
  }

  // F23044
  function make23044(env) {
    return H.capture(function fn23044(arg1, arg2) {
      const value = env[95];
      return value + arg2;
    }, env);
  }

  // F23045 · save
  function make23045(env) {
    return H.capture(function save(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = env;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[29];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r5 = r1.saveImageBookmark;
      r4 = r6[50];
      r1 = r6[49];
      if (!(r1)) {
        r1 = r6[39];
      }
      r7 = arg1;
      r2 = {uri: null, sourceUri: null, name: null};
      r2.uri = r1;
      r1 = r6[39];
      r2.sourceUri = r1;
      r1 = r6[3];
      r2.name = r1;
      r1 = {api: null};
      r6 = r6[4];
      r1.api = r6;
      r11 = void 0;
      r10 = r4;
      r9 = r2;
      r8 = r1;
      r1 = Reflect.apply(r5, r11, [r10, r9, r8, r7]);
      return r1;
    }, env);
  }

  // F23046
  function make23046(env) {
    return H.capture(function fn23046() {
      const value = env[28];
      return value(false);
    }, env);
  }

  // F23047
  function make23047(env) {
    return H.capture(function fn23047(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r5 = env;
      r12 = arg1;
      r6 = r5[37];
      if (!(r6)) {
        r8 = r5[39];
      } else {
        r8 = r6[r12];
      }
      r9 = H.scope(env);
      r9[0] = r8;
      r7 = r5[48];
      if (!(typeof r7 === "function")) {
        r20 = "Trying to call a non-function";
        r7 = H.invalid(r20);
      }
      if (!(r6)) {
        r7 = r5[39];
      } else {
        r7 = r6[r12];
      }
      r10 = env.p;
      r15 = r10[0];
      r11 = r10[1];
      r6 = r11[18];
      r1 = void 0;
      r6 = Reflect.apply(r15, r1, [r6]);
      r6 = r6.parseLocalImageUrl;
      r6 = Reflect.apply(r6, r1, [r7]);
      r13 = r7;
      if (r6) {
        r6 = r5[38];
        if (!(r12 === r6)) {
          if (!(r12 < r6)) {
            r6 = r5[47];
          } else {
            r6 = r5[46];
          }
        } else {
          r6 = r5[45];
        }
        r6 = r6.uri;
        r2 = null;
        if (!(!(r6 == r2))) {
          r6 = "";
        }
        r13 = r6;
      }
      r6 = r5[38];
      r7 = r5[26];
      r14 = r7[r8];
      r4 = null;
      if (!(!(r14 == r4))) {
        r14 = 1;
      }
      if (!(r13)) {
        return r4;
      }
      r2 = r12 === r6;
      r6 = r11[31];
      r6 = Reflect.apply(r15, r1, [r6]);
      r8 = r6.imageSourceUri;
      r7 = r13;
      if (r2) {
        r6 = r11[32];
        r6 = Reflect.apply(r15, r1, [r6]);
        r16 = r6.retryImageUri;
        r6 = r5[14];
        r7 = Reflect.apply(r16, r1, [r13, r6]);
      }
      r6 = "android";
      r17 = Reflect.apply(r8, r1, [r7, r6]);
      r6 = r10[9];
      r8 = r6.jsx;
      r6 = r10[7];
      r6 = r6.default;
      r7 = r6.Image;
      r6 = {source: null, resizeMode: "contain", resizeMethod: null, fadeDuration: 0, style: null, onLoad: null, onError: null, accessibilityLabel: null};
      r16 = {uri: null};
      r16.uri = r17;
      r6.source = r16;
      r11 = r11[33];
      r11 = Reflect.apply(r15, r1, [r11]);
      r11 = r11.imageDecodeResizeMethod;
      r3 = false;
      r11 = Reflect.apply(r11, r1, [r13, r3]);
      r6.resizeMethod = r11;
      r10 = r10[65];
      r11 = r10.image;
      r10 = [];
      r10[0] = r11;
      r11 = {left: null, width: null, height: null};
      r13 = r5[6];
      r15 = r12 * r13;
      r11.left = r15;
      r11.width = r13;
      r13 = r5[7];
      r11.height = r13;
      r10[1] = r11;
      if (!(r2)) {
        r0 = 1;
        r11 = null;
        if (!(r14 === r0)) {
          r13 = {transform: null};
          r15 = {scale: null};
          r15.scale = r14;
          r14 = [];
          r14[0] = r15;
          r13.transform = r14;
          r11 = r13;
        }
      } else {
        r11 = r5[94];
      }
      r10[2] = r11;
      r6.style = r10;
      r10 = make31957(r9);
      r6.onLoad = r10;
      r9 = make31958(r9);
      r6.onError = r9;
      r9 = void 0;
      if (r2) {
        r10 = r5[3];
        if (!(!(r10 == r4))) {
          r13 = r5[9];
          r11 = "chat.image.preview";
          r10 = Reflect.apply(r13, r1, [r11]);
        }
        r9 = r10;
      }
      r6.accessibilityLabel = r9;
      r0 = 0;
      r11 = 0;
      if (r2) {
        r5 = r5[14];
        r2 = r5 > r0;
        r11 = 0;
        if (r2) {
          r11 = r5;
        }
      }
      r5 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r10 = r5.concat;
      r9 = ":";
      r5 = "";
      r5 = Reflect.apply(r10, r5, [r12, r9, r11]);
      r5 = Reflect.apply(r8, r1, [r7, r6, r5]);
      return r5;
    }, env);
  }

  // F23048 · onPress
  function make23048(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[40];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      if (!(r3)) {
        return r0;
      }
      r3 = r2[11];
      r1 = true;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = r2[13];
      r1 = false;
      r3 = Reflect.apply(r3, r0, [r1]);
      r4 = r2[15];
      r3 = make31959(r0);
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r2[51];
      if (r3) {
        r4 = r2[45];
        r3 = r4.retry;
        r5 = Reflect.apply(r3, r4, [r1]);
        r4 = r5.then;
        r3 = make31960(r2);
        r4 = Reflect.apply(r4, r5, [r3]);
        r3 = r4.catch;
        r2 = make31961(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r0;
    }, env);
  }

  // F23049 · onPress
  function make23049(env) {
    return H.capture(function onPress() {
      const value = env[28];
      return value(false);
    }, env);
  }

  // F31931
  function make31931(env) {
    return H.capture(function fn31931() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r3 = H.scope(env);
      r7 = env.p;
      r4 = r7[35];
      r2 = null;
      r4.current = r2;
      r4 = r7[53];
      r5 = r4.current;
      r3[0] = r5;
      r4 = r5.visible;
      if (r4) {
        r4 = r5.failed;
        if (!(r4)) {
          r6 = env.p.p;
          r10 = r6[0];
          r4 = r6[1];
          r8 = r4[19];
          r0 = void 0;
          r8 = Reflect.apply(r10, r0, [r8]);
          r9 = r8.isRegionSource;
          r8 = r5.uri;
          r8 = Reflect.apply(r9, r0, [r8]);
          if (r8) {
            r8 = r5.width;
            if (r8) {
              r8 = r5.height;
              if (r8) {
                r8 = r7[31];
                r11 = r8.current;
                r9 = r11.get;
                r8 = r5.source;
                r11 = Reflect.apply(r9, r11, [r8]);
                if (!(r11)) {
                  return r0;
                }
                r9 = {width: null, height: null};
                r8 = r5.width;
                r9.width = r8;
                r8 = r5.height;
                r9.height = r8;
                r7 = r7[36];
                r7 = r7.current;
                if (!(r7)) {
                  return r0;
                }
                r8 = {scale: null, baseScale: null, offsetX: null, offsetY: null, scrollY: null};
                r12 = r7.scale;
                r12 = r12.value;
                r8.scale = r12;
                r12 = r7.longScale;
                r12 = r12.value;
                r8.baseScale = r12;
                r12 = r7.scale;
                r12 = r12.value;
                r1 = r6[10];
                r1 = r12 > r1;
                r12 = 0;
                if (r1) {
                  r13 = r7.translateX;
                  r12 = r13.value;
                }
                r8.offsetX = r12;
                r12 = r7.translateY;
                r12 = r12.value;
                r8.offsetY = r12;
                r7 = r7.longScrollY;
                r7 = r7.value;
                r8.scrollY = r7;
                r7 = r4[20];
                r7 = Reflect.apply(r10, r0, [r7]);
                r7 = r7.needsRegion;
                r7 = Reflect.apply(r7, r0, [r11, r9, r8]);
                if (!(r7)) {
                  return r0;
                }
                r7 = r4[20];
                r7 = Reflect.apply(r10, r0, [r7]);
                r7 = r7.visibleSourceRect;
                r7 = Reflect.apply(r7, r0, [r11, r9, r8]);
                if (!(r7)) {
                  return r0;
                }
                r6 = r6[4];
                r8 = r6.PixelRatio;
                r2 = r8 == r2;
                r11 = void 0;
                if (!(r2)) {
                  r11 = r8.get;
                }
                r8 = 1;
                if (!(!(typeof r11 === "function"))) {
                  r11 = r6.PixelRatio;
                  r6 = r11.get;
                  r8 = Reflect.apply(r6, r11, []);
                }
                r6 = r4[19];
                r6 = Reflect.apply(r10, r0, [r6]);
                r6 = r6.decodeImageRegion;
                r5 = r5.uri;
                r4 = r4[20];
                r4 = Reflect.apply(r10, r0, [r4]);
                r4 = r4.regionOutputSide;
                r4 = Reflect.apply(r4, r0, [r9, r8]);
                r5 = Reflect.apply(r6, r0, [r5, r7, r4]);
                r4 = r5.then;
                r3 = make36654(r3);
                r3 = Reflect.apply(r4, r5, [r3]);
                return r0;
              }
            }
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31932
  function make31932(env) {
    return H.capture(function fn31932(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F31933
  function make31933(env) {
    return H.capture(function fn31933() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[87];
      r0 = null;
      r3.current = r0;
      r3 = r2[62];
      r3 = r3.value;
      if (!(r3)) {
        r3 = r2[25];
        r1 = false;
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r1]);
        return r0;
      }
      r2 = r2[88];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F31934
  function make31934(env) {
    return H.capture(function fn31934() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[84];
      r0 = null;
      r3.current = r0;
      r3 = r2[83];
      r4 = r3.current;
      r0 = void 0;
      if (!(r4)) {
        return r0;
      }
      r1 = false;
      r3.current = r1;
      r2 = r2[89];
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F31935
  function make31935(env) {
    return H.capture(function fn31935() {
      const value = env[20];
      return value("idle");
    }, env);
  }

  // F31936
  function make31936(env) {
    return H.capture(function fn31936() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F31937
  function make31937(env) {
    return H.capture(function fn31937(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg1;
      r2 = env.p;
      r6 = r2[37];
      if (!(r6)) {
        return r7;
      }
      r2 = env;
      r5 = globalThis;
      r4 = H.globalValue("Math");
      r3 = r4.min;
      r6 = r6.length;
      r0 = 1;
      r0 = r6 - r0;
      r6 = H.globalValue("Math");
      r5 = r6.max;
      r2 = r2[0];
      r2 = r7 + r2;
      r1 = 0;
      r2 = Reflect.apply(r5, r6, [r1, r2]);
      r2 = Reflect.apply(r3, r4, [r0, r2]);
      return r2;
    }, env);
  }

  // F31938
  function make31938(env) {
    return H.capture(function fn31938() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36658(scope));
    }, env);
  }

  // F31939
  function make31939(env) {
    return H.capture(function fn31939() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36659(scope));
    }, env);
  }

  // F31940 · ImageViewerTsx4
  function make31940(env) {
    return H.capture(function ImageViewerTsx4() {
      const value = env[0];
      const value2 = env[1];
      const get_value = value2.value;
      value.value = get_value;
      const value3 = env[2];
      const value4 = env[3];
      const value5 = value3(value4);
      value5();
      return void 0;
    }, env);
  }

  // F31941 · ImageViewerTsx5
  function make31941(env) {
    return H.capture(function ImageViewerTsx5(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r9 = env;
      r1 = r9[0];
      r1 = r1.value;
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = arg1;
      r2 = r9[1];
      r6 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.min;
      r3 = r9[2];
      r8 = H.globalValue("Math");
      r7 = r8.max;
      r6 = r9[3];
      r9 = r9[4];
      r9 = r9.value;
      r1 = r1.scale;
      r1 = r9 * r1;
      r1 = Reflect.apply(r7, r8, [r6, r1]);
      r1 = Reflect.apply(r4, r5, [r3, r1]);
      r2.value = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31942 · ImageViewerTsx6
  function make31942(env) {
    return H.capture(function ImageViewerTsx6() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r5 = env;
      r6 = r5[0];
      r4 = r5[1];
      r3 = void 0;
      r4 = Reflect.apply(r6, r3, [r4]);
      r4 = Reflect.apply(r4, r3, []);
      r4 = r5[2];
      r7 = r4.value;
      r6 = r5[3];
      if (!(r7 <= r6)) {
        r13 = globalThis;
        r7 = H.globalValue("Math");
        r6 = r7.max;
        r8 = r5[8];
        r9 = r8.value;
        r8 = r4.value;
        r9 = r9 * r8;
        r8 = r5[9];
        r8 = r9 - r8;
        r0 = 2;
        r2 = r8 / r0;
        r1 = 0;
        r11 = Reflect.apply(r6, r7, [r1, r2]);
        r7 = H.globalValue("Math");
        r6 = r7.max;
        r8 = r5[10];
        r9 = r8.value;
        r8 = r4.value;
        r9 = r9 * r8;
        r8 = r5[11];
        r8 = r9 - r8;
        r0 = r8 / r0;
        r7 = Reflect.apply(r6, r7, [r1, r0]);
        r6 = r5[12];
        r6 = r6.value;
        r4 = r4.value;
        r12 = r6 * r4;
        r9 = r5[4];
        r8 = r5[5];
        r10 = H.globalValue("Math");
        r6 = r10.min;
        r16 = H.globalValue("Math");
        r15 = r16.max;
        r14 = -r11;
        r4 = r9.value;
        r4 = Reflect.apply(r15, r16, [r14, r4]);
        r10 = Reflect.apply(r6, r10, [r11, r4]);
        r4 = r5[6];
        r6 = r4.page;
        r6 = Reflect.apply(r8, r3, [r10, r6]);
        r9.value = r6;
        r6 = r5[7];
        r11 = H.globalValue("Math");
        r10 = r11.min;
        r9 = r7 - r12;
        r14 = H.globalValue("Math");
        r13 = r14.max;
        r7 = -r7;
        r12 = r7 - r12;
        r7 = r6.value;
        r7 = Reflect.apply(r13, r14, [r12, r7]);
        r7 = Reflect.apply(r10, r11, [r9, r7]);
        r4 = r4.page;
        r4 = Reflect.apply(r8, r3, [r7, r4]);
        r6.value = r4;
        return r3;
      }
      r8 = r5[4];
      r6 = r5[5];
      r4 = r5[6];
      r7 = r4.page;
      r0 = 0;
      r7 = Reflect.apply(r6, r3, [r0, r7]);
      r8.value = r7;
      r5 = r5[7];
      r4 = r4.page;
      r4 = Reflect.apply(r6, r3, [r0, r4]);
      r5.value = r4;
      return r3;
    }, env);
  }

  // F31943 · ImageViewerTsx7
  function make31943(env) {
    return H.capture(function ImageViewerTsx7() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value(value2);
      value3();
      const value4 = env[2];
      const value5 = value(value4);
      value5();
      const value6 = env[3];
      const value7 = env[4];
      const get_value = value7.value;
      value6.value = get_value;
      const value8 = env[5];
      const value9 = env[6];
      const get_value2 = value9.value;
      value8.value = get_value2;
      const value10 = env[7];
      const value11 = env[8];
      const get_value3 = value11.value;
      value10.value = get_value3;
      const value12 = env[9];
      value12.value = 0;
      const value13 = env[10];
      const value14 = env[11];
      value13(value14);
      const value15 = env[12];
      const get_value4 = value14.value;
      value15.value = get_value4;
      const value16 = env[13];
      value16.value = false;
      const value17 = env[14];
      value17.value = false;
      const value18 = env[15];
      value18.value = false;
      const value19 = env[16];
      value19.value = 0;
      const value20 = env[17];
      value20.value = 0;
      const value21 = env[18];
      value21.value = 0;
      return void 0;
    }, env);
  }

  // F31944 · ImageViewerTsx8
  function make31944(env) {
    return H.capture(function ImageViewerTsx8(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r10 = arg1;
            r13 = r6[0];
            r8 = r13.value;
            r7 = r6[1];
            if (r8 > r7) { block = 528; continue; }
            r7 = r6[18];
            r8 = r7.value;
            r1 = 0;
            if (!(r8 === r1)) { block = 121; continue; }
            r8 = globalThis;
            r12 = H.globalValue("Math");
            r11 = r12.abs;
            r9 = r10.translationX;
            r9 = Reflect.apply(r11, r12, [r9]);
            r12 = H.globalValue("Math");
            r11 = r12.abs;
            r8 = r10.translationY;
            r8 = Reflect.apply(r11, r12, [r8]);
            r11 = r6[19];
            if (!(r9 < r11)) { block = 102; continue; }
            if (r8 < r11) { block = 524; continue; }
          case 102:
            r3 = r9 >= r8;
            r0 = 2;
            if (!r3) { block = 115; continue; }
            r0 = 1;
          case 115:
            r7.value = r0;
          case 121:
            r8 = r7.value;
            r0 = 2;
            if (!(r8 === r0)) { block = 419; continue; }
            r8 = globalThis;
            r12 = H.globalValue("Math");
            r11 = r12.abs;
            r9 = r10.translationX;
            r11 = Reflect.apply(r11, r12, [r9]);
            r14 = H.globalValue("Math");
            r12 = r14.abs;
            r9 = r10.translationY;
            r12 = Reflect.apply(r12, r14, [r9]);
            r9 = r6[19];
            r9 = r12 + r9;
            if (r11 > r9) { block = 378; continue; }
            r9 = r6[22];
            r9 = r9.value;
            r0 = 1;
            if (r9 === r0) { block = 245; continue; }
            r9 = r6[21];
            r3 = true;
            r9.value = r3;
            r11 = r6[10];
            r9 = r10.translationY;
            r11.value = r9;
            r3 = void 0;
            return r3;
          case 245:
            r9 = r6[23];
            r11 = r9.value;
            r9 = r10.translationY;
            r9 = r11 + r9;
            r11 = r6[24];
            r14 = r11.value;
            r12 = H.globalValue("Math");
            r11 = r12.min;
            r16 = H.globalValue("Math");
            r15 = r16.max;
            r8 = -r14;
            r8 = Reflect.apply(r15, r16, [r8, r9]);
            r8 = Reflect.apply(r11, r12, [r14, r8]);
            r11 = r6[9];
            r11.value = r8;
            r11 = r9 - r8;
            r9 = r6[20];
            r3 = r11 > r1;
            r8 = 0;
            if (!r3) { block = 340; continue; }
            r8 = r11;
          case 340:
            r9.value = r8;
            r8 = r6[21];
            r8.value = r3;
            r9 = r6[10];
            r8 = 0;
            if (!r3) { block = 368; continue; }
            r8 = r11;
          case 368:
            r9.value = r8;
            r3 = void 0;
            return r3;
          case 378:
            r0 = 1;
            r7.value = r0;
            r7 = r6[10];
            r7.value = r1;
            r7 = r6[20];
            r7.value = r1;
            r7 = r6[21];
            r3 = false;
            r7.value = r3;
          case 419:
            r7 = r6[21];
            r3 = false;
            r7.value = r3;
            r11 = r10.translationX;
            r3 = r11 > r1;
            if (!r3) { block = 454; continue; }
            r7 = r6[11];
            r4 = null;
            r3 = r7 === r4;
          case 454:
            if (r3) { block = 477; continue; }
            r4 = r11 < r1;
            if (!r4) { block = 474; continue; }
            r7 = r6[12];
            r5 = null;
            r4 = r7 === r5;
          case 474:
            r3 = r4;
          case 477:
            r8 = r6[16];
            r7 = r6[25];
            r9 = r7.value;
            r7 = r11;
            if (!r3) { block = 510; continue; }
            r1 = 0.28;
            r7 = r11 * r1;
          case 510:
            r7 = r9 + r7;
            r8.value = r7;
            r3 = void 0;
            return r3;
          case 524:
            r3 = void 0;
            return r3;
          case 528:
            r7 = globalThis;
            r11 = H.globalValue("Math");
            r8 = r11.max;
            r9 = r6[2];
            r12 = r9.value;
            r9 = r13.value;
            r12 = r12 * r9;
            r9 = r6[3];
            r12 = r12 - r9;
            r0 = 2;
            r2 = r12 / r0;
            r1 = 0;
            r16 = Reflect.apply(r8, r11, [r1, r2]);
            r11 = H.globalValue("Math");
            r8 = r11.max;
            r12 = r6[4];
            r14 = r12.value;
            r12 = r13.value;
            r14 = r14 * r12;
            r12 = r6[5];
            r12 = r14 - r12;
            r0 = r12 / r0;
            r12 = Reflect.apply(r8, r11, [r1, r0]);
            r8 = r6[6];
            r11 = r8.value;
            r8 = r10.translationX;
            r11 = r11 + r8;
            r8 = r6[7];
            r14 = r8.value;
            r8 = r10.translationY;
            r19 = r14 + r8;
            r15 = H.globalValue("Math");
            r14 = r15.min;
            r18 = H.globalValue("Math");
            r17 = r18.max;
            r8 = -r16;
            r8 = Reflect.apply(r17, r18, [r8, r11]);
            r8 = Reflect.apply(r14, r15, [r16, r8]);
            r14 = r6[8];
            r14.value = r8;
            r14 = r6[9];
            r14 = r14.value;
            r13 = r13.value;
            r20 = r14 * r13;
            r13 = r6[10];
            r16 = H.globalValue("Math");
            r15 = r16.min;
            r14 = r12 - r20;
            r18 = H.globalValue("Math");
            r17 = r18.max;
            r12 = -r12;
            r12 = r12 - r20;
            r12 = Reflect.apply(r17, r18, [r12, r19]);
            r12 = Reflect.apply(r15, r16, [r14, r12]);
            r13.value = r12;
            r8 = r11 - r8;
            if (r8 > r1) { block = 807; continue; }
            r11 = r6[12];
            r3 = null;
            r3 = r11 !== r3;
            block = 817; continue;
          case 807:
            r11 = r6[11];
            r4 = null;
            r3 = r11 !== r4;
          case 817:
            r12 = r10.translationX;
            r11 = r6[13];
            r14 = H.globalValue("Math");
            r13 = r14.abs;
            r13 = Reflect.apply(r13, r14, [r12]);
            r15 = H.globalValue("Math");
            r14 = r15.abs;
            r10 = r10.translationY;
            r10 = Reflect.apply(r14, r15, [r10]);
            r4 = r13 > r10;
            r10 = 0;
            if (!r4) { block = 877; continue; }
            r10 = r12;
          case 877:
            r11.value = r10;
            if (!r3) { block = 910; continue; }
            r10 = H.globalValue("Math");
            r7 = r10.abs;
            r10 = Reflect.apply(r7, r10, [r8]);
            r7 = r6[14];
            if (r10 > r7) { block = 952; continue; }
          case 910:
            r7 = r6[15];
            r10 = r7.value;
            if (r10 === r1) { block = 987; continue; }
            r7.value = r1;
            r10 = r6[16];
            r7 = r6[17];
            r7 = -r7;
            r7 = r7 * r9;
            r10.value = r7;
            block = 987; continue;
          case 952:
            r7 = r6[15];
            r7.value = r8;
            r7 = r6[16];
            r6 = r6[17];
            r6 = -r6;
            r6 = r6 * r9;
            r6 = r6 + r8;
            r7.value = r6;
          case 987:
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F31945 · ImageViewerTsx14
  function make31945(env) {
    return H.capture(function ImageViewerTsx14(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r17 = arg1;
            r13 = r10[0];
            r9 = r13.value;
            r14 = r10[1];
            if (r9 > r14) { block = 1594; continue; }
            r9 = r10[26];
            r9 = r9.value;
            r0 = 1;
            if (!(r9 === r0)) { block = 61; continue; }
            r9 = r10[27];
            r9 = r9.value;
            r1 = 2;
            if (r9 === r1) { block = 1222; continue; }
          case 61:
            r9 = r10[29];
            r11 = r9.value;
            if (r11) { block = 732; continue; }
            r12 = r10[20];
            r16 = r10[13];
            r18 = r10[16];
            r11 = r18.page;
            r1 = 0;
            r5 = void 0;
            r11 = Reflect.apply(r16, r5, [r1, r11]);
            r12.value = r11;
            r11 = globalThis;
            r19 = H.globalValue("Math");
            r15 = r19.abs;
            r12 = r17.translationX;
            r15 = Reflect.apply(r15, r19, [r12]);
            r20 = H.globalValue("Math");
            r19 = r20.abs;
            r12 = r17.translationY;
            r12 = Reflect.apply(r19, r20, [r12]);
            if (r15 > r12) { block = 199; continue; }
            r15 = r10[12];
            r12 = r10[14];
            r19 = -r12;
            r12 = r10[15];
            r19 = r19 * r12;
            r12 = r18.page;
            r12 = Reflect.apply(r16, r5, [r19, r12]);
            r15.value = r12;
            return r5;
          case 199:
            r19 = H.globalValue("Math");
            r15 = r19.abs;
            r12 = r17.translationX;
            r15 = Reflect.apply(r15, r19, [r12]);
            r12 = r10[38];
            r6 = r15 > r12;
            r19 = H.globalValue("Math");
            r15 = r19.abs;
            r12 = r17.translationX;
            r15 = Reflect.apply(r15, r19, [r12]);
            r12 = r10[23];
            r4 = r15 > r12;
            if (!r4) { block = 292; continue; }
            r19 = H.globalValue("Math");
            r15 = r19.abs;
            r12 = r17.velocityX;
            r15 = Reflect.apply(r15, r19, [r12]);
            r12 = r10[24];
            r4 = r15 > r12;
          case 292:
            if (r6) { block = 337; continue; }
            if (r4) { block = 337; continue; }
            r15 = r10[12];
            r12 = r10[14];
            r19 = -r12;
            r12 = r10[15];
            r19 = r19 * r12;
            r12 = r18.page;
            r12 = Reflect.apply(r16, r5, [r19, r12]);
            r15.value = r12;
            return r5;
          case 337:
            r12 = r17.translationX;
            r4 = r12 > r1;
            if (!r4) { block = 356; continue; }
            r0 = -1;
          case 356:
            if (r0 < r1) { block = 372; continue; }
            r12 = r10[4];
            r4 = null;
            r4 = r12 !== r4;
            block = 382; continue;
          case 372:
            r12 = r10[3];
            r6 = null;
            r4 = r12 !== r6;
          case 382:
            if (r4) { block = 424; continue; }
            r15 = r10[12];
            r12 = r10[14];
            r19 = -r12;
            r12 = r10[15];
            r19 = r19 * r12;
            r12 = r18.page;
            r12 = Reflect.apply(r16, r5, [r19, r12]);
            r15.value = r12;
            return r5;
          case 424:
            r12 = r10[8];
            r4 = true;
            r12.value = r4;
            r12 = r10[9];
            r15 = H.globalValue("Date");
            r11 = r15.now;
            r11 = Reflect.apply(r11, r15, []);
            r12.value = r11;
            r11 = r10[14];
            r12 = r11 + r0;
            r11 = r10[15];
            r1 = -r12;
            r1 = r1 * r11;
            r11 = r10[10];
            r12 = r10[11];
            r12 = Reflect.apply(r11, r5, [r12]);
            r12 = Reflect.apply(r12, r5, [r0]);
            r12 = r10[12];
            r15 = {};
            r26 = r18.page;
            r27 = r15;
            r18 = H.spread(r27, r26);
            r18 = r17.velocityX;
            H.own(r15, "velocity", r18);
            r19 = r10[39];
            r18 = [];
            r18[0] = r19;
            r18[1] = r11;
            r11 = r10[18];
            r18[2] = r11;
            r11 = H.scope(null);
            r11[0] = r5;
            r11[1] = r5;
            r22 = r18;
            r19 = H.begin(r22);
            r18 = r22;
            step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
            r18 = r19;
            r4 = r18 === r5;
            r18 = void 0;
            if (r4) { block = 595; continue; }
            r18 = r20;
          case 595:
            r21 = void 0;
            if (r4) { block = 628; continue; }
            r20 = r22;
            step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
            r23 = r19;
            r6 = r23 === r5;
            r21 = void 0;
            r4 = r6;
            if (r6) { block = 628; continue; }
            r21 = r20;
            r4 = r6;
          case 628:
            r11[0] = r21;
            r20 = void 0;
            if (r4) { block = 662; continue; }
            step = H.next(r19); if (step) { r22 = step.value; } else { r19 = r22 = void 0; };
            r23 = r19;
            r6 = r23 === r5;
            r20 = void 0;
            r4 = r6;
            if (r6) { block = 662; continue; }
            r20 = r22;
            r4 = r6;
          case 662:
            r11[1] = r20;
            if (r4) { block = 672; continue; }
            H.close(r19, false);
          case 672:
            r11 = make38302(r11);
            r19 = [];
            r19[0] = r21;
            r19[1] = r20;
            r11.__closure = r19;
            r0 = 12901598323422.0;
            r11.__workletHash = r0;
            r11.__initData = r18;
            r11 = Reflect.apply(r16, r5, [r1, r15, r11]);
            r12.value = r11;
            return r5;
          case 732:
            r5 = false;
            r9.value = r5;
            r9 = globalThis;
            r15 = H.globalValue("Math");
            r12 = r15.abs;
            r11 = r17.translationY;
            r12 = Reflect.apply(r12, r15, [r11]);
            r11 = r10[30];
            r6 = r12 > r11;
            r15 = H.globalValue("Math");
            r12 = r15.abs;
            r11 = r17.translationY;
            r12 = Reflect.apply(r12, r15, [r11]);
            r11 = r10[31];
            r4 = r12 > r11;
            if (!r4) { block = 835; continue; }
            r15 = H.globalValue("Math");
            r12 = r15.abs;
            r11 = r17.velocityY;
            r12 = Reflect.apply(r12, r15, [r11]);
            r11 = r10[32];
            r4 = r12 > r11;
          case 835:
            r15 = H.globalValue("Math");
            r12 = r15.abs;
            r11 = r17.translationY;
            r12 = Reflect.apply(r12, r15, [r11]);
            r16 = H.globalValue("Math");
            r15 = r16.abs;
            r11 = r17.translationX;
            r11 = Reflect.apply(r15, r16, [r11]);
            r5 = r12 >= r11;
            if (r6) { block = 889; continue; }
            if (!r4) { block = 892; continue; }
          case 889:
            if (r5) { block = 931; continue; }
          case 892:
            r12 = r10[20];
            r15 = r10[13];
            r11 = r10[16];
            r11 = r11.page;
            r1 = 0;
            r5 = void 0;
            r11 = Reflect.apply(r15, r5, [r1, r11]);
            r12.value = r11;
            block = 1218; continue;
          case 931:
            r11 = r10[33];
            r5 = true;
            r11.value = r5;
            r11 = r17.translationY;
            r15 = H.globalValue("Math");
            r12 = r15.sign;
            r9 = r17.translationY;
            if (r9) { block = 976; continue; }
            r9 = r17.velocityY;
          case 976:
            r12 = Reflect.apply(r12, r15, [r9]);
            r9 = r10[34];
            r9 = r12 * r9;
            r16 = r11 + r9;
            r11 = r10[20];
            r15 = r10[13];
            r9 = r10[16];
            r12 = r9.page;
            r9 = r10[37];
            r18 = [];
            r18[0] = r9;
            r9 = r10[10];
            r18[1] = r9;
            r9 = r10[36];
            r18[2] = r9;
            r9 = H.scope(null);
            r5 = void 0;
            r9[0] = r5;
            r9[1] = r5;
            r22 = r18;
            r19 = H.begin(r22);
            r18 = r22;
            step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
            r18 = r19;
            r4 = r18 === r5;
            r18 = void 0;
            if (r4) { block = 1083; continue; }
            r18 = r20;
          case 1083:
            r21 = void 0;
            if (r4) { block = 1116; continue; }
            r20 = r22;
            step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
            r23 = r19;
            r6 = r23 === r5;
            r21 = void 0;
            r4 = r6;
            if (r6) { block = 1116; continue; }
            r21 = r20;
            r4 = r6;
          case 1116:
            r9[0] = r21;
            r20 = void 0;
            if (r4) { block = 1150; continue; }
            step = H.next(r19); if (step) { r22 = step.value; } else { r19 = r22 = void 0; };
            r23 = r19;
            r6 = r23 === r5;
            r20 = void 0;
            r4 = r6;
            if (r6) { block = 1150; continue; }
            r20 = r22;
            r4 = r6;
          case 1150:
            r9[1] = r20;
            if (r4) { block = 1160; continue; }
            H.close(r19, false);
          case 1160:
            r9 = make38301(r9);
            r19 = [];
            r19[0] = r21;
            r19[1] = r20;
            r9.__closure = r19;
            r1 = 13052505049887.0;
            r9.__workletHash = r1;
            r9.__initData = r18;
            r9 = Reflect.apply(r15, r5, [r16, r12, r9]);
            r11.value = r9;
          case 1218:
            r5 = void 0;
            return r5;
          case 1222:
            r11 = r10[28];
            r9 = r11.value;
            r1 = 0;
            r11.value = r1;
            r11 = r10[29];
            r5 = false;
            r11.value = r5;
            r11 = r10[30];
            r4 = r9 > r11;
            r11 = r10[31];
            r5 = r9 > r11;
            if (!r5) { block = 1302; continue; }
            r11 = globalThis;
            r15 = H.globalValue("Math");
            r12 = r15.abs;
            r11 = r17.velocityY;
            r12 = Reflect.apply(r12, r15, [r11]);
            r11 = r10[32];
            r5 = r12 > r11;
          case 1302:
            if (!(r9 > r1)) { block = 1312; continue; }
            if (r4) { block = 1349; continue; }
            if (r5) { block = 1349; continue; }
          case 1312:
            r11 = r10[20];
            r12 = r10[13];
            r9 = r10[16];
            r9 = r9.page;
            r5 = void 0;
            r9 = Reflect.apply(r12, r5, [r1, r9]);
            r11.value = r9;
            block = 1590; continue;
          case 1349:
            r9 = r10[33];
            r5 = true;
            r9.value = r5;
            r11 = r10[20];
            r16 = r10[13];
            r15 = r10[34];
            r9 = r10[16];
            r12 = r9.page;
            r9 = r10[35];
            r18 = [];
            r18[0] = r9;
            r9 = r10[10];
            r18[1] = r9;
            r9 = r10[36];
            r18[2] = r9;
            r9 = H.scope(null);
            r5 = void 0;
            r9[0] = r5;
            r9[1] = r5;
            r22 = r18;
            r19 = H.begin(r22);
            r18 = r22;
            step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
            r18 = r19;
            r4 = r18 === r5;
            r18 = void 0;
            if (r4) { block = 1455; continue; }
            r18 = r20;
          case 1455:
            r21 = void 0;
            if (r4) { block = 1488; continue; }
            r20 = r22;
            step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
            r23 = r19;
            r6 = r23 === r5;
            r21 = void 0;
            r4 = r6;
            if (r6) { block = 1488; continue; }
            r21 = r20;
            r4 = r6;
          case 1488:
            r9[0] = r21;
            r20 = void 0;
            if (r4) { block = 1522; continue; }
            step = H.next(r19); if (step) { r22 = step.value; } else { r19 = r22 = void 0; };
            r23 = r19;
            r6 = r23 === r5;
            r20 = void 0;
            r4 = r6;
            if (r6) { block = 1522; continue; }
            r20 = r22;
            r4 = r6;
          case 1522:
            r9[1] = r20;
            if (r4) { block = 1532; continue; }
            H.close(r19, false);
          case 1532:
            r9 = make38300(r9);
            r19 = [];
            r19[0] = r21;
            r19[1] = r20;
            r9.__closure = r19;
            r1 = 6646517534716.0;
            r9.__workletHash = r1;
            r9.__initData = r18;
            r9 = Reflect.apply(r16, r5, [r15, r12, r9]);
            r11.value = r9;
          case 1590:
            r5 = void 0;
            return r5;
          case 1594:
            r9 = r10[2];
            r11 = r9.value;
            r1 = 0;
            r5 = r11 > r1;
            r2 = 1;
            r0 = r2;
            if (!r5) { block = 1624; continue; }
            r0 = -1;
          case 1624:
            if (r0 < r1) { block = 1640; continue; }
            r9 = r10[4];
            r5 = null;
            r7 = r9 !== r5;
            block = 1650; continue;
          case 1640:
            r9 = r10[3];
            r5 = null;
            r7 = r9 !== r5;
          case 1650:
            r9 = globalThis;
            r15 = H.globalValue("Math");
            r12 = r15.abs;
            r15 = Reflect.apply(r12, r15, [r11]);
            r12 = r10[5];
            r6 = r15 > r12;
            r15 = H.globalValue("Math");
            r12 = r15.abs;
            r15 = Reflect.apply(r12, r15, [r11]);
            r12 = r10[6];
            r4 = r15 > r12;
            if (!r4) { block = 1733; continue; }
            r16 = H.globalValue("Math");
            r15 = r16.abs;
            r12 = r17.velocityX;
            r15 = Reflect.apply(r15, r16, [r12]);
            r12 = r10[7];
            r4 = r15 > r12;
          case 1733:
            r5 = r11 !== r1;
            if (!r5) { block = 1755; continue; }
            if (!r7) { block = 1755; continue; }
            if (r6) { block = 2327; continue; }
            if (r4) { block = 2327; continue; }
          case 1755:
            r11 = r10[21];
            r15 = r11.value;
            r4 = r15 > r1;
            if (!r4) { block = 1777; continue; }
            r2 = -1;
          case 1777:
            if (r2 < r1) { block = 1793; continue; }
            r11 = r10[4];
            r4 = null;
            r7 = r11 !== r4;
            block = 1803; continue;
          case 1793:
            r11 = r10[3];
            r4 = null;
            r7 = r11 !== r4;
          case 1803:
            r12 = H.globalValue("Math");
            r11 = r12.abs;
            r12 = Reflect.apply(r11, r12, [r15]);
            r11 = r10[22];
            r6 = r12 > r11;
            r12 = H.globalValue("Math");
            r11 = r12.abs;
            r12 = Reflect.apply(r11, r12, [r15]);
            r11 = r10[23];
            r4 = r12 > r11;
            if (!r4) { block = 1884; continue; }
            r15 = H.globalValue("Math");
            r12 = r15.abs;
            r11 = r17.velocityX;
            r12 = Reflect.apply(r12, r15, [r11]);
            r11 = r10[24];
            r4 = r12 > r11;
          case 1884:
            if (!r7) { block = 1893; continue; }
            if (r6) { block = 1947; continue; }
            if (r4) { block = 1947; continue; }
          case 1893:
            if (!r5) { block = 1943; continue; }
            r12 = r10[12];
            r16 = r10[13];
            r11 = r10[14];
            r15 = -r11;
            r11 = r10[15];
            r15 = r15 * r11;
            r11 = r10[16];
            r11 = r11.page;
            r5 = void 0;
            r11 = Reflect.apply(r16, r5, [r15, r11]);
            r12.value = r11;
          case 1943:
            r5 = void 0;
            return r5;
          case 1947:
            r11 = r10[8];
            r5 = true;
            r11.value = r5;
            r12 = r10[9];
            r15 = H.globalValue("Date");
            r11 = r15.now;
            r11 = Reflect.apply(r11, r15, []);
            r12.value = r11;
            r12 = r10[10];
            r11 = r10[11];
            r5 = void 0;
            r11 = Reflect.apply(r12, r5, [r11]);
            r11 = Reflect.apply(r11, r5, [r2]);
            r16 = r10[12];
            r15 = r10[13];
            r11 = r10[14];
            r18 = r11 + r2;
            r11 = r10[15];
            r2 = -r18;
            r2 = r2 * r11;
            r18 = {};
            r11 = r10[16];
            r26 = r11.page;
            r27 = r18;
            r19 = H.spread(r27, r26);
            r19 = r17.velocityX;
            H.own(r18, "velocity", r19);
            r20 = r10[25];
            r19 = [];
            r19[0] = r20;
            r19[1] = r12;
            r12 = r10[18];
            r19[2] = r12;
            r12 = H.scope(null);
            r12[0] = r5;
            r12[1] = r5;
            r23 = r19;
            r20 = H.begin(r23);
            r19 = r23;
            step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
            r19 = r20;
            r4 = r19 === r5;
            r19 = void 0;
            if (r4) { block = 2128; continue; }
            r19 = r21;
          case 2128:
            r22 = void 0;
            if (r4) { block = 2161; continue; }
            r21 = r23;
            step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
            r24 = r20;
            r6 = r24 === r5;
            r22 = void 0;
            r4 = r6;
            if (r6) { block = 2161; continue; }
            r22 = r21;
            r4 = r6;
          case 2161:
            r12[0] = r22;
            r21 = void 0;
            if (r4) { block = 2195; continue; }
            step = H.next(r20); if (step) { r23 = step.value; } else { r20 = r23 = void 0; };
            r24 = r20;
            r6 = r24 === r5;
            r21 = void 0;
            r4 = r6;
            if (r6) { block = 2195; continue; }
            r21 = r23;
            r4 = r6;
          case 2195:
            r12[1] = r21;
            if (r4) { block = 2205; continue; }
            H.close(r20, false);
          case 2205:
            r12 = make38299(r12);
            r20 = [];
            r20[0] = r22;
            r20[1] = r21;
            r12.__closure = r20;
            r3 = 3059892908701.0;
            r12.__workletHash = r3;
            r12.__initData = r19;
            r12 = Reflect.apply(r15, r5, [r2, r18, r12]);
            r16.value = r12;
            r12 = r11.page;
            r12 = Reflect.apply(r15, r5, [r14, r12]);
            r13.value = r12;
            r16 = r10[19];
            r12 = r11.page;
            r12 = Reflect.apply(r15, r5, [r1, r12]);
            r16.value = r12;
            r12 = r10[20];
            r11 = r11.page;
            r11 = Reflect.apply(r15, r5, [r1, r11]);
            r12.value = r11;
            return r5;
          case 2327:
            r11 = r10[8];
            r5 = true;
            r11.value = r5;
            r11 = r10[9];
            r12 = H.globalValue("Date");
            r9 = r12.now;
            r9 = Reflect.apply(r9, r12, []);
            r11.value = r9;
            r12 = r10[10];
            r9 = r10[11];
            r5 = void 0;
            r9 = Reflect.apply(r12, r5, [r9]);
            r9 = Reflect.apply(r9, r5, [r0]);
            r15 = r10[12];
            r11 = r10[13];
            r9 = r10[14];
            r16 = r9 + r0;
            r9 = r10[15];
            r0 = -r16;
            r0 = r0 * r9;
            r16 = {};
            r9 = r10[16];
            r26 = r9.page;
            r27 = r16;
            r18 = H.spread(r27, r26);
            r17 = r17.velocityX;
            H.own(r16, "velocity", r17);
            r18 = r10[17];
            r17 = [];
            r17[0] = r18;
            r17[1] = r12;
            r12 = r10[18];
            r17[2] = r12;
            r12 = H.scope(null);
            r12[0] = r5;
            r12[1] = r5;
            r21 = r17;
            r18 = H.begin(r21);
            r17 = r21;
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r17 = r18;
            r4 = r17 === r5;
            r17 = void 0;
            if (r4) { block = 2508; continue; }
            r17 = r19;
          case 2508:
            r20 = void 0;
            if (r4) { block = 2541; continue; }
            r19 = r21;
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r22 = r18;
            r6 = r22 === r5;
            r20 = void 0;
            r4 = r6;
            if (r6) { block = 2541; continue; }
            r20 = r19;
            r4 = r6;
          case 2541:
            r12[0] = r20;
            r19 = void 0;
            if (r4) { block = 2575; continue; }
            step = H.next(r18); if (step) { r21 = step.value; } else { r18 = r21 = void 0; };
            r22 = r18;
            r6 = r22 === r5;
            r19 = void 0;
            r4 = r6;
            if (r6) { block = 2575; continue; }
            r19 = r21;
            r4 = r6;
          case 2575:
            r12[1] = r19;
            if (r4) { block = 2585; continue; }
            H.close(r18, false);
          case 2585:
            r12 = make38298(r12);
            r18 = [];
            r18[0] = r20;
            r18[1] = r19;
            r12.__closure = r18;
            r2 = 3057226893253.0;
            r12.__workletHash = r2;
            r12.__initData = r17;
            r12 = Reflect.apply(r11, r5, [r0, r16, r12]);
            r15.value = r12;
            r12 = r9.page;
            r12 = Reflect.apply(r11, r5, [r14, r12]);
            r13.value = r12;
            r13 = r10[19];
            r12 = r9.page;
            r12 = Reflect.apply(r11, r5, [r1, r12]);
            r13.value = r12;
            r10 = r10[20];
            r9 = r9.page;
            r9 = Reflect.apply(r11, r5, [r1, r9]);
            r10.value = r9;
            return r5;
        }
      }
    }, env);
  }

  // F31946 · ImageViewerTsx15
  function make31946(env) {
    return H.capture(function ImageViewerTsx15() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r5 = r3[0];
      r4 = r3[1];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = Reflect.apply(r4, r1, []);
      r4 = r3[2];
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = Reflect.apply(r4, r1, []);
      r4 = r3[3];
      r2 = false;
      r4.value = r2;
      r4 = r3[4];
      r5 = r4.value;
      r0 = 0;
      if (!(r5 === r0)) {
        r4.value = r0;
        r4 = r3[5];
        r4 = r4.value;
        if (!(r4)) {
          r5 = r3[6];
          r7 = r3[7];
          r4 = r3[8];
          r6 = -r4;
          r4 = r3[9];
          r6 = r6 * r4;
          r4 = r3[10];
          r4 = r4.page;
          r4 = Reflect.apply(r7, r1, [r6, r4]);
          r5.value = r4;
        }
      }
      r4 = r3[11];
      r4 = r4.value;
      if (!(r4)) {
        r4 = r3[12];
        r5 = r4.value;
        r4 = r3[13];
        if (!(!(r5 <= r4))) {
          r5 = r3[14];
          r6 = r3[7];
          r4 = r3[10];
          r4 = r4.page;
          r4 = Reflect.apply(r6, r1, [r0, r4]);
          r5.value = r4;
        }
      }
      r4 = r3[5];
      r4 = r4.value;
      if (!(r4)) {
        r4 = r3[12];
        r5 = r4.value;
        r4 = r3[13];
        if (!(!(r5 <= r4))) {
          r5 = r3[6];
          r7 = r3[7];
          r4 = r3[8];
          r6 = -r4;
          r4 = r3[9];
          r6 = r6 * r4;
          r4 = r3[10];
          r4 = r4.page;
          r4 = Reflect.apply(r7, r1, [r6, r4]);
          r5.value = r4;
        }
      }
      r3 = r3[15];
      r3.value = r0;
      return r1;
    }, env);
  }

  // F31947 · ImageViewerTsx16
  function make31947(env) {
    return H.capture(function ImageViewerTsx16(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r6 = env;
      r5 = arg2;
      if (r5) {
        r8 = r6[0];
        r7 = r6[1];
        r4 = void 0;
        r7 = Reflect.apply(r8, r4, [r7]);
        r7 = Reflect.apply(r7, r4, []);
      }
      if (!(r5)) {
        r4 = void 0;
        return r4;
      }
      r15 = globalThis;
      r7 = H.globalValue("Date");
      r5 = r7.now;
      r7 = Reflect.apply(r5, r7, []);
      r5 = r6[2];
      r5 = r5.value;
      r7 = r7 - r5;
      r5 = r6[3];
      if (!(r7 < r5)) {
        r5 = r6[4];
        r5 = r5.value;
        if (!(r5)) {
          r4 = void 0;
          return r4;
        }
        r9 = r6[5];
        r5 = r9.value;
        r10 = r6[6];
        if (!(r5 > r10)) {
          r5 = arg1;
          r8 = H.globalValue("Math");
          r7 = r8.max;
          r11 = r6[11];
          r11 = r11.value;
          r12 = r6[12];
          r11 = r11 * r12;
          r13 = r6[13];
          r11 = r11 - r13;
          r2 = 2;
          r0 = r11 / r2;
          r1 = 0;
          r16 = Reflect.apply(r7, r8, [r1, r0]);
          r11 = H.globalValue("Math");
          r8 = r11.max;
          r7 = r6[14];
          r7 = r7.value;
          r14 = r7 * r12;
          r7 = r6[15];
          r14 = r14 - r7;
          r0 = r14 / r2;
          r8 = Reflect.apply(r8, r11, [r1, r0]);
          r0 = 1;
          r1 = r12 - r0;
          r11 = r5.x;
          r3 = r13 / r2;
          r3 = r11 - r3;
          r0 = r12 - r0;
          r5 = r5.y;
          r2 = r7 / r2;
          r2 = r5 - r2;
          r5 = r6[16];
          r5 = r5.value;
          r17 = r5 * r12;
          r11 = r6[7];
          r5 = r6[8];
          r7 = r5.panel;
          r4 = void 0;
          r7 = Reflect.apply(r11, r4, [r12, r7]);
          r9.value = r7;
          r12 = r6[9];
          r14 = H.globalValue("Math");
          r13 = r14.min;
          r19 = H.globalValue("Math");
          r18 = r19.max;
          r7 = -r16;
          r1 = -r1;
          r1 = r1 * r3;
          r7 = Reflect.apply(r18, r19, [r7, r1]);
          r13 = Reflect.apply(r13, r14, [r16, r7]);
          r7 = r5.panel;
          r7 = Reflect.apply(r11, r4, [r13, r7]);
          r12.value = r7;
          r7 = r6[10];
          r14 = H.globalValue("Math");
          r13 = r14.min;
          r12 = r8 - r17;
          r16 = H.globalValue("Math");
          r15 = r16.max;
          r8 = -r8;
          r8 = r8 - r17;
          r0 = -r0;
          r0 = r0 * r2;
          r8 = Reflect.apply(r15, r16, [r8, r0]);
          r8 = Reflect.apply(r13, r14, [r12, r8]);
          r5 = r5.panel;
          r5 = Reflect.apply(r11, r4, [r8, r5]);
          r7.value = r5;
          return r4;
        }
        r7 = r6[7];
        r5 = r6[8];
        r8 = r5.page;
        r4 = void 0;
        r8 = Reflect.apply(r7, r4, [r10, r8]);
        r9.value = r8;
        r9 = r6[9];
        r8 = r5.page;
        r0 = 0;
        r8 = Reflect.apply(r7, r4, [r0, r8]);
        r9.value = r8;
        r6 = r6[10];
        r5 = r5.page;
        r5 = Reflect.apply(r7, r4, [r0, r5]);
        r6.value = r5;
        return r4;
      }
      r4 = void 0;
      return r4;
    }, env);
  }

  // F31948 · ImageViewerTsx17
  function make31948(env) {
    return H.capture(function ImageViewerTsx17() {
      return void 0;
    }, env);
  }

  // F31949 · ImageViewerTsx18
  function make31949(env) {
    return H.capture(function ImageViewerTsx18() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value(value2);
      value3();
      return void 0;
    }, env);
  }

  // F31950 · ImageViewerTsx19
  function make31950(env) {
    return H.capture(function ImageViewerTsx19() {
      const value = {transform: null};
      const value2 = {translateX: null};
      const value3 = env[0];
      const get_value = value3.value;
      value2.translateX = get_value;
      const value4 = [];
      value4[0] = value2;
      const value5 = {translateY: null};
      const value6 = env[1];
      const get_value2 = value6.value;
      value5.translateY = get_value2;
      value4[1] = value5;
      value.transform = value4;
      return value;
    }, env);
  }

  // F31951 · ImageViewerTsx20
  function make31951(env) {
    return H.capture(function ImageViewerTsx20() {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r4 = env;
      r5 = r4[0];
      r2 = r5.value;
      r1 = r4[1];
      r0 = r2 > r1;
      r2 = 0;
      if (r0) {
        r1 = r4[2];
        r2 = r1.value;
      }
      r1 = {transform: null};
      r3 = {translateX: null};
      r3.translateX = r2;
      r2 = [];
      r2[0] = r3;
      r3 = {translateY: null};
      r6 = r4[3];
      r7 = r6.value;
      r6 = r5.value;
      r6 = r7 * r6;
      r3.translateY = r6;
      r2[1] = r3;
      r3 = {scale: null};
      r5 = r5.value;
      r4 = r4[4];
      r4 = r4.value;
      r4 = r5 * r4;
      r3.scale = r4;
      r2[2] = r3;
      r1.transform = r2;
      return r1;
    }, env);
  }

  // F31952 · ImageViewerTsx21
  function make31952(env) {
    return H.capture(function ImageViewerTsx21() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r3 = r2[0];
      r4 = r3.value;
      r3 = r2[1];
      if (!(r4 <= r3)) {
        r3 = r2[2];
        r3 = r3.value;
      } else {
        r4 = r2[2];
        r4 = r4.value;
        r8 = r2[3];
        r5 = globalThis;
        r7 = H.globalValue("Math");
        r6 = r7.abs;
        r5 = r2[4];
        r5 = r5.value;
        r12 = Reflect.apply(r6, r7, [r5]);
        r5 = r2[5];
        r6 = [0];
        r6[1] = r5;
        r5 = r2[6];
        r0 = 1;
        r0 = r0 - r5;
        r5 = [1];
        r5[1] = r0;
        r2 = r2[7];
        r9 = r2.CLAMP;
        r13 = void 0;
        r11 = r6;
        r10 = r5;
        r2 = Reflect.apply(r8, r13, [r12, r11, r10, r9]);
        r3 = r4 * r2;
      }
      r2 = {opacity: null};
      r2.opacity = r3;
      return r2;
    }, env);
  }

  // F31953 · ImageViewerTsx22
  function make31953(env) {
    return H.capture(function ImageViewerTsx22() {
      const value = {opacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      return value;
    }, env);
  }

  // F31954 · ImageViewerTsx23
  function make31954(env) {
    return H.capture(function ImageViewerTsx23() {
      const value = {opacity: null, left: null, top: null, width: null, height: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      const value3 = env[1];
      const get_value2 = value3.value;
      value.left = get_value2;
      const value4 = env[2];
      const get_value3 = value4.value;
      value.top = get_value3;
      const value5 = env[3];
      const get_value4 = value5.value;
      value.width = get_value4;
      const value6 = env[4];
      const get_value5 = value6.value;
      value.height = get_value5;
      return value;
    }, env);
  }

  // F31955 · ImageViewerTsx24
  function make31955(env) {
    return H.capture(function ImageViewerTsx24() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r8 = env;
      r5 = r8[0];
      r3 = r5.value;
      r0 = 0;
      r2 = r3 > r0;
      r6 = 1;
      r3 = r6;
      if (r2) {
        r4 = r8[1];
        r7 = r4.value;
        r4 = r5.value;
        r3 = r7 / r4;
      }
      r4 = globalThis;
      r10 = H.globalValue("Math");
      r4 = r10.min;
      r9 = r8[2];
      r7 = r8[3];
      r3 = r7 * r3;
      r10 = Reflect.apply(r4, r10, [r9, r3]);
      r4 = r8[4];
      r3 = r4.value;
      if (!(!(r3 > r6))) {
        r10 = r9;
      }
      r2 = r10 > r0;
      if (r2) {
        r3 = r8[1];
        r3 = r3.value;
        r6 = r3 / r10;
      }
      r3 = {left: null, top: null, transform: null};
      r8 = r8[1];
      r8 = r8.value;
      r8 = r8 - r9;
      r0 = 2;
      r1 = r8 / r0;
      r3.left = r1;
      r5 = r5.value;
      r5 = r5 - r7;
      r0 = r5 / r0;
      r3.top = r0;
      r5 = {scale: null};
      r4 = r4.value;
      r4 = r6 * r4;
      r5.scale = r4;
      r4 = [];
      r4[0] = r5;
      r3.transform = r4;
      return r3;
    }, env);
  }

  // F31956 · ImageViewerTsx25
  function make31956(env) {
    return H.capture(function ImageViewerTsx25() {
      const value = {opacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      return value;
    }, env);
  }

  // F31957 · onLoad
  function make31957(env) {
    return H.capture(function onLoad(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r5 = arg1;
      r4 = env.p;
      r6 = r4[29];
      r7 = r6.current;
      r6 = r7.add;
      r8 = env;
      r8 = r8[0];
      r6 = Reflect.apply(r6, r7, [r8]);
      r6 = r4[30];
      r7 = r6.current;
      r6 = r7.delete;
      r6 = Reflect.apply(r6, r7, [r8]);
      r6 = r5.nativeEvent;
      r6 = r6.source;
      r1 = null;
      r3 = r6 == r1;
      r2 = void 0;
      r7 = void 0;
      if (!(r3)) {
        r7 = r6.width;
      }
      if (!(!(r7 == r1))) {
        r7 = 0;
      }
      r5 = r5.nativeEvent;
      r5 = r5.source;
      r3 = r5 == r1;
      r6 = void 0;
      if (!(r3)) {
        r6 = r5.height;
      }
      if (!(!(r6 == r1))) {
        r6 = 0;
      }
      r0 = 0;
      r1 = r7 > r0;
      if (r1) {
        r1 = r6 > r0;
      }
      if (r1) {
        r5 = r4[31];
        r10 = r5.current;
        r9 = r10.set;
        r5 = {width: null, height: null};
        r5.width = r7;
        r5.height = r6;
        r5 = Reflect.apply(r9, r10, [r8, r5]);
        r11 = r4[6];
        r10 = r4[7];
        r3 = r7 > r0;
        r5 = 1;
        r9 = r5;
        if (r3) {
          r3 = r6 > r0;
          r9 = r5;
          if (r3) {
            r12 = env.p.p;
            r13 = r7 / r6;
            r14 = r12[0];
            r12 = r12[1];
            r12 = r12[10];
            r12 = Reflect.apply(r14, r2, [r12]);
            r12 = r12.MESSAGE_IMAGE_MIN_RATIO;
            r3 = r13 >= r12;
            r9 = r5;
            if (!(r3)) {
              r12 = globalThis;
              r14 = H.globalValue("Math");
              r13 = r14.min;
              r12 = r11 / r7;
              r10 = r10 / r6;
              r10 = Reflect.apply(r13, r14, [r12, r10]);
              r10 = r7 * r10;
              if (!(!(r10 > r0))) {
                r5 = r11 / r10;
              }
              r9 = r5;
            }
          }
        }
        r5 = H.scope(env);
        r5[0] = r9;
        r9 = r4[27];
        r5 = make36660(r5);
        r5 = Reflect.apply(r9, r2, [r5]);
      }
      r5 = r4[44];
      r5 = r5.current;
      if (!(!(r5 === r8))) {
        r5 = r4[11];
        r3 = false;
        r5 = Reflect.apply(r5, r2, [r3]);
        r5 = r4[13];
        r5 = Reflect.apply(r5, r2, [r3]);
        r5 = r4[41];
        r3 = true;
        r5 = Reflect.apply(r5, r2, [r3]);
        if (r1) {
          r5 = r4[86];
          r5 = Reflect.apply(r5, r2, [r7, r6]);
        }
        r5 = r4[91];
        r5 = Reflect.apply(r5, r2, []);
        r4 = r4[55];
        r4 = Reflect.apply(r4, r2, []);
        return r2;
      }
      return r2;
    }, env);
  }

  // F31958 · onError
  function make31958(env) {
    return H.capture(function onError() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env.p;
      r4 = r3[30];
      r6 = r4.current;
      r4 = r6.add;
      r5 = env;
      r5 = r5[0];
      r4 = Reflect.apply(r4, r6, [r5]);
      r4 = r3[44];
      r4 = r4.current;
      if (!(!(r4 === r5))) {
        r4 = r3[11];
        r1 = false;
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r1]);
        r4 = r3[13];
        r2 = true;
        r4 = Reflect.apply(r4, r0, [r2]);
        r4 = r3[41];
        r4 = Reflect.apply(r4, r0, [r1]);
        r4 = r3[54];
        r4 = Reflect.apply(r4, r0, []);
        r3 = r3[91];
        r3 = Reflect.apply(r3, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31959
  function make31959(env) {
    return H.capture(function fn31959(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F31960
  function make31960(env) {
    return H.capture(function fn31960(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      if (!(r2)) {
        r2 = env;
        r2 = r2[41];
        r1 = false;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31961
  function make31961(env) {
    return H.capture(function fn31961() {
      const value = env[41];
      return value(false);
    }, env);
  }

  // F36654
  function make36654(env) {
    return H.capture(function fn36654(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env.p.p;
      r2 = r1[34];
      r3 = r2.current;
      r2 = env.p;
      r2 = r2[0];
      if (!(!(r3 === r2))) {
        r2 = arg1;
        if (r2) {
          r3 = r1[53];
          r4 = r3.current;
          r3 = r4.visible;
          if (r3) {
            r3 = r4.failed;
            if (!(r3)) {
              r3 = env;
              r4 = r4.uri;
              r3 = r3[0];
              r3 = r3.uri;
              if (!(!(r4 === r3))) {
                r1 = r1[32];
                r0 = void 0;
                r1 = Reflect.apply(r1, r0, [r2]);
                return r0;
              }
            }
          }
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36655 · ImageViewerTsx1
  function make36655(env) {
    return H.capture(function ImageViewerTsx1(arg1) {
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

  // F36656 · ImageViewerTsx2
  function make36656(env) {
    return H.capture(function ImageViewerTsx2(arg1) {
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

  // F36657 · ImageViewerTsx3
  function make36657(env) {
    return H.capture(function ImageViewerTsx3(arg1) {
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

  // F36658 · ?anon_0_
  function make36658(env) {
    return H.capture(function fn36658() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 553; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = r13.p;
              r10 = "idle";
              r9 = "chat.image.noAlbumPermission";
              r8 = "saved";
              if (r15 === r7) { block = 519; continue; }
            case 65:
              handler = 484;
              r2 = r4;
              r1[5] = r4;
              r15 = r1[4];
              if (r14 === r15) { block = 367; continue; }
              if (r5 === r15) { block = 219; continue; }
              if (r3 === r5) { block = 210; continue; }
              if (r3 === r4) { block = 187; continue; }
              r15 = r1[0];
              r15[0] = r0;
              r15 = r15[0];
              r17 = r15.denied;
              r15 = r1[1];
              r16 = r15[20];
              if (r17) { block = 141; continue; }
              r17 = Reflect.apply(r16, r12, [r8]);
              r1[3] = r14;
              block = 348; continue;
            case 141:
              handler = 484;
              r16 = Reflect.apply(r16, r12, [r10]);
              r16 = r15[21];
              r15 = r15[9];
              r15 = Reflect.apply(r15, r12, [r9]);
              r15 = Reflect.apply(r16, r12, [r15]);
              r1[3] = r14;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 187:
              handler = 484;
              r1[3] = r14;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 210:
              handler = 484;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 219:
              handler = 484;
              r15 = r1[0];
              r16 = r1[1];
              r17 = r1[2];
              r6 = r17;
              r1[3] = r14;
              r15[1] = r17;
              r17 = r16[20];
              r17 = Reflect.apply(r17, r12, [r10]);
              r16 = r16.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[22];
              r16 = Reflect.apply(r17, r12, [r16]);
              r16 = r16.isImageSaveCancelled;
              r15 = r15[1];
              r15 = Reflect.apply(r16, r12, [r15]);
              if (r15) { block = 348; continue; }
              r17 = r1[0];
              r15 = r1[1];
              r16 = r15[21];
              r18 = r15.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[23];
              r18 = Reflect.apply(r19, r12, [r18]);
              r18 = r18.errMsg;
              r17 = r17[1];
              r15 = r15[9];
              r15 = Reflect.apply(r18, r12, [r17, r15]);
              r15 = Reflect.apply(r16, r12, [r15]);
            case 348:
              handler = 484;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 367:
              handler = 484;
              if (r3 === r5) { block = 475; continue; }
              if (r3 === r4) { block = 456; continue; }
              r1[1] = r13;
              r15 = H.scope(null);
              r1[0] = r15;
              r15[0] = r12;
              r1[3] = r5;
              r16 = r11[0];
              r15 = r11[1];
              r15 = r15[22];
              r15 = Reflect.apply(r16, r12, [r15]);
              r16 = r15.saveImageToAlbum;
              r15 = r13[49];
              r16 = Reflect.apply(r16, r12, [r15]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 456:
              handler = 484;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 475:
              handler = 484;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 484:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[2] = r15;
              r15 = r1[3];
              if (r14 === r15) { block = 510; continue; }
              r1[4] = r5;
              block = 65; continue;
            case 510:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 519:
              handler = -1;
              if (r3 === r5) { block = 551; continue; }
              if (r3 === r4) { block = 539; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 539:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 551:
              handler = -1;
              throw r0;
            case 553:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36659 · ?anon_0_
  function make36659(env) {
    return H.capture(function fn36659() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 475; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = r11.p;
              r9 = void 0;
              r8 = "idle";
              if (r13 === r7) { block = 441; continue; }
            case 57:
              handler = 393;
              r2 = r4;
              r1[5] = r4;
              r13 = r1[4];
              if (r12 === r13) { block = 280; continue; }
              if (r5 === r13) { block = 254; continue; }
              if (r4 === r13) { block = 145; continue; }
              if (r3 === r5) { block = 136; continue; }
              if (r3 === r4) { block = 100; continue; }
              r1[3] = r5;
              block = 218; continue;
            case 100:
              handler = 393;
              r1[3] = r12;
              r13 = r1[1];
              r13 = r13[23];
              r13 = Reflect.apply(r13, r9, [r8]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 136:
              handler = 393;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 145:
              handler = 393;
              r15 = r1[0];
              r13 = r1[1];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r5;
              r15[0] = r14;
              r14 = r13[21];
              r16 = r13.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[23];
              r16 = Reflect.apply(r17, r9, [r16]);
              r16 = r16.errMsg;
              r15 = r15[0];
              r13 = r13[9];
              r13 = Reflect.apply(r16, r9, [r15, r13]);
              r13 = Reflect.apply(r14, r9, [r13]);
            case 218:
              handler = 393;
              r1[3] = r12;
              r13 = r1[1];
              r13 = r13[23];
              r13 = Reflect.apply(r13, r9, [r8]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 254:
              handler = 393;
              r14 = r1[1];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r12;
              r14 = r14[23];
              r14 = Reflect.apply(r14, r9, [r8]);
              throw r13;
            case 280:
              handler = 393;
              if (r3 === r5) { block = 384; continue; }
              if (r3 === r4) { block = 365; continue; }
              r1[1] = r11;
              r13 = H.scope(null);
              r1[0] = r13;
              r1[3] = r4;
              r14 = r10[0];
              r13 = r10[1];
              r13 = r13[24];
              r13 = Reflect.apply(r14, r9, [r13]);
              r14 = r13.shareImageUri;
              r13 = r11[49];
              r14 = Reflect.apply(r14, r9, [r13]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 365:
              handler = 393;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 384:
              handler = 393;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 393:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[2] = r13;
              r13 = r1[3];
              if (r12 === r13) { block = 432; continue; }
              if (r5 === r13) { block = 423; continue; }
              r1[4] = r4;
              block = 57; continue;
            case 423:
              handler = -1;
              r1[4] = r5;
              block = 57; continue;
            case 432:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 441:
              handler = -1;
              if (r3 === r5) { block = 473; continue; }
              if (r3 === r4) { block = 461; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 461:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 473:
              handler = -1;
              throw r0;
            case 475:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36660
  function make36660(env) {
    return H.capture(function fn36660(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r0 = env.p;
      r3 = r0[0];
      r1 = r4[r3];
      r0 = env;
      r2 = r0[0];
      r0 = r4;
      if (!(r1 === r2)) {
        r1 = {};
        r6 = r1;
        r5 = r4;
        r4 = H.spread(r6, r5);
        H.own(r1, r3, r2, true);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F38298 · ImageViewerTsx9
  function make38298(env) {
    return H.capture(function ImageViewerTsx9(arg1) {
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

  // F38299 · ImageViewerTsx10
  function make38299(env) {
    return H.capture(function ImageViewerTsx10(arg1) {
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

  // F38300 · ImageViewerTsx11
  function make38300(env) {
    return H.capture(function ImageViewerTsx11(arg1) {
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

  // F38301 · ImageViewerTsx12
  function make38301(env) {
    return H.capture(function ImageViewerTsx12(arg1) {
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

  // F38302 · ImageViewerTsx13
  function make38302(env) {
    return H.capture(function ImageViewerTsx13(arg1) {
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

  return make1546(void 0);
};
