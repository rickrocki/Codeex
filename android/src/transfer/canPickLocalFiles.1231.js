// Metro 1231 · canPickLocalFiles
module.exports = function(H) {
  // F1232
  function make1232(env) {
    return H.capture(function module1231(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make9448(scope);
      scope[6] = make9449(scope);
      scope[7] = make9454(scope);
      scope[8] = make9456(scope);
      scope[9] = make9458(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canPickLocalFiles = make9450(scope);
      exports.canSaveLocalFiles = make9451(scope);
      exports.canSaveLocalFilesFromPath = make9452(scope);
      exports.pickLocalFiles = make9455(scope);
      exports.saveLocalFile = make9457(scope);
      exports.saveLocalFileFromPath = make9453(scope);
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
      const value6 = {picker_busy: "nativeErr.picker.busy", picker_no_presenter: "nativeErr.picker.noPresenter", picker_no_activity: "nativeErr.picker.noPresenter", picker_open_failed: "nativeErr.picker.openFailed", picker_read_failed: "nativeErr.picker.readFailed", save_busy: "nativeErr.picker.saveBusy", save_no_presenter: "nativeErr.picker.saveNoPresenter", save_no_activity: "nativeErr.picker.saveNoPresenter", save_bad_data: "nativeErr.picker.saveBadData", save_open_failed: "nativeErr.picker.saveOpenFailed", save_write_failed: "nativeErr.picker.saveWriteFailed"};
      scope[4] = value6;
      return void 0;
    }, env);
  }

  // F9448 · throwLocalizedNativeError
  function make9448(env) {
    return H.capture(function throwLocalizedNativeError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r6 = arg1;
      r5 = r2[0];
      r4 = r2[1];
      r3 = r4[3];
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.nativeErrorCode;
      r8 = Reflect.apply(r3, r0, [r6]);
      r7 = void 0;
      if (!(!(typeof r8 === "string"))) {
        r2 = r2[4];
        r7 = r2[r8];
      }
      if (!(r7)) {
        throw r6;
      }
      r2 = r4[3];
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.LocalizedError;
      r3 = void 0;
      r12 = r3;
      r11 = r7;
      r2 = Reflect.construct(r2, [r11]);
      r4 = r4[4];
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r4.annotateTransferError;
      r5 = globalThis;
      r7 = H.globalValue("Error");
      r1 = r6 instanceof r7;
      if (!(r1)) {
        r7 = H.globalValue("String");
        r1 = null;
        r1 = r6 == r1;
        r5 = void 0;
        if (!(r1)) {
          r5 = r6.message;
        }
        if (!(r5)) {
          r5 = r8;
        }
        r5 = Reflect.apply(r7, r0, [r5]);
      } else {
        r5 = r6.message;
      }
      r2 = H.isObject(r2) ? r2 : r3;
      r3 = {originalMessage: null};
      r3.originalMessage = r5;
      r3 = Reflect.apply(r4, r0, [r2, r3]);
      throw r2;
    }, env);
  }

  // F9449 · pickerNative
  function make9449(env) {
    return H.capture(function pickerNative() {
      const value = env[3];
      const get_NativeModules = value.NativeModules;
      return get_NativeModules.DSHFilePicker;
    }, env);
  }

  // F9450 · canPickLocalFiles
  function make9450(env) {
    return H.capture(function canPickLocalFiles() {
      const value = env[3];
      const get_NativeModules = value.NativeModules;
      const get_DSHFilePicker = get_NativeModules.DSHFilePicker;
      const value2 = !get_DSHFilePicker;
      return !value2;
    }, env);
  }

  // F9451 · canSaveLocalFiles
  function make9451(env) {
    return H.capture(function canSaveLocalFiles() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r2 = r1.DSHFilePicker;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.saveFile;
      }
      r0 = typeof r1 === "function";
      return r0;
    }, env);
  }

  // F9452 · canSaveLocalFilesFromPath
  function make9452(env) {
    return H.capture(function canSaveLocalFilesFromPath() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r2 = r1.DSHFilePicker;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.saveFileFromPath;
      }
      r0 = typeof r1 === "function";
      return r0;
    }, env);
  }

  // F9453 · saveLocalFileFromPath
  function make9453(env) {
    return H.capture(function saveLocalFileFromPath(arg1, arg2) {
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

  // F9454 · _saveLocalFileFromPath
  function make9454(env) {
    return H.capture(function _saveLocalFileFromPath() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22000(r4);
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

  // F9455 · pickLocalFiles
  function make9455(env) {
    return H.capture(function pickLocalFiles() {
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

  // F9456 · _pickLocalFiles
  function make9456(env) {
    return H.capture(function _pickLocalFiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22001(r4);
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

  // F9457 · saveLocalFile
  function make9457(env) {
    return H.capture(function saveLocalFile(arg1, arg2) {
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

  // F9458 · _saveLocalFile
  function make9458(env) {
    return H.capture(function _saveLocalFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22002(r4);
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

  // F22000
  function make22000(env) {
    return H.capture(function fn22000(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[6] = 0;
      scope[5] = 0;
      return H.generator(make31423(scope));
    }, env);
  }

  // F22001
  function make22001(env) {
    return H.capture(function fn22001() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make31424(scope));
    }, env);
  }

  // F22002
  function make22002(env) {
    return H.capture(function fn22002(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[6] = 0;
      scope[5] = 0;
      return H.generator(make31425(scope));
    }, env);
  }

  // F31423 · ?anon_0_
  function make31423(env) {
    return H.capture(function fn31423(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 399; continue; }
              r0 = arg2;
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = "nativeErr.picker.unsupportedSave";
              r8 = env.p;
              if (r12 === r7) { block = 365; continue; }
            case 53:
              handler = 330;
              r2 = r4;
              r1[6] = r4;
              r12 = r1[3];
              if (r11 === r12) { block = 165; continue; }
              if (r5 === r12) { block = 141; continue; }
              if (r3 === r5) { block = 132; continue; }
              if (r3 === r4) { block = 109; continue; }
              r1[5] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = true;
              r13 = r0 === r12;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 109:
              handler = 330;
              r1[5] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 132:
              handler = 330;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 141:
              handler = 330;
              r12 = r1[2];
              r13 = r1[4];
              r6 = r13;
              r1[5] = r11;
              r12 = r12[5];
              r12 = Reflect.apply(r12, r10, [r13]);
            case 165:
              handler = 330;
              if (r3 === r5) { block = 321; continue; }
              if (r3 === r4) { block = 302; continue; }
              r1[2] = r8;
              r15 = r1[0];
              r14 = r1[1];
              r12 = r8[6];
              r13 = Reflect.apply(r12, r10, []);
              if (!r13) { block = 259; continue; }
              r12 = r13.saveFileFromPath;
              if (!(typeof r12 === "function")) { block = 259; continue; }
              r1[5] = r5;
              r12 = r13.saveFileFromPath;
              r13 = Reflect.apply(r12, r13, [r15, r14]);
              r1[3] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 259:
              handler = 330;
              r13 = r8[0];
              r12 = r8[1];
              r12 = r12[3];
              r12 = Reflect.apply(r13, r10, [r12]);
              r12 = r12.LocalizedError;
              r13 = void 0;
              r18 = r13;
              r17 = r9;
              r12 = Reflect.construct(r12, [r17]);
              r12 = H.isObject(r12) ? r12 : r13;
              throw r12;
            case 302:
              handler = 330;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 321:
              handler = 330;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 330:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[4] = r12;
              r12 = r1[5];
              if (r11 === r12) { block = 356; continue; }
              r1[3] = r5;
              block = 53; continue;
            case 356:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 365:
              handler = -1;
              if (r3 === r5) { block = 397; continue; }
              if (r3 === r4) { block = 385; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 385:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 397:
              handler = -1;
              throw r0;
            case 399:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31424 · ?anon_0_
  function make31424(env) {
    return H.capture(function fn31424() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 472; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = "nativeErr.picker.unsupportedPick";
              r8 = env.p;
              if (r12 === r7) { block = 438; continue; }
            case 53:
              handler = 403;
              r2 = r4;
              r1[5] = r4;
              r12 = r1[4];
              if (r11 === r12) { block = 251; continue; }
              if (r5 === r12) { block = 172; continue; }
              if (r3 === r5) { block = 163; continue; }
              if (r3 === r4) { block = 140; continue; }
              r12 = r1[0];
              r12[0] = r0;
              r14 = r12[0];
              if (r14) { block = 102; continue; }
              r14 = [];
            case 102:
              handler = 403;
              r13 = r14.filter;
              r12 = make36364(r10);
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 140:
              handler = 403;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 163:
              handler = 403;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 172:
              handler = 403;
              r12 = r1[0];
              r13 = r1[1];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r11;
              r12[1] = r14;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r10, [r14]);
              r16 = r14.reportTransferFailure;
              r15 = r12[1];
              r14 = {operation: "upload", name: "", stage: "prepare"};
              r14 = Reflect.apply(r16, r10, [r15, r14]);
              r13 = r13[5];
              r12 = r12[1];
              r12 = Reflect.apply(r13, r10, [r12]);
            case 251:
              handler = 403;
              if (r3 === r5) { block = 394; continue; }
              if (r3 === r4) { block = 375; continue; }
              r1[1] = r8;
              r12 = H.scope(null);
              r1[0] = r12;
              r12[0] = r10;
              r12 = r8[6];
              r13 = Reflect.apply(r12, r10, []);
              if (r13) { block = 334; continue; }
              r14 = r8[0];
              r12 = r8[1];
              r12 = r12[3];
              r12 = Reflect.apply(r14, r10, [r12]);
              r12 = r12.LocalizedError;
              r14 = void 0;
              r19 = r14;
              r18 = r9;
              r12 = Reflect.construct(r12, [r18]);
              r12 = H.isObject(r12) ? r12 : r14;
              throw r12;
            case 334:
              handler = 403;
              r1[3] = r5;
              r12 = r13.pickFiles;
              r13 = Reflect.apply(r12, r13, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 375:
              handler = 403;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 394:
              handler = 403;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 403:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[2] = r12;
              r12 = r1[3];
              if (r11 === r12) { block = 429; continue; }
              r1[4] = r5;
              block = 53; continue;
            case 429:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 438:
              handler = -1;
              if (r3 === r5) { block = 470; continue; }
              if (r3 === r4) { block = 458; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 458:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 470:
              handler = -1;
              throw r0;
            case 472:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31425 · ?anon_0_
  function make31425(env) {
    return H.capture(function fn31425(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 399; continue; }
              r0 = arg2;
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = "nativeErr.picker.unsupportedSave";
              r8 = env.p;
              if (r12 === r7) { block = 365; continue; }
            case 53:
              handler = 330;
              r2 = r4;
              r1[6] = r4;
              r12 = r1[3];
              if (r11 === r12) { block = 165; continue; }
              if (r5 === r12) { block = 141; continue; }
              if (r3 === r5) { block = 132; continue; }
              if (r3 === r4) { block = 109; continue; }
              r1[5] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = true;
              r13 = r0 === r12;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 109:
              handler = 330;
              r1[5] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 132:
              handler = 330;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 141:
              handler = 330;
              r12 = r1[2];
              r13 = r1[4];
              r6 = r13;
              r1[5] = r11;
              r12 = r12[5];
              r12 = Reflect.apply(r12, r10, [r13]);
            case 165:
              handler = 330;
              if (r3 === r5) { block = 321; continue; }
              if (r3 === r4) { block = 302; continue; }
              r1[2] = r8;
              r15 = r1[0];
              r14 = r1[1];
              r12 = r8[6];
              r13 = Reflect.apply(r12, r10, []);
              if (!r13) { block = 259; continue; }
              r12 = r13.saveFile;
              if (!(typeof r12 === "function")) { block = 259; continue; }
              r1[5] = r5;
              r12 = r13.saveFile;
              r13 = Reflect.apply(r12, r13, [r15, r14]);
              r1[3] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 259:
              handler = 330;
              r13 = r8[0];
              r12 = r8[1];
              r12 = r12[3];
              r12 = Reflect.apply(r13, r10, [r12]);
              r12 = r12.LocalizedError;
              r13 = void 0;
              r18 = r13;
              r17 = r9;
              r12 = Reflect.construct(r12, [r17]);
              r12 = H.isObject(r12) ? r12 : r13;
              throw r12;
            case 302:
              handler = 330;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 321:
              handler = 330;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 330:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[4] = r12;
              r12 = r1[5];
              if (r11 === r12) { block = 356; continue; }
              r1[3] = r5;
              block = 53; continue;
            case 356:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 365:
              handler = -1;
              if (r3 === r5) { block = 397; continue; }
              if (r3 === r4) { block = 385; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 385:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 397:
              handler = -1;
              throw r0;
            case 399:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36364
  function make36364(env) {
    return H.capture(function fn36364(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Boolean");
      r1 = r3;
      if (r1) {
        r1 = r3.uri;
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  return make1232(void 0);
};
