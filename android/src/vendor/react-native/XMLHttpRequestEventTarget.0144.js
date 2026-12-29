// Metro 144 · XMLHttpRequestEventTarget
module.exports = function(H) {
  // F145
  function make145(env) {
    return H.capture(function module144(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r10 = H.scope(env);
      r11 = metroRequire;
      r10[0] = r11;
      r8 = exports;
      r9 = dependencies;
      r10[1] = r9;
      r7 = globalThis;
      r14 = H.globalValue("Object");
      r13 = r14.defineProperty;
      r12 = "__esModule";
      r7 = {value: true};
      r7 = Reflect.apply(r13, r14, [r8, r12, r7]);
      r5 = void 0;
      r8.default = r5;
      r7 = r9[0];
      r13 = Reflect.apply(r11, r5, [r7]);
      r12 = r13.default;
      r7 = r9[1];
      r7 = Reflect.apply(r11, r5, [r7]);
      r7 = Reflect.apply(r12, r13, [r7]);
      r10[2] = r7;
      r7 = r9[0];
      r13 = Reflect.apply(r11, r5, [r7]);
      r12 = r13.default;
      r7 = r9[2];
      r7 = Reflect.apply(r11, r5, [r7]);
      r7 = Reflect.apply(r12, r13, [r7]);
      r12 = r9[0];
      r14 = Reflect.apply(r11, r5, [r12]);
      r13 = r14.default;
      r12 = r9[3];
      r12 = Reflect.apply(r11, r5, [r12]);
      r12 = Reflect.apply(r13, r14, [r12]);
      r10[3] = r12;
      r12 = r9[4];
      r12 = Reflect.apply(r11, r5, [r12]);
      r12 = r12.default;
      r12 = r12.isAvailable;
      if (r12) {
        r9 = r9[4];
        r9 = Reflect.apply(r11, r5, [r9]);
        r11 = r9.default;
        r9 = r11.addNetworkingHandler;
        r9 = Reflect.apply(r9, r11, []);
      }
      r11 = global;
      r0 = 0;
      r10[4] = r0;
      r1 = 1;
      r10[5] = r1;
      r2 = 2;
      r10[6] = r2;
      r3 = 3;
      r10[7] = r3;
      r4 = 4;
      r10[8] = r4;
      r9 = {arraybuffer: null, blob: null, document: false, json: true, text: true, "": true};
      r12 = r11.ArrayBuffer;
      r6 = typeof r12 === "function";
      r9.arraybuffer = r6;
      r11 = r11.Blob;
      r6 = typeof r11 === "function";
      r9.blob = r6;
      r10[9] = r9;
      r9 = r7.default;
      r9 = H.derived(make4168(r10), r9); r11 = r9.prototype;
      r19 = r11;
      r16 = "onload";
      r11 = make4169(r10);
      H.accessors(r19, r16, r11, r5, false);
      r11 = make4170(r10);
      H.accessors(r19, r16, r5, r11, false);
      r15 = "onloadstart";
      r11 = make4171(r10);
      H.accessors(r19, r15, r11, r5, false);
      r11 = make4172(r10);
      H.accessors(r19, r15, r5, r11, false);
      r14 = "onprogress";
      r11 = make4173(r10);
      H.accessors(r19, r14, r11, r5, false);
      r11 = make4174(r10);
      H.accessors(r19, r14, r5, r11, false);
      r13 = "ontimeout";
      r11 = make4175(r10);
      H.accessors(r19, r13, r11, r5, false);
      r11 = make4176(r10);
      H.accessors(r19, r13, r5, r11, false);
      r17 = "onerror";
      r11 = make4177(r10);
      H.accessors(r19, r17, r11, r5, false);
      r11 = make4178(r10);
      H.accessors(r19, r17, r5, r11, false);
      r18 = "onabort";
      r11 = make4179(r10);
      H.accessors(r19, r18, r11, r5, false);
      r11 = make4180(r10);
      H.accessors(r19, r18, r5, r11, false);
      r12 = "onloadend";
      r11 = make4181(r10);
      H.accessors(r19, r12, r11, r5, false);
      r11 = make4182(r10);
      H.accessors(r19, r12, r5, r11, false);
      r10[12] = r9;
      r10[10] = r9;
      r10[11] = r5;
      r7 = r7.default;
      r7 = H.derived(make4183(r10), r7); r9 = r7.prototype;
      r19 = "__setInterceptor_DO_NOT_USE";
      r11 = make4184(r10);
      H.own(r7, r19, r11, false);
      r19 = "_reset";
      r11 = make4185(r5);
      H.own(r9, r19, r11, false);
      r19 = "responseType";
      r11 = make4186(r5);
      H.accessors(r9, r19, r11, r5, false);
      r11 = make4187(r10);
      H.accessors(r9, r19, r5, r11, false);
      r19 = "responseText";
      r11 = make4188(r10);
      H.accessors(r9, r19, r11, r5, false);
      r19 = "response";
      r11 = make4189(r10);
      H.accessors(r9, r19, r11, r5, false);
      r19 = "__didCreateRequest";
      r11 = make4190(r10);
      H.own(r9, r19, r11, false);
      r19 = "__didUploadProgress";
      r11 = make4191(r10);
      H.own(r9, r19, r11, false);
      r19 = "__didReceiveResponse";
      r11 = make4192(r10);
      H.own(r9, r19, r11, false);
      r19 = "__didReceiveData";
      r11 = make4193(r10);
      H.own(r9, r19, r11, false);
      r19 = "__didReceiveIncrementalData";
      r11 = make4194(r10);
      H.own(r9, r19, r11, false);
      r19 = "__didReceiveDataProgress";
      r11 = make4195(r10);
      H.own(r9, r19, r11, false);
      r19 = "__didCompleteResponse";
      r11 = make4196(r10);
      H.own(r9, r19, r11, false);
      r19 = "_clearSubscriptions";
      r11 = make4197(r5);
      H.own(r9, r19, r11, false);
      r19 = "getAllResponseHeaders";
      r11 = make4198(r5);
      H.own(r9, r19, r11, false);
      r19 = "getResponseHeader";
      r11 = make4199(r5);
      H.own(r9, r19, r11, false);
      r19 = "setRequestHeader";
      r11 = make4200(r5);
      H.own(r9, r19, r11, false);
      r19 = "setTrackingName";
      r11 = make4201(r5);
      H.own(r9, r19, r11, false);
      r19 = "setPerformanceLogger";
      r11 = make4202(r5);
      H.own(r9, r19, r11, false);
      r19 = "open";
      r11 = make4203(r5);
      H.own(r9, r19, r11, false);
      r19 = "send";
      r11 = make4204(r10);
      H.own(r9, r19, r11, false);
      r19 = "abort";
      r11 = make4205(r10);
      H.own(r9, r19, r11, false);
      r19 = "setResponseHeaders";
      r11 = make4206(r5);
      H.own(r9, r19, r11, false);
      r19 = "setReadyState";
      r11 = make4207(r10);
      H.own(r9, r19, r11, false);
      r19 = "addEventListener";
      r11 = make4208(r10);
      H.own(r9, r19, r11, false);
      r11 = make4209(r10);
      H.accessors(r9, r18, r11, r5, false);
      r11 = make4210(r10);
      H.accessors(r9, r18, r5, r11, false);
      r11 = make4211(r10);
      H.accessors(r9, r17, r11, r5, false);
      r11 = make4212(r10);
      H.accessors(r9, r17, r5, r11, false);
      r11 = make4213(r10);
      H.accessors(r9, r16, r11, r5, false);
      r11 = make4214(r10);
      H.accessors(r9, r16, r5, r11, false);
      r11 = make4215(r10);
      H.accessors(r9, r15, r11, r5, false);
      r11 = make4216(r10);
      H.accessors(r9, r15, r5, r11, false);
      r11 = make4217(r10);
      H.accessors(r9, r14, r11, r5, false);
      r11 = make4218(r10);
      H.accessors(r9, r14, r5, r11, false);
      r11 = make4219(r10);
      H.accessors(r9, r13, r11, r5, false);
      r11 = make4220(r10);
      H.accessors(r9, r13, r5, r11, false);
      r11 = make4221(r10);
      H.accessors(r9, r12, r11, r5, false);
      r11 = make4222(r10);
      H.accessors(r9, r12, r5, r11, false);
      r12 = "onreadystatechange";
      r11 = make4223(r10);
      H.accessors(r9, r12, r11, r5, false);
      r11 = make4224(r10);
      H.accessors(r9, r12, r5, r11, false);
      r10[11] = r7;
      r10[14] = r7;
      r10[13] = r9;
      H.own(r7, "UNSENT", r0);
      H.own(r7, "OPENED", r1);
      H.own(r7, "HEADERS_RECEIVED", r2);
      H.own(r7, "LOADING", r3);
      H.own(r7, "DONE", r4);
      r6 = null;
      H.own(r7, "_interceptor", r6);
      r8.default = r7;
      return r5;
    }, env);
  }

  // F4168 · XMLHttpRequestEventTarget
  function make4168(env) {
    return H.capture(function XMLHttpRequestEventTarget() {
      "use strict";
      const value = env[12];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F4169 · get onload
  function make4169(env) {
    return H.capture(function fn4169() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "load");
    }, env);
  }

  // F4170 · set onload
  function make4170(env) {
    return H.capture(function fn4170(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "load", arg1);
      return void 0;
    }, env);
  }

  // F4171 · get onloadstart
  function make4171(env) {
    return H.capture(function fn4171() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "loadstart");
    }, env);
  }

  // F4172 · set onloadstart
  function make4172(env) {
    return H.capture(function fn4172(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "loadstart", arg1);
      return void 0;
    }, env);
  }

  // F4173 · get onprogress
  function make4173(env) {
    return H.capture(function fn4173() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "progress");
    }, env);
  }

  // F4174 · set onprogress
  function make4174(env) {
    return H.capture(function fn4174(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "progress", arg1);
      return void 0;
    }, env);
  }

  // F4175 · get ontimeout
  function make4175(env) {
    return H.capture(function fn4175() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "timeout");
    }, env);
  }

  // F4176 · set ontimeout
  function make4176(env) {
    return H.capture(function fn4176(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "timeout", arg1);
      return void 0;
    }, env);
  }

  // F4177 · get onerror
  function make4177(env) {
    return H.capture(function fn4177() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "error");
    }, env);
  }

  // F4178 · set onerror
  function make4178(env) {
    return H.capture(function fn4178(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "error", arg1);
      return void 0;
    }, env);
  }

  // F4179 · get onabort
  function make4179(env) {
    return H.capture(function fn4179() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "abort");
    }, env);
  }

  // F4180 · set onabort
  function make4180(env) {
    return H.capture(function fn4180(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "abort", arg1);
      return void 0;
    }, env);
  }

  // F4181 · get onloadend
  function make4181(env) {
    return H.capture(function fn4181() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "loadend");
    }, env);
  }

  // F4182 · set onloadend
  function make4182(env) {
    return H.capture(function fn4182(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "loadend", arg1);
      return void 0;
    }, env);
  }

  // F4183 · XMLHttpRequest
  function make4183(env) {
    return H.capture(function XMLHttpRequest() {
      "use strict";
      const get_target = new.target;
      const value = env[14];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      const value5 = env[4];
      H.own(value4, "UNSENT", value5);
      const value6 = env[5];
      H.own(value4, "OPENED", value6);
      const value7 = env[6];
      H.own(value4, "HEADERS_RECEIVED", value7);
      const value8 = env[7];
      H.own(value4, "LOADING", value8);
      const value9 = env[8];
      H.own(value4, "DONE", value9);
      H.own(value4, "readyState", value5);
      H.own(value4, "status", 0);
      H.own(value4, "timeout", 0);
      H.own(value4, "withCredentials", true);
      const value10 = env[10];
      const value11 = Reflect.construct(value10, []);
      H.own(value4, "upload", value11);
      H.own(value4, "_aborted", false);
      H.own(value4, "_hasError", false);
      H.own(value4, "_method", null);
      H.own(value4, "_perfKey", null);
      H.own(value4, "_response", "");
      H.own(value4, "_url", null);
      H.own(value4, "_timedOut", false);
      H.own(value4, "_incrementalEvents", false);
      H.own(value4, "_performanceLogger", null);
      const get__reset = value4._reset;
      Reflect.apply(get__reset, value4, []);
      return value4;
    }, env);
  }

  // F4184 · __setInterceptor_DO_NOT_USE
  function make4184(env) {
    return H.capture(function __setInterceptor_DO_NOT_USE(arg1) {
      "use strict";
      const value = env[11];
      value._interceptor = arg1;
      return void 0;
    }, env);
  }

  // F4185 · _reset
  function make4185(env) {
    return H.capture(function _reset() {
      "use strict";
      const get_UNSENT = this.UNSENT;
      this.readyState = get_UNSENT;
      this.responseHeaders = void 0;
      this.status = 0;
      delete this["responseURL"];
      this._requestId = null;
      this._cachedResponse = void 0;
      this._hasError = false;
      const value = {};
      this._headers = value;
      this._response = "";
      this._responseType = "";
      this._sent = false;
      const value2 = {};
      this._lowerCaseResponseHeaders = value2;
      const get__clearSubscriptions = this._clearSubscriptions;
      Reflect.apply(get__clearSubscriptions, this, []);
      this._timedOut = false;
      return void 0;
    }, env);
  }

  // F4186 · get responseType
  function make4186(env) {
    return H.capture(function fn4186() {
      "use strict";
      return this._responseType;
    }, env);
  }

  // F4187 · set responseType
  function make4187(env) {
    return H.capture(function fn4187(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = this;
      r2 = r3._sent;
      if (!(r2)) {
        r4 = env;
        r2 = arg1;
        r6 = r4[9];
        r5 = r6.hasOwnProperty;
        r5 = Reflect.apply(r5, r6, [r2]);
        r0 = void 0;
        if (!(r5)) {
          return r0;
        }
        r5 = r4[0];
        r4 = r4[1];
        r7 = r4[6];
        r8 = Reflect.apply(r5, r0, [r7]);
        r7 = r6[r2];
        if (!(r7)) {
          r6 = "document";
          r7 = r2 === r6;
        }
        r6 = globalThis;
        r6 = H.globalValue("HermesInternal");
        r10 = r6.concat;
        r9 = "' is unsupported in this environment.";
        r6 = "The provided value '";
        r6 = Reflect.apply(r10, r6, [r2, r9]);
        r6 = Reflect.apply(r8, r0, [r7, r6]);
        r6 = "blob";
        if (!(!(r2 === r6))) {
          r6 = r4[6];
          r6 = Reflect.apply(r5, r0, [r6]);
          r4 = r4[4];
          r4 = Reflect.apply(r5, r0, [r4]);
          r4 = r4.default;
          r5 = r4.isAvailable;
          r4 = "Native module BlobModule is required for blob support";
          r4 = Reflect.apply(r6, r0, [r5, r4]);
        }
        r3._responseType = r2;
        return r0;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r12 = "Failed to set the 'responseType' property on 'XMLHttpRequest': The response type cannot be set after the request has been sent.";
      r13 = r3;
      r2 = Reflect.construct(r4, [r12]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F4188 · get responseText
  function make4188(env) {
    return H.capture(function fn4188() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = this;
            r3 = r2._responseType;
            r1 = "";
            if (r3 === r1) { block = 31; continue; }
            r4 = r2._responseType;
            r3 = "text";
            if (!(r4 === r3)) { block = 58; continue; }
          case 31:
            r4 = env;
            r3 = r2.readyState;
            r0 = r4[7];
            if (r3 < r0) { block = 56; continue; }
            r3 = r2._response;
            return r3;
          case 56:
            return r1;
          case 58:
            r1 = globalThis;
            r3 = H.globalValue("Error");
            r5 = r2._responseType;
            r1 = H.globalValue("HermesInternal");
            r4 = r1.concat;
            r2 = "'.";
            r1 = "is set to '' or 'text', but it is '";
            r2 = Reflect.apply(r4, r1, [r5, r2]);
            r1 = "The 'responseText' property is only available if 'responseType' ";
            r7 = r1 + r2;
            r2 = void 0;
            r8 = r2;
            r1 = Reflect.construct(r3, [r7]);
            r1 = H.isObject(r1) ? r1 : r2;
            throw r1;
        }
      }
    }, env);
  }

  // F4189 · get response
  function make4189(env) {
    return H.capture(function fn4189() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = this;
              r0 = env;
              r4 = r1.responseType;
              r3 = "";
              if (r4 === r3) { block = 454; continue; }
              r2 = "text";
              if (r4 === r2) { block = 454; continue; }
              r5 = r1.readyState;
              r2 = r0[8];
              if (!(r5 === r2)) { block = 450; continue; }
              r2 = r1._cachedResponse;
              r5 = void 0;
              if (!(r2 === r5)) { block = 442; continue; }
              r2 = "document";
              if (r2 === r4) { block = 426; continue; }
              r2 = "arraybuffer";
              if (r2 === r4) { block = 378; continue; }
              r2 = "blob";
              if (r2 === r4) { block = 167; continue; }
              r2 = "json";
              if (r2 === r4) { block = 117; continue; }
              r2 = null;
              r1._cachedResponse = r2;
              block = 434; continue;
            case 117:
              handler = 152;
              r2 = globalThis;
              r6 = H.globalValue("JSON");
              r4 = r6.parse;
              r2 = r1._response;
              r2 = Reflect.apply(r4, r6, [r2]);
              r1._cachedResponse = r2;
              block = 434; continue;
            case 152:
              handler = -1;
              r2 = caught;
              r2 = null;
              r1._cachedResponse = r2;
              block = 434; continue;
            case 167:
              handler = -1;
              r2 = r1._response;
              if (!(typeof r2 === "object")) { block = 193; continue; }
              r2 = r1._response;
              if (r2) { block = 331; continue; }
            case 193:
              handler = -1;
              r2 = r1._response;
              if (r2 === r3) { block = 286; continue; }
              r4 = globalThis;
              r6 = H.globalValue("Error");
              r2 = r1._response;
              r8 = r1._response;
              r7 = r8.trim;
              r8 = Reflect.apply(r7, r8, []);
              r4 = H.globalValue("HermesInternal");
              r7 = r4.concat;
              r4 = ": ";
              r2 = typeof r2;
              r4 = Reflect.apply(r7, r3, [r2, r4, r8]);
              r2 = "Invalid response for blob - expecting object, was ";
              r11 = r2 + r4;
              r4 = void 0;
              r12 = r4;
              r2 = Reflect.construct(r6, [r11]);
              r2 = H.isObject(r2) ? r2 : r4;
              throw r2;
            case 286:
              handler = -1;
              r4 = r0[0];
              r2 = r0[1];
              r2 = r2[4];
              r2 = Reflect.apply(r4, r5, [r2]);
              r6 = r2.default;
              r4 = r6.createFromParts;
              r2 = [];
              r2 = Reflect.apply(r4, r6, [r2]);
              r1._cachedResponse = r2;
              block = 434; continue;
            case 331:
              handler = -1;
              r4 = r0[0];
              r2 = r0[1];
              r2 = r2[4];
              r2 = Reflect.apply(r4, r5, [r2]);
              r6 = r2.default;
              r4 = r6.createFromOptions;
              r2 = r1._response;
              r2 = Reflect.apply(r4, r6, [r2]);
              r1._cachedResponse = r2;
              block = 434; continue;
            case 378:
              handler = -1;
              r4 = r0[0];
              r2 = r0[1];
              r2 = r2[7];
              r5 = Reflect.apply(r4, r5, [r2]);
              r4 = r5.toByteArray;
              r2 = r1._response;
              r2 = Reflect.apply(r4, r5, [r2]);
              r2 = r2.buffer;
              r1._cachedResponse = r2;
              block = 434; continue;
            case 426:
              handler = -1;
              r2 = null;
              r1._cachedResponse = r2;
            case 434:
              handler = -1;
              r2 = r1._cachedResponse;
              return r2;
            case 442:
              handler = -1;
              r2 = r1._cachedResponse;
              return r2;
            case 450:
              handler = -1;
              r2 = null;
              return r2;
            case 454:
              handler = -1;
              r2 = r1.readyState;
              r0 = r0[7];
              r2 = r2 < r0;
              r0 = r3;
              if (r2) { block = 492; continue; }
              r2 = r1._hasError;
              r0 = r3;
              if (r2) { block = 492; continue; }
              r0 = r1._response;
            case 492:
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

  // F4190 · __didCreateRequest
  function make4190(env) {
    return H.capture(function __didCreateRequest(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = this;
      r6 = arg1;
      r1._requestId = r6;
      r2 = env;
      r2 = r2[11];
      r3 = r2._interceptor;
      r0 = null;
      if (!(r3 == r0)) {
        r5 = r2._interceptor;
        r4 = r5.requestSent;
        r3 = r1._url;
        if (!(!(r3 == r0))) {
          r3 = "";
        }
        r2 = r1._method;
        if (!(!(r2 == r0))) {
          r2 = "GET";
        }
        r8 = r1._headers;
        r12 = r5;
        r11 = r6;
        r10 = r3;
        r9 = r2;
        r1 = Reflect.apply(r4, r12, [r11, r10, r9, r8]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4191 · __didUploadProgress
  function make4191(env) {
    return H.capture(function __didUploadProgress(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = this;
      r3 = r2._requestId;
      r1 = arg1;
      if (!(!(r1 === r3))) {
        r5 = env;
        r4 = arg2;
        r1 = arg3;
        r6 = r5[0];
        r3 = r5[1];
        r3 = r3[8];
        r0 = void 0;
        r3 = Reflect.apply(r6, r0, [r3]);
        r3 = r3.dispatchTrustedEvent;
        r2 = r2.upload;
        r5 = r5[3];
        r6 = r5.default;
        r5 = {lengthComputable: true, loaded: null, total: null};
        r5.loaded = r4;
        r5.total = r1;
        r4 = void 0;
        r8 = "progress";
        r9 = r4;
        r7 = r5;
        r1 = Reflect.construct(r6, [r8, r7]);
        r1 = H.isObject(r1) ? r1 : r4;
        r1 = Reflect.apply(r3, r0, [r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4192 · __didReceiveResponse
  function make4192(env) {
    return H.capture(function __didReceiveResponse(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r8 = this;
      r7 = arg1;
      r2 = r8._requestId;
      if (!(!(r7 === r2))) {
        r4 = r8._performanceLogger;
        r2 = r8._perfKey;
        r0 = null;
        if (!(r2 == r0)) {
          if (!(r4 == r0)) {
            r3 = r4.stopTimespan;
            r2 = r8._perfKey;
            r2 = Reflect.apply(r3, r4, [r2]);
          }
        }
        r6 = arg2;
        r2 = arg3;
        r5 = arg4;
        r8.status = r6;
        r3 = r8.setResponseHeaders;
        r3 = Reflect.apply(r3, r8, [r2]);
        r4 = r8.setReadyState;
        r3 = r8.HEADERS_RECEIVED;
        r3 = Reflect.apply(r4, r8, [r3]);
        if (!(!(r5 == r0))) {
          r3 = "responseURL";
          r1 = delete r8[r3];
        } else {
          r8.responseURL = r5;
        }
        r3 = env;
        r3 = r3[11];
        r4 = r3._interceptor;
        if (!(r4 == r0)) {
          r4 = r3._interceptor;
          r3 = r4.responseReceived;
          if (!(!(r5 == r0))) {
            r5 = r8._url;
          }
          if (!(!(r5 == r0))) {
            r5 = "";
          }
          if (!(!(r2 == r0))) {
            r2 = {};
          }
          r13 = r4;
          r12 = r7;
          r11 = r5;
          r10 = r6;
          r9 = r2;
          r2 = Reflect.apply(r3, r13, [r12, r11, r10, r9]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4193 · __didReceiveData
  function make4193(env) {
    return H.capture(function __didReceiveData(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = this;
      r4 = arg1;
      r1 = r6._requestId;
      if (!(!(r4 === r1))) {
        r1 = env;
        r3 = arg2;
        r6._response = r3;
        r0 = void 0;
        r6._cachedResponse = r0;
        r5 = r6.setReadyState;
        r2 = r6.LOADING;
        r2 = Reflect.apply(r5, r6, [r2]);
        r1 = r1[11];
        r2 = r1._interceptor;
        if (r2) {
          r2 = r1._interceptor;
          r1 = r2.dataReceived;
          r1 = Reflect.apply(r1, r2, [r4, r3]);
        }
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4194 · __didReceiveIncrementalData
  function make4194(env) {
    return H.capture(function __didReceiveIncrementalData(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = this;
      r4 = arg1;
      r1 = r5._requestId;
      if (!(!(r4 === r1))) {
        r3 = arg2;
        r1 = r5._response;
        if (!(r1)) {
          r5._response = r3;
        } else {
          r1 = r5._response;
          r1 = r1 + r3;
          r5._response = r1;
        }
        r1 = env;
        r1 = r1[11];
        r2 = r1._interceptor;
        if (r2) {
          r2 = r1._interceptor;
          r1 = r2.dataReceived;
          r1 = Reflect.apply(r1, r2, [r4, r3]);
        }
        r3 = arg3;
        r2 = arg4;
        r6 = r5.setReadyState;
        r1 = r5.LOADING;
        r1 = Reflect.apply(r6, r5, [r1]);
        r1 = r5.__didReceiveDataProgress;
        r1 = Reflect.apply(r1, r5, [r4, r3, r2]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4195 · __didReceiveDataProgress
  function make4195(env) {
    return H.capture(function __didReceiveDataProgress(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = this;
      r4 = r5._requestId;
      r3 = arg1;
      if (!(!(r3 === r4))) {
        r7 = env;
        r6 = arg2;
        r3 = arg3;
        r8 = r7[0];
        r4 = r7[1];
        r4 = r4[8];
        r1 = void 0;
        r4 = Reflect.apply(r8, r1, [r4]);
        r4 = r4.dispatchTrustedEvent;
        r7 = r7[3];
        r8 = r7.default;
        r7 = {lengthComputable: null, loaded: null, total: null};
        r0 = 0;
        r2 = r3 >= r0;
        r7.lengthComputable = r2;
        r7.loaded = r6;
        r7.total = r3;
        r6 = void 0;
        r10 = "progress";
        r11 = r6;
        r9 = r7;
        r3 = Reflect.construct(r8, [r10, r9]);
        r3 = H.isObject(r3) ? r3 : r6;
        r3 = Reflect.apply(r4, r1, [r5, r3]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4196 · __didCompleteResponse
  function make4196(env) {
    return H.capture(function __didCompleteResponse(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = this;
            r4 = arg1;
            r1 = r5._requestId;
            if (!(r4 === r1)) { block = 189; continue; }
            r3 = arg2;
            if (!r3) { block = 79; continue; }
            r2 = r5._responseType;
            r1 = "";
            if (r2 === r1) { block = 53; continue; }
            r2 = r5._responseType;
            r1 = "text";
            if (!(r2 === r1)) { block = 59; continue; }
          case 53:
            r5._response = r3;
          case 59:
            r1 = arg3;
            r0 = true;
            r5._hasError = r0;
            if (!r1) { block = 79; continue; }
            r5._timedOut = r0;
          case 79:
            r1 = env;
            r2 = r5._clearSubscriptions;
            r2 = Reflect.apply(r2, r5, []);
            r0 = null;
            r5._requestId = r0;
            r6 = r5.setReadyState;
            r2 = r5.DONE;
            r2 = Reflect.apply(r6, r5, [r2]);
            r1 = r1[11];
            r2 = r1._interceptor;
            if (r3) { block = 166; continue; }
            if (!r2) { block = 189; continue; }
            r7 = r1._interceptor;
            r6 = r7.loadingFinished;
            r5 = r5._response;
            r5 = r5.length;
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            block = 189; continue;
          case 166:
            if (!r2) { block = 189; continue; }
            r2 = r1._interceptor;
            r1 = r2.loadingFailed;
            r1 = Reflect.apply(r1, r2, [r4, r3]);
          case 189:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F4197 · _clearSubscriptions
  function make4197(env) {
    return H.capture(function _clearSubscriptions() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r4 = r2._subscriptions;
      if (!(r4)) {
        r4 = [];
      }
      r3 = r4.forEach;
      r0 = void 0;
      r1 = make19448(r0);
      r1 = Reflect.apply(r3, r4, [r1]);
      r1 = [];
      r2._subscriptions = r1;
      return r0;
    }, env);
  }

  // F4198 · getAllResponseHeaders
  function make4198(env) {
    return H.capture(function getAllResponseHeaders() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = this;
              r0 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r2 = r1.responseHeaders;
              if (r2) { block = 26; continue; }
              r2 = null;
              return r2;
            case 26:
              handler = -1;
              r5 = r1.responseHeaders;
              r1 = globalThis;
              r2 = H.globalValue("Map");
              r3 = void 0;
              r18 = r3;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r3;
              r3 = H.globalValue("Object");
              r1 = r3.keys;
              r1 = Reflect.apply(r1, r3, [r5]);
              r4 = r1;
              r3 = H.begin(r4);
              r1 = ", ";
            case 81:
              handler = -1;
              r10 = r4;
              step = H.next(r3); if (step) { r11 = step.value; } else { r3 = r11 = void 0; };
              r10 = r3;
              if (r10 === r0) { block = 239; continue; }
              handler = 232;
              r9 = r11;
              r8 = r5[r11];
              r10 = r11.toLowerCase;
              r11 = Reflect.apply(r10, r11, []);
              r7 = r11;
              r10 = r2.get;
              r10 = Reflect.apply(r10, r2, [r11]);
              r6 = r10;
              if (r10) { block = 187; continue; }
              r12 = r2.set;
              r11 = r7;
              r10 = {lowerHeaderName: null, upperHeaderName: null, headerValue: null};
              r10.lowerHeaderName = r11;
              r14 = r9;
              r13 = r14.toUpperCase;
              r13 = Reflect.apply(r13, r14, []);
              r10.upperHeaderName = r13;
              r13 = r8;
              r10.headerValue = r13;
              r10 = Reflect.apply(r12, r2, [r11, r10]);
              block = 227; continue;
            case 187:
              handler = 232;
              r12 = r6;
              r11 = r12.headerValue;
              r10 = r8;
              r10 = r1 + r10;
              r10 = r11 + r10;
              r12.headerValue = r10;
              r11 = r2.set;
              r10 = r7;
              r10 = Reflect.apply(r11, r2, [r10, r12]);
            case 227:
              handler = 232;
              block = 81; continue;
            case 232:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 239:
              handler = -1;
              r1 = r2.values;
              r16 = Reflect.apply(r1, r2, []);
              r3 = [];
              r15 = 0;
              r17 = r3;
              r1 = H.append(r17, r16, r15);
              r2 = r3.sort;
              r1 = make19449(r0);
              r2 = Reflect.apply(r2, r3, [r1]);
              r1 = r2.map;
              r0 = make19450(r0);
              r2 = Reflect.apply(r1, r2, [r0]);
              r0 = r2.join;
              r1 = "\r\n";
              r0 = Reflect.apply(r0, r2, [r1]);
              r0 = r0 + r1;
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

  // F4199 · getResponseHeader
  function make4199(env) {
    return H.capture(function getResponseHeader(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arg1;
      r1 = this;
      r2 = r1._lowerCaseResponseHeaders;
      r1 = r3.toLowerCase;
      r1 = Reflect.apply(r1, r3, []);
      r2 = r2[r1];
      r0 = void 0;
      r1 = null;
      if (!(r2 === r0)) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F4200 · setRequestHeader
  function make4200(env) {
    return H.capture(function setRequestHeader(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = this;
      r3 = r1.readyState;
      r2 = r1.OPENED;
      if (!(!(r3 === r2))) {
        r3 = arg1;
        r6 = arg2;
        r2 = r3.toLowerCase;
        r3 = Reflect.apply(r2, r3, []);
        r2 = r1._headers;
        r5 = r2[r3];
        r2 = r1._headers;
        r0 = void 0;
        if (!(!(r5 === r0))) {
          r1 = globalThis;
          r1 = H.globalValue("String");
          r1 = Reflect.apply(r1, r0, [r6]);
        } else {
          r4 = ", ";
          r5 = r5 + r4;
          r4 = globalThis;
          r4 = H.globalValue("String");
          r4 = Reflect.apply(r4, r0, [r6]);
          r1 = r5 + r4;
        }
        r2[r3] = r1;
        return r0;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r7 = "Request has not been opened";
      r8 = r2;
      r1 = Reflect.construct(r3, [r7]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F4201 · setTrackingName
  function make4201(env) {
    return H.capture(function setTrackingName(arg1) {
      "use strict";
      this._trackingName = arg1;
      return this;
    }, env);
  }

  // F4202 · setPerformanceLogger
  function make4202(env) {
    return H.capture(function setPerformanceLogger(arg1) {
      "use strict";
      this._performanceLogger = arg1;
      return this;
    }, env);
  }

  // F4203 · open
  function make4203(env) {
    return H.capture(function open(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = this;
            r3 = r5.readyState;
            r2 = r5.UNSENT;
            if (!(r3 === r2)) { block = 168; continue; }
            r4 = arg3;
            r1 = void 0;
            if (r4 === r1) { block = 50; continue; }
            r2 = globalThis;
            r3 = H.globalValue("Boolean");
            r3 = Reflect.apply(r3, r1, [r4]);
            r0 = false;
            if (r3 === r0) { block = 139; continue; }
          case 50:
            r3 = arg2;
            if (r3) { block = 87; continue; }
            r4 = globalThis;
            r7 = H.globalValue("Error");
            r6 = void 0;
            r8 = "Cannot load an empty url";
            r9 = r6;
            r4 = Reflect.construct(r7, [r8]);
            r4 = H.isObject(r4) ? r4 : r6;
            throw r4;
          case 87:
            r6 = arg1;
            r4 = r6.toUpperCase;
            r4 = Reflect.apply(r4, r6, []);
            r5._method = r4;
            r5._url = r3;
            r0 = false;
            r5._aborted = r0;
            r4 = r5.setReadyState;
            r3 = r5.OPENED;
            r3 = Reflect.apply(r4, r5, [r3]);
            return r1;
          case 139:
            r4 = H.globalValue("Error");
            r3 = void 0;
            r8 = "Synchronous http requests are not supported";
            r9 = r3;
            r2 = Reflect.construct(r4, [r8]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
          case 168:
            r2 = globalThis;
            r4 = H.globalValue("Error");
            r3 = void 0;
            r8 = "Cannot open, already sending";
            r9 = r3;
            r2 = Reflect.construct(r4, [r8]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
        }
      }
    }, env);
  }

  // F4204 · send
  function make4204(env) {
    return H.capture(function send(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      r5 = this;
      r4 = H.scope(null);
      r4[0] = r5;
      r7 = r5.readyState;
      r6 = r5.OPENED;
      if (!(!(r7 === r6))) {
        r6 = r5._sent;
        if (!(r6)) {
          r0 = true;
          r5._sent = r0;
          r15 = r5._incrementalEvents;
          if (!(r15)) {
            r6 = r5.onreadystatechange;
            r0 = !r6;
            r15 = !r0;
          }
          if (!(r15)) {
            r6 = r5.onprogress;
            r0 = !r6;
            r15 = !r0;
          }
          r6 = env;
          r10 = r5._subscriptions;
          r9 = r10.push;
          r7 = r6[0];
          r6 = r6[1];
          r8 = r6[9];
          r0 = void 0;
          r8 = Reflect.apply(r7, r0, [r8]);
          r13 = r8.default;
          r12 = r13.addListener;
          r11 = "didSendNetworkData";
          r8 = make19451(r4);
          r8 = Reflect.apply(r12, r13, [r11, r8]);
          r8 = Reflect.apply(r9, r10, [r8]);
          r10 = r5._subscriptions;
          r9 = r10.push;
          r8 = r6[9];
          r8 = Reflect.apply(r7, r0, [r8]);
          r13 = r8.default;
          r12 = r13.addListener;
          r11 = "didReceiveNetworkResponse";
          r8 = make19452(r4);
          r8 = Reflect.apply(r12, r13, [r11, r8]);
          r8 = Reflect.apply(r9, r10, [r8]);
          r10 = r5._subscriptions;
          r9 = r10.push;
          r8 = r6[9];
          r8 = Reflect.apply(r7, r0, [r8]);
          r13 = r8.default;
          r12 = r13.addListener;
          r11 = "didReceiveNetworkData";
          r8 = make19453(r4);
          r8 = Reflect.apply(r12, r13, [r11, r8]);
          r8 = Reflect.apply(r9, r10, [r8]);
          r10 = r5._subscriptions;
          r9 = r10.push;
          r8 = r6[9];
          r8 = Reflect.apply(r7, r0, [r8]);
          r13 = r8.default;
          r12 = r13.addListener;
          r11 = "didReceiveNetworkIncrementalData";
          r8 = make19454(r4);
          r8 = Reflect.apply(r12, r13, [r11, r8]);
          r8 = Reflect.apply(r9, r10, [r8]);
          r10 = r5._subscriptions;
          r9 = r10.push;
          r8 = r6[9];
          r8 = Reflect.apply(r7, r0, [r8]);
          r13 = r8.default;
          r12 = r13.addListener;
          r11 = "didReceiveNetworkDataProgress";
          r8 = make19455(r4);
          r8 = Reflect.apply(r12, r13, [r11, r8]);
          r8 = Reflect.apply(r9, r10, [r8]);
          r10 = r5._subscriptions;
          r9 = r10.push;
          r8 = r6[9];
          r8 = Reflect.apply(r7, r0, [r8]);
          r13 = r8.default;
          r12 = r13.addListener;
          r11 = "didCompleteNetworkResponse";
          r8 = make19456(r4);
          r8 = Reflect.apply(r12, r13, [r11, r8]);
          r8 = Reflect.apply(r9, r10, [r8]);
          r9 = r5._responseType;
          r14 = "text";
          r8 = "arraybuffer";
          if (!(!(r9 === r8))) {
            r14 = "base64";
          }
          r9 = r5._responseType;
          r8 = "blob";
          if (!(!(r9 === r8))) {
            r14 = r8;
          }
          r10 = r5._trackingName;
          r2 = null;
          if (!(!(r10 == r2))) {
            r10 = r5._url;
          }
          r11 = r5._performanceLogger;
          if (!(r11 == r2)) {
            r8 = globalThis;
            r8 = H.globalValue("String");
            r9 = Reflect.apply(r8, r0, [r10]);
            r8 = "network_XMLHttpRequest_";
            r8 = r8 + r9;
            r5._perfKey = r8;
            r9 = r11.startTimespan;
            r8 = r5._perfKey;
            r8 = Reflect.apply(r9, r11, [r8]);
          }
          r13 = r5._method;
          r8 = r6[6];
          r9 = Reflect.apply(r7, r0, [r8]);
          r1 = r13 != r2;
          if (r1) {
            r8 = "";
            r1 = r13 !== r8;
          }
          r8 = "XMLHttpRequest method needs to be defined (%s).";
          r8 = Reflect.apply(r9, r0, [r1, r8, r10]);
          r12 = r5._url;
          r8 = r6[6];
          r9 = Reflect.apply(r7, r0, [r8]);
          r1 = r12 != r2;
          if (r1) {
            r8 = "";
            r1 = r12 !== r8;
          }
          r8 = "XMLHttpRequest URL needs to be defined (%s).";
          r8 = Reflect.apply(r9, r0, [r1, r8, r10]);
          r6 = r6[9];
          r6 = Reflect.apply(r7, r0, [r6]);
          r11 = r6.default;
          r10 = r11.sendRequest;
          r9 = r5._trackingName;
          if (!(!(r9 == r2))) {
            r9 = void 0;
          }
          r21 = arg1;
          r22 = r5._headers;
          r18 = r5.timeout;
          r16 = r5.withCredentials;
          r17 = make30458(r4);
          r26 = r11;
          r25 = r13;
          r24 = r9;
          r23 = r12;
          r20 = r14;
          r19 = r15;
          r4 = Reflect.apply(r10, r26, [r25, r24, r23, r22, r21, r20, r19, r18, r17, r16]);
          return r0;
        }
        r4 = globalThis;
        r6 = H.globalValue("Error");
        r5 = void 0;
        r25 = "Request has already been sent";
        r26 = r5;
        r4 = Reflect.construct(r6, [r25]);
        r4 = H.isObject(r4) ? r4 : r5;
        throw r4;
      }
      r4 = globalThis;
      r6 = H.globalValue("Error");
      r5 = void 0;
      r25 = "Request has not been opened";
      r26 = r5;
      r4 = Reflect.construct(r6, [r25]);
      r4 = H.isObject(r4) ? r4 : r5;
      throw r4;
    }, env);
  }

  // F4205 · abort
  function make4205(env) {
    return H.capture(function abort() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = this;
            r0 = true;
            r2._aborted = r0;
            r1 = r2._requestId;
            r0 = null;
            if (r1 == r0) { block = 67; continue; }
            r1 = env;
            r3 = r1[0];
            r1 = r1[1];
            r1 = r1[9];
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r1]);
            r4 = r1.default;
            r3 = r4.abortRequest;
            r1 = r2._requestId;
            r1 = Reflect.apply(r3, r4, [r1]);
          case 67:
            r3 = r2.readyState;
            r1 = r2.UNSENT;
            if (r3 === r1) { block = 151; continue; }
            r3 = r2.readyState;
            r1 = r2.OPENED;
            if (!(r3 === r1)) { block = 108; continue; }
            r1 = r2._sent;
            if (!r1) { block = 151; continue; }
          case 108:
            r3 = r2.readyState;
            r1 = r2.DONE;
            if (r3 === r1) { block = 151; continue; }
            r1 = r2._reset;
            r1 = Reflect.apply(r1, r2, []);
            r3 = r2.setReadyState;
            r1 = r2.DONE;
            r1 = Reflect.apply(r3, r2, [r1]);
          case 151:
            r1 = r2._reset;
            r1 = Reflect.apply(r1, r2, []);
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F4206 · setResponseHeaders
  function make4206(env) {
    return H.capture(function setResponseHeaders(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r1 = r5;
      if (!(r5)) {
        r1 = null;
      }
      r2 = this;
      r2.responseHeaders = r1;
      if (!(r5)) {
        r5 = {};
      }
      r1 = H.scope(env);
      r1[0] = r5;
      r3 = globalThis;
      r4 = H.globalValue("Object");
      r3 = r4.keys;
      r5 = Reflect.apply(r3, r4, [r5]);
      r4 = r5.reduce;
      r3 = {};
      r1 = make19457(r1);
      r1 = Reflect.apply(r4, r5, [r1, r3]);
      r2._lowerCaseResponseHeaders = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4207 · setReadyState
  function make4207(env) {
    return H.capture(function setReadyState(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = this;
            r1 = env;
            r6 = arg1;
            r3.readyState = r6;
            r4 = r1[0];
            r2 = r1[1];
            r5 = r2[8];
            r0 = void 0;
            r5 = Reflect.apply(r4, r0, [r5]);
            r7 = r5.dispatchTrustedEvent;
            r1 = r1[2];
            r9 = r1.default;
            r8 = void 0;
            r11 = "readystatechange";
            r12 = r8;
            r5 = Reflect.construct(r9, [r11]);
            r5 = H.isObject(r5) ? r5 : r8;
            r5 = Reflect.apply(r7, r0, [r3, r5]);
            r5 = r3.DONE;
            if (!(r6 === r5)) { block = 331; continue; }
            r5 = r3._aborted;
            if (r5) { block = 239; continue; }
            r5 = r3._hasError;
            if (r5) { block = 160; continue; }
            r5 = r2[8];
            r5 = Reflect.apply(r4, r0, [r5]);
            r6 = r5.dispatchTrustedEvent;
            r8 = r1.default;
            r7 = void 0;
            r11 = "load";
            r12 = r7;
            r5 = Reflect.construct(r8, [r11]);
            r5 = H.isObject(r5) ? r5 : r7;
            r5 = Reflect.apply(r6, r0, [r3, r5]);
            block = 284; continue;
          case 160:
            r5 = r3._timedOut;
            r6 = r2[8];
            r6 = Reflect.apply(r4, r0, [r6]);
            r6 = r6.dispatchTrustedEvent;
            r8 = r1.default;
            r7 = void 0;
            if (r5) { block = 216; continue; }
            r11 = "error";
            r12 = r7;
            r5 = Reflect.construct(r8, [r11]);
            r5 = H.isObject(r5) ? r5 : r7;
            r5 = Reflect.apply(r6, r0, [r3, r5]);
            block = 284; continue;
          case 216:
            r11 = "timeout";
            r12 = r7;
            r5 = Reflect.construct(r8, [r11]);
            r5 = H.isObject(r5) ? r5 : r7;
            r5 = Reflect.apply(r6, r0, [r3, r5]);
            block = 284; continue;
          case 239:
            r5 = r2[8];
            r5 = Reflect.apply(r4, r0, [r5]);
            r6 = r5.dispatchTrustedEvent;
            r8 = r1.default;
            r7 = void 0;
            r11 = "abort";
            r12 = r7;
            r5 = Reflect.construct(r8, [r11]);
            r5 = H.isObject(r5) ? r5 : r7;
            r5 = Reflect.apply(r6, r0, [r3, r5]);
          case 284:
            r2 = r2[8];
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2.dispatchTrustedEvent;
            r5 = r1.default;
            r4 = void 0;
            r11 = "loadend";
            r12 = r4;
            r1 = Reflect.construct(r5, [r11]);
            r1 = H.isObject(r1) ? r1 : r4;
            r1 = Reflect.apply(r2, r0, [r3, r1]);
          case 331:
            return r0;
        }
      }
    }, env);
  }

  // F4208 · addEventListener
  function make4208(env) {
    return H.capture(function addEventListener(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = this;
            r3 = arg1;
            r1 = "readystatechange";
            if (r3 === r1) { block = 24; continue; }
            r1 = "progress";
            if (!(r3 === r1)) { block = 32; continue; }
          case 24:
            r0 = true;
            r4._incrementalEvents = r0;
          case 32:
            r1 = env;
            r2 = arg2;
            r1 = r1[13];
            r1 = H.proto(r1);
            r1 = Reflect.get(r1, "addEventListener", r4);
            r1 = Reflect.apply(r1, r4, [r3, r2]);
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F4209 · get onabort
  function make4209(env) {
    return H.capture(function fn4209() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "abort");
    }, env);
  }

  // F4210 · set onabort
  function make4210(env) {
    return H.capture(function fn4210(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "abort", arg1);
      return void 0;
    }, env);
  }

  // F4211 · get onerror
  function make4211(env) {
    return H.capture(function fn4211() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "error");
    }, env);
  }

  // F4212 · set onerror
  function make4212(env) {
    return H.capture(function fn4212(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "error", arg1);
      return void 0;
    }, env);
  }

  // F4213 · get onload
  function make4213(env) {
    return H.capture(function fn4213() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "load");
    }, env);
  }

  // F4214 · set onload
  function make4214(env) {
    return H.capture(function fn4214(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "load", arg1);
      return void 0;
    }, env);
  }

  // F4215 · get onloadstart
  function make4215(env) {
    return H.capture(function fn4215() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "loadstart");
    }, env);
  }

  // F4216 · set onloadstart
  function make4216(env) {
    return H.capture(function fn4216(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "loadstart", arg1);
      return void 0;
    }, env);
  }

  // F4217 · get onprogress
  function make4217(env) {
    return H.capture(function fn4217() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "progress");
    }, env);
  }

  // F4218 · set onprogress
  function make4218(env) {
    return H.capture(function fn4218(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "progress", arg1);
      return void 0;
    }, env);
  }

  // F4219 · get ontimeout
  function make4219(env) {
    return H.capture(function fn4219() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "timeout");
    }, env);
  }

  // F4220 · set ontimeout
  function make4220(env) {
    return H.capture(function fn4220(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "timeout", arg1);
      return void 0;
    }, env);
  }

  // F4221 · get onloadend
  function make4221(env) {
    return H.capture(function fn4221() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "loadend");
    }, env);
  }

  // F4222 · set onloadend
  function make4222(env) {
    return H.capture(function fn4222(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "loadend", arg1);
      return void 0;
    }, env);
  }

  // F4223 · get onreadystatechange
  function make4223(env) {
    return H.capture(function fn4223() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "readystatechange");
    }, env);
  }

  // F4224 · set onreadystatechange
  function make4224(env) {
    return H.capture(function fn4224(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "readystatechange", arg1);
      return void 0;
    }, env);
  }

  // F19448
  function make19448(env) {
    return H.capture(function fn19448(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = arg1;
      if (r2) {
        r1 = r2.remove;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19449
  function make19449(env) {
    return H.capture(function fn19449(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r1 = arg2;
      r4 = r2.upperHeaderName;
      r3 = r1.upperHeaderName;
      if (!(r4 < r3)) {
        r2 = r2.upperHeaderName;
        r1 = r1.upperHeaderName;
        if (!(r2 > r1)) {
          r0 = 0;
          return r0;
        }
        r0 = 1;
        return r0;
      }
      r0 = -1;
      return r0;
    }, env);
  }

  // F19450
  function make19450(env) {
    return H.capture(function fn19450(arg1) {
      "use strict";
      const get_lowerHeaderName = arg1.lowerHeaderName;
      const value = get_lowerHeaderName + ": ";
      const get_headerValue = arg1.headerValue;
      return value + get_headerValue;
    }, env);
  }

  // F19451
  function make19451(env) {
    return H.capture(function fn19451(arg1) {
      "use strict";
      const value = env[0];
      const get___didUploadProgress = value.__didUploadProgress;
      const value2 = [];
      H.append(value2, arg1, 0);
      return Reflect.apply(get___didUploadProgress, value, value2);
    }, env);
  }

  // F19452
  function make19452(env) {
    return H.capture(function fn19452(arg1) {
      "use strict";
      const value = env[0];
      const get___didReceiveResponse = value.__didReceiveResponse;
      const value2 = [];
      H.append(value2, arg1, 0);
      return Reflect.apply(get___didReceiveResponse, value, value2);
    }, env);
  }

  // F19453
  function make19453(env) {
    return H.capture(function fn19453(arg1) {
      "use strict";
      const value = env[0];
      const get___didReceiveData = value.__didReceiveData;
      const value2 = [];
      H.append(value2, arg1, 0);
      return Reflect.apply(get___didReceiveData, value, value2);
    }, env);
  }

  // F19454
  function make19454(env) {
    return H.capture(function fn19454(arg1) {
      "use strict";
      const value = env[0];
      const get___didReceiveIncrementalData = value.__didReceiveIncrementalData;
      const value2 = [];
      H.append(value2, arg1, 0);
      return Reflect.apply(get___didReceiveIncrementalData, value, value2);
    }, env);
  }

  // F19455
  function make19455(env) {
    return H.capture(function fn19455(arg1) {
      "use strict";
      const value = env[0];
      const get___didReceiveDataProgress = value.__didReceiveDataProgress;
      const value2 = [];
      H.append(value2, arg1, 0);
      return Reflect.apply(get___didReceiveDataProgress, value, value2);
    }, env);
  }

  // F19456
  function make19456(env) {
    return H.capture(function fn19456(arg1) {
      "use strict";
      const value = env[0];
      const get___didCompleteResponse = value.__didCompleteResponse;
      const value2 = [];
      H.append(value2, arg1, 0);
      return Reflect.apply(get___didCompleteResponse, value, value2);
    }, env);
  }

  // F19457
  function make19457(env) {
    return H.capture(function fn19457(arg1, arg2) {
      "use strict";
      const get_toLowerCase = arg2.toLowerCase;
      const value = Reflect.apply(get_toLowerCase, arg2, []);
      const value2 = env[0];
      const value3 = value2[arg2];
      arg1[value] = value3;
      return arg1;
    }, env);
  }

  // F30458
  function make30458(env) {
    return H.capture(function fn30458(arg1) {
      "use strict";
      const value = env[0];
      const get___didCreateRequest = value.__didCreateRequest;
      return Reflect.apply(get___didCreateRequest, value, [arg1]);
    }, env);
  }

  return make145(void 0);
};
