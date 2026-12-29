// Metro 171 · URL
module.exports = function(H) {
  // F172
  function make172(env) {
    return H.capture(function module171(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = H.scope(env);
      r8 = metroRequire;
      r4[0] = r8;
      r3 = exports;
      r5 = dependencies;
      r4[1] = r5;
      r2 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r9, r10, [r3, r7, r6]);
      r0 = void 0;
      r3.URL = r0;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r7 = {enumerable: true, get: null};
      r6 = make4333(r4);
      r7.get = r6;
      r6 = "URLSearchParams";
      r6 = Reflect.apply(r9, r10, [r3, r6, r7]);
      r6 = r5[1];
      r7 = Reflect.apply(r8, r0, [r6]);
      r6 = r7.default;
      r5 = r5[2];
      r5 = Reflect.apply(r8, r0, [r5]);
      r5 = Reflect.apply(r6, r7, [r5]);
      r1 = null;
      r4[2] = r1;
      r6 = r5.default;
      if (r6) {
        r7 = r5.default;
        r6 = r7.getConstants;
        r6 = Reflect.apply(r6, r7, []);
        r6 = r6.BLOB_URI_SCHEME;
        if (!(!(typeof r6 === "string"))) {
          r6 = r5.default;
          r5 = r6.getConstants;
          r6 = Reflect.apply(r5, r6, []);
          r7 = r6.BLOB_URI_SCHEME;
          r5 = ":";
          r5 = r7 + r5;
          r4[2] = r5;
          r7 = r6.BLOB_URI_HOST;
          if (!(!(typeof r7 === "string"))) {
            r8 = r6.BLOB_URI_HOST;
            r2 = H.globalValue("HermesInternal");
            r7 = r2.concat;
            r6 = "/";
            r2 = "//";
            r2 = Reflect.apply(r7, r2, [r8, r6]);
            r2 = r5 + r2;
            r4[2] = r2;
          }
        }
      }
      r2 = make4334(r0); r5 = r2.prototype;
      r6 = r5;
      r5 = "createObjectURL";
      r4 = make4335(r4);
      H.own(r2, r5, r4, false);
      r5 = "revokeObjectURL";
      r4 = make4336(r0);
      H.own(r2, r5, r4, false);
      r5 = "hash";
      r4 = make4337(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "host";
      r4 = make4338(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "hostname";
      r4 = make4339(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "href";
      r4 = make4340(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "origin";
      r4 = make4341(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "password";
      r4 = make4342(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "pathname";
      r4 = make4343(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "port";
      r4 = make4344(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "protocol";
      r4 = make4345(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "search";
      r4 = make4346(r0);
      H.accessors(r6, r5, r4, r0, false);
      r4 = make4347(r0);
      H.accessors(r6, r5, r0, r4, false);
      r5 = "searchParams";
      r4 = make4348(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "toJSON";
      r4 = make4349(r0);
      H.own(r6, r5, r4, false);
      r5 = "toString";
      r4 = make4350(r0);
      H.own(r6, r5, r4, false);
      r5 = "username";
      r4 = make4351(r0);
      H.accessors(r6, r5, r4, r0, false);
      r3.URL = r2;
      return r0;
    }, env);
  }

  // F4333 · get
  function make4333(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.URLSearchParams;
    }, env);
  }

  // F4334 · URL
  function make4334(env) {
    return H.capture(function URL(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = new.target;
            r3 = r3.prototype;
            r3 = Object.setPrototypeOf({_searchParamsInstance: null}, r3);
            r4 = arg1;
            r10 = arg2;
            r2 = null;
            if (r10 == r2) { block = 297; continue; }
            r8 = "";
            if (r10 === r8) { block = 297; continue; }
            r6 = new RegExp("^(?:(?:(?:https?|ftp):)?\\/\\/)(?:(?:[1-9]\\d?|1\\d\\d|2[01]\\d|22[0-3])(?:\\.(?:1?\\d{1,2}|2[0-4]\\d|25[0-5])){2}(?:\\.(?:[1-9]\\d?|1\\d\\d|2[0-4]\\d|25[0-4]))|(?:(?:[a-z0-9\\u00a1-\\uffff][a-z0-9\\u00a1-\\uffff_-]{0,62})?[a-z0-9\\u00a1-\\uffff]\\.)*(?:[a-z\\u00a1-\\uffff]{2,}\\.?))(?::\\d{2,5})?(?:[/?#]\\S*)?$", "");
            r5 = r6.test;
            r5 = Reflect.apply(r5, r6, [r4]);
            if (r5) { block = 297; continue; }
            if (typeof r10 === "string") { block = 93; continue; }
            r5 = r10.toString;
            r6 = Reflect.apply(r5, r10, []);
            block = 170; continue;
          case 93:
            r7 = new RegExp("^(?:(?:(?:https?|ftp):)?\\/\\/)(?:(?:[1-9]\\d?|1\\d\\d|2[01]\\d|22[0-3])(?:\\.(?:1?\\d{1,2}|2[0-4]\\d|25[0-5])){2}(?:\\.(?:[1-9]\\d?|1\\d\\d|2[0-4]\\d|25[0-4]))|(?:(?:[a-z0-9\\u00a1-\\uffff][a-z0-9\\u00a1-\\uffff_-]{0,62})?[a-z0-9\\u00a1-\\uffff]\\.)*(?:[a-z\\u00a1-\\uffff]{2,}\\.?))(?::\\d{2,5})?(?:[/?#]\\S*)?$", "");
            r5 = r7.test;
            r5 = Reflect.apply(r5, r7, [r10]);
            r6 = r10;
            if (r5) { block = 170; continue; }
            r5 = globalThis;
            r9 = H.globalValue("TypeError");
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r5 = "Invalid base URL: ";
            r12 = Reflect.apply(r7, r5, [r10]);
            r7 = void 0;
            r13 = r7;
            r5 = Reflect.construct(r9, [r12]);
            r5 = H.isObject(r5) ? r5 : r7;
            throw r5;
          case 170:
            r5 = r6.endsWith;
            r9 = "/";
            r5 = Reflect.apply(r5, r6, [r9]);
            r7 = r6;
            if (!r5) { block = 216; continue; }
            r5 = r6.slice;
            r10 = r6.length;
            r0 = 1;
            r1 = r10 - r0;
            r0 = 0;
            r7 = Reflect.apply(r5, r6, [r0, r1]);
          case 216:
            r5 = r4.startsWith;
            r5 = Reflect.apply(r5, r4, [r9]);
            r6 = r4;
            if (r5) { block = 250; continue; }
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r5 = r5.concat;
            r6 = Reflect.apply(r5, r9, [r4]);
          case 250:
            r5 = r7.endsWith;
            r5 = Reflect.apply(r5, r7, [r6]);
            if (!r5) { block = 267; continue; }
            r6 = r8;
          case 267:
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r5 = r5.concat;
            r5 = Reflect.apply(r5, r8, [r7, r6]);
            r3._url = r5;
            block = 533; continue;
          case 297:
            r3._url = r4;
            r5 = r3._url;
            r4 = r5.includes;
            r7 = "#";
            r4 = Reflect.apply(r4, r5, [r7]);
            if (!r4) { block = 407; continue; }
            r5 = r3._url;
            r4 = r5.split;
            r6 = Reflect.apply(r4, r5, [r7]);
            r8 = r6[0];
            r5 = r8.split;
            r4 = "://";
            r4 = Reflect.apply(r5, r8, [r4]);
            r8 = r4[1];
            r5 = r8.includes;
            r4 = "/";
            r4 = Reflect.apply(r5, r8, [r4]);
            if (r4) { block = 407; continue; }
            r5 = r6.join;
            r4 = "/#";
            r4 = Reflect.apply(r5, r6, [r4]);
            r3._url = r4;
          case 407:
            r6 = r3._url;
            r4 = r6.endsWith;
            r5 = "/";
            r4 = Reflect.apply(r4, r6, [r5]);
            if (r4) { block = 533; continue; }
            r8 = r3._url;
            r6 = r8.includes;
            r4 = "?";
            r4 = Reflect.apply(r6, r8, [r4]);
            if (r4) { block = 533; continue; }
            r6 = r3._url;
            r4 = r6.includes;
            r4 = Reflect.apply(r4, r6, [r7]);
            if (r4) { block = 533; continue; }
            r7 = r3._url;
            r6 = r7.split;
            r4 = "://";
            r4 = Reflect.apply(r6, r7, [r4]);
            r6 = r4[1];
            if (!r6) { block = 533; continue; }
            r4 = r6.includes;
            r4 = Reflect.apply(r4, r6, [r5]);
            if (r4) { block = 533; continue; }
            r4 = r3._url;
            r4 = r4 + r5;
            r3._url = r4;
          case 533:
            return r3;
        }
      }
    }, env);
  }

  // F4335 · createObjectURL
  function make4335(env) {
    return H.capture(function createObjectURL(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r1 = env;
      r8 = r1[2];
      r0 = null;
      if (!(r8 === r0)) {
        r1 = arg1;
        r2 = r1.data;
        r13 = r2.blobId;
        r2 = r1.data;
        r11 = r2.offset;
        r9 = r1.size;
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r4 = r1.concat;
        r10 = "&size=";
        r12 = "?offset=";
        r15 = "";
        r14 = r8;
        r1 = Reflect.apply(r4, r15, [r14, r13, r12, r11, r10, r9]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r14 = "Cannot create URL for blob!";
      r15 = r2;
      r1 = Reflect.construct(r3, [r14]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F4336 · revokeObjectURL
  function make4336(env) {
    return H.capture(function revokeObjectURL(arg1) {
      "use strict";
      return void 0;
    }, env);
  }

  // F4337 · get hash
  function make4337(env) {
    return H.capture(function fn4337() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = this;
      r2 = r0._url;
      r1 = r2.match;
      r0 = new RegExp("#([^/]*)", "");
      r1 = Reflect.apply(r1, r2, [r0]);
      r0 = "";
      if (r1) {
        r3 = r1[1];
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r2 = r1.concat;
        r1 = "#";
        r0 = Reflect.apply(r2, r1, [r3]);
      }
      return r0;
    }, env);
  }

  // F4338 · get host
  function make4338(env) {
    return H.capture(function fn4338() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = this;
      r3 = r0._url;
      r2 = r3.match;
      r1 = new RegExp("^https?:\\/\\/(?:[^@]+@)?([^:/?#]+)", "");
      r1 = Reflect.apply(r2, r3, [r1]);
      r3 = r0._url;
      r2 = r3.match;
      r0 = new RegExp(":(\\d+)(?=[/?#]|$)", "");
      r3 = Reflect.apply(r2, r3, [r0]);
      r2 = "";
      r0 = r2;
      if (r1) {
        r1 = r1[1];
        if (r3) {
          r5 = r3[1];
          r3 = globalThis;
          r3 = H.globalValue("HermesInternal");
          r4 = r3.concat;
          r3 = ":";
          r2 = Reflect.apply(r4, r3, [r5]);
        }
        r0 = r1 + r2;
      }
      return r0;
    }, env);
  }

  // F4339 · get hostname
  function make4339(env) {
    return H.capture(function fn4339() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = this;
      r2 = r0._url;
      r1 = r2.match;
      r0 = new RegExp("^https?:\\/\\/(?:[^@]+@)?([^:/?#]+)", "");
      r1 = Reflect.apply(r1, r2, [r0]);
      r0 = "";
      if (r1) {
        r0 = r1[1];
      }
      return r0;
    }, env);
  }

  // F4340 · get href
  function make4340(env) {
    return H.capture(function fn4340() {
      "use strict";
      const get_toString = this.toString;
      return Reflect.apply(get_toString, this, []);
    }, env);
  }

  // F4341 · get origin
  function make4341(env) {
    return H.capture(function fn4341() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = this;
      r2 = r0._url;
      r1 = r2.match;
      r0 = new RegExp("^(https?:\\/\\/[^/]+)", "");
      r1 = Reflect.apply(r1, r2, [r0]);
      r0 = "";
      if (r1) {
        r0 = r1[1];
      }
      return r0;
    }, env);
  }

  // F4342 · get password
  function make4342(env) {
    return H.capture(function fn4342() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = this;
      r2 = r0._url;
      r1 = r2.match;
      r0 = new RegExp("https?:\\/\\/.*:(.*)@", "");
      r1 = Reflect.apply(r1, r2, [r0]);
      r0 = "";
      if (r1) {
        r0 = r1[1];
      }
      return r0;
    }, env);
  }

  // F4343 · get pathname
  function make4343(env) {
    return H.capture(function fn4343() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = this;
      r2 = r0._url;
      r1 = r2.match;
      r0 = new RegExp("https?:\\/\\/[^/]+(\\/[^?#]*)?", "");
      r1 = Reflect.apply(r1, r2, [r0]);
      r2 = "/";
      r0 = r2;
      if (r1) {
        r1 = r1[1];
        if (!(r1)) {
          r1 = r2;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F4344 · get port
  function make4344(env) {
    return H.capture(function fn4344() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = this;
      r2 = r0._url;
      r1 = r2.match;
      r0 = new RegExp(":(\\d+)(?=[/?#]|$)", "");
      r1 = Reflect.apply(r1, r2, [r0]);
      r0 = "";
      if (r1) {
        r0 = r1[1];
      }
      return r0;
    }, env);
  }

  // F4345 · get protocol
  function make4345(env) {
    return H.capture(function fn4345() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = this;
      r2 = r0._url;
      r1 = r2.match;
      r0 = new RegExp("^([a-zA-Z][a-zA-Z\\d+\\-.]*):", "");
      r1 = Reflect.apply(r1, r2, [r0]);
      r0 = "";
      if (r1) {
        r2 = r1[1];
        r1 = ":";
        r0 = r2 + r1;
      }
      return r0;
    }, env);
  }

  // F4346 · get search
  function make4346(env) {
    return H.capture(function fn4346() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = this;
      r2 = r0._url;
      r1 = r2.match;
      r0 = new RegExp("\\?([^#]*)", "");
      r1 = Reflect.apply(r1, r2, [r0]);
      r0 = "";
      if (r1) {
        r3 = r1[1];
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r2 = r1.concat;
        r1 = "?";
        r0 = Reflect.apply(r2, r1, [r3]);
      }
      return r0;
    }, env);
  }

  // F4347 · set search
  function make4347(env) {
    return H.capture(function fn4347(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r2 = r3.startsWith;
      r6 = "?";
      r2 = Reflect.apply(r2, r3, [r6]);
      r5 = r3;
      if (r2) {
        r2 = r3.slice;
        r0 = 1;
        r5 = Reflect.apply(r2, r3, [r0]);
      }
      r2 = this;
      r4 = r2._url;
      r3 = r4.split;
      r3 = Reflect.apply(r3, r4, [r6]);
      r7 = r3[0];
      r4 = r7.split;
      r3 = "#";
      r3 = Reflect.apply(r4, r7, [r3]);
      r3 = r3[0];
      r4 = r2.hash;
      if (!(r5)) {
        r7 = r3 + r4;
        r2._url = r7;
      } else {
        r3 = r3 + r6;
        r3 = r3 + r5;
        r3 = r3 + r4;
        r2._url = r3;
      }
      r1 = null;
      r2._searchParamsInstance = r1;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4348 · get searchParams
  function make4348(env) {
    return H.capture(function fn4348() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = this;
      r2 = r1._searchParamsInstance;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = globalThis;
        r4 = H.globalValue("URLSearchParams");
        r5 = r1.search;
        r3 = void 0;
        r6 = r3;
        r2 = Reflect.construct(r4, [r5]);
        r2 = H.isObject(r2) ? r2 : r3;
        r1._searchParamsInstance = r2;
      }
      r1 = r1._searchParamsInstance;
      return r1;
    }, env);
  }

  // F4349 · toJSON
  function make4349(env) {
    return H.capture(function toJSON() {
      "use strict";
      const get_toString = this.toString;
      return Reflect.apply(get_toString, this, []);
    }, env);
  }

  // F4350 · toString
  function make4350(env) {
    return H.capture(function toString() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = this;
      r2 = r1._searchParamsInstance;
      r0 = null;
      if (!(r2 === r0)) {
        r3 = r1._url;
        r2 = r3.split;
        r5 = "?";
        r2 = Reflect.apply(r2, r3, [r5]);
        r4 = r2[0];
        r3 = r4.split;
        r2 = "#";
        r2 = Reflect.apply(r3, r4, [r2]);
        r2 = r2[0];
        r3 = r1.hash;
        r6 = r1._searchParamsInstance;
        r4 = r6.toString;
        r4 = Reflect.apply(r4, r6, []);
        if (!(r4)) {
          r6 = r2 + r3;
          return r6;
        }
        r2 = r2 + r5;
        r2 = r2 + r4;
        r2 = r2 + r3;
        return r2;
      }
      r1 = r1._url;
      return r1;
    }, env);
  }

  // F4351 · get username
  function make4351(env) {
    return H.capture(function fn4351() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = this;
      r2 = r0._url;
      r1 = r2.match;
      r0 = new RegExp("^https?:\\/\\/([^:@]+)(?::[^@]*)?@", "");
      r1 = Reflect.apply(r1, r2, [r0]);
      r0 = "";
      if (r1) {
        r0 = r1[1];
      }
      return r0;
    }, env);
  }

  return make172(void 0);
};
