// Metro 3011 · EdgeRail
module.exports = function(H) {
  // F3012
  function make3012(env) {
    return H.capture(function module3011(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make19177(scope);
      scope[10] = make19178(scope);
      scope[28] = make19180(scope);
      scope[30] = make19181(scope);
      scope[31] = make19182(scope);
      scope[32] = make19183(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EdgeRail = make19179(scope);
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
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[4];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[4];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      const get_default6 = value8.default;
      const get_createAnimatedComponent = get_default6.createAnimatedComponent;
      const get_ScrollView = imported3.ScrollView;
      const value19 = Reflect.apply(get_createAnimatedComponent, get_default6, [get_ScrollView]);
      scope[11] = value19;
      const value20 = dependencies[11];
      const imported13 = metroRequire(value20);
      const get_EDGE_RAIL_WIDTH = imported13.EDGE_RAIL_WIDTH;
      const value21 = dependencies[11];
      const imported14 = metroRequire(value21);
      const get_EDGE_RAIL_LOBE_RADIUS = imported14.EDGE_RAIL_LOBE_RADIUS;
      const value22 = get_EDGE_RAIL_WIDTH + get_EDGE_RAIL_LOBE_RADIUS;
      scope[12] = value22;
      scope[13] = 12;
      scope[14] = 26;
      const value23 = {code: "(function EdgeRailTsx1(finished){let[runOnJS,setShownEdge,targetEdge]=this.__closure;if(finished)runOnJS(setShownEdge)(targetEdge);})"};
      scope[15] = value23;
      const value24 = {code: "(function EdgeRailTsx2(){let[anchorStart,travel,offsetY]=this.__closure;return anchorStart+Math.min(travel,Math.max(0,offsetY.value));})"};
      scope[16] = value24;
      const value25 = {code: "(function EdgeRailTsx3(){let[edgeRailHeightFor,itemsHeight,availableHeight,anchorY]=this.__closure;return edgeRailHeightFor(itemsHeight,availableHeight,anchorY.value);})"};
      scope[17] = value25;
      const value26 = {code: "(function EdgeRailTsx4(){let[height,anchorY,EDGE_RAIL_LOBE_RADIUS]=this.__closure;return{height:height.value,transform:[{translateY:anchorY.value-height.value+EDGE_RAIL_LOBE_RADIUS}]};})"};
      scope[18] = value26;
      const value27 = {code: "(function EdgeRailTsx5(){let[height,EDGE_RAIL_LOBE_RADIUS,EDGE_RAIL_GEAR_SIZE]=this.__closure;return{top:height.value-EDGE_RAIL_LOBE_RADIUS-EDGE_RAIL_GEAR_SIZE/2};})"};
      scope[19] = value27;
      const value28 = {code: "(function EdgeRailTsx6(){let[height,EDGE_RAIL_LOBE_RADIUS,SETTINGS_BUTTON_SIZE]=this.__closure;return{top:height.value-EDGE_RAIL_LOBE_RADIUS-SETTINGS_BUTTON_SIZE/2};})"};
      scope[20] = value28;
      const value29 = {code: "(function EdgeRailTsx7(){let[itemsHeight,edgeRailContentHeight,height]=this.__closure;return{scrollEnabled:itemsHeight>edgeRailContentHeight(height.value)+0.5};})"};
      scope[21] = value29;
      const value30 = {code: "(function EdgeRailTsx8(){let[runOnJS,cancelGearPress,dragStart,offsetY]=this.__closure;runOnJS(cancelGearPress)();dragStart.value=offsetY.value;})"};
      scope[22] = value30;
      const value31 = {code: "(function EdgeRailTsx9(event){let[dragStart,offsetY,travel]=this.__closure;const next=dragStart.value+event.translationY;offsetY.value=Math.min(travel,Math.max(0,next));})"};
      scope[23] = value31;
      const value32 = {code: "(function EdgeRailTsx10(){let[runOnJS,setEdgeRailOffsetRatio,travel,offsetY]=this.__closure;runOnJS(setEdgeRailOffsetRatio)(travel>0?offsetY.value/travel:0.5);})"};
      scope[24] = value32;
      const value33 = {code: "(function EdgeRailTsx11(){let[progress,COLLAPSED_SLIDE,dir]=this.__closure;return{transform:[{translateX:(1-progress.value)*COLLAPSED_SLIDE*dir}]};})"};
      scope[25] = value33;
      const value34 = {code: "(function EdgeRailTsx12(){let[appear,progress,dir,EDGE_RAIL_LOBE_RADIUS,EDGE_RAIL_GEAR_SIZE,gearPressScale]=this.__closure;return{opacity:appear.value,transform:[{translateX:(1-progress.value)*dir*(EDGE_RAIL_LOBE_RADIUS+EDGE_RAIL_GEAR_SIZE/2)+(1-appear.value)*6*dir},{scale:appear.value*gearPressScale.value}]};})"};
      scope[26] = value34;
      const value35 = {code: "(function EdgeRailTsx13(){let[switchOpacity]=this.__closure;return{opacity:switchOpacity.value};})"};
      scope[27] = value35;
      const value36 = {code: "(function EdgeRailTsx14(){let[reduceMotion,progress,index,dir]=this.__closure;if(reduceMotion){return{opacity:1};}const p=progress.value;const start=Math.min(0.45,index*0.06);const local=p<=start?0:Math.min(1,(p-start)/Math.max(0.001,1-start));return{opacity:local,transform:[{translateX:(1-local)*10*dir}]};})"};
      scope[29] = value36;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value37 = {anchor: null, anchorRight: null, anchorLeft: null, track: null, scroll: null, ringList: null, ringSlot: null, cellInner: null, percent: null, entry: null, entryCaption: null, entryImage: null, gearSlot: null, settingsSlot: null, settingsButton: null, gear: null, dot: null};
      const value38 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 20};
      value37.anchor = value38;
      const value39 = {alignItems: "flex-end"};
      value37.anchorRight = value39;
      const value40 = {alignItems: "flex-start"};
      value37.anchorLeft = value40;
      const value41 = {position: "absolute"};
      value37.track = value41;
      const value42 = {flex: 1};
      value37.scroll = value42;
      const value43 = {paddingBottom: null};
      const value44 = dependencies[11];
      const imported15 = metroRequire(value44);
      const get_EDGE_RAIL_LIST_BOTTOM_PADDING = imported15.EDGE_RAIL_LIST_BOTTOM_PADDING;
      value43.paddingBottom = get_EDGE_RAIL_LIST_BOTTOM_PADDING;
      value37.ringList = value43;
      const value45 = {width: null, alignItems: "center"};
      const value46 = dependencies[11];
      const imported16 = metroRequire(value46);
      const get_EDGE_RAIL_WIDTH2 = imported16.EDGE_RAIL_WIDTH;
      value45.width = get_EDGE_RAIL_WIDTH2;
      value37.ringSlot = value45;
      const value47 = {width: null, height: null, alignItems: "center"};
      const value48 = dependencies[11];
      const imported17 = metroRequire(value48);
      const get_EDGE_RAIL_RING_SIZE = imported17.EDGE_RAIL_RING_SIZE;
      value47.width = get_EDGE_RAIL_RING_SIZE;
      const value49 = dependencies[11];
      const imported18 = metroRequire(value49);
      const get_EDGE_RAIL_RING_BLOCK = imported18.EDGE_RAIL_RING_BLOCK;
      value47.height = get_EDGE_RAIL_RING_BLOCK;
      value37.cellInner = value47;
      const value50 = {marginTop: 4, height: null, lineHeight: null, fontSize: 11, fontWeight: "600", fontVariant: null};
      const value51 = dependencies[11];
      const imported19 = metroRequire(value51);
      const get_EDGE_RAIL_PERCENT_HEIGHT = imported19.EDGE_RAIL_PERCENT_HEIGHT;
      value50.height = get_EDGE_RAIL_PERCENT_HEIGHT;
      const value52 = dependencies[11];
      const imported20 = metroRequire(value52);
      const get_EDGE_RAIL_PERCENT_HEIGHT2 = imported20.EDGE_RAIL_PERCENT_HEIGHT;
      value50.lineHeight = get_EDGE_RAIL_PERCENT_HEIGHT2;
      const value53 = ["tabular-nums"];
      value50.fontVariant = value53;
      value37.percent = value50;
      const value54 = {width: null, paddingVertical: 6, borderRadius: 10, borderCurve: "continuous", alignItems: "center", justifyContent: "center", gap: 3};
      const value55 = dependencies[11];
      const imported21 = metroRequire(value55);
      const get_EDGE_RAIL_WIDTH3 = imported21.EDGE_RAIL_WIDTH;
      const value56 = dependencies[11];
      const imported22 = metroRequire(value56);
      const get_EDGE_RAIL_SIDE_PADDING = imported22.EDGE_RAIL_SIDE_PADDING;
      const value57 = get_EDGE_RAIL_SIDE_PADDING * 2;
      const value58 = get_EDGE_RAIL_WIDTH3 - value57;
      value54.width = value58;
      value37.entry = value54;
      const value59 = {fontSize: 10, fontWeight: "600"};
      value37.entryCaption = value59;
      const value60 = {width: 20, height: 20};
      value37.entryImage = value60;
      const value61 = {position: "absolute"};
      value37.gearSlot = value61;
      const value62 = {position: "absolute"};
      value37.settingsSlot = value62;
      const value63 = {width: 26, height: 26, alignItems: "center", justifyContent: "center"};
      value37.settingsButton = value63;
      const value64 = {width: null, height: null, borderRadius: null, alignItems: "center", justifyContent: "center"};
      const value65 = dependencies[11];
      const imported23 = metroRequire(value65);
      const get_EDGE_RAIL_GEAR_SIZE = imported23.EDGE_RAIL_GEAR_SIZE;
      value64.width = get_EDGE_RAIL_GEAR_SIZE;
      const value66 = dependencies[11];
      const imported24 = metroRequire(value66);
      const get_EDGE_RAIL_GEAR_SIZE2 = imported24.EDGE_RAIL_GEAR_SIZE;
      value64.height = get_EDGE_RAIL_GEAR_SIZE2;
      const value67 = dependencies[11];
      const imported25 = metroRequire(value67);
      const get_EDGE_RAIL_GEAR_SIZE3 = imported25.EDGE_RAIL_GEAR_SIZE;
      const value68 = get_EDGE_RAIL_GEAR_SIZE3 / 2;
      value64.borderRadius = value68;
      value37.gear = value64;
      const value69 = {width: 6, height: 6, borderRadius: 3};
      value37.dot = value69;
      const value70 = Reflect.apply(get_create, get_StyleSheet, [value37]);
      scope[33] = value70;
      return void 0;
    }, env);
  }

  // F19177 · RingIcon
  function make19177(env) {
    return H.capture(function RingIcon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = env;
      r2 = arg1;
      r6 = r7[0];
      r3 = r7[1];
      r4 = r3[9];
      r1 = void 0;
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.c;
      r0 = 4;
      r4 = Reflect.apply(r4, r1, [r0]);
      r8 = r2.icon;
      r5 = r2.color;
      r2 = "cycle";
      if (!(r2 === r8)) {
        r2 = r4[2];
        if (!(!(r2 === r5))) {
          r2 = r4[3];
        } else {
          r8 = r7[8];
          r10 = r8.jsx;
          r8 = r7[3];
          r9 = r8.View;
          r8 = {style: null};
          r11 = r7[33];
          r12 = r11.dot;
          r11 = [];
          r11[0] = r12;
          r12 = {backgroundColor: null};
          r12.backgroundColor = r5;
          r11[1] = r12;
          r8.style = r11;
          r8 = Reflect.apply(r10, r1, [r9, r8]);
          r0 = 2;
          r4[r0] = r5;
          r0 = 3;
          r4[r0] = r8;
          r2 = r8;
        }
        return r2;
      }
      r2 = r4[0];
      if (!(!(r2 === r5))) {
        r2 = r4[1];
      } else {
        r7 = r7[8];
        r7 = r7.jsx;
        r3 = r3[10];
        r3 = Reflect.apply(r6, r1, [r3]);
        r6 = r3.IconChevronRightOutline14;
        r3 = {size: 14, color: null};
        r3.color = r5;
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r0 = 0;
        r4[r0] = r5;
        r0 = 1;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F19178 · EntryIcon
  function make19178(env) {
    return H.capture(function EntryIcon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r5 = arg1;
            r6 = r7[0];
            r3 = r7[1];
            r2 = r3[9];
            r1 = void 0;
            r2 = Reflect.apply(r6, r1, [r2]);
            r2 = r2.c;
            r0 = 34;
            r4 = Reflect.apply(r2, r1, [r0]);
            r2 = r5.icon;
            r5 = r5.color;
            switch (r2) {
              case "browser": block = 1215; break;
              case "hostweb": block = 1144; break;
              case "files": block = 1067; break;
              case "feedback": block = 990; break;
              case "market": block = 913; break;
              case "timers": block = 836; break;
              case "bookmarks": block = 759; break;
              case "stats": block = 682; break;
              case "announcements": block = 605; break;
              case "settings": block = 528; break;
              case "devices": block = 451; break;
              case "models": block = 374; break;
              case "language": block = 297; break;
              case "about": block = 220; break;
              case "privacy": block = 220; break;
              case "permissions": block = 143; break;
              case "theme": block = 66; break;
              default: block = 1291;
            }
            continue;
          case 66:
            r2 = r4[30];
            if (!(r2 === r5)) { block = 80; continue; }
            r2 = r4[31];
            block = 141; continue;
          case 80:
            r8 = r7[8];
            r10 = r8.jsx;
            r8 = r3[10];
            r8 = Reflect.apply(r6, r1, [r8]);
            r9 = r8.IconSunOutline16;
            r8 = {size: 20, color: null};
            r8.color = r5;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r0 = 30;
            r4[r0] = r5;
            r0 = 31;
            r4[r0] = r8;
            r2 = r8;
          case 141:
            return r2;
          case 143:
            r2 = r4[28];
            if (!(r2 === r5)) { block = 157; continue; }
            r2 = r4[29];
            block = 218; continue;
          case 157:
            r8 = r7[8];
            r10 = r8.jsx;
            r8 = r3[10];
            r8 = Reflect.apply(r6, r1, [r8]);
            r9 = r8.IconBellOutline16;
            r8 = {size: 20, color: null};
            r8.color = r5;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r0 = 28;
            r4[r0] = r5;
            r0 = 29;
            r4[r0] = r8;
            r2 = r8;
          case 218:
            return r2;
          case 220:
            r2 = r4[26];
            if (!(r2 === r5)) { block = 234; continue; }
            r2 = r4[27];
            block = 295; continue;
          case 234:
            r8 = r7[8];
            r10 = r8.jsx;
            r8 = r3[10];
            r8 = Reflect.apply(r6, r1, [r8]);
            r9 = r8.IconInfoOutline16;
            r8 = {size: 20, color: null};
            r8.color = r5;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r0 = 26;
            r4[r0] = r5;
            r0 = 27;
            r4[r0] = r8;
            r2 = r8;
          case 295:
            return r2;
          case 297:
            r2 = r4[24];
            if (!(r2 === r5)) { block = 311; continue; }
            r2 = r4[25];
            block = 372; continue;
          case 311:
            r8 = r7[8];
            r10 = r8.jsx;
            r8 = r3[10];
            r8 = Reflect.apply(r6, r1, [r8]);
            r9 = r8.IconGlobeOutline18;
            r8 = {size: 20, color: null};
            r8.color = r5;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r0 = 24;
            r4[r0] = r5;
            r0 = 25;
            r4[r0] = r8;
            r2 = r8;
          case 372:
            return r2;
          case 374:
            r2 = r4[22];
            if (!(r2 === r5)) { block = 388; continue; }
            r2 = r4[23];
            block = 449; continue;
          case 388:
            r8 = r7[8];
            r10 = r8.jsx;
            r8 = r3[10];
            r8 = Reflect.apply(r6, r1, [r8]);
            r9 = r8.IconSlidersOutline16;
            r8 = {size: 20, color: null};
            r8.color = r5;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r0 = 22;
            r4[r0] = r5;
            r0 = 23;
            r4[r0] = r8;
            r2 = r8;
          case 449:
            return r2;
          case 451:
            r2 = r4[20];
            if (!(r2 === r5)) { block = 465; continue; }
            r2 = r4[21];
            block = 526; continue;
          case 465:
            r8 = r7[8];
            r10 = r8.jsx;
            r8 = r3[10];
            r8 = Reflect.apply(r6, r1, [r8]);
            r9 = r8.IconDeviceGeneric16;
            r8 = {size: 20, color: null};
            r8.color = r5;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r0 = 20;
            r4[r0] = r5;
            r0 = 21;
            r4[r0] = r8;
            r2 = r8;
          case 526:
            return r2;
          case 528:
            r2 = r4[18];
            if (!(r2 === r5)) { block = 542; continue; }
            r2 = r4[19];
            block = 603; continue;
          case 542:
            r8 = r7[8];
            r10 = r8.jsx;
            r8 = r3[10];
            r8 = Reflect.apply(r6, r1, [r8]);
            r9 = r8.IconSlidersOutline16;
            r8 = {size: 20, color: null};
            r8.color = r5;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r0 = 18;
            r4[r0] = r5;
            r0 = 19;
            r4[r0] = r8;
            r2 = r8;
          case 603:
            return r2;
          case 605:
            r2 = r4[16];
            if (!(r2 === r5)) { block = 619; continue; }
            r2 = r4[17];
            block = 680; continue;
          case 619:
            r8 = r7[8];
            r10 = r8.jsx;
            r8 = r3[10];
            r8 = Reflect.apply(r6, r1, [r8]);
            r9 = r8.IconAnnouncementBoardOutline16;
            r8 = {size: 20, color: null};
            r8.color = r5;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r0 = 16;
            r4[r0] = r5;
            r0 = 17;
            r4[r0] = r8;
            r2 = r8;
          case 680:
            return r2;
          case 682:
            r2 = r4[14];
            if (!(r2 === r5)) { block = 696; continue; }
            r2 = r4[15];
            block = 757; continue;
          case 696:
            r8 = r7[8];
            r10 = r8.jsx;
            r8 = r3[10];
            r8 = Reflect.apply(r6, r1, [r8]);
            r9 = r8.IconStatsOutline16;
            r8 = {size: 20, color: null};
            r8.color = r5;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r0 = 14;
            r4[r0] = r5;
            r0 = 15;
            r4[r0] = r8;
            r2 = r8;
          case 757:
            return r2;
          case 759:
            r2 = r4[12];
            if (!(r2 === r5)) { block = 773; continue; }
            r2 = r4[13];
            block = 834; continue;
          case 773:
            r8 = r7[8];
            r10 = r8.jsx;
            r8 = r3[10];
            r8 = Reflect.apply(r6, r1, [r8]);
            r9 = r8.IconBookmarkOutline16;
            r8 = {size: 20, color: null};
            r8.color = r5;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r0 = 12;
            r4[r0] = r5;
            r0 = 13;
            r4[r0] = r8;
            r2 = r8;
          case 834:
            return r2;
          case 836:
            r2 = r4[10];
            if (!(r2 === r5)) { block = 850; continue; }
            r2 = r4[11];
            block = 911; continue;
          case 850:
            r8 = r7[8];
            r10 = r8.jsx;
            r8 = r3[10];
            r8 = Reflect.apply(r6, r1, [r8]);
            r9 = r8.IconClockOutline16;
            r8 = {size: 20, color: null};
            r8.color = r5;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r0 = 10;
            r4[r0] = r5;
            r0 = 11;
            r4[r0] = r8;
            r2 = r8;
          case 911:
            return r2;
          case 913:
            r2 = r4[8];
            if (!(r2 === r5)) { block = 927; continue; }
            r2 = r4[9];
            block = 988; continue;
          case 927:
            r8 = r7[8];
            r10 = r8.jsx;
            r8 = r3[10];
            r8 = Reflect.apply(r6, r1, [r8]);
            r9 = r8.IconExtensionOutline18;
            r8 = {size: 20, color: null};
            r8.color = r5;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r0 = 8;
            r4[r0] = r5;
            r0 = 9;
            r4[r0] = r8;
            r2 = r8;
          case 988:
            return r2;
          case 990:
            r2 = r4[6];
            if (!(r2 === r5)) { block = 1004; continue; }
            r2 = r4[7];
            block = 1065; continue;
          case 1004:
            r8 = r7[8];
            r10 = r8.jsx;
            r8 = r3[10];
            r8 = Reflect.apply(r6, r1, [r8]);
            r9 = r8.IconFeedbackOutline18;
            r8 = {size: 20, color: null};
            r8.color = r5;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r0 = 6;
            r4[r0] = r5;
            r0 = 7;
            r4[r0] = r8;
            r2 = r8;
          case 1065:
            return r2;
          case 1067:
            r2 = r4[4];
            if (!(r2 === r5)) { block = 1081; continue; }
            r2 = r4[5];
            block = 1142; continue;
          case 1081:
            r8 = r7[8];
            r10 = r8.jsx;
            r8 = r3[10];
            r8 = Reflect.apply(r6, r1, [r8]);
            r9 = r8.IconFolderOutline18;
            r8 = {size: 20, color: null};
            r8.color = r5;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r0 = 4;
            r4[r0] = r5;
            r0 = 5;
            r4[r0] = r8;
            r2 = r8;
          case 1142:
            return r2;
          case 1144:
            r2 = r4[2];
            if (!(r2 === r5)) { block = 1158; continue; }
            r2 = r4[3];
            block = 1213; continue;
          case 1158:
            r8 = r7[8];
            r10 = r8.jsx;
            r8 = r7[7];
            r9 = r8.default;
            r8 = {size: 20, color: null};
            r8.color = r5;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r0 = 2;
            r4[r0] = r5;
            r0 = 3;
            r4[r0] = r8;
            r2 = r8;
          case 1213:
            return r2;
          case 1215:
            r2 = r4[0];
            if (!(r2 === r5)) { block = 1229; continue; }
            r2 = r4[1];
            block = 1289; continue;
          case 1229:
            r8 = r7[8];
            r10 = r8.jsx;
            r8 = r3[10];
            r8 = Reflect.apply(r6, r1, [r8]);
            r9 = r8.IconGlobeOutline18;
            r8 = {size: 20, color: null};
            r8.color = r5;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r0 = 0;
            r4[r0] = r5;
            r0 = 1;
            r4[r0] = r8;
            r2 = r8;
          case 1289:
            return r2;
          case 1291:
            r2 = r4[32];
            if (!(r2 === r5)) { block = 1305; continue; }
            r2 = r4[33];
            block = 1366; continue;
          case 1305:
            r7 = r7[8];
            r7 = r7.jsx;
            r3 = r3[10];
            r3 = Reflect.apply(r6, r1, [r3]);
            r6 = r3.IconExtensionOutline18;
            r3 = {size: 20, color: null};
            r3.color = r5;
            r3 = Reflect.apply(r7, r1, [r6, r3]);
            r0 = 32;
            r4[r0] = r5;
            r0 = 33;
            r4[r0] = r3;
            r2 = r3;
          case 1366:
            return r2;
        }
      }
    }, env);
  }

  // F19179 · EdgeRail
  function make19179(env) {
    return H.capture(function EdgeRail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = arg1;
            r12 = r6[0];
            r8 = r6[1];
            r7 = r8[9];
            r2 = void 0;
            r7 = Reflect.apply(r12, r2, [r7]);
            r7 = r7.c;
            r0 = 11;
            r7 = Reflect.apply(r7, r2, [r0]);
            r11 = r5.show;
            r13 = r5.onOpenSettings;
            r5 = r8[12];
            r5 = Reflect.apply(r12, r2, [r5]);
            r5 = r5.useEdgeRail;
            r10 = Reflect.apply(r5, r2, []);
            r5 = r6[2];
            r5 = r5.useState;
            r0 = 0;
            r14 = Reflect.apply(r5, r2, [r0]);
            r5 = r14;
            r9 = H.begin(r5);
            r14 = r5;
            step = H.next(r9); if (step) { r15 = step.value; } else { r9 = r15 = void 0; };
            r14 = r9;
            r3 = r14 === r2;
            r14 = void 0;
            if (r3) { block = 113; continue; }
            r14 = r15;
          case 113:
            r15 = void 0;
            if (r3) { block = 143; continue; }
            step = H.next(r9); if (step) { r5 = step.value; } else { r9 = r5 = void 0; };
            r16 = r9;
            r4 = r16 === r2;
            r15 = void 0;
            r3 = r4;
            if (r4) { block = 143; continue; }
            r15 = r5;
            r3 = r4;
          case 143:
            r5 = H.scope(null);
            r5[0] = r15;
            if (r3) { block = 159; continue; }
            H.close(r9, false);
          case 159:
            r9 = r8[13];
            r9 = Reflect.apply(r12, r2, [r9]);
            r9 = r9.useWindowSize;
            r9 = Reflect.apply(r9, r2, []);
            r9 = r9.width;
            r8 = r8[14];
            r8 = Reflect.apply(r12, r2, [r8]);
            r8 = r8.isTabletLayout;
            r12 = Reflect.apply(r8, r2, [r9]);
            r9 = "right";
            r8 = r9;
            if (r12) { block = 219; continue; }
            r8 = r10.edge;
          case 219:
            if (r8 === r9) { block = 235; continue; }
            r8 = r6[33];
            r12 = r8.anchorLeft;
            block = 248; continue;
          case 235:
            r15 = r6[33];
            r12 = r15.anchorRight;
            r8 = r15;
          case 248:
            r9 = r7[0];
            if (!(r9 === r12)) { block = 262; continue; }
            r9 = r7[1];
            block = 294; continue;
          case 262:
            r15 = r8.anchor;
            r8 = [];
            r8[0] = r15;
            r8[1] = r12;
            r7[r0] = r12;
            r1 = 1;
            r7[r1] = r8;
            r9 = r8;
          case 294:
            r12 = r7[2];
            r8 = globalThis;
            r16 = H.globalValue("Symbol");
            r15 = r16.for;
            r8 = "react.memo_cache_sentinel";
            r8 = Reflect.apply(r15, r16, [r8]);
            if (r12 === r8) { block = 330; continue; }
            r12 = r7[2];
            block = 345; continue;
          case 330:
            r5 = make30315(r5);
            r1 = 2;
            r7[r1] = r5;
            r12 = r5;
          case 345:
            r5 = r7[3];
            if (!(r5 === r14)) { block = 383; continue; }
            r5 = r7[4];
            if (!(r5 === r13)) { block = 383; continue; }
            r5 = r7[5];
            if (!(r5 === r11)) { block = 383; continue; }
            r5 = r7[6];
            if (!(r5 === r10)) { block = 383; continue; }
            r8 = r7[7];
            block = 497; continue;
          case 383:
            r5 = null;
            if (!r11) { block = 459; continue; }
            r15 = r10.visible;
            r5 = null;
            if (!r15) { block = 459; continue; }
            r15 = r10.hydrated;
            r5 = null;
            if (!r15) { block = 459; continue; }
            r3 = r14 > r0;
            r5 = null;
            if (!r3) { block = 459; continue; }
            r15 = r6[8];
            r17 = r15.jsx;
            r16 = r6[28];
            r15 = {state: null, columnHeight: null, onOpenSettings: null};
            r15.state = r10;
            r15.columnHeight = r14;
            r15.onOpenSettings = r13;
            r5 = Reflect.apply(r17, r2, [r16, r15]);
          case 459:
            r0 = 3;
            r7[r0] = r14;
            r0 = 4;
            r7[r0] = r13;
            r0 = 5;
            r7[r0] = r11;
            r0 = 6;
            r7[r0] = r10;
            r0 = 7;
            r7[r0] = r5;
            r8 = r5;
          case 497:
            r5 = r7[8];
            if (!(r5 === r9)) { block = 519; continue; }
            r5 = r7[9];
            if (!(r5 === r8)) { block = 519; continue; }
            r5 = r7[10];
            block = 589; continue;
          case 519:
            r10 = r6[8];
            r11 = r10.jsx;
            r6 = r6[3];
            r10 = r6.View;
            r6 = {style: null, pointerEvents: "box-none", onLayout: null, children: null};
            r6.style = r9;
            r6.onLayout = r12;
            r6.children = r8;
            r6 = Reflect.apply(r11, r2, [r10, r6]);
            r0 = 8;
            r7[r0] = r9;
            r0 = 9;
            r7[r0] = r8;
            r0 = 10;
            r7[r0] = r6;
            r5 = r6;
          case 589:
            return r5;
        }
      }
    }, env);
  }

  // F19180 · EdgeRailContent
  function make19180(env) {
    return H.capture(function EdgeRailContent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, step;
      r25 = env;
      r37 = H.scope(env);
      r9 = arg1;
      r11 = r9.state;
      r17 = r9.columnHeight;
      r24 = r9.onOpenSettings;
      r5 = void 0;
      r37[0] = r5;
      r37[1] = r5;
      r37[2] = r5;
      r37[3] = r5;
      r37[4] = r5;
      r37[5] = r5;
      r37[6] = r5;
      r37[7] = r5;
      r37[8] = r5;
      r37[9] = r5;
      r37[10] = r5;
      r37[11] = r5;
      r37[12] = r5;
      r37[13] = r5;
      r37[14] = r5;
      r37[15] = r5;
      r37[16] = r5;
      r37[17] = r5;
      r37[18] = r5;
      r37[19] = r5;
      r37[20] = r5;
      r37[21] = r5;
      r37[22] = r5;
      r21 = r25[0];
      r20 = r25[1];
      r9 = r20[15];
      r9 = Reflect.apply(r21, r5, [r9]);
      r9 = r9.useTheme;
      r9 = Reflect.apply(r9, r5, []);
      r23 = r9.colors;
      r37[0] = r23;
      r9 = r20[16];
      r9 = Reflect.apply(r21, r5, [r9]);
      r9 = r9.useT;
      r26 = Reflect.apply(r9, r5, []);
      r37[1] = r26;
      r9 = r20[17];
      r9 = Reflect.apply(r21, r5, [r9]);
      r9 = r9.useSafeAreaInsets;
      r9 = Reflect.apply(r9, r5, []);
      r10 = r20[13];
      r10 = Reflect.apply(r21, r5, [r10]);
      r10 = r10.useWindowSize;
      r40 = Reflect.apply(r10, r5, []);
      r10 = r20[18];
      r10 = Reflect.apply(r21, r5, [r10]);
      r10 = r10.useReduceMotionPreference;
      r14 = Reflect.apply(r10, r5, []);
      r37[2] = r14;
      r36 = r11.expanded;
      r37[3] = r36;
      r10 = r11.edge;
      r18 = r11.offsetRatio;
      r37[4] = r18;
      r43 = r11.items;
      r37[5] = r43;
      r11 = r20[14];
      r11 = Reflect.apply(r21, r5, [r11]);
      r12 = r11.isTabletLayout;
      r11 = r40.width;
      r12 = Reflect.apply(r12, r5, [r11]);
      r28 = "right";
      r11 = r28;
      if (!(r12)) {
        r11 = r10;
      }
      r37[6] = r11;
      r10 = r25[2];
      r12 = r10.useState;
      r13 = Reflect.apply(r12, r5, [r11]);
      r15 = r13;
      r12 = H.begin(r15);
      r13 = r15;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r16 = r12;
      r7 = r16 === r5;
      r31 = void 0;
      if (!(r7)) {
        r31 = r13;
      }
      r37[7] = r31;
      r13 = void 0;
      if (!(r7)) {
        step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
        r16 = r12;
        r8 = r16 === r5;
        r13 = void 0;
        r7 = r8;
        if (!(r8)) {
          r13 = r15;
          r7 = r8;
        }
      }
      r37[8] = r13;
      if (!(r7)) {
        H.close(r12, false);
      }
      r15 = r25[4];
      r12 = r15.useSharedValue;
      r3 = 1;
      r12 = Reflect.apply(r12, r5, [r3]);
      r37[9] = r12;
      r16 = r10.useEffect;
      r13 = [];
      r13[0] = r11;
      r13[1] = r31;
      r13[2] = r14;
      r13[3] = r12;
      r11 = make30316(r37);
      r11 = Reflect.apply(r16, r5, [r11, r13]);
      r16 = r10.useEffect;
      r13 = [];
      r13[0] = r31;
      r13[1] = r14;
      r13[2] = r12;
      r11 = make30317(r37);
      r11 = Reflect.apply(r16, r5, [r11, r13]);
      r11 = r20[19];
      r11 = Reflect.apply(r21, r5, [r11]);
      r11 = r11.useEdgeRailStack;
      r11 = Reflect.apply(r11, r5, []);
      r37[10] = r11;
      r19 = r10.useMemo;
      r16 = [];
      r16[0] = r11;
      r16[1] = r43;
      r13 = make30318(r37);
      r44 = Reflect.apply(r19, r5, [r13, r16]);
      r16 = r10.useMemo;
      r13 = [];
      r13[0] = r11;
      r11 = make30319(r37);
      r11 = Reflect.apply(r16, r5, [r11, r13]);
      r37[11] = r11;
      r7 = r31 === r28;
      r0 = -1;
      if (r7) {
        r0 = r3;
      }
      r37[12] = r0;
      r29 = globalThis;
      r16 = H.globalValue("Math");
      r13 = r16.max;
      r22 = H.globalValue("Math");
      r19 = r22.max;
      r11 = r9.top;
      r8 = r25[13];
      r11 = Reflect.apply(r19, r22, [r11, r8]);
      r17 = r17 - r11;
      r22 = H.globalValue("Math");
      r19 = r22.max;
      r11 = r9.bottom;
      r11 = Reflect.apply(r19, r22, [r11, r8]);
      r11 = r17 - r11;
      r2 = 0;
      r16 = Reflect.apply(r13, r16, [r2, r11]);
      r37[13] = r43;
      r13 = r43.length;
      r11 = r44.length;
      r17 = r13 + r11;
      r13 = r10.useState;
      r11 = r20[11];
      r11 = Reflect.apply(r21, r5, [r11]);
      r11 = r11.EDGE_RAIL_HIT_SIZE;
      r17 = r17 * r11;
      r11 = r20[11];
      r11 = Reflect.apply(r21, r5, [r11]);
      r11 = r11.EDGE_RAIL_LIST_BOTTOM_PADDING;
      r11 = r17 + r11;
      r11 = Reflect.apply(r13, r5, [r11]);
      r19 = r11;
      r13 = H.begin(r19);
      r11 = r19;
      step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
      r11 = r13;
      r4 = r11 === r5;
      r11 = void 0;
      if (!(r4)) {
        r11 = r17;
      }
      r17 = void 0;
      if (!(r4)) {
        step = H.next(r13); if (step) { r19 = step.value; } else { r13 = r19 = void 0; };
        r22 = r13;
        r6 = r22 === r5;
        r17 = void 0;
        r4 = r6;
        if (!(r6)) {
          r17 = r19;
          r4 = r6;
        }
      }
      r37[14] = r17;
      if (!(r4)) {
        H.close(r13, false);
      }
      r13 = r20[11];
      r13 = Reflect.apply(r21, r5, [r13]);
      r13 = r13.edgeRailAnchorRange;
      r17 = Reflect.apply(r13, r5, [r16]);
      r13 = r17.start;
      r17 = r17.travel;
      r37[15] = r17;
      r22 = r15.useSharedValue;
      r19 = r18 * r17;
      r27 = Reflect.apply(r22, r5, [r19]);
      r37[16] = r27;
      r22 = r10.useEffect;
      r19 = [];
      r19[0] = r18;
      r19[1] = r17;
      r19[2] = r27;
      r19[3] = r14;
      r18 = make30320(r37);
      r18 = Reflect.apply(r22, r5, [r18, r19]);
      r18 = r15.useDerivedValue;
      r22 = r25[16];
      r19 = [];
      r19[0] = r22;
      r19[1] = r13;
      r19[2] = r17;
      r19[3] = r27;
      r13 = H.scope(null);
      r13[0] = r5;
      r13[1] = r5;
      r13[2] = r5;
      r34 = r19;
      r22 = H.begin(r34);
      r19 = r34;
      step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
      r19 = r22;
      r4 = r19 === r5;
      r19 = void 0;
      if (!(r4)) {
        r19 = r30;
      }
      r33 = void 0;
      if (!(r4)) {
        r30 = r34;
        step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
        r32 = r22;
        r6 = r32 === r5;
        r33 = void 0;
        r4 = r6;
        if (!(r6)) {
          r33 = r30;
          r4 = r6;
        }
      }
      r13[0] = r33;
      r32 = void 0;
      if (!(r4)) {
        r30 = r34;
        step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
        r35 = r22;
        r6 = r35 === r5;
        r32 = void 0;
        r4 = r6;
        if (!(r6)) {
          r32 = r30;
          r4 = r6;
        }
      }
      r13[1] = r32;
      r30 = void 0;
      if (!(r4)) {
        step = H.next(r22); if (step) { r34 = step.value; } else { r22 = r34 = void 0; };
        r35 = r22;
        r6 = r35 === r5;
        r30 = void 0;
        r4 = r6;
        if (!(r6)) {
          r30 = r34;
          r4 = r6;
        }
      }
      r13[2] = r30;
      if (!(r4)) {
        H.close(r22, false);
      }
      r13 = make35818(r13);
      r22 = [];
      r22[0] = r33;
      r22[1] = r32;
      r22[2] = r30;
      r13.__closure = r22;
      r1 = 9670829887022.0;
      r13.__workletHash = r1;
      r13.__initData = r19;
      r13 = Reflect.apply(r18, r5, [r13]);
      r18 = r15.useDerivedValue;
      r22 = r25[17];
      r19 = [];
      r19[0] = r22;
      r22 = r20[11];
      r22 = Reflect.apply(r21, r5, [r22]);
      r22 = r22.edgeRailHeightFor;
      r19[1] = r22;
      r19[2] = r11;
      r19[3] = r16;
      r19[4] = r13;
      r16 = H.scope(null);
      r16[0] = r5;
      r16[1] = r5;
      r16[2] = r5;
      r16[3] = r5;
      r35 = r19;
      r22 = H.begin(r35);
      r19 = r35;
      step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
      r19 = r22;
      r4 = r19 === r5;
      r19 = void 0;
      if (!(r4)) {
        r19 = r30;
      }
      r34 = void 0;
      if (!(r4)) {
        r30 = r35;
        step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
        r32 = r22;
        r6 = r32 === r5;
        r34 = void 0;
        r4 = r6;
        if (!(r6)) {
          r34 = r30;
          r4 = r6;
        }
      }
      r16[0] = r34;
      r33 = void 0;
      if (!(r4)) {
        r30 = r35;
        step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
        r32 = r22;
        r6 = r32 === r5;
        r33 = void 0;
        r4 = r6;
        if (!(r6)) {
          r33 = r30;
          r4 = r6;
        }
      }
      r16[1] = r33;
      r32 = void 0;
      if (!(r4)) {
        r30 = r35;
        step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
        r38 = r22;
        r6 = r38 === r5;
        r32 = void 0;
        r4 = r6;
        if (!(r6)) {
          r32 = r30;
          r4 = r6;
        }
      }
      r16[2] = r32;
      r30 = void 0;
      if (!(r4)) {
        step = H.next(r22); if (step) { r35 = step.value; } else { r22 = r35 = void 0; };
        r38 = r22;
        r6 = r38 === r5;
        r30 = void 0;
        r4 = r6;
        if (!(r6)) {
          r30 = r35;
          r4 = r6;
        }
      }
      r16[3] = r30;
      if (!(r4)) {
        H.close(r22, false);
      }
      r16 = make35819(r16);
      r22 = [];
      r22[0] = r34;
      r22[1] = r33;
      r22[2] = r32;
      r22[3] = r30;
      r16.__closure = r22;
      r1 = 4249482919015.0;
      r16.__workletHash = r1;
      r16.__initData = r19;
      r39 = Reflect.apply(r18, r5, [r16]);
      r16 = r15.useAnimatedStyle;
      r19 = r25[18];
      r18 = [];
      r18[0] = r19;
      r18[1] = r39;
      r18[2] = r13;
      r13 = r20[11];
      r13 = Reflect.apply(r21, r5, [r13]);
      r13 = r13.EDGE_RAIL_LOBE_RADIUS;
      r18[3] = r13;
      r13 = H.scope(null);
      r13[0] = r5;
      r13[1] = r5;
      r13[2] = r5;
      r33 = r18;
      r19 = H.begin(r33);
      r18 = r33;
      step = H.next(r19); if (step) { r22 = step.value; } else { r19 = r22 = void 0; };
      r18 = r19;
      r4 = r18 === r5;
      r18 = void 0;
      if (!(r4)) {
        r18 = r22;
      }
      r32 = void 0;
      if (!(r4)) {
        r22 = r33;
        step = H.next(r19); if (step) { r22 = step.value; } else { r19 = r22 = void 0; };
        r30 = r19;
        r6 = r30 === r5;
        r32 = void 0;
        r4 = r6;
        if (!(r6)) {
          r32 = r22;
          r4 = r6;
        }
      }
      r13[0] = r32;
      r30 = void 0;
      if (!(r4)) {
        r22 = r33;
        step = H.next(r19); if (step) { r22 = step.value; } else { r19 = r22 = void 0; };
        r34 = r19;
        r6 = r34 === r5;
        r30 = void 0;
        r4 = r6;
        if (!(r6)) {
          r30 = r22;
          r4 = r6;
        }
      }
      r13[1] = r30;
      r22 = void 0;
      if (!(r4)) {
        step = H.next(r19); if (step) { r33 = step.value; } else { r19 = r33 = void 0; };
        r34 = r19;
        r6 = r34 === r5;
        r22 = void 0;
        r4 = r6;
        if (!(r6)) {
          r22 = r33;
          r4 = r6;
        }
      }
      r13[2] = r22;
      if (!(r4)) {
        H.close(r19, false);
      }
      r13 = make35820(r13);
      r19 = [];
      r19[0] = r32;
      r19[1] = r30;
      r19[2] = r22;
      r13.__closure = r19;
      r1 = 6015512908360.0;
      r13.__workletHash = r1;
      r13.__initData = r18;
      r16 = Reflect.apply(r16, r5, [r13]);
      r18 = r15.useAnimatedStyle;
      r13 = r25[19];
      r19 = [];
      r19[0] = r13;
      r19[1] = r39;
      r13 = r20[11];
      r13 = Reflect.apply(r21, r5, [r13]);
      r13 = r13.EDGE_RAIL_LOBE_RADIUS;
      r19[2] = r13;
      r13 = r20[11];
      r13 = Reflect.apply(r21, r5, [r13]);
      r13 = r13.EDGE_RAIL_GEAR_SIZE;
      r19[3] = r13;
      r13 = H.scope(null);
      r13[0] = r5;
      r13[1] = r5;
      r13[2] = r5;
      r34 = r19;
      r22 = H.begin(r34);
      r19 = r34;
      step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
      r19 = r22;
      r4 = r19 === r5;
      r19 = void 0;
      if (!(r4)) {
        r19 = r30;
      }
      r33 = void 0;
      if (!(r4)) {
        r30 = r34;
        step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
        r32 = r22;
        r6 = r32 === r5;
        r33 = void 0;
        r4 = r6;
        if (!(r6)) {
          r33 = r30;
          r4 = r6;
        }
      }
      r13[0] = r33;
      r32 = void 0;
      if (!(r4)) {
        r30 = r34;
        step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
        r35 = r22;
        r6 = r35 === r5;
        r32 = void 0;
        r4 = r6;
        if (!(r6)) {
          r32 = r30;
          r4 = r6;
        }
      }
      r13[1] = r32;
      r30 = void 0;
      if (!(r4)) {
        step = H.next(r22); if (step) { r34 = step.value; } else { r22 = r34 = void 0; };
        r35 = r22;
        r6 = r35 === r5;
        r30 = void 0;
        r4 = r6;
        if (!(r6)) {
          r30 = r34;
          r4 = r6;
        }
      }
      r13[2] = r30;
      if (!(r4)) {
        H.close(r22, false);
      }
      r13 = make35821(r13);
      r22 = [];
      r22[0] = r33;
      r22[1] = r32;
      r22[2] = r30;
      r13.__closure = r22;
      r1 = 6139703506438.0;
      r13.__workletHash = r1;
      r13.__initData = r19;
      r38 = Reflect.apply(r18, r5, [r13]);
      r18 = r15.useAnimatedStyle;
      r13 = r25[20];
      r19 = [];
      r19[0] = r13;
      r19[1] = r39;
      r13 = r20[11];
      r13 = Reflect.apply(r21, r5, [r13]);
      r13 = r13.EDGE_RAIL_LOBE_RADIUS;
      r19[2] = r13;
      r4 = r25[14];
      r19[3] = r4;
      r13 = H.scope(null);
      r13[0] = r5;
      r13[1] = r5;
      r13[2] = r5;
      r34 = r19;
      r22 = H.begin(r34);
      r19 = r34;
      step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
      r19 = r22;
      r4 = r19 === r5;
      r19 = void 0;
      if (!(r4)) {
        r19 = r30;
      }
      r33 = void 0;
      if (!(r4)) {
        r30 = r34;
        step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
        r32 = r22;
        r6 = r32 === r5;
        r33 = void 0;
        r4 = r6;
        if (!(r6)) {
          r33 = r30;
          r4 = r6;
        }
      }
      r13[0] = r33;
      r32 = void 0;
      if (!(r4)) {
        r30 = r34;
        step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
        r35 = r22;
        r6 = r35 === r5;
        r32 = void 0;
        r4 = r6;
        if (!(r6)) {
          r32 = r30;
          r4 = r6;
        }
      }
      r13[1] = r32;
      r30 = void 0;
      if (!(r4)) {
        step = H.next(r22); if (step) { r34 = step.value; } else { r22 = r34 = void 0; };
        r35 = r22;
        r6 = r35 === r5;
        r30 = void 0;
        r4 = r6;
        if (!(r6)) {
          r30 = r34;
          r4 = r6;
        }
      }
      r13[2] = r30;
      if (!(r4)) {
        H.close(r22, false);
      }
      r13 = make35822(r13);
      r22 = [];
      r22[0] = r33;
      r22[1] = r32;
      r22[2] = r30;
      r13.__closure = r22;
      r1 = 733536034533.0;
      r13.__workletHash = r1;
      r13.__initData = r19;
      r19 = Reflect.apply(r18, r5, [r13]);
      r13 = r15.useAnimatedProps;
      r22 = r25[21];
      r18 = [];
      r18[0] = r22;
      r18[1] = r11;
      r11 = r20[11];
      r11 = Reflect.apply(r21, r5, [r11]);
      r11 = r11.edgeRailContentHeight;
      r18[2] = r11;
      r18[3] = r39;
      r11 = H.scope(null);
      r11[0] = r5;
      r11[1] = r5;
      r11[2] = r5;
      r34 = r18;
      r22 = H.begin(r34);
      r18 = r34;
      step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
      r18 = r22;
      r4 = r18 === r5;
      r18 = void 0;
      if (!(r4)) {
        r18 = r30;
      }
      r33 = void 0;
      if (!(r4)) {
        r30 = r34;
        step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
        r32 = r22;
        r6 = r32 === r5;
        r33 = void 0;
        r4 = r6;
        if (!(r6)) {
          r33 = r30;
          r4 = r6;
        }
      }
      r11[0] = r33;
      r32 = void 0;
      if (!(r4)) {
        r30 = r34;
        step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
        r35 = r22;
        r6 = r35 === r5;
        r32 = void 0;
        r4 = r6;
        if (!(r6)) {
          r32 = r30;
          r4 = r6;
        }
      }
      r11[1] = r32;
      r30 = void 0;
      if (!(r4)) {
        step = H.next(r22); if (step) { r34 = step.value; } else { r22 = r34 = void 0; };
        r35 = r22;
        r6 = r35 === r5;
        r30 = void 0;
        r4 = r6;
        if (!(r6)) {
          r30 = r34;
          r4 = r6;
        }
      }
      r11[2] = r30;
      if (!(r4)) {
        H.close(r22, false);
      }
      r11 = make35823(r11);
      r22 = [];
      r22[0] = r33;
      r22[1] = r32;
      r22[2] = r30;
      r11.__closure = r22;
      r1 = 3995704684517.0;
      r11.__workletHash = r1;
      r11.__initData = r18;
      r41 = Reflect.apply(r13, r5, [r11]);
      r11 = r15.useSharedValue;
      r30 = Reflect.apply(r11, r5, [r2]);
      r37[17] = r30;
      r11 = r20[21];
      r11 = Reflect.apply(r21, r5, [r11]);
      r11 = r11.usePressFeedback;
      r18 = Reflect.apply(r11, r5, []);
      r13 = r18.scale;
      r35 = r18.onPressIn;
      r34 = r18.onPressOut;
      r11 = r18.onPress;
      r37[18] = r11;
      r32 = r18.cancel;
      r37[19] = r32;
      r22 = r10.useMemo;
      r18 = [];
      r18[0] = r32;
      r18[1] = r30;
      r18[2] = r27;
      r18[3] = r17;
      r17 = make30321(r37);
      r27 = Reflect.apply(r22, r5, [r17, r18]);
      r17 = r15.useSharedValue;
      r1 = 0;
      if (r36) {
        r1 = r3;
      }
      r22 = Reflect.apply(r17, r5, [r1]);
      r37[20] = r22;
      r30 = r10.useEffect;
      r18 = [];
      r18[0] = r36;
      r18[1] = r22;
      r18[2] = r14;
      r17 = make30322(r37);
      r17 = Reflect.apply(r30, r5, [r17, r18]);
      r18 = r15.useAnimatedStyle;
      r17 = r25[25];
      r30 = [];
      r30[0] = r17;
      r30[1] = r22;
      r17 = r25[12];
      r30[2] = r17;
      r30[3] = r0;
      r17 = H.scope(null);
      r17[0] = r5;
      r17[1] = r5;
      r17[2] = r5;
      r46 = r30;
      r32 = H.begin(r46);
      r30 = r46;
      step = H.next(r32); if (step) { r33 = step.value; } else { r32 = r33 = void 0; };
      r30 = r32;
      r4 = r30 === r5;
      r30 = void 0;
      if (!(r4)) {
        r30 = r33;
      }
      r45 = void 0;
      if (!(r4)) {
        r33 = r46;
        step = H.next(r32); if (step) { r33 = step.value; } else { r32 = r33 = void 0; };
        r42 = r32;
        r6 = r42 === r5;
        r45 = void 0;
        r4 = r6;
        if (!(r6)) {
          r45 = r33;
          r4 = r6;
        }
      }
      r17[0] = r45;
      r42 = void 0;
      if (!(r4)) {
        r33 = r46;
        step = H.next(r32); if (step) { r33 = step.value; } else { r32 = r33 = void 0; };
        r47 = r32;
        r6 = r47 === r5;
        r42 = void 0;
        r4 = r6;
        if (!(r6)) {
          r42 = r33;
          r4 = r6;
        }
      }
      r17[1] = r42;
      r33 = void 0;
      if (!(r4)) {
        step = H.next(r32); if (step) { r46 = step.value; } else { r32 = r46 = void 0; };
        r47 = r32;
        r6 = r47 === r5;
        r33 = void 0;
        r4 = r6;
        if (!(r6)) {
          r33 = r46;
          r4 = r6;
        }
      }
      r17[2] = r33;
      if (!(r4)) {
        H.close(r32, false);
      }
      r17 = make35824(r17);
      r32 = [];
      r32[0] = r45;
      r32[1] = r42;
      r32[2] = r33;
      r17.__closure = r32;
      r1 = 13824684271664.0;
      r17.__workletHash = r1;
      r17.__initData = r30;
      r18 = Reflect.apply(r18, r5, [r17]);
      r17 = r15.useSharedValue;
      r30 = Reflect.apply(r17, r5, [r2]);
      r37[21] = r30;
      r32 = r10.useEffect;
      r17 = [];
      r17[0] = r30;
      r17[1] = r14;
      r14 = make30323(r37);
      r14 = Reflect.apply(r32, r5, [r14, r17]);
      r14 = r15.useAnimatedStyle;
      r32 = r25[26];
      r17 = [];
      r17[0] = r32;
      r17[1] = r30;
      r17[2] = r22;
      r17[3] = r0;
      r22 = r20[11];
      r22 = Reflect.apply(r21, r5, [r22]);
      r22 = r22.EDGE_RAIL_LOBE_RADIUS;
      r17[4] = r22;
      r22 = r20[11];
      r22 = Reflect.apply(r21, r5, [r22]);
      r22 = r22.EDGE_RAIL_GEAR_SIZE;
      r17[5] = r22;
      r17[6] = r13;
      r13 = H.scope(null);
      r13[0] = r5;
      r13[1] = r5;
      r13[2] = r5;
      r13[3] = r5;
      r13[4] = r5;
      r13[5] = r5;
      r47 = r17;
      r22 = H.begin(r47);
      r17 = r47;
      step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
      r17 = r22;
      r4 = r17 === r5;
      r17 = void 0;
      if (!(r4)) {
        r17 = r30;
      }
      r46 = void 0;
      if (!(r4)) {
        r30 = r47;
        step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
        r32 = r22;
        r6 = r32 === r5;
        r46 = void 0;
        r4 = r6;
        if (!(r6)) {
          r46 = r30;
          r4 = r6;
        }
      }
      r13[0] = r46;
      r45 = void 0;
      if (!(r4)) {
        r30 = r47;
        step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
        r32 = r22;
        r6 = r32 === r5;
        r45 = void 0;
        r4 = r6;
        if (!(r6)) {
          r45 = r30;
          r4 = r6;
        }
      }
      r13[1] = r45;
      r42 = void 0;
      if (!(r4)) {
        r30 = r47;
        step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
        r32 = r22;
        r6 = r32 === r5;
        r42 = void 0;
        r4 = r6;
        if (!(r6)) {
          r42 = r30;
          r4 = r6;
        }
      }
      r13[2] = r42;
      r33 = void 0;
      if (!(r4)) {
        r30 = r47;
        step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
        r32 = r22;
        r6 = r32 === r5;
        r33 = void 0;
        r4 = r6;
        if (!(r6)) {
          r33 = r30;
          r4 = r6;
        }
      }
      r13[3] = r33;
      r32 = void 0;
      if (!(r4)) {
        r30 = r47;
        step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
        r48 = r22;
        r6 = r48 === r5;
        r32 = void 0;
        r4 = r6;
        if (!(r6)) {
          r32 = r30;
          r4 = r6;
        }
      }
      r13[4] = r32;
      r30 = void 0;
      if (!(r4)) {
        step = H.next(r22); if (step) { r47 = step.value; } else { r22 = r47 = void 0; };
        r48 = r22;
        r6 = r48 === r5;
        r30 = void 0;
        r4 = r6;
        if (!(r6)) {
          r30 = r47;
          r4 = r6;
        }
      }
      r13[5] = r30;
      if (!(r4)) {
        H.close(r22, false);
      }
      r13 = make35825(r13);
      r22 = [];
      r22[0] = r46;
      r22[1] = r45;
      r22[2] = r42;
      r22[3] = r33;
      r22[4] = r32;
      r22[5] = r30;
      r13.__closure = r22;
      r0 = 5690595681754.0;
      r13.__workletHash = r0;
      r13.__initData = r17;
      r32 = Reflect.apply(r14, r5, [r13]);
      r13 = r15.useAnimatedStyle;
      r17 = r25[27];
      r14 = [];
      r14[0] = r17;
      r14[1] = r12;
      r12 = H.scope(null);
      r12[0] = r5;
      r30 = r14;
      r17 = H.begin(r30);
      r14 = r30;
      step = H.next(r17); if (step) { r22 = step.value; } else { r17 = r22 = void 0; };
      r14 = r17;
      r4 = r14 === r5;
      r14 = void 0;
      if (!(r4)) {
        r14 = r22;
      }
      r22 = void 0;
      if (!(r4)) {
        step = H.next(r17); if (step) { r30 = step.value; } else { r17 = r30 = void 0; };
        r33 = r17;
        r6 = r33 === r5;
        r22 = void 0;
        r4 = r6;
        if (!(r6)) {
          r22 = r30;
          r4 = r6;
        }
      }
      r12[0] = r22;
      if (!(r4)) {
        H.close(r17, false);
      }
      r12 = make35826(r12);
      r17 = [];
      r17[0] = r22;
      r12.__closure = r17;
      r0 = 14416582051198.0;
      r12.__workletHash = r0;
      r12.__initData = r14;
      r13 = Reflect.apply(r13, r5, [r12]);
      r14 = r10.useCallback;
      r12 = [];
      r12[0] = r11;
      r11 = make30324(r37);
      r33 = Reflect.apply(r14, r5, [r11, r12]);
      r12 = r10.useCallback;
      r11 = [];
      r10 = make30325(r25);
      r10 = Reflect.apply(r12, r5, [r10, r11]);
      r37[22] = r10;
      r22 = r25[8];
      r11 = r22.jsxs;
      r10 = r15.default;
      r10 = r10.View;
      r14 = r25[33];
      r17 = r14.track;
      r12 = [];
      r12[0] = r17;
      r17 = {top: null};
      r42 = H.globalValue("Math");
      r30 = r42.max;
      r29 = r9.top;
      r29 = Reflect.apply(r30, r42, [r29, r8]);
      r17.top = r29;
      r29 = "left";
      if (r7) {
        r29 = r28;
      }
      r28 = r20[11];
      r28 = Reflect.apply(r21, r5, [r28]);
      r30 = r28.edgeRailSideInset;
      if (!(r7)) {
        r28 = r9.left;
      } else {
        r28 = r9.right;
      }
      r9 = {pointerEvents: "box-none", style: null, children: null};
      r28 = Reflect.apply(r30, r5, [r28, r40]);
      H.own(r17, r29, r28, true);
      r28 = r20[11];
      r28 = Reflect.apply(r21, r5, [r28]);
      r28 = r28.EDGE_RAIL_WIDTH;
      H.own(r17, "width", r28);
      r12[1] = r17;
      r12[2] = r16;
      r12[3] = r13;
      r9.style = r12;
      r16 = r22.jsx;
      r12 = r15.default;
      r13 = r12.View;
      r12 = {style: null, children: null};
      r30 = r25[3];
      r17 = r30.StyleSheet;
      r28 = r17.absoluteFill;
      r17 = [];
      r17[0] = r28;
      r17[1] = r18;
      r12.style = r17;
      r29 = r22.jsx;
      r17 = r20[24];
      r17 = Reflect.apply(r21, r5, [r17]);
      r28 = r17.EdgeRailPanelShape;
      r17 = {width: null, height: null, edge: null, children: null};
      r40 = r20[11];
      r40 = Reflect.apply(r21, r5, [r40]);
      r40 = r40.EDGE_RAIL_WIDTH;
      r17.width = r40;
      r17.height = r39;
      r17.edge = r31;
      r40 = r22.jsxs;
      r39 = r25[11];
      r31 = {style: null, animatedProps: null, onContentSizeChange: null, showsVerticalScrollIndicator: false, bounces: false, directionalLockEnabled: true, contentContainerStyle: null, children: null};
      r42 = r14.scroll;
      r31.style = r42;
      r31.animatedProps = r41;
      r41 = make30326(r37);
      r31.onContentSizeChange = r41;
      r41 = r14.ringList;
      r31.contentContainerStyle = r41;
      r42 = r43.map;
      r41 = make30327(r37);
      r42 = Reflect.apply(r42, r43, [r41]);
      r41 = [];
      r41[0] = r42;
      r43 = r44.map;
      r42 = make30328(r37);
      r42 = Reflect.apply(r43, r44, [r42]);
      r41[1] = r42;
      r31.children = r41;
      r31 = Reflect.apply(r40, r5, [r39, r31]);
      r17.children = r31;
      r17 = Reflect.apply(r29, r5, [r28, r17]);
      r12.children = r17;
      r13 = Reflect.apply(r16, r5, [r13, r12]);
      r12 = [];
      r12[0] = r13;
      r17 = r22.jsx;
      r13 = r20[22];
      r13 = Reflect.apply(r21, r5, [r13]);
      r16 = r13.GestureDetector;
      r13 = {gesture: null, children: null};
      r13.gesture = r27;
      r29 = r22.jsx;
      r27 = r15.default;
      r28 = r27.View;
      r27 = r14.gearSlot;
      r31 = [];
      r31[0] = r27;
      if (!(r7)) {
        r39 = {right: null};
        r27 = r20[11];
        r27 = Reflect.apply(r21, r5, [r27]);
        r27 = r27.EDGE_RAIL_GEAR_SIZE;
        r27 = -r27;
        r0 = 2;
        r0 = r27 / r0;
        r39.right = r0;
      } else {
        r27 = {left: null};
        r40 = r20[11];
        r40 = Reflect.apply(r21, r5, [r40]);
        r40 = r40.EDGE_RAIL_GEAR_SIZE;
        r40 = -r40;
        r0 = 2;
        r0 = r40 / r0;
        r27.left = r0;
        r39 = r27;
      }
      r27 = {pointerEvents: "box-none", style: null, children: null};
      r31[1] = r39;
      r31[2] = r38;
      r31[3] = r32;
      r27.style = r31;
      r32 = r22.jsx;
      r31 = r30.Pressable;
      r30 = {style: null, accessibilityRole: "button", accessibilityLabel: null, hitSlop: 5, onPressIn: null, onPressOut: null, onPress: null, children: null};
      r37 = make30329(r37);
      r30.style = r37;
      if (!(r36)) {
        r36 = "edgeRail.expand";
        r36 = Reflect.apply(r26, r5, [r36]);
      } else {
        r37 = "edgeRail.collapse";
        r36 = Reflect.apply(r26, r5, [r37]);
      }
      r30.accessibilityLabel = r36;
      r30.onPressIn = r35;
      r30.onPressOut = r34;
      r30.onPress = r33;
      r35 = r22.jsx;
      r33 = r20[25];
      r33 = Reflect.apply(r21, r5, [r33]);
      r34 = r33.BrandLogo;
      r33 = {size: null, tone: "light"};
      r36 = r20[11];
      r36 = Reflect.apply(r21, r5, [r36]);
      r36 = r36.EDGE_RAIL_GEAR_SIZE;
      r0 = 10;
      r0 = r36 - r0;
      r33.size = r0;
      r33 = Reflect.apply(r35, r5, [r34, r33]);
      r30.children = r33;
      r30 = Reflect.apply(r32, r5, [r31, r30]);
      r27.children = r30;
      r27 = Reflect.apply(r29, r5, [r28, r27]);
      r13.children = r27;
      r13 = Reflect.apply(r17, r5, [r16, r13]);
      r12[1] = r13;
      r13 = null;
      if (r24) {
        r16 = r22.jsx;
        r15 = r15.default;
        r15 = r15.View;
        r14 = r14.settingsSlot;
        r17 = [];
        r17[0] = r14;
        if (!(r7)) {
          r27 = {right: null};
          r14 = r20[11];
          r14 = Reflect.apply(r21, r5, [r14]);
          r14 = r14.EDGE_RAIL_GEAR_SIZE;
          r0 = 2;
          r2 = r14 / r0;
          r0 = 6;
          r0 = r2 + r0;
          r27.right = r0;
        } else {
          r14 = {left: null};
          r28 = r20[11];
          r28 = Reflect.apply(r21, r5, [r28]);
          r28 = r28.EDGE_RAIL_GEAR_SIZE;
          r0 = 2;
          r2 = r28 / r0;
          r0 = 6;
          r0 = r2 + r0;
          r14.left = r0;
          r27 = r14;
        }
        r14 = {pointerEvents: "box-none", style: null, children: null};
        r17[1] = r27;
        r17[2] = r19;
        r17[3] = r18;
        r14.style = r17;
        r19 = r22.jsx;
        r17 = r25[5];
        r18 = r17.default;
        r17 = {style: null, hitSlop: 9, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
        r25 = make30330(r25);
        r17.style = r25;
        r25 = "edgeRail.settings";
        r25 = Reflect.apply(r26, r5, [r25]);
        r17.accessibilityLabel = r25;
        r17.onPress = r24;
        r22 = r22.jsx;
        r20 = r20[10];
        r20 = Reflect.apply(r21, r5, [r20]);
        r21 = r20.IconSlidersOutline16;
        r20 = {size: 18, color: null};
        r23 = r23.edgeRailText;
        r20.color = r23;
        r20 = Reflect.apply(r22, r5, [r21, r20]);
        r17.children = r20;
        r17 = Reflect.apply(r19, r5, [r18, r17]);
        r14.children = r17;
        r13 = Reflect.apply(r16, r5, [r15, r14]);
      }
      r12[2] = r13;
      r9.children = r12;
      r9 = Reflect.apply(r11, r5, [r10, r9]);
      return r9;
    }, env);
  }

  // F19181 · StaggerItem
  function make19181(env) {
    return H.capture(function StaggerItem(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r5 = arg1;
            r6 = r9[0];
            r4 = r9[1];
            r4 = r4[9];
            r2 = void 0;
            r4 = Reflect.apply(r6, r2, [r4]);
            r4 = r4.c;
            r0 = 3;
            r6 = Reflect.apply(r4, r2, [r0]);
            r11 = r5.index;
            r12 = r5.progress;
            r4 = r5.dir;
            r13 = r5.reduceMotion;
            r8 = r5.children;
            r5 = r9[4];
            r7 = r5.useAnimatedStyle;
            r14 = r9[29];
            r10 = [];
            r10[0] = r14;
            r10[1] = r13;
            r10[2] = r12;
            r10[3] = r11;
            r10[4] = r4;
            r4 = H.scope(null);
            r4[0] = r2;
            r4[1] = r2;
            r4[2] = r2;
            r4[3] = r2;
            r16 = r10;
            r11 = H.begin(r16);
            r10 = r16;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r10 = r11;
            r1 = r10 === r2;
            r10 = void 0;
            if (r1) { block = 154; continue; }
            r10 = r12;
          case 154:
            r15 = void 0;
            if (r1) { block = 187; continue; }
            r12 = r16;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r13 = r11;
            r3 = r13 === r2;
            r15 = void 0;
            r1 = r3;
            if (r3) { block = 187; continue; }
            r15 = r12;
            r1 = r3;
          case 187:
            r4[0] = r15;
            r14 = void 0;
            if (r1) { block = 224; continue; }
            r12 = r16;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r13 = r11;
            r3 = r13 === r2;
            r14 = void 0;
            r1 = r3;
            if (r3) { block = 224; continue; }
            r14 = r12;
            r1 = r3;
          case 224:
            r4[1] = r14;
            r13 = void 0;
            if (r1) { block = 261; continue; }
            r12 = r16;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r17 = r11;
            r3 = r17 === r2;
            r13 = void 0;
            r1 = r3;
            if (r3) { block = 261; continue; }
            r13 = r12;
            r1 = r3;
          case 261:
            r4[2] = r13;
            r12 = void 0;
            if (r1) { block = 295; continue; }
            step = H.next(r11); if (step) { r16 = step.value; } else { r11 = r16 = void 0; };
            r17 = r11;
            r3 = r17 === r2;
            r12 = void 0;
            r1 = r3;
            if (r3) { block = 295; continue; }
            r12 = r16;
            r1 = r3;
          case 295:
            r4[3] = r12;
            if (r1) { block = 305; continue; }
            H.close(r11, false);
          case 305:
            r4 = make35828(r4);
            r11 = [];
            r11[0] = r15;
            r11[1] = r14;
            r11[2] = r13;
            r11[3] = r12;
            r4.__closure = r11;
            r0 = 7780617239451.0;
            r4.__workletHash = r0;
            r4.__initData = r10;
            r7 = Reflect.apply(r7, r2, [r4]);
            r4 = r6[0];
            if (!(r4 === r8)) { block = 385; continue; }
            r4 = r6[1];
            if (!(r4 === r7)) { block = 385; continue; }
            r4 = r6[2];
            block = 447; continue;
          case 385:
            r9 = r9[8];
            r10 = r9.jsx;
            r5 = r5.default;
            r9 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r7;
            r5.children = r8;
            r5 = Reflect.apply(r10, r2, [r9, r5]);
            r0 = 0;
            r6[r0] = r8;
            r0 = 1;
            r6[r0] = r7;
            r0 = 2;
            r6[r0] = r5;
            r4 = r5;
          case 447:
            return r4;
        }
      }
    }, env);
  }

  // F19182 · RingCell
  function make19182(env) {
    return H.capture(function RingCell(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r6 = arg1;
            r13 = r11[0];
            r3 = r11[1];
            r4 = r3[9];
            r1 = void 0;
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.c;
            r0 = 17;
            r5 = Reflect.apply(r4, r1, [r0]);
            r4 = r6.item;
            r9 = r6.colors;
            r8 = r6.label;
            r6 = r5[0];
            if (!(r6 === r9)) { block = 80; continue; }
            r7 = r5[1];
            r6 = r4.tone;
            if (!(r7 === r6)) { block = 80; continue; }
            r12 = r5[2];
            block = 151; continue;
          case 80:
            r7 = r4.tone;
            r6 = "task";
            if (r6 === r7) { block = 117; continue; }
            r6 = "usage";
            if (r6 === r7) { block = 109; continue; }
            r6 = r9.edgeRingToken;
            block = 123; continue;
          case 109:
            r6 = r9.edgeRingUsage;
            block = 123; continue;
          case 117:
            r6 = r9.edgeRingTask;
          case 123:
            r0 = 0;
            r5[r0] = r9;
            r7 = r4.tone;
            r0 = 1;
            r5[r0] = r7;
            r0 = 2;
            r5[r0] = r6;
            r12 = r6;
          case 151:
            r10 = r4.value;
            r2 = null;
            if (!(r10 == r2)) { block = 164; continue; }
            r10 = 0;
          case 164:
            r6 = r5[3];
            if (!(r6 === r12)) { block = 191; continue; }
            r7 = r5[4];
            r6 = r4.icon;
            if (!(r7 === r6)) { block = 191; continue; }
            r6 = r5[5];
            block = 258; continue;
          case 191:
            r7 = r11[8];
            r15 = r7.jsx;
            r14 = r11[9];
            r7 = {icon: null, color: null};
            r16 = r4.icon;
            r7.icon = r16;
            r7.color = r12;
            r7 = Reflect.apply(r15, r1, [r14, r7]);
            r0 = 3;
            r5[r0] = r12;
            r14 = r4.icon;
            r0 = 4;
            r5[r0] = r14;
            r0 = 5;
            r5[r0] = r7;
            r6 = r7;
          case 258:
            r7 = r5[6];
            if (!(r7 === r12)) { block = 288; continue; }
            r7 = r5[7];
            if (!(r7 === r10)) { block = 288; continue; }
            r7 = r5[8];
            if (!(r7 === r6)) { block = 288; continue; }
            r7 = r5[9];
            block = 371; continue;
          case 288:
            r14 = r11[8];
            r14 = r14.jsx;
            r3 = r3[26];
            r3 = Reflect.apply(r13, r1, [r3]);
            r13 = r3.EdgeRailRing;
            r3 = {progress: null, color: null, children: null};
            r3.progress = r10;
            r3.color = r12;
            r3.children = r6;
            r3 = Reflect.apply(r14, r1, [r13, r3]);
            r0 = 6;
            r5[r0] = r12;
            r0 = 7;
            r5[r0] = r10;
            r0 = 8;
            r5[r0] = r6;
            r0 = 9;
            r5[r0] = r3;
            r7 = r3;
          case 371:
            r3 = r5[10];
            if (!(r3 === r9)) { block = 401; continue; }
            r6 = r5[11];
            r3 = r4.value;
            if (!(r6 === r3)) { block = 401; continue; }
            r6 = r5[12];
            block = 587; continue;
          case 401:
            r10 = r4.value;
            r3 = null;
            if (r10 === r3) { block = 558; continue; }
            r10 = r11[8];
            r13 = r10.jsx;
            r10 = r11[6];
            r12 = r10.default;
            r10 = {style: null, maxFontSizeMultiplier: 1.3, children: null};
            r14 = r11[33];
            r15 = r14.percent;
            r14 = [];
            r14[0] = r15;
            r15 = {color: null};
            r16 = r9.edgeRailText;
            r15.color = r16;
            r14[1] = r15;
            r10.style = r14;
            r14 = globalThis;
            r16 = H.globalValue("Math");
            r15 = r16.round;
            r17 = r4.value;
            if (!(r17 == r2)) { block = 509; continue; }
            r17 = 0;
          case 509:
            r0 = 100;
            r0 = r17 * r0;
            r17 = Reflect.apply(r15, r16, [r0]);
            r14 = H.globalValue("HermesInternal");
            r16 = r14.concat;
            r15 = "%";
            r14 = "";
            r14 = Reflect.apply(r16, r14, [r17, r15]);
            r10.children = r14;
            r3 = Reflect.apply(r13, r1, [r12, r10]);
          case 558:
            r0 = 10;
            r5[r0] = r9;
            r4 = r4.value;
            r0 = 11;
            r5[r0] = r4;
            r0 = 12;
            r5[r0] = r3;
            r6 = r3;
          case 587:
            r3 = r5[13];
            if (!(r3 === r8)) { block = 617; continue; }
            r3 = r5[14];
            if (!(r3 === r7)) { block = 617; continue; }
            r3 = r5[15];
            if (!(r3 === r6)) { block = 617; continue; }
            r3 = r5[16];
            block = 716; continue;
          case 617:
            r4 = r11[8];
            r10 = r4.jsxs;
            r4 = r11[3];
            r9 = r4.View;
            r4 = {style: null, accessibilityLabel: null, children: null};
            r11 = r11[33];
            r11 = r11.cellInner;
            r4.style = r11;
            r4.accessibilityLabel = r8;
            r11 = [];
            r11[0] = r7;
            r11[1] = r6;
            r4.children = r11;
            r4 = Reflect.apply(r10, r1, [r9, r4]);
            r0 = 13;
            r5[r0] = r8;
            r0 = 14;
            r5[r0] = r7;
            r0 = 15;
            r5[r0] = r6;
            r0 = 16;
            r5[r0] = r4;
            r3 = r4;
          case 716:
            return r3;
        }
      }
    }, env);
  }

  // F19183 · EntryCell
  function make19183(env) {
    return H.capture(function EntryCell(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = H.scope(env);
            r6 = arg1;
            r7 = r4[0];
            r5 = r4[1];
            r5 = r5[9];
            r1 = void 0;
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.c;
            r0 = 24;
            r5 = Reflect.apply(r5, r1, [r0]);
            r12 = r6.item;
            r3[0] = r12;
            r7 = r6.onPress;
            r3[1] = r7;
            r9 = r6.colors;
            r3[2] = r9;
            r13 = r6.label;
            r15 = r6.hint;
            r6 = r12.active;
            r2 = true;
            r2 = r6 === r2;
            r3[3] = r2;
            if (r2) { block = 105; continue; }
            r6 = r9.edgeRailText;
            block = 110; continue;
          case 105:
            r6 = r9.primary;
          case 110:
            r8 = r5[0];
            if (!(r8 === r2)) { block = 137; continue; }
            r10 = r5[1];
            r8 = r9.surface;
            if (!(r10 === r8)) { block = 137; continue; }
            r11 = r5[2];
            block = 170; continue;
          case 137:
            r8 = make30331(r3);
            r0 = 0;
            r5[r0] = r2;
            r9 = r9.surface;
            r0 = 1;
            r5[r0] = r9;
            r0 = 2;
            r5[r0] = r8;
            r11 = r8;
          case 170:
            r8 = r5[3];
            if (!(r8 === r2)) { block = 184; continue; }
            r10 = r5[4];
            block = 211; continue;
          case 184:
            r8 = {selected: null};
            r8.selected = r2;
            r0 = 3;
            r5[r0] = r2;
            r0 = 4;
            r5[r0] = r8;
            r10 = r8;
          case 211:
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r14 = r8.concat;
            r9 = "，";
            r8 = "";
            r9 = Reflect.apply(r14, r8, [r13, r9, r15]);
            r14 = r5[5];
            r8 = r12.id;
            if (!(r14 === r8)) { block = 266; continue; }
            r8 = r5[6];
            if (!(r8 === r7)) { block = 266; continue; }
            r8 = r5[7];
            block = 300; continue;
          case 266:
            r3 = make30332(r3);
            r14 = r12.id;
            r0 = 5;
            r5[r0] = r14;
            r0 = 6;
            r5[r0] = r7;
            r0 = 7;
            r5[r0] = r3;
            r8 = r3;
          case 300:
            r3 = r5[8];
            if (!(r3 === r6)) { block = 344; continue; }
            r7 = r5[9];
            r3 = r12.icon;
            if (!(r7 === r3)) { block = 344; continue; }
            r7 = r5[10];
            r3 = r12.iconUri;
            if (!(r7 === r3)) { block = 344; continue; }
            r7 = r5[11];
            block = 495; continue;
          case 344:
            r3 = r12.iconUri;
            r14 = r4[8];
            r16 = r14.jsx;
            if (r3) { block = 393; continue; }
            r14 = r4[10];
            r3 = {icon: null, color: null};
            r15 = r12.icon;
            r3.icon = r15;
            r3.color = r6;
            r3 = Reflect.apply(r16, r1, [r14, r3]);
            block = 453; continue;
          case 393:
            r14 = r4[3];
            r15 = r14.Image;
            r14 = {source: null, style: null, resizeMode: "contain"};
            r17 = {uri: null};
            r18 = r12.iconUri;
            r17.uri = r18;
            r14.source = r17;
            r17 = r4[33];
            r17 = r17.entryImage;
            r14.style = r17;
            r3 = Reflect.apply(r16, r1, [r15, r14]);
          case 453:
            r0 = 8;
            r5[r0] = r6;
            r14 = r12.icon;
            r0 = 9;
            r5[r0] = r14;
            r12 = r12.iconUri;
            r0 = 10;
            r5[r0] = r12;
            r0 = 11;
            r5[r0] = r3;
            r7 = r3;
          case 495:
            r3 = r5[12];
            if (!(r3 === r6)) { block = 509; continue; }
            r12 = r5[13];
            block = 558; continue;
          case 509:
            r3 = r4[33];
            r14 = r3.entryCaption;
            r3 = [];
            r3[0] = r14;
            r14 = {color: null};
            r14.color = r6;
            r3[1] = r14;
            r0 = 12;
            r5[r0] = r6;
            r0 = 13;
            r5[r0] = r3;
            r12 = r3;
          case 558:
            r3 = r5[14];
            if (!(r3 === r13)) { block = 580; continue; }
            r3 = r5[15];
            if (!(r3 === r12)) { block = 580; continue; }
            r6 = r5[16];
            block = 646; continue;
          case 580:
            r3 = r4[8];
            r15 = r3.jsx;
            r3 = r4[6];
            r14 = r3.default;
            r3 = {style: null, numberOfLines: 1, maxFontSizeMultiplier: 1.3, children: null};
            r3.style = r12;
            r3.children = r13;
            r3 = Reflect.apply(r15, r1, [r14, r3]);
            r0 = 14;
            r5[r0] = r13;
            r0 = 15;
            r5[r0] = r12;
            r0 = 16;
            r5[r0] = r3;
            r6 = r3;
          case 646:
            r3 = r5[17];
            if (!(r3 === r11)) { block = 700; continue; }
            r3 = r5[18];
            if (!(r3 === r10)) { block = 700; continue; }
            r3 = r5[19];
            if (!(r3 === r9)) { block = 700; continue; }
            r3 = r5[20];
            if (!(r3 === r8)) { block = 700; continue; }
            r3 = r5[21];
            if (!(r3 === r7)) { block = 700; continue; }
            r3 = r5[22];
            if (!(r3 === r6)) { block = 700; continue; }
            r3 = r5[23];
            block = 818; continue;
          case 700:
            r12 = r4[8];
            r13 = r12.jsxs;
            r4 = r4[5];
            r12 = r4.default;
            r4 = {haptic: false, style: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, onPress: null, children: null};
            r4.style = r11;
            r4.accessibilityState = r10;
            r4.accessibilityLabel = r9;
            r4.onPress = r8;
            r14 = [];
            r14[0] = r7;
            r14[1] = r6;
            r4.children = r14;
            r4 = Reflect.apply(r13, r1, [r12, r4]);
            r0 = 17;
            r5[r0] = r11;
            r0 = 18;
            r5[r0] = r10;
            r0 = 19;
            r5[r0] = r9;
            r0 = 20;
            r5[r0] = r8;
            r0 = 21;
            r5[r0] = r7;
            r0 = 22;
            r5[r0] = r6;
            r0 = 23;
            r5[r0] = r4;
            r3 = r4;
          case 818:
            return r3;
        }
      }
    }, env);
  }

  // F30315 · t3
  function make30315(env) {
    return H.capture(function t3(arg1) {
      const scope = H.scope(null);
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      scope[0] = get_height;
      const value = env[0];
      const value2 = make35815(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F30316
  function make30316(env) {
    return H.capture(function fn30316() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r4 = env;
      r6 = r4[7];
      r5 = r4[6];
      if (!(r6 === r5)) {
        r6 = r4[2];
        if (!(r6)) {
          r7 = r4[9];
          r8 = env.p;
          r6 = r8[4];
          r9 = r6.withTiming;
          r8 = r8[15];
          r10 = [];
          r10[0] = r8;
          r6 = r6.runOnJS;
          r10[1] = r6;
          r6 = r4[8];
          r10[2] = r6;
          r10[3] = r5;
          r6 = H.scope(null);
          r2 = void 0;
          r6[0] = r2;
          r6[1] = r2;
          r6[2] = r2;
          r11 = r10;
          r8 = H.begin(r11);
          r10 = r11;
          step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
          r10 = r8;
          r1 = r10 === r2;
          r10 = void 0;
          if (!(r1)) {
            r10 = r12;
          }
          r14 = void 0;
          if (!(r1)) {
            r12 = r11;
            step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
            r13 = r8;
            r3 = r13 === r2;
            r14 = void 0;
            r1 = r3;
            if (!(r3)) {
              r14 = r12;
              r1 = r3;
            }
          }
          r6[0] = r14;
          r13 = void 0;
          if (!(r1)) {
            r12 = r11;
            step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
            r15 = r8;
            r3 = r15 === r2;
            r13 = void 0;
            r1 = r3;
            if (!(r3)) {
              r13 = r12;
              r1 = r3;
            }
          }
          r6[1] = r13;
          r12 = void 0;
          if (!(r1)) {
            step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
            r15 = r8;
            r3 = r15 === r2;
            r12 = void 0;
            r1 = r3;
            if (!(r3)) {
              r12 = r11;
              r1 = r3;
            }
          }
          r6[2] = r12;
          if (!(r1)) {
            H.close(r8, false);
          }
          r8 = {duration: 120};
          r6 = make38033(r6);
          r11 = [];
          r11[0] = r14;
          r11[1] = r13;
          r11[2] = r12;
          r6.__closure = r11;
          r0 = 7586365930217.0;
          r6.__workletHash = r0;
          r6.__initData = r10;
          r0 = 0;
          r6 = Reflect.apply(r9, r2, [r0, r8, r6]);
          r7.value = r6;
          return r2;
        }
        r4 = r4[8];
        r2 = void 0;
        r4 = Reflect.apply(r4, r2, [r5]);
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F30317
  function make30317(env) {
    return H.capture(function fn30317() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[2];
      r2 = r2[9];
      if (!(r3)) {
        r3 = env.p;
        r3 = r3[4];
        r4 = r3.withTiming;
        r0 = 1;
        r1 = void 0;
        r3 = {duration: 180};
        r3 = Reflect.apply(r4, r1, [r0, r3]);
        r2.value = r3;
        return r1;
      }
      r0 = 1;
      r2.value = r0;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F30318
  function make30318(env) {
    return H.capture(function fn30318() {
      const value = env[10];
      const get_filter = value.filter;
      const value2 = make35816(env);
      const value3 = Reflect.apply(get_filter, value, [value2]);
      const get_map = value3.map;
      const value4 = make35817(void 0);
      return Reflect.apply(get_map, value3, [value4]);
    }, env);
  }

  // F30319
  function make30319(env) {
    return H.capture(function fn30319() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = globalThis;
              r0 = H.globalValue("Map");
              r1 = void 0;
              r9 = r1;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r1;
              r1 = env;
              r1 = r1[10];
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 38:
              handler = -1;
              r4 = r3;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r1) { block = 83; continue; }
              handler = 76;
              r6 = r0.set;
              r5 = r4.key;
              r4 = r4.active;
              r4 = Reflect.apply(r6, r0, [r5, r4]);
              block = 38; continue;
            case 76:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 83:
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

  // F30320
  function make30320(env) {
    return H.capture(function fn30320() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r3 = r1[2];
      r2 = r1[16];
      if (!(r3)) {
        r3 = env.p;
        r4 = r3[4];
        r5 = r4.withSpring;
        r6 = r1[4];
        r4 = r1[15];
        r4 = r6 * r4;
        r6 = r3[0];
        r3 = r3[1];
        r3 = r3[20];
        r0 = void 0;
        r3 = Reflect.apply(r6, r0, [r3]);
        r3 = r3.SPRING;
        r3 = r3.swift;
        r3 = Reflect.apply(r5, r0, [r4, r3]);
        r2.value = r3;
        return r0;
      }
      r3 = r1[4];
      r1 = r1[15];
      r1 = r3 * r1;
      r2.value = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30321
  function make30321(env) {
    return H.capture(function fn30321() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      r4 = env;
      r7 = env.p;
      r10 = r7[0];
      r9 = r7[1];
      r5 = r9[22];
      r2 = void 0;
      r5 = Reflect.apply(r10, r2, [r5]);
      r6 = r5.Gesture;
      r5 = r6.Pan;
      r6 = Reflect.apply(r5, r6, []);
      r5 = r6.enabled;
      r8 = r4[15];
      r0 = 0;
      r1 = r8 > r0;
      r11 = Reflect.apply(r5, r6, [r1]);
      r6 = r11.activeOffsetY;
      r5 = [-6, 6];
      r11 = Reflect.apply(r6, r11, [r5]);
      r6 = r11.failOffsetX;
      r5 = [-12, 12];
      r13 = Reflect.apply(r6, r11, [r5]);
      r12 = r13.onStart;
      r5 = r7[22];
      r14 = [];
      r14[0] = r5;
      r11 = r7[4];
      r5 = r11.runOnJS;
      r14[1] = r5;
      r5 = r4[19];
      r14[2] = r5;
      r5 = r4[17];
      r14[3] = r5;
      r4 = r4[16];
      r14[4] = r4;
      r6 = H.scope(null);
      r6[0] = r2;
      r6[1] = r2;
      r6[2] = r2;
      r6[3] = r2;
      r20 = r14;
      r15 = H.begin(r20);
      r14 = r20;
      step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
      r14 = r15;
      r1 = r14 === r2;
      r14 = void 0;
      if (!(r1)) {
        r14 = r16;
      }
      r19 = void 0;
      if (!(r1)) {
        r16 = r20;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r3 = r17 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r16;
          r1 = r3;
        }
      }
      r6[0] = r19;
      r18 = void 0;
      if (!(r1)) {
        r16 = r20;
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
      r6[1] = r18;
      r17 = void 0;
      if (!(r1)) {
        r16 = r20;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r21 = r15;
        r3 = r21 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r16;
          r1 = r3;
        }
      }
      r6[2] = r17;
      r16 = void 0;
      if (!(r1)) {
        step = H.next(r15); if (step) { r20 = step.value; } else { r15 = r20 = void 0; };
        r21 = r15;
        r3 = r21 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r20;
          r1 = r3;
        }
      }
      r6[3] = r16;
      if (!(r1)) {
        H.close(r15, false);
      }
      r6 = make38035(r6);
      r15 = [];
      r15[0] = r19;
      r15[1] = r18;
      r15[2] = r17;
      r15[3] = r16;
      r6.__closure = r15;
      r0 = 2294020414660.0;
      r6.__workletHash = r0;
      r6.__initData = r14;
      r12 = Reflect.apply(r12, r13, [r6]);
      r6 = r12.onUpdate;
      r14 = r7[23];
      r13 = [];
      r13[0] = r14;
      r13[1] = r5;
      r13[2] = r4;
      r13[3] = r8;
      r5 = H.scope(null);
      r5[0] = r2;
      r5[1] = r2;
      r5[2] = r2;
      r18 = r13;
      r14 = H.begin(r18);
      r13 = r18;
      step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
      r13 = r14;
      r1 = r13 === r2;
      r13 = void 0;
      if (!(r1)) {
        r13 = r15;
      }
      r17 = void 0;
      if (!(r1)) {
        r15 = r18;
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
      r5[0] = r17;
      r16 = void 0;
      if (!(r1)) {
        r15 = r18;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r19 = r14;
        r3 = r19 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r15;
          r1 = r3;
        }
      }
      r5[1] = r16;
      r15 = void 0;
      if (!(r1)) {
        step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
        r19 = r14;
        r3 = r19 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r18;
          r1 = r3;
        }
      }
      r5[2] = r15;
      if (!(r1)) {
        H.close(r14, false);
      }
      r5 = make38036(r5);
      r14 = [];
      r14[0] = r17;
      r14[1] = r16;
      r14[2] = r15;
      r5.__closure = r14;
      r0 = 9272991257384.0;
      r5.__workletHash = r0;
      r5.__initData = r13;
      r6 = Reflect.apply(r6, r12, [r5]);
      r5 = r6.onEnd;
      r12 = r7[24];
      r7 = [];
      r7[0] = r12;
      r11 = r11.runOnJS;
      r7[1] = r11;
      r9 = r9[12];
      r9 = Reflect.apply(r10, r2, [r9]);
      r9 = r9.setEdgeRailOffsetRatio;
      r7[2] = r9;
      r7[3] = r8;
      r7[4] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r13 = r7;
      r8 = H.begin(r13);
      r7 = r13;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r12 = void 0;
      if (!(r1)) {
        r9 = r13;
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
      r4[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        r9 = r13;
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
      r4[1] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r13;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r14 = r8;
        r3 = r14 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[2] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
        r14 = r8;
        r3 = r14 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r13;
          r1 = r3;
        }
      }
      r4[3] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make38037(r4);
      r8 = [];
      r8[0] = r12;
      r8[1] = r11;
      r8[2] = r10;
      r8[3] = r9;
      r4.__closure = r8;
      r0 = 16344556588617.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r4 = Reflect.apply(r5, r6, [r4]);
      return r4;
    }, env);
  }

  // F30322
  function make30322(env) {
    return H.capture(function fn30322() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r5 = r4[2];
      r3 = r4[20];
      if (!(r5)) {
        r7 = env.p;
        r5 = r7[4];
        r6 = r5.withSpring;
        r5 = r4[3];
        r0 = 0;
        if (r5) {
          r0 = 1;
        }
        r8 = r7[0];
        r7 = r7[1];
        r7 = r7[20];
        r2 = void 0;
        r7 = Reflect.apply(r8, r2, [r7]);
        r7 = r7.SPRING;
        if (!(r5)) {
          r5 = r7.swift;
        } else {
          r5 = r7.panel;
        }
        r5 = Reflect.apply(r6, r2, [r0, r5]);
        r3.value = r5;
        return r2;
      }
      r4 = r4[3];
      r0 = 0;
      if (r4) {
        r0 = 1;
      }
      r3.value = r0;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F30323
  function make30323(env) {
    return H.capture(function fn30323() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[21];
      r4 = r2[2];
      r0 = 1;
      r2 = r0;
      if (!(r4)) {
        r4 = env.p;
        r5 = r4[4];
        r5 = r5.withSpring;
        r6 = r4[0];
        r4 = r4[1];
        r4 = r4[20];
        r1 = void 0;
        r4 = Reflect.apply(r6, r1, [r4]);
        r4 = r4.SPRING;
        r4 = r4.panel;
        r2 = Reflect.apply(r5, r1, [r0, r4]);
      }
      r3.value = r2;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F30324
  function make30324(env) {
    return H.capture(function fn30324() {
      const value = env[18];
      value();
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[12];
      const value5 = value2(value4);
      const get_toggleEdgeRailExpanded = value5.toggleEdgeRailExpanded;
      get_toggleEdgeRailExpanded();
      return void 0;
    }, env);
  }

  // F30325
  function make30325(env) {
    return H.capture(function fn30325(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[23];
      const value4 = value(value3);
      const get_toggleEdgeRailEntry = value4.toggleEdgeRailEntry;
      return get_toggleEdgeRailEntry(arg1);
    }, env);
  }

  // F30326 · onContentSizeChange
  function make30326(env) {
    return H.capture(function onContentSizeChange(arg1, arg2) {
      const scope = H.scope(null);
      scope[0] = arg2;
      const value = env[14];
      const value2 = make35827(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F30327
  function make30327(env) {
    return H.capture(function fn30327(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r13 = env;
      r2 = arg1;
      r10 = env.p;
      r11 = r10[8];
      r5 = r11.jsx;
      r4 = r10[30];
      r3 = {index: null, progress: null, dir: null, reduceMotion: null, children: null};
      r6 = arg2;
      r3.index = r6;
      r6 = r13[20];
      r3.progress = r6;
      r0 = r13[12];
      r3.dir = r0;
      r6 = r13[2];
      r3.reduceMotion = r6;
      r8 = r11.jsx;
      r6 = r10[3];
      r7 = r6.View;
      r6 = {style: null, children: null};
      r9 = r10[33];
      r9 = r9.ringSlot;
      r6.style = r9;
      r12 = r2.kind;
      r9 = "entry";
      if (!(r12 === r9)) {
        r14 = r11.jsx;
        r12 = r10[31];
        r9 = {item: null, colors: null, label: null};
        r9.item = r2;
        r15 = r13[0];
        r9.colors = r15;
        r16 = r13[1];
        r15 = r2.labelKey;
        r0 = void 0;
        r15 = Reflect.apply(r16, r0, [r15]);
        r9.label = r15;
        r9 = Reflect.apply(r14, r0, [r12, r9]);
      } else {
        r12 = r11.jsx;
        r11 = r10[32];
        r10 = {item: null, onPress: null, colors: null, label: null, hint: null};
        r14 = {};
        r20 = r14;
        r19 = r2;
        r15 = H.spread(r20, r19);
        r16 = r13[11];
        r17 = r16.get;
        r15 = r2.id;
        r15 = Reflect.apply(r17, r16, [r15]);
        r1 = true;
        r0 = r15 === r1;
        H.own(r14, "active", r0);
        r10.item = r14;
        r14 = r13[22];
        r10.onPress = r14;
        r14 = r13[0];
        r10.colors = r14;
        r15 = r13[1];
        r13 = r2.labelKey;
        r0 = void 0;
        r13 = Reflect.apply(r15, r0, [r13]);
        r10.label = r13;
        r14 = r2.group;
        r13 = "quick";
        if (!(r14 === r13)) {
          r14 = r16.get;
          r13 = r2.id;
          r13 = Reflect.apply(r14, r16, [r13]);
          if (!(r13 === r1)) {
            r13 = "edgeRail.restore";
            r13 = Reflect.apply(r15, r0, [r13]);
          } else {
            r14 = "edgeRail.collapse";
            r13 = Reflect.apply(r15, r0, [r14]);
          }
        } else {
          r14 = "edgeRail.action.run";
          r13 = Reflect.apply(r15, r0, [r14]);
        }
        r10.hint = r13;
        r9 = Reflect.apply(r12, r0, [r11, r10]);
      }
      r6.children = r9;
      r0 = void 0;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r3.children = r6;
      r2 = r2.id;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F30328
  function make30328(env) {
    return H.capture(function fn30328(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r12 = env;
      r1 = arg1;
      r8 = env.p;
      r9 = r8[8];
      r4 = r9.jsx;
      r3 = r8[30];
      r2 = {index: null, progress: null, dir: null, reduceMotion: null, children: null};
      r5 = r12[13];
      r6 = r5.length;
      r5 = arg2;
      r5 = r6 + r5;
      r2.index = r5;
      r5 = r12[20];
      r2.progress = r5;
      r0 = r12[12];
      r2.dir = r0;
      r5 = r12[2];
      r2.reduceMotion = r5;
      r7 = r9.jsx;
      r5 = r8[3];
      r6 = r5.View;
      r5 = {style: null, children: null};
      r10 = r8[33];
      r10 = r10.ringSlot;
      r5.style = r10;
      r10 = r9.jsx;
      r9 = r8[32];
      r8 = {item: null, onPress: null, colors: null, label: null, hint: null};
      r8.item = r1;
      r11 = r12[22];
      r8.onPress = r11;
      r11 = r12[0];
      r8.colors = r11;
      r11 = r1.label;
      r0 = null;
      if (!(!(r11 == r0))) {
        r14 = r12[1];
        r13 = r1.labelKey;
        r0 = void 0;
        r11 = Reflect.apply(r14, r0, [r13]);
      }
      r8.label = r11;
      r11 = r1.active;
      r13 = r12[1];
      r0 = void 0;
      if (!(r11)) {
        r11 = "edgeRail.restore";
        r11 = Reflect.apply(r13, r0, [r11]);
      } else {
        r12 = "edgeRail.collapse";
        r11 = Reflect.apply(r13, r0, [r12]);
      }
      r8.hint = r11;
      r8 = Reflect.apply(r10, r0, [r9, r8]);
      r5.children = r8;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r2.children = r5;
      r6 = r1.id;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r1 = "stack:";
      r1 = Reflect.apply(r5, r1, [r6]);
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F30329 · style
  function make30329(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = arg1;
      r4 = r2.pressed;
      r2 = env.p;
      r2 = r2[33];
      r3 = r2.gear;
      r2 = [];
      r2[0] = r3;
      r3 = {backgroundColor: null, opacity: null};
      r5 = env;
      r5 = r5[0];
      r5 = r5.edgeRailText;
      r3.backgroundColor = r5;
      r0 = 1;
      if (r4) {
        r0 = 0.82;
      }
      r3.opacity = r0;
      r2[1] = r3;
      return r2;
    }, env);
  }

  // F30330 · style
  function make30330(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r3 = r2.pressed;
      r2 = env;
      r2 = r2[33];
      r4 = r2.settingsButton;
      r2 = [];
      r2[0] = r4;
      r0 = 1;
      if (r3) {
        r0 = 0.6;
      }
      r3 = {opacity: null};
      r3.opacity = r0;
      r2[1] = r3;
      return r2;
    }, env);
  }

  // F30331 · t1
  function make30331(env) {
    return H.capture(function t1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r4 = env.p;
      r1 = r4[33];
      r3 = r1.entry;
      r1 = [];
      r1[0] = r3;
      r3 = {minHeight: null};
      r6 = r4[0];
      r4 = r4[1];
      r4 = r4[11];
      r0 = void 0;
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = r4.EDGE_RAIL_HIT_SIZE;
      r3.minHeight = r4;
      r1[1] = r3;
      r3 = r5[3];
      if (r3) {
        r4 = {backgroundColor: null};
        r5 = r5[2];
        r5 = r5.surface;
        r4.backgroundColor = r5;
        r3 = r4;
      }
      r1[2] = r3;
      if (r2) {
        r2 = {opacity: 0.72};
      }
      r1[3] = r2;
      return r1;
    }, env);
  }

  // F30332 · t4
  function make30332(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[1];
      r1 = r1[0];
      r1 = r1.id;
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      if (r1) {
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[27];
        r1 = Reflect.apply(r2, r0, [r1]);
        r2 = r1.playHaptic;
        r1 = "tick";
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      return r0;
    }, env);
  }

  // F35815
  function make35815(env) {
    return H.capture(function fn35815(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.abs;
      r1 = env;
      r1 = r1[0];
      r3 = r2 - r1;
      r3 = Reflect.apply(r4, r5, [r3]);
      r0 = 0.5;
      if (!(!(r3 < r0))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F35816
  function make35816(env) {
    return H.capture(function fn35816(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[5];
      const get_some = value.some;
      const value2 = make38034(scope);
      const value3 = Reflect.apply(get_some, value, [value2]);
      return !value3;
    }, env);
  }

  // F35817
  function make35817(env) {
    return H.capture(function fn35817(arg1) {
      const value = {id: null, labelKey: null, icon: null, value: null, tone: "token", kind: "entry", active: null, label: null, iconUri: null};
      const get_key = arg1.key;
      value.id = get_key;
      const get_labelKey = arg1.labelKey;
      value.labelKey = get_labelKey;
      const get_key2 = arg1.key;
      value.icon = get_key2;
      const get_active = arg1.active;
      value.active = get_active;
      const get_label = arg1.label;
      value.label = get_label;
      const get_iconUri = arg1.iconUri;
      value.iconUri = get_iconUri;
      return value;
    }, env);
  }

  // F35818 · EdgeRailTsx2
  function make35818(env) {
    return H.capture(function EdgeRailTsx2() {
      const value = env[0];
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const value2 = env[1];
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const value3 = env[2];
      const get_value = value3.value;
      const value4 = Reflect.apply(get_max, global_Math2, [0, get_value]);
      const value5 = Reflect.apply(get_min, global_Math, [value2, value4]);
      return value + value5;
    }, env);
  }

  // F35819 · EdgeRailTsx3
  function make35819(env) {
    return H.capture(function EdgeRailTsx3() {
      const value = env[0];
      const value2 = env[1];
      const value3 = env[2];
      const value4 = env[3];
      const get_value = value4.value;
      return value(value2, value3, get_value);
    }, env);
  }

  // F35820 · EdgeRailTsx4
  function make35820(env) {
    return H.capture(function EdgeRailTsx4() {
      const value = {height: null, transform: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.height = get_value;
      const value3 = {translateY: null};
      const value4 = env[1];
      const get_value2 = value4.value;
      const get_value3 = value2.value;
      const value5 = get_value2 - get_value3;
      const value6 = env[2];
      const value7 = value5 + value6;
      value3.translateY = value7;
      const value8 = [];
      value8[0] = value3;
      value.transform = value8;
      return value;
    }, env);
  }

  // F35821 · EdgeRailTsx5
  function make35821(env) {
    return H.capture(function EdgeRailTsx5() {
      const value = {top: null};
      const value2 = env[0];
      const get_value = value2.value;
      const value3 = env[1];
      const value4 = get_value - value3;
      const value5 = env[2];
      const value6 = value5 / 2;
      const value7 = value4 - value6;
      value.top = value7;
      return value;
    }, env);
  }

  // F35822 · EdgeRailTsx6
  function make35822(env) {
    return H.capture(function EdgeRailTsx6() {
      const value = {top: null};
      const value2 = env[0];
      const get_value = value2.value;
      const value3 = env[1];
      const value4 = get_value - value3;
      const value5 = env[2];
      const value6 = value5 / 2;
      const value7 = value4 - value6;
      value.top = value7;
      return value;
    }, env);
  }

  // F35823 · EdgeRailTsx7
  function make35823(env) {
    return H.capture(function EdgeRailTsx7() {
      const value = {scrollEnabled: null};
      const value2 = env[0];
      const value3 = env[1];
      const value4 = env[2];
      const get_value = value4.value;
      const value5 = value3(get_value);
      const get_5 = 0.5;
      const value6 = value5 + get_5;
      const value7 = value2 > value6;
      value.scrollEnabled = value7;
      return value;
    }, env);
  }

  // F35824 · EdgeRailTsx11
  function make35824(env) {
    return H.capture(function EdgeRailTsx11() {
      const value = {transform: null};
      const value2 = {translateX: null};
      const value3 = env[0];
      const get_value = value3.value;
      const value4 = 1 - get_value;
      const value5 = env[1];
      const value6 = value4 * value5;
      const value7 = env[2];
      const value8 = value6 * value7;
      value2.translateX = value8;
      const value9 = [];
      value9[0] = value2;
      value.transform = value9;
      return value;
    }, env);
  }

  // F35825 · EdgeRailTsx12
  function make35825(env) {
    return H.capture(function EdgeRailTsx12() {
      const value = {opacity: null, transform: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      const value3 = {translateX: null};
      const value4 = env[1];
      const get_value2 = value4.value;
      const value5 = 1 - get_value2;
      const value6 = env[2];
      const value7 = value5 * value6;
      const value8 = env[3];
      const value9 = env[4];
      const value10 = value9 / 2;
      const value11 = value8 + value10;
      const get_value3 = value2.value;
      const value12 = 1 - get_value3;
      const value13 = value12 * 6;
      const value14 = value13 * value6;
      const value15 = value7 * value11;
      const value16 = value15 + value14;
      value3.translateX = value16;
      const value17 = [];
      value17[0] = value3;
      const value18 = {scale: null};
      const get_value4 = value2.value;
      const value19 = env[5];
      const get_value5 = value19.value;
      const value20 = get_value4 * get_value5;
      value18.scale = value20;
      value17[1] = value18;
      value.transform = value17;
      return value;
    }, env);
  }

  // F35826 · EdgeRailTsx13
  function make35826(env) {
    return H.capture(function EdgeRailTsx13() {
      const value = {opacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      return value;
    }, env);
  }

  // F35827
  function make35827(env) {
    return H.capture(function fn35827(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.abs;
      r1 = env;
      r1 = r1[0];
      r3 = r2 - r1;
      r3 = Reflect.apply(r4, r5, [r3]);
      r0 = 0.5;
      if (!(!(r3 < r0))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F35828 · EdgeRailTsx14
  function make35828(env) {
    return H.capture(function EdgeRailTsx14() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r4 = r5[0];
      if (!(r4)) {
        r4 = r5[1];
        r9 = r4.value;
        r4 = globalThis;
        r7 = H.globalValue("Math");
        r6 = r7.min;
        r8 = r5[2];
        r0 = 0.06;
        r1 = r8 * r0;
        r0 = 0.45;
        r11 = Reflect.apply(r6, r7, [r0, r1]);
        r3 = r9 <= r11;
        r7 = 0;
        if (!(r3)) {
          r8 = H.globalValue("Math");
          r6 = r8.min;
          r9 = r9 - r11;
          r10 = H.globalValue("Math");
          r4 = r10.max;
          r0 = 1;
          r2 = r0 - r11;
          r1 = 0.001;
          r4 = Reflect.apply(r4, r10, [r1, r2]);
          r4 = r9 / r4;
          r7 = Reflect.apply(r6, r8, [r0, r4]);
        }
        r4 = {opacity: null, transform: null};
        r4.opacity = r7;
        r6 = {translateX: null};
        r0 = 1;
        r1 = r0 - r7;
        r5 = r5[3];
        r0 = 10;
        r0 = r1 * r0;
        r0 = r0 * r5;
        r6.translateX = r0;
        r5 = [];
        r5[0] = r6;
        r4.transform = r5;
        return r4;
      }
      r4 = {opacity: 1};
      return r4;
    }, env);
  }

  // F38033 · EdgeRailTsx1
  function make38033(env) {
    return H.capture(function EdgeRailTsx1(arg1) {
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

  // F38034
  function make38034(env) {
    return H.capture(function fn38034(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_key = value.key;
      return get_id === get_key;
    }, env);
  }

  // F38035 · EdgeRailTsx8
  function make38035(env) {
    return H.capture(function EdgeRailTsx8() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value(value2);
      value3();
      const value4 = env[2];
      const value5 = env[3];
      const get_value = value5.value;
      value4.value = get_value;
      return void 0;
    }, env);
  }

  // F38036 · EdgeRailTsx9
  function make38036(env) {
    return H.capture(function EdgeRailTsx9(arg1) {
      const value = env[0];
      const get_value = value.value;
      const get_translationY = arg1.translationY;
      const value2 = get_value + get_translationY;
      const value3 = env[1];
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const value4 = env[2];
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const value5 = Reflect.apply(get_max, global_Math2, [0, value2]);
      const value6 = Reflect.apply(get_min, global_Math, [value4, value5]);
      value3.value = value6;
      return void 0;
    }, env);
  }

  // F38037 · EdgeRailTsx10
  function make38037(env) {
    return H.capture(function EdgeRailTsx10() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r4 = r5[0];
      r3 = r5[1];
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r3]);
      r6 = r5[2];
      r0 = 0;
      r2 = r6 > r0;
      r3 = 0.5;
      if (r2) {
        r5 = r5[3];
        r5 = r5.value;
        r3 = r5 / r6;
      }
      r3 = Reflect.apply(r4, r1, [r3]);
      return r1;
    }, env);
  }

  return make3012(void 0);
};
