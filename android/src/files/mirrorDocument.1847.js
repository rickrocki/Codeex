// Metro 1847 · mirrorDocument
module.exports = function(H) {
  // F1848
  function make1848(env) {
    return H.capture(function module1847(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make12877(scope);
      scope[10] = make12878(scope);
      scope[11] = make12879(scope);
      scope[12] = make12880(scope);
      scope[13] = make12882(scope);
      scope[14] = make12884(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.mirrorDocument = make12881(scope);
      exports.mirrorMarkdownImages = make12883(scope);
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
      scope[4] = 40;
      scope[5] = 8388608;
      scope[6] = 2097152;
      scope[7] = 8000;
      scope[8] = 4;
      return void 0;
    }, env);
  }

  // F12877 · prepareAssets
  function make12877(env) {
    return H.capture(function prepareAssets(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F12878 · _prepareAssets
  function make12878(env) {
    return H.capture(function _prepareAssets() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24055(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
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

  // F12879 · writeMirror
  function make12879(env) {
    return H.capture(function writeMirror(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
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

  // F12880 · _writeMirror
  function make12880(env) {
    return H.capture(function _writeMirror() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24056(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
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

  // F12881 · mirrorDocument
  function make12881(env) {
    return H.capture(function mirrorDocument(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F12882 · _mirrorDocument
  function make12882(env) {
    return H.capture(function _mirrorDocument() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24057(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F12883 · mirrorMarkdownImages
  function make12883(env) {
    return H.capture(function mirrorMarkdownImages(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[14];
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

  // F12884 · _mirrorMarkdownImages
  function make12884(env) {
    return H.capture(function _mirrorMarkdownImages() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24058(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[14] = r2;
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

  // F24055
  function make24055(env) {
    return H.capture(function fn24055(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32496(scope));
    }, env);
  }

  // F24056
  function make24056(env) {
    return H.capture(function fn24056(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32497(scope));
    }, env);
  }

  // F24057
  function make24057(env) {
    return H.capture(function fn24057(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[13] = 0;
      scope[14] = 0;
      return H.generator(make32498(scope));
    }, env);
  }

  // F24058
  function make24058(env) {
    return H.capture(function fn24058(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[7] = 0;
      scope[8] = 0;
      return H.generator(make32499(scope));
    }, env);
  }

  // F32496 · ?anon_0_
  function make32496(env) {
    return H.capture(function fn32496(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 806; continue; }
              r0 = arg2;
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = globalThis;
              r10 = env.p;
              r9 = null;
              r8 = "abort";
              if (r14 === r7) { block = 772; continue; }
            case 57:
              handler = 737;
              r2 = r4;
              r1[7] = r4;
              r14 = r1[6];
              if (r13 === r14) { block = 465; continue; }
              if (r5 === r14) { block = 375; continue; }
              if (r3 === r5) { block = 366; continue; }
              if (r3 === r4) { block = 266; continue; }
              r14 = r1[2];
              r15 = r14[0];
              r16 = r15 == r9;
              r14 = void 0;
              if (r16) { block = 119; continue; }
              r14 = r15.aborted;
            case 119:
              handler = 737;
              if (r14) { block = 222; continue; }
              r1[5] = r13;
              r14 = r1[2];
              r15 = r14[2];
              if (r15 === r12) { block = 153; continue; }
              r15 = H.globalValue("clearTimeout");
              r14 = r14[2];
              r14 = Reflect.apply(r15, r12, [r14]);
            case 153:
              handler = 737;
              r14 = r1[2];
              r16 = r14[0];
              if (r16 == r9) { block = 185; continue; }
              r14 = r1[2];
              r15 = r16.removeEventListener;
              r14 = r14[3];
              r14 = Reflect.apply(r15, r16, [r8, r14]);
            case 185:
              handler = 737;
              r14 = r1[2];
              r15 = r14[1];
              r14 = r15.abort;
              r14 = Reflect.apply(r14, r15, []);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 222:
              handler = 737;
              r14 = r1[3];
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r12, [r14]);
              r14 = r14.DeliverableCancelledError;
              r15 = void 0;
              r22 = r15;
              r14 = Reflect.construct(r14, []);
              r14 = H.isObject(r14) ? r14 : r15;
              throw r14;
            case 266:
              handler = 737;
              r1[5] = r13;
              r14 = r1[2];
              r15 = r14[2];
              if (r15 === r12) { block = 297; continue; }
              r15 = H.globalValue("clearTimeout");
              r14 = r14[2];
              r14 = Reflect.apply(r15, r12, [r14]);
            case 297:
              handler = 737;
              r14 = r1[2];
              r16 = r14[0];
              if (r16 == r9) { block = 329; continue; }
              r14 = r1[2];
              r15 = r16.removeEventListener;
              r14 = r14[3];
              r14 = Reflect.apply(r15, r16, [r8, r14]);
            case 329:
              handler = 737;
              r14 = r1[2];
              r15 = r14[1];
              r14 = r15.abort;
              r14 = Reflect.apply(r14, r15, []);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 366:
              handler = 737;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 375:
              handler = 737;
              r15 = r1[2];
              r14 = r1[4];
              r6 = r14;
              r1[5] = r13;
              r16 = r15[2];
              if (r16 === r12) { block = 413; continue; }
              r16 = H.globalValue("clearTimeout");
              r15 = r15[2];
              r15 = Reflect.apply(r16, r12, [r15]);
            case 413:
              handler = 737;
              r15 = r1[2];
              r17 = r15[0];
              if (r17 == r9) { block = 445; continue; }
              r15 = r1[2];
              r16 = r17.removeEventListener;
              r15 = r15[3];
              r15 = Reflect.apply(r16, r17, [r8, r15]);
            case 445:
              handler = 737;
              r15 = r1[2];
              r16 = r15[1];
              r15 = r16.abort;
              r15 = Reflect.apply(r15, r16, []);
              throw r14;
            case 465:
              handler = 737;
              if (r3 === r5) { block = 728; continue; }
              if (r3 === r4) { block = 709; continue; }
              r1[3] = r10;
              r15 = H.scope(r10);
              r1[2] = r15;
              r19 = r1[0];
              r16 = r1[1];
              r15[0] = r16;
              r15[1] = r12;
              r15[2] = r12;
              r15[3] = r12;
              r17 = r16 == r9;
              r14 = void 0;
              if (r17) { block = 533; continue; }
              r14 = r16.aborted;
            case 533:
              handler = 737;
              if (r14) { block = 669; continue; }
              r14 = H.globalValue("AbortController");
              r16 = void 0;
              r22 = r16;
              r14 = Reflect.construct(r14, []);
              r14 = H.isObject(r14) ? r14 : r16;
              r15[1] = r14;
              r16 = make36883(r12);
              r15[3] = r16;
              r16 = H.globalValue("Promise");
              r18 = void 0;
              r21 = make36884(r15);
              r22 = r18;
              r17 = Reflect.construct(r16, [r21]);
              r1[5] = r5;
              r16 = H.globalValue("Promise");
              r15 = r16.race;
              r14 = r14.signal;
              r19 = Reflect.apply(r19, r12, [r14]);
              r14 = [];
              r14[0] = r19;
              r17 = H.isObject(r17) ? r17 : r18;
              r14[1] = r17;
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 669:
              handler = 737;
              r15 = r10[0];
              r14 = r10[1];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r12, [r14]);
              r14 = r14.DeliverableCancelledError;
              r15 = void 0;
              r22 = r15;
              r14 = Reflect.construct(r14, []);
              r14 = H.isObject(r14) ? r14 : r15;
              throw r14;
            case 709:
              handler = 737;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 728:
              handler = 737;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 737:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[4] = r14;
              r14 = r1[5];
              if (r13 === r14) { block = 763; continue; }
              r1[6] = r5;
              block = 57; continue;
            case 763:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 772:
              handler = -1;
              if (r3 === r5) { block = 804; continue; }
              if (r3 === r4) { block = 792; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 792:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 804:
              handler = -1;
              throw r0;
            case 806:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32497 · ?anon_0_
  function make32497(env) {
    return H.capture(function fn32497(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 431; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 394; continue; }
              handler = 383;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 231; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 383;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 383;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 383;
              if (r3 === r5) { block = 222; continue; }
              if (r3 === r4) { block = 203; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r8 = r8[3];
              r8 = r8.default;
              r11 = r8.fs;
              r10 = r11.writeFile;
              r9 = r7[0];
              r8 = r7[1];
              r7 = "base64";
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 203:
              handler = 383;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 222:
              handler = 383;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 231:
              handler = 383;
              r5 = 1;
              if (r3 === r5) { block = 374; continue; }
              if (r3 === r4) { block = 355; continue; }
              r7 = env.p;
              r1[3] = r7;
              r9 = H.scope(null);
              r1[2] = r9;
              r10 = r1[0];
              r9[0] = r10;
              r8 = r1[1];
              r9[1] = r8;
              r11 = r7[0];
              r7 = r7[1];
              r8 = r7[4];
              r9 = void 0;
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.ensureDir;
              r7 = r7[5];
              r7 = Reflect.apply(r11, r9, [r7]);
              r7 = r7.mirrorDirOf;
              r7 = Reflect.apply(r7, r9, [r10]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 355:
              handler = 383;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 374:
              handler = 383;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 383:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 394:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 429; continue; }
              if (r3 === r4) { block = 417; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 417:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 429:
              handler = -1;
              throw r0;
            case 431:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F32498 · ?anon_0_
  function make32498(env) {
    return H.capture(function fn32498(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[14];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1129; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1092; continue; }
              handler = 1081;
              r2 = r4;
              r1[14] = r4;
              r7 = r1[13];
              r9 = 0;
              if (r9 === r7) { block = 698; continue; }
              r5 = 1;
              if (r5 === r7) { block = 619; continue; }
              if (r4 === r7) { block = 246; continue; }
              if (r6 === r7) { block = 185; continue; }
              if (r3 === r5) { block = 176; continue; }
              if (r3 === r4) { block = 157; continue; }
              r7 = r1[8];
              r8 = {uri: null, root: null};
              r12 = r7[6];
              r10 = globalThis;
              r10 = H.globalValue("HermesInternal");
              r11 = r10.concat;
              r10 = "file://";
              r10 = Reflect.apply(r11, r10, [r12]);
              r8.uri = r10;
              r7 = r7[5];
              r8.root = r7;
              r2 = r6;
              r1[14] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 157:
              handler = 1081;
              r2 = r6;
              r1[14] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 176:
              handler = 1081;
              r2 = r6;
              r1[14] = r6;
              throw r0;
            case 185:
              handler = 1081;
              if (r3 === r5) { block = 237; continue; }
              if (r3 === r4) { block = 218; continue; }
              r7 = r1[5];
              r10 = r1[6];
              r8 = void 0;
              r7 = Reflect.apply(r7, r8, [r0]);
              r13 = Reflect.apply(r10, r8, [r7]);
              block = 405; continue;
            case 218:
              handler = 1081;
              r2 = r6;
              r1[14] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 237:
              handler = 1081;
              r2 = r6;
              r1[14] = r6;
              throw r0;
            case 246:
              handler = 1081;
              if (r3 === r5) { block = 610; continue; }
              if (r3 === r4) { block = 591; continue; }
              r7 = r1[8];
              r8 = r7.p;
              r8 = make36885(r8);
              r7[7] = r8;
              r11 = new RegExp("\\.html?$", "iu");
              r10 = r11.test;
              r8 = r7[0];
              r8 = r8.name;
              r8 = Reflect.apply(r10, r11, [r8]);
              r7[8] = r8;
              r8 = [];
              r7[9] = r8;
              r8 = globalThis;
              r11 = H.globalValue("Set");
              r10 = r7[6];
              r8 = [];
              r8[0] = r10;
              r10 = void 0;
              r26 = r10;
              r25 = r8;
              r8 = Reflect.construct(r11, [r25]);
              r8 = H.isObject(r8) ? r8 : r10;
              r7[10] = r8;
              r8 = make36886(r7);
              r7[11] = r8;
              r8 = r7[11];
              r1[11] = r8;
              r8 = r7[0];
              r8 = r8.path;
              r1[12] = r8;
              r7 = r7[8];
              if (r7) { block = 487; continue; }
              r13 = [];
            case 405:
              handler = 1081;
              r12 = r1[12];
              r11 = r1[11];
              r7 = r1[8];
              r8 = r1[7];
              r10 = void 0;
              r11 = Reflect.apply(r11, r10, [r12, r13, r9]);
              r7[12] = r9;
              r9 = r8[9];
              r8 = make36887(r7);
              r8 = Reflect.apply(r8, r10, []);
              r7 = r7[4];
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r7 = 4;
              r1[13] = r7;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 487:
              handler = 1081;
              r7 = r1[8];
              r8 = r1[7];
              r11 = r8[0];
              r9 = r8[1];
              r10 = r9[5];
              r9 = void 0;
              r10 = Reflect.apply(r11, r9, [r10]);
              r10 = r10.htmlAssetRefs;
              r1[6] = r10;
              r10 = r7[7];
              r1[5] = r10;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.bytesOf;
              r7 = r7[1];
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[13] = r6;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 591:
              handler = 1081;
              r2 = r6;
              r1[14] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 610:
              handler = 1081;
              r2 = r6;
              r1[14] = r6;
              throw r0;
            case 619:
              handler = 1081;
              if (r3 === r5) { block = 689; continue; }
              if (r3 === r4) { block = 670; continue; }
              r9 = r1[10];
              r8 = r1[9];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, [r9, r0]);
              r1[13] = r4;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 670:
              handler = 1081;
              r2 = r6;
              r1[14] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 689:
              handler = 1081;
              r2 = r6;
              r1[14] = r6;
              throw r0;
            case 698:
              handler = 1081;
              r5 = 1;
              if (r3 === r5) { block = 1072; continue; }
              if (r3 === r4) { block = 1053; continue; }
              r7 = env.p;
              r1[7] = r7;
              r11 = H.scope(r7);
              r1[8] = r11;
              r10 = r1[0];
              r11[0] = r10;
              r9 = r1[1];
              r11[1] = r9;
              r8 = r1[2];
              r11[2] = r8;
              r8 = r1[3];
              r11[3] = r8;
              r8 = r1[4];
              r11[4] = r8;
              r8 = void 0;
              r11[5] = r8;
              r11[6] = r8;
              r11[7] = r8;
              r11[8] = r8;
              r11[9] = r8;
              r11[10] = r8;
              r11[11] = r8;
              r11[12] = r8;
              r13 = r7[0];
              r12 = r7[1];
              r12 = r12[4];
              r12 = Reflect.apply(r13, r8, [r12]);
              r12 = r12.cacheDir;
              r16 = Reflect.apply(r12, r8, []);
              r13 = r7[0];
              r12 = r7[1];
              r12 = r12[6];
              r12 = Reflect.apply(r13, r8, [r12]);
              r17 = r12.deliverableCacheName;
              r25 = r9.path;
              r23 = r10.presentation;
              r21 = r10.path;
              r12 = globalThis;
              r13 = H.globalValue("HermesInternal");
              r14 = r13.concat;
              r13 = "\u0000";
              r15 = "";
              r26 = r15;
              r24 = r13;
              r22 = r13;
              r14 = Reflect.apply(r14, r26, [r25, r24, r23, r22, r21]);
              r13 = r10.name;
              r14 = Reflect.apply(r17, r8, [r14, r13]);
              r12 = H.globalValue("HermesInternal");
              r13 = r12.concat;
              r12 = "/doc-";
              r13 = Reflect.apply(r13, r15, [r16, r12, r14]);
              r11[5] = r13;
              r14 = r7[0];
              r12 = r7[1];
              r12 = r12[5];
              r12 = Reflect.apply(r14, r8, [r12]);
              r12 = r12.mirrorPathOf;
              r10 = r10.path;
              r10 = Reflect.apply(r12, r8, [r13, r10]);
              r11[6] = r10;
              r11 = r7[11];
              r1[9] = r11;
              r1[10] = r10;
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[4];
              r7 = Reflect.apply(r10, r8, [r7]);
              r7 = r7.base64Of;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[13] = r5;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1053:
              handler = 1081;
              r2 = r6;
              r1[14] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1072:
              handler = 1081;
              r2 = r6;
              r1[14] = r6;
              throw r0;
            case 1081:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[14] = r6;
              throw r5;
            case 1092:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1127; continue; }
              if (r3 === r4) { block = 1115; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1115:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1127:
              handler = -1;
              throw r0;
            case 1129:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[14] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32499 · ?anon_0_
  function make32499(env) {
    return H.capture(function fn32499(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 627; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 590; continue; }
              handler = 579;
              r2 = r4;
              r1[8] = r4;
              r5 = r1[7];
              r11 = 0;
              if (r11 === r5) { block = 217; continue; }
              r5 = 1;
              if (r3 === r5) { block = 208; continue; }
              if (r3 === r4) { block = 189; continue; }
              r5 = r1[5];
              r5 = r5[5];
              r7 = r5.size;
              r5 = r1[5];
              if (r7) { block = 116; continue; }
              r8 = r5[1];
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 116:
              handler = 579;
              r7 = r1[6];
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r10 = void 0;
              r7 = Reflect.apply(r8, r10, [r7]);
              r9 = r7.rewriteMarkdownImages;
              r8 = r5[1];
              r7 = r5[0];
              r7 = r7.path;
              r5 = make36889(r5);
              r7 = Reflect.apply(r9, r10, [r8, r7, r5]);
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 189:
              handler = 579;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 208:
              handler = 579;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 217:
              handler = 579;
              r5 = 1;
              if (r3 === r5) { block = 570; continue; }
              if (r3 === r4) { block = 551; continue; }
              r8 = env.p;
              r1[6] = r8;
              r7 = H.scope(r8);
              r1[5] = r7;
              r13 = r1[0];
              r7[0] = r13;
              r16 = r1[1];
              r7[1] = r16;
              r9 = r1[2];
              r7[2] = r9;
              r9 = r1[3];
              r7[3] = r9;
              r10 = r1[4];
              r9 = void 0;
              r7[4] = r9;
              r7[5] = r9;
              r7[6] = r9;
              r7[7] = r9;
              r7[8] = r9;
              r14 = r8[0];
              r12 = r8[1];
              r12 = r12[4];
              r12 = Reflect.apply(r14, r9, [r12]);
              r12 = r12.cacheDir;
              r18 = Reflect.apply(r12, r9, []);
              r12 = globalThis;
              r14 = H.globalValue("HermesInternal");
              r17 = r14.concat;
              r15 = "/doc-img";
              r14 = "";
              r14 = Reflect.apply(r17, r14, [r18, r15]);
              r7[4] = r14;
              r14 = H.globalValue("Map");
              r15 = void 0;
              r22 = r15;
              r14 = Reflect.construct(r14, []);
              r14 = H.isObject(r14) ? r14 : r15;
              r7[5] = r14;
              r15 = r8[0];
              r14 = r8[1];
              r14 = r14[5];
              r14 = Reflect.apply(r15, r9, [r14]);
              r15 = r14.docAssetCandidates;
              r14 = r13.path;
              r17 = r8[0];
              r13 = r8[1];
              r13 = r13[5];
              r13 = Reflect.apply(r17, r9, [r13]);
              r13 = r13.markdownAssetRefs;
              r13 = Reflect.apply(r13, r9, [r16]);
              r15 = Reflect.apply(r15, r9, [r14, r13]);
              r14 = r15.slice;
              r13 = r8[4];
              r13 = Reflect.apply(r14, r15, [r11, r13]);
              r7[6] = r13;
              r12 = H.globalValue("Set");
              r13 = void 0;
              r22 = r13;
              r12 = Reflect.construct(r12, []);
              r12 = H.isObject(r12) ? r12 : r13;
              r7[7] = r12;
              r7[8] = r11;
              r8 = r8[9];
              r7 = make36888(r7);
              r7 = Reflect.apply(r7, r9, []);
              r7 = Reflect.apply(r8, r9, [r7, r10]);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 551:
              handler = 579;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 570:
              handler = 579;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 579:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[8] = r6;
              throw r5;
            case 590:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 625; continue; }
              if (r3 === r4) { block = 613; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 613:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 625:
              handler = -1;
              throw r0;
            case 627:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36883 · stop
  function make36883(env) {
    return H.capture(function stop() {
      return void 0;
    }, env);
  }

  // F36884
  function make36884(env) {
    return H.capture(function fn36884(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = H.scope(env);
      r4 = arg1;
      r3[0] = r4;
      r4 = arg2;
      r3[1] = r4;
      r4 = make38380(r3);
      r2[3] = r4;
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r5 = env.p;
      r0 = r5[7];
      r1 = void 0;
      r3 = make38381(r3);
      r3 = Reflect.apply(r4, r1, [r3, r0]);
      r2[2] = r3;
      r6 = r2[0];
      r0 = null;
      if (!(r6 == r0)) {
        r5 = r6.addEventListener;
        r4 = r2[3];
        r3 = "abort";
        r2 = {once: true};
        r2 = Reflect.apply(r5, r6, [r3, r4, r2]);
      }
      return r1;
    }, env);
  }

  // F36885 · scan
  function make36885(env) {
    return H.capture(function scan(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_utf8Text = value4.utf8Text;
      const value5 = env[6];
      const value6 = get_utf8Text(arg1, value5);
      return value6.text;
    }, env);
  }

  // F36886 · enqueue
  function make36886(env) {
    return H.capture(function enqueue(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r4 = arg3;
              r0 = void 0;
              r6 = void 0;
              r5 = void 0;
              r3 = env.p;
              r2 = r3[0];
              r1 = r3[1];
              r1 = r1[5];
              r1 = Reflect.apply(r2, r0, [r1]);
              r8 = r1.docAssetCandidates;
              r2 = arg2;
              r1 = arg1;
              r8 = Reflect.apply(r8, r0, [r1, r2]);
              r1 = r8;
              r2 = H.begin(r1);
            case 56:
              handler = -1;
              r8 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r0) { block = 217; continue; }
              handler = 210;
              r6 = r8;
              r8 = r8.target;
              if (r8) { block = 86; continue; }
              block = 56; continue;
            case 86:
              handler = 210;
              r9 = r3[0];
              r8 = r3[1];
              r8 = r8[5];
              r8 = Reflect.apply(r9, r0, [r8]);
              r10 = r8.mirrorPathOf;
              r9 = r7[5];
              r8 = r6;
              r8 = r8.target;
              r10 = Reflect.apply(r10, r0, [r9, r8]);
              r5 = r10;
              r9 = r7[10];
              r8 = r9.has;
              r8 = Reflect.apply(r8, r9, [r10]);
              if (r8) { block = 205; continue; }
              r10 = r7[10];
              r9 = r10.add;
              r8 = r5;
              r8 = Reflect.apply(r9, r10, [r8]);
              r10 = r7[9];
              r9 = r10.push;
              r8 = {target: null, depth: null};
              r11 = r6;
              r11 = r11.target;
              r8.target = r11;
              r8.depth = r4;
              r8 = Reflect.apply(r9, r10, [r8]);
              block = 56; continue;
            case 205:
              handler = 210;
              block = 56; continue;
            case 210:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 217:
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

  // F36887
  function make36887(env) {
    return H.capture(function fn36887() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38382(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38383(scope);
    }, env);
  }

  // F36888
  function make36888(env) {
    return H.capture(function fn36888() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38384(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38385(scope);
    }, env);
  }

  // F36889
  function make36889(env) {
    return H.capture(function fn36889(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[5];
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F38380 · stop
  function make38380(env) {
    return H.capture(function stop() {
      const get_p = env.p;
      const value = get_p[1];
      const get_abort = value.abort;
      Reflect.apply(get_abort, value, []);
      const value2 = env[1];
      const value3 = env.p.p;
      const value4 = value3[0];
      const value5 = value3[1];
      const value6 = value5[3];
      const value7 = value4(value6);
      const get_DeliverableCancelledError = value7.DeliverableCancelledError;
      const value8 = Reflect.construct(get_DeliverableCancelledError, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      value2(value9);
      return void 0;
    }, env);
  }

  // F38381
  function make38381(env) {
    return H.capture(function fn38381() {
      const get_p = env.p;
      const value = get_p[1];
      const get_abort = value.abort;
      Reflect.apply(get_abort, value, []);
      const value2 = env[0];
      value2();
      return void 0;
    }, env);
  }

  // F38382
  function make38382(env) {
    return H.capture(function fn38382(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make38946(scope));
    }, env);
  }

  // F38383
  function make38383(env) {
    return H.capture(function fn38383(arg1) {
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

  // F38384
  function make38384(env) {
    return H.capture(function fn38384(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make38947(scope));
    }, env);
  }

  // F38385
  function make38385(env) {
    return H.capture(function fn38385(arg1) {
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

  // F38946 · ?anon_0_
  function make38946(env) {
    return H.capture(function fn38946(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 318; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 281; continue; }
              handler = 270;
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
              handler = 270;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 270;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 270;
              r5 = 1;
              if (r3 === r5) { block = 261; continue; }
              if (r3 === r4) { block = 242; continue; }
              r13 = env.p;
              r7 = r13.p;
              r7 = H.scope(r7);
              r8 = r1[0];
              r7[0] = r8;
              r8 = void 0;
              r7 = make39205(r7);
              r12 = Reflect.apply(r7, r8, []);
              r7 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r11 = H.globalValue("Array");
              r10 = r11.from;
              r7 = {length: null};
              r13 = r13.p.p;
              r13 = r13[8];
              r7.length = r13;
              r7 = Reflect.apply(r10, r11, [r7, r12]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 242:
              handler = 270;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 261:
              handler = 270;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 270:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 281:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 316; continue; }
              if (r3 === r4) { block = 304; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 304:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 316:
              handler = -1;
              throw r0;
            case 318:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38947 · ?anon_0_
  function make38947(env) {
    return H.capture(function fn38947(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 318; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 281; continue; }
              handler = 270;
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
              handler = 270;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 270;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 270;
              r5 = 1;
              if (r3 === r5) { block = 261; continue; }
              if (r3 === r4) { block = 242; continue; }
              r13 = env.p;
              r7 = r13.p;
              r7 = H.scope(r7);
              r8 = r1[0];
              r7[0] = r8;
              r8 = void 0;
              r7 = make39206(r7);
              r12 = Reflect.apply(r7, r8, []);
              r7 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r11 = H.globalValue("Array");
              r10 = r11.from;
              r7 = {length: null};
              r13 = r13.p.p;
              r13 = r13[8];
              r7.length = r13;
              r7 = Reflect.apply(r10, r11, [r7, r12]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 242:
              handler = 270;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 261:
              handler = 270;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 270:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 281:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 316; continue; }
              if (r3 === r4) { block = 304; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 304:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 316:
              handler = -1;
              throw r0;
            case 318:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39205
  function make39205(env) {
    return H.capture(function fn39205() {
      const scope = H.scope(env);
      const value = env.p.p;
      const value2 = value[2];
      const get_default = value2.default;
      const value3 = make39285(scope);
      const value4 = get_default(value3);
      scope[0] = value4;
      return make39286(scope);
    }, env);
  }

  // F39206
  function make39206(env) {
    return H.capture(function fn39206() {
      const scope = H.scope(env);
      const value = env.p.p;
      const value2 = value[2];
      const get_default = value2.default;
      const value3 = make39287(scope);
      const value4 = get_default(value3);
      scope[0] = value4;
      return make39288(scope);
    }, env);
  }

  // F39285
  function make39285(env) {
    return H.capture(function fn39285() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make39318(scope));
    }, env);
  }

  // F39286 · worker
  function make39286(env) {
    return H.capture(function worker() {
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

  // F39287
  function make39287(env) {
    return H.capture(function fn39287() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make39319(scope));
    }, env);
  }

  // F39288 · worker
  function make39288(env) {
    return H.capture(function worker() {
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

  // F39318 · ?anon_0_
  function make39318(env) {
    return H.capture(function fn39318() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 1320; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = env.p;
              r10 = r11.p;
              r9 = 4;
              r8 = 5;
              if (r6 === r7) { block = 1286; continue; }
            case 59:
              handler = 1258;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r13 === r6) { block = 845; continue; }
              if (r5 === r6) { block = 765; continue; }
              if (r4 === r6) { block = 522; continue; }
              if (r7 === r6) { block = 182; continue; }
              if (r9 === r6) { block = 142; continue; }
              if (r3 === r5) { block = 133; continue; }
              if (!(r3 === r4)) { block = 353; continue; }
              r1[2] = r13;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 133:
              handler = 1258;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 142:
              handler = 1258;
              if (r3 === r5) { block = 173; continue; }
              if (!(r3 === r4)) { block = 196; continue; }
              r1[2] = r13;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 173:
              handler = 1258;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 182:
              handler = 1258;
              if (r3 === r5) { block = 513; continue; }
              if (r3 === r4) { block = 490; continue; }
            case 196:
              handler = 1258;
              r14 = r1[0];
              r6 = r1[1];
              r14[4] = r0;
              r6 = r6.p;
              r6 = r6[0];
              r6 = r6.aborted;
              if (r6) { block = 481; continue; }
              r14 = r1[0];
              r6 = r1[1];
              r14 = r14[4];
              r14 = r14.byteLength;
              r6 = r6.p.p.p;
              r6 = r6[5];
              if (r14 > r6) { block = 481; continue; }
              r6 = r1[0];
              r14 = r6[3];
              if (r14) { block = 353; continue; }
              r14 = r1[1];
              r16 = r14.p.p.p;
              r15 = r16[11];
              r14 = r6[1];
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[8];
              r16 = Reflect.apply(r17, r12, [r16]);
              r16 = r16.bytesToBase64;
              r6 = r6[4];
              r6 = Reflect.apply(r16, r12, [r6]);
              r14 = Reflect.apply(r15, r12, [r14, r6]);
              r1[3] = r8;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 353:
              handler = 1258;
              r6 = r1[1];
              r6 = r6.p;
              r6 = r6[0];
              r6 = r6.aborted;
              if (r6) { block = 472; continue; }
              r6 = r1[0];
              r14 = r6[2];
              if (!r14) { block = 472; continue; }
              r17 = r1[1];
              r14 = r17.p.p;
              r16 = r14[11];
              r15 = r6[0];
              r15 = r15.target;
              r17 = r17.p.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[5];
              r17 = Reflect.apply(r18, r12, [r17]);
              r17 = r17.cssAssetRefs;
              r18 = r14[7];
              r14 = r6[4];
              r14 = Reflect.apply(r18, r12, [r14]);
              r14 = Reflect.apply(r17, r12, [r14]);
              r6 = r6[0];
              r6 = r6.depth;
              r6 = r6 + r5;
              r6 = Reflect.apply(r16, r12, [r15, r14, r6]);
            case 472:
              handler = 1258;
              r1[2] = r13;
              block = 769; continue;
            case 481:
              handler = 1258;
              r1[2] = r13;
              block = 769; continue;
            case 490:
              handler = 1258;
              r1[2] = r13;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 513:
              handler = 1258;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 522:
              handler = 1258;
              if (r3 === r5) { block = 756; continue; }
              if (r3 === r4) { block = 733; continue; }
              r15 = r1[0];
              r15[3] = r0;
              r6 = r15[3];
              if (!r6) { block = 567; continue; }
              r6 = r15[2];
              if (r6) { block = 567; continue; }
              r1[2] = r13;
              block = 769; continue;
            case 567:
              handler = 1258;
              r6 = r15[3];
              r16 = r1[1];
              if (r6) { block = 641; continue; }
              r6 = r16.p.p;
              r18 = r6[2];
              r14 = r15[0];
              r17 = r14.target;
              r14 = r6[3];
              r6 = r16.p;
              r6 = r6[0];
              r14 = Reflect.apply(r18, r12, [r17, r14, r6]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 641:
              handler = 1258;
              r6 = r16.p.p.p;
              r14 = r6[0];
              r6 = r6[1];
              r6 = r6[4];
              r6 = Reflect.apply(r14, r12, [r6]);
              r14 = r6.bytesOf;
              r6 = {};
              r16 = r16.p.p;
              r20 = r16[1];
              r21 = r6;
              r16 = H.spread(r21, r20);
              r15 = r15[1];
              H.own(r6, "path", r15);
              H.own(r6, "bytes", r12);
              r14 = Reflect.apply(r14, r12, [r6]);
              r1[3] = r9;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 733:
              handler = 1258;
              r1[2] = r13;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 756:
              handler = 1258;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 765:
              handler = 1258;
              r1[2] = r13;
            case 769:
              handler = 1258;
              r6 = r1[1];
              r6 = r6.p;
              r6 = r6[0];
              r6 = r6.aborted;
              if (r6) { block = 1211; continue; }
              r6 = r1[1];
              r6 = r6.p.p;
              r6 = r6[9];
              r6 = r6.length;
              if (!r6) { block = 1211; continue; }
              r6 = r1[1];
              r14 = r6.p.p;
              r14 = r14[12];
              r6 = r6.p.p.p;
              r6 = r6[4];
              if (r14 < r6) { block = 947; continue; }
              block = 1211; continue;
            case 845:
              handler = 1258;
              if (r3 === r5) { block = 1249; continue; }
              if (r3 === r4) { block = 1230; continue; }
              r1[1] = r11;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r12;
              r6[1] = r12;
              r6[2] = r12;
              r6[3] = r12;
              r6[4] = r12;
              r6 = r10[0];
              r6 = r6.aborted;
              if (r6) { block = 1211; continue; }
              r6 = r11.p.p;
              r14 = r6[9];
              r14 = r14.length;
              if (!r14) { block = 1211; continue; }
              r14 = r6[12];
              r6 = r11.p.p.p;
              r6 = r6[4];
              if (!(r14 < r6)) { block = 1211; continue; }
            case 947:
              handler = 1258;
              r6 = r1[0];
              r14 = r1[1];
              r14 = r14.p.p;
              r15 = r14[9];
              r14 = r15.shift;
              r14 = Reflect.apply(r14, r15, []);
              r6[0] = r14;
              r6 = r6[0];
              if (r6) { block = 1003; continue; }
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 1003:
              handler = 1258;
              r14 = r1[0];
              r15 = r1[1];
              r6 = r15.p.p;
              r16 = r6[12];
              r16 = r16 + r5;
              r6[12] = r16;
              r15 = r15.p.p.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[5];
              r15 = Reflect.apply(r16, r12, [r15]);
              r16 = r15.mirrorPathOf;
              r15 = r6[5];
              r6 = r14[0];
              r6 = r6.target;
              r6 = Reflect.apply(r16, r12, [r15, r6]);
              r14[1] = r6;
              r6 = r1[0];
              r1[2] = r5;
              r6 = r6[0];
              r6 = r6.depth;
              r15 = r6 < r5;
              if (!r15) { block = 1139; continue; }
              r6 = r1[0];
              r16 = new RegExp("\\.css$", "iu");
              r14 = r16.test;
              r6 = r6[0];
              r6 = r6.target;
              r15 = Reflect.apply(r14, r16, [r6]);
            case 1139:
              handler = 1258;
              r6 = r1[0];
              r14 = r1[1];
              r6[2] = r15;
              r14 = r14.p.p.p;
              r14 = r14[3];
              r14 = r14.default;
              r15 = r14.fs;
              r14 = r15.exists;
              r6 = r6[1];
              r14 = Reflect.apply(r14, r15, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 1211:
              handler = 1258;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 1230:
              handler = 1258;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1249:
              handler = 1258;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 1258:
              handler = -1;
              r6 = caught;
              r14 = r1[2];
              if (r13 === r14) { block = 1277; continue; }
              r1[3] = r5;
              block = 59; continue;
            case 1277:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 1286:
              handler = -1;
              if (r3 === r5) { block = 1318; continue; }
              if (r3 === r4) { block = 1306; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1306:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1318:
              handler = -1;
              throw r0;
            case 1320:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39319 · ?anon_0_
  function make39319(env) {
    return H.capture(function fn39319() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 914; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = env.p;
              r10 = r11.p;
              r9 = globalThis;
              r8 = "file://";
              if (r6 === r7) { block = 880; continue; }
            case 61:
              handler = 852;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r13 === r6) { block = 475; continue; }
              if (r5 === r6) { block = 466; continue; }
              if (r4 === r6) { block = 219; continue; }
              if (r3 === r5) { block = 210; continue; }
              if (r3 === r4) { block = 187; continue; }
              r6 = r1[1];
              r6 = r6.p;
              r6 = r6[0];
              r6 = r6.aborted;
              if (r6) { block = 178; continue; }
              r6 = r1[0];
              r14 = r1[1];
              r14 = r14.p.p;
              r16 = r14[5];
              r15 = r16.set;
              r14 = r6[0];
              r14 = r14.target;
              r17 = r6[2];
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r8, [r17]);
              r6 = Reflect.apply(r15, r16, [r14, r6]);
            case 178:
              handler = 852;
              r1[2] = r13;
              block = 756; continue;
            case 187:
              handler = 852;
              r1[2] = r13;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 210:
              handler = 852;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 219:
              handler = 852;
              if (r3 === r5) { block = 457; continue; }
              if (r3 === r4) { block = 434; continue; }
              r14 = r1[0];
              r6 = r1[1];
              r14[1] = r0;
              r6 = r6.p;
              r6 = r6[0];
              r6 = r6.aborted;
              if (r6) { block = 425; continue; }
              r14 = r1[0];
              r6 = r1[1];
              r14 = r14[1];
              r14 = r14.byteLength;
              r6 = r6.p.p.p;
              r6 = r6[5];
              if (r14 > r6) { block = 425; continue; }
              r6 = r1[0];
              r15 = r1[1];
              r14 = r15.p.p.p;
              r17 = r14[0];
              r16 = r14[1];
              r18 = r16[5];
              r18 = Reflect.apply(r17, r12, [r18]);
              r19 = r18.mirrorPathOf;
              r15 = r15.p.p;
              r18 = r15[4];
              r15 = r6[0];
              r15 = r15.target;
              r15 = Reflect.apply(r19, r12, [r18, r15]);
              r6[2] = r15;
              r15 = r14[11];
              r14 = r6[2];
              r16 = r16[8];
              r16 = Reflect.apply(r17, r12, [r16]);
              r16 = r16.bytesToBase64;
              r6 = r6[1];
              r6 = Reflect.apply(r16, r12, [r6]);
              r14 = Reflect.apply(r15, r12, [r14, r6]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 425:
              handler = 852;
              r1[2] = r13;
              block = 756; continue;
            case 434:
              handler = 852;
              r1[2] = r13;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 457:
              handler = 852;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 466:
              handler = 852;
              r1[2] = r13;
              block = 756; continue;
            case 475:
              handler = 852;
              if (r3 === r5) { block = 843; continue; }
              if (r3 === r4) { block = 824; continue; }
              r1[1] = r11;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r12;
              r6[1] = r12;
              r6[2] = r12;
              r6 = r10[0];
              r6 = r6.aborted;
              if (r6) { block = 805; continue; }
              r6 = r11.p.p;
              r14 = r6[8];
              r6 = r6[6];
              r6 = r6.length;
              if (!(r14 < r6)) { block = 805; continue; }
            case 555:
              handler = 852;
              r6 = r1[0];
              r14 = r1[1];
              r17 = r14.p.p;
              r15 = r17[6];
              r14 = r17[8];
              r14 = H.numeric(r14);
              r16 = H.inc(r14);
              r17[8] = r16;
              r14 = r15[r14];
              r6[0] = r14;
              r6 = r6[0];
              r6 = r6.target;
              if (!r6) { block = 756; continue; }
              r6 = r1[0];
              r14 = r1[1];
              r14 = r14.p.p;
              r15 = r14[7];
              r14 = r15.has;
              r6 = r6[0];
              r6 = r6.target;
              r6 = Reflect.apply(r14, r15, [r6]);
              if (r6) { block = 756; continue; }
              r6 = r1[0];
              r14 = r1[1];
              r14 = r14.p.p;
              r15 = r14[7];
              r14 = r15.add;
              r6 = r6[0];
              r6 = r6.target;
              r6 = Reflect.apply(r14, r15, [r6]);
              r15 = r1[0];
              r6 = r1[1];
              r1[2] = r5;
              r14 = r6.p.p;
              r16 = r14[2];
              r15 = r15[0];
              r15 = r15.target;
              r14 = r14[3];
              r6 = r6.p;
              r6 = r6[0];
              r14 = Reflect.apply(r16, r12, [r15, r14, r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 756:
              handler = 852;
              r6 = r1[1];
              r6 = r6.p;
              r6 = r6[0];
              r6 = r6.aborted;
              if (r6) { block = 805; continue; }
              r6 = r1[1];
              r6 = r6.p.p;
              r14 = r6[8];
              r6 = r6[6];
              r6 = r6.length;
              if (r14 < r6) { block = 555; continue; }
            case 805:
              handler = 852;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 824:
              handler = 852;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 843:
              handler = 852;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 852:
              handler = -1;
              r6 = caught;
              r14 = r1[2];
              if (r13 === r14) { block = 871; continue; }
              r1[3] = r5;
              block = 61; continue;
            case 871:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 880:
              handler = -1;
              if (r3 === r5) { block = 912; continue; }
              if (r3 === r4) { block = 900; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 900:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 912:
              handler = -1;
              throw r0;
            case 914:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1848(void 0);
};
