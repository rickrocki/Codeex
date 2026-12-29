// Metro 2244 · PairingProgressScreen
module.exports = function(H) {
  // F2245
  function make2245(env) {
    return H.capture(function module2244(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make15790(scope);
      scope[9] = make15791(scope);
      scope[10] = make15792(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15793(scope);
      exports.inviteRouteRows = make15789(scope);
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
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const value13 = {testing: "onboarding.progress.status.testing", ok: "onboarding.progress.status.ok", failed: "onboarding.progress.status.failed", standby: "onboarding.progress.configured"};
      scope[7] = value13;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value14 = {page: null, dots: null, dot: null, dotActive: null, dotIdle: null, head: null, badge: null, pulse: null, title: null, caption: null, listWrap: null, list: null, row: null, rowCopy: null, rowTitle: null, rowDetail: null, status: null, footer: null};
      const value15 = {flex: 1, paddingHorizontal: 24, paddingTop: 8, paddingBottom: 32, gap: 16};
      value14.page = value15;
      const value16 = {flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 6, marginBottom: 8};
      value14.dots = value16;
      const value17 = {height: 6, borderRadius: 3};
      value14.dot = value17;
      const value18 = {width: 22};
      value14.dotActive = value18;
      const value19 = {width: 6};
      value14.dotIdle = value19;
      const value20 = {borderRadius: 18, borderCurve: "continuous", borderWidth: 1, paddingVertical: 20, paddingHorizontal: 16, alignItems: "center", gap: 8};
      value14.head = value20;
      const value21 = {width: 56, height: 56, borderRadius: 28, alignItems: "center", justifyContent: "center"};
      value14.badge = value21;
      const value22 = {width: 12, height: 12, borderRadius: 6};
      value14.pulse = value22;
      const value23 = {fontSize: 24, fontWeight: "700"};
      value14.title = value23;
      const value24 = {fontSize: 14, lineHeight: 21, textAlign: "center"};
      value14.caption = value24;
      const value25 = {flex: 1, minHeight: 0};
      value14.listWrap = value25;
      const value26 = {borderRadius: 18, borderCurve: "continuous", borderWidth: 1, paddingHorizontal: 18};
      value14.list = value26;
      const value27 = {flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 12};
      value14.row = value27;
      const value28 = {flex: 1, minWidth: 0, gap: 3};
      value14.rowCopy = value28;
      const value29 = {fontSize: 15, fontWeight: "600"};
      value14.rowTitle = value29;
      const value30 = {fontSize: 12, lineHeight: 17};
      value14.rowDetail = value30;
      const value31 = {fontSize: 12, fontWeight: "600", textAlign: "right"};
      value14.status = value31;
      const value32 = {paddingTop: 12, gap: 10};
      value14.footer = value32;
      const value33 = Reflect.apply(get_create, get_StyleSheet, [value14]);
      scope[11] = value33;
      return void 0;
    }, env);
  }

  // F15789 · inviteRouteRows
  function make15789(env) {
    return H.capture(function inviteRouteRows(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r13 = env;
              r7 = H.scope(null);
              r2 = arg1;
              r5 = arg2;
              r7[0] = r5;
              r4 = void 0;
              r12 = void 0;
              r0 = [];
              r7[1] = r0;
              r6 = globalThis;
              r1 = H.globalValue("Set");
              r3 = void 0;
              r19 = r3;
              r1 = Reflect.construct(r1, []);
              r1 = H.isObject(r1) ? r1 : r3;
              r7[2] = r1;
              r9 = make26185(r7);
              r7[3] = r9;
              r3 = make26186(r7);
              r7[4] = r3;
              r1 = null;
              r10 = r2 == r1;
              r8 = void 0;
              if (r10) { block = 107; continue; }
              r10 = r2.relayUrls;
              r11 = r10 == r1;
              r8 = void 0;
              if (r11) { block = 107; continue; }
              r8 = r10.length;
            case 107:
              handler = -1;
              if (r8) { block = 153; continue; }
              r10 = r2 == r1;
              r8 = void 0;
              if (r10) { block = 125; continue; }
              r8 = r2.relayUrl;
            case 125:
              handler = -1;
              if (r8) { block = 134; continue; }
              r10 = [];
              block = 151; continue;
            case 134:
              handler = -1;
              r11 = r2.relayUrl;
              r8 = [];
              r8[0] = r11;
              r10 = r8;
            case 151:
              handler = -1;
              block = 159; continue;
            case 153:
              handler = -1;
              r10 = r2.relayUrls;
            case 159:
              handler = -1;
              r8 = r10.forEach;
              r7 = make26187(r7);
              r7 = Reflect.apply(r8, r10, [r7]);
              r8 = r2 == r1;
              r7 = void 0;
              if (r8) { block = 189; continue; }
              r7 = r2.customRoutes;
            case 189:
              handler = -1;
              if (!(r7 == r1)) { block = 197; continue; }
              r7 = [];
            case 197:
              handler = -1;
              r11 = r7;
              r8 = H.begin(r11);
              r10 = "onboarding.progress.route.custom";
              r7 = "mqtt";
            case 211:
              handler = -1;
              r14 = r11;
              step = H.next(r8); if (step) { r14 = step.value; } else { r8 = r14 = void 0; };
              r15 = r8;
              if (r15 === r4) { block = 320; continue; }
              handler = 313;
              r12 = r14;
              r14 = r14.transport;
              if (r14 === r7) { block = 311; continue; }
              r14 = r12;
              r16 = r14.name;
              r14 = r16 == r1;
              r15 = void 0;
              if (r14) { block = 264; continue; }
              r14 = r16.trim;
              r15 = Reflect.apply(r14, r16, []);
            case 264:
              handler = 313;
              if (r15) { block = 272; continue; }
              r15 = Reflect.apply(r5, r4, [r10]);
            case 272:
              handler = 313;
              r16 = r13[0];
              r14 = r13[1];
              r14 = r14[7];
              r14 = Reflect.apply(r16, r4, [r14]);
              r16 = r14.pairRouteDialBase;
              r14 = r12;
              r14 = Reflect.apply(r16, r4, [r14]);
              r14 = Reflect.apply(r9, r4, [r15, r14]);
              block = 211; continue;
            case 311:
              handler = 313;
              block = 211; continue;
            case 313:
              handler = -1;
              r7 = caught;
              H.close(r8, true);
              throw r7;
            case 320:
              handler = -1;
              r8 = r2 == r1;
              r7 = void 0;
              if (r8) { block = 335; continue; }
              r7 = r2.directUrl;
            case 335:
              handler = -1;
              if (!r7) { block = 359; continue; }
              r7 = "onboarding.progress.route.direct";
              r8 = Reflect.apply(r5, r4, [r7]);
              r7 = r2.directUrl;
              r7 = Reflect.apply(r9, r4, [r8, r7]);
            case 359:
              handler = -1;
              r8 = r2 == r1;
              r7 = void 0;
              if (r8) { block = 374; continue; }
              r7 = r2.tcpUrl;
            case 374:
              handler = -1;
              r8 = "";
              if (!(typeof r7 === "string")) { block = 401; continue; }
              r10 = r2.tcpUrl;
              r7 = r10.trim;
              r8 = Reflect.apply(r7, r10, []);
            case 401:
              handler = -1;
              r10 = new RegExp("^(\\[[^\\]]+\\]|[^\\s/:]+):\\d+$", "");
              r7 = r10.test;
              r7 = Reflect.apply(r7, r10, [r8]);
              r10 = r8;
              if (!r7) { block = 468; continue; }
              r7 = "onboarding.progress.route.tcp";
              r7 = Reflect.apply(r5, r4, [r7]);
              r6 = H.globalValue("HermesInternal");
              r8 = r6.concat;
              r6 = "http://";
              r6 = Reflect.apply(r8, r6, [r10]);
              r6 = Reflect.apply(r9, r4, [r7, r6]);
            case 468:
              handler = -1;
              r7 = r2 == r1;
              r6 = void 0;
              if (r7) { block = 483; continue; }
              r6 = r2.ipv6Candidates;
            case 483:
              handler = -1;
              if (!(r6 == r1)) { block = 491; continue; }
              r6 = [];
            case 491:
              handler = -1;
              r8 = r6;
              r7 = H.begin(r8);
              r6 = "onboarding.progress.route.ipv6";
            case 501:
              handler = -1;
              r10 = r8;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r10 = r7;
              if (r10 === r4) { block = 535; continue; }
              handler = 528;
              r10 = Reflect.apply(r5, r4, [r6]);
              r10 = Reflect.apply(r9, r4, [r10, r11]);
              block = 501; continue;
            case 528:
              handler = -1;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 535:
              handler = -1;
              r7 = r2 == r1;
              r6 = void 0;
              if (r7) { block = 550; continue; }
              r6 = r2.lanUrls;
            case 550:
              handler = -1;
              if (!(r6 == r1)) { block = 558; continue; }
              r6 = [];
            case 558:
              handler = -1;
              r8 = r6;
              r7 = H.begin(r8);
              r6 = "onboarding.progress.route.lan";
            case 568:
              handler = -1;
              r10 = r8;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r10 = r7;
              if (r10 === r4) { block = 602; continue; }
              handler = 595;
              r10 = Reflect.apply(r5, r4, [r6]);
              r10 = Reflect.apply(r9, r4, [r10, r11]);
              block = 568; continue;
            case 595:
              handler = -1;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 602:
              handler = -1;
              r7 = r2 == r1;
              r6 = void 0;
              if (r7) { block = 617; continue; }
              r6 = r2.p2p;
            case 617:
              handler = -1;
              if (!r6) { block = 644; continue; }
              r6 = "onboarding.progress.route.p2p";
              r7 = Reflect.apply(r5, r4, [r6]);
              r6 = "onboarding.progress.ready";
              r6 = Reflect.apply(r5, r4, [r6]);
              r6 = Reflect.apply(r3, r4, [r7, r6]);
            case 644:
              handler = -1;
              r6 = r2 == r1;
              r1 = void 0;
              if (r6) { block = 659; continue; }
              r1 = r2.tailcat;
            case 659:
              handler = -1;
              if (!r1) { block = 686; continue; }
              r1 = "onboarding.progress.route.tunnel";
              r2 = Reflect.apply(r5, r4, [r1]);
              r1 = "onboarding.progress.configured";
              r1 = Reflect.apply(r5, r4, [r1]);
              r1 = Reflect.apply(r3, r4, [r2, r1]);
            case 686:
              handler = -1;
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

  // F15790 · RouteStatusText
  function make15790(env) {
    return H.capture(function RouteStatusText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r3 = r11[0];
            r2 = r11[1];
            r4 = r2[8];
            r1 = void 0;
            r4 = Reflect.apply(r3, r1, [r4]);
            r4 = r4.c;
            r0 = 12;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = arg1;
            r6 = r5.route;
            r5 = r2[9];
            r5 = Reflect.apply(r3, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r7 = r5.colors;
            r2 = r2[10];
            r2 = Reflect.apply(r3, r1, [r2]);
            r2 = r2.useT;
            r5 = Reflect.apply(r2, r1, []);
            r3 = r6.status;
            r2 = "standby";
            if (r3 === r2) { block = 424; continue; }
            r2 = r6.status;
            r9 = "ok";
            if (r2 === r9) { block = 141; continue; }
            r3 = r6.status;
            r2 = "failed";
            if (r3 === r2) { block = 134; continue; }
            r3 = r7.accent;
            block = 139; continue;
          case 134:
            r3 = r7.error;
          case 139:
            block = 147; continue;
          case 141:
            r3 = r7.success;
          case 147:
            r8 = r11[7];
            r2 = r6.status;
            r8 = r8[r2];
            r2 = r4[4];
            if (!(r2 === r5)) { block = 182; continue; }
            r2 = r4[5];
            if (!(r2 === r8)) { block = 182; continue; }
            r14 = r4[6];
            block = 211; continue;
          case 182:
            r2 = Reflect.apply(r5, r1, [r8]);
            r0 = 4;
            r4[r0] = r5;
            r0 = 5;
            r4[r0] = r8;
            r0 = 6;
            r4[r0] = r2;
            r14 = r2;
          case 211:
            r2 = r6.status;
            r8 = r14;
            if (!(r2 === r9)) { block = 276; continue; }
            r2 = r6.ms;
            r8 = r14;
            if (r2 === r1) { block = 276; continue; }
            r16 = r6.ms;
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r12 = r2.concat;
            r15 = " ms";
            r17 = " · ";
            r19 = "";
            r18 = r14;
            r8 = Reflect.apply(r12, r19, [r18, r17, r16, r15]);
          case 276:
            r2 = r4[7];
            if (!(r2 === r3)) { block = 290; continue; }
            r9 = r4[8];
            block = 338; continue;
          case 290:
            r2 = r11[11];
            r10 = r2.status;
            r2 = [];
            r2[0] = r10;
            r10 = {color: null};
            r10.color = r3;
            r2[1] = r10;
            r0 = 7;
            r4[r0] = r3;
            r0 = 8;
            r4[r0] = r2;
            r9 = r2;
          case 338:
            r2 = r4[9];
            if (!(r2 === r9)) { block = 360; continue; }
            r2 = r4[10];
            if (!(r2 === r8)) { block = 360; continue; }
            r2 = r4[11];
            block = 422; continue;
          case 360:
            r3 = r11[6];
            r12 = r3.jsx;
            r3 = r11[4];
            r10 = r3.default;
            r3 = {style: null, children: null};
            r3.style = r9;
            r3.children = r8;
            r3 = Reflect.apply(r12, r1, [r10, r3]);
            r0 = 9;
            r4[r0] = r9;
            r0 = 10;
            r4[r0] = r8;
            r0 = 11;
            r4[r0] = r3;
            r2 = r3;
          case 422:
            return r2;
          case 424:
            r2 = r4[0];
            if (!(r2 === r7)) { block = 462; continue; }
            r3 = r4[1];
            r2 = r6.detail;
            if (!(r3 === r2)) { block = 462; continue; }
            r2 = r4[2];
            if (!(r2 === r5)) { block = 462; continue; }
            r2 = r4[3];
            block = 620; continue;
          case 462:
            r9 = new RegExp("^https?:\\/\\/", "i");
            r8 = r9.test;
            r3 = r6.detail;
            r8 = Reflect.apply(r8, r9, [r3]);
            r3 = null;
            if (!r8) { block = 585; continue; }
            r8 = r11[6];
            r10 = r8.jsx;
            r8 = r11[4];
            r9 = r8.default;
            r8 = {style: null, children: null};
            r12 = r11[11];
            r13 = r12.status;
            r12 = [];
            r12[0] = r13;
            r13 = {color: null};
            r14 = r7.textMuted;
            r13.color = r14;
            r12[1] = r13;
            r8.style = r12;
            r11 = r11[7];
            r11 = r11.standby;
            r11 = Reflect.apply(r5, r1, [r11]);
            r8.children = r11;
            r3 = Reflect.apply(r10, r1, [r9, r8]);
          case 585:
            r0 = 0;
            r4[r0] = r7;
            r6 = r6.detail;
            r0 = 1;
            r4[r0] = r6;
            r0 = 2;
            r4[r0] = r5;
            r0 = 3;
            r4[r0] = r3;
            r2 = r3;
          case 620:
            return r2;
        }
      }
    }, env);
  }

  // F15791 · BreathingDot
  function make15791(env) {
    return H.capture(function BreathingDot(arg1) {
      const scope = H.scope(env);
      const get_color = arg1.color;
      scope[0] = void 0;
      scope[1] = void 0;
      const value = env[2];
      const get_useRef = value.useRef;
      const value2 = env[3];
      const get_Animated = value2.Animated;
      const get_Value = get_Animated.Value;
      const value3 = Reflect.construct(get_Value, [1]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const value5 = get_useRef(value4);
      const get_current = value5.current;
      scope[0] = get_current;
      const get_useRef2 = value.useRef;
      const get_Animated2 = value2.Animated;
      const get_Value2 = get_Animated2.Value;
      const value6 = Reflect.construct(get_Value2, [1]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      const value8 = get_useRef2(value7);
      const get_current2 = value8.current;
      scope[1] = get_current2;
      const get_useEffect = value.useEffect;
      const value9 = [];
      value9[0] = get_current;
      value9[1] = get_current2;
      const value10 = make26188(scope);
      get_useEffect(value10, value9);
      const value11 = env[6];
      const get_jsx = value11.jsx;
      const get_Animated3 = value2.Animated;
      const get_View = get_Animated3.View;
      const value12 = {style: null};
      const value13 = env[11];
      const get_pulse = value13.pulse;
      const value14 = [];
      value14[0] = get_pulse;
      const value15 = {backgroundColor: null, opacity: null, transform: null};
      value15.backgroundColor = get_color;
      value15.opacity = get_current2;
      const value16 = {scale: null};
      value16.scale = get_current;
      const value17 = [];
      value17[0] = value16;
      value15.transform = value17;
      value14[1] = value15;
      value12.style = value14;
      return get_jsx(get_View, value12);
    }, env);
  }

  // F15792 · PopInCheck
  function make15792(env) {
    return H.capture(function PopInCheck(arg1) {
      const scope = H.scope(env);
      const get_color = arg1.color;
      scope[0] = void 0;
      scope[1] = void 0;
      const value = env[2];
      const get_useRef = value.useRef;
      const value2 = env[3];
      const get_Animated = value2.Animated;
      const get_Value = get_Animated.Value;
      const get_4 = 0.4;
      const value3 = Reflect.construct(get_Value, [get_4]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const value5 = get_useRef(value4);
      const get_current = value5.current;
      scope[0] = get_current;
      const get_useRef2 = value.useRef;
      const get_Animated2 = value2.Animated;
      const get_Value2 = get_Animated2.Value;
      const value6 = Reflect.construct(get_Value2, [0]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      const value8 = get_useRef2(value7);
      const get_current2 = value8.current;
      scope[1] = get_current2;
      const get_useEffect = value.useEffect;
      const value9 = [];
      value9[0] = get_current;
      value9[1] = get_current2;
      const value10 = make26189(scope);
      get_useEffect(value10, value9);
      const value11 = env[6];
      const get_jsx = value11.jsx;
      const get_Animated3 = value2.Animated;
      const get_View = get_Animated3.View;
      const value12 = {style: null, children: null};
      const value13 = {opacity: null, transform: null};
      value13.opacity = get_current2;
      const value14 = {scale: null};
      value14.scale = get_current;
      const value15 = [];
      value15[0] = value14;
      value13.transform = value15;
      value12.style = value13;
      const get_jsx2 = value11.jsx;
      const value16 = env[0];
      const value17 = env[1];
      const value18 = value17[11];
      const value19 = value16(value18);
      const get_IconCheckOutline16 = value19.IconCheckOutline16;
      const value20 = {size: 30, color: null};
      value20.color = get_color;
      const value21 = get_jsx2(get_IconCheckOutline16, value20);
      value12.children = value21;
      return get_jsx(get_View, value12);
    }, env);
  }

  // F15793 · PairingProgressScreen
  function make15793(env) {
    return H.capture(function PairingProgressScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r8 = arg1;
            r26 = r5[0];
            r24 = r5[1];
            r4 = r24[8];
            r1 = void 0;
            r4 = Reflect.apply(r26, r1, [r4]);
            r4 = r4.c;
            r0 = 78;
            r6 = Reflect.apply(r4, r1, [r0]);
            r10 = r8.rows;
            r13 = r8.phase;
            r7 = r8.error;
            r4 = r8.busy;
            r16 = r8.onFinish;
            r17 = r8.onCancel;
            r14 = r8.onRetry;
            r15 = r8.onRescan;
            r18 = "";
            if (r7 === r1) { block = 94; continue; }
            r18 = r7;
          case 94:
            r19 = false;
            if (r4 === r1) { block = 103; continue; }
            r19 = r4;
          case 103:
            r4 = H.scope(env);
            r7 = r24[9];
            r7 = Reflect.apply(r26, r1, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r1, []);
            r21 = r7.colors;
            r4[0] = r21;
            r7 = r24[10];
            r7 = Reflect.apply(r26, r1, [r7]);
            r7 = r7.useT;
            r9 = Reflect.apply(r7, r1, []);
            r7 = r24[12];
            r7 = Reflect.apply(r26, r1, [r7]);
            r7 = r7.useSafeAreaInsets;
            r7 = Reflect.apply(r7, r1, []);
            r8 = "paired";
            r2 = r13 === r8;
            if (!r2) { block = 184; continue; }
            r2 = !r18;
          case 184:
            r8 = r6[0];
            if (!(r8 === r18)) { block = 222; continue; }
            r8 = r6[1];
            if (!(r8 === r2)) { block = 222; continue; }
            r8 = r6[2];
            if (!(r8 === r13)) { block = 222; continue; }
            r8 = r6[3];
            if (!(r8 === r9)) { block = 222; continue; }
            r12 = r6[4];
            block = 315; continue;
          case 222:
            if (r18) { block = 269; continue; }
            if (r2) { block = 258; continue; }
            r8 = "pairing";
            if (r13 === r8) { block = 247; continue; }
            r8 = "onboarding.progress.testing.title";
            r8 = Reflect.apply(r9, r1, [r8]);
            block = 256; continue;
          case 247:
            r11 = "onboarding.progress.pairing.title";
            r8 = Reflect.apply(r9, r1, [r11]);
          case 256:
            block = 267; continue;
          case 258:
            r11 = "onboarding.progress.done.title";
            r8 = Reflect.apply(r9, r1, [r11]);
          case 267:
            block = 278; continue;
          case 269:
            r11 = "onboarding.progress.fail.title";
            r8 = Reflect.apply(r9, r1, [r11]);
          case 278:
            r0 = 0;
            r6[r0] = r18;
            r0 = 1;
            r6[r0] = r2;
            r0 = 2;
            r6[r0] = r13;
            r0 = 3;
            r6[r0] = r9;
            r0 = 4;
            r6[r0] = r8;
            r12 = r8;
          case 315:
            r8 = r6[5];
            if (!(r8 === r18)) { block = 353; continue; }
            r8 = r6[6];
            if (!(r8 === r2)) { block = 353; continue; }
            r8 = r6[7];
            if (!(r8 === r13)) { block = 353; continue; }
            r8 = r6[8];
            if (!(r8 === r9)) { block = 353; continue; }
            r25 = r6[9];
            block = 442; continue;
          case 353:
            r8 = r18;
            if (r8) { block = 404; continue; }
            if (r2) { block = 392; continue; }
            r11 = "pairing";
            if (r13 === r11) { block = 381; continue; }
            r11 = "onboarding.progress.testing.caption";
            r11 = Reflect.apply(r9, r1, [r11]);
            block = 390; continue;
          case 381:
            r20 = "onboarding.progress.pairing.caption";
            r11 = Reflect.apply(r9, r1, [r20]);
          case 390:
            block = 401; continue;
          case 392:
            r20 = "onboarding.progress.done.caption";
            r11 = Reflect.apply(r9, r1, [r20]);
          case 401:
            r8 = r11;
          case 404:
            r0 = 5;
            r6[r0] = r18;
            r0 = 6;
            r6[r0] = r2;
            r0 = 7;
            r6[r0] = r13;
            r0 = 8;
            r6[r0] = r9;
            r0 = 9;
            r6[r0] = r8;
            r25 = r8;
          case 442:
            r8 = r24[13];
            r8 = Reflect.apply(r26, r1, [r8]);
            r8 = r8.getTopBarInset;
            r7 = r7.top;
            r7 = Reflect.apply(r8, r1, [r7]);
            r0 = 8;
            r11 = r7 + r0;
            r7 = r6[10];
            if (!(r7 === r11)) { block = 488; continue; }
            r8 = r6[11];
            block = 537; continue;
          case 488:
            r7 = r5[11];
            r20 = r7.page;
            r7 = [];
            r7[0] = r20;
            r20 = {paddingTop: null};
            r20.paddingTop = r11;
            r7[1] = r20;
            r0 = 10;
            r6[r0] = r11;
            r0 = 11;
            r6[r0] = r7;
            r8 = r7;
          case 537:
            r11 = r6[12];
            r7 = globalThis;
            r22 = H.globalValue("Symbol");
            r20 = r22.for;
            r7 = "react.memo_cache_sentinel";
            r7 = Reflect.apply(r20, r22, [r7]);
            if (r11 === r7) { block = 573; continue; }
            r28 = r6[12];
            block = 591; continue;
          case 573:
            r7 = [0, 1, 2, 3];
            r0 = 12;
            r6[r0] = r7;
            r28 = r7;
          case 591:
            r11 = r6[13];
            r7 = r21.primary;
            if (!(r11 === r7)) { block = 623; continue; }
            r11 = r6[14];
            r7 = r21.surface;
            if (!(r11 === r7)) { block = 623; continue; }
            r7 = r6[15];
            block = 720; continue;
          case 623:
            r11 = r5[6];
            r22 = r11.jsx;
            r11 = r5[3];
            r20 = r11.View;
            r11 = {style: null, children: null};
            r23 = r5[11];
            r23 = r23.dots;
            r11.style = r23;
            r27 = r28.map;
            r23 = make26190(r4);
            r23 = Reflect.apply(r27, r28, [r23]);
            r11.children = r23;
            r11 = Reflect.apply(r22, r1, [r20, r11]);
            r20 = r21.primary;
            r0 = 13;
            r6[r0] = r20;
            r20 = r21.surface;
            r0 = 14;
            r6[r0] = r20;
            r0 = 15;
            r6[r0] = r11;
            r7 = r11;
          case 720:
            r20 = r6[16];
            r11 = r21.border;
            if (!(r20 === r11)) { block = 752; continue; }
            r20 = r6[17];
            r11 = r21.cardBg;
            if (!(r20 === r11)) { block = 752; continue; }
            r20 = r6[18];
            block = 832; continue;
          case 752:
            r11 = r5[11];
            r22 = r11.head;
            r11 = [];
            r11[0] = r22;
            r22 = {backgroundColor: null, borderColor: null};
            r23 = r21.cardBg;
            r22.backgroundColor = r23;
            r23 = r21.border;
            r22.borderColor = r23;
            r11[1] = r22;
            r22 = r21.border;
            r0 = 16;
            r6[r0] = r22;
            r22 = r21.cardBg;
            r0 = 17;
            r6[r0] = r22;
            r0 = 18;
            r6[r0] = r11;
            r20 = r11;
          case 832:
            r22 = r6[19];
            r11 = r21.badgeBg;
            if (!(r22 === r11)) { block = 852; continue; }
            r23 = r6[20];
            block = 913; continue;
          case 852:
            r11 = r5[11];
            r22 = r11.badge;
            r11 = [];
            r11[0] = r22;
            r22 = {backgroundColor: null};
            r27 = r21.badgeBg;
            r22.backgroundColor = r27;
            r11[1] = r22;
            r22 = r21.badgeBg;
            r0 = 19;
            r6[r0] = r22;
            r0 = 20;
            r6[r0] = r11;
            r23 = r11;
          case 913:
            r22 = r6[21];
            r11 = r21.accent;
            if (!(r22 === r11)) { block = 978; continue; }
            r22 = r6[22];
            r11 = r21.error;
            if (!(r22 === r11)) { block = 978; continue; }
            r22 = r6[23];
            r11 = r21.success;
            if (!(r22 === r11)) { block = 978; continue; }
            r11 = r6[24];
            if (!(r11 === r18)) { block = 978; continue; }
            r11 = r6[25];
            if (!(r11 === r2)) { block = 978; continue; }
            r22 = r6[26];
            block = 1149; continue;
          case 978:
            r11 = r5[6];
            r27 = r11.jsx;
            if (r2) { block = 1062; continue; }
            if (r18) { block = 1020; continue; }
            r28 = r5[9];
            r11 = {color: null};
            r29 = r21.accent;
            r11.color = r29;
            r11 = Reflect.apply(r27, r1, [r28, r11]);
            block = 1060; continue;
          case 1020:
            r24 = r24[11];
            r24 = Reflect.apply(r26, r1, [r24]);
            r26 = r24.IconWarningOutline16;
            r24 = {size: 30, color: null};
            r28 = r21.error;
            r24.color = r28;
            r11 = Reflect.apply(r27, r1, [r26, r24]);
          case 1060:
            block = 1088; continue;
          case 1062:
            r26 = r5[10];
            r24 = {color: null};
            r28 = r21.success;
            r24.color = r28;
            r11 = Reflect.apply(r27, r1, [r26, r24]);
          case 1088:
            r24 = r21.accent;
            r0 = 21;
            r6[r0] = r24;
            r24 = r21.error;
            r0 = 22;
            r6[r0] = r24;
            r24 = r21.success;
            r0 = 23;
            r6[r0] = r24;
            r0 = 24;
            r6[r0] = r18;
            r0 = 25;
            r6[r0] = r2;
            r0 = 26;
            r6[r0] = r11;
            r22 = r11;
          case 1149:
            r11 = r6[27];
            if (!(r11 === r23)) { block = 1171; continue; }
            r11 = r6[28];
            if (!(r11 === r22)) { block = 1171; continue; }
            r24 = r6[29];
            block = 1233; continue;
          case 1171:
            r11 = r5[6];
            r27 = r11.jsx;
            r11 = r5[3];
            r26 = r11.View;
            r11 = {style: null, children: null};
            r11.style = r23;
            r11.children = r22;
            r11 = Reflect.apply(r27, r1, [r26, r11]);
            r0 = 27;
            r6[r0] = r23;
            r0 = 28;
            r6[r0] = r22;
            r0 = 29;
            r6[r0] = r11;
            r24 = r11;
          case 1233:
            r22 = r6[30];
            r11 = r21.text;
            if (!(r22 === r11)) { block = 1252; continue; }
            r22 = r6[31];
            block = 1310; continue;
          case 1252:
            r11 = r5[11];
            r23 = r11.title;
            r11 = [];
            r11[0] = r23;
            r23 = {color: null};
            r26 = r21.text;
            r23.color = r26;
            r11[1] = r23;
            r23 = r21.text;
            r0 = 30;
            r6[r0] = r23;
            r0 = 31;
            r6[r0] = r11;
            r22 = r11;
          case 1310:
            r11 = r6[32];
            if (!(r11 === r22)) { block = 1332; continue; }
            r11 = r6[33];
            if (!(r11 === r12)) { block = 1332; continue; }
            r23 = r6[34];
            block = 1394; continue;
          case 1332:
            r11 = r5[6];
            r27 = r11.jsx;
            r11 = r5[4];
            r26 = r11.default;
            r11 = {style: null, children: null};
            r11.style = r22;
            r11.children = r12;
            r11 = Reflect.apply(r27, r1, [r26, r11]);
            r0 = 32;
            r6[r0] = r22;
            r0 = 33;
            r6[r0] = r12;
            r0 = 34;
            r6[r0] = r11;
            r23 = r11;
          case 1394:
            if (r18) { block = 1404; continue; }
            r22 = r21.textSecondary;
            block = 1409; continue;
          case 1404:
            r22 = r21.error;
          case 1409:
            r11 = r6[35];
            if (!(r11 === r22)) { block = 1423; continue; }
            r12 = r6[36];
            block = 1472; continue;
          case 1423:
            r11 = r5[11];
            r26 = r11.caption;
            r11 = [];
            r11[0] = r26;
            r26 = {color: null};
            r26.color = r22;
            r11[1] = r26;
            r0 = 35;
            r6[r0] = r22;
            r0 = 36;
            r6[r0] = r11;
            r12 = r11;
          case 1472:
            r11 = r6[37];
            if (!(r11 === r25)) { block = 1494; continue; }
            r11 = r6[38];
            if (!(r11 === r12)) { block = 1494; continue; }
            r22 = r6[39];
            block = 1556; continue;
          case 1494:
            r11 = r5[6];
            r27 = r11.jsx;
            r11 = r5[4];
            r26 = r11.default;
            r11 = {style: null, children: null};
            r11.style = r12;
            r11.children = r25;
            r11 = Reflect.apply(r27, r1, [r26, r11]);
            r0 = 37;
            r6[r0] = r25;
            r0 = 38;
            r6[r0] = r12;
            r0 = 39;
            r6[r0] = r11;
            r22 = r11;
          case 1556:
            r11 = r6[40];
            if (!(r11 === r24)) { block = 1594; continue; }
            r11 = r6[41];
            if (!(r11 === r23)) { block = 1594; continue; }
            r11 = r6[42];
            if (!(r11 === r22)) { block = 1594; continue; }
            r11 = r6[43];
            if (!(r11 === r20)) { block = 1594; continue; }
            r11 = r6[44];
            block = 1686; continue;
          case 1594:
            r12 = r5[6];
            r26 = r12.jsxs;
            r12 = r5[3];
            r25 = r12.View;
            r12 = {style: null, children: null};
            r12.style = r20;
            r27 = [];
            r27[0] = r24;
            r27[1] = r23;
            r27[2] = r22;
            r12.children = r27;
            r12 = Reflect.apply(r26, r1, [r25, r12]);
            r0 = 40;
            r6[r0] = r24;
            r0 = 41;
            r6[r0] = r23;
            r0 = 42;
            r6[r0] = r22;
            r0 = 43;
            r6[r0] = r20;
            r0 = 44;
            r6[r0] = r12;
            r11 = r12;
          case 1686:
            r20 = r6[45];
            r12 = r21.border;
            if (!(r20 === r12)) { block = 1718; continue; }
            r20 = r6[46];
            r12 = r21.cardBg;
            if (!(r20 === r12)) { block = 1718; continue; }
            r20 = r6[47];
            block = 1798; continue;
          case 1718:
            r12 = r5[11];
            r22 = r12.list;
            r12 = [];
            r12[0] = r22;
            r22 = {backgroundColor: null, borderColor: null};
            r23 = r21.cardBg;
            r22.backgroundColor = r23;
            r23 = r21.border;
            r22.borderColor = r23;
            r12[1] = r22;
            r22 = r21.border;
            r0 = 45;
            r6[r0] = r22;
            r22 = r21.cardBg;
            r0 = 46;
            r6[r0] = r22;
            r0 = 47;
            r6[r0] = r12;
            r20 = r12;
          case 1798:
            r22 = r6[48];
            r12 = r21.border;
            if (!(r22 === r12)) { block = 1854; continue; }
            r22 = r6[49];
            r12 = r21.text;
            if (!(r22 === r12)) { block = 1854; continue; }
            r22 = r6[50];
            r12 = r21.textMuted;
            if (!(r22 === r12)) { block = 1854; continue; }
            r12 = r6[51];
            if (!(r12 === r10)) { block = 1854; continue; }
            r12 = r6[52];
            block = 2013; continue;
          case 1854:
            r23 = r6[53];
            r22 = r21.border;
            if (!(r23 === r22)) { block = 1899; continue; }
            r23 = r6[54];
            r22 = r21.text;
            if (!(r23 === r22)) { block = 1899; continue; }
            r23 = r6[55];
            r22 = r21.textMuted;
            if (!(r23 === r22)) { block = 1899; continue; }
            r22 = r6[56];
            block = 1950; continue;
          case 1899:
            r4 = make26191(r4);
            r23 = r21.border;
            r0 = 53;
            r6[r0] = r23;
            r23 = r21.text;
            r0 = 54;
            r6[r0] = r23;
            r23 = r21.textMuted;
            r0 = 55;
            r6[r0] = r23;
            r0 = 56;
            r6[r0] = r4;
            r22 = r4;
          case 1950:
            r4 = r10.map;
            r4 = Reflect.apply(r4, r10, [r22]);
            r22 = r21.border;
            r0 = 48;
            r6[r0] = r22;
            r22 = r21.text;
            r0 = 49;
            r6[r0] = r22;
            r21 = r21.textMuted;
            r0 = 50;
            r6[r0] = r21;
            r0 = 51;
            r6[r0] = r10;
            r0 = 52;
            r6[r0] = r4;
            r12 = r4;
          case 2013:
            r4 = r6[57];
            if (!(r4 === r20)) { block = 2035; continue; }
            r4 = r6[58];
            if (!(r4 === r12)) { block = 2035; continue; }
            r10 = r6[59];
            block = 2142; continue;
          case 2035:
            r24 = r5[6];
            r22 = r24.jsx;
            r23 = r5[3];
            r21 = r23.ScrollView;
            r4 = {style: null, showsVerticalScrollIndicator: false, children: null};
            r25 = r5[11];
            r25 = r25.listWrap;
            r4.style = r25;
            r25 = r24.jsx;
            r24 = r23.View;
            r23 = {style: null, children: null};
            r23.style = r20;
            r23.children = r12;
            r23 = Reflect.apply(r25, r1, [r24, r23]);
            r4.children = r23;
            r4 = Reflect.apply(r22, r1, [r21, r4]);
            r0 = 57;
            r6[r0] = r20;
            r0 = 58;
            r6[r0] = r12;
            r0 = 59;
            r6[r0] = r4;
            r10 = r4;
          case 2142:
            r4 = r6[60];
            if (!(r4 === r19)) { block = 2223; continue; }
            r4 = r6[61];
            if (!(r4 === r18)) { block = 2223; continue; }
            r4 = r6[62];
            if (!(r4 === r17)) { block = 2223; continue; }
            r4 = r6[63];
            if (!(r4 === r16)) { block = 2223; continue; }
            r4 = r6[64];
            if (!(r4 === r15)) { block = 2223; continue; }
            r4 = r6[65];
            if (!(r4 === r14)) { block = 2223; continue; }
            r4 = r6[66];
            if (!(r4 === r2)) { block = 2223; continue; }
            r4 = r6[67];
            if (!(r4 === r13)) { block = 2223; continue; }
            r4 = r6[68];
            if (!(r4 === r9)) { block = 2223; continue; }
            r12 = r6[69];
            block = 2569; continue;
          case 2223:
            if (r18) { block = 2360; continue; }
            if (r2) { block = 2300; continue; }
            r20 = "pairing";
            r4 = null;
            if (!(r13 === r20)) { block = 2298; continue; }
            r4 = null;
            if (!r17) { block = 2298; continue; }
            r20 = r5[6];
            r22 = r20.jsx;
            r20 = r5[5];
            r21 = r20.default;
            r20 = {variant: "ghost", title: null, onPress: null};
            r23 = "devices.pair.cancel";
            r23 = Reflect.apply(r9, r1, [r23]);
            r20.title = r23;
            r20.onPress = r17;
            r4 = Reflect.apply(r22, r1, [r21, r20]);
          case 2298:
            block = 2355; continue;
          case 2300:
            r20 = r5[6];
            r22 = r20.jsx;
            r20 = r5[5];
            r21 = r20.default;
            r20 = {title: null, loading: null, onPress: null};
            r23 = "onboarding.progress.finish";
            r23 = Reflect.apply(r9, r1, [r23]);
            r20.title = r23;
            r20.loading = r19;
            r20.onPress = r16;
            r4 = Reflect.apply(r22, r1, [r21, r20]);
          case 2355:
            block = 2496; continue;
          case 2360:
            r25 = r5[6];
            r22 = r25.jsxs;
            r21 = r25.Fragment;
            r20 = {children: null};
            r27 = r25.jsx;
            r24 = r5[5];
            r26 = r24.default;
            r23 = {title: null, loading: null, onPress: null};
            r28 = "pair.retrySame";
            r28 = Reflect.apply(r9, r1, [r28]);
            r23.title = r28;
            r23.loading = r19;
            r23.onPress = r14;
            r26 = Reflect.apply(r27, r1, [r26, r23]);
            r23 = [];
            r23[0] = r26;
            r26 = r25.jsx;
            r25 = r24.default;
            r24 = {variant: "ghost", title: null, onPress: null};
            r27 = "pair.retry";
            r27 = Reflect.apply(r9, r1, [r27]);
            r24.title = r27;
            r24.onPress = r15;
            r24 = Reflect.apply(r26, r1, [r25, r24]);
            r23[1] = r24;
            r20.children = r23;
            r4 = Reflect.apply(r22, r1, [r21, r20]);
          case 2496:
            r0 = 60;
            r6[r0] = r19;
            r0 = 61;
            r6[r0] = r18;
            r0 = 62;
            r6[r0] = r17;
            r0 = 63;
            r6[r0] = r16;
            r0 = 64;
            r6[r0] = r15;
            r0 = 65;
            r6[r0] = r14;
            r0 = 66;
            r6[r0] = r2;
            r0 = 67;
            r6[r0] = r13;
            r0 = 68;
            r6[r0] = r9;
            r0 = 69;
            r6[r0] = r4;
            r12 = r4;
          case 2569:
            r4 = r6[70];
            if (!(r4 === r12)) { block = 2583; continue; }
            r9 = r6[71];
            block = 2648; continue;
          case 2583:
            r4 = r5[6];
            r14 = r4.jsx;
            r4 = r5[3];
            r13 = r4.View;
            r4 = {style: null, children: null};
            r15 = r5[11];
            r15 = r15.footer;
            r4.style = r15;
            r4.children = r12;
            r4 = Reflect.apply(r14, r1, [r13, r4]);
            r0 = 70;
            r6[r0] = r12;
            r0 = 71;
            r6[r0] = r4;
            r9 = r4;
          case 2648:
            r4 = r6[72];
            if (!(r4 === r11)) { block = 2694; continue; }
            r4 = r6[73];
            if (!(r4 === r10)) { block = 2694; continue; }
            r4 = r6[74];
            if (!(r4 === r9)) { block = 2694; continue; }
            r4 = r6[75];
            if (!(r4 === r8)) { block = 2694; continue; }
            r4 = r6[76];
            if (!(r4 === r7)) { block = 2694; continue; }
            r4 = r6[77];
            block = 2797; continue;
          case 2694:
            r12 = r5[6];
            r13 = r12.jsxs;
            r5 = r5[3];
            r12 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r8;
            r14 = [];
            r14[0] = r7;
            r14[1] = r11;
            r14[2] = r10;
            r14[3] = r9;
            r5.children = r14;
            r5 = Reflect.apply(r13, r1, [r12, r5]);
            r0 = 72;
            r6[r0] = r11;
            r0 = 73;
            r6[r0] = r10;
            r0 = 74;
            r6[r0] = r9;
            r0 = 75;
            r6[r0] = r8;
            r0 = 76;
            r6[r0] = r7;
            r0 = 77;
            r6[r0] = r5;
            r4 = r5;
          case 2797:
            return r4;
        }
      }
    }, env);
  }

  // F26185 · push
  function make26185(env) {
    return H.capture(function push(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg2;
      r5 = "";
      r2 = r5;
      if (!(!(typeof r3 === "string"))) {
        r1 = r3.trim;
        r4 = Reflect.apply(r1, r3, []);
        r3 = r4.replace;
        r1 = new RegExp("\\/+$", "");
        r2 = Reflect.apply(r3, r4, [r1, r5]);
      }
      r3 = new RegExp("^https?:\\/\\/[^/\\s]+", "i");
      r1 = r3.test;
      r1 = Reflect.apply(r1, r3, [r2]);
      r4 = r2;
      if (r1) {
        r1 = env;
        r3 = r1[2];
        r2 = r3.has;
        r2 = Reflect.apply(r2, r3, [r4]);
        if (!(r2)) {
          r5 = arg1;
          r2 = r3.add;
          r2 = Reflect.apply(r2, r3, [r4]);
          r3 = r1[1];
          r2 = r3.push;
          r1 = {label: null, detail: null, status: "testing"};
          r1.label = r5;
          r1.detail = r4;
          r1 = Reflect.apply(r2, r3, [r1]);
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26186 · standby
  function make26186(env) {
    return H.capture(function standby(arg1, arg2) {
      const value = env[1];
      const get_push = value.push;
      const value2 = {label: null, detail: null, status: "standby"};
      value2.label = arg1;
      value2.detail = arg2;
      Reflect.apply(get_push, value, [value2]);
      return void 0;
    }, env);
  }

  // F26187
  function make26187(env) {
    return H.capture(function fn26187(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r0 = 0;
      r3 = arg2;
      if (!(r3 === r0)) {
        r3 = r2[4];
        r5 = r2[0];
        r4 = "onboarding.progress.route.relay";
        r1 = void 0;
        r7 = Reflect.apply(r5, r1, [r4]);
        r4 = "onboarding.progress.configured";
        r6 = Reflect.apply(r5, r1, [r4]);
        if (!(typeof r3 === "function")) {
          r10 = "Trying to call a non-function";
          r3 = H.invalid(r10);
        }
        r5 = r2[1];
        r4 = r5.push;
        r3 = {label: null, detail: null, status: "standby"};
        r3.label = r7;
        r3.detail = r6;
        r3 = Reflect.apply(r4, r5, [r3]);
      } else {
        r3 = r2[3];
        r5 = r2[0];
        r4 = "onboarding.progress.route.relay";
        r1 = void 0;
        r6 = Reflect.apply(r5, r1, [r4]);
        if (!(typeof r3 === "function")) {
          r10 = "Trying to call a non-function";
          r3 = H.invalid(r10);
        }
        r5 = arg1;
        r8 = "";
        r4 = r8;
        if (!(!(typeof r5 === "string"))) {
          r3 = r5.trim;
          r7 = Reflect.apply(r3, r5, []);
          r5 = r7.replace;
          r3 = new RegExp("\\/+$", "");
          r4 = Reflect.apply(r5, r7, [r3, r8]);
        }
        r5 = new RegExp("^https?:\\/\\/[^/\\s]+", "i");
        r3 = r5.test;
        r3 = Reflect.apply(r3, r5, [r4]);
        r5 = r4;
        if (r3) {
          r4 = r2[2];
          r3 = r4.has;
          r3 = Reflect.apply(r3, r4, [r5]);
          if (!(r3)) {
            r3 = r4.add;
            r3 = Reflect.apply(r3, r4, [r5]);
            r4 = r2[1];
            r3 = r4.push;
            r2 = {label: null, detail: null, status: "testing"};
            r2.label = r6;
            r2.detail = r5;
            r2 = Reflect.apply(r3, r4, [r2]);
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26188
  function make26188(env) {
    return H.capture(function fn26188() {
      const scope = H.scope(null);
      const get_p = env.p;
      const value = get_p[3];
      const get_Animated = value.Animated;
      const get_loop = get_Animated.loop;
      const get_Animated2 = value.Animated;
      const get_parallel = get_Animated2.parallel;
      const get_Animated3 = value.Animated;
      const get_sequence = get_Animated3.sequence;
      const get_Animated4 = value.Animated;
      const get_timing = get_Animated4.timing;
      const value2 = env[0];
      const value3 = {toValue: 1.45, duration: 900, easing: null, useNativeDriver: true};
      const get_Easing = value.Easing;
      const get_inOut = get_Easing.inOut;
      const get_Easing2 = value.Easing;
      const get_quad = get_Easing2.quad;
      const value4 = Reflect.apply(get_inOut, get_Easing, [get_quad]);
      value3.easing = value4;
      const value5 = Reflect.apply(get_timing, get_Animated4, [value2, value3]);
      const value6 = [];
      value6[0] = value5;
      const get_Animated5 = value.Animated;
      const get_timing2 = get_Animated5.timing;
      const value7 = {toValue: 1, duration: 900, easing: null, useNativeDriver: true};
      const get_Easing3 = value.Easing;
      const get_inOut2 = get_Easing3.inOut;
      const get_Easing4 = value.Easing;
      const get_quad2 = get_Easing4.quad;
      const value8 = Reflect.apply(get_inOut2, get_Easing3, [get_quad2]);
      value7.easing = value8;
      const value9 = Reflect.apply(get_timing2, get_Animated5, [value2, value7]);
      value6[1] = value9;
      const value10 = Reflect.apply(get_sequence, get_Animated3, [value6]);
      const value11 = [];
      value11[0] = value10;
      const get_Animated6 = value.Animated;
      const get_sequence2 = get_Animated6.sequence;
      const get_Animated7 = value.Animated;
      const get_timing3 = get_Animated7.timing;
      const value12 = env[1];
      const value13 = {toValue: 0.45, duration: 900, easing: null, useNativeDriver: true};
      const get_Easing5 = value.Easing;
      const get_inOut3 = get_Easing5.inOut;
      const get_Easing6 = value.Easing;
      const get_quad3 = get_Easing6.quad;
      const value14 = Reflect.apply(get_inOut3, get_Easing5, [get_quad3]);
      value13.easing = value14;
      const value15 = Reflect.apply(get_timing3, get_Animated7, [value12, value13]);
      const value16 = [];
      value16[0] = value15;
      const get_Animated8 = value.Animated;
      const get_timing4 = get_Animated8.timing;
      const value17 = {toValue: 1, duration: 900, easing: null, useNativeDriver: true};
      const get_Easing7 = value.Easing;
      const get_inOut4 = get_Easing7.inOut;
      const get_Easing8 = value.Easing;
      const get_quad4 = get_Easing8.quad;
      const value18 = Reflect.apply(get_inOut4, get_Easing7, [get_quad4]);
      value17.easing = value18;
      const value19 = Reflect.apply(get_timing4, get_Animated8, [value12, value17]);
      value16[1] = value19;
      const value20 = Reflect.apply(get_sequence2, get_Animated6, [value16]);
      value11[1] = value20;
      const value21 = Reflect.apply(get_parallel, get_Animated2, [value11]);
      const value22 = Reflect.apply(get_loop, get_Animated, [value21]);
      scope[0] = value22;
      const get_start = value22.start;
      Reflect.apply(get_start, value22, []);
      return make33612(scope);
    }, env);
  }

  // F26189
  function make26189(env) {
    return H.capture(function fn26189() {
      const scope = H.scope(null);
      const value = env[0];
      const get_setValue = value.setValue;
      const get_4 = 0.4;
      Reflect.apply(get_setValue, value, [get_4]);
      const value2 = env[1];
      const get_setValue2 = value2.setValue;
      Reflect.apply(get_setValue2, value2, [0]);
      const get_p = env.p;
      const value3 = get_p[3];
      const get_Animated = value3.Animated;
      const get_parallel = get_Animated.parallel;
      const get_Animated2 = value3.Animated;
      const get_spring = get_Animated2.spring;
      const value4 = {toValue: 1, friction: 7, tension: 120, useNativeDriver: true};
      const value5 = Reflect.apply(get_spring, get_Animated2, [value, value4]);
      const value6 = [];
      value6[0] = value5;
      const get_Animated3 = value3.Animated;
      const get_timing = get_Animated3.timing;
      const value7 = {toValue: 1, duration: 220, useNativeDriver: true};
      const value8 = Reflect.apply(get_timing, get_Animated3, [value2, value7]);
      value6[1] = value8;
      const value9 = Reflect.apply(get_parallel, get_Animated, [value6]);
      scope[0] = value9;
      const get_start = value9.start;
      Reflect.apply(get_start, value9, []);
      return make33613(scope);
    }, env);
  }

  // F26190
  function make26190(env) {
    return H.capture(function fn26190(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arg1;
      r2 = env.p;
      r3 = r2[6];
      r4 = r3.jsx;
      r3 = r2[3];
      r3 = r3.View;
      r2 = r2[11];
      r7 = r2.dot;
      r6 = [];
      r6[0] = r7;
      r0 = 3;
      r1 = r5 === r0;
      if (!(r1)) {
        r7 = r2.dotIdle;
      } else {
        r7 = r2.dotActive;
      }
      r2 = env;
      r6[1] = r7;
      r2 = r2[0];
      if (!(r1)) {
        r8 = r2.surface;
      } else {
        r8 = r2.primary;
      }
      r2 = {style: null};
      r7 = {backgroundColor: null};
      r7.backgroundColor = r8;
      r6[2] = r7;
      r2.style = r6;
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r3, r2, r5]);
      return r2;
    }, env);
  }

  // F26191 · _t2
  function make26191(env) {
    return H.capture(function _t2(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r17 = env;
      r7 = env.p;
      r8 = r7[6];
      r5 = r8.jsxs;
      r6 = r7[3];
      r4 = r6.View;
      r15 = r7[11];
      r2 = r15.row;
      r9 = [];
      r9[0] = r2;
      r0 = 0;
      r2 = arg2;
      r10 = r2 > r0;
      if (r10) {
        r2 = {borderTopWidth: null, borderTopColor: null};
        r3 = r6.StyleSheet;
        r3 = r3.hairlineWidth;
        r2.borderTopWidth = r3;
        r3 = r17[0];
        r3 = r3.border;
        r2.borderTopColor = r3;
        r10 = r2;
      }
      r2 = arg1;
      r3 = {style: null, children: null};
      r9[1] = r10;
      r3.style = r9;
      r10 = r8.jsxs;
      r9 = r6.View;
      r6 = {style: null, children: null};
      r11 = r15.rowCopy;
      r6.style = r11;
      r14 = r8.jsx;
      r12 = r7[4];
      r13 = r12.default;
      r11 = {style: null, children: null};
      r18 = r15.rowTitle;
      r16 = [];
      r16[0] = r18;
      r18 = {color: null};
      r17 = r17[0];
      r19 = r17.text;
      r18.color = r19;
      r16[1] = r18;
      r11.style = r16;
      r16 = r2.label;
      r11.children = r16;
      r1 = void 0;
      r13 = Reflect.apply(r14, r1, [r13, r11]);
      r11 = [];
      r11[0] = r13;
      r14 = r8.jsx;
      r13 = r12.default;
      r12 = {style: null, children: null};
      r16 = r15.rowDetail;
      r15 = [];
      r15[0] = r16;
      r16 = {color: null};
      r17 = r17.textMuted;
      r16.color = r17;
      r15[1] = r16;
      r12.style = r15;
      r15 = r2.detail;
      r12.children = r15;
      r12 = Reflect.apply(r14, r1, [r13, r12]);
      r11[1] = r12;
      r6.children = r11;
      r9 = Reflect.apply(r10, r1, [r9, r6]);
      r6 = [];
      r6[0] = r9;
      r9 = r8.jsx;
      r8 = r7[8];
      r7 = {route: null};
      r7.route = r2;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r6[1] = r7;
      r3.children = r6;
      r9 = r2.label;
      r8 = r2.detail;
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r7 = r2.concat;
      r6 = "-";
      r2 = "";
      r2 = Reflect.apply(r7, r2, [r9, r6, r8]);
      r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F33612
  function make33612(env) {
    return H.capture(function fn33612() {
      const value = env[0];
      const get_stop = value.stop;
      return Reflect.apply(get_stop, value, []);
    }, env);
  }

  // F33613
  function make33613(env) {
    return H.capture(function fn33613() {
      const value = env[0];
      const get_stop = value.stop;
      return Reflect.apply(get_stop, value, []);
    }, env);
  }

  return make2245(void 0);
};
