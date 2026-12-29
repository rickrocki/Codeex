// Metro 1547 · localPageUrl
module.exports = function(H) {
  // F1548
  function make1548(env) {
    return H.capture(function module1547(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = H.scope(env);
      r8 = metroRequire;
      r4[0] = r8;
      r7 = exports;
      r5 = dependencies;
      r4[1] = r5;
      r2 = void 0;
      r3 = make11212(r2);
      r4[8] = r3;
      r6 = make11213(r4);
      r4[9] = r6;
      r3 = make11215(r4);
      r4[15] = r3;
      r3 = make11216(r4);
      r4[16] = r3;
      r3 = make11217(r4);
      r4[17] = r3;
      r3 = make11218(r4);
      r4[18] = r3;
      r3 = make11221(r4);
      r4[21] = r3;
      r3 = make11222(r4);
      r4[22] = r3;
      r3 = make11224(r4);
      r4[23] = r3;
      r3 = make11229(r4);
      r4[24] = r3;
      r3 = globalThis;
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = "__esModule";
      r9 = {value: true};
      r9 = Reflect.apply(r11, r12, [r7, r10, r9]);
      r9 = make11219(r4);
      r7.classifyAddress = r9;
      r9 = make11226(r4);
      r7.localPageShimKey = r9;
      r9 = make11227(r4);
      r7.localPageShimScript = r9;
      r7.localPageUrl = r6;
      r6 = make11228(r4);
      r7.mountShimPort = r6;
      r6 = make11214(r4);
      r7.pageNavigationPlan = r6;
      r6 = make11223(r4);
      r7.resolveDeferredNavigation = r6;
      r6 = make11220(r4);
      r7.resolveLocalAddress = r6;
      r6 = make11225(r4);
      r7.shimMountPortOf = r6;
      r6 = r5[0];
      r7 = Reflect.apply(r8, r2, [r6]);
      r6 = r7.default;
      r5 = r5[1];
      r5 = Reflect.apply(r8, r2, [r5]);
      r5 = Reflect.apply(r6, r7, [r5]);
      r4[2] = r5;
      r0 = 1200;
      r4[3] = r0;
      r0 = 10000;
      r4[4] = r0;
      r5 = H.globalValue("Map");
      r6 = void 0;
      r16 = r6;
      r5 = Reflect.construct(r5, []);
      r5 = H.isObject(r5) ? r5 : r6;
      r4[5] = r5;
      r5 = H.globalValue("globalThis");
      r6 = r5.fetch;
      r5 = void 0;
      if (!(!(typeof r6 === "function"))) {
        r6 = H.globalValue("globalThis");
        r8 = r6.fetch;
        r7 = r8.bind;
        r6 = H.globalValue("globalThis");
        r5 = Reflect.apply(r7, r8, [r6]);
      }
      r4[6] = r5;
      r7 = H.globalValue("Set");
      r6 = void 0;
      r15 = ["localhost", "127.0.0.1", "::1", "0.0.0.0", "::"];
      r16 = r6;
      r5 = Reflect.construct(r7, [r15]);
      r5 = H.isObject(r5) ? r5 : r6;
      r4[7] = r5;
      r4[10] = r0;
      r0 = 2000;
      r4[11] = r0;
      r1 = 64;
      r4[12] = r1;
      r5 = H.globalValue("Map");
      r6 = void 0;
      r16 = r6;
      r5 = Reflect.construct(r5, []);
      r5 = H.isObject(r5) ? r5 : r6;
      r4[13] = r5;
      r5 = H.globalValue("Map");
      r6 = void 0;
      r16 = r6;
      r5 = Reflect.construct(r5, []);
      r5 = H.isObject(r5) ? r5 : r6;
      r4[14] = r5;
      r4[19] = r0;
      r3 = H.globalValue("Map");
      r5 = void 0;
      r16 = r5;
      r3 = Reflect.construct(r3, []);
      r3 = H.isObject(r3) ? r3 : r5;
      r4[20] = r3;
      return r2;
    }, env);
  }

  // F11212 · keyOf
  function make11212(env) {
    return H.capture(function keyOf(arg1) {
      const get_scheme = arg1.scheme;
      const get_host = arg1.host;
      const get_port = arg1.port;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_scheme, "://", get_host, ":", get_port]);
    }, env);
  }

  // F11213 · localPageUrl
  function make11213(env) {
    return H.capture(function localPageUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r0 = arg1;
      r1 = env;
      r3 = r1[7];
      r2 = r3.has;
      r1 = r0.host;
      r1 = Reflect.apply(r2, r3, [r1]);
      r7 = "localhost";
      if (!(r1)) {
        r7 = r0.host;
      }
      r6 = r0.scheme;
      r5 = r0.port;
      r3 = r0.path;
      r1 = r3.startsWith;
      r2 = "/";
      r1 = Reflect.apply(r1, r3, [r2]);
      r0 = r0.path;
      if (!(r1)) {
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r1 = r1.concat;
        r4 = Reflect.apply(r1, r2, [r0]);
      } else {
        r4 = r0;
      }
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r3 = r0.concat;
      r10 = ":";
      r12 = "://";
      r14 = "";
      r13 = r6;
      r11 = r7;
      r9 = r5;
      r8 = r4;
      r0 = Reflect.apply(r3, r14, [r13, r12, r11, r10, r9, r8]);
      return r0;
    }, env);
  }

  // F11214 · pageNavigationPlan
  function make11214(env) {
    return H.capture(function pageNavigationPlan(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r4 = env;
      r7 = arguments[1];
      r1 = void 0;
      if (!(!(r7 === r1))) {
        r3 = r4[0];
        r2 = r4[1];
        r2 = r2[2];
        r2 = Reflect.apply(r3, r1, [r2]);
        r2 = r2.getPreviewSnapshot;
        r2 = Reflect.apply(r2, r1, []);
        r7 = r2.ports;
      }
      r5 = H.scope(env);
      r6 = arg1;
      r5[0] = r1;
      r9 = r4[0];
      r2 = r4[1];
      r3 = r2[2];
      r3 = Reflect.apply(r9, r1, [r3]);
      r3 = r3.parsePreviewTarget;
      r3 = Reflect.apply(r3, r1, [r6]);
      r5[0] = r3;
      if (!(r3)) {
        r6 = {kind: "allow"};
        return r6;
      }
      r8 = arguments[2];
      r6 = !r8;
      if (r8) {
        r2 = r2[2];
        r2 = Reflect.apply(r9, r1, [r2]);
        r2 = r2.isPreviewForSource;
        r6 = Reflect.apply(r2, r1, [r8]);
      }
      r2 = r6;
      if (r6) {
        r9 = r7.some;
        r8 = make23054(r5);
        r2 = Reflect.apply(r9, r7, [r8]);
      }
      if (!(r2)) {
        r2 = r6;
        if (r2) {
          r9 = r7.some;
          r8 = make23055(r5);
          r2 = Reflect.apply(r9, r7, [r8]);
        }
        if (!(r2)) {
          r2 = !r6;
          if (!(r6)) {
            r6 = r7.some;
            r5 = make23056(r5);
            r2 = Reflect.apply(r6, r7, [r5]);
          }
          if (!(r2)) {
            r7 = r4[5];
            r6 = r7.get;
            r19 = r3.scheme;
            r17 = r3.host;
            r15 = r3.port;
            r2 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r10 = r5.concat;
            r16 = ":";
            r18 = "://";
            r20 = "";
            r5 = Reflect.apply(r10, r20, [r19, r18, r17, r16, r15]);
            r5 = Reflect.apply(r6, r7, [r5]);
            r1 = null;
            if (!(!(r5 == r1))) {
              r5 = 0;
            }
            r6 = H.globalValue("Date");
            r2 = r6.now;
            r2 = Reflect.apply(r2, r6, []);
            if (!(!(r5 > r2))) {
              r2 = {kind: "allow"};
              return r2;
            }
          }
          r2 = {kind: "defer", target: null, url: null};
          r2.target = r3;
          r7 = r4[7];
          r6 = r7.has;
          r5 = r3.host;
          r5 = Reflect.apply(r6, r7, [r5]);
          r12 = "localhost";
          if (!(r5)) {
            r12 = r3.host;
          }
          r11 = r3.scheme;
          r10 = r3.port;
          r6 = r3.path;
          r5 = r6.startsWith;
          r7 = "/";
          r6 = Reflect.apply(r5, r6, [r7]);
          r5 = r3.path;
          if (!(r6)) {
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r6 = r6.concat;
            r9 = Reflect.apply(r6, r7, [r5]);
          } else {
            r9 = r5;
          }
          r5 = globalThis;
          r5 = H.globalValue("HermesInternal");
          r8 = r5.concat;
          r16 = ":";
          r18 = "://";
          r20 = "";
          r19 = r11;
          r17 = r12;
          r15 = r10;
          r14 = r9;
          r5 = Reflect.apply(r8, r20, [r19, r18, r17, r16, r15, r14]);
          r2.url = r5;
          return r2;
        }
        r2 = {kind: "defer", target: null, url: null};
        r2.target = r3;
        r6 = r4[7];
        r5 = r6.has;
        r4 = r3.host;
        r4 = Reflect.apply(r5, r6, [r4]);
        r10 = "localhost";
        if (!(r4)) {
          r10 = r3.host;
        }
        r9 = r3.scheme;
        r8 = r3.port;
        r6 = r3.path;
        r4 = r6.startsWith;
        r5 = "/";
        r4 = Reflect.apply(r4, r6, [r5]);
        r3 = r3.path;
        if (!(r4)) {
          r4 = globalThis;
          r4 = H.globalValue("HermesInternal");
          r4 = r4.concat;
          r7 = Reflect.apply(r4, r5, [r3]);
        } else {
          r7 = r3;
        }
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r6 = r3.concat;
        r16 = ":";
        r18 = "://";
        r20 = "";
        r19 = r9;
        r17 = r10;
        r15 = r8;
        r14 = r7;
        r3 = Reflect.apply(r6, r20, [r19, r18, r17, r16, r15, r14]);
        r2.url = r3;
        return r2;
      }
      r2 = {kind: "allow"};
      return r2;
    }, env);
  }

  // F11215 · probeOnce
  function make11215(env) {
    return H.capture(function probeOnce(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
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

  // F11216 · _probeOnce
  function make11216(env) {
    return H.capture(function _probeOnce() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23057(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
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

  // F11217 · directReachable
  function make11217(env) {
    return H.capture(function directReachable(arg1) {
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

  // F11218 · _directReachable
  function make11218(env) {
    return H.capture(function _directReachable() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23058(r4);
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

  // F11219 · classifyAddress
  function make11219(env) {
    return H.capture(function classifyAddress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("String");
      if (!(r2)) {
        r2 = "";
      }
      r0 = void 0;
      r2 = Reflect.apply(r1, r0, [r2]);
      r1 = r2.trim;
      r3 = Reflect.apply(r1, r2, []);
      if (!(r3)) {
        r1 = "unsupported";
        return r1;
      }
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[2];
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.parsePreviewTarget;
      r1 = Reflect.apply(r1, r0, [r3]);
      if (!(r1)) {
        r2 = new RegExp("^https?:\\/\\/", "i");
        r1 = r2.test;
        r2 = Reflect.apply(r1, r2, [r3]);
        r1 = "unsupported";
        if (r2) {
          r1 = "public";
        }
        return r1;
      }
      r1 = "local";
      return r1;
    }, env);
  }

  // F11220 · resolveLocalAddress
  function make11220(env) {
    return H.capture(function resolveLocalAddress(arg1) {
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

  // F11221 · _resolveLocalAddress
  function make11221(env) {
    return H.capture(function _resolveLocalAddress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23059(r4);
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

  // F11222 · noteResolveFailure
  function make11222(env) {
    return H.capture(function noteResolveFailure(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = r3[20];
            r6 = r2.set;
            r4 = globalThis;
            r5 = H.globalValue("Date");
            r4 = r5.now;
            r4 = Reflect.apply(r4, r5, []);
            r1 = r3[19];
            r5 = r4 + r1;
            r4 = arg1;
            r4 = Reflect.apply(r6, r2, [r4, r5]);
            r2 = r2.size;
            r0 = r3[12];
            r1 = void 0;
            if (!(r2 > r0)) { block = 115; continue; }
          case 61:
            r2 = r3[20];
            r4 = r2.keys;
            r5 = Reflect.apply(r4, r2, []);
            r4 = r5.next;
            r4 = Reflect.apply(r4, r5, []);
            r5 = r4.value;
            if (r5 === r1) { block = 115; continue; }
            r4 = r2.delete;
            r4 = Reflect.apply(r4, r2, [r5]);
            r2 = r2.size;
            r0 = r3[12];
            if (r2 > r0) { block = 61; continue; }
          case 115:
            return r1;
        }
      }
    }, env);
  }

  // F11223 · resolveDeferredNavigation
  function make11223(env) {
    return H.capture(function resolveDeferredNavigation(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[23];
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

  // F11224 · _resolveDeferredNavigation
  function make11224(env) {
    return H.capture(function _resolveDeferredNavigation() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23060(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[23] = r2;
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

  // F11225 · shimMountPortOf
  function make11225(env) {
    return H.capture(function shimMountPortOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r6 = void 0;
              r1 = void 0;
              if (!(typeof r5 === "string")) { block = 161; continue; }
              if (!r5) { block = 161; continue; }
              r0 = null;
              r1 = null;
              handler = 157;
              r3 = globalThis;
              r4 = H.globalValue("JSON");
              r2 = r4.parse;
              r1 = Reflect.apply(r2, r4, [r5]);
              handler = -1;
              r2 = r1;
              if (!r2) { block = 155; continue; }
              r2 = env;
              r4 = r1;
              r4 = r4.kind;
              r5 = r2[0];
              r2 = r2[1];
              r2 = r2[4];
              r2 = Reflect.apply(r5, r6, [r2]);
              r2 = r2.PREVIEW_SHIM_MOUNT_KIND;
              if (!(r4 === r2)) { block = 155; continue; }
              r2 = r1.port;
              r1 = null;
              if (!(typeof r2 === "number")) { block = 153; continue; }
              r4 = H.globalValue("Number");
              r3 = r4.isSafeInteger;
              r3 = Reflect.apply(r3, r4, [r2]);
              r1 = null;
              if (!r3) { block = 153; continue; }
              r3 = 0;
              r3 = r2 > r3;
              r1 = null;
              if (!r3) { block = 153; continue; }
              r3 = 65535;
              r3 = r2 <= r3;
              r1 = null;
              if (!r3) { block = 153; continue; }
              r1 = r2;
            case 153:
              handler = -1;
              return r1;
            case 155:
              handler = -1;
              return r0;
            case 157:
              handler = -1;
              r1 = caught;
              return r0;
            case 161:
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

  // F11226 · localPageShimKey
  function make11226(env) {
    return H.capture(function localPageShimKey() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[2];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.previewShimTable;
      r4 = Reflect.apply(r1, r0, []);
      r1 = "";
      if (r4) {
        r2 = globalThis;
        r3 = H.globalValue("JSON");
        r2 = r3.stringify;
        r1 = Reflect.apply(r2, r3, [r4]);
      }
      return r1;
    }, env);
  }

  // F11227 · localPageShimScript
  function make11227(env) {
    return H.capture(function localPageShimScript() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[0];
      r2 = r1[1];
      r1 = r2[2];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.previewShimTable;
      r3 = Reflect.apply(r1, r0, []);
      r1 = "";
      if (r3) {
        r2 = r2[4];
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.previewShimScript;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F11228 · mountShimPort
  function make11228(env) {
    return H.capture(function mountShimPort(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[24];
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

  // F11229 · _mountShimPort
  function make11229(env) {
    return H.capture(function _mountShimPort() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23061(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[24] = r2;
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

  // F23054
  function make23054(env) {
    return H.capture(function fn23054(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r2 = r4.listenPort;
      r1 = env;
      r3 = r1[0];
      r1 = r3.port;
      r1 = r2 === r1;
      if (r1) {
        r5 = r4.scheme;
        r2 = r3.scheme;
        r1 = r5 === r2;
      }
      if (r1) {
        r2 = env.p;
        r6 = r2[7];
        r5 = r6.has;
        r2 = r3.host;
        r2 = Reflect.apply(r5, r6, [r2]);
        if (!(r2)) {
          r4 = r4.host;
          r3 = r3.host;
          r2 = r4 === r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F23055
  function make23055(env) {
    return H.capture(function fn23055(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r2 = r4.port;
      r1 = env;
      r3 = r1[0];
      r1 = r3.port;
      r1 = r2 === r1;
      if (r1) {
        r5 = r4.scheme;
        r2 = r3.scheme;
        r1 = r5 === r2;
      }
      if (r1) {
        r5 = r4.host;
        r2 = r3.host;
        r2 = r5 === r2;
        if (!(r2)) {
          r5 = env.p;
          r6 = r5[7];
          r5 = r6.has;
          r3 = r3.host;
          r3 = Reflect.apply(r5, r6, [r3]);
          if (r3) {
            r5 = r6.has;
            r4 = r4.host;
            r3 = Reflect.apply(r5, r6, [r4]);
          }
          r2 = r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F23056
  function make23056(env) {
    return H.capture(function fn23056(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r5 = r3.listenPort;
      r2 = env;
      r2 = r2[0];
      r4 = r2.port;
      r0 = r5 === r4;
      if (!(r0)) {
        r3 = r3.port;
        r2 = r2.port;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F23057
  function make23057(env) {
    return H.capture(function fn23057(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[5] = 0;
      scope[4] = 0;
      return H.generator(make31964(scope));
    }, env);
  }

  // F23058
  function make23058(env) {
    return H.capture(function fn23058(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make31965(scope));
    }, env);
  }

  // F23059
  function make23059(env) {
    return H.capture(function fn23059(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      const value2 = arguments[2];
      scope[2] = value2;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      const value3 = H.generator(make31966(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F23060
  function make23060(env) {
    return H.capture(function fn23060(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      const value2 = arguments[2];
      scope[2] = value2;
      const value3 = arguments[3];
      scope[3] = value3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value4 = H.generator(make31967(scope));
      const get_next = value4.next;
      Reflect.apply(get_next, value4, []);
      return value4;
    }, env);
  }

  // F23061
  function make23061(env) {
    return H.capture(function fn23061(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[6] = 0;
      scope[7] = 0;
      const value2 = H.generator(make31968(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F31964 · ?anon_0_
  function make31964(env) {
    return H.capture(function fn31964(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 507; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r12 === r7) { block = 473; continue; }
            case 51:
              handler = 425;
              r2 = r4;
              r1[5] = r4;
              r12 = r1[2];
              if (r11 === r12) { block = 251; continue; }
              if (r5 === r12) { block = 219; continue; }
              if (r4 === r12) { block = 177; continue; }
              if (r3 === r5) { block = 168; continue; }
              if (r3 === r4) { block = 126; continue; }
              r1[4] = r11;
              r12 = r1[1];
              r13 = H.globalValue("clearTimeout");
              r12 = r12[1];
              r12 = Reflect.apply(r13, r9, [r12]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: true, done: true};
              return r12;
            case 126:
              handler = 425;
              r1[4] = r11;
              r12 = r1[1];
              r13 = H.globalValue("clearTimeout");
              r12 = r12[1];
              r12 = Reflect.apply(r13, r9, [r12]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 168:
              handler = 425;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 177:
              handler = 425;
              r1[4] = r11;
              r12 = r1[1];
              r13 = H.globalValue("clearTimeout");
              r12 = r12[1];
              r12 = Reflect.apply(r13, r9, [r12]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: false, done: true};
              return r12;
            case 219:
              handler = 425;
              r13 = r1[1];
              r12 = r1[3];
              r6 = r12;
              r1[4] = r11;
              r14 = H.globalValue("clearTimeout");
              r13 = r13[1];
              r13 = Reflect.apply(r14, r9, [r13]);
              throw r12;
            case 251:
              handler = 425;
              if (r3 === r5) { block = 416; continue; }
              if (r3 === r4) { block = 397; continue; }
              r13 = H.scope(null);
              r1[1] = r13;
              r14 = r1[0];
              r13[0] = r9;
              r13[1] = r9;
              r12 = H.globalValue("AbortController");
              r15 = void 0;
              r20 = r15;
              r12 = Reflect.construct(r12, []);
              r15 = H.isObject(r12) ? r12 : r15;
              r13[0] = r15;
              r17 = H.globalValue("setTimeout");
              r16 = r10[3];
              r12 = make36661(r13);
              r12 = Reflect.apply(r17, r9, [r12, r16]);
              r13[1] = r12;
              r1[4] = r4;
              r13 = r10[6];
              r12 = {method: "HEAD", mode: "no-cors", cache: "no-store", signal: null};
              r15 = r15.signal;
              r12.signal = r15;
              r13 = Reflect.apply(r13, r9, [r14, r12]);
              r1[2] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 397:
              handler = 425;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 416:
              handler = 425;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 425:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[3] = r12;
              r12 = r1[4];
              if (r11 === r12) { block = 464; continue; }
              if (r5 === r12) { block = 455; continue; }
              r1[2] = r4;
              block = 51; continue;
            case 455:
              handler = -1;
              r1[2] = r5;
              block = 51; continue;
            case 464:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 473:
              handler = -1;
              if (r3 === r5) { block = 505; continue; }
              if (r3 === r4) { block = 493; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 493:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 505:
              handler = -1;
              throw r0;
            case 507:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31965 · ?anon_0_
  function make31965(env) {
    return H.capture(function fn31965(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 359; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 322; continue; }
              handler = 311;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 302; continue; }
              if (r3 === r4) { block = 283; continue; }
              r9 = env.p;
              r7 = H.scope(r9);
              r11 = r1[0];
              r7[0] = r11;
              r5 = r9[6];
              if (r5) { block = 107; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 107:
              handler = 311;
              r8 = r9[13];
              r5 = r8.get;
              r5 = Reflect.apply(r5, r8, [r11]);
              if (!r5) { block = 151; continue; }
              r10 = r5.until;
              r8 = globalThis;
              r12 = H.globalValue("Date");
              r8 = r12.now;
              r8 = Reflect.apply(r8, r12, []);
              if (r10 > r8) { block = 259; continue; }
            case 151:
              handler = 311;
              r10 = r9[14];
              r8 = r10.get;
              r8 = Reflect.apply(r8, r10, [r11]);
              if (r8) { block = 240; continue; }
              r12 = r9[15];
              r9 = void 0;
              r13 = Reflect.apply(r12, r9, [r11]);
              r12 = r13.then;
              r9 = make36662(r7);
              r12 = Reflect.apply(r12, r13, [r9]);
              r9 = r12.finally;
              r7 = make36663(r7);
              r9 = Reflect.apply(r9, r12, [r7]);
              r7 = r10.set;
              r7 = Reflect.apply(r7, r10, [r11, r9]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r9;
              return r7;
            case 240:
              handler = 311;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 259:
              handler = 311;
              r7 = r5.ok;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 283:
              handler = 311;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 302:
              handler = 311;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 311:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 322:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 357; continue; }
              if (r3 === r4) { block = 345; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 345:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 357:
              handler = -1;
              throw r0;
            case 359:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31966 · ?anon_0_
  function make31966(env) {
    return H.capture(function fn31966(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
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
              if (r0 === r4) { block = 2073; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r16 = 5;
              r15 = 0;
              r14 = void 0;
              r5 = 1;
              r13 = env.p;
              r12 = globalThis;
              r11 = "http://localhost:";
              r10 = 4;
              r9 = null;
              r8 = 6;
              if (r6 === r7) { block = 2039; continue; }
            case 68:
              handler = 2011;
              r2 = r4;
              r1[9] = r4;
              r6 = r1[8];
              if (r15 === r6) { block = 1815; continue; }
              if (r5 === r6) { block = 958; continue; }
              if (r4 === r6) { block = 813; continue; }
              if (r7 === r6) { block = 672; continue; }
              if (r10 === r6) { block = 462; continue; }
              if (r16 === r6) { block = 408; continue; }
              if (r3 === r5) { block = 399; continue; }
              if (r3 === r4) { block = 376; continue; }
              r1[7] = r15;
              r6 = r1[5];
              r17 = r1[6];
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[2];
              r17 = Reflect.apply(r18, r14, [r17]);
              r17 = r17.isPreviewForSource;
              r6 = r6[1];
              r17 = Reflect.apply(r17, r14, [r6]);
              if (!r17) { block = 238; continue; }
              r6 = r1[5];
              r18 = r1[6];
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[2];
              r18 = Reflect.apply(r19, r14, [r18]);
              r18 = r18.getPreviewSnapshot;
              r18 = Reflect.apply(r18, r14, []);
              r19 = r18.ports;
              r18 = r19.find;
              r6 = make36669(r6);
              r17 = Reflect.apply(r18, r19, [r6]);
            case 238:
              handler = 2011;
              r6 = r1[5];
              r6[13] = r17;
              r17 = r6[13];
              if (r17) { block = 299; continue; }
              r17 = r1[6];
              r18 = r17[22];
              r17 = r6[4];
              r17 = Reflect.apply(r18, r14, [r17]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {kind: "unsupported", reason: "port-unavailable"};
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 299:
              handler = 2011;
              r17 = {kind: "tunnel", url: null, target: null};
              r18 = r6[13];
              r20 = r18.listenPort;
              r18 = r6[3];
              r19 = r18.path;
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r18 = Reflect.apply(r18, r11, [r20, r19]);
              r17.url = r18;
              r6 = r6[3];
              r17.target = r6;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 376:
              handler = 2011;
              r1[7] = r15;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 399:
              handler = 2011;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 408:
              handler = 2011;
              r6 = r1[5];
              r17 = r1[6];
              r1[7] = r15;
              r17 = r17[22];
              r6 = r6[4];
              r6 = Reflect.apply(r17, r14, [r6]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {kind: "unsupported", reason: "port-mount-failed"};
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 462:
              handler = 2011;
              if (r3 === r5) { block = 663; continue; }
              if (r3 === r4) { block = 644; continue; }
              r6 = r1[5];
              r6 = r6[2];
              r6 = Reflect.apply(r6, r14, []);
              if (r6) { block = 520; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {kind: "unsupported", reason: "superseded"};
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 520:
              handler = 2011;
              r6 = r1[5];
              r17 = r1[6];
              r1[7] = r5;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[2];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.mountPreviewPort;
              r17 = {scheme: null, host: null, port: null, path: "/"};
              r19 = r6[3];
              r19 = r19.scheme;
              r17.scheme = r19;
              r19 = r6[3];
              r19 = r19.host;
              r17.host = r19;
              r19 = r6[3];
              r19 = r19.port;
              r17.port = r19;
              r6 = r6[1];
              r17 = Reflect.apply(r18, r14, [r17, r14, r6]);
              r1[8] = r8;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 644:
              handler = 2011;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 663:
              handler = 2011;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 672:
              handler = 2011;
              if (r3 === r5) { block = 804; continue; }
              if (r3 === r4) { block = 785; continue; }
              if (!r0) { block = 1564; continue; }
              r6 = r1[5];
              r17 = r1[6];
              r20 = r17[5];
              r19 = r20.set;
              r21 = r17[8];
              r18 = r6[3];
              r18 = Reflect.apply(r21, r14, [r18]);
              r22 = H.globalValue("Date");
              r21 = r22.now;
              r21 = Reflect.apply(r21, r22, []);
              r17 = r17[4];
              r17 = r21 + r17;
              r17 = Reflect.apply(r19, r20, [r18, r17]);
              r17 = {kind: "direct", url: null};
              r6 = r6[10];
              r17.url = r6;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 785:
              handler = 2011;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 804:
              handler = 2011;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 813:
              handler = 2011;
              if (r3 === r5) { block = 949; continue; }
              if (r3 === r4) { block = 930; continue; }
              r6 = r1[5];
              r6[12] = r0;
              r6 = r6[2];
              r6 = Reflect.apply(r6, r14, []);
              if (r6) { block = 872; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {kind: "unsupported", reason: "superseded"};
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 872:
              handler = 2011;
              r6 = r1[5];
              r17 = r6[12];
              if (!r17) { block = 1564; continue; }
              r17 = r1[6];
              r17 = r17[17];
              r6 = r6[10];
              r17 = Reflect.apply(r17, r14, [r6]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 930:
              handler = 2011;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 949:
              handler = 2011;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 958:
              handler = 2011;
              if (r3 === r5) { block = 1806; continue; }
              if (r3 === r4) { block = 1787; continue; }
              r6 = r1[5];
              r17 = r1[6];
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[2];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.parsePreviewTarget;
              r17 = r6[0];
              r17 = Reflect.apply(r18, r14, [r17]);
              r6[3] = r17;
              r6 = r6[3];
              if (r6) { block = 1052; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {kind: "unsupported", reason: "not-local"};
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 1052:
              handler = 2011;
              r6 = r1[5];
              r17 = r1[6];
              r19 = r17[8];
              r18 = r6[3];
              r18 = Reflect.apply(r19, r14, [r18]);
              r6[4] = r18;
              r18 = r17[20];
              r17 = r18.get;
              r6 = r6[4];
              r6 = Reflect.apply(r17, r18, [r6]);
              r1[3] = r6;
              if (!(r6 == r9)) { block = 1107; continue; }
              r1[3] = r15;
            case 1107:
              handler = 2011;
              r17 = r1[3];
              r18 = H.globalValue("Date");
              r6 = r18.now;
              r6 = Reflect.apply(r6, r18, []);
              if (r17 > r6) { block = 1758; continue; }
              r6 = r1[5];
              r17 = r1[6];
              r19 = r17[0];
              r18 = r17[1];
              r18 = r18[2];
              r18 = Reflect.apply(r19, r14, [r18]);
              r18 = r18.getPreviewSnapshot;
              r18 = Reflect.apply(r18, r14, []);
              r18 = r18.ports;
              r6[5] = r18;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[2];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.isPreviewForSource;
              r17 = r6[1];
              r17 = Reflect.apply(r18, r14, [r17]);
              r6[6] = r17;
              r17 = make36665(r6);
              r6[7] = r17;
              r19 = r6[5];
              r18 = r19.find;
              r17 = make36666(r6);
              r17 = Reflect.apply(r18, r19, [r17]);
              r6[8] = r17;
              r17 = r6[6];
              if (!r17) { block = 1276; continue; }
              r6 = r1[5];
              r19 = r6[5];
              r18 = r19.find;
              r6 = make36667(r6);
              r17 = Reflect.apply(r18, r19, [r6]);
            case 1276:
              handler = 2011;
              r6 = r1[5];
              r6[9] = r17;
              r17 = r6[9];
              if (r17) { block = 1681; continue; }
              r17 = r1[6];
              r18 = r17[9];
              r17 = r6[3];
              r17 = Reflect.apply(r18, r14, [r17]);
              r6[10] = r17;
              r17 = r6[6];
              r18 = !r17;
              if (r17) { block = 1348; continue; }
              r17 = r1[5];
              r20 = r17[5];
              r19 = r20.some;
              r17 = make36668(r17);
              r18 = Reflect.apply(r19, r20, [r17]);
            case 1348:
              handler = 2011;
              r17 = r1[5];
              r17[11] = r18;
              r18 = r17[11];
              if (r18) { block = 1484; continue; }
              r18 = r17[6];
              if (!r18) { block = 1377; continue; }
              r18 = r17[8];
              if (r18) { block = 1443; continue; }
            case 1377:
              handler = 2011;
              r20 = r1[6];
              r19 = r20[5];
              r18 = r19.get;
              r20 = r20[8];
              r17 = r17[3];
              r17 = Reflect.apply(r20, r14, [r17]);
              r17 = Reflect.apply(r18, r19, [r17]);
              r1[4] = r17;
              if (!(r17 == r9)) { block = 1420; continue; }
              r1[4] = r15;
            case 1420:
              handler = 2011;
              r18 = r1[4];
              r19 = H.globalValue("Date");
              r17 = r19.now;
              r17 = Reflect.apply(r17, r19, []);
              if (!(r18 > r17)) { block = 1484; continue; }
            case 1443:
              handler = 2011;
              r17 = r1[5];
              r18 = {kind: "direct", url: null};
              r17 = r17[10];
              r18.url = r17;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 1484:
              handler = 2011;
              r17 = r1[5];
              r18 = r17[11];
              if (r18) { block = 1564; continue; }
              r18 = r1[6];
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[3];
              r18 = Reflect.apply(r19, r14, [r18]);
              r18 = r18.ensureLocalNetworkForHost;
              r17 = r17[3];
              r17 = r17.host;
              r18 = Reflect.apply(r18, r14, [r17]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1564:
              handler = 2011;
              r17 = r1[5];
              r17 = r17[2];
              r17 = Reflect.apply(r17, r14, []);
              if (r17) { block = 1608; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {kind: "unsupported", reason: "superseded"};
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 1608:
              handler = 2011;
              r17 = r1[5];
              r18 = r1[6];
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[3];
              r18 = Reflect.apply(r19, r14, [r18]);
              r18 = r18.ensureLocalNetworkForHost;
              r17 = r17[3];
              r17 = r17.host;
              r18 = Reflect.apply(r18, r14, [r17]);
              r1[8] = r10;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1681:
              handler = 2011;
              r17 = {kind: "tunnel", url: null, target: null};
              r18 = r6[9];
              r20 = r18.listenPort;
              r18 = r6[3];
              r19 = r18.path;
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r18 = Reflect.apply(r18, r11, [r20, r19]);
              r17.url = r18;
              r6 = r6[3];
              r17.target = r6;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 1758:
              handler = 2011;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {kind: "unsupported", reason: "recent-failure"};
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 1787:
              handler = 2011;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1806:
              handler = 2011;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1815:
              handler = 2011;
              if (r3 === r5) { block = 2002; continue; }
              if (r3 === r4) { block = 1983; continue; }
              r1[6] = r13;
              r6 = H.scope(r13);
              r1[5] = r6;
              r6[1] = r14;
              r6[2] = r14;
              r17 = r1[0];
              r6[0] = r17;
              r17 = r1[1];
              if (!(r17 === r14)) { block = 1895; continue; }
              r19 = r13[0];
              r18 = r13[1];
              r18 = r18[2];
              r18 = Reflect.apply(r19, r14, [r18]);
              r18 = r18.getPreviewSource;
              r17 = Reflect.apply(r18, r14, []);
            case 1895:
              handler = 2011;
              r6[1] = r17;
              r17 = r1[2];
              if (!(r17 === r14)) { block = 1912; continue; }
              r17 = make36664(r14);
            case 1912:
              handler = 2011;
              r6[2] = r17;
              r6[3] = r14;
              r6[4] = r14;
              r6[5] = r14;
              r6[6] = r14;
              r6[7] = r14;
              r6[8] = r14;
              r6[9] = r14;
              r6[10] = r14;
              r6[11] = r14;
              r6[12] = r14;
              r6[13] = r14;
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 1983:
              handler = 2011;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 2002:
              handler = 2011;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 2011:
              handler = -1;
              r6 = caught;
              r17 = r1[7];
              if (r15 === r17) { block = 2030; continue; }
              r1[8] = r16;
              block = 68; continue;
            case 2030:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 2039:
              handler = -1;
              if (r3 === r5) { block = 2071; continue; }
              if (r3 === r4) { block = 2059; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2059:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2071:
              handler = -1;
              throw r0;
            case 2073:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31967 · ?anon_0_
  function make31967(env) {
    return H.capture(function fn31967(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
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
              if (r0 === r4) { block = 1733; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r15 = 5;
              r14 = 0;
              r13 = void 0;
              r5 = 1;
              r12 = env.p;
              r11 = globalThis;
              r10 = "http://localhost:";
              r9 = 4;
              r8 = 6;
              if (r6 === r7) { block = 1699; continue; }
            case 66:
              handler = 1671;
              r2 = r4;
              r1[8] = r4;
              r6 = r1[7];
              if (r14 === r6) { block = 1483; continue; }
              if (r5 === r6) { block = 941; continue; }
              if (r4 === r6) { block = 795; continue; }
              if (r7 === r6) { block = 644; continue; }
              if (r9 === r6) { block = 419; continue; }
              if (r15 === r6) { block = 386; continue; }
              if (r3 === r5) { block = 377; continue; }
              if (r3 === r4) { block = 354; continue; }
              r1[6] = r14;
              r6 = r1[4];
              r16 = r1[5];
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[2];
              r16 = Reflect.apply(r17, r13, [r16]);
              r16 = r16.isPreviewForSource;
              r6 = r6[2];
              r16 = Reflect.apply(r16, r13, [r6]);
              if (!r16) { block = 236; continue; }
              r6 = r1[4];
              r17 = r1[5];
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[2];
              r17 = Reflect.apply(r18, r13, [r17]);
              r17 = r17.getPreviewSnapshot;
              r17 = Reflect.apply(r17, r13, []);
              r18 = r17.ports;
              r17 = r18.find;
              r6 = make36673(r6);
              r16 = Reflect.apply(r17, r18, [r6]);
            case 236:
              handler = 1671;
              r6 = r1[4];
              r6[7] = r16;
              r16 = r6[7];
              if (r16) { block = 280; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r17 = {kind: "block", reason: "port-unavailable"};
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 280:
              handler = 1671;
              r16 = {kind: "go", url: null};
              r17 = r6[7];
              r18 = r17.listenPort;
              r6 = r6[0];
              r6 = r6.target;
              r17 = r6.path;
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r10, [r18, r17]);
              r16.url = r6;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 354:
              handler = 1671;
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 377:
              handler = 1671;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 386:
              handler = 1671;
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {kind: "block", reason: "port-mount-failed"};
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 419:
              handler = 1671;
              if (r3 === r5) { block = 635; continue; }
              if (r3 === r4) { block = 616; continue; }
              r6 = r1[4];
              r6 = r6[3];
              r6 = Reflect.apply(r6, r13, []);
              if (r6) { block = 477; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {kind: "block", reason: "superseded"};
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 477:
              handler = 1671;
              r6 = r1[4];
              r16 = r1[5];
              r1[6] = r5;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[2];
              r16 = Reflect.apply(r17, r13, [r16]);
              r17 = r16.mountPreviewPort;
              r16 = {scheme: null, host: null, port: null, path: "/"};
              r18 = r6[0];
              r18 = r18.target;
              r18 = r18.scheme;
              r16.scheme = r18;
              r18 = r6[0];
              r18 = r18.target;
              r18 = r18.host;
              r16.host = r18;
              r18 = r6[0];
              r18 = r18.target;
              r18 = r18.port;
              r16.port = r18;
              r6 = r6[2];
              r16 = Reflect.apply(r17, r13, [r16, r13, r6]);
              r1[7] = r8;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 616:
              handler = 1671;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 635:
              handler = 1671;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 644:
              handler = 1671;
              if (r3 === r5) { block = 786; continue; }
              if (r3 === r4) { block = 767; continue; }
              if (!r0) { block = 1259; continue; }
              r6 = r1[4];
              r16 = r1[5];
              r19 = r16[5];
              r18 = r19.set;
              r20 = r16[8];
              r17 = r6[0];
              r17 = r17.target;
              r17 = Reflect.apply(r20, r13, [r17]);
              r21 = H.globalValue("Date");
              r20 = r21.now;
              r20 = Reflect.apply(r20, r21, []);
              r16 = r16[4];
              r16 = r20 + r16;
              r16 = Reflect.apply(r18, r19, [r17, r16]);
              r16 = {kind: "go", url: null};
              r6 = r6[0];
              r6 = r6.url;
              r16.url = r6;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 767:
              handler = 1671;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 786:
              handler = 1671;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 795:
              handler = 1671;
              if (r3 === r5) { block = 932; continue; }
              if (r3 === r4) { block = 913; continue; }
              r6 = r1[4];
              r6[6] = r0;
              r6 = r6[3];
              r6 = Reflect.apply(r6, r13, []);
              if (r6) { block = 854; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {kind: "block", reason: "superseded"};
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 854:
              handler = 1671;
              r6 = r1[4];
              r16 = r6[6];
              if (!r16) { block = 1259; continue; }
              r16 = r6[1];
              r6 = r6[0];
              r6 = r6.url;
              r16 = Reflect.apply(r16, r13, [r6]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 913:
              handler = 1671;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 932:
              handler = 1671;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 941:
              handler = 1671;
              if (r3 === r5) { block = 1474; continue; }
              if (r3 === r4) { block = 1455; continue; }
              r6 = r1[4];
              r16 = r1[5];
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[2];
              r16 = Reflect.apply(r17, r13, [r16]);
              r16 = r16.isPreviewForSource;
              r6 = r6[2];
              r16 = Reflect.apply(r16, r13, [r6]);
              if (!r16) { block = 1054; continue; }
              r6 = r1[4];
              r17 = r1[5];
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[2];
              r17 = Reflect.apply(r18, r13, [r17]);
              r17 = r17.getPreviewSnapshot;
              r17 = Reflect.apply(r17, r13, []);
              r18 = r17.ports;
              r17 = r18.find;
              r6 = make36671(r6);
              r16 = Reflect.apply(r17, r18, [r6]);
            case 1054:
              handler = 1671;
              r6 = r1[4];
              r6[4] = r16;
              r16 = r6[4];
              if (r16) { block = 1381; continue; }
              r16 = r1[5];
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[2];
              r16 = Reflect.apply(r17, r13, [r16]);
              r17 = r16.isPreviewForSource;
              r16 = r6[2];
              r16 = Reflect.apply(r17, r13, [r16]);
              r17 = !r16;
              if (r16) { block = 1170; continue; }
              r16 = r1[4];
              r18 = r1[5];
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[2];
              r18 = Reflect.apply(r19, r13, [r18]);
              r18 = r18.getPreviewSnapshot;
              r18 = Reflect.apply(r18, r13, []);
              r19 = r18.ports;
              r18 = r19.some;
              r16 = make36672(r16);
              r17 = Reflect.apply(r18, r19, [r16]);
            case 1170:
              handler = 1671;
              r16 = r1[4];
              r16[5] = r17;
              r17 = r16[5];
              if (r17) { block = 1259; continue; }
              r17 = r1[5];
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[3];
              r17 = Reflect.apply(r18, r13, [r17]);
              r17 = r17.ensureLocalNetworkForHost;
              r16 = r16[0];
              r16 = r16.target;
              r16 = r16.host;
              r17 = Reflect.apply(r17, r13, [r16]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1259:
              handler = 1671;
              r16 = r1[4];
              r16 = r16[3];
              r16 = Reflect.apply(r16, r13, []);
              if (r16) { block = 1303; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r17 = {kind: "block", reason: "superseded"};
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 1303:
              handler = 1671;
              r16 = r1[4];
              r17 = r1[5];
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[3];
              r17 = Reflect.apply(r18, r13, [r17]);
              r17 = r17.ensureLocalNetworkForHost;
              r16 = r16[0];
              r16 = r16.target;
              r16 = r16.host;
              r17 = Reflect.apply(r17, r13, [r16]);
              r1[7] = r9;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1381:
              handler = 1671;
              r16 = {kind: "go", url: null};
              r17 = r6[4];
              r18 = r17.listenPort;
              r6 = r6[0];
              r6 = r6.target;
              r17 = r6.path;
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r10, [r18, r17]);
              r16.url = r6;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 1455:
              handler = 1671;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1474:
              handler = 1671;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1483:
              handler = 1671;
              if (r3 === r5) { block = 1662; continue; }
              if (r3 === r4) { block = 1643; continue; }
              r1[5] = r12;
              r6 = H.scope(r12);
              r1[4] = r6;
              r6[1] = r13;
              r6[2] = r13;
              r6[3] = r13;
              r16 = r1[0];
              r6[0] = r16;
              r16 = r1[1];
              if (!(r16 === r13)) { block = 1544; continue; }
              r16 = r12[17];
            case 1544:
              handler = 1671;
              r6[1] = r16;
              r16 = r1[2];
              if (!(r16 === r13)) { block = 1583; continue; }
              r18 = r12[0];
              r17 = r12[1];
              r17 = r17[2];
              r17 = Reflect.apply(r18, r13, [r17]);
              r17 = r17.getPreviewSource;
              r16 = Reflect.apply(r17, r13, []);
            case 1583:
              handler = 1671;
              r6[2] = r16;
              r16 = r1[3];
              if (!(r16 === r13)) { block = 1600; continue; }
              r16 = make36670(r13);
            case 1600:
              handler = 1671;
              r6[3] = r16;
              r6[4] = r13;
              r6[5] = r13;
              r6[6] = r13;
              r6[7] = r13;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 1643:
              handler = 1671;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1662:
              handler = 1671;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1671:
              handler = -1;
              r6 = caught;
              r16 = r1[6];
              if (r14 === r16) { block = 1690; continue; }
              r1[7] = r15;
              block = 66; continue;
            case 1690:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1699:
              handler = -1;
              if (r3 === r5) { block = 1731; continue; }
              if (r3 === r4) { block = 1719; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1719:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1731:
              handler = -1;
              throw r0;
            case 1733:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31968 · ?anon_0_
  function make31968(env) {
    return H.capture(function fn31968(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 910; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 873; continue; }
              handler = 862;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r5 = 0;
              if (r5 === r7) { block = 718; continue; }
              r5 = 1;
              if (r5 === r7) { block = 391; continue; }
              if (r4 === r7) { block = 235; continue; }
              if (r3 === r5) { block = 226; continue; }
              if (r3 === r4) { block = 207; continue; }
              r7 = r1[4];
              r8 = r1[5];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[2];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r8 = r8.isPreviewForSource;
              r7 = r7[1];
              r8 = Reflect.apply(r8, r10, [r7]);
              if (!r8) { block = 188; continue; }
              r7 = r1[4];
              r9 = r1[5];
              r11 = r9[0];
              r9 = r9[1];
              r9 = r9[2];
              r9 = Reflect.apply(r11, r10, [r9]);
              r9 = r9.getPreviewSnapshot;
              r9 = Reflect.apply(r9, r10, []);
              r10 = r9.ports;
              r9 = r10.some;
              r7 = make36676(r7);
              r8 = Reflect.apply(r9, r10, [r7]);
            case 188:
              handler = 862;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 207:
              handler = 862;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 226:
              handler = 862;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 235:
              handler = 862;
              if (r3 === r5) { block = 382; continue; }
              if (r3 === r4) { block = 363; continue; }
              r7 = r1[4];
              r8 = r1[5];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[2];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.mountPreviewPort;
              r8 = {scheme: null, host: null, port: null, path: "/"};
              r11 = r7[3];
              r11 = r11.scheme;
              r8.scheme = r11;
              r11 = r7[3];
              r11 = r11.host;
              r8.host = r11;
              r11 = r7[0];
              r8.port = r11;
              r7 = r7[1];
              r8 = Reflect.apply(r9, r10, [r8, r10, r7]);
              r1[6] = r6;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 363:
              handler = 862;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 382:
              handler = 862;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 391:
              handler = 862;
              if (r3 === r5) { block = 709; continue; }
              if (r3 === r4) { block = 690; continue; }
              r7 = r1[4];
              r8 = r1[5];
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[2];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.getPreviewSnapshot;
              r8 = Reflect.apply(r8, r9, []);
              r8 = r8.ports;
              r7[2] = r8;
              r10 = r7[2];
              r8 = r10.find;
              r7 = make36674(r9);
              r7 = Reflect.apply(r8, r10, [r7]);
              r1[3] = r7;
              r8 = null;
              if (!(r7 == r8)) { block = 512; continue; }
              r7 = r1[4];
              r11 = r7[2];
              r10 = r11.find;
              r7 = r7.p;
              r7 = make36675(r7);
              r7 = Reflect.apply(r10, r11, [r7]);
              r1[3] = r7;
            case 512:
              handler = 862;
              r7 = r1[3];
              r1[2] = r7;
              if (!(r7 == r8)) { block = 540; continue; }
              r7 = r1[4];
              r7 = r7[2];
              r7 = r7[0];
              r1[2] = r7;
            case 540:
              handler = 862;
              r7 = r1[4];
              r8 = r1[2];
              r7[3] = r8;
              r8 = r7[3];
              if (!r8) { block = 598; continue; }
              r8 = r1[5];
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[2];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.isPreviewForSource;
              r7 = r7[1];
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 617; continue; }
            case 598:
              handler = 862;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: false, done: true};
              return r7;
            case 617:
              handler = 862;
              r7 = r1[4];
              r8 = r1[5];
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.ensureLocalNetworkForHost;
              r7 = r7[3];
              r7 = r7.host;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 690:
              handler = 862;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 709:
              handler = 862;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 718:
              handler = 862;
              r5 = 1;
              if (r3 === r5) { block = 853; continue; }
              if (r3 === r4) { block = 834; continue; }
              r10 = env.p;
              r1[5] = r10;
              r8 = H.scope(r10);
              r1[4] = r8;
              r7 = void 0;
              r8[1] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 799; continue; }
              r11 = r10[0];
              r10 = r10[1];
              r10 = r10[2];
              r10 = Reflect.apply(r11, r7, [r10]);
              r10 = r10.getPreviewSource;
              r9 = Reflect.apply(r10, r7, []);
            case 799:
              handler = 862;
              r8[1] = r9;
              r8[2] = r7;
              r8[3] = r7;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 834:
              handler = 862;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 853:
              handler = 862;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 862:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 873:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 908; continue; }
              if (r3 === r4) { block = 896; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 896:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 908:
              handler = -1;
              throw r0;
            case 910:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F36661
  function make36661(env) {
    return H.capture(function fn36661() {
      const value = env[0];
      const get_abort = value.abort;
      return Reflect.apply(get_abort, value, []);
    }, env);
  }

  // F36662
  function make36662(env) {
    return H.capture(function fn36662(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r4 = env.p;
            r3 = r4[13];
            r7 = r3.set;
            r5 = env;
            r6 = r5[0];
            r5 = globalThis;
            r8 = H.globalValue("Date");
            r5 = r8.now;
            r8 = Reflect.apply(r5, r8, []);
            if (r2) { block = 48; continue; }
            r0 = r4[11];
            block = 52; continue;
          case 48:
            r0 = r4[10];
          case 52:
            r5 = {until: null, ok: null};
            r8 = r8 + r0;
            r5.until = r8;
            r5.ok = r2;
            r5 = Reflect.apply(r7, r3, [r6, r5]);
            r3 = r3.size;
            r0 = r4[12];
            r1 = void 0;
            if (!(r3 > r0)) { block = 145; continue; }
          case 91:
            r3 = r4[13];
            r5 = r3.keys;
            r6 = Reflect.apply(r5, r3, []);
            r5 = r6.next;
            r5 = Reflect.apply(r5, r6, []);
            r6 = r5.value;
            if (r6 === r1) { block = 145; continue; }
            r5 = r3.delete;
            r5 = Reflect.apply(r5, r3, [r6]);
            r3 = r3.size;
            r0 = r4[12];
            if (r3 > r0) { block = 91; continue; }
          case 145:
            return r2;
        }
      }
    }, env);
  }

  // F36663
  function make36663(env) {
    return H.capture(function fn36663() {
      const get_p = env.p;
      const value = get_p[14];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F36664 · active
  function make36664(env) {
    return H.capture(function active() {
      return true;
    }, env);
  }

  // F36665 · matches
  function make36665(env) {
    return H.capture(function matches(arg1) {
    }, env);
  }

  // F36666
  function make36666(env) {
    return H.capture(function fn36666(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = arg1;
      r1 = r4.listenPort;
      r0 = r3[3];
      r0 = r0.port;
      r0 = r1 === r0;
      if (r0) {
        r1 = r3[7];
        if (!(typeof r1 === "function")) {
          r7 = "Trying to call a non-function";
          r1 = H.invalid(r7);
        }
        r2 = r4.scheme;
        r1 = r3[3];
        r1 = r1.scheme;
        r1 = r2 === r1;
        if (r1) {
          r5 = r4.host;
          r2 = r3[3];
          r2 = r2.host;
          r2 = r5 === r2;
          if (!(r2)) {
            r5 = env.p;
            r6 = r5[7];
            r5 = r6.has;
            r3 = r3[3];
            r3 = r3.host;
            r3 = Reflect.apply(r5, r6, [r3]);
            if (r3) {
              r5 = r6.has;
              r4 = r4.host;
              r3 = Reflect.apply(r5, r6, [r4]);
            }
            r2 = r3;
          }
          r1 = r2;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F36667
  function make36667(env) {
    return H.capture(function fn36667(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = arg1;
      r1 = r4.port;
      r0 = r3[3];
      r0 = r0.port;
      r0 = r1 === r0;
      if (r0) {
        r1 = r3[7];
        if (!(typeof r1 === "function")) {
          r7 = "Trying to call a non-function";
          r1 = H.invalid(r7);
        }
        r2 = r4.scheme;
        r1 = r3[3];
        r1 = r1.scheme;
        r1 = r2 === r1;
        if (r1) {
          r5 = r4.host;
          r2 = r3[3];
          r2 = r2.host;
          r2 = r5 === r2;
          if (!(r2)) {
            r5 = env.p;
            r6 = r5[7];
            r5 = r6.has;
            r3 = r3[3];
            r3 = r3.host;
            r3 = Reflect.apply(r5, r6, [r3]);
            if (r3) {
              r5 = r6.has;
              r4 = r4.host;
              r3 = Reflect.apply(r5, r6, [r4]);
            }
            r2 = r3;
          }
          r1 = r2;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F36668
  function make36668(env) {
    return H.capture(function fn36668(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.listenPort;
      r4 = r2[3];
      r4 = r4.port;
      r0 = r5 === r4;
      if (!(r0)) {
        r3 = r3.port;
        r2 = r2[3];
        r2 = r2.port;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F36669
  function make36669(env) {
    return H.capture(function fn36669(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = arg1;
      r2 = r4.port;
      r1 = r3[3];
      r1 = r1.port;
      r1 = r2 === r1;
      if (r1) {
        r5 = r4.scheme;
        r2 = r3[3];
        r2 = r2.scheme;
        r1 = r5 === r2;
      }
      if (r1) {
        r2 = env.p;
        r6 = r2[7];
        r5 = r6.has;
        r2 = r4.host;
        r2 = Reflect.apply(r5, r6, [r2]);
        if (!(r2)) {
          r4 = r4.host;
          r3 = r3[3];
          r3 = r3.host;
          r2 = r4 === r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F36670 · active
  function make36670(env) {
    return H.capture(function active() {
      return true;
    }, env);
  }

  // F36671
  function make36671(env) {
    return H.capture(function fn36671(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r2 = r3.port;
      r1 = env;
      r4 = r1[0];
      r1 = r4.target;
      r1 = r1.port;
      r1 = r2 === r1;
      if (r1) {
        r5 = r3.scheme;
        r2 = r4.target;
        r2 = r2.scheme;
        r1 = r5 === r2;
      }
      if (r1) {
        r5 = r3.host;
        r2 = r4.target;
        r2 = r2.host;
        r2 = r5 === r2;
        if (!(r2)) {
          r5 = env.p;
          r6 = r5[7];
          r5 = r6.has;
          r3 = r3.host;
          r3 = Reflect.apply(r5, r6, [r3]);
          if (r3) {
            r5 = r6.has;
            r4 = r4.target;
            r4 = r4.host;
            r3 = Reflect.apply(r5, r6, [r4]);
          }
          r2 = r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F36672
  function make36672(env) {
    return H.capture(function fn36672(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r5 = r3.listenPort;
      r2 = env;
      r2 = r2[0];
      r4 = r2.target;
      r4 = r4.port;
      r0 = r5 === r4;
      if (!(r0)) {
        r3 = r3.port;
        r2 = r2.target;
        r2 = r2.port;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F36673
  function make36673(env) {
    return H.capture(function fn36673(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r2 = r4.port;
      r1 = env;
      r3 = r1[0];
      r1 = r3.target;
      r1 = r1.port;
      r1 = r2 === r1;
      if (r1) {
        r5 = r4.scheme;
        r2 = r3.target;
        r2 = r2.scheme;
        r1 = r5 === r2;
      }
      if (r1) {
        r2 = env.p;
        r6 = r2[7];
        r5 = r6.has;
        r2 = r4.host;
        r2 = Reflect.apply(r5, r6, [r2]);
        if (!(r2)) {
          r4 = r4.host;
          r3 = r3.target;
          r3 = r3.host;
          r2 = r4 === r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F36674
  function make36674(env) {
    return H.capture(function fn36674(arg1) {
      const get_mode = arg1.mode;
      return get_mode === "webapp";
    }, env);
  }

  // F36675
  function make36675(env) {
    return H.capture(function fn36675(arg1) {
      const get_port = arg1.port;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_getPreviewSnapshot = value4.getPreviewSnapshot;
      const value5 = get_getPreviewSnapshot();
      const get_port2 = value5.port;
      return get_port === get_port2;
    }, env);
  }

  // F36676
  function make36676(env) {
    return H.capture(function fn36676(arg1) {
      const get_port = arg1.port;
      const value = env[0];
      return get_port === value;
    }, env);
  }

  return make1548(void 0);
};
