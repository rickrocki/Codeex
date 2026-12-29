// Metro 2080 · LocalAgentEditorGuard
module.exports = function(H) {
  // F2081
  function make2081(env) {
    return H.capture(function module2080(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make14618(scope);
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
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {actions: null, message: null};
      const value17 = {gap: 8};
      value16.actions = value17;
      const value18 = {fontSize: 15, lineHeight: 22, paddingHorizontal: 12, paddingBottom: 12};
      value16.message = value18;
      const value19 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[8] = value19;
      return void 0;
    }, env);
  }

  // F14618 · LocalAgentEditorGuard
  function make14618(env) {
    return H.capture(function LocalAgentEditorGuard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      r7 = env;
      r19 = H.scope(null);
      r20 = arg1;
      r19[0] = r20;
      r5 = r7[0];
      r4 = r7[1];
      r6 = r4[8];
      r0 = void 0;
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = r6.useT;
      r11 = Reflect.apply(r6, r0, []);
      r6 = r4[9];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = r6.useTheme;
      r6 = Reflect.apply(r6, r0, []);
      r13 = r6.colors;
      r6 = r7[3];
      r8 = r6.useState;
      r3 = false;
      r9 = Reflect.apply(r8, r0, [r3]);
      r12 = r9;
      r8 = H.begin(r12);
      r9 = r12;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r9 = r8;
      r1 = r9 === r0;
      r9 = void 0;
      if (!(r1)) {
        r9 = r10;
      }
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
        r14 = r8;
        r2 = r14 === r0;
        r10 = void 0;
        r1 = r2;
        if (!(r2)) {
          r10 = r12;
          r1 = r2;
        }
      }
      r19[1] = r10;
      if (!(r1)) {
        H.close(r8, false);
      }
      r8 = r6.useState;
      r10 = Reflect.apply(r8, r0, [r3]);
      r12 = r10;
      r8 = H.begin(r12);
      r10 = r12;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r14 = r8;
      r1 = r14 === r0;
      r21 = void 0;
      if (!(r1)) {
        r21 = r10;
      }
      r19[2] = r21;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
        r14 = r8;
        r2 = r14 === r0;
        r10 = void 0;
        r1 = r2;
        if (!(r2)) {
          r10 = r12;
          r1 = r2;
        }
      }
      r19[3] = r10;
      if (!(r1)) {
        H.close(r8, false);
      }
      r8 = r6.useRef;
      r8 = Reflect.apply(r8, r0, [r20]);
      r19[4] = r8;
      r8.current = r20;
      r8 = r6.useRef;
      r8 = Reflect.apply(r8, r0, [r3]);
      r19[5] = r8;
      r10 = r6.useEffect;
      r6 = r20.register;
      r8 = [];
      r8[0] = r6;
      r6 = make25371(r19);
      r6 = Reflect.apply(r10, r0, [r6, r8]);
      r6 = H.scope(r19);
      r6[0] = r0;
      r8 = r7[2];
      r12 = r8.default;
      r10 = make33135(r6);
      r10 = Reflect.apply(r12, r0, [r10]);
      r6[0] = r10;
      r6 = make33136(r6);
      r19[6] = r6;
      r6 = H.scope(r19);
      r6[0] = r0;
      r10 = r8.default;
      r8 = make33137(r6);
      r8 = Reflect.apply(r10, r0, [r8]);
      r6[0] = r8;
      r6 = make33138(r6);
      r19[7] = r6;
      r8 = r7[7];
      r6 = r8.jsx;
      r4 = r4[10];
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.BottomMenuModal;
      r4 = {visible: null, title: null, onCancel: null, footer: null, children: null};
      r4.visible = r9;
      r9 = "localAgentSetup.unsavedTitle";
      r9 = Reflect.apply(r11, r0, [r9]);
      r4.title = r9;
      r9 = make25372(r19);
      r4.onCancel = r9;
      r14 = r8.jsxs;
      r9 = r7[4];
      r12 = r9.View;
      r9 = {style: null, children: null};
      r10 = r7[8];
      r15 = r10.actions;
      r9.style = r15;
      r18 = r8.jsx;
      r16 = r7[5];
      r17 = r16.default;
      r15 = {title: null, disabled: null, loading: null, onPress: null};
      r22 = "localAgentSetup.saveAndLeave";
      r22 = Reflect.apply(r11, r0, [r22]);
      r15.title = r22;
      r23 = r20.canSave;
      r22 = !r23;
      if (r23) {
        r22 = r20.busy;
      }
      if (!(r22)) {
        r22 = r21;
      }
      r15.disabled = r22;
      r22 = r20.busy;
      r15.loading = r22;
      r22 = make25373(r19);
      r15.onPress = r22;
      r17 = Reflect.apply(r18, r0, [r17, r15]);
      r15 = [];
      r15[0] = r17;
      r22 = r8.jsx;
      r18 = r16.default;
      r17 = {title: null, variant: "danger", disabled: null, loading: null, onPress: null};
      r23 = "localAgentSetup.discard";
      r23 = Reflect.apply(r11, r0, [r23]);
      r17.title = r23;
      r23 = r20.busy;
      if (!(r23)) {
        r23 = r21;
      }
      r17.disabled = r23;
      r17.loading = r21;
      r23 = make25374(r19);
      r17.onPress = r23;
      r17 = Reflect.apply(r22, r0, [r18, r17]);
      r15[1] = r17;
      r18 = r8.jsx;
      r17 = r16.default;
      r16 = {title: null, variant: "ghost", disabled: null, onPress: null};
      r22 = "localAgentSetup.keepEditing";
      r22 = Reflect.apply(r11, r0, [r22]);
      r16.title = r22;
      r20 = r20.busy;
      if (!(r20)) {
        r20 = r21;
      }
      r16.disabled = r20;
      r19 = make25375(r19);
      r16.onPress = r19;
      r16 = Reflect.apply(r18, r0, [r17, r16]);
      r15[2] = r16;
      r9.children = r15;
      r9 = Reflect.apply(r14, r0, [r12, r9]);
      r4.footer = r9;
      r9 = r8.jsx;
      r7 = r7[6];
      r8 = r7.default;
      r7 = {style: null, children: null};
      r12 = r10.message;
      r10 = [];
      r10[0] = r12;
      r12 = {color: null};
      r13 = r13.textSecondary;
      r12.color = r13;
      r10[1] = r12;
      r7.style = r10;
      r10 = "localAgentSetup.unsavedMessage";
      r10 = Reflect.apply(r11, r0, [r10]);
      r7.children = r10;
      r7 = Reflect.apply(r9, r0, [r8, r7]);
      r4.children = r7;
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      return r4;
    }, env);
  }

  // F25371
  function make25371(env) {
    return H.capture(function fn25371() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[0];
      r3 = r4.register;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = make33133(r1);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r1 = make33134(r1);
      return r1;
    }, env);
  }

  // F25372 · onCancel
  function make25372(env) {
    return H.capture(function onCancel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[0];
      r3 = r3.busy;
      if (!(r3)) {
        r3 = r2[2];
        if (!(r3)) {
          r2 = r2[1];
          r1 = false;
          r0 = void 0;
          r2 = Reflect.apply(r2, r0, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25373 · onPress
  function make25373(env) {
    return H.capture(function onPress() {
      const value = env[7];
      value();
      return void 0;
    }, env);
  }

  // F25374 · onPress
  function make25374(env) {
    return H.capture(function onPress() {
      const value = env[6];
      value();
      return void 0;
    }, env);
  }

  // F25375 · onPress
  function make25375(env) {
    return H.capture(function onPress() {
      const value = env[1];
      return value(false);
    }, env);
  }

  // F33133 · request
  function make33133(env) {
    return H.capture(function request() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[4];
      r4 = r3.current;
      r3 = r4.busy;
      if (!(r3)) {
        r3 = r2[5];
        r3 = r3.current;
        if (!(r3)) {
          r5 = r4.onBeforeLeave;
          r0 = null;
          r1 = r5 == r0;
          r0 = void 0;
          r3 = void 0;
          if (!(r1)) {
            r3 = Reflect.apply(r5, r4, []);
          }
          if (!(r3)) {
            r3 = r4.dirty;
            if (!(r3)) {
              r3 = r4.onLeave;
              r3 = Reflect.apply(r3, r4, []);
            } else {
              r2 = r2[1];
              r1 = true;
              r2 = Reflect.apply(r2, r0, [r1]);
            }
            return r0;
          }
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33134
  function make33134(env) {
    return H.capture(function fn33134() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r3 = r4.register;
      r0 = null;
      r1 = r3 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = Reflect.apply(r3, r4, [r0]);
      }
      return r2;
    }, env);
  }

  // F33135
  function make33135(env) {
    return H.capture(function fn33135() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make37098(scope));
    }, env);
  }

  // F33136 · discard
  function make33136(env) {
    return H.capture(function discard() {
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

  // F33137
  function make33137(env) {
    return H.capture(function fn33137() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make37099(scope));
    }, env);
  }

  // F33138 · save
  function make33138(env) {
    return H.capture(function save() {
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

  // F37098 · ?anon_0_
  function make37098(env) {
    return H.capture(function fn37098() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 503; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = true;
              r12 = void 0;
              r11 = null;
              r10 = env.p;
              r9 = r10.p;
              r8 = false;
              if (r15 === r7) { block = 469; continue; }
            case 59:
              handler = 434;
              r2 = r4;
              r1[4] = r4;
              r15 = r1[1];
              if (r14 === r15) { block = 275; continue; }
              if (r5 === r15) { block = 235; continue; }
              if (r3 === r5) { block = 226; continue; }
              if (r3 === r4) { block = 176; continue; }
              r15 = r1[0];
              r15 = r15.p;
              r16 = r15[1];
              r16 = Reflect.apply(r16, r12, [r8]);
              r16 = r15[0];
              r15 = r16.onLeave;
              r15 = Reflect.apply(r15, r16, []);
              r1[3] = r14;
              r15 = r1[0];
              r15 = r15.p;
              r16 = r15[5];
              r16.current = r8;
              r15 = r15[3];
              r15 = Reflect.apply(r15, r12, [r8]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 176:
              handler = 434;
              r1[3] = r14;
              r15 = r1[0];
              r15 = r15.p;
              r16 = r15[5];
              r16.current = r8;
              r15 = r15[3];
              r15 = Reflect.apply(r15, r12, [r8]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 226:
              handler = 434;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 235:
              handler = 434;
              r16 = r1[0];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r14;
              r16 = r16.p;
              r17 = r16[5];
              r17.current = r8;
              r16 = r16[3];
              r16 = Reflect.apply(r16, r12, [r8]);
              throw r15;
            case 275:
              handler = 434;
              if (r3 === r5) { block = 425; continue; }
              if (r3 === r4) { block = 406; continue; }
              r1[0] = r10;
              r15 = r9[5];
              r15 = r15.current;
              if (r15) { block = 387; continue; }
              r15 = r9[0];
              r15 = r15.busy;
              if (r15) { block = 387; continue; }
              r15 = r9[5];
              r15.current = r13;
              r15 = r9[3];
              r15 = Reflect.apply(r15, r12, [r13]);
              r1[3] = r5;
              r17 = r9[0];
              r15 = r17.onDiscard;
              r18 = r15 == r11;
              r16 = void 0;
              if (r18) { block = 360; continue; }
              r16 = Reflect.apply(r15, r17, []);
            case 360:
              handler = 434;
              r1[1] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 387:
              handler = 434;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 406:
              handler = 434;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 425:
              handler = 434;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 434:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[2] = r15;
              r15 = r1[3];
              if (r14 === r15) { block = 460; continue; }
              r1[1] = r5;
              block = 59; continue;
            case 460:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 469:
              handler = -1;
              if (r3 === r5) { block = 501; continue; }
              if (r3 === r4) { block = 489; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 489:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 501:
              handler = -1;
              throw r0;
            case 503:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37099 · ?anon_0_
  function make37099(env) {
    return H.capture(function fn37099() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 444; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = true;
              r11 = env.p;
              r10 = r11.p;
              r9 = false;
              r8 = void 0;
              if (r14 === r7) { block = 410; continue; }
            case 57:
              handler = 375;
              r2 = r4;
              r1[4] = r4;
              r14 = r1[1];
              if (r13 === r14) { block = 229; continue; }
              if (r5 === r14) { block = 198; continue; }
              if (r3 === r5) { block = 189; continue; }
              if (r3 === r4) { block = 148; continue; }
              if (!r0) { block = 107; continue; }
              r14 = r1[0];
              r14 = r14.p;
              r14 = r14[1];
              r14 = Reflect.apply(r14, r8, [r9]);
            case 107:
              handler = 375;
              r1[3] = r13;
              r14 = r1[0];
              r14 = r14.p;
              r14 = r14[5];
              r14.current = r9;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 148:
              handler = 375;
              r1[3] = r13;
              r14 = r1[0];
              r14 = r14.p;
              r14 = r14[5];
              r14.current = r9;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 189:
              handler = 375;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 198:
              handler = 375;
              r15 = r1[0];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r13;
              r15 = r15.p;
              r15 = r15[5];
              r15.current = r9;
              throw r14;
            case 229:
              handler = 375;
              if (r3 === r5) { block = 366; continue; }
              if (r3 === r4) { block = 347; continue; }
              r1[0] = r11;
              r14 = r10[5];
              r14 = r14.current;
              if (r14) { block = 328; continue; }
              r15 = r10[0];
              r14 = r15.busy;
              if (r14) { block = 328; continue; }
              r14 = r15.canSave;
              if (!r14) { block = 328; continue; }
              r14 = r10[5];
              r14.current = r12;
              r1[3] = r5;
              r14 = r15.onSave;
              r15 = Reflect.apply(r14, r15, []);
              r1[1] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 328:
              handler = 375;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 347:
              handler = 375;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 366:
              handler = 375;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 375:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 401; continue; }
              r1[1] = r5;
              block = 57; continue;
            case 401:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 410:
              handler = -1;
              if (r3 === r5) { block = 442; continue; }
              if (r3 === r4) { block = 430; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 430:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 442:
              handler = -1;
              throw r0;
            case 444:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2081(void 0);
};
