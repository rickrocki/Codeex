// Metro 1120 · ApiError
module.exports = function(H) {
  // F1121
  function make1121(env) {
    return H.capture(function module1120(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_timeoutError = make8278(scope);
      scope[4] = fn_timeoutError;
      scope[6] = make8279(void 0);
      scope[7] = make8281(scope);
      scope[8] = make8284(scope);
      scope[12] = make8288(scope);
      scope[13] = make8289(void 0);
      scope[14] = make8290(void 0);
      scope[15] = make8291(scope);
      scope[16] = make8292(scope);
      scope[17] = make8293(scope);
      scope[18] = make8294(void 0);
      scope[19] = make8295(void 0);
      scope[20] = make8296(void 0);
      scope[21] = make8298(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ApiError = void 0;
      exports.countWhileInFlight = make8287(scope);
      exports.hasJsonObjectResponse = make8283(scope);
      exports.muxResponse = make8285(scope);
      exports.requestWithTimeout = make8297(scope);
      exports.requestsInFlight = make8286(scope);
      exports.responseBodyBytes = make8282(scope);
      exports.responseJson = make8280(scope);
      exports.timeoutError = fn_timeoutError;
      exports.unwrapResult = make8299(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_LocalizedError = imported3.LocalizedError;
      const value6 = H.derived(make8300(scope), get_LocalizedError);
      scope[26] = value6;
      scope[3] = value6;
      exports.ApiError = value6;
      const global_WeakMap = H.globalValue("WeakMap");
      const value7 = Reflect.construct(global_WeakMap, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[5] = value8;
      scope[9] = 0;
      scope[10] = 0;
      const global_Symbol = H.globalValue("Symbol");
      const value9 = global_Symbol("native-request-timeout");
      scope[11] = value9;
      const value10 = [];
      const value11 = new RegExp("not connected to this relay", "i");
      value10[0] = value11;
      value10[1] = "err.relay.hostOffline";
      const value12 = [];
      value12[0] = value10;
      const value13 = [];
      const value14 = new RegExp("more than one host", "i");
      value13[0] = value14;
      value13[1] = "err.relay.multipleHosts";
      value12[1] = value13;
      const value15 = [];
      const value16 = new RegExp("^tunnel unavailable$", "i");
      value15[0] = value16;
      value15[1] = "err.relay.unavailable";
      value12[2] = value15;
      const value17 = [];
      const value18 = new RegExp("^upstream response timeout$", "i");
      value17[0] = value18;
      value17[1] = "err.relay.upstreamTimeout";
      value12[3] = value17;
      const value19 = [];
      const value20 = new RegExp("\\b(?:ECONNREFUSED|connection refused)\\b", "i");
      value19[0] = value20;
      value19[1] = "err.host.connectionRefused";
      value12[4] = value19;
      const value21 = [];
      const value22 = new RegExp("\\b(?:ETIMEDOUT|timed out|timeout)\\b", "i");
      value21[0] = value22;
      value21[1] = "err.host.timeout";
      value12[5] = value21;
      const value23 = [];
      const value24 = new RegExp("\\b(?:ECONNRESET|socket hang up|connection reset)\\b", "i");
      value23[0] = value24;
      value23[1] = "err.host.connectionReset";
      value12[6] = value23;
      const value25 = [];
      const value26 = new RegExp("\\b(?:ENOENT|no such file or directory)\\b", "i");
      value25[0] = value26;
      value25[1] = "err.host.notFound";
      value12[7] = value25;
      const value27 = [];
      const value28 = new RegExp("\\b(?:EACCES|EPERM|permission denied)\\b", "i");
      value27[0] = value28;
      value27[1] = "err.host.permissionDenied";
      value12[8] = value27;
      scope[22] = value12;
      const value29 = {plugin_too_old: "err.relay.pluginTooOld"};
      scope[23] = value29;
      const value30 = {WORKSPACE_UNAVAILABLE: "git.code.WORKSPACE_UNAVAILABLE", "host-workspace-baseline-missing": "git.code.WORKSPACE_UNAVAILABLE", "host-workspace-list-degraded": "git.code.WORKSPACE_UNAVAILABLE", JSON_BODY_REQUIRED: "git.code.JSON_BODY_REQUIRED", "model-unavailable": "err.chat.modelUnavailable", "prompt-failed": "err.chat.sendFailed", "tunnel-unavailable": "err.relay.tunnelUnavailable", "no-device-record": "err.device.noCredentialRecord", "outside-allowed": "err.file.outsideAllowed", "outside-allowed-realpath": "err.file.outsideAllowedRealpath", "outside-workspace": "err.file.outsideWorkspace", "no-cwd": "err.file.noCwd"};
      scope[24] = value30;
      const value31 = new RegExp("cannot get property .+ without inject", "i");
      scope[25] = value31;
      return void 0;
    }, env);
  }

  // F8278 · timeoutError
  function make8278(env) {
    return H.capture(function timeoutError(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r4 = arg2;
      r2 = r4.replace;
      r9 = "";
      r1 = new RegExp("^https?:\\/\\/[^/]+", "i");
      r4 = Reflect.apply(r2, r4, [r1, r9]);
      r2 = r4.split;
      r1 = "?";
      r1 = Reflect.apply(r2, r4, [r1]);
      r4 = r1[0];
      r6 = r4.startsWith;
      r5 = r3[0];
      r1 = r3[1];
      r2 = r1[3];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.API_BASE;
      r2 = Reflect.apply(r6, r4, [r2]);
      r8 = r4;
      if (r2) {
        r2 = r4.slice;
        r1 = r1[3];
        r1 = Reflect.apply(r5, r0, [r1]);
        r1 = r1.API_BASE;
        r1 = r1.length;
        r8 = Reflect.apply(r2, r4, [r1]);
      }
      r6 = r3[3];
      if (!(r8)) {
        r8 = "/";
      }
      r7 = arg1;
      r2 = {key: "err.net.timeout", params: null};
      r1 = {detail: null};
      r4 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r5 = r4.concat;
      r4 = " ";
      r4 = Reflect.apply(r5, r9, [r7, r4, r8]);
      r1.detail = r4;
      r2.params = r1;
      r1 = void 0;
      if (!(typeof r6 === "function")) {
        r12 = "Trying to call a non-function";
        r1 = H.invalid(r12);
      }
      if (!(typeof r2 === "string")) {
        r1 = r3[26];
        r7 = H.proto(r1);
        r12 = r2.key;
        r11 = r2.params;
        r4 = void 0;
        r13 = r4;
        r1 = Reflect.construct(r7, [r12, r11], r6);
        r1 = H.isObject(r1) ? r1 : r4;
        r4 = H.EMPTY;
        if (r4 !== H.EMPTY) H.invalid('Repeated super call');
      } else {
        r3 = r3[26];
        r5 = H.proto(r3);
        r4 = {message: null};
        r4.message = r2;
        r3 = void 0;
        r12 = "err.raw";
        r13 = r3;
        r11 = r4;
        r2 = Reflect.construct(r5, [r12, r11], r6);
        r1 = H.isObject(r2) ? r2 : r3;
        r3 = H.EMPTY;
        if (r3 !== H.EMPTY) H.invalid('Repeated super call');
      }
      r2 = "ApiError";
      r1.name = r2;
      r2 = "timeout";
      r1.code = r2;
      return r1;
    }, env);
  }

  // F8279 · clonedJson
  function make8279(env) {
    return H.capture(function clonedJson(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = arg1;
      r0 = r2.clone;
      if (!(typeof r0 === "function")) {
        r0 = r2.json;
        r0 = Reflect.apply(r0, r2, []);
      } else {
        r1 = r2.clone;
        r2 = Reflect.apply(r1, r2, []);
        r1 = r2.json;
        r0 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  // F8280 · responseJson
  function make8280(env) {
    return H.capture(function responseJson(arg1) {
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

  // F8281 · _responseJson
  function make8281(env) {
    return H.capture(function _responseJson() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21327(r4);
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

  // F8282 · responseBodyBytes
  function make8282(env) {
    return H.capture(function responseBodyBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r3 = void 0;
              r1 = void 0;
              r5 = r2[5];
              r4 = r5.get;
              r0 = arg1;
              r5 = Reflect.apply(r4, r5, [r0]);
              if (r5 === r3) { block = 95; continue; }
              handler = 89;
              r0 = globalThis;
              r4 = H.globalValue("JSON");
              r0 = r4.stringify;
              r4 = Reflect.apply(r0, r4, [r5]);
              r1 = r4;
              r0 = null;
              if (!(typeof r4 === "string")) { block = 87; continue; }
              r4 = r2[0];
              r2 = r2[1];
              r2 = r2[4];
              r2 = Reflect.apply(r4, r3, [r2]);
              r2 = r2.utf8Bytes;
              r0 = Reflect.apply(r2, r3, [r1]);
            case 87:
              handler = -1;
              return r0;
            case 89:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 95:
              handler = -1;
              r0 = null;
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

  // F8283 · hasJsonObjectResponse
  function make8283(env) {
    return H.capture(function hasJsonObjectResponse(arg1, arg2, arg3) {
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

  // F8284 · _hasJsonObjectResponse
  function make8284(env) {
    return H.capture(function _hasJsonObjectResponse() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21328(r4);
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

  // F8285 · muxResponse
  function make8285(env) {
    return H.capture(function muxResponse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(env);
              r2 = arg1;
              r1[0] = r2;
              r3 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = {};
              r1[1] = r6;
              r5 = globalThis;
              r9 = H.globalValue("Object");
              r4 = r9.entries;
              r0 = r2.headers;
              if (r0) { block = 45; continue; }
              r0 = {};
            case 45:
              handler = -1;
              r9 = Reflect.apply(r4, r9, [r0]);
              r0 = r9;
              r4 = H.begin(r0);
            case 56:
              handler = -1;
              r9 = r0;
              step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
              r9 = r4;
              if (r9 === r3) { block = 179; continue; }
              handler = 172;
              r12 = r10;
              r9 = H.begin(r12);
              r10 = r12;
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r10 = r9;
              r10 = r10 === r3;
              r11 = void 0;
              if (r10) { block = 98; continue; }
              r11 = r13;
            case 98:
              handler = 172;
              r8 = r11;
              r11 = void 0;
              if (r10) { block = 131; continue; }
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r12 = r9;
              r12 = r12 === r3;
              r11 = void 0;
              r10 = r12;
              if (r12) { block = 131; continue; }
              r11 = r13;
              r10 = r12;
            case 131:
              handler = 172;
              r7 = r11;
              if (r10) { block = 140; continue; }
              H.close(r9, false);
            case 140:
              handler = 172;
              r10 = r8;
              r9 = r10.toLowerCase;
              r10 = Reflect.apply(r9, r10, []);
              r11 = H.globalValue("String");
              r9 = r7;
              r9 = Reflect.apply(r11, r3, [r9]);
              r6[r10] = r9;
              block = 56; continue;
            case 172:
              handler = -1;
              r0 = caught;
              H.close(r4, true);
              throw r0;
            case 179:
              handler = -1;
              r4 = r2.status;
              r0 = 200;
              r4 = r4 >= r0;
              if (!r4) { block = 209; continue; }
              r5 = r2.status;
              r0 = 300;
              r4 = r5 < r0;
            case 209:
              handler = -1;
              r0 = {ok: null, status: null, headers: null, json: null, clone: null};
              r0.ok = r4;
              r2 = r2.status;
              r0.status = r2;
              r2 = {get: null};
              r4 = make21329(r1);
              r2.get = r4;
              r0.headers = r2;
              r2 = make21330(r1);
              r2 = Reflect.apply(r2, r3, []);
              r0.json = r2;
              r2 = make21331(r1);
              r0.clone = r2;
              r1[2] = r0;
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

  // F8286 · requestsInFlight
  function make8286(env) {
    return H.capture(function requestsInFlight() {
      return env[9];
    }, env);
  }

  // F8287 · countWhileInFlight
  function make8287(env) {
    return H.capture(function countWhileInFlight(arg1) {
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

  // F8288 · _countWhileInFlight
  function make8288(env) {
    return H.capture(function _countWhileInFlight() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21332(r4);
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

  // F8289 · headersToRecord
  function make8289(env) {
    return H.capture(function headersToRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = H.scope(env);
              r1 = arg1;
              r5 = void 0;
              r6 = void 0;
              r9 = void 0;
              r8 = void 0;
              r0 = {};
              r2[0] = r0;
              if (r1) { block = 25; continue; }
              return r0;
            case 25:
              handler = -1;
              r4 = globalThis;
              r7 = H.globalValue("Array");
              r3 = r7.isArray;
              r3 = Reflect.apply(r3, r7, [r1]);
              if (r3) { block = 76; continue; }
              r3 = r1.forEach;
              if (!(typeof r3 === "function")) { block = 76; continue; }
              r3 = r1.forEach;
              r2 = make21333(r2);
              r2 = Reflect.apply(r3, r1, [r2]);
              return r0;
            case 76:
              handler = -1;
              r3 = H.globalValue("Array");
              r2 = r3.isArray;
              r2 = Reflect.apply(r2, r3, [r1]);
              if (r2) { block = 186; continue; }
              r3 = H.globalValue("Object");
              r2 = r3.keys;
              r2 = Reflect.apply(r2, r3, [r1]);
              r7 = r2;
              r3 = H.begin(r7);
              r2 = null;
            case 119:
              handler = -1;
              r10 = r7;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r11 = r3;
              if (r11 === r5) { block = 184; continue; }
              handler = 177;
              r9 = r10;
              r10 = r1[r10];
              r8 = r10;
              if (r10 === r5) { block = 175; continue; }
              r10 = r8;
              if (r10 === r2) { block = 175; continue; }
              r11 = r9;
              r12 = H.globalValue("String");
              r10 = r8;
              r10 = Reflect.apply(r12, r5, [r10]);
              r0[r11] = r10;
            case 175:
              handler = 177;
              block = 119; continue;
            case 177:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 184:
              handler = -1;
              return r0;
            case 186:
              handler = -1;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 2;
            case 195:
              handler = -1;
              r7 = r3;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r5) { block = 273; continue; }
              handler = 266;
              r6 = r7;
              if (!r7) { block = 264; continue; }
              r7 = r6;
              r7 = r7.length;
              if (!(r7 >= r1)) { block = 264; continue; }
              r9 = H.globalValue("String");
              r7 = r6;
              r8 = r7[0];
              r8 = Reflect.apply(r9, r5, [r8]);
              r9 = H.globalValue("String");
              r7 = r7[1];
              r7 = Reflect.apply(r9, r5, [r7]);
              r0[r8] = r7;
            case 264:
              handler = 266;
              block = 195; continue;
            case 266:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 273:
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

  // F8290 · expectsBinaryBytes
  function make8290(env) {
    return H.capture(function expectsBinaryBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r3 = r1.accept;
      if (!(r3)) {
        r3 = "";
      }
      r2 = r3.toLowerCase;
      r4 = Reflect.apply(r2, r3, []);
      r3 = r4.includes;
      r2 = "*";
      r2 = Reflect.apply(r3, r4, [r2]);
      if (!(r2)) {
        r3 = r4.includes;
        r2 = "application/octet-stream";
        r2 = Reflect.apply(r3, r4, [r2]);
        if (!(r2)) {
          r2 = r1.range;
          if (!(r2)) {
            r2 = r1["accept-encoding"];
            if (!(r2)) {
              r2 = "";
            }
            r1 = r2.toLowerCase;
            r2 = Reflect.apply(r1, r2, []);
            r1 = "identity";
            if (!(r2 === r1)) {
              r0 = false;
              return r0;
            }
            r0 = true;
            return r0;
          }
          r0 = true;
          return r0;
        }
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F8291 · nativeRequestDescriptor
  function make8291(env) {
    return H.capture(function nativeRequestDescriptor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r1 = null;
            r8 = null;
            if (typeof r7 === "string") { block = 18; continue; }
            r8 = r7;
          case 18:
            if (typeof r7 === "string") { block = 62; continue; }
            r3 = globalThis;
            r4 = H.globalValue("String");
            r2 = r8 == r1;
            r0 = void 0;
            r3 = void 0;
            if (r2) { block = 50; continue; }
            r3 = r8.url;
          case 50:
            if (r3) { block = 57; continue; }
            r3 = "";
          case 57:
            r7 = Reflect.apply(r4, r0, [r3]);
          case 62:
            if (r7) { block = 67; continue; }
            return r1;
          case 67:
            r11 = arg2;
            r3 = globalThis;
            r5 = H.globalValue("String");
            r2 = r11 == r1;
            r0 = void 0;
            r4 = void 0;
            if (r2) { block = 94; continue; }
            r4 = r11.method;
          case 94:
            if (r4) { block = 114; continue; }
            r2 = r8 == r1;
            r6 = void 0;
            if (r2) { block = 111; continue; }
            r6 = r8.method;
          case 111:
            r4 = r6;
          case 114:
            if (r4) { block = 123; continue; }
            r4 = "GET";
          case 123:
            r5 = Reflect.apply(r5, r0, [r4]);
            r4 = r5.toUpperCase;
            r6 = Reflect.apply(r4, r5, []);
            r2 = r11 == r1;
            r4 = void 0;
            if (r2) { block = 152; continue; }
            r4 = r11.body;
          case 152:
            if (r4 === r0) { block = 174; continue; }
            r2 = r11 == r1;
            r4 = void 0;
            if (r2) { block = 170; continue; }
            r4 = r11.body;
          case 170:
            if (!(r4 === r1)) { block = 195; continue; }
          case 174:
            r4 = null;
            if (!r8) { block = 213; continue; }
            r5 = r8.body;
            r2 = r5 != r1;
            r4 = null;
            if (!r2) { block = 213; continue; }
            return r1;
          case 195:
            r5 = r11.body;
            if (!(typeof r5 === "string")) { block = 300; continue; }
            r4 = r11.body;
          case 213:
            r5 = env;
            r10 = r5[13];
            r5 = void 0;
            if (!r8) { block = 230; continue; }
            r5 = r8.headers;
          case 230:
            r5 = Reflect.apply(r10, r0, [r5]);
            r9 = H.globalValue("Object");
            r8 = r9.assign;
            r2 = r11 == r1;
            r3 = void 0;
            if (r2) { block = 261; continue; }
            r3 = r11.headers;
          case 261:
            r3 = Reflect.apply(r10, r0, [r3]);
            r3 = Reflect.apply(r8, r9, [r5, r3]);
            r3 = {url: null, method: null, headers: null, body: null};
            r3.url = r7;
            r3.method = r6;
            r3.headers = r5;
            r3.body = r4;
            return r3;
          case 300:
            return r1;
        }
      }
    }, env);
  }

  // F8292 · tryNativeRequest
  function make8292(env) {
    return H.capture(function tryNativeRequest(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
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

  // F8293 · _tryNativeRequest
  function make8293(env) {
    return H.capture(function _tryNativeRequest() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21334(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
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

  // F8294 · buildResponse
  function make8294(env) {
    return H.capture(function buildResponse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              handler = 211;
              r2 = arg1;
              r3 = r2.bodyText;
              r7 = null;
              if (!r3) { block = 44; continue; }
              r3 = r2.bodyText;
              r5 = r3.length;
              r3 = 0;
              r3 = r5 > r3;
              r7 = null;
              if (!r3) { block = 44; continue; }
              r7 = r2.bodyText;
            case 44:
              handler = 211;
              r3 = globalThis;
              r6 = H.globalValue("Response");
              r4 = {status: null, headers: null};
              r5 = r2.status;
              r4.status = r5;
              r5 = r2.headers;
              r4.headers = r5;
              r5 = void 0;
              r12 = r5;
              r11 = r7;
              r10 = r4;
              r4 = Reflect.construct(r6, [r11, r10]);
              r0 = H.isObject(r4) ? r4 : r5;
              r4 = r2.finalUrl;
              if (!(typeof r4 === "string")) { block = 152; continue; }
              r8 = H.globalValue("Object");
              r7 = r8.defineProperty;
              r6 = r0;
              r5 = {value: null};
              r4 = r2.finalUrl;
              r5.value = r4;
              r4 = "url";
              r4 = Reflect.apply(r7, r8, [r6, r4, r5]);
            case 152:
              handler = 211;
              r5 = H.globalValue("Object");
              r4 = r5.defineProperty;
              r3 = r0;
              r6 = r2.redirected;
              r1 = void 0;
              if (!(typeof r6 === "boolean")) { block = 188; continue; }
              r1 = r2.redirected;
            case 188:
              handler = 211;
              r2 = {value: null};
              r2.value = r1;
              r1 = "redirected";
              r1 = Reflect.apply(r4, r5, [r3, r1, r2]);
              handler = -1;
              return r0;
            case 211:
              handler = -1;
              r0 = caught;
              r0 = null;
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

  // F8295 · textualResponse
  function make8295(env) {
    return H.capture(function textualResponse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r3 = r1["content-type"];
      if (!(r3)) {
        r0 = true;
        return r0;
      }
      r2 = r3.split;
      r1 = ";";
      r1 = Reflect.apply(r2, r3, [r1]);
      r2 = r1[0];
      r1 = r2.trim;
      r2 = Reflect.apply(r1, r2, []);
      r1 = r2.toLowerCase;
      r4 = Reflect.apply(r1, r2, []);
      if (!(r4)) {
        r0 = true;
        return r0;
      }
      r2 = r4.startsWith;
      r1 = "text/";
      r1 = Reflect.apply(r2, r4, [r1]);
      if (!(r1)) {
        r2 = "application/json";
        r1 = r4 === r2;
      }
      if (!(r1)) {
        r2 = "application/xml";
        r1 = r4 === r2;
      }
      if (!(r1)) {
        r2 = "application/javascript";
        r1 = r4 === r2;
      }
      if (!(r1)) {
        r2 = "application/x-www-form-urlencoded";
        r1 = r4 === r2;
      }
      if (!(r1)) {
        r2 = "application/problem+json";
        r1 = r4 === r2;
      }
      if (!(r1)) {
        r3 = r4.endsWith;
        r2 = "+json";
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      if (!(r1)) {
        r3 = r4.endsWith;
        r2 = "+xml";
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F8296 · requestAborted
  function make8296(env) {
    return H.capture(function requestAborted() {
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["Request aborted"]);
      const value2 = H.isObject(value) ? value : void 0;
      value2.name = "AbortError";
      return value2;
    }, env);
  }

  // F8297 · requestWithTimeout
  function make8297(env) {
    return H.capture(function requestWithTimeout(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[21];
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

  // F8298 · _requestWithTimeout
  function make8298(env) {
    return H.capture(function _requestWithTimeout() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21335(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[21] = r2;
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

  // F8299 · unwrapResult
  function make8299(env) {
    return H.capture(function unwrapResult(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            if (!r4) { block = 2132; continue; }
            r5 = r4.ok;
            r1 = true;
            if (r5 === r1) { block = 2132; continue; }
            r7 = r4.error;
            r2 = null;
            r13 = null;
            if (!(typeof r7 === "object")) { block = 49; continue; }
            r13 = null;
            if (r7 === r13) { block = 49; continue; }
            r13 = r7;
          case 49:
            r11 = "";
            r6 = r11;
            if (!(typeof r7 === "string")) { block = 73; continue; }
            r5 = r7.trim;
            r6 = Reflect.apply(r5, r7, []);
          case 73:
            r7 = r4.code;
            r5 = r11;
            if (!(typeof r7 === "string")) { block = 94; continue; }
            r5 = r4.code;
          case 94:
            r8 = r13;
            if (!r8) { block = 105; continue; }
            r8 = r13.code;
          case 105:
            if (r8) { block = 111; continue; }
            r8 = r5;
          case 111:
            r14 = arg2;
            if (r8) { block = 158; continue; }
            r5 = "http-error";
            if (!(typeof r14 === "number")) { block = 155; continue; }
            r7 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r9 = r7.concat;
            r7 = "http-";
            r5 = Reflect.apply(r9, r7, [r14]);
          case 155:
            r8 = r5;
          case 158:
            r10 = env;
            r5 = r10[23];
            r5 = r5[r8];
            r7 = r10[24];
            r9 = r7[r8];
            r1 = void 0;
            r7 = void 0;
            if (!r13) { block = 190; continue; }
            r7 = r13.details;
          case 190:
            if (r6) { block = 235; continue; }
            r3 = r13 == r2;
            r15 = void 0;
            if (r3) { block = 207; continue; }
            r15 = r13.message;
          case 207:
            r12 = r11;
            if (!(typeof r15 === "string")) { block = 232; continue; }
            r15 = r13.message;
            r13 = r15.trim;
            r12 = Reflect.apply(r13, r15, []);
          case 232:
            r6 = r12;
          case 235:
            if (r5) { block = 1933; continue; }
            if (r9) { block = 1766; continue; }
            r0 = 500;
            r3 = r14 === r0;
            if (!r3) { block = 290; continue; }
            r13 = new RegExp("^(?:internal (?:server )?error|500(?: internal server error)?)$", "i");
            r12 = r13.test;
            r12 = Reflect.apply(r12, r13, [r6]);
            if (r12) { block = 1599; continue; }
          case 290:
            r13 = r10[25];
            r12 = r13.test;
            r12 = Reflect.apply(r12, r13, [r6]);
            if (r12) { block = 1432; continue; }
            if (r6) { block = 845; continue; }
            if (r3) { block = 678; continue; }
            if (typeof r14 === "number") { block = 497; continue; }
            r18 = r10[3];
            r12 = void 0;
            if (typeof r18 === "function") { block = 356; continue; }
            r20 = "Trying to call a non-function";
            r12 = H.invalid(r20);
          case 356:
            r13 = {key: "err.net.failed"};
            if (typeof r13 === "string") { block = 415; continue; }
            r12 = r10[26];
            r17 = H.proto(r12);
            r20 = r13.key;
            r19 = r13.params;
            r15 = void 0;
            r21 = r15;
            r12 = Reflect.construct(r17, [r20, r19], r18);
            r12 = H.isObject(r12) ? r12 : r15;
            r15 = H.EMPTY;
            if (r15 !== H.EMPTY) H.invalid('Repeated super call');
            block = 460; continue;
          case 415:
            r15 = r10[26];
            r17 = H.proto(r15);
            r16 = {message: null};
            r16.message = r13;
            r15 = void 0;
            r20 = "err.raw";
            r21 = r15;
            r19 = r16;
            r13 = Reflect.construct(r17, [r20, r19], r18);
            r12 = H.isObject(r13) ? r13 : r15;
            r15 = H.EMPTY;
            if (r15 !== H.EMPTY) H.invalid('Repeated super call');
          case 460:
            r13 = "ApiError";
            r12.name = r13;
            r12.code = r8;
            if (r7 === r1) { block = 486; continue; }
            r12.details = r7;
          case 486:
            if (!r6) { block = 495; continue; }
            r12.rawMessage = r6;
          case 495:
            throw r12;
          case 497:
            r13 = {key: "err.net.httpFailed", params: null};
            r12 = {status: null};
            r12.status = r14;
            r13.params = r12;
            r17 = r10[3];
            r12 = void 0;
            if (typeof r17 === "function") { block = 547; continue; }
            r20 = "Trying to call a non-function";
            r12 = H.invalid(r20);
          case 547:
            if (typeof r13 === "string") { block = 596; continue; }
            r12 = r10[26];
            r16 = H.proto(r12);
            r20 = r13.key;
            r19 = r13.params;
            r14 = void 0;
            r21 = r14;
            r12 = Reflect.construct(r16, [r20, r19], r17);
            r12 = H.isObject(r12) ? r12 : r14;
            r14 = H.EMPTY;
            if (r14 !== H.EMPTY) H.invalid('Repeated super call');
            block = 641; continue;
          case 596:
            r14 = r10[26];
            r16 = H.proto(r14);
            r15 = {message: null};
            r15.message = r13;
            r14 = void 0;
            r20 = "err.raw";
            r21 = r14;
            r19 = r15;
            r13 = Reflect.construct(r16, [r20, r19], r17);
            r12 = H.isObject(r13) ? r13 : r14;
            r14 = H.EMPTY;
            if (r14 !== H.EMPTY) H.invalid('Repeated super call');
          case 641:
            r13 = "ApiError";
            r12.name = r13;
            r12.code = r8;
            if (r7 === r1) { block = 667; continue; }
            r12.details = r7;
          case 667:
            if (!r6) { block = 676; continue; }
            r12.rawMessage = r6;
          case 676:
            throw r12;
          case 678:
            r17 = r10[3];
            r12 = void 0;
            if (typeof r17 === "function") { block = 704; continue; }
            r20 = "Trying to call a non-function";
            r12 = H.invalid(r20);
          case 704:
            r13 = {key: "err.net.internalUnknown"};
            if (typeof r13 === "string") { block = 763; continue; }
            r12 = r10[26];
            r16 = H.proto(r12);
            r20 = r13.key;
            r19 = r13.params;
            r14 = void 0;
            r21 = r14;
            r12 = Reflect.construct(r16, [r20, r19], r17);
            r12 = H.isObject(r12) ? r12 : r14;
            r14 = H.EMPTY;
            if (r14 !== H.EMPTY) H.invalid('Repeated super call');
            block = 808; continue;
          case 763:
            r14 = r10[26];
            r16 = H.proto(r14);
            r15 = {message: null};
            r15.message = r13;
            r14 = void 0;
            r20 = "err.raw";
            r21 = r14;
            r19 = r15;
            r13 = Reflect.construct(r16, [r20, r19], r17);
            r12 = H.isObject(r13) ? r13 : r14;
            r14 = H.EMPTY;
            if (r14 !== H.EMPTY) H.invalid('Repeated super call');
          case 808:
            r13 = "ApiError";
            r12.name = r13;
            r12.code = r8;
            if (r7 === r1) { block = 834; continue; }
            r12.details = r7;
          case 834:
            if (!r6) { block = 843; continue; }
            r12.rawMessage = r6;
          case 843:
            throw r12;
          case 845:
            r13 = r10[0];
            r12 = r10[1];
            r12 = r12[2];
            r12 = Reflect.apply(r13, r1, [r12]);
            r12 = r12.looksChinese;
            r12 = Reflect.apply(r12, r1, [r6]);
            if (r12) { block = 1275; continue; }
            r12 = H.scope(null);
            r12[0] = r6;
            r14 = r10[22];
            r13 = r14.find;
            r12 = make21336(r12);
            r13 = Reflect.apply(r13, r14, [r12]);
            r2 = r13 == r2;
            r12 = void 0;
            if (r2) { block = 921; continue; }
            r12 = r13[1];
          case 921:
            if (r12) { block = 1108; continue; }
            r14 = {key: "err.host.failedDetail", params: null};
            r13 = {reason: null};
            r13.reason = r6;
            r14.params = r13;
            r18 = r10[3];
            r13 = void 0;
            if (typeof r18 === "function") { block = 977; continue; }
            r20 = "Trying to call a non-function";
            r13 = H.invalid(r20);
          case 977:
            if (typeof r14 === "string") { block = 1026; continue; }
            r13 = r10[26];
            r17 = H.proto(r13);
            r20 = r14.key;
            r19 = r14.params;
            r15 = void 0;
            r21 = r15;
            r13 = Reflect.construct(r17, [r20, r19], r18);
            r13 = H.isObject(r13) ? r13 : r15;
            r15 = H.EMPTY;
            if (r15 !== H.EMPTY) H.invalid('Repeated super call');
            block = 1071; continue;
          case 1026:
            r15 = r10[26];
            r17 = H.proto(r15);
            r16 = {message: null};
            r16.message = r14;
            r15 = void 0;
            r20 = "err.raw";
            r21 = r15;
            r19 = r16;
            r14 = Reflect.construct(r17, [r20, r19], r18);
            r13 = H.isObject(r14) ? r14 : r15;
            r15 = H.EMPTY;
            if (r15 !== H.EMPTY) H.invalid('Repeated super call');
          case 1071:
            r14 = "ApiError";
            r13.name = r14;
            r13.code = r8;
            if (r7 === r1) { block = 1097; continue; }
            r13.details = r7;
          case 1097:
            if (!r6) { block = 1106; continue; }
            r13.rawMessage = r6;
          case 1106:
            throw r13;
          case 1108:
            r13 = {key: null};
            r13.key = r12;
            r17 = r10[3];
            r12 = void 0;
            if (typeof r17 === "function") { block = 1144; continue; }
            r20 = "Trying to call a non-function";
            r12 = H.invalid(r20);
          case 1144:
            if (typeof r13 === "string") { block = 1193; continue; }
            r12 = r10[26];
            r16 = H.proto(r12);
            r20 = r13.key;
            r19 = r13.params;
            r14 = void 0;
            r21 = r14;
            r12 = Reflect.construct(r16, [r20, r19], r17);
            r12 = H.isObject(r12) ? r12 : r14;
            r14 = H.EMPTY;
            if (r14 !== H.EMPTY) H.invalid('Repeated super call');
            block = 1238; continue;
          case 1193:
            r14 = r10[26];
            r16 = H.proto(r14);
            r15 = {message: null};
            r15.message = r13;
            r14 = void 0;
            r20 = "err.raw";
            r21 = r14;
            r19 = r15;
            r13 = Reflect.construct(r16, [r20, r19], r17);
            r12 = H.isObject(r13) ? r13 : r14;
            r14 = H.EMPTY;
            if (r14 !== H.EMPTY) H.invalid('Repeated super call');
          case 1238:
            r13 = "ApiError";
            r12.name = r13;
            r12.code = r8;
            if (r7 === r1) { block = 1264; continue; }
            r12.details = r7;
          case 1264:
            if (!r6) { block = 1273; continue; }
            r12.rawMessage = r6;
          case 1273:
            throw r12;
          case 1275:
            r17 = r10[3];
            r12 = void 0;
            if (typeof r17 === "function") { block = 1301; continue; }
            r20 = "Trying to call a non-function";
            r12 = H.invalid(r20);
          case 1301:
            if (typeof r6 === "string") { block = 1350; continue; }
            r12 = r10[26];
            r15 = H.proto(r12);
            r20 = r6.key;
            r19 = r6.params;
            r13 = void 0;
            r21 = r13;
            r12 = Reflect.construct(r15, [r20, r19], r17);
            r12 = H.isObject(r12) ? r12 : r13;
            r13 = H.EMPTY;
            if (r13 !== H.EMPTY) H.invalid('Repeated super call');
            block = 1395; continue;
          case 1350:
            r13 = r10[26];
            r16 = H.proto(r13);
            r15 = {message: null};
            r15.message = r6;
            r14 = void 0;
            r20 = "err.raw";
            r21 = r14;
            r19 = r15;
            r13 = Reflect.construct(r16, [r20, r19], r17);
            r12 = H.isObject(r13) ? r13 : r14;
            r14 = H.EMPTY;
            if (r14 !== H.EMPTY) H.invalid('Repeated super call');
          case 1395:
            r13 = "ApiError";
            r12.name = r13;
            r12.code = r8;
            if (r7 === r1) { block = 1421; continue; }
            r12.details = r7;
          case 1421:
            if (!r6) { block = 1430; continue; }
            r12.rawMessage = r6;
          case 1430:
            throw r12;
          case 1432:
            r17 = r10[3];
            r12 = void 0;
            if (typeof r17 === "function") { block = 1458; continue; }
            r20 = "Trying to call a non-function";
            r12 = H.invalid(r20);
          case 1458:
            r13 = {key: "err.host.injectMissing"};
            if (typeof r13 === "string") { block = 1517; continue; }
            r12 = r10[26];
            r16 = H.proto(r12);
            r20 = r13.key;
            r19 = r13.params;
            r14 = void 0;
            r21 = r14;
            r12 = Reflect.construct(r16, [r20, r19], r17);
            r12 = H.isObject(r12) ? r12 : r14;
            r14 = H.EMPTY;
            if (r14 !== H.EMPTY) H.invalid('Repeated super call');
            block = 1562; continue;
          case 1517:
            r14 = r10[26];
            r16 = H.proto(r14);
            r15 = {message: null};
            r15.message = r13;
            r14 = void 0;
            r20 = "err.raw";
            r21 = r14;
            r19 = r15;
            r13 = Reflect.construct(r16, [r20, r19], r17);
            r12 = H.isObject(r13) ? r13 : r14;
            r14 = H.EMPTY;
            if (r14 !== H.EMPTY) H.invalid('Repeated super call');
          case 1562:
            r13 = "ApiError";
            r12.name = r13;
            r12.code = r8;
            if (r7 === r1) { block = 1588; continue; }
            r12.details = r7;
          case 1588:
            if (!r6) { block = 1597; continue; }
            r12.rawMessage = r6;
          case 1597:
            throw r12;
          case 1599:
            r17 = r10[3];
            r12 = void 0;
            if (typeof r17 === "function") { block = 1625; continue; }
            r20 = "Trying to call a non-function";
            r12 = H.invalid(r20);
          case 1625:
            r13 = {key: "err.net.internalUnknown"};
            if (typeof r13 === "string") { block = 1684; continue; }
            r12 = r10[26];
            r16 = H.proto(r12);
            r20 = r13.key;
            r19 = r13.params;
            r14 = void 0;
            r21 = r14;
            r12 = Reflect.construct(r16, [r20, r19], r17);
            r12 = H.isObject(r12) ? r12 : r14;
            r14 = H.EMPTY;
            if (r14 !== H.EMPTY) H.invalid('Repeated super call');
            block = 1729; continue;
          case 1684:
            r14 = r10[26];
            r16 = H.proto(r14);
            r15 = {message: null};
            r15.message = r13;
            r14 = void 0;
            r20 = "err.raw";
            r21 = r14;
            r19 = r15;
            r13 = Reflect.construct(r16, [r20, r19], r17);
            r12 = H.isObject(r13) ? r13 : r14;
            r14 = H.EMPTY;
            if (r14 !== H.EMPTY) H.invalid('Repeated super call');
          case 1729:
            r13 = "ApiError";
            r12.name = r13;
            r12.code = r8;
            if (r7 === r1) { block = 1755; continue; }
            r12.details = r7;
          case 1755:
            if (!r6) { block = 1764; continue; }
            r12.rawMessage = r6;
          case 1764:
            throw r12;
          case 1766:
            r12 = {key: null};
            r12.key = r9;
            r16 = r10[3];
            r9 = void 0;
            if (typeof r16 === "function") { block = 1802; continue; }
            r20 = "Trying to call a non-function";
            r9 = H.invalid(r20);
          case 1802:
            if (typeof r12 === "string") { block = 1851; continue; }
            r9 = r10[26];
            r15 = H.proto(r9);
            r20 = r12.key;
            r19 = r12.params;
            r13 = void 0;
            r21 = r13;
            r9 = Reflect.construct(r15, [r20, r19], r16);
            r9 = H.isObject(r9) ? r9 : r13;
            r13 = H.EMPTY;
            if (r13 !== H.EMPTY) H.invalid('Repeated super call');
            block = 1896; continue;
          case 1851:
            r13 = r10[26];
            r15 = H.proto(r13);
            r14 = {message: null};
            r14.message = r12;
            r13 = void 0;
            r20 = "err.raw";
            r21 = r13;
            r19 = r14;
            r12 = Reflect.construct(r15, [r20, r19], r16);
            r9 = H.isObject(r12) ? r12 : r13;
            r13 = H.EMPTY;
            if (r13 !== H.EMPTY) H.invalid('Repeated super call');
          case 1896:
            r12 = "ApiError";
            r9.name = r12;
            r9.code = r8;
            if (r7 === r1) { block = 1922; continue; }
            r9.details = r7;
          case 1922:
            if (!r6) { block = 1931; continue; }
            r9.rawMessage = r6;
          case 1931:
            throw r9;
          case 1933:
            r9 = r4.min;
            if (!(typeof r9 === "string")) { block = 1951; continue; }
            r11 = r4.min;
          case 1951:
            r9 = {key: null, params: null};
            r9.key = r5;
            r5 = {min: null};
            r5.min = r11;
            r9.params = r5;
            r13 = r10[3];
            r5 = void 0;
            if (typeof r13 === "function") { block = 2001; continue; }
            r20 = "Trying to call a non-function";
            r5 = H.invalid(r20);
          case 2001:
            if (typeof r9 === "string") { block = 2050; continue; }
            r5 = r10[26];
            r14 = H.proto(r5);
            r20 = r9.key;
            r19 = r9.params;
            r11 = void 0;
            r21 = r11;
            r5 = Reflect.construct(r14, [r20, r19], r13);
            r5 = H.isObject(r5) ? r5 : r11;
            r11 = H.EMPTY;
            if (r11 !== H.EMPTY) H.invalid('Repeated super call');
            block = 2095; continue;
          case 2050:
            r10 = r10[26];
            r12 = H.proto(r10);
            r11 = {message: null};
            r11.message = r9;
            r10 = void 0;
            r20 = "err.raw";
            r21 = r10;
            r19 = r11;
            r9 = Reflect.construct(r12, [r20, r19], r13);
            r5 = H.isObject(r9) ? r9 : r10;
            r10 = H.EMPTY;
            if (r10 !== H.EMPTY) H.invalid('Repeated super call');
          case 2095:
            r9 = "ApiError";
            r5.name = r9;
            r5.code = r8;
            if (r7 === r1) { block = 2121; continue; }
            r5.details = r7;
          case 2121:
            if (!r6) { block = 2130; continue; }
            r5.rawMessage = r6;
          case 2130:
            throw r5;
          case 2132:
            return r4;
        }
      }
    }, env);
  }

  // F8300 · ApiError
  function make8300(env) {
    return H.capture(function ApiError(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r2 = arg2;
      if (!(typeof r2 === "string")) {
        r7 = new.target;
        r1 = r3[26];
        r6 = H.proto(r1);
        r9 = r2.key;
        r8 = r2.params;
        r4 = void 0;
        r10 = r4;
        r1 = Reflect.construct(r6, [r9, r8], r7);
        r1 = H.isObject(r1) ? r1 : r4;
        r4 = H.EMPTY;
        if (r4 !== H.EMPTY) H.invalid('Repeated super call');
      } else {
        r6 = new.target;
        r3 = r3[26];
        r5 = H.proto(r3);
        r4 = {message: null};
        r4.message = r2;
        r3 = void 0;
        r9 = "err.raw";
        r10 = r3;
        r8 = r4;
        r2 = Reflect.construct(r5, [r9, r8], r6);
        r1 = H.isObject(r2) ? r2 : r3;
        r3 = H.EMPTY;
        if (r3 !== H.EMPTY) H.invalid('Repeated super call');
      }
      r3 = arg1;
      r2 = arg3;
      r4 = "ApiError";
      r1.name = r4;
      r1.code = r3;
      r0 = void 0;
      if (!(r2 === r0)) {
        r1.details = r2;
      }
      return r1;
    }, env);
  }

  // F21327
  function make21327(env) {
    return H.capture(function fn21327(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make31148(scope));
    }, env);
  }

  // F21328
  function make21328(env) {
    return H.capture(function fn21328(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make31149(scope));
    }, env);
  }

  // F21329 · get
  function make21329(env) {
    return H.capture(function get(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[1];
      r1 = globalThis;
      r3 = H.globalValue("String");
      r0 = void 0;
      r1 = arg1;
      r3 = Reflect.apply(r3, r0, [r1]);
      r1 = r3.toLowerCase;
      r1 = Reflect.apply(r1, r3, []);
      r1 = r2[r1];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F21330
  function make21330(env) {
    return H.capture(function fn21330() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make31150(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make31151(scope);
    }, env);
  }

  // F21331 · clone
  function make21331(env) {
    return H.capture(function clone() {
      return env[2];
    }, env);
  }

  // F21332
  function make21332(env) {
    return H.capture(function fn21332(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[5] = 0;
      scope[4] = 0;
      return H.generator(make31152(scope));
    }, env);
  }

  // F21333
  function make21333(env) {
    return H.capture(function fn21333(arg1, arg2) {
      const value = env[0];
      const global_String = H.globalValue("String");
      const value2 = global_String(arg1);
      value[arg2] = value2;
      return void 0;
    }, env);
  }

  // F21334
  function make21334(env) {
    return H.capture(function fn21334(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make31153(scope));
    }, env);
  }

  // F21335
  function make21335(env) {
    return H.capture(function fn21335(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make31154(scope));
    }, env);
  }

  // F21336
  function make21336(env) {
    return H.capture(function fn21336(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      r2 = arg1;
      r1 = H.begin(r2);
      step = H.next(r1); if (step) { r2 = step.value; } else { r1 = r2 = void 0; };
      r4 = r1;
      r3 = void 0;
      r0 = r4 === r3;
      if (!(r0)) {
        r3 = r2;
      }
      if (!(r0)) {
        H.close(r1, false);
      }
      r1 = env;
      r2 = r3.test;
      r1 = r1[0];
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F31148 · ?anon_0_
  function make31148(env) {
    return H.capture(function fn31148(arg1) {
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
              if (r0 === r4) { block = 660; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r17 = 0;
              r5 = 1;
              r16 = void 0;
              r15 = env.p;
              r14 = globalThis;
              r13 = 500;
              r12 = ";";
              r11 = "text/plain";
              r10 = "";
              r9 = "content-type";
              r8 = null;
              if (r6 === r7) { block = 626; continue; }
            case 79:
              handler = 598;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r17 === r6) { block = 398; continue; }
              if (r5 === r6) { block = 307; continue; }
              r6 = r1[1];
              r1[3] = r17;
              r6 = r6[0];
              r18 = r6.headers;
              r6 = r18 == r8;
              r19 = void 0;
              if (r6) { block = 149; continue; }
              r6 = r18.get;
              r20 = r6 == r8;
              r19 = void 0;
              if (r20) { block = 149; continue; }
              r19 = Reflect.apply(r6, r18, [r9]);
            case 149:
              handler = 598;
              if (r19) { block = 155; continue; }
              r19 = r10;
            case 155:
              handler = 598;
              r6 = r1[1];
              r18 = r19.split;
              r18 = Reflect.apply(r18, r19, [r12]);
              r19 = r18[0];
              r18 = r19.trim;
              r19 = Reflect.apply(r18, r19, []);
              r18 = r19.toLowerCase;
              r18 = Reflect.apply(r18, r19, []);
              r6[2] = r18;
              r6 = r6[2];
              if (!(r6 === r11)) { block = 223; continue; }
              r6 = r1[1];
              r18 = r6[1];
              r6 = r18.trim;
              r6 = Reflect.apply(r6, r18, []);
              if (r6) { block = 227; continue; }
            case 223:
              handler = 598;
              r6 = {};
              block = 268; continue;
            case 227:
              handler = 598;
              r19 = r1[1];
              r18 = {error: null};
              r20 = r19[1];
              r19 = r20.trim;
              r20 = Reflect.apply(r19, r20, []);
              r19 = r20.slice;
              r19 = Reflect.apply(r19, r20, [r17, r13]);
              r18.error = r19;
              r6 = r18;
            case 268:
              handler = 598;
              r18 = {ok: false};
              r22 = r18;
              r21 = r6;
              r6 = H.spread(r22, r21);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r18;
              return r6;
            case 307:
              handler = 598;
              if (r3 === r5) { block = 389; continue; }
              if (r3 === r4) { block = 370; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r1[3] = r5;
              r19 = H.globalValue("JSON");
              r18 = r19.parse;
              r6 = r6[1];
              r18 = Reflect.apply(r18, r19, [r6]);
              r1[3] = r17;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r18;
              return r6;
            case 370:
              handler = 598;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 389:
              handler = 598;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 398:
              handler = 598;
              if (r3 === r5) { block = 589; continue; }
              if (r3 === r4) { block = 570; continue; }
              r6 = H.scope(null);
              r1[1] = r6;
              r19 = r1[0];
              r6[0] = r19;
              r6[1] = r16;
              r6[2] = r16;
              r18 = r15[5];
              r6 = r18.has;
              r6 = Reflect.apply(r6, r18, [r19]);
              if (r6) { block = 541; continue; }
              r6 = r19.ok;
              if (r6) { block = 512; continue; }
              r6 = r19.text;
              if (!(typeof r6 === "function")) { block = 512; continue; }
              r6 = r19.text;
              r20 = Reflect.apply(r6, r19, []);
              r1[2] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 512:
              handler = 598;
              r6 = r19.json;
              r20 = Reflect.apply(r6, r19, []);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 541:
              handler = 598;
              r6 = r18.get;
              r18 = Reflect.apply(r6, r18, [r19]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r18;
              return r6;
            case 570:
              handler = 598;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 589:
              handler = 598;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 598:
              handler = -1;
              r6 = caught;
              r18 = r1[3];
              if (r17 === r18) { block = 617; continue; }
              r1[2] = r4;
              block = 79; continue;
            case 617:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 626:
              handler = -1;
              if (r3 === r5) { block = 658; continue; }
              if (r3 === r4) { block = 646; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 646:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 658:
              handler = -1;
              throw r0;
            case 660:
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

  // F31149 · ?anon_0_
  function make31149(env) {
    return H.capture(function fn31149(arg1, arg2, arg3) {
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 756; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = globalThis;
              r10 = void 0;
              r9 = null;
              r8 = env.p;
              if (r13 === r7) { block = 722; continue; }
            case 53:
              handler = 674;
              r2 = r4;
              r1[8] = r4;
              r13 = r1[7];
              if (r12 === r13) { block = 245; continue; }
              if (r5 === r13) { block = 205; continue; }
              if (r4 === r13) { block = 155; continue; }
              if (r3 === r5) { block = 146; continue; }
              r14 = r0;
              if (!(r3 === r4)) { block = 481; continue; }
              r1[6] = r12;
              r13 = r1[3];
              r15 = r13[3];
              if (r15 === r10) { block = 127; continue; }
              r15 = H.globalValue("clearTimeout");
              r13 = r13[3];
              r13 = Reflect.apply(r15, r10, [r13]);
            case 127:
              handler = 674;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 146:
              handler = 674;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 155:
              handler = 674;
              r1[6] = r12;
              r13 = r1[3];
              r15 = r13[3];
              if (r15 === r10) { block = 186; continue; }
              r15 = H.globalValue("clearTimeout");
              r13 = r13[3];
              r13 = Reflect.apply(r15, r10, [r13]);
            case 186:
              handler = 674;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: false, done: true};
              return r13;
            case 205:
              handler = 674;
              r15 = r1[3];
              r13 = r1[5];
              r6 = r13;
              r1[6] = r12;
              r16 = r15[3];
              if (r16 === r10) { block = 243; continue; }
              r16 = H.globalValue("clearTimeout");
              r15 = r15[3];
              r15 = Reflect.apply(r16, r10, [r15]);
            case 243:
              handler = 674;
              throw r13;
            case 245:
              handler = 674;
              if (r3 === r5) { block = 665; continue; }
              if (r3 === r4) { block = 646; continue; }
              r1[4] = r8;
              r18 = H.scope(r8);
              r1[3] = r18;
              r16 = r1[0];
              r18[0] = r16;
              r15 = r1[1];
              r18[1] = r15;
              r13 = r1[2];
              r18[2] = r13;
              r18[3] = r10;
              r18[4] = r10;
              r18[5] = r10;
              r13 = r16.ok;
              if (!r13) { block = 631; continue; }
              r17 = r8[0];
              r13 = r8[1];
              r13 = r13[5];
              r13 = Reflect.apply(r17, r10, [r13]);
              r13 = r13.isBinaryResponsePath;
              r13 = Reflect.apply(r13, r10, [r15]);
              if (r13) { block = 631; continue; }
              r1[6] = r4;
              r15 = r8[5];
              r13 = r15.has;
              r13 = Reflect.apply(r13, r15, [r16]);
              if (r13) { block = 467; continue; }
              r17 = H.globalValue("Promise");
              r15 = r17.race;
              r13 = r8[6];
              r19 = Reflect.apply(r13, r10, [r16]);
              r13 = [];
              r13[0] = r19;
              r20 = H.globalValue("Promise");
              r19 = void 0;
              r22 = make36243(r18);
              r23 = r19;
              r18 = Reflect.construct(r20, [r22]);
              r18 = H.isObject(r18) ? r18 : r19;
              r13[1] = r18;
              r15 = Reflect.apply(r15, r17, [r13]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r15;
              return r13;
            case 467:
              handler = 674;
              r15 = r8[5];
              r13 = r15.get;
              r14 = Reflect.apply(r13, r15, [r16]);
            case 481:
              handler = 674;
              r13 = r1[3];
              r13[4] = r14;
              r14 = r13[4];
              r14 = r14 !== r9;
              if (!r14) { block = 509; continue; }
              r15 = r13[4];
              r14 = typeof r15 === "object";
            case 509:
              handler = 674;
              if (!r14) { block = 535; continue; }
              r16 = H.globalValue("Array");
              r15 = r16.isArray;
              r13 = r13[4];
              r13 = Reflect.apply(r15, r16, [r13]);
              r14 = !r13;
            case 535:
              handler = 674;
              r13 = r1[3];
              r13[5] = r14;
              r14 = r13[5];
              if (!r14) { block = 577; continue; }
              r14 = r1[4];
              r16 = r14[5];
              r15 = r16.set;
              r14 = r13[0];
              r13 = r13[4];
              r13 = Reflect.apply(r15, r16, [r14, r13]);
            case 577:
              handler = 674;
              r13 = r1[3];
              r14 = r13[5];
              r1[6] = r12;
              r15 = r13[3];
              if (r15 === r10) { block = 612; continue; }
              r15 = H.globalValue("clearTimeout");
              r13 = r13[3];
              r13 = Reflect.apply(r15, r10, [r13]);
            case 612:
              handler = 674;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 631:
              handler = 674;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: true, done: true};
              return r13;
            case 646:
              handler = 674;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 665:
              handler = 674;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 674:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[5] = r13;
              r13 = r1[6];
              if (r12 === r13) { block = 713; continue; }
              if (r5 === r13) { block = 704; continue; }
              r1[7] = r4;
              block = 53; continue;
            case 704:
              handler = -1;
              r1[7] = r5;
              block = 53; continue;
            case 713:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 722:
              handler = -1;
              if (r3 === r5) { block = 754; continue; }
              if (r3 === r4) { block = 742; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 742:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 754:
              handler = -1;
              throw r0;
            case 756:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F31150
  function make31150(env) {
    return H.capture(function fn31150() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make36244(scope));
    }, env);
  }

  // F31151 · json
  function make31151(env) {
    return H.capture(function json() {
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

  // F31152 · ?anon_0_
  function make31152(env) {
    return H.capture(function fn31152(arg1) {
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
              if (r0 === r4) { block = 355; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r11 === r7) { block = 321; continue; }
            case 49:
              handler = 286;
              r2 = r4;
              r1[5] = r4;
              r11 = r1[2];
              if (r10 === r11) { block = 195; continue; }
              if (r5 === r11) { block = 166; continue; }
              if (r3 === r5) { block = 157; continue; }
              if (r3 === r4) { block = 118; continue; }
              r1[4] = r10;
              r12 = r1[1];
              r11 = r12[9];
              r11 = r11 - r5;
              r12[9] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 118:
              handler = 286;
              r1[4] = r10;
              r12 = r1[1];
              r11 = r12[9];
              r11 = r11 - r5;
              r12[9] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 157:
              handler = 286;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 166:
              handler = 286;
              r13 = r1[1];
              r11 = r1[3];
              r6 = r11;
              r1[4] = r10;
              r12 = r13[9];
              r12 = r12 - r5;
              r13[9] = r12;
              throw r11;
            case 195:
              handler = 286;
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 258; continue; }
              r1[1] = r9;
              r11 = r1[0];
              r12 = r9[9];
              r12 = r12 + r5;
              r9[9] = r12;
              r1[4] = r5;
              r12 = Reflect.apply(r11, r8, []);
              r1[2] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 258:
              handler = 286;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 277:
              handler = 286;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 286:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[3] = r11;
              r11 = r1[4];
              if (r10 === r11) { block = 312; continue; }
              r1[2] = r5;
              block = 49; continue;
            case 312:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 321:
              handler = -1;
              if (r3 === r5) { block = 353; continue; }
              if (r3 === r4) { block = 341; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 341:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 353:
              handler = -1;
              throw r0;
            case 355:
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

  // F31153 · ?anon_0_
  function make31153(env) {
    return H.capture(function fn31153(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1741; continue; }
              r0 = arg2;
              r3 = arg1;
              r22 = r2;
              r7 = 3;
              r5 = 1;
              r21 = 0;
              r20 = void 0;
              r19 = globalThis;
              r18 = "abort";
              r17 = null;
              r16 = 36;
              r15 = "-";
              r14 = "nn-";
              r13 = false;
              r12 = "follow";
              r11 = env.p;
              r10 = "err.net.connectFailed";
              r9 = "GET";
              r8 = "timeout";
              if (r22 === r7) { block = 1707; continue; }
            case 90:
              handler = 1659;
              r2 = r4;
              r1[9] = r4;
              r22 = r1[8];
              if (r21 === r22) { block = 993; continue; }
              if (r5 === r22) { block = 917; continue; }
              if (r4 === r22) { block = 615; continue; }
              if (r3 === r5) { block = 606; continue; }
              if (r3 === r4) { block = 520; continue; }
              r22 = r1[4];
              r22[3] = r0;
              r23 = r22[6];
              r24 = r23 == r17;
              r22 = void 0;
              if (r24) { block = 163; continue; }
              r22 = r23.aborted;
            case 163:
              handler = 1659;
              if (r22) { block = 506; continue; }
              r22 = r1[4];
              r23 = r22[5];
              if (r23) { block = 496; continue; }
              r1[7] = r21;
              r24 = r22[6];
              if (r24 == r17) { block = 215; continue; }
              r22 = r1[4];
              r23 = r24.removeEventListener;
              r22 = r22[7];
              r22 = Reflect.apply(r23, r24, [r18, r22]);
            case 215:
              handler = 1659;
              r22 = r1[4];
              r23 = r22[4];
              if (r23 === r17) { block = 246; continue; }
              r24 = H.globalValue("clearTimeout");
              r23 = r22[4];
              r23 = Reflect.apply(r24, r20, [r23]);
              r22[4] = r17;
            case 246:
              handler = 1659;
              r22 = r1[4];
              r23 = r22[3];
              if (r23) { block = 272; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              return r23;
            case 272:
              handler = 1659;
              r23 = r1[5];
              r23 = r23[19];
              r22 = r22[3];
              r22 = r22.headers;
              r23 = Reflect.apply(r23, r20, [r22]);
              r22 = r1[4];
              if (r23) { block = 371; continue; }
              r23 = r22[0];
              if (r23 === r9) { block = 356; continue; }
              r23 = r1[5];
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[2];
              r23 = Reflect.apply(r24, r20, [r23]);
              r23 = r23.LocalizedError;
              r24 = void 0;
              r34 = r24;
              r33 = r10;
              r23 = Reflect.construct(r23, [r33]);
              r23 = H.isObject(r23) ? r23 : r24;
              throw r23;
            case 356:
              handler = 1659;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              return r23;
            case 371:
              handler = 1659;
              r23 = r1[5];
              r24 = r23[18];
              r23 = r22[3];
              r23 = Reflect.apply(r24, r20, [r23]);
              r22[8] = r23;
              r23 = r22[8];
              r22 = r1[4];
              if (r23) { block = 473; continue; }
              r23 = r22[0];
              if (r23 === r9) { block = 458; continue; }
              r23 = r1[5];
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[2];
              r23 = Reflect.apply(r24, r20, [r23]);
              r23 = r23.LocalizedError;
              r24 = void 0;
              r34 = r24;
              r33 = r10;
              r23 = Reflect.construct(r23, [r33]);
              r23 = H.isObject(r23) ? r23 : r24;
              throw r23;
            case 458:
              handler = 1659;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              return r23;
            case 473:
              handler = 1659;
              r23 = r22[8];
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 496:
              handler = 1659;
              r22 = r1[5];
              r22 = r22[11];
              throw r22;
            case 506:
              handler = 1659;
              r22 = r1[5];
              r22 = r22[20];
              r22 = Reflect.apply(r22, r20, []);
              throw r22;
            case 520:
              handler = 1659;
              r1[7] = r21;
              r22 = r1[4];
              r24 = r22[6];
              if (r24 == r17) { block = 556; continue; }
              r22 = r1[4];
              r23 = r24.removeEventListener;
              r22 = r22[7];
              r22 = Reflect.apply(r23, r24, [r18, r22]);
            case 556:
              handler = 1659;
              r22 = r1[4];
              r23 = r22[4];
              if (r23 === r17) { block = 587; continue; }
              r24 = H.globalValue("clearTimeout");
              r23 = r22[4];
              r23 = Reflect.apply(r24, r20, [r23]);
              r22[4] = r17;
            case 587:
              handler = 1659;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 606:
              handler = 1659;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 615:
              handler = 1659;
              r22 = r1[4];
              r23 = r1[6];
              r6 = r23;
              r1[7] = r5;
              r22[9] = r23;
              r23 = r22[6];
              r24 = r23 == r17;
              r22 = void 0;
              if (r24) { block = 653; continue; }
              r22 = r23.aborted;
            case 653:
              handler = 1659;
              if (r22) { block = 903; continue; }
              r22 = r1[4];
              r23 = r22[9];
              if (r23 === r8) { block = 874; continue; }
              r23 = r1[5];
              r25 = r22[9];
              r24 = r23[11];
              if (r25 === r24) { block = 874; continue; }
              r24 = r22[5];
              if (r24) { block = 874; continue; }
              r24 = r22[0];
              if (r24 === r9) { block = 745; continue; }
              r24 = r22[9];
              r25 = r23[0];
              r23 = r23[1];
              r23 = r23[6];
              r23 = Reflect.apply(r25, r20, [r23]);
              r23 = r23.NativeNotDelivered;
              r23 = r24 instanceof r23;
              if (r23) { block = 827; continue; }
            case 745:
              handler = 1659;
              r1[7] = r21;
              r23 = r1[4];
              r25 = r23[6];
              if (r25 == r17) { block = 781; continue; }
              r23 = r1[4];
              r24 = r25.removeEventListener;
              r23 = r23[7];
              r23 = Reflect.apply(r24, r25, [r18, r23]);
            case 781:
              handler = 1659;
              r23 = r1[4];
              r24 = r23[4];
              if (r24 === r17) { block = 812; continue; }
              r25 = H.globalValue("clearTimeout");
              r24 = r23[4];
              r24 = Reflect.apply(r25, r20, [r24]);
              r23[4] = r17;
            case 812:
              handler = 1659;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              return r23;
            case 827:
              handler = 1659;
              r23 = r1[5];
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[2];
              r23 = Reflect.apply(r24, r20, [r23]);
              r23 = r23.LocalizedError;
              r24 = void 0;
              r34 = r24;
              r33 = r10;
              r23 = Reflect.construct(r23, [r33]);
              r23 = H.isObject(r23) ? r23 : r24;
              throw r23;
            case 874:
              handler = 1659;
              r23 = r1[5];
              r24 = r23[4];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22.url;
              r22 = Reflect.apply(r24, r20, [r23, r22]);
              throw r22;
            case 903:
              handler = 1659;
              r22 = r1[5];
              r22 = r22[20];
              r22 = Reflect.apply(r22, r20, []);
              throw r22;
            case 917:
              handler = 1659;
              r23 = r1[4];
              r22 = r1[6];
              r6 = r22;
              r1[7] = r21;
              r25 = r23[6];
              if (r25 == r17) { block = 960; continue; }
              r23 = r1[4];
              r24 = r25.removeEventListener;
              r23 = r23[7];
              r23 = Reflect.apply(r24, r25, [r18, r23]);
            case 960:
              handler = 1659;
              r23 = r1[4];
              r24 = r23[4];
              if (r24 === r17) { block = 991; continue; }
              r25 = H.globalValue("clearTimeout");
              r24 = r23[4];
              r24 = Reflect.apply(r25, r20, [r24]);
              r23[4] = r17;
            case 991:
              handler = 1659;
              throw r22;
            case 993:
              handler = 1659;
              if (r3 === r5) { block = 1650; continue; }
              if (r3 === r4) { block = 1631; continue; }
              r1[5] = r11;
              r23 = H.scope(r11);
              r1[4] = r23;
              r25 = r1[0];
              r27 = r1[1];
              r22 = r1[2];
              r23[0] = r22;
              r24 = r1[3];
              r23[1] = r20;
              r23[2] = r20;
              r23[3] = r20;
              r23[4] = r20;
              r23[5] = r20;
              r23[6] = r20;
              r23[7] = r20;
              r23[8] = r20;
              r26 = r11[0];
              r22 = r11[1];
              r22 = r22[6];
              r22 = Reflect.apply(r26, r20, [r22]);
              r22 = r22.canNativeNet;
              r22 = Reflect.apply(r22, r20, []);
              if (r22) { block = 1119; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              return r22;
            case 1119:
              handler = 1659;
              r26 = r27 == r17;
              r22 = void 0;
              if (r26) { block = 1134; continue; }
              r22 = r27.redirect;
            case 1134:
              handler = 1659;
              if (!r22) { block = 1150; continue; }
              r22 = r27.redirect;
              if (!(r22 === r12)) { block = 1616; continue; }
            case 1150:
              handler = 1659;
              r26 = r11[0];
              r22 = r11[1];
              r22 = r22[5];
              r22 = Reflect.apply(r26, r20, [r22]);
              r26 = r22.isBinaryResponsePath;
              r22 = r25;
              if (typeof r22 === "string") { block = 1189; continue; }
              r22 = r25.url;
            case 1189:
              handler = 1659;
              r22 = Reflect.apply(r26, r20, [r22]);
              if (r22) { block = 1601; continue; }
              r22 = r11[15];
              r25 = Reflect.apply(r22, r20, [r25, r27]);
              r23[1] = r25;
              if (r25) { block = 1232; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              return r22;
            case 1232:
              handler = 1659;
              r26 = r11[14];
              r22 = r25.headers;
              r22 = Reflect.apply(r26, r20, [r22]);
              if (r22) { block = 1586; continue; }
              r26 = H.globalValue("Date");
              r22 = r26.now;
              r26 = Reflect.apply(r22, r26, []);
              r22 = r26.toString;
              r28 = Reflect.apply(r22, r26, [r16]);
              r22 = r11[10];
              r26 = r22 + r5;
              r11[10] = r26;
              r22 = r26.toString;
              r26 = Reflect.apply(r22, r26, [r16]);
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r26 = Reflect.apply(r22, r14, [r28, r15, r26]);
              r23[2] = r26;
              r23[4] = r17;
              r23[5] = r13;
              r22 = r27 == r17;
              r30 = void 0;
              if (r22) { block = 1343; continue; }
              r30 = r27.signal;
            case 1343:
              handler = 1659;
              r23[6] = r30;
              r29 = make36245(r23);
              r23[7] = r29;
              r28 = r30 == r17;
              r22 = void 0;
              if (r28) { block = 1371; continue; }
              r22 = r30.aborted;
            case 1371:
              handler = 1659;
              if (r22) { block = 1576; continue; }
              r1[7] = r4;
              if (r30 == r17) { block = 1408; continue; }
              r28 = r30.addEventListener;
              r22 = {once: true};
              r22 = Reflect.apply(r28, r30, [r18, r29, r22]);
            case 1408:
              handler = 1659;
              r28 = H.globalValue("setTimeout");
              r22 = make36246(r23);
              r22 = Reflect.apply(r28, r20, [r22, r24]);
              r23[4] = r22;
              r23 = r11[0];
              r22 = r11[1];
              r22 = r22[6];
              r22 = Reflect.apply(r23, r20, [r22]);
              r23 = r22.nativeRequest;
              r22 = {id: null, method: null, url: null, headers: null, body: null, priority: null, timeoutMs: null};
              r22.id = r26;
              r26 = r25.method;
              r22.method = r26;
              r26 = r25.url;
              r22.url = r26;
              r26 = r25.headers;
              r22.headers = r26;
              r26 = r25.body;
              r22.body = r26;
              r28 = r11[0];
              r26 = r11[1];
              r26 = r26[5];
              r26 = Reflect.apply(r28, r20, [r26]);
              r26 = r26.requestPriorityOf;
              r25 = r25.url;
              r25 = Reflect.apply(r26, r20, [r25, r27]);
              r22.priority = r25;
              r22.timeoutMs = r24;
              r23 = Reflect.apply(r23, r20, [r22]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1576:
              handler = 1659;
              r22 = r11[20];
              r22 = Reflect.apply(r22, r20, []);
              throw r22;
            case 1586:
              handler = 1659;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              return r22;
            case 1601:
              handler = 1659;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              return r22;
            case 1616:
              handler = 1659;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              return r22;
            case 1631:
              handler = 1659;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1650:
              handler = 1659;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1659:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[6] = r22;
              r22 = r1[7];
              if (r21 === r22) { block = 1698; continue; }
              if (r5 === r22) { block = 1689; continue; }
              r1[8] = r4;
              block = 90; continue;
            case 1689:
              handler = -1;
              r1[8] = r5;
              block = 90; continue;
            case 1698:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1707:
              handler = -1;
              if (r3 === r5) { block = 1739; continue; }
              if (r3 === r4) { block = 1727; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1727:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1739:
              handler = -1;
              throw r0;
            case 1741:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r33 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r33);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31154 · ?anon_0_
  function make31154(env) {
    return H.capture(function fn31154(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2301; continue; }
              r0 = arg2;
              r3 = arg1;
              r27 = r2;
              r7 = 3;
              r5 = 1;
              r26 = 4;
              r25 = 6;
              r24 = 0;
              r23 = void 0;
              r22 = globalThis;
              r21 = null;
              r20 = "GET";
              r19 = env.p;
              r18 = 5;
              r17 = "abort";
              r16 = "err.net.connectFailed";
              r15 = "AbortError";
              r14 = "name";
              r13 = 7;
              r12 = "+json";
              r11 = "application/json";
              r10 = ";";
              r9 = "";
              r8 = "content-type";
              if (r27 === r7) { block = 2267; continue; }
            case 113:
              handler = 2193;
              r2 = r4;
              r1[11] = r4;
              r27 = r1[10];
              if (r24 === r27) { block = 1819; continue; }
              if (r5 === r27) { block = 1790; continue; }
              if (r4 === r27) { block = 1365; continue; }
              if (r7 === r27) { block = 1301; continue; }
              if (r26 === r27) { block = 1042; continue; }
              if (r18 === r27) { block = 390; continue; }
              if (r25 === r27) { block = 314; continue; }
              if (r3 === r5) { block = 305; continue; }
              if (r3 === r4) { block = 211; continue; }
              r29 = r1[3];
              r28 = r1[4];
              r27 = r1[5];
              r27 = Reflect.apply(r28, r27, [r29, r0]);
              r1[8] = r7;
              block = 752; continue;
            case 211:
              handler = 2193;
              r1[8] = r5;
              r27 = r1[6];
              r29 = r27[4];
              if (r29 == r21) { block = 247; continue; }
              r27 = r1[6];
              r28 = r29.removeEventListener;
              r27 = r27[10];
              r27 = Reflect.apply(r28, r29, [r17, r27]);
            case 247:
              handler = 2193;
              r27 = r1[6];
              r28 = H.globalValue("clearTimeout");
              r27 = r27[11];
              r27 = Reflect.apply(r28, r23, [r27]);
              r1[8] = r24;
              r28 = r1[7];
              r27 = r28[9];
              r27 = r27 - r5;
              r28[9] = r27;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 305:
              handler = 2193;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 314:
              handler = 2193;
              r27 = r1[6];
              r28 = r1[9];
              r6 = r28;
              r1[8] = r7;
              r27[15] = r28;
              r28 = r27[4];
              r29 = r28 == r21;
              r27 = void 0;
              if (r29) { block = 352; continue; }
              r27 = r28.aborted;
            case 352:
              handler = 2193;
              if (r27) { block = 380; continue; }
              r27 = r1[6];
              r27 = r27[9];
              r27 = r27.signal;
              r27 = r27.aborted;
              if (!r27) { block = 752; continue; }
            case 380:
              handler = 2193;
              r27 = r1[6];
              r27 = r27[15];
              throw r27;
            case 390:
              handler = 2193;
              if (r3 === r5) { block = 1033; continue; }
              if (r3 === r4) { block = 939; continue; }
              r27 = r1[6];
              r27[12] = r0;
              r27 = r27[12];
              r28 = r27.headers;
              r27 = r28 == r21;
              r30 = void 0;
              if (r27) { block = 449; continue; }
              r27 = r28.get;
              r29 = r27 == r21;
              r30 = void 0;
              if (r29) { block = 449; continue; }
              r30 = Reflect.apply(r27, r28, [r8]);
            case 449:
              handler = 2193;
              if (r30) { block = 455; continue; }
              r30 = r9;
            case 455:
              handler = 2193;
              r27 = r1[6];
              r28 = r1[7];
              r29 = r30.split;
              r29 = Reflect.apply(r29, r30, [r10]);
              r30 = r29[0];
              r29 = r30.trim;
              r30 = Reflect.apply(r29, r30, []);
              r29 = r30.toLowerCase;
              r29 = Reflect.apply(r29, r30, []);
              r27[13] = r29;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[5];
              r28 = Reflect.apply(r29, r23, [r28]);
              r28 = r28.isBinaryResponsePath;
              r27 = r27[3];
              r27 = Reflect.apply(r28, r23, [r27]);
              if (r27) { block = 752; continue; }
              r27 = r1[6];
              r29 = r1[7];
              r28 = r29[14];
              r29 = r29[13];
              r30 = r27[1];
              r31 = r30 == r21;
              r27 = void 0;
              if (r31) { block = 571; continue; }
              r27 = r30.headers;
            case 571:
              handler = 2193;
              r27 = Reflect.apply(r29, r23, [r27]);
              r27 = Reflect.apply(r28, r23, [r27]);
              if (r27) { block = 752; continue; }
              r28 = r1[6];
              r27 = r1[7];
              r29 = r28[3];
              r28 = r29.includes;
              r30 = r27[0];
              r27 = r27[1];
              r27 = r27[3];
              r27 = Reflect.apply(r30, r23, [r27]);
              r27 = r27.API_BASE;
              r27 = Reflect.apply(r28, r29, [r27]);
              if (r27) { block = 664; continue; }
              r27 = r1[6];
              r28 = r27[13];
              if (r28 === r11) { block = 664; continue; }
              r28 = r27[13];
              r27 = r28.endsWith;
              r27 = Reflect.apply(r27, r28, [r12]);
              if (!r27) { block = 752; continue; }
            case 664:
              handler = 2193;
              r27 = r1[6];
              r28 = r1[7];
              r1[8] = r26;
              r28 = r28[5];
              r1[5] = r28;
              r28 = r28.set;
              r1[4] = r28;
              r28 = r27[12];
              r1[3] = r28;
              r28 = r27[12];
              r27 = r28.clone;
              r28 = Reflect.apply(r27, r28, []);
              r27 = r28.json;
              r28 = Reflect.apply(r27, r28, []);
              r1[10] = r13;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 752:
              handler = 2193;
              r27 = r1[6];
              r28 = r27[4];
              r29 = r28 == r21;
              r27 = void 0;
              if (r29) { block = 775; continue; }
              r27 = r28.aborted;
            case 775:
              handler = 2193;
              if (r27) { block = 925; continue; }
              r27 = r1[6];
              r27 = r27[9];
              r27 = r27.signal;
              r28 = r27.aborted;
              r27 = r1[6];
              if (r28) { block = 901; continue; }
              r29 = r27[12];
              r1[8] = r5;
              r31 = r27[4];
              if (r31 == r21) { block = 843; continue; }
              r28 = r1[6];
              r30 = r31.removeEventListener;
              r28 = r28[10];
              r28 = Reflect.apply(r30, r31, [r17, r28]);
            case 843:
              handler = 2193;
              r28 = r1[6];
              r30 = H.globalValue("clearTimeout");
              r28 = r28[11];
              r28 = Reflect.apply(r30, r23, [r28]);
              r1[8] = r24;
              r30 = r1[7];
              r28 = r30[9];
              r28 = r28 - r5;
              r30[9] = r28;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r29;
              return r28;
            case 901:
              handler = 2193;
              r28 = r1[7];
              r29 = r28[4];
              r28 = r27[2];
              r27 = r27[3];
              r27 = Reflect.apply(r29, r23, [r28, r27]);
              throw r27;
            case 925:
              handler = 2193;
              r27 = r1[7];
              r27 = r27[20];
              r27 = Reflect.apply(r27, r23, []);
              throw r27;
            case 939:
              handler = 2193;
              r1[8] = r5;
              r27 = r1[6];
              r29 = r27[4];
              if (r29 == r21) { block = 975; continue; }
              r27 = r1[6];
              r28 = r29.removeEventListener;
              r27 = r27[10];
              r27 = Reflect.apply(r28, r29, [r17, r27]);
            case 975:
              handler = 2193;
              r27 = r1[6];
              r28 = H.globalValue("clearTimeout");
              r27 = r27[11];
              r27 = Reflect.apply(r28, r23, [r27]);
              r1[8] = r24;
              r28 = r1[7];
              r27 = r28[9];
              r27 = r27 - r5;
              r28[9] = r27;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 1033:
              handler = 2193;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1042:
              handler = 2193;
              r27 = r1[6];
              r28 = r1[9];
              r6 = r28;
              r1[8] = r4;
              r27[16] = r28;
              r28 = r27[4];
              r29 = r28 == r21;
              r27 = void 0;
              if (r29) { block = 1080; continue; }
              r27 = r28.aborted;
            case 1080:
              handler = 2193;
              if (r27) { block = 1287; continue; }
              r27 = r1[6];
              r27 = r27[9];
              r27 = r27.signal;
              r28 = r27.aborted;
              r27 = r1[6];
              if (r28) { block = 1263; continue; }
              r28 = r27[16];
              if (!r28) { block = 1162; continue; }
              r28 = r27[16];
              if (!(typeof r28 === "object")) { block = 1162; continue; }
              r28 = r27[16];
              r28 = r14 in r28;
              if (!r28) { block = 1162; continue; }
              r28 = r1[6];
              r28 = r28[16];
              r28 = r28.name;
              if (r28 === r15) { block = 1235; continue; }
            case 1162:
              handler = 2193;
              r28 = r1[6];
              r29 = r1[7];
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[2];
              r29 = Reflect.apply(r30, r23, [r29]);
              r29 = r29.LocalizedError;
              r30 = void 0;
              r40 = r30;
              r39 = r16;
              r29 = Reflect.construct(r29, [r39]);
              r29 = H.isObject(r29) ? r29 : r30;
              r28[14] = r29;
              r30 = r28[14];
              r29 = r28[16];
              r30.cause = r29;
              r28 = r28[14];
              throw r28;
            case 1235:
              handler = 2193;
              r28 = r1[6];
              r29 = r1[7];
              r30 = r29[4];
              r29 = r28[2];
              r28 = r28[3];
              r28 = Reflect.apply(r30, r23, [r29, r28]);
              throw r28;
            case 1263:
              handler = 2193;
              r28 = r1[7];
              r29 = r28[4];
              r28 = r27[2];
              r27 = r27[3];
              r27 = Reflect.apply(r29, r23, [r28, r27]);
              throw r27;
            case 1287:
              handler = 2193;
              r27 = r1[7];
              r27 = r27[20];
              r27 = Reflect.apply(r27, r23, []);
              throw r27;
            case 1301:
              handler = 2193;
              r28 = r1[6];
              r27 = r1[9];
              r6 = r27;
              r1[8] = r5;
              r30 = r28[4];
              if (r30 == r21) { block = 1344; continue; }
              r28 = r1[6];
              r29 = r30.removeEventListener;
              r28 = r28[10];
              r28 = Reflect.apply(r29, r30, [r17, r28]);
            case 1344:
              handler = 2193;
              r28 = r1[6];
              r29 = H.globalValue("clearTimeout");
              r28 = r28[11];
              r28 = Reflect.apply(r29, r23, [r28]);
              throw r27;
            case 1365:
              handler = 2193;
              if (r3 === r5) { block = 1781; continue; }
              if (r3 === r4) { block = 1742; continue; }
              r27 = r1[6];
              r27[7] = r0;
              r28 = r27[7];
              if (r28) { block = 1699; continue; }
              r29 = r27[4];
              r30 = r29 == r21;
              r28 = void 0;
              if (r30) { block = 1416; continue; }
              r28 = r29.aborted;
            case 1416:
              handler = 2193;
              if (r28) { block = 1685; continue; }
              r28 = r1[6];
              r30 = r28[5];
              r31 = H.globalValue("Date");
              r29 = r31.now;
              r31 = Reflect.apply(r29, r31, []);
              r29 = r28[6];
              r29 = r31 - r29;
              r29 = r30 - r29;
              r28[8] = r29;
              r28 = r28[8];
              if (r28 <= r24) { block = 1657; continue; }
              r28 = r1[6];
              r29 = H.globalValue("AbortController");
              r30 = void 0;
              r40 = r30;
              r29 = Reflect.construct(r29, []);
              r29 = H.isObject(r29) ? r29 : r30;
              r28[9] = r29;
              r29 = make36247(r28);
              r28[10] = r29;
              r31 = r28[4];
              if (r31 == r21) { block = 1549; continue; }
              r28 = r1[6];
              r30 = r31.addEventListener;
              r29 = r28[10];
              r28 = {once: true};
              r28 = Reflect.apply(r30, r31, [r17, r29, r28]);
            case 1549:
              handler = 2193;
              r29 = r1[6];
              r31 = H.globalValue("setTimeout");
              r30 = r29[8];
              r28 = make36248(r29);
              r28 = Reflect.apply(r31, r23, [r28, r30]);
              r29[11] = r28;
              r31 = r1[6];
              r1[8] = r7;
              r30 = H.globalValue("fetch");
              r29 = r31[0];
              r28 = {};
              r38 = r31[1];
              r39 = r28;
              r32 = H.spread(r39, r38);
              r31 = r31[9];
              r31 = r31.signal;
              H.own(r28, "signal", r31);
              r29 = Reflect.apply(r30, r23, [r29, r28]);
              r1[10] = r18;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 1657:
              handler = 2193;
              r28 = r1[6];
              r29 = r1[7];
              r30 = r29[4];
              r29 = r28[2];
              r28 = r28[3];
              r28 = Reflect.apply(r30, r23, [r29, r28]);
              throw r28;
            case 1685:
              handler = 2193;
              r28 = r1[7];
              r28 = r28[20];
              r28 = Reflect.apply(r28, r23, []);
              throw r28;
            case 1699:
              handler = 2193;
              r28 = r27[7];
              r1[8] = r24;
              r29 = r1[7];
              r27 = r29[9];
              r27 = r27 - r5;
              r29[9] = r27;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r28;
              return r27;
            case 1742:
              handler = 2193;
              r1[8] = r24;
              r28 = r1[7];
              r27 = r28[9];
              r27 = r27 - r5;
              r28[9] = r27;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 1781:
              handler = 2193;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1790:
              handler = 2193;
              r29 = r1[7];
              r27 = r1[9];
              r6 = r27;
              r1[8] = r24;
              r28 = r29[9];
              r28 = r28 - r5;
              r29[9] = r28;
              throw r27;
            case 1819:
              handler = 2193;
              if (r3 === r5) { block = 2184; continue; }
              if (r3 === r4) { block = 2165; continue; }
              r1[7] = r19;
              r33 = H.scope(null);
              r1[6] = r33;
              r32 = r1[0];
              r33[0] = r32;
              r31 = r1[1];
              r33[1] = r31;
              r30 = r1[2];
              r33[2] = r23;
              r33[3] = r23;
              r33[4] = r23;
              r33[5] = r23;
              r33[6] = r23;
              r33[7] = r23;
              r33[8] = r23;
              r33[9] = r23;
              r33[10] = r23;
              r33[11] = r23;
              r33[12] = r23;
              r33[13] = r23;
              r33[14] = r23;
              r28 = H.globalValue("String");
              r29 = r31 == r21;
              r27 = void 0;
              if (r29) { block = 1939; continue; }
              r27 = r31.method;
            case 1939:
              handler = 2193;
              if (r27) { block = 1945; continue; }
              r27 = r20;
            case 1945:
              handler = 2193;
              r28 = Reflect.apply(r28, r23, [r27]);
              r27 = r28.toUpperCase;
              r29 = Reflect.apply(r27, r28, []);
              r33[2] = r29;
              r28 = r32;
              if (typeof r28 === "string") { block = 1980; continue; }
              r28 = r32.url;
            case 1980:
              handler = 2193;
              r33[3] = r28;
              r27 = r31 == r21;
              r34 = void 0;
              if (r27) { block = 1998; continue; }
              r34 = r31.signal;
            case 1998:
              handler = 2193;
              r33[4] = r34;
              r35 = r34 == r21;
              r27 = void 0;
              if (r35) { block = 2017; continue; }
              r27 = r34.aborted;
            case 2017:
              handler = 2193;
              if (r27) { block = 2155; continue; }
              r33[5] = r30;
              r35 = r34 == r21;
              r27 = void 0;
              if (r35) { block = 2042; continue; }
              r27 = r34.aborted;
            case 2042:
              handler = 2193;
              if (r27) { block = 2145; continue; }
              if (r30 <= r24) { block = 2133; continue; }
              r27 = r19[9];
              r27 = r27 + r5;
              r19[9] = r27;
              r34 = H.globalValue("Date");
              r27 = r34.now;
              r27 = Reflect.apply(r27, r34, []);
              r33[6] = r27;
              r1[8] = r5;
              r27 = r19[16];
              r40 = void 0;
              r39 = r32;
              r38 = r31;
              r37 = r29;
              r36 = r30;
              r30 = Reflect.apply(r27, r40, [r39, r38, r37, r36]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r30;
              return r27;
            case 2133:
              handler = 2193;
              r27 = r19[4];
              r27 = Reflect.apply(r27, r23, [r29, r28]);
              throw r27;
            case 2145:
              handler = 2193;
              r27 = r19[20];
              r27 = Reflect.apply(r27, r23, []);
              throw r27;
            case 2155:
              handler = 2193;
              r27 = r19[20];
              r27 = Reflect.apply(r27, r23, []);
              throw r27;
            case 2165:
              handler = 2193;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 2184:
              handler = 2193;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 2193:
              handler = -1;
              r27 = caught;
              r6 = r27;
              r1[9] = r27;
              r27 = r1[8];
              if (r24 === r27) { block = 2258; continue; }
              if (r5 === r27) { block = 2249; continue; }
              if (r4 === r27) { block = 2240; continue; }
              if (r7 === r27) { block = 2231; continue; }
              r1[10] = r25;
              block = 113; continue;
            case 2231:
              handler = -1;
              r1[10] = r26;
              block = 113; continue;
            case 2240:
              handler = -1;
              r1[10] = r7;
              block = 113; continue;
            case 2249:
              handler = -1;
              r1[10] = r5;
              block = 113; continue;
            case 2258:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 2267:
              handler = -1;
              if (r3 === r5) { block = 2299; continue; }
              if (r3 === r4) { block = 2287; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2287:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2299:
              handler = -1;
              throw r0;
            case 2301:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r39 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r39);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36243
  function make36243(env) {
    return H.capture(function fn36243(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const global_setTimeout = H.globalValue("setTimeout");
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value = env[2];
      const value2 = Reflect.apply(get_max, global_Math, [1, value]);
      const value3 = make38180(scope);
      const value4 = global_setTimeout(value3, value2);
      env[3] = value4;
      return void 0;
    }, env);
  }

  // F36244 · ?anon_0_
  function make36244(env) {
    return H.capture(function fn36244() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 183; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 146; continue; }
              handler = 135;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 126; continue; }
              if (r3 === r4) { block = 107; continue; }
              r5 = globalThis;
              r8 = H.globalValue("JSON");
              r7 = r8.parse;
              r5 = env.p;
              r5 = r5.p;
              r5 = r5[0];
              r5 = r5.body;
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 107:
              handler = 135;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 126:
              handler = 135;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 135:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 146:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 181; continue; }
              if (r3 === r4) { block = 169; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 169:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 181:
              handler = -1;
              throw r0;
            case 183:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36245 · abort
  function make36245(env) {
    return H.capture(function abort() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_cancelNativeRequest = value4.cancelNativeRequest;
      const value5 = env[2];
      return get_cancelNativeRequest(value5);
    }, env);
  }

  // F36246
  function make36246(env) {
    return H.capture(function fn36246() {
      env[5] = true;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_cancelNativeRequest = value4.cancelNativeRequest;
      const value5 = env[2];
      get_cancelNativeRequest(value5);
      return void 0;
    }, env);
  }

  // F36247 · abort
  function make36247(env) {
    return H.capture(function abort() {
      const value = env[9];
      const get_abort = value.abort;
      return Reflect.apply(get_abort, value, []);
    }, env);
  }

  // F36248
  function make36248(env) {
    return H.capture(function fn36248() {
      const value = env[9];
      const get_abort = value.abort;
      return Reflect.apply(get_abort, value, []);
    }, env);
  }

  // F38180
  function make38180(env) {
    return H.capture(function fn38180() {
      const value = env[0];
      const value2 = env.p.p;
      const value3 = value2[4];
      const get_p = env.p;
      const value4 = get_p[1];
      const value5 = value3("GET", value4);
      return value(value5);
    }, env);
  }

  return make1121(void 0);
};
