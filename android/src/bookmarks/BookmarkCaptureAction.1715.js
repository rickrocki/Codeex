// Metro 1715 · BookmarkCaptureAction
module.exports = function(H) {
  // F1716
  function make1716(env) {
    return H.capture(function module1715(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.BookmarkCaptureAction = make11791(scope);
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
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      return void 0;
    }, env);
  }

  // F11791 · BookmarkCaptureAction
  function make11791(env) {
    return H.capture(function BookmarkCaptureAction(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r18 = H.scope(env);
            r6 = arg1;
            r7 = r6.save;
            r18[0] = r7;
            r20 = r6.style;
            r17 = r6.textStyle;
            r14 = r6.color;
            r19 = r6.disabled;
            r2 = void 0;
            if (!(r19 === r2)) { block = 45; continue; }
            r19 = false;
          case 45:
            r15 = r6.iconOnly;
            if (!(r15 === r2)) { block = 57; continue; }
            r15 = false;
          case 57:
            r9 = env;
            r18[1] = r2;
            r18[2] = r2;
            r18[3] = r2;
            r18[4] = r2;
            r18[5] = r2;
            r12 = r9[0];
            r10 = r9[1];
            r6 = r10[7];
            r6 = Reflect.apply(r12, r2, [r6]);
            r6 = r6.useT;
            r7 = Reflect.apply(r6, r2, []);
            r18[1] = r7;
            r6 = r9[3];
            r11 = r6.useState;
            r8 = "idle";
            r8 = Reflect.apply(r11, r2, [r8]);
            r16 = r8;
            r11 = H.begin(r16);
            r8 = r16;
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r8 = r11;
            r3 = r8 === r2;
            r8 = void 0;
            if (r3) { block = 156; continue; }
            r8 = r13;
          case 156:
            r13 = void 0;
            if (r3) { block = 186; continue; }
            step = H.next(r11); if (step) { r16 = step.value; } else { r11 = r16 = void 0; };
            r21 = r11;
            r4 = r21 === r2;
            r13 = void 0;
            r3 = r4;
            if (r4) { block = 186; continue; }
            r13 = r16;
            r3 = r4;
          case 186:
            r18[2] = r13;
            if (r3) { block = 196; continue; }
            H.close(r11, false);
          case 196:
            r11 = r6.useState;
            r4 = null;
            r13 = Reflect.apply(r11, r2, [r4]);
            r16 = r13;
            r11 = H.begin(r16);
            r13 = r16;
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r21 = r11;
            r3 = r21 === r2;
            r25 = void 0;
            if (r3) { block = 236; continue; }
            r25 = r13;
          case 236:
            r13 = void 0;
            if (r3) { block = 266; continue; }
            step = H.next(r11); if (step) { r16 = step.value; } else { r11 = r16 = void 0; };
            r21 = r11;
            r5 = r21 === r2;
            r13 = void 0;
            r3 = r5;
            if (r5) { block = 266; continue; }
            r13 = r16;
            r3 = r5;
          case 266:
            r18[3] = r13;
            if (r3) { block = 276; continue; }
            H.close(r11, false);
          case 276:
            r11 = r6.useRef;
            r11 = Reflect.apply(r11, r2, [r4]);
            r18[4] = r11;
            r13 = r6.useEffect;
            r11 = [];
            r6 = make23370(r18);
            r6 = Reflect.apply(r13, r2, [r6, r11]);
            r6 = H.scope(r18);
            r6[0] = r2;
            r11 = r9[2];
            r13 = r11.default;
            r11 = make32079(r6);
            r11 = Reflect.apply(r13, r2, [r11]);
            r6[0] = r11;
            r6 = make32080(r6);
            r18[5] = r6;
            r11 = "";
            r21 = r11;
            if (!r25) { block = 496; continue; }
            r6 = r25.total;
            if (!r6) { block = 385; continue; }
            r6 = r25.total;
            r1 = 0;
            if (r6 > r1) { block = 413; continue; }
          case 385:
            r6 = r10[11];
            r6 = Reflect.apply(r12, r2, [r6]);
            r13 = r6.formatBytesMB;
            r6 = r25.loaded;
            r6 = Reflect.apply(r13, r2, [r6]);
            block = 493; continue;
          case 413:
            r13 = globalThis;
            r23 = H.globalValue("Math");
            r22 = r23.min;
            r24 = H.globalValue("Math");
            r16 = r24.floor;
            r26 = r25.loaded;
            r1 = 100;
            r0 = r1 * r26;
            r25 = r25.total;
            r0 = r0 / r25;
            r16 = Reflect.apply(r16, r24, [r0]);
            r22 = Reflect.apply(r22, r23, [r1, r16]);
            r13 = H.globalValue("HermesInternal");
            r16 = r13.concat;
            r13 = "%";
            r6 = Reflect.apply(r16, r11, [r22, r13]);
          case 493:
            r21 = r6;
          case 496:
            r6 = "saving";
            r3 = r8 === r6;
            if (r3) { block = 556; continue; }
            r6 = "failed";
            if (r8 === r6) { block = 545; continue; }
            r6 = "saved";
            if (r8 === r6) { block = 534; continue; }
            r6 = "bookmarks.action.save";
            r16 = Reflect.apply(r7, r2, [r6]);
            block = 543; continue;
          case 534:
            r6 = "bookmarks.action.saved";
            r16 = Reflect.apply(r7, r2, [r6]);
          case 543:
            block = 554; continue;
          case 545:
            r6 = "bookmarks.action.retry";
            r16 = Reflect.apply(r7, r2, [r6]);
          case 554:
            block = 612; continue;
          case 556:
            r6 = "bookmarks.action.cancel";
            r8 = Reflect.apply(r7, r2, [r6]);
            r7 = r11;
            if (!r21) { block = 593; continue; }
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r13 = r6.concat;
            r6 = " ";
            r7 = Reflect.apply(r13, r6, [r21]);
          case 593:
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r6 = r6.concat;
            r16 = Reflect.apply(r6, r11, [r8, r7]);
          case 612:
            r13 = r9[6];
            r8 = r13.jsx;
            r11 = r9[4];
            r7 = r11.Pressable;
            r6 = {style: null, disabled: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r6.style = r20;
            if (!r19) { block = 650; continue; }
            r19 = !r3;
          case 650:
            r6.disabled = r19;
            r6.accessibilityLabel = r16;
            r18 = make23371(r18);
            r6.onPress = r18;
            r13 = r13.jsx;
            if (r15) { block = 727; continue; }
            r9 = r9[5];
            r15 = r9.default;
            if (!(r17 == r4)) { block = 701; continue; }
            r9 = {color: null};
            r9.color = r14;
            r17 = r9;
          case 701:
            r9 = {style: null, numberOfLines: 1, children: null};
            r9.style = r17;
            r9.children = r16;
            r9 = Reflect.apply(r13, r2, [r15, r9]);
            block = 796; continue;
          case 727:
            if (r3) { block = 767; continue; }
            r10 = r10[12];
            r10 = Reflect.apply(r12, r2, [r10]);
            r12 = r10.IconBookmarkOutline16;
            r10 = {size: 16, color: null};
            r10.color = r14;
            r10 = Reflect.apply(r13, r2, [r12, r10]);
            block = 793; continue;
          case 767:
            r12 = r11.ActivityIndicator;
            r11 = {size: "small", color: null};
            r11.color = r14;
            r10 = Reflect.apply(r13, r2, [r12, r11]);
          case 793:
            r9 = r10;
          case 796:
            r6.children = r9;
            r6 = Reflect.apply(r8, r2, [r7, r6]);
            return r6;
        }
      }
    }, env);
  }

  // F23370
  function make23370(env) {
    return H.capture(function fn23370() {
      return make32078(env);
    }, env);
  }

  // F23371 · onPress
  function make23371(env) {
    return H.capture(function onPress() {
      const value = env[5];
      value();
      return void 0;
    }, env);
  }

  // F32078
  function make32078(env) {
    return H.capture(function fn32078() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[4];
      r3 = r1.current;
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = r3.abort;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F32079
  function make32079(env) {
    return H.capture(function fn32079() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36718(scope));
    }, env);
  }

  // F32080 · run
  function make32080(env) {
    return H.capture(function run() {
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

  // F36718 · ?anon_0_
  function make36718(env) {
    return H.capture(function fn36718() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42;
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
              if (r0 === r4) { block = 1337; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r25 = r2;
              r7 = 3;
              r5 = 1;
              r24 = 0;
              r23 = globalThis;
              r22 = "saving";
              r21 = void 0;
              r20 = null;
              r19 = env.p;
              r18 = r19.p;
              r17 = "idle";
              r16 = "failed";
              r15 = "bookmarks.error.save";
              r14 = " · ";
              r13 = "";
              r12 = "AbortError";
              r11 = "bookmarks.error.assetUnavailable";
              r10 = "saved";
              r9 = "bookmarks.action.saved";
              r8 = "empty";
              if (r25 === r7) { block = 1303; continue; }
            case 101:
              handler = 1255;
              r2 = r4;
              r1[5] = r4;
              r25 = r1[4];
              if (r24 === r25) { block = 1023; continue; }
              if (r5 === r25) { block = 924; continue; }
              if (r4 === r25) { block = 536; continue; }
              if (r3 === r5) { block = 527; continue; }
              if (r3 === r4) { block = 418; continue; }
              r25 = r1[0];
              r25[1] = r0;
              r25 = r25[0];
              r25 = r25.signal;
              r25 = r25.aborted;
              if (r25) { block = 309; continue; }
              r25 = r1[0];
              r25 = r25[1];
              r25 = r25.status;
              if (r25 === r8) { block = 269; continue; }
              r25 = r1[1];
              r27 = r25.p;
              r26 = r27[2];
              r26 = Reflect.apply(r26, r21, [r10]);
              r25 = r25.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[8];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.showToast;
              r25 = {text: null};
              r27 = r27[1];
              r27 = Reflect.apply(r27, r21, [r9]);
              r25.text = r27;
              r25 = Reflect.apply(r26, r21, [r25]);
              r1[3] = r5;
              block = 815; continue;
            case 269:
              handler = 1255;
              r25 = r1[1];
              r27 = H.globalValue("Error");
              r25 = r25.p;
              r25 = r25[1];
              r34 = Reflect.apply(r25, r21, [r11]);
              r26 = void 0;
              r35 = r26;
              r25 = Reflect.construct(r27, [r34]);
              r25 = H.isObject(r25) ? r25 : r26;
              throw r25;
            case 309:
              handler = 1255;
              r1[3] = r24;
              r25 = r1[0];
              r26 = r1[1];
              r26 = r26.p;
              r26 = r26[4];
              r26 = r26.current;
              r25 = r25[0];
              if (!(r26 === r25)) { block = 360; continue; }
              r25 = r1[1];
              r25 = r25.p;
              r25 = r25[4];
              r25.current = r20;
            case 360:
              handler = 1255;
              r25 = r1[0];
              r25 = r25[0];
              r25 = r25.signal;
              r25 = r25.aborted;
              if (!r25) { block = 399; continue; }
              r25 = r1[1];
              r25 = r25.p;
              r25 = r25[2];
              r25 = Reflect.apply(r25, r21, [r17]);
            case 399:
              handler = 1255;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 418:
              handler = 1255;
              r1[3] = r24;
              r25 = r1[0];
              r26 = r1[1];
              r26 = r26.p;
              r26 = r26[4];
              r26 = r26.current;
              r25 = r25[0];
              if (!(r26 === r25)) { block = 469; continue; }
              r25 = r1[1];
              r25 = r25.p;
              r25 = r25[4];
              r25.current = r20;
            case 469:
              handler = 1255;
              r25 = r1[0];
              r25 = r25[0];
              r25 = r25.signal;
              r25 = r25.aborted;
              if (!r25) { block = 508; continue; }
              r25 = r1[1];
              r25 = r25.p;
              r25 = r25[2];
              r25 = Reflect.apply(r25, r21, [r17]);
            case 508:
              handler = 1255;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 527:
              handler = 1255;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 536:
              handler = 1255;
              r25 = r1[0];
              r26 = r1[2];
              r6 = r26;
              r1[3] = r5;
              r25[2] = r26;
              r25 = r25[0];
              r25 = r25.signal;
              r25 = r25.aborted;
              if (r25) { block = 798; continue; }
              r26 = r1[0];
              r25 = r1[1];
              r26 = r26[2];
              r25 = r25.p.p;
              r27 = r25[0];
              r25 = r25[1];
              r25 = r25[9];
              r25 = Reflect.apply(r27, r21, [r25]);
              r25 = r25.DeliverableCancelledError;
              r25 = r26 instanceof r25;
              if (r25) { block = 798; continue; }
              r25 = r1[0];
              r26 = r25[2];
              r25 = H.globalValue("Error");
              r25 = r26 instanceof r25;
              if (!r25) { block = 666; continue; }
              r25 = r1[0];
              r25 = r25[2];
              r25 = r25.name;
              if (r25 === r12) { block = 798; continue; }
            case 666:
              handler = 1255;
              r28 = r1[0];
              r25 = r1[1];
              r27 = r25.p;
              r26 = r27[2];
              r26 = Reflect.apply(r26, r21, [r16]);
              r30 = r25.p.p;
              r26 = r30[0];
              r25 = r30[1];
              r25 = r25[8];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.showToast;
              r25 = {text: null, tone: "warn"};
              r29 = r27[1];
              r29 = Reflect.apply(r29, r21, [r15]);
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[10];
              r30 = Reflect.apply(r31, r21, [r30]);
              r30 = r30.errMsg;
              r28 = r28[2];
              r27 = r27[1];
              r28 = Reflect.apply(r30, r21, [r28, r27]);
              r27 = H.globalValue("HermesInternal");
              r27 = r27.concat;
              r27 = Reflect.apply(r27, r13, [r29, r14, r28]);
              r25.text = r27;
              r25 = Reflect.apply(r26, r21, [r25]);
              block = 815; continue;
            case 798:
              handler = 1255;
              r25 = r1[1];
              r25 = r25.p;
              r25 = r25[2];
              r25 = Reflect.apply(r25, r21, [r17]);
            case 815:
              handler = 1255;
              r1[3] = r24;
              r25 = r1[0];
              r26 = r1[1];
              r26 = r26.p;
              r26 = r26[4];
              r26 = r26.current;
              r25 = r25[0];
              if (!(r26 === r25)) { block = 866; continue; }
              r25 = r1[1];
              r25 = r25.p;
              r25 = r25[4];
              r25.current = r20;
            case 866:
              handler = 1255;
              r25 = r1[0];
              r25 = r25[0];
              r25 = r25.signal;
              r25 = r25.aborted;
              if (!r25) { block = 905; continue; }
              r25 = r1[1];
              r25 = r25.p;
              r25 = r25[2];
              r25 = Reflect.apply(r25, r21, [r17]);
            case 905:
              handler = 1255;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 924:
              handler = 1255;
              r26 = r1[0];
              r27 = r1[1];
              r25 = r1[2];
              r6 = r25;
              r1[3] = r24;
              r27 = r27.p;
              r27 = r27[4];
              r27 = r27.current;
              r26 = r26[0];
              if (!(r27 === r26)) { block = 982; continue; }
              r26 = r1[1];
              r26 = r26.p;
              r26 = r26[4];
              r26.current = r20;
            case 982:
              handler = 1255;
              r26 = r1[0];
              r26 = r26[0];
              r26 = r26.signal;
              r26 = r26.aborted;
              if (!r26) { block = 1021; continue; }
              r26 = r1[1];
              r26 = r26.p;
              r26 = r26[2];
              r26 = Reflect.apply(r26, r21, [r17]);
            case 1021:
              handler = 1255;
              throw r25;
            case 1023:
              handler = 1255;
              if (r3 === r5) { block = 1246; continue; }
              if (r3 === r4) { block = 1227; continue; }
              r1[1] = r19;
              r25 = H.scope(r18);
              r1[0] = r25;
              r25[0] = r21;
              r25[1] = r21;
              r26 = r18[4];
              r26 = r26.current;
              if (r26) { block = 1189; continue; }
              r26 = H.globalValue("AbortController");
              r27 = void 0;
              r35 = r27;
              r26 = Reflect.construct(r26, []);
              r27 = H.isObject(r26) ? r26 : r27;
              r25[0] = r27;
              r25 = r18[4];
              r25.current = r27;
              r25 = r18[2];
              r25 = Reflect.apply(r25, r21, [r22]);
              r25 = r18[3];
              r25 = Reflect.apply(r25, r21, [r20]);
              r1[3] = r4;
              r26 = r18[0];
              r25 = {signal: null, onProgress: null};
              r27 = r27.signal;
              r25.signal = r27;
              r27 = make38309(r18);
              r25.onProgress = r27;
              r26 = Reflect.apply(r26, r21, [r25]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1189:
              handler = 1255;
              r25 = r18[4];
              r26 = r25.current;
              r25 = r26.abort;
              r25 = Reflect.apply(r25, r26, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 1227:
              handler = 1255;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1246:
              handler = 1255;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1255:
              handler = -1;
              r25 = caught;
              r6 = r25;
              r1[2] = r25;
              r25 = r1[3];
              if (r24 === r25) { block = 1294; continue; }
              if (r5 === r25) { block = 1285; continue; }
              r1[4] = r4;
              block = 101; continue;
            case 1285:
              handler = -1;
              r1[4] = r5;
              block = 101; continue;
            case 1294:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1303:
              handler = -1;
              if (r3 === r5) { block = 1335; continue; }
              if (r3 === r4) { block = 1323; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1323:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1335:
              handler = -1;
              throw r0;
            case 1337:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r34 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r34);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38309 · onProgress
  function make38309(env) {
    return H.capture(function onProgress(arg1, arg2) {
      const value = env[3];
      const value2 = {loaded: null, total: null};
      value2.loaded = arg1;
      value2.total = arg2;
      value(value2);
      return void 0;
    }, env);
  }

  return make1716(void 0);
};
