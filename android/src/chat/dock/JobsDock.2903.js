// Metro 2903 · JobsDock
module.exports = function(H) {
  // F2904
  function make2904(env) {
    return H.capture(function module2903(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18732(scope);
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
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value10;
      const value11 = dependencies[5];
      const imported7 = metroRequire(value11);
      scope[5] = imported7;
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const get_StyleSheet = imported7.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {label: null, duration: null, stop: null};
      const value17 = {flex: 1, minWidth: 0, fontSize: 13, lineHeight: 18, fontFamily: null};
      const value18 = dependencies[14];
      const imported11 = metroRequire(value18);
      const get_monoFamilyFor = imported11.monoFamilyFor;
      const value19 = get_monoFamilyFor("android", "monospace");
      value17.fontFamily = value19;
      value16.label = value17;
      const value20 = {fontSize: 11, lineHeight: 18, fontVariant: null};
      const value21 = ["tabular-nums"];
      value20.fontVariant = value21;
      value16.duration = value20;
      const value22 = {width: 28, height: 28, borderRadius: 14, borderCurve: "continuous", alignItems: "center", justifyContent: "center", flexShrink: 0};
      value16.stop = value22;
      const value23 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[8] = value23;
      return void 0;
    }, env);
  }

  // F18732 · JobsDock
  function make18732(env) {
    return H.capture(function JobsDock(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r5 = env;
      r11 = H.scope(env);
      r6 = arg1;
      r10 = r6.jobs;
      r6 = r6.onStop;
      r11[0] = r6;
      r1 = void 0;
      r11[1] = r1;
      r11[2] = r1;
      r11[3] = r1;
      r11[4] = r1;
      r11[5] = r1;
      r11[6] = r1;
      r11[7] = r1;
      r11[8] = r1;
      r11[9] = r1;
      r11[10] = r1;
      r14 = r5[0];
      r12 = r5[1];
      r6 = r12[8];
      r6 = Reflect.apply(r14, r1, [r6]);
      r6 = r6.useT;
      r6 = Reflect.apply(r6, r1, []);
      r11[1] = r6;
      r8 = r5[4];
      r7 = r8.useState;
      r6 = make29572(r1);
      r7 = Reflect.apply(r7, r1, [r6]);
      r9 = r7;
      r6 = H.begin(r9);
      r7 = r9;
      step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
      r7 = r6;
      r3 = r7 === r1;
      r7 = void 0;
      if (!(r3)) {
        r7 = r13;
      }
      r11[2] = r7;
      r7 = void 0;
      if (!(r3)) {
        step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
        r13 = r6;
        r2 = r13 === r1;
        r7 = void 0;
        r3 = r2;
        if (!(r2)) {
          r7 = r9;
          r3 = r2;
        }
      }
      r11[3] = r7;
      if (!(r3)) {
        H.close(r6, false);
      }
      r6 = r8.useState;
      r3 = null;
      r7 = Reflect.apply(r6, r1, [r3]);
      r9 = r7;
      r6 = H.begin(r9);
      r7 = r9;
      step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
      r7 = r6;
      r2 = r7 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r13;
      }
      r11[4] = r7;
      r7 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
        r13 = r6;
        r4 = r13 === r1;
        r7 = void 0;
        r2 = r4;
        if (!(r4)) {
          r7 = r9;
          r2 = r4;
        }
      }
      r11[5] = r7;
      if (!(r2)) {
        H.close(r6, false);
      }
      r6 = r12[9];
      r6 = Reflect.apply(r14, r1, [r6]);
      r6 = r6.useTheme;
      r6 = Reflect.apply(r6, r1, []);
      r15 = r6.colors;
      r11[6] = r15;
      r6 = r12[10];
      r6 = Reflect.apply(r14, r1, [r6]);
      r6 = r6.useChatPageLive;
      r6 = Reflect.apply(r6, r1, []);
      r11[7] = r6;
      r9 = r10.filter;
      r7 = r12[11];
      r7 = Reflect.apply(r14, r1, [r7]);
      r7 = r7.isLiveJob;
      r7 = Reflect.apply(r9, r10, [r7]);
      r11[8] = r7;
      r9 = r8.useEffect;
      r10 = r7.length;
      r8 = [];
      r8[0] = r10;
      r8[1] = r6;
      r6 = make29573(r11);
      r6 = Reflect.apply(r9, r1, [r6, r8]);
      r6 = r7.length;
      r0 = 0;
      if (!(r6 === r0)) {
        r6 = r12[11];
        r6 = Reflect.apply(r14, r1, [r6]);
        r6 = r6.orderJobs;
        r13 = Reflect.apply(r6, r1, [r7]);
        r6 = make29574(r11);
        r11[9] = r6;
        r6 = H.scope(r11);
        r6[0] = r1;
        r7 = r5[2];
        r8 = r7.default;
        r7 = make35372(r6);
        r7 = Reflect.apply(r8, r1, [r7]);
        r6[0] = r7;
        r6 = make35373(r6);
        r11[10] = r6;
        r9 = r5[7];
        r7 = r9.jsx;
        r8 = r5[5];
        r6 = r8.View;
        r5 = {style: null, children: null};
        r10 = r12[12];
        r10 = Reflect.apply(r14, r1, [r10]);
        r10 = r10.dockStyles;
        r10 = r10.dock;
        r5.style = r10;
        r10 = r9.jsx;
        r9 = r8.View;
        r8 = {style: null, children: null};
        r12 = r12[12];
        r12 = Reflect.apply(r14, r1, [r12]);
        r12 = r12.dockStyles;
        r14 = r12.panel;
        r12 = [];
        r12[0] = r14;
        r14 = {borderColor: null, backgroundColor: null};
        r16 = r15.border;
        r14.borderColor = r16;
        r15 = r15.surface;
        r14.backgroundColor = r15;
        r12[1] = r14;
        r8.style = r12;
        r12 = r13.map;
        r11 = make29575(r11);
        r11 = Reflect.apply(r12, r13, [r11]);
        r8.children = r11;
        r8 = Reflect.apply(r10, r1, [r9, r8]);
        r5.children = r8;
        r5 = Reflect.apply(r7, r1, [r6, r5]);
        return r5;
      }
      return r3;
    }, env);
  }

  // F29572
  function make29572(env) {
    return H.capture(function fn29572() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      return Reflect.apply(get_now, global_Date, []);
    }, env);
  }

  // F29573
  function make29573(env) {
    return H.capture(function fn29573() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r2 = r3[8];
      r2 = r2.length;
      r0 = 0;
      if (!(r2 === r0)) {
        r2 = r3[7];
        if (r2) {
          r2 = H.scope(env);
          r6 = r3[3];
          r4 = globalThis;
          r7 = H.globalValue("Date");
          r5 = r7.now;
          r5 = Reflect.apply(r5, r7, []);
          r1 = void 0;
          r5 = Reflect.apply(r6, r1, [r5]);
          r4 = H.globalValue("setInterval");
          r0 = 1000;
          r3 = make35370(r3);
          r3 = Reflect.apply(r4, r1, [r3, r0]);
          r2[0] = r3;
          r2 = make35371(r2);
          return r2;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29574 · dotColor
  function make29574(env) {
    return H.capture(function dotColor(arg1) {
    }, env);
  }

  // F29575
  function make29575(env) {
    return H.capture(function fn29575(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r15 = H.scope(env);
            r2 = arg1;
            r15[0] = r2;
            r7 = env.p;
            r12 = r7[7];
            r5 = r12.jsxs;
            r11 = r7[5];
            r4 = r11.View;
            r3 = {style: null, children: null};
            r13 = r7[0];
            r10 = r7[1];
            r6 = r10[12];
            r0 = void 0;
            r6 = Reflect.apply(r13, r0, [r6]);
            r6 = r6.dockStyles;
            r6 = r6.row;
            r3.style = r6;
            r9 = r12.jsx;
            r6 = r10[12];
            r6 = Reflect.apply(r13, r0, [r6]);
            r8 = r6.DockStatusDot;
            r6 = r16[9];
            if (typeof r6 === "function") { block = 116; continue; }
            r25 = "Trying to call a non-function";
            r6 = H.invalid(r25);
          case 116:
            r6 = r10[11];
            r6 = Reflect.apply(r13, r0, [r6]);
            r14 = r6.jobDotState;
            r6 = r2.status;
            r17 = Reflect.apply(r14, r0, [r6]);
            r6 = "ongoing";
            if (r6 === r17) { block = 212; continue; }
            r6 = "warning";
            if (r6 === r17) { block = 200; continue; }
            r6 = "done";
            if (r6 === r17) { block = 188; continue; }
            r6 = "error";
            r14 = void 0;
            if (!(r6 === r17)) { block = 221; continue; }
            r6 = r16[6];
            r14 = r6.error;
            block = 221; continue;
          case 188:
            r6 = r16[6];
            r14 = r6.success;
            block = 221; continue;
          case 200:
            r6 = r16[6];
            r14 = r6.warn;
            block = 221; continue;
          case 212:
            r6 = r16[6];
            r14 = r6.accent;
          case 221:
            r6 = {color: null};
            r6.color = r14;
            r8 = Reflect.apply(r9, r0, [r8, r6]);
            r6 = [];
            r6[0] = r8;
            r19 = r12.jsx;
            r8 = r7[6];
            r18 = r8.default;
            r9 = {style: null, numberOfLines: 2, children: null};
            r17 = r7[8];
            r14 = r17.label;
            r20 = [];
            r20[0] = r14;
            r21 = {color: null};
            r14 = r16[6];
            r22 = r14.text;
            r21.color = r22;
            r20[1] = r21;
            r9.style = r20;
            r20 = r2.label;
            r9.children = r20;
            r9 = Reflect.apply(r19, r0, [r18, r9]);
            r6[1] = r9;
            r19 = r12.jsx;
            r9 = r8.default;
            r8 = {style: null, numberOfLines: 1, accessibilityLabel: null, children: null};
            r20 = r17.duration;
            r18 = [];
            r18[0] = r20;
            r20 = {color: null};
            r21 = r14.textMuted;
            r20.color = r21;
            r18[1] = r20;
            r8.style = r18;
            r18 = r10[11];
            r18 = Reflect.apply(r13, r0, [r18]);
            r20 = r18.jobDurationTitle;
            r21 = r16[2];
            r18 = r16[1];
            r20 = Reflect.apply(r20, r0, [r2, r21, r18]);
            r8.accessibilityLabel = r20;
            r20 = r10[11];
            r20 = Reflect.apply(r13, r0, [r20]);
            r20 = r20.jobDurationTitle;
            r20 = Reflect.apply(r20, r0, [r2, r21, r18]);
            r8.children = r20;
            r8 = Reflect.apply(r19, r0, [r9, r8]);
            r6[2] = r8;
            r9 = r12.jsx;
            r7 = r7[3];
            r8 = r7.default;
            r7 = {style: null, feedbackDisabled: null, disabled: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r17 = r17.stop;
            r7.style = r17;
            r17 = r16[0];
            r1 = !r17;
            r7.feedbackDisabled = r1;
            r16 = r16[4];
            r1 = null;
            r1 = r16 !== r1;
            r7.disabled = r1;
            r17 = "chat.composer.stop";
            r17 = Reflect.apply(r18, r0, [r17]);
            r7.accessibilityLabel = r17;
            r15 = make35374(r15);
            r7.onPress = r15;
            r15 = r2.id;
            if (r16 === r15) { block = 595; continue; }
            r15 = r12.jsx;
            r10 = r10[13];
            r10 = Reflect.apply(r13, r0, [r10]);
            r13 = r10.IconStopSquare;
            r10 = {size: 14, color: null};
            r16 = r14.textSecondary;
            r10.color = r16;
            r10 = Reflect.apply(r15, r0, [r13, r10]);
            block = 631; continue;
          case 595:
            r13 = r12.jsx;
            r12 = r11.ActivityIndicator;
            r11 = {size: "small", color: null};
            r14 = r14.textSecondary;
            r11.color = r14;
            r10 = Reflect.apply(r13, r0, [r12, r11]);
          case 631:
            r7.children = r10;
            r7 = Reflect.apply(r9, r0, [r8, r7]);
            r6[3] = r7;
            r3.children = r6;
            r2 = r2.id;
            r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
            return r2;
        }
      }
    }, env);
  }

  // F35370
  function make35370(env) {
    return H.capture(function fn35370() {
      const value = env[3];
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value2 = Reflect.apply(get_now, global_Date, []);
      return value(value2);
    }, env);
  }

  // F35371
  function make35371(env) {
    return H.capture(function fn35371() {
      const global_clearInterval = H.globalValue("clearInterval");
      const value = env[0];
      return global_clearInterval(value);
    }, env);
  }

  // F35372
  function make35372(env) {
    return H.capture(function fn35372(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[5] = 0;
      scope[4] = 0;
      return H.generator(make37916(scope));
    }, env);
  }

  // F35373 · stop
  function make35373(env) {
    return H.capture(function stop(arg1) {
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

  // F35374 · onPress
  function make35374(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[10];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  // F37916 · ?anon_0_
  function make37916(env) {
    return H.capture(function fn37916(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 428; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = null;
              r9 = env.p;
              r8 = r9.p;
              if (r13 === r7) { block = 394; continue; }
            case 55:
              handler = 346;
              r2 = r4;
              r1[5] = r4;
              r13 = r1[2];
              if (r12 === r13) { block = 218; continue; }
              if (r5 === r13) { block = 188; continue; }
              if (r4 === r13) { block = 144; continue; }
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 95; continue; }
              r1[4] = r5;
              block = 148; continue;
            case 95:
              handler = 346;
              r1[4] = r12;
              r13 = r1[1];
              r13 = r13.p;
              r13 = r13[5];
              r13 = Reflect.apply(r13, r11, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 135:
              handler = 346;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 144:
              handler = 346;
              r1[4] = r5;
            case 148:
              handler = 346;
              r1[4] = r12;
              r13 = r1[1];
              r13 = r13.p;
              r13 = r13[5];
              r13 = Reflect.apply(r13, r11, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 188:
              handler = 346;
              r14 = r1[1];
              r13 = r1[3];
              r6 = r13;
              r1[4] = r12;
              r14 = r14.p;
              r14 = r14[5];
              r14 = Reflect.apply(r14, r11, [r10]);
              throw r13;
            case 218:
              handler = 346;
              if (r3 === r5) { block = 337; continue; }
              if (r3 === r4) { block = 318; continue; }
              r1[1] = r9;
              r14 = r1[0];
              r13 = r8[0];
              if (!r13) { block = 299; continue; }
              r15 = r8[4];
              if (!(r15 === r10)) { block = 299; continue; }
              r16 = r8[5];
              r15 = r14.id;
              r15 = Reflect.apply(r16, r11, [r15]);
              r1[4] = r4;
              r14 = Reflect.apply(r13, r11, [r14]);
              r1[2] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 299:
              handler = 346;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 318:
              handler = 346;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 337:
              handler = 346;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 346:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[3] = r13;
              r13 = r1[4];
              if (r12 === r13) { block = 385; continue; }
              if (r5 === r13) { block = 376; continue; }
              r1[2] = r4;
              block = 55; continue;
            case 376:
              handler = -1;
              r1[2] = r5;
              block = 55; continue;
            case 385:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 394:
              handler = -1;
              if (r3 === r5) { block = 426; continue; }
              if (r3 === r4) { block = 414; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 414:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 426:
              handler = -1;
              throw r0;
            case 428:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2904(void 0);
};
