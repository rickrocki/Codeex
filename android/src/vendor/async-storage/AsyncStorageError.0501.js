// Metro 501 · AsyncStorageError
module.exports = function(H) {
  // F502
  function make502(env) {
    return H.capture(function module501(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AsyncStorageError = void 0;
      const value2 = {};
      value2.NativeModuleError = "NativeModuleError";
      value2.WebStorageError = "WebStorageError";
      value2.SqliteStorageError = "SqliteStorageError";
      value2.OtherStorageError = "OtherStorageError";
      value2.UnknownError = "UnknownError";
      scope[0] = value2;
      scope[1] = void 0;
      const global_Error = H.globalValue("Error");
      const value3 = H.derived(make5654(scope), global_Error);
      const fn_nativeError = make5655(scope);
      H.own(value3, "nativeError", fn_nativeError, false);
      const fn_jsError = make5656(scope);
      H.own(value3, "jsError", fn_jsError, false);
      scope[1] = value3;
      scope[2] = value3;
      H.own(value3, "Type", value2);
      exports.AsyncStorageError = value3;
      return void 0;
    }, env);
  }

  // F5654 · AsyncStorageError
  function make5654(env) {
    return H.capture(function AsyncStorageError(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const value = env[2];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg1], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4.errorMessage = arg1;
      value4.type = arg2;
      const get_constructor = value4.constructor;
      const get_name = get_constructor.name;
      value4.name = get_name;
      return value4;
    }, env);
  }

  // F5655 · nativeError
  function make5655(env) {
    return H.capture(function nativeError(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = arg1;
            r8 = r4[1];
            r0 = r3 instanceof r8;
            if (r0) { block = 485; continue; }
            r1 = false;
            if (!(typeof r3 === "object")) { block = 71; continue; }
            r5 = r3.message;
            r0 = !r5;
            r0 = !r0;
            if (!r0) { block = 68; continue; }
            r2 = null;
            r2 = r3 == r2;
            r6 = void 0;
            if (r2) { block = 60; continue; }
            r6 = r3.code;
          case 60:
            r5 = "AsyncStorageError";
            r0 = r6 === r5;
          case 68:
            r1 = r0;
          case 71:
            r0 = null;
            r6 = null;
            if (!r1) { block = 205; continue; }
            r5 = r3.userInfo;
            r7 = null;
            if (!r5) { block = 103; continue; }
            r5 = r3.userInfo;
            r7 = r5.type;
          case 103:
            r5 = "SqliteException";
            if (r5 === r7) { block = 183; continue; }
            r5 = "OtherException";
            if (r5 === r7) { block = 159; continue; }
            r5 = "LegacyStorageException";
            r6 = null;
            if (!(r5 === r7)) { block = 205; continue; }
            r5 = {type: "LegacyStorageException", message: null};
            r7 = r3.message;
            r5.message = r7;
            r6 = r5;
            block = 205; continue;
          case 159:
            r5 = {type: "OtherException", message: null};
            r7 = r3.message;
            r5.message = r7;
            r6 = r5;
            block = 205; continue;
          case 183:
            r5 = {type: "SqliteException", message: null};
            r7 = r3.message;
            r5.message = r7;
            r6 = r5;
          case 205:
            if (r6) { block = 347; continue; }
            r1 = r3 == r0;
            r9 = void 0;
            if (r1) { block = 225; continue; }
            r9 = r3.message;
          case 225:
            if (!(r9 == r0)) { block = 253; continue; }
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r5 = "Unknown error ";
            r9 = Reflect.apply(r7, r5, [r3]);
          case 253:
            r5 = r4[0];
            r7 = r5.UnknownError;
            r5 = void 0;
            if (typeof r8 === "function") { block = 285; continue; }
            r11 = "Trying to call a non-function";
            r5 = H.invalid(r11);
          case 285:
            r5 = r4[2];
            r5 = H.proto(r5);
            r10 = void 0;
            r12 = r10;
            r11 = r9;
            r5 = Reflect.construct(r5, [r11], r8);
            r5 = H.isObject(r5) ? r5 : r10;
            r10 = H.EMPTY;
            if (r10 !== H.EMPTY) H.invalid('Repeated super call');
            r5.errorMessage = r9;
            r5.type = r7;
            r7 = r5.constructor;
            r7 = r7.name;
            r5.name = r7;
            return r5;
          case 347:
            r7 = r4[0];
            r5 = r7.UnknownError;
            r10 = r6.type;
            r9 = "SqliteException";
            if (r9 === r10) { block = 390; continue; }
            r9 = "OtherException";
            if (!(r9 === r10)) { block = 396; continue; }
            r5 = r7.OtherStorageError;
            block = 396; continue;
          case 390:
            r5 = r7.SqliteStorageError;
          case 396:
            r6 = r6.message;
            r7 = void 0;
            if (typeof r8 === "function") { block = 423; continue; }
            r11 = "Trying to call a non-function";
            r7 = H.invalid(r11);
          case 423:
            r4 = r4[2];
            r4 = H.proto(r4);
            r7 = void 0;
            r12 = r7;
            r11 = r6;
            r4 = Reflect.construct(r4, [r11], r8);
            r4 = H.isObject(r4) ? r4 : r7;
            r7 = H.EMPTY;
            if (r7 !== H.EMPTY) H.invalid('Repeated super call');
            r4.errorMessage = r6;
            r4.type = r5;
            r5 = r4.constructor;
            r5 = r5.name;
            r4.name = r5;
            return r4;
          case 485:
            throw r3;
        }
      }
    }, env);
  }

  // F5656 · jsError
  function make5656(env) {
    return H.capture(function jsError(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = env;
      r4 = r0[1];
      r1 = void 0;
      if (!(typeof r4 === "function")) {
        r5 = "Trying to call a non-function";
        r1 = H.invalid(r5);
      }
      r2 = arg1;
      r1 = arg2;
      r0 = r0[2];
      r0 = H.proto(r0);
      r3 = void 0;
      r6 = r3;
      r5 = r2;
      r0 = Reflect.construct(r0, [r5], r4);
      r0 = H.isObject(r0) ? r0 : r3;
      r3 = H.EMPTY;
      if (r3 !== H.EMPTY) H.invalid('Repeated super call');
      r0.errorMessage = r2;
      r0.type = r1;
      r1 = r0.constructor;
      r1 = r1.name;
      r0.name = r1;
      return r0;
    }, env);
  }

  return make502(void 0);
};
