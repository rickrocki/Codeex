// Metro 2293 · canOpenLocalFile
module.exports = function(H) {
  // F2294
  function make2294(env) {
    return H.capture(function module2293(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make16118(scope);
      scope[6] = make16121(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canOpenLocalFile = make16119(scope);
      exports.openLocalFile = make16120(scope);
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
      const value6 = {open_busy: "nativeErr.openFile.busy", open_no_activity: "nativeErr.openFile.noActivity", open_bad_path: "nativeErr.openFile.badPath", open_no_file: "nativeErr.openFile.noFile", open_copy_failed: "nativeErr.openFile.copyFailed", open_failed: "nativeErr.openFile.openFailed"};
      scope[4] = value6;
      return void 0;
    }, env);
  }

  // F16118 · throwLocalizedNativeError
  function make16118(env) {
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

  // F16119 · canOpenLocalFile
  function make16119(env) {
    return H.capture(function canOpenLocalFile() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r2 = r1.DSHOpenFile;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.openFile;
      }
      r0 = typeof r1 === "function";
      return r0;
    }, env);
  }

  // F16120 · openLocalFile
  function make16120(env) {
    return H.capture(function openLocalFile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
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

  // F16121 · _openLocalFile
  function make16121(env) {
    return H.capture(function _openLocalFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26584(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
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

  // F26584
  function make26584(env) {
    return H.capture(function fn26584(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      const value2 = arguments[2];
      scope[2] = value2;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value3 = H.generator(make33810(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F33810 · ?anon_0_
  function make33810(env) {
    return H.capture(function fn33810(arg1) {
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
              if (r0 === r4) { block = 571; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r13 = 0;
              r12 = void 0;
              r5 = 1;
              r11 = "";
              r10 = env.p;
              r9 = "nativeErr.openFile.unsupported";
              r8 = null;
              if (r14 === r7) { block = 537; continue; }
            case 59:
              handler = 502;
              r2 = r4;
              r1[8] = r4;
              r14 = r1[7];
              if (r13 === r14) { block = 379; continue; }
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
              handler = 502;
              r1[6] = r13;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 139:
              handler = 502;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 148:
              handler = 502;
              r14 = r1[4];
              r15 = r1[5];
              r6 = r15;
              r1[6] = r13;
              r14 = r14[5];
              r14 = Reflect.apply(r14, r12, [r15]);
            case 172:
              handler = 502;
              if (r3 === r5) { block = 370; continue; }
              if (r3 === r4) { block = 351; continue; }
              r14 = r1[3];
              r15 = r1[4];
              r15 = r15[3];
              r15 = r15.NativeModules;
              r15 = r15.DSHOpenFile;
              r14[3] = r15;
              r15 = r14[3];
              r16 = r15 == r8;
              r14 = void 0;
              if (r16) { block = 232; continue; }
              r14 = r15.openFile;
            case 232:
              handler = 502;
              if (!(typeof r14 === "function")) { block = 304; continue; }
              r14 = r1[3];
              r1[6] = r5;
              r18 = r14[3];
              r17 = r18.openFile;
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
            case 304:
              handler = 502;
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
            case 351:
              handler = 502;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 370:
              handler = 502;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 379:
              handler = 502;
              if (r3 === r5) { block = 493; continue; }
              if (r3 === r4) { block = 474; continue; }
              r1[4] = r10;
              r14 = H.scope(null);
              r1[3] = r14;
              r14[1] = r12;
              r14[2] = r12;
              r15 = r1[0];
              r14[0] = r15;
              r15 = r1[1];
              if (!(r15 === r12)) { block = 428; continue; }
              r15 = r11;
            case 428:
              handler = 502;
              r14[1] = r15;
              r15 = r1[2];
              if (!(r15 === r12)) { block = 443; continue; }
              r15 = r11;
            case 443:
              handler = 502;
              r14[2] = r15;
              r14[3] = r12;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: void 0, done: false};
              return r14;
            case 474:
              handler = 502;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 493:
              handler = 502;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 502:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[5] = r14;
              r14 = r1[6];
              if (r13 === r14) { block = 528; continue; }
              r1[7] = r4;
              block = 59; continue;
            case 528:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 537:
              handler = -1;
              if (r3 === r5) { block = 569; continue; }
              if (r3 === r4) { block = 557; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 557:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 569:
              handler = -1;
              throw r0;
            case 571:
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

  return make2294(void 0);
};
