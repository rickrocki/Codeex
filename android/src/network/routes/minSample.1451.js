// Metro 1451 · minSample
module.exports = function(H) {
  // F1452
  function make1452(env) {
    return H.capture(function module1451(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make10210(scope);
      const fn_minSample = make10211(void 0);
      scope[7] = fn_minSample;
      scope[8] = make10212(void 0);
      scope[9] = make10213(void 0);
      const fn_probeRoundTripDetail = make10214(scope);
      scope[10] = fn_probeRoundTripDetail;
      scope[11] = make10215(scope);
      scope[12] = make10216(scope);
      scope[13] = make10218(scope);
      scope[14] = make10219(scope);
      scope[15] = make10220(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NET_PROBE_ATTEMPTS = void 0;
      exports.NET_PROBE_TIMEOUT_MS = void 0;
      exports.minSample = fn_minSample;
      exports.probeRoundTrip = make10217(scope);
      exports.probeRoundTripDetail = fn_probeRoundTripDetail;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      exports.NET_PROBE_ATTEMPTS = 3;
      scope[4] = 3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_budgetMs = imported4.budgetMs;
      const value7 = get_budgetMs("probe");
      exports.NET_PROBE_TIMEOUT_MS = value7;
      scope[5] = value7;
      return void 0;
    }, env);
  }

  // F10210 · nativeProbe
  function make10210(env) {
    return H.capture(function nativeProbe() {
      var r0, r1, r2, r3, r4;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r2 = r1.DSHNetProbe;
      r0 = null;
      r0 = r2 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r2.probe;
      }
      r1 = void 0;
      if (!(!(typeof r3 === "function"))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F10211 · minSample
  function make10211(env) {
    return H.capture(function minSample(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = void 0;
              r7 = void 0;
              r5 = null;
              r0 = null;
              r4 = arg1;
              r2 = H.begin(r4);
              r3 = 0;
              r1 = globalThis;
            case 18:
              handler = -1;
              r8 = r4;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r6) { block = 103; continue; }
              handler = 96;
              r7 = r8;
              if (!(typeof r8 === "number")) { block = 94; continue; }
              r10 = H.globalValue("Number");
              r9 = r10.isFinite;
              r8 = r7;
              r8 = Reflect.apply(r9, r10, [r8]);
              if (!r8) { block = 94; continue; }
              r8 = r7;
              if (r8 < r3) { block = 94; continue; }
              r8 = r0;
              if (r8 === r5) { block = 89; continue; }
              r9 = r7;
              r8 = r0;
              if (!(r9 < r8)) { block = 92; continue; }
            case 89:
              handler = 96;
              r0 = r7;
            case 92:
              handler = 96;
              block = 18; continue;
            case 94:
              handler = 96;
              block = 18; continue;
            case 96:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 103:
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

  // F10212 · countOf
  function make10212(env) {
    return H.capture(function countOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r3 = null;
      if (!(!(typeof r6 === "number"))) {
        r4 = globalThis;
        r7 = H.globalValue("Number");
        r5 = r7.isFinite;
        r5 = Reflect.apply(r5, r7, [r6]);
        r3 = null;
        if (r5) {
          r0 = 0;
          r2 = r6 >= r0;
          r3 = null;
          if (r2) {
            r5 = H.globalValue("Math");
            r4 = r5.floor;
            r3 = Reflect.apply(r4, r5, [r6]);
          }
        }
      }
      return r3;
    }, env);
  }

  // F10213 · noDetail
  function make10213(env) {
    return H.capture(function noDetail() {
      return {minMs: null, ok: 0, attempts: 0};
    }, env);
  }

  // F10214 · probeRoundTripDetail
  function make10214(env) {
    return H.capture(function probeRoundTripDetail(arg1) {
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

  // F10215 · _probeRoundTripDetail
  function make10215(env) {
    return H.capture(function _probeRoundTripDetail() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22544(r4);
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

  // F10216 · detailOf
  function make10216(env) {
    return H.capture(function detailOf(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = H.scope(env);
      r4 = arg3;
      r6[0] = r4;
      r7 = r4.instanceId;
      r2 = null;
      r2 = r7 == r2;
      r1 = void 0;
      r10 = void 0;
      if (!(r2)) {
        r5 = r7.trim;
        r10 = Reflect.apply(r5, r7, []);
      }
      if (!(r10)) {
        r10 = "";
      }
      r9 = env;
      r8 = arg1;
      r5 = arg2;
      r6[1] = r10;
      r7 = r4.channel;
      r4 = "relay";
      r2 = r7 === r4;
      r6[2] = r2;
      r7 = r8.filter;
      r4 = make22545(r9);
      r8 = Reflect.apply(r7, r8, [r4]);
      r7 = r8.filter;
      r4 = make22546(r6);
      r7 = Reflect.apply(r7, r8, [r4]);
      r4 = r7.slice;
      r0 = 0;
      r7 = Reflect.apply(r4, r7, [r0, r5]);
      r4 = {minMs: null, ok: null, attempts: null, verified: null, foreign: null};
      r11 = r9[7];
      r12 = r7.map;
      r9 = make22547(r1);
      r9 = Reflect.apply(r12, r7, [r9]);
      r9 = Reflect.apply(r11, r1, [r9]);
      r4.minMs = r9;
      r9 = r7.length;
      r4.ok = r9;
      r4.attempts = r5;
      r5 = !r2;
      r1 = r5;
      if (!(r2)) {
        r9 = "";
        r1 = r10 !== r9;
      }
      if (r1) {
        r9 = r7.length;
        r1 = r9 > r0;
      }
      r4.verified = r1;
      if (!(r2)) {
        r9 = "";
        r5 = r10 !== r9;
      }
      if (r5) {
        r7 = r7.length;
        r5 = r7 === r0;
      }
      if (r5) {
        r7 = r8.some;
        r6 = make22548(r6);
        r5 = Reflect.apply(r7, r8, [r6]);
      }
      r4.foreign = r5;
      return r4;
    }, env);
  }

  // F10217 · probeRoundTrip
  function make10217(env) {
    return H.capture(function probeRoundTrip(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F10218 · _probeRoundTrip
  function make10218(env) {
    return H.capture(function _probeRoundTrip() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22549(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F10219 · fetchOnce
  function make10219(env) {
    return H.capture(function fetchOnce(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[15];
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

  // F10220 · _fetchOnce
  function make10220(env) {
    return H.capture(function _fetchOnce() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22550(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[15] = r2;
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

  // F22544
  function make22544(env) {
    return H.capture(function fn22544(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      const value2 = H.generator(make31680(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F22545
  function make22545(env) {
    return H.capture(function fn22545(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r3 = r4;
      if (r3) {
        r5 = env;
        r6 = r5[7];
        r7 = r4.ms;
        r5 = [];
        r5[0] = r7;
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
        r1 = null;
        r3 = r5 !== r1;
      }
      if (r3) {
        r6 = r4.service;
        r5 = "dsh-mobile-relay";
        r1 = r6 === r5;
        if (!(r1)) {
          r6 = r4.service;
          r5 = "dsh-mobile-plugin";
          r0 = r6 === r5;
          if (r0) {
            r5 = r4.instanceId;
            r0 = typeof r5 === "string";
          }
          if (r0) {
            r5 = r4.instanceId;
            r4 = r5.trim;
            r5 = Reflect.apply(r4, r5, []);
            r4 = "";
            r0 = r5 !== r4;
          }
          r1 = r0;
        }
        r3 = r1;
      }
      return r3;
    }, env);
  }

  // F22546
  function make22546(env) {
    return H.capture(function fn22546(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = arg1;
            r0 = r4[2];
            if (r0) { block = 89; continue; }
            r5 = r4[0];
            r5 = r5.channel;
            r0 = void 0;
            if (!(r5 === r0)) { block = 37; continue; }
            r5 = r4[1];
            r0 = true;
            if (!r5) { block = 87; continue; }
          case 37:
            r6 = r3.service;
            r5 = "dsh-mobile-plugin";
            r1 = r6 === r5;
            if (!r1) { block = 68; continue; }
            r6 = r4[1];
            r5 = "";
            r1 = r6 !== r5;
          case 68:
            if (!r1) { block = 84; continue; }
            r5 = r3.instanceId;
            r4 = r4[1];
            r1 = r5 === r4;
          case 84:
            r0 = r1;
          case 87:
            block = 105; continue;
          case 89:
            r4 = r3.service;
            r3 = "dsh-mobile-relay";
            r0 = r4 === r3;
          case 105:
            return r0;
        }
      }
    }, env);
  }

  // F22547
  function make22547(env) {
    return H.capture(function fn22547(arg1) {
      return arg1.ms;
    }, env);
  }

  // F22548
  function make22548(env) {
    return H.capture(function fn22548(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r4 = r3.service;
      r2 = "dsh-mobile-plugin";
      r0 = r4 === r2;
      if (r0) {
        r2 = env;
        r3 = r3.instanceId;
        r2 = r2[1];
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F22549
  function make22549(env) {
    return H.capture(function fn22549(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make31681(scope));
    }, env);
  }

  // F22550
  function make22550(env) {
    return H.capture(function fn22550(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[6] = 0;
      scope[5] = 0;
      return H.generator(make31682(scope));
    }, env);
  }

  // F31680 · ?anon_0_
  function make31680(env) {
    return H.capture(function fn31680(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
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
              if (r0 === r4) { block = 1511; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r17 = 0;
              r16 = void 0;
              r5 = 1;
              r15 = env.p;
              r14 = 4;
              r13 = globalThis;
              r12 = 10000;
              r11 = 200;
              r10 = 5;
              r9 = "";
              r8 = null;
              if (r6 === r7) { block = 1477; continue; }
            case 72:
              handler = 1449;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r17 === r6) { block = 1303; continue; }
              if (r5 === r6) { block = 674; continue; }
              if (r4 === r6) { block = 639; continue; }
              if (r7 === r6) { block = 258; continue; }
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 230; continue; }
              r6 = r1[2];
              r6[12] = r0;
              r18 = r6[12];
              if (r18 === r16) { block = 199; continue; }
              r18 = r6[12];
              if (!r18) { block = 163; continue; }
              r19 = r6[10];
              r18 = r19.push;
              r6 = r6[12];
              r6 = Reflect.apply(r18, r19, [r6]);
            case 163:
              handler = 1449;
              r6 = r1[2];
              r18 = r6[11];
              r18 = r18 + r5;
              r6[11] = r18;
              r18 = r6[11];
              r6 = r6[3];
              if (r18 < r6) { block = 1154; continue; }
              block = 1104; continue;
            case 199:
              handler = 1449;
              r6 = r1[3];
              r6 = r6[9];
              r18 = Reflect.apply(r6, r16, []);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r18;
              return r6;
            case 230:
              handler = 1449;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 249:
              handler = 1449;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 258:
              handler = 1449;
              if (r3 === r5) { block = 630; continue; }
              if (r3 === r4) { block = 607; continue; }
              r6 = r1[2];
              r6[6] = r0;
              r19 = H.globalValue("Array");
              r18 = r19.isArray;
              r6 = r6[6];
              r6 = Reflect.apply(r18, r19, [r6]);
              r18 = void 0;
              if (!r6) { block = 328; continue; }
              r6 = r1[2];
              r20 = r6[6];
              r19 = r20.find;
              r6 = make36488(r6);
              r18 = Reflect.apply(r19, r20, [r6]);
            case 328:
              handler = 1449;
              r6 = r1[2];
              r6[7] = r18;
              r18 = r6[7];
              if (!r18) { block = 372; continue; }
              r19 = H.globalValue("Array");
              r18 = r19.isArray;
              r6 = r6[7];
              r6 = r6.samples;
              r6 = Reflect.apply(r18, r19, [r6]);
              if (r6) { block = 407; continue; }
            case 372:
              handler = 1449;
              r6 = r1[3];
              r6 = r6[9];
              r18 = Reflect.apply(r6, r16, []);
              r1[4] = r17;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r18;
              return r6;
            case 407:
              handler = 1449;
              r6 = r1[2];
              r18 = r1[3];
              r19 = r18[8];
              r18 = r6[7];
              r18 = r18.attempted;
              r18 = Reflect.apply(r19, r16, [r18]);
              r6[8] = r18;
              r6 = r6[8];
              if (r6 === r8) { block = 572; continue; }
              r6 = r1[2];
              r6 = r6[8];
              if (r6 <= r17) { block = 572; continue; }
              r6 = r1[2];
              r6 = r6[7];
              r6 = r6.succeeded;
              if (!(r6 === r16)) { block = 500; continue; }
              r6 = r1[2];
              r6 = r6[7];
              r6 = r6.samples;
              r19 = r6.length;
              block = 508; continue;
            case 500:
              handler = 1449;
              r6 = r1[2];
              r19 = r6[8];
            case 508:
              handler = 1449;
              r6 = r1[2];
              r18 = r1[3];
              r6[9] = r19;
              r20 = r18[12];
              r18 = r6[7];
              r19 = r18.samples;
              r18 = r6[9];
              r6 = r6[1];
              r18 = Reflect.apply(r20, r16, [r19, r18, r6]);
              r1[4] = r17;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r18;
              return r6;
            case 572:
              handler = 1449;
              r6 = r1[3];
              r6 = r6[9];
              r18 = Reflect.apply(r6, r16, []);
              r1[4] = r17;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r18;
              return r6;
            case 607:
              handler = 1449;
              r1[4] = r17;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 630:
              handler = 1449;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 639:
              handler = 1449;
              r6 = r1[3];
              r1[4] = r17;
              r6 = r6[9];
              r18 = Reflect.apply(r6, r16, []);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r18;
              return r6;
            case 674:
              handler = 1449;
              if (r3 === r5) { block = 1294; continue; }
              if (r3 === r4) { block = 1275; continue; }
              r6 = r1[2];
              r18 = H.globalValue("String");
              r6 = r6[0];
              if (r6) { block = 708; continue; }
              r6 = r9;
            case 708:
              handler = 1449;
              r18 = Reflect.apply(r18, r16, [r6]);
              r6 = r18.trim;
              r6 = Reflect.apply(r6, r18, []);
              if (r6) { block = 756; continue; }
              r6 = r1[3];
              r6 = r6[9];
              r18 = Reflect.apply(r6, r16, []);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r18;
              return r6;
            case 756:
              handler = 1449;
              r6 = r1[2];
              r18 = r1[3];
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[4];
              r18 = Reflect.apply(r19, r16, [r18]);
              r19 = r18.probeHealthUrl;
              r18 = r6[0];
              r18 = Reflect.apply(r19, r16, [r18]);
              r6[2] = r18;
              r6 = r6[1];
              r6 = r6.attempts;
              if (!(typeof r6 === "number")) { block = 851; continue; }
              r6 = r1[2];
              r19 = H.globalValue("Number");
              r18 = r19.isFinite;
              r6 = r6[1];
              r6 = r6.attempts;
              r6 = Reflect.apply(r18, r19, [r6]);
              if (r6) { block = 861; continue; }
            case 851:
              handler = 1449;
              r6 = r1[3];
              r18 = r6[4];
              block = 925; continue;
            case 861:
              handler = 1449;
              r6 = r1[2];
              r20 = H.globalValue("Math");
              r19 = r20.max;
              r22 = H.globalValue("Math");
              r21 = r22.min;
              r24 = H.globalValue("Math");
              r23 = r24.floor;
              r6 = r6[1];
              r6 = r6.attempts;
              r6 = Reflect.apply(r23, r24, [r6]);
              r6 = Reflect.apply(r21, r22, [r10, r6]);
              r18 = Reflect.apply(r19, r20, [r5, r6]);
            case 925:
              handler = 1449;
              r6 = r1[2];
              r6[3] = r18;
              r6 = r6[1];
              r6 = r6.timeoutMs;
              if (!(typeof r6 === "number")) { block = 984; continue; }
              r6 = r1[2];
              r19 = H.globalValue("Number");
              r18 = r19.isFinite;
              r6 = r6[1];
              r6 = r6.timeoutMs;
              r6 = Reflect.apply(r18, r19, [r6]);
              if (r6) { block = 994; continue; }
            case 984:
              handler = 1449;
              r6 = r1[3];
              r19 = r6[5];
              block = 1042; continue;
            case 994:
              handler = 1449;
              r6 = r1[2];
              r20 = H.globalValue("Math");
              r18 = r20.max;
              r22 = H.globalValue("Math");
              r21 = r22.min;
              r6 = r6[1];
              r6 = r6.timeoutMs;
              r6 = Reflect.apply(r21, r22, [r12, r6]);
              r19 = Reflect.apply(r18, r20, [r11, r6]);
            case 1042:
              handler = 1449;
              r6 = r1[2];
              r18 = r1[3];
              r6[4] = r19;
              r18 = r18[6];
              r18 = Reflect.apply(r18, r16, []);
              r6[5] = r18;
              r18 = r6[5];
              r6 = r1[2];
              if (r18) { block = 1207; continue; }
              r18 = [];
              r6[10] = r18;
              r6[11] = r17;
              r19 = r6[11];
              r18 = r6[3];
              if (r19 < r18) { block = 1154; continue; }
            case 1104:
              handler = 1449;
              r18 = r1[2];
              r19 = r1[3];
              r21 = r19[12];
              r20 = r18[10];
              r19 = r18[3];
              r18 = r18[1];
              r19 = Reflect.apply(r21, r16, [r20, r19, r18]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 1154:
              handler = 1449;
              r18 = r1[2];
              r19 = r1[3];
              r20 = r19[14];
              r19 = r18[2];
              r18 = r18[4];
              r19 = Reflect.apply(r20, r16, [r19, r18]);
              r1[5] = r14;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 1207:
              handler = 1449;
              r1[4] = r5;
              r21 = r6[5];
              r20 = r21.probe;
              r18 = r6[2];
              r19 = [];
              r19[0] = r18;
              r18 = r6[3];
              r6 = r6[4];
              r18 = Reflect.apply(r20, r21, [r19, r18, r6]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r18;
              return r6;
            case 1275:
              handler = 1449;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1294:
              handler = 1449;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1303:
              handler = 1449;
              if (r3 === r5) { block = 1440; continue; }
              if (r3 === r4) { block = 1421; continue; }
              r1[3] = r15;
              r6 = H.scope(null);
              r1[2] = r6;
              r6[1] = r16;
              r18 = r1[0];
              r6[0] = r18;
              r18 = r1[1];
              if (!(r18 === r16)) { block = 1350; continue; }
              r18 = {};
            case 1350:
              handler = 1449;
              r6[1] = r18;
              r6[2] = r16;
              r6[3] = r16;
              r6[4] = r16;
              r6[5] = r16;
              r6[6] = r16;
              r6[7] = r16;
              r6[8] = r16;
              r6[9] = r16;
              r6[10] = r16;
              r6[11] = r16;
              r6[12] = r16;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 1421:
              handler = 1449;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1440:
              handler = 1449;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1449:
              handler = -1;
              r6 = caught;
              r18 = r1[4];
              if (r17 === r18) { block = 1468; continue; }
              r1[5] = r4;
              block = 72; continue;
            case 1468:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1477:
              handler = -1;
              if (r3 === r5) { block = 1509; continue; }
              if (r3 === r4) { block = 1497; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1497:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1509:
              handler = -1;
              throw r0;
            case 1511:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31681 · ?anon_0_
  function make31681(env) {
    return H.capture(function fn31681(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 283; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 246; continue; }
              handler = 235;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 132; continue; }
              r5 = 1;
              if (r3 === r5) { block = 123; continue; }
              if (r3 === r4) { block = 104; continue; }
              r5 = r1[2];
              r5[0] = r0;
              r5 = r5[0];
              r7 = r5.minMs;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 104:
              handler = 235;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 123:
              handler = 235;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 132:
              handler = 235;
              r5 = 1;
              if (r3 === r5) { block = 226; continue; }
              if (r3 === r4) { block = 207; continue; }
              r7 = H.scope(null);
              r1[2] = r7;
              r10 = r1[0];
              r9 = r1[1];
              r8 = void 0;
              r7[0] = r8;
              r7 = env.p;
              r7 = r7[10];
              r7 = Reflect.apply(r7, r8, [r10, r9]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 207:
              handler = 235;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 226:
              handler = 235;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 235:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 246:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 281; continue; }
              if (r3 === r4) { block = 269; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 269:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 281:
              handler = -1;
              throw r0;
            case 283:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31682 · ?anon_0_
  function make31682(env) {
    return H.capture(function fn31682(arg1, arg2) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1475; continue; }
              r0 = arg2;
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = globalThis;
              r12 = 4;
              r11 = false;
              r10 = "dsh-mobile-plugin";
              r9 = "dsh-mobile-relay";
              r8 = true;
              if (r17 === r7) { block = 1441; continue; }
            case 70:
              handler = 1393;
              r2 = r4;
              r1[6] = r4;
              r17 = r1[3];
              if (r16 === r17) { block = 1211; continue; }
              if (r5 === r17) { block = 1171; continue; }
              if (r4 === r17) { block = 1125; continue; }
              if (r7 === r17) { block = 628; continue; }
              if (r3 === r5) { block = 619; continue; }
              if (r3 === r4) { block = 569; continue; }
              r17 = r1[2];
              r17[7] = r0;
              r18 = r17[7];
              if (!r18) { block = 523; continue; }
              r18 = r17[7];
              if (!(typeof r18 === "object")) { block = 523; continue; }
              r19 = H.globalValue("Array");
              r18 = r19.isArray;
              r17 = r17[7];
              r17 = Reflect.apply(r18, r19, [r17]);
              if (r17) { block = 523; continue; }
              r17 = r1[2];
              r17 = r17[7];
              r17 = r17.ok;
              if (!(r17 === r8)) { block = 523; continue; }
              r17 = r1[2];
              r17 = r17[7];
              r17 = r17.service;
              if (r17 === r9) { block = 441; continue; }
              r17 = r1[2];
              r17 = r17[7];
              r17 = r17.service;
              if (!(r17 === r10)) { block = 395; continue; }
              r17 = r1[2];
              r17 = r17[7];
              r17 = r17.instanceId;
              if (!(typeof r17 === "string")) { block = 395; continue; }
              r17 = r1[2];
              r17 = r17[7];
              r18 = r17.instanceId;
              r17 = r18.trim;
              r17 = Reflect.apply(r17, r18, []);
              if (!r17) { block = 395; continue; }
              r17 = r1[2];
              r18 = {ms: null, service: null, instanceId: null};
              r19 = r17[5];
              r18.ms = r19;
              r19 = r17[7];
              r19 = r19.service;
              r18.service = r19;
              r17 = r17[7];
              r19 = r17.instanceId;
              r17 = r19.trim;
              r17 = Reflect.apply(r17, r19, []);
              r18.instanceId = r17;
              r1[5] = r16;
              r17 = r1[2];
              r19 = r17[3];
              if (r19 === r14) { block = 376; continue; }
              r19 = H.globalValue("clearTimeout");
              r17 = r17[3];
              r17 = Reflect.apply(r19, r14, [r17]);
            case 376:
              handler = 1393;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 395:
              handler = 1393;
              r1[5] = r16;
              r17 = r1[2];
              r18 = r17[3];
              if (r18 === r14) { block = 426; continue; }
              r18 = H.globalValue("clearTimeout");
              r17 = r17[3];
              r17 = Reflect.apply(r18, r14, [r17]);
            case 426:
              handler = 1393;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              return r17;
            case 441:
              handler = 1393;
              r17 = r1[2];
              r18 = {ms: null, service: null};
              r19 = r17[5];
              r18.ms = r19;
              r17 = r17[7];
              r17 = r17.service;
              r18.service = r17;
              r1[5] = r16;
              r17 = r1[2];
              r19 = r17[3];
              if (r19 === r14) { block = 504; continue; }
              r19 = H.globalValue("clearTimeout");
              r17 = r17[3];
              r17 = Reflect.apply(r19, r14, [r17]);
            case 504:
              handler = 1393;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 523:
              handler = 1393;
              r1[5] = r16;
              r17 = r1[2];
              r18 = r17[3];
              if (r18 === r14) { block = 554; continue; }
              r18 = H.globalValue("clearTimeout");
              r17 = r17[3];
              r17 = Reflect.apply(r18, r14, [r17]);
            case 554:
              handler = 1393;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              return r17;
            case 569:
              handler = 1393;
              r1[5] = r16;
              r17 = r1[2];
              r18 = r17[3];
              if (r18 === r14) { block = 600; continue; }
              r18 = H.globalValue("clearTimeout");
              r17 = r17[3];
              r17 = Reflect.apply(r18, r14, [r17]);
            case 600:
              handler = 1393;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 619:
              handler = 1393;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 628:
              handler = 1393;
              if (r3 === r5) { block = 1116; continue; }
              if (r3 === r4) { block = 1066; continue; }
              r17 = r1[2];
              r17[4] = r0;
              r19 = H.globalValue("performance");
              r18 = r19.now;
              r19 = Reflect.apply(r18, r19, []);
              r18 = r17[2];
              r18 = r19 - r18;
              r17[5] = r18;
              r17 = r17[4];
              r17 = r17.redirected;
              if (r17 === r14) { block = 1016; continue; }
              r17 = r1[2];
              r17 = r17[4];
              r17 = r17.url;
              if (!r17) { block = 1016; continue; }
              r17 = r1[2];
              r17 = r17[4];
              r17 = r17.ok;
              if (!r17) { block = 970; continue; }
              r17 = r1[2];
              r17 = r17[4];
              r17 = r17.redirected;
              if (!(r17 === r11)) { block = 970; continue; }
              r17 = r1[2];
              r18 = r17[4];
              r18 = r18.url;
              r17 = r17[0];
              if (!(r18 === r17)) { block = 970; continue; }
              r17 = r1[2];
              r19 = r17[1];
              r20 = H.globalValue("performance");
              r18 = r20.now;
              r20 = Reflect.apply(r18, r20, []);
              r18 = r17[2];
              r18 = r20 - r18;
              r18 = r19 - r18;
              r17[6] = r18;
              r17 = r17[6];
              if (r17 <= r16) { block = 924; continue; }
              r20 = r1[2];
              r19 = H.globalValue("Promise");
              r18 = r19.race;
              r21 = r20[4];
              r17 = r21.json;
              r21 = Reflect.apply(r17, r21, []);
              r17 = [];
              r17[0] = r21;
              r22 = H.globalValue("Promise");
              r21 = void 0;
              r25 = make36489(r20);
              r26 = r21;
              r20 = Reflect.construct(r22, [r25]);
              r20 = H.isObject(r20) ? r20 : r21;
              r17[1] = r20;
              r18 = Reflect.apply(r18, r19, [r17]);
              r1[3] = r12;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 924:
              handler = 1393;
              r1[5] = r16;
              r17 = r1[2];
              r18 = r17[3];
              if (r18 === r14) { block = 955; continue; }
              r18 = H.globalValue("clearTimeout");
              r17 = r17[3];
              r17 = Reflect.apply(r18, r14, [r17]);
            case 955:
              handler = 1393;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              return r17;
            case 970:
              handler = 1393;
              r1[5] = r16;
              r17 = r1[2];
              r18 = r17[3];
              if (r18 === r14) { block = 1001; continue; }
              r18 = H.globalValue("clearTimeout");
              r17 = r17[3];
              r17 = Reflect.apply(r18, r14, [r17]);
            case 1001:
              handler = 1393;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              return r17;
            case 1016:
              handler = 1393;
              r1[5] = r16;
              r17 = r1[2];
              r18 = r17[3];
              if (r18 === r14) { block = 1047; continue; }
              r18 = H.globalValue("clearTimeout");
              r17 = r17[3];
              r17 = Reflect.apply(r18, r14, [r17]);
            case 1047:
              handler = 1393;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 1066:
              handler = 1393;
              r1[5] = r16;
              r17 = r1[2];
              r18 = r17[3];
              if (r18 === r14) { block = 1097; continue; }
              r18 = H.globalValue("clearTimeout");
              r17 = r17[3];
              r17 = Reflect.apply(r18, r14, [r17]);
            case 1097:
              handler = 1393;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1116:
              handler = 1393;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1125:
              handler = 1393;
              r1[5] = r16;
              r17 = r1[2];
              r18 = r17[3];
              if (r18 === r14) { block = 1156; continue; }
              r18 = H.globalValue("clearTimeout");
              r17 = r17[3];
              r17 = Reflect.apply(r18, r14, [r17]);
            case 1156:
              handler = 1393;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              return r17;
            case 1171:
              handler = 1393;
              r18 = r1[2];
              r17 = r1[4];
              r6 = r17;
              r1[5] = r16;
              r19 = r18[3];
              if (r19 === r14) { block = 1209; continue; }
              r19 = H.globalValue("clearTimeout");
              r18 = r18[3];
              r18 = Reflect.apply(r19, r14, [r18]);
            case 1209:
              handler = 1393;
              throw r17;
            case 1211:
              handler = 1393;
              if (r3 === r5) { block = 1384; continue; }
              if (r3 === r4) { block = 1365; continue; }
              r18 = H.scope(null);
              r1[2] = r18;
              r20 = r1[0];
              r18[0] = r20;
              r19 = r1[1];
              r18[1] = r19;
              r18[2] = r14;
              r18[3] = r14;
              r18[4] = r14;
              r18[5] = r14;
              r18[6] = r14;
              r18[7] = r14;
              r21 = H.globalValue("performance");
              r17 = r21.now;
              r17 = Reflect.apply(r17, r21, []);
              r18[2] = r17;
              r1[5] = r4;
              r18 = r15[0];
              r17 = r15[1];
              r17 = r17[5];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.requestWithTimeout;
              r17 = {redirect: "manual"};
              r18 = Reflect.apply(r18, r14, [r20, r17, r19]);
              r1[3] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1365:
              handler = 1393;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1384:
              handler = 1393;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1393:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[4] = r17;
              r17 = r1[5];
              if (r16 === r17) { block = 1432; continue; }
              if (r5 === r17) { block = 1423; continue; }
              r1[3] = r4;
              block = 70; continue;
            case 1423:
              handler = -1;
              r1[3] = r5;
              block = 70; continue;
            case 1432:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1441:
              handler = -1;
              if (r3 === r5) { block = 1473; continue; }
              if (r3 === r4) { block = 1461; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1461:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1473:
              handler = -1;
              throw r0;
            case 1475:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F36488
  function make36488(env) {
    return H.capture(function fn36488(arg1) {
      const get_url = arg1.url;
      const value = env[2];
      return get_url === value;
    }, env);
  }

  // F36489
  function make36489(env) {
    return H.capture(function fn36489(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[6];
      const value2 = make38254(scope);
      const value3 = global_setTimeout(value2, value);
      env[3] = value3;
      return void 0;
    }, env);
  }

  // F38254
  function make38254(env) {
    return H.capture(function fn38254() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r2 = r2[4];
      r3 = r2.body;
      r1 = null;
      if (!(r3 == r1)) {
        r2 = r3.cancel;
        r4 = Reflect.apply(r2, r3, []);
        r3 = r4.catch;
        r0 = void 0;
        r2 = make38870(r0);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r2 = env;
      r2 = r2[0];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F38870
  function make38870(env) {
    return H.capture(function fn38870() {
      return void 0;
    }, env);
  }

  return make1452(void 0);
};
