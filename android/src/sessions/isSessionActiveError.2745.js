// Metro 2745 · isSessionActiveError
module.exports = function(H) {
  // F2746
  function make2746(env) {
    return H.capture(function module2745(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make18176(void 0);
      const fn_isSessionActiveError = make18177(scope);
      scope[8] = fn_isSessionActiveError;
      const fn_activityKindsOf = make18178(scope);
      scope[9] = fn_activityKindsOf;
      const fn_sessionActiveConfirmOptions = make18180(scope);
      scope[10] = fn_sessionActiveConfirmOptions;
      scope[11] = make18182(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SESSION_ACTIVITY_LABELS = void 0;
      exports.activityKindsOf = fn_activityKindsOf;
      exports.activityText = make18179(scope);
      exports.archiveSessionFlow = make18181(scope);
      exports.isSessionActiveError = fn_isSessionActiveError;
      exports.sessionActiveConfirmOptions = fn_sessionActiveConfirmOptions;
      exports.sessionArchiveTexts = make18175(scope);
      exports.showArchivedToast = make18183(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const fn_sourceText = make18184(scope);
      scope[3] = fn_sourceText;
      const value5 = ["turn", "subagent", "job", "schedule"];
      scope[4] = value5;
      const global_Object2 = H.globalValue("Object");
      const get_fromEntries = global_Object2.fromEntries;
      const get_map = value5.map;
      const value6 = make18185(scope);
      const value7 = Reflect.apply(get_map, value5, [value6]);
      const value8 = Reflect.apply(get_fromEntries, global_Object2, [value7]);
      exports.SESSION_ACTIVITY_LABELS = value8;
      const scope2 = H.scope(scope);
      scope2[0] = fn_sourceText;
      const value9 = {activityLabel: null, activityEmpty: null, activeTitle: null, activeMessage: null, stopAndConfirm: null, toastText: null, toastUndo: null, toastUndoFailed: null};
      value9.activityLabel = make28807(scope2);
      const value10 = dependencies[2];
      const imported3 = metroRequire(value10);
      const get_translate = imported3.translate;
      const value11 = dependencies[3];
      const imported4 = metroRequire(value11);
      const get_MESSAGES = imported4.MESSAGES;
      const value12 = dependencies[4];
      const imported5 = metroRequire(value12);
      const get_SOURCE_LANGUAGE = imported5.SOURCE_LANGUAGE;
      const value13 = get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, "sessions.activity.some", void 0);
      value9.activityEmpty = value13;
      const value14 = dependencies[2];
      const imported6 = metroRequire(value14);
      const get_translate2 = imported6.translate;
      const value15 = dependencies[3];
      const imported7 = metroRequire(value15);
      const get_MESSAGES2 = imported7.MESSAGES;
      const value16 = dependencies[4];
      const imported8 = metroRequire(value16);
      const get_SOURCE_LANGUAGE2 = imported8.SOURCE_LANGUAGE;
      const value17 = get_translate2(get_MESSAGES2, get_SOURCE_LANGUAGE2, "sessions.archive.activeTitle", void 0);
      value9.activeTitle = value17;
      value9.activeMessage = make28808(scope2);
      const value18 = dependencies[2];
      const imported9 = metroRequire(value18);
      const get_translate3 = imported9.translate;
      const value19 = dependencies[3];
      const imported10 = metroRequire(value19);
      const get_MESSAGES3 = imported10.MESSAGES;
      const value20 = dependencies[4];
      const imported11 = metroRequire(value20);
      const get_SOURCE_LANGUAGE3 = imported11.SOURCE_LANGUAGE;
      const value21 = get_translate3(get_MESSAGES3, get_SOURCE_LANGUAGE3, "sessions.archive.stopAndConfirm", void 0);
      value9.stopAndConfirm = value21;
      const value22 = dependencies[2];
      const imported12 = metroRequire(value22);
      const get_translate4 = imported12.translate;
      const value23 = dependencies[3];
      const imported13 = metroRequire(value23);
      const get_MESSAGES4 = imported13.MESSAGES;
      const value24 = dependencies[4];
      const imported14 = metroRequire(value24);
      const get_SOURCE_LANGUAGE4 = imported14.SOURCE_LANGUAGE;
      const value25 = get_translate4(get_MESSAGES4, get_SOURCE_LANGUAGE4, "sessions.archive.toastText", void 0);
      value9.toastText = value25;
      const value26 = dependencies[2];
      const imported15 = metroRequire(value26);
      const get_translate5 = imported15.translate;
      const value27 = dependencies[3];
      const imported16 = metroRequire(value27);
      const get_MESSAGES5 = imported16.MESSAGES;
      const value28 = dependencies[4];
      const imported17 = metroRequire(value28);
      const get_SOURCE_LANGUAGE5 = imported17.SOURCE_LANGUAGE;
      const value29 = get_translate5(get_MESSAGES5, get_SOURCE_LANGUAGE5, "sessions.archive.toastUndo", void 0);
      value9.toastUndo = value29;
      const value30 = dependencies[2];
      const imported18 = metroRequire(value30);
      const get_translate6 = imported18.translate;
      const value31 = dependencies[3];
      const imported19 = metroRequire(value31);
      const get_MESSAGES6 = imported19.MESSAGES;
      const value32 = dependencies[4];
      const imported20 = metroRequire(value32);
      const get_SOURCE_LANGUAGE6 = imported20.SOURCE_LANGUAGE;
      const value33 = get_translate6(get_MESSAGES6, get_SOURCE_LANGUAGE6, "sessions.archive.toastUndoFailed", void 0);
      value9.toastUndoFailed = value33;
      scope[5] = value9;
      scope[6] = "workspace/session-active";
      scope[12] = 6000;
      return void 0;
    }, env);
  }

  // F18175 · sessionArchiveTexts
  function make18175(env) {
    return H.capture(function sessionArchiveTexts(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = {activityLabel: null, activityEmpty: null, activeTitle: null, activeMessage: null, stopAndConfirm: null, toastText: null, toastUndo: null, toastUndoFailed: null};
      value.activityLabel = make28807(scope);
      const value2 = arg1("sessions.activity.some");
      value.activityEmpty = value2;
      const value3 = arg1("sessions.archive.activeTitle");
      value.activeTitle = value3;
      value.activeMessage = make28808(scope);
      const value4 = arg1("sessions.archive.stopAndConfirm");
      value.stopAndConfirm = value4;
      const value5 = arg1("sessions.archive.toastText");
      value.toastText = value5;
      const value6 = arg1("sessions.archive.toastUndo");
      value.toastUndo = value6;
      const value7 = arg1("sessions.archive.toastUndoFailed");
      value.toastUndoFailed = value7;
      return value;
    }, env);
  }

  // F18176 · asCodedError
  function make18176(env) {
    return H.capture(function asCodedError(arg1) {
      var r0, r1;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = arg1;
            if (!r0) { block = 14; continue; }
            if (typeof r0 === "object") { block = 16; continue; }
          case 14:
            r0 = {};
          case 16:
            return r0;
        }
      }
    }, env);
  }

  // F18177 · isSessionActiveError
  function make18177(env) {
    return H.capture(function isSessionActiveError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            if (!r3) { block = 14; continue; }
            if (typeof r3 === "object") { block = 16; continue; }
          case 14:
            r3 = {};
          case 16:
            r1 = env;
            r2 = r3.code;
            r4 = r3.message;
            r1 = r1[6];
            if (r2 === r1) { block = 76; continue; }
            r1 = typeof r4 === "string";
            if (!(typeof r4 === "string")) { block = 74; continue; }
            r3 = new RegExp("the session is active", "i");
            r2 = r3.test;
            r1 = Reflect.apply(r2, r3, [r4]);
          case 74:
            return r1;
          case 76:
            r0 = true;
            return r0;
        }
      }
    }, env);
  }

  // F18178 · activityKindsOf
  function make18178(env) {
    return H.capture(function activityKindsOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r5 = void 0;
              r4 = void 0;
              r0 = env;
              r1 = r0[7];
              r0 = arg1;
              r0 = Reflect.apply(r1, r3, [r0]);
              r0 = r0.details;
              r2 = void 0;
              if (!r0) { block = 48; continue; }
              r2 = void 0;
              if (!(typeof r0 === "object")) { block = 48; continue; }
              r2 = r0.activity;
            case 48:
              handler = -1;
              r0 = globalThis;
              r1 = H.globalValue("Array");
              r0 = r1.isArray;
              r1 = Reflect.apply(r0, r1, [r2]);
              r0 = [];
              r6 = r2;
              if (r1) { block = 78; continue; }
              return r0;
            case 78:
              handler = -1;
              r1 = r6;
              r2 = H.begin(r1);
            case 84:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 182; continue; }
              handler = 175;
              r5 = r7;
              r6 = void 0;
              if (!r7) { block = 127; continue; }
              r7 = r5;
              r6 = void 0;
              if (!(typeof r7 === "object")) { block = 127; continue; }
              r7 = r5;
              r6 = r7.kind;
            case 127:
              handler = 175;
              r4 = r6;
              if (!(typeof r6 === "string")) { block = 173; continue; }
              r6 = r4;
              if (!r6) { block = 173; continue; }
              r7 = r0.includes;
              r6 = r4;
              r6 = Reflect.apply(r7, r0, [r6]);
              if (r6) { block = 173; continue; }
              r7 = r0.push;
              r6 = r4;
              r6 = Reflect.apply(r7, r0, [r6]);
            case 173:
              handler = 175;
              block = 84; continue;
            case 175:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 182:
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

  // F18179 · activityText
  function make18179(env) {
    return H.capture(function activityText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arguments[1];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r2 = env;
        r1 = r2[5];
      }
      r2 = H.scope(null);
      r4 = arg1;
      r2[0] = r1;
      r3 = r4.map;
      r2 = make28809(r2);
      r4 = Reflect.apply(r3, r4, [r2]);
      r2 = r4.length;
      if (!(r2)) {
        r1 = r1.activityEmpty;
      } else {
        r3 = r4.join;
        r2 = " / ";
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F18180 · sessionActiveConfirmOptions
  function make18180(env) {
    return H.capture(function sessionActiveConfirmOptions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = env;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = r6[5];
      }
      r1 = {title: null, message: null, confirmText: null, destructive: true};
      r3 = r2.activeTitle;
      r1.title = r3;
      r4 = r2.activeMessage;
      r5 = H.scope(null);
      r5[0] = r0;
      r3 = r2;
      if (!(!(r3 === r0))) {
        r3 = r6[5];
      }
      r7 = arg1;
      r5[0] = r3;
      r6 = r7.map;
      r5 = make28809(r5);
      r7 = Reflect.apply(r6, r7, [r5]);
      r5 = r7.length;
      if (!(r5)) {
        r3 = r3.activityEmpty;
      } else {
        r6 = r7.join;
        r5 = " / ";
        r3 = Reflect.apply(r6, r7, [r5]);
      }
      r3 = Reflect.apply(r4, r2, [r3]);
      r1.message = r3;
      r2 = r2.stopAndConfirm;
      r1.confirmText = r2;
      return r1;
    }, env);
  }

  // F18181 · archiveSessionFlow
  function make18181(env) {
    return H.capture(function archiveSessionFlow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F18182 · _archiveSessionFlow
  function make18182(env) {
    return H.capture(function _archiveSessionFlow() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28810(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F18183 · showArchivedToast
  function make18183(env) {
    return H.capture(function showArchivedToast(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r4 = H.scope(env);
      r2 = arg1;
      r4[0] = r2;
      r6 = r2.texts;
      r0 = null;
      if (!(!(r6 == r0))) {
        r6 = r5[5];
      }
      r4[1] = r6;
      r3 = r5[0];
      r2 = r5[1];
      r2 = r2[5];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.showToast;
      r2 = {text: null, tone: "success", holdMs: null, icon: "archive", actions: null};
      r7 = r6.toastText;
      r2.text = r7;
      r1 = r5[12];
      r2.holdMs = r1;
      r5 = {label: null, button: true, onPress: null};
      r6 = r6.toastUndo;
      r5.label = r6;
      r4 = make28811(r4);
      r5.onPress = r4;
      r4 = [];
      r4[0] = r5;
      r2.actions = r4;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F18184 · sourceText
  function make18184(env) {
    return H.capture(function sourceText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[3];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[4];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F18185
  function make18185(env) {
    return H.capture(function fn18185(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r6 = arg1;
      r1 = [];
      r1[0] = r6;
      r3 = r2[3];
      r4 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r5 = r4.concat;
      r4 = "sessions.activity.";
      r5 = Reflect.apply(r5, r4, [r6]);
      if (!(typeof r3 === "function")) {
        r10 = "Trying to call a non-function";
        r3 = H.invalid(r10);
      }
      r6 = r2[0];
      r2 = r2[1];
      r3 = r2[2];
      r0 = void 0;
      r3 = Reflect.apply(r6, r0, [r3]);
      r4 = r3.translate;
      r3 = r2[3];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r3.MESSAGES;
      r2 = r2[4];
      r2 = Reflect.apply(r6, r0, [r2]);
      r9 = r2.SOURCE_LANGUAGE;
      r11 = void 0;
      r10 = r3;
      r8 = r5;
      r7 = void 0;
      r2 = Reflect.apply(r4, r11, [r10, r9, r8, r7]);
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F28807 · activityLabel
  function make28807(env) {
    return H.capture(function activityLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r1 = env.p;
      r2 = r1[4];
      r1 = r2.includes;
      r2 = Reflect.apply(r1, r2, [r5]);
      r1 = r5;
      if (r2) {
        r2 = env;
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r4 = r3.concat;
        r3 = "sessions.activity.";
        r3 = Reflect.apply(r4, r3, [r5]);
        r2 = r2[0];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F28808 · activeMessage
  function make28808(env) {
    return H.capture(function activeMessage(arg1) {
      const value = env[0];
      const value2 = {activity: null};
      value2.activity = arg1;
      return value("sessions.archive.activeMessage", value2);
    }, env);
  }

  // F28809
  function make28809(env) {
    return H.capture(function fn28809(arg1) {
      const value = env[0];
      const get_activityLabel = value.activityLabel;
      return Reflect.apply(get_activityLabel, value, [arg1]);
    }, env);
  }

  // F28810
  function make28810(env) {
    return H.capture(function fn28810(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make35009(scope));
    }, env);
  }

  // F28811 · onPress
  function make28811(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_dismissAllToasts = value4.dismissAllToasts;
      get_dismissAllToasts();
      const value5 = get_p[2];
      const get_default = value5.default;
      const value6 = make35010(env);
      const value7 = get_default(value6);
      value7();
      return void 0;
    }, env);
  }

  // F35009 · ?anon_0_
  function make35009(env) {
    return H.capture(function fn35009(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 644; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = 4;
              if (r12 === r7) { block = 610; continue; }
            case 52:
              handler = 575;
              r2 = r4;
              r1[6] = r4;
              r12 = r1[5];
              if (r11 === r12) { block = 466; continue; }
              if (r5 === r12) { block = 338; continue; }
              if (r4 === r12) { block = 275; continue; }
              if (r7 === r12) { block = 143; continue; }
              if (r3 === r5) { block = 134; continue; }
              if (r3 === r4) { block = 115; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: "archived", done: true};
              return r12;
            case 115:
              handler = 575;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 134:
              handler = 575;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 143:
              handler = 575;
              if (r3 === r5) { block = 266; continue; }
              if (r3 === r4) { block = 247; continue; }
              r12 = r1[1];
              r12[1] = r0;
              r13 = r12[1];
              if (r13) { block = 185; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: "cancelled", done: true};
              return r13;
            case 185:
              handler = 575;
              r15 = r12[0];
              r14 = r15.archive;
              r12 = r12[0];
              r13 = r12.sessionId;
              r12 = {stopActivity: true};
              r13 = Reflect.apply(r14, r15, [r13, r12]);
              r1[5] = r8;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 247:
              handler = 575;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 266:
              handler = 575;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 275:
              handler = 575;
              if (r3 === r5) { block = 329; continue; }
              if (r3 === r4) { block = 306; continue; }
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: "archived", done: true};
              return r12;
            case 306:
              handler = 575;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 329:
              handler = 575;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 338:
              handler = 575;
              r12 = r1[1];
              r13 = r1[2];
              r14 = r1[3];
              r6 = r14;
              r1[4] = r11;
              r12[2] = r14;
              r13 = r13[8];
              r12 = r12[2];
              r13 = Reflect.apply(r13, r9, [r12]);
              r12 = r1[1];
              if (r13) { block = 387; continue; }
              r13 = r12[2];
              throw r13;
            case 387:
              handler = 575;
              r15 = r1[2];
              r14 = r12[0];
              r13 = r14.confirm;
              r16 = r15[10];
              r17 = r15[9];
              r15 = r12[2];
              r15 = Reflect.apply(r17, r9, [r15]);
              r12 = r12[0];
              r12 = r12.texts;
              r12 = Reflect.apply(r16, r9, [r15, r12]);
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 466:
              handler = 575;
              if (r3 === r5) { block = 566; continue; }
              if (r3 === r4) { block = 547; continue; }
              r1[2] = r10;
              r12 = H.scope(null);
              r1[1] = r12;
              r14 = r1[0];
              r12[0] = r14;
              r12[1] = r9;
              r1[4] = r5;
              r13 = r14.archive;
              r12 = r14.sessionId;
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 547:
              handler = 575;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 566:
              handler = 575;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 575:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[3] = r12;
              r12 = r1[4];
              if (r11 === r12) { block = 601; continue; }
              r1[5] = r5;
              block = 52; continue;
            case 601:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 610:
              handler = -1;
              if (r3 === r5) { block = 642; continue; }
              if (r3 === r4) { block = 630; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 630:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 642:
              handler = -1;
              throw r0;
            case 644:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F35010
  function make35010(env) {
    return H.capture(function fn35010() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make37827(scope));
    }, env);
  }

  // F37827 · ?anon_0_
  function make37827(env) {
    return H.capture(function fn37827() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 364; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 330; continue; }
            case 49:
              handler = 302;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r10 === r6) { block = 217; continue; }
              if (r5 === r6) { block = 135; continue; }
              if (r3 === r5) { block = 126; continue; }
              if (r3 === r4) { block = 103; continue; }
              r6 = r1[0];
              r11 = r6[0];
              r6 = r11.refresh;
              r6 = Reflect.apply(r6, r11, []);
              r1[2] = r10;
              block = 198; continue;
            case 103:
              handler = 302;
              r1[2] = r10;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 126:
              handler = 302;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 135:
              handler = 302;
              r12 = r1[0];
              r1[2] = r10;
              r6 = r12.p;
              r11 = r6[0];
              r6 = r6[1];
              r6 = r6[5];
              r6 = Reflect.apply(r11, r8, [r6]);
              r11 = r6.showToast;
              r6 = {text: null, tone: "warn"};
              r12 = r12[1];
              r12 = r12.toastUndoFailed;
              r6.text = r12;
              r6 = Reflect.apply(r11, r8, [r6]);
            case 198:
              handler = 302;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 217:
              handler = 302;
              if (r3 === r5) { block = 293; continue; }
              if (r3 === r4) { block = 274; continue; }
              r1[0] = r9;
              r1[2] = r5;
              r11 = r9[0];
              r6 = r11.unarchive;
              r11 = Reflect.apply(r6, r11, []);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 274:
              handler = 302;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 293:
              handler = 302;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 302:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 321; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 321:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 330:
              handler = -1;
              if (r3 === r5) { block = 362; continue; }
              if (r3 === r4) { block = 350; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 350:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 362:
              handler = -1;
              throw r0;
            case 364:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2746(void 0);
};
