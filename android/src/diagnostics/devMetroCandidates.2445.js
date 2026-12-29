// Metro 2445 · devMetroCandidates
module.exports = function(H) {
  // F2446
  function make2446(env) {
    return H.capture(function module2445(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make16917(void 0);
      scope[6] = make16920(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.METRO_PORT = void 0;
      exports.devMetroCandidates = make16918(scope);
      exports.devMetroDirectTargets = make16919(scope);
      exports.devMetroFingerprint = make16921(scope);
      exports.isDevMetroSupported = make16916(scope);
      exports.syncDevMetroSession = make16922(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      exports.METRO_PORT = 8081;
      scope[2] = 8081;
      const get_NativeModules = imported.NativeModules;
      const get_DSHDevMetro = get_NativeModules.DSHDevMetro;
      scope[3] = get_DSHDevMetro;
      scope[5] = 3;
      scope[7] = "";
      return void 0;
    }, env);
  }

  // F16916 · isDevMetroSupported
  function make16916(env) {
    return H.capture(function isDevMetroSupported() {
      const value = env[3];
      const value2 = !value;
      return !value2;
    }, env);
  }

  // F16917 · normalizeBase
  function make16917(env) {
    return H.capture(function normalizeBase(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r4 = "";
      r0 = r4;
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r3 = Reflect.apply(r1, r2, []);
        r2 = r3.replace;
        r1 = new RegExp("\\/+$", "");
        r0 = Reflect.apply(r2, r3, [r1, r4]);
      }
      return r0;
    }, env);
  }

  // F16918 · devMetroCandidates
  function make16918(env) {
    return H.capture(function devMetroCandidates(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r4 = r3.lanManualBaseUrl;
      r6 = [];
      r6[0] = r4;
      r4 = r3.lanBaseUrl;
      r6[1] = r4;
      r4 = r3.lanCandidates;
      if (!(r4)) {
        r4 = [];
      }
      r3 = env;
      r7 = 2;
      r9 = r6;
      r8 = r4;
      r0 = H.append(r9, r8, r7);
      r5 = r6.map;
      r4 = r3[4];
      r6 = Reflect.apply(r5, r6, [r4]);
      r5 = r6.filter;
      r2 = void 0;
      r4 = make27334(r2);
      r9 = Reflect.apply(r5, r6, [r4]);
      r4 = globalThis;
      r4 = H.globalValue("Set");
      r6 = void 0;
      r10 = r6;
      r4 = Reflect.construct(r4, [r9]);
      r5 = [];
      r0 = 0;
      r8 = H.isObject(r4) ? r4 : r6;
      r9 = r5;
      r7 = 0;
      r1 = H.append(r9, r8, r7);
      r4 = r5.slice;
      r2 = r3[5];
      r5 = Reflect.apply(r4, r5, [r0, r2]);
      r4 = r5.map;
      r3 = make27335(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F16919 · devMetroDirectTargets
  function make16919(env) {
    return H.capture(function devMetroDirectTargets(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = arg1;
      if (!(r4)) {
        r5 = [];
        return r5;
      }
      r5 = r4.lanManualBaseUrl;
      r7 = [];
      r7[0] = r5;
      r5 = r4.lanBaseUrl;
      r7[1] = r5;
      r5 = r4.lanCandidates;
      if (!(r5)) {
        r5 = [];
      }
      r4 = env;
      r1 = 2;
      r10 = r7;
      r9 = r5;
      r8 = r1;
      r0 = H.append(r10, r9, r8);
      r6 = r7.map;
      r5 = r4[6];
      r7 = Reflect.apply(r6, r7, [r5]);
      r6 = r7.filter;
      r3 = void 0;
      r5 = make27336(r3);
      r10 = Reflect.apply(r6, r7, [r5]);
      r5 = globalThis;
      r5 = H.globalValue("Set");
      r7 = void 0;
      r11 = r7;
      r5 = Reflect.construct(r5, [r10]);
      r6 = [];
      r0 = 0;
      r9 = H.isObject(r5) ? r5 : r7;
      r10 = r6;
      r8 = 0;
      r2 = H.append(r10, r9, r8);
      r5 = r6.slice;
      r6 = Reflect.apply(r5, r6, [r0, r1]);
      r5 = r6.map;
      r4 = make27337(r4);
      r4 = Reflect.apply(r5, r6, [r4]);
      return r4;
    }, env);
  }

  // F16920 · hostOf
  function make16920(env) {
    return H.capture(function hostOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r1 = "";
      r4 = r1;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r5 = Reflect.apply(r2, r3, []);
        r3 = r5.replace;
        r2 = new RegExp("\\/+$", "");
        r4 = Reflect.apply(r3, r5, [r2, r1]);
      }
      r2 = r4.length;
      r0 = 0;
      if (!(r2 === r0)) {
        r3 = new RegExp("^(?:[a-z][a-z0-9+.-]*:\\/\\/)?(\\[[^\\]]+\\]|[^/:?#]+)", "i");
        r2 = r3.exec;
        r3 = Reflect.apply(r2, r3, [r4]);
        r2 = r1;
        if (r3) {
          r2 = r3[1];
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F16921 · devMetroFingerprint
  function make16921(env) {
    return H.capture(function devMetroFingerprint(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r7 = arg1;
      if (!(r7)) {
        r5 = globalThis;
        r8 = H.globalValue("JSON");
        r6 = r8.stringify;
        r5 = [];
        r9 = [];
        r5[0] = r9;
        r9 = {};
        r5[1] = r9;
        r9 = [];
        r5[2] = r9;
        r5 = Reflect.apply(r6, r8, [r5]);
        return r5;
      }
      r5 = r7.lanManualBaseUrl;
      r9 = [];
      r9[0] = r5;
      r5 = r7.lanBaseUrl;
      r9[1] = r5;
      r5 = r7.lanCandidates;
      if (!(r5)) {
        r5 = [];
      }
      r6 = env;
      r1 = 2;
      r15 = r9;
      r14 = r5;
      r13 = r1;
      r0 = H.append(r15, r14, r13);
      r8 = r9.map;
      r5 = r6[4];
      r9 = Reflect.apply(r8, r9, [r5]);
      r8 = r9.filter;
      r3 = void 0;
      r5 = make27334(r3);
      r15 = Reflect.apply(r8, r9, [r5]);
      r5 = globalThis;
      r8 = H.globalValue("Set");
      r10 = void 0;
      r16 = r10;
      r8 = Reflect.construct(r8, [r15]);
      r9 = [];
      r0 = 0;
      r14 = H.isObject(r8) ? r8 : r10;
      r15 = r9;
      r13 = 0;
      r2 = H.append(r15, r14, r13);
      r8 = r9.slice;
      r4 = r6[5];
      r10 = Reflect.apply(r8, r9, [r0, r4]);
      r9 = r10.map;
      r8 = make27335(r6);
      r10 = Reflect.apply(r9, r10, [r8]);
      r9 = r6[0];
      r8 = r6[1];
      r8 = r8[2];
      r8 = Reflect.apply(r9, r3, [r8]);
      r8 = r8.authHeaders;
      r9 = Reflect.apply(r8, r3, [r7]);
      if (!(r7)) {
        r8 = [];
      } else {
        r11 = r7.lanManualBaseUrl;
        r12 = [];
        r12[0] = r11;
        r11 = r7.lanBaseUrl;
        r12[1] = r11;
        r7 = r7.lanCandidates;
        if (!(r7)) {
          r7 = [];
        }
        r15 = r12;
        r14 = r7;
        r13 = r1;
        r2 = H.append(r15, r14, r13);
        r11 = r12.map;
        r7 = r6[6];
        r12 = Reflect.apply(r11, r12, [r7]);
        r11 = r12.filter;
        r7 = make27336(r3);
        r15 = Reflect.apply(r11, r12, [r7]);
        r7 = H.globalValue("Set");
        r12 = void 0;
        r16 = r12;
        r7 = Reflect.construct(r7, [r15]);
        r11 = [];
        r14 = H.isObject(r7) ? r7 : r12;
        r15 = r11;
        r13 = 0;
        r2 = H.append(r15, r14, r13);
        r7 = r11.slice;
        r11 = Reflect.apply(r7, r11, [r0, r1]);
        r7 = r11.map;
        r6 = make27337(r6);
        r8 = Reflect.apply(r7, r11, [r6]);
      }
      if (!(!(r8 === r3))) {
        r8 = [];
      }
      r7 = H.globalValue("JSON");
      r6 = r7.stringify;
      r5 = [];
      r5[0] = r10;
      r5[1] = r9;
      r5[2] = r8;
      r5 = Reflect.apply(r6, r7, [r5]);
      return r5;
    }, env);
  }

  // F16922 · syncDevMetroSession
  function make16922(env) {
    return H.capture(function syncDevMetroSession(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r5 = env;
      r6 = r5[3];
      if (!(r6)) {
        r3 = void 0;
        return r3;
      }
      r4 = arg1;
      if (!(r4)) {
        r9 = [];
      } else {
        r7 = r4.lanManualBaseUrl;
        r10 = [];
        r10[0] = r7;
        r7 = r4.lanBaseUrl;
        r10[1] = r7;
        r7 = r4.lanCandidates;
        if (!(r7)) {
          r7 = [];
        }
        r13 = 2;
        r15 = r10;
        r14 = r7;
        r0 = H.append(r15, r14, r13);
        r8 = r10.map;
        r7 = r5[4];
        r10 = Reflect.apply(r8, r10, [r7]);
        r8 = r10.filter;
        r3 = void 0;
        r7 = make27334(r3);
        r15 = Reflect.apply(r8, r10, [r7]);
        r7 = globalThis;
        r7 = H.globalValue("Set");
        r10 = void 0;
        r16 = r10;
        r7 = Reflect.construct(r7, [r15]);
        r8 = [];
        r0 = 0;
        r14 = H.isObject(r7) ? r7 : r10;
        r15 = r8;
        r13 = 0;
        r1 = H.append(r15, r14, r13);
        r7 = r8.slice;
        r3 = r5[5];
        r10 = Reflect.apply(r7, r8, [r0, r3]);
        r8 = r10.map;
        r7 = make27335(r5);
        r9 = Reflect.apply(r8, r10, [r7]);
      }
      if (!(r4)) {
        r8 = {};
      } else {
        r10 = r5[0];
        r7 = r5[1];
        r7 = r7[2];
        r3 = void 0;
        r7 = Reflect.apply(r10, r3, [r7]);
        r7 = r7.authHeaders;
        r8 = Reflect.apply(r7, r3, [r4]);
      }
      if (!(r4)) {
        r7 = [];
      } else {
        r10 = r4.lanManualBaseUrl;
        r11 = [];
        r11[0] = r10;
        r10 = r4.lanBaseUrl;
        r11[1] = r10;
        r4 = r4.lanCandidates;
        if (!(r4)) {
          r4 = [];
        }
        r1 = 2;
        r15 = r11;
        r14 = r4;
        r13 = r1;
        r0 = H.append(r15, r14, r13);
        r10 = r11.map;
        r4 = r5[6];
        r11 = Reflect.apply(r10, r11, [r4]);
        r10 = r11.filter;
        r3 = void 0;
        r4 = make27336(r3);
        r15 = Reflect.apply(r10, r11, [r4]);
        r4 = globalThis;
        r4 = H.globalValue("Set");
        r11 = void 0;
        r16 = r11;
        r4 = Reflect.construct(r4, [r15]);
        r10 = [];
        r0 = 0;
        r14 = H.isObject(r4) ? r4 : r11;
        r15 = r10;
        r13 = 0;
        r2 = H.append(r15, r14, r13);
        r4 = r10.slice;
        r11 = Reflect.apply(r4, r10, [r0, r1]);
        r10 = r11.map;
        r4 = make27337(r5);
        r7 = Reflect.apply(r10, r11, [r4]);
      }
      r3 = void 0;
      r12 = r7;
      if (!(!(r12 === r3))) {
        r12 = [];
      }
      r4 = globalThis;
      r11 = H.globalValue("JSON");
      r10 = r11.stringify;
      r4 = [];
      r4[0] = r9;
      r4[1] = r8;
      r4[2] = r12;
      r4 = Reflect.apply(r10, r11, [r4]);
      r10 = r5[7];
      if (!(r4 === r10)) {
        r5[7] = r4;
        r5 = r6.save;
        r4 = {candidates: null, headers: null, direct: null};
        r4.candidates = r9;
        r4.headers = r8;
        r4.direct = r7;
        r6 = Reflect.apply(r5, r6, [r4]);
        r5 = r6.catch;
        r4 = make27338(r3);
        r4 = Reflect.apply(r5, r6, [r4]);
        return r3;
      }
      return r3;
    }, env);
  }

  // F27334
  function make27334(env) {
    return H.capture(function fn27334(arg1) {
      const get_length = arg1.length;
      return get_length > 0;
    }, env);
  }

  // F27335
  function make27335(env) {
    return H.capture(function fn27335(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = arg1;
      r2 = new RegExp("^https:", "i");
      r1 = r2.test;
      r1 = Reflect.apply(r1, r2, [r4]);
      r7 = "ws:";
      if (r1) {
        r7 = "wss:";
      }
      r1 = env;
      r3 = r4.replace;
      r6 = "";
      r2 = new RegExp("^https?:", "i");
      r12 = Reflect.apply(r3, r4, [r2, r6]);
      r3 = r1[0];
      r2 = r1[1];
      r4 = r2[1];
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r4]);
      r11 = r4.API_BASE;
      r2 = r2[1];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.PATH;
      r10 = r2.preview;
      r8 = r1[2];
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r9 = "?port=";
      r14 = r6;
      r13 = r7;
      r1 = Reflect.apply(r2, r14, [r13, r12, r11, r10, r9, r8]);
      return r1;
    }, env);
  }

  // F27336
  function make27336(env) {
    return H.capture(function fn27336(arg1) {
      const get_length = arg1.length;
      return get_length > 0;
    }, env);
  }

  // F27337
  function make27337(env) {
    return H.capture(function fn27337(arg1) {
      const value = env[2];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, ":", value]);
    }, env);
  }

  // F27338
  function make27338(env) {
    return H.capture(function fn27338(arg1) {
      return void 0;
    }, env);
  }

  return make2446(void 0);
};
