// Metro 1765 · recordResponseFailure
module.exports = function(H) {
  // F1766
  function make1766(env) {
    return H.capture(function module1765(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_recordResponseFailure = make12193(scope);
      scope[5] = fn_recordResponseFailure;
      scope[6] = make12195(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.recordResponseFailure = fn_recordResponseFailure;
      exports.responseFailure = make12194(scope);
      exports.tagFailureContext = make12192(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const global_WeakMap = H.globalValue("WeakMap");
      const value5 = Reflect.construct(global_WeakMap, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[3] = value6;
      const global_WeakSet = H.globalValue("WeakSet");
      const value7 = Reflect.construct(global_WeakSet, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[4] = value8;
      return void 0;
    }, env);
  }

  // F12192 · tagFailureContext
  function make12192(env) {
    return H.capture(function tagFailureContext(arg1, arg2, arg3, arg4) {
      const get_replace = arg3.replace;
      const value = new RegExp("^https?:\\/\\/[^/]+", "i");
      const value2 = Reflect.apply(get_replace, arg3, [value, ""]);
      const get_split = value2.split;
      const value3 = Reflect.apply(get_split, value2, ["?"]);
      const value4 = value3[0];
      const value5 = env[3];
      const get_set = value5.set;
      const value6 = {method: null, path: null, channel: null};
      value6.method = arg2;
      value6.path = value4;
      value6.channel = arg4;
      Reflect.apply(get_set, value5, [arg1, value6]);
      return void 0;
    }, env);
  }

  // F12193 · recordResponseFailure
  function make12193(env) {
    return H.capture(function recordResponseFailure(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r2 = env;
      r9 = arg1;
      r5 = r2[4];
      r3 = r5.has;
      r3 = Reflect.apply(r3, r5, [r9]);
      if (!(r3)) {
        r3 = arg2;
        r4 = r5.add;
        r4 = Reflect.apply(r4, r5, [r9]);
        r5 = r2[3];
        r4 = r5.get;
        r6 = Reflect.apply(r4, r5, [r9]);
        r7 = r2[0];
        r5 = r2[1];
        r2 = r5[2];
        r0 = void 0;
        r2 = Reflect.apply(r7, r0, [r2]);
        r2 = r2.ApiError;
        r1 = r3 instanceof r2;
        r4 = "";
        r2 = r4;
        if (r1) {
          r2 = r3.code;
        }
        r8 = r5[2];
        r8 = Reflect.apply(r7, r0, [r8]);
        r8 = r8.ApiError;
        r1 = r3 instanceof r8;
        r10 = r4;
        if (r1) {
          r10 = r3.rawMessage;
        }
        r8 = r5[3];
        r8 = Reflect.apply(r7, r0, [r8]);
        r8 = r8.noteDiagnosticError;
        r11 = r6;
        if (r11) {
          r22 = r6.method;
          r20 = r6.path;
          r18 = r6.channel;
          r12 = globalThis;
          r12 = H.globalValue("HermesInternal");
          r14 = r12.concat;
          r19 = " channel=";
          r21 = " ";
          r23 = r4;
          r11 = Reflect.apply(r14, r23, [r22, r21, r20, r19, r18]);
        }
        r12 = [];
        r12[0] = r11;
        r14 = r9.status;
        r9 = globalThis;
        r11 = H.globalValue("HermesInternal");
        r13 = r11.concat;
        r11 = "HTTP ";
        r11 = Reflect.apply(r13, r11, [r14]);
        r12[1] = r11;
        r12[2] = r2;
        if (!(r10)) {
          r2 = r5[4];
          r2 = Reflect.apply(r7, r0, [r2]);
          r2 = r2.errMsg;
          r10 = Reflect.apply(r2, r0, [r3]);
        }
        r2 = {message: null, stack: null};
        r12[3] = r10;
        r11 = r12.filter;
        r10 = H.globalValue("Boolean");
        r12 = Reflect.apply(r11, r12, [r10]);
        r11 = r12.join;
        r10 = " · ";
        r10 = Reflect.apply(r11, r12, [r10]);
        r2.message = r10;
        r9 = H.globalValue("Error");
        r1 = r3 instanceof r9;
        r9 = void 0;
        if (r1) {
          r9 = r3.stack;
        }
        r2.stack = r9;
        r2 = Reflect.apply(r8, r0, [r2]);
        r2 = r5[4];
        r2 = Reflect.apply(r7, r0, [r2]);
        r2 = r2.LocalizedError;
        r1 = r3 instanceof r2;
        if (r1) {
          if (r6) {
            r9 = r6.path;
            r8 = r9.startsWith;
            r2 = r5[5];
            r2 = Reflect.apply(r7, r0, [r2]);
            r2 = r2.API_BASE;
            r2 = Reflect.apply(r8, r9, [r2]);
            r9 = r6.path;
            if (!(r2)) {
              r6 = r9;
            } else {
              r8 = r9.slice;
              r2 = r5[5];
              r2 = Reflect.apply(r7, r0, [r2]);
              r2 = r2.API_BASE;
              r2 = r2.length;
              r6 = Reflect.apply(r8, r9, [r2]);
            }
            r2 = r5[5];
            r2 = Reflect.apply(r7, r0, [r2]);
            r2 = r2.PATH;
            r8 = r2.sessions;
            r2 = "err.request.sessions";
            if (!(r6 === r8)) {
              r5 = r5[5];
              r5 = Reflect.apply(r7, r0, [r5]);
              r5 = r5.PATH;
              r5 = r5.workspaces;
              if (!(!(r6 === r5))) {
                r4 = "err.request.workspaces";
              }
              r2 = r4;
            }
            if (r2) {
              r3.requestAction = r2;
            }
          }
        }
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F12194 · responseFailure
  function make12194(env) {
    return H.capture(function responseFailure(arg1, arg2) {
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

  // F12195 · _responseFailure
  function make12195(env) {
    return H.capture(function _responseFailure() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23611(r4);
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

  // F23611
  function make23611(env) {
    return H.capture(function fn23611(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32218(scope));
    }, env);
  }

  // F32218 · ?anon_0_
  function make32218(env) {
    return H.capture(function fn32218(arg1, arg2) {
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
              if (r0 === r4) { block = 484; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = globalThis;
              r8 = "http-";
              if (r13 === r7) { block = 450; continue; }
            case 57:
              handler = 415;
              r2 = r4;
              r1[7] = r4;
              r13 = r1[6];
              if (r12 === r13) { block = 314; continue; }
              if (r5 === r13) { block = 284; continue; }
              if (r3 === r5) { block = 275; continue; }
              if (r3 === r4) { block = 252; continue; }
              r1[5] = r12;
              r13 = r1[2];
              r14 = r1[3];
              r16 = r14[0];
              r15 = r14[1];
              r15 = r15[2];
              r15 = Reflect.apply(r16, r10, [r15]);
              r18 = r15.ApiError;
              r15 = r13[0];
              r16 = r15.status;
              r15 = H.globalValue("HermesInternal");
              r15 = r15.concat;
              r21 = Reflect.apply(r15, r8, [r16]);
              r15 = {key: "err.net.httpFailed", params: null};
              r16 = {status: null};
              r19 = r13[0];
              r19 = r19.status;
              r16.status = r19;
              r15.params = r16;
              r16 = void 0;
              r22 = r16;
              r20 = r15;
              r15 = Reflect.construct(r18, [r21, r20]);
              r15 = H.isObject(r15) ? r15 : r16;
              r13[1] = r15;
              r16 = r14[5];
              r15 = r13[0];
              r14 = r13[1];
              r14 = Reflect.apply(r16, r10, [r15, r14]);
              r14 = r13[1];
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 252:
              handler = 415;
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 275:
              handler = 415;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 284:
              handler = 415;
              r14 = r1[4];
              r6 = r14;
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 314:
              handler = 415;
              if (r3 === r5) { block = 406; continue; }
              if (r3 === r4) { block = 387; continue; }
              r1[3] = r11;
              r14 = H.scope(null);
              r1[2] = r14;
              r13 = r1[0];
              r14[0] = r13;
              r13 = r1[1];
              r14[1] = r10;
              r1[5] = r5;
              r14 = Reflect.apply(r13, r10, []);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 387:
              handler = 415;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 406:
              handler = 415;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 415:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[4] = r13;
              r13 = r1[5];
              if (r12 === r13) { block = 441; continue; }
              r1[6] = r5;
              block = 57; continue;
            case 441:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 450:
              handler = -1;
              if (r3 === r5) { block = 482; continue; }
              if (r3 === r4) { block = 470; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 470:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 482:
              handler = -1;
              throw r0;
            case 484:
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

  return make1766(void 0);
};
