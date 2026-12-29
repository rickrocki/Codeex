// Metro 693 · combineHeader
module.exports = function(H) {
  // F694
  function make694(env) {
    return H.capture(function module693(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.combineHeader = make6432(void 0);
      exports.extractCharset = make6436(scope);
      exports.getHeader = make6434(scope);
      exports.hasHeader = make6433(void 0);
      exports.isForbiddenMethod = make6426(scope);
      exports.isForbiddenRequestHeader = make6431(scope);
      exports.isHeaderName = make6428(scope);
      exports.isHeaderValue = make6429(scope);
      exports.isSupportedRequestUrl = make6427(scope);
      exports.isToken = make6425(scope);
      exports.normalizeHeaderValue = make6430(scope);
      exports.normalizeMethod = make6424(scope);
      exports.sortAndCombineHeaders = make6435(scope);
      const value2 = new RegExp("^[!#$%&'*+\\-.^_`|~0-9A-Za-z]+$", "");
      scope[0] = value2;
      const value3 = new RegExp("^[^\\0\\r\\n]*$", "");
      scope[1] = value3;
      const value4 = new RegExp("^[\\t\\n\\r ]+|[\\t\\n\\r ]+$", "g");
      scope[2] = value4;
      const value5 = new RegExp("^([A-Za-z][A-Za-z0-9+\\-.]*):", "");
      scope[3] = value5;
      const value6 = new RegExp(";\\s*charset\\s*=\\s*(\"([^\"]*)\"|([^;\\s]*))", "i");
      scope[4] = value6;
      const value7 = ["DELETE", "GET", "HEAD", "OPTIONS", "POST", "PUT"];
      scope[5] = value7;
      const value8 = ["CONNECT", "TRACE", "TRACK"];
      scope[6] = value8;
      const value9 = ["http", "https"];
      scope[7] = value9;
      const global_Set = H.globalValue("Set");
      const value10 = ["accept-charset", "accept-encoding", "access-control-request-headers", "access-control-request-method", "connection", "content-length", "cookie", "cookie2", "date", "dnt", "expect", "host", "keep-alive", "origin", "referer", "set-cookie", "te", "trailer", "transfer-encoding", "upgrade", "via"];
      const value11 = Reflect.construct(global_Set, [value10]);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[8] = value12;
      const value13 = ["proxy-", "sec-"];
      scope[9] = value13;
      const global_Set2 = H.globalValue("Set");
      const value14 = ["x-http-method", "x-http-method-override", "x-method-override"];
      const value15 = Reflect.construct(global_Set2, [value14]);
      const value16 = H.isObject(value15) ? value15 : void 0;
      scope[10] = value16;
      const global_Set3 = H.globalValue("Set");
      const value17 = ["set-cookie", "set-cookie2"];
      const value18 = Reflect.construct(global_Set3, [value17]);
      const value19 = H.isObject(value18) ? value18 : void 0;
      scope[11] = value19;
      return void 0;
    }, env);
  }

  // F6424 · normalizeMethod
  function make6424(env) {
    return H.capture(function normalizeMethod(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = arg1;
      r1 = r0.toUpperCase;
      r1 = Reflect.apply(r1, r0, []);
      r2 = env;
      r3 = r2[5];
      r2 = r3.includes;
      r2 = Reflect.apply(r2, r3, [r1]);
      if (r2) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F6425 · isToken
  function make6425(env) {
    return H.capture(function isToken(arg1) {
      "use strict";
      const value = env[0];
      const get_test = value.test;
      return Reflect.apply(get_test, value, [arg1]);
    }, env);
  }

  // F6426 · isForbiddenMethod
  function make6426(env) {
    return H.capture(function isForbiddenMethod(arg1) {
      "use strict";
      const value = env[6];
      const get_includes = value.includes;
      const get_toUpperCase = arg1.toUpperCase;
      const value2 = Reflect.apply(get_toUpperCase, arg1, []);
      return Reflect.apply(get_includes, value, [value2]);
    }, env);
  }

  // F6427 · isSupportedRequestUrl
  function make6427(env) {
    return H.capture(function isSupportedRequestUrl(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r5 = r3[3];
      r4 = r5.exec;
      r2 = arg1;
      r2 = Reflect.apply(r4, r5, [r2]);
      r0 = null;
      r1 = r2 == r0;
      r0 = void 0;
      r6 = void 0;
      if (!(r1)) {
        r6 = r2[1];
      }
      r2 = r6 !== r0;
      if (r2) {
        r5 = r3[7];
        r4 = r5.includes;
        r3 = r6.toLowerCase;
        r3 = Reflect.apply(r3, r6, []);
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      return r2;
    }, env);
  }

  // F6428 · isHeaderName
  function make6428(env) {
    return H.capture(function isHeaderName(arg1) {
      "use strict";
      const value = env[0];
      const get_test = value.test;
      return Reflect.apply(get_test, value, [arg1]);
    }, env);
  }

  // F6429 · isHeaderValue
  function make6429(env) {
    return H.capture(function isHeaderValue(arg1) {
      "use strict";
      const value = env[1];
      const get_test = value.test;
      return Reflect.apply(get_test, value, [arg1]);
    }, env);
  }

  // F6430 · normalizeHeaderValue
  function make6430(env) {
    return H.capture(function normalizeHeaderValue(arg1) {
      "use strict";
      const get_replace = arg1.replace;
      const value = env[2];
      return Reflect.apply(get_replace, arg1, [value, ""]);
    }, env);
  }

  // F6431 · isForbiddenRequestHeader
  function make6431(env) {
    return H.capture(function isForbiddenRequestHeader(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = H.scope(env);
      r4 = arg1;
      r3 = r4.toLowerCase;
      r4 = Reflect.apply(r3, r4, []);
      r1[0] = r4;
      r5 = r2[8];
      r3 = r5.has;
      r3 = Reflect.apply(r3, r5, [r4]);
      if (!(r3)) {
        r5 = r2[9];
        r3 = r5.some;
        r1 = make20499(r1);
        r1 = Reflect.apply(r3, r5, [r1]);
        if (!(r1)) {
          r3 = r2[10];
          r1 = r3.has;
          r1 = Reflect.apply(r1, r3, [r4]);
          if (r1) {
            r5 = arg2;
            r4 = r5.split;
            r3 = ",";
            r4 = Reflect.apply(r4, r5, [r3]);
            r3 = r4.some;
            r2 = make20500(r2);
            r1 = Reflect.apply(r3, r4, [r2]);
          }
          return r1;
        }
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F6432 · combineHeader
  function make6432(env) {
    return H.capture(function combineHeader(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = H.scope(env);
      r4 = arg1;
      r6 = arg2;
      r5 = arg3;
      r3 = r6.toLowerCase;
      r3 = Reflect.apply(r3, r6, []);
      r2[0] = r3;
      r3 = r4.find;
      r2 = make20501(r2);
      r3 = Reflect.apply(r3, r4, [r2]);
      r1 = void 0;
      if (!(r3 === r1)) {
        r9 = r3[1];
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r8 = r2.concat;
        r7 = ", ";
        r2 = "";
        r2 = Reflect.apply(r8, r2, [r9, r7, r5]);
        r0 = 1;
        r3[r0] = r2;
      } else {
        r3 = r4.push;
        r2 = [];
        r2[0] = r6;
        r2[1] = r5;
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F6433 · hasHeader
  function make6433(env) {
    return H.capture(function hasHeader(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      const get_toLowerCase = arg2.toLowerCase;
      const value = Reflect.apply(get_toLowerCase, arg2, []);
      scope[0] = value;
      const get_some = arg1.some;
      const value2 = make20502(scope);
      return Reflect.apply(get_some, arg1, [value2]);
    }, env);
  }

  // F6434 · getHeader
  function make6434(env) {
    return H.capture(function getHeader(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(null);
      r4 = arg2;
      r3 = r4.toLowerCase;
      r5 = Reflect.apply(r3, r4, []);
      r2[0] = r5;
      r3 = env;
      r4 = r3[11];
      r3 = r4.has;
      r3 = Reflect.apply(r3, r4, [r5]);
      if (!(r3)) {
        r4 = arg1;
        r3 = r4.filter;
        r2 = make20503(r2);
        r4 = Reflect.apply(r3, r4, [r2]);
        r3 = r4.map;
        r1 = void 0;
        r2 = make20504(r1);
        r5 = Reflect.apply(r3, r4, [r2]);
        r2 = r5.length;
        r0 = 0;
        r1 = r2 > r0;
        r2 = null;
        if (r1) {
          r4 = r5.join;
          r3 = ", ";
          r2 = Reflect.apply(r4, r5, [r3]);
        }
        return r2;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F6435 · sortAndCombineHeaders
  function make6435(env) {
    return H.capture(function sortAndCombineHeaders(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r0 = H.scope(null);
              r1 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r2 = globalThis;
              r3 = H.globalValue("Map");
              r4 = void 0;
              r18 = r4;
              r3 = Reflect.construct(r3, []);
              r5 = H.isObject(r3) ? r3 : r4;
              r0[0] = r5;
              r3 = arg1;
              r4 = H.begin(r3);
            case 52:
              handler = -1;
              r11 = r3;
              step = H.next(r4); if (step) { r12 = step.value; } else { r4 = r12 = void 0; };
              r11 = r4;
              if (r11 === r1) { block = 251; continue; }
              handler = 244;
              r14 = r12;
              r11 = H.begin(r14);
              r12 = r14;
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r12 = r11;
              r12 = r12 === r1;
              r13 = void 0;
              if (r12) { block = 97; continue; }
              r13 = r15;
            case 97:
              handler = 244;
              r9 = r13;
              r13 = void 0;
              if (r12) { block = 130; continue; }
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r14 = r11;
              r14 = r14 === r1;
              r13 = void 0;
              r12 = r14;
              if (r14) { block = 130; continue; }
              r13 = r15;
              r12 = r14;
            case 130:
              handler = 244;
              r8 = r13;
              if (r12) { block = 139; continue; }
              H.close(r11, false);
            case 139:
              handler = 244;
              r12 = r9;
              r11 = r12.toLowerCase;
              r13 = Reflect.apply(r11, r12, []);
              r7 = r13;
              r12 = r10[11];
              r11 = r12.has;
              r11 = Reflect.apply(r11, r12, [r13]);
              if (r11) { block = 239; continue; }
              r12 = r5.get;
              r11 = r7;
              r11 = Reflect.apply(r12, r5, [r11]);
              r6 = r11;
              if (r11 === r1) { block = 209; continue; }
              r13 = r6;
              r12 = r13.push;
              r11 = r8;
              r11 = Reflect.apply(r12, r13, [r11]);
              block = 234; continue;
            case 209:
              handler = 244;
              r13 = r5.set;
              r12 = r7;
              r14 = r8;
              r11 = [];
              r11[0] = r14;
              r11 = Reflect.apply(r13, r5, [r12, r11]);
            case 234:
              handler = 244;
              block = 52; continue;
            case 239:
              handler = 244;
              block = 52; continue;
            case 244:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 251:
              handler = -1;
              r4 = H.globalValue("Array");
              r3 = r4.from;
              r2 = r5.keys;
              r2 = Reflect.apply(r2, r5, []);
              r3 = Reflect.apply(r3, r4, [r2]);
              r2 = r3.sort;
              r1 = make20505(r1);
              r2 = Reflect.apply(r2, r3, [r1]);
              r1 = r2.map;
              r0 = make20506(r0);
              r2 = Reflect.apply(r1, r2, [r0]);
              r1 = r2.join;
              r0 = "";
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F6436 · extractCharset
  function make6436(env) {
    return H.capture(function extractCharset(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = null;
      if (!(r3 === r0)) {
        r1 = env;
        r2 = r1[4];
        r1 = r2.exec;
        r1 = Reflect.apply(r1, r2, [r3]);
        if (!(r1 === r0)) {
          r2 = r1[2];
          if (!(!(r2 == r0))) {
            r2 = r1[3];
          }
          if (!(!(r2 == r0))) {
            r2 = "";
          }
          r3 = "";
          r1 = void 0;
          if (!(r2 === r3)) {
            r1 = r2;
          }
          return r1;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F20499
  function make20499(env) {
    return H.capture(function fn20499(arg1) {
      "use strict";
      const value = env[0];
      const get_startsWith = value.startsWith;
      return Reflect.apply(get_startsWith, value, [arg1]);
    }, env);
  }

  // F20500
  function make20500(env) {
    return H.capture(function fn20500(arg1) {
      "use strict";
      const get_trim = arg1.trim;
      const value = Reflect.apply(get_trim, arg1, []);
      const value2 = env[6];
      const get_includes = value2.includes;
      const get_toUpperCase = value.toUpperCase;
      const value3 = Reflect.apply(get_toUpperCase, value, []);
      return Reflect.apply(get_includes, value2, [value3]);
    }, env);
  }

  // F20501
  function make20501(env) {
    return H.capture(function fn20501(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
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
      r2 = r3.toLowerCase;
      r2 = Reflect.apply(r2, r3, []);
      r1 = r1[0];
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F20502
  function make20502(env) {
    return H.capture(function fn20502(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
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
      r2 = r3.toLowerCase;
      r2 = Reflect.apply(r2, r3, []);
      r1 = r1[0];
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F20503
  function make20503(env) {
    return H.capture(function fn20503(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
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
      r2 = r3.toLowerCase;
      r2 = Reflect.apply(r2, r3, []);
      r1 = r1[0];
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F20504
  function make20504(env) {
    return H.capture(function fn20504(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, step, caught;
      r3 = arg1;
      r1 = H.begin(r3);
      r0 = r3;
      step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
      r0 = r1;
      r5 = void 0;
      r2 = r0 === r5;
      r0 = void 0;
      if (!(r2)) {
        step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
        r3 = r1;
        r3 = r3 === r5;
        r0 = void 0;
        r2 = r3;
        if (!(r3)) {
          r0 = r4;
          r2 = r3;
        }
      }
      if (!(r2)) {
        r2 = r1;
        H.close(r2, false);
      }
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  // F20505
  function make20505(env) {
    return H.capture(function fn20505(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r5 = arg2;
      r3 = r4.toUpperCase;
      r4 = Reflect.apply(r3, r4, []);
      r3 = r5.toUpperCase;
      r3 = Reflect.apply(r3, r5, []);
      if (!(r4 === r3)) {
        r2 = r4 < r3;
        r0 = 1;
        if (r2) {
          r0 = -1;
        }
        return r0;
      }
      r0 = 0;
      return r0;
    }, env);
  }

  // F20506
  function make20506(env) {
    return H.capture(function fn20506(arg1) {
      "use strict";
      const value = env[0];
      const get_get = value.get;
      const value2 = Reflect.apply(get_get, value, [arg1]);
      const get_join = value2.join;
      const value3 = Reflect.apply(get_join, value2, [", "]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, ": ", value3, "\r\n"]);
    }, env);
  }

  return make694(void 0);
};
