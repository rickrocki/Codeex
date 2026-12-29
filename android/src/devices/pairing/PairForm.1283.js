// Metro 1283 · PairForm
module.exports = function(H) {
  // F1284
  function make1284(env) {
    return H.capture(function module1283(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make9814(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make9815(scope);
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
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[0];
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
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value22 = {hint: null, inlineFill: null, scanBlock: null, scanFrame: null, scanFrameCapped: null, scanIdle: null, scanIdlePressed: null, scanTapText: null, secondaryRow: null, secondaryItem: null, secondaryText: null, secondaryDivider: null, scanPanel: null, albumButton: null, stageRow: null, stageText: null, failActions: null};
      const value23 = {fontSize: 13, lineHeight: 19, marginTop: 12};
      value22.hint = value23;
      const value24 = {flex: 1};
      value22.inlineFill = value24;
      const value25 = {flex: 1, paddingTop: 0};
      value22.scanBlock = value25;
      const value26 = {alignSelf: "stretch", aspectRatio: 1, borderRadius: 12, borderCurve: "continuous", overflow: "hidden"};
      value22.scanFrame = value26;
      const value27 = {alignSelf: "center", width: 360, height: 360};
      value22.scanFrameCapped = value27;
      const value28 = {flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 24};
      value22.scanIdle = value28;
      const value29 = {opacity: 0.6};
      value22.scanIdlePressed = value29;
      const value30 = {fontSize: 15, lineHeight: 21, fontWeight: "500"};
      value22.scanTapText = value30;
      const value31 = {flexDirection: "row", alignItems: "center", justifyContent: "center", marginTop: 12};
      value22.secondaryRow = value31;
      const value32 = {flex: 1, alignItems: "center", paddingVertical: 10};
      value22.secondaryItem = value32;
      const value33 = {fontSize: 14, lineHeight: 20, fontWeight: "600"};
      value22.secondaryText = value33;
      const value34 = {width: null, height: 18};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value34.width = get_hairlineWidth;
      value22.secondaryDivider = value34;
      const value35 = {paddingTop: 14};
      value22.scanPanel = value35;
      const value36 = {marginTop: 12};
      value22.albumButton = value36;
      const value37 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 6};
      value22.stageRow = value37;
      const value38 = {flex: 1, fontSize: 13, lineHeight: 19};
      value22.stageText = value38;
      const value39 = {flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 8, marginTop: 12};
      value22.failActions = value39;
      const value40 = Reflect.apply(get_create, get_StyleSheet, [value22]);
      scope[11] = value40;
      return void 0;
    }, env);
  }

  // F9814 · errorCodeOf
  function make9814(env) {
    return H.capture(function errorCodeOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r3 = void 0;
              r0 = void 0;
              if (!r1) { block = 118; continue; }
              if (!(typeof r1 === "object")) { block = 118; continue; }
              r2 = r1.code;
              r4 = [];
              r4[0] = r2;
              r1 = r1.name;
              r4[1] = r1;
              r2 = r4;
              r1 = H.begin(r2);
            case 46:
              handler = -1;
              r4 = r2;
              step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
              r5 = r1;
              if (r5 === r3) { block = 118; continue; }
              handler = 111;
              r0 = r4;
              if (!(typeof r4 === "string")) { block = 101; continue; }
              r6 = new RegExp("^[A-Za-z0-9._:-]{1,64}$", "");
              r5 = r6.test;
              r4 = r0;
              r4 = Reflect.apply(r5, r6, [r4]);
              if (r4) { block = 103; continue; }
            case 101:
              handler = 111;
              block = 46; continue;
            case 103:
              handler = -1;
              r2 = r1;
              H.close(r2, false);
              return r0;
            case 111:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 118:
              handler = -1;
              r0 = "";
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

  // F9815 · PairForm
  function make9815(env) {
    return H.capture(function PairForm(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, step;
      r22 = H.scope(env);
      r5 = arg1;
      r6 = r5.onPaired;
      r22[0] = r6;
      r6 = r5.onScanAccepted;
      r22[1] = r6;
      r6 = r5.onScanFailed;
      r22[2] = r6;
      r6 = r5.onPairRequest;
      r22[3] = r6;
      r12 = r5.scanEntry;
      r0 = void 0;
      if (!(!(r12 === r0))) {
        r12 = "inline";
      }
      r14 = env;
      r42 = r5.scanLabel;
      r9 = r5.formRef;
      r32 = r5.onResetCredentials;
      r22[4] = r32;
      r6 = r5.onResetDone;
      r22[5] = r6;
      r51 = r5.onImportPress;
      r22[6] = r0;
      r22[7] = r0;
      r22[8] = r0;
      r22[9] = r0;
      r22[10] = r0;
      r22[11] = r0;
      r22[12] = r0;
      r22[13] = r0;
      r22[14] = r0;
      r22[15] = r0;
      r22[16] = r0;
      r22[17] = r0;
      r22[18] = r0;
      r22[19] = r0;
      r22[20] = r0;
      r22[21] = r0;
      r22[22] = r0;
      r22[23] = r0;
      r22[24] = r0;
      r22[25] = r0;
      r22[26] = r0;
      r22[27] = r0;
      r5 = make22229(r22);
      r22[28] = r5;
      r5 = make22230(r22);
      r22[29] = r5;
      r5 = make22231(r22);
      r22[30] = r5;
      r5 = make22232(r22);
      r22[31] = r5;
      r5 = make22233(r22);
      r22[32] = r5;
      r5 = make22234(r22);
      r22[33] = r5;
      r5 = make22235(r22);
      r22[34] = r5;
      r5 = make22236(r22);
      r22[35] = r5;
      r5 = make22238(r22);
      r22[36] = r5;
      r5 = make22239(r22);
      r22[37] = r5;
      r20 = r14[0];
      r10 = r14[1];
      r5 = r10[10];
      r5 = Reflect.apply(r20, r0, [r5]);
      r5 = r5.useTheme;
      r5 = Reflect.apply(r5, r0, []);
      r34 = r5.colors;
      r5 = r10[11];
      r5 = Reflect.apply(r20, r0, [r5]);
      r5 = r5.useT;
      r18 = Reflect.apply(r5, r0, []);
      r22[6] = r18;
      r24 = r14[4];
      r5 = r24.useWindowDimensions;
      r5 = Reflect.apply(r5, r0, []);
      r6 = r5.width;
      r5 = r10[12];
      r5 = Reflect.apply(r20, r0, [r5]);
      r5 = r5.isTabletLayout;
      r26 = Reflect.apply(r5, r0, [r6]);
      r5 = r10[13];
      r5 = Reflect.apply(r20, r0, [r5]);
      r5 = r5.useDialog;
      r5 = Reflect.apply(r5, r0, []);
      r6 = r5.confirm;
      r22[7] = r6;
      r5 = r5.notice;
      r22[8] = r5;
      r7 = r14[3];
      r5 = r7.useState;
      r4 = false;
      r6 = Reflect.apply(r5, r0, [r4]);
      r8 = r6;
      r5 = H.begin(r8);
      r6 = r8;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r11 = r5;
      r2 = r11 === r0;
      r41 = void 0;
      if (!(r2)) {
        r41 = r6;
      }
      r22[9] = r41;
      r6 = void 0;
      if (!(r2)) {
        step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
        r11 = r5;
        r1 = r11 === r0;
        r6 = void 0;
        r2 = r1;
        if (!(r1)) {
          r6 = r8;
          r2 = r1;
        }
      }
      r22[10] = r6;
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = r7.useRef;
      r2 = true;
      r5 = Reflect.apply(r5, r0, [r2]);
      r22[11] = r5;
      r5 = r7.useState;
      r6 = Reflect.apply(r5, r0, [r4]);
      r8 = r6;
      r5 = H.begin(r8);
      r6 = r8;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r11 = r5;
      r2 = r11 === r0;
      r40 = void 0;
      if (!(r2)) {
        r40 = r6;
      }
      r22[12] = r40;
      r6 = void 0;
      if (!(r2)) {
        step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
        r11 = r5;
        r1 = r11 === r0;
        r6 = void 0;
        r2 = r1;
        if (!(r1)) {
          r6 = r8;
          r2 = r1;
        }
      }
      r22[13] = r6;
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = r7.useState;
      r6 = Reflect.apply(r5, r0, [r4]);
      r8 = r6;
      r5 = H.begin(r8);
      r6 = r8;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r11 = r5;
      r2 = r11 === r0;
      r35 = void 0;
      if (!(r2)) {
        r35 = r6;
      }
      r22[14] = r35;
      r6 = void 0;
      if (!(r2)) {
        step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
        r11 = r5;
        r1 = r11 === r0;
        r6 = void 0;
        r2 = r1;
        if (!(r1)) {
          r6 = r8;
          r2 = r1;
        }
      }
      r22[15] = r6;
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = r7.useState;
      r2 = null;
      r6 = Reflect.apply(r5, r0, [r2]);
      r11 = r6;
      r5 = H.begin(r11);
      r6 = r11;
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r6 = r5;
      r1 = r6 === r0;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r13 = r5;
        r3 = r13 === r0;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r11;
          r1 = r3;
        }
      }
      r22[16] = r8;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = r7.useState;
      r21 = "";
      r8 = Reflect.apply(r5, r0, [r21]);
      r11 = r8;
      r5 = H.begin(r11);
      r8 = r11;
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r13 = r5;
      r1 = r13 === r0;
      r29 = void 0;
      if (!(r1)) {
        r29 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r13 = r5;
        r3 = r13 === r0;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r11;
          r1 = r3;
        }
      }
      r22[17] = r8;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = r7.useState;
      r8 = Reflect.apply(r5, r0, [r21]);
      r11 = r8;
      r5 = H.begin(r11);
      r8 = r11;
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r13 = r5;
      r1 = r13 === r0;
      r13 = void 0;
      if (!(r1)) {
        r13 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r15 = r5;
        r3 = r15 === r0;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r11;
          r1 = r3;
        }
      }
      r22[18] = r8;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = r7.useState;
      r8 = Reflect.apply(r5, r0, [r2]);
      r11 = r8;
      r5 = H.begin(r11);
      r8 = r11;
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r15 = r5;
      r1 = r15 === r0;
      r19 = void 0;
      if (!(r1)) {
        r19 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r15 = r5;
        r3 = r15 === r0;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r11;
          r1 = r3;
        }
      }
      r22[19] = r8;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = r7.useState;
      r8 = Reflect.apply(r5, r0, [r4]);
      r11 = r8;
      r5 = H.begin(r11);
      r8 = r11;
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r15 = r5;
      r1 = r15 === r0;
      r33 = void 0;
      if (!(r1)) {
        r33 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r15 = r5;
        r3 = r15 === r0;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r11;
          r1 = r3;
        }
      }
      r22[20] = r8;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = r7.useState;
      r8 = Reflect.apply(r5, r0, [r4]);
      r11 = r8;
      r5 = H.begin(r11);
      r8 = r11;
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r15 = r5;
      r1 = r15 === r0;
      r36 = void 0;
      if (!(r1)) {
        r36 = r8;
      }
      r22[21] = r36;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r15 = r5;
        r3 = r15 === r0;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r11;
          r1 = r3;
        }
      }
      r22[22] = r8;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = r7.useState;
      r8 = Reflect.apply(r5, r0, [r4]);
      r11 = r8;
      r5 = H.begin(r11);
      r8 = r11;
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r15 = r5;
      r1 = r15 === r0;
      r23 = void 0;
      if (!(r1)) {
        r23 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r15 = r5;
        r3 = r15 === r0;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r11;
          r1 = r3;
        }
      }
      r22[23] = r8;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = r7.useState;
      r8 = Reflect.apply(r5, r0, [r2]);
      r11 = r8;
      r5 = H.begin(r11);
      r8 = r11;
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r15 = r5;
      r1 = r15 === r0;
      r17 = void 0;
      if (!(r1)) {
        r17 = r8;
      }
      r22[24] = r17;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r15 = r5;
        r3 = r15 === r0;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r11;
          r1 = r3;
        }
      }
      r22[25] = r8;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = r7.useState;
      r8 = Reflect.apply(r5, r0, [r4]);
      r11 = r8;
      r5 = H.begin(r11);
      r8 = r11;
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r15 = r5;
      r4 = r15 === r0;
      r44 = void 0;
      if (!(r4)) {
        r44 = r8;
      }
      r8 = void 0;
      if (!(r4)) {
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r15 = r5;
        r1 = r15 === r0;
        r8 = void 0;
        r4 = r1;
        if (!(r1)) {
          r8 = r11;
          r4 = r1;
        }
      }
      r22[26] = r8;
      if (!(r4)) {
        H.close(r5, false);
      }
      r5 = r7.useRef;
      r5 = Reflect.apply(r5, r0, [r2]);
      r22[27] = r5;
      r11 = r7.useEffect;
      r8 = [];
      r5 = make22240(r22);
      r5 = Reflect.apply(r11, r0, [r5, r8]);
      if (!(!(r42 == r2))) {
        r5 = "pair.scanAdd";
        r42 = Reflect.apply(r18, r0, [r5]);
      }
      r28 = r13;
      if (r35) {
        r5 = "pair.pairing";
        r28 = Reflect.apply(r18, r0, [r5]);
      }
      r25 = !r35;
      if (!(r35)) {
        r5 = globalThis;
        r5 = H.globalValue("Boolean");
        r25 = Reflect.apply(r5, r0, [r13]);
      }
      r5 = r21;
      if (r6) {
        r15 = r6.route;
        r8 = "devices.channel.lan";
        r11 = "relay";
        if (!(!(r15 === r11))) {
          r8 = "devices.channel.relay";
        }
        r5 = Reflect.apply(r18, r0, [r8]);
      }
      r8 = r7.useImperativeHandle;
      r7 = make22241(r22);
      r7 = Reflect.apply(r8, r0, [r9, r7]);
      r39 = r21;
      if (r6) {
        r6 = {channel: null};
        r6.channel = r5;
        r5 = "devices.pair.trying";
        r39 = Reflect.apply(r18, r0, [r5, r6]);
      }
      r15 = r14[9];
      r7 = r15.jsxs;
      r6 = r24.View;
      r5 = "inline";
      r4 = r12 === r5;
      r8 = void 0;
      if (r4) {
        r5 = r14[11];
        r8 = r5.inlineFill;
      }
      r5 = {style: null, children: null};
      r5.style = r8;
      r9 = null;
      if (r4) {
        r16 = r15.jsxs;
        r11 = r24.View;
        r8 = {style: null, children: null};
        r53 = r14[11];
        r27 = r53.scanBlock;
        r8.style = r27;
        r30 = r15.jsx;
        r27 = r24.View;
        r37 = r53.scanFrame;
        r31 = [];
        r31[0] = r37;
        r37 = {borderColor: null, backgroundColor: null};
        r38 = r34.border;
        r37.borderColor = r38;
        r38 = r34.sunkenBg;
        r37.backgroundColor = r38;
        r31[1] = r37;
        r37 = r26;
        if (r37) {
          r37 = r53.scanFrameCapped;
        }
        r26 = {style: null, children: null};
        r31[2] = r37;
        r26.style = r31;
        r43 = r15.jsx;
        if (!(r44)) {
          r37 = r24.Pressable;
          r31 = {accessibilityRole: "button", accessibilityLabel: null, onPress: null, disabled: null, style: null, children: null};
          r47 = "pair.scanTapToStart";
          r38 = Reflect.apply(r18, r0, [r47]);
          r31.accessibilityLabel = r38;
          r38 = make22245(r22);
          r31.onPress = r38;
          r31.disabled = r35;
          r38 = make22246(r14);
          r31.style = r38;
          r46 = r15.jsx;
          r38 = r14[8];
          r45 = r38.default;
          r38 = {style: null, children: null};
          r49 = r53.scanTapText;
          r48 = [];
          r48[0] = r49;
          r49 = {color: null};
          r50 = r34.textSecondary;
          r49.color = r50;
          r48[1] = r49;
          r38.style = r48;
          r47 = Reflect.apply(r18, r0, [r47]);
          r38.children = r47;
          r38 = Reflect.apply(r46, r0, [r45, r38]);
          r31.children = r38;
          r31 = Reflect.apply(r43, r0, [r37, r31]);
        } else {
          r37 = r14[7];
          r38 = r37.default;
          if (r44) {
            r44 = !r35;
          }
          r37 = {active: null, onScanned: null, onClose: null, onFullscreen: null};
          r37.active = r44;
          r44 = make22242(r22);
          r37.onScanned = r44;
          r44 = make22243(r22);
          r37.onClose = r44;
          r44 = r10[20];
          r44 = Reflect.apply(r20, r0, [r44]);
          r44 = r44.canNativeScan;
          r45 = Reflect.apply(r44, r0, []);
          r44 = void 0;
          if (r45) {
            r44 = make22244(r22);
          }
          r37.onFullscreen = r44;
          r31 = Reflect.apply(r43, r0, [r38, r37]);
        }
        r26.children = r31;
        r27 = Reflect.apply(r30, r0, [r27, r26]);
        r26 = [];
        r26[0] = r27;
        r31 = r15.jsxs;
        r30 = r24.View;
        r27 = {style: null, children: null};
        r37 = r53.secondaryRow;
        r27.style = r37;
        r43 = r15.jsx;
        r38 = r24.Pressable;
        r37 = {accessibilityRole: "button", onPress: null, disabled: null, style: null, children: null};
        r44 = make22247(r22);
        r37.onPress = r44;
        r44 = r35;
        if (!(r44)) {
          r44 = r40;
        }
        r37.disabled = r44;
        r44 = r53.secondaryItem;
        r37.style = r44;
        r46 = r15.jsx;
        r50 = r14[8];
        r45 = r50.default;
        r44 = {style: null, children: null};
        r48 = r53.secondaryText;
        r47 = [];
        r47[0] = r48;
        r48 = {color: null};
        r49 = r34.accent;
        r48.color = r49;
        r47[1] = r48;
        r44.style = r47;
        if (!(r40)) {
          r47 = "pair.scanFromAlbum";
          r47 = Reflect.apply(r18, r0, [r47]);
        } else {
          r48 = "pair.albumBusy";
          r47 = Reflect.apply(r18, r0, [r48]);
        }
        r44.children = r47;
        r44 = Reflect.apply(r46, r0, [r45, r44]);
        r37.children = r44;
        r38 = Reflect.apply(r43, r0, [r38, r37]);
        r37 = [];
        r37[0] = r38;
        r38 = null;
        if (r51) {
          r45 = r15.jsxs;
          r44 = r15.Fragment;
          r43 = {children: null};
          r48 = r15.jsx;
          r47 = r24.View;
          r46 = {style: null};
          r52 = r53.secondaryDivider;
          r49 = [];
          r49[0] = r52;
          r52 = {backgroundColor: null};
          r54 = r34.border;
          r52.backgroundColor = r54;
          r49[1] = r52;
          r46.style = r49;
          r47 = Reflect.apply(r48, r0, [r47, r46]);
          r46 = [];
          r46[0] = r47;
          r49 = r15.jsx;
          r48 = r24.Pressable;
          r47 = {accessibilityRole: "button", onPress: null, disabled: null, style: null, children: null};
          r47.onPress = r51;
          r47.disabled = r35;
          r51 = r53.secondaryItem;
          r47.style = r51;
          r52 = r15.jsx;
          r51 = r50.default;
          r50 = {style: null, children: null};
          r54 = r53.secondaryText;
          r53 = [];
          r53[0] = r54;
          r54 = {color: null};
          r55 = r34.accent;
          r54.color = r55;
          r53[1] = r54;
          r50.style = r53;
          r53 = "devices.sync.import";
          r53 = Reflect.apply(r18, r0, [r53]);
          r50.children = r53;
          r50 = Reflect.apply(r52, r0, [r51, r50]);
          r47.children = r50;
          r47 = Reflect.apply(r49, r0, [r48, r47]);
          r46[1] = r47;
          r43.children = r46;
          r38 = Reflect.apply(r45, r0, [r44, r43]);
        }
        r37[1] = r38;
        r27.children = r37;
        r27 = Reflect.apply(r31, r0, [r30, r27]);
        r26[1] = r27;
        r8.children = r26;
        r9 = Reflect.apply(r16, r0, [r11, r8]);
      }
      r11 = "button";
      r8 = [];
      r8[0] = r9;
      r9 = null;
      if (!(!(r12 === r11))) {
        r9 = null;
        if (r42) {
          r26 = r15.jsxs;
          r16 = r24.View;
          r11 = {style: null, children: null};
          r38 = r14[11];
          r27 = r38.scanPanel;
          r11.style = r27;
          r37 = r15.jsx;
          r30 = r14[5];
          r31 = r30.default;
          r27 = {title: null, onPress: null, loading: null, disabled: null};
          r27.title = r42;
          r42 = make22248(r22);
          r27.onPress = r42;
          r27.loading = r41;
          r27.disabled = r35;
          r31 = Reflect.apply(r37, r0, [r31, r27]);
          r27 = [];
          r27[0] = r31;
          r37 = r15.jsx;
          r31 = r30.default;
          r30 = {variant: "ghost", title: null, onPress: null, loading: null, disabled: null, style: null};
          r41 = "pair.scanFromAlbum";
          r41 = Reflect.apply(r18, r0, [r41]);
          r30.title = r41;
          r41 = make22249(r22);
          r30.onPress = r41;
          r30.loading = r40;
          r30.disabled = r35;
          r38 = r38.albumButton;
          r30.style = r38;
          r30 = Reflect.apply(r37, r0, [r31, r30]);
          r27[1] = r30;
          r11.children = r27;
          r9 = Reflect.apply(r26, r0, [r16, r11]);
        }
      }
      r8[1] = r9;
      r11 = "menu";
      r9 = null;
      if (!(r12 === r11)) {
        r12 = r15.jsxs;
        r11 = r15.Fragment;
        r16 = null;
        if (r28) {
          r27 = r15.jsx;
          r26 = r14[8];
          r26 = r26.default;
          r30 = r14[11];
          r31 = r30.hint;
          r30 = [];
          r30[0] = r31;
          if (!(r13)) {
            r37 = r34.textMuted;
          } else {
            r37 = r34.error;
          }
          r13 = {style: null, children: null};
          r31 = {color: null};
          r31.color = r37;
          r30[1] = r31;
          r13.style = r30;
          r13.children = r28;
          r16 = Reflect.apply(r27, r0, [r26, r13]);
        }
        r13 = [];
        r13[0] = r16;
        r16 = null;
        if (r35) {
          r28 = r15.jsxs;
          r27 = r24.View;
          r26 = {style: null, children: null};
          r40 = r14[11];
          r30 = r40.stageRow;
          r26.style = r30;
          r31 = null;
          if (r39) {
            r38 = r15.jsx;
            r30 = r14[8];
            r37 = r30.default;
            r30 = {style: null, children: null};
            r41 = r40.stageText;
            r40 = [];
            r40[0] = r41;
            r41 = {color: null};
            r42 = r34.textMuted;
            r41.color = r42;
            r40[1] = r41;
            r30.style = r40;
            r30.children = r39;
            r31 = Reflect.apply(r38, r0, [r37, r30]);
          }
          r30 = [];
          r30[0] = r31;
          r38 = r15.jsx;
          r31 = r14[5];
          r37 = r31.default;
          r31 = {variant: "text", title: null, onPress: null};
          r39 = "devices.pair.cancel";
          r39 = Reflect.apply(r18, r0, [r39]);
          r31.title = r39;
          r39 = r10[15];
          r39 = Reflect.apply(r20, r0, [r39]);
          r39 = r39.cancelPairing;
          r31.onPress = r39;
          r31 = Reflect.apply(r38, r0, [r37, r31]);
          r30[1] = r31;
          r26.children = r30;
          r16 = Reflect.apply(r28, r0, [r27, r26]);
        }
        r13[1] = r16;
        r16 = null;
        if (!(r35)) {
          r16 = null;
          if (r29) {
            r28 = r15.jsx;
            r26 = r14[8];
            r27 = r26.default;
            r26 = {style: null, children: null};
            r30 = r14[11];
            r31 = r30.hint;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r34 = r34.textMuted;
            r31.color = r34;
            r30[1] = r31;
            r26.style = r30;
            r26.children = r29;
            r16 = Reflect.apply(r28, r0, [r27, r26]);
          }
        }
        r13[2] = r16;
        r16 = null;
        if (r25) {
          r37 = make22237(r22);
          r26 = r15.jsx;
          r25 = r24.View;
          r29 = r15.jsxs;
          r28 = r24.View;
          r27 = {style: null, children: null};
          r24 = r14[11];
          r24 = r24.failActions;
          r27.style = r24;
          r34 = r15.jsx;
          r24 = r14[5];
          r31 = r24.default;
          r30 = {variant: "ghost", title: null, onPress: null};
          r38 = "pair.retry";
          r38 = Reflect.apply(r18, r0, [r38]);
          r30.title = r38;
          r30.onPress = r37;
          r31 = Reflect.apply(r34, r0, [r31, r30]);
          r30 = [];
          r30[0] = r31;
          r31 = null;
          if (r33) {
            r31 = null;
            if (r32) {
              r34 = r15.jsx;
              r33 = r24.default;
              r32 = {variant: "ghost", title: null, onPress: null, loading: null, disabled: null};
              r37 = "pair.reset.action";
              r37 = Reflect.apply(r18, r0, [r37]);
              r32.title = r37;
              r37 = make22250(r22);
              r32.onPress = r37;
              r32.loading = r36;
              r32.disabled = r35;
              r31 = Reflect.apply(r34, r0, [r33, r32]);
            }
          }
          r30[1] = r31;
          r33 = r15.jsx;
          r32 = r24.default;
          r31 = {variant: "text", title: null, onPress: null};
          r34 = "pair.help";
          r34 = Reflect.apply(r18, r0, [r34]);
          r31.title = r34;
          r34 = make22251(r22);
          r31.onPress = r34;
          r31 = Reflect.apply(r33, r0, [r32, r31]);
          r30[2] = r31;
          r31 = null;
          if (r17) {
            r33 = r15.jsx;
            r32 = r24.default;
            r24 = {variant: "text", title: null, accessibilityLabel: null, onPress: null};
            r34 = "feedback.sendThisIssue";
            r35 = Reflect.apply(r18, r0, [r34]);
            r24.title = r35;
            r37 = Reflect.apply(r18, r0, [r34]);
            r34 = "feedback.sceneRecorded";
            r36 = Reflect.apply(r18, r0, [r34]);
            r34 = globalThis;
            r34 = H.globalValue("HermesInternal");
            r35 = r34.concat;
            r34 = " · ";
            r34 = Reflect.apply(r35, r21, [r37, r34, r36]);
            r24.accessibilityLabel = r34;
            r34 = make22252(r22);
            r24.onPress = r34;
            r31 = Reflect.apply(r33, r0, [r32, r24]);
          }
          r24 = {children: null};
          r30[3] = r31;
          r27.children = r30;
          r27 = Reflect.apply(r29, r0, [r28, r27]);
          r24.children = r27;
          r16 = Reflect.apply(r26, r0, [r25, r24]);
        }
        r13[3] = r16;
        r16 = r15.jsx;
        r14 = r14[6];
        r15 = r14.default;
        r14 = {visible: null, onClose: null, scene: null, note: null};
        r14.visible = r23;
        r22 = make22253(r22);
        r14.onClose = r22;
        r14.scene = r17;
        r17 = void 0;
        if (r19) {
          r10 = r10[19];
          r10 = Reflect.apply(r20, r0, [r10]);
          r10 = r10.pairFailureHelpKey;
          r10 = Reflect.apply(r10, r0, [r19]);
          r20 = Reflect.apply(r18, r0, [r10]);
          r10 = "pair.fail.restartHint";
          r19 = Reflect.apply(r18, r0, [r10]);
          r10 = globalThis;
          r10 = H.globalValue("HermesInternal");
          r18 = r10.concat;
          r10 = "\n";
          r17 = Reflect.apply(r18, r21, [r20, r10, r19]);
        }
        r10 = {children: null};
        r14.note = r17;
        r14 = Reflect.apply(r16, r0, [r15, r14]);
        r13[4] = r14;
        r10.children = r13;
        r9 = Reflect.apply(r12, r0, [r11, r10]);
      }
      r8[2] = r9;
      r5.children = r8;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      return r5;
    }, env);
  }

  // F22229 · pairFromQr
  function make22229(env) {
    return H.capture(function pairFromQr(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[29];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F22230 · _pairFromQr
  function make22230(env) {
    return H.capture(function _pairFromQr() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make31580(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[29] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F22231 · runPair
  function make22231(env) {
    return H.capture(function runPair(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[31];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F22232 · _runPair
  function make22232(env) {
    return H.capture(function _runPair() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make31581(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[31] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F22233 · resetCredentials
  function make22233(env) {
    return H.capture(function resetCredentials() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[33];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F22234 · _resetCredentials
  function make22234(env) {
    return H.capture(function _resetCredentials() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make31582(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[33] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F22235 · scanWithCamera
  function make22235(env) {
    return H.capture(function scanWithCamera() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[35];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F22236 · _scanWithCamera
  function make22236(env) {
    return H.capture(function _scanWithCamera() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make31583(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[35] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F22237 · rescan
  function make22237(env) {
    return H.capture(function rescan() {
      const value = env[18];
      value("");
      const value2 = env[19];
      value2(null);
      const value3 = env[20];
      value3(false);
      const value4 = env[17];
      value4("");
      const value5 = env[23];
      value5(false);
      const value6 = env[34];
      value6();
      return void 0;
    }, env);
  }

  // F22238 · scanFromAlbum
  function make22238(env) {
    return H.capture(function scanFromAlbum() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[37];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F22239 · _scanFromAlbum
  function make22239(env) {
    return H.capture(function _scanFromAlbum() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make31584(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[37] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F22240
  function make22240(env) {
    return H.capture(function fn22240() {
      const value = env[11];
      value.current = true;
      return make31585(env);
    }, env);
  }

  // F22241
  function make22241(env) {
    return H.capture(function fn22241() {
      const value = {scan: null, pickAlbum: null, retry: null, resetCredentials: null};
      value.scan = make31586(env);
      value.pickAlbum = make31587(env);
      value.retry = make31588(env);
      value.resetCredentials = make31589(env);
      return value;
    }, env);
  }

  // F22242 · onScanned
  function make22242(env) {
    return H.capture(function onScanned(arg1) {
      const value = env[26];
      value(false);
      const value2 = env[28];
      value2(arg1);
      return void 0;
    }, env);
  }

  // F22243 · onClose
  function make22243(env) {
    return H.capture(function onClose() {
      const value = env[26];
      return value(false);
    }, env);
  }

  // F22244
  function make22244(env) {
    return H.capture(function fn22244() {
      const value = env[26];
      value(false);
      const value2 = env[34];
      value2();
      return void 0;
    }, env);
  }

  // F22245 · onPress
  function make22245(env) {
    return H.capture(function onPress() {
      const value = env[26];
      value(true);
      return void 0;
    }, env);
  }

  // F22246 · style
  function make22246(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r2 = r0[11];
      r3 = r2.scanIdle;
      r0 = [];
      r0[0] = r3;
      if (r1) {
        r1 = r2.scanIdlePressed;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F22247 · onPress
  function make22247(env) {
    return H.capture(function onPress() {
      const value = env[36];
      value();
      return void 0;
    }, env);
  }

  // F22248 · onPress
  function make22248(env) {
    return H.capture(function onPress() {
      const value = env[34];
      value();
      return void 0;
    }, env);
  }

  // F22249 · onPress
  function make22249(env) {
    return H.capture(function onPress() {
      const value = env[36];
      value();
      return void 0;
    }, env);
  }

  // F22250 · onPress
  function make22250(env) {
    return H.capture(function onPress() {
      const value = env[32];
      value();
      return void 0;
    }, env);
  }

  // F22251 · onPress
  function make22251(env) {
    return H.capture(function onPress() {
      const value = env[23];
      return value(true);
    }, env);
  }

  // F22252 · onPress
  function make22252(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[22];
      const value4 = value(value3);
      const get_openFeedbackPage = value4.openFeedbackPage;
      const value5 = env[24];
      get_openFeedbackPage(value5);
      return void 0;
    }, env);
  }

  // F22253 · onClose
  function make22253(env) {
    return H.capture(function onClose() {
      const value = env[23];
      return value(false);
    }, env);
  }

  // F31580
  function make31580(env) {
    return H.capture(function fn31580(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make36424(scope));
    }, env);
  }

  // F31581
  function make31581(env) {
    return H.capture(function fn31581(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[7] = 0;
      scope[8] = 0;
      scope[5] = 0;
      return H.generator(make36425(scope));
    }, env);
  }

  // F31582
  function make31582(env) {
    return H.capture(function fn31582() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36426(scope));
    }, env);
  }

  // F31583
  function make31583(env) {
    return H.capture(function fn31583() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36427(scope));
    }, env);
  }

  // F31584
  function make31584(env) {
    return H.capture(function fn31584() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36428(scope));
    }, env);
  }

  // F31585
  function make31585(env) {
    return H.capture(function fn31585() {
      const value = env[11];
      value.current = false;
      return void 0;
    }, env);
  }

  // F31586 · scan
  function make31586(env) {
    return H.capture(function scan() {
      const value = env[34];
      value();
      return void 0;
    }, env);
  }

  // F31587 · pickAlbum
  function make31587(env) {
    return H.capture(function pickAlbum() {
      const value = env[36];
      value();
      return void 0;
    }, env);
  }

  // F31588 · retry
  function make31588(env) {
    return H.capture(function retry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = r2[27];
      r1 = r1.current;
      if (r1) {
        r3 = r2[30];
        r2 = r1.request;
        r1 = r1.invite;
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31589 · resetCredentials
  function make31589(env) {
    return H.capture(function resetCredentials() {
      const value = env[32];
      value();
      return void 0;
    }, env);
  }

  // F36424 · ?anon_0_
  function make36424(env) {
    return H.capture(function fn36424(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1057; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r20 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 0;
              r18 = "lan";
              r17 = void 0;
              r16 = globalThis;
              r15 = "pair.auth";
              r14 = null;
              r13 = "android";
              r12 = false;
              r11 = env.p;
              r10 = "pair.fail.title";
              r9 = "：";
              r8 = "";
              if (r20 === r7) { block = 1023; continue; }
            case 83:
              handler = 988;
              r2 = r4;
              r1[6] = r4;
              r20 = r1[5];
              if (r19 === r20) { block = 504; continue; }
              if (r5 === r20) { block = 160; continue; }
              if (r3 === r5) { block = 151; continue; }
              if (r3 === r4) { block = 132; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 132:
              handler = 988;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 151:
              handler = 988;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 160:
              handler = 988;
              r21 = r1[1];
              r20 = r1[2];
              r22 = r1[3];
              r6 = r22;
              r1[4] = r19;
              r21[1] = r22;
              r22 = r20[19];
              r22 = Reflect.apply(r22, r17, [r14]);
              r23 = r20[18];
              r26 = r20.p;
              r24 = r26[0];
              r22 = r26[1];
              r22 = r22[16];
              r22 = Reflect.apply(r24, r17, [r22]);
              r25 = r22.errMsg;
              r24 = r21[1];
              r22 = r20[6];
              r22 = Reflect.apply(r25, r17, [r24, r22]);
              r22 = Reflect.apply(r23, r17, [r22]);
              r23 = r26[0];
              r22 = r26[1];
              r22 = r22[17];
              r22 = Reflect.apply(r23, r17, [r22]);
              r25 = r22.feedbackScene;
              r23 = H.globalValue("Date");
              r22 = r23.now;
              r24 = Reflect.apply(r22, r23, []);
              r22 = r20[6];
              r27 = Reflect.apply(r22, r17, [r10]);
              r23 = r26[0];
              r22 = r26[1];
              r22 = r22[16];
              r22 = Reflect.apply(r23, r17, [r22]);
              r28 = r22.errMsg;
              r23 = r21[1];
              r22 = r20[6];
              r23 = Reflect.apply(r28, r17, [r23, r22]);
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r30 = Reflect.apply(r22, r8, [r27, r9, r23]);
              r22 = {stage: "parse", code: null};
              r27 = r26[10];
              r26 = r21[1];
              r26 = Reflect.apply(r27, r17, [r26]);
              r22.code = r26;
              r33 = void 0;
              r32 = r15;
              r31 = r24;
              r29 = r22;
              r22 = Reflect.apply(r25, r33, [r32, r31, r30, r29]);
              r21[0] = r22;
              r22 = r20[25];
              r21 = r21[0];
              r21 = Reflect.apply(r22, r17, [r21]);
              r22 = r20[2];
              if (r22 == r14) { block = 485; continue; }
              r23 = r1[1];
              r20 = r1[2];
              r21 = r20.p;
              r24 = r21[0];
              r21 = r21[1];
              r21 = r21[16];
              r21 = Reflect.apply(r24, r17, [r21]);
              r24 = r21.errMsg;
              r21 = r23[1];
              r20 = r20[6];
              r21 = Reflect.apply(r24, r17, [r21, r20]);
              r20 = {scene: null, credentialStuck: false};
              r23 = r23[0];
              r20.scene = r23;
              r20 = Reflect.apply(r22, r17, [r21, r18, r20]);
            case 485:
              handler = 988;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 504:
              handler = 988;
              if (r3 === r5) { block = 979; continue; }
              if (r3 === r4) { block = 960; continue; }
              r1[2] = r11;
              r20 = H.scope(null);
              r1[1] = r20;
              r23 = r1[0];
              r20[0] = r17;
              r20 = r11[14];
              if (r20) { block = 941; continue; }
              r20 = r11[20];
              r20 = Reflect.apply(r20, r17, [r12]);
              r1[4] = r5;
              r20 = r11.p;
              r22 = r20[0];
              r21 = r20[1];
              r21 = r21[14];
              r21 = Reflect.apply(r22, r17, [r21]);
              r22 = r21.parsePairingInvite;
              r21 = r11[6];
              r24 = Reflect.apply(r22, r17, [r23, r21]);
              r22 = r20[0];
              r21 = r20[1];
              r21 = r21[15];
              r21 = Reflect.apply(r22, r17, [r21]);
              r22 = r21.pairRequestFromInvite;
              r21 = r11[6];
              r23 = Reflect.apply(r22, r17, [r24, r21]);
              r1[4] = r19;
              r21 = r23.mode;
              if (!(r21 === r18)) { block = 731; continue; }
              r22 = r20[0];
              r21 = r20[1];
              r21 = r21[14];
              r21 = Reflect.apply(r22, r17, [r21]);
              r25 = r21.parseDirectAddress;
              r22 = r23.baseUrl;
              r21 = r11[6];
              r21 = Reflect.apply(r25, r17, [r22, r21]);
              r25 = r21.ok;
              r22 = null;
              if (!r25) { block = 728; continue; }
              r26 = r20[0];
              r25 = r20[1];
              r25 = r25[14];
              r25 = Reflect.apply(r26, r17, [r25]);
              r25 = r25.cleartextRestriction;
              r21 = r21.target;
              r22 = Reflect.apply(r25, r17, [r21, r13]);
            case 728:
              handler = 988;
              if (r22) { block = 806; continue; }
            case 731:
              handler = 988;
              r25 = r11[27];
              r21 = {invite: null, request: null};
              r21.invite = r24;
              r21.request = r23;
              r25.current = r21;
              r21 = r11[3];
              if (r21 == r14) { block = 769; continue; }
              r21 = Reflect.apply(r21, r17, [r24, r23]);
            case 769:
              handler = 988;
              r21 = r11[30];
              r23 = Reflect.apply(r21, r17, [r23, r24]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r23;
              return r21;
            case 806:
              handler = 988;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[17];
              r20 = Reflect.apply(r21, r17, [r20]);
              r23 = r20.feedbackScene;
              r21 = H.globalValue("Date");
              r20 = r21.now;
              r31 = Reflect.apply(r20, r21, []);
              r29 = {stage: "cleartext"};
              r33 = void 0;
              r32 = r15;
              r30 = r22;
              r23 = Reflect.apply(r23, r33, [r32, r31, r30, r29]);
              r20 = r11[19];
              r20 = Reflect.apply(r20, r17, [r14]);
              r20 = r11[18];
              r20 = Reflect.apply(r20, r17, [r22]);
              r20 = r11[25];
              r20 = Reflect.apply(r20, r17, [r23]);
              r21 = r11[2];
              if (r21 == r14) { block = 922; continue; }
              r20 = {scene: null, credentialStuck: false};
              r20.scene = r23;
              r20 = Reflect.apply(r21, r17, [r22, r18, r20]);
            case 922:
              handler = 988;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 941:
              handler = 988;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 960:
              handler = 988;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 979:
              handler = 988;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 988:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[3] = r20;
              r20 = r1[4];
              if (r19 === r20) { block = 1014; continue; }
              r1[5] = r5;
              block = 83; continue;
            case 1014:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1023:
              handler = -1;
              if (r3 === r5) { block = 1055; continue; }
              if (r3 === r4) { block = 1043; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1043:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1055:
              handler = -1;
              throw r0;
            case 1057:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r32 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r32);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36425 · ?anon_0_
  function make36425(env) {
    return H.capture(function fn36425(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1318; continue; }
              r0 = arg2;
              r3 = arg1;
              r24 = r2;
              r7 = 3;
              r5 = 1;
              r23 = 0;
              r22 = void 0;
              r21 = env.p;
              r20 = true;
              r19 = "";
              r18 = null;
              r17 = false;
              r16 = "devices.pair.cancelled";
              r15 = "pair.auth";
              r14 = "credential";
              r13 = globalThis;
              r12 = "pair.fail.title";
              r11 = "：";
              r10 = "auth";
              r9 = 4;
              r8 = "pair";
              if (r24 === r7) { block = 1284; continue; }
            case 98:
              handler = 1236;
              r2 = r4;
              r1[8] = r4;
              r24 = r1[7];
              if (r23 === r24) { block = 978; continue; }
              if (r5 === r24) { block = 931; continue; }
              if (r4 === r24) { block = 363; continue; }
              if (r7 === r24) { block = 253; continue; }
              if (r3 === r5) { block = 244; continue; }
              if (r3 === r4) { block = 187; continue; }
              r24 = r1[4];
              r24 = r24.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[18];
              r24 = Reflect.apply(r25, r22, [r24]);
              r24 = r24.playHaptic;
              r24 = Reflect.apply(r24, r22, [r8]);
              r1[5] = r5;
              block = 874; continue;
            case 187:
              handler = 1236;
              r1[5] = r23;
              r25 = r1[3];
              r24 = r1[4];
              r25 = r25[1];
              r25 = Reflect.apply(r25, r22, []);
              r25 = r24[16];
              r25 = Reflect.apply(r25, r22, [r18]);
              r24 = r24[15];
              r24 = Reflect.apply(r24, r22, [r17]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 244:
              handler = 1236;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 253:
              handler = 1236;
              if (r3 === r5) { block = 354; continue; }
              if (r3 === r4) { block = 297; continue; }
              r24 = r1[2];
              r25 = Reflect.apply(r24, r22, [r0]);
              r1[7] = r9;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 297:
              handler = 1236;
              r1[5] = r23;
              r25 = r1[3];
              r24 = r1[4];
              r25 = r25[1];
              r25 = Reflect.apply(r25, r22, []);
              r25 = r24[16];
              r25 = Reflect.apply(r25, r22, [r18]);
              r24 = r24[15];
              r24 = Reflect.apply(r24, r22, [r17]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 354:
              handler = 1236;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 363:
              handler = 1236;
              r25 = r1[3];
              r24 = r1[4];
              r26 = r1[6];
              r6 = r26;
              r1[5] = r5;
              r25[6] = r26;
              r25 = r25[6];
              r24 = r24.p;
              r26 = r24[0];
              r24 = r24[1];
              r24 = r24[15];
              r24 = Reflect.apply(r26, r22, [r24]);
              r24 = r24.PairCancelledError;
              r24 = r25 instanceof r24;
              if (r24) { block = 825; continue; }
              r24 = r1[3];
              r25 = r1[4];
              r26 = r25.p;
              r28 = r26[0];
              r27 = r26[1];
              r27 = r27[16];
              r27 = Reflect.apply(r28, r22, [r27]);
              r29 = r27.errMsg;
              r28 = r24[6];
              r27 = r25[6];
              r27 = Reflect.apply(r29, r22, [r28, r27]);
              r24[2] = r27;
              r28 = r26[0];
              r27 = r26[1];
              r27 = r27[19];
              r27 = Reflect.apply(r28, r22, [r27]);
              r28 = r27.pairFailureBranch;
              r27 = r24[0];
              r27 = Reflect.apply(r28, r22, [r27]);
              r24[3] = r27;
              r28 = r24[6];
              r29 = r26[0];
              r27 = r26[1];
              r27 = r27[16];
              r27 = Reflect.apply(r29, r22, [r27]);
              r27 = r27.CredentialStoreError;
              r27 = r28 instanceof r27;
              r24[4] = r27;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[17];
              r26 = Reflect.apply(r27, r22, [r26]);
              r30 = r26.feedbackScene;
              r27 = H.globalValue("Date");
              r26 = r27.now;
              r29 = Reflect.apply(r26, r27, []);
              r25 = r25[6];
              r27 = Reflect.apply(r25, r22, [r12]);
              r26 = r24[2];
              r25 = H.globalValue("HermesInternal");
              r25 = r25.concat;
              r28 = Reflect.apply(r25, r19, [r27, r11, r26]);
              r24 = r24[4];
              r26 = r10;
              if (!r24) { block = 633; continue; }
              r26 = r14;
            case 633:
              handler = 1236;
              r27 = {stage: null, code: null};
              r25 = r1[3];
              r24 = r1[4];
              r27.stage = r26;
              r26 = r24.p;
              r32 = r26[10];
              r31 = r25[6];
              r31 = Reflect.apply(r32, r22, [r31]);
              r27.code = r31;
              r37 = void 0;
              r36 = r15;
              r35 = r29;
              r34 = r28;
              r33 = r27;
              r27 = Reflect.apply(r30, r37, [r36, r35, r34, r33]);
              r25[5] = r27;
              r28 = r24[18];
              r27 = r25[2];
              r27 = Reflect.apply(r28, r22, [r27]);
              r27 = r24[19];
              r28 = r26[0];
              r26 = r26[1];
              r26 = r26[19];
              r26 = Reflect.apply(r28, r22, [r26]);
              r28 = r26.pairFailureBranch;
              r26 = r25[0];
              r26 = Reflect.apply(r28, r22, [r26]);
              r26 = Reflect.apply(r27, r22, [r26]);
              r27 = r24[20];
              r26 = r25[4];
              r26 = Reflect.apply(r27, r22, [r26]);
              r26 = r24[25];
              r25 = r25[5];
              r25 = Reflect.apply(r26, r22, [r25]);
              r27 = r24[2];
              if (r27 == r18) { block = 874; continue; }
              r28 = r1[3];
              r26 = r28[2];
              r25 = r28[3];
              r24 = {scene: null, credentialStuck: null};
              r29 = r28[5];
              r24.scene = r29;
              r28 = r28[4];
              r24.credentialStuck = r28;
              r24 = Reflect.apply(r27, r22, [r26, r25, r24]);
              block = 874; continue;
            case 825:
              handler = 1236;
              r24 = r1[4];
              r25 = r24[18];
              r25 = Reflect.apply(r25, r22, [r19]);
              r25 = r24[19];
              r25 = Reflect.apply(r25, r22, [r18]);
              r25 = r24[20];
              r25 = Reflect.apply(r25, r22, [r17]);
              r25 = r24[17];
              r24 = r24[6];
              r24 = Reflect.apply(r24, r22, [r16]);
              r24 = Reflect.apply(r25, r22, [r24]);
            case 874:
              handler = 1236;
              r1[5] = r23;
              r25 = r1[3];
              r24 = r1[4];
              r25 = r25[1];
              r25 = Reflect.apply(r25, r22, []);
              r25 = r24[16];
              r25 = Reflect.apply(r25, r22, [r18]);
              r24 = r24[15];
              r24 = Reflect.apply(r24, r22, [r17]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 931:
              handler = 1236;
              r26 = r1[3];
              r25 = r1[4];
              r24 = r1[6];
              r6 = r24;
              r1[5] = r23;
              r26 = r26[1];
              r26 = Reflect.apply(r26, r22, []);
              r26 = r25[16];
              r26 = Reflect.apply(r26, r22, [r18]);
              r25 = r25[15];
              r25 = Reflect.apply(r25, r22, [r17]);
              throw r24;
            case 978:
              handler = 1236;
              if (r3 === r5) { block = 1227; continue; }
              if (r3 === r4) { block = 1208; continue; }
              r1[4] = r21;
              r27 = H.scope(null);
              r1[3] = r27;
              r26 = r1[0];
              r25 = r1[1];
              r27[0] = r25;
              r27[1] = r22;
              r27[2] = r22;
              r27[3] = r22;
              r27[4] = r22;
              r27[5] = r22;
              r24 = r21[15];
              r24 = Reflect.apply(r24, r22, [r20]);
              r24 = r21[18];
              r24 = Reflect.apply(r24, r22, [r19]);
              r24 = r21[19];
              r24 = Reflect.apply(r24, r22, [r18]);
              r24 = r21[17];
              r24 = Reflect.apply(r24, r22, [r19]);
              r24 = r21[16];
              r24 = Reflect.apply(r24, r22, [r18]);
              r24 = r21[1];
              if (r24 == r18) { block = 1096; continue; }
              r24 = Reflect.apply(r24, r22, [r25]);
            case 1096:
              handler = 1236;
              r24 = r21.p;
              r28 = r24[0];
              r25 = r24[1];
              r25 = r25[15];
              r25 = Reflect.apply(r28, r22, [r25]);
              r28 = r25.watchPairProgress;
              r25 = r21[16];
              r25 = Reflect.apply(r28, r22, [r25]);
              r27[1] = r25;
              r1[5] = r4;
              r25 = r21[0];
              r1[2] = r25;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[15];
              r24 = Reflect.apply(r25, r22, [r24]);
              r25 = r24.pairWithProbe;
              r24 = r21[6];
              r25 = Reflect.apply(r25, r22, [r26, r24]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 1208:
              handler = 1236;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 1227:
              handler = 1236;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1236:
              handler = -1;
              r24 = caught;
              r6 = r24;
              r1[6] = r24;
              r24 = r1[5];
              if (r23 === r24) { block = 1275; continue; }
              if (r5 === r24) { block = 1266; continue; }
              r1[7] = r4;
              block = 98; continue;
            case 1266:
              handler = -1;
              r1[7] = r5;
              block = 98; continue;
            case 1275:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1284:
              handler = -1;
              if (r3 === r5) { block = 1316; continue; }
              if (r3 === r4) { block = 1304; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1304:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1316:
              handler = -1;
              throw r0;
            case 1318:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r36 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r36);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36426 · ?anon_0_
  function make36426(env) {
    return H.capture(function fn36426() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45;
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
              if (r0 === r4) { block = 1077; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r26 = r2;
              r7 = 3;
              r5 = 1;
              r25 = 0;
              r24 = "pair.reset.title";
              r23 = void 0;
              r22 = "pair.reset.message";
              r21 = "pair.reset.confirm";
              r20 = env.p;
              r19 = true;
              r18 = 4;
              r17 = false;
              r16 = "lan";
              r15 = globalThis;
              r14 = "pair.reset.action";
              r13 = "：";
              r12 = "";
              r11 = "pair.save";
              r10 = null;
              r9 = "pair.reset.done";
              r8 = 5;
              if (r26 === r7) { block = 1043; continue; }
            case 103:
              handler = 995;
              r2 = r4;
              r1[5] = r4;
              r26 = r1[4];
              if (r25 === r26) { block = 809; continue; }
              if (r5 === r26) { block = 683; continue; }
              if (r4 === r26) { block = 657; continue; }
              if (r7 === r26) { block = 379; continue; }
              if (r18 === r26) { block = 224; continue; }
              if (r3 === r5) { block = 215; continue; }
              if (r3 === r4) { block = 179; continue; }
              r26 = r1[1];
              r26 = r26[5];
              if (r26 == r10) { block = 170; continue; }
              r26 = Reflect.apply(r26, r23, []);
            case 170:
              handler = 995;
              r1[3] = r5;
              block = 621; continue;
            case 179:
              handler = 995;
              r1[3] = r25;
              r26 = r1[1];
              r26 = r26[22];
              r26 = Reflect.apply(r26, r23, [r17]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 215:
              handler = 995;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 224:
              handler = 995;
              if (r3 === r5) { block = 370; continue; }
              if (r3 === r4) { block = 334; continue; }
              r28 = r1[1];
              r26 = r28[18];
              r26 = Reflect.apply(r26, r23, [r12]);
              r26 = r28[19];
              r26 = Reflect.apply(r26, r23, [r10]);
              r26 = r28[20];
              r26 = Reflect.apply(r26, r23, [r17]);
              r27 = r28[8];
              r26 = {title: null, message: null};
              r29 = r28[6];
              r29 = Reflect.apply(r29, r23, [r14]);
              r26.title = r29;
              r28 = r28[6];
              r28 = Reflect.apply(r28, r23, [r9]);
              r26.message = r28;
              r27 = Reflect.apply(r27, r23, [r26]);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 334:
              handler = 995;
              r1[3] = r25;
              r26 = r1[1];
              r26 = r26[22];
              r26 = Reflect.apply(r26, r23, [r17]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 370:
              handler = 995;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 379:
              handler = 995;
              r27 = r1[0];
              r26 = r1[1];
              r28 = r1[2];
              r6 = r28;
              r1[3] = r5;
              r27[3] = r28;
              r32 = r26.p;
              r29 = r32[0];
              r28 = r32[1];
              r30 = r28[16];
              r30 = Reflect.apply(r29, r23, [r30]);
              r33 = r30.errMsg;
              r31 = r27[3];
              r30 = r26[6];
              r30 = Reflect.apply(r33, r23, [r31, r30]);
              r27[1] = r30;
              r28 = r28[17];
              r28 = Reflect.apply(r29, r23, [r28]);
              r31 = r28.feedbackScene;
              r29 = H.globalValue("Date");
              r28 = r29.now;
              r30 = Reflect.apply(r28, r29, []);
              r28 = r26[6];
              r33 = Reflect.apply(r28, r23, [r14]);
              r29 = r27[1];
              r28 = H.globalValue("HermesInternal");
              r28 = r28.concat;
              r35 = Reflect.apply(r28, r12, [r33, r13, r29]);
              r28 = {stage: "reset", code: null};
              r33 = r32[10];
              r32 = r27[3];
              r32 = Reflect.apply(r33, r23, [r32]);
              r28.code = r32;
              r38 = void 0;
              r37 = r11;
              r36 = r30;
              r34 = r28;
              r28 = Reflect.apply(r31, r38, [r37, r36, r35, r34]);
              r27[2] = r28;
              r29 = r26[18];
              r28 = r27[1];
              r28 = Reflect.apply(r29, r23, [r28]);
              r28 = r26[25];
              r27 = r27[2];
              r27 = Reflect.apply(r28, r23, [r27]);
              r28 = r26[2];
              if (r28 == r10) { block = 621; continue; }
              r29 = r1[0];
              r27 = r29[1];
              r26 = {scene: null, credentialStuck: false};
              r29 = r29[2];
              r26.scene = r29;
              r26 = Reflect.apply(r28, r23, [r27, r16, r26]);
            case 621:
              handler = 995;
              r1[3] = r25;
              r26 = r1[1];
              r26 = r26[22];
              r26 = Reflect.apply(r26, r23, [r17]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: void 0, done: true};
              return r26;
            case 657:
              handler = 995;
              r27 = r1[1];
              r26 = r1[2];
              r6 = r26;
              r1[3] = r25;
              r27 = r27[22];
              r27 = Reflect.apply(r27, r23, [r17]);
              throw r26;
            case 683:
              handler = 995;
              if (r3 === r5) { block = 800; continue; }
              if (r3 === r4) { block = 781; continue; }
              r26 = r1[0];
              r26[0] = r0;
              r26 = r26[0];
              if (r26) { block = 725; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: void 0, done: true};
              return r26;
            case 725:
              handler = 995;
              r26 = r1[1];
              r26 = r26[22];
              r26 = Reflect.apply(r26, r23, [r19]);
              r26 = r1[1];
              r1[3] = r4;
              r26 = r26[4];
              r27 = Reflect.apply(r26, r23, []);
              r1[4] = r18;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 781:
              handler = 995;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 800:
              handler = 995;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 809:
              handler = 995;
              if (r3 === r5) { block = 986; continue; }
              if (r3 === r4) { block = 967; continue; }
              r1[1] = r20;
              r26 = H.scope(null);
              r1[0] = r26;
              r26[0] = r23;
              r26[1] = r23;
              r26[2] = r23;
              r26 = r20[4];
              if (!r26) { block = 948; continue; }
              r26 = r20[21];
              if (r26) { block = 948; continue; }
              r27 = r20[7];
              r26 = {title: null, message: null, confirmText: null, destructive: true};
              r28 = r20[6];
              r28 = Reflect.apply(r28, r23, [r24]);
              r26.title = r28;
              r28 = r20[6];
              r28 = Reflect.apply(r28, r23, [r22]);
              r26.message = r28;
              r28 = r20[6];
              r28 = Reflect.apply(r28, r23, [r21]);
              r26.confirmText = r28;
              r27 = Reflect.apply(r27, r23, [r26]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 948:
              handler = 995;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: void 0, done: true};
              return r26;
            case 967:
              handler = 995;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 986:
              handler = 995;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 995:
              handler = -1;
              r26 = caught;
              r6 = r26;
              r1[2] = r26;
              r26 = r1[3];
              if (r25 === r26) { block = 1034; continue; }
              if (r5 === r26) { block = 1025; continue; }
              r1[4] = r7;
              block = 103; continue;
            case 1025:
              handler = -1;
              r1[4] = r4;
              block = 103; continue;
            case 1034:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1043:
              handler = -1;
              if (r3 === r5) { block = 1075; continue; }
              if (r3 === r4) { block = 1063; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1063:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1075:
              handler = -1;
              throw r0;
            case 1077:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r37 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r37);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36427 · ?anon_0_
  function make36427(env) {
    return H.capture(function fn36427() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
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
              if (r0 === r4) { block = 1404; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r24 = r2;
              r7 = 3;
              r5 = 1;
              r23 = 0;
              r22 = true;
              r21 = void 0;
              r20 = "";
              r19 = "devices.scan.title";
              r18 = "devices.scan.modalHint";
              r17 = "devices.scan.close";
              r16 = "lan";
              r15 = "devices.scan.scanUnsupported";
              r14 = globalThis;
              r13 = "onboarding.permission";
              r12 = null;
              r11 = env.p;
              r10 = false;
              r9 = "devices.scan.cameraInit";
              r8 = 4;
              if (r24 === r7) { block = 1370; continue; }
            case 94:
              handler = 1322;
              r2 = r4;
              r1[5] = r4;
              r24 = r1[4];
              if (r23 === r24) { block = 908; continue; }
              if (r5 === r24) { block = 866; continue; }
              if (r4 === r24) { block = 407; continue; }
              if (r7 === r24) { block = 208; continue; }
              if (r3 === r5) { block = 199; continue; }
              if (r3 === r4) { block = 147; continue; }
              r1[3] = r5;
              block = 762; continue;
            case 147:
              handler = 1322;
              r1[3] = r23;
              r24 = r1[1];
              r24 = r24[11];
              r24 = r24.current;
              if (!r24) { block = 180; continue; }
              r24 = r1[1];
              r24 = r24[10];
              r24 = Reflect.apply(r24, r21, [r10]);
            case 180:
              handler = 1322;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 199:
              handler = 1322;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 208:
              handler = 1322;
              if (r3 === r5) { block = 398; continue; }
              if (r3 === r4) { block = 346; continue; }
              r25 = r1[0];
              r24 = r1[1];
              r25[0] = r0;
              r24 = r24[11];
              r24 = r24.current;
              if (r24) { block = 298; continue; }
              r1[3] = r23;
              r24 = r1[1];
              r24 = r24[11];
              r24 = r24.current;
              if (!r24) { block = 279; continue; }
              r24 = r1[1];
              r24 = r24[10];
              r24 = Reflect.apply(r24, r21, [r10]);
            case 279:
              handler = 1322;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 298:
              handler = 1322;
              r24 = r1[0];
              r25 = r1[1];
              r25 = r25[28];
              r24 = r24[0];
              r25 = Reflect.apply(r25, r21, [r24]);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 346:
              handler = 1322;
              r1[3] = r23;
              r24 = r1[1];
              r24 = r24[11];
              r24 = r24.current;
              if (!r24) { block = 379; continue; }
              r24 = r1[1];
              r24 = r24[10];
              r24 = Reflect.apply(r24, r21, [r10]);
            case 379:
              handler = 1322;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 398:
              handler = 1322;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 407:
              handler = 1322;
              r26 = r1[0];
              r24 = r1[1];
              r25 = r1[2];
              r6 = r25;
              r1[3] = r5;
              r26[3] = r25;
              r24 = r24[11];
              r24 = r24.current;
              if (r24) { block = 494; continue; }
              r1[3] = r23;
              r24 = r1[1];
              r24 = r24[11];
              r24 = r24.current;
              if (!r24) { block = 475; continue; }
              r24 = r1[1];
              r24 = r24[10];
              r24 = Reflect.apply(r24, r21, [r10]);
            case 475:
              handler = 1322;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 494:
              handler = 1322;
              r25 = r1[0];
              r24 = r1[1];
              r25 = r25[3];
              r24 = r24.p;
              r26 = r24[0];
              r24 = r24[1];
              r24 = r24[20];
              r24 = Reflect.apply(r26, r21, [r24]);
              r24 = r24.QrScanCancelledError;
              r24 = r25 instanceof r24;
              if (r24) { block = 814; continue; }
              r25 = r1[0];
              r24 = r1[1];
              r26 = r24[20];
              r26 = Reflect.apply(r26, r21, [r10]);
              r30 = r24.p;
              r27 = r30[0];
              r26 = r30[1];
              r26 = r26[16];
              r26 = Reflect.apply(r27, r21, [r26]);
              r28 = r26.errMsg;
              r27 = r25[3];
              r26 = r24[6];
              r26 = Reflect.apply(r28, r21, [r27, r26]);
              r25[1] = r26;
              r27 = r30[0];
              r26 = r30[1];
              r26 = r26[17];
              r26 = Reflect.apply(r27, r21, [r26]);
              r29 = r26.feedbackScene;
              r27 = H.globalValue("Date");
              r26 = r27.now;
              r34 = Reflect.apply(r26, r27, []);
              r26 = r24[6];
              r33 = Reflect.apply(r26, r21, [r9]);
              r26 = {stage: "camera", code: null, capability: "camera"};
              r31 = r30[10];
              r30 = r25[3];
              r30 = Reflect.apply(r31, r21, [r30]);
              r26.code = r30;
              r36 = void 0;
              r35 = r13;
              r32 = r26;
              r26 = Reflect.apply(r29, r36, [r35, r34, r33, r32]);
              r25[2] = r26;
              r27 = r24[18];
              r26 = r25[1];
              r26 = Reflect.apply(r27, r21, [r26]);
              r26 = r24[25];
              r25 = r25[2];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r24[2];
              if (r26 == r12) { block = 762; continue; }
              r27 = r1[0];
              r25 = r27[1];
              r24 = {scene: null, credentialStuck: false};
              r27 = r27[2];
              r24.scene = r27;
              r24 = Reflect.apply(r26, r21, [r25, r16, r24]);
            case 762:
              handler = 1322;
              r1[3] = r23;
              r24 = r1[1];
              r24 = r24[11];
              r24 = r24.current;
              if (!r24) { block = 795; continue; }
              r24 = r1[1];
              r24 = r24[10];
              r24 = Reflect.apply(r24, r21, [r10]);
            case 795:
              handler = 1322;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 814:
              handler = 1322;
              r1[3] = r23;
              r24 = r1[1];
              r24 = r24[11];
              r24 = r24.current;
              if (!r24) { block = 847; continue; }
              r24 = r1[1];
              r24 = r24[10];
              r24 = Reflect.apply(r24, r21, [r10]);
            case 847:
              handler = 1322;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 866:
              handler = 1322;
              r25 = r1[1];
              r24 = r1[2];
              r6 = r24;
              r1[3] = r23;
              r25 = r25[11];
              r25 = r25.current;
              if (!r25) { block = 906; continue; }
              r25 = r1[1];
              r25 = r25[10];
              r25 = Reflect.apply(r25, r21, [r10]);
            case 906:
              handler = 1322;
              throw r24;
            case 908:
              handler = 1322;
              if (r3 === r5) { block = 1313; continue; }
              if (r3 === r4) { block = 1294; continue; }
              r1[1] = r11;
              r24 = H.scope(null);
              r1[0] = r24;
              r24[0] = r21;
              r24[1] = r21;
              r24[2] = r21;
              r24 = r11[9];
              if (r24) { block = 1275; continue; }
              r24 = r11[14];
              if (r24) { block = 1275; continue; }
              r24 = r11.p;
              r26 = r24[0];
              r25 = r24[1];
              r25 = r25[20];
              r25 = Reflect.apply(r26, r21, [r25]);
              r25 = r25.canNativeScan;
              r25 = Reflect.apply(r25, r21, []);
              if (r25) { block = 1140; continue; }
              r25 = r11[6];
              r27 = Reflect.apply(r25, r21, [r15]);
              r26 = r24[0];
              r25 = r24[1];
              r25 = r25[17];
              r25 = Reflect.apply(r26, r21, [r25]);
              r28 = r25.feedbackScene;
              r26 = H.globalValue("Date");
              r25 = r26.now;
              r34 = Reflect.apply(r25, r26, []);
              r32 = {stage: "camera", code: "unsupported", capability: "camera"};
              r36 = void 0;
              r35 = r13;
              r33 = r27;
              r28 = Reflect.apply(r28, r36, [r35, r34, r33, r32]);
              r25 = r11[18];
              r25 = Reflect.apply(r25, r21, [r27]);
              r25 = r11[25];
              r25 = Reflect.apply(r25, r21, [r28]);
              r26 = r11[2];
              if (r26 == r12) { block = 1121; continue; }
              r25 = {scene: null, credentialStuck: false};
              r25.scene = r28;
              r25 = Reflect.apply(r26, r21, [r27, r16, r25]);
            case 1121:
              handler = 1322;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 1140:
              handler = 1322;
              r25 = r11[10];
              r25 = Reflect.apply(r25, r21, [r22]);
              r25 = r11[18];
              r25 = Reflect.apply(r25, r21, [r20]);
              r25 = r11[17];
              r25 = Reflect.apply(r25, r21, [r20]);
              r1[3] = r4;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[20];
              r24 = Reflect.apply(r25, r21, [r24]);
              r25 = r24.scanQrCode;
              r24 = {title: null, hint: null, close: null};
              r26 = r11[6];
              r26 = Reflect.apply(r26, r21, [r19]);
              r24.title = r26;
              r26 = r11[6];
              r26 = Reflect.apply(r26, r21, [r18]);
              r24.hint = r26;
              r26 = r11[6];
              r26 = Reflect.apply(r26, r21, [r17]);
              r24.close = r26;
              r25 = Reflect.apply(r25, r21, [r24]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 1275:
              handler = 1322;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 1294:
              handler = 1322;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 1313:
              handler = 1322;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1322:
              handler = -1;
              r24 = caught;
              r6 = r24;
              r1[2] = r24;
              r24 = r1[3];
              if (r23 === r24) { block = 1361; continue; }
              if (r5 === r24) { block = 1352; continue; }
              r1[4] = r4;
              block = 94; continue;
            case 1352:
              handler = -1;
              r1[4] = r5;
              block = 94; continue;
            case 1361:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1370:
              handler = -1;
              if (r3 === r5) { block = 1402; continue; }
              if (r3 === r4) { block = 1390; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1390:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1402:
              handler = -1;
              throw r0;
            case 1404:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r35 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r35);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36428 · ?anon_0_
  function make36428(env) {
    return H.capture(function fn36428() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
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
              if (r0 === r4) { block = 825; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = true;
              r15 = void 0;
              r14 = env.p;
              r13 = false;
              r12 = "lan";
              r11 = "pair.album";
              r10 = null;
              r9 = "failed";
              r8 = "ok";
              if (r18 === r7) { block = 791; continue; }
            case 73:
              handler = 756;
              r2 = r4;
              r1[5] = r4;
              r18 = r1[4];
              if (r17 === r18) { block = 588; continue; }
              if (r5 === r18) { block = 562; continue; }
              if (r4 === r18) { block = 191; continue; }
              if (r3 === r5) { block = 182; continue; }
              if (r3 === r4) { block = 146; continue; }
              r1[3] = r17;
              r18 = r1[1];
              r18 = r18[13];
              r18 = Reflect.apply(r18, r15, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 146:
              handler = 756;
              r1[3] = r17;
              r18 = r1[1];
              r18 = r18[13];
              r18 = Reflect.apply(r18, r15, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 182:
              handler = 756;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 191:
              handler = 756;
              if (r3 === r5) { block = 553; continue; }
              if (r3 === r4) { block = 517; continue; }
              r18 = r1[0];
              r18[0] = r0;
              r18 = r18[0];
              r18 = r18.status;
              if (r18 === r8) { block = 464; continue; }
              r18 = r1[0];
              r18 = r18[0];
              r18 = r18.status;
              if (!(r18 === r9)) { block = 428; continue; }
              r19 = r1[0];
              r18 = r1[1];
              r20 = r18[20];
              r20 = Reflect.apply(r20, r15, [r13]);
              r21 = r18[18];
              r20 = r19[0];
              r20 = r20.message;
              r20 = Reflect.apply(r21, r15, [r20]);
              r20 = r18.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[17];
              r20 = Reflect.apply(r21, r15, [r20]);
              r23 = r20.feedbackScene;
              r20 = r19[0];
              r27 = r20.at;
              r20 = r19[0];
              r26 = r20.message;
              r20 = {stage: null, capability: "imagePicker"};
              r24 = r19[0];
              r24 = r24.stage;
              r20.stage = r24;
              r29 = void 0;
              r28 = r11;
              r25 = r20;
              r20 = Reflect.apply(r23, r29, [r28, r27, r26, r25]);
              r19[1] = r20;
              r20 = r18[25];
              r19 = r19[1];
              r19 = Reflect.apply(r20, r15, [r19]);
              r20 = r18[2];
              if (r20 == r10) { block = 428; continue; }
              r21 = r1[0];
              r18 = r21[0];
              r19 = r18.message;
              r18 = {scene: null, credentialStuck: false};
              r21 = r21[1];
              r18.scene = r21;
              r18 = Reflect.apply(r20, r15, [r19, r12, r18]);
            case 428:
              handler = 756;
              r1[3] = r17;
              r18 = r1[1];
              r18 = r18[13];
              r18 = Reflect.apply(r18, r15, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 464:
              handler = 756;
              r18 = r1[0];
              r19 = r1[1];
              r19 = r19[28];
              r18 = r18[0];
              r18 = r18.value;
              r19 = Reflect.apply(r19, r15, [r18]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 517:
              handler = 756;
              r1[3] = r17;
              r18 = r1[1];
              r18 = r18[13];
              r18 = Reflect.apply(r18, r15, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 553:
              handler = 756;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 562:
              handler = 756;
              r19 = r1[1];
              r18 = r1[2];
              r6 = r18;
              r1[3] = r17;
              r19 = r19[13];
              r19 = Reflect.apply(r19, r15, [r13]);
              throw r18;
            case 588:
              handler = 756;
              if (r3 === r5) { block = 747; continue; }
              if (r3 === r4) { block = 728; continue; }
              r1[1] = r14;
              r18 = H.scope(null);
              r1[0] = r18;
              r18[0] = r15;
              r18[1] = r15;
              r18 = r14[12];
              if (r18) { block = 709; continue; }
              r18 = r14[14];
              if (r18) { block = 709; continue; }
              r18 = r14[13];
              r18 = Reflect.apply(r18, r15, [r16]);
              r1[3] = r5;
              r18 = r14.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[21];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.pickQrFromAlbum;
              r19 = Reflect.apply(r18, r15, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 709:
              handler = 756;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 728:
              handler = 756;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 747:
              handler = 756;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 756:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[2] = r18;
              r18 = r1[3];
              if (r17 === r18) { block = 782; continue; }
              r1[4] = r5;
              block = 73; continue;
            case 782:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 791:
              handler = -1;
              if (r3 === r5) { block = 823; continue; }
              if (r3 === r4) { block = 811; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 811:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 823:
              handler = -1;
              throw r0;
            case 825:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1284(void 0);
};
