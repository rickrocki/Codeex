// Metro 2201 · TelegramSignInModal
module.exports = function(H) {
  // F2202
  function make2202(env) {
    return H.capture(function module2201(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15554(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      Reflect.apply(get_default2, imported3, [imported4]);
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      scope[3] = imported5;
      const value8 = dependencies[0];
      const imported6 = metroRequire(value8);
      const get_default3 = imported6.default;
      const value9 = dependencies[4];
      const imported7 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value10;
      const value11 = dependencies[0];
      const imported8 = metroRequire(value11);
      const get_default4 = imported8.default;
      const value12 = dependencies[5];
      const imported9 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[5] = value13;
      const value14 = dependencies[6];
      const imported10 = metroRequire(value14);
      scope[6] = imported10;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value15 = {backdrop: null, sheet: null, title: null};
      const value16 = {flex: 1, backgroundColor: null, justifyContent: "center", padding: 20};
      const value17 = dependencies[12];
      const imported11 = metroRequire(value17);
      const get_overlay = imported11.overlay;
      const get_dimMedium = get_overlay.dimMedium;
      value16.backgroundColor = get_dimMedium;
      value15.backdrop = value16;
      const value18 = {borderRadius: 16, borderWidth: null, padding: 20, gap: 10};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value18.borderWidth = get_hairlineWidth;
      value15.sheet = value18;
      const value19 = {fontSize: 18, fontWeight: "600"};
      value15.title = value19;
      const value20 = Reflect.apply(get_create, get_StyleSheet, [value15]);
      scope[7] = value20;
      return void 0;
    }, env);
  }

  // F15554 · TelegramSignInModal
  function make15554(env) {
    return H.capture(function TelegramSignInModal(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r8 = arg1;
            r9 = r3[0];
            r6 = r3[1];
            r4 = r6[7];
            r1 = void 0;
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.c;
            r0 = 30;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r8.visible;
            r7 = r8.onClose;
            r2[0] = r7;
            r8 = r8.onSignedIn;
            r2[1] = r8;
            r10 = r6[8];
            r10 = Reflect.apply(r9, r1, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r1, []);
            r11 = r10.colors;
            r6 = r6[9];
            r6 = Reflect.apply(r9, r1, [r6]);
            r6 = r6.useT;
            r9 = Reflect.apply(r6, r1, []);
            r6 = r4[0];
            if (!(r6 === r7)) { block = 129; continue; }
            r6 = r4[1];
            if (!(r6 === r8)) { block = 129; continue; }
            r12 = r4[2];
            block = 187; continue;
          case 129:
            r13 = H.scope(r2);
            r6 = make33545(r13);
            r10 = r3[2];
            r14 = r10.default;
            r10 = make33546(r13);
            r10 = Reflect.apply(r14, r1, [r10]);
            r13[0] = r10;
            r0 = 0;
            r4[r0] = r7;
            r0 = 1;
            r4[r0] = r8;
            r0 = 2;
            r4[r0] = r6;
            r12 = r6;
          case 187:
            r2[2] = r12;
            r10 = r4[3];
            r6 = r11.border;
            if (!(r10 === r6)) { block = 223; continue; }
            r10 = r4[4];
            r6 = r11.cardBg;
            if (!(r10 === r6)) { block = 223; continue; }
            r10 = r4[5];
            block = 303; continue;
          case 223:
            r6 = r3[7];
            r13 = r6.sheet;
            r6 = [];
            r6[0] = r13;
            r13 = {backgroundColor: null, borderColor: null};
            r14 = r11.cardBg;
            r13.backgroundColor = r14;
            r14 = r11.border;
            r13.borderColor = r14;
            r6[1] = r13;
            r13 = r11.border;
            r0 = 3;
            r4[r0] = r13;
            r13 = r11.cardBg;
            r0 = 4;
            r4[r0] = r13;
            r0 = 5;
            r4[r0] = r6;
            r10 = r6;
          case 303:
            r13 = r4[6];
            r6 = r11.text;
            if (!(r13 === r6)) { block = 322; continue; }
            r13 = r4[7];
            block = 380; continue;
          case 322:
            r6 = r3[7];
            r14 = r6.title;
            r6 = [];
            r6[0] = r14;
            r14 = {color: null};
            r15 = r11.text;
            r14.color = r15;
            r6[1] = r14;
            r11 = r11.text;
            r0 = 6;
            r4[r0] = r11;
            r0 = 7;
            r4[r0] = r6;
            r13 = r6;
          case 380:
            r6 = r4[8];
            if (!(r6 === r9)) { block = 394; continue; }
            r11 = r4[9];
            block = 420; continue;
          case 394:
            r6 = "account.tgSignIn";
            r6 = Reflect.apply(r9, r1, [r6]);
            r0 = 8;
            r4[r0] = r9;
            r0 = 9;
            r4[r0] = r6;
            r11 = r6;
          case 420:
            r6 = r4[10];
            if (!(r6 === r13)) { block = 442; continue; }
            r6 = r4[11];
            if (!(r6 === r11)) { block = 442; continue; }
            r9 = r4[12];
            block = 504; continue;
          case 442:
            r6 = r3[6];
            r15 = r6.jsx;
            r6 = r3[4];
            r14 = r6.default;
            r6 = {style: null, children: null};
            r6.style = r13;
            r6.children = r11;
            r6 = Reflect.apply(r15, r1, [r14, r6]);
            r0 = 10;
            r4[r0] = r13;
            r0 = 11;
            r4[r0] = r11;
            r0 = 12;
            r4[r0] = r6;
            r9 = r6;
          case 504:
            r6 = r4[13];
            if (!(r6 === r12)) { block = 518; continue; }
            r11 = r4[14];
            block = 540; continue;
          case 518:
            r6 = make26064(r2);
            r0 = 13;
            r4[r0] = r12;
            r0 = 14;
            r4[r0] = r6;
            r11 = r6;
          case 540:
            r6 = r4[15];
            if (!(r6 === r7)) { block = 562; continue; }
            r6 = r4[16];
            if (!(r6 === r8)) { block = 562; continue; }
            r6 = r4[17];
            block = 591; continue;
          case 562:
            r2 = make26065(r2);
            r0 = 15;
            r4[r0] = r7;
            r0 = 16;
            r4[r0] = r8;
            r0 = 17;
            r4[r0] = r2;
            r6 = r2;
          case 591:
            r2 = r4[18];
            if (!(r2 === r7)) { block = 621; continue; }
            r2 = r4[19];
            if (!(r2 === r11)) { block = 621; continue; }
            r2 = r4[20];
            if (!(r2 === r6)) { block = 621; continue; }
            r8 = r4[21];
            block = 698; continue;
          case 621:
            r2 = r3[6];
            r13 = r2.jsx;
            r2 = r3[5];
            r12 = r2.default;
            r2 = {onLinked: null, onConnected: null, onBack: null};
            r2.onLinked = r11;
            r2.onConnected = r6;
            r2.onBack = r7;
            r2 = Reflect.apply(r13, r1, [r12, r2]);
            r0 = 18;
            r4[r0] = r7;
            r0 = 19;
            r4[r0] = r11;
            r0 = 20;
            r4[r0] = r6;
            r0 = 21;
            r4[r0] = r2;
            r8 = r2;
          case 698:
            r2 = r4[22];
            if (!(r2 === r10)) { block = 728; continue; }
            r2 = r4[23];
            if (!(r2 === r9)) { block = 728; continue; }
            r2 = r4[24];
            if (!(r2 === r8)) { block = 728; continue; }
            r6 = r4[25];
            block = 849; continue;
          case 728:
            r14 = r3[6];
            r12 = r14.jsx;
            r13 = r3[3];
            r11 = r13.View;
            r2 = {style: null, children: null};
            r15 = r3[7];
            r15 = r15.backdrop;
            r2.style = r15;
            r15 = r14.jsxs;
            r14 = r13.View;
            r13 = {style: null, children: null};
            r13.style = r10;
            r16 = [];
            r16[0] = r9;
            r16[1] = r8;
            r13.children = r16;
            r13 = Reflect.apply(r15, r1, [r14, r13]);
            r2.children = r13;
            r2 = Reflect.apply(r12, r1, [r11, r2]);
            r0 = 22;
            r4[r0] = r10;
            r0 = 23;
            r4[r0] = r9;
            r0 = 24;
            r4[r0] = r8;
            r0 = 25;
            r4[r0] = r2;
            r6 = r2;
          case 849:
            r2 = r4[26];
            if (!(r2 === r7)) { block = 879; continue; }
            r2 = r4[27];
            if (!(r2 === r6)) { block = 879; continue; }
            r2 = r4[28];
            if (!(r2 === r5)) { block = 879; continue; }
            r2 = r4[29];
            block = 957; continue;
          case 879:
            r8 = r3[6];
            r9 = r8.jsx;
            r3 = r3[3];
            r8 = r3.Modal;
            r3 = {visible: null, transparent: true, animationType: "fade", onRequestClose: null, children: null};
            r3.visible = r5;
            r3.onRequestClose = r7;
            r3.children = r6;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 26;
            r4[r0] = r7;
            r0 = 27;
            r4[r0] = r6;
            r0 = 28;
            r4[r0] = r5;
            r0 = 29;
            r4[r0] = r3;
            r2 = r3;
          case 957:
            return r2;
        }
      }
    }, env);
  }

  // F26064 · t6
  function make26064(env) {
    return H.capture(function t6(arg1) {
      const value = env[2];
      value(arg1);
      return void 0;
    }, env);
  }

  // F26065 · t7
  function make26065(env) {
    return H.capture(function t7() {
      const value = env[1];
      value(false);
      const value2 = env[0];
      value2();
      return void 0;
    }, env);
  }

  // F33545 · handleLinked
  function make33545(env) {
    return H.capture(function handleLinked(arg1) {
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

  // F33546
  function make33546(env) {
    return H.capture(function fn33546(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make37278(scope));
    }, env);
  }

  // F37278 · ?anon_0_
  function make37278(env) {
    return H.capture(function fn37278(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 363; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 326; continue; }
              handler = 315;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 190; continue; }
              r5 = 1;
              if (r3 === r5) { block = 181; continue; }
              if (r3 === r4) { block = 162; continue; }
              r8 = r1[1];
              r5 = r1[2];
              r8[0] = r0;
              r7 = r5.p.p;
              r10 = r7[0];
              r7 = r7[1];
              r9 = r7[11];
              r7 = void 0;
              r9 = Reflect.apply(r10, r7, [r9]);
              r9 = r9.applyEntitlement;
              r8 = r8[0];
              r8 = Reflect.apply(r9, r7, [r8]);
              r5 = r5.p;
              r9 = r5[1];
              r8 = true;
              r8 = Reflect.apply(r9, r7, [r8]);
              r5 = r5[0];
              r5 = Reflect.apply(r5, r7, []);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 162:
              handler = 315;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 181:
              handler = 315;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 190:
              handler = 315;
              r5 = 1;
              if (r3 === r5) { block = 306; continue; }
              if (r3 === r4) { block = 287; continue; }
              r7 = env.p;
              r1[2] = r7;
              r10 = H.scope(null);
              r1[1] = r10;
              r9 = r1[0];
              r8 = void 0;
              r10[0] = r8;
              r7 = r7.p.p;
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[10];
              r7 = Reflect.apply(r10, r8, [r7]);
              r7 = r7.acceptUsdtPayment;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 287:
              handler = 315;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 306:
              handler = 315;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 315:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 326:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 361; continue; }
              if (r3 === r4) { block = 349; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 349:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 361:
              handler = -1;
              throw r0;
            case 363:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2202(void 0);
};
