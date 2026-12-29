// Metro 1904 · parsePluginCatalog
module.exports = function(H) {
  // F1905
  function make1905(env) {
    return H.capture(function module1904(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_parsePluginCatalog = make13447(scope);
      scope[4] = fn_parsePluginCatalog;
      scope[5] = make13449(scope);
      scope[6] = make13450(scope);
      scope[7] = make13451(scope);
      scope[8] = make13453(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.installPluginPackage = make13452(scope);
      exports.parsePluginCatalog = fn_parsePluginCatalog;
      exports.requestPluginCatalog = make13448(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = make13454(void 0);
      return void 0;
    }, env);
  }

  // F13447 · parsePluginCatalog
  function make13447(env) {
    return H.capture(function parsePluginCatalog(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r14 = env;
              r1 = arg1;
              r6 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r5 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r1]);
              r0 = [];
              if (r2) { block = 49; continue; }
              return r0;
            case 49:
              handler = -1;
              r2 = H.globalValue("Set");
              r3 = void 0;
              r25 = r3;
              r2 = Reflect.construct(r2, []);
              r4 = H.isObject(r2) ? r2 : r3;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 0;
            case 78:
              handler = -1;
              r15 = r3;
              step = H.next(r2); if (step) { r15 = step.value; } else { r2 = r15 = void 0; };
              r16 = r2;
              if (r16 === r6) { block = 623; continue; }
              handler = 616;
              r13 = r15;
              if (!r15) { block = 611; continue; }
              r15 = r13;
              if (!(typeof r15 === "object")) { block = 611; continue; }
              r17 = H.globalValue("Array");
              r16 = r17.isArray;
              r15 = r13;
              r15 = Reflect.apply(r16, r17, [r15]);
              if (r15) { block = 611; continue; }
              r16 = r13;
              r12 = r16;
              r21 = r14[3];
              r15 = r16.slug;
              r15 = Reflect.apply(r21, r6, [r15]);
              r11 = r15;
              r17 = r16.name;
              r10 = Reflect.apply(r21, r6, [r17]);
              r17 = r16.versionName;
              r9 = Reflect.apply(r21, r6, [r17]);
              r16 = r16.apiVersion;
              r8 = Reflect.apply(r21, r6, [r16]);
              if (!r15) { block = 606; continue; }
              r15 = r10;
              if (!r15) { block = 606; continue; }
              r15 = r9;
              if (!r15) { block = 606; continue; }
              r15 = r8;
              if (!r15) { block = 606; continue; }
              r16 = r4.has;
              r15 = r11;
              r15 = Reflect.apply(r16, r4, [r15]);
              if (r15) { block = 606; continue; }
              r18 = r14[0];
              r17 = r14[1];
              r15 = r17[2];
              r15 = Reflect.apply(r18, r6, [r15]);
              r16 = r15.parseExtensionFiles;
              r15 = {assets: null};
              r19 = r12;
              r19 = r19.files;
              r15.assets = r19;
              r15 = Reflect.apply(r16, r6, [r15]);
              r7 = r15;
              r15 = r15.length;
              if (r15 === r1) { block = 601; continue; }
              r15 = r4.add;
              r20 = r11;
              r15 = Reflect.apply(r15, r4, [r20]);
              r16 = r0.push;
              r15 = {};
              r19 = r17[3];
              r19 = Reflect.apply(r18, r6, [r19]);
              r22 = r19.parseExtensionMetadata;
              r19 = r12;
              r23 = Reflect.apply(r22, r6, [r19]);
              r24 = r15;
              r22 = H.spread(r24, r23);
              H.own(r15, "slug", r20);
              r20 = r10;
              H.own(r15, "name", r20);
              r20 = r19.description;
              r20 = Reflect.apply(r21, r6, [r20]);
              H.own(r15, "description", r20);
              r20 = r19.author;
              r20 = Reflect.apply(r21, r6, [r20]);
              H.own(r15, "author", r20);
              r20 = r9;
              H.own(r15, "versionName", r20);
              r20 = r8;
              H.own(r15, "apiVersion", r20);
              r20 = r19.releaseNotes;
              r20 = Reflect.apply(r21, r6, [r20]);
              H.own(r15, "releaseNotes", r20);
              r20 = r17[4];
              r20 = Reflect.apply(r18, r6, [r20]);
              r21 = r20.declaredCapabilities;
              r20 = r19.capabilities;
              r20 = Reflect.apply(r21, r6, [r20]);
              H.own(r15, "capabilities", r20);
              r20 = r17[5];
              r20 = Reflect.apply(r18, r6, [r20]);
              r21 = r20.parseDevServer;
              r20 = r19.devServer;
              r20 = Reflect.apply(r21, r6, [r20]);
              H.own(r15, "devServer", r20);
              r17 = r17[6];
              r17 = Reflect.apply(r18, r6, [r17]);
              r18 = r17.hostDataOfManifest;
              r17 = {hostData: null};
              r19 = r19.hostData;
              r17.hostData = r19;
              r17 = Reflect.apply(r18, r6, [r17]);
              H.own(r15, "hostData", r17);
              r17 = r7;
              r19 = r17.reduce;
              r18 = make24393(r6);
              r18 = Reflect.apply(r19, r17, [r18, r1]);
              H.own(r15, "size", r18);
              r18 = r17.length;
              H.own(r15, "fileCount", r18);
              H.own(r15, "files", r17);
              r15 = Reflect.apply(r16, r0, [r15]);
              block = 78; continue;
            case 601:
              handler = 616;
              block = 78; continue;
            case 606:
              handler = 616;
              block = 78; continue;
            case 611:
              handler = 616;
              block = 78; continue;
            case 616:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 623:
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

  // F13448 · requestPluginCatalog
  function make13448(env) {
    return H.capture(function requestPluginCatalog(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F13449 · _requestPluginCatalog
  function make13449(env) {
    return H.capture(function _requestPluginCatalog() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24394(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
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

  // F13450 · fetchArchiveFiles
  function make13450(env) {
    return H.capture(function fetchArchiveFiles(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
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

  // F13451 · _fetchArchiveFiles
  function make13451(env) {
    return H.capture(function _fetchArchiveFiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24395(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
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

  // F13452 · installPluginPackage
  function make13452(env) {
    return H.capture(function installPluginPackage(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F13453 · _installPluginPackage
  function make13453(env) {
    return H.capture(function _installPluginPackage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24396(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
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

  // F13454 · text
  function make13454(env) {
    return H.capture(function text(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arg1;
      r1 = null;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r2 = Reflect.apply(r2, r3, []);
        r1 = null;
        if (r2) {
          r2 = r3.trim;
          r1 = Reflect.apply(r2, r3, []);
        }
      }
      return r1;
    }, env);
  }

  // F24393
  function make24393(env) {
    return H.capture(function fn24393(arg1, arg2) {
      const get_size = arg2.size;
      return arg1 + get_size;
    }, env);
  }

  // F24394
  function make24394(env) {
    return H.capture(function fn24394(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32706(scope));
    }, env);
  }

  // F24395
  function make24395(env) {
    return H.capture(function fn24395(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[13] = 0;
      scope[14] = 0;
      scope[12] = 0;
      return H.generator(make32707(scope));
    }, env);
  }

  // F24396
  function make24396(env) {
    return H.capture(function fn24396(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[7] = 0;
      scope[8] = 0;
      return H.generator(make32708(scope));
    }, env);
  }

  // F32706 · ?anon_0_
  function make32706(env) {
    return H.capture(function fn32706(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 309; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 272; continue; }
              handler = 261;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 158; continue; }
              r5 = 1;
              if (r3 === r5) { block = 149; continue; }
              if (r3 === r4) { block = 130; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r5[0] = r0;
              r8 = r7[4];
              r9 = r5[0];
              r5 = null;
              r10 = r9 == r5;
              r7 = void 0;
              r5 = void 0;
              if (r10) { block = 106; continue; }
              r5 = r9.packages;
            case 106:
              handler = 261;
              r7 = Reflect.apply(r8, r7, [r5]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 130:
              handler = 261;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 149:
              handler = 261;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 158:
              handler = 261;
              r5 = 1;
              if (r3 === r5) { block = 252; continue; }
              if (r3 === r4) { block = 233; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r7 = void 0;
              r9[0] = r7;
              r7 = r8.extensionCatalog;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 233:
              handler = 261;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 252:
              handler = 261;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 261:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 272:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 307; continue; }
              if (r3 === r4) { block = 295; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 295:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 307:
              handler = -1;
              throw r0;
            case 309:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F32707 · ?anon_0_
  function make32707(env) {
    return H.capture(function fn32707(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[14];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1373; continue; }
              r0 = arg2;
              r3 = arg1;
              r23 = r2;
              r7 = 3;
              r5 = 1;
              r22 = 4;
              r21 = 0;
              r20 = null;
              r19 = "downloading";
              r18 = void 0;
              r17 = env.p;
              r16 = 200;
              r15 = globalThis;
              r14 = ": ";
              r13 = "archive-fetch-failed ";
              r12 = "archive-empty ";
              r11 = "/";
              r10 = "";
              r9 = "verifying";
              r8 = "archive-unzip-failed ";
              if (r23 === r7) { block = 1339; continue; }
            case 103:
              handler = 1278;
              r2 = r4;
              r1[14] = r4;
              r23 = r1[13];
              if (r21 === r23) { block = 1112; continue; }
              if (r5 === r23) { block = 984; continue; }
              if (r4 === r23) { block = 287; continue; }
              if (r7 === r23) { block = 159; continue; }
              r23 = r1[11];
              r6 = r23;
              r1[12] = r21;
              r24 = r1[5];
              H.close(r24, true);
              throw r23;
            case 159:
              handler = 1278;
              r23 = r1[9];
              r24 = r1[11];
              r6 = r24;
              r1[12] = r21;
              r23[10] = r24;
              r25 = H.globalValue("Error");
              r26 = r23[0];
              r24 = H.globalValue("String");
              r27 = r23[10];
              r28 = r27 == r20;
              r23 = void 0;
              if (r28) { block = 212; continue; }
              r23 = r27.message;
            case 212:
              handler = 1278;
              r1[4] = r23;
              if (!(r23 == r20)) { block = 232; continue; }
              r23 = r1[9];
              r23 = r23[10];
              r1[4] = r23;
            case 232:
              handler = 1278;
              r23 = r1[4];
              r24 = Reflect.apply(r24, r18, [r23]);
              r23 = r24.slice;
              r24 = Reflect.apply(r23, r24, [r21, r16]);
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r31 = Reflect.apply(r23, r8, [r26, r14, r24]);
              r24 = void 0;
              r32 = r24;
              r23 = Reflect.construct(r25, [r31]);
              r23 = H.isObject(r23) ? r23 : r24;
              throw r23;
            case 287:
              handler = 1278;
              if (r3 === r5) { block = 975; continue; }
              if (r3 === r4) { block = 952; continue; }
              r23 = r1[9];
              r23[2] = r0;
              r1[12] = r21;
              r23 = r23[2];
              r23 = r23.content;
              r24 = r10;
              if (!(typeof r23 === "string")) { block = 346; continue; }
              r23 = r1[9];
              r23 = r23[2];
              r24 = r23.content;
            case 346:
              handler = 1278;
              r23 = r1[9];
              r23[3] = r24;
              r24 = r23[3];
              if (r24 === r10) { block = 909; continue; }
              r25 = r23[1];
              if (r25 == r20) { block = 419; continue; }
              r24 = r1[9];
              r26 = r1[10];
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[7];
              r26 = Reflect.apply(r27, r18, [r26]);
              r26 = r26.base64BytesOf;
              r24 = r24[3];
              r24 = Reflect.apply(r26, r18, [r24]);
              r24 = Reflect.apply(r25, r18, [r9, r24]);
            case 419:
              handler = 1278;
              r25 = r1[9];
              r24 = r1[10];
              r1[12] = r4;
              r27 = r24[0];
              r26 = r24[1];
              r26 = r26[8];
              r26 = Reflect.apply(r27, r18, [r26]);
              r26 = r26.unzipSync;
              r27 = r24[0];
              r24 = r24[1];
              r24 = r24[5];
              r24 = Reflect.apply(r27, r18, [r24]);
              r27 = r24.base64ToBytes;
              r24 = r25[3];
              r24 = Reflect.apply(r27, r18, [r24]);
              r24 = Reflect.apply(r26, r18, [r24]);
              r25[4] = r24;
              r1[12] = r21;
              r24 = r1[9];
              r25 = H.globalValue("Map");
              r26 = void 0;
              r32 = r26;
              r25 = Reflect.construct(r25, []);
              r25 = H.isObject(r25) ? r25 : r26;
              r24[5] = r25;
              r26 = H.globalValue("Object");
              r25 = r26.entries;
              r24 = r24[4];
              r24 = Reflect.apply(r25, r26, [r24]);
              r1[6] = r24;
              r25 = r24;
              r24 = H.begin(r25);
              r1[6] = r25;
              r1[5] = r24;
            case 566:
              handler = 1278;
              r25 = r1[6];
              r24 = r1[5];
              step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
              r1[5] = r24;
              if (r24 === r18) { block = 818; continue; }
              r1[12] = r7;
              r1[7] = r25;
              r24 = r25;
              r26 = H.begin(r24);
              r1[7] = r24;
              r1[8] = r18;
              r25 = r26;
              step = H.next(r25); if (step) { r24 = step.value; } else { r25 = r24 = void 0; };
              r28 = r25;
              r25 = r28 === r18;
              if (r25) { block = 632; continue; }
              r1[8] = r24;
            case 632:
              handler = 1278;
              r26 = r1[9];
              r24 = r1[8];
              r26[6] = r24;
              r1[8] = r18;
              r24 = r28;
              if (r25) { block = 688; continue; }
              r27 = r1[7];
              r26 = r28;
              step = H.next(r26); if (step) { r28 = step.value; } else { r26 = r28 = void 0; };
              r27 = r26 === r18;
              r25 = r27;
              r24 = r26;
              if (r27) { block = 688; continue; }
              r1[8] = r28;
              r25 = r27;
              r24 = r26;
            case 688:
              handler = 1278;
              r27 = r1[9];
              r26 = r1[8];
              r27[7] = r26;
              if (r25) { block = 706; continue; }
              H.close(r24, false);
            case 706:
              handler = 1278;
              r24 = r1[9];
              r27 = r24[6];
              r26 = r27.replace;
              r25 = new RegExp("^\\.?\\/+", "");
              r25 = Reflect.apply(r26, r27, [r25, r10]);
              r24[8] = r25;
              r24 = r24[8];
              if (r24 === r10) { block = 809; continue; }
              r24 = r1[9];
              r25 = r24[8];
              r24 = r25.endsWith;
              r24 = Reflect.apply(r24, r25, [r11]);
              if (r24) { block = 809; continue; }
              r24 = r1[9];
              r27 = r24[5];
              r26 = r27.set;
              r25 = r24[8];
              r24 = r24[7];
              r24 = Reflect.apply(r26, r27, [r25, r24]);
              r1[12] = r21;
              block = 566; continue;
            case 809:
              handler = 1278;
              r1[12] = r21;
              block = 566; continue;
            case 818:
              handler = 1278;
              r24 = r1[9];
              r24 = r24[5];
              r24 = r24.size;
              if (r24 === r21) { block = 862; continue; }
              r24 = r1[9];
              r25 = r24[5];
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r25;
              return r24;
            case 862:
              handler = 1278;
              r24 = r1[9];
              r26 = H.globalValue("Error");
              r25 = r24[0];
              r24 = H.globalValue("HermesInternal");
              r24 = r24.concat;
              r31 = Reflect.apply(r24, r12, [r25]);
              r25 = void 0;
              r32 = r25;
              r24 = Reflect.construct(r26, [r31]);
              r24 = H.isObject(r24) ? r24 : r25;
              throw r24;
            case 909:
              handler = 1278;
              r25 = H.globalValue("Error");
              r24 = r23[0];
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r31 = Reflect.apply(r23, r12, [r24]);
              r24 = void 0;
              r32 = r24;
              r23 = Reflect.construct(r25, [r31]);
              r23 = H.isObject(r23) ? r23 : r24;
              throw r23;
            case 952:
              handler = 1278;
              r1[12] = r21;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 975:
              handler = 1278;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 984:
              handler = 1278;
              r23 = r1[9];
              r24 = r1[11];
              r6 = r24;
              r1[12] = r21;
              r23[9] = r24;
              r25 = H.globalValue("Error");
              r26 = r23[0];
              r24 = H.globalValue("String");
              r27 = r23[9];
              r28 = r27 == r20;
              r23 = void 0;
              if (r28) { block = 1037; continue; }
              r23 = r27.message;
            case 1037:
              handler = 1278;
              r1[3] = r23;
              if (!(r23 == r20)) { block = 1057; continue; }
              r23 = r1[9];
              r23 = r23[9];
              r1[3] = r23;
            case 1057:
              handler = 1278;
              r23 = r1[3];
              r24 = Reflect.apply(r24, r18, [r23]);
              r23 = r24.slice;
              r24 = Reflect.apply(r23, r24, [r21, r16]);
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r31 = Reflect.apply(r23, r13, [r26, r14, r24]);
              r24 = void 0;
              r32 = r24;
              r23 = Reflect.construct(r25, [r31]);
              r23 = H.isObject(r23) ? r23 : r24;
              throw r23;
            case 1112:
              handler = 1278;
              if (r3 === r5) { block = 1269; continue; }
              if (r3 === r4) { block = 1250; continue; }
              r1[10] = r17;
              r24 = H.scope(null);
              r1[9] = r24;
              r25 = r1[0];
              r26 = r1[1];
              r24[0] = r26;
              r23 = r1[2];
              r24[1] = r23;
              r24[2] = r18;
              r24[3] = r18;
              r24[4] = r18;
              r24[5] = r18;
              r24[6] = r18;
              r24[7] = r18;
              r24[8] = r18;
              if (r23 == r20) { block = 1198; continue; }
              r23 = Reflect.apply(r23, r18, [r19, r20]);
            case 1198:
              handler = 1278;
              r1[12] = r5;
              r24 = r25.extensionCatalogArchive;
              r23 = {slug: null};
              r23.slug = r26;
              r24 = Reflect.apply(r24, r25, [r23]);
              r1[13] = r4;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1250:
              handler = 1278;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1269:
              handler = 1278;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1278:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[11] = r23;
              r23 = r1[12];
              if (r21 === r23) { block = 1330; continue; }
              if (r5 === r23) { block = 1321; continue; }
              if (r4 === r23) { block = 1312; continue; }
              r1[13] = r22;
              block = 103; continue;
            case 1312:
              handler = -1;
              r1[13] = r7;
              block = 103; continue;
            case 1321:
              handler = -1;
              r1[13] = r5;
              block = 103; continue;
            case 1330:
              handler = -1;
              r2 = r7;
              r1[14] = r7;
              throw r6;
            case 1339:
              handler = -1;
              if (r3 === r5) { block = 1371; continue; }
              if (r3 === r4) { block = 1359; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1359:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1371:
              handler = -1;
              throw r0;
            case 1373:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[14] = r0;
              r31 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r31);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32708 · ?anon_0_
  function make32708(env) {
    return H.capture(function fn32708(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 503; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 466; continue; }
              handler = 455;
              r2 = r4;
              r1[8] = r4;
              r7 = r1[7];
              r5 = 0;
              if (r5 === r7) { block = 314; continue; }
              r5 = 1;
              if (r3 === r5) { block = 305; continue; }
              if (r3 === r4) { block = 286; continue; }
              r13 = r1[5];
              r5 = r1[6];
              r13[3] = r0;
              r7 = r5[0];
              r5 = r5[1];
              r8 = r5[7];
              r12 = void 0;
              r8 = Reflect.apply(r7, r12, [r8]);
              r11 = r8.installLocalExtension;
              r10 = {slug: null, name: null, versionName: null, apiVersion: null};
              r8 = r13[0];
              r8 = r8.slug;
              r10.slug = r8;
              r8 = r13[0];
              r8 = r8.name;
              r10.name = r8;
              r8 = r13[0];
              r8 = r8.versionName;
              r10.versionName = r8;
              r8 = r13[0];
              r8 = r8.apiVersion;
              r10.apiVersion = r8;
              r5 = r5[3];
              r5 = Reflect.apply(r7, r12, [r5]);
              r7 = r5.parseExtensionMetadata;
              r5 = r13[0];
              r17 = Reflect.apply(r7, r12, [r5]);
              r18 = r10;
              r5 = H.spread(r18, r17);
              r5 = r13[0];
              r17 = r5.files;
              r5 = make36991(r13);
              r16 = Reflect.apply(r5, r12, []);
              r15 = r13[2];
              r5 = {origin: "plugin", approved: null};
              r13 = r13[1];
              r13 = r13.approved;
              r5.approved = r13;
              r19 = void 0;
              r18 = r10;
              r14 = r5;
              r7 = Reflect.apply(r11, r19, [r18, r17, r16, r15, r14]);
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 286:
              handler = 455;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 305:
              handler = 455;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 314:
              handler = 455;
              r5 = 1;
              if (r3 === r5) { block = 446; continue; }
              if (r3 === r4) { block = 427; continue; }
              r8 = env.p;
              r1[6] = r8;
              r12 = H.scope(r8);
              r1[5] = r12;
              r11 = r1[0];
              r7 = r1[1];
              r12[0] = r7;
              r9 = r1[2];
              r12[1] = r9;
              r9 = r1[3];
              r12[2] = r9;
              r10 = r1[4];
              r9 = void 0;
              r12[3] = r9;
              r8 = r8[6];
              r7 = r7.slug;
              r7 = Reflect.apply(r8, r9, [r11, r7, r10]);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 427:
              handler = 455;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 446:
              handler = 455;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 455:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[8] = r6;
              throw r5;
            case 466:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 501; continue; }
              if (r3 === r4) { block = 489; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 489:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 501:
              handler = -1;
              throw r0;
            case 503:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F36991
  function make36991(env) {
    return H.capture(function fn36991() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38431(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38432(scope);
    }, env);
  }

  // F38431
  function make38431(env) {
    return H.capture(function fn38431(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make38971(scope));
    }, env);
  }

  // F38432
  function make38432(env) {
    return H.capture(function fn38432(arg1) {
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

  // F38971 · ?anon_0_
  function make38971(env) {
    return H.capture(function fn38971(arg1) {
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
              r7 = r8[3];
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
              r5 = "archive-missing-entry ";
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

  return make1905(void 0);
};
