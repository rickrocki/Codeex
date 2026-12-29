// Metro 2276 · BrowserAddressBar
module.exports = function(H) {
  // F2277
  function make2277(env) {
    return H.capture(function module2276(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make16000(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.connectionInfoOf = make16001(void 0);
      exports.default = make16002(scope);
      exports.resolveAddressInput = make15999(scope);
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
      const value12 = dependencies[3];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      scope[8] = "https://www.bing.com/search?q=";
      const value16 = new RegExp("^(https?):\\/\\/(\\[[^\\]]+\\]|[^/?#:]+)(\\/[^\\s]*)?$", "i");
      scope[9] = value16;
      return void 0;
    }, env);
  }

  // F15999 · resolveAddressInput
  function make15999(env) {
    return H.capture(function resolveAddressInput(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r4 = arg1;
      r3 = r4.trim;
      r5 = Reflect.apply(r3, r4, []);
      r3 = r5.length;
      r0 = 0;
      if (!(r3 === r0)) {
        r3 = env;
        r6 = r3[0];
        r4 = r3[1];
        r4 = r4[8];
        r1 = void 0;
        r4 = Reflect.apply(r6, r1, [r4]);
        r4 = r4.parseBrowserAddress;
        r6 = Reflect.apply(r4, r1, [r5]);
        r2 = null;
        if (!(r6 === r2)) {
          r7 = r6.kind;
          r4 = "external";
          if (!(r7 === r4)) {
            r4 = r6.target;
            r13 = r4.scheme;
            r14 = r4.host;
            r12 = r4.port;
            r11 = r4.path;
            r4 = r14.includes;
            r10 = ":";
            r4 = Reflect.apply(r4, r14, [r10]);
            r9 = r14;
            if (r4) {
              r4 = globalThis;
              r4 = H.globalValue("HermesInternal");
              r8 = r4.concat;
              r7 = "]";
              r4 = "[";
              r9 = Reflect.apply(r8, r4, [r14, r7]);
            }
            if (!(r11)) {
              r11 = "/";
            }
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r8 = r4.concat;
            r19 = "://";
            r21 = "";
            r20 = r13;
            r18 = r9;
            r17 = r10;
            r16 = r12;
            r15 = r11;
            r4 = Reflect.apply(r8, r21, [r20, r19, r18, r17, r16, r15]);
            return r4;
          }
          r7 = r3[10];
          r4 = r6.url;
          r4 = Reflect.apply(r7, r1, [r4]);
          if (!(!(r4 == r2))) {
            r4 = r6.url;
          }
          return r4;
        }
        r6 = r3[8];
        r3 = globalThis;
        r4 = H.globalValue("encodeURIComponent");
        r5 = Reflect.apply(r4, r1, [r5]);
        r3 = H.globalValue("HermesInternal");
        r4 = r3.concat;
        r3 = "";
        r3 = Reflect.apply(r4, r3, [r6, r5]);
        return r3;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F16000 · previewUrlWithDefaultPort
  function make16000(env) {
    return H.capture(function previewUrlWithDefaultPort(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step, caught;
      r0 = env;
      r3 = r0[9];
      r2 = r3.exec;
      r1 = arg1;
      r2 = Reflect.apply(r2, r3, [r1]);
      if (!(r2)) {
        r1 = null;
        return r1;
      }
      r5 = r2;
      r1 = H.begin(r5);
      r2 = r5;
      step = H.next(r1); if (step) { r2 = step.value; } else { r1 = r2 = void 0; };
      r2 = r1;
      r3 = void 0;
      r2 = r2 === r3;
      r4 = void 0;
      if (!(r2)) {
        r6 = r5;
        step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
        r6 = r1;
        r6 = r6 === r3;
        r4 = void 0;
        r2 = r6;
        if (!(r6)) {
          r4 = r7;
          r2 = r6;
        }
      }
      r10 = void 0;
      if (!(r2)) {
        r6 = r5;
        step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
        r6 = r1;
        r6 = r6 === r3;
        r10 = void 0;
        r2 = r6;
        if (!(r6)) {
          r10 = r7;
          r2 = r6;
        }
      }
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r1); if (step) { r6 = step.value; } else { r1 = r6 = void 0; };
        r5 = r1;
        r5 = r5 === r3;
        r9 = void 0;
        r2 = r5;
        if (!(r5)) {
          r9 = r6;
          r2 = r5;
        }
      }
      if (!(r2)) {
        r2 = r1;
        H.close(r2, false);
      }
      r2 = r4.toLowerCase;
      r8 = Reflect.apply(r2, r4, []);
      r2 = r4.toLowerCase;
      r4 = Reflect.apply(r2, r4, []);
      r7 = 80;
      r2 = "https";
      if (!(!(r4 === r2))) {
        r7 = 443;
      }
      if (!(r9)) {
        r9 = "/";
      }
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r6 = r2.concat;
      r13 = ":";
      r15 = "://";
      r17 = "";
      r16 = r8;
      r14 = r10;
      r12 = r7;
      r11 = r9;
      r2 = Reflect.apply(r6, r17, [r16, r15, r14, r13, r12, r11]);
      r4 = r0[0];
      r0 = r0[1];
      r0 = r0[8];
      r0 = Reflect.apply(r4, r3, [r0]);
      r0 = r0.parseBrowserAddress;
      r3 = Reflect.apply(r0, r3, [r2]);
      r5 = null;
      r0 = null;
      if (!(r3 === r5)) {
        r4 = r3.kind;
        r3 = "preview";
        r0 = null;
        if (!(!(r4 === r3))) {
          r0 = r2;
        }
      }
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  // F16001 · connectionInfoOf
  function make16001(env) {
    return H.capture(function connectionInfoOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r6 = arg1;
      r5 = new RegExp("^([a-z][a-z0-9+.-]*):", "i");
      r4 = r5.exec;
      r7 = Reflect.apply(r4, r5, [r6]);
      r2 = null;
      r3 = r7 == r2;
      r5 = void 0;
      if (!(r3)) {
        r8 = r7[1];
        r3 = r8 == r2;
        r5 = void 0;
        if (!(r3)) {
          r7 = r8.toLowerCase;
          r5 = Reflect.apply(r7, r8, []);
        }
      }
      if (!(!(r5 == r2))) {
        r5 = "";
      }
      r8 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/([^/?#]+)", "i");
      r7 = r8.exec;
      r7 = Reflect.apply(r7, r8, [r6]);
      r13 = r6;
      if (r7) {
        r13 = r7[1];
      }
      if (!(r13 === r6)) {
        r7 = "443";
        r6 = "https";
        if (!(r5 === r6)) {
          r8 = "http";
          r6 = null;
          if (!(!(r5 === r8))) {
            r6 = "80";
          }
          r7 = r6;
        }
        r8 = r13.startsWith;
        r6 = "[";
        r6 = Reflect.apply(r8, r13, [r6]);
        if (!(r6)) {
          r6 = r13.lastIndexOf;
          r9 = ":";
          r6 = Reflect.apply(r6, r13, [r9]);
          r0 = 0;
          r10 = r6 > r0;
          if (r10) {
            r8 = r13.indexOf;
            r8 = Reflect.apply(r8, r13, [r9]);
            r10 = r8 === r6;
          }
          if (r10) {
            r11 = new RegExp("^\\d+$", "");
            r9 = r11.test;
            r12 = r13.slice;
            r1 = 1;
            r8 = r6 + r1;
            r8 = Reflect.apply(r12, r13, [r8]);
            r10 = Reflect.apply(r9, r11, [r8]);
          }
          r9 = r13;
          if (r10) {
            r8 = r13.slice;
            r9 = Reflect.apply(r8, r13, [r0, r6]);
          }
          r8 = null;
          if (r10) {
            r10 = r13.slice;
            r0 = 1;
            r6 = r6 + r0;
            r8 = Reflect.apply(r10, r13, [r6]);
          }
          r6 = {protocol: null, host: null, port: null};
          r6.protocol = r5;
          r6.host = r9;
          if (!(!(r8 == r2))) {
            r8 = r7;
          }
          r6.port = r8;
          return r6;
        }
        r8 = r13.indexOf;
        r6 = "]";
        r9 = Reflect.apply(r8, r13, [r6]);
        r0 = 0;
        r8 = r13;
        if (!(!(r9 > r0))) {
          r10 = r13.slice;
          r1 = 1;
          r6 = r9 + r1;
          r8 = Reflect.apply(r10, r13, [r0, r6]);
        }
        r3 = r9 > r0;
        r6 = null;
        if (r3) {
          r11 = new RegExp("^:(\\d+)$", "");
          r10 = r11.exec;
          r12 = r13.slice;
          r0 = 1;
          r9 = r9 + r0;
          r9 = Reflect.apply(r12, r13, [r9]);
          r9 = Reflect.apply(r10, r11, [r9]);
          r3 = r9 == r2;
          r4 = void 0;
          if (!(r3)) {
            r4 = r9[1];
          }
          if (!(!(r4 == r2))) {
            r4 = null;
          }
          r6 = r4;
        }
        r4 = {protocol: null, host: null, port: null};
        r4.protocol = r5;
        r4.host = r8;
        if (!(!(r6 == r2))) {
          r6 = r7;
        }
        r4.port = r6;
        return r4;
      }
      r4 = {protocol: null, host: null, port: null};
      r4.protocol = r5;
      return r4;
    }, env);
  }

  // F16002 · BrowserAddressBar
  function make16002(env) {
    return H.capture(function BrowserAddressBar(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r35 = H.scope(null);
            r10 = arg1;
            r21 = r8[0];
            r20 = r8[1];
            r7 = r20[9];
            r2 = void 0;
            r7 = Reflect.apply(r21, r2, [r7]);
            r7 = r7.c;
            r1 = 125;
            r9 = Reflect.apply(r7, r2, [r1]);
            r27 = r10.url;
            r35[0] = r27;
            r14 = r10.loading;
            r32 = r10.progress;
            r17 = r10.onSubmit;
            r35[1] = r17;
            r25 = r10.onReload;
            r7 = r10.onStop;
            r28 = r10.onShowConnectionInfo;
            r35[2] = r28;
            r18 = r10.onEditingChange;
            r35[3] = r18;
            r10 = r10.trailing;
            r11 = r20[10];
            r11 = Reflect.apply(r21, r2, [r11]);
            r11 = r11.useTheme;
            r11 = Reflect.apply(r11, r2, []);
            r13 = r11.colors;
            r11 = r20[11];
            r11 = Reflect.apply(r21, r2, [r11]);
            r11 = r11.useT;
            r16 = Reflect.apply(r11, r2, []);
            r12 = r8[2];
            r11 = r12.useState;
            r11 = Reflect.apply(r11, r2, [r27]);
            r19 = r11;
            r15 = H.begin(r19);
            r11 = r19;
            step = H.next(r15); if (step) { r22 = step.value; } else { r15 = r22 = void 0; };
            r11 = r15;
            r4 = r11 === r2;
            r11 = void 0;
            if (r4) { block = 196; continue; }
            r11 = r22;
          case 196:
            r35[4] = r11;
            r42 = void 0;
            if (r4) { block = 230; continue; }
            step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
            r22 = r15;
            r3 = r22 === r2;
            r42 = void 0;
            r4 = r3;
            if (r3) { block = 230; continue; }
            r42 = r19;
            r4 = r3;
          case 230:
            r35[5] = r42;
            if (r4) { block = 240; continue; }
            H.close(r15, false);
          case 240:
            r15 = r12.useState;
            r4 = false;
            r19 = Reflect.apply(r15, r2, [r4]);
            r22 = r19;
            r15 = H.begin(r22);
            r19 = r22;
            step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
            r23 = r15;
            r3 = r23 === r2;
            r31 = void 0;
            if (r3) { block = 280; continue; }
            r31 = r19;
          case 280:
            r35[6] = r31;
            r19 = void 0;
            if (r3) { block = 314; continue; }
            step = H.next(r15); if (step) { r22 = step.value; } else { r15 = r22 = void 0; };
            r23 = r15;
            r5 = r23 === r2;
            r19 = void 0;
            r3 = r5;
            if (r5) { block = 314; continue; }
            r19 = r22;
            r3 = r5;
          case 314:
            r35[7] = r19;
            if (r3) { block = 324; continue; }
            H.close(r15, false);
          case 324:
            r15 = r9[0];
            if (!(r15 === r18)) { block = 338; continue; }
            r26 = r9[1];
            block = 359; continue;
          case 338:
            r15 = make26450(r35);
            r1 = 0;
            r9[r1] = r18;
            r1 = 1;
            r9[r1] = r15;
            r26 = r15;
          case 359:
            r35[8] = r26;
            r15 = r12.useRef;
            r15 = Reflect.apply(r15, r2, [r4]);
            r35[9] = r15;
            r15 = r12.useRef;
            r3 = null;
            r43 = Reflect.apply(r15, r2, [r3]);
            r35[10] = r43;
            r22 = r12.useSyncExternalStore;
            r15 = r20[12];
            r15 = Reflect.apply(r21, r2, [r15]);
            r19 = r15.subscribeHistory;
            r15 = r20[12];
            r15 = Reflect.apply(r21, r2, [r15]);
            r18 = r15.listHistory;
            r15 = r20[12];
            r15 = Reflect.apply(r21, r2, [r15]);
            r15 = r15.listHistory;
            r15 = Reflect.apply(r22, r2, [r19, r18, r15]);
            r23 = r12.useSyncExternalStore;
            r18 = r20[13];
            r18 = Reflect.apply(r21, r2, [r18]);
            r22 = r18.subscribeBookmarks;
            r18 = r20[13];
            r18 = Reflect.apply(r21, r2, [r18]);
            r19 = r18.listBookmarks;
            r18 = r20[13];
            r18 = Reflect.apply(r21, r2, [r18]);
            r18 = r18.listBookmarks;
            r19 = Reflect.apply(r23, r2, [r22, r19, r18]);
            r18 = r9[2];
            if (!(r18 === r31)) { block = 535; continue; }
            r18 = r9[3];
            if (!(r18 === r27)) { block = 535; continue; }
            r22 = r9[4];
            r18 = r9[5];
            block = 586; continue;
          case 535:
            r23 = make26451(r35);
            r24 = [];
            r24[0] = r31;
            r24[1] = r27;
            r1 = 2;
            r9[r1] = r31;
            r1 = 3;
            r9[r1] = r27;
            r1 = 4;
            r9[r1] = r23;
            r1 = 5;
            r9[r1] = r24;
            r18 = r24;
            r22 = r23;
          case 586:
            r12 = r12.useEffect;
            r12 = Reflect.apply(r12, r2, [r22, r18]);
            r12 = r9[6];
            if (!(r12 === r17)) { block = 627; continue; }
            r12 = r9[7];
            if (!(r12 === r26)) { block = 627; continue; }
            r12 = r9[8];
            if (!(r12 === r11)) { block = 627; continue; }
            r37 = r9[9];
            block = 663; continue;
          case 627:
            r12 = make26452(r35);
            r1 = 6;
            r9[r1] = r17;
            r1 = 7;
            r9[r1] = r26;
            r1 = 8;
            r9[r1] = r11;
            r1 = 9;
            r9[r1] = r12;
            r37 = r12;
          case 663:
            r12 = r9[10];
            if (!(r12 === r17)) { block = 685; continue; }
            r12 = r9[11];
            if (!(r12 === r26)) { block = 685; continue; }
            r18 = r9[12];
            block = 714; continue;
          case 685:
            r12 = make26453(r35);
            r1 = 10;
            r9[r1] = r17;
            r1 = 11;
            r9[r1] = r26;
            r1 = 12;
            r9[r1] = r12;
            r18 = r12;
          case 714:
            r12 = r9[13];
            if (!(r12 === r26)) { block = 728; continue; }
            r23 = r9[14];
            block = 750; continue;
          case 728:
            r12 = make26454(r35);
            r1 = 13;
            r9[r1] = r26;
            r1 = 14;
            r9[r1] = r12;
            r23 = r12;
          case 750:
            r12 = r9[15];
            if (!(r12 === r19)) { block = 788; continue; }
            r12 = r9[16];
            if (!(r12 === r31)) { block = 788; continue; }
            r12 = r9[17];
            if (!(r12 === r15)) { block = 788; continue; }
            r12 = r9[18];
            if (!(r12 === r11)) { block = 788; continue; }
            r17 = r9[19];
            block = 857; continue;
          case 788:
            if (r31) { block = 797; continue; }
            r12 = [];
            block = 819; continue;
          case 797:
            r22 = r20[14];
            r22 = Reflect.apply(r21, r2, [r22]);
            r22 = r22.suggestionsFor;
            r12 = Reflect.apply(r22, r2, [r11, r15, r19]);
          case 819:
            r1 = 15;
            r9[r1] = r19;
            r1 = 16;
            r9[r1] = r31;
            r1 = 17;
            r9[r1] = r15;
            r1 = 18;
            r9[r1] = r11;
            r1 = 19;
            r9[r1] = r12;
            r17 = r12;
          case 857:
            r12 = r9[20];
            if (!(r12 === r31)) { block = 879; continue; }
            r12 = r9[21];
            if (!(r12 === r11)) { block = 879; continue; }
            r19 = r9[22];
            block = 958; continue;
          case 879:
            r22 = "";
            r12 = r22;
            if (!r31) { block = 934; continue; }
            r15 = r20[8];
            r15 = Reflect.apply(r21, r2, [r15]);
            r24 = r15.parseBrowserAddress;
            r15 = r11.trim;
            r15 = Reflect.apply(r15, r11, []);
            r15 = Reflect.apply(r24, r2, [r15]);
            r12 = r22;
            if (!(r15 === r3)) { block = 934; continue; }
            r15 = r11.trim;
            r12 = Reflect.apply(r15, r11, []);
          case 934:
            r1 = 20;
            r9[r1] = r31;
            r1 = 21;
            r9[r1] = r11;
            r1 = 22;
            r9[r1] = r12;
            r19 = r12;
          case 958:
            r12 = r9[23];
            if (!(r12 === r27)) { block = 972; continue; }
            r15 = r9[24];
            block = 1052; continue;
          case 972:
            r22 = new RegExp("^([a-z][a-z0-9+.-]*):", "i");
            r12 = r22.exec;
            r22 = Reflect.apply(r12, r22, [r27]);
            r4 = r22 == r3;
            r12 = void 0;
            if (r4) { block = 1027; continue; }
            r24 = r22[1];
            r4 = r24 == r3;
            r12 = void 0;
            if (r4) { block = 1027; continue; }
            r22 = r24.toLowerCase;
            r12 = Reflect.apply(r22, r24, []);
          case 1027:
            if (!(r12 == r3)) { block = 1035; continue; }
            r12 = "";
          case 1035:
            r1 = 23;
            r9[r1] = r27;
            r1 = 24;
            r9[r1] = r12;
            r15 = r12;
          case 1052:
            r12 = "http";
            r4 = r15 === r12;
            r12 = "https";
            r5 = r15 !== r12;
            if (!r5) { block = 1078; continue; }
            r5 = !r4;
          case 1078:
            r22 = globalThis;
            r24 = H.globalValue("Math");
            r15 = r24.max;
            r30 = H.globalValue("Math");
            r29 = r30.min;
            r1 = 0;
            r12 = 0;
            if (!r14) { block = 1112; continue; }
            r12 = r32;
          case 1112:
            r0 = 1;
            r12 = Reflect.apply(r29, r30, [r0, r12]);
            r12 = Reflect.apply(r15, r24, [r1, r12]);
            r15 = r9[25];
            if (!(r15 === r31)) { block = 1157; continue; }
            r15 = r9[26];
            if (!(r15 === r11)) { block = 1157; continue; }
            r15 = r9[27];
            if (!(r15 === r27)) { block = 1157; continue; }
            r38 = r9[28];
            block = 1231; continue;
          case 1157:
            r15 = r11;
            if (r31) { block = 1200; continue; }
            r29 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/([^/?#]+)", "i");
            r24 = r29.exec;
            r29 = Reflect.apply(r24, r29, [r27]);
            r24 = r27;
            if (!r29) { block = 1197; continue; }
            r24 = r29[1];
          case 1197:
            r15 = r24;
          case 1200:
            r0 = 25;
            r9[r0] = r31;
            r0 = 26;
            r9[r0] = r11;
            r0 = 27;
            r9[r0] = r27;
            r0 = 28;
            r9[r0] = r15;
            r38 = r15;
          case 1231:
            r15 = r9[29];
            if (!(r15 === r28)) { block = 1253; continue; }
            r15 = r9[30];
            if (!(r15 === r27)) { block = 1253; continue; }
            r24 = r9[31];
            block = 1282; continue;
          case 1253:
            r15 = make26455(r35);
            r0 = 29;
            r9[r0] = r28;
            r0 = 30;
            r9[r0] = r27;
            r0 = 31;
            r9[r0] = r15;
            r24 = r15;
          case 1282:
            r28 = r9[32];
            r15 = r13.inputBg;
            if (!(r28 === r15)) { block = 1302; continue; }
            r30 = r9[33];
            block = 1373; continue;
          case 1302:
            r15 = r20[15];
            r15 = Reflect.apply(r21, r2, [r15]);
            r15 = r15.styles;
            r28 = r15.addressField;
            r15 = [];
            r15[0] = r28;
            r28 = {backgroundColor: null};
            r29 = r13.inputBg;
            r28.backgroundColor = r29;
            r15[1] = r28;
            r28 = r13.inputBg;
            r0 = 32;
            r9[r0] = r28;
            r0 = 33;
            r9[r0] = r15;
            r30 = r15;
          case 1373:
            r15 = r9[34];
            if (!(r15 === r16)) { block = 1387; continue; }
            r32 = r9[35];
            block = 1413; continue;
          case 1387:
            r15 = "browser.page.connectionInfo";
            r15 = Reflect.apply(r16, r2, [r15]);
            r0 = 34;
            r9[r0] = r16;
            r0 = 35;
            r9[r0] = r15;
            r32 = r15;
          case 1413:
            r28 = r9[36];
            r15 = r13.textMuted;
            if (!(r28 === r15)) { block = 1464; continue; }
            r28 = r9[37];
            r15 = r13.textSecondary;
            if (!(r28 === r15)) { block = 1464; continue; }
            r15 = r9[38];
            if (!(r15 === r5)) { block = 1464; continue; }
            r15 = r9[39];
            if (!(r15 === r4)) { block = 1464; continue; }
            r28 = r9[40];
            block = 1607; continue;
          case 1464:
            r15 = r8[7];
            r34 = r15.jsx;
            r15 = r20[16];
            r29 = Reflect.apply(r21, r2, [r15]);
            if (r5) { block = 1528; continue; }
            r33 = r29.IconLockOutline16;
            if (r4) { block = 1501; continue; }
            r36 = r13.textSecondary;
            block = 1506; continue;
          case 1501:
            r36 = r13.textMuted;
          case 1506:
            r15 = {size: 16, color: null};
            r15.color = r36;
            r15 = Reflect.apply(r34, r2, [r33, r15]);
            block = 1559; continue;
          case 1528:
            r33 = r29.IconGlobeOutline18;
            r29 = {size: 18, color: null};
            r36 = r13.textMuted;
            r29.color = r36;
            r15 = Reflect.apply(r34, r2, [r33, r29]);
          case 1559:
            r29 = r13.textMuted;
            r0 = 36;
            r9[r0] = r29;
            r29 = r13.textSecondary;
            r0 = 37;
            r9[r0] = r29;
            r0 = 38;
            r9[r0] = r5;
            r0 = 39;
            r9[r0] = r4;
            r0 = 40;
            r9[r0] = r15;
            r28 = r15;
          case 1607:
            r15 = r9[41];
            if (!(r15 === r24)) { block = 1637; continue; }
            r15 = r9[42];
            if (!(r15 === r32)) { block = 1637; continue; }
            r15 = r9[43];
            if (!(r15 === r28)) { block = 1637; continue; }
            r29 = r9[44];
            block = 1738; continue;
          case 1637:
            r15 = r8[7];
            r34 = r15.jsx;
            r15 = r8[6];
            r33 = r15.default;
            r15 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r36 = r20[15];
            r36 = Reflect.apply(r21, r2, [r36]);
            r36 = r36.styles;
            r36 = r36.addressSecurityButton;
            r15.style = r36;
            r15.accessibilityLabel = r32;
            r15.onPress = r24;
            r15.children = r28;
            r15 = Reflect.apply(r34, r2, [r33, r15]);
            r0 = 41;
            r9[r0] = r24;
            r0 = 42;
            r9[r0] = r32;
            r0 = 43;
            r9[r0] = r28;
            r0 = 44;
            r9[r0] = r15;
            r29 = r15;
          case 1738:
            r28 = r9[45];
            r15 = r13.text;
            if (!(r28 === r15)) { block = 1757; continue; }
            r36 = r9[46];
            block = 1826; continue;
          case 1757:
            r15 = r20[15];
            r15 = Reflect.apply(r21, r2, [r15]);
            r15 = r15.styles;
            r28 = r15.addressInput;
            r15 = [];
            r15[0] = r28;
            r28 = {color: null};
            r32 = r13.text;
            r28.color = r32;
            r15[1] = r28;
            r28 = r13.text;
            r0 = 45;
            r9[r0] = r28;
            r0 = 46;
            r9[r0] = r15;
            r36 = r15;
          case 1826:
            r15 = r9[47];
            if (!(r15 === r26)) { block = 1840; continue; }
            r34 = r9[48];
            block = 1862; continue;
          case 1840:
            r15 = make26456(r35);
            r0 = 47;
            r9[r0] = r26;
            r0 = 48;
            r9[r0] = r15;
            r34 = r15;
          case 1862:
            r15 = r9[49];
            if (!(r15 === r26)) { block = 1884; continue; }
            r15 = r9[50];
            if (!(r15 === r27)) { block = 1884; continue; }
            r33 = r9[51];
            block = 1913; continue;
          case 1884:
            r15 = make26457(r35);
            r0 = 49;
            r9[r0] = r26;
            r0 = 50;
            r9[r0] = r27;
            r0 = 51;
            r9[r0] = r15;
            r33 = r15;
          case 1913:
            r15 = r9[52];
            if (!(r15 === r16)) { block = 1927; continue; }
            r32 = r9[53];
            block = 1953; continue;
          case 1927:
            r15 = "browser.home.placeholder";
            r15 = Reflect.apply(r16, r2, [r15]);
            r0 = 52;
            r9[r0] = r16;
            r0 = 53;
            r9[r0] = r15;
            r32 = r15;
          case 1953:
            r41 = r13.placeholder;
            r15 = r9[54];
            if (!(r15 === r16)) { block = 1972; continue; }
            r27 = r9[55];
            block = 1998; continue;
          case 1972:
            r15 = "browser.home.placeholder";
            r15 = Reflect.apply(r16, r2, [r15]);
            r0 = 54;
            r9[r0] = r16;
            r0 = 55;
            r9[r0] = r15;
            r27 = r15;
          case 1998:
            r28 = r9[56];
            r15 = r13.placeholder;
            if (!(r28 === r15)) { block = 2076; continue; }
            r15 = r9[57];
            if (!(r15 === r38)) { block = 2076; continue; }
            r15 = r9[58];
            if (!(r15 === r37)) { block = 2076; continue; }
            r15 = r9[59];
            if (!(r15 === r36)) { block = 2076; continue; }
            r15 = r9[60];
            if (!(r15 === r34)) { block = 2076; continue; }
            r15 = r9[61];
            if (!(r15 === r33)) { block = 2076; continue; }
            r15 = r9[62];
            if (!(r15 === r32)) { block = 2076; continue; }
            r15 = r9[63];
            if (!(r15 === r27)) { block = 2076; continue; }
            r28 = r9[64];
            block = 2221; continue;
          case 2076:
            r15 = r8[7];
            r40 = r15.jsx;
            r15 = r8[5];
            r39 = r15.default;
            r15 = {ref: null, style: null, value: null, onChangeText: null, onFocus: null, onBlur: null, onSubmitEditing: null, placeholder: null, placeholderTextColor: null, accessibilityLabel: null, accessibilityRole: "search", autoCapitalize: "none", autoCorrect: false, spellCheck: false, keyboardType: "web-search", returnKeyType: "go", selectTextOnFocus: true};
            r15.ref = r43;
            r15.style = r36;
            r15.value = r38;
            r15.onChangeText = r42;
            r15.onFocus = r34;
            r15.onBlur = r33;
            r15.onSubmitEditing = r37;
            r15.placeholder = r32;
            r15.placeholderTextColor = r41;
            r15.accessibilityLabel = r27;
            r15 = Reflect.apply(r40, r2, [r39, r15]);
            r39 = r13.placeholder;
            r0 = 56;
            r9[r0] = r39;
            r0 = 57;
            r9[r0] = r38;
            r0 = 58;
            r9[r0] = r37;
            r0 = 59;
            r9[r0] = r36;
            r0 = 60;
            r9[r0] = r34;
            r0 = 61;
            r9[r0] = r33;
            r0 = 62;
            r9[r0] = r32;
            r0 = 63;
            r9[r0] = r27;
            r0 = 64;
            r9[r0] = r15;
            r28 = r15;
          case 2221:
            r27 = r9[65];
            r15 = r13.inputBg;
            if (!(r27 === r15)) { block = 2294; continue; }
            r27 = r9[66];
            r15 = r13.textMuted;
            if (!(r27 === r15)) { block = 2294; continue; }
            r15 = r9[67];
            if (!(r15 === r31)) { block = 2294; continue; }
            r15 = r9[68];
            if (!(r15 === r26)) { block = 2294; continue; }
            r15 = r9[69];
            if (!(r15 === r16)) { block = 2294; continue; }
            r27 = r9[70];
            r15 = r11.length;
            if (!(r27 === r15)) { block = 2294; continue; }
            r27 = r9[71];
            block = 2598; continue;
          case 2294:
            r15 = null;
            if (!r31) { block = 2530; continue; }
            r32 = r11.length;
            r5 = r32 > r1;
            r15 = null;
            if (!r5) { block = 2530; continue; }
            r38 = r8[7];
            r34 = r38.jsx;
            r32 = r8[6];
            r33 = r32.default;
            r32 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPressIn: null, children: null};
            r36 = r20[15];
            r36 = Reflect.apply(r21, r2, [r36]);
            r36 = r36.styles;
            r36 = r36.inputClearButton;
            r32.style = r36;
            r36 = "browser.home.clearInput";
            r36 = Reflect.apply(r16, r2, [r36]);
            r32.accessibilityLabel = r36;
            r35 = make26458(r35);
            r32.onPressIn = r35;
            r37 = r38.jsx;
            r35 = r8[3];
            r36 = r35.View;
            r35 = {style: null, children: null};
            r39 = r20[15];
            r39 = Reflect.apply(r21, r2, [r39]);
            r39 = r39.styles;
            r40 = r39.inputClearDot;
            r39 = [];
            r39[0] = r40;
            r40 = {backgroundColor: null};
            r41 = r13.textMuted;
            r40.backgroundColor = r41;
            r39[1] = r40;
            r35.style = r39;
            r40 = r38.jsx;
            r38 = r20[16];
            r38 = Reflect.apply(r21, r2, [r38]);
            r39 = r38.IconCloseOutline16;
            r38 = {size: 10, color: null};
            r41 = r13.inputBg;
            r38.color = r41;
            r38 = Reflect.apply(r40, r2, [r39, r38]);
            r35.children = r38;
            r35 = Reflect.apply(r37, r2, [r36, r35]);
            r32.children = r35;
            r15 = Reflect.apply(r34, r2, [r33, r32]);
          case 2530:
            r32 = r13.inputBg;
            r0 = 65;
            r9[r0] = r32;
            r32 = r13.textMuted;
            r0 = 66;
            r9[r0] = r32;
            r0 = 67;
            r9[r0] = r31;
            r0 = 68;
            r9[r0] = r26;
            r0 = 69;
            r9[r0] = r16;
            r26 = r11.length;
            r0 = 70;
            r9[r0] = r26;
            r0 = 71;
            r9[r0] = r15;
            r27 = r15;
          case 2598:
            r26 = r9[72];
            r15 = r13.warn;
            if (!(r26 === r15)) { block = 2645; continue; }
            r15 = r9[73];
            if (!(r15 === r4)) { block = 2645; continue; }
            r15 = r9[74];
            if (!(r15 === r24)) { block = 2645; continue; }
            r15 = r9[75];
            if (!(r15 === r16)) { block = 2645; continue; }
            r26 = r9[76];
            block = 2843; continue;
          case 2645:
            r15 = null;
            if (!r4) { block = 2799; continue; }
            r34 = r8[7];
            r33 = r34.jsx;
            r31 = r8[6];
            r32 = r31.default;
            r31 = {accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r35 = "browser.page.connectionInfo";
            r35 = Reflect.apply(r16, r2, [r35]);
            r31.accessibilityLabel = r35;
            r31.onPress = r24;
            r36 = r34.jsx;
            r34 = r8[4];
            r35 = r34.default;
            r34 = {style: null, children: null};
            r37 = r20[15];
            r37 = Reflect.apply(r21, r2, [r37]);
            r37 = r37.styles;
            r38 = r37.addressBadge;
            r37 = [];
            r37[0] = r38;
            r38 = {color: null};
            r39 = r13.warn;
            r38.color = r39;
            r37[1] = r38;
            r34.style = r37;
            r37 = "browser.page.insecure";
            r37 = Reflect.apply(r16, r2, [r37]);
            r34.children = r37;
            r34 = Reflect.apply(r36, r2, [r35, r34]);
            r31.children = r34;
            r15 = Reflect.apply(r33, r2, [r32, r31]);
          case 2799:
            r31 = r13.warn;
            r0 = 72;
            r9[r0] = r31;
            r0 = 73;
            r9[r0] = r4;
            r0 = 74;
            r9[r0] = r24;
            r0 = 75;
            r9[r0] = r16;
            r0 = 76;
            r9[r0] = r15;
            r26 = r15;
          case 2843:
            r15 = r9[77];
            if (!(r15 === r30)) { block = 2889; continue; }
            r15 = r9[78];
            if (!(r15 === r29)) { block = 2889; continue; }
            r15 = r9[79];
            if (!(r15 === r28)) { block = 2889; continue; }
            r15 = r9[80];
            if (!(r15 === r27)) { block = 2889; continue; }
            r15 = r9[81];
            if (!(r15 === r26)) { block = 2889; continue; }
            r24 = r9[82];
            block = 2992; continue;
          case 2889:
            r15 = r8[7];
            r32 = r15.jsxs;
            r15 = r8[3];
            r31 = r15.View;
            r15 = {style: null, children: null};
            r15.style = r30;
            r33 = [];
            r33[0] = r29;
            r33[1] = r28;
            r33[2] = r27;
            r33[3] = r26;
            r15.children = r33;
            r15 = Reflect.apply(r32, r2, [r31, r15]);
            r0 = 77;
            r9[r0] = r30;
            r0 = 78;
            r9[r0] = r29;
            r0 = 79;
            r9[r0] = r28;
            r0 = 80;
            r9[r0] = r27;
            r0 = 81;
            r9[r0] = r26;
            r0 = 82;
            r9[r0] = r15;
            r24 = r15;
          case 2992:
            r15 = r9[83];
            if (!(r15 === r14)) { block = 3014; continue; }
            r15 = r9[84];
            if (!(r15 === r16)) { block = 3014; continue; }
            r27 = r9[85];
            block = 3061; continue;
          case 3014:
            if (r14) { block = 3028; continue; }
            r15 = "browser.page.reload";
            r15 = Reflect.apply(r16, r2, [r15]);
            block = 3037; continue;
          case 3028:
            r26 = "browser.page.stop";
            r15 = Reflect.apply(r16, r2, [r26]);
          case 3037:
            r0 = 83;
            r9[r0] = r14;
            r0 = 84;
            r9[r0] = r16;
            r0 = 85;
            r9[r0] = r15;
            r27 = r15;
          case 3061:
            r15 = r9[86];
            if (!(r15 === r14)) { block = 3075; continue; }
            r26 = r9[87];
            block = 3102; continue;
          case 3075:
            r15 = {busy: null};
            r15.busy = r14;
            r0 = 86;
            r9[r0] = r14;
            r0 = 87;
            r9[r0] = r15;
            r26 = r15;
          case 3102:
            if (!r14) { block = 3108; continue; }
            r25 = r7;
          case 3108:
            r15 = r9[88];
            r7 = r13.text;
            if (!(r15 === r7)) { block = 3135; continue; }
            r7 = r9[89];
            if (!(r7 === r14)) { block = 3135; continue; }
            r15 = r9[90];
            block = 3249; continue;
          case 3135:
            r7 = r8[7];
            r30 = r7.jsx;
            r7 = r20[16];
            r28 = Reflect.apply(r21, r2, [r7]);
            if (r14) { block = 3189; continue; }
            r29 = r28.IconReloadOutline16;
            r7 = {size: 16, color: null};
            r31 = r13.text;
            r7.color = r31;
            r7 = Reflect.apply(r30, r2, [r29, r7]);
            block = 3220; continue;
          case 3189:
            r29 = r28.IconCloseOutline16;
            r28 = {size: 16, color: null};
            r31 = r13.text;
            r28.color = r31;
            r7 = Reflect.apply(r30, r2, [r29, r28]);
          case 3220:
            r28 = r13.text;
            r0 = 88;
            r9[r0] = r28;
            r0 = 89;
            r9[r0] = r14;
            r0 = 90;
            r9[r0] = r7;
            r15 = r7;
          case 3249:
            r7 = r9[91];
            if (!(r7 === r27)) { block = 3287; continue; }
            r7 = r9[92];
            if (!(r7 === r26)) { block = 3287; continue; }
            r7 = r9[93];
            if (!(r7 === r25)) { block = 3287; continue; }
            r7 = r9[94];
            if (!(r7 === r15)) { block = 3287; continue; }
            r14 = r9[95];
            block = 3399; continue;
          case 3287:
            r7 = r8[7];
            r29 = r7.jsx;
            r7 = r8[6];
            r28 = r7.default;
            r7 = {style: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, onPress: null, children: null};
            r30 = r20[15];
            r30 = Reflect.apply(r21, r2, [r30]);
            r30 = r30.styles;
            r30 = r30.addressAction;
            r7.style = r30;
            r7.accessibilityLabel = r27;
            r7.accessibilityState = r26;
            r7.onPress = r25;
            r7.children = r15;
            r7 = Reflect.apply(r29, r2, [r28, r7]);
            r0 = 91;
            r9[r0] = r27;
            r0 = 92;
            r9[r0] = r26;
            r0 = 93;
            r9[r0] = r25;
            r0 = 94;
            r9[r0] = r15;
            r0 = 95;
            r9[r0] = r7;
            r14 = r7;
          case 3399:
            if (!(r10 == r3)) { block = 3405; continue; }
            r10 = null;
          case 3405:
            r7 = r9[96];
            if (!(r7 === r24)) { block = 3435; continue; }
            r7 = r9[97];
            if (!(r7 === r14)) { block = 3435; continue; }
            r7 = r9[98];
            if (!(r7 === r10)) { block = 3435; continue; }
            r15 = r9[99];
            block = 3540; continue;
          case 3435:
            r7 = r8[7];
            r26 = r7.jsxs;
            r7 = r8[3];
            r25 = r7.View;
            r7 = {style: null, children: null};
            r27 = r20[15];
            r27 = Reflect.apply(r21, r2, [r27]);
            r27 = r27.styles;
            r27 = r27.addressBar;
            r7.style = r27;
            r27 = [];
            r27[0] = r24;
            r27[1] = r14;
            r27[2] = r10;
            r7.children = r27;
            r7 = Reflect.apply(r26, r2, [r25, r7]);
            r0 = 96;
            r9[r0] = r24;
            r0 = 97;
            r9[r0] = r14;
            r0 = 98;
            r9[r0] = r10;
            r0 = 99;
            r9[r0] = r7;
            r15 = r7;
          case 3540:
            r7 = r9[100];
            if (!(r7 === r13)) { block = 3589; continue; }
            r7 = r9[101];
            if (!(r7 === r23)) { block = 3589; continue; }
            r7 = r9[102];
            if (!(r7 === r18)) { block = 3589; continue; }
            r7 = r9[103];
            if (!(r7 === r17)) { block = 3589; continue; }
            r7 = r9[104];
            if (!(r7 === r11)) { block = 3589; continue; }
            r14 = r9[105];
            block = 3756; continue;
          case 3589:
            r7 = r17.length;
            r4 = r7 > r1;
            r7 = null;
            if (!r4) { block = 3711; continue; }
            r10 = r8[7];
            r25 = r10.jsx;
            r10 = r20[17];
            r10 = Reflect.apply(r21, r2, [r10]);
            r24 = r10.SuggestionList;
            r10 = {items: null, query: null, containerStyle: null, rowStyle: null, onOpen: null, onFill: null, colors: null};
            r10.items = r17;
            r10.query = r11;
            r26 = r20[15];
            r26 = Reflect.apply(r21, r2, [r26]);
            r26 = r26.styles;
            r26 = r26.addressSuggest;
            r10.containerStyle = r26;
            r26 = r20[15];
            r26 = Reflect.apply(r21, r2, [r26]);
            r26 = r26.styles;
            r26 = r26.homeRow;
            r10.rowStyle = r26;
            r10.onOpen = r18;
            r10.onFill = r23;
            r10.colors = r13;
            r7 = Reflect.apply(r25, r2, [r24, r10]);
          case 3711:
            r0 = 100;
            r9[r0] = r13;
            r0 = 101;
            r9[r0] = r23;
            r0 = 102;
            r9[r0] = r18;
            r0 = 103;
            r9[r0] = r17;
            r0 = 104;
            r9[r0] = r11;
            r0 = 105;
            r9[r0] = r7;
            r14 = r7;
          case 3756:
            r7 = r9[106];
            if (!(r7 === r13)) { block = 3826; continue; }
            r7 = r9[107];
            if (!(r7 === r23)) { block = 3826; continue; }
            r7 = r9[108];
            if (!(r7 === r19)) { block = 3826; continue; }
            r7 = r9[109];
            if (!(r7 === r18)) { block = 3826; continue; }
            r10 = r9[110];
            r7 = r17.length;
            if (!(r10 === r7)) { block = 3826; continue; }
            r7 = r9[111];
            if (!(r7 === r16)) { block = 3826; continue; }
            r7 = r9[112];
            if (!(r7 === r11)) { block = 3826; continue; }
            r10 = r9[113];
            block = 4084; continue;
          case 3826:
            r7 = r19.length;
            r4 = r7 > r1;
            r7 = null;
            if (!r4) { block = 4020; continue; }
            r24 = r17.length;
            r7 = null;
            if (!(r24 === r1)) { block = 4020; continue; }
            r24 = r8[7];
            r26 = r24.jsx;
            r24 = r20[17];
            r24 = Reflect.apply(r21, r2, [r24]);
            r25 = r24.SuggestionList;
            r24 = {items: null, query: null, containerStyle: null, rowStyle: null, onOpen: null, onFill: null, fillLabel: null, colors: null};
            r28 = {title: null, url: null, kind: "search"};
            r29 = {query: null};
            r29.query = r19;
            r27 = "browser.home.search";
            r27 = Reflect.apply(r16, r2, [r27, r29]);
            r28.title = r27;
            r28.url = r19;
            r27 = [];
            r27[0] = r28;
            r24.items = r27;
            r24.query = r11;
            r27 = r20[15];
            r27 = Reflect.apply(r21, r2, [r27]);
            r27 = r27.styles;
            r27 = r27.addressSuggest;
            r24.containerStyle = r27;
            r27 = r20[15];
            r27 = Reflect.apply(r21, r2, [r27]);
            r27 = r27.styles;
            r27 = r27.homeRow;
            r24.rowStyle = r27;
            r24.onOpen = r18;
            r24.onFill = r23;
            r27 = "browser.suggestion.fill";
            r27 = Reflect.apply(r16, r2, [r27]);
            r24.fillLabel = r27;
            r24.colors = r13;
            r7 = Reflect.apply(r26, r2, [r25, r24]);
          case 4020:
            r0 = 106;
            r9[r0] = r13;
            r0 = 107;
            r9[r0] = r23;
            r0 = 108;
            r9[r0] = r19;
            r0 = 109;
            r9[r0] = r18;
            r17 = r17.length;
            r0 = 110;
            r9[r0] = r17;
            r0 = 111;
            r9[r0] = r16;
            r0 = 112;
            r9[r0] = r11;
            r0 = 113;
            r9[r0] = r7;
            r10 = r7;
          case 4084:
            r7 = r9[114];
            if (!(r7 === r15)) { block = 4114; continue; }
            r7 = r9[115];
            if (!(r7 === r14)) { block = 4114; continue; }
            r7 = r9[116];
            if (!(r7 === r10)) { block = 4114; continue; }
            r11 = r9[117];
            block = 4219; continue;
          case 4114:
            r7 = r8[7];
            r17 = r7.jsxs;
            r7 = r8[3];
            r16 = r7.View;
            r7 = {style: null, children: null};
            r18 = r20[15];
            r18 = Reflect.apply(r21, r2, [r18]);
            r18 = r18.styles;
            r18 = r18.addressBarLayer;
            r7.style = r18;
            r18 = [];
            r18[0] = r15;
            r18[1] = r14;
            r18[2] = r10;
            r7.children = r18;
            r7 = Reflect.apply(r17, r2, [r16, r7]);
            r0 = 114;
            r9[r0] = r15;
            r0 = 115;
            r9[r0] = r14;
            r0 = 116;
            r9[r0] = r10;
            r0 = 117;
            r9[r0] = r7;
            r11 = r7;
          case 4219:
            r10 = r9[118];
            r7 = r13.border;
            if (!(r10 === r7)) { block = 4262; continue; }
            r10 = r9[119];
            r7 = r13.primary;
            if (!(r10 === r7)) { block = 4262; continue; }
            r7 = r9[120];
            if (!(r7 === r12)) { block = 4262; continue; }
            r10 = r9[121];
            block = 4527; continue;
          case 4262:
            r4 = r12 > r1;
            r7 = null;
            if (!r4) { block = 4486; continue; }
            r18 = r8[7];
            r16 = r18.jsx;
            r17 = r8[3];
            r15 = r17.View;
            r14 = {style: null, children: null};
            r19 = r20[15];
            r19 = Reflect.apply(r21, r2, [r19]);
            r19 = r19.styles;
            r23 = r19.progressTrack;
            r19 = [];
            r19[0] = r23;
            r23 = {backgroundColor: null};
            r24 = r13.border;
            r23.backgroundColor = r24;
            r19[1] = r23;
            r14.style = r19;
            r19 = r18.jsx;
            r18 = r17.View;
            r17 = {style: null};
            r20 = r20[15];
            r20 = Reflect.apply(r21, r2, [r20]);
            r20 = r20.styles;
            r21 = r20.progressFill;
            r20 = [];
            r20[0] = r21;
            r21 = {backgroundColor: null, width: null};
            r23 = r13.primary;
            r21.backgroundColor = r23;
            r24 = H.globalValue("Math");
            r23 = r24.round;
            r1 = 100;
            r1 = r12 * r1;
            r25 = Reflect.apply(r23, r24, [r1]);
            r22 = H.globalValue("HermesInternal");
            r24 = r22.concat;
            r23 = "%";
            r22 = "";
            r22 = Reflect.apply(r24, r22, [r25, r23]);
            r21.width = r22;
            r20[1] = r21;
            r17.style = r20;
            r17 = Reflect.apply(r19, r2, [r18, r17]);
            r14.children = r17;
            r7 = Reflect.apply(r16, r2, [r15, r14]);
          case 4486:
            r14 = r13.border;
            r1 = 118;
            r9[r1] = r14;
            r13 = r13.primary;
            r1 = 119;
            r9[r1] = r13;
            r1 = 120;
            r9[r1] = r12;
            r1 = 121;
            r9[r1] = r7;
            r10 = r7;
          case 4527:
            r7 = r9[122];
            if (!(r7 === r11)) { block = 4549; continue; }
            r7 = r9[123];
            if (!(r7 === r10)) { block = 4549; continue; }
            r7 = r9[124];
            block = 4615; continue;
          case 4549:
            r8 = r8[7];
            r13 = r8.jsxs;
            r12 = r8.Fragment;
            r8 = {children: null};
            r14 = [];
            r14[0] = r11;
            r14[1] = r10;
            r8.children = r14;
            r8 = Reflect.apply(r13, r2, [r12, r8]);
            r1 = 122;
            r9[r1] = r11;
            r1 = 123;
            r9[r1] = r10;
            r1 = 124;
            r9[r1] = r8;
            r7 = r8;
          case 4615:
            return r7;
        }
      }
    }, env);
  }

  // F26450 · t1
  function make26450(env) {
    return H.capture(function t1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arg1;
      r4 = r2[7];
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r3]);
      r2 = r2[3];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F26451 · t2
  function make26451(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[6];
      if (!(r2)) {
        r2 = r1[5];
        r1 = r1[0];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26452 · t4
  function make26452(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r5 = r3[4];
      r4 = r5.trim;
      r4 = Reflect.apply(r4, r5, []);
      r5 = r4.length;
      r0 = 0;
      if (!(r5 === r0)) {
        r5 = r3[9];
        r1 = true;
        r5.current = r1;
        r5 = r3[8];
        r2 = false;
        r1 = void 0;
        r5 = Reflect.apply(r5, r1, [r2]);
        r3 = r3[1];
        r3 = Reflect.apply(r3, r1, [r4]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26453 · t5
  function make26453(env) {
    return H.capture(function t5(arg1) {
      const value = env[9];
      value.current = true;
      const value2 = env[5];
      value2(arg1);
      const value3 = env[8];
      value3(false);
      const value4 = env[1];
      value4(arg1);
      return void 0;
    }, env);
  }

  // F26454 · t6
  function make26454(env) {
    return H.capture(function t6(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[9];
      r0 = true;
      r3.current = r0;
      r4 = r2[5];
      r1 = void 0;
      r3 = arg1;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r2[8];
      r3 = Reflect.apply(r3, r1, [r0]);
      r2 = r2[10];
      r3 = r2.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.focus;
        r2 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F26455 · t11
  function make26455(env) {
    return H.capture(function t11() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r4 = r3[2];
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r3 = r3[0];
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F26456 · t17
  function make26456(env) {
    return H.capture(function t17() {
      const value = env[8];
      return value(true);
    }, env);
  }

  // F26457 · t18
  function make26457(env) {
    return H.capture(function t18() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r2 = r3[8];
      r1 = false;
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      r2 = r3[9];
      r4 = r2.current;
      if (!(r4)) {
        r4 = r3[5];
        r3 = r3[0];
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r2.current = r1;
      return r0;
    }, env);
  }

  // F26458 · onPressIn
  function make26458(env) {
    return H.capture(function onPressIn() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[9];
      r0 = true;
      r3.current = r0;
      r4 = r2[5];
      r3 = "";
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r2[8];
      r3 = Reflect.apply(r3, r1, [r0]);
      r2 = r2[10];
      r3 = r2.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.focus;
        r2 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  return make2277(void 0);
};
