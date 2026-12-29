// Metro 2242 · SettingsFooter
module.exports = function(H) {
  // F2243
  function make2243(env) {
    return H.capture(function module2242(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[11] = make15786(scope);
      scope[12] = make15787(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.COPYRIGHT_TEXT = void 0;
      exports.ICP_LICENSE = void 0;
      exports.SettingsFooter = make15785(scope);
      exports.TELEGRAM_GROUP_URL = void 0;
      exports.TELEGRAM_LABEL = void 0;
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
      const value11 = dependencies[5];
      const imported8 = metroRequire(value11);
      scope[5] = imported8;
      exports.COPYRIGHT_TEXT = "";
      scope[6] = "";
      exports.ICP_LICENSE = "";
      scope[7] = "";
      scope[8] = "https://beian.miit.gov.cn/";
      exports.TELEGRAM_GROUP_URL = "https://t.me/AI_HUB_APP";
      scope[9] = "https://t.me/AI_HUB_APP";
      exports.TELEGRAM_LABEL = "Telegram";
      scope[10] = "Telegram";
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value12 = {footer: null, group: null, groupLabel: null, pressed: null, copyright: null, icp: null};
      const value13 = {width: "100%", alignItems: "center", paddingTop: 8, paddingBottom: 8, paddingHorizontal: 4};
      value12.footer = value13;
      const value14 = {flexDirection: "row", alignItems: "center", gap: 7, paddingHorizontal: 18, paddingVertical: 9, borderRadius: 999, borderCurve: "continuous"};
      value12.group = value14;
      const value15 = {fontSize: 14, fontWeight: "600"};
      value12.groupLabel = value15;
      const value16 = {opacity: 0.8};
      value12.pressed = value16;
      const value17 = {marginTop: 12, fontSize: 11, fontVariant: null};
      const value18 = ["proportional-nums"];
      value17.fontVariant = value18;
      value12.copyright = value17;
      const value19 = {marginTop: 4, fontSize: 11};
      value12.icp = value19;
      const value20 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      scope[13] = value20;
      return void 0;
    }, env);
  }

  // F15785 · SettingsFooter
  function make15785(env) {
    return H.capture(function SettingsFooter() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r7 = H.scope(env);
            r5 = r10[0];
            r2 = r10[1];
            r3 = r2[6];
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.c;
            r0 = 21;
            r4 = Reflect.apply(r3, r1, [r0]);
            r3 = r2[7];
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r8 = r3.colors;
            r3 = r2[8];
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.useT;
            r11 = Reflect.apply(r3, r1, []);
            r7[0] = r11;
            r3 = r2[8];
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.useLanguage;
            r9 = Reflect.apply(r3, r1, []);
            r3 = r4[0];
            if (!(r3 === r9)) { block = 116; continue; }
            r3 = r4[1];
            block = 199; continue;
          case 116:
            r6 = r2[9];
            r6 = Reflect.apply(r5, r1, [r6]);
            r13 = r6.showsChinaOnlyFooter;
            r6 = r2[10];
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.storefrontCountry;
            r12 = Reflect.apply(r6, r1, []);
            r6 = "android";
            r6 = Reflect.apply(r13, r1, [r6, r12]);
            if (!r6) { block = 183; continue; }
            r12 = r2[11];
            r12 = Reflect.apply(r5, r1, [r12]);
            r12 = r12.isChineseLanguage;
            r6 = Reflect.apply(r12, r1, [r9]);
          case 183:
            r0 = 0;
            r4[r0] = r9;
            r0 = 1;
            r4[r0] = r6;
            r3 = r6;
          case 199:
            r6 = r4[2];
            if (!(r6 === r11)) { block = 213; continue; }
            r9 = r4[3];
            block = 265; continue;
          case 213:
            r6 = H.scope(r7);
            r12 = r10[2];
            r13 = r12.default;
            r12 = make33601(r6);
            r12 = Reflect.apply(r13, r1, [r12]);
            r6[0] = r12;
            r6 = make33602(r6);
            r0 = 2;
            r4[r0] = r11;
            r0 = 3;
            r4[r0] = r6;
            r9 = r6;
          case 265:
            r7[1] = r9;
            r6 = r4[4];
            if (!(r6 === r9)) { block = 283; continue; }
            r6 = r4[5];
            block = 305; continue;
          case 283:
            r7 = make26154(r7);
            r0 = 4;
            r4[r0] = r9;
            r0 = 5;
            r4[r0] = r7;
            r6 = r7;
          case 305:
            r9 = r4[6];
            r7 = globalThis;
            r12 = H.globalValue("Symbol");
            r11 = r12.for;
            r7 = "react.memo_cache_sentinel";
            r7 = Reflect.apply(r11, r12, [r7]);
            if (r9 === r7) { block = 341; continue; }
            r13 = r4[6];
            block = 387; continue;
          case 341:
            r7 = r10[5];
            r7 = r7.jsx;
            r2 = r2[13];
            r2 = Reflect.apply(r5, r1, [r2]);
            r5 = r2.TelegramPlaneIcon;
            r2 = {size: 17};
            r2 = Reflect.apply(r7, r1, [r5, r2]);
            r0 = 6;
            r4[r0] = r2;
            r13 = r2;
          case 387:
            r5 = r4[7];
            r2 = r8.white;
            if (!(r5 === r2)) { block = 407; continue; }
            r5 = r4[8];
            block = 514; continue;
          case 407:
            r2 = r10[5];
            r9 = r2.jsx;
            r2 = r10[4];
            r7 = r2.default;
            r2 = {style: null, numberOfLines: 1, children: null};
            r11 = r10[13];
            r12 = r11.groupLabel;
            r11 = [];
            r11[0] = r12;
            r12 = {color: null};
            r14 = r8.white;
            r12.color = r14;
            r11[1] = r12;
            r2.style = r11;
            r11 = r10[10];
            r2.children = r11;
            r2 = Reflect.apply(r9, r1, [r7, r2]);
            r7 = r8.white;
            r0 = 7;
            r4[r0] = r7;
            r0 = 8;
            r4[r0] = r2;
            r5 = r2;
          case 514:
            r2 = r4[9];
            if (!(r2 === r6)) { block = 536; continue; }
            r2 = r4[10];
            if (!(r2 === r5)) { block = 536; continue; }
            r7 = r4[11];
            block = 630; continue;
          case 536:
            r2 = r10[5];
            r11 = r2.jsxs;
            r2 = r10[3];
            r9 = r2.Pressable;
            r2 = {onPress: null, accessibilityRole: "link", accessibilityLabel: null, style: null, children: null};
            r2.onPress = r6;
            r12 = r10[10];
            r2.accessibilityLabel = r12;
            r12 = r10[12];
            r2.style = r12;
            r12 = [];
            r12[0] = r13;
            r12[1] = r5;
            r2.children = r12;
            r2 = Reflect.apply(r11, r1, [r9, r2]);
            r0 = 9;
            r4[r0] = r6;
            r0 = 10;
            r4[r0] = r5;
            r0 = 11;
            r4[r0] = r2;
            r7 = r2;
          case 630:
            r5 = r4[12];
            r2 = r8.text;
            if (!(r5 === r2)) { block = 649; continue; }
            r6 = r4[13];
            block = 750; continue;
          case 649:
            r2 = r10[5];
            r9 = r2.jsx;
            r2 = r10[4];
            r5 = r2.default;
            r2 = {style: null, children: null};
            r11 = r10[13];
            r12 = r11.copyright;
            r11 = [];
            r11[0] = r12;
            r12 = {color: null};
            r13 = r8.text;
            r12.color = r13;
            r11[1] = r12;
            r2.style = r11;
            r11 = r10[6];
            r2.children = r11;
            r2 = Reflect.apply(r9, r1, [r5, r2]);
            r5 = r8.text;
            r0 = 12;
            r4[r0] = r5;
            r0 = 13;
            r4[r0] = r2;
            r6 = r2;
          case 750:
            r5 = r4[14];
            r2 = r8.textSecondary;
            if (!(r5 === r2)) { block = 780; continue; }
            r2 = r4[15];
            if (!(r2 === r3)) { block = 780; continue; }
            r5 = r4[16];
            block = 905; continue;
          case 780:
            r2 = null;
            if (!r3) { block = 876; continue; }
            r9 = r10[5];
            r12 = r9.jsx;
            r9 = r10[4];
            r11 = r9.default;
            r9 = {style: null, accessibilityRole: "link", onPress: null, children: null};
            r13 = r10[13];
            r14 = r13.icp;
            r13 = [];
            r13[0] = r14;
            r14 = {color: null};
            r15 = r8.textSecondary;
            r14.color = r15;
            r13[1] = r14;
            r9.style = r13;
            r13 = r10[11];
            r9.onPress = r13;
            r13 = r10[7];
            r9.children = r13;
            r2 = Reflect.apply(r12, r1, [r11, r9]);
          case 876:
            r8 = r8.textSecondary;
            r0 = 14;
            r4[r0] = r8;
            r0 = 15;
            r4[r0] = r3;
            r0 = 16;
            r4[r0] = r2;
            r5 = r2;
          case 905:
            r2 = r4[17];
            if (!(r2 === r7)) { block = 935; continue; }
            r2 = r4[18];
            if (!(r2 === r6)) { block = 935; continue; }
            r2 = r4[19];
            if (!(r2 === r5)) { block = 935; continue; }
            r2 = r4[20];
            block = 1030; continue;
          case 935:
            r3 = r10[5];
            r9 = r3.jsxs;
            r3 = r10[3];
            r8 = r3.View;
            r3 = {style: null, children: null};
            r10 = r10[13];
            r10 = r10.footer;
            r3.style = r10;
            r10 = [];
            r10[0] = r7;
            r10[1] = r6;
            r10[2] = r5;
            r3.children = r10;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 17;
            r4[r0] = r7;
            r0 = 18;
            r4[r0] = r6;
            r0 = 19;
            r4[r0] = r5;
            r0 = 20;
            r4[r0] = r3;
            r2 = r3;
          case 1030:
            return r2;
        }
      }
    }, env);
  }

  // F15786 · _temp2
  function make15786(env) {
    return H.capture(function _temp2() {
      const value = env[3];
      const get_Linking = value.Linking;
      const get_openURL = get_Linking.openURL;
      const value2 = env[8];
      Reflect.apply(get_openURL, get_Linking, [value2]);
      return void 0;
    }, env);
  }

  // F15787 · _temp
  function make15787(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r1 = arg1;
      r4 = r1.pressed;
      r3 = r5[13];
      r2 = r3.group;
      r1 = [];
      r1[0] = r2;
      r2 = {backgroundColor: null};
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[13];
      r0 = void 0;
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r5.TELEGRAM_BLUE;
      r2.backgroundColor = r5;
      r1[1] = r2;
      r2 = null;
      if (r4) {
        r2 = r3.pressed;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  // F26154 · t2
  function make26154(env) {
    return H.capture(function t2() {
      const value = env[1];
      value();
      return void 0;
    }, env);
  }

  // F33601
  function make33601(env) {
    return H.capture(function fn33601() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make37284(scope));
    }, env);
  }

  // F33602 · t1
  function make33602(env) {
    return H.capture(function t1() {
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

  // F37284 · ?anon_0_
  function make37284(env) {
    return H.capture(function fn37284() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 368; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = r11.p.p;
              r9 = void 0;
              r8 = "account.botUnavailable";
              if (r6 === r7) { block = 334; continue; }
            case 57:
              handler = 306;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r12 === r6) { block = 210; continue; }
              if (r5 === r6) { block = 125; continue; }
              if (r3 === r5) { block = 116; continue; }
              if (r3 === r4) { block = 93; continue; }
              r1[2] = r12;
              block = 191; continue;
            case 93:
              handler = 306;
              r1[2] = r12;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 116:
              handler = 306;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 125:
              handler = 306;
              r14 = r1[0];
              r1[2] = r12;
              r6 = r14.p.p;
              r13 = r6[0];
              r6 = r6[1];
              r6 = r6[12];
              r6 = Reflect.apply(r13, r9, [r6]);
              r13 = r6.showToast;
              r6 = {text: null, tone: "warn"};
              r14 = r14.p;
              r14 = r14[0];
              r14 = Reflect.apply(r14, r9, [r8]);
              r6.text = r14;
              r6 = Reflect.apply(r13, r9, [r6]);
            case 191:
              handler = 306;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 210:
              handler = 306;
              if (r3 === r5) { block = 297; continue; }
              if (r3 === r4) { block = 278; continue; }
              r1[0] = r11;
              r1[2] = r5;
              r6 = r10[3];
              r14 = r6.Linking;
              r13 = r14.openURL;
              r6 = r10[9];
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 278:
              handler = 306;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 297:
              handler = 306;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 306:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 325; continue; }
              r1[1] = r5;
              block = 57; continue;
            case 325:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 334:
              handler = -1;
              if (r3 === r5) { block = 366; continue; }
              if (r3 === r4) { block = 354; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 354:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 366:
              handler = -1;
              throw r0;
            case 368:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2243(void 0);
};
