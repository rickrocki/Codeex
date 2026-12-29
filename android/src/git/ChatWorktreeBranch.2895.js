// Metro 2895 · ChatWorktreeBranch
module.exports = function(H) {
  // F2896
  function make2896(env) {
    return H.capture(function module2895(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ChatWorktreeBranch = make18696(scope);
      exports.worktreeBranchOf = make18695(void 0);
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
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {row: null, text: null};
      const value11 = {flexDirection: "row", alignItems: "center", paddingHorizontal: 14, paddingVertical: 4};
      value10.row = value11;
      const value12 = {fontSize: 11, marginLeft: 6, flexShrink: 1};
      value10.text = value12;
      const value13 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[6] = value13;
      return void 0;
    }, env);
  }

  // F18695 · worktreeBranchOf
  function make18695(env) {
    return H.capture(function worktreeBranchOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r4 = arg2;
      if (!(r5)) {
        r0 = null;
        r2 = r4 == r0;
        r3 = void 0;
        if (!(r2)) {
          r6 = r4.created;
          r0 = r6 == r0;
          r3 = void 0;
          if (!(r0)) {
            r3 = r6.branch;
          }
        }
        r5 = r3;
      }
      if (!(r5)) {
        r0 = null;
        r2 = r4 == r0;
        r3 = void 0;
        if (!(r2)) {
          r6 = r4.creation;
          r0 = r6 == r0;
          r3 = void 0;
          if (!(r0)) {
            r3 = r6.branch;
          }
        }
        r5 = r3;
      }
      if (!(r5)) {
        r0 = null;
        r2 = r4 == r0;
        r3 = void 0;
        if (!(r2)) {
          r4 = r4.failure;
          r0 = r4 == r0;
          r3 = void 0;
          if (!(r0)) {
            r3 = r4.branch;
          }
        }
        r5 = r3;
      }
      r3 = null;
      if (r5) {
        r4 = r5.trim;
        r4 = Reflect.apply(r4, r5, []);
        r3 = null;
        if (r4) {
          r4 = r5.trim;
          r3 = Reflect.apply(r4, r5, []);
        }
      }
      return r3;
    }, env);
  }

  // F18696 · ChatWorktreeBranch
  function make18696(env) {
    return H.capture(function ChatWorktreeBranch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r8 = H.scope(null);
            r7 = arg1;
            r5 = r12[0];
            r4 = r12[1];
            r6 = r4[6];
            r1 = void 0;
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.c;
            r0 = 19;
            r6 = Reflect.apply(r6, r1, [r0]);
            r15 = r7.api;
            r13 = r7.sessionId;
            r8[0] = r13;
            r14 = r7.running;
            r7 = r4[7];
            r7 = Reflect.apply(r5, r1, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r1, []);
            r7 = r7.colors;
            r9 = r4[8];
            r9 = Reflect.apply(r5, r1, [r9]);
            r9 = r9.useT;
            r9 = Reflect.apply(r9, r1, []);
            r10 = r6[0];
            if (!(r10 === r15)) { block = 118; continue; }
            r10 = r6[1];
            block = 154; continue;
          case 118:
            r11 = r4[9];
            r11 = Reflect.apply(r5, r1, [r11]);
            r11 = r11.getSessionStore;
            r11 = Reflect.apply(r11, r1, [r15]);
            r0 = 0;
            r6[r0] = r15;
            r0 = 1;
            r6[r0] = r11;
            r10 = r11;
          case 154:
            r11 = r12[2];
            r17 = r11.useSyncExternalStore;
            r16 = r10.subscribe;
            r11 = r10.getSnapshot;
            r10 = r10.getSnapshot;
            r10 = Reflect.apply(r17, r1, [r16, r11, r10]);
            r11 = r10.items;
            r10 = r11.find;
            r8 = make29535(r8);
            r8 = Reflect.apply(r10, r11, [r8]);
            r2 = null;
            r3 = r8 == r2;
            r11 = void 0;
            if (r3) { block = 241; continue; }
            r8 = r8.worktree;
            r3 = r8 == r2;
            r11 = void 0;
            if (r3) { block = 241; continue; }
            r11 = r8.branch;
          case 241:
            r8 = r6[2];
            if (!(r8 === r15)) { block = 271; continue; }
            r8 = r6[3];
            if (!(r8 === r14)) { block = 271; continue; }
            r8 = r6[4];
            if (!(r8 === r13)) { block = 271; continue; }
            r10 = r6[5];
            block = 324; continue;
          case 271:
            r8 = {api: null, sessionId: null, enabled: true, running: null};
            r8.api = r15;
            r8.sessionId = r13;
            r8.running = r14;
            r0 = 2;
            r6[r0] = r15;
            r0 = 3;
            r6[r0] = r14;
            r0 = 4;
            r6[r0] = r13;
            r0 = 5;
            r6[r0] = r8;
            r10 = r8;
          case 324:
            r8 = r4[10];
            r8 = Reflect.apply(r5, r1, [r8]);
            r8 = r8.useChatWorktree;
            r8 = Reflect.apply(r8, r1, [r10]);
            r10 = r8.state;
            if (r11) { block = 385; continue; }
            r3 = r10 == r2;
            r8 = void 0;
            if (r3) { block = 382; continue; }
            r13 = r10.created;
            r3 = r13 == r2;
            r8 = void 0;
            if (r3) { block = 382; continue; }
            r8 = r13.branch;
          case 382:
            r11 = r8;
          case 385:
            if (r11) { block = 421; continue; }
            r3 = r10 == r2;
            r8 = void 0;
            if (r3) { block = 418; continue; }
            r13 = r10.creation;
            r3 = r13 == r2;
            r8 = void 0;
            if (r3) { block = 418; continue; }
            r8 = r13.branch;
          case 418:
            r11 = r8;
          case 421:
            if (r11) { block = 457; continue; }
            r3 = r10 == r2;
            r8 = void 0;
            if (r3) { block = 454; continue; }
            r10 = r10.failure;
            r3 = r10 == r2;
            r8 = void 0;
            if (r3) { block = 454; continue; }
            r8 = r10.branch;
          case 454:
            r11 = r8;
          case 457:
            r10 = null;
            if (!r11) { block = 485; continue; }
            r8 = r11.trim;
            r8 = Reflect.apply(r8, r11, []);
            r10 = null;
            if (!r8) { block = 485; continue; }
            r8 = r11.trim;
            r10 = Reflect.apply(r8, r11, []);
          case 485:
            if (r10) { block = 490; continue; }
            return r2;
          case 490:
            r8 = r6[6];
            if (!(r8 === r9)) { block = 504; continue; }
            r13 = r6[7];
            block = 530; continue;
          case 504:
            r8 = "git.worktree.title";
            r8 = Reflect.apply(r9, r1, [r8]);
            r0 = 6;
            r6[r0] = r9;
            r0 = 7;
            r6[r0] = r8;
            r13 = r8;
          case 530:
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r11 = r8.concat;
            r9 = "：";
            r8 = "";
            r9 = Reflect.apply(r11, r8, [r13, r9, r10]);
            r11 = r6[8];
            r8 = r7.textSecondary;
            if (!(r11 === r8)) { block = 579; continue; }
            r8 = r6[9];
            block = 646; continue;
          case 579:
            r11 = r12[5];
            r11 = r11.jsx;
            r4 = r4[11];
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.IconBranchOutline16;
            r4 = {color: null};
            r13 = r7.textSecondary;
            r4.color = r13;
            r4 = Reflect.apply(r11, r1, [r5, r4]);
            r5 = r7.textSecondary;
            r0 = 8;
            r6[r0] = r5;
            r0 = 9;
            r6[r0] = r4;
            r8 = r4;
          case 646:
            r5 = r6[10];
            r4 = r7.textSecondary;
            if (!(r5 === r4)) { block = 665; continue; }
            r5 = r6[11];
            block = 723; continue;
          case 665:
            r4 = r12[6];
            r11 = r4.text;
            r4 = [];
            r4[0] = r11;
            r11 = {color: null};
            r13 = r7.textSecondary;
            r11.color = r13;
            r4[1] = r11;
            r7 = r7.textSecondary;
            r0 = 10;
            r6[r0] = r7;
            r0 = 11;
            r6[r0] = r4;
            r5 = r4;
          case 723:
            r4 = r6[12];
            if (!(r4 === r10)) { block = 745; continue; }
            r4 = r6[13];
            if (!(r4 === r5)) { block = 745; continue; }
            r7 = r6[14];
            block = 811; continue;
          case 745:
            r4 = r12[5];
            r13 = r4.jsx;
            r4 = r12[4];
            r11 = r4.default;
            r4 = {style: null, numberOfLines: 1, children: null};
            r4.style = r5;
            r4.children = r10;
            r4 = Reflect.apply(r13, r1, [r11, r4]);
            r0 = 12;
            r6[r0] = r10;
            r0 = 13;
            r6[r0] = r5;
            r0 = 14;
            r6[r0] = r4;
            r7 = r4;
          case 811:
            r4 = r6[15];
            if (!(r4 === r9)) { block = 841; continue; }
            r4 = r6[16];
            if (!(r4 === r8)) { block = 841; continue; }
            r4 = r6[17];
            if (!(r4 === r7)) { block = 841; continue; }
            r4 = r6[18];
            block = 939; continue;
          case 841:
            r5 = r12[5];
            r11 = r5.jsxs;
            r5 = r12[3];
            r10 = r5.View;
            r5 = {style: null, accessibilityLabel: null, children: null};
            r12 = r12[6];
            r12 = r12.row;
            r5.style = r12;
            r5.accessibilityLabel = r9;
            r12 = [];
            r12[0] = r8;
            r12[1] = r7;
            r5.children = r12;
            r5 = Reflect.apply(r11, r1, [r10, r5]);
            r0 = 15;
            r6[r0] = r9;
            r0 = 16;
            r6[r0] = r8;
            r0 = 17;
            r6[r0] = r7;
            r0 = 18;
            r6[r0] = r5;
            r4 = r5;
          case 939:
            return r4;
        }
      }
    }, env);
  }

  // F29535
  function make29535(env) {
    return H.capture(function fn29535(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = env[0];
      return get_sessionId === value;
    }, env);
  }

  return make2896(void 0);
};
