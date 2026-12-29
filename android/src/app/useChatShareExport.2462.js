// Metro 2462 · useChatShareExport
module.exports = function(H) {
  // F2463
  function make2463(env) {
    return H.capture(function module2462(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make16987(scope);
      scope[8] = make16988(scope);
      scope[9] = make16989(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatShareExport = make16991(scope);
      exports.useSessionLogExportRequest = make16990(scope);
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
      const value6 = [];
      scope[4] = value6;
      scope[5] = 0;
      const global_Set = H.globalValue("Set");
      const value7 = Reflect.construct(global_Set, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[6] = value8;
      return void 0;
    }, env);
  }

  // F16987 · emitExportChange
  function make16987(env) {
    return H.capture(function emitExportChange() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[6];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F16988 · subscribeExport
  function make16988(env) {
    return H.capture(function subscribeExport(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[6];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27393(scope);
    }, env);
  }

  // F16989 · exportHead
  function make16989(env) {
    return H.capture(function exportHead() {
      var r0, r1;
      r1 = env;
      r1 = r1[4];
      r1 = r1[0];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F16990 · useSessionLogExportRequest
  function make16990(env) {
    return H.capture(function useSessionLogExportRequest() {
      const value = env[3];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[8];
      const value3 = env[9];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F16991 · useChatShareExport
  function make16991(env) {
    return H.capture(function useChatShareExport(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      r13 = env;
      r4 = H.scope(env);
      r5 = arg1;
      r18 = r5.api;
      r4[0] = r18;
      r17 = r5.sessionId;
      r4[1] = r17;
      r16 = r5.subagentAddress;
      r4[2] = r16;
      r20 = r5.notice;
      r4[3] = r20;
      r19 = r5.t;
      r4[4] = r19;
      r14 = r5.send;
      r4[5] = r14;
      r7 = r5.provenance;
      r0 = void 0;
      r4[6] = r0;
      r4[7] = r0;
      r4[8] = r0;
      r4[9] = r0;
      r4[10] = r0;
      r4[11] = r0;
      r4[12] = r0;
      r5 = r13[3];
      r6 = r5.useState;
      r3 = null;
      r9 = Reflect.apply(r6, r0, [r3]);
      r8 = r9;
      r6 = H.begin(r8);
      r9 = r8;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r10 = r6;
      r1 = r10 === r0;
      r10 = void 0;
      if (!(r1)) {
        r10 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r11 = r6;
        r2 = r11 === r0;
        r9 = void 0;
        r1 = r2;
        if (!(r2)) {
          r9 = r8;
          r1 = r2;
        }
      }
      if (!(r1)) {
        H.close(r6, false);
      }
      r6 = r5.useRef;
      r6 = Reflect.apply(r6, r0, [r7]);
      r4[6] = r6;
      r6.current = r7;
      r8 = r5.useCallback;
      r7 = [];
      r7[0] = r18;
      r7[1] = r17;
      r7[2] = r16;
      r6 = make27396(r4);
      r8 = Reflect.apply(r8, r0, [r6, r7]);
      r4[7] = r8;
      r11 = r5.useMemo;
      r7 = [];
      r7[0] = r17;
      r7[1] = r18;
      r6 = make27397(r4);
      r7 = Reflect.apply(r11, r0, [r6, r7]);
      r6 = r5.useRef;
      r6 = Reflect.apply(r6, r0, [r3]);
      r4[8] = r6;
      r12 = r5.useSyncExternalStore;
      r11 = r13[8];
      r6 = make27398(r4);
      r12 = Reflect.apply(r12, r0, [r11, r6]);
      r6 = r5.useRef;
      r6 = Reflect.apply(r6, r0, [r12]);
      r4[9] = r6;
      r6.current = r12;
      r15 = r5.useCallback;
      r11 = [];
      r6 = make27399(r4);
      r11 = Reflect.apply(r15, r0, [r6, r11]);
      r4[10] = r11;
      r15 = r5.useCallback;
      r6 = H.scope(r4);
      r6[0] = r0;
      r13 = r13[2];
      r21 = r13.default;
      r13 = make34267(r6);
      r13 = Reflect.apply(r21, r0, [r13]);
      r6[0] = r13;
      r13 = [];
      r13[0] = r11;
      r13[1] = r20;
      r13[2] = r19;
      r6 = make34268(r6);
      r6 = Reflect.apply(r15, r0, [r6, r13]);
      r4[11] = r6;
      r15 = r5.useCallback;
      r13 = [];
      r13[0] = r18;
      r13[1] = r17;
      r13[2] = r16;
      r13[3] = r8;
      r13[4] = r6;
      r13[5] = r11;
      r11 = make27400(r4);
      r11 = Reflect.apply(r15, r0, [r11, r13]);
      r4[12] = r11;
      r13 = r5.useCallback;
      r5 = [];
      r5[0] = r14;
      r5[1] = r11;
      r4 = make27401(r4);
      r5 = Reflect.apply(r13, r0, [r4, r5]);
      r4 = {exportOpen: null, setExportOpen: null, shareCard: null, setShareCard: null, fetchExportPage: null, exportTarget: null, handleSessionLogSaved: null, runLauncherCommand: null};
      r4.exportOpen = r12;
      r4.setExportOpen = r11;
      r4.shareCard = r10;
      r4.setShareCard = r9;
      r4.fetchExportPage = r8;
      r4.exportTarget = r7;
      r4.handleSessionLogSaved = r6;
      r4.runLauncherCommand = r5;
      return r4;
    }, env);
  }

  // F27393
  function make27393(env) {
    return H.capture(function fn27393() {
      const get_p = env.p;
      const value = get_p[6];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F27394
  function make27394(env) {
    return H.capture(function fn27394(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F27395
  function make27395(env) {
    return H.capture(function fn27395(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  // F27396
  function make27396(env) {
    return H.capture(function fn27396(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r3 = env;
      r8 = r3[0];
      r7 = r8.messages;
      r6 = r3[1];
      r5 = r3[2];
      r1 = null;
      if (!(!(r5 == r1))) {
        r5 = void 0;
      }
      r15 = arg1;
      r14 = arg2;
      r9 = true;
      r13 = void 0;
      r17 = r8;
      r16 = r6;
      r12 = r5;
      r11 = false;
      r10 = false;
      r3 = Reflect.apply(r7, r17, [r16, r15, r14, r13, r12, r11, r10, r9]);
      return r3;
    }, env);
  }

  // F27397
  function make27397(env) {
    return H.capture(function fn27397() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[1];
      r0 = null;
      if (r3) {
        r2 = r1[0];
        r1 = r2.sessionLogExport;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F27398
  function make27398(env) {
    return H.capture(function fn27398() {
      var r0, r1, r2, r3, r4;
      r2 = env.p;
      r2 = r2[4];
      r2 = r2[0];
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = null;
      }
      r0 = r2 == r1;
      r4 = void 0;
      if (!(r0)) {
        r4 = r2.id;
      }
      r2 = env;
      r2 = r2[8];
      r3 = r2.current;
      r0 = r4 === r3;
      if (r0) {
        r2 = r2.current;
        r0 = r2 !== r1;
      }
      return r0;
    }, env);
  }

  // F27399
  function make27399(env) {
    return H.capture(function fn27399() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r3 = r3[8];
            r7 = r3.current;
            r5 = H.scope(null);
            r5[0] = r7;
            r2 = null;
            if (r7 === r2) { block = 147; continue; }
            r4 = env.p;
            r6 = r4[4];
            r6 = r6.length;
            r0 = 0;
            if (r6 === r0) { block = 147; continue; }
            r6 = r4[4];
            r6 = r6[0];
            r6 = r6.id;
            if (r6 === r7) { block = 116; continue; }
            r7 = r4[4];
            r6 = r7.filter;
            r5 = make27395(r5);
            r5 = Reflect.apply(r6, r7, [r5]);
            r7 = r5.length;
            r6 = r4[4];
            r6 = r6.length;
            if (r7 === r6) { block = 147; continue; }
            r4[4] = r5;
            r5 = r4[7];
            r1 = void 0;
            r1 = Reflect.apply(r5, r1, []);
            block = 147; continue;
          case 116:
            r6 = r4[4];
            r5 = r6.slice;
            r0 = 1;
            r5 = Reflect.apply(r5, r6, [r0]);
            r4[4] = r5;
            r4 = r4[7];
            r1 = void 0;
            r1 = Reflect.apply(r4, r1, []);
          case 147:
            r3.current = r2;
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F27400
  function make27400(env) {
    return H.capture(function fn27400(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r7 = arg1;
            r4 = r7;
            if (!(typeof r4 === "function")) { block = 33; continue; }
            r5 = r6[9];
            r5 = r5.current;
            r2 = void 0;
            r4 = Reflect.apply(r7, r2, [r5]);
          case 33:
            if (r4) { block = 51; continue; }
            r4 = r6[10];
            r2 = void 0;
            r4 = Reflect.apply(r4, r2, []);
            block = 354; continue;
          case 51:
            r5 = env.p;
            r4 = r6[8];
            r8 = r4.current;
            r9 = H.scope(null);
            r9[0] = r8;
            r7 = null;
            r8 = r8 !== r7;
            if (!r8) { block = 101; continue; }
            r11 = r5[4];
            r10 = r11.some;
            r9 = make27394(r9);
            r8 = Reflect.apply(r10, r11, [r9]);
          case 101:
            if (r8) { block = 358; continue; }
            r8 = r6[6];
            r10 = r8.current;
            r8 = {sessionId: null, target: null, sourceContext: null, imageContext: null};
            r9 = r6[1];
            r8.sessionId = r9;
            r7 = null;
            if (!r9) { block = 154; continue; }
            r12 = r6[0];
            r11 = r12.sessionLogExport;
            r7 = Reflect.apply(r11, r12, [r9]);
          case 154:
            r8.target = r7;
            r11 = r5[0];
            r7 = r5[1];
            r7 = r7[3];
            r2 = void 0;
            r7 = Reflect.apply(r11, r2, [r7]);
            r12 = r7.createAnswerSourcesContext;
            r11 = r6[0];
            r7 = r6[2];
            r7 = Reflect.apply(r12, r2, [r11, r9, r7]);
            r8.sourceContext = r7;
            r7 = {api: null, sessionId: null};
            r7.api = r11;
            r7.sessionId = r9;
            r8.imageContext = r7;
            if (r10) { block = 227; continue; }
            r7 = {};
            block = 244; continue;
          case 227:
            r9 = {provenance: null};
            r10 = Reflect.apply(r10, r2, []);
            r9.provenance = r10;
            r7 = r9;
          case 244:
            r15 = r8;
            r14 = r7;
            r7 = H.spread(r15, r14);
            r7 = r6[7];
            H.own(r8, "fetchPage", r7);
            r7 = make34269(r6);
            H.own(r8, "onSaved", r7);
            r6 = r6[10];
            H.own(r8, "onClose", r6);
            r3 = r5[5];
            r1 = H.inc(r3);
            r5[5] = r1;
            r14 = r5[4];
            r6 = [];
            r13 = 0;
            r15 = r6;
            r0 = H.append(r15, r14, r13);
            r7 = {};
            r15 = r7;
            r14 = r8;
            r8 = H.spread(r15, r14);
            H.own(r7, "id", r1);
            H.own(r6, r0, r7, true);
            r5[4] = r6;
            r5 = r5[7];
            r2 = Reflect.apply(r5, r2, []);
            r4.current = r1;
          case 354:
            r2 = void 0;
            return r2;
          case 358:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F27401
  function make27401(env) {
    return H.capture(function fn27401(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = arg1;
      r3 = "/compact";
      if (!(r4 === r3)) {
        r5 = "/export";
        if (!(r4 === r5)) {
          r0 = false;
          return r0;
        }
        r4 = r2[5];
        r1 = void 0;
        r4 = Reflect.apply(r4, r1, [r1, r1, r5]);
        r4 = r2[12];
        r0 = true;
        r4 = Reflect.apply(r4, r1, [r0]);
        return r0;
      }
      r2 = r2[5];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r0, r0, r3]);
      r0 = true;
      return r0;
    }, env);
  }

  // F34267
  function make34267(env) {
    return H.capture(function fn34267(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make37544(scope));
    }, env);
  }

  // F34268
  function make34268(env) {
    return H.capture(function fn34268(arg1) {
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

  // F34269 · onSaved
  function make34269(env) {
    return H.capture(function onSaved(arg1) {
      const value = env[11];
      value(arg1);
      return void 0;
    }, env);
  }

  // F37544 · ?anon_0_
  function make37544(env) {
    return H.capture(function fn37544(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 328; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 291; continue; }
              handler = 280;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 280;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 280;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 280;
              r5 = 1;
              if (r3 === r5) { block = 271; continue; }
              if (r3 === r4) { block = 252; continue; }
              r10 = r1[0];
              r7 = env.p;
              r11 = r7.p;
              r7 = r11[10];
              r9 = void 0;
              r7 = Reflect.apply(r7, r9, []);
              r8 = r11[3];
              r7 = {title: null, message: null, closeText: null};
              r11 = r11[4];
              r12 = "chat.screen.saved";
              r12 = Reflect.apply(r11, r9, [r12]);
              r7.title = r12;
              r12 = {fileName: null};
              r12.fileName = r10;
              r10 = "chat.screen.savedDetail";
              r10 = Reflect.apply(r11, r9, [r10, r12]);
              r7.message = r10;
              r10 = "chat.screen.gotIt";
              r10 = Reflect.apply(r11, r9, [r10]);
              r7.closeText = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 252:
              handler = 280;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 271:
              handler = 280;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 280:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 291:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 326; continue; }
              if (r3 === r4) { block = 314; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 314:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 326:
              handler = -1;
              throw r0;
            case 328:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2463(void 0);
};
