// Metro 1916 · installDevPackage
module.exports = function(H) {
  // F1917
  function make1917(env) {
    return H.capture(function module1916(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make13548(scope);
      scope[4] = make13550(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make13551(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "DEV_MAX_FILES", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make13552(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "base64ToBytes", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make13553(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "devRootOf", value4]);
      exports.installDevPackage = make13549(scope);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make13554(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "parseDevFiles", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make13555(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "parseDevPackages", value6]);
      exports.requestDevPackages = make13547(scope);
      const value7 = dependencies[1];
      const imported = metroRequire(value7);
      const get_default = imported.default;
      const value8 = dependencies[2];
      const imported2 = metroRequire(value8);
      const value9 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value9;
      return void 0;
    }, env);
  }

  // F13547 · requestDevPackages
  function make13547(env) {
    return H.capture(function requestDevPackages(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[3];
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

  // F13548 · _requestDevPackages
  function make13548(env) {
    return H.capture(function _requestDevPackages() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24421(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[3] = r2;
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

  // F13549 · installDevPackage
  function make13549(env) {
    return H.capture(function installDevPackage(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[4];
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

  // F13550 · _installDevPackage
  function make13550(env) {
    return H.capture(function _installDevPackage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24422(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[4] = r2;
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

  // F13551 · get
  function make13551(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.DEV_MAX_FILES;
    }, env);
  }

  // F13552 · get
  function make13552(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.base64ToBytes;
    }, env);
  }

  // F13553 · get
  function make13553(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.devRootOf;
    }, env);
  }

  // F13554 · get
  function make13554(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.parseDevFiles;
    }, env);
  }

  // F13555 · get
  function make13555(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.parseDevPackages;
    }, env);
  }

  // F24421
  function make24421(env) {
    return H.capture(function fn24421(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32725(scope));
    }, env);
  }

  // F24422
  function make24422(env) {
    return H.capture(function fn24422(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[14] = 0;
      scope[15] = 0;
      scope[13] = 0;
      return H.generator(make32726(scope));
    }, env);
  }

  // F32725 · ?anon_0_
  function make32725(env) {
    return H.capture(function fn32725(arg1) {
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
              if (r0 === r4) { block = 361; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 324; continue; }
              handler = 313;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 210; continue; }
              r5 = 1;
              if (r3 === r5) { block = 201; continue; }
              if (r3 === r4) { block = 182; continue; }
              r5 = r1[1];
              r8 = r1[2];
              r5[0] = r0;
              r7 = {root: null, packages: null};
              r10 = r8[0];
              r8 = r8[1];
              r11 = r8[0];
              r9 = void 0;
              r11 = Reflect.apply(r10, r9, [r11]);
              r12 = r11.devRootOf;
              r11 = r5[0];
              r11 = Reflect.apply(r12, r9, [r11]);
              r7.root = r11;
              r8 = r8[0];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.parseDevPackages;
              r5 = r5[0];
              r5 = r5.packages;
              r5 = Reflect.apply(r8, r9, [r5]);
              r7.packages = r5;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 182:
              handler = 313;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 201:
              handler = 313;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 210:
              handler = 313;
              r5 = 1;
              if (r3 === r5) { block = 304; continue; }
              if (r3 === r4) { block = 285; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r7 = void 0;
              r9[0] = r7;
              r7 = r8.extensionDevPackages;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 285:
              handler = 313;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 304:
              handler = 313;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 313:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 324:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 359; continue; }
              if (r3 === r4) { block = 347; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 347:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 359:
              handler = -1;
              throw r0;
            case 361:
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

  // F32726 · ?anon_0_
  function make32726(env) {
    return H.capture(function fn32726(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[15];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1758; continue; }
              r0 = arg2;
              r3 = arg1;
              r24 = r2;
              r7 = 3;
              r5 = 1;
              r23 = 0;
              r22 = null;
              r21 = "downloading";
              r20 = void 0;
              r19 = env.p;
              r18 = globalThis;
              r17 = "dev-archive-empty ";
              r16 = 4;
              r15 = "extension-install-cancelled";
              r14 = "";
              r13 = "manifest.json";
              r12 = "/";
              r11 = "verifying";
              r10 = 200;
              r9 = ": ";
              r8 = "dev-archive-unzip-failed ";
              if (r24 === r7) { block = 1724; continue; }
            case 109:
              handler = 1676;
              r2 = r4;
              r1[15] = r4;
              r24 = r1[14];
              if (r23 === r24) { block = 1468; continue; }
              if (r5 === r24) { block = 337; continue; }
              if (r4 === r24) { block = 204; continue; }
              if (r7 === r24) { block = 184; continue; }
              if (r3 === r5) { block = 175; continue; }
              r25 = r0;
              if (!(r3 === r4)) { block = 1123; continue; }
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 175:
              handler = 1676;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 184:
              handler = 1676;
              r24 = r1[12];
              r6 = r24;
              r1[13] = r23;
              r26 = r1[6];
              H.close(r26, true);
              throw r24;
            case 204:
              handler = 1676;
              r24 = r1[10];
              r26 = r1[12];
              r6 = r26;
              r1[13] = r23;
              r24[17] = r26;
              r27 = H.globalValue("Error");
              r26 = r24[0];
              r28 = r26.slug;
              r26 = H.globalValue("String");
              r29 = r24[17];
              r30 = r29 == r22;
              r24 = void 0;
              if (r30) { block = 262; continue; }
              r24 = r29.message;
            case 262:
              handler = 1676;
              r1[5] = r24;
              if (!(r24 == r22)) { block = 282; continue; }
              r24 = r1[10];
              r24 = r24[17];
              r1[5] = r24;
            case 282:
              handler = 1676;
              r24 = r1[5];
              r26 = Reflect.apply(r26, r20, [r24]);
              r24 = r26.slice;
              r26 = Reflect.apply(r24, r26, [r23, r10]);
              r24 = H.globalValue("HermesInternal");
              r24 = r24.concat;
              r36 = Reflect.apply(r24, r8, [r28, r9, r26]);
              r26 = void 0;
              r37 = r26;
              r24 = Reflect.construct(r27, [r36]);
              r24 = H.isObject(r24) ? r24 : r26;
              throw r24;
            case 337:
              handler = 1676;
              if (r3 === r5) { block = 1459; continue; }
              if (r3 === r4) { block = 1440; continue; }
              r24 = r1[10];
              r24[4] = r0;
              r24 = r24[4];
              r24 = r24.content;
              r26 = r14;
              if (!(typeof r24 === "string")) { block = 392; continue; }
              r24 = r1[10];
              r24 = r24[4];
              r26 = r24.content;
            case 392:
              handler = 1676;
              r24 = r1[10];
              r24[5] = r26;
              r26 = r24[5];
              if (r26 === r14) { block = 1392; continue; }
              r27 = r24[2];
              if (r27 == r22) { block = 465; continue; }
              r26 = r1[10];
              r28 = r1[11];
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[3];
              r28 = Reflect.apply(r29, r20, [r28]);
              r28 = r28.base64BytesOf;
              r26 = r26[5];
              r26 = Reflect.apply(r28, r20, [r26]);
              r26 = Reflect.apply(r27, r20, [r11, r26]);
            case 465:
              handler = 1676;
              r27 = r1[10];
              r26 = r1[11];
              r1[13] = r5;
              r29 = r26[0];
              r28 = r26[1];
              r28 = r28[4];
              r28 = Reflect.apply(r29, r20, [r28]);
              r28 = r28.unzipSync;
              r29 = r26[0];
              r26 = r26[1];
              r26 = r26[0];
              r26 = Reflect.apply(r29, r20, [r26]);
              r29 = r26.base64ToBytes;
              r26 = r27[5];
              r26 = Reflect.apply(r29, r20, [r26]);
              r26 = Reflect.apply(r28, r20, [r26]);
              r27[6] = r26;
              r1[13] = r23;
              r26 = r1[10];
              r27 = H.globalValue("Map");
              r28 = void 0;
              r37 = r28;
              r27 = Reflect.construct(r27, []);
              r27 = H.isObject(r27) ? r27 : r28;
              r26[7] = r27;
              r28 = H.globalValue("Object");
              r27 = r28.entries;
              r26 = r26[6];
              r26 = Reflect.apply(r27, r28, [r26]);
              r1[7] = r26;
              r27 = r26;
              r26 = H.begin(r27);
              r1[7] = r27;
              r1[6] = r26;
            case 612:
              handler = 1676;
              r27 = r1[7];
              r26 = r1[6];
              step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
              r1[6] = r26;
              if (r26 === r20) { block = 864; continue; }
              r1[13] = r4;
              r1[8] = r27;
              r26 = r27;
              r28 = H.begin(r26);
              r1[8] = r26;
              r1[9] = r20;
              r27 = r28;
              step = H.next(r27); if (step) { r26 = step.value; } else { r27 = r26 = void 0; };
              r30 = r27;
              r27 = r30 === r20;
              if (r27) { block = 678; continue; }
              r1[9] = r26;
            case 678:
              handler = 1676;
              r28 = r1[10];
              r26 = r1[9];
              r28[8] = r26;
              r1[9] = r20;
              r26 = r30;
              if (r27) { block = 734; continue; }
              r29 = r1[8];
              r28 = r30;
              step = H.next(r28); if (step) { r30 = step.value; } else { r28 = r30 = void 0; };
              r29 = r28 === r20;
              r27 = r29;
              r26 = r28;
              if (r29) { block = 734; continue; }
              r1[9] = r30;
              r27 = r29;
              r26 = r28;
            case 734:
              handler = 1676;
              r29 = r1[10];
              r28 = r1[9];
              r29[9] = r28;
              if (r27) { block = 752; continue; }
              H.close(r26, false);
            case 752:
              handler = 1676;
              r26 = r1[10];
              r29 = r26[8];
              r28 = r29.replace;
              r27 = new RegExp("^\\.?\\/+", "");
              r27 = Reflect.apply(r28, r29, [r27, r14]);
              r26[10] = r27;
              r26 = r26[10];
              if (r26 === r14) { block = 855; continue; }
              r26 = r1[10];
              r27 = r26[10];
              r26 = r27.endsWith;
              r26 = Reflect.apply(r26, r27, [r12]);
              if (r26) { block = 855; continue; }
              r26 = r1[10];
              r29 = r26[7];
              r28 = r29.set;
              r27 = r26[10];
              r26 = r26[9];
              r26 = Reflect.apply(r28, r29, [r27, r26]);
              r1[13] = r23;
              block = 612; continue;
            case 855:
              handler = 1676;
              r1[13] = r23;
              block = 612; continue;
            case 864:
              handler = 1676;
              r26 = r1[10];
              r26 = r26[7];
              r26 = r26.size;
              if (r26 === r23) { block = 1340; continue; }
              r26 = r1[10];
              r28 = r26[7];
              r27 = r28.get;
              r27 = Reflect.apply(r27, r28, [r13]);
              r26[11] = r27;
              r27 = {};
              r26[12] = r27;
              r26 = r26[11];
              if (!r26) { block = 998; continue; }
              r27 = r1[10];
              r28 = H.globalValue("decodeURIComponent");
              r31 = H.globalValue("Array");
              r30 = r31.from;
              r29 = r27[11];
              r26 = make37006(r20);
              r29 = Reflect.apply(r30, r31, [r29, r26]);
              r26 = r29.join;
              r26 = Reflect.apply(r26, r29, [r14]);
              r26 = Reflect.apply(r28, r20, [r26]);
              r27[13] = r26;
              r29 = H.globalValue("JSON");
              r28 = r29.parse;
              r26 = r27[13];
              r26 = Reflect.apply(r28, r29, [r26]);
              r27[12] = r26;
            case 998:
              handler = 1676;
              r26 = r1[10];
              r28 = r1[11];
              r29 = r28[0];
              r27 = r28[1];
              r27 = r27[5];
              r27 = Reflect.apply(r29, r20, [r27]);
              r29 = r27.declaredCapabilities;
              r27 = r26[12];
              r27 = r27.capabilities;
              r27 = Reflect.apply(r29, r20, [r27]);
              r26[14] = r27;
              r27 = {};
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[6];
              r28 = Reflect.apply(r29, r20, [r28]);
              r29 = r28.parseExtensionMetadata;
              r28 = r26[12];
              r35 = Reflect.apply(r29, r20, [r28]);
              r36 = r27;
              r28 = H.spread(r36, r35);
              r28 = r26[0];
              r28 = r28.sourcePackage;
              H.own(r27, "sourcePackage", r28);
              r26[15] = r27;
              r26 = r26[3];
              if (r26) { block = 1291; continue; }
              r25 = [];
            case 1123:
              handler = 1676;
              r31 = r1[10];
              r31[16] = r25;
              r25 = r31[16];
              if (r25 === r22) { block = 1265; continue; }
              r25 = r1[11];
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[3];
              r25 = Reflect.apply(r26, r20, [r25]);
              r30 = r25.installLocalExtension;
              r29 = {};
              r35 = r31[0];
              r36 = r29;
              r25 = H.spread(r36, r35);
              r35 = r31[15];
              r36 = r29;
              r25 = H.spread(r36, r35);
              r25 = r31[0];
              r35 = r25.files;
              r25 = make37007(r31);
              r34 = Reflect.apply(r25, r20, []);
              r33 = r31[1];
              r25 = {origin: "dev", approved: null};
              r31 = r31[16];
              r25.approved = r31;
              r37 = void 0;
              r36 = r29;
              r32 = r25;
              r26 = Reflect.apply(r30, r37, [r36, r35, r34, r33, r32]);
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r26;
              return r25;
            case 1265:
              handler = 1676;
              r25 = H.globalValue("Error");
              r26 = void 0;
              r37 = r26;
              r36 = r15;
              r25 = Reflect.construct(r25, [r36]);
              r25 = H.isObject(r25) ? r25 : r26;
              throw r25;
            case 1291:
              handler = 1676;
              r25 = r1[10];
              r27 = r25[3];
              r26 = r25[14];
              r25 = r25[15];
              r26 = Reflect.apply(r27, r20, [r26, r25]);
              r1[14] = r16;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1340:
              handler = 1676;
              r25 = r1[10];
              r27 = H.globalValue("Error");
              r25 = r25[0];
              r26 = r25.slug;
              r25 = H.globalValue("HermesInternal");
              r25 = r25.concat;
              r36 = Reflect.apply(r25, r17, [r26]);
              r26 = void 0;
              r37 = r26;
              r25 = Reflect.construct(r27, [r36]);
              r25 = H.isObject(r25) ? r25 : r26;
              throw r25;
            case 1392:
              handler = 1676;
              r26 = H.globalValue("Error");
              r24 = r24[0];
              r25 = r24.slug;
              r24 = H.globalValue("HermesInternal");
              r24 = r24.concat;
              r36 = Reflect.apply(r24, r17, [r25]);
              r25 = void 0;
              r37 = r25;
              r24 = Reflect.construct(r26, [r36]);
              r24 = H.isObject(r24) ? r24 : r25;
              throw r24;
            case 1440:
              handler = 1676;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 1459:
              handler = 1676;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1468:
              handler = 1676;
              if (r3 === r5) { block = 1667; continue; }
              if (r3 === r4) { block = 1648; continue; }
              r1[11] = r19;
              r25 = H.scope(r19);
              r1[10] = r25;
              r26 = r1[0];
              r27 = r1[1];
              r25[0] = r27;
              r24 = r1[2];
              r25[1] = r24;
              r24 = r1[3];
              r25[2] = r24;
              r28 = r1[4];
              r25[3] = r28;
              r25[4] = r20;
              r25[5] = r20;
              r25[6] = r20;
              r25[7] = r20;
              r25[8] = r20;
              r25[9] = r20;
              r25[10] = r20;
              r25[11] = r20;
              r25[12] = r20;
              r25[13] = r20;
              r25[14] = r20;
              r25[15] = r20;
              r25[16] = r20;
              if (r24 == r22) { block = 1595; continue; }
              r24 = Reflect.apply(r24, r20, [r21, r22]);
            case 1595:
              handler = 1676;
              r25 = r26.extensionDevArchive;
              r24 = {slug: null};
              r27 = r27.slug;
              r24.slug = r27;
              r25 = Reflect.apply(r25, r26, [r24]);
              r1[14] = r5;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 1648:
              handler = 1676;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 1667:
              handler = 1676;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1676:
              handler = -1;
              r24 = caught;
              r6 = r24;
              r1[12] = r24;
              r24 = r1[13];
              if (r23 === r24) { block = 1715; continue; }
              if (r5 === r24) { block = 1706; continue; }
              r1[14] = r7;
              block = 109; continue;
            case 1706:
              handler = -1;
              r1[14] = r4;
              block = 109; continue;
            case 1715:
              handler = -1;
              r2 = r7;
              r1[15] = r7;
              throw r6;
            case 1724:
              handler = -1;
              if (r3 === r5) { block = 1756; continue; }
              if (r3 === r4) { block = 1744; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1744:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1756:
              handler = -1;
              throw r0;
            case 1758:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[15] = r0;
              r36 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r36);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37006
  function make37006(env) {
    return H.capture(function fn37006(arg1) {
      const get_toString = arg1.toString;
      const value = Reflect.apply(get_toString, arg1, [16]);
      const get_padStart = value.padStart;
      const value2 = Reflect.apply(get_padStart, value, [2, "0"]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "%", [value2]);
    }, env);
  }

  // F37007
  function make37007(env) {
    return H.capture(function fn37007() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38436(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38437(scope);
    }, env);
  }

  // F38436
  function make38436(env) {
    return H.capture(function fn38436(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make38974(scope));
    }, env);
  }

  // F38437
  function make38437(env) {
    return H.capture(function fn38437(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F38974 · ?anon_0_
  function make38974(env) {
    return H.capture(function fn38974(arg1) {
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
              if (r0 === r4) { block = 247; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 210; continue; }
              handler = 199;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 190; continue; }
              if (r3 === r4) { block = 171; continue; }
              r12 = r1[0];
              r5 = env.p;
              r8 = r5.p;
              r7 = r8[7];
              r5 = r7.get;
              r7 = Reflect.apply(r5, r7, [r12]);
              if (r7) { block = 152; continue; }
              r5 = globalThis;
              r9 = H.globalValue("Error");
              r8 = r8[0];
              r11 = r8.slug;
              r5 = H.globalValue("HermesInternal");
              r10 = r5.concat;
              r8 = ": ";
              r5 = "dev-archive-missing-entry ";
              r15 = Reflect.apply(r10, r5, [r11, r8, r12]);
              r8 = void 0;
              r16 = r8;
              r5 = Reflect.construct(r9, [r15]);
              r5 = H.isObject(r5) ? r5 : r8;
              throw r5;
            case 152:
              handler = 199;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 171:
              handler = 199;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 190:
              handler = 199;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 199:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 210:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 245; continue; }
              if (r3 === r4) { block = 233; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 233:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 245:
              handler = -1;
              throw r0;
            case 247:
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

  return make1917(void 0);
};
