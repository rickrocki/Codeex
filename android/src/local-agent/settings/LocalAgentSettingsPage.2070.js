// Metro 2070 · LocalAgentSettingsPage
module.exports = function(H) {
  // F2071
  function make2071(env) {
    return H.capture(function module2070(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make14496(scope);
      scope[8] = make14497(scope);
      scope[9] = make14498(scope);
      scope[10] = make14499(scope);
      scope[11] = make14500(scope);
      scope[12] = make14501(scope);
      scope[13] = make14502(scope);
      scope[14] = make14503(scope);
      scope[15] = make14504(scope);
      scope[16] = make14505(scope);
      scope[17] = make14506(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make14495(scope);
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
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {groupHeader: null, groupTitleText: null, separator: null, row: null, rowPress: null, rowCopy: null, rowTitle: null, noticeBar: null, noticeText: null, profileHeader: null, profileName: null, subLine: null, rowActions: null, actionBtn: null, channelMark: null, statusPill: null, statusText: null, groupActionButton: null, groupAction: null, emptyText: null, searchHint: null, searchOption: null, confirmFooter: null, footerGhost: null, footerDanger: null, footerText: null, confirmText: null};
      const value14 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingRight: 4};
      value13.groupHeader = value14;
      const value15 = {fontSize: 13, lineHeight: 18};
      value13.groupTitleText = value15;
      const value16 = {height: null};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value16.height = get_hairlineWidth;
      value13.separator = value16;
      const value17 = {flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10};
      value13.row = value17;
      const value18 = {flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: 10};
      value13.rowPress = value18;
      const value19 = {flex: 1, minWidth: 0, gap: 2};
      value13.rowCopy = value19;
      const value20 = {fontSize: 15, lineHeight: 21};
      value13.rowTitle = value20;
      const value21 = {borderRadius: 10, borderCurve: "continuous", paddingHorizontal: 12, paddingVertical: 10};
      value13.noticeBar = value21;
      const value22 = {fontSize: 13, lineHeight: 19};
      value13.noticeText = value22;
      const value23 = {alignItems: "center", paddingTop: 8, paddingBottom: 8, gap: 10};
      value13.profileHeader = value23;
      const value24 = {fontSize: 20, lineHeight: 27, fontWeight: "600", textAlign: "center"};
      value13.profileName = value24;
      const value25 = {fontSize: 12, lineHeight: 16};
      value13.subLine = value25;
      const value26 = {flexDirection: "row", alignItems: "center", gap: 4};
      value13.rowActions = value26;
      const value27 = {width: 32, height: 32, borderRadius: 8, alignItems: "center", justifyContent: "center"};
      value13.actionBtn = value27;
      const value28 = {width: 34, height: 34, borderRadius: 10, alignItems: "center", justifyContent: "center"};
      value13.channelMark = value28;
      const value29 = {borderRadius: 999, paddingHorizontal: 8, paddingVertical: 3, maxWidth: 96};
      value13.statusPill = value29;
      const value30 = {fontSize: 11, lineHeight: 15};
      value13.statusText = value30;
      const value31 = {flexDirection: "row", alignItems: "center", gap: 3, paddingVertical: 2, paddingLeft: 6};
      value13.groupActionButton = value31;
      const value32 = {fontSize: 13, lineHeight: 18};
      value13.groupAction = value32;
      const value33 = {fontSize: 13, lineHeight: 20, paddingVertical: 14};
      value13.emptyText = value33;
      const value34 = {fontSize: 12, lineHeight: 18, paddingVertical: 4};
      value13.searchHint = value34;
      const value35 = {paddingVertical: 8};
      value13.searchOption = value35;
      const value36 = {flexDirection: "row", gap: 10};
      value13.confirmFooter = value36;
      const value37 = {flex: 1, borderRadius: 12, borderCurve: "continuous", paddingVertical: 12, alignItems: "center"};
      value13.footerGhost = value37;
      const value38 = {flex: 1, borderRadius: 12, borderCurve: "continuous", paddingVertical: 12, alignItems: "center"};
      value13.footerDanger = value38;
      const value39 = {fontSize: 15, fontWeight: "600"};
      value13.footerText = value39;
      const value40 = {fontSize: 15, lineHeight: 22, textAlign: "center", paddingHorizontal: 8};
      value13.confirmText = value40;
      const value41 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[18] = value41;
      return void 0;
    }, env);
  }

  // F14495 · LocalAgentSettingsPage
  function make14495(env) {
    return H.capture(function LocalAgentSettingsPage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57;
      r0 = null;
      return r0;
    }, env);
  }

  // F14496 · _temp1
  function make14496(env) {
    return H.capture(function _temp1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r4 = r3[18];
      r5 = r4.row;
      r1 = [];
      r1[0] = r5;
      r4 = r4.rowPress;
      r1[1] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  // F14497 · _temp0
  function make14497(env) {
    return H.capture(function _temp0(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r4 = r3[18];
      r5 = r4.row;
      r1 = [];
      r1[0] = r5;
      r4 = r4.rowPress;
      r1[1] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  // F14498 · _temp9
  function make14498(env) {
    return H.capture(function _temp9(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[18];
      r4 = r1.actionBtn;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F14499 · _temp8
  function make14499(env) {
    return H.capture(function _temp8(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r4 = r3[18];
      r5 = r4.rowPress;
      r1 = [];
      r1[0] = r5;
      r4 = r4.searchOption;
      r1[1] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  // F14500 · _temp7
  function make14500(env) {
    return H.capture(function _temp7(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r4 = r3[18];
      r5 = r4.row;
      r1 = [];
      r1[0] = r5;
      r4 = r4.searchOption;
      r1[1] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  // F14501 · _temp6
  function make14501(env) {
    return H.capture(function _temp6(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[18];
      r4 = r1.groupActionButton;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F14502 · _temp5
  function make14502(env) {
    return H.capture(function _temp5(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[18];
      r4 = r1.actionBtn;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F14503 · _temp4
  function make14503(env) {
    return H.capture(function _temp4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[18];
      r4 = r1.rowPress;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F14504 · _temp3
  function make14504(env) {
    return H.capture(function _temp3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[18];
      r4 = r1.groupActionButton;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F14505 · _temp2
  function make14505(env) {
    return H.capture(function _temp2() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_ensureLocalAgentConfigLoaded = value4.ensureLocalAgentConfigLoaded;
      get_ensureLocalAgentConfigLoaded();
      return void 0;
    }, env);
  }

  // F14506 · _temp
  function make14506(env) {
    return H.capture(function _temp(arg1) {
      return arg1.ready;
    }, env);
  }

  // F25246 · t2
  function make25246(env) {
    return H.capture(function t2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = arg1;
      r4 = r1.kind;
      r3 = "deepseek";
      if (!(r4 === r3)) {
        r3 = r2[2];
        r5 = r1.kind;
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r4 = r1.concat;
        r1 = "localAgentChat.search.provider.";
        r1 = Reflect.apply(r4, r1, [r5]);
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
      } else {
        r3 = r2[2];
        r2 = "localAgentChat.search.deepseek";
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F25247 · t3
  function make25247(env) {
    return H.capture(function t3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r3 = r1.kind;
      r2 = "deepseek";
      if (!(!(r3 === r2))) {
        r2 = r1.ready;
        if (!(r2)) {
          r2 = env;
          r3 = r2[2];
          r2 = "localAgentChat.search.deepseekMissing";
          r0 = void 0;
          r2 = Reflect.apply(r3, r0, [r2]);
        } else {
          r2 = r1.label;
        }
        return r2;
      }
      r1 = r1.label;
      return r1;
    }, env);
  }

  // F25248 · t4
  function make25248(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r4 = r2.kind;
            r1 = "deepseek";
            if (!(r4 === r1)) { block = 27; continue; }
            r1 = r2.label;
            if (r1) { block = 40; continue; }
          case 27:
            r1 = r3[9];
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, [r2]);
            block = 88; continue;
          case 40:
            r4 = r3[2];
            r3 = "localAgentChat.search.deepseek";
            r0 = void 0;
            r6 = Reflect.apply(r4, r0, [r3]);
            r5 = r2.label;
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r4 = r2.concat;
            r3 = " · ";
            r2 = "";
            r1 = Reflect.apply(r4, r2, [r6, r3, r5]);
          case 88:
            return r1;
        }
      }
    }, env);
  }

  // F25249 · t5
  function make25249(env) {
    return H.capture(function t5() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[15];
      const value4 = value(value3);
      const get_showToast = value4.showToast;
      const value5 = {text: null, tone: "warn"};
      const value6 = env[2];
      const value7 = value6("localAgentChat.search.saveFailed");
      value5.text = value7;
      return get_showToast(value5);
    }, env);
  }

  // F25250 · pickSearchSource
  function make25250(env) {
    return H.capture(function pickSearchSource(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = H.scope(null);
      r4 = arg1;
      r3[0] = r4;
      r5 = r2[7];
      r5 = r5.active;
      if (!(r4 === r5)) {
        r6 = r2[8];
        r5 = r6.find;
        r3 = make33072(r3);
        r5 = Reflect.apply(r5, r6, [r3]);
        r3 = "auto";
        if (!(r4 === r3)) {
          r0 = null;
          r1 = r5 == r0;
          r0 = void 0;
          r3 = void 0;
          if (!(r1)) {
            r3 = r5.ready;
          }
          if (!(r3)) {
            return r0;
          }
        }
        r3 = env.p;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[14];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.setSearchActive;
        r4 = Reflect.apply(r3, r0, [r4]);
        r3 = r4.catch;
        r2 = r2[11];
        r2 = Reflect.apply(r3, r4, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25251
  function make25251(env) {
    return H.capture(function fn25251(arg1) {
      const get_id = arg1.id;
      const value = env[5];
      const get_id2 = value.id;
      return get_id === get_id2;
    }, env);
  }

  // F25252 · t19
  function make25252(env) {
    return H.capture(function t19() {
      const value = env[0];
      return value(null);
    }, env);
  }

  // F25253
  function make25253(env) {
    return H.capture(function fn25253(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
      r3 = env;
      r21 = H.scope(env);
      r2 = arg1;
      r21[0] = r2;
      r23 = env.p;
      r19 = r23[6];
      r5 = r19.jsxs;
      r4 = r23[3];
      r4 = r4.default;
      r4 = r4.Fragment;
      r0 = 0;
      r6 = arg2;
      r1 = r6 > r0;
      r7 = null;
      if (r1) {
        r9 = r19.jsx;
        r6 = r23[4];
        r8 = r6.View;
        r6 = {style: null};
        r10 = r23[18];
        r11 = r10.separator;
        r10 = [];
        r10[0] = r11;
        r11 = {backgroundColor: null};
        r12 = r3[3];
        r12 = r12.border;
        r11.backgroundColor = r12;
        r10[1] = r11;
        r6.style = r10;
        r1 = void 0;
        r7 = Reflect.apply(r9, r1, [r8, r6]);
      }
      r6 = [];
      r6[0] = r7;
      r9 = r19.jsxs;
      r14 = r23[4];
      r8 = r14.View;
      r7 = {style: null, children: null};
      r15 = r23[18];
      r10 = r15.row;
      r7.style = r10;
      r12 = r19.jsxs;
      r11 = r14.Pressable;
      r10 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
      r13 = r23[14];
      r10.style = r13;
      r13 = make33075(r21);
      r10.onPress = r13;
      r13 = r2.name;
      if (!(r13)) {
        r13 = r2.baseUrl;
      }
      r10.accessibilityLabel = r13;
      r22 = r19.jsx;
      r16 = r14.View;
      r13 = {style: null, children: null};
      r18 = r15.channelMark;
      r17 = [];
      r17[0] = r18;
      r18 = {backgroundColor: null};
      r20 = r3[3];
      r24 = r20.surface;
      r18.backgroundColor = r24;
      r17[1] = r18;
      r13.style = r17;
      r26 = r19.jsx;
      r18 = r23[0];
      r17 = r23[1];
      r24 = r17[18];
      r1 = void 0;
      r24 = Reflect.apply(r18, r1, [r24]);
      r25 = r24.IconPlusOutline16;
      r24 = {size: 13, color: null};
      r27 = r20.primary;
      r24.color = r27;
      r24 = Reflect.apply(r26, r1, [r25, r24]);
      r13.children = r24;
      r16 = Reflect.apply(r22, r1, [r16, r13]);
      r13 = [];
      r13[0] = r16;
      r25 = r19.jsxs;
      r24 = r14.View;
      r16 = {style: null, children: null};
      r22 = r15.rowCopy;
      r16.style = r22;
      r28 = r19.jsx;
      r22 = r23[5];
      r27 = r22.default;
      r26 = {style: null, numberOfLines: 1, children: null};
      r30 = r15.rowTitle;
      r29 = [];
      r29[0] = r30;
      r30 = {color: null};
      r31 = r20.text;
      r30.color = r31;
      r29[1] = r30;
      r26.style = r29;
      r29 = r2.name;
      if (!(r29)) {
        r29 = r2.baseUrl;
      }
      r26.children = r29;
      r27 = Reflect.apply(r28, r1, [r27, r26]);
      r26 = [];
      r26[0] = r27;
      r29 = r19.jsx;
      r28 = r22.default;
      r27 = {style: null, numberOfLines: 1, children: null};
      r31 = r15.subLine;
      r30 = [];
      r30[0] = r31;
      r31 = {color: null};
      r32 = r20.textMuted;
      r31.color = r32;
      r30[1] = r31;
      r27.style = r30;
      r30 = r2.baseUrl;
      r27.children = r30;
      r27 = Reflect.apply(r29, r1, [r28, r27]);
      r26[1] = r27;
      r16.children = r26;
      r16 = Reflect.apply(r25, r1, [r24, r16]);
      r13[1] = r16;
      r25 = r19.jsx;
      r24 = r14.View;
      r16 = {style: null, children: null};
      r27 = r15.statusPill;
      r26 = [];
      r26[0] = r27;
      r27 = {backgroundColor: null};
      r28 = r20.surface;
      r27.backgroundColor = r28;
      r26[1] = r27;
      r16.style = r26;
      r28 = r19.jsx;
      r27 = r22.default;
      r26 = r15.statusText;
      r22 = [];
      r22[0] = r26;
      r26 = r2.models;
      r26 = r26.length;
      if (!(r26 > r0)) {
        r30 = r20.textMuted;
      } else {
        r30 = r20.textSecondary;
      }
      r26 = {style: null, numberOfLines: 1, children: null};
      r29 = {color: null};
      r29.color = r30;
      r22[1] = r29;
      r26.style = r22;
      r22 = r2.models;
      r22 = r22.length;
      if (!(r22 > r0)) {
        r22 = r3[2];
        r29 = "settings.localAgent.modelsEmpty";
        r29 = Reflect.apply(r22, r1, [r29]);
      } else {
        r30 = r3[2];
        r31 = {count: null};
        r3 = r2.models;
        r3 = r3.length;
        r31.count = r3;
        r3 = "settings.localAgent.modelsCount";
        r29 = Reflect.apply(r30, r1, [r3, r31]);
        r22 = r30;
      }
      r3 = {children: null};
      r26.children = r29;
      r26 = Reflect.apply(r28, r1, [r27, r26]);
      r16.children = r26;
      r16 = Reflect.apply(r25, r1, [r24, r16]);
      r13[2] = r16;
      r25 = r19.jsx;
      r16 = r17[18];
      r16 = Reflect.apply(r18, r1, [r16]);
      r24 = r16.IconChevronRightOutline14;
      r16 = {size: 14, color: null};
      r26 = r20.textMuted;
      r16.color = r26;
      r16 = Reflect.apply(r25, r1, [r24, r16]);
      r13[3] = r16;
      r10.children = r13;
      r11 = Reflect.apply(r12, r1, [r11, r10]);
      r10 = [];
      r10[0] = r11;
      r13 = r19.jsx;
      r12 = r14.View;
      r11 = {style: null, children: null};
      r15 = r15.rowActions;
      r11.style = r15;
      r16 = r19.jsx;
      r15 = r14.Pressable;
      r14 = {hitSlop: 6, style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
      r23 = r23[13];
      r14.style = r23;
      r21 = make33076(r21);
      r14.onPress = r21;
      r21 = "settings.localAgent.deleteChannel";
      r21 = Reflect.apply(r22, r1, [r21]);
      r14.accessibilityLabel = r21;
      r19 = r19.jsx;
      r17 = r17[18];
      r17 = Reflect.apply(r18, r1, [r17]);
      r18 = r17.IconTrashOutline16;
      r17 = {size: 15, color: null};
      r20 = r20.errorSoft;
      r17.color = r20;
      r17 = Reflect.apply(r19, r1, [r18, r17]);
      r14.children = r17;
      r14 = Reflect.apply(r16, r1, [r15, r14]);
      r11.children = r14;
      r11 = Reflect.apply(r13, r1, [r12, r11]);
      r10[1] = r11;
      r7.children = r10;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r6[1] = r7;
      r3.children = r6;
      r2 = r2.id;
      r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F25254 · onChange
  function make25254(env) {
    return H.capture(function onChange(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_saveAgentIdentity = value4.saveAgentIdentity;
      const value5 = {};
      const value6 = env[4];
      H.spread(value5, value6);
      const value7 = {};
      const get_defaultModels = value6.defaultModels;
      H.spread(value7, get_defaultModels);
      H.own(value7, arg1, arg2, true);
      H.own(value5, "defaultModels", value7);
      get_saveAgentIdentity(value5);
      return void 0;
    }, env);
  }

  // F25255 · t33
  function make25255(env) {
    return H.capture(function t33() {
      const value = env[1];
      return value(null);
    }, env);
  }

  // F25256 · t45
  function make25256(env) {
    return H.capture(function t45() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[12];
      if (!(typeof r2 === "function")) {
        r6 = "Trying to call a non-function";
        r2 = H.invalid(r6);
      }
      r2 = H.scope(null);
      r3 = "auto";
      r2[0] = r3;
      r4 = r1[7];
      r4 = r4.active;
      if (!(r3 === r4)) {
        r5 = r1[8];
        r4 = r5.find;
        r2 = make33072(r2);
        r2 = Reflect.apply(r4, r5, [r2]);
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[14];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.setSearchActive;
        r3 = Reflect.apply(r2, r0, [r3]);
        r2 = r3.catch;
        r1 = r1[11];
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25257 · _t
  function make25257(env) {
    return H.capture(function _t(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      r16 = env;
      r18 = H.scope(env);
      r2 = arg1;
      r18[0] = r2;
      r14 = env.p;
      r15 = r14[6];
      r5 = r15.jsxs;
      r3 = r14[3];
      r3 = r3.default;
      r4 = r3.Fragment;
      r8 = r15.jsx;
      r3 = r14[4];
      r7 = r3.View;
      r6 = {style: null};
      r23 = r14[18];
      r10 = r23.separator;
      r9 = [];
      r9[0] = r10;
      r10 = {backgroundColor: null};
      r17 = r16[3];
      r11 = r17.border;
      r10.backgroundColor = r11;
      r9[1] = r10;
      r6.style = r9;
      r0 = void 0;
      r7 = Reflect.apply(r8, r0, [r7, r6]);
      r6 = [];
      r6[0] = r7;
      r9 = r15.jsxs;
      r8 = r3.View;
      r7 = {style: null, children: null};
      r10 = r23.row;
      r7.style = r10;
      r13 = r15.jsxs;
      r12 = r3.Pressable;
      r10 = {style: null, onPress: null, accessibilityRole: "radio", accessibilityState: null, accessibilityLabel: null, children: null};
      r11 = r14[10];
      r10.style = r11;
      r11 = make33077(r18);
      r10.onPress = r11;
      r19 = {selected: null, disabled: null};
      r11 = r16[7];
      r21 = r11.active;
      r20 = r2.id;
      r1 = r21 === r20;
      r19.selected = r1;
      r20 = r2.ready;
      r1 = !r20;
      r19.disabled = r1;
      r10.accessibilityState = r19;
      r27 = r16[9];
      r19 = Reflect.apply(r27, r0, [r2]);
      r10.accessibilityLabel = r19;
      r21 = r15.jsxs;
      r20 = r3.View;
      r19 = {style: null, children: null};
      r22 = r23.rowCopy;
      r19.style = r22;
      r26 = r15.jsx;
      r24 = r14[5];
      r25 = r24.default;
      r22 = r23.rowTitle;
      r28 = [];
      r28[0] = r22;
      r22 = r2.ready;
      if (!(r22)) {
        r30 = r17.textMuted;
      } else {
        r30 = r17.text;
      }
      r22 = {style: null, children: null};
      r29 = {color: null};
      r29.color = r30;
      r28[1] = r29;
      r22.style = r28;
      r27 = Reflect.apply(r27, r0, [r2]);
      r22.children = r27;
      r25 = Reflect.apply(r26, r0, [r25, r22]);
      r22 = [];
      r22[0] = r25;
      r25 = r15.jsx;
      r24 = r24.default;
      r23 = r23.subLine;
      r26 = [];
      r26[0] = r23;
      r23 = r2.ready;
      if (!(r23)) {
        r28 = r17.warn;
      } else {
        r28 = r17.textMuted;
      }
      r23 = {style: null, numberOfLines: 1, children: null};
      r27 = {color: null};
      r27.color = r28;
      r26[1] = r27;
      r23.style = r26;
      r26 = r16[10];
      r26 = Reflect.apply(r26, r0, [r2]);
      r23.children = r26;
      r23 = Reflect.apply(r25, r0, [r24, r23]);
      r22[1] = r23;
      r19.children = r22;
      r20 = Reflect.apply(r21, r0, [r20, r19]);
      r19 = [];
      r19[0] = r20;
      r22 = r11.active;
      r21 = r2.id;
      r20 = null;
      if (!(!(r22 === r21))) {
        r23 = r15.jsx;
        r22 = r14[0];
        r21 = r14[1];
        r21 = r21[18];
        r21 = Reflect.apply(r22, r0, [r21]);
        r22 = r21.IconCheckOutline16;
        r21 = {size: 16, color: null};
        r24 = r17.accent;
        r21.color = r24;
        r20 = Reflect.apply(r23, r0, [r22, r21]);
      }
      r19[1] = r20;
      r10.children = r19;
      r12 = Reflect.apply(r13, r0, [r12, r10]);
      r10 = [];
      r10[0] = r12;
      r13 = r2.kind;
      r12 = "deepseek";
      r11 = null;
      if (!(r13 === r12)) {
        r13 = r15.jsx;
        r12 = r3.Pressable;
        r3 = {hitSlop: 6, style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
        r19 = r14[9];
        r3.style = r19;
        r18 = make33078(r18);
        r3.onPress = r18;
        r18 = r16[2];
        r16 = "localAgentChat.search.editChannel";
        r16 = Reflect.apply(r18, r0, [r16]);
        r3.accessibilityLabel = r16;
        r16 = r15.jsx;
        r15 = r14[0];
        r14 = r14[1];
        r14 = r14[18];
        r14 = Reflect.apply(r15, r0, [r14]);
        r15 = r14.IconChevronRightOutline14;
        r14 = {size: 14, color: null};
        r17 = r17.textMuted;
        r14.color = r17;
        r14 = Reflect.apply(r16, r0, [r15, r14]);
        r3.children = r14;
        r11 = Reflect.apply(r13, r0, [r12, r3]);
      }
      r3 = {children: null};
      r10[1] = r11;
      r7.children = r10;
      r7 = Reflect.apply(r9, r0, [r8, r7]);
      r6[1] = r7;
      r3.children = r6;
      r2 = r2.id;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F25258 · t90
  function make25258(env) {
    return H.capture(function t90() {
      const value = env[6];
      return value(null);
    }, env);
  }

  // F25259 · t91
  function make25259(env) {
    return H.capture(function t91(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = r1.pressed;
      r3 = env.p;
      r1 = r3[18];
      r4 = r1.footerGhost;
      r1 = [];
      r1[0] = r4;
      r4 = {backgroundColor: null};
      r5 = env;
      r5 = r5[3];
      r5 = r5.menuBorder;
      r4.backgroundColor = r5;
      r1[1] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  // F25260 · t92
  function make25260(env) {
    return H.capture(function t92() {
      const value = env[6];
      return value(null);
    }, env);
  }

  // F25261 · t97
  function make25261(env) {
    return H.capture(function t97(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = r1.pressed;
      r3 = env.p;
      r1 = r3[18];
      r4 = r1.footerDanger;
      r1 = [];
      r1[0] = r4;
      r4 = {backgroundColor: null};
      r5 = env;
      r5 = r5[3];
      r5 = r5.errorSoft;
      r4.backgroundColor = r5;
      r1[1] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  // F25262 · t98
  function make25262(env) {
    return H.capture(function t98() {
      const value = env[13];
      value();
      return void 0;
    }, env);
  }

  // F33072
  function make33072(env) {
    return H.capture(function fn33072(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F33073
  function make33073(env) {
    return H.capture(function fn33073() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make37071(scope));
    }, env);
  }

  // F33074 · t6
  function make33074(env) {
    return H.capture(function t6() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F33075 · onPress
  function make33075(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      const get_id = value2.id;
      return value(get_id);
    }, env);
  }

  // F33076 · onPress
  function make33076(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[6];
      const value2 = {id: null};
      const value3 = env[0];
      const get_id = value3.id;
      value2.id = get_id;
      return value(value2);
    }, env);
  }

  // F33077 · onPress
  function make33077(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env.p;
            r2 = r1[12];
            r3 = env;
            r3 = r3[0];
            r3 = r3.id;
            if (typeof r2 === "function") { block = 37; continue; }
            r6 = "Trying to call a non-function";
            r2 = H.invalid(r6);
          case 37:
            r2 = H.scope(null);
            r2[0] = r3;
            r4 = r1[7];
            r4 = r4.active;
            if (r3 === r4) { block = 156; continue; }
            r5 = r1[8];
            r4 = r5.find;
            r2 = make33072(r2);
            r4 = Reflect.apply(r4, r5, [r2]);
            r2 = "auto";
            if (r3 === r2) { block = 108; continue; }
            r0 = null;
            r0 = r4 == r0;
            r2 = void 0;
            if (r0) { block = 105; continue; }
            r2 = r4.ready;
          case 105:
            if (!r2) { block = 156; continue; }
          case 108:
            r2 = r1.p;
            r4 = r2[0];
            r2 = r2[1];
            r2 = r2[14];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2.setSearchActive;
            r3 = Reflect.apply(r2, r0, [r3]);
            r2 = r3.catch;
            r1 = r1[11];
            r1 = Reflect.apply(r2, r3, [r1]);
          case 156:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F33078 · onPress
  function make33078(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[1];
      const value2 = env[0];
      const get_id = value2.id;
      return value(get_id);
    }, env);
  }

  // F37071 · ?anon_0_
  function make37071(env) {
    return H.capture(function fn37071() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 486; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = void 0;
              r12 = env.p;
              r11 = r12.p;
              r10 = "localAgentChat.common.deleteFailed";
              r9 = "settings.localAgent.deleted";
              r8 = null;
              if (r6 === r7) { block = 452; continue; }
            case 63:
              handler = 424;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r14 === r6) { block = 287; continue; }
              if (r5 === r6) { block = 202; continue; }
              if (r3 === r5) { block = 193; continue; }
              if (r3 === r4) { block = 170; continue; }
              r6 = r1[0];
              r15 = r6.p.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[15];
              r15 = Reflect.apply(r16, r13, [r15]);
              r16 = r15.showToast;
              r15 = {text: null, tone: "success"};
              r6 = r6.p;
              r17 = r6[2];
              r17 = Reflect.apply(r17, r13, [r9]);
              r15.text = r17;
              r15 = Reflect.apply(r16, r13, [r15]);
              r6 = r6[6];
              r6 = Reflect.apply(r6, r13, [r8]);
              r1[2] = r14;
              block = 268; continue;
            case 170:
              handler = 424;
              r1[2] = r14;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 193:
              handler = 424;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 202:
              handler = 424;
              r16 = r1[0];
              r1[2] = r14;
              r6 = r16.p.p;
              r15 = r6[0];
              r6 = r6[1];
              r6 = r6[15];
              r6 = Reflect.apply(r15, r13, [r6]);
              r15 = r6.showToast;
              r6 = {text: null, tone: "warn"};
              r16 = r16.p;
              r16 = r16[2];
              r16 = Reflect.apply(r16, r13, [r10]);
              r6.text = r16;
              r6 = Reflect.apply(r15, r13, [r6]);
            case 268:
              handler = 424;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 287:
              handler = 424;
              if (r3 === r5) { block = 415; continue; }
              if (r3 === r4) { block = 396; continue; }
              r1[0] = r12;
              r6 = r11[5];
              if (r6) { block = 328; continue; }
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 328:
              handler = 424;
              r1[2] = r5;
              r15 = r12.p.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[10];
              r15 = Reflect.apply(r16, r13, [r15]);
              r15 = r15.deleteAgentChannel;
              r6 = r6.id;
              r15 = Reflect.apply(r15, r13, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 396:
              handler = 424;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 415:
              handler = 424;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 424:
              handler = -1;
              r6 = caught;
              r15 = r1[2];
              if (r14 === r15) { block = 443; continue; }
              r1[1] = r5;
              block = 63; continue;
            case 443:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 452:
              handler = -1;
              if (r3 === r5) { block = 484; continue; }
              if (r3 === r4) { block = 472; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 472:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 484:
              handler = -1;
              throw r0;
            case 486:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2071(void 0);
};
