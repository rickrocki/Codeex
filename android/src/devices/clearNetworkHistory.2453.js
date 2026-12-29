// Metro 2453 · clearNetworkHistory
module.exports = function(H) {
  // F2454
  function make2454(env) {
    return H.capture(function module2453(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make16942(scope);
      scope[11] = make16943(scope);
      scope[12] = make16944(scope);
      scope[13] = make16949(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearNetworkHistory = make16950(scope);
      exports.readDeviceNetworkHistory = make16948(scope);
      exports.recordNetworkCheck = make16946(scope);
      exports.recordNetworkRouteSnapshot = make16947(scope);
      exports.recordNetworkSample = make16945(scope);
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
      scope[4] = "dsh.network-history.v1:";
      scope[5] = 30000;
      const global_Map = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[6] = value9;
      const global_Set = H.globalValue("Set");
      const value10 = Reflect.construct(global_Set, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[7] = value11;
      scope[8] = null;
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value12 = Reflect.apply(get_resolve, global_Promise, []);
      scope[9] = value12;
      return void 0;
    }, env);
  }

  // F16942 · keyFor
  function make16942(env) {
    return H.capture(function keyFor(arg1) {
      const value = env[4];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, arg1]);
    }, env);
  }

  // F16943 · load
  function make16943(env) {
    return H.capture(function load(arg1) {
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

  // F16944 · _load
  function make16944(env) {
    return H.capture(function _load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27359(r4);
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

  // F16945 · recordNetworkSample
  function make16945(env) {
    return H.capture(function recordNetworkSample(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r3 = H.scope(env);
      r6 = arg1;
      r11 = arg2;
      r3[0] = r11;
      r10 = arg3;
      r3[1] = r10;
      r9 = arg4;
      r3[2] = r9;
      r2 = H.scope(env);
      r2[0] = r6;
      r3 = make27362(r3);
      r2[1] = r3;
      if (r6) {
        r3 = env;
        r7 = r3[6];
        r4 = r7.get;
        r4 = Reflect.apply(r4, r7, [r6]);
        if (!(r4)) {
          r8 = make27361(r2);
          r2 = r3[11];
          r0 = void 0;
          r5 = Reflect.apply(r2, r0, [r6]);
          r2 = r5.then;
          r2 = Reflect.apply(r2, r5, [r8]);
        } else {
          r5 = r3[0];
          r2 = r3[1];
          r2 = r2[3];
          r1 = void 0;
          r2 = Reflect.apply(r5, r1, [r2]);
          r8 = r2.appendReportSample;
          r2 = globalThis;
          r12 = H.globalValue("Date");
          r5 = r12.now;
          r16 = Reflect.apply(r5, r12, []);
          r18 = void 0;
          r17 = r4;
          r15 = r11;
          r14 = r10;
          r13 = r9;
          r5 = Reflect.apply(r8, r18, [r17, r16, r15, r14, r13]);
          if (!(r5 === r4)) {
            r4 = r7.set;
            r4 = Reflect.apply(r4, r7, [r6, r5]);
            r5 = r3[7];
            r4 = r5.add;
            r4 = Reflect.apply(r4, r5, [r6]);
            r4 = r3[8];
            if (!(r4)) {
              r4 = H.globalValue("setTimeout");
              r0 = r3[5];
              r2 = make27360(r3);
              r2 = Reflect.apply(r4, r1, [r2, r0]);
              r3[8] = r2;
            }
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F16946 · recordNetworkCheck
  function make16946(env) {
    return H.capture(function recordNetworkCheck(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = H.scope(env);
      r6 = arg1;
      r2 = arg2;
      r3[0] = r2;
      r5 = H.scope(env);
      r5[0] = r6;
      r3 = make27363(r3);
      r5[1] = r3;
      if (r6) {
        r3 = env;
        r7 = r3[6];
        r4 = r7.get;
        r4 = Reflect.apply(r4, r7, [r6]);
        if (!(r4)) {
          r9 = make27361(r5);
          r5 = r3[11];
          r0 = void 0;
          r8 = Reflect.apply(r5, r0, [r6]);
          r5 = r8.then;
          r5 = Reflect.apply(r5, r8, [r9]);
        } else {
          r8 = r3[0];
          r5 = r3[1];
          r5 = r5[3];
          r1 = void 0;
          r5 = Reflect.apply(r8, r1, [r5]);
          r8 = r5.appendReportCheck;
          r5 = {};
          r12 = r5;
          r11 = r2;
          r2 = H.spread(r12, r11);
          r2 = globalThis;
          r10 = H.globalValue("Date");
          r9 = r10.now;
          r9 = Reflect.apply(r9, r10, []);
          H.own(r5, "at", r9);
          r5 = Reflect.apply(r8, r1, [r4, r5]);
          if (!(r5 === r4)) {
            r4 = r7.set;
            r4 = Reflect.apply(r4, r7, [r6, r5]);
            r5 = r3[7];
            r4 = r5.add;
            r4 = Reflect.apply(r4, r5, [r6]);
            r4 = r3[8];
            if (!(r4)) {
              r4 = H.globalValue("setTimeout");
              r0 = r3[5];
              r2 = make27360(r3);
              r2 = Reflect.apply(r4, r1, [r2, r0]);
              r3[8] = r2;
            }
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F16947 · recordNetworkRouteSnapshot
  function make16947(env) {
    return H.capture(function recordNetworkRouteSnapshot(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = H.scope(env);
      r6 = arg1;
      r9 = arg2;
      r3[0] = r9;
      r2 = H.scope(env);
      r2[0] = r6;
      r3 = make27364(r3);
      r2[1] = r3;
      if (r6) {
        r3 = env;
        r7 = r3[6];
        r4 = r7.get;
        r4 = Reflect.apply(r4, r7, [r6]);
        if (!(r4)) {
          r8 = make27361(r2);
          r2 = r3[11];
          r0 = void 0;
          r5 = Reflect.apply(r2, r0, [r6]);
          r2 = r5.then;
          r2 = Reflect.apply(r2, r5, [r8]);
        } else {
          r5 = r3[0];
          r2 = r3[1];
          r2 = r2[3];
          r1 = void 0;
          r2 = Reflect.apply(r5, r1, [r2]);
          r8 = r2.appendReportCheck;
          r5 = {at: null, kind: "snapshot", show: false, reason: "snapshot", badRoutes: null, configured: null};
          r2 = globalThis;
          r11 = H.globalValue("Date");
          r10 = r11.now;
          r10 = Reflect.apply(r10, r11, []);
          r5.at = r10;
          r10 = [];
          r5.badRoutes = r10;
          r5.configured = r9;
          r5 = Reflect.apply(r8, r1, [r4, r5]);
          if (!(r5 === r4)) {
            r4 = r7.set;
            r4 = Reflect.apply(r4, r7, [r6, r5]);
            r5 = r3[7];
            r4 = r5.add;
            r4 = Reflect.apply(r4, r5, [r6]);
            r4 = r3[8];
            if (!(r4)) {
              r4 = H.globalValue("setTimeout");
              r0 = r3[5];
              r2 = make27360(r3);
              r2 = Reflect.apply(r4, r1, [r2, r0]);
              r3[8] = r2;
            }
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F16948 · readDeviceNetworkHistory
  function make16948(env) {
    return H.capture(function readDeviceNetworkHistory(arg1) {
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

  // F16949 · _readDeviceNetworkHistory
  function make16949(env) {
    return H.capture(function _readDeviceNetworkHistory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27365(r4);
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

  // F16950 · clearNetworkHistory
  function make16950(env) {
    return H.capture(function clearNetworkHistory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r5 = arg1;
      r3[0] = r5;
      if (!(r5)) {
        r0 = void 0;
        return r0;
      }
      r2 = env;
      r4 = r2[6];
      r1 = r4.has;
      r1 = Reflect.apply(r1, r4, [r5]);
      if (!(r1)) {
        r7 = make27366(r3);
        r1 = r2[11];
        r0 = void 0;
        r6 = Reflect.apply(r1, r0, [r5]);
        r1 = r6.then;
        r1 = Reflect.apply(r1, r6, [r7]);
      } else {
        r1 = r4.delete;
        r1 = Reflect.apply(r1, r4, [r5]);
        r4 = r2[7];
        r1 = r4.delete;
        r1 = Reflect.apply(r1, r4, [r5]);
        r5 = r2[9];
        r4 = r5.then;
        r1 = r2[2];
        r6 = r1.default;
        r0 = void 0;
        r3 = make34259(r3);
        r3 = Reflect.apply(r6, r0, [r3]);
        r6 = r1.default;
        r1 = make34260(r0);
        r1 = Reflect.apply(r6, r0, [r1]);
        r1 = Reflect.apply(r4, r5, [r3, r1]);
        r2[9] = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27359
  function make27359(env) {
    return H.capture(function fn27359(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make34255(scope));
    }, env);
  }

  // F27360
  function make27360(env) {
    return H.capture(function fn27360() {
      const scope = H.scope(env);
      env[8] = null;
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value = env[7];
      const value2 = Reflect.apply(get_from, global_Array, [value]);
      scope[0] = value2;
      const get_clear = value.clear;
      Reflect.apply(get_clear, value, []);
      const value3 = env[9];
      const get_then = value3.then;
      const value4 = env[2];
      const get_default = value4.default;
      const value5 = make34256(scope);
      const value6 = get_default(value5);
      const get_default2 = value4.default;
      const value7 = make34257(void 0);
      const value8 = get_default2(value7);
      const value9 = Reflect.apply(get_then, value3, [value6, value8]);
      env[9] = value9;
      return void 0;
    }, env);
  }

  // F27361 · apply
  function make27361(env) {
    return H.capture(function apply(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r2 = arg1;
      r3 = r5[1];
      r0 = void 0;
      r6 = Reflect.apply(r3, r0, [r2]);
      if (!(r6 === r2)) {
        r3 = env.p;
        r4 = r3[6];
        r2 = r4.set;
        r5 = r5[0];
        r2 = Reflect.apply(r2, r4, [r5, r6]);
        r4 = r3[7];
        r2 = r4.add;
        r2 = Reflect.apply(r2, r4, [r5]);
        r2 = r3[8];
        if (!(r2)) {
          r2 = globalThis;
          r4 = H.globalValue("setTimeout");
          r1 = r3[5];
          r2 = make27360(r3);
          r2 = Reflect.apply(r4, r0, [r2, r1]);
          r3[8] = r2;
        }
        return r0;
      }
      return r0;
    }, env);
  }

  // F27362
  function make27362(env) {
    return H.capture(function fn27362(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_appendReportSample = value4.appendReportSample;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value5 = Reflect.apply(get_now, global_Date, []);
      const value6 = env[0];
      const value7 = env[1];
      const value8 = env[2];
      return get_appendReportSample(arg1, value5, value6, value7, value8);
    }, env);
  }

  // F27363
  function make27363(env) {
    return H.capture(function fn27363(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_appendReportCheck = value4.appendReportCheck;
      const value5 = {};
      const value6 = env[0];
      H.spread(value5, value6);
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value7 = Reflect.apply(get_now, global_Date, []);
      H.own(value5, "at", value7);
      return get_appendReportCheck(arg1, value5);
    }, env);
  }

  // F27364
  function make27364(env) {
    return H.capture(function fn27364(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_appendReportCheck = value4.appendReportCheck;
      const value5 = {at: null, kind: "snapshot", show: false, reason: "snapshot", badRoutes: null, configured: null};
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value6 = Reflect.apply(get_now, global_Date, []);
      value5.at = value6;
      const value7 = [];
      value5.badRoutes = value7;
      const value8 = env[0];
      value5.configured = value8;
      return get_appendReportCheck(arg1, value5);
    }, env);
  }

  // F27365
  function make27365(env) {
    return H.capture(function fn27365(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make34258(scope));
    }, env);
  }

  // F27366 · apply
  function make27366(env) {
    return H.capture(function apply() {
      const get_p = env.p;
      const value = get_p[6];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      const value3 = get_p[7];
      const get_delete2 = value3.delete;
      Reflect.apply(get_delete2, value3, [value2]);
      const value4 = get_p[9];
      const get_then = value4.then;
      const value5 = get_p[2];
      const get_default = value5.default;
      const value6 = make34259(env);
      const value7 = get_default(value6);
      const get_default2 = value5.default;
      const value8 = make34260(void 0);
      const value9 = get_default2(value8);
      const value10 = Reflect.apply(get_then, value4, [value7, value9]);
      get_p[9] = value10;
      return void 0;
    }, env);
  }

  // F34255 · ?anon_0_
  function make34255(env) {
    return H.capture(function fn34255(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 462; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = null;
              r9 = void 0;
              r8 = env.p;
              if (r6 === r7) { block = 428; continue; }
            case 51:
              handler = 400;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r11 === r6) { block = 228; continue; }
              if (r5 === r6) { block = 127; continue; }
              if (r3 === r5) { block = 118; continue; }
              if (r3 === r4) { block = 95; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r1[3] = r11;
              block = 142; continue;
            case 95:
              handler = 400;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 118:
              handler = 400;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 127:
              handler = 400;
              r12 = r1[1];
              r1[3] = r11;
              r12[1] = r10;
              r6 = r12;
            case 142:
              handler = 400;
              r12 = r1[2];
              r14 = r12[0];
              r13 = r12[1];
              r13 = r13[3];
              r13 = Reflect.apply(r14, r9, [r13]);
              r14 = r13.parseDeviceHistory;
              r13 = r6[1];
              r13 = Reflect.apply(r14, r9, [r13]);
              r6[2] = r13;
              r15 = r12[6];
              r14 = r15.set;
              r13 = r6[0];
              r12 = r6[2];
              r12 = Reflect.apply(r14, r15, [r13, r12]);
              r12 = r6[2];
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 228:
              handler = 400;
              if (r3 === r5) { block = 391; continue; }
              if (r3 === r4) { block = 372; continue; }
              r1[2] = r8;
              r6 = H.scope(null);
              r1[1] = r6;
              r15 = r1[0];
              r6[0] = r15;
              r6[1] = r9;
              r6[2] = r9;
              r13 = r8[6];
              r12 = r13.get;
              r12 = Reflect.apply(r12, r13, [r15]);
              if (r12) { block = 353; continue; }
              r6[1] = r10;
              r1[3] = r5;
              r6 = r8[3];
              r14 = r6.default;
              r13 = r14.getItem;
              r6 = r8[10];
              r6 = Reflect.apply(r6, r9, [r15]);
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 353:
              handler = 400;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 372:
              handler = 400;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 391:
              handler = 400;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 400:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 419; continue; }
              r1[4] = r5;
              block = 51; continue;
            case 419:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 428:
              handler = -1;
              if (r3 === r5) { block = 460; continue; }
              if (r3 === r4) { block = 448; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 448:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 460:
              handler = -1;
              throw r0;
            case 462:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34256
  function make34256(env) {
    return H.capture(function fn34256() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37538(scope));
    }, env);
  }

  // F34257
  function make34257(env) {
    return H.capture(function fn34257() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37539(scope));
    }, env);
  }

  // F34258 · ?anon_0_
  function make34258(env) {
    return H.capture(function fn34258(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 320; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 283; continue; }
              handler = 272;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 174; continue; }
              r5 = 1;
              if (r3 === r5) { block = 165; continue; }
              if (r3 === r4) { block = 146; continue; }
              r5 = r1[1];
              r5[0] = r0;
              r7 = {buckets: null, checks: null};
              r8 = r5[0];
              r9 = r8.buckets;
              r8 = r9.slice;
              r8 = Reflect.apply(r8, r9, []);
              r7.buckets = r8;
              r5 = r5[0];
              r8 = r5.checks;
              r5 = r8.slice;
              r5 = Reflect.apply(r5, r8, []);
              r7.checks = r5;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 146:
              handler = 272;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 165:
              handler = 272;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 174:
              handler = 272;
              r5 = 1;
              if (r3 === r5) { block = 263; continue; }
              if (r3 === r4) { block = 244; continue; }
              r7 = H.scope(null);
              r1[1] = r7;
              r9 = r1[0];
              r8 = void 0;
              r7[0] = r8;
              r7 = env.p;
              r7 = r7[11];
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 244:
              handler = 272;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 263:
              handler = 272;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 272:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 283:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 318; continue; }
              if (r3 === r4) { block = 306; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 306:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 318:
              handler = -1;
              throw r0;
            case 320:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34259
  function make34259(env) {
    return H.capture(function fn34259() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make37540(scope));
    }, env);
  }

  // F34260
  function make34260(env) {
    return H.capture(function fn34260() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37541(scope));
    }, env);
  }

  // F37538 · ?anon_0_
  function make37538(env) {
    return H.capture(function fn37538() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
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
              if (r0 === r4) { block = 529; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = void 0;
              r8 = env.p;
              if (r11 === r7) { block = 495; continue; }
            case 49:
              handler = 447;
              r2 = r4;
              r1[7] = r4;
              r11 = r1[6];
              if (r10 === r11) { block = 155; continue; }
              if (r5 === r11) { block = 135; continue; }
              if (r4 === r11) { block = 125; continue; }
              if (r3 === r5) { block = 116; continue; }
              if (r3 === r4) { block = 86; continue; }
              r1[5] = r5;
              block = 129; continue;
            case 86:
              handler = 447;
              r1[5] = r10;
              r11 = r1[0];
              H.close(r11, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 116:
              handler = 447;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 125:
              handler = 447;
              r1[5] = r5;
            case 129:
              handler = 447;
              r1[5] = r10;
              block = 213; continue;
            case 135:
              handler = 447;
              r11 = r1[4];
              r6 = r11;
              r1[5] = r10;
              r12 = r1[0];
              H.close(r12, true);
              throw r11;
            case 155:
              handler = 447;
              if (r3 === r5) { block = 438; continue; }
              if (r3 === r4) { block = 419; continue; }
              r1[3] = r8;
              r11 = H.scope(null);
              r1[2] = r11;
              r11[0] = r9;
              r11[1] = r9;
              r11 = r8[0];
              r1[1] = r11;
              r12 = r11;
              r11 = H.begin(r12);
              r1[1] = r12;
              r1[0] = r11;
            case 213:
              handler = 447;
              r12 = r1[1];
              r11 = r1[0];
              step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
              r1[0] = r11;
              if (r11 === r9) { block = 400; continue; }
              r11 = r1[2];
              r12 = r1[3];
              r1[5] = r5;
              r11[0] = r13;
              r12 = r12.p;
              r14 = r12[6];
              r13 = r14.get;
              r12 = r11[0];
              r12 = Reflect.apply(r13, r14, [r12]);
              r11[1] = r12;
              r11 = r11[1];
              if (r11) { block = 291; continue; }
              r1[5] = r10;
              block = 213; continue;
            case 291:
              handler = 447;
              r11 = r1[2];
              r12 = r1[3];
              r1[5] = r4;
              r15 = r12.p;
              r12 = r15[3];
              r14 = r12.default;
              r13 = r14.setItem;
              r16 = r15[10];
              r12 = r11[0];
              r12 = Reflect.apply(r16, r9, [r12]);
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[3];
              r15 = Reflect.apply(r16, r9, [r15]);
              r15 = r15.serializeDeviceHistory;
              r11 = r11[1];
              r11 = Reflect.apply(r15, r9, [r11]);
              r12 = Reflect.apply(r13, r14, [r12, r11]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 400:
              handler = 447;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 419:
              handler = 447;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 438:
              handler = 447;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 447:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[4] = r11;
              r11 = r1[5];
              if (r10 === r11) { block = 486; continue; }
              if (r5 === r11) { block = 477; continue; }
              r1[6] = r4;
              block = 49; continue;
            case 477:
              handler = -1;
              r1[6] = r5;
              block = 49; continue;
            case 486:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 495:
              handler = -1;
              if (r3 === r5) { block = 527; continue; }
              if (r3 === r4) { block = 515; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 515:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 527:
              handler = -1;
              throw r0;
            case 529:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37539 · ?anon_0_
  function make37539(env) {
    return H.capture(function fn37539() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37540 · ?anon_0_
  function make37540(env) {
    return H.capture(function fn37540() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 303; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = void 0;
              if (r6 === r7) { block = 269; continue; }
            case 53:
              handler = 241;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r11 === r6) { block = 141; continue; }
              if (r5 === r6) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (r3 === r4) { block = 86; continue; }
              r1[2] = r11;
              block = 122; continue;
            case 86:
              handler = 241;
              r1[2] = r11;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 109:
              handler = 241;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 118:
              handler = 241;
              r1[2] = r11;
            case 122:
              handler = 241;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 141:
              handler = 241;
              if (r3 === r5) { block = 232; continue; }
              if (r3 === r4) { block = 213; continue; }
              r1[2] = r5;
              r6 = r9[3];
              r13 = r6.default;
              r12 = r13.removeItem;
              r14 = r9[10];
              r6 = r10[0];
              r6 = Reflect.apply(r14, r8, [r6]);
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 213:
              handler = 241;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 232:
              handler = 241;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 241:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 260; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 260:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 269:
              handler = -1;
              if (r3 === r5) { block = 301; continue; }
              if (r3 === r4) { block = 289; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 289:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 301:
              handler = -1;
              throw r0;
            case 303:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F37541 · ?anon_0_
  function make37541(env) {
    return H.capture(function fn37541() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2454(void 0);
};
