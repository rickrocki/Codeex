// Metro 2957 · LocalAgentChatEmptyHome
module.exports = function(H) {
  // F2958
  function make2958(env) {
    return H.capture(function module2957(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make19003(scope);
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
      const value9 = dependencies[2];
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
      const value21 = dependencies[0];
      const imported14 = metroRequire(value21);
      const get_default7 = imported14.default;
      const value22 = dependencies[9];
      const imported15 = metroRequire(value22);
      const value23 = Reflect.apply(get_default7, imported14, [imported15]);
      scope[9] = value23;
      const value24 = dependencies[10];
      const imported16 = metroRequire(value24);
      scope[10] = imported16;
      scope[11] = "local-agent-home";
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value25 = {body: null, hero: null, dock: null};
      const value26 = {flex: 1};
      value25.body = value26;
      const value27 = {flex: 1};
      value25.hero = value27;
      const value28 = {position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 10};
      value25.dock = value28;
      const value29 = Reflect.apply(get_create, get_StyleSheet, [value25]);
      scope[12] = value29;
      return void 0;
    }, env);
  }

  // F19003 · LocalAgentChatEmptyHome
  function make19003(env) {
    return H.capture(function LocalAgentChatEmptyHome(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45;
      r0 = null;
      return r0;
    }, env);
  }

  // F29883
  function make29883(env) {
    return H.capture(function fn29883(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      return get_id === value;
    }, env);
  }

  // F29884
  function make29884(env) {
    return H.capture(function fn29884() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_ensureLocalAgentConfigLoaded = value4.ensureLocalAgentConfigLoaded;
      get_ensureLocalAgentConfigLoaded();
      return void 0;
    }, env);
  }

  // F29885
  function make29885(env) {
    return H.capture(function fn29885() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = r2[7];
      r1 = r1.current;
      if (r1) {
        r3 = r2[11];
        r2 = r1.text;
        r1 = r1.drafts;
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29886
  function make29886(env) {
    return H.capture(function fn29886() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r2 = r2[7];
      r2 = r2.current;
      r0 = null;
      r1 = r2 == r0;
      r0 = void 0;
      r3 = void 0;
      if (!(r1)) {
        r3 = r2.chatId;
      }
      if (r3) {
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[22];
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.getLocalChatApi;
        r3 = Reflect.apply(r2, r0, [r3]);
        r2 = r3.stop;
        r2 = Reflect.apply(r2, r3, []);
      }
      return r0;
    }, env);
  }

  // F29887 · onLayout
  function make29887(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[8];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      value.value = get_height;
      return void 0;
    }, env);
  }

  // F29888 · onLayout
  function make29888(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[9];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      value.value = get_height;
      return void 0;
    }, env);
  }

  // F29889 · onCardTop
  function make29889(env) {
    return H.capture(function onCardTop(arg1) {
      const value = env[10];
      value.value = arg1;
      return void 0;
    }, env);
  }

  // F29890 · onOpenModel
  function make29890(env) {
    return H.capture(function onOpenModel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = arg1;
      r3 = r2[6];
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = null;
      }
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r4]);
      r2 = r2[5];
      r1 = true;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F29891 · onClose
  function make29891(env) {
    return H.capture(function onClose() {
      const value = env[5];
      return value(false);
    }, env);
  }

  // F35580
  function make35580(env) {
    return H.capture(function fn35580(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[11] = 0;
      scope[12] = 0;
      scope[9] = 0;
      return H.generator(make37960(scope));
    }, env);
  }

  // F35581
  function make35581(env) {
    return H.capture(function fn35581(arg1, arg2) {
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

  // F37960 · ?anon_0_
  function make37960(env) {
    return H.capture(function fn37960(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[12];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 4300; continue; }
              r0 = arg2;
              r3 = arg1;
              r38 = r2;
              r36 = 3;
              r35 = 21;
              r5 = 1;
              r34 = 5;
              r33 = 9;
              r32 = 11;
              r31 = 13;
              r30 = 15;
              r29 = 17;
              r28 = 19;
              r27 = 0;
              r26 = void 0;
              r25 = 4;
              r24 = "drawer.newChat.a11y";
              r23 = true;
              r22 = "";
              r21 = "localAgentChat.home.newChatFailed";
              r20 = env.p;
              r19 = r20.p;
              r18 = 22;
              r17 = 10;
              r16 = null;
              r15 = false;
              r14 = 20;
              r13 = "failed";
              r12 = 6;
              r11 = 7;
              r10 = 8;
              r9 = 14;
              r8 = 18;
              r7 = 16;
              r6 = 12;
              if (r38 === r36) { block = 4266; continue; }
            case 132:
              handler = 4133;
              r2 = r4;
              r1[12] = r4;
              r38 = r1[11];
              switch (r38) {
                case 0: block = 3591; break;
                case 1: block = 3298; break;
                case 2: block = 2924; break;
                case 3: block = 2319; break;
                case 4: block = 1194; break;
                case 5: block = 1185; break;
                case 6: block = 1142; break;
                case 7: block = 812; break;
                case 8: block = 482; break;
                case 9: block = 473; break;
                case 10: block = 430; break;
                case 11: block = 421; break;
                case 12: block = 378; break;
                case 13: block = 369; break;
                case 14: block = 326; break;
                case 15: block = 317; break;
                case 16: block = 274; break;
                case 17: block = 265; break;
                case 18: block = 222; break;
                case 19: block = 213; break;
                case 20: block = 170; break;
                case 21: block = 161; break;
                default: block = 4083;
              }
              continue;
            case 161:
              handler = 4133;
              r1[9] = r27;
              block = 4095; continue;
            case 170:
              handler = 4133;
              if (r3 === r5) { block = 204; continue; }
              if (!(r3 === r4)) { block = 3161; continue; }
              r1[9] = r27;
              r2 = r36;
              r1[12] = r36;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 204:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              throw r0;
            case 213:
              handler = 4133;
              r1[9] = r27;
              block = 3165; continue;
            case 222:
              handler = 4133;
              if (r3 === r5) { block = 256; continue; }
              if (!(r3 === r4)) { block = 1874; continue; }
              r1[9] = r27;
              r2 = r36;
              r1[12] = r36;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 256:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              throw r0;
            case 265:
              handler = 4133;
              r1[9] = r27;
              block = 1878; continue;
            case 274:
              handler = 4133;
              if (r3 === r5) { block = 308; continue; }
              if (!(r3 === r4)) { block = 1519; continue; }
              r1[9] = r27;
              r2 = r36;
              r1[12] = r36;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 308:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              throw r0;
            case 317:
              handler = 4133;
              r1[9] = r27;
              block = 1523; continue;
            case 326:
              handler = 4133;
              if (r3 === r5) { block = 360; continue; }
              if (!(r3 === r4)) { block = 2169; continue; }
              r1[9] = r27;
              r2 = r36;
              r1[12] = r36;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 360:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              throw r0;
            case 369:
              handler = 4133;
              r1[9] = r27;
              block = 2173; continue;
            case 378:
              handler = 4133;
              if (r3 === r5) { block = 412; continue; }
              if (!(r3 === r4)) { block = 662; continue; }
              r1[9] = r27;
              r2 = r36;
              r1[12] = r36;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 412:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              throw r0;
            case 421:
              handler = 4133;
              r1[9] = r27;
              block = 666; continue;
            case 430:
              handler = 4133;
              if (r3 === r5) { block = 464; continue; }
              if (!(r3 === r4)) { block = 992; continue; }
              r1[9] = r27;
              r2 = r36;
              r1[12] = r36;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 464:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              throw r0;
            case 473:
              handler = 4133;
              r1[9] = r27;
              block = 996; continue;
            case 482:
              handler = 4133;
              if (r3 === r5) { block = 803; continue; }
              r1[3] = r0;
              if (!(r3 === r4)) { block = 3903; continue; }
              r1[9] = r27;
              r38 = r1[7];
              r39 = r1[6];
              r39 = r39.p;
              r39 = r39[3];
              r39 = Reflect.apply(r39, r26, [r15]);
              r38 = r38[2];
              if (!r38) { block = 666; continue; }
              r38 = r1[6];
              r38 = r38.p;
              r38 = r38[7];
              r38 = r38.current;
              r39 = r38 == r16;
              r40 = void 0;
              if (r39) { block = 567; continue; }
              r40 = r38.chatId;
            case 567:
              handler = 4133;
              r39 = r1[7];
              r38 = r39[2];
              if (!(r40 === r38)) { block = 666; continue; }
              r38 = r1[6];
              r38 = r38.p;
              r38 = r38[7];
              r38 = r38.current;
              r39[7] = r38;
              r38 = r1[7];
              r39 = r1[6];
              r1[9] = r34;
              r39 = r39.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[22];
              r39 = Reflect.apply(r40, r26, [r39]);
              r39 = r39.getLocalChatApi;
              r38 = r38[2];
              r38 = Reflect.apply(r39, r26, [r38]);
              r38 = r38.messages;
              r38 = r38.length;
              if (r38 === r27) { block = 689; continue; }
            case 662:
              handler = 4133;
              r1[9] = r27;
            case 666:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              handler = -1;
              r39 = r1[3];
              r38 = {value: null, done: true};
              r38.value = r39;
              return r38;
            case 689:
              handler = 4133;
              r38 = r1[7];
              r40 = r1[6];
              r39 = r40.p;
              r42 = r39[7];
              r41 = {};
              r47 = r38[7];
              r48 = r41;
              r43 = H.spread(r48, r47);
              H.own(r41, "chatId", r22);
              r42.current = r41;
              r40 = r40.p.p;
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[13];
              r40 = Reflect.apply(r41, r26, [r40]);
              r40 = r40.deleteAgentChat;
              r39 = r39[2];
              r39 = r39.id;
              r38 = r38[2];
              r39 = Reflect.apply(r40, r26, [r39, r38]);
              r1[11] = r6;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 803:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              throw r0;
            case 812:
              handler = 4133;
              if (r3 === r5) { block = 1133; continue; }
              r1[4] = r0;
              if (!(r3 === r4)) { block = 2432; continue; }
              r1[9] = r27;
              r38 = r1[7];
              r39 = r1[6];
              r39 = r39.p;
              r39 = r39[3];
              r39 = Reflect.apply(r39, r26, [r15]);
              r38 = r38[2];
              if (!r38) { block = 996; continue; }
              r38 = r1[6];
              r38 = r38.p;
              r38 = r38[7];
              r38 = r38.current;
              r39 = r38 == r16;
              r40 = void 0;
              if (r39) { block = 897; continue; }
              r40 = r38.chatId;
            case 897:
              handler = 4133;
              r39 = r1[7];
              r38 = r39[2];
              if (!(r40 === r38)) { block = 996; continue; }
              r38 = r1[6];
              r38 = r38.p;
              r38 = r38[7];
              r38 = r38.current;
              r39[7] = r38;
              r38 = r1[7];
              r39 = r1[6];
              r1[9] = r25;
              r39 = r39.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[22];
              r39 = Reflect.apply(r40, r26, [r39]);
              r39 = r39.getLocalChatApi;
              r38 = r38[2];
              r38 = Reflect.apply(r39, r26, [r38]);
              r38 = r38.messages;
              r38 = r38.length;
              if (r38 === r27) { block = 1019; continue; }
            case 992:
              handler = 4133;
              r1[9] = r27;
            case 996:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              handler = -1;
              r39 = r1[4];
              r38 = {value: null, done: true};
              r38.value = r39;
              return r38;
            case 1019:
              handler = 4133;
              r38 = r1[7];
              r40 = r1[6];
              r39 = r40.p;
              r42 = r39[7];
              r41 = {};
              r47 = r38[7];
              r48 = r41;
              r43 = H.spread(r48, r47);
              H.own(r41, "chatId", r22);
              r42.current = r41;
              r40 = r40.p.p;
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[13];
              r40 = Reflect.apply(r41, r26, [r40]);
              r40 = r40.deleteAgentChat;
              r39 = r39[2];
              r39 = r39.id;
              r38 = r38[2];
              r39 = Reflect.apply(r40, r26, [r39, r38]);
              r1[11] = r17;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 1133:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              throw r0;
            case 1142:
              handler = 4133;
              if (r3 === r5) { block = 1176; continue; }
              if (!(r3 === r4)) { block = 2774; continue; }
              r1[9] = r27;
              r2 = r36;
              r1[12] = r36;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 1176:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              throw r0;
            case 1185:
              handler = 4133;
              r1[9] = r27;
              block = 2778; continue;
            case 1194:
              handler = 4133;
              if (r3 === r5) { block = 2310; continue; }
              r1[2] = r0;
              if (r3 === r4) { block = 2007; continue; }
              r38 = r1[7];
              r38[6] = r0;
              r41 = r38[6];
              r40 = r1[6];
              r39 = r40.p;
              if (r41) { block = 1656; continue; }
              r42 = r39[4];
              r41 = r40.p.p;
              r43 = r41[0];
              r41 = r41[1];
              r41 = r41[22];
              r41 = Reflect.apply(r43, r26, [r41]);
              r43 = r41.getLocalChatApi;
              r41 = r38[2];
              r41 = Reflect.apply(r43, r26, [r41]);
              r41 = r41.errorCode;
              if (r41) { block = 1290; continue; }
              r41 = r13;
            case 1290:
              handler = 4133;
              r43 = r1[6];
              r41 = Reflect.apply(r42, r26, [r41]);
              r41 = r43.p.p;
              r42 = r41[0];
              r41 = r41[1];
              r41 = r41[19];
              r41 = Reflect.apply(r42, r26, [r41]);
              r42 = r41.showToast;
              r41 = {text: null, tone: "warn"};
              r43 = r43.p;
              r43 = r43[0];
              r43 = Reflect.apply(r43, r26, [r21]);
              r41.text = r43;
              r41 = Reflect.apply(r42, r26, [r41]);
              r1[9] = r27;
              r41 = r1[7];
              r42 = r1[6];
              r42 = r42.p;
              r42 = r42[3];
              r42 = Reflect.apply(r42, r26, [r15]);
              r41 = r41[2];
              if (!r41) { block = 1523; continue; }
              r41 = r1[6];
              r41 = r41.p;
              r41 = r41[7];
              r41 = r41.current;
              r42 = r41 == r16;
              r43 = void 0;
              if (r42) { block = 1424; continue; }
              r43 = r41.chatId;
            case 1424:
              handler = 4133;
              r42 = r1[7];
              r41 = r42[2];
              if (!(r43 === r41)) { block = 1523; continue; }
              r41 = r1[6];
              r41 = r41.p;
              r41 = r41[7];
              r41 = r41.current;
              r42[7] = r41;
              r41 = r1[7];
              r42 = r1[6];
              r1[9] = r11;
              r42 = r42.p.p;
              r43 = r42[0];
              r42 = r42[1];
              r42 = r42[22];
              r42 = Reflect.apply(r43, r26, [r42]);
              r42 = r42.getLocalChatApi;
              r41 = r41[2];
              r41 = Reflect.apply(r42, r26, [r41]);
              r41 = r41.messages;
              r41 = r41.length;
              if (r41 === r27) { block = 1542; continue; }
            case 1519:
              handler = 4133;
              r1[9] = r27;
            case 1523:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              handler = -1;
              r41 = {value: false, done: true};
              return r41;
            case 1542:
              handler = 4133;
              r41 = r1[7];
              r43 = r1[6];
              r42 = r43.p;
              r45 = r42[7];
              r44 = {};
              r47 = r41[7];
              r48 = r44;
              r46 = H.spread(r48, r47);
              H.own(r44, "chatId", r22);
              r45.current = r44;
              r43 = r43.p.p;
              r44 = r43[0];
              r43 = r43[1];
              r43 = r43[13];
              r43 = Reflect.apply(r44, r26, [r43]);
              r43 = r43.deleteAgentChat;
              r42 = r42[2];
              r42 = r42.id;
              r41 = r41[2];
              r42 = Reflect.apply(r43, r26, [r42, r41]);
              r1[11] = r7;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r41 = {value: null, done: false};
              r41.value = r42;
              return r41;
            case 1656:
              handler = 4133;
              r41 = r39[7];
              r41.current = r16;
              r40 = r40.p.p;
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[23];
              r40 = Reflect.apply(r41, r26, [r40]);
              r40 = r40.openLocalAgentChat;
              r39 = r39[2];
              r39 = r39.id;
              r38 = r38[2];
              r38 = Reflect.apply(r40, r26, [r39, r38]);
              r1[9] = r27;
              r38 = r1[7];
              r39 = r1[6];
              r39 = r39.p;
              r39 = r39[3];
              r39 = Reflect.apply(r39, r26, [r15]);
              r38 = r38[2];
              if (!r38) { block = 1878; continue; }
              r38 = r1[6];
              r38 = r38.p;
              r38 = r38[7];
              r38 = r38.current;
              r39 = r38 == r16;
              r40 = void 0;
              if (r39) { block = 1779; continue; }
              r40 = r38.chatId;
            case 1779:
              handler = 4133;
              r39 = r1[7];
              r38 = r39[2];
              if (!(r40 === r38)) { block = 1878; continue; }
              r38 = r1[6];
              r38 = r38.p;
              r38 = r38[7];
              r38 = r38.current;
              r39[7] = r38;
              r38 = r1[7];
              r39 = r1[6];
              r1[9] = r10;
              r39 = r39.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[22];
              r39 = Reflect.apply(r40, r26, [r39]);
              r39 = r39.getLocalChatApi;
              r38 = r38[2];
              r38 = Reflect.apply(r39, r26, [r38]);
              r38 = r38.messages;
              r38 = r38.length;
              if (r38 === r27) { block = 1893; continue; }
            case 1874:
              handler = 4133;
              r1[9] = r27;
            case 1878:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              handler = -1;
              r38 = {value: true, done: true};
              return r38;
            case 1893:
              handler = 4133;
              r38 = r1[7];
              r40 = r1[6];
              r39 = r40.p;
              r42 = r39[7];
              r41 = {};
              r47 = r38[7];
              r48 = r41;
              r43 = H.spread(r48, r47);
              H.own(r41, "chatId", r22);
              r42.current = r41;
              r40 = r40.p.p;
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[13];
              r40 = Reflect.apply(r41, r26, [r40]);
              r40 = r40.deleteAgentChat;
              r39 = r39[2];
              r39 = r39.id;
              r38 = r38[2];
              r39 = Reflect.apply(r40, r26, [r39, r38]);
              r1[11] = r8;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 2007:
              handler = 4133;
              r1[9] = r27;
              r38 = r1[7];
              r39 = r1[6];
              r39 = r39.p;
              r39 = r39[3];
              r39 = Reflect.apply(r39, r26, [r15]);
              r38 = r38[2];
              if (!r38) { block = 2173; continue; }
              r38 = r1[6];
              r38 = r38.p;
              r38 = r38[7];
              r38 = r38.current;
              r39 = r38 == r16;
              r40 = void 0;
              if (r39) { block = 2074; continue; }
              r40 = r38.chatId;
            case 2074:
              handler = 4133;
              r39 = r1[7];
              r38 = r39[2];
              if (!(r40 === r38)) { block = 2173; continue; }
              r38 = r1[6];
              r38 = r38.p;
              r38 = r38[7];
              r38 = r38.current;
              r39[7] = r38;
              r38 = r1[7];
              r39 = r1[6];
              r1[9] = r12;
              r39 = r39.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[22];
              r39 = Reflect.apply(r40, r26, [r39]);
              r39 = r39.getLocalChatApi;
              r38 = r38[2];
              r38 = Reflect.apply(r39, r26, [r38]);
              r38 = r38.messages;
              r38 = r38.length;
              if (r38 === r27) { block = 2196; continue; }
            case 2169:
              handler = 4133;
              r1[9] = r27;
            case 2173:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              handler = -1;
              r39 = r1[2];
              r38 = {value: null, done: true};
              r38.value = r39;
              return r38;
            case 2196:
              handler = 4133;
              r38 = r1[7];
              r40 = r1[6];
              r39 = r40.p;
              r42 = r39[7];
              r41 = {};
              r47 = r38[7];
              r48 = r41;
              r43 = H.spread(r48, r47);
              H.own(r41, "chatId", r22);
              r42.current = r41;
              r40 = r40.p.p;
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[13];
              r40 = Reflect.apply(r41, r26, [r40]);
              r40 = r40.deleteAgentChat;
              r39 = r39[2];
              r39 = r39.id;
              r38 = r38[2];
              r39 = Reflect.apply(r40, r26, [r39, r38]);
              r1[11] = r9;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 2310:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              throw r0;
            case 2319:
              handler = 4133;
              if (r3 === r5) { block = 2915; continue; }
              r1[5] = r0;
              if (r3 === r4) { block = 2612; continue; }
              r38 = r1[7];
              r39 = r1[6];
              r38[4] = r0;
              r41 = r38[3];
              r40 = r38[4];
              r41.chatId = r40;
              r39 = r39.p.p;
              r41 = r39[0];
              r40 = r39[1];
              r40 = r40[20];
              r40 = Reflect.apply(r41, r26, [r40]);
              r40 = r40.getLocalChatSelection;
              r39 = r39[11];
              r39 = Reflect.apply(r40, r26, [r39]);
              r38[5] = r39;
              r38 = r38[5];
              r38 = r38.channelId;
              if (!r38) { block = 2432; continue; }
              r38 = r1[7];
              r38 = r38[5];
              r38 = r38.model;
              if (r38) { block = 2536; continue; }
            case 2432:
              handler = 4133;
              r39 = r1[7];
              r38 = r1[6];
              r38 = r38.p.p;
              r41 = r38[0];
              r40 = r38[1];
              r40 = r40[21];
              r40 = Reflect.apply(r41, r26, [r40]);
              r40 = r40.setWebSearchEnabled;
              r39 = r39[4];
              r42 = r38[0];
              r41 = r38[1];
              r41 = r41[21];
              r41 = Reflect.apply(r42, r26, [r41]);
              r41 = r41.isWebSearchEnabled;
              r38 = r38[11];
              r38 = Reflect.apply(r41, r26, [r38]);
              r39 = Reflect.apply(r40, r26, [r39, r38]);
              r1[11] = r10;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 2536:
              handler = 4133;
              r38 = r1[7];
              r39 = r1[6];
              r39 = r39.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[20];
              r39 = Reflect.apply(r40, r26, [r39]);
              r40 = r39.setLocalChatSelection;
              r39 = r38[5];
              r38 = r38[4];
              r39 = Reflect.apply(r40, r26, [r39, r38]);
              r1[11] = r11;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 2612:
              handler = 4133;
              r1[9] = r27;
              r38 = r1[7];
              r39 = r1[6];
              r39 = r39.p;
              r39 = r39[3];
              r39 = Reflect.apply(r39, r26, [r15]);
              r38 = r38[2];
              if (!r38) { block = 2778; continue; }
              r38 = r1[6];
              r38 = r38.p;
              r38 = r38[7];
              r38 = r38.current;
              r39 = r38 == r16;
              r40 = void 0;
              if (r39) { block = 2679; continue; }
              r40 = r38.chatId;
            case 2679:
              handler = 4133;
              r39 = r1[7];
              r38 = r39[2];
              if (!(r40 === r38)) { block = 2778; continue; }
              r38 = r1[6];
              r38 = r38.p;
              r38 = r38[7];
              r38 = r38.current;
              r39[7] = r38;
              r38 = r1[7];
              r39 = r1[6];
              r1[9] = r36;
              r39 = r39.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[22];
              r39 = Reflect.apply(r40, r26, [r39]);
              r39 = r39.getLocalChatApi;
              r38 = r38[2];
              r38 = Reflect.apply(r39, r26, [r38]);
              r38 = r38.messages;
              r38 = r38.length;
              if (r38 === r27) { block = 2801; continue; }
            case 2774:
              handler = 4133;
              r1[9] = r27;
            case 2778:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              handler = -1;
              r39 = r1[5];
              r38 = {value: null, done: true};
              r38.value = r39;
              return r38;
            case 2801:
              handler = 4133;
              r38 = r1[7];
              r40 = r1[6];
              r39 = r40.p;
              r42 = r39[7];
              r41 = {};
              r47 = r38[7];
              r48 = r41;
              r43 = H.spread(r48, r47);
              H.own(r41, "chatId", r22);
              r42.current = r41;
              r40 = r40.p.p;
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[13];
              r40 = Reflect.apply(r41, r26, [r40]);
              r40 = r40.deleteAgentChat;
              r39 = r39[2];
              r39 = r39.id;
              r38 = r38[2];
              r39 = Reflect.apply(r40, r26, [r39, r38]);
              r1[11] = r12;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 2915:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              throw r0;
            case 2924:
              handler = 4133;
              r38 = r1[6];
              r1[9] = r5;
              r40 = r38.p;
              r39 = r40[4];
              r39 = Reflect.apply(r39, r26, [r13]);
              r38 = r38.p.p;
              r39 = r38[0];
              r38 = r38[1];
              r38 = r38[19];
              r38 = Reflect.apply(r39, r26, [r38]);
              r39 = r38.showToast;
              r38 = {text: null, tone: "warn"};
              r40 = r40[0];
              r40 = Reflect.apply(r40, r26, [r21]);
              r38.text = r40;
              r38 = Reflect.apply(r39, r26, [r38]);
              r1[9] = r27;
              r38 = r1[7];
              r39 = r1[6];
              r39 = r39.p;
              r39 = r39[3];
              r39 = Reflect.apply(r39, r26, [r15]);
              r38 = r38[2];
              if (!r38) { block = 3165; continue; }
              r38 = r1[6];
              r38 = r38.p;
              r38 = r38[7];
              r38 = r38.current;
              r39 = r38 == r16;
              r40 = void 0;
              if (r39) { block = 3066; continue; }
              r40 = r38.chatId;
            case 3066:
              handler = 4133;
              r39 = r1[7];
              r38 = r39[2];
              if (!(r40 === r38)) { block = 3165; continue; }
              r38 = r1[6];
              r38 = r38.p;
              r38 = r38[7];
              r38 = r38.current;
              r39[7] = r38;
              r38 = r1[7];
              r39 = r1[6];
              r1[9] = r33;
              r39 = r39.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[22];
              r39 = Reflect.apply(r40, r26, [r39]);
              r39 = r39.getLocalChatApi;
              r38 = r38[2];
              r38 = Reflect.apply(r39, r26, [r38]);
              r38 = r38.messages;
              r38 = r38.length;
              if (r38 === r27) { block = 3184; continue; }
            case 3161:
              handler = 4133;
              r1[9] = r27;
            case 3165:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              handler = -1;
              r38 = {value: false, done: true};
              return r38;
            case 3184:
              handler = 4133;
              r38 = r1[7];
              r40 = r1[6];
              r39 = r40.p;
              r42 = r39[7];
              r41 = {};
              r47 = r38[7];
              r48 = r41;
              r43 = H.spread(r48, r47);
              H.own(r41, "chatId", r22);
              r42.current = r41;
              r40 = r40.p.p;
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[13];
              r40 = Reflect.apply(r41, r26, [r40]);
              r40 = r40.deleteAgentChat;
              r39 = r39[2];
              r39 = r39.id;
              r38 = r38[2];
              r39 = Reflect.apply(r40, r26, [r39, r38]);
              r1[11] = r14;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 3298:
              handler = 4133;
              r38 = r1[7];
              r39 = r1[6];
              r40 = r1[10];
              r37 = r40;
              r1[8] = r40;
              r1[9] = r27;
              r39 = r39.p;
              r39 = r39[3];
              r39 = Reflect.apply(r39, r26, [r15]);
              r38 = r38[2];
              if (!r38) { block = 4095; continue; }
              r38 = r1[6];
              r38 = r38.p;
              r38 = r38[7];
              r38 = r38.current;
              r39 = r38 == r16;
              r40 = void 0;
              if (r39) { block = 3376; continue; }
              r40 = r38.chatId;
            case 3376:
              handler = 4133;
              r39 = r1[7];
              r38 = r39[2];
              if (!(r40 === r38)) { block = 4095; continue; }
              r38 = r1[6];
              r38 = r38.p;
              r38 = r38[7];
              r38 = r38.current;
              r39[7] = r38;
              r38 = r1[7];
              r39 = r1[6];
              r1[9] = r17;
              r39 = r39.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[22];
              r39 = Reflect.apply(r40, r26, [r39]);
              r39 = r39.getLocalChatApi;
              r38 = r38[2];
              r38 = Reflect.apply(r39, r26, [r38]);
              r38 = r38.messages;
              r38 = r38.length;
              if (!(r38 === r27)) { block = 4091; continue; }
              r38 = r1[7];
              r40 = r1[6];
              r39 = r40.p;
              r42 = r39[7];
              r41 = {};
              r47 = r38[7];
              r48 = r41;
              r43 = H.spread(r48, r47);
              H.own(r41, "chatId", r22);
              r42.current = r41;
              r40 = r40.p.p;
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[13];
              r40 = Reflect.apply(r41, r26, [r40]);
              r40 = r40.deleteAgentChat;
              r39 = r39[2];
              r39 = r39.id;
              r38 = r38[2];
              r39 = Reflect.apply(r40, r26, [r39, r38]);
              r1[11] = r18;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 3591:
              handler = 4133;
              if (r3 === r5) { block = 4074; continue; }
              if (r3 === r4) { block = 4055; continue; }
              r1[6] = r20;
              r40 = H.scope(null);
              r1[7] = r40;
              r42 = r1[0];
              r40[0] = r42;
              r41 = r1[1];
              r40[1] = r41;
              r40[2] = r26;
              r40[3] = r26;
              r40[4] = r26;
              r40[5] = r26;
              r40[6] = r26;
              r40[7] = r26;
              r38 = r19[2];
              if (r38) { block = 3739; continue; }
              r38 = r20.p.p;
              r39 = r38[0];
              r38 = r38[1];
              r38 = r38[19];
              r38 = Reflect.apply(r39, r26, [r38]);
              r39 = r38.showToast;
              r38 = {text: null, tone: "warn"};
              r43 = r19[0];
              r43 = Reflect.apply(r43, r26, [r21]);
              r38.text = r43;
              r38 = Reflect.apply(r39, r26, [r38]);
              r2 = r36;
              r1[12] = r36;
              handler = -1;
              r38 = {value: false, done: true};
              return r38;
            case 3739:
              handler = 4133;
              r38 = r19[3];
              r38 = Reflect.apply(r38, r26, [r23]);
              r38 = r19[4];
              r38 = Reflect.apply(r38, r26, [r22]);
              r40[2] = r22;
              r1[9] = r4;
              r38 = r19[7];
              r38 = r38.current;
              r40[3] = r38;
              if (r38) { block = 3816; continue; }
              r39 = {chatId: "", text: null, drafts: null};
              r39.text = r42;
              r39.drafts = r41;
              r40[3] = r39;
              r40 = r19[7];
              r40.current = r39;
              r38 = r39;
            case 3816:
              handler = 4133;
              r38 = r38.chatId;
              if (r38) { block = 3903; continue; }
              r38 = r20.p.p;
              r39 = r38[0];
              r38 = r38[1];
              r38 = r38[13];
              r38 = Reflect.apply(r39, r26, [r38]);
              r40 = r38.addAgentChat;
              r38 = r19[2];
              r39 = r38.id;
              r38 = r19[0];
              r38 = Reflect.apply(r38, r26, [r24]);
              r39 = Reflect.apply(r40, r26, [r39, r38]);
              r1[11] = r36;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 3903:
              handler = 4133;
              r38 = r1[7];
              r39 = r1[6];
              r40 = r38[3];
              r40 = r40.chatId;
              r38[2] = r40;
              r40 = r39.p;
              r41 = r40[7];
              r40 = {};
              r47 = r38[3];
              r48 = r40;
              r42 = H.spread(r48, r47);
              r42 = r38[0];
              H.own(r40, "text", r42);
              r42 = r38[1];
              H.own(r40, "drafts", r42);
              r41.current = r40;
              r39 = r39.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[22];
              r39 = Reflect.apply(r40, r26, [r39]);
              r40 = r39.getLocalChatApi;
              r39 = r38[2];
              r41 = Reflect.apply(r40, r26, [r39]);
              r40 = r41.send;
              r39 = r38[0];
              r38 = r38[1];
              r39 = Reflect.apply(r40, r41, [r39, r38]);
              r1[11] = r25;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 4055:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 4074:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              throw r0;
            case 4083:
              handler = 4133;
              if (r3 === r5) { block = 4124; continue; }
              if (r3 === r4) { block = 4101; continue; }
            case 4091:
              handler = 4133;
              r1[9] = r27;
            case 4095:
              handler = 4133;
              r38 = r1[8];
              throw r38;
            case 4101:
              handler = 4133;
              r1[9] = r27;
              r2 = r36;
              r1[12] = r36;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 4124:
              handler = 4133;
              r2 = r36;
              r1[12] = r36;
              throw r0;
            case 4133:
              handler = -1;
              r38 = caught;
              r37 = r38;
              r1[10] = r38;
              r38 = r1[9];
              switch (r38) {
                case 0: block = 4245; break;
                case 1: block = 4236; break;
                case 2: block = 4227; break;
                case 3: block = 4218; break;
                case 4: block = 4209; break;
                case 5: block = 4200; break;
                case 6: block = 4191; break;
                case 7: block = 4182; break;
                case 8: block = 4173; break;
                case 9: block = 4164; break;
                default: block = 4257;
              }
              continue;
            case 4164:
              handler = -1;
              r1[11] = r28;
              block = 132; continue;
            case 4173:
              handler = -1;
              r1[11] = r29;
              block = 132; continue;
            case 4182:
              handler = -1;
              r1[11] = r30;
              block = 132; continue;
            case 4191:
              handler = -1;
              r1[11] = r31;
              block = 132; continue;
            case 4200:
              handler = -1;
              r1[11] = r32;
              block = 132; continue;
            case 4209:
              handler = -1;
              r1[11] = r33;
              block = 132; continue;
            case 4218:
              handler = -1;
              r1[11] = r34;
              block = 132; continue;
            case 4227:
              handler = -1;
              r1[11] = r4;
              block = 132; continue;
            case 4236:
              handler = -1;
              r1[11] = r5;
              block = 132; continue;
            case 4245:
              handler = -1;
              r2 = r36;
              r1[12] = r36;
              r38 = r37;
              throw r38;
            case 4257:
              handler = -1;
              r1[11] = r35;
              block = 132; continue;
            case 4266:
              handler = -1;
              if (r3 === r5) { block = 4298; continue; }
              if (r3 === r4) { block = 4286; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 4286:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 4298:
              handler = -1;
              throw r0;
            case 4300:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
              r48 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r48);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2958(void 0);
};
