// Metro 161 · WHATWGFetch
module.exports = function(H) {
  // F162
  function make162(env) {
    return H.capture(function module161(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = H.scope(env);
            r2 = global;
            r1[0] = r2;
            r2 = exports;
            r1 = make4278(r1);
            if (!(typeof r2 === "object")) { block = 37; continue; }
            r3 = moduleRecord;
            if (!(typeof r3 === "undefined")) { block = 113; continue; }
          case 37:
            r3 = globalThis;
            r4 = r3.define;
            if (!(typeof r4 === "function")) { block = 68; continue; }
            r4 = H.globalValue("define");
            r4 = r4.amd;
            if (r4) { block = 87; continue; }
          case 68:
            r5 = H.thisArg(this);
            r4 = {};
            r5.WHATWGFetch = r4;
            r0 = void 0;
            r0 = Reflect.apply(r1, r0, [r4]);
            block = 120; continue;
          case 87:
            r4 = H.globalValue("define");
            r0 = void 0;
            r3 = ["exports"];
            r3 = Reflect.apply(r4, r0, [r3, r1]);
            block = 120; continue;
          case 113:
            r0 = void 0;
            r0 = Reflect.apply(r1, r0, [r2]);
          case 120:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F4278
  function make4278(env) {
    return H.capture(function fn4278(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = H.scope(null);
              r5 = arg1;
              r2[0] = r5;
              r6 = make19468(r2);
              r2[5] = r6;
              r0 = void 0;
              r1 = make19469(r0);
              r2[6] = r1;
              r4 = make19471(r2);
              r2[8] = r4;
              r1 = make19472(r0);
              r2[9] = r1;
              r3 = make19473(r2);
              r2[10] = r3;
              r1 = globalThis;
              r8 = r1.globalThis;
              r7 = !(typeof r8 === "undefined");
              if (typeof r8 === "undefined") { block = 86; continue; }
              r7 = H.globalValue("globalThis");
            case 86:
              handler = -1;
              if (r7) { block = 117; continue; }
              r9 = r1.self;
              r8 = !(typeof r9 === "undefined");
              if (typeof r9 === "undefined") { block = 114; continue; }
              r8 = H.globalValue("self");
            case 114:
              handler = -1;
              r7 = r8;
            case 117:
              handler = -1;
              if (r7) { block = 146; continue; }
              r8 = env;
              r9 = r8[0];
              r8 = !(typeof r9 === "undefined");
              if (typeof r9 === "undefined") { block = 143; continue; }
              r8 = r9;
            case 143:
              handler = -1;
              r7 = r8;
            case 146:
              handler = -1;
              if (r7) { block = 151; continue; }
              r7 = {};
            case 151:
              handler = -1;
              r2[1] = r7;
              r8 = {searchParams: null, iterable: null, blob: null, formData: null, arrayBuffer: null};
              r9 = "URLSearchParams";
              r9 = r9 in r7;
              r8.searchParams = r9;
              r9 = "Symbol";
              r9 = r9 in r7;
              if (!r9) { block = 202; continue; }
              r11 = H.globalValue("Symbol");
              r10 = "iterator";
              r9 = r10 in r11;
            case 202:
              handler = -1;
              r8.iterable = r9;
              r9 = "FileReader";
              r9 = r9 in r7;
              if (!r9) { block = 225; continue; }
              r10 = "Blob";
              r9 = r10 in r7;
            case 225:
              handler = -1;
              if (!r9) { block = 239; continue; }
              r11 = 0;
              r10 = make19475(r0);
              r9 = Reflect.apply(r10, r11, []);
            case 239:
              handler = -1;
              r8.blob = r9;
              r9 = "FormData";
              r9 = r9 in r7;
              r8.formData = r9;
              r9 = "ArrayBuffer";
              r9 = r9 in r7;
              r8.arrayBuffer = r9;
              r2[2] = r8;
              r9 = r8.arrayBuffer;
              if (!r9) { block = 318; continue; }
              r9 = ["[object Int8Array]", "[object Uint8Array]", "[object Uint8ClampedArray]", "[object Int16Array]", "[object Uint16Array]", "[object Int32Array]", "[object Uint32Array]", "[object Float32Array]", "[object Float64Array]"];
              r2[3] = r9;
              r9 = H.globalValue("ArrayBuffer");
              r9 = r9.isView;
              if (r9) { block = 314; continue; }
              r9 = make19476(r2);
            case 314:
              handler = -1;
              r2[4] = r9;
            case 318:
              handler = -1;
              r10 = r6.prototype;
              r9 = make19477(r0);
              r10.append = r9;
              r10 = r6.prototype;
              r9 = make19478(r0);
              r10.delete = r9;
              r10 = r6.prototype;
              r9 = make19479(r0);
              r10.get = r9;
              r10 = r6.prototype;
              r9 = make19480(r0);
              r10.has = r9;
              r10 = r6.prototype;
              r9 = make19481(r0);
              r10.set = r9;
              r10 = r6.prototype;
              r9 = make19482(r0);
              r10.forEach = r9;
              r10 = r6.prototype;
              r9 = make19483(r2);
              r10.keys = r9;
              r10 = r6.prototype;
              r9 = make19484(r2);
              r10.values = r9;
              r10 = r6.prototype;
              r9 = make19485(r2);
              r10.entries = r9;
              r8 = r8.iterable;
              if (!r8) { block = 502; continue; }
              r10 = r6.prototype;
              r8 = H.globalValue("Symbol");
              r9 = r8.iterator;
              r8 = r6.prototype;
              r8 = r8.entries;
              r10[r9] = r8;
            case 502:
              handler = -1;
              r9 = make19470(r2);
              r8 = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
              r2[7] = r8;
              r10 = r4.prototype;
              r8 = make19486(r2);
              r10.clone = r8;
              r10 = r9.call;
              r8 = r4.prototype;
              if (r10 === Function.prototype.call) { block = 558; continue; }
              r10 = Reflect.apply(r10, r9, [r8]);
              block = 562; continue;
            case 558:
              handler = -1;
              r8 = Reflect.apply(r9, r8, []);
            case 562:
              handler = -1;
              r10 = r9.call;
              r8 = r3.prototype;
              if (r10 === Function.prototype.call) { block = 583; continue; }
              r10 = Reflect.apply(r10, r9, [r8]);
              block = 587; continue;
            case 583:
              handler = -1;
              r8 = Reflect.apply(r9, r8, []);
            case 587:
              handler = -1;
              r9 = r3.prototype;
              r8 = make19487(r2);
              r9.clone = r8;
              r8 = make19488(r2);
              r3.error = r8;
              r8 = [301, 302, 303, 307, 308];
              r2[11] = r8;
              r8 = make19489(r2);
              r3.redirect = r8;
              r8 = r7.DOMException;
              r5.DOMException = r8;
              handler = 667;
              r9 = r5.DOMException;
              r15 = void 0;
              r8 = Reflect.construct(r9, []);
              block = 742; continue;
            case 667:
              handler = -1;
              r8 = caught;
              r8 = make19490(r0);
              r5.DOMException = r8;
              r9 = r5.DOMException;
              r11 = H.globalValue("Object");
              r10 = r11.create;
              r8 = H.globalValue("Error");
              r8 = r8.prototype;
              r8 = Reflect.apply(r10, r11, [r8]);
              r9.prototype = r8;
              r8 = r5.DOMException;
              r9 = r8.prototype;
              r8 = r5.DOMException;
              r9.constructor = r8;
            case 742:
              handler = -1;
              r2 = make19474(r2);
              r8 = true;
              r2.polyfill = r8;
              r8 = r7.fetch;
              if (r8) { block = 790; continue; }
              r7.fetch = r2;
              r7.Headers = r6;
              r7.Request = r4;
              r7.Response = r3;
            case 790:
              handler = -1;
              r5.Headers = r6;
              r5.Request = r4;
              r5.Response = r3;
              r5.fetch = r2;
              r4 = H.globalValue("Object");
              r3 = r4.defineProperty;
              r2 = "__esModule";
              r1 = {value: true};
              r1 = Reflect.apply(r3, r4, [r5, r2, r1]);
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

  // F19468 · Headers
  function make19468(env) {
    return H.capture(function Headers(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = this;
            r1 = H.scope(null);
            r3 = arg1;
            r1[0] = r3;
            r2 = {};
            r4.map = r2;
            r2 = env;
            r2 = r2[5];
            r0 = r3 instanceof r2;
            if (r0) { block = 117; continue; }
            r2 = globalThis;
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r5 = Reflect.apply(r5, r6, [r3]);
            if (r5) { block = 97; continue; }
            if (!r3) { block = 135; continue; }
            r5 = H.globalValue("Object");
            r2 = r5.getOwnPropertyNames;
            r5 = Reflect.apply(r2, r5, [r3]);
            r2 = r5.forEach;
            r1 = make30463(r1);
            r1 = Reflect.apply(r2, r5, [r1, r4]);
            block = 135; continue;
          case 97:
            r2 = r3.forEach;
            r0 = void 0;
            r1 = make30462(r0);
            r1 = Reflect.apply(r2, r3, [r1, r4]);
            block = 135; continue;
          case 117:
            r2 = r3.forEach;
            r0 = void 0;
            r1 = make30461(r0);
            r1 = Reflect.apply(r2, r3, [r1, r4]);
          case 135:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F19469 · readBlobAsArrayBuffer
  function make19469(env) {
    return H.capture(function readBlobAsArrayBuffer(arg1) {
      "use strict";
      const global_FileReader = H.globalValue("FileReader");
      const value = Reflect.construct(global_FileReader, []);
      const value2 = H.isObject(value) ? value : void 0;
      const scope = H.scope(env);
      scope[0] = value2;
      const global_Promise = H.globalValue("Promise");
      const value3 = make30464(scope);
      const value4 = Reflect.construct(global_Promise, [value3]);
      const get_readAsArrayBuffer = value2.readAsArrayBuffer;
      Reflect.apply(get_readAsArrayBuffer, value2, [arg1]);
      return H.isObject(value4) ? value4 : void 0;
    }, env);
  }

  // F19470 · Body
  function make19470(env) {
    return H.capture(function Body() {
      "use strict";
      var r0, r1, r2, r3, r4;
      r1 = this;
      r2 = env;
      r0 = false;
      r1.bodyUsed = r0;
      r3 = make30465(r2);
      r1._initBody = r3;
      r3 = r2[2];
      r4 = r3.blob;
      if (r4) {
        r0 = void 0;
        r4 = make30466(r0);
        r1.blob = r4;
      }
      r4 = make30467(r2);
      r1.arrayBuffer = r4;
      r0 = void 0;
      r4 = make30468(r0);
      r1.text = r4;
      r3 = r3.formData;
      if (r3) {
        r2 = make30469(r2);
        r1.formData = r2;
      }
      r2 = make30470(r0);
      r1.json = r2;
      return r1;
    }, env);
  }

  // F19471 · Request
  function make19471(env) {
    return H.capture(function Request(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = this;
            r5 = env;
            r4 = r5[8];
            r1 = r3 instanceof r4;
            if (r1) { block = 48; continue; }
            r2 = globalThis;
            r7 = H.globalValue("TypeError");
            r6 = void 0;
            r15 = "Please use the \"new\" operator, this DOM object constructor cannot be called as a function.";
            r16 = r6;
            r2 = Reflect.construct(r7, [r15]);
            r2 = H.isObject(r2) ? r2 : r6;
            throw r2;
          case 48:
            r2 = arg2;
            if (r2) { block = 56; continue; }
            r2 = {};
          case 56:
            r7 = arg1;
            r8 = r2.body;
            r1 = r7 instanceof r4;
            if (r1) { block = 100; continue; }
            r4 = globalThis;
            r4 = H.globalValue("String");
            r1 = void 0;
            r4 = Reflect.apply(r4, r1, [r7]);
            r3.url = r4;
            r6 = r8;
            block = 359; continue;
          case 100:
            r4 = r7.bodyUsed;
            if (r4) { block = 1066; continue; }
            r4 = r7.url;
            r3.url = r4;
            r4 = r7.credentials;
            r3.credentials = r4;
            r4 = r2.headers;
            if (r4) { block = 291; continue; }
            r10 = r5[5];
            r11 = r7.headers;
            r4 = r10.prototype;
            r4 = H.objectOf(r4);
            r9 = H.scope(null);
            r9[0] = r11;
            r12 = {};
            r4.map = r12;
            r1 = r11 instanceof r10;
            if (r1) { block = 267; continue; }
            r10 = globalThis;
            r13 = H.globalValue("Array");
            r12 = r13.isArray;
            r12 = Reflect.apply(r12, r13, [r11]);
            if (r12) { block = 247; continue; }
            if (!r11) { block = 285; continue; }
            r12 = H.globalValue("Object");
            r10 = r12.getOwnPropertyNames;
            r12 = Reflect.apply(r10, r12, [r11]);
            r10 = r12.forEach;
            r9 = make30463(r9);
            r9 = Reflect.apply(r10, r12, [r9, r4]);
            block = 285; continue;
          case 247:
            r10 = r11.forEach;
            r1 = void 0;
            r9 = make30462(r1);
            r9 = Reflect.apply(r10, r11, [r9, r4]);
            block = 285; continue;
          case 267:
            r10 = r11.forEach;
            r1 = void 0;
            r9 = make30461(r1);
            r9 = Reflect.apply(r10, r11, [r9, r4]);
          case 285:
            r3.headers = r4;
          case 291:
            r4 = r7.method;
            r3.method = r4;
            r4 = r7.mode;
            r3.mode = r4;
            r4 = r7.signal;
            r3.signal = r4;
            r6 = r8;
            if (r8) { block = 359; continue; }
            r4 = r7._bodyInit;
            r1 = null;
            r6 = r8;
            if (r4 == r1) { block = 359; continue; }
            r6 = r7._bodyInit;
            r1 = true;
            r7.bodyUsed = r1;
          case 359:
            r4 = r2.credentials;
            if (r4) { block = 374; continue; }
            r4 = r3.credentials;
          case 374:
            if (r4) { block = 383; continue; }
            r4 = "same-origin";
          case 383:
            r3.credentials = r4;
            r4 = r2.headers;
            if (r4) { block = 408; continue; }
            r4 = r3.headers;
            if (r4) { block = 553; continue; }
          case 408:
            r8 = r5[5];
            r9 = r2.headers;
            r4 = r8.prototype;
            r4 = H.objectOf(r4);
            r7 = H.scope(null);
            r7[0] = r9;
            r10 = {};
            r4.map = r10;
            r1 = r9 instanceof r8;
            if (r1) { block = 529; continue; }
            r8 = globalThis;
            r11 = H.globalValue("Array");
            r10 = r11.isArray;
            r10 = Reflect.apply(r10, r11, [r9]);
            if (r10) { block = 509; continue; }
            if (!r9) { block = 547; continue; }
            r10 = H.globalValue("Object");
            r8 = r10.getOwnPropertyNames;
            r10 = Reflect.apply(r8, r10, [r9]);
            r8 = r10.forEach;
            r7 = make30463(r7);
            r7 = Reflect.apply(r8, r10, [r7, r4]);
            block = 547; continue;
          case 509:
            r8 = r9.forEach;
            r1 = void 0;
            r7 = make30462(r1);
            r7 = Reflect.apply(r8, r9, [r7, r4]);
            block = 547; continue;
          case 529:
            r8 = r9.forEach;
            r1 = void 0;
            r7 = make30461(r1);
            r7 = Reflect.apply(r8, r9, [r7, r4]);
          case 547:
            r3.headers = r4;
          case 553:
            r4 = r2.method;
            if (r4) { block = 566; continue; }
            r4 = r3.method;
          case 566:
            if (r4) { block = 575; continue; }
            r4 = "GET";
          case 575:
            r7 = r4.toUpperCase;
            r7 = Reflect.apply(r7, r4, []);
            r9 = r5[7];
            r8 = r9.indexOf;
            r8 = Reflect.apply(r8, r9, [r7]);
            r0 = -1;
            if (!(r8 > r0)) { block = 612; continue; }
            r4 = r7;
          case 612:
            r3.method = r4;
            r4 = r2.mode;
            if (r4) { block = 631; continue; }
            r4 = r3.mode;
          case 631:
            if (r4) { block = 636; continue; }
            r4 = null;
          case 636:
            r3.mode = r4;
            r4 = r2.signal;
            if (r4) { block = 655; continue; }
            r4 = r3.signal;
          case 655:
            if (r4) { block = 706; continue; }
            r7 = r5[1];
            r5 = "AbortController";
            r1 = r5 in r7;
            r5 = void 0;
            if (!r1) { block = 703; continue; }
            r7 = globalThis;
            r7 = H.globalValue("AbortController");
            r8 = void 0;
            r16 = r8;
            r7 = Reflect.construct(r7, []);
            r7 = H.isObject(r7) ? r7 : r8;
            r5 = r7.signal;
          case 703:
            r4 = r5;
          case 706:
            r3.signal = r4;
            r1 = null;
            r3.referrer = r1;
            r4 = r3.method;
            r5 = "GET";
            if (r4 === r5) { block = 752; continue; }
            r7 = r3.method;
            r4 = "HEAD";
            if (!(r7 === r4)) { block = 758; continue; }
          case 752:
            if (r6) { block = 1035; continue; }
          case 758:
            r4 = r3._initBody;
            r4 = Reflect.apply(r4, r3, [r6]);
            r4 = r3.method;
            if (r4 === r5) { block = 796; continue; }
            r5 = r3.method;
            r4 = "HEAD";
            if (!(r5 === r4)) { block = 1031; continue; }
          case 796:
            r5 = r2.cache;
            r4 = "no-store";
            if (r5 === r4) { block = 831; continue; }
            r4 = r2.cache;
            r2 = "no-cache";
            if (!(r4 === r2)) { block = 1031; continue; }
          case 831:
            r6 = new RegExp("([?&])_=[^&]*", "");
            r4 = r6.test;
            r2 = r3.url;
            r2 = Reflect.apply(r4, r6, [r2]);
            r5 = r3.url;
            if (r2) { block = 971; continue; }
            r7 = new RegExp("\\?", "");
            r4 = r7.test;
            r2 = r3.url;
            r2 = Reflect.apply(r4, r7, [r2]);
            r7 = "?";
            if (!r2) { block = 912; continue; }
            r7 = "&";
          case 912:
            r2 = globalThis;
            r2 = H.globalValue("Date");
            r4 = void 0;
            r16 = r4;
            r2 = Reflect.construct(r2, []);
            r4 = H.isObject(r2) ? r2 : r4;
            r2 = r4.getTime;
            r4 = Reflect.apply(r2, r4, []);
            r2 = "_=";
            r2 = r7 + r2;
            r2 = r2 + r4;
            r2 = r5 + r2;
            r3.url = r2;
            block = 1031; continue;
          case 971:
            r4 = r5.replace;
            r2 = globalThis;
            r2 = H.globalValue("Date");
            r7 = void 0;
            r16 = r7;
            r2 = Reflect.construct(r2, []);
            r7 = H.isObject(r2) ? r2 : r7;
            r2 = r7.getTime;
            r7 = Reflect.apply(r2, r7, []);
            r2 = "$1_=";
            r2 = r2 + r7;
            r2 = Reflect.apply(r4, r5, [r6, r2]);
            r3.url = r2;
          case 1031:
            r1 = void 0;
            return r1;
          case 1035:
            r2 = globalThis;
            r4 = H.globalValue("TypeError");
            r3 = void 0;
            r15 = "Body not allowed for GET or HEAD requests";
            r16 = r3;
            r2 = Reflect.construct(r4, [r15]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
          case 1066:
            r2 = globalThis;
            r4 = H.globalValue("TypeError");
            r3 = void 0;
            r15 = "Already read";
            r16 = r3;
            r2 = Reflect.construct(r4, [r15]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
        }
      }
    }, env);
  }

  // F19472 · decode
  function make19472(env) {
    return H.capture(function decode(arg1) {
      "use strict";
      const scope = H.scope(env);
      const global_FormData = H.globalValue("FormData");
      const value = Reflect.construct(global_FormData, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[0] = value2;
      const get_trim = arg1.trim;
      const value3 = Reflect.apply(get_trim, arg1, []);
      const get_split = value3.split;
      const value4 = Reflect.apply(get_split, value3, ["&"]);
      const get_forEach = value4.forEach;
      const value5 = make30471(scope);
      Reflect.apply(get_forEach, value4, [value5]);
      return value2;
    }, env);
  }

  // F19473 · Response
  function make19473(env) {
    return H.capture(function Response(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = this;
            r8 = env;
            r5 = r8[10];
            r3 = r7 instanceof r5;
            if (r3) { block = 48; continue; }
            r5 = globalThis;
            r9 = H.globalValue("TypeError");
            r6 = void 0;
            r15 = "Please use the \"new\" operator, this DOM object constructor cannot be called as a function.";
            r16 = r6;
            r5 = Reflect.construct(r9, [r15]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 48:
            r5 = arg2;
            if (r5) { block = 56; continue; }
            r5 = {};
          case 56:
            r6 = "default";
            r7.type = r6;
            r9 = r5.status;
            r0 = 200;
            r3 = void 0;
            r6 = r0;
            if (r9 === r3) { block = 88; continue; }
            r6 = r5.status;
          case 88:
            r7.status = r6;
            r6 = r7.status;
            if (r6 < r0) { block = 363; continue; }
            r6 = r7.status;
            r1 = 599;
            if (r6 > r1) { block = 363; continue; }
            r6 = r7.status;
            r2 = r6 >= r0;
            if (!r2) { block = 151; continue; }
            r6 = r7.status;
            r0 = 300;
            r2 = r6 < r0;
          case 151:
            r7.ok = r2;
            r10 = r5.statusText;
            r6 = "";
            r9 = r6;
            if (r10 === r3) { block = 183; continue; }
            r10 = r5.statusText;
            r9 = r10 + "";
          case 183:
            r7.statusText = r9;
            r10 = r8[5];
            r11 = r5.headers;
            r8 = r10.prototype;
            r8 = H.objectOf(r8);
            r9 = H.scope(null);
            r9[0] = r11;
            r12 = {};
            r8.map = r12;
            r2 = r11 instanceof r10;
            if (r2) { block = 308; continue; }
            r10 = globalThis;
            r13 = H.globalValue("Array");
            r12 = r13.isArray;
            r12 = Reflect.apply(r12, r13, [r11]);
            if (r12) { block = 290; continue; }
            if (!r11) { block = 324; continue; }
            r12 = H.globalValue("Object");
            r10 = r12.getOwnPropertyNames;
            r12 = Reflect.apply(r10, r12, [r11]);
            r10 = r12.forEach;
            r9 = make30463(r9);
            r9 = Reflect.apply(r10, r12, [r9, r8]);
            block = 324; continue;
          case 290:
            r10 = r11.forEach;
            r9 = make30462(r3);
            r9 = Reflect.apply(r10, r11, [r9, r8]);
            block = 324; continue;
          case 308:
            r10 = r11.forEach;
            r9 = make30461(r3);
            r9 = Reflect.apply(r10, r11, [r9, r8]);
          case 324:
            r7.headers = r8;
            r5 = r5.url;
            if (r5) { block = 341; continue; }
            r5 = r6;
          case 341:
            r6 = arg1;
            r7.url = r5;
            r5 = r7._initBody;
            r5 = Reflect.apply(r5, r7, [r6]);
            return r3;
          case 363:
            r5 = globalThis;
            r7 = H.globalValue("RangeError");
            r6 = void 0;
            r15 = "Failed to construct 'Response': The status provided (0) is outside the range [200, 599].";
            r16 = r6;
            r5 = Reflect.construct(r7, [r15]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
        }
      }
    }, env);
  }

  // F19474 · fetch
  function make19474(env) {
    return H.capture(function fetch(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const global_Promise = H.globalValue("Promise");
      const value = make30474(scope);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F19475
  function make19475(env) {
    return H.capture(function fn19475() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 20;
              r0 = globalThis;
              r1 = H.globalValue("Blob");
              r2 = void 0;
              r0 = Reflect.construct(r1, []);
              handler = -1;
              r0 = true;
              return r0;
            case 20:
              handler = -1;
              r0 = caught;
              r0 = false;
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

  // F19476
  function make19476(env) {
    return H.capture(function fn19476(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r7 = arg1;
      r2 = r7;
      if (r2) {
        r3 = env;
        r5 = r3[3];
        r4 = r5.indexOf;
        r3 = globalThis;
        r3 = H.globalValue("Object");
        r3 = r3.prototype;
        r6 = r3.toString;
        r3 = r6.call;
        if (!(r3 === Function.prototype.call)) {
          r3 = Reflect.apply(r3, r6, [r7]);
        } else {
          r3 = Reflect.apply(r6, r7, []);
        }
        r3 = Reflect.apply(r4, r5, [r3]);
        r0 = -1;
        r2 = r3 > r0;
      }
      return r2;
    }, env);
  }

  // F19477
  function make19477(env) {
    return H.capture(function fn19477(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r2 = r3;
      if (!(typeof r2 === "string")) {
        r1 = globalThis;
        r1 = H.globalValue("String");
        r0 = void 0;
        r2 = Reflect.apply(r1, r0, [r3]);
      }
      r3 = new RegExp("[^a-z0-9\\-#$%&'*+.^_`|~!]", "i");
      r1 = r3.test;
      r1 = Reflect.apply(r1, r3, [r2]);
      if (!(r1)) {
        r1 = "";
        if (!(r2 === r1)) {
          r3 = arg2;
          r1 = r2.toLowerCase;
          r4 = Reflect.apply(r1, r2, []);
          r6 = r3;
          if (!(typeof r6 === "string")) {
            r1 = globalThis;
            r1 = H.globalValue("String");
            r0 = void 0;
            r6 = Reflect.apply(r1, r0, [r3]);
          }
          r1 = this;
          r3 = r1.map;
          r7 = r3[r4];
          r3 = r1.map;
          r1 = r6;
          if (r7) {
            r5 = ", ";
            r5 = r7 + r5;
            r1 = r5 + r6;
          }
          r3[r4] = r1;
          r0 = void 0;
          return r0;
        }
      }
      r1 = globalThis;
      r3 = H.globalValue("TypeError");
      r1 = "Invalid character in header field name: \"";
      r4 = r1 + r2;
      r2 = void 0;
      r1 = "\"";
      r8 = r4 + r1;
      r9 = r2;
      r1 = Reflect.construct(r3, [r8]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F19478
  function make19478(env) {
    return H.capture(function fn19478(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = this;
      r3 = r1.map;
      r2 = r4;
      if (!(typeof r2 === "string")) {
        r1 = globalThis;
        r1 = H.globalValue("String");
        r0 = void 0;
        r2 = Reflect.apply(r1, r0, [r4]);
      }
      r4 = new RegExp("[^a-z0-9\\-#$%&'*+.^_`|~!]", "i");
      r1 = r4.test;
      r1 = Reflect.apply(r1, r4, [r2]);
      if (!(r1)) {
        r1 = "";
        if (!(r2 === r1)) {
          r1 = r2.toLowerCase;
          r1 = Reflect.apply(r1, r2, []);
          r0 = delete r3[r1];
          r0 = void 0;
          return r0;
        }
      }
      r1 = globalThis;
      r3 = H.globalValue("TypeError");
      r1 = "Invalid character in header field name: \"";
      r4 = r1 + r2;
      r2 = void 0;
      r1 = "\"";
      r5 = r4 + r1;
      r6 = r2;
      r1 = Reflect.construct(r3, [r5]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F19479
  function make19479(env) {
    return H.capture(function fn19479(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r2 = r3;
      if (!(typeof r2 === "string")) {
        r1 = globalThis;
        r1 = H.globalValue("String");
        r0 = void 0;
        r2 = Reflect.apply(r1, r0, [r3]);
      }
      r3 = new RegExp("[^a-z0-9\\-#$%&'*+.^_`|~!]", "i");
      r1 = r3.test;
      r1 = Reflect.apply(r1, r3, [r2]);
      if (!(r1)) {
        r1 = "";
        if (!(r2 === r1)) {
          r3 = this;
          r1 = r2.toLowerCase;
          r4 = Reflect.apply(r1, r2, []);
          r1 = r3.has;
          r5 = Reflect.apply(r1, r3, [r4]);
          r1 = null;
          if (r5) {
            r3 = r3.map;
            r1 = r3[r4];
          }
          return r1;
        }
      }
      r1 = globalThis;
      r3 = H.globalValue("TypeError");
      r1 = "Invalid character in header field name: \"";
      r4 = r1 + r2;
      r2 = void 0;
      r1 = "\"";
      r6 = r4 + r1;
      r7 = r2;
      r1 = Reflect.construct(r3, [r6]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F19480
  function make19480(env) {
    return H.capture(function fn19480(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r1 = this;
      r4 = r1.map;
      r3 = r4.hasOwnProperty;
      r2 = r5;
      if (!(typeof r2 === "string")) {
        r1 = globalThis;
        r1 = H.globalValue("String");
        r0 = void 0;
        r2 = Reflect.apply(r1, r0, [r5]);
      }
      r5 = new RegExp("[^a-z0-9\\-#$%&'*+.^_`|~!]", "i");
      r1 = r5.test;
      r1 = Reflect.apply(r1, r5, [r2]);
      if (!(r1)) {
        r1 = "";
        if (!(r2 === r1)) {
          r1 = r2.toLowerCase;
          r1 = Reflect.apply(r1, r2, []);
          r1 = Reflect.apply(r3, r4, [r1]);
          return r1;
        }
      }
      r1 = globalThis;
      r3 = H.globalValue("TypeError");
      r1 = "Invalid character in header field name: \"";
      r4 = r1 + r2;
      r2 = void 0;
      r1 = "\"";
      r6 = r4 + r1;
      r7 = r2;
      r1 = Reflect.construct(r3, [r6]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F19481
  function make19481(env) {
    return H.capture(function fn19481(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r1 = this;
      r4 = r1.map;
      r2 = r3;
      if (!(typeof r2 === "string")) {
        r1 = globalThis;
        r1 = H.globalValue("String");
        r0 = void 0;
        r2 = Reflect.apply(r1, r0, [r3]);
      }
      r3 = new RegExp("[^a-z0-9\\-#$%&'*+.^_`|~!]", "i");
      r1 = r3.test;
      r1 = Reflect.apply(r1, r3, [r2]);
      if (!(r1)) {
        r1 = "";
        if (!(r2 === r1)) {
          r6 = arg2;
          r1 = r2.toLowerCase;
          r3 = Reflect.apply(r1, r2, []);
          r1 = r6;
          if (!(typeof r1 === "string")) {
            r5 = globalThis;
            r5 = H.globalValue("String");
            r0 = void 0;
            r1 = Reflect.apply(r5, r0, [r6]);
          }
          r4[r3] = r1;
          r0 = void 0;
          return r0;
        }
      }
      r1 = globalThis;
      r3 = H.globalValue("TypeError");
      r1 = "Invalid character in header field name: \"";
      r4 = r1 + r2;
      r2 = void 0;
      r1 = "\"";
      r7 = r4 + r1;
      r8 = r2;
      r1 = Reflect.construct(r3, [r7]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F19482
  function make19482(env) {
    return H.capture(function fn19482(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = this;
            r7 = arg1;
            r6 = arg2;
            r4 = r8.map;
            r5 = H.keys(r4); r0 = 0; r1 = r5 && r5.length;
            if (r5 === void 0) { block = 101; continue; }
          case 22:
            r3 = r5[r0++];
            if (r3 === void 0) { block = 101; continue; }
            r10 = r3;
            r11 = r8.map;
            r9 = r11.hasOwnProperty;
            r9 = Reflect.apply(r9, r11, [r10]);
            if (!r9) { block = 22; continue; }
            r11 = r7.call;
            r9 = r8.map;
            r9 = r9[r10];
            if (r11 === Function.prototype.call) { block = 92; continue; }
            r16 = r7;
            r15 = r6;
            r14 = r9;
            r13 = r10;
            r12 = r8;
            r11 = Reflect.apply(r11, r16, [r15, r14, r13, r12]);
            block = 22; continue;
          case 92:
            r9 = Reflect.apply(r7, r6, [r9, r10, r8]);
            block = 22; continue;
          case 101:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F19483
  function make19483(env) {
    return H.capture(function fn19483() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = this;
      r1 = H.scope(null);
      r0 = [];
      r1[0] = r0;
      r2 = r3.forEach;
      r1 = make30475(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      r1 = H.scope(null);
      r1[0] = r0;
      r0 = {next: null};
      r2 = make30459(r1);
      r0.next = r2;
      r1[1] = r0;
      r2 = env;
      r2 = r2[2];
      r2 = r2.iterable;
      if (r2) {
        r2 = globalThis;
        r2 = H.globalValue("Symbol");
        r2 = r2.iterator;
        r1 = make30460(r1);
        r0[r2] = r1;
      }
      return r0;
    }, env);
  }

  // F19484
  function make19484(env) {
    return H.capture(function fn19484() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = this;
      r1 = H.scope(null);
      r0 = [];
      r1[0] = r0;
      r2 = r3.forEach;
      r1 = make30476(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      r1 = H.scope(null);
      r1[0] = r0;
      r0 = {next: null};
      r2 = make30459(r1);
      r0.next = r2;
      r1[1] = r0;
      r2 = env;
      r2 = r2[2];
      r2 = r2.iterable;
      if (r2) {
        r2 = globalThis;
        r2 = H.globalValue("Symbol");
        r2 = r2.iterator;
        r1 = make30460(r1);
        r0[r2] = r1;
      }
      return r0;
    }, env);
  }

  // F19485
  function make19485(env) {
    return H.capture(function fn19485() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = this;
      r1 = H.scope(null);
      r0 = [];
      r1[0] = r0;
      r2 = r3.forEach;
      r1 = make30477(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      r1 = H.scope(null);
      r1[0] = r0;
      r0 = {next: null};
      r2 = make30459(r1);
      r0.next = r2;
      r1[1] = r0;
      r2 = env;
      r2 = r2[2];
      r2 = r2.iterable;
      if (r2) {
        r2 = globalThis;
        r2 = H.globalValue("Symbol");
        r2 = r2.iterator;
        r1 = make30460(r1);
        r0[r2] = r1;
      }
      return r0;
    }, env);
  }

  // F19486
  function make19486(env) {
    return H.capture(function fn19486() {
      "use strict";
      const value = env[8];
      const value2 = {body: null};
      const get__bodyInit = this._bodyInit;
      value2.body = get__bodyInit;
      const get_prototype = value.prototype;
      const value3 = H.objectOf(get_prototype);
      Reflect.apply(value, value3, [this, value2]);
      return value3;
    }, env);
  }

  // F19487
  function make19487(env) {
    return H.capture(function fn19487() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = this;
            r5 = env;
            r4 = r5[10];
            r3 = r1._bodyInit;
            r2 = {status: null, statusText: null, headers: null, url: null};
            r6 = r1.status;
            r2.status = r6;
            r6 = r1.statusText;
            r2.statusText = r6;
            r7 = r5[5];
            r8 = r1.headers;
            r5 = r7.prototype;
            r5 = H.objectOf(r5);
            r6 = H.scope(null);
            r6[0] = r8;
            r9 = {};
            r5.map = r9;
            r0 = r8 instanceof r7;
            if (r0) { block = 166; continue; }
            r7 = globalThis;
            r10 = H.globalValue("Array");
            r9 = r10.isArray;
            r9 = Reflect.apply(r9, r10, [r8]);
            if (r9) { block = 146; continue; }
            if (!r8) { block = 184; continue; }
            r9 = H.globalValue("Object");
            r7 = r9.getOwnPropertyNames;
            r9 = Reflect.apply(r7, r9, [r8]);
            r7 = r9.forEach;
            r6 = make30463(r6);
            r6 = Reflect.apply(r7, r9, [r6, r5]);
            block = 184; continue;
          case 146:
            r7 = r8.forEach;
            r0 = void 0;
            r6 = make30462(r0);
            r6 = Reflect.apply(r7, r8, [r6, r5]);
            block = 184; continue;
          case 166:
            r7 = r8.forEach;
            r0 = void 0;
            r6 = make30461(r0);
            r6 = Reflect.apply(r7, r8, [r6, r5]);
          case 184:
            r2.headers = r5;
            r1 = r1.url;
            r2.url = r1;
            r1 = r4.prototype;
            r1 = H.objectOf(r1);
            r0 = Reflect.apply(r4, r1, [r3, r2]);
            return r1;
        }
      }
    }, env);
  }

  // F19488
  function make19488(env) {
    return H.capture(function fn19488() {
      "use strict";
      const value = env[10];
      const get_prototype = value.prototype;
      const value2 = H.objectOf(get_prototype);
      const value3 = {status: 200, statusText: ""};
      Reflect.apply(value, value2, [null, value3]);
      value2.ok = false;
      value2.status = 0;
      value2.type = "error";
      return value2;
    }, env);
  }

  // F19489
  function make19489(env) {
    return H.capture(function fn19489(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = arg2;
      r5 = r3[11];
      r4 = r5.indexOf;
      r4 = Reflect.apply(r4, r5, [r2]);
      r0 = -1;
      if (!(r4 === r0)) {
        r5 = arg1;
        r4 = r3[10];
        r3 = {status: null, headers: null};
        r3.status = r2;
        r2 = {location: null};
        r2.location = r5;
        r3.headers = r2;
        r2 = r4.prototype;
        r2 = H.objectOf(r2);
        r1 = null;
        r1 = Reflect.apply(r4, r2, [r1, r3]);
        return r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("RangeError");
      r3 = void 0;
      r7 = "Invalid status code";
      r8 = r3;
      r2 = Reflect.construct(r4, [r7]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F19490
  function make19490(env) {
    return H.capture(function fn19490(arg1, arg2) {
      "use strict";
      this.message = arg1;
      this.name = arg2;
      const global_Error = H.globalValue("Error");
      const value = global_Error(arg1);
      const get_stack = value.stack;
      this.stack = get_stack;
      return void 0;
    }, env);
  }

  // F30459 · next
  function make30459(env) {
    return H.capture(function next() {
      "use strict";
      const value = env[0];
      const get_shift = value.shift;
      const value2 = Reflect.apply(get_shift, value, []);
      const value3 = {done: null, value: null};
      const value4 = value2 === void 0;
      value3.done = value4;
      value3.value = value2;
      return value3;
    }, env);
  }

  // F30460
  function make30460(env) {
    return H.capture(function fn30460() {
      "use strict";
      return env[1];
    }, env);
  }

  // F30461
  function make30461(env) {
    return H.capture(function fn30461(arg1, arg2) {
      "use strict";
      const get_append = this.append;
      Reflect.apply(get_append, this, [arg2, arg1]);
      return void 0;
    }, env);
  }

  // F30462
  function make30462(env) {
    return H.capture(function fn30462(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg1;
      r3 = r2.length;
      r0 = 2;
      if (!(!(r3 == r0))) {
        r6 = this;
        r5 = r6.append;
        r4 = r2[0];
        r3 = r2[1];
        r3 = Reflect.apply(r5, r6, [r4, r3]);
        r1 = void 0;
        return r1;
      }
      r3 = globalThis;
      r4 = H.globalValue("TypeError");
      r3 = r2.length;
      r2 = "Headers constructor: expected name/value pair to be length 2, found";
      r8 = r2 + r3;
      r3 = void 0;
      r9 = r3;
      r2 = Reflect.construct(r4, [r8]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F30463
  function make30463(env) {
    return H.capture(function fn30463(arg1) {
      "use strict";
      const get_append = this.append;
      const value = env[0];
      const value2 = value[arg1];
      Reflect.apply(get_append, this, [arg1, value2]);
      return void 0;
    }, env);
  }

  // F30464
  function make30464(env) {
    return H.capture(function fn30464(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[0];
      value.onload = make35903(scope);
      value.onerror = make35904(scope);
      return void 0;
    }, env);
  }

  // F30465
  function make30465(env) {
    return H.capture(function fn30465(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = this;
            r3 = env;
            r4 = arg1;
            r5 = r2.bodyUsed;
            r2.bodyUsed = r5;
            r2._bodyInit = r4;
            if (r4) { block = 56; continue; }
            r1 = true;
            r2._noBody = r1;
            r5 = "";
            r2._bodyText = r5;
            r6 = r4;
            block = 649; continue;
          case 56:
            if (typeof r4 === "string") { block = 640; continue; }
            r5 = r3[2];
            r7 = r5.blob;
            if (!r7) { block = 107; continue; }
            r7 = globalThis;
            r7 = H.globalValue("Blob");
            r8 = r7.prototype;
            r7 = r8.isPrototypeOf;
            r7 = Reflect.apply(r7, r8, [r4]);
            if (r7) { block = 629; continue; }
          case 107:
            r7 = r5.formData;
            if (!r7) { block = 146; continue; }
            r7 = globalThis;
            r7 = H.globalValue("FormData");
            r8 = r7.prototype;
            r7 = r8.isPrototypeOf;
            r7 = Reflect.apply(r7, r8, [r4]);
            if (r7) { block = 618; continue; }
          case 146:
            r7 = r5.searchParams;
            if (!r7) { block = 185; continue; }
            r7 = globalThis;
            r7 = H.globalValue("URLSearchParams");
            r8 = r7.prototype;
            r7 = r8.isPrototypeOf;
            r7 = Reflect.apply(r7, r8, [r4]);
            if (r7) { block = 598; continue; }
          case 185:
            r7 = r5.arrayBuffer;
            if (!r7) { block = 239; continue; }
            r7 = r5.blob;
            if (!r7) { block = 239; continue; }
            r7 = r4;
            if (!r4) { block = 233; continue; }
            r8 = globalThis;
            r8 = H.globalValue("DataView");
            r9 = r8.prototype;
            r8 = r9.isPrototypeOf;
            r7 = Reflect.apply(r8, r9, [r4]);
          case 233:
            if (r7) { block = 444; continue; }
          case 239:
            r5 = r5.arrayBuffer;
            if (!r5) { block = 289; continue; }
            r7 = globalThis;
            r5 = H.globalValue("ArrayBuffer");
            r8 = r5.prototype;
            r5 = r8.isPrototypeOf;
            r5 = Reflect.apply(r5, r8, [r4]);
            if (r5) { block = 341; continue; }
            r5 = r3[4];
            r1 = void 0;
            r5 = Reflect.apply(r5, r1, [r4]);
            if (r5) { block = 341; continue; }
          case 289:
            r5 = globalThis;
            r5 = H.globalValue("Object");
            r5 = r5.prototype;
            r8 = r5.toString;
            r5 = r8.call;
            if (r5 === Function.prototype.call) { block = 323; continue; }
            r5 = Reflect.apply(r5, r8, [r4]);
            block = 327; continue;
          case 323:
            r5 = Reflect.apply(r8, r4, []);
          case 327:
            r2._bodyText = r5;
            r6 = r5;
            block = 649; continue;
          case 341:
            r5 = r4.slice;
            if (r5) { block = 418; continue; }
            r9 = H.globalValue("Uint8Array");
            r12 = r4.byteLength;
            r8 = void 0;
            r13 = r8;
            r5 = Reflect.construct(r9, [r12]);
            r5 = H.isObject(r5) ? r5 : r8;
            r8 = r5.set;
            r7 = H.globalValue("Uint8Array");
            r9 = void 0;
            r13 = r9;
            r12 = r4;
            r7 = Reflect.construct(r7, [r12]);
            r7 = H.isObject(r7) ? r7 : r9;
            r7 = Reflect.apply(r8, r5, [r7]);
            r5 = r5.buffer;
            block = 430; continue;
          case 418:
            r7 = r4.slice;
            r0 = 0;
            r5 = Reflect.apply(r7, r4, [r0]);
          case 430:
            r2._bodyArrayBuffer = r5;
            r6 = r4;
            block = 649; continue;
          case 444:
            r8 = r4.buffer;
            r5 = r8.slice;
            if (r5) { block = 529; continue; }
            r7 = globalThis;
            r10 = H.globalValue("Uint8Array");
            r12 = r8.byteLength;
            r9 = void 0;
            r13 = r9;
            r5 = Reflect.construct(r10, [r12]);
            r5 = H.isObject(r5) ? r5 : r9;
            r9 = r5.set;
            r7 = H.globalValue("Uint8Array");
            r10 = void 0;
            r13 = r10;
            r12 = r8;
            r7 = Reflect.construct(r7, [r12]);
            r7 = H.isObject(r7) ? r7 : r10;
            r7 = Reflect.apply(r9, r5, [r7]);
            r5 = r5.buffer;
            block = 541; continue;
          case 529:
            r7 = r8.slice;
            r0 = 0;
            r5 = Reflect.apply(r7, r8, [r0]);
          case 541:
            r2._bodyArrayBuffer = r5;
            r5 = globalThis;
            r8 = H.globalValue("Blob");
            r7 = r2._bodyArrayBuffer;
            r5 = [];
            r5[0] = r7;
            r7 = void 0;
            r13 = r7;
            r12 = r5;
            r5 = Reflect.construct(r8, [r12]);
            r5 = H.isObject(r5) ? r5 : r7;
            r2._bodyInit = r5;
            r6 = r4;
            block = 649; continue;
          case 598:
            r5 = r4.toString;
            r5 = Reflect.apply(r5, r4, []);
            r2._bodyText = r5;
            r6 = r4;
            block = 649; continue;
          case 618:
            r2._bodyFormData = r4;
            r6 = r4;
            block = 649; continue;
          case 629:
            r2._bodyBlob = r4;
            r6 = r4;
            block = 649; continue;
          case 640:
            r2._bodyText = r4;
            r6 = r4;
          case 649:
            r7 = r2.headers;
            r4 = r7.get;
            r5 = "content-type";
            r4 = Reflect.apply(r4, r7, [r5]);
            if (r4) { block = 820; continue; }
            if (typeof r6 === "string") { block = 798; continue; }
            r4 = r2._bodyBlob;
            if (!r4) { block = 705; continue; }
            r4 = r2._bodyBlob;
            r4 = r4.type;
            if (r4) { block = 769; continue; }
          case 705:
            r3 = r3[2];
            r3 = r3.searchParams;
            if (!r3) { block = 820; continue; }
            r3 = globalThis;
            r3 = H.globalValue("URLSearchParams");
            r4 = r3.prototype;
            r3 = r4.isPrototypeOf;
            r3 = Reflect.apply(r3, r4, [r6]);
            if (!r3) { block = 820; continue; }
            r6 = r2.headers;
            r4 = r6.set;
            r3 = "application/x-www-form-urlencoded;charset=UTF-8";
            r3 = Reflect.apply(r4, r6, [r5, r3]);
            block = 820; continue;
          case 769:
            r6 = r2.headers;
            r4 = r6.set;
            r3 = r2._bodyBlob;
            r3 = r3.type;
            r3 = Reflect.apply(r4, r6, [r5, r3]);
            block = 820; continue;
          case 798:
            r4 = r2.headers;
            r3 = r4.set;
            r2 = "text/plain;charset=UTF-8";
            r2 = Reflect.apply(r3, r4, [r5, r2]);
          case 820:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F30466
  function make30466(env) {
    return H.capture(function fn30466() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = this;
      r4 = r3._noBody;
      r2 = void 0;
      if (!(r4)) {
        r4 = r3.bodyUsed;
        if (!(r4)) {
          r1 = true;
          r3.bodyUsed = r1;
          r2 = void 0;
        } else {
          r4 = globalThis;
          r6 = H.globalValue("Promise");
          r5 = r6.reject;
          r8 = H.globalValue("TypeError");
          r7 = void 0;
          r10 = "Already read";
          r11 = r7;
          r4 = Reflect.construct(r8, [r10]);
          r4 = H.isObject(r4) ? r4 : r7;
          r2 = Reflect.apply(r5, r6, [r4]);
        }
      }
      if (!(r2)) {
        r5 = r3._bodyBlob;
        r4 = globalThis;
        if (!(r5)) {
          r5 = r3._bodyArrayBuffer;
          if (!(r5)) {
            r5 = r3._bodyFormData;
            if (!(r5)) {
              r7 = H.globalValue("Promise");
              r6 = r7.resolve;
              r9 = H.globalValue("Blob");
              r8 = r3._bodyText;
              r5 = [];
              r5[0] = r8;
              r8 = void 0;
              r11 = r8;
              r10 = r5;
              r5 = Reflect.construct(r9, [r10]);
              r5 = H.isObject(r5) ? r5 : r8;
              r5 = Reflect.apply(r6, r7, [r5]);
              return r5;
            }
            r7 = H.globalValue("Error");
            r6 = void 0;
            r10 = "could not read FormData body as blob";
            r11 = r6;
            r5 = Reflect.construct(r7, [r10]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          }
          r7 = H.globalValue("Promise");
          r6 = r7.resolve;
          r9 = H.globalValue("Blob");
          r8 = r3._bodyArrayBuffer;
          r5 = [];
          r5[0] = r8;
          r8 = void 0;
          r11 = r8;
          r10 = r5;
          r5 = Reflect.construct(r9, [r10]);
          r5 = H.isObject(r5) ? r5 : r8;
          r5 = Reflect.apply(r6, r7, [r5]);
          return r5;
        }
        r5 = H.globalValue("Promise");
        r4 = r5.resolve;
        r3 = r3._bodyBlob;
        r3 = Reflect.apply(r4, r5, [r3]);
        return r3;
      }
      return r2;
    }, env);
  }

  // F30467
  function make30467(env) {
    return H.capture(function fn30467() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = this;
      r2 = r3._bodyArrayBuffer;
      if (!(r2)) {
        r2 = env;
        r4 = r2[2];
        r4 = r4.blob;
        if (!(r4)) {
          r4 = globalThis;
          r6 = H.globalValue("Error");
          r5 = void 0;
          r11 = "could not read as ArrayBuffer";
          r12 = r5;
          r4 = Reflect.construct(r6, [r11]);
          r4 = H.isObject(r4) ? r4 : r5;
          throw r4;
        }
        r4 = r3.blob;
        r5 = Reflect.apply(r4, r3, []);
        r4 = r5.then;
        r2 = r2[6];
        r2 = Reflect.apply(r4, r5, [r2]);
        return r2;
      }
      r4 = r3._noBody;
      r2 = void 0;
      if (!(r4)) {
        r4 = r3.bodyUsed;
        if (!(r4)) {
          r1 = true;
          r3.bodyUsed = r1;
          r2 = void 0;
        } else {
          r4 = globalThis;
          r6 = H.globalValue("Promise");
          r5 = r6.reject;
          r8 = H.globalValue("TypeError");
          r7 = void 0;
          r11 = "Already read";
          r12 = r7;
          r4 = Reflect.construct(r8, [r11]);
          r4 = H.isObject(r4) ? r4 : r7;
          r2 = Reflect.apply(r5, r6, [r4]);
        }
      }
      if (!(r2)) {
        r4 = globalThis;
        r7 = H.globalValue("ArrayBuffer");
        r6 = r7.isView;
        r5 = r3._bodyArrayBuffer;
        r7 = Reflect.apply(r6, r7, [r5]);
        r5 = H.globalValue("Promise");
        r4 = r5.resolve;
        r6 = r3._bodyArrayBuffer;
        if (!(r7)) {
          r7 = Reflect.apply(r4, r5, [r6]);
          return r7;
        }
        r8 = r6.buffer;
        r7 = r8.slice;
        r6 = r3._bodyArrayBuffer;
        r6 = r6.byteOffset;
        r9 = r3._bodyArrayBuffer;
        r9 = r9.byteOffset;
        r3 = r3._bodyArrayBuffer;
        r3 = r3.byteLength;
        r3 = r9 + r3;
        r3 = Reflect.apply(r7, r8, [r6, r3]);
        r3 = Reflect.apply(r4, r5, [r3]);
        return r3;
      }
      return r2;
    }, env);
  }

  // F30468
  function make30468(env) {
    return H.capture(function fn30468() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = this;
            r7 = r6._noBody;
            r5 = void 0;
            if (r7) { block = 81; continue; }
            r7 = r6.bodyUsed;
            if (r7) { block = 35; continue; }
            r4 = true;
            r6.bodyUsed = r4;
            r5 = void 0;
            block = 81; continue;
          case 35:
            r7 = globalThis;
            r9 = H.globalValue("Promise");
            r8 = r9.reject;
            r11 = H.globalValue("TypeError");
            r10 = void 0;
            r16 = "Already read";
            r17 = r10;
            r7 = Reflect.construct(r11, [r16]);
            r7 = H.isObject(r7) ? r7 : r10;
            r5 = Reflect.apply(r8, r9, [r7]);
          case 81:
            if (r5) { block = 430; continue; }
            r7 = r6._bodyBlob;
            if (r7) { block = 312; continue; }
            r7 = r6._bodyArrayBuffer;
            r12 = globalThis;
            if (r7) { block = 172; continue; }
            r7 = r6._bodyFormData;
            if (r7) { block = 143; continue; }
            r9 = H.globalValue("Promise");
            r8 = r9.resolve;
            r7 = r6._bodyText;
            r7 = Reflect.apply(r8, r9, [r7]);
            return r7;
          case 143:
            r9 = H.globalValue("Error");
            r8 = void 0;
            r16 = "could not read FormData body as text";
            r17 = r8;
            r7 = Reflect.construct(r9, [r16]);
            r7 = H.isObject(r7) ? r7 : r8;
            throw r7;
          case 172:
            r9 = H.globalValue("Promise");
            r8 = r9.resolve;
            r16 = r6._bodyArrayBuffer;
            r7 = H.globalValue("Uint8Array");
            r10 = void 0;
            r17 = r10;
            r7 = Reflect.construct(r7, [r16]);
            r10 = H.isObject(r7) ? r7 : r10;
            r13 = H.globalValue("Array");
            r16 = r10.length;
            r11 = void 0;
            r17 = r11;
            r7 = Reflect.construct(r13, [r16]);
            r11 = H.isObject(r7) ? r7 : r11;
            r7 = r10.length;
            r0 = 0;
            r3 = r0 < r7;
            r1 = 1;
            if (!r3) { block = 291; continue; }
          case 253:
            r14 = H.globalValue("String");
            r13 = r14.fromCharCode;
            r7 = r10[r0];
            r7 = Reflect.apply(r13, r14, [r7]);
            r11[r0] = r7;
            r0 = r0 + r1;
            r7 = r10.length;
            if (r0 < r7) { block = 253; continue; }
          case 291:
            r10 = r11.join;
            r7 = "";
            r7 = Reflect.apply(r10, r11, [r7]);
            r7 = Reflect.apply(r8, r9, [r7]);
            return r7;
          case 312:
            r10 = r6._bodyBlob;
            r7 = globalThis;
            r6 = H.globalValue("FileReader");
            r8 = void 0;
            r17 = r8;
            r6 = Reflect.construct(r6, []);
            r9 = H.isObject(r6) ? r6 : r8;
            r6 = H.scope(env);
            r6[0] = r9;
            r8 = H.globalValue("Promise");
            r7 = void 0;
            r16 = make30464(r6);
            r17 = r7;
            r6 = Reflect.construct(r8, [r16]);
            r12 = new RegExp("charset=([A-Za-z0-9_-]+)", "");
            r11 = r12.exec;
            r8 = r10.type;
            r11 = Reflect.apply(r11, r12, [r8]);
            r8 = "utf-8";
            if (!r11) { block = 412; continue; }
            r8 = r11[1];
          case 412:
            r6 = H.isObject(r6) ? r6 : r7;
            r7 = r9.readAsText;
            r7 = Reflect.apply(r7, r9, [r10, r8]);
            return r6;
          case 430:
            return r5;
        }
      }
    }, env);
  }

  // F30469
  function make30469(env) {
    return H.capture(function fn30469() {
      "use strict";
      const get_text = this.text;
      const value = Reflect.apply(get_text, this, []);
      const get_then = value.then;
      const value2 = env[9];
      return Reflect.apply(get_then, value, [value2]);
    }, env);
  }

  // F30470
  function make30470(env) {
    return H.capture(function fn30470() {
      "use strict";
      const get_text = this.text;
      const value = Reflect.apply(get_text, this, []);
      const get_then = value.then;
      const global_JSON = H.globalValue("JSON");
      const get_parse = global_JSON.parse;
      return Reflect.apply(get_then, value, [get_parse]);
    }, env);
  }

  // F30471
  function make30471(env) {
    return H.capture(function fn30471(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      if (r3) {
        r1 = env;
        r2 = r3.split;
        r4 = "=";
        r3 = Reflect.apply(r2, r3, [r4]);
        r2 = r3.shift;
        r7 = Reflect.apply(r2, r3, []);
        r6 = r7.replace;
        r5 = " ";
        r2 = new RegExp("\\+", "g");
        r6 = Reflect.apply(r6, r7, [r2, r5]);
        r2 = r3.join;
        r4 = Reflect.apply(r2, r3, [r4]);
        r3 = r4.replace;
        r2 = new RegExp("\\+", "g");
        r5 = Reflect.apply(r3, r4, [r2, r5]);
        r4 = r1[0];
        r3 = r4.append;
        r1 = globalThis;
        r2 = H.globalValue("decodeURIComponent");
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r6]);
        r1 = H.globalValue("decodeURIComponent");
        r1 = Reflect.apply(r1, r0, [r5]);
        r1 = Reflect.apply(r3, r4, [r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30472
  function make30472(env) {
    return H.capture(function fn30472(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r2 = r4.indexOf;
      r1 = "\n";
      r2 = Reflect.apply(r2, r4, [r1]);
      r0 = 0;
      r1 = r4;
      if (!(!(r2 === r0))) {
        r3 = r4.substr;
        r2 = r4.length;
        r0 = 1;
        r1 = Reflect.apply(r3, r4, [r0, r2]);
      }
      return r1;
    }, env);
  }

  // F30473
  function make30473(env) {
    return H.capture(function fn30473(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r0 = r1.split;
              r2 = ":";
              r1 = Reflect.apply(r0, r1, [r2]);
              r0 = r1.shift;
              r3 = Reflect.apply(r0, r1, []);
              r0 = r3.trim;
              r3 = Reflect.apply(r0, r3, []);
              if (!r3) { block = 81; continue; }
              r0 = r1.join;
              r1 = Reflect.apply(r0, r1, [r2]);
              r0 = r1.trim;
              r2 = Reflect.apply(r0, r1, []);
              handler = 79;
              r0 = env;
              r1 = r0[0];
              r0 = r1.append;
              r0 = Reflect.apply(r0, r1, [r3, r2]);
              block = 81; continue;
            case 79:
              handler = -1;
              r0 = caught;
            case 81:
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

  // F30474
  function make30474(env) {
    return H.capture(function fn30474(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = H.scope(env);
            r3 = arg1;
            r5[0] = r3;
            r4 = arg2;
            r5[1] = r4;
            r11 = make35905(r5);
            r5[4] = r11;
            r3 = env.p;
            r9 = r3[8];
            r7 = r6[0];
            r6 = r6[1];
            r8 = r9.prototype;
            r8 = H.objectOf(r8);
            r1 = Reflect.apply(r9, r8, [r7, r6]);
            r5[2] = r8;
            r7 = r8.signal;
            if (!r7) { block = 87; continue; }
            r7 = r8.signal;
            r7 = r7.aborted;
            if (r7) { block = 528; continue; }
          case 87:
            r14 = make35906(r3);
            r9 = globalThis;
            r7 = H.globalValue("XMLHttpRequest");
            r10 = void 0;
            r18 = r10;
            r7 = Reflect.construct(r7, []);
            r7 = H.isObject(r7) ? r7 : r10;
            r5[3] = r7;
            r10 = make35907(r5);
            r7.onload = r10;
            r10 = make35908(r5);
            r7.onerror = r10;
            r10 = make35909(r5);
            r7.ontimeout = r10;
            r10 = make35910(r5);
            r7.onabort = r10;
            r13 = r7.open;
            r12 = r8.method;
            r10 = r8.url;
            r0 = 0;
            r10 = Reflect.apply(r14, r0, [r10]);
            r1 = true;
            r10 = Reflect.apply(r13, r7, [r12, r10, r1]);
            r12 = r8.credentials;
            r10 = "include";
            if (r12 === r10) { block = 237; continue; }
            r12 = r8.credentials;
            r10 = "omit";
            if (!(r12 === r10)) { block = 243; continue; }
            r2 = false;
            r7.withCredentials = r2;
            block = 243; continue;
          case 237:
            r7.withCredentials = r1;
          case 243:
            r10 = "responseType";
            r1 = r10 in r7;
            if (!r1) { block = 298; continue; }
            r10 = r3[2];
            r12 = r10.blob;
            if (r12) { block = 288; continue; }
            r10 = r10.arrayBuffer;
            if (!r10) { block = 298; continue; }
            r10 = "arraybuffer";
            r7.responseType = r10;
            block = 298; continue;
          case 288:
            r10 = "blob";
            r7.responseType = r10;
          case 298:
            if (!r6) { block = 431; continue; }
            r10 = r6.headers;
            if (!(typeof r10 === "object")) { block = 431; continue; }
            r12 = r6.headers;
            r10 = r3[5];
            r1 = r12 instanceof r10;
            if (r1) { block = 431; continue; }
            r10 = r3[1];
            r12 = r10.Headers;
            if (!r12) { block = 364; continue; }
            r12 = r6.headers;
            r10 = r10.Headers;
            r1 = r12 instanceof r10;
            if (r1) { block = 431; continue; }
          case 364:
            r10 = [];
            r5[5] = r10;
            r10 = H.globalValue("Object");
            r9 = r10.getOwnPropertyNames;
            r6 = r6.headers;
            r10 = Reflect.apply(r9, r10, [r6]);
            r9 = r10.forEach;
            r6 = make35911(r5);
            r6 = Reflect.apply(r9, r10, [r6]);
            r10 = r8.headers;
            r9 = r10.forEach;
            r6 = make35912(r5);
            r6 = Reflect.apply(r9, r10, [r6]);
            block = 451; continue;
          case 431:
            r10 = r8.headers;
            r9 = r10.forEach;
            r6 = make35913(r5);
            r6 = Reflect.apply(r9, r10, [r6]);
          case 451:
            r6 = r8.signal;
            if (!r6) { block = 491; continue; }
            r10 = r8.signal;
            r9 = r10.addEventListener;
            r6 = "abort";
            r6 = Reflect.apply(r9, r10, [r6, r11]);
            r5 = make35914(r5);
            r7.onreadystatechange = r5;
          case 491:
            r6 = r7.send;
            r9 = r8._bodyInit;
            r5 = null;
            if (typeof r9 === "undefined") { block = 519; continue; }
            r5 = r8._bodyInit;
          case 519:
            r5 = Reflect.apply(r6, r7, [r5]);
            r1 = void 0;
            return r1;
          case 528:
            r3 = r3[0];
            r7 = r3.DOMException;
            r5 = void 0;
            r16 = "AbortError";
            r17 = "Aborted";
            r18 = r5;
            r3 = Reflect.construct(r7, [r17, r16]);
            r1 = void 0;
            r3 = H.isObject(r3) ? r3 : r5;
            r3 = Reflect.apply(r4, r1, [r3]);
            return r3;
        }
      }
    }, env);
  }

  // F30475
  function make30475(env) {
    return H.capture(function fn30475(arg1, arg2) {
      "use strict";
      const value = env[0];
      const get_push = value.push;
      Reflect.apply(get_push, value, [arg2]);
      return void 0;
    }, env);
  }

  // F30476
  function make30476(env) {
    return H.capture(function fn30476(arg1) {
      "use strict";
      const value = env[0];
      const get_push = value.push;
      Reflect.apply(get_push, value, [arg1]);
      return void 0;
    }, env);
  }

  // F30477
  function make30477(env) {
    return H.capture(function fn30477(arg1, arg2) {
      "use strict";
      const value = env[0];
      const get_push = value.push;
      const value2 = [];
      value2[0] = arg2;
      value2[1] = arg1;
      Reflect.apply(get_push, value, [value2]);
      return void 0;
    }, env);
  }

  // F35903
  function make35903(env) {
    return H.capture(function fn35903() {
      "use strict";
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[0];
      const get_result = value2.result;
      value(get_result);
      return void 0;
    }, env);
  }

  // F35904
  function make35904(env) {
    return H.capture(function fn35904() {
      "use strict";
      const value = env[1];
      const get_p = env.p;
      const value2 = get_p[0];
      const get_error = value2.error;
      value(get_error);
      return void 0;
    }, env);
  }

  // F35905 · abortXhr
  function make35905(env) {
    return H.capture(function abortXhr() {
      "use strict";
      const value = env[3];
      const get_abort = value.abort;
      Reflect.apply(get_abort, value, []);
      return void 0;
    }, env);
  }

  // F35906 · fixUrl
  function make35906(env) {
    return H.capture(function fixUrl(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              handler = 53;
              r2 = "";
              r1 = r0;
              if (!(r0 === r2)) { block = 51; continue; }
              r2 = env;
              r2 = r2[1];
              r3 = r2.location;
              r3 = r3.href;
              r1 = r0;
              if (!r3) { block = 51; continue; }
              r2 = r2.location;
              r1 = r2.href;
            case 51:
              handler = -1;
              return r1;
            case 53:
              handler = -1;
              r1 = caught;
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

  // F35907
  function make35907(env) {
    return H.capture(function fn35907() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r8 = {statusText: null, headers: null};
            r7 = r6[3];
            r5 = r7.statusText;
            r8.statusText = r5;
            r5 = r7.getAllResponseHeaders;
            r14 = Reflect.apply(r5, r7, []);
            if (r14) { block = 40; continue; }
            r14 = "";
          case 40:
            r5 = env.p.p;
            r5 = r5[5];
            r9 = r5.prototype;
            r9 = H.objectOf(r9);
            r3 = void 0;
            r10 = H.scope(null);
            r10[0] = r3;
            r10 = {};
            r9.map = r10;
            r4 = r3 instanceof r5;
            if (r4) { block = 121; continue; }
            r5 = globalThis;
            r10 = H.globalValue("Array");
            r5 = r10.isArray;
            r5 = Reflect.apply(r5, r10, [r3]);
            if (!r5) { block = 137; continue; }
            r10 = r3.forEach;
            r5 = make30462(r3);
            r5 = Reflect.apply(r10, r3, [r5, r9]);
            block = 137; continue;
          case 121:
            r10 = r3.forEach;
            r5 = make30461(r3);
            r5 = Reflect.apply(r10, r3, [r5, r9]);
          case 137:
            r5 = H.scope(env);
            r10 = H.scope(null);
            r10[0] = r9;
            r13 = r14.replace;
            r12 = " ";
            r11 = new RegExp("\\r?\\n[\\t ]+", "g");
            r13 = Reflect.apply(r13, r14, [r11, r12]);
            r12 = r13.split;
            r11 = "\r";
            r13 = Reflect.apply(r12, r13, [r11]);
            r12 = r13.map;
            r11 = make30472(r3);
            r12 = Reflect.apply(r12, r13, [r11]);
            r11 = r12.forEach;
            r10 = make30473(r10);
            r10 = Reflect.apply(r11, r12, [r10]);
            r8.headers = r9;
            r5[0] = r8;
            r6 = r6[2];
            r10 = r6.url;
            r9 = r10.indexOf;
            r6 = "file://";
            r6 = Reflect.apply(r9, r10, [r6]);
            r0 = 0;
            if (!(r6 === r0)) { block = 291; continue; }
            r6 = r7.status;
            r2 = 200;
            if (r6 < r2) { block = 304; continue; }
            r6 = r7.status;
            r1 = 599;
            if (r6 > r1) { block = 304; continue; }
          case 291:
            r6 = r7.status;
            r8.status = r6;
            block = 310; continue;
          case 304:
            r8.status = r2;
          case 310:
            r6 = "responseURL";
            r4 = r6 in r7;
            if (r4) { block = 344; continue; }
            r10 = r8.headers;
            r9 = r10.get;
            r6 = "X-Request-URL";
            r6 = Reflect.apply(r9, r10, [r6]);
            block = 350; continue;
          case 344:
            r6 = r7.responseURL;
          case 350:
            r8.url = r6;
            r6 = "response";
            r4 = r6 in r7;
            if (r4) { block = 375; continue; }
            r6 = r7.responseText;
            block = 381; continue;
          case 375:
            r6 = r7.response;
          case 381:
            r5[1] = r6;
            r6 = globalThis;
            r6 = H.globalValue("setTimeout");
            r5 = make38049(r5);
            r5 = Reflect.apply(r6, r3, [r5, r0]);
            return r3;
        }
      }
    }, env);
  }

  // F35908
  function make35908(env) {
    return H.capture(function fn35908() {
      "use strict";
      const global_setTimeout = H.globalValue("setTimeout");
      const value = make38050(env);
      global_setTimeout(value, 0);
      return void 0;
    }, env);
  }

  // F35909
  function make35909(env) {
    return H.capture(function fn35909() {
      "use strict";
      const global_setTimeout = H.globalValue("setTimeout");
      const value = make38051(env);
      global_setTimeout(value, 0);
      return void 0;
    }, env);
  }

  // F35910
  function make35910(env) {
    return H.capture(function fn35910() {
      "use strict";
      const global_setTimeout = H.globalValue("setTimeout");
      const value = make38052(env);
      global_setTimeout(value, 0);
      return void 0;
    }, env);
  }

  // F35911
  function make35911(env) {
    return H.capture(function fn35911(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r5 = arg1;
      r6 = r1[5];
      r4 = r6.push;
      r2 = r5;
      if (!(typeof r2 === "string")) {
        r3 = globalThis;
        r3 = H.globalValue("String");
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r5]);
      }
      r7 = new RegExp("[^a-z0-9\\-#$%&'*+.^_`|~!]", "i");
      r3 = r7.test;
      r3 = Reflect.apply(r3, r7, [r2]);
      if (!(r3)) {
        r3 = "";
        if (!(r2 === r3)) {
          r3 = r2.toLowerCase;
          r3 = Reflect.apply(r3, r2, []);
          r3 = Reflect.apply(r4, r6, [r3]);
          r4 = r1[3];
          r3 = r4.setRequestHeader;
          r1 = env.p;
          r1 = r1[1];
          r1 = r1.headers;
          r7 = r1[r5];
          r1 = r7;
          if (!(typeof r1 === "string")) {
            r6 = globalThis;
            r6 = H.globalValue("String");
            r0 = void 0;
            r1 = Reflect.apply(r6, r0, [r7]);
          }
          r1 = Reflect.apply(r3, r4, [r5, r1]);
          r0 = void 0;
          return r0;
        }
      }
      r1 = globalThis;
      r3 = H.globalValue("TypeError");
      r1 = "Invalid character in header field name: \"";
      r4 = r1 + r2;
      r2 = void 0;
      r1 = "\"";
      r9 = r4 + r1;
      r10 = r2;
      r1 = Reflect.construct(r3, [r9]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F35912
  function make35912(env) {
    return H.capture(function fn35912(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = arg2;
      r4 = r2[5];
      r3 = r4.indexOf;
      r3 = Reflect.apply(r3, r4, [r5]);
      r0 = -1;
      if (!(!(r3 === r0))) {
        r4 = arg1;
        r3 = r2[3];
        r2 = r3.setRequestHeader;
        r2 = Reflect.apply(r2, r3, [r5, r4]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F35913
  function make35913(env) {
    return H.capture(function fn35913(arg1, arg2) {
      "use strict";
      const value = env[3];
      const get_setRequestHeader = value.setRequestHeader;
      Reflect.apply(get_setRequestHeader, value, [arg2, arg1]);
      return void 0;
    }, env);
  }

  // F35914
  function make35914(env) {
    return H.capture(function fn35914() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[3];
      r3 = r3.readyState;
      r0 = 4;
      if (!(!(r3 === r0))) {
        r3 = r2[2];
        r5 = r3.signal;
        r4 = r5.removeEventListener;
        r3 = r2[4];
        r2 = "abort";
        r2 = Reflect.apply(r4, r5, [r2, r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F38049
  function make38049(env) {
    return H.capture(function fn38049() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env.p.p.p;
      const value3 = value2[10];
      const value4 = env[1];
      const value5 = env[0];
      const get_prototype = value3.prototype;
      const value6 = H.objectOf(get_prototype);
      Reflect.apply(value3, value6, [value4, value5]);
      value(value6);
      return void 0;
    }, env);
  }

  // F38050
  function make38050(env) {
    return H.capture(function fn38050() {
      "use strict";
      const value = env[1];
      const global_TypeError = H.globalValue("TypeError");
      const value2 = Reflect.construct(global_TypeError, ["Network request failed"]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value(value3);
      return void 0;
    }, env);
  }

  // F38051
  function make38051(env) {
    return H.capture(function fn38051() {
      "use strict";
      const value = env[1];
      const global_TypeError = H.globalValue("TypeError");
      const value2 = Reflect.construct(global_TypeError, ["Network request timed out"]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value(value3);
      return void 0;
    }, env);
  }

  // F38052
  function make38052(env) {
    return H.capture(function fn38052() {
      "use strict";
      const value = env[1];
      const value2 = env.p.p;
      const value3 = value2[0];
      const get_DOMException = value3.DOMException;
      const value4 = Reflect.construct(get_DOMException, ["Aborted", "AbortError"]);
      const value5 = H.isObject(value4) ? value4 : void 0;
      value(value5);
      return void 0;
    }, env);
  }

  return make162(void 0);
};
