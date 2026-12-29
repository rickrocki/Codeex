// Metro 1134 · getLineManifest
module.exports = function(H) {
  // F1135
  function make1135(env) {
    return H.capture(function module1134(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make8385(void 0);
      scope[8] = make8386(scope);
      scope[9] = make8387(scope);
      scope[10] = make8388(scope);
      scope[11] = make8389(scope);
      scope[12] = make8390(void 0);
      scope[16] = make8391(scope);
      scope[17] = make8392(scope);
      scope[18] = make8393(scope);
      const fn_getLineManifest = make8394(scope);
      scope[19] = fn_getLineManifest;
      scope[20] = make8395(scope);
      scope[21] = make8398(scope);
      scope[22] = make8400(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.cachedProxyPrefixes = make8396(scope);
      exports.getLineManifest = fn_getLineManifest;
      exports.selfHostedApkUrls = make8397(scope);
      exports.selfHostedOtaUrls = make8399(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      scope[4] = "dsh.mobile.downloadLines.v1";
      scope[5] = 6000;
      const value8 = ["https://app.wnluo.com/api/public/download-lines-manifest", "https://raw.githubusercontent.com/WNLUO/dsh-mobile-plugin/releases/download/lines/lines.json", "https://ai-hub.wnluo.com/download-lines.json", "https://ai-hub-app-download-de-cdn.uxu.me/lines.json", "https://ai-hub-app-download-us-1.uxu.me/lines.json", "https://ai-hub-app-download-jp-1.uxu.me/lines.json"];
      scope[6] = value8;
      scope[13] = null;
      scope[14] = 0;
      scope[15] = null;
      return void 0;
    }, env);
  }

  // F8385 · canonical
  function make8385(env) {
    return H.capture(function canonical(arg1) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = {lines: null, updated_at: null, version: null};
      const get_lines = arg1.lines;
      value.lines = get_lines;
      const get_updated_at = arg1.updated_at;
      value.updated_at = get_updated_at;
      const get_version = arg1.version;
      value.version = get_version;
      return Reflect.apply(get_stringify, global_JSON, [value]);
    }, env);
  }

  // F8386 · publicKeyBytes
  function make8386(env) {
    return H.capture(function publicKeyBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r0 = void 0;
              handler = 178;
              r1 = env;
              r4 = r1[0];
              r1 = r1[1];
              r2 = r1[3];
              r2 = Reflect.apply(r4, r3, [r2]);
              r2 = r2.base64ToBytes;
              r1 = r1[4];
              r1 = Reflect.apply(r4, r3, [r1]);
              r4 = r1.LINES_PUBLIC_KEY;
              r1 = r4.trim;
              r1 = Reflect.apply(r1, r4, []);
              r1 = Reflect.apply(r2, r3, [r1]);
              r0 = r1;
              r2 = r1.length;
              r1 = 32;
              if (r2 === r1) { block = 176; continue; }
              r1 = r0;
              r2 = r1.length;
              r1 = 44;
              if (!(r2 === r1)) { block = 155; continue; }
              r1 = r0;
              r1 = r1[0];
              r2 = 48;
              if (!(r1 === r2)) { block = 155; continue; }
              r1 = r0;
              r1 = r1[2];
              if (!(r1 === r2)) { block = 155; continue; }
              r1 = r0;
              r2 = r1[3];
              r1 = 5;
              if (!(r2 === r1)) { block = 155; continue; }
              r1 = r0;
              r2 = r1[10];
              r1 = 33;
              if (!(r2 === r1)) { block = 155; continue; }
              r1 = r0;
              r2 = r1[11];
              r1 = 0;
              if (r2 === r1) { block = 157; continue; }
            case 155:
              handler = 178;
              block = 180; continue;
            case 157:
              handler = 178;
              r3 = r0;
              r2 = r3.subarray;
              r1 = 12;
              r1 = Reflect.apply(r2, r3, [r1]);
              handler = -1;
              return r1;
            case 176:
              handler = -1;
              return r0;
            case 178:
              handler = -1;
              r0 = caught;
            case 180:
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

  // F8387 · verify
  function make8387(env) {
    return H.capture(function verify(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[8];
              r6 = void 0;
              r4 = Reflect.apply(r1, r6, []);
              if (r4) { block = 20; continue; }
              r1 = false;
              return r1;
            case 20:
              handler = 125;
              r7 = arg1;
              r8 = r0[0];
              r5 = r0[1];
              r1 = r5[5];
              r1 = Reflect.apply(r8, r6, [r1]);
              r3 = r1.ed25519;
              r2 = r3.verify;
              r1 = r5[3];
              r1 = Reflect.apply(r8, r6, [r1]);
              r9 = r1.base64ToBytes;
              r10 = r7.signature;
              r1 = r10.trim;
              r1 = Reflect.apply(r1, r10, []);
              r1 = Reflect.apply(r9, r6, [r1]);
              r5 = r5[3];
              r5 = Reflect.apply(r8, r6, [r5]);
              r5 = r5.utf8Bytes;
              r0 = r0[7];
              r0 = Reflect.apply(r0, r6, [r7]);
              r0 = Reflect.apply(r5, r6, [r0]);
              r0 = Reflect.apply(r2, r3, [r1, r0, r4]);
              handler = -1;
              return r0;
            case 125:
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

  // F8388 · fetchOne
  function make8388(env) {
    return H.capture(function fetchOne(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F8389 · _fetchOne
  function make8389(env) {
    return H.capture(function _fetchOne() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21357(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F8390 · newer
  function make8390(env) {
    return H.capture(function newer(arg1, arg2) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = arg2;
      if (!(r0)) {
        return r1;
      }
      if (!(r1)) {
        return r0;
      }
      r3 = r1.updated_at;
      r2 = r0.updated_at;
      if (!(!(r3 > r2))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F8391 · sourcesForNow
  function make8391(env) {
    return H.capture(function sourcesForNow() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r5 = r4[0];
      r3 = r4[1];
      r3 = r3[6];
      r2 = void 0;
      r3 = Reflect.apply(r5, r2, [r3]);
      r3 = r3.inStartupBurst;
      r3 = Reflect.apply(r3, r2, []);
      r5 = r4[6];
      if (!(r3)) {
        r3 = r5;
      } else {
        r4 = r5.slice;
        r0 = 2;
        r1 = 0;
        r3 = Reflect.apply(r4, r5, [r1, r0]);
      }
      return r3;
    }, env);
  }

  // F8392 · fetchManifest
  function make8392(env) {
    return H.capture(function fetchManifest() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[18];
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

  // F8393 · _fetchManifest
  function make8393(env) {
    return H.capture(function _fetchManifest() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21358(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[18] = r2;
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

  // F8394 · getLineManifest
  function make8394(env) {
    return H.capture(function getLineManifest() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[20];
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

  // F8395 · _getLineManifest
  function make8395(env) {
    return H.capture(function _getLineManifest() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21359(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[20] = r2;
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

  // F8396 · cachedProxyPrefixes
  function make8396(env) {
    return H.capture(function cachedProxyPrefixes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = void 0;
              r8 = void 0;
              r7 = void 0;
              r0 = env;
              r0 = r0[13];
              r1 = [];
              if (r0) { block = 22; continue; }
              return r1;
            case 22:
              handler = -1;
              r0 = r0.lines;
              r5 = r0;
              r3 = H.begin(r5);
              r2 = 0;
              r4 = "https://github.com/";
              r0 = "github-proxy";
            case 48:
              handler = -1;
              r9 = r5;
              step = H.next(r3); if (step) { r9 = step.value; } else { r3 = r9 = void 0; };
              r10 = r3;
              if (r10 === r6) { block = 153; continue; }
              handler = 146;
              r8 = r9;
              r9 = r9.kind;
              if (!(r9 === r0)) { block = 144; continue; }
              r9 = r8;
              r9 = r9.enabled;
              if (!r9) { block = 144; continue; }
              r9 = r8;
              r10 = r9.url;
              r9 = r10.indexOf;
              r9 = Reflect.apply(r9, r10, [r4]);
              r7 = r9;
              if (!(r9 > r2)) { block = 142; continue; }
              r10 = r1.push;
              r9 = r8;
              r12 = r9.url;
              r11 = r12.slice;
              r9 = r7;
              r9 = Reflect.apply(r11, r12, [r2, r9]);
              r9 = Reflect.apply(r10, r1, [r9]);
            case 142:
              handler = 146;
              block = 48; continue;
            case 144:
              handler = 146;
              block = 48; continue;
            case 146:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 153:
              handler = -1;
              r0 = globalThis;
              r0 = H.globalValue("Set");
              r3 = void 0;
              r16 = r3;
              r15 = r1;
              r1 = Reflect.construct(r0, [r15]);
              r0 = [];
              r14 = H.isObject(r1) ? r1 : r3;
              r15 = r0;
              r13 = 0;
              r1 = H.append(r15, r14, r13);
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

  // F8397 · selfHostedApkUrls
  function make8397(env) {
    return H.capture(function selfHostedApkUrls(arg1) {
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

  // F8398 · _selfHostedApkUrls
  function make8398(env) {
    return H.capture(function _selfHostedApkUrls() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21360(r4);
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

  // F8399 · selfHostedOtaUrls
  function make8399(env) {
    return H.capture(function selfHostedOtaUrls(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[22];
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

  // F8400 · _selfHostedOtaUrls
  function make8400(env) {
    return H.capture(function _selfHostedOtaUrls() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21361(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[22] = r2;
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

  // F21357
  function make21357(env) {
    return H.capture(function fn21357(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make31162(scope));
    }, env);
  }

  // F21358
  function make21358(env) {
    return H.capture(function fn21358() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make31163(scope));
    }, env);
  }

  // F21359
  function make21359(env) {
    return H.capture(function fn21359() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make31164(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F21360
  function make21360(env) {
    return H.capture(function fn21360(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31165(scope));
    }, env);
  }

  // F21361
  function make21361(env) {
    return H.capture(function fn21361(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make31166(scope));
    }, env);
  }

  // F31162 · ?anon_0_
  function make31162(env) {
    return H.capture(function fn31162(arg1) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 867; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = globalThis;
              r9 = 4;
              if (r14 === r7) { block = 833; continue; }
            case 54:
              handler = 785;
              r2 = r4;
              r1[6] = r4;
              r14 = r1[5];
              if (r13 === r14) { block = 597; continue; }
              if (r5 === r14) { block = 565; continue; }
              if (r4 === r14) { block = 527; continue; }
              if (r7 === r14) { block = 362; continue; }
              if (r3 === r5) { block = 353; continue; }
              if (r3 === r4) { block = 311; continue; }
              r14 = r1[1];
              r14[3] = r0;
              r15 = r14[3];
              if (!r15) { block = 273; continue; }
              r14 = r14[3];
              r14 = r14.version;
              if (!(typeof r14 === "string")) { block = 273; continue; }
              r14 = r1[1];
              r16 = H.globalValue("Array");
              r15 = r16.isArray;
              r14 = r14[3];
              r14 = r14.lines;
              r14 = Reflect.apply(r15, r16, [r14]);
              if (!r14) { block = 273; continue; }
              r14 = r1[1];
              r14 = r14[3];
              r14 = r14.signature;
              if (!(typeof r14 === "string")) { block = 273; continue; }
              r14 = r1[1];
              r15 = r1[2];
              r15 = r15[9];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r11, [r14]);
              r15 = null;
              if (!r14) { block = 231; continue; }
              r14 = r1[1];
              r15 = r14[3];
            case 231:
              handler = 785;
              r1[4] = r13;
              r14 = r1[1];
              r16 = H.globalValue("clearTimeout");
              r14 = r14[1];
              r14 = Reflect.apply(r16, r11, [r14]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 273:
              handler = 785;
              r1[4] = r13;
              r14 = r1[1];
              r15 = H.globalValue("clearTimeout");
              r14 = r14[1];
              r14 = Reflect.apply(r15, r11, [r14]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              return r14;
            case 311:
              handler = 785;
              r1[4] = r13;
              r14 = r1[1];
              r15 = H.globalValue("clearTimeout");
              r14 = r14[1];
              r14 = Reflect.apply(r15, r11, [r14]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 353:
              handler = 785;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 362:
              handler = 785;
              if (r3 === r5) { block = 518; continue; }
              if (r3 === r4) { block = 476; continue; }
              r14 = r1[1];
              r14[2] = r0;
              r14 = r14[2];
              r14 = r14.ok;
              if (r14) { block = 431; continue; }
              r1[4] = r13;
              r14 = r1[1];
              r15 = H.globalValue("clearTimeout");
              r14 = r14[1];
              r14 = Reflect.apply(r15, r11, [r14]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              return r14;
            case 431:
              handler = 785;
              r14 = r1[1];
              r15 = r14[2];
              r14 = r15.json;
              r15 = Reflect.apply(r14, r15, []);
              r1[5] = r9;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 476:
              handler = 785;
              r1[4] = r13;
              r14 = r1[1];
              r15 = H.globalValue("clearTimeout");
              r14 = r14[1];
              r14 = Reflect.apply(r15, r11, [r14]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 518:
              handler = 785;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 527:
              handler = 785;
              r1[4] = r13;
              r14 = r1[1];
              r15 = H.globalValue("clearTimeout");
              r14 = r14[1];
              r14 = Reflect.apply(r15, r11, [r14]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              return r14;
            case 565:
              handler = 785;
              r15 = r1[1];
              r14 = r1[3];
              r6 = r14;
              r1[4] = r13;
              r16 = H.globalValue("clearTimeout");
              r15 = r15[1];
              r15 = Reflect.apply(r16, r11, [r15]);
              throw r14;
            case 597:
              handler = 785;
              if (r3 === r5) { block = 776; continue; }
              if (r3 === r4) { block = 757; continue; }
              r1[2] = r12;
              r15 = H.scope(null);
              r1[1] = r15;
              r16 = r1[0];
              r15[0] = r11;
              r15[1] = r11;
              r15[2] = r11;
              r15[3] = r11;
              r14 = H.globalValue("AbortController");
              r17 = void 0;
              r22 = r17;
              r14 = Reflect.construct(r14, []);
              r17 = H.isObject(r14) ? r14 : r17;
              r15[0] = r17;
              r19 = H.globalValue("setTimeout");
              r18 = r12[5];
              r14 = make36250(r15);
              r14 = Reflect.apply(r19, r11, [r14, r18]);
              r15[1] = r14;
              r1[4] = r4;
              r15 = H.globalValue("fetch");
              r14 = {signal: null, cache: "no-store"};
              r17 = r17.signal;
              r14.signal = r17;
              r15 = Reflect.apply(r15, r11, [r16, r14]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 757:
              handler = 785;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 776:
              handler = 785;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 785:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[3] = r14;
              r14 = r1[4];
              if (r13 === r14) { block = 824; continue; }
              if (r5 === r14) { block = 815; continue; }
              r1[5] = r4;
              block = 54; continue;
            case 815:
              handler = -1;
              r1[5] = r5;
              block = 54; continue;
            case 824:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 833:
              handler = -1;
              if (r3 === r5) { block = 865; continue; }
              if (r3 === r4) { block = 853; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 853:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 865:
              handler = -1;
              throw r0;
            case 867:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F31163 · ?anon_0_
  function make31163(env) {
    return H.capture(function fn31163() {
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
              if (r0 === r4) { block = 923; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r15 = 5;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = globalThis;
              r10 = 4;
              r9 = 6;
              r8 = null;
              if (r6 === r7) { block = 889; continue; }
            case 62:
              handler = 848;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r14 === r6) { block = 728; continue; }
              if (r5 === r6) { block = 622; continue; }
              if (r4 === r6) { block = 325; continue; }
              if (r7 === r6) { block = 294; continue; }
              if (r10 === r6) { block = 248; continue; }
              if (r15 === r6) { block = 239; continue; }
              if (r3 === r5) { block = 230; continue; }
              if (r3 === r4) { block = 207; continue; }
              r6 = r1[0];
              r6[2] = r0;
              r16 = r6[2];
              if (!r16) { block = 198; continue; }
              r16 = r1[1];
              r19 = H.globalValue("JSON");
              r18 = r19.parse;
              r17 = r6[2];
              r17 = Reflect.apply(r18, r19, [r17]);
              r6[3] = r17;
              r16 = r16[9];
              r6 = r6[3];
              r6 = Reflect.apply(r16, r12, [r6]);
              if (!r6) { block = 198; continue; }
              r6 = r1[0];
              r16 = r1[1];
              r6 = r6[3];
              r16[13] = r6;
            case 198:
              handler = 848;
              r1[2] = r14;
              block = 448; continue;
            case 207:
              handler = 848;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 230:
              handler = 848;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 239:
              handler = 848;
              r1[2] = r14;
              block = 448; continue;
            case 248:
              handler = 848;
              if (r3 === r5) { block = 285; continue; }
              if (r3 === r4) { block = 262; continue; }
              r1[2] = r14;
              block = 298; continue;
            case 262:
              handler = 848;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 285:
              handler = 848;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 294:
              handler = 848;
              r1[2] = r14;
            case 298:
              handler = 848;
              r6 = r1[0];
              r16 = r6[1];
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 325:
              handler = 848;
              if (r3 === r5) { block = 613; continue; }
              if (r3 === r4) { block = 594; continue; }
              r6 = r1[0];
              r16 = r1[1];
              r6[0] = r0;
              r18 = r6[0];
              r17 = r18.reduce;
              r16 = r16[12];
              r16 = Reflect.apply(r17, r18, [r16, r8]);
              r6[1] = r16;
              r6 = r6[1];
              if (r6) { block = 475; continue; }
              r6 = r1[1];
              r16 = r6[13];
              if (r16) { block = 448; continue; }
              r1[2] = r4;
              r16 = r6[3];
              r17 = r16.default;
              r16 = r17.getItem;
              r6 = r6[4];
              r16 = Reflect.apply(r16, r17, [r6]);
              r1[3] = r9;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 448:
              handler = 848;
              r6 = r1[1];
              r16 = r6[13];
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 475:
              handler = 848;
              r6 = r1[0];
              r16 = r1[1];
              r6 = r6[1];
              r16[13] = r6;
              r17 = H.globalValue("Date");
              r6 = r17.now;
              r6 = Reflect.apply(r6, r17, []);
              r16[14] = r6;
              r6 = r1[0];
              r16 = r1[1];
              r1[2] = r5;
              r17 = r16[3];
              r18 = r17.default;
              r17 = r18.setItem;
              r16 = r16[4];
              r20 = H.globalValue("JSON");
              r19 = r20.stringify;
              r6 = r6[1];
              r6 = Reflect.apply(r19, r20, [r6]);
              r16 = Reflect.apply(r17, r18, [r16, r6]);
              r1[3] = r10;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 594:
              handler = 848;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 613:
              handler = 848;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 622:
              handler = 848;
              if (r3 === r5) { block = 719; continue; }
              if (r3 === r4) { block = 700; continue; }
              r6 = r1[1];
              r17 = H.globalValue("Promise");
              r16 = r17.all;
              r18 = r6[16];
              r19 = Reflect.apply(r18, r12, []);
              r18 = r19.map;
              r6 = r6[10];
              r6 = Reflect.apply(r18, r19, [r6]);
              r16 = Reflect.apply(r16, r17, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 700:
              handler = 848;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 719:
              handler = 848;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 728:
              handler = 848;
              if (r3 === r5) { block = 839; continue; }
              if (r3 === r4) { block = 820; continue; }
              r1[1] = r13;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r12;
              r6[1] = r12;
              r6[2] = r12;
              r6[3] = r12;
              r16 = r13[0];
              r6 = r13[1];
              r6 = r6[6];
              r6 = Reflect.apply(r16, r12, [r6]);
              r6 = r6.whenStartupSettled;
              r16 = Reflect.apply(r6, r12, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 820:
              handler = 848;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 839:
              handler = 848;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 848:
              handler = -1;
              r6 = caught;
              r16 = r1[2];
              if (r14 === r16) { block = 880; continue; }
              if (r5 === r16) { block = 871; continue; }
              r1[3] = r15;
              block = 62; continue;
            case 871:
              handler = -1;
              r1[3] = r7;
              block = 62; continue;
            case 880:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 889:
              handler = -1;
              if (r3 === r5) { block = 921; continue; }
              if (r3 === r4) { block = 909; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 909:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 921:
              handler = -1;
              throw r0;
            case 923:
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

  // F31164 · ?anon_0_
  function make31164(env) {
    return H.capture(function fn31164() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 455; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 418; continue; }
              handler = 407;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 299; continue; }
              r5 = 1;
              if (r3 === r5) { block = 290; continue; }
              if (r3 === r4) { block = 271; continue; }
              r5 = r1[1];
              r5 = r5[0];
              if (r5) { block = 160; continue; }
              r5 = r1[2];
              r7 = r5[13];
              if (!r7) { block = 160; continue; }
              r7 = globalThis;
              r8 = H.globalValue("Date");
              r7 = r8.now;
              r7 = Reflect.apply(r7, r8, []);
              r5 = r5[14];
              r7 = r7 - r5;
              r5 = 300000;
              if (!(r7 < r5)) { block = 160; continue; }
              r5 = r1[2];
              r7 = r5[13];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 160:
              handler = 407;
              r9 = r1[2];
              r7 = r9[15];
              if (r7) { block = 252; continue; }
              r5 = r1[1];
              r10 = r9[17];
              r8 = void 0;
              r8 = Reflect.apply(r10, r8, []);
              r5[1] = r8;
              r8 = r5[1];
              r9[15] = r8;
              r8 = make36251(r5);
              r5[2] = r8;
              r11 = r5[1];
              r10 = r11.then;
              r9 = r5[2];
              r8 = r5[2];
              r8 = Reflect.apply(r10, r11, [r9, r8]);
              r8 = r5[1];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r8;
              return r5;
            case 252:
              handler = 407;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 271:
              handler = 407;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 290:
              handler = 407;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 299:
              handler = 407;
              r5 = 1;
              if (r3 === r5) { block = 398; continue; }
              if (r3 === r4) { block = 379; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(r7);
              r1[1] = r8;
              r7 = void 0;
              r8[0] = r7;
              r9 = r1[0];
              if (!(r9 === r7)) { block = 344; continue; }
              r9 = false;
            case 344:
              handler = 407;
              r8[0] = r9;
              r8[1] = r7;
              r8[2] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 379:
              handler = 407;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 398:
              handler = 407;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 407:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 418:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 453; continue; }
              if (r3 === r4) { block = 441; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 441:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 453:
              handler = -1;
              throw r0;
            case 455:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31165 · ?anon_0_
  function make31165(env) {
    return H.capture(function fn31165(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 364; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 327; continue; }
              handler = 316;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 215; continue; }
              r5 = 1;
              if (r3 === r5) { block = 206; continue; }
              if (r3 === r4) { block = 187; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r5 = r7[1];
              if (r5) { block = 111; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = [];
              r5 = {value: null, done: true};
              r5.value = r8;
              return r5;
            case 111:
              handler = 316;
              r5 = r7[1];
              r10 = r5.lines;
              r9 = r10.filter;
              r5 = void 0;
              r8 = make36252(r5);
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = r9.map;
              r7 = make36253(r7);
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = r8.filter;
              r5 = make36254(r5);
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 187:
              handler = 316;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 206:
              handler = 316;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 215:
              handler = 316;
              r5 = 1;
              if (r3 === r5) { block = 307; continue; }
              if (r3 === r4) { block = 288; continue; }
              r7 = H.scope(null);
              r1[1] = r7;
              r8 = r1[0];
              r7[0] = r8;
              r8 = void 0;
              r7[1] = r8;
              r7 = env.p;
              r7 = r7[19];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 288:
              handler = 316;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 307:
              handler = 316;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 316:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 327:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 362; continue; }
              if (r3 === r4) { block = 350; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 350:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 362:
              handler = -1;
              throw r0;
            case 364:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31166 · ?anon_0_
  function make31166(env) {
    return H.capture(function fn31166(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 436; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 399; continue; }
              handler = 388;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 263; continue; }
              r5 = 1;
              if (r3 === r5) { block = 254; continue; }
              if (r3 === r4) { block = 235; continue; }
              r7 = r1[4];
              r7[4] = r0;
              r5 = r7[4];
              if (r5) { block = 114; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r8 = [];
              r5 = {value: null, done: true};
              r5.value = r8;
              return r5;
            case 114:
              handler = 388;
              r5 = r7[4];
              r10 = r5.lines;
              r9 = r10.filter;
              r5 = void 0;
              r8 = make36255(r5);
              r10 = Reflect.apply(r9, r10, [r8]);
              r9 = r10.filter;
              r8 = make36256(r7);
              r10 = Reflect.apply(r9, r10, [r8]);
              r9 = r10.map;
              r8 = make36257(r5);
              r10 = Reflect.apply(r9, r10, [r8]);
              r9 = r10.filter;
              r8 = make36258(r5);
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = r9.map;
              r7 = make36259(r7);
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = r8.filter;
              r5 = make36260(r5);
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 235:
              handler = 388;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 254:
              handler = 388;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 263:
              handler = 388;
              r5 = 1;
              if (r3 === r5) { block = 379; continue; }
              if (r3 === r4) { block = 360; continue; }
              r7 = H.scope(null);
              r1[4] = r7;
              r8 = r1[0];
              r7[0] = r8;
              r8 = r1[1];
              r7[1] = r8;
              r8 = r1[2];
              r7[2] = r8;
              r8 = r1[3];
              r7[3] = r8;
              r8 = void 0;
              r7[4] = r8;
              r7 = env.p;
              r7 = r7[19];
              r7 = Reflect.apply(r7, r8, []);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 360:
              handler = 388;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 379:
              handler = 388;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 388:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 399:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 434; continue; }
              if (r3 === r4) { block = 422; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 422:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 434:
              handler = -1;
              throw r0;
            case 436:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36250
  function make36250(env) {
    return H.capture(function fn36250() {
      const value = env[0];
      const get_abort = value.abort;
      return Reflect.apply(get_abort, value, []);
    }, env);
  }

  // F36251 · clear
  function make36251(env) {
    return H.capture(function clear() {
      var r0, r1, r2, r3;
      r1 = env.p;
      r3 = r1[15];
      r2 = env;
      r2 = r2[1];
      if (!(!(r3 === r2))) {
        r0 = null;
        r1[15] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36252
  function make36252(env) {
    return H.capture(function fn36252(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.kind;
      r0 = "self-hosted";
      r0 = r2 === r0;
      if (r0) {
        r0 = r1.enabled;
      }
      return r0;
    }, env);
  }

  // F36253
  function make36253(env) {
    return H.capture(function fn36253(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r3 = r1.artifacts;
      r0 = null;
      r0 = r3 == r0;
      r2 = void 0;
      if (!(r0)) {
        r2 = r3.apk;
      }
      if (!(typeof r2 === "string")) {
        r4 = r1.url;
      } else {
        r1 = r1.artifacts;
        r4 = r1.apk;
      }
      r1 = env;
      r3 = r4.replace;
      r2 = r1[0];
      r1 = "{build}";
      r1 = Reflect.apply(r3, r4, [r1, r2]);
      return r1;
    }, env);
  }

  // F36254
  function make36254(env) {
    return H.capture(function fn36254(arg1) {
      const get_startsWith = arg1.startsWith;
      return Reflect.apply(get_startsWith, arg1, ["https://"]);
    }, env);
  }

  // F36255
  function make36255(env) {
    return H.capture(function fn36255(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.kind;
      r0 = "self-hosted";
      r0 = r2 === r0;
      if (r0) {
        r0 = r1.enabled;
      }
      return r0;
    }, env);
  }

  // F36256
  function make36256(env) {
    return H.capture(function fn36256(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = r2.platforms;
      r0 = !r1;
      if (r1) {
        r1 = env;
        r3 = r2.platforms;
        r2 = r3.includes;
        r1 = r1[0];
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F36257
  function make36257(env) {
    return H.capture(function fn36257(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.artifacts;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.ota;
      }
      return r1;
    }, env);
  }

  // F36258
  function make36258(env) {
    return H.capture(function fn36258(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F36259
  function make36259(env) {
    return H.capture(function fn36259(arg1) {
      const get_replace = arg1.replace;
      const value = env[0];
      const value2 = Reflect.apply(get_replace, arg1, ["{platform}", value]);
      const get_replace2 = value2.replace;
      const value3 = env[1];
      const value4 = Reflect.apply(get_replace2, value2, ["{runtime}", value3]);
      const get_replace3 = value4.replace;
      const value5 = env[2];
      const value6 = Reflect.apply(get_replace3, value4, ["{channel}", value5]);
      const get_replace4 = value6.replace;
      const value7 = env[3];
      return Reflect.apply(get_replace4, value6, ["{asset}", value7]);
    }, env);
  }

  // F36260
  function make36260(env) {
    return H.capture(function fn36260(arg1) {
      const get_startsWith = arg1.startsWith;
      return Reflect.apply(get_startsWith, arg1, ["https://"]);
    }, env);
  }

  return make1135(void 0);
};
