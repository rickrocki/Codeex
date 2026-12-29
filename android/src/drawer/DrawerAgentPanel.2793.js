// Metro 2793 · DrawerAgentPanel
module.exports = function(H) {
  // F2794
  function make2794(env) {
    return H.capture(function module2793(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[16] = make18330(void 0);
      scope[17] = make18331(void 0);
      scope[18] = make18332(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DrawerAgentPanel = make18329(scope);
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
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const value16 = dependencies[8];
      const imported11 = metroRequire(value16);
      const get_Gesture = imported11.Gesture;
      const get_Pan = get_Gesture.Pan;
      const value17 = Reflect.apply(get_Pan, get_Gesture, []);
      const get_enabled = value17.enabled;
      const value18 = Reflect.apply(get_enabled, value17, [false]);
      scope[8] = value18;
      const get_6 = 0.6;
      scope[9] = get_6;
      scope[10] = 14;
      scope[11] = 84;
      scope[12] = 14;
      const value19 = {code: "(function DrawerAgentPanelTsx1(){let[progress,clampAgentProgress,NEW_CHAT_FADE_FROM]=this.__closure;if(!progress){return{opacity:1};}const p=clampAgentProgress(progress.value);return{opacity:p<=NEW_CHAT_FADE_FROM?0:(p-NEW_CHAT_FADE_FROM)/(1-NEW_CHAT_FADE_FROM)};})"};
      scope[13] = value19;
      const value20 = {code: "(function DrawerAgentPanelTsx2(){let[progress,clampAgentProgress,NEW_CHAT_FADE_FROM]=this.__closure;return!progress||clampAgentProgress(progress.value)>NEW_CHAT_FADE_FROM;})"};
      scope[14] = value20;
      const value21 = {code: "(function DrawerAgentPanelTsx3(enabled,was){let[runOnJS,setNewChatEnabled]=this.__closure;if(enabled!==was){runOnJS(setNewChatEnabled)(enabled);}})"};
      scope[15] = value21;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value22 = {root: null, list: null, searchWrap: null, content: null, groupLabel: null, noResult: null, floatingWrap: null, newChatButton: null, newChatText: null, pressedDim: null, empty: null, emptyTitle: null, emptyHint: null, emptyButton: null, emptyButtonText: null};
      const value23 = {flex: 1};
      value22.root = value23;
      const value24 = {flex: 1};
      value22.list = value24;
      const value25 = {paddingBottom: 6};
      value22.searchWrap = value25;
      const value26 = {paddingTop: 2};
      value22.content = value26;
      const value27 = {fontSize: 12, lineHeight: 18, paddingHorizontal: 8, paddingTop: 12, paddingBottom: 4};
      value22.groupLabel = value27;
      const value28 = {fontSize: 14, lineHeight: 20, paddingHorizontal: 8, paddingTop: 24, textAlign: "center"};
      value22.noResult = value28;
      const value29 = {position: "absolute", left: 0, right: 0, alignItems: "center"};
      value22.floatingWrap = value29;
      const value30 = {height: 40, paddingHorizontal: 24, borderRadius: 20, borderCurve: "continuous", alignItems: "center", justifyContent: "center"};
      value22.newChatButton = value30;
      const value31 = {fontSize: 15, lineHeight: 20, fontWeight: "600"};
      value22.newChatText = value31;
      const value32 = {opacity: 0.85};
      value22.pressedDim = value32;
      const value33 = {flex: 1, alignItems: "center", justifyContent: "center"};
      value22.empty = value33;
      const value34 = {fontSize: 20, lineHeight: 28, fontWeight: "700"};
      value22.emptyTitle = value34;
      const value35 = {marginTop: 8, fontSize: 14, lineHeight: 20, textAlign: "center"};
      value22.emptyHint = value35;
      const value36 = {marginTop: 18, paddingHorizontal: 22, paddingVertical: 10, borderRadius: 20, borderCurve: "continuous"};
      value22.emptyButton = value36;
      const value37 = {fontSize: 15, lineHeight: 20, fontWeight: "600"};
      value22.emptyButtonText = value37;
      const value38 = Reflect.apply(get_create, get_StyleSheet, [value22]);
      scope[19] = value38;
      return void 0;
    }, env);
  }

  // F18329 · DrawerAgentPanel
  function make18329(env) {
    return H.capture(function DrawerAgentPanel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56;
      r0 = null;
      return r0;
    }, env);
  }

  // F18330 · _temp3
  function make18330(env) {
    return H.capture(function _temp3(arg1) {
      return arg1.id;
    }, env);
  }

  // F18331 · _temp2
  function make18331(env) {
    return H.capture(function _temp2(arg1) {
      const get_id = arg1.id;
      const value = [];
      value[0] = get_id;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F18332 · _temp
  function make18332(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[17];
      const value4 = value(value3);
      const get_ensureLocalAgentConfigLoaded = value4.ensureLocalAgentConfigLoaded;
      get_ensureLocalAgentConfigLoaded();
      const value5 = value2[18];
      const value6 = value(value5);
      const get_ensureLibraryLoaded = value6.ensureLibraryLoaded;
      get_ensureLibraryLoaded();
      const value7 = value2[19];
      const value8 = value(value7);
      const get_loadAgentChatSummaries = value8.loadAgentChatSummaries;
      get_loadAgentChatSummaries();
      return void 0;
    }, env);
  }

  // F29045 · t3
  function make29045(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[10];
      r3 = r1.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.close;
        r2 = Reflect.apply(r2, r3, []);
      }
      r1.current = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29046 · opened
  function make29046(env) {
    return H.capture(function opened(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r4 = arg1;
      r1 = env;
      r2 = r1[10];
      r1 = r2.current;
      if (r1) {
        r1 = r2.current;
        r1 = r1.id;
        if (!(r1 === r4)) {
          r3 = r2.current;
          r1 = r3.close;
          r1 = Reflect.apply(r1, r3, []);
        }
      }
      r3 = arg2;
      r1 = {id: null, close: null};
      r1.id = r4;
      r1.close = r3;
      r2.current = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29047 · closed
  function make29047(env) {
    return H.capture(function closed(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r3 = r3[10];
      r4 = r3.current;
      r0 = null;
      r2 = r4 == r0;
      r1 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r5 = r4.id;
      }
      r4 = arg1;
      if (!(!(r5 === r4))) {
        r3.current = r0;
      }
      return r1;
    }, env);
  }

  // F29048 · t5
  function make29048(env) {
    return H.capture(function t5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[13];
      if (!(r2)) {
        r1 = r1[11];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29049 · t7
  function make29049(env) {
    return H.capture(function t7() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[2];
      r0 = void 0;
      if (!(r2)) {
        r3 = r1[8];
        r2 = "";
        r2 = Reflect.apply(r3, r0, [r2]);
        r1 = r1[11];
        r1 = Reflect.apply(r1, r0, []);
        return r0;
      }
      return r0;
    }, env);
  }

  // F29050 · t9
  function make29050(env) {
    return H.capture(function t9() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[2];
      r0 = void 0;
      if (!(r1)) {
        return r0;
      }
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[23];
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.claimKeyboard;
      r1 = Reflect.apply(r1, r0, []);
      return r1;
    }, env);
  }

  // F29051 · t12
  function make29051(env) {
    return H.capture(function t12() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r2 = r2[1];
      r1 = null;
      if (!(r2 == r1)) {
        r0 = 0;
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r0]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29052 · t14
  function make29052(env) {
    return H.capture(function t14(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r2 = r1.title;
      r1 = r2.trim;
      r1 = Reflect.apply(r1, r2, []);
      if (!(r1)) {
        r2 = env;
        r3 = r2[3];
        r2 = "sessions.untitled";
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F29053 · _t3
  function make29053(env) {
    return H.capture(function _t3(arg1) {
      const value = {key: null, title: null, data: null};
      const get_key = arg1.key;
      value.key = get_key;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[24];
      const value5 = value2(value4);
      const get_agentChatSectionLabel = value5.agentChatSectionLabel;
      const get_key2 = arg1.key;
      const value6 = env[3];
      const value7 = get_agentChatSectionLabel(get_key2, value6);
      value.title = value7;
      const get_chats = arg1.chats;
      value.data = get_chats;
      return value;
    }, env);
  }

  // F29054 · t19
  function make29054(env) {
    return H.capture(function t19(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r3 = r2[11];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      r5 = r2[7];
      if (!(r5)) {
        return r0;
      }
      r4 = arg1;
      r3 = env.p;
      r6 = r3[0];
      r3 = r3[1];
      r7 = r3[25];
      r7 = Reflect.apply(r6, r0, [r7]);
      r8 = r7.setHomeMode;
      r7 = "chat";
      r7 = Reflect.apply(r8, r0, [r7]);
      r7 = r3[25];
      r7 = Reflect.apply(r6, r0, [r7]);
      r7 = r7.setHomeChatIdentityId;
      r7 = Reflect.apply(r7, r0, [r5]);
      r3 = r3[21];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r3.openLocalAgentChat;
      r3 = Reflect.apply(r3, r0, [r5, r4]);
      r2 = r2[0];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F29055 · t20
  function make29055(env) {
    return H.capture(function t20(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[15];
      r3 = r4.get;
      r2 = arg1;
      r2 = Reflect.apply(r3, r4, [r2]);
      if (r2) {
        r1 = r1[9];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29056 · t21
  function make29056(env) {
    return H.capture(function t21(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = r1[7];
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r2 = arg1;
      r1 = env.p;
      r4 = r1[0];
      r1 = r1[1];
      r1 = r1[20];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.deleteAgentChatNow;
      r1 = Reflect.apply(r1, r0, [r3, r2]);
      return r0;
    }, env);
  }

  // F29057 · t22
  function make29057(env) {
    return H.capture(function t22(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r4 = r1[7];
      r0 = void 0;
      if (!(r4)) {
        return r0;
      }
      r3 = arg1;
      r2 = arg2;
      r1 = env.p;
      r5 = r1[0];
      r1 = r1[1];
      r1 = r1[17];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = r1.renameAgentChat;
      r1 = Reflect.apply(r1, r0, [r4, r3, r2]);
      return r0;
    }, env);
  }

  // F29058 · t23
  function make29058(env) {
    return H.capture(function t23(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = r1[7];
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r2 = arg1;
      r1 = env.p;
      r4 = r1[0];
      r1 = r1[1];
      r1 = r1[17];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.toggleAgentChatPin;
      r1 = Reflect.apply(r1, r0, [r3, r2]);
      return r0;
    }, env);
  }

  // F29059 · t24
  function make29059(env) {
    return H.capture(function t24() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[11];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      r6 = r2[7];
      if (!(r6)) {
        return r0;
      }
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r5 = r3[25];
      r5 = Reflect.apply(r4, r0, [r5]);
      r7 = r5.setHomeMode;
      r5 = "chat";
      r5 = Reflect.apply(r7, r0, [r5]);
      r5 = r3[25];
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.setHomeChatIdentityId;
      r5 = Reflect.apply(r5, r0, [r6]);
      r3 = r3[21];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.focusLocalAgentHome;
      r3 = Reflect.apply(r3, r0, []);
      r2 = r2[0];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F29060 · t25
  function make29060(env) {
    return H.capture(function t25(arg1) {
      const get_item = arg1.item;
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[26];
      const value5 = value2(value4);
      const get_AgentChatRow = value5.AgentChatRow;
      const value6 = {row: null, title: null, timeLabel: null, deleteLabel: null, unpinLabel: null, selected: null, palette: null, colors: null, onPress: null, onLongPress: null, onDelete: null, onTogglePin: null, swipeHost: null};
      value6.row = get_item;
      const value7 = env[14];
      const value8 = value7(get_item);
      value6.title = value8;
      const value9 = value3[24];
      const value10 = value2(value9);
      const get_formatChatTrailTime = value10.formatChatTrailTime;
      const get_updatedAt = get_item.updatedAt;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value11 = Reflect.apply(get_now, global_Date, []);
      const value12 = env[3];
      const value13 = get_formatChatTrailTime(get_updatedAt, value11, value12);
      value6.timeLabel = value13;
      const value14 = value12("common.delete");
      value6.deleteLabel = value14;
      const value15 = value12("localAgentChat.drawer.unpinChat");
      value6.unpinLabel = value15;
      const get_id = get_item.id;
      const value16 = env[6];
      const value17 = get_id === value16;
      value6.selected = value17;
      const value18 = env[5];
      value6.palette = value18;
      const value19 = env[4];
      value6.colors = value19;
      const value20 = env[16];
      value6.onPress = value20;
      const value21 = env[17];
      value6.onLongPress = value21;
      const value22 = env[18];
      value6.onDelete = value22;
      const value23 = env[19];
      value6.onTogglePin = value23;
      const value24 = env[12];
      value6.swipeHost = value24;
      return get_jsx(get_AgentChatRow, value6);
    }, env);
  }

  // F29061 · _t14
  function make29061(env) {
    return H.capture(function _t14(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r2 = r0[19];
      r3 = r2.emptyButton;
      r0 = [];
      r0[0] = r3;
      r3 = {backgroundColor: null};
      r4 = env;
      r4 = r4[4];
      r4 = r4.primary;
      r3.backgroundColor = r4;
      r0[1] = r3;
      if (r1) {
        r1 = r2.pressedDim;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F29062 · onChange
  function make29062(env) {
    return H.capture(function onChange(arg1) {
      const value = env[11];
      value();
      const value2 = env[8];
      value2(arg1);
      return void 0;
    }, env);
  }

  // F29063 · t30
  function make29063(env) {
    return H.capture(function t30(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = arg1;
      r5 = r1.section;
      r2 = r5.title;
      r1 = null;
      if (r2) {
        r8 = env;
        r6 = env.p;
        r2 = r6[7];
        r4 = r2.jsx;
        r2 = r6[5];
        r3 = r2.default;
        r2 = {style: null, children: null};
        r6 = r6[19];
        r7 = r6.groupLabel;
        r6 = [];
        r6[0] = r7;
        r7 = {color: null, backgroundColor: null};
        r9 = r8[5];
        r9 = r9.secondary;
        r7.color = r9;
        r8 = r8[4];
        r8 = r8.sidebarBackground;
        r7.backgroundColor = r8;
        r6[1] = r7;
        r2.style = r6;
        r5 = r5.title;
        r2.children = r5;
        r0 = void 0;
        r1 = Reflect.apply(r4, r0, [r3, r2]);
      }
      return r1;
    }, env);
  }

  // F29064 · t34
  function make29064(env) {
    return H.capture(function t34(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[1];
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r3 = arg1;
        r3 = r3.nativeEvent;
        r3 = r3.contentOffset;
        r3 = r3.y;
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F29065 · t41
  function make29065(env) {
    return H.capture(function t41(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r2 = r0[19];
      r3 = r2.newChatButton;
      r0 = [];
      r0[0] = r3;
      r3 = {backgroundColor: null};
      r4 = env;
      r4 = r4[4];
      r4 = r4.solidBlack;
      r3.backgroundColor = r4;
      r0[1] = r3;
      if (r1) {
        r1 = r2.pressedDim;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F29066 · t49
  function make29066(env) {
    return H.capture(function t49() {
      const value = env[9];
      return value(null);
    }, env);
  }

  // F35117 · DrawerAgentPanelTsx1
  function make35117(env) {
    return H.capture(function DrawerAgentPanelTsx1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r3 = r4[0];
      if (!(r3)) {
        r5 = {opacity: 1};
        return r5;
      }
      r5 = r4[1];
      r3 = r3.value;
      r2 = void 0;
      r3 = Reflect.apply(r5, r2, [r3]);
      r4 = r4[2];
      r2 = r3 <= r4;
      r0 = 0;
      if (!(r2)) {
        r3 = r3 - r4;
        r1 = 1;
        r1 = r1 - r4;
        r0 = r3 / r1;
      }
      r3 = {opacity: null};
      r3.opacity = r0;
      return r3;
    }, env);
  }

  // F35118 · DrawerAgentPanelTsx2
  function make35118(env) {
    return H.capture(function DrawerAgentPanelTsx2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[0];
      r0 = !r3;
      if (r3) {
        r4 = r2[1];
        r3 = r3.value;
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
        r2 = r2[2];
        r0 = r3 > r2;
      }
      return r0;
    }, env);
  }

  // F35119 · DrawerAgentPanelTsx3
  function make35119(env) {
    return H.capture(function DrawerAgentPanelTsx3(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = arg2;
      if (!(r2 === r1)) {
        r1 = env;
        r3 = r1[0];
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2794(void 0);
};
