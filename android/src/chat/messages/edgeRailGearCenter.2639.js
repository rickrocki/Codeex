// Metro 2639 · edgeRailGearCenter
module.exports = function(H) {
  // F2640
  function make2640(env) {
    return H.capture(function module2639(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      r9 = H.scope(env);
      r10 = exports;
      r11 = globalThis;
      r14 = H.globalValue("Object");
      r13 = r14.defineProperty;
      r12 = "__esModule";
      r11 = {value: true};
      r11 = Reflect.apply(r13, r14, [r10, r12, r11]);
      r7 = void 0;
      r10.EDGE_RAIL_CHROME_HEIGHT = r7;
      r10.EDGE_RAIL_CONTENT_BOTTOM = r7;
      r10.EDGE_RAIL_CONTENT_TOP = r7;
      r10.EDGE_RAIL_CORNER = r7;
      r10.EDGE_RAIL_GEAR_RIM = r7;
      r10.EDGE_RAIL_GEAR_SIZE = r7;
      r10.EDGE_RAIL_HIT_SIZE = r7;
      r10.EDGE_RAIL_LIST_BOTTOM_PADDING = r7;
      r10.EDGE_RAIL_LOBE_RADIUS = r7;
      r10.EDGE_RAIL_MAX_HEIGHT = r7;
      r10.EDGE_RAIL_PADDING_TOP = r7;
      r10.EDGE_RAIL_PERCENT_GAP = r7;
      r10.EDGE_RAIL_PERCENT_HEIGHT = r7;
      r10.EDGE_RAIL_RING_BLOCK = r7;
      r10.EDGE_RAIL_RING_SIZE = r7;
      r10.EDGE_RAIL_RING_SPACING = r7;
      r10.EDGE_RAIL_RING_STROKE = r7;
      r10.EDGE_RAIL_SIDE_PADDING = r7;
      r10.EDGE_RAIL_TOP_SCOOP = r7;
      r10.EDGE_RAIL_WIDTH = r7;
      r10.edgeRailAnchorRange = r7;
      r10.edgeRailContentHeight = r7;
      r11 = make17763(r9);
      r10.edgeRailGearCenter = r11;
      r11 = make17759(r9);
      r10.edgeRailHeight = r11;
      r10.edgeRailHeightFor = r7;
      r11 = make17760(r9);
      r10.edgeRailItemsHeight = r11;
      r10.edgeRailPath = r7;
      r11 = make17761(r9);
      r10.edgeRailRingTop = r11;
      r11 = make17762(r7);
      r10.edgeRailSideInset = r11;
      r11 = make17758(r7);
      r10.edgeRailViewBox = r11;
      r5 = 360;
      r10.EDGE_RAIL_MAX_HEIGHT = r5;
      r4 = 4;
      r10.EDGE_RAIL_LIST_BOTTOM_PADDING = r4;
      r2 = 58;
      r10.EDGE_RAIL_WIDTH = r2;
      r3 = 26;
      r10.EDGE_RAIL_TOP_SCOOP = r3;
      r0 = 18;
      r10.EDGE_RAIL_CORNER = r0;
      r0 = 34;
      r10.EDGE_RAIL_GEAR_SIZE = r0;
      r0 = 7;
      r10.EDGE_RAIL_GEAR_RIM = r0;
      r0 = 24;
      r10.EDGE_RAIL_LOBE_RADIUS = r0;
      r9[0] = r0;
      r1 = 40;
      r10.EDGE_RAIL_RING_SIZE = r1;
      r1 = 3;
      r10.EDGE_RAIL_RING_STROKE = r1;
      r1 = 9;
      r10.EDGE_RAIL_SIDE_PADDING = r1;
      r1 = 14;
      r10.EDGE_RAIL_PERCENT_HEIGHT = r1;
      r10.EDGE_RAIL_PERCENT_GAP = r4;
      r10.EDGE_RAIL_RING_BLOCK = r2;
      r9[1] = r2;
      r2 = 12;
      r10.EDGE_RAIL_RING_SPACING = r2;
      r9[2] = r2;
      r10.EDGE_RAIL_PADDING_TOP = r2;
      r2 = 44;
      r10.EDGE_RAIL_HIT_SIZE = r2;
      r10.EDGE_RAIL_CONTENT_TOP = r3;
      r9[3] = r3;
      r3 = 48;
      r10.EDGE_RAIL_CONTENT_BOTTOM = r3;
      r9[4] = r3;
      r3 = 74;
      r10.EDGE_RAIL_CHROME_HEIGHT = r3;
      r12 = [];
      r9 = {code: "(function n_edgeRailLayoutTs1(value){return(Math.round(value*10)/10).toString();})"};
      r12[0] = r9;
      r11 = r12;
      r9 = H.begin(r11);
      step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
      r11 = r9;
      r6 = r11 === r7;
      r11 = void 0;
      if (!(r6)) {
        r11 = r12;
      }
      if (!(r6)) {
        H.close(r9, false);
      }
      r9 = make28198(r7);
      r4 = 6854060847010.0;
      r9.__workletHash = r4;
      r9.__initData = r11;
      r11 = [];
      r12 = {code: "(function edgeRailPath_edgeRailLayoutTs2(options){let[n]=this.__closure;const{width:w,height:h,topScoop:topScoop,lobeRadius:lobeRadius,cornerRadius:r}=options;const lobeCy=h-lobeRadius;const lobeTop=lobeCy-lobeRadius;const parts=[];parts.push(\"M \"+n(w-r)+\" 0\");parts.push(\"A \"+n(r)+\" \"+n(r)+\" 0 0 1 \"+n(w)+\" \"+n(r));parts.push(\"L \"+n(w)+\" \"+n(h-r));parts.push(\"A \"+n(r)+\" \"+n(r)+\" 0 0 1 \"+n(w-r)+\" \"+n(h));parts.push(\"L 0 \"+n(h));parts.push(\"A \"+n(lobeRadius)+\" \"+n(lobeRadius)+\" 0 0 1 0 \"+n(lobeTop));parts.push(\"L 0 \"+n(topScoop));parts.push(\"A \"+n(topScoop)+\" \"+n(topScoop)+\" 0 0 0 \"+n(topScoop)+\" 0\");parts.push(\"L \"+n(w-r)+\" 0\");parts.push('Z');return parts.join(' ');})"};
      r11[0] = r12;
      r11[1] = r9;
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
      r9 = make28199(r9);
      r12 = [];
      r12[0] = r13;
      r9.__closure = r12;
      r4 = 14544547404330.0;
      r9.__workletHash = r4;
      r9.__initData = r11;
      r10.edgeRailPath = r9;
      r11 = [];
      r9 = {code: "(function edgeRailAnchorRange_edgeRailLayoutTs3(available){let[EDGE_RAIL_CHROME_HEIGHT,EDGE_RAIL_HIT_SIZE,EDGE_RAIL_LOBE_RADIUS]=this.__closure;const minimum=Math.min(available,EDGE_RAIL_CHROME_HEIGHT+EDGE_RAIL_HIT_SIZE);const start=minimum-EDGE_RAIL_LOBE_RADIUS;return{start:start,travel:Math.max(0,available-minimum)};})"};
      r11[0] = r9;
      r11[1] = r3;
      r11[2] = r2;
      r11[3] = r0;
      r9 = H.scope(env);
      r9[0] = r7;
      r9[1] = r7;
      r9[2] = r7;
      r16 = r11;
      r12 = H.begin(r16);
      r11 = r16;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r11 = r12;
      r6 = r11 === r7;
      r11 = void 0;
      if (!(r6)) {
        r11 = r13;
      }
      r15 = void 0;
      if (!(r6)) {
        r13 = r16;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r14 = r12;
        r8 = r14 === r7;
        r15 = void 0;
        r6 = r8;
        if (!(r8)) {
          r15 = r13;
          r6 = r8;
        }
      }
      r9[0] = r15;
      r14 = void 0;
      if (!(r6)) {
        r13 = r16;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r17 = r12;
        r8 = r17 === r7;
        r14 = void 0;
        r6 = r8;
        if (!(r8)) {
          r14 = r13;
          r6 = r8;
        }
      }
      r9[1] = r14;
      r13 = void 0;
      if (!(r6)) {
        step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
        r17 = r12;
        r8 = r17 === r7;
        r13 = void 0;
        r6 = r8;
        if (!(r8)) {
          r13 = r16;
          r6 = r8;
        }
      }
      r9[2] = r13;
      if (!(r6)) {
        H.close(r12, false);
      }
      r9 = make28200(r9);
      r12 = [];
      r12[0] = r15;
      r12[1] = r14;
      r12[2] = r13;
      r9.__closure = r12;
      r2 = 15084237116025.0;
      r9.__workletHash = r2;
      r9.__initData = r11;
      r10.edgeRailAnchorRange = r9;
      r11 = [];
      r9 = {code: "(function edgeRailHeightFor_edgeRailLayoutTs4(itemsHeight,available,anchorY){let[EDGE_RAIL_CHROME_HEIGHT,EDGE_RAIL_MAX_HEIGHT,EDGE_RAIL_LOBE_RADIUS]=this.__closure;return Math.max(0,Math.min(itemsHeight+EDGE_RAIL_CHROME_HEIGHT,EDGE_RAIL_MAX_HEIGHT,available/2,anchorY+EDGE_RAIL_LOBE_RADIUS));})"};
      r11[0] = r9;
      r11[1] = r3;
      r11[2] = r5;
      r11[3] = r0;
      r9 = H.scope(env);
      r9[0] = r7;
      r9[1] = r7;
      r9[2] = r7;
      r16 = r11;
      r12 = H.begin(r16);
      r11 = r16;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r11 = r12;
      r6 = r11 === r7;
      r11 = void 0;
      if (!(r6)) {
        r11 = r13;
      }
      r15 = void 0;
      if (!(r6)) {
        r13 = r16;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r14 = r12;
        r8 = r14 === r7;
        r15 = void 0;
        r6 = r8;
        if (!(r8)) {
          r15 = r13;
          r6 = r8;
        }
      }
      r9[0] = r15;
      r14 = void 0;
      if (!(r6)) {
        r13 = r16;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r17 = r12;
        r8 = r17 === r7;
        r14 = void 0;
        r6 = r8;
        if (!(r8)) {
          r14 = r13;
          r6 = r8;
        }
      }
      r9[1] = r14;
      r13 = void 0;
      if (!(r6)) {
        step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
        r17 = r12;
        r8 = r17 === r7;
        r13 = void 0;
        r6 = r8;
        if (!(r8)) {
          r13 = r16;
          r6 = r8;
        }
      }
      r9[2] = r13;
      if (!(r6)) {
        H.close(r12, false);
      }
      r9 = make28201(r9);
      r12 = [];
      r12[0] = r15;
      r12[1] = r14;
      r12[2] = r13;
      r9.__closure = r12;
      r0 = 1086720649815.0;
      r9.__workletHash = r0;
      r9.__initData = r11;
      r10.edgeRailHeightFor = r9;
      r11 = [];
      r9 = {code: "(function edgeRailContentHeight_edgeRailLayoutTs5(panelHeight){let[EDGE_RAIL_CHROME_HEIGHT]=this.__closure;return Math.max(0,panelHeight-EDGE_RAIL_CHROME_HEIGHT);})"};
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
      r9 = make28202(r9);
      r12 = [];
      r12[0] = r13;
      r9.__closure = r12;
      r3 = 15037395229805.0;
      r9.__workletHash = r3;
      r9.__initData = r11;
      r10.edgeRailContentHeight = r9;
      return r7;
    }, env);
  }

  // F17758 · edgeRailViewBox
  function make17758(env) {
    return H.capture(function edgeRailViewBox(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6;
      r2 = arguments[3];
      r1 = void 0;
      if (!(!(r2 === r1))) {
        r2 = false;
      }
      r6 = arg3;
      r0 = 1;
      r3 = r0;
      if (!(r2)) {
        r3 = r6 + r0;
      }
      r5 = arg1;
      r4 = arg2;
      r2 = {minX: null, minY: -1, width: null, height: null, offsetX: null, offsetY: 1};
      r0 = -r3;
      r2.minX = r0;
      r5 = r5 + r6;
      r0 = 2;
      r5 = r5 + r0;
      r2.width = r5;
      r4 = r4 + r0;
      r2.height = r4;
      r2.offsetX = r3;
      return r2;
    }, env);
  }

  // F17759 · edgeRailHeight
  function make17759(env) {
    return H.capture(function edgeRailHeight(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = env;
      r9 = arg1;
      r5 = r6[3];
      r2 = 0;
      r4 = r9 <= r2;
      r0 = 0;
      if (!(r4)) {
        r4 = r6[1];
        r3 = r9 * r4;
        r7 = globalThis;
        r8 = H.globalValue("Math");
        r7 = r8.max;
        r1 = 1;
        r1 = r9 - r1;
        r7 = Reflect.apply(r7, r8, [r2, r1]);
        r4 = r6[2];
        r1 = r7 * r4;
        r0 = r3 + r1;
      }
      r4 = r6[4];
      r0 = r5 + r0;
      r0 = r0 + r4;
      return r0;
    }, env);
  }

  // F17760 · edgeRailItemsHeight
  function make17760(env) {
    return H.capture(function edgeRailItemsHeight(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg1;
      r2 = 0;
      if (!(r7 <= r2)) {
        r5 = env;
        r3 = r5[1];
        r1 = r7 * r3;
        r4 = globalThis;
        r6 = H.globalValue("Math");
        r4 = r6.max;
        r0 = 1;
        r0 = r7 - r0;
        r4 = Reflect.apply(r4, r6, [r2, r0]);
        r3 = r5[2];
        r0 = r4 * r3;
        r0 = r1 + r0;
        return r0;
      }
      return r2;
    }, env);
  }

  // F17761 · edgeRailRingTop
  function make17761(env) {
    return H.capture(function edgeRailRingTop(arg1) {
      const value = env[1];
      const value2 = env[2];
      const value3 = value + value2;
      return arg1 * value3;
    }, env);
  }

  // F17762 · edgeRailSideInset
  function make17762(env) {
    return H.capture(function edgeRailSideInset(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg2;
      r2 = r1.width;
      r1 = r1.height;
      if (!(r2 > r1)) {
        r0 = 0;
        return r0;
      }
      r3 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Math");
      r1 = r2.max;
      r0 = 0;
      r1 = Reflect.apply(r1, r2, [r0, r3]);
      return r1;
    }, env);
  }

  // F17763 · edgeRailGearCenter
  function make17763(env) {
    return H.capture(function edgeRailGearCenter(arg1) {
      const value = {x: 0, y: null};
      const value2 = env[0];
      const value3 = arg1 - value2;
      value.y = value3;
      return value;
    }, env);
  }

  // F28198 · n
  function make28198(env) {
    return H.capture(function n(arg1) {
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const value = arg1 * 10;
      const value2 = Reflect.apply(get_round, global_Math, [value]);
      const value3 = value2 / 10;
      const get_toString = value3.toString;
      return Reflect.apply(get_toString, value3, []);
    }, env);
  }

  // F28199 · edgeRailPath
  function make28199(env) {
    return H.capture(function edgeRailPath(arg1) {
      const get_width = arg1.width;
      const get_height = arg1.height;
      const get_topScoop = arg1.topScoop;
      const get_lobeRadius = arg1.lobeRadius;
      const get_cornerRadius = arg1.cornerRadius;
      const value = get_height - get_lobeRadius;
      const value2 = value - get_lobeRadius;
      const value3 = [];
      const get_push = value3.push;
      const value4 = env[0];
      const value5 = get_width - get_cornerRadius;
      const value6 = value4(value5);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value7 = Reflect.apply(get_concat, "M ", [value6, " 0"]);
      Reflect.apply(get_push, value3, [value7]);
      const get_push2 = value3.push;
      const value8 = value4(get_cornerRadius);
      const value9 = value4(get_cornerRadius);
      const value10 = value4(get_width);
      const value11 = value4(get_cornerRadius);
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value12 = Reflect.apply(get_concat2, "A ", [value8, " ", value9, " 0 0 1 ", value10, " ", value11]);
      Reflect.apply(get_push2, value3, [value12]);
      const get_push3 = value3.push;
      const value13 = value4(get_width);
      const value14 = get_height - get_cornerRadius;
      const value15 = value4(value14);
      const global_HermesInternal3 = H.globalValue("HermesInternal");
      const get_concat3 = global_HermesInternal3.concat;
      const value16 = Reflect.apply(get_concat3, "L ", [value13, " ", value15]);
      Reflect.apply(get_push3, value3, [value16]);
      const get_push4 = value3.push;
      const value17 = value4(get_cornerRadius);
      const value18 = value4(get_cornerRadius);
      const value19 = get_width - get_cornerRadius;
      const value20 = value4(value19);
      const value21 = value4(get_height);
      const global_HermesInternal4 = H.globalValue("HermesInternal");
      const get_concat4 = global_HermesInternal4.concat;
      const value22 = Reflect.apply(get_concat4, "A ", [value17, " ", value18, " 0 0 1 ", value20, " ", value21]);
      Reflect.apply(get_push4, value3, [value22]);
      const get_push5 = value3.push;
      const value23 = value4(get_height);
      const global_HermesInternal5 = H.globalValue("HermesInternal");
      const get_concat5 = global_HermesInternal5.concat;
      const value24 = Reflect.apply(get_concat5, "L 0 ", [value23]);
      Reflect.apply(get_push5, value3, [value24]);
      const get_push6 = value3.push;
      const value25 = value4(get_lobeRadius);
      const value26 = value4(get_lobeRadius);
      const value27 = value4(value2);
      const global_HermesInternal6 = H.globalValue("HermesInternal");
      const get_concat6 = global_HermesInternal6.concat;
      const value28 = Reflect.apply(get_concat6, "A ", [value25, " ", value26, " 0 0 1 0 ", value27]);
      Reflect.apply(get_push6, value3, [value28]);
      const get_push7 = value3.push;
      const value29 = value4(get_topScoop);
      const global_HermesInternal7 = H.globalValue("HermesInternal");
      const get_concat7 = global_HermesInternal7.concat;
      const value30 = Reflect.apply(get_concat7, "L 0 ", [value29]);
      Reflect.apply(get_push7, value3, [value30]);
      const get_push8 = value3.push;
      const value31 = value4(get_topScoop);
      const value32 = value4(get_topScoop);
      const value33 = value4(get_topScoop);
      const global_HermesInternal8 = H.globalValue("HermesInternal");
      const get_concat8 = global_HermesInternal8.concat;
      const value34 = Reflect.apply(get_concat8, "A ", [value31, " ", value32, " 0 0 0 ", value33, " 0"]);
      Reflect.apply(get_push8, value3, [value34]);
      const get_push9 = value3.push;
      const value35 = get_width - get_cornerRadius;
      const value36 = value4(value35);
      const global_HermesInternal9 = H.globalValue("HermesInternal");
      const get_concat9 = global_HermesInternal9.concat;
      const value37 = Reflect.apply(get_concat9, "L ", [value36, " 0"]);
      Reflect.apply(get_push9, value3, [value37]);
      const get_push10 = value3.push;
      Reflect.apply(get_push10, value3, ["Z"]);
      const get_join = value3.join;
      return Reflect.apply(get_join, value3, [" "]);
    }, env);
  }

  // F28200 · edgeRailAnchorRange
  function make28200(env) {
    return H.capture(function edgeRailAnchorRange(arg1) {
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const value = env[0];
      const value2 = env[1];
      const value3 = value + value2;
      const value4 = Reflect.apply(get_min, global_Math, [arg1, value3]);
      const value5 = env[2];
      const value6 = value4 - value5;
      const value7 = {start: null, travel: null};
      value7.start = value6;
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const value8 = arg1 - value4;
      const value9 = Reflect.apply(get_max, global_Math2, [0, value8]);
      value7.travel = value9;
      return value7;
    }, env);
  }

  // F28201 · edgeRailHeightFor
  function make28201(env) {
    return H.capture(function edgeRailHeightFor(arg1, arg2, arg3) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_Math2 = H.globalValue("Math");
      const get_min = global_Math2.min;
      const value = env[0];
      const value2 = arg1 + value;
      const value3 = env[1];
      const value4 = arg2 / 2;
      const value5 = env[2];
      const value6 = arg3 + value5;
      const value7 = Reflect.apply(get_min, global_Math2, [value2, value3, value4, value6]);
      return Reflect.apply(get_max, global_Math, [0, value7]);
    }, env);
  }

  // F28202 · edgeRailContentHeight
  function make28202(env) {
    return H.capture(function edgeRailContentHeight(arg1) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value = env[0];
      const value2 = arg1 - value;
      return Reflect.apply(get_max, global_Math, [0, value2]);
    }, env);
  }

  return make2640(void 0);
};
