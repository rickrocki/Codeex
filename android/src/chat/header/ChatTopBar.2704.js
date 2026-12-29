// Metro 2704 · ChatTopBar
module.exports = function(H) {
  // F2705
  function make2705(env) {
    return H.capture(function module2704(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_ChatTopBar = make17988(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ChatTopBar = fn_ChatTopBar;
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[2];
      const imported4 = metroRequire(value5);
      const value6 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[2] = value6;
      const value7 = dependencies[0];
      const imported5 = metroRequire(value7);
      const get_default3 = imported5.default;
      const value8 = dependencies[3];
      const imported6 = metroRequire(value8);
      const value9 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[3] = value9;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      scope[4] = imported7;
      exports.default = fn_ChatTopBar;
      return void 0;
    }, env);
  }

  // F17988 · ChatTopBar
  function make17988(env) {
    return H.capture(function ChatTopBar(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r8 = arg1;
            r10 = r4[0];
            r7 = r4[1];
            r3 = r7[5];
            r1 = void 0;
            r3 = Reflect.apply(r10, r1, [r3]);
            r3 = r3.c;
            r0 = 15;
            r5 = Reflect.apply(r3, r1, [r0]);
            r6 = r8.center || r8.title;
            r9 = r8.headerLeft;
            r14 = r8.subagentChat;
            r16 = r8.onBackHome;
            r15 = r8.sidebarOpen;
            r3 = r8.transparent;
            r12 = r8.menu;
            r8 = r7[6];
            r8 = Reflect.apply(r10, r1, [r8]);
            r8 = r8.useDuoPosture;
            r8 = Reflect.apply(r8, r1, []);
            r11 = r8.active;
            if (!r11) { block = 121; continue; }
            r13 = r8.railEdge;
            r8 = "leading";
            r11 = r13 !== r8;
          case 121:
            r8 = r5[0];
            if (!(r8 === r16)) { block = 151; continue; }
            r8 = r5[1];
            if (!(r8 === r15)) { block = 151; continue; }
            r8 = r5[2];
            if (!(r8 === r14)) { block = 151; continue; }
            r8 = r5[3];
            block = 203; continue;
          case 151:
            r13 = {subagentChat: null, onBackHome: null, sidebarOpen: null};
            r13.subagentChat = r14;
            r13.onBackHome = r16;
            r13.sidebarOpen = r15;
            r0 = 0;
            r5[r0] = r16;
            r0 = 1;
            r5[r0] = r15;
            r0 = 2;
            r5[r0] = r14;
            r0 = 3;
            r5[r0] = r13;
            r8 = r13;
          case 203:
            r7 = r7[7];
            r7 = Reflect.apply(r10, r1, [r7]);
            r7 = r7.useChatHeaderLeftAction;
            r7 = Reflect.apply(r7, r1, [r8]);
            r8 = void 0;
            if (!r11) { block = 231; continue; }
            r8 = r7;
          case 231:
            r7 = r5[4];
            if (!(r7 === r12)) { block = 253; continue; }
            r7 = r5[5];
            if (!(r7 === r8)) { block = 253; continue; }
            r10 = r5[6];
            block = 324; continue;
          case 253:
            r7 = r4[4];
            r15 = r7.jsx;
            r7 = r4[3];
            r14 = r7.default;
            r13 = {};
            r19 = r13;
            r18 = r12;
            r7 = H.spread(r19, r18);
            H.own(r13, "leadingAction", r8);
            r7 = "menu";
            r7 = Reflect.apply(r15, r1, [r14, r13, r7]);
            r0 = 4;
            r5[r0] = r12;
            r0 = 5;
            r5[r0] = r8;
            r0 = 6;
            r5[r0] = r7;
            r10 = r7;
          case 324:
            if (!r11) { block = 330; continue; }
            r9 = r10;
          case 330:
            r8 = void 0;
            if (!r3) { block = 339; continue; }
            r8 = "transparent";
          case 339:
            r3 = r5[7];
            if (!(r3 === r11)) { block = 361; continue; }
            r3 = r5[8];
            if (!(r3 === r10)) { block = 361; continue; }
            r7 = r5[9];
            block = 402; continue;
          case 361:
            if (r11) { block = 374; continue; }
            r3 = [];
            if (arg1.onBackHome && !arg1.subagentChat) {
              r3.push(H.pilot.codeexBoardButton(arg1.onBackHome));
            }
            r3.push(r10);
            block = 378; continue;
          case 374:
            r3 = [];
          case 378:
            r0 = 7;
            r5[r0] = r11;
            r0 = 8;
            r5[r0] = r10;
            r0 = 9;
            r5[r0] = r3;
            r7 = r3;
          case 402:
            r3 = r5[10];
            if (!(r3 === r9)) { block = 440; continue; }
            r3 = r5[11];
            if (!(r3 === r8)) { block = 440; continue; }
            r3 = r5[12];
            if (!(r3 === r7)) { block = 440; continue; }
            r3 = r5[13];
            if (!(r3 === r6)) { block = 440; continue; }
            r3 = r5[14];
            block = 528; continue;
          case 440:
            r10 = r4[4];
            r11 = r10.jsx;
            r4 = r4[2];
            r10 = r4.default;
            r4 = {title: null, left: null, background: null, actions: null};
            r4.title = arg1.title;
            r4.center = arg1.center;
            r4.left = r9;
            r4.background = r8;
            r4.actions = r7;
            r4 = Reflect.apply(r11, r1, [r10, r4]);
            r0 = 10;
            r5[r0] = r9;
            r0 = 11;
            r5[r0] = r8;
            r0 = 12;
            r5[r0] = r7;
            r0 = 13;
            r5[r0] = r6;
            r0 = 14;
            r5[r0] = r4;
            r3 = r4;
          case 528:
            return r3;
        }
      }
    }, env);
  }

  return make2705(void 0);
};
