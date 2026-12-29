// Metro 495 · ErrorBanner
module.exports = function(H) {
  // F496
  function make496(env) {
    return H.capture(function module495(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make5633(scope);
      scope[6] = make5634(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make5632(scope);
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
      scope[4] = imported4;
      imported3.Platform;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value7 = {container: null};
      const value8 = {position: "absolute", left: 0, right: 0, top: 0, zIndex: 9999, paddingHorizontal: 12, paddingBottom: 10};
      value7.container = value8;
      const value9 = Reflect.apply(get_create, get_StyleSheet, [value7]);
      scope[7] = value9;
      return void 0;
    }, env);
  }

  // F5632 · ErrorBanner
  function make5632(env) {
    return H.capture(function ErrorBanner() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r15 = r6[0];
            r5 = r6[1];
            r7 = r5[4];
            r2 = void 0;
            r7 = Reflect.apply(r15, r2, [r7]);
            r7 = r7.c;
            r0 = 25;
            r7 = Reflect.apply(r7, r2, [r0]);
            r8 = r5[5];
            r8 = Reflect.apply(r15, r2, [r8]);
            r8 = r8.useT;
            r16 = Reflect.apply(r8, r2, []);
            r8 = r5[6];
            r8 = Reflect.apply(r15, r2, [r8]);
            r8 = r8.useSafeAreaInsets;
            r8 = Reflect.apply(r8, r2, []);
            r12 = r6[2];
            r10 = r12.useState;
            r9 = r6[6];
            r11 = Reflect.apply(r10, r2, [r9]);
            r9 = r11;
            r10 = H.begin(r9);
            r11 = r9;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r13 = r10;
            r3 = r13 === r2;
            r13 = void 0;
            if (r3) { block = 118; continue; }
            r13 = r11;
          case 118:
            r11 = void 0;
            if (r3) { block = 148; continue; }
            step = H.next(r10); if (step) { r9 = step.value; } else { r10 = r9 = void 0; };
            r14 = r10;
            r4 = r14 === r2;
            r11 = void 0;
            r3 = r4;
            if (r4) { block = 148; continue; }
            r11 = r9;
            r3 = r4;
          case 148:
            r9 = H.scope(env);
            r9[0] = r11;
            if (r3) { block = 161; continue; }
            H.close(r10, false);
          case 161:
            r10 = r12.useState;
            r3 = false;
            r11 = Reflect.apply(r10, r2, [r3]);
            r14 = r11;
            r10 = H.begin(r14);
            r11 = r14;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r17 = r10;
            r3 = r17 === r2;
            r17 = void 0;
            if (r3) { block = 201; continue; }
            r17 = r11;
          case 201:
            r11 = void 0;
            if (r3) { block = 231; continue; }
            step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
            r18 = r10;
            r4 = r18 === r2;
            r11 = void 0;
            r3 = r4;
            if (r4) { block = 231; continue; }
            r11 = r14;
            r3 = r4;
          case 231:
            r9[1] = r11;
            if (r3) { block = 241; continue; }
            H.close(r10, false);
          case 241:
            r10 = r5[7];
            r10 = Reflect.apply(r15, r2, [r10]);
            r10 = r10.useHasNoticeHub;
            r11 = Reflect.apply(r10, r2, []);
            r18 = r7[0];
            r10 = globalThis;
            r20 = H.globalValue("Symbol");
            r19 = r20.for;
            r14 = "react.memo_cache_sentinel";
            r14 = Reflect.apply(r19, r20, [r14]);
            if (r18 === r14) { block = 300; continue; }
            r18 = r7[0];
            r14 = r7[1];
            block = 328; continue;
          case 300:
            r19 = make20162(r9);
            r20 = [];
            r0 = 0;
            r7[r0] = r19;
            r0 = 1;
            r7[r0] = r20;
            r14 = r20;
            r18 = r19;
          case 328:
            r12 = r12.useEffect;
            r12 = Reflect.apply(r12, r2, [r18, r14]);
            if (r11) { block = 1071; continue; }
            if (!r13) { block = 356; continue; }
            r11 = r13.message;
            if (r11) { block = 360; continue; }
          case 356:
            r3 = null;
            return r3;
          case 360:
            r12 = r7[2];
            r11 = r13.at;
            if (!(r12 === r11)) { block = 379; continue; }
            r11 = r7[3];
            block = 437; continue;
          case 379:
            r14 = H.globalValue("Date");
            r22 = r13.at;
            r12 = void 0;
            r23 = r12;
            r10 = Reflect.construct(r14, [r22]);
            r12 = H.isObject(r10) ? r10 : r12;
            r10 = r12.toISOString;
            r10 = Reflect.apply(r10, r12, []);
            r12 = r13.at;
            r0 = 2;
            r7[r0] = r12;
            r0 = 3;
            r7[r0] = r10;
            r11 = r10;
          case 437:
            r12 = r13.stack;
            if (r12) { block = 451; continue; }
            r12 = r13.message;
          case 451:
            r10 = "\n\n[at ";
            r10 = r12 + r10;
            r11 = r10 + r11;
            r10 = "]";
            r10 = r11 + r10;
            r9[2] = r10;
            r11 = r7[4];
            if (!(r11 === r10)) { block = 493; continue; }
            r14 = r7[5];
            block = 515; continue;
          case 493:
            r9 = make20163(r9);
            r0 = 4;
            r7[r0] = r10;
            r0 = 5;
            r7[r0] = r9;
            r14 = r9;
          case 515:
            r9 = r5[10];
            r9 = Reflect.apply(r15, r2, [r9]);
            r9 = r9.getTopBarInset;
            r8 = r8.top;
            r8 = Reflect.apply(r9, r2, [r8]);
            r0 = 14;
            r10 = r8 + r0;
            r8 = r7[6];
            if (!(r8 === r10)) { block = 561; continue; }
            r9 = r7[7];
            block = 610; continue;
          case 561:
            r8 = r6[7];
            r11 = r8.container;
            r8 = [];
            r8[0] = r11;
            r11 = {paddingTop: null};
            r11.paddingTop = r10;
            r8[1] = r11;
            r1 = 6;
            r7[r1] = r10;
            r1 = 7;
            r7[r1] = r8;
            r9 = r8;
          case 610:
            r8 = r7[8];
            if (!(r8 === r16)) { block = 624; continue; }
            r12 = r7[9];
            block = 650; continue;
          case 624:
            r8 = "chat.notice.guarded";
            r8 = Reflect.apply(r16, r2, [r8]);
            r1 = 8;
            r7[r1] = r16;
            r1 = 9;
            r7[r1] = r8;
            r12 = r8;
          case 650:
            r8 = r7[10];
            if (!(r8 === r13)) { block = 672; continue; }
            r8 = r7[11];
            if (!(r8 === r16)) { block = 672; continue; }
            r11 = r7[12];
            block = 717; continue;
          case 672:
            r8 = r5[11];
            r8 = Reflect.apply(r15, r2, [r8]);
            r8 = r8.errMsg;
            r8 = Reflect.apply(r8, r2, [r13, r16]);
            r1 = 10;
            r7[r1] = r13;
            r1 = 11;
            r7[r1] = r16;
            r1 = 12;
            r7[r1] = r8;
            r11 = r8;
          case 717:
            r8 = r7[13];
            if (!(r8 === r17)) { block = 739; continue; }
            r8 = r7[14];
            if (!(r8 === r16)) { block = 739; continue; }
            r10 = r7[15];
            block = 783; continue;
          case 739:
            if (r17) { block = 753; continue; }
            r8 = "chat.notice.copyError";
            r8 = Reflect.apply(r16, r2, [r8]);
            block = 762; continue;
          case 753:
            r18 = "chat.notice.copied";
            r8 = Reflect.apply(r16, r2, [r18]);
          case 762:
            r1 = 13;
            r7[r1] = r17;
            r7[r0] = r16;
            r0 = 15;
            r7[r0] = r8;
            r10 = r8;
          case 783:
            r8 = r7[16];
            if (!(r8 === r14)) { block = 838; continue; }
            r16 = r7[17];
            r8 = r13.stack;
            if (!(r16 === r8)) { block = 838; continue; }
            r8 = r7[18];
            if (!(r8 === r12)) { block = 838; continue; }
            r8 = r7[19];
            if (!(r8 === r11)) { block = 838; continue; }
            r8 = r7[20];
            if (!(r8 === r10)) { block = 838; continue; }
            r8 = r7[21];
            block = 981; continue;
          case 838:
            r16 = r6[4];
            r16 = r16.jsx;
            r5 = r5[12];
            r5 = Reflect.apply(r15, r2, [r5]);
            r15 = r5.NoticeStack;
            r5 = {notices: null};
            r18 = {id: "guarded-error", level: "error", title: null, detail: null, code: null, actionLabel: null, actionIcon: "copy", onAction: null, onDismiss: null};
            r18.title = r12;
            r18.detail = r11;
            r17 = r13.stack;
            r18.code = r17;
            r18.actionLabel = r10;
            r18.onAction = r14;
            r17 = r6[5];
            r18.onDismiss = r17;
            r17 = [];
            r17[0] = r18;
            r5.notices = r17;
            r5 = Reflect.apply(r16, r2, [r15, r5]);
            r0 = 16;
            r7[r0] = r14;
            r13 = r13.stack;
            r0 = 17;
            r7[r0] = r13;
            r0 = 18;
            r7[r0] = r12;
            r0 = 19;
            r7[r0] = r11;
            r0 = 20;
            r7[r0] = r10;
            r0 = 21;
            r7[r0] = r5;
            r8 = r5;
          case 981:
            r5 = r7[22];
            if (!(r5 === r9)) { block = 1003; continue; }
            r5 = r7[23];
            if (!(r5 === r8)) { block = 1003; continue; }
            r5 = r7[24];
            block = 1069; continue;
          case 1003:
            r10 = r6[4];
            r11 = r10.jsx;
            r6 = r6[3];
            r10 = r6.View;
            r6 = {pointerEvents: void 0, style: null, children: null};
            r6.style = r9;
            r6.children = r8;
            r6 = Reflect.apply(r11, r2, [r10, r6]);
            r0 = 22;
            r7[r0] = r9;
            r0 = 23;
            r7[r0] = r8;
            r0 = 24;
            r7[r0] = r6;
            r5 = r6;
          case 1069:
            return r5;
          case 1071:
            r2 = null;
            return r2;
        }
      }
    }, env);
  }

  // F5633 · _temp2
  function make5633(env) {
    return H.capture(function _temp2() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_clearError = value4.clearError;
      return get_clearError();
    }, env);
  }

  // F5634 · _temp
  function make5634(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_getLatestError = value4.getLatestError;
      return get_getLatestError();
    }, env);
  }

  // F20162 · t0
  function make20162(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_subscribeErrors = value4.subscribeErrors;
      const value5 = env[0];
      return get_subscribeErrors(value5);
    }, env);
  }

  // F20163 · t3
  function make20163(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 88;
              r0 = env;
              r1 = env.p;
              r2 = r1[3];
              r4 = r2.Clipboard;
              r3 = r4.setString;
              r2 = r0[2];
              r2 = Reflect.apply(r3, r4, [r2]);
              r4 = r0[1];
              r2 = true;
              r3 = void 0;
              r2 = Reflect.apply(r4, r3, [r2]);
              r2 = globalThis;
              r2 = H.globalValue("setTimeout");
              r4 = r1[0];
              r1 = r1[1];
              r1 = r1[9];
              r1 = Reflect.apply(r4, r3, [r1]);
              r1 = r1.COPY_FEEDBACK_MS;
              r0 = make30762(r0);
              r0 = Reflect.apply(r2, r3, [r0, r1]);
              block = 90; continue;
            case 88:
              handler = -1;
              r0 = caught;
            case 90:
              handler = -1;
              r0 = void 0;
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

  // F30762
  function make30762(env) {
    return H.capture(function fn30762() {
      const value = env[1];
      return value(false);
    }, env);
  }

  return make496(void 0);
};
