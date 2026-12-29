// Metro 1560 · canListShareTargets
module.exports = function(H) {
  // F1561
  function make1561(env) {
    return H.capture(function module1560(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make11340(scope);
      scope[6] = make11341(scope);
      scope[7] = make11344(scope);
      scope[8] = make11348(scope);
      scope[9] = make11350(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canListShareTargets = make11345(scope);
      exports.canShareFileToApp = make11346(scope);
      exports.canShareFileToOtherApp = make11342(scope);
      exports.listShareTargets = make11347(scope);
      exports.shareFileToApp = make11349(scope);
      exports.shareFileToOtherApp = make11343(scope);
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
      const value6 = {share_busy: "nativeErr.shareOut.busy", share_no_activity: "nativeErr.shareOut.noPresenter", share_no_presenter: "nativeErr.shareOut.noPresenter", share_bad_path: "nativeErr.shareOut.badPath", share_no_file: "nativeErr.shareOut.noFile", share_copy_failed: "nativeErr.shareOut.copyFailed", share_open_failed: "nativeErr.shareOut.openFailed", share_no_target: "nativeErr.shareOut.openFailed"};
      scope[4] = value6;
      return void 0;
    }, env);
  }

  // F11340 · throwLocalizedNativeError
  function make11340(env) {
    return H.capture(function throwLocalizedNativeError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r4 = arg1;
      r2 = r5[0];
      r1 = r5[1];
      r3 = r1[3];
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r3 = r3.nativeErrorCode;
      r6 = Reflect.apply(r3, r0, [r4]);
      r3 = void 0;
      if (!(!(typeof r6 === "string"))) {
        r5 = r5[4];
        r3 = r5[r6];
      }
      if (!(r3)) {
        throw r4;
      }
      r1 = r1[3];
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.LocalizedError;
      r2 = void 0;
      r8 = r2;
      r7 = r3;
      r1 = Reflect.construct(r1, [r7]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F11341 · shareNative
  function make11341(env) {
    return H.capture(function shareNative() {
      const value = env[3];
      const get_NativeModules = value.NativeModules;
      return get_NativeModules.DSHShareOut;
    }, env);
  }

  // F11342 · canShareFileToOtherApp
  function make11342(env) {
    return H.capture(function canShareFileToOtherApp() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r2 = r1.DSHShareOut;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.shareFile;
      }
      r0 = typeof r1 === "function";
      return r0;
    }, env);
  }

  // F11343 · shareFileToOtherApp
  function make11343(env) {
    return H.capture(function shareFileToOtherApp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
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

  // F11344 · _shareFileToOtherApp
  function make11344(env) {
    return H.capture(function _shareFileToOtherApp() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23112(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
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

  // F11345 · canListShareTargets
  function make11345(env) {
    return H.capture(function canListShareTargets() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r2 = r1.DSHShareOut;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.listTargets;
      }
      r0 = typeof r1 === "function";
      return r0;
    }, env);
  }

  // F11346 · canShareFileToApp
  function make11346(env) {
    return H.capture(function canShareFileToApp() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r2 = r1.DSHShareOut;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.shareFileTo;
      }
      r0 = typeof r1 === "function";
      return r0;
    }, env);
  }

  // F11347 · listShareTargets
  function make11347(env) {
    return H.capture(function listShareTargets(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F11348 · _listShareTargets
  function make11348(env) {
    return H.capture(function _listShareTargets() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23113(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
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

  // F11349 · shareFileToApp
  function make11349(env) {
    return H.capture(function shareFileToApp(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F11350 · _shareFileToApp
  function make11350(env) {
    return H.capture(function _shareFileToApp() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23114(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F23112
  function make23112(env) {
    return H.capture(function fn23112(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      const value2 = H.generator(make32002(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23113
  function make23113(env) {
    return H.capture(function fn23113(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make32003(scope));
    }, env);
  }

  // F23114
  function make23114(env) {
    return H.capture(function fn23114(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value2 = H.generator(make32004(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F32002 · ?anon_0_
  function make32002(env) {
    return H.capture(function fn32002(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 540; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r13 = 0;
              r12 = void 0;
              r5 = 1;
              r11 = "";
              r10 = env.p;
              r9 = "nativeErr.shareOut.unsupported";
              r8 = null;
              if (r14 === r7) { block = 506; continue; }
            case 59:
              handler = 471;
              r2 = r4;
              r1[7] = r4;
              r14 = r1[6];
              if (r13 === r14) { block = 367; continue; }
              if (r5 === r14) { block = 172; continue; }
              if (r4 === r14) { block = 148; continue; }
              if (r3 === r5) { block = 139; continue; }
              if (r3 === r4) { block = 116; continue; }
              r1[5] = r13;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 116:
              handler = 471;
              r1[5] = r13;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 139:
              handler = 471;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 148:
              handler = 471;
              r14 = r1[3];
              r15 = r1[4];
              r6 = r15;
              r1[5] = r13;
              r14 = r14[5];
              r14 = Reflect.apply(r14, r12, [r15]);
            case 172:
              handler = 471;
              if (r3 === r5) { block = 358; continue; }
              if (r3 === r4) { block = 339; continue; }
              r14 = r1[2];
              r15 = r1[3];
              r15 = r15[6];
              r15 = Reflect.apply(r15, r12, []);
              r14[2] = r15;
              r15 = r14[2];
              r16 = r15 == r8;
              r14 = void 0;
              if (r16) { block = 225; continue; }
              r14 = r15.shareFile;
            case 225:
              handler = 471;
              if (!(typeof r14 === "function")) { block = 292; continue; }
              r14 = r1[2];
              r1[5] = r5;
              r17 = r14[2];
              r16 = r17.shareFile;
              r15 = r14[0];
              r14 = r14[1];
              r15 = Reflect.apply(r16, r17, [r15, r14]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 292:
              handler = 471;
              r14 = r1[3];
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r12, [r14]);
              r14 = r14.LocalizedError;
              r15 = void 0;
              r20 = r15;
              r19 = r9;
              r14 = Reflect.construct(r14, [r19]);
              r14 = H.isObject(r14) ? r14 : r15;
              throw r14;
            case 339:
              handler = 471;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 358:
              handler = 471;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 367:
              handler = 471;
              if (r3 === r5) { block = 462; continue; }
              if (r3 === r4) { block = 443; continue; }
              r1[3] = r10;
              r14 = H.scope(null);
              r1[2] = r14;
              r14[1] = r12;
              r15 = r1[0];
              r14[0] = r15;
              r15 = r1[1];
              if (!(r15 === r12)) { block = 412; continue; }
              r15 = r11;
            case 412:
              handler = 471;
              r14[1] = r15;
              r14[2] = r12;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: void 0, done: false};
              return r14;
            case 443:
              handler = 471;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 462:
              handler = 471;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 471:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[4] = r14;
              r14 = r1[5];
              if (r13 === r14) { block = 497; continue; }
              r1[6] = r4;
              block = 59; continue;
            case 497:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 506:
              handler = -1;
              if (r3 === r5) { block = 538; continue; }
              if (r3 === r4) { block = 526; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 526:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 538:
              handler = -1;
              throw r0;
            case 540:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F32003 · ?anon_0_
  function make32003(env) {
    return H.capture(function fn32003(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 252; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 215; continue; }
              handler = 204;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 195; continue; }
              if (r3 === r4) { block = 176; continue; }
              r5 = env.p;
              r10 = r1[0];
              r7 = r5[6];
              r8 = void 0;
              r9 = Reflect.apply(r7, r8, []);
              r7 = null;
              r11 = r9 == r7;
              r7 = void 0;
              if (r11) { block = 94; continue; }
              r7 = r9.listTargets;
            case 94:
              handler = 204;
              if (!(typeof r7 === "function")) { block = 132; continue; }
              r7 = r9.listTargets;
              r9 = Reflect.apply(r7, r9, [r10]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r9;
              return r7;
            case 132:
              handler = 204;
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[3];
              r5 = Reflect.apply(r7, r8, [r5]);
              r8 = r5.LocalizedError;
              r7 = void 0;
              r12 = "nativeErr.shareOut.unsupported";
              r13 = r7;
              r5 = Reflect.construct(r8, [r12]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 176:
              handler = 204;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 195:
              handler = 204;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 204:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 215:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 250; continue; }
              if (r3 === r4) { block = 238; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 238:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 250:
              handler = -1;
              throw r0;
            case 252:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32004 · ?anon_0_
  function make32004(env) {
    return H.capture(function fn32004(arg1, arg2) {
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
              if (r0 === r4) { block = 553; continue; }
              r0 = arg2;
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r13 = 0;
              r12 = void 0;
              r5 = 1;
              r11 = "";
              r10 = env.p;
              r9 = "nativeErr.shareOut.unsupported";
              r8 = null;
              if (r14 === r7) { block = 519; continue; }
            case 59:
              handler = 484;
              r2 = r4;
              r1[8] = r4;
              r14 = r1[7];
              if (r13 === r14) { block = 372; continue; }
              if (r5 === r14) { block = 172; continue; }
              if (r4 === r14) { block = 148; continue; }
              if (r3 === r5) { block = 139; continue; }
              if (r3 === r4) { block = 116; continue; }
              r1[6] = r13;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 116:
              handler = 484;
              r1[6] = r13;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 139:
              handler = 484;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 148:
              handler = 484;
              r14 = r1[4];
              r15 = r1[5];
              r6 = r15;
              r1[6] = r13;
              r14 = r14[5];
              r14 = Reflect.apply(r14, r12, [r15]);
            case 172:
              handler = 484;
              if (r3 === r5) { block = 363; continue; }
              if (r3 === r4) { block = 344; continue; }
              r14 = r1[3];
              r15 = r1[4];
              r15 = r15[6];
              r15 = Reflect.apply(r15, r12, []);
              r14[3] = r15;
              r15 = r14[3];
              r16 = r15 == r8;
              r14 = void 0;
              if (r16) { block = 225; continue; }
              r14 = r15.shareFileTo;
            case 225:
              handler = 484;
              if (!(typeof r14 === "function")) { block = 297; continue; }
              r14 = r1[3];
              r1[6] = r5;
              r18 = r14[3];
              r17 = r18.shareFileTo;
              r16 = r14[0];
              r15 = r14[1];
              r14 = r14[2];
              r15 = Reflect.apply(r17, r18, [r16, r15, r14]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 297:
              handler = 484;
              r14 = r1[4];
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r12, [r14]);
              r14 = r14.LocalizedError;
              r15 = void 0;
              r22 = r15;
              r21 = r9;
              r14 = Reflect.construct(r14, [r21]);
              r14 = H.isObject(r14) ? r14 : r15;
              throw r14;
            case 344:
              handler = 484;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 363:
              handler = 484;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 372:
              handler = 484;
              if (r3 === r5) { block = 475; continue; }
              if (r3 === r4) { block = 456; continue; }
              r1[4] = r10;
              r14 = H.scope(null);
              r1[3] = r14;
              r14[2] = r12;
              r15 = r1[0];
              r14[0] = r15;
              r15 = r1[1];
              r14[1] = r15;
              r15 = r1[2];
              if (!(r15 === r12)) { block = 425; continue; }
              r15 = r11;
            case 425:
              handler = 484;
              r14[2] = r15;
              r14[3] = r12;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: void 0, done: false};
              return r14;
            case 456:
              handler = 484;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 475:
              handler = 484;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 484:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[5] = r14;
              r14 = r1[6];
              if (r13 === r14) { block = 510; continue; }
              r1[7] = r4;
              block = 59; continue;
            case 510:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 519:
              handler = -1;
              if (r3 === r5) { block = 551; continue; }
              if (r3 === r4) { block = 539; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 539:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 551:
              handler = -1;
              throw r0;
            case 553:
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

  return make1561(void 0);
};
