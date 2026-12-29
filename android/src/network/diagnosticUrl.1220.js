// Metro 1220 · diagnosticUrl
module.exports = function(H) {
  // F1221
  function make1221(env) {
    return H.capture(function module1220(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_diagnosticUrl = make9325(void 0);
      scope[6] = fn_diagnosticUrl;
      scope[7] = make9329(scope);
      const fn_transferFailureRows = make9334(void 0);
      scope[8] = fn_transferFailureRows;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.annotateTransferError = make9326(scope);
      exports.copyTransferErrorContext = make9327(scope);
      exports.diagnosticUrl = fn_diagnosticUrl;
      exports.dismissTransferFailure = make9332(scope);
      exports.noteTransferEnv = make9323(scope);
      exports.reportTransferFailure = make9328(scope);
      exports.resolveTransferFailure = make9333(scope);
      exports.safeTransferFacts = make9324(scope);
      exports.subscribeTransferFailures = make9331(scope);
      exports.transferFailureRows = fn_transferFailureRows;
      exports.transferFailureText = make9335(scope);
      exports.transferFailures = make9330(scope);
      const value2 = {};
      scope[0] = value2;
      scope[1] = 0;
      const value3 = [];
      scope[2] = value3;
      const global_Set = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[3] = value5;
      const global_WeakMap = H.globalValue("WeakMap");
      const value6 = Reflect.construct(global_WeakMap, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[4] = value7;
      const global_WeakSet = H.globalValue("WeakSet");
      const value8 = Reflect.construct(global_WeakSet, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[5] = value9;
      return void 0;
    }, env);
  }

  // F9323 · noteTransferEnv
  function make9323(env) {
    return H.capture(function noteTransferEnv(arg1) {
      const value = {};
      const value2 = env[0];
      H.spread(value, value2);
      H.spread(value, arg1);
      env[0] = value;
      return void 0;
    }, env);
  }

  // F9324 · safeTransferFacts
  function make9324(env) {
    return H.capture(function safeTransferFacts(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = arg1;
      r2 = r3.code;
      r1 = void 0;
      r9 = void 0;
      if (!(!(typeof r2 === "string"))) {
        r5 = new RegExp("^[A-Za-z0-9._:-]{1,64}$", "");
        r4 = r5.test;
        r2 = r3.code;
        r2 = Reflect.apply(r4, r5, [r2]);
        r9 = void 0;
        if (r2) {
          r9 = r3.code;
        }
      }
      r2 = r3.status;
      r8 = void 0;
      if (!(!(typeof r2 === "number"))) {
        r2 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r4 = r3.status;
        r4 = Reflect.apply(r5, r6, [r4]);
        r8 = void 0;
        if (r4) {
          r5 = H.globalValue("Math");
          r4 = r5.max;
          r7 = H.globalValue("Math");
          r6 = r7.round;
          r2 = r3.status;
          r2 = Reflect.apply(r6, r7, [r2]);
          r0 = 0;
          r8 = Reflect.apply(r4, r5, [r0, r2]);
        }
      }
      r2 = r3.bytes;
      r7 = void 0;
      if (!(!(typeof r2 === "number"))) {
        r2 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r4 = r3.bytes;
        r4 = Reflect.apply(r5, r6, [r4]);
        r7 = void 0;
        if (r4) {
          r5 = H.globalValue("Math");
          r4 = r5.max;
          r10 = H.globalValue("Math");
          r6 = r10.round;
          r2 = r3.bytes;
          r2 = Reflect.apply(r6, r10, [r2]);
          r0 = 0;
          r7 = Reflect.apply(r4, r5, [r0, r2]);
        }
      }
      r4 = env;
      r2 = r3.networkType;
      if (!(r2)) {
        r5 = r4[0];
        r2 = r5.networkType;
      }
      r6 = void 0;
      if (!(!(typeof r2 === "string"))) {
        r10 = new RegExp("^[A-Za-z0-9._:-]{1,64}$", "");
        r5 = r10.test;
        r5 = Reflect.apply(r5, r10, [r2]);
        r6 = void 0;
        if (r5) {
          r6 = r2;
        }
      }
      r2 = r3.pluginVersion;
      if (!(r2)) {
        r4 = r4[0];
        r2 = r4.pluginVersion;
      }
      r5 = void 0;
      if (!(!(typeof r2 === "string"))) {
        r10 = new RegExp("^[A-Za-z0-9._:-]{1,64}$", "");
        r4 = r10.test;
        r4 = Reflect.apply(r4, r10, [r2]);
        r5 = void 0;
        if (r4) {
          r5 = r2;
        }
      }
      r2 = {operation: null, stage: null, at: null};
      r4 = r3.operation;
      r2.operation = r4;
      r4 = r3.stage;
      r2.stage = r4;
      r3 = r3.at;
      r2.at = r3;
      if (!(r9)) {
        r3 = {};
      } else {
        r4 = {code: null};
        r4.code = r9;
        r3 = r4;
      }
      r12 = r2;
      r11 = r3;
      r3 = H.spread(r12, r11);
      if (!(!(r8 === r1))) {
        r3 = {};
      } else {
        r4 = {status: null};
        r4.status = r8;
        r3 = r4;
      }
      r12 = r2;
      r11 = r3;
      r3 = H.spread(r12, r11);
      if (!(!(r7 === r1))) {
        r3 = {};
      } else {
        r4 = {bytes: null};
        r4.bytes = r7;
        r3 = r4;
      }
      r12 = r2;
      r11 = r3;
      r3 = H.spread(r12, r11);
      if (!(r6)) {
        r3 = {};
      } else {
        r4 = {network: null};
        r4.network = r6;
        r3 = r4;
      }
      r12 = r2;
      r11 = r3;
      r3 = H.spread(r12, r11);
      if (!(r5)) {
        r3 = {};
      } else {
        r4 = {plugin: null};
        r4.plugin = r5;
        r3 = r4;
      }
      r12 = r2;
      r11 = r3;
      r3 = H.spread(r12, r11);
      return r2;
    }, env);
  }

  // F9325 · diagnosticUrl
  function make9325(env) {
    return H.capture(function diagnosticUrl(arg1) {
      const get_replace = arg1.replace;
      const value = new RegExp("([a-z][a-z0-9+.-]*:\\/\\/)[^/@\\s]+@", "gi");
      const value2 = Reflect.apply(get_replace, arg1, [value, "$1"]);
      const get_split = value2.split;
      const value3 = new RegExp("[?#]", "");
      const value4 = Reflect.apply(get_split, value2, [value3, 1]);
      return value4[0];
    }, env);
  }

  // F9326 · annotateTransferError
  function make9326(env) {
    return H.capture(function annotateTransferError(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      if (r4) {
        if (!(!(typeof r4 === "object"))) {
          r1 = env;
          r6 = arg2;
          r3 = r1[4];
          r2 = r3.set;
          r1 = {};
          r7 = r1;
          r5 = H.spread(r7, r6);
          r5 = r3.get;
          r6 = Reflect.apply(r5, r3, [r4]);
          r7 = r1;
          r5 = H.spread(r7, r6);
          r1 = Reflect.apply(r2, r3, [r4, r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F9327 · copyTransferErrorContext
  function make9327(env) {
    return H.capture(function copyTransferErrorContext(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      if (r2) {
        if (!(!(typeof r2 === "object"))) {
          r1 = env;
          r4 = r1[4];
          r1 = r4.get;
          r5 = Reflect.apply(r1, r4, [r2]);
          if (!(r5)) {
            r5 = {};
          }
          r3 = arg2;
          if (r3) {
            if (!(!(typeof r3 === "object"))) {
              r2 = r4.set;
              r1 = {};
              r7 = r1;
              r6 = r5;
              r5 = H.spread(r7, r6);
              r5 = r4.get;
              r6 = Reflect.apply(r5, r4, [r3]);
              r7 = r1;
              r5 = H.spread(r7, r6);
              r1 = Reflect.apply(r2, r4, [r3, r1]);
            }
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F9328 · reportTransferFailure
  function make9328(env) {
    return H.capture(function reportTransferFailure(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = arg1;
              r0 = null;
              r1 = r8 == r0;
              r4 = void 0;
              r2 = void 0;
              if (r1) { block = 21; continue; }
              r2 = r8.code;
            case 21:
              handler = -1;
              r1 = "cancelled";
              if (r2 === r1) { block = 726; continue; }
              r3 = ["AbortError", "UploadCancelledError", "NativeDownloadCancelled", "DeliverableCancelledError", "DeliverableRangeUnsupportedError"];
              r2 = r3.includes;
              r5 = r8 == r0;
              r1 = void 0;
              if (r5) { block = 61; continue; }
              r1 = r8.name;
            case 61:
              handler = -1;
              if (r1) { block = 68; continue; }
              r1 = "";
            case 68:
              handler = -1;
              r1 = Reflect.apply(r2, r3, [r1]);
              if (r1) { block = 726; continue; }
              r2 = env;
              r1 = void 0;
              if (!r8) { block = 111; continue; }
              r1 = void 0;
              if (!(typeof r8 === "object")) { block = 111; continue; }
              r5 = r2[4];
              r3 = r5.get;
              r1 = Reflect.apply(r3, r5, [r8]);
            case 111:
              handler = -1;
              if (!r8) { block = 152; continue; }
              if (!(typeof r8 === "object")) { block = 152; continue; }
              r5 = r2[5];
              r3 = r5.has;
              r3 = Reflect.apply(r3, r5, [r8]);
              if (r3) { block = 724; continue; }
              r3 = r5.add;
              r3 = Reflect.apply(r3, r5, [r8]);
            case 152:
              handler = -1;
              r15 = arg2;
              r3 = {};
              r16 = r3;
              r5 = H.spread(r16, r15);
              r16 = r3;
              r15 = r1;
              r1 = H.spread(r16, r15);
              r9 = r3.originalMessage;
              r16 = {};
              r14 = Object.setPrototypeOf({originalMessage: 0}, r0);
              r15 = r3;
              r15 = H.spread(r16, r15, r14);
              r1 = {};
              r16 = r1;
              r5 = H.spread(r16, r15);
              r5 = r3.networkType;
              if (r5) { block = 228; continue; }
              r6 = r2[0];
              r5 = r6.networkType;
            case 228:
              handler = -1;
              H.own(r1, "networkType", r5);
              r5 = r3.pluginVersion;
              if (r5) { block = 253; continue; }
              r6 = r2[0];
              r5 = r6.pluginVersion;
            case 253:
              handler = -1;
              H.own(r1, "pluginVersion", r5);
              r5 = r2[1];
              r5 = H.inc(r5);
              r2[1] = r5;
              H.own(r1, "id", r5);
              r6 = globalThis;
              r7 = H.globalValue("Date");
              r5 = r7.now;
              r5 = Reflect.apply(r5, r7, []);
              H.own(r1, "at", r5);
              r7 = r2[7];
              r5 = r9;
              if (r9) { block = 326; continue; }
              r11 = r8 == r0;
              r10 = void 0;
              if (r11) { block = 323; continue; }
              r10 = r8.message;
            case 323:
              handler = -1;
              r5 = r10;
            case 326:
              handler = -1;
              if (r5) { block = 351; continue; }
              r11 = H.globalValue("String");
              r10 = r8;
              if (!(r10 == r0)) { block = 346; continue; }
              r10 = "Unknown error";
            case 346:
              handler = -1;
              r5 = Reflect.apply(r11, r4, [r10]);
            case 351:
              handler = -1;
              r5 = Reflect.apply(r7, r4, [r5]);
              H.own(r1, "message", r5);
              r7 = r8 == r0;
              r5 = void 0;
              if (r7) { block = 376; continue; }
              r5 = r8.code;
            case 376:
              handler = -1;
              H.own(r1, "code", r5);
              r5 = r3.status;
              if (r5) { block = 407; continue; }
              r10 = r8 == r0;
              r7 = void 0;
              if (r10) { block = 404; continue; }
              r7 = r8.status;
            case 404:
              handler = -1;
              r5 = r7;
            case 407:
              handler = -1;
              if (r5) { block = 486; continue; }
              r7 = r8 == r0;
              r10 = void 0;
              if (r7) { block = 449; continue; }
              r12 = r8.code;
              r7 = r12 == r0;
              r10 = void 0;
              if (r7) { block = 449; continue; }
              r11 = r12.startsWith;
              r7 = "http-";
              r10 = Reflect.apply(r11, r12, [r7]);
            case 449:
              handler = -1;
              r7 = void 0;
              if (!r10) { block = 483; continue; }
              r11 = H.globalValue("Number");
              r13 = r8.code;
              r12 = r13.slice;
              r10 = 5;
              r10 = Reflect.apply(r12, r13, [r10]);
              r7 = Reflect.apply(r11, r4, [r10]);
            case 483:
              handler = -1;
              r5 = r7;
            case 486:
              handler = -1;
              if (r5) { block = 565; continue; }
              r7 = H.globalValue("Number");
              if (r9) { block = 515; continue; }
              r10 = r8 == r0;
              r6 = void 0;
              if (r10) { block = 512; continue; }
              r6 = r8.message;
            case 512:
              handler = -1;
              r9 = r6;
            case 515:
              handler = -1;
              if (r9) { block = 522; continue; }
              r9 = "";
            case 522:
              handler = -1;
              r8 = r9.match;
              r6 = new RegExp("\\bHTTP[ :]+(\\d{3})\\b", "i");
              r8 = Reflect.apply(r8, r9, [r6]);
              r9 = r8 == r0;
              r6 = void 0;
              if (r9) { block = 560; continue; }
              r6 = r8[1];
            case 560:
              handler = -1;
              r5 = Reflect.apply(r7, r4, [r6]);
            case 565:
              handler = -1;
              if (r5) { block = 570; continue; }
              r5 = void 0;
            case 570:
              handler = -1;
              H.own(r1, "status", r5);
              r6 = r3.requestUrl;
              r5 = void 0;
              if (!r6) { block = 602; continue; }
              r7 = r2[6];
              r6 = r3.requestUrl;
              r5 = Reflect.apply(r7, r4, [r6]);
            case 602:
              handler = -1;
              H.own(r1, "requestUrl", r5);
              r7 = r3.candidates;
              r5 = r7 == r0;
              r3 = void 0;
              if (r5) { block = 637; continue; }
              r6 = r7.map;
              r5 = r2[6];
              r3 = Reflect.apply(r6, r7, [r5]);
            case 637:
              handler = -1;
              H.own(r1, "candidates", r3);
              r7 = [];
              r7[0] = r1;
              r15 = r2[2];
              r14 = 1;
              r16 = r7;
              r3 = H.append(r16, r15, r14);
              r6 = r7.slice;
              r5 = 10;
              r3 = 0;
              r3 = Reflect.apply(r6, r7, [r3, r5]);
              r2[2] = r3;
              r5 = r2[3];
              r2 = r5;
              r3 = H.begin(r2);
            case 695:
              handler = -1;
              r5 = r2;
              step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
              r6 = r3;
              if (r6 === r4) { block = 722; continue; }
              handler = 715;
              r5 = Reflect.apply(r5, r4, []);
              block = 695; continue;
            case 715:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 722:
              handler = -1;
              return r1;
            case 724:
              handler = -1;
              return r0;
            case 726:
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

  // F9329 · diagnosticMessage
  function make9329(env) {
    return H.capture(function diagnosticMessage(arg1) {
      const get_replace = arg1.replace;
      const value = env[6];
      const value2 = new RegExp("https?:\\/\\/[^\\s)]+", "gi");
      return Reflect.apply(get_replace, arg1, [value2, value]);
    }, env);
  }

  // F9330 · transferFailures
  function make9330(env) {
    return H.capture(function transferFailures() {
      return env[2];
    }, env);
  }

  // F9331 · subscribeTransferFailures
  function make9331(env) {
    return H.capture(function subscribeTransferFailures(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[3];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make21953(scope);
    }, env);
  }

  // F9332 · dismissTransferFailure
  function make9332(env) {
    return H.capture(function dismissTransferFailure(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = H.scope(null);
              r2 = arg1;
              r1[0] = r2;
              r3 = r0[2];
              r2 = r3.filter;
              r1 = make21954(r1);
              r1 = Reflect.apply(r2, r3, [r1]);
              r0[2] = r1;
              r0 = r0[3];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 51:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 78; continue; }
              handler = 71;
              r3 = Reflect.apply(r3, r0, []);
              block = 51; continue;
            case 71:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 78:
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

  // F9333 · resolveTransferFailure
  function make9333(env) {
    return H.capture(function resolveTransferFailure(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = H.scope(null);
              r2 = arg1;
              r1[0] = r2;
              r2 = arg2;
              r1[1] = r2;
              r2 = arg3;
              r1[2] = r2;
              r3 = r0[2];
              r2 = r3.filter;
              r1 = make21955(r1);
              r1 = Reflect.apply(r2, r3, [r1]);
              r3 = r1.length;
              r2 = r0[2];
              r2 = r2.length;
              if (r3 === r2) { block = 112; continue; }
              r0[2] = r1;
              r0 = r0[3];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 83:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 110; continue; }
              handler = 103;
              r3 = Reflect.apply(r3, r0, []);
              block = 83; continue;
            case 103:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 110:
              handler = -1;
              return r0;
            case 112:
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

  // F9334 · transferFailureRows
  function make9334(env) {
    return H.capture(function transferFailureRows(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = arg1;
      r8 = arg2;
      r4 = r3.operation;
      r5 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r2 = r2.concat;
      r10 = "transfer.";
      r2 = Reflect.apply(r2, r10, [r4]);
      r0 = void 0;
      r6 = Reflect.apply(r8, r0, [r2]);
      r2 = {label: null, value: null};
      r4 = H.globalValue("HermesInternal");
      r7 = r4.concat;
      r4 = "operation";
      r4 = Reflect.apply(r7, r10, [r4]);
      r4 = Reflect.apply(r8, r0, [r4]);
      r2.label = r4;
      r4 = H.globalValue("String");
      r4 = Reflect.apply(r4, r0, [r6]);
      r2.value = r4;
      r4 = [];
      r4[0] = r2;
      r7 = H.globalValue("Date");
      r13 = r3.at;
      r6 = void 0;
      r14 = r6;
      r2 = Reflect.construct(r7, [r13]);
      r6 = H.isObject(r2) ? r2 : r6;
      r2 = r6.toISOString;
      r7 = Reflect.apply(r2, r6, []);
      r2 = {label: null, value: null};
      r6 = H.globalValue("HermesInternal");
      r9 = r6.concat;
      r6 = "time";
      r6 = Reflect.apply(r9, r10, [r6]);
      r6 = Reflect.apply(r8, r0, [r6]);
      r2.label = r6;
      r6 = H.globalValue("String");
      r6 = Reflect.apply(r6, r0, [r7]);
      r2.value = r6;
      r4[1] = r2;
      r7 = r3.name;
      r2 = null;
      r6 = null;
      if (r7) {
        r11 = r3.name;
        r7 = {label: null, value: null};
        r9 = H.globalValue("HermesInternal");
        r12 = r9.concat;
        r9 = "file";
        r9 = Reflect.apply(r12, r10, [r9]);
        r9 = Reflect.apply(r8, r0, [r9]);
        r7.label = r9;
        r9 = H.globalValue("String");
        r9 = Reflect.apply(r9, r0, [r11]);
        r7.value = r9;
        r6 = r7;
      }
      r4[2] = r6;
      r9 = r3.stage;
      r6 = H.globalValue("HermesInternal");
      r7 = r6.concat;
      r6 = "transfer.stage.";
      r6 = Reflect.apply(r7, r6, [r9]);
      r9 = Reflect.apply(r8, r0, [r6]);
      r6 = {label: null, value: null};
      r7 = H.globalValue("HermesInternal");
      r11 = r7.concat;
      r7 = "stage";
      r7 = Reflect.apply(r11, r10, [r7]);
      r7 = Reflect.apply(r8, r0, [r7]);
      r6.label = r7;
      r7 = H.globalValue("String");
      r7 = Reflect.apply(r7, r0, [r9]);
      r6.value = r7;
      r4[3] = r6;
      r9 = r3.message;
      r6 = {label: null, value: null};
      r7 = H.globalValue("HermesInternal");
      r11 = r7.concat;
      r7 = "reason";
      r7 = Reflect.apply(r11, r10, [r7]);
      r7 = Reflect.apply(r8, r0, [r7]);
      r6.label = r7;
      r7 = H.globalValue("String");
      r7 = Reflect.apply(r7, r0, [r9]);
      r6.value = r7;
      r4[4] = r6;
      r7 = r3.code;
      r6 = null;
      if (r7) {
        r11 = r3.code;
        r7 = {label: null, value: null};
        r9 = H.globalValue("HermesInternal");
        r12 = r9.concat;
        r9 = "code";
        r9 = Reflect.apply(r12, r10, [r9]);
        r9 = Reflect.apply(r8, r0, [r9]);
        r7.label = r9;
        r9 = H.globalValue("String");
        r9 = Reflect.apply(r9, r0, [r11]);
        r7.value = r9;
        r6 = r7;
      }
      r4[5] = r6;
      r7 = r3.status;
      r6 = null;
      if (r7) {
        r7 = {label: "HTTP", value: null};
        r11 = H.globalValue("String");
        r9 = r3.status;
        r9 = Reflect.apply(r11, r0, [r9]);
        r7.value = r9;
        r6 = r7;
      }
      r4[6] = r6;
      r7 = r3.requestUrl;
      r6 = null;
      if (r7) {
        r11 = r3.requestUrl;
        r7 = {label: null, value: null};
        r9 = H.globalValue("HermesInternal");
        r12 = r9.concat;
        r9 = "request";
        r9 = Reflect.apply(r12, r10, [r9]);
        r9 = Reflect.apply(r8, r0, [r9]);
        r7.label = r9;
        r9 = H.globalValue("String");
        r9 = Reflect.apply(r9, r0, [r11]);
        r7.value = r9;
        r6 = r7;
      }
      r4[7] = r6;
      r6 = r3.candidates;
      r1 = r6 == r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r6.length;
      }
      r6 = null;
      if (r7) {
        r11 = r3.candidates;
        r9 = r11.join;
        r7 = "\n";
        r11 = Reflect.apply(r9, r11, [r7]);
        r7 = {label: null, value: null};
        r9 = H.globalValue("HermesInternal");
        r12 = r9.concat;
        r9 = "candidates";
        r9 = Reflect.apply(r12, r10, [r9]);
        r9 = Reflect.apply(r8, r0, [r9]);
        r7.label = r9;
        r9 = H.globalValue("String");
        r9 = Reflect.apply(r9, r0, [r11]);
        r7.value = r9;
        r6 = r7;
      }
      r4[8] = r6;
      r7 = r3.networkType;
      r6 = null;
      if (r7) {
        r11 = r3.networkType;
        r7 = {label: null, value: null};
        r9 = H.globalValue("HermesInternal");
        r12 = r9.concat;
        r9 = "network";
        r9 = Reflect.apply(r12, r10, [r9]);
        r9 = Reflect.apply(r8, r0, [r9]);
        r7.label = r9;
        r9 = H.globalValue("String");
        r9 = Reflect.apply(r9, r0, [r11]);
        r7.value = r9;
        r6 = r7;
      }
      r4[9] = r6;
      r7 = r3.pluginVersion;
      r6 = null;
      if (r7) {
        r11 = r3.pluginVersion;
        r7 = {label: null, value: null};
        r9 = H.globalValue("HermesInternal");
        r12 = r9.concat;
        r9 = "plugin";
        r9 = Reflect.apply(r12, r10, [r9]);
        r9 = Reflect.apply(r8, r0, [r9]);
        r7.label = r9;
        r9 = H.globalValue("String");
        r9 = Reflect.apply(r9, r0, [r11]);
        r7.value = r9;
        r6 = r7;
      }
      r4[10] = r6;
      r7 = r3.sourcePath;
      r6 = null;
      if (r7) {
        r11 = r3.sourcePath;
        r7 = {label: null, value: null};
        r9 = H.globalValue("HermesInternal");
        r12 = r9.concat;
        r9 = "source";
        r9 = Reflect.apply(r12, r10, [r9]);
        r9 = Reflect.apply(r8, r0, [r9]);
        r7.label = r9;
        r9 = H.globalValue("String");
        r9 = Reflect.apply(r9, r0, [r11]);
        r7.value = r9;
        r6 = r7;
      }
      r4[11] = r6;
      r7 = r3.destinationPath;
      r6 = null;
      if (r7) {
        r11 = r3.destinationPath;
        r7 = {label: null, value: null};
        r9 = H.globalValue("HermesInternal");
        r12 = r9.concat;
        r9 = "destination";
        r9 = Reflect.apply(r12, r10, [r9]);
        r9 = Reflect.apply(r8, r0, [r9]);
        r7.label = r9;
        r9 = H.globalValue("String");
        r9 = Reflect.apply(r9, r0, [r11]);
        r7.value = r9;
        r6 = r7;
      }
      r4[12] = r6;
      r7 = r3.requestId;
      r6 = null;
      if (r7) {
        r11 = r3.requestId;
        r7 = {label: null, value: null};
        r9 = H.globalValue("HermesInternal");
        r12 = r9.concat;
        r9 = "requestId";
        r9 = Reflect.apply(r12, r10, [r9]);
        r9 = Reflect.apply(r8, r0, [r9]);
        r7.label = r9;
        r9 = H.globalValue("String");
        r9 = Reflect.apply(r9, r0, [r11]);
        r7.value = r9;
        r6 = r7;
      }
      r4[13] = r6;
      r7 = r3.sessionId;
      r6 = null;
      if (r7) {
        r11 = r3.sessionId;
        r7 = {label: null, value: null};
        r9 = H.globalValue("HermesInternal");
        r12 = r9.concat;
        r9 = "session";
        r9 = Reflect.apply(r12, r10, [r9]);
        r9 = Reflect.apply(r8, r0, [r9]);
        r7.label = r9;
        r9 = H.globalValue("String");
        r9 = Reflect.apply(r9, r0, [r11]);
        r7.value = r9;
        r6 = r7;
      }
      r4[14] = r6;
      r6 = r3.bytes;
      r2 = null;
      if (!(r6 === r0)) {
        r6 = r3.bytes;
        r3 = {label: null, value: null};
        r7 = H.globalValue("HermesInternal");
        r9 = r7.concat;
        r7 = "bytes";
        r7 = Reflect.apply(r9, r10, [r7]);
        r7 = Reflect.apply(r8, r0, [r7]);
        r3.label = r7;
        r5 = H.globalValue("String");
        r5 = Reflect.apply(r5, r0, [r6]);
        r3.value = r5;
        r2 = r3;
      }
      r4[15] = r2;
      r3 = r4.filter;
      r2 = make21956(r0);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F9335 · transferFailureText
  function make9335(env) {
    return H.capture(function transferFailureText(arg1, arg2) {
      const value = env[8];
      const value2 = value(arg1, arg2);
      const get_map = value2.map;
      const value3 = make21957(void 0);
      const value4 = Reflect.apply(get_map, value2, [value3]);
      const get_join = value4.join;
      return Reflect.apply(get_join, value4, ["\n"]);
    }, env);
  }

  // F21953
  function make21953(env) {
    return H.capture(function fn21953() {
      const get_p = env.p;
      const value = get_p[3];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F21954
  function make21954(env) {
    return H.capture(function fn21954(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  // F21955
  function make21955(env) {
    return H.capture(function fn21955(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = env;
      r3 = arg1;
      r6 = r3.operation;
      r5 = r4[0];
      r0 = r6 !== r5;
      if (!(r0)) {
        r6 = r3.name;
        r5 = r4[1];
        r0 = r6 !== r5;
      }
      if (!(r0)) {
        r4 = r4[2];
        r1 = void 0;
        r1 = r4 !== r1;
        if (r1) {
          r3 = r3.sourcePath;
          r1 = r3 !== r4;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F21956
  function make21956(env) {
    return H.capture(function fn21956(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F21957
  function make21957(env) {
    return H.capture(function fn21957(arg1) {
      const get_label = arg1.label;
      const get_value = arg1.value;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_label, ": ", get_value]);
    }, env);
  }

  return make1221(void 0);
};
