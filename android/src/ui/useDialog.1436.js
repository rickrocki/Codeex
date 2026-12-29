// Metro 1436 · useDialog
module.exports = function(H) {
  // F1437
  function make1437(env) {
    return H.capture(function module1436(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DialogProvider = make10026(scope);
      exports.useDialog = make10027(scope);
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
      const get_createContext = value4.createContext;
      const value9 = get_createContext(null);
      scope[5] = value9;
      const value10 = {confirm: null, notice: null};
      value10.confirm = make10028(void 0);
      value10.notice = make10029(void 0);
      scope[6] = value10;
      return void 0;
    }, env);
  }

  // F10026 · DialogProvider
  function make10026(env) {
    return H.capture(function DialogProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r12 = env;
      r3 = H.scope(env);
      r4 = arg1;
      r14 = r4.children;
      r0 = void 0;
      r3[0] = r0;
      r3[1] = r0;
      r3[2] = r0;
      r3[3] = r0;
      r3[4] = r0;
      r3[5] = r0;
      r3[6] = r0;
      r3[7] = r0;
      r3[8] = r0;
      r3[9] = r0;
      r3[10] = r0;
      r8 = r12[0];
      r7 = r12[1];
      r4 = r7[5];
      r4 = Reflect.apply(r8, r0, [r4]);
      r4 = r4.useT;
      r5 = Reflect.apply(r4, r0, []);
      r3[0] = r5;
      r4 = r12[2];
      r9 = r4.useState;
      r6 = [];
      r9 = Reflect.apply(r9, r0, [r6]);
      r11 = r9;
      r6 = H.begin(r11);
      r9 = r11;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r10 = r6;
      r1 = r10 === r0;
      r10 = void 0;
      if (!(r1)) {
        r10 = r9;
      }
      r3[1] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
        r13 = r6;
        r2 = r13 === r0;
        r9 = void 0;
        r1 = r2;
        if (!(r2)) {
          r9 = r11;
          r1 = r2;
        }
      }
      r3[2] = r9;
      if (!(r1)) {
        H.close(r6, false);
      }
      r9 = r4.useRef;
      r6 = [];
      r6 = Reflect.apply(r9, r0, [r6]);
      r3[3] = r6;
      r6.current = r10;
      r11 = r4.useEffect;
      r9 = [];
      r6 = make22467(r3);
      r6 = Reflect.apply(r11, r0, [r6, r9]);
      r11 = r4.useCallback;
      r9 = [];
      r6 = make22468(r3);
      r9 = Reflect.apply(r11, r0, [r6, r9]);
      r3[4] = r9;
      r13 = r4.useCallback;
      r11 = [];
      r6 = make22469(r3);
      r6 = Reflect.apply(r13, r0, [r6, r11]);
      r3[5] = r6;
      r15 = r4.useCallback;
      r13 = [];
      r13[0] = r10;
      r11 = make22470(r3);
      r13 = Reflect.apply(r15, r0, [r11, r13]);
      r3[6] = r13;
      r16 = r4.useCallback;
      r15 = [];
      r15[0] = r13;
      r11 = make22471(r3);
      r11 = Reflect.apply(r16, r0, [r11, r15]);
      r3[7] = r11;
      r16 = r4.useCallback;
      r15 = [];
      r15[0] = r13;
      r15[1] = r10;
      r13 = make22472(r3);
      r16 = Reflect.apply(r16, r0, [r13, r15]);
      r3[8] = r16;
      r10 = r10[0];
      r1 = null;
      if (!(!(r10 == r1))) {
        r10 = null;
      }
      r3[9] = r10;
      r13 = r7[6];
      r13 = Reflect.apply(r8, r0, [r13]);
      r13 = r13.useGlobalDialogOpen;
      r2 = r10 !== r1;
      r13 = Reflect.apply(r13, r0, [r2]);
      r13 = r4.useRef;
      r13 = Reflect.apply(r13, r0, [r1]);
      r3[10] = r13;
      r17 = r4.useEffect;
      r15 = [];
      r15[0] = r10;
      r13 = make22473(r3);
      r13 = Reflect.apply(r17, r0, [r13, r15]);
      r15 = r4.useMemo;
      r13 = [];
      r13[0] = r10;
      r13[1] = r11;
      r13[2] = r16;
      r13[3] = r5;
      r5 = make22474(r3);
      r13 = Reflect.apply(r15, r0, [r5, r13]);
      r5 = r4.useMemo;
      r4 = [];
      r4[0] = r9;
      r4[1] = r6;
      r3 = make22475(r3);
      r6 = Reflect.apply(r5, r0, [r3, r4]);
      r9 = r12[4];
      r5 = r9.jsxs;
      r3 = r12[5];
      r4 = r3.Provider;
      r3 = {value: null, children: null};
      r3.value = r6;
      r6 = [];
      r6[0] = r14;
      r15 = r9.jsx;
      r12 = r12[3];
      r14 = r12.default;
      r12 = {suspended: null};
      r12.suspended = r2;
      r12 = Reflect.apply(r15, r0, [r14, r12]);
      r6[1] = r12;
      r9 = r9.jsx;
      r7 = r7[9];
      r7 = Reflect.apply(r8, r0, [r7]);
      r8 = r7.AppDialog;
      r7 = {visible: null, title: null, image: null, message: null, actions: null, onCancel: null, dismissible: null};
      r7.visible = r2;
      r12 = "";
      if (r10) {
        r14 = r10.options;
        r12 = r14.title;
      }
      r7.title = r12;
      r2 = r10 == r1;
      r15 = void 0;
      if (!(r2)) {
        r15 = r10.kind;
      }
      r12 = "notice";
      r14 = void 0;
      if (!(!(r15 === r12))) {
        r15 = r10.options;
        r14 = r15.image;
      }
      r7.image = r14;
      r14 = void 0;
      if (r10) {
        r15 = r10.options;
        r14 = r15.message;
      }
      r7.message = r14;
      r7.actions = r13;
      r7.onCancel = r11;
      r1 = r10 == r1;
      r11 = void 0;
      if (!(r1)) {
        r11 = r10.kind;
      }
      r1 = r11 !== r12;
      if (!(r1)) {
        r10 = r10.options;
        r10 = r10.dismissible;
        r2 = false;
        r1 = r10 !== r2;
      }
      r7.dismissible = r1;
      r7 = Reflect.apply(r9, r0, [r8, r7]);
      r6[2] = r7;
      r3.children = r6;
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      return r3;
    }, env);
  }

  // F10027 · useDialog
  function make10027(env) {
    return H.capture(function useDialog() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = r2[2];
      r3 = r1.useContext;
      r1 = r2[5];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[6];
      }
      return r1;
    }, env);
  }

  // F10028 · confirm
  function make10028(env) {
    return H.capture(function confirm() {
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      return Reflect.apply(get_resolve, global_Promise, [false]);
    }, env);
  }

  // F10029 · notice
  function make10029(env) {
    return H.capture(function notice() {
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      return Reflect.apply(get_resolve, global_Promise, []);
    }, env);
  }

  // F22467
  function make22467(env) {
    return H.capture(function fn22467() {
      return make31637(env);
    }, env);
  }

  // F22468
  function make22468(env) {
    return H.capture(function fn22468(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_Promise = H.globalValue("Promise");
      const value = make31638(scope);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F22469
  function make22469(env) {
    return H.capture(function fn22469(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_Promise = H.globalValue("Promise");
      const value = make31639(scope);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F22470
  function make22470(env) {
    return H.capture(function fn22470(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[1];
      r3 = r2[0];
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r2 = r1[2];
      r1 = make31640(r0);
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r3.kind;
      r1 = "confirm";
      if (!(r2 === r1)) {
        r1 = r3.resolve;
        r1 = Reflect.apply(r1, r3, []);
      } else {
        r2 = arg1;
        r1 = r3.resolve;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      return r0;
    }, env);
  }

  // F22471
  function make22471(env) {
    return H.capture(function fn22471() {
      const value = env[6];
      return value(false);
    }, env);
  }

  // F22472
  function make22472(env) {
    return H.capture(function fn22472() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[1];
      r3 = r3[0];
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r5 = void 0;
      if (!(r1)) {
        r5 = r3.kind;
      }
      r4 = "notice";
      if (!(!(r5 === r4))) {
        r4 = r3.options;
        r4 = r4.onAction;
        if (r4) {
          r4 = r3.options;
          r3 = r4.onAction;
          r3 = Reflect.apply(r3, r4, []);
        }
      }
      r2 = r2[6];
      r1 = true;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F22473
  function make22473(env) {
    return H.capture(function fn22473() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[9];
      r0 = null;
      if (!(r2 === r0)) {
        r4 = r1[10];
        r1 = r4.current;
        if (!(r1 === r2)) {
          r1 = env.p;
          r3 = r1[0];
          r1 = r1[1];
          r5 = r1[7];
          r0 = void 0;
          r5 = Reflect.apply(r3, r0, [r5]);
          r5 = r5.isScreenReaderOn;
          r5 = Reflect.apply(r5, r0, []);
          if (r5) {
            r4.current = r2;
            r4 = r2.options;
            r4 = r4.title;
            r5 = [];
            r5[0] = r4;
            r2 = r2.options;
            r2 = r2.message;
            r5[1] = r2;
            r4 = r5.filter;
            r2 = globalThis;
            r2 = H.globalValue("Boolean");
            r5 = Reflect.apply(r4, r5, [r2]);
            r4 = r5.join;
            r2 = "，";
            r2 = Reflect.apply(r4, r5, [r2]);
            r1 = r1[8];
            r1 = Reflect.apply(r3, r0, [r1]);
            r1 = r1.announceForScreenReader;
            r1 = Reflect.apply(r1, r0, [r2]);
            return r0;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22474
  function make22474(env) {
    return H.capture(function fn22474() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r6 = r4[9];
      if (!(r6)) {
        r2 = [];
        return r2;
      }
      r3 = r6.kind;
      r2 = "confirm";
      if (!(r3 === r2)) {
        r2 = r6.options;
        r2 = r2.closeText;
        r0 = null;
        if (!(!(r2 == r0))) {
          r5 = r4[0];
          r3 = "common.gotIt";
          r0 = void 0;
          r2 = Reflect.apply(r5, r0, [r3]);
        }
        r3 = r6.options;
        r3 = r3.actionText;
        if (!(r3)) {
          r5 = {text: null, variant: "primary", onPress: null};
          r5.text = r2;
          r3 = r4[7];
          r5.onPress = r3;
          r3 = [];
          r3[0] = r5;
          return r3;
        }
        r3 = {text: null, variant: "ghost", onPress: null};
        r3.text = r2;
        r2 = r4[7];
        r3.onPress = r2;
        r2 = [];
        r2[0] = r3;
        r3 = {text: null, variant: "primary", onPress: null};
        r5 = r6.options;
        r5 = r5.actionText;
        r3.text = r5;
        r5 = r4[8];
        r3.onPress = r5;
        r2[1] = r3;
        return r2;
      }
      r2 = r6.options;
      r2 = r2.cancelText;
      r0 = null;
      if (!(!(r2 == r0))) {
        r5 = r4[0];
        r3 = "common.cancel";
        r1 = void 0;
        r2 = Reflect.apply(r5, r1, [r3]);
      }
      r3 = {text: null, variant: "ghost", onPress: null};
      r3.text = r2;
      r2 = r4[7];
      r3.onPress = r2;
      r2 = [];
      r2[0] = r3;
      r3 = r6.options;
      r5 = r3.confirmText;
      if (!(!(r5 == r0))) {
        r7 = r4[0];
        r3 = "common.confirm";
        r1 = void 0;
        r5 = Reflect.apply(r7, r1, [r3]);
      }
      r3 = {text: null, variant: null};
      r3.text = r5;
      r5 = r6.options;
      r7 = r5.destructive;
      r5 = "primary";
      if (r7) {
        r5 = "danger";
      }
      r3.variant = r5;
      r5 = r6.options;
      r5 = r5.destructive;
      if (!(r5)) {
        r5 = {};
      } else {
        r6 = r6.options;
        r11 = r6.confirmText;
        if (!(!(r11 == r0))) {
          r7 = r4[0];
          r6 = "common.confirm";
          r0 = void 0;
          r11 = Reflect.apply(r7, r0, [r6]);
        }
        r6 = {accessibilityLabel: null};
        r8 = r4[0];
        r7 = "browser.announce.irreversible";
        r0 = void 0;
        r10 = Reflect.apply(r8, r0, [r7]);
        r7 = globalThis;
        r7 = H.globalValue("HermesInternal");
        r9 = r7.concat;
        r8 = "，";
        r7 = "";
        r7 = Reflect.apply(r9, r7, [r11, r8, r10]);
        r6.accessibilityLabel = r7;
        r5 = r6;
      }
      r14 = r3;
      r13 = r5;
      r5 = H.spread(r14, r13);
      r4 = r4[8];
      H.own(r3, "onPress", r4);
      r2[1] = r3;
      return r2;
    }, env);
  }

  // F22475
  function make22475(env) {
    return H.capture(function fn22475() {
      const value = {confirm: null, notice: null};
      const value2 = env[4];
      value.confirm = value2;
      const value3 = env[5];
      value.notice = value3;
      return value;
    }, env);
  }

  // F31637
  function make31637(env) {
    return H.capture(function fn31637() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r6 = void 0;
              r2 = r1[3];
              r2 = r2.current;
              r5 = r2;
              r3 = H.begin(r5);
              r4 = false;
              r2 = "confirm";
            case 28:
              handler = -1;
              r7 = r5;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r8 = r3;
              if (r8 === r0) { block = 90; continue; }
              handler = 83;
              r6 = r7;
              r7 = r7.kind;
              if (r7 === r2) { block = 68; continue; }
              r8 = r6;
              r7 = r8.resolve;
              r7 = Reflect.apply(r7, r8, []);
              block = 81; continue;
            case 68:
              handler = 83;
              r8 = r6;
              r7 = r8.resolve;
              r7 = Reflect.apply(r7, r8, [r4]);
            case 81:
              handler = 83;
              block = 28; continue;
            case 83:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 90:
              handler = -1;
              r2 = r1[3];
              r1 = [];
              r2.current = r1;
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

  // F31638
  function make31638(env) {
    return H.capture(function fn31638(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[2];
      const value2 = make36446(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F31639
  function make31639(env) {
    return H.capture(function fn31639(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[2];
      const value2 = make36447(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F31640
  function make31640(env) {
    return H.capture(function fn31640(arg1) {
      const get_slice = arg1.slice;
      return Reflect.apply(get_slice, arg1, [1]);
    }, env);
  }

  // F36446
  function make36446(env) {
    return H.capture(function fn36446(arg1) {
      const value = [];
      const value2 = H.append(value, arg1, 0);
      const value3 = {kind: "confirm", options: null, resolve: null};
      const get_p = env.p;
      const value4 = get_p[0];
      value3.options = value4;
      const value5 = env[0];
      value3.resolve = value5;
      H.own(value, value2, value3, true);
      return value;
    }, env);
  }

  // F36447
  function make36447(env) {
    return H.capture(function fn36447(arg1) {
      const value = [];
      const value2 = H.append(value, arg1, 0);
      const value3 = {kind: "notice", options: null, resolve: null};
      const get_p = env.p;
      const value4 = get_p[0];
      value3.options = value4;
      const value5 = env[0];
      value3.resolve = value5;
      H.own(value, value2, value3, true);
      return value;
    }, env);
  }

  return make1437(void 0);
};
