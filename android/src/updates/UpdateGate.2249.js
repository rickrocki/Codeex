// Metro 2249 · UpdateGate
module.exports = function(H) {
  // F2250
  function make2250(env) {
    return H.capture(function module2249(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15797(scope);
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
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value10;
      const value11 = dependencies[5];
      const imported7 = metroRequire(value11);
      scope[5] = imported7;
      scope[6] = 3000;
      scope[7] = 1800000;
      return void 0;
    }, env);
  }

  // F15797 · UpdateGate
  function make15797(env) {
    return H.capture(function UpdateGate() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r7 = H.scope(env);
            r10 = r4[0];
            r6 = r4[1];
            r5 = r6[6];
            r0 = void 0;
            r5 = Reflect.apply(r10, r0, [r5]);
            r5 = r5.useUpdateCheck;
            r5 = Reflect.apply(r5, r0, []);
            r8 = r5.info;
            r7[0] = r8;
            r14 = r5.checking;
            r7[1] = r14;
            r11 = r5.check;
            r7[2] = r11;
            r5 = r5.clear;
            r7[3] = r5;
            r13 = r4[3];
            r5 = r13.useRef;
            r5 = Reflect.apply(r5, r0, [r8]);
            r7[4] = r5;
            r5 = r13.useRef;
            r5 = Reflect.apply(r5, r0, [r14]);
            r7[5] = r5;
            r15 = r13.useSyncExternalStore;
            r5 = r6[7];
            r5 = Reflect.apply(r10, r0, [r5]);
            r12 = r5.subscribeDismissedUpdate;
            r5 = r6[7];
            r5 = Reflect.apply(r10, r0, [r5]);
            r9 = r5.getDismissedUpdate;
            r5 = r6[7];
            r5 = Reflect.apply(r10, r0, [r5]);
            r5 = r5.getDismissedUpdate;
            r12 = Reflect.apply(r15, r0, [r12, r9, r5]);
            r7[6] = r12;
            r16 = r13.useSyncExternalStore;
            r5 = r6[8];
            r5 = Reflect.apply(r10, r0, [r5]);
            r15 = r5.subscribeUpdateModalRequest;
            r5 = r6[8];
            r5 = Reflect.apply(r10, r0, [r5]);
            r9 = r5.getUpdateModalRequested;
            r5 = r6[8];
            r5 = Reflect.apply(r10, r0, [r5]);
            r5 = r5.getUpdateModalRequested;
            r5 = Reflect.apply(r16, r0, [r15, r9, r5]);
            r9 = r13.useState;
            r3 = null;
            r9 = Reflect.apply(r9, r0, [r3]);
            r17 = r9;
            r15 = H.begin(r17);
            r9 = r17;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r9 = r15;
            r1 = r9 === r0;
            r9 = void 0;
            if (r1) { block = 267; continue; }
            r9 = r16;
          case 267:
            r16 = void 0;
            if (r1) { block = 297; continue; }
            step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
            r18 = r15;
            r2 = r18 === r0;
            r16 = void 0;
            r1 = r2;
            if (r2) { block = 297; continue; }
            r16 = r17;
            r1 = r2;
          case 297:
            r7[7] = r16;
            if (r1) { block = 307; continue; }
            H.close(r15, false);
          case 307:
            r17 = r13.useEffect;
            r16 = [];
            r16[0] = r8;
            r15 = make26192(r7);
            r15 = Reflect.apply(r17, r0, [r15, r16]);
            r16 = r13.useEffect;
            r15 = [];
            r15[0] = r14;
            r14 = make26193(r7);
            r14 = Reflect.apply(r16, r0, [r14, r15]);
            r16 = r13.useEffect;
            r15 = [];
            r14 = make26194(r4);
            r14 = Reflect.apply(r16, r0, [r14, r15]);
            r16 = r13.useCallback;
            r15 = [];
            r15[0] = r11;
            r14 = make26195(r7);
            r14 = Reflect.apply(r16, r0, [r14, r15]);
            r7[8] = r14;
            r16 = r13.useEffect;
            r15 = [];
            r15[0] = r14;
            r14 = make26196(r7);
            r14 = Reflect.apply(r16, r0, [r14, r15]);
            r15 = r13.useEffect;
            r14 = [];
            r14[0] = r11;
            r11 = make26197(r7);
            r11 = Reflect.apply(r15, r0, [r11, r14]);
            r15 = r13.useEffect;
            r14 = [];
            r11 = make26198(r4);
            r11 = Reflect.apply(r15, r0, [r11, r14]);
            r15 = r13.useEffect;
            r14 = [];
            r11 = make26199(r4);
            r11 = Reflect.apply(r15, r0, [r11, r14]);
            r11 = r6[16];
            r11 = Reflect.apply(r10, r0, [r11]);
            r15 = r11.useAppInterval;
            r1 = r4[7];
            r14 = "feedback-replies";
            r11 = make26200(r4);
            r11 = Reflect.apply(r15, r0, [r1, r11, r14]);
            r15 = r13.useEffect;
            r14 = [];
            r14[0] = r8;
            r14[1] = r12;
            r11 = make26201(r7);
            r11 = Reflect.apply(r15, r0, [r11, r14]);
            r14 = r13.useState;
            r11 = r6[18];
            r11 = Reflect.apply(r10, r0, [r11]);
            r11 = r11.currentLoadBudget;
            r11 = Reflect.apply(r14, r0, [r11]);
            r16 = r11;
            r14 = H.begin(r16);
            r11 = r16;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r11 = r14;
            r1 = r11 === r0;
            r11 = void 0;
            if (r1) { block = 609; continue; }
            r11 = r15;
          case 609:
            r7[9] = r11;
            r15 = void 0;
            if (r1) { block = 643; continue; }
            step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
            r17 = r14;
            r2 = r17 === r0;
            r15 = void 0;
            r1 = r2;
            if (r2) { block = 643; continue; }
            r15 = r16;
            r1 = r2;
          case 643:
            r7[10] = r15;
            if (r1) { block = 653; continue; }
            H.close(r14, false);
          case 653:
            r16 = r13.useEffect;
            r15 = [];
            r14 = make26202(r7);
            r14 = Reflect.apply(r16, r0, [r14, r15]);
            r14 = r13.useEffect;
            r13 = [];
            r13[0] = r8;
            r13[1] = r11;
            r11 = make26203(r7);
            r11 = Reflect.apply(r14, r0, [r11, r13]);
            if (!r8) { block = 833; continue; }
            r11 = r6[7];
            r11 = Reflect.apply(r10, r0, [r11]);
            r11 = r11.isUpdateDismissed;
            r11 = Reflect.apply(r11, r0, [r8, r12]);
            if (r11) { block = 833; continue; }
            if (r9 === r3) { block = 759; continue; }
            r6 = r6[7];
            r6 = Reflect.apply(r10, r0, [r6]);
            r6 = r6.updateDismissKey;
            r6 = Reflect.apply(r6, r0, [r8]);
            if (r9 === r6) { block = 831; continue; }
          case 759:
            if (r5) { block = 773; continue; }
            r5 = r8.forceUpdate;
            if (r5) { block = 773; continue; }
            return r3;
          case 773:
            r5 = r4[5];
            r6 = r5.jsx;
            r4 = r4[4];
            r5 = r4.default;
            r4 = {info: null, onClose: null, onBackgroundClose: null};
            r4.info = r8;
            r8 = make26204(r7);
            r4.onClose = r8;
            r7 = make26205(r7);
            r4.onBackgroundClose = r7;
            r4 = Reflect.apply(r6, r0, [r5, r4]);
            return r4;
          case 831:
            return r3;
          case 833:
            return r3;
        }
      }
    }, env);
  }

  // F26192
  function make26192(env) {
    return H.capture(function fn26192() {
      const value = env[4];
      const value2 = env[0];
      value.current = value2;
      return void 0;
    }, env);
  }

  // F26193
  function make26193(env) {
    return H.capture(function fn26193() {
      const value = env[5];
      const value2 = env[1];
      value.current = value2;
      return void 0;
    }, env);
  }

  // F26194
  function make26194(env) {
    return H.capture(function fn26194() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_loadDismissedUpdate = value4.loadDismissedUpdate;
      get_loadDismissedUpdate();
      return void 0;
    }, env);
  }

  // F26195
  function make26195(env) {
    return H.capture(function fn26195() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env.p;
      r4 = r2[0];
      r3 = r2[1];
      r2 = r3[9];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.isAppActive;
      r2 = Reflect.apply(r2, r0, []);
      if (r2) {
        r2 = env;
        r5 = r2[4];
        r5 = r5.current;
        if (!(r5)) {
          r5 = r2[5];
          r6 = r5.current;
          if (!(r6)) {
            r1 = true;
            r5.current = r1;
            r3 = r3[10];
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.getUpdateServer;
            r5 = Reflect.apply(r3, r0, []);
            r4 = r5.then;
            r3 = make33614(r2);
            r5 = Reflect.apply(r4, r5, [r3]);
            r4 = r5.catch;
            r3 = make33615(r0);
            r4 = Reflect.apply(r4, r5, [r3]);
            r3 = r4.finally;
            r2 = make33616(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r0;
          }
        }
      }
      return r0;
    }, env);
  }

  // F26196
  function make26196(env) {
    return H.capture(function fn26196() {
      const scope = H.scope(env);
      const global_setTimeout = H.globalValue("setTimeout");
      const get_p = env.p;
      const value = get_p[6];
      const value2 = make33617(env);
      const value3 = global_setTimeout(value2, value);
      scope[0] = value3;
      return make33618(scope);
    }, env);
  }

  // F26197
  function make26197(env) {
    return H.capture(function fn26197() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_subscribeUpdateCheckRequest = value4.subscribeUpdateCheckRequest;
      const value5 = make33619(env);
      return get_subscribeUpdateCheckRequest(value5);
    }, env);
  }

  // F26198
  function make26198(env) {
    return H.capture(function fn26198() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_startFeedbackLive = value4.startFeedbackLive;
      return get_startFeedbackLive();
    }, env);
  }

  // F26199
  function make26199(env) {
    return H.capture(function fn26199() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[0];
      r2 = r2[1];
      r4 = r2[9];
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r4]);
      r4 = r4.isAppActive;
      r4 = Reflect.apply(r4, r0, []);
      if (!(r4)) {
        return r0;
      }
      r2 = r2[15];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.refreshFeedbackIfDue;
      r2 = globalThis;
      r4 = H.globalValue("Date");
      r2 = r4.now;
      r2 = Reflect.apply(r2, r4, []);
      r1 = true;
      r2 = Reflect.apply(r3, r0, [r2, r1]);
      return r0;
    }, env);
  }

  // F26200
  function make26200(env) {
    return H.capture(function fn26200() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[15];
      const value4 = value(value3);
      const get_refreshFeedbackIfDue = value4.refreshFeedbackIfDue;
      get_refreshFeedbackIfDue();
      return void 0;
    }, env);
  }

  // F26201
  function make26201(env) {
    return H.capture(function fn26201() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r4 = r1[0];
      if (r4) {
        r2 = r4.forceUpdate;
        if (!(r2)) {
          r2 = env.p;
          r5 = r2[0];
          r3 = r2[1];
          r2 = r3[7];
          r0 = void 0;
          r2 = Reflect.apply(r5, r0, [r2]);
          r2 = r2.isUpdateDismissed;
          r1 = r1[6];
          r1 = Reflect.apply(r2, r0, [r4, r1]);
          if (!(r1)) {
            r1 = r3[17];
            r1 = Reflect.apply(r5, r0, [r1]);
            r2 = r1.showUpdateBubble;
            r1 = {versionName: null, dismissKey: null};
            r6 = r4.versionName;
            r1.versionName = r6;
            r3 = r3[7];
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.updateDismissKey;
            r3 = Reflect.apply(r3, r0, [r4]);
            r1.dismissKey = r3;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r0;
          }
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26202
  function make26202(env) {
    return H.capture(function fn26202() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[18];
      const value4 = value(value3);
      const get_subscribeLoadBudget = value4.subscribeLoadBudget;
      const value5 = env[10];
      return get_subscribeLoadBudget(value5);
    }, env);
  }

  // F26203
  function make26203(env) {
    return H.capture(function fn26203() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = r1[0];
      if (r3) {
        r4 = r3.kind;
        r2 = "ota";
        if (!(!(r4 === r2))) {
          r1 = r1[9];
          r1 = r1.allowBackgroundDownload;
          if (r1) {
            r1 = env.p;
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[19];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r2 = r1.ensureDownloaded;
            r1 = make33620(r0);
            r3 = Reflect.apply(r2, r0, [r3, r1]);
            r2 = r3.catch;
            r1 = make33621(r0);
            r1 = Reflect.apply(r2, r3, [r1]);
            return r0;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26204 · onClose
  function make26204(env) {
    return H.capture(function onClose() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_clearUpdateModalRequest = value4.clearUpdateModalRequest;
      get_clearUpdateModalRequest();
      const value5 = value2[7];
      const value6 = value(value5);
      const get_dismissUpdate = value6.dismissUpdate;
      const value7 = value2[7];
      const value8 = value(value7);
      const get_updateDismissKey = value8.updateDismissKey;
      const value9 = env[0];
      const value10 = get_updateDismissKey(value9);
      get_dismissUpdate(value10);
      const value11 = env[3];
      value11();
      return void 0;
    }, env);
  }

  // F26205 · onBackgroundClose
  function make26205(env) {
    return H.capture(function onBackgroundClose() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_clearUpdateModalRequest = value4.clearUpdateModalRequest;
      get_clearUpdateModalRequest();
      const value5 = env[7];
      const value6 = value2[7];
      const value7 = value(value6);
      const get_updateDismissKey = value7.updateDismissKey;
      const value8 = env[0];
      const value9 = get_updateDismissKey(value8);
      value5(value9);
      return void 0;
    }, env);
  }

  // F33614
  function make33614(env) {
    return H.capture(function fn33614(arg1) {
      const value = env[2];
      const value2 = {silent: true};
      return value(arg1, value2);
    }, env);
  }

  // F33615
  function make33615(env) {
    return H.capture(function fn33615(arg1) {
      const global_console = H.globalValue("console");
      const get_warn = global_console.warn;
      return Reflect.apply(get_warn, global_console, ["[updates] 自动检查失败:", arg1]);
    }, env);
  }

  // F33616
  function make33616(env) {
    return H.capture(function fn33616() {
      const value = env[5];
      value.current = false;
      return void 0;
    }, env);
  }

  // F33617
  function make33617(env) {
    return H.capture(function fn33617() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r3 = r1[9];
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r3 = r3.isAppActive;
      r3 = Reflect.apply(r3, r0, []);
      if (r3) {
        r1 = r1[11];
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = r1.refreshAnnouncements;
        r1 = Reflect.apply(r1, r0, []);
      }
      r1 = env;
      r1 = r1[8];
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F33618
  function make33618(env) {
    return H.capture(function fn33618() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      global_clearTimeout(value);
      return void 0;
    }, env);
  }

  // F33619
  function make33619(env) {
    return H.capture(function fn33619() {
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make37292(env);
      const value3 = get_default(value2);
      value3();
      return void 0;
    }, env);
  }

  // F33620
  function make33620(env) {
    return H.capture(function fn33620() {
      return void 0;
    }, env);
  }

  // F33621
  function make33621(env) {
    return H.capture(function fn33621(arg1) {
      return void 0;
    }, env);
  }

  // F37292
  function make37292(env) {
    return H.capture(function fn37292() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38523(scope));
    }, env);
  }

  // F38523 · ?anon_0_
  function make38523(env) {
    return H.capture(function fn38523() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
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
              if (r0 === r4) { block = 987; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = env.p;
              r16 = void 0;
              r15 = r17.p;
              r14 = globalThis;
              r13 = "update.checkFailedWith";
              r12 = 4;
              r11 = "update.upToDate";
              r10 = "update.checkFailedHint";
              r9 = "current";
              r8 = "update";
              if (r19 === r7) { block = 953; continue; }
            case 78:
              handler = 905;
              r2 = r4;
              r1[5] = r4;
              r19 = r1[4];
              if (r18 === r19) { block = 789; continue; }
              if (r5 === r19) { block = 741; continue; }
              if (r4 === r19) { block = 562; continue; }
              if (r7 === r19) { block = 421; continue; }
              if (r3 === r5) { block = 412; continue; }
              if (r3 === r4) { block = 354; continue; }
              r19 = r1[0];
              r19[1] = r0;
              r20 = r19[1];
              if (r20 === r8) { block = 310; continue; }
              r19 = r19[1];
              if (r19 === r9) { block = 236; continue; }
              r19 = r1[1];
              r21 = r19.p;
              r20 = r21[0];
              r19 = r21[1];
              r19 = r19[12];
              r19 = Reflect.apply(r20, r16, [r19]);
              r20 = r19.showToast;
              r19 = {text: null, tone: "warn"};
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[13];
              r21 = Reflect.apply(r22, r16, [r21]);
              r21 = r21.t;
              r21 = Reflect.apply(r21, r16, [r10]);
              r19.text = r21;
              r19 = Reflect.apply(r20, r16, [r19]);
              block = 345; continue;
            case 236:
              handler = 905;
              r19 = r1[1];
              r21 = r19.p;
              r20 = r21[0];
              r19 = r21[1];
              r19 = r19[12];
              r19 = Reflect.apply(r20, r16, [r19]);
              r20 = r19.showToast;
              r19 = {text: null};
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[13];
              r21 = Reflect.apply(r22, r16, [r21]);
              r21 = r21.t;
              r21 = Reflect.apply(r21, r16, [r11]);
              r19.text = r21;
              r19 = Reflect.apply(r20, r16, [r19]);
              block = 345; continue;
            case 310:
              handler = 905;
              r19 = r1[1];
              r19 = r19.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[8];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.requestUpdateModal;
              r19 = Reflect.apply(r19, r16, []);
            case 345:
              handler = 905;
              r1[3] = r5;
              block = 683; continue;
            case 354:
              handler = 905;
              r1[3] = r18;
              r19 = r1[1];
              r19 = r19.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[8];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.clearUpdateCheckRequest;
              r19 = Reflect.apply(r19, r16, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 412:
              handler = 905;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 421:
              handler = 905;
              if (r3 === r5) { block = 553; continue; }
              if (r3 === r4) { block = 495; continue; }
              r19 = r1[0];
              r20 = r1[1];
              r19[0] = r0;
              r21 = r20[2];
              r20 = r19[0];
              r19 = {silent: false};
              r20 = Reflect.apply(r21, r16, [r20, r19]);
              r1[4] = r12;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 495:
              handler = 905;
              r1[3] = r18;
              r19 = r1[1];
              r19 = r19.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[8];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.clearUpdateCheckRequest;
              r19 = Reflect.apply(r19, r16, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 553:
              handler = 905;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 562:
              handler = 905;
              r23 = r1[0];
              r19 = r1[1];
              r20 = r1[2];
              r6 = r20;
              r1[3] = r5;
              r23[2] = r20;
              r21 = r19.p;
              r20 = r21[0];
              r19 = r21[1];
              r19 = r19[12];
              r19 = Reflect.apply(r20, r16, [r19]);
              r20 = r19.showToast;
              r19 = {text: null, tone: "warn"};
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[13];
              r21 = Reflect.apply(r22, r16, [r21]);
              r22 = r21.t;
              r21 = {error: null};
              r24 = H.globalValue("String");
              r23 = r23[2];
              r23 = Reflect.apply(r24, r16, [r23]);
              r21.error = r23;
              r21 = Reflect.apply(r22, r16, [r13, r21]);
              r19.text = r21;
              r19 = Reflect.apply(r20, r16, [r19]);
            case 683:
              handler = 905;
              r1[3] = r18;
              r19 = r1[1];
              r19 = r19.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[8];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.clearUpdateCheckRequest;
              r19 = Reflect.apply(r19, r16, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 741:
              handler = 905;
              r20 = r1[1];
              r19 = r1[2];
              r6 = r19;
              r1[3] = r18;
              r20 = r20.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[8];
              r20 = Reflect.apply(r21, r16, [r20]);
              r20 = r20.clearUpdateCheckRequest;
              r20 = Reflect.apply(r20, r16, []);
              throw r19;
            case 789:
              handler = 905;
              if (r3 === r5) { block = 896; continue; }
              if (r3 === r4) { block = 877; continue; }
              r1[1] = r17;
              r19 = H.scope(null);
              r1[0] = r19;
              r19[0] = r16;
              r19[1] = r16;
              r1[3] = r4;
              r20 = r15[0];
              r19 = r15[1];
              r19 = r19[10];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.getUpdateServer;
              r20 = Reflect.apply(r19, r16, []);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 877:
              handler = 905;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 896:
              handler = 905;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 905:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[2] = r19;
              r19 = r1[3];
              if (r18 === r19) { block = 944; continue; }
              if (r5 === r19) { block = 935; continue; }
              r1[4] = r4;
              block = 78; continue;
            case 935:
              handler = -1;
              r1[4] = r5;
              block = 78; continue;
            case 944:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 953:
              handler = -1;
              if (r3 === r5) { block = 985; continue; }
              if (r3 === r4) { block = 973; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 973:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 985:
              handler = -1;
              throw r0;
            case 987:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2250(void 0);
};
