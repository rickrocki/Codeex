// Metro 687 · XMLHttpRequest
module.exports = function(H) {
  // F688
  function make688(env) {
    return H.capture(function module687(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r8 = H.scope(env);
      r9 = metroRequire;
      r8[0] = r9;
      r7 = exports;
      r6 = dependencies;
      r8[1] = r6;
      r10 = globalThis;
      r13 = H.globalValue("Object");
      r12 = r13.defineProperty;
      r11 = "__esModule";
      r10 = {value: true};
      r10 = Reflect.apply(r12, r13, [r7, r11, r10]);
      r5 = void 0;
      r7.XMLHttpRequest = r5;
      r0 = 0;
      r8[2] = r0;
      r1 = 1;
      r8[3] = r1;
      r2 = 2;
      r8[4] = r2;
      r3 = 3;
      r8[5] = r3;
      r4 = 4;
      r8[6] = r4;
      r10 = ["", "text", "arraybuffer", "blob", "json"];
      r8[7] = r10;
      r10 = r6[0];
      r10 = Reflect.apply(r9, r5, [r10]);
      r11 = r10.EventTargetLite;
      r10 = H.derived(make6380(r8), r11);
      r8[9] = r10;
      r8[8] = r10;
      r6 = r6[0];
      r6 = Reflect.apply(r9, r5, [r6]);
      r6 = r6.EventTargetLite;
      r6 = H.derived(make6381(r8), r6); r9 = r6.prototype;
      r11 = r9;
      r10 = "responseType";
      r9 = make6382(r5);
      H.accessors(r11, r10, r9, r5, false);
      r9 = make6383(r8);
      H.accessors(r11, r10, r5, r9, false);
      r10 = "response";
      r9 = make6384(r8);
      H.accessors(r11, r10, r9, r5, false);
      r10 = "responseText";
      r9 = make6385(r8);
      H.accessors(r11, r10, r9, r5, false);
      r10 = "open";
      r9 = make6386(r8);
      H.own(r11, r10, r9, false);
      r10 = "setRequestHeader";
      r9 = make6387(r8);
      H.own(r11, r10, r9, false);
      r10 = "getAllResponseHeaders";
      r9 = make6388(r8);
      H.own(r11, r10, r9, false);
      r10 = "getResponseHeader";
      r9 = make6389(r8);
      H.own(r11, r10, r9, false);
      r10 = "overrideMimeType";
      r9 = make6390(r8);
      H.own(r11, r10, r9, false);
      r10 = "send";
      r9 = make6391(r8);
      H.own(r11, r10, r9, false);
      r10 = "abort";
      r9 = make6392(r8);
      H.own(r11, r10, r9, false);
      r10 = "handleNetworkingEvent";
      r9 = make6393(r8);
      H.own(r11, r10, r9, false);
      r10 = "handleRequestError";
      r9 = make6394(r8);
      H.own(r11, r10, r9, false);
      r10 = "handleResponseEndOfBody";
      r9 = make6395(r8);
      H.own(r11, r10, r9, false);
      r10 = "settleUploadWithSuccess";
      r9 = make6396(r5);
      H.own(r11, r10, r9, false);
      r10 = "settleUploadWithError";
      r9 = make6397(r5);
      H.own(r11, r10, r9, false);
      r10 = "getResponseText";
      r9 = make6398(r8);
      H.own(r11, r10, r9, false);
      r10 = "resetResponse";
      r9 = make6399(r5);
      H.own(r11, r10, r9, false);
      r10 = "terminate";
      r9 = make6400(r5);
      H.own(r11, r10, r9, false);
      r10 = "setReadyState";
      r9 = make6401(r5);
      H.own(r11, r10, r9, false);
      r8[10] = r6;
      H.own(r6, "UNSENT", r0);
      H.own(r6, "OPENED", r1);
      H.own(r6, "HEADERS_RECEIVED", r2);
      H.own(r6, "LOADING", r3);
      H.own(r6, "DONE", r4);
      r7.XMLHttpRequest = r6;
      return r5;
    }, env);
  }

  // F6380 · XMLHttpRequestUpload
  function make6380(env) {
    return H.capture(function XMLHttpRequestUpload() {
      "use strict";
      const value = env[9];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F6381 · XMLHttpRequest
  function make6381(env) {
    return H.capture(function XMLHttpRequest() {
      "use strict";
      const value = env[10];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const value4 = env[2];
      H.own(value3, "UNSENT", value4);
      const value5 = env[3];
      H.own(value3, "OPENED", value5);
      const value6 = env[4];
      H.own(value3, "HEADERS_RECEIVED", value6);
      const value7 = env[5];
      H.own(value3, "LOADING", value7);
      const value8 = env[6];
      H.own(value3, "DONE", value8);
      H.own(value3, "readyState", value4);
      H.own(value3, "status", 0);
      H.own(value3, "statusText", "");
      H.own(value3, "responseURL", "");
      H.own(value3, "timeout", 0);
      H.own(value3, "withCredentials", true);
      const value9 = env[8];
      const value10 = Reflect.construct(value9, []);
      H.own(value3, "upload", value10);
      H.own(value3, "onreadystatechange", null);
      H.own(value3, "onloadstart", null);
      H.own(value3, "onprogress", null);
      H.own(value3, "onload", null);
      H.own(value3, "onloadend", null);
      H.own(value3, "onerror", null);
      H.own(value3, "ontimeout", null);
      H.own(value3, "onabort", null);
      H.own(value3, "requestId", null);
      H.own(value3, "requestToken", 0);
      H.own(value3, "method", "GET");
      H.own(value3, "url", "");
      H.own(value3, "sent", false);
      H.own(value3, "hasRequestBody", false);
      H.own(value3, "requestBodyLength", 0);
      H.own(value3, "uploadSettled", false);
      H.own(value3, "downloadedBytes", 0);
      H.own(value3, "mimeTypeOverride", null);
      const value11 = [];
      H.own(value3, "requestHeaders", value11);
      const value12 = [];
      H.own(value3, "responseHeaders", value12);
      H.own(value3, "responseTypeValue", "");
      H.own(value3, "responseBytes", null);
      H.own(value3, "responseBlobValue", null);
      H.own(value3, "responseTextValue", null);
      H.own(value3, "responseJsonValue", void 0);
      return value3;
    }, env);
  }

  // F6382 · get responseType
  function make6382(env) {
    return H.capture(function fn6382() {
      "use strict";
      return this.responseTypeValue;
    }, env);
  }

  // F6383 · set responseType
  function make6383(env) {
    return H.capture(function fn6383(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = this;
      r1 = env;
      r2 = r3.readyState;
      r0 = r1[5];
      if (!(r2 >= r0)) {
        r2 = arg1;
        r5 = r1[7];
        r4 = r5.includes;
        r4 = Reflect.apply(r4, r5, [r2]);
        r0 = void 0;
        if (!(r4)) {
          return r0;
        }
        r3.responseTypeValue = r2;
        return r0;
      }
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[1];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r4 = r1.DOMException;
      r2 = void 0;
      r6 = "InvalidStateError";
      r7 = "[Worklets] Failed to set 'responseType' on 'XMLHttpRequest': the response type cannot be changed once loading has started.";
      r8 = r2;
      r1 = Reflect.construct(r4, [r7, r6]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F6384 · get response
  function make6384(env) {
    return H.capture(function fn6384() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = this;
              r4 = r2.responseTypeValue;
              r1 = env;
              r0 = "";
              if (r0 === r4) { block = 424; continue; }
              r3 = "text";
              if (r3 === r4) { block = 424; continue; }
              r3 = "arraybuffer";
              if (r3 === r4) { block = 400; continue; }
              r3 = "blob";
              if (r3 === r4) { block = 238; continue; }
              r3 = "json";
              if (r3 === r4) { block = 68; continue; }
              r3 = null;
              return r3;
            case 68:
              handler = -1;
              r4 = r2.readyState;
              r3 = r1[6];
              if (!(r4 === r3)) { block = 234; continue; }
              r3 = r2.responseJsonValue;
              r8 = void 0;
              if (!(r3 === r8)) { block = 226; continue; }
              handler = 216;
              r6 = globalThis;
              r5 = H.globalValue("JSON");
              r4 = r5.parse;
              r9 = r2.responseBytes;
              r7 = null;
              r3 = r0;
              if (r9 === r7) { block = 203; continue; }
              r10 = r1[0];
              r9 = r1[1];
              r7 = r9[3];
              r7 = Reflect.apply(r10, r8, [r7]);
              r7 = r7.utf8Decode;
              r9 = r9[3];
              r9 = Reflect.apply(r10, r8, [r9]);
              r9 = r9.stripUtf8Bom;
              r11 = H.globalValue("Uint8Array");
              r13 = r2.responseBytes;
              r10 = void 0;
              r14 = r10;
              r6 = Reflect.construct(r11, [r13]);
              r6 = H.isObject(r6) ? r6 : r10;
              r6 = Reflect.apply(r9, r8, [r6]);
              r3 = Reflect.apply(r7, r8, [r6]);
            case 203:
              handler = 216;
              r3 = Reflect.apply(r4, r5, [r3]);
              r2.responseJsonValue = r3;
              block = 226; continue;
            case 216:
              handler = -1;
              r3 = caught;
              r3 = null;
              r2.responseJsonValue = r3;
            case 226:
              handler = -1;
              r3 = r2.responseJsonValue;
              return r3;
            case 234:
              handler = -1;
              r3 = null;
              return r3;
            case 238:
              handler = -1;
              r4 = r2.readyState;
              r3 = r1[6];
              if (!(r4 === r3)) { block = 396; continue; }
              r4 = r2.responseBytes;
              r3 = null;
              if (r4 === r3) { block = 396; continue; }
              r4 = r2.responseBlobValue;
              if (!(r4 === r3)) { block = 388; continue; }
              r6 = r1[0];
              r4 = r1[1];
              r5 = r4[2];
              r4 = void 0;
              r4 = Reflect.apply(r6, r4, [r5]);
              r6 = r4.Blob;
              r4 = r2.responseBytes;
              r5 = [];
              r5[0] = r4;
              r4 = r2.mimeTypeOverride;
              if (!(r4 == r3)) { block = 344; continue; }
              r8 = r2.getResponseHeader;
              r7 = "content-type";
              r4 = Reflect.apply(r8, r2, [r7]);
            case 344:
              handler = -1;
              if (!(r4 == r3)) { block = 351; continue; }
              r4 = r0;
            case 351:
              handler = -1;
              r3 = {type: null};
              r3.type = r4;
              r4 = void 0;
              r14 = r4;
              r13 = r5;
              r12 = r3;
              r3 = Reflect.construct(r6, [r13, r12]);
              r3 = H.isObject(r3) ? r3 : r4;
              r2.responseBlobValue = r3;
            case 388:
              handler = -1;
              r3 = r2.responseBlobValue;
              return r3;
            case 396:
              handler = -1;
              r3 = null;
              return r3;
            case 400:
              handler = -1;
              r5 = r2.readyState;
              r4 = r1[6];
              r3 = null;
              if (!(r5 === r4)) { block = 422; continue; }
              r3 = r2.responseBytes;
            case 422:
              handler = -1;
              return r3;
            case 424:
              handler = -1;
              r3 = r2.readyState;
              r1 = r1[5];
              r1 = r3 >= r1;
              if (!r1) { block = 451; continue; }
              r1 = r2.getResponseText;
              r0 = Reflect.apply(r1, r2, []);
            case 451:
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

  // F6385 · get responseText
  function make6385(env) {
    return H.capture(function fn6385() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = this;
            r1 = env;
            r3 = r4.responseTypeValue;
            r2 = "";
            if (r3 === r2) { block = 34; continue; }
            r5 = r4.responseTypeValue;
            r3 = "text";
            if (!(r5 === r3)) { block = 63; continue; }
          case 34:
            r3 = r4.readyState;
            r0 = r1[5];
            r0 = r3 >= r0;
            if (!r0) { block = 61; continue; }
            r3 = r4.getResponseText;
            r2 = Reflect.apply(r3, r4, []);
          case 61:
            return r2;
          case 63:
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[1];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r4 = r1.DOMException;
            r2 = void 0;
            r6 = "InvalidStateError";
            r7 = "[Worklets] Failed to read 'responseText' on 'XMLHttpRequest': the value is only accessible if the object's 'responseType' is '' or 'text'.";
            r8 = r2;
            r1 = Reflect.construct(r4, [r7, r6]);
            r1 = H.isObject(r1) ? r1 : r2;
            throw r1;
        }
      }
    }, env);
  }

  // F6386 · open
  function make6386(env) {
    return H.capture(function open(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r8 = arguments[2];
      r1 = void 0;
      if (!(!(r8 === r1))) {
        r8 = true;
      }
      r9 = env;
      r6 = arg1;
      r5 = arg2;
      r3 = globalThis;
      r4 = H.globalValue("String");
      r7 = Reflect.apply(r4, r1, [r6]);
      r4 = H.globalValue("String");
      r6 = Reflect.apply(r4, r1, [r5]);
      r5 = r9[0];
      r4 = r9[1];
      r10 = r4[4];
      r10 = Reflect.apply(r5, r1, [r10]);
      r10 = r10.isToken;
      r10 = Reflect.apply(r10, r1, [r7]);
      if (!(r10)) {
        r10 = r4[1];
        r10 = Reflect.apply(r5, r1, [r10]);
        r13 = r10.DOMException;
        r10 = H.globalValue("HermesInternal");
        r12 = r10.concat;
        r11 = "' is not a valid HTTP method.";
        r10 = "[Worklets] Failed to execute 'open' on 'XMLHttpRequest': '";
        r15 = Reflect.apply(r12, r10, [r7, r11]);
        r11 = void 0;
        r14 = "SyntaxError";
        r16 = r11;
        r10 = Reflect.construct(r13, [r15, r14]);
        r10 = H.isObject(r10) ? r10 : r11;
        throw r10;
      }
      r10 = r4[4];
      r10 = Reflect.apply(r5, r1, [r10]);
      r10 = r10.isForbiddenMethod;
      r10 = Reflect.apply(r10, r1, [r7]);
      if (!(r10)) {
        r10 = "";
        if (!(r6 === r10)) {
          if (!(r8)) {
            r8 = r4[1];
            r8 = Reflect.apply(r5, r1, [r8]);
            r12 = r8.DOMException;
            r10 = void 0;
            r14 = "InvalidAccessError";
            r15 = "[Worklets] Synchronous XMLHttpRequest is not supported.";
            r16 = r10;
            r8 = Reflect.construct(r12, [r15, r14]);
            r8 = H.isObject(r8) ? r8 : r10;
            throw r8;
          }
          r8 = this;
          r10 = r8.terminate;
          r10 = Reflect.apply(r10, r8, []);
          r10 = r4[4];
          r10 = Reflect.apply(r5, r1, [r10]);
          r10 = r10.normalizeMethod;
          r10 = Reflect.apply(r10, r1, [r7]);
          r8.method = r10;
          r8.url = r6;
          r2 = false;
          r8.sent = r2;
          r8.hasRequestBody = r2;
          r0 = 0;
          r8.requestBodyLength = r0;
          r8.uploadSettled = r2;
          r2 = null;
          r8.mimeTypeOverride = r2;
          r6 = [];
          r8.requestHeaders = r6;
          r6 = r8.resetResponse;
          r6 = Reflect.apply(r6, r8, []);
          r6 = r8.readyState;
          r2 = r9[3];
          if (!(!(r6 === r2))) {
            r8.readyState = r2;
          } else {
            r6 = r8.setReadyState;
            r6 = Reflect.apply(r6, r8, [r2]);
          }
          return r1;
        }
        r6 = r4[1];
        r6 = Reflect.apply(r5, r1, [r6]);
        r10 = r6.DOMException;
        r8 = void 0;
        r14 = "SyntaxError";
        r15 = "[Worklets] Failed to execute 'open' on 'XMLHttpRequest': the URL cannot be empty.";
        r16 = r8;
        r6 = Reflect.construct(r10, [r15, r14]);
        r6 = H.isObject(r6) ? r6 : r8;
        throw r6;
      }
      r4 = r4[1];
      r4 = Reflect.apply(r5, r1, [r4]);
      r6 = r4.DOMException;
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = "' HTTP method is unsupported.";
      r3 = "[Worklets] Failed to execute 'open' on 'XMLHttpRequest': '";
      r15 = Reflect.apply(r5, r3, [r7, r4]);
      r4 = void 0;
      r14 = "SecurityError";
      r16 = r4;
      r3 = Reflect.construct(r6, [r15, r14]);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F6387 · setRequestHeader
  function make6387(env) {
    return H.capture(function setRequestHeader(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = this;
            r1 = env;
            r3 = r2.readyState;
            r0 = r1[3];
            if (!(r3 === r0)) { block = 272; continue; }
            r3 = r2.sent;
            if (r3) { block = 272; continue; }
            r4 = arg1;
            r9 = arg2;
            r7 = globalThis;
            r3 = H.globalValue("String");
            r0 = void 0;
            r5 = Reflect.apply(r3, r0, [r4]);
            r6 = r1[0];
            r3 = r1[1];
            r4 = r3[4];
            r4 = Reflect.apply(r6, r0, [r4]);
            r8 = r4.normalizeHeaderValue;
            r4 = H.globalValue("String");
            r4 = Reflect.apply(r4, r0, [r9]);
            r4 = Reflect.apply(r8, r0, [r4]);
            r8 = r3[4];
            r8 = Reflect.apply(r6, r0, [r8]);
            r8 = r8.isHeaderName;
            r8 = Reflect.apply(r8, r0, [r5]);
            if (!r8) { block = 141; continue; }
            r8 = r3[4];
            r8 = Reflect.apply(r6, r0, [r8]);
            r8 = r8.isHeaderValue;
            r8 = Reflect.apply(r8, r0, [r4]);
            if (r8) { block = 216; continue; }
          case 141:
            r8 = r3[1];
            r8 = Reflect.apply(r6, r0, [r8]);
            r10 = r8.DOMException;
            r7 = H.globalValue("HermesInternal");
            r11 = r7.concat;
            r12 = "' is not a valid header.";
            r14 = ": ";
            r16 = "[Worklets] Failed to execute 'setRequestHeader' on 'XMLHttpRequest': '";
            r15 = r5;
            r13 = r4;
            r15 = Reflect.apply(r11, r16, [r15, r14, r13, r12]);
            r8 = void 0;
            r14 = "SyntaxError";
            r16 = r8;
            r7 = Reflect.construct(r10, [r15, r14]);
            r7 = H.isObject(r7) ? r7 : r8;
            throw r7;
          case 216:
            r7 = r3[4];
            r7 = Reflect.apply(r6, r0, [r7]);
            r7 = r7.isForbiddenRequestHeader;
            r7 = Reflect.apply(r7, r0, [r5, r4]);
            if (r7) { block = 270; continue; }
            r3 = r3[4];
            r3 = Reflect.apply(r6, r0, [r3]);
            r3 = r3.combineHeader;
            r2 = r2.requestHeaders;
            r2 = Reflect.apply(r3, r0, [r2, r5, r4]);
            return r0;
          case 270:
            return r0;
          case 272:
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[1];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r4 = r1.DOMException;
            r2 = void 0;
            r14 = "InvalidStateError";
            r15 = "[Worklets] Failed to execute 'setRequestHeader' on 'XMLHttpRequest': the object's state must be OPENED.";
            r16 = r2;
            r1 = Reflect.construct(r4, [r15, r14]);
            r1 = H.isObject(r1) ? r1 : r2;
            throw r1;
        }
      }
    }, env);
  }

  // F6388 · getAllResponseHeaders
  function make6388(env) {
    return H.capture(function getAllResponseHeaders() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_sortAndCombineHeaders = value4.sortAndCombineHeaders;
      const get_responseHeaders = this.responseHeaders;
      return get_sortAndCombineHeaders(get_responseHeaders);
    }, env);
  }

  // F6389 · getResponseHeader
  function make6389(env) {
    return H.capture(function getResponseHeader(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_getHeader = value4.getHeader;
      const get_responseHeaders = this.responseHeaders;
      const global_String = H.globalValue("String");
      const value5 = global_String(arg1);
      return get_getHeader(get_responseHeaders, value5);
    }, env);
  }

  // F6390 · overrideMimeType
  function make6390(env) {
    return H.capture(function overrideMimeType(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = this;
      r2 = env;
      r4 = r3.readyState;
      r0 = r2[5];
      if (!(r4 >= r0)) {
        r5 = arg1;
        r4 = globalThis;
        r4 = H.globalValue("String");
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r5]);
        r3.mimeTypeOverride = r4;
        r1 = null;
        r3.responseTextValue = r1;
        return r0;
      }
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[1];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r5 = r2.DOMException;
      r3 = void 0;
      r6 = "InvalidStateError";
      r7 = "[Worklets] Failed to execute 'overrideMimeType' on 'XMLHttpRequest': the MIME type cannot be overridden once loading has started.";
      r8 = r3;
      r2 = Reflect.construct(r5, [r7, r6]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F6391 · send
  function make6391(env) {
    return H.capture(function send(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = this;
            r5 = env;
            r6 = H.scope(null);
            r6[2] = r10;
            r14 = globalThis;
            r7 = H.globalValue("globalThis");
            r9 = r7.__workletsNetworking;
            r2 = void 0;
            if (r9 === r2) { block = 957; continue; }
            r7 = r10.readyState;
            r3 = r5[3];
            if (!(r7 === r3)) { block = 907; continue; }
            r7 = r10.sent;
            if (r7) { block = 907; continue; }
            r3 = true;
            r10.sent = r3;
            r13 = r5[0];
            r8 = r5[1];
            r7 = r8[4];
            r7 = Reflect.apply(r13, r2, [r7]);
            r11 = r7.isSupportedRequestUrl;
            r7 = r10.url;
            r7 = Reflect.apply(r11, r2, [r7]);
            if (r7) { block = 166; continue; }
            r7 = r10.requestToken;
            r7 = H.inc(r7);
            r10.requestToken = r7;
            r6[1] = r7;
            r11 = r10.__dispatch;
            r7 = "loadstart";
            r7 = Reflect.apply(r11, r10, [r7]);
            r11 = H.globalValue("setTimeout");
            r7 = make20491(r6);
            r7 = Reflect.apply(r11, r2, [r7]);
            return r2;
          case 166:
            r11 = r10.method;
            r7 = "GET";
            if (r11 === r7) { block = 557; continue; }
            r11 = r10.method;
            r7 = "HEAD";
            if (r11 === r7) { block = 557; continue; }
            r12 = arg1;
            r3 = null;
            if (r12 === r3) { block = 553; continue; }
            if (r12 === r2) { block = 553; continue; }
            if (typeof r12 === "string") { block = 534; continue; }
            r7 = H.globalValue("ArrayBuffer");
            r4 = r12 instanceof r7;
            if (r4) { block = 519; continue; }
            r3 = r12 == r3;
            r7 = void 0;
            if (r3) { block = 260; continue; }
            r7 = r12.__getBytes;
          case 260:
            if (typeof r7 === "function") { block = 450; continue; }
            r7 = r8[6];
            r7 = Reflect.apply(r13, r2, [r7]);
            r7 = r7.FormData;
            r3 = r12 instanceof r7;
            if (r3) { block = 410; continue; }
            r11 = H.globalValue("ArrayBuffer");
            r7 = r11.isView;
            r7 = Reflect.apply(r7, r11, [r12]);
            r11 = {data: null};
            if (r7) { block = 339; continue; }
            r7 = H.globalValue("String");
            r7 = Reflect.apply(r7, r2, [r12]);
            r11.data = r7;
            r7 = r11;
            block = 555; continue;
          case 339:
            r15 = r8[5];
            r15 = Reflect.apply(r13, r2, [r15]);
            r15 = r15.toArrayBuffer;
            r19 = H.globalValue("Uint8Array");
            r22 = r12.buffer;
            r21 = r12.byteOffset;
            r20 = r12.byteLength;
            r16 = void 0;
            r23 = r16;
            r14 = Reflect.construct(r19, [r22, r21, r20]);
            r14 = H.isObject(r14) ? r14 : r16;
            r14 = Reflect.apply(r15, r2, [r14]);
            r11.data = r14;
            r7 = r11;
            block = 555; continue;
          case 410:
            r11 = r12.__encodeMultipart;
            r11 = Reflect.apply(r11, r12, []);
            r15 = r11.body;
            r14 = r11.contentType;
            r11 = {data: null, contentType: null};
            r11.data = r15;
            r11.contentType = r14;
            r7 = r11;
            block = 555; continue;
          case 450:
            r11 = {data: null, contentType: null};
            r14 = r8[5];
            r14 = Reflect.apply(r13, r2, [r14]);
            r15 = r14.toArrayBuffer;
            r14 = r12.__getBytes;
            r14 = Reflect.apply(r14, r12, []);
            r14 = Reflect.apply(r15, r2, [r14]);
            r11.data = r14;
            r16 = r12.type;
            r15 = "";
            r14 = void 0;
            if (r16 === r15) { block = 510; continue; }
            r14 = r12.type;
          case 510:
            r11.contentType = r14;
            r7 = r11;
            block = 555; continue;
          case 519:
            r11 = {data: null};
            r11.data = r12;
            r7 = r11;
            block = 555; continue;
          case 534:
            r11 = {data: null, contentType: "text/plain;charset=UTF-8"};
            r11.data = r12;
            r7 = r11;
            block = 555; continue;
          case 553:
            r7 = {};
          case 555:
            block = 567; continue;
          case 557:
            r7 = {data: void 0, contentType: void 0};
          case 567:
            r11 = r7.data;
            r15 = r7.contentType;
            r21 = r10.requestHeaders;
            r12 = [];
            r0 = 0;
            r22 = r12;
            r20 = 0;
            r1 = H.append(r22, r21, r20);
            if (r15 === r2) { block = 655; continue; }
            r7 = r8[4];
            r7 = Reflect.apply(r13, r2, [r7]);
            r14 = r7.hasHeader;
            r7 = "content-type";
            r7 = Reflect.apply(r14, r2, [r12, r7]);
            if (r7) { block = 655; continue; }
            r14 = r12.push;
            r7 = ["Content-Type"];
            r7[1] = r15;
            r7 = Reflect.apply(r14, r12, [r7]);
          case 655:
            r3 = r11 !== r2;
            r10.hasRequestBody = r3;
            if (typeof r11 === "string") { block = 698; continue; }
            r3 = null;
            r4 = r11 == r3;
            r7 = void 0;
            if (r4) { block = 690; continue; }
            r7 = r11.byteLength;
          case 690:
            if (!(r7 == r3)) { block = 696; continue; }
            r7 = 0;
          case 696:
            block = 723; continue;
          case 698:
            r8 = r8[3];
            r8 = Reflect.apply(r13, r2, [r8]);
            r8 = r8.utf8Encode;
            r8 = Reflect.apply(r8, r2, [r11]);
            r7 = r8.length;
          case 723:
            r10.requestBodyLength = r7;
            r7 = r10.requestToken;
            r7 = H.inc(r7);
            r10.requestToken = r7;
            r6[0] = r7;
            r8 = r9.sendRequest;
            r7 = {method: null, url: null, headers: null, body: null, timeoutMs: null, withCredentials: null};
            r13 = r10.method;
            r7.method = r13;
            r13 = r10.url;
            r7.url = r13;
            r7.headers = r12;
            r7.body = r11;
            r11 = r10.timeout;
            r7.timeoutMs = r11;
            r11 = r10.withCredentials;
            r7.withCredentials = r11;
            r6 = make20492(r6);
            r6 = Reflect.apply(r8, r9, [r7, r6]);
            r10.requestId = r6;
            r6 = r10.__dispatch;
            r9 = "loadstart";
            r6 = Reflect.apply(r6, r10, [r9]);
            r6 = r10.hasRequestBody;
            if (!r6) { block = 905; continue; }
            r8 = r10.upload;
            r7 = r8.__dispatch;
            r6 = {loaded: 0, total: null, lengthComputable: null};
            r11 = r10.requestBodyLength;
            r6.total = r11;
            r10 = r10.requestBodyLength;
            r3 = r10 > r0;
            r6.lengthComputable = r3;
            r6 = Reflect.apply(r7, r8, [r9, r6]);
          case 905:
            return r2;
          case 907:
            r7 = r5[0];
            r6 = r5[1];
            r6 = r6[1];
            r6 = Reflect.apply(r7, r2, [r6]);
            r9 = r6.DOMException;
            r7 = void 0;
            r21 = "InvalidStateError";
            r22 = "[Worklets] Failed to execute 'send' on 'XMLHttpRequest': the object's state must be OPENED.";
            r23 = r7;
            r6 = Reflect.construct(r9, [r22, r21]);
            r6 = H.isObject(r6) ? r6 : r7;
            throw r6;
          case 957:
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[1];
            r5 = Reflect.apply(r6, r2, [r5]);
            r8 = r5.DOMException;
            r6 = void 0;
            r21 = "InvalidStateError";
            r22 = "[Worklets] XMLHttpRequest is not available on this runtime.";
            r23 = r6;
            r5 = Reflect.construct(r8, [r22, r21]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
        }
      }
    }, env);
  }

  // F6392 · abort
  function make6392(env) {
    return H.capture(function abort() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = this;
      r3 = env;
      r4 = r2.terminate;
      r4 = Reflect.apply(r4, r2, []);
      r5 = r2.readyState;
      r0 = r3[3];
      if (!(!(r5 === r0))) {
        r5 = r2.sent;
        if (!(r5)) {
          r0 = void 0;
          return r0;
        }
      }
      if (r4) {
        r4 = r2.readyState;
        r0 = r3[2];
        if (!(r4 === r0)) {
          r4 = r2.readyState;
          r1 = r3[6];
          if (!(r4 === r1)) {
            r4 = r2.resetResponse;
            r4 = Reflect.apply(r4, r2, []);
            r4 = r2.setReadyState;
            r4 = Reflect.apply(r4, r2, [r1]);
            r4 = r2.settleUploadWithError;
            r5 = "abort";
            r4 = Reflect.apply(r4, r2, [r5]);
            r4 = r2.__dispatch;
            r4 = Reflect.apply(r4, r2, [r5]);
            r5 = r2.__dispatch;
            r4 = "loadend";
            r4 = Reflect.apply(r5, r2, [r4]);
            r4 = r2.readyState;
            if (!(!(r4 === r1))) {
              r2.readyState = r0;
            }
            r1 = void 0;
            return r1;
          }
          r4 = r2.resetResponse;
          r4 = Reflect.apply(r4, r2, []);
          r2.readyState = r0;
          r0 = void 0;
          return r0;
        }
      }
      r0 = r3[2];
      r2.readyState = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F6393 · handleNetworkingEvent
  function make6393(env) {
    return H.capture(function handleNetworkingEvent(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = this;
            r4 = env;
            r6 = arg1;
            r2 = arg2;
            r5 = "response";
            if (r5 === r6) { block = 356; continue; }
            r5 = "downloadProgress";
            if (r5 === r6) { block = 233; continue; }
            r5 = "uploadProgress";
            if (r5 === r6) { block = 155; continue; }
            r5 = "done";
            if (!(r5 === r6)) { block = 426; continue; }
            r1 = null;
            r3.requestId = r1;
            r8 = r2.body;
            r7 = r2.error;
            r6 = r2.message;
            r1 = void 0;
            if (!(r7 === r1)) { block = 138; continue; }
            r5 = r3.status;
            r0 = 0;
            if (r5 === r0) { block = 111; continue; }
            r5 = r3.handleResponseEndOfBody;
            r5 = Reflect.apply(r5, r3, [r8]);
            block = 426; continue;
          case 111:
            r9 = r3.handleRequestError;
            r8 = "The request completed without a response.";
            r5 = "network";
            r5 = Reflect.apply(r9, r3, [r5, r8]);
            block = 426; continue;
          case 138:
            r5 = r3.handleRequestError;
            r5 = Reflect.apply(r5, r3, [r7, r6]);
            block = 426; continue;
          case 155:
            r9 = r2.loaded;
            r5 = r2.total;
            r8 = r3.upload;
            r7 = r8.__dispatch;
            r6 = {loaded: null, total: null, lengthComputable: null};
            r6.loaded = r9;
            r0 = 0;
            r1 = r5 > r0;
            r9 = 0;
            if (!r1) { block = 206; continue; }
            r9 = r5;
          case 206:
            r6.total = r9;
            r1 = r5 > r0;
            r6.lengthComputable = r1;
            r5 = "progress";
            r5 = Reflect.apply(r7, r8, [r5, r6]);
            block = 426; continue;
          case 233:
            r8 = r2.loaded;
            r5 = r2.total;
            r3.downloadedBytes = r8;
            r6 = r3.readyState;
            r1 = r4[4];
            if (r6 === r1) { block = 283; continue; }
            r7 = r3.__dispatch;
            r6 = "readystatechange";
            r6 = Reflect.apply(r7, r3, [r6]);
            block = 298; continue;
          case 283:
            r6 = r3.setReadyState;
            r1 = r4[5];
            r6 = Reflect.apply(r6, r3, [r1]);
          case 298:
            r7 = r3.__dispatch;
            r6 = {loaded: null, total: null, lengthComputable: null};
            r6.loaded = r8;
            r0 = 0;
            r1 = r5 > r0;
            r8 = 0;
            if (!r1) { block = 332; continue; }
            r8 = r5;
          case 332:
            r6.total = r8;
            r1 = r5 > r0;
            r6.lengthComputable = r1;
            r5 = "progress";
            r5 = Reflect.apply(r7, r3, [r5, r6]);
            block = 426; continue;
          case 356:
            r7 = r2.status;
            r6 = r2.statusText;
            r5 = r2.headers;
            r2 = r2.url;
            r3.status = r7;
            r3.statusText = r6;
            r3.responseHeaders = r5;
            r3.responseURL = r2;
            r2 = r3.settleUploadWithSuccess;
            r2 = Reflect.apply(r2, r3, []);
            r2 = r3.setReadyState;
            r1 = r4[4];
            r2 = Reflect.apply(r2, r3, [r1]);
          case 426:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F6394 · handleRequestError
  function make6394(env) {
    return H.capture(function handleRequestError(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r4 = "timeout";
      if (!(r3 === r4)) {
        r1 = "error";
        r2 = "aborted";
        if (!(!(r3 === r2))) {
          r1 = "abort";
        }
        r4 = r1;
      }
      r3 = this;
      r2 = env;
      r5 = arg2;
      r1 = r3.resetResponse;
      r1 = Reflect.apply(r1, r3, []);
      r1 = r3.setReadyState;
      r0 = r2[6];
      r1 = Reflect.apply(r1, r3, [r0]);
      r1 = r3.settleUploadWithError;
      r1 = Reflect.apply(r1, r3, [r4]);
      r2 = r3.__dispatch;
      r1 = {message: null};
      r1.message = r5;
      r1 = Reflect.apply(r2, r3, [r4, r1]);
      r2 = r3.__dispatch;
      r1 = "loadend";
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F6395 · handleResponseEndOfBody
  function make6395(env) {
    return H.capture(function handleResponseEndOfBody(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arg1;
      r1 = null;
      if (!(!(r3 == r1))) {
        r4 = globalThis;
        r4 = H.globalValue("ArrayBuffer");
        r5 = void 0;
        r10 = 0;
        r11 = r5;
        r4 = Reflect.construct(r4, [r10]);
        r3 = H.isObject(r4) ? r4 : r5;
      }
      r6 = this;
      r6.responseBytes = r3;
      r6.responseTextValue = r1;
      r6.responseBlobValue = r1;
      r2 = void 0;
      r6.responseJsonValue = r2;
      r4 = globalThis;
      r8 = H.globalValue("Math");
      r7 = r8.max;
      r3 = r6.responseBytes;
      r5 = r3.byteLength;
      r3 = r6.downloadedBytes;
      r7 = Reflect.apply(r7, r8, [r5, r3]);
      r5 = r6.getResponseHeader;
      r3 = "content-length";
      r5 = Reflect.apply(r5, r6, [r3]);
      if (!(r5 === r1)) {
        r3 = H.globalValue("Number");
        r3 = Reflect.apply(r3, r2, [r5]);
      } else {
        r5 = H.globalValue("Number");
        r3 = r5.NaN;
      }
      r5 = H.globalValue("Number");
      r4 = r5.isInteger;
      r5 = Reflect.apply(r4, r5, [r3]);
      r0 = 0;
      r4 = r3;
      r3 = 0;
      if (r5) {
        r1 = r4 > r0;
        r3 = 0;
        if (r1) {
          r3 = r4;
        }
      }
      r4 = env;
      r5 = {loaded: null, total: null, lengthComputable: null};
      r5.loaded = r7;
      r5.total = r3;
      r1 = r3 > r0;
      r5.lengthComputable = r1;
      r3 = r6.settleUploadWithSuccess;
      r3 = Reflect.apply(r3, r6, []);
      r7 = r6.__dispatch;
      r3 = "progress";
      r3 = Reflect.apply(r7, r6, [r3, r5]);
      r3 = r6.setReadyState;
      r1 = r4[6];
      r3 = Reflect.apply(r3, r6, [r1]);
      r4 = r6.__dispatch;
      r3 = "load";
      r3 = Reflect.apply(r4, r6, [r3, r5]);
      r4 = r6.__dispatch;
      r3 = "loadend";
      r3 = Reflect.apply(r4, r6, [r3, r5]);
      return r2;
    }, env);
  }

  // F6396 · settleUploadWithSuccess
  function make6396(env) {
    return H.capture(function settleUploadWithSuccess() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = this;
      r3 = r2.hasRequestBody;
      if (r3) {
        r3 = r2.uploadSettled;
        if (!(r3)) {
          r1 = true;
          r2.uploadSettled = r1;
          r5 = {loaded: null, total: null, lengthComputable: null};
          r3 = r2.requestBodyLength;
          r5.loaded = r3;
          r3 = r2.requestBodyLength;
          r5.total = r3;
          r3 = r2.requestBodyLength;
          r0 = 0;
          r1 = r3 > r0;
          r5.lengthComputable = r1;
          r6 = r2.upload;
          r4 = r6.__dispatch;
          r3 = "progress";
          r3 = Reflect.apply(r4, r6, [r3, r5]);
          r6 = r2.upload;
          r4 = r6.__dispatch;
          r3 = "load";
          r3 = Reflect.apply(r4, r6, [r3, r5]);
          r4 = r2.upload;
          r3 = r4.__dispatch;
          r2 = "loadend";
          r2 = Reflect.apply(r3, r4, [r2, r5]);
          r1 = void 0;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F6397 · settleUploadWithError
  function make6397(env) {
    return H.capture(function settleUploadWithError(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = this;
      r2 = r1.hasRequestBody;
      if (r2) {
        r2 = r1.uploadSettled;
        if (!(r2)) {
          r4 = arg1;
          r0 = true;
          r1.uploadSettled = r0;
          r3 = r1.upload;
          r2 = r3.__dispatch;
          r2 = Reflect.apply(r2, r3, [r4]);
          r3 = r1.upload;
          r2 = r3.__dispatch;
          r1 = "loadend";
          r1 = Reflect.apply(r2, r3, [r1]);
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F6398 · getResponseText
  function make6398(env) {
    return H.capture(function getResponseText() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = this;
      r4 = r3.responseTextValue;
      r2 = null;
      if (!(!(r4 === r2))) {
        r4 = env;
        r8 = r3.responseBytes;
        r10 = r4[0];
        r9 = r4[1];
        r4 = r9[4];
        r1 = void 0;
        r4 = Reflect.apply(r10, r1, [r4]);
        r5 = r4.extractCharset;
        r4 = r3.mimeTypeOverride;
        r7 = Reflect.apply(r5, r1, [r4]);
        if (!(!(r7 == r2))) {
          r4 = r9[4];
          r4 = Reflect.apply(r10, r1, [r4]);
          r5 = r4.extractCharset;
          r6 = r3.getResponseHeader;
          r4 = "content-type";
          r4 = Reflect.apply(r6, r3, [r4]);
          r7 = Reflect.apply(r5, r1, [r4]);
        }
        r6 = "";
        r4 = r6;
        if (!(r8 === r2)) {
          r5 = r8.byteLength;
          r0 = 0;
          r4 = r6;
          if (!(r5 === r0)) {
            r5 = globalThis;
            r6 = H.globalValue("globalThis");
            r6 = r6.__workletsNetworking;
            if (!(!(r6 === r1))) {
              r9 = r9[3];
              r9 = Reflect.apply(r10, r1, [r9]);
              r9 = r9.utf8Decode;
              r5 = H.globalValue("Uint8Array");
              r10 = void 0;
              r13 = r10;
              r12 = r8;
              r5 = Reflect.construct(r5, [r12]);
              r5 = H.isObject(r5) ? r5 : r10;
              r4 = Reflect.apply(r9, r1, [r5]);
            } else {
              r5 = r6.decodeText;
              r4 = Reflect.apply(r5, r6, [r8, r7]);
            }
          }
        }
        r3.responseTextValue = r4;
      }
      r3 = r3.responseTextValue;
      return r3;
    }, env);
  }

  // F6399 · resetResponse
  function make6399(env) {
    return H.capture(function resetResponse() {
      "use strict";
      this.status = 0;
      this.statusText = "";
      this.responseURL = "";
      this.downloadedBytes = 0;
      const value = [];
      this.responseHeaders = value;
      this.responseBytes = null;
      this.responseTextValue = null;
      this.responseBlobValue = null;
      this.responseJsonValue = void 0;
      return void 0;
    }, env);
  }

  // F6400 · terminate
  function make6400(env) {
    return H.capture(function terminate() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = this;
      r2 = r1.requestToken;
      r2 = H.inc(r2);
      r1.requestToken = r2;
      r2 = r1.requestId;
      r0 = null;
      if (!(r2 === r0)) {
        r2 = globalThis;
        r2 = H.globalValue("globalThis");
        r4 = r2.__workletsNetworking;
        if (!(r4 == r0)) {
          r3 = r4.abortRequest;
          r2 = r1.requestId;
          r2 = Reflect.apply(r3, r4, [r2]);
        }
        r1.requestId = r0;
        r0 = true;
        return r0;
      }
      r1 = r1.sent;
      return r1;
    }, env);
  }

  // F6401 · setReadyState
  function make6401(env) {
    return H.capture(function setReadyState(arg1) {
      "use strict";
      this.readyState = arg1;
      const get___dispatch = this.__dispatch;
      Reflect.apply(get___dispatch, this, ["readystatechange"]);
      return void 0;
    }, env);
  }

  // F20491
  function make20491(env) {
    return H.capture(function fn20491() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = r1[1];
      r4 = r1[2];
      r1 = r4.requestToken;
      if (!(!(r2 === r1))) {
        r3 = r4.handleRequestError;
        r6 = r4.url;
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r5 = r1.concat;
        r2 = "'.";
        r1 = "Only http and https URLs are supported, got '";
        r2 = Reflect.apply(r5, r1, [r6, r2]);
        r1 = "network";
        r1 = Reflect.apply(r3, r4, [r1, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F20492
  function make20492(env) {
    return H.capture(function fn20492(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[0];
      r4 = r1[2];
      r1 = r4.requestToken;
      if (!(!(r2 === r1))) {
        r1 = r4.requestId;
        r0 = null;
        if (!(r1 === r0)) {
          r3 = arg1;
          r2 = arg2;
          r1 = r4.handleNetworkingEvent;
          r1 = Reflect.apply(r1, r4, [r3, r2]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make688(void 0);
};
