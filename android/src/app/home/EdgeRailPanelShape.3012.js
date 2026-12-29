// Metro 3012 · EdgeRailPanelShape
module.exports = function(H) {
  // F3013
  function make3013(env) {
    return H.capture(function module3012(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EdgeRailPanelShape = make19184(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[4];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value7;
      const value8 = dependencies[3];
      const imported6 = metroRequire(value8);
      const get_default3 = imported6.default;
      const value9 = dependencies[5];
      const imported7 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value10;
      const value11 = dependencies[6];
      const imported8 = metroRequire(value11);
      scope[5] = imported8;
      const get_default4 = value10.default;
      const get_createAnimatedComponent = get_default4.createAnimatedComponent;
      const get_Path = value7.Path;
      const value12 = Reflect.apply(get_createAnimatedComponent, get_default4, [get_Path]);
      scope[6] = value12;
      const value13 = {code: "(function EdgeRailPanelShapeTsx1(){let[edgeRailPath,width,height,EDGE_RAIL_TOP_SCOOP,EDGE_RAIL_LOBE_RADIUS,EDGE_RAIL_CORNER]=this.__closure;return{d:edgeRailPath({width:width,height:height.value,topScoop:EDGE_RAIL_TOP_SCOOP,lobeRadius:EDGE_RAIL_LOBE_RADIUS,cornerRadius:EDGE_RAIL_CORNER})};})"};
      scope[7] = value13;
      const value14 = {code: "(function EdgeRailPanelShapeTsx2(){let[edgeRailContentHeight,height]=this.__closure;return{height:edgeRailContentHeight(height.value)};})"};
      scope[8] = value14;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value15 = {bleed: null, content: null};
      const value16 = {position: "absolute"};
      value15.bleed = value16;
      const value17 = {position: "absolute", overflow: "hidden"};
      value15.content = value17;
      const value18 = Reflect.apply(get_create, get_StyleSheet, [value15]);
      scope[9] = value18;
      return void 0;
    }, env);
  }

  // F19184 · EdgeRailPanelShape
  function make19184(env) {
    return H.capture(function EdgeRailPanelShape(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r9 = arg1;
            r17 = r6[0];
            r10 = r6[1];
            r5 = r10[7];
            r2 = void 0;
            r5 = Reflect.apply(r17, r2, [r5]);
            r5 = r5.c;
            r0 = 33;
            r7 = Reflect.apply(r5, r2, [r0]);
            r11 = r9.width;
            r8 = r9.height;
            r5 = r9.edge;
            r14 = r9.contentStyle;
            r12 = r9.children;
            r9 = "right";
            if (r5 === r2) { block = 76; continue; }
            r9 = r5;
          case 76:
            r5 = r10[8];
            r5 = Reflect.apply(r17, r2, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r2, []);
            r21 = r5.colors;
            r5 = "left";
            r4 = r9 === r5;
            r5 = r7[0];
            if (!(r5 === r4)) { block = 129; continue; }
            r5 = r7[1];
            if (!(r5 === r11)) { block = 129; continue; }
            r16 = r7[2];
            block = 209; continue;
          case 129:
            r5 = r10[9];
            r5 = Reflect.apply(r17, r2, [r5]);
            r13 = r5.edgeRailViewBox;
            r5 = r10[9];
            r5 = Reflect.apply(r17, r2, [r5]);
            r33 = r5.EDGE_RAIL_MAX_HEIGHT;
            r5 = r10[9];
            r5 = Reflect.apply(r17, r2, [r5]);
            r32 = r5.EDGE_RAIL_LOBE_RADIUS;
            r35 = void 0;
            r34 = r11;
            r31 = r4;
            r5 = Reflect.apply(r13, r35, [r34, r33, r32, r31]);
            r0 = 0;
            r7[r0] = r4;
            r0 = 1;
            r7[r0] = r11;
            r0 = 2;
            r7[r0] = r5;
            r16 = r5;
          case 209:
            r5 = r6[4];
            r13 = r5.useAnimatedProps;
            r9 = r6[7];
            r15 = [];
            r15[0] = r9;
            r9 = r10[9];
            r9 = Reflect.apply(r17, r2, [r9]);
            r9 = r9.edgeRailPath;
            r15[1] = r9;
            r15[2] = r11;
            r15[3] = r8;
            r9 = r10[9];
            r9 = Reflect.apply(r17, r2, [r9]);
            r9 = r9.EDGE_RAIL_TOP_SCOOP;
            r15[4] = r9;
            r9 = r10[9];
            r9 = Reflect.apply(r17, r2, [r9]);
            r9 = r9.EDGE_RAIL_LOBE_RADIUS;
            r15[5] = r9;
            r9 = r10[9];
            r9 = Reflect.apply(r17, r2, [r9]);
            r9 = r9.EDGE_RAIL_CORNER;
            r15[6] = r9;
            r9 = H.scope(null);
            r9[0] = r2;
            r9[1] = r2;
            r9[2] = r2;
            r9[3] = r2;
            r9[4] = r2;
            r9[5] = r2;
            r26 = r15;
            r18 = H.begin(r26);
            r15 = r26;
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r15 = r18;
            r1 = r15 === r2;
            r15 = void 0;
            if (r1) { block = 373; continue; }
            r15 = r19;
          case 373:
            r25 = void 0;
            if (r1) { block = 406; continue; }
            r19 = r26;
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r20 = r18;
            r3 = r20 === r2;
            r25 = void 0;
            r1 = r3;
            if (r3) { block = 406; continue; }
            r25 = r19;
            r1 = r3;
          case 406:
            r9[0] = r25;
            r24 = void 0;
            if (r1) { block = 443; continue; }
            r19 = r26;
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r20 = r18;
            r3 = r20 === r2;
            r24 = void 0;
            r1 = r3;
            if (r3) { block = 443; continue; }
            r24 = r19;
            r1 = r3;
          case 443:
            r9[1] = r24;
            r23 = void 0;
            if (r1) { block = 480; continue; }
            r19 = r26;
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r20 = r18;
            r3 = r20 === r2;
            r23 = void 0;
            r1 = r3;
            if (r3) { block = 480; continue; }
            r23 = r19;
            r1 = r3;
          case 480:
            r9[2] = r23;
            r22 = void 0;
            if (r1) { block = 517; continue; }
            r19 = r26;
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r20 = r18;
            r3 = r20 === r2;
            r22 = void 0;
            r1 = r3;
            if (r3) { block = 517; continue; }
            r22 = r19;
            r1 = r3;
          case 517:
            r9[3] = r22;
            r20 = void 0;
            if (r1) { block = 554; continue; }
            r19 = r26;
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r27 = r18;
            r3 = r27 === r2;
            r20 = void 0;
            r1 = r3;
            if (r3) { block = 554; continue; }
            r20 = r19;
            r1 = r3;
          case 554:
            r9[4] = r20;
            r19 = void 0;
            if (r1) { block = 588; continue; }
            step = H.next(r18); if (step) { r26 = step.value; } else { r18 = r26 = void 0; };
            r27 = r18;
            r3 = r27 === r2;
            r19 = void 0;
            r1 = r3;
            if (r3) { block = 588; continue; }
            r19 = r26;
            r1 = r3;
          case 588:
            r9[5] = r19;
            if (r1) { block = 598; continue; }
            H.close(r18, false);
          case 598:
            r9 = make35829(r9);
            r18 = [];
            r18[0] = r25;
            r18[1] = r24;
            r18[2] = r23;
            r18[3] = r22;
            r18[4] = r20;
            r18[5] = r19;
            r9.__closure = r18;
            r0 = 16578724755081.0;
            r9.__workletHash = r0;
            r9.__initData = r15;
            r20 = Reflect.apply(r13, r2, [r9]);
            r9 = r5.useAnimatedStyle;
            r15 = r6[8];
            r13 = [];
            r13[0] = r15;
            r15 = r10[9];
            r15 = Reflect.apply(r17, r2, [r15]);
            r15 = r15.edgeRailContentHeight;
            r13[1] = r15;
            r13[2] = r8;
            r8 = H.scope(null);
            r8[0] = r2;
            r8[1] = r2;
            r22 = r13;
            r15 = H.begin(r22);
            r13 = r22;
            step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
            r13 = r15;
            r1 = r13 === r2;
            r13 = void 0;
            if (r1) { block = 747; continue; }
            r13 = r18;
          case 747:
            r19 = void 0;
            if (r1) { block = 780; continue; }
            r18 = r22;
            step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
            r23 = r15;
            r3 = r23 === r2;
            r19 = void 0;
            r1 = r3;
            if (r3) { block = 780; continue; }
            r19 = r18;
            r1 = r3;
          case 780:
            r8[0] = r19;
            r18 = void 0;
            if (r1) { block = 814; continue; }
            step = H.next(r15); if (step) { r22 = step.value; } else { r15 = r22 = void 0; };
            r23 = r15;
            r3 = r23 === r2;
            r18 = void 0;
            r1 = r3;
            if (r3) { block = 814; continue; }
            r18 = r22;
            r1 = r3;
          case 814:
            r8[1] = r18;
            if (r1) { block = 824; continue; }
            H.close(r15, false);
          case 824:
            r8 = make35830(r8);
            r15 = [];
            r15[0] = r19;
            r15[1] = r18;
            r8.__closure = r15;
            r0 = 8718639122748.0;
            r8.__workletHash = r0;
            r8.__initData = r13;
            r15 = Reflect.apply(r9, r2, [r8]);
            r8 = r16.offsetX;
            r18 = -r8;
            r8 = r16.offsetY;
            r13 = -r8;
            r8 = r7[3];
            if (!(r8 === r18)) { block = 940; continue; }
            r8 = r7[4];
            if (!(r8 === r13)) { block = 940; continue; }
            r9 = r7[5];
            r8 = r16.height;
            if (!(r9 === r8)) { block = 940; continue; }
            r9 = r7[6];
            r8 = r16.width;
            if (!(r9 === r8)) { block = 940; continue; }
            r9 = r7[7];
            block = 1046; continue;
          case 940:
            r8 = r6[9];
            r19 = r8.bleed;
            r8 = [];
            r8[0] = r19;
            r19 = {left: null, top: null, width: null, height: null};
            r19.left = r18;
            r19.top = r13;
            r22 = r16.width;
            r19.width = r22;
            r22 = r16.height;
            r19.height = r22;
            r8[1] = r19;
            r0 = 3;
            r7[r0] = r18;
            r0 = 4;
            r7[r0] = r13;
            r13 = r16.height;
            r0 = 5;
            r7[r0] = r13;
            r13 = r16.width;
            r0 = 6;
            r7[r0] = r13;
            r0 = 7;
            r7[r0] = r8;
            r9 = r8;
          case 1046:
            r34 = r16.minX;
            r32 = r16.minY;
            r30 = r16.width;
            r28 = r16.height;
            r8 = globalThis;
            r13 = H.globalValue("HermesInternal");
            r19 = r13.concat;
            r18 = " ";
            r35 = "";
            r33 = r18;
            r31 = r18;
            r29 = r18;
            r19 = Reflect.apply(r19, r35, [r34, r33, r32, r31, r30, r29, r28]);
            r13 = void 0;
            if (!r4) { block = 1136; continue; }
            r8 = H.globalValue("HermesInternal");
            r22 = r8.concat;
            r18 = " 0) scale(-1 1)";
            r8 = "translate(";
            r13 = Reflect.apply(r22, r8, [r11, r18]);
          case 1136:
            r18 = r7[8];
            r8 = r21.edgeRailBg;
            if (!(r18 === r8)) { block = 1186; continue; }
            r18 = r7[9];
            r8 = r21.edgeRailBorder;
            if (!(r18 === r8)) { block = 1186; continue; }
            r8 = r7[10];
            if (!(r8 === r20)) { block = 1186; continue; }
            r8 = r7[11];
            if (!(r8 === r13)) { block = 1186; continue; }
            r18 = r7[12];
            block = 1293; continue;
          case 1186:
            r8 = r6[5];
            r23 = r8.jsx;
            r22 = r6[6];
            r8 = {animatedProps: null, transform: null, fill: null, stroke: null, strokeWidth: 1};
            r8.animatedProps = r20;
            r8.transform = r13;
            r24 = r21.edgeRailBg;
            r8.fill = r24;
            r24 = r21.edgeRailBorder;
            r8.stroke = r24;
            r8 = Reflect.apply(r23, r2, [r22, r8]);
            r22 = r21.edgeRailBg;
            r0 = 8;
            r7[r0] = r22;
            r21 = r21.edgeRailBorder;
            r0 = 9;
            r7[r0] = r21;
            r0 = 10;
            r7[r0] = r20;
            r0 = 11;
            r7[r0] = r13;
            r0 = 12;
            r7[r0] = r8;
            r18 = r8;
          case 1293:
            r8 = r7[13];
            if (!(r8 === r19)) { block = 1341; continue; }
            r8 = r7[14];
            if (!(r8 === r18)) { block = 1341; continue; }
            r13 = r7[15];
            r8 = r16.height;
            if (!(r13 === r8)) { block = 1341; continue; }
            r13 = r7[16];
            r8 = r16.width;
            if (!(r13 === r8)) { block = 1341; continue; }
            r8 = r7[17];
            block = 1449; continue;
          case 1341:
            r13 = r6[5];
            r21 = r13.jsx;
            r13 = r6[3];
            r20 = r13.default;
            r13 = {pointerEvents: "none", width: null, height: null, viewBox: null, children: null};
            r22 = r16.width;
            r13.width = r22;
            r22 = r16.height;
            r13.height = r22;
            r13.viewBox = r19;
            r13.children = r18;
            r13 = Reflect.apply(r21, r2, [r20, r13]);
            r0 = 13;
            r7[r0] = r19;
            r0 = 14;
            r7[r0] = r18;
            r18 = r16.height;
            r0 = 15;
            r7[r0] = r18;
            r18 = r16.width;
            r0 = 16;
            r7[r0] = r18;
            r0 = 17;
            r7[r0] = r13;
            r8 = r13;
          case 1449:
            r13 = r16.offsetY;
            r10 = r10[9];
            r10 = Reflect.apply(r17, r2, [r10]);
            r10 = r10.EDGE_RAIL_CONTENT_TOP;
            r17 = r13 + r10;
            r10 = r7[18];
            if (!(r10 === r17)) { block = 1510; continue; }
            r13 = r7[19];
            r10 = r16.offsetX;
            if (!(r13 === r10)) { block = 1510; continue; }
            r10 = r7[20];
            if (!(r10 === r11)) { block = 1510; continue; }
            r13 = r7[21];
            block = 1575; continue;
          case 1510:
            r10 = {left: null, top: null, width: null};
            r18 = r16.offsetX;
            r10.left = r18;
            r10.top = r17;
            r10.width = r11;
            r0 = 18;
            r7[r0] = r17;
            r16 = r16.offsetX;
            r0 = 19;
            r7[r0] = r16;
            r0 = 20;
            r7[r0] = r11;
            r0 = 21;
            r7[r0] = r10;
            r13 = r10;
          case 1575:
            r10 = r7[22];
            if (!(r10 === r15)) { block = 1605; continue; }
            r10 = r7[23];
            if (!(r10 === r14)) { block = 1605; continue; }
            r10 = r7[24];
            if (!(r10 === r13)) { block = 1605; continue; }
            r11 = r7[25];
            block = 1665; continue;
          case 1605:
            r10 = r6[9];
            r16 = r10.content;
            r10 = [];
            r10[0] = r16;
            r10[1] = r13;
            r10[2] = r15;
            r10[3] = r14;
            r0 = 22;
            r7[r0] = r15;
            r0 = 23;
            r7[r0] = r14;
            r0 = 24;
            r7[r0] = r13;
            r0 = 25;
            r7[r0] = r10;
            r11 = r10;
          case 1665:
            r10 = r7[26];
            if (!(r10 === r12)) { block = 1687; continue; }
            r10 = r7[27];
            if (!(r10 === r11)) { block = 1687; continue; }
            r10 = r7[28];
            block = 1754; continue;
          case 1687:
            r13 = r6[5];
            r14 = r13.jsx;
            r5 = r5.default;
            r13 = r5.View;
            r5 = {pointerEvents: "box-none", style: null, children: null};
            r5.style = r11;
            r5.children = r12;
            r5 = Reflect.apply(r14, r2, [r13, r5]);
            r0 = 26;
            r7[r0] = r12;
            r0 = 27;
            r7[r0] = r11;
            r0 = 28;
            r7[r0] = r5;
            r10 = r5;
          case 1754:
            r5 = r7[29];
            if (!(r5 === r10)) { block = 1784; continue; }
            r5 = r7[30];
            if (!(r5 === r9)) { block = 1784; continue; }
            r5 = r7[31];
            if (!(r5 === r8)) { block = 1784; continue; }
            r5 = r7[32];
            block = 1869; continue;
          case 1784:
            r11 = r6[5];
            r12 = r11.jsxs;
            r6 = r6[2];
            r11 = r6.View;
            r6 = {pointerEvents: "box-none", style: null, children: null};
            r6.style = r9;
            r13 = [];
            r13[0] = r8;
            r13[1] = r10;
            r6.children = r13;
            r6 = Reflect.apply(r12, r2, [r11, r6]);
            r0 = 29;
            r7[r0] = r10;
            r0 = 30;
            r7[r0] = r9;
            r0 = 31;
            r7[r0] = r8;
            r0 = 32;
            r7[r0] = r6;
            r5 = r6;
          case 1869:
            return r5;
        }
      }
    }, env);
  }

  // F35829 · EdgeRailPanelShapeTsx1
  function make35829(env) {
    return H.capture(function EdgeRailPanelShapeTsx1() {
      const value = {d: null};
      const value2 = env[0];
      const value3 = {width: null, height: null, topScoop: null, lobeRadius: null, cornerRadius: null};
      const value4 = env[1];
      value3.width = value4;
      const value5 = env[2];
      const get_value = value5.value;
      value3.height = get_value;
      const value6 = env[3];
      value3.topScoop = value6;
      const value7 = env[4];
      value3.lobeRadius = value7;
      const value8 = env[5];
      value3.cornerRadius = value8;
      const value9 = value2(value3);
      value.d = value9;
      return value;
    }, env);
  }

  // F35830 · EdgeRailPanelShapeTsx2
  function make35830(env) {
    return H.capture(function EdgeRailPanelShapeTsx2() {
      const value = {height: null};
      const value2 = env[0];
      const value3 = env[1];
      const get_value = value3.value;
      const value4 = value2(get_value);
      value.height = value4;
      return value;
    }, env);
  }

  return make3013(void 0);
};
