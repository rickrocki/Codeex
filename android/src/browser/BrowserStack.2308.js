// Metro 2308 · BrowserStack
module.exports = function(H) {
  // F2309
  function make2309(env) {
    return H.capture(function module2308(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_liveTabs = make16195(scope);
      scope[6] = fn_liveTabs;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MAX_LIVE_TABS = void 0;
      exports.default = make16196(scope);
      exports.liveTabs = fn_liveTabs;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[0];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[3];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported6 = metroRequire(value8);
      scope[4] = imported6;
      exports.MAX_LIVE_TABS = 3;
      scope[5] = 3;
      return void 0;
    }, env);
  }

  // F16195 · liveTabs
  function make16195(env) {
    return H.capture(function liveTabs(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r0 = H.scope(null);
              r2 = arg1;
              r1 = arg2;
              r0[0] = r1;
              r1 = void 0;
              r8 = void 0;
              r4 = r2.find;
              r3 = make26629(r0);
              r6 = Reflect.apply(r4, r2, [r3]);
              r7 = null;
              if (!(r6 == r7)) { block = 46; continue; }
              r6 = null;
            case 46:
              handler = -1;
              if (r6 === r7) { block = 60; continue; }
              r5 = [];
              r5[0] = r6;
              block = 64; continue;
            case 60:
              handler = -1;
              r5 = [];
            case 64:
              handler = -1;
              r10 = [];
              r13 = 0;
              r15 = r10;
              r14 = r2;
              r3 = H.append(r15, r14, r13);
              r4 = r10.sort;
              r3 = make26630(r1);
              r10 = Reflect.apply(r4, r10, [r3]);
              r3 = r10;
              r4 = H.begin(r3);
            case 101:
              handler = -1;
              r10 = r3;
              step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
              r11 = r4;
              if (r11 === r1) { block = 189; continue; }
              handler = 182;
              r8 = r10;
              r11 = r5.length;
              r10 = r9[5];
              if (r11 >= r10) { block = 174; continue; }
              r10 = r8;
              r11 = r10.id;
              r12 = r6 == r7;
              r10 = void 0;
              if (r12) { block = 153; continue; }
              r10 = r6.id;
            case 153:
              handler = 182;
              if (r11 === r10) { block = 172; continue; }
              r11 = r5.push;
              r10 = r8;
              r10 = Reflect.apply(r11, r5, [r10]);
              block = 101; continue;
            case 172:
              handler = 182;
              block = 101; continue;
            case 174:
              handler = -1;
              r3 = r4;
              H.close(r3, false);
              block = 189; continue;
            case 182:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 189:
              handler = -1;
              r3 = globalThis;
              r4 = H.globalValue("Set");
              r3 = r5.map;
              r1 = make26631(r1);
              r15 = Reflect.apply(r3, r5, [r1]);
              r3 = void 0;
              r16 = r3;
              r1 = Reflect.construct(r4, [r15]);
              r1 = H.isObject(r1) ? r1 : r3;
              r0[1] = r1;
              r1 = r2.filter;
              r0 = make26632(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F16196 · BrowserStack
  function make16196(env) {
    return H.capture(function BrowserStack(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r14 = H.scope(env);
            r2 = arg1;
            r19 = r3[0];
            r15 = r3[1];
            r4 = r15[5];
            r1 = void 0;
            r4 = Reflect.apply(r19, r1, [r4]);
            r4 = r4.c;
            r0 = 21;
            r4 = Reflect.apply(r4, r1, [r0]);
            r6 = r2.tabs;
            r13 = r2.activeId;
            r14[0] = r13;
            r5 = r2.visible;
            r14[1] = r5;
            r12 = r2.command;
            r14[2] = r12;
            r10 = r2.onNavState;
            r14[3] = r10;
            r11 = r2.onContextMenu;
            r14[4] = r11;
            r7 = r2.onTextSelection;
            r14[5] = r7;
            r8 = r2.onTabSwipe;
            r14[6] = r8;
            r9 = r2.onScrollY;
            r14[7] = r9;
            r2 = r4[0];
            if (!(r2 === r13)) { block = 207; continue; }
            r2 = r4[1];
            if (!(r2 === r12)) { block = 207; continue; }
            r2 = r4[2];
            if (!(r2 === r11)) { block = 207; continue; }
            r2 = r4[3];
            if (!(r2 === r10)) { block = 207; continue; }
            r2 = r4[4];
            if (!(r2 === r9)) { block = 207; continue; }
            r2 = r4[5];
            if (!(r2 === r8)) { block = 207; continue; }
            r2 = r4[6];
            if (!(r2 === r7)) { block = 207; continue; }
            r2 = r4[7];
            if (!(r2 === r6)) { block = 207; continue; }
            r2 = r4[8];
            if (!(r2 === r5)) { block = 207; continue; }
            r2 = r4[9];
            block = 566; continue;
          case 207:
            r16 = r3[6];
            r18 = Reflect.apply(r16, r1, [r6, r13]);
            r17 = null;
            if (r5) { block = 242; continue; }
            r16 = r15[6];
            r16 = Reflect.apply(r19, r1, [r16]);
            r16 = r16.styles;
            r17 = r16.pageStackHidden;
          case 242:
            r16 = r4[10];
            if (!(r16 === r17)) { block = 256; continue; }
            r16 = r4[11];
            block = 305; continue;
          case 256:
            r15 = r15[6];
            r15 = Reflect.apply(r19, r1, [r15]);
            r15 = r15.styles;
            r19 = r15.pageStack;
            r15 = [];
            r15[0] = r19;
            r15[1] = r17;
            r0 = 10;
            r4[r0] = r17;
            r0 = 11;
            r4[r0] = r15;
            r16 = r15;
          case 305:
            r15 = r4[12];
            if (!(r15 === r13)) { block = 375; continue; }
            r15 = r4[13];
            if (!(r15 === r12)) { block = 375; continue; }
            r15 = r4[14];
            if (!(r15 === r11)) { block = 375; continue; }
            r15 = r4[15];
            if (!(r15 === r10)) { block = 375; continue; }
            r15 = r4[16];
            if (!(r15 === r9)) { block = 375; continue; }
            r15 = r4[17];
            if (!(r15 === r8)) { block = 375; continue; }
            r15 = r4[18];
            if (!(r15 === r7)) { block = 375; continue; }
            r15 = r4[19];
            if (!(r15 === r5)) { block = 375; continue; }
            r17 = r4[20];
            block = 446; continue;
          case 375:
            r14 = make26633(r14);
            r0 = 12;
            r4[r0] = r13;
            r0 = 13;
            r4[r0] = r12;
            r0 = 14;
            r4[r0] = r11;
            r0 = 15;
            r4[r0] = r10;
            r0 = 16;
            r4[r0] = r9;
            r0 = 17;
            r4[r0] = r8;
            r0 = 18;
            r4[r0] = r7;
            r0 = 19;
            r4[r0] = r5;
            r0 = 20;
            r4[r0] = r14;
            r17 = r14;
          case 446:
            r14 = r3[4];
            r15 = r14.jsx;
            r3 = r3[2];
            r14 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r16;
            r16 = r18.map;
            r16 = Reflect.apply(r16, r18, [r17]);
            r3.children = r16;
            r3 = Reflect.apply(r15, r1, [r14, r3]);
            r0 = 0;
            r4[r0] = r13;
            r0 = 1;
            r4[r0] = r12;
            r0 = 2;
            r4[r0] = r11;
            r0 = 3;
            r4[r0] = r10;
            r0 = 4;
            r4[r0] = r9;
            r0 = 5;
            r4[r0] = r8;
            r0 = 6;
            r4[r0] = r7;
            r0 = 7;
            r4[r0] = r6;
            r0 = 8;
            r4[r0] = r5;
            r0 = 9;
            r4[r0] = r3;
            r2 = r3;
          case 566:
            return r2;
        }
      }
    }, env);
  }

  // F26629
  function make26629(env) {
    return H.capture(function fn26629(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F26630
  function make26630(env) {
    return H.capture(function fn26630(arg1, arg2) {
      const get_lastActiveAt = arg2.lastActiveAt;
      const get_lastActiveAt2 = arg1.lastActiveAt;
      return get_lastActiveAt - get_lastActiveAt2;
    }, env);
  }

  // F26631
  function make26631(env) {
    return H.capture(function fn26631(arg1) {
      return arg1.id;
    }, env);
  }

  // F26632
  function make26632(env) {
    return H.capture(function fn26632(arg1) {
      const value = env[1];
      const get_has = value.has;
      const get_id = arg1.id;
      return Reflect.apply(get_has, value, [get_id]);
    }, env);
  }

  // F26633 · t4
  function make26633(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = env;
      r5 = H.scope(env);
      r1 = arg1;
      r5[0] = r1;
      r7 = r6[1];
      if (r7) {
        r3 = r1.id;
        r2 = r6[0];
        r7 = r3 === r2;
      }
      r2 = env.p;
      r3 = r2[4];
      r4 = r3.jsx;
      r2 = r2[3];
      r3 = r2.default;
      r2 = {tab: null, active: null, command: null, onNavState: null, onContextMenu: null, onTextSelection: null, onTabSwipe: null, onScrollY: null};
      r2.tab = r1;
      r2.active = r7;
      r8 = null;
      if (r7) {
        r8 = r6[2];
      }
      r2.command = r8;
      r5 = make33823(r5);
      r2.onNavState = r5;
      r0 = void 0;
      r5 = void 0;
      if (r7) {
        r5 = r6[4];
      }
      r2.onContextMenu = r5;
      r5 = void 0;
      if (r7) {
        r5 = r6[5];
      }
      r2.onTextSelection = r5;
      r5 = void 0;
      if (r7) {
        r5 = r6[6];
      }
      r2.onTabSwipe = r5;
      r5 = void 0;
      if (r7) {
        r5 = r6[7];
      }
      r2.onScrollY = r5;
      r1 = r1.id;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F33823 · onNavState
  function make33823(env) {
    return H.capture(function onNavState(arg1) {
      const get_p = env.p;
      const value = get_p[3];
      const value2 = env[0];
      const get_id = value2.id;
      return value(get_id, arg1);
    }, env);
  }

  return make2309(void 0);
};
