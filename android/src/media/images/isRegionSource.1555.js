// Metro 1555 · isRegionSource
module.exports = function(H) {
  // F1556
  function make1556(env) {
    return H.capture(function module1555(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[5] = make11310(scope);
      const fn_isRegionSource = make11312(void 0);
      scope[6] = fn_isRegionSource;
      scope[7] = make11313(void 0);
      scope[9] = make11315(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.REGION_TIMEOUT_MS = void 0;
      exports.canDecodeRegion = make11311(scope);
      exports.decodeImageRegion = make11314(scope);
      exports.isRegionSource = fn_isRegionSource;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[2] = value8;
      scope[3] = 0;
      scope[4] = "";
      exports.REGION_TIMEOUT_MS = 12000;
      scope[8] = 12000;
      return void 0;
    }, env);
  }

  // F11310 · regionNative
  function make11310(env) {
    return H.capture(function regionNative() {
      const value = env[1];
      const get_NativeModules = value.NativeModules;
      return get_NativeModules.DSHPhotoPrep;
    }, env);
  }

  // F11311 · canDecodeRegion
  function make11311(env) {
    return H.capture(function canDecodeRegion() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[1];
      r1 = r1.NativeModules;
      r2 = r1.DSHPhotoPrep;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.decodeRegion;
      }
      r0 = typeof r1 === "function";
      return r0;
    }, env);
  }

  // F11312 · isRegionSource
  function make11312(env) {
    return H.capture(function isRegionSource(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = r3.startsWith;
      r0 = "file://";
      r0 = Reflect.apply(r1, r3, [r0]);
      if (!(r0)) {
        r2 = r3.startsWith;
        r1 = "/";
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F11313 · positive
  function make11313(env) {
    return H.capture(function positive(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r0 = 0;
      r2 = 0;
      if (!(!(typeof r3 === "number"))) {
        r4 = globalThis;
        r5 = H.globalValue("Number");
        r4 = r5.isFinite;
        r4 = Reflect.apply(r4, r5, [r3]);
        r2 = 0;
        if (r4) {
          r1 = r3 > r0;
          r2 = 0;
          if (r1) {
            r2 = r3;
          }
        }
      }
      return r2;
    }, env);
  }

  // F11314 · decodeImageRegion
  function make11314(env) {
    return H.capture(function decodeImageRegion(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F11315 · _decodeImageRegion
  function make11315(env) {
    return H.capture(function _decodeImageRegion() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make23104(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F23104
  function make23104(env) {
    return H.capture(function fn23104(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = arguments[3];
      scope[3] = value;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      const value2 = H.generator(make31995(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F31995 · ?anon_0_
  function make31995(env) {
    return H.capture(function fn31995(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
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
              if (r0 === r4) { block = 1452; continue; }
              r0 = arg2;
              r3 = arg1;
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = void 0;
              r16 = env.p;
              r15 = globalThis;
              r14 = ".jpg";
              r13 = "-";
              r12 = "/dsh-region-";
              r11 = "";
              r10 = "region-timeout";
              r9 = null;
              r8 = 4;
              if (r19 === r7) { block = 1418; continue; }
            case 82:
              handler = 1370;
              r2 = r4;
              r1[9] = r4;
              r19 = r1[8];
              if (r18 === r19) { block = 1203; continue; }
              if (r5 === r19) { block = 739; continue; }
              if (r4 === r19) { block = 699; continue; }
              if (r7 === r19) { block = 653; continue; }
              if (r3 === r5) { block = 644; continue; }
              if (r3 === r4) { block = 594; continue; }
              r19 = r1[4];
              r19[9] = r0;
              r21 = r19[9];
              r20 = r19[6];
              if (r21 === r20) { block = 552; continue; }
              r20 = r19[9];
              r19[10] = r20;
              r21 = r19[10];
              r22 = r21 == r9;
              r20 = void 0;
              if (r22) { block = 184; continue; }
              r20 = r21.uri;
            case 184:
              handler = 1370;
              r22 = r11;
              if (!(typeof r20 === "string")) { block = 227; continue; }
              r20 = r1[4];
              r20 = r20[10];
              r20 = r20.uri;
              r22 = r11;
              if (!r20) { block = 227; continue; }
              r20 = r1[4];
              r20 = r20[10];
              r22 = r20.uri;
            case 227:
              handler = 1370;
              r20 = r1[4];
              r21 = r1[5];
              r20[11] = r22;
              r23 = r21[7];
              r20 = r20[10];
              r21 = r20 == r9;
              r22 = void 0;
              if (r21) { block = 261; continue; }
              r22 = r20.width;
            case 261:
              handler = 1370;
              r20 = r1[4];
              r21 = r1[5];
              r22 = Reflect.apply(r23, r17, [r22]);
              r20[12] = r22;
              r22 = r21[7];
              r20 = r20[10];
              r23 = r20 == r9;
              r21 = void 0;
              if (r23) { block = 300; continue; }
              r21 = r20.height;
            case 300:
              handler = 1370;
              r20 = r1[4];
              r21 = Reflect.apply(r22, r17, [r21]);
              r20[13] = r21;
              r21 = r20[11];
              r20 = null;
              if (!r21) { block = 397; continue; }
              r21 = r1[4];
              r21 = r21[12];
              r21 = r21 > r18;
              r20 = null;
              if (!r21) { block = 397; continue; }
              r21 = r1[4];
              r21 = r21[13];
              r21 = r21 > r18;
              r20 = null;
              if (!r21) { block = 397; continue; }
              r22 = r1[4];
              r21 = {uri: null, width: null, height: null};
              r23 = r22[11];
              r21.uri = r23;
              r23 = r22[12];
              r21.width = r23;
              r22 = r22[13];
              r21.height = r22;
              r20 = r21;
            case 397:
              handler = 1370;
              r21 = r1[4];
              r21[14] = r20;
              r20 = r21[14];
              if (!r20) { block = 479; continue; }
              r20 = r1[5];
              r22 = r20[4];
              if (!r22) { block = 479; continue; }
              r22 = r20[4];
              r21 = r21[5];
              if (r22 === r21) { block = 479; continue; }
              r21 = r20[2];
              r21 = r21.default;
              r22 = r21.fs;
              r21 = r22.unlink;
              r20 = r20[4];
              r22 = Reflect.apply(r21, r22, [r20]);
              r21 = r22.catch;
              r20 = make36693(r17);
              r20 = Reflect.apply(r21, r22, [r20]);
            case 479:
              handler = 1370;
              r20 = r1[4];
              r21 = r20[14];
              if (!r21) { block = 502; continue; }
              r22 = r1[5];
              r21 = r20[5];
              r22[4] = r21;
            case 502:
              handler = 1370;
              r21 = r20[14];
              r1[7] = r18;
              r22 = r20[7];
              if (r22 === r9) { block = 533; continue; }
              r22 = H.globalValue("clearTimeout");
              r20 = r20[7];
              r20 = Reflect.apply(r22, r17, [r20]);
            case 533:
              handler = 1370;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 552:
              handler = 1370;
              r1[7] = r18;
              r20 = r19[7];
              if (r20 === r9) { block = 579; continue; }
              r20 = H.globalValue("clearTimeout");
              r19 = r19[7];
              r19 = Reflect.apply(r20, r17, [r19]);
            case 579:
              handler = 1370;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              return r19;
            case 594:
              handler = 1370;
              r1[7] = r18;
              r19 = r1[4];
              r20 = r19[7];
              if (r20 === r9) { block = 625; continue; }
              r20 = H.globalValue("clearTimeout");
              r19 = r19[7];
              r19 = Reflect.apply(r20, r17, [r19]);
            case 625:
              handler = 1370;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 644:
              handler = 1370;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 653:
              handler = 1370;
              r1[7] = r18;
              r19 = r1[4];
              r20 = r19[7];
              if (r20 === r9) { block = 684; continue; }
              r20 = H.globalValue("clearTimeout");
              r19 = r19[7];
              r19 = Reflect.apply(r20, r17, [r19]);
            case 684:
              handler = 1370;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              return r19;
            case 699:
              handler = 1370;
              r20 = r1[4];
              r19 = r1[6];
              r6 = r19;
              r1[7] = r18;
              r21 = r20[7];
              if (r21 === r9) { block = 737; continue; }
              r21 = H.globalValue("clearTimeout");
              r20 = r20[7];
              r20 = Reflect.apply(r21, r17, [r20]);
            case 737:
              handler = 1370;
              throw r19;
            case 739:
              handler = 1370;
              if (r3 === r5) { block = 1194; continue; }
              if (r3 === r4) { block = 1175; continue; }
              r19 = r1[4];
              r20 = r1[5];
              r20 = r20[5];
              r20 = Reflect.apply(r20, r17, []);
              r19[4] = r20;
              r19 = r19[4];
              if (!r19) { block = 1160; continue; }
              r19 = r1[4];
              r19 = r19[4];
              r19 = r19.decodeRegion;
              if (!(typeof r19 === "function")) { block = 1160; continue; }
              r19 = r1[4];
              r20 = r1[5];
              r20 = r20[6];
              r19 = r19[0];
              r19 = Reflect.apply(r20, r17, [r19]);
              if (!r19) { block = 1160; continue; }
              r19 = r1[4];
              r19 = r19[1];
              r19 = r19.width;
              if (!(r19 > r18)) { block = 878; continue; }
              r19 = r1[4];
              r19 = r19[1];
              r19 = r19.height;
              if (!(r19 > r18)) { block = 878; continue; }
              r19 = r1[4];
              r19 = r19[2];
              if (r19 > r18) { block = 893; continue; }
            case 878:
              handler = 1370;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              return r19;
            case 893:
              handler = 1370;
              r20 = r1[4];
              r19 = r1[5];
              r21 = r19[3];
              r21 = r21 + r5;
              r19[3] = r21;
              r21 = r19[2];
              r21 = r21.default;
              r21 = r21.fs;
              r21 = r21.dirs;
              r32 = r21.CacheDir;
              r22 = H.globalValue("Date");
              r21 = r22.now;
              r30 = Reflect.apply(r21, r22, []);
              r28 = r19[3];
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r33 = r11;
              r31 = r12;
              r29 = r13;
              r27 = r14;
              r19 = Reflect.apply(r19, r33, [r32, r31, r30, r29, r28, r27]);
              r20[5] = r19;
              r19 = H.globalValue("Symbol");
              r19 = Reflect.apply(r19, r17, [r10]);
              r20[6] = r19;
              r20[7] = r9;
              r22 = H.globalValue("Promise");
              r21 = void 0;
              r32 = make36692(r20);
              r33 = r21;
              r19 = Reflect.construct(r22, [r32]);
              r19 = H.isObject(r19) ? r19 : r21;
              r20[8] = r19;
              r22 = r1[4];
              r1[7] = r4;
              r21 = H.globalValue("Promise");
              r20 = r21.race;
              r25 = r22[4];
              r24 = r25.decodeRegion;
              r23 = r22[0];
              r19 = {rect: null, maxSide: null, destPath: null};
              r26 = r22[1];
              r19.rect = r26;
              r26 = r22[2];
              r19.maxSide = r26;
              r26 = r22[5];
              r19.destPath = r26;
              r23 = Reflect.apply(r24, r25, [r23, r19]);
              r19 = [];
              r19[0] = r23;
              r22 = r22[8];
              r19[1] = r22;
              r20 = Reflect.apply(r20, r21, [r19]);
              r1[8] = r8;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1160:
              handler = 1370;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              return r19;
            case 1175:
              handler = 1370;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1194:
              handler = 1370;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1203:
              handler = 1370;
              if (r3 === r5) { block = 1361; continue; }
              if (r3 === r4) { block = 1342; continue; }
              r1[5] = r16;
              r19 = H.scope(null);
              r1[4] = r19;
              r19[3] = r17;
              r20 = r1[0];
              r19[0] = r20;
              r20 = r1[1];
              r19[1] = r20;
              r20 = r1[2];
              r19[2] = r20;
              r20 = r1[3];
              if (!(r20 === r17)) { block = 1271; continue; }
              r20 = r16[8];
            case 1271:
              handler = 1370;
              r19[3] = r20;
              r19[4] = r17;
              r19[5] = r17;
              r19[6] = r17;
              r19[7] = r17;
              r19[8] = r17;
              r19[9] = r17;
              r19[10] = r17;
              r19[11] = r17;
              r19[12] = r17;
              r19[13] = r17;
              r19[14] = r17;
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r19 = {value: void 0, done: false};
              return r19;
            case 1342:
              handler = 1370;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1361:
              handler = 1370;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1370:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[6] = r19;
              r19 = r1[7];
              if (r18 === r19) { block = 1409; continue; }
              if (r5 === r19) { block = 1400; continue; }
              r1[8] = r7;
              block = 82; continue;
            case 1400:
              handler = -1;
              r1[8] = r4;
              block = 82; continue;
            case 1409:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1418:
              handler = -1;
              if (r3 === r5) { block = 1450; continue; }
              if (r3 === r4) { block = 1438; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1438:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1450:
              handler = -1;
              throw r0;
            case 1452:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r32 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r32);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36692
  function make36692(env) {
    return H.capture(function fn36692(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_setTimeout = H.globalValue("setTimeout");
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value = env[3];
      const value2 = Reflect.apply(get_max, global_Math, [1, value]);
      const value3 = make38305(scope);
      const value4 = global_setTimeout(value3, value2);
      env[7] = value4;
      return void 0;
    }, env);
  }

  // F36693
  function make36693(env) {
    return H.capture(function fn36693() {
      return void 0;
    }, env);
  }

  // F38305
  function make38305(env) {
    return H.capture(function fn38305() {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[6];
      return value(value2);
    }, env);
  }

  return make1556(void 0);
};
