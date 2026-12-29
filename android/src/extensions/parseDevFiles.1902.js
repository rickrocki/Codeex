// Metro 1902 · parseDevFiles
module.exports = function(H) {
  // F1903
  function make1903(env) {
    return H.capture(function module1902(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_parseDevFiles = make13429(scope);
      scope[5] = fn_parseDevFiles;
      const fn_parseDevServer = make13432(void 0);
      scope[6] = fn_parseDevServer;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEV_MAX_FILES = void 0;
      exports.base64ToBytes = make13431(void 0);
      exports.devRootOf = make13430(void 0);
      exports.isPublicDevServer = make13433(void 0);
      exports.parseDevFiles = fn_parseDevFiles;
      exports.parseDevPackages = make13428(scope);
      exports.parseDevServer = fn_parseDevServer;
      scope[2] = make13434(void 0);
      const value2 = new RegExp("^[A-Za-z0-9._-]{1,64}$", "");
      scope[3] = value2;
      exports.DEV_MAX_FILES = 400;
      scope[4] = 400;
      return void 0;
    }, env);
  }

  // F13428 · parseDevPackages
  function make13428(env) {
    return H.capture(function parseDevPackages(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r1 = arg1;
              r8 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r2 = globalThis;
              r3 = H.globalValue("Array");
              r0 = r3.isArray;
              r3 = Reflect.apply(r0, r3, [r1]);
              r0 = [];
              if (r3) { block = 41; continue; }
              return r0;
            case 41:
              handler = -1;
              r2 = H.globalValue("Set");
              r3 = void 0;
              r22 = r3;
              r2 = Reflect.construct(r2, []);
              r7 = H.isObject(r2) ? r2 : r3;
              r6 = r1;
              r2 = H.begin(r6);
              r5 = 0;
              r4 = "1";
              r3 = "";
              r1 = "0.0.0";
            case 86:
              handler = -1;
              r13 = r6;
              step = H.next(r2); if (step) { r14 = step.value; } else { r2 = r14 = void 0; };
              r13 = r2;
              if (r13 === r8) { block = 621; continue; }
              handler = 614;
              r11 = r14;
              r13 = r12[2];
              r13 = Reflect.apply(r13, r8, [r14]);
              if (r13) { block = 120; continue; }
              block = 86; continue;
            case 120:
              handler = 614;
              r13 = r11;
              r13 = r13.slug;
              r15 = r3;
              if (!(typeof r13 === "string")) { block = 156; continue; }
              r13 = r11;
              r14 = r13.slug;
              r13 = r14.trim;
              r15 = Reflect.apply(r13, r14, []);
            case 156:
              handler = 614;
              r10 = r15;
              r14 = r12[3];
              r13 = r14.test;
              r13 = Reflect.apply(r13, r14, [r15]);
              if (!r13) { block = 609; continue; }
              r14 = r7.has;
              r13 = r10;
              r13 = Reflect.apply(r14, r7, [r13]);
              if (r13) { block = 609; continue; }
              r14 = r12[5];
              r13 = r11;
              r13 = r13.files;
              r13 = Reflect.apply(r14, r8, [r13]);
              r9 = r13;
              r13 = r13.length;
              if (r13 === r5) { block = 604; continue; }
              r13 = r7.add;
              r16 = r10;
              r13 = Reflect.apply(r13, r7, [r16]);
              r14 = r0.push;
              r13 = {};
              r18 = r12[0];
              r17 = r12[1];
              r15 = r17[0];
              r15 = Reflect.apply(r18, r8, [r15]);
              r19 = r15.parseExtensionMetadata;
              r15 = r11;
              r20 = Reflect.apply(r19, r8, [r15]);
              r21 = r13;
              r19 = H.spread(r21, r20);
              r17 = r17[1];
              r17 = Reflect.apply(r18, r8, [r17]);
              r18 = r17.declaredCapabilities;
              r17 = r15.capabilities;
              r17 = Reflect.apply(r18, r8, [r17]);
              H.own(r13, "capabilities", r17);
              H.own(r13, "slug", r16);
              r15 = r15.name;
              if (!(typeof r15 === "string")) { block = 361; continue; }
              r15 = r11;
              r16 = r15.name;
              r15 = r16.trim;
              r15 = Reflect.apply(r15, r16, []);
              if (!(r15 === r3)) { block = 366; continue; }
            case 361:
              handler = 614;
              r15 = r10;
              block = 383; continue;
            case 366:
              handler = 614;
              r16 = r11;
              r17 = r16.name;
              r16 = r17.trim;
              r15 = Reflect.apply(r16, r17, []);
            case 383:
              handler = 614;
              H.own(r13, "name", r15);
              r15 = r11;
              r16 = r15.versionName;
              r15 = r1;
              if (!(typeof r16 === "string")) { block = 452; continue; }
              r16 = r11;
              r17 = r16.versionName;
              r16 = r17.trim;
              r16 = Reflect.apply(r16, r17, []);
              r15 = r1;
              if (r16 === r3) { block = 452; continue; }
              r16 = r11;
              r17 = r16.versionName;
              r16 = r17.trim;
              r15 = Reflect.apply(r16, r17, []);
            case 452:
              handler = 614;
              H.own(r13, "versionName", r15);
              r15 = r11;
              r16 = r15.apiVersion;
              r15 = r4;
              if (!(typeof r16 === "string")) { block = 521; continue; }
              r16 = r11;
              r17 = r16.apiVersion;
              r16 = r17.trim;
              r16 = Reflect.apply(r16, r17, []);
              r15 = r4;
              if (r16 === r3) { block = 521; continue; }
              r16 = r11;
              r17 = r16.apiVersion;
              r16 = r17.trim;
              r15 = Reflect.apply(r16, r17, []);
            case 521:
              handler = 614;
              H.own(r13, "apiVersion", r15);
              r16 = r12[6];
              r15 = r11;
              r15 = r15.devServer;
              r15 = Reflect.apply(r16, r8, [r15]);
              H.own(r13, "devServer", r15);
              r15 = r9;
              r17 = r15.reduce;
              r16 = make24390(r8);
              r16 = Reflect.apply(r17, r15, [r16, r5]);
              H.own(r13, "size", r16);
              r16 = r15.length;
              H.own(r13, "fileCount", r16);
              H.own(r13, "files", r15);
              r13 = Reflect.apply(r14, r0, [r13]);
              block = 86; continue;
            case 604:
              handler = 614;
              block = 86; continue;
            case 609:
              handler = 614;
              block = 86; continue;
            case 614:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 621:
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

  // F13429 · parseDevFiles
  function make13429(env) {
    return H.capture(function parseDevFiles(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = arg1;
              r8 = void 0;
              r10 = void 0;
              r9 = void 0;
              r3 = globalThis;
              r4 = H.globalValue("Array");
              r0 = r4.isArray;
              r4 = Reflect.apply(r0, r4, [r2]);
              r0 = [];
              if (r4) { block = 39; continue; }
              return r0;
            case 39:
              handler = -1;
              r3 = H.globalValue("Set");
              r4 = void 0;
              r16 = r4;
              r3 = Reflect.construct(r3, []);
              r7 = H.isObject(r3) ? r3 : r4;
              r6 = r2;
              r3 = H.begin(r6);
              r5 = "..";
              r4 = "/";
              r2 = "";
            case 80:
              handler = -1;
              r11 = r6;
              step = H.next(r3); if (step) { r12 = step.value; } else { r3 = r12 = void 0; };
              r11 = r3;
              if (r11 === r8) { block = 325; continue; }
              handler = 318;
              r10 = r12;
              r11 = r1[2];
              r11 = Reflect.apply(r11, r8, [r12]);
              if (r11) { block = 114; continue; }
              block = 80; continue;
            case 114:
              handler = 318;
              r11 = r10;
              r12 = r11.path;
              r11 = r2;
              if (!(typeof r12 === "string")) { block = 150; continue; }
              r12 = r10;
              r13 = r12.path;
              r12 = r13.trim;
              r11 = Reflect.apply(r12, r13, []);
            case 150:
              handler = 318;
              r9 = r11;
              if (r11 === r2) { block = 313; continue; }
              r12 = r9;
              r11 = r12.startsWith;
              r11 = Reflect.apply(r11, r12, [r4]);
              if (r11) { block = 313; continue; }
              r12 = r9;
              r11 = r12.includes;
              r11 = Reflect.apply(r11, r12, [r5]);
              if (r11) { block = 313; continue; }
              r12 = r7.has;
              r11 = r9;
              r11 = Reflect.apply(r12, r7, [r11]);
              if (r11) { block = 313; continue; }
              r11 = r10;
              r11 = r11.size;
              if (!(typeof r11 === "number")) { block = 308; continue; }
              r11 = r10;
              r11 = r11.sha256;
              if (!(typeof r11 === "string")) { block = 308; continue; }
              r11 = r7.add;
              r13 = r9;
              r11 = Reflect.apply(r11, r7, [r13]);
              r12 = r0.push;
              r11 = {path: null, size: null, sha256: null};
              r11.path = r13;
              r13 = r10;
              r14 = r13.size;
              r11.size = r14;
              r13 = r13.sha256;
              r11.sha256 = r13;
              r11 = Reflect.apply(r12, r0, [r11]);
              block = 80; continue;
            case 308:
              handler = 318;
              block = 80; continue;
            case 313:
              handler = 318;
              block = 80; continue;
            case 318:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 325:
              handler = -1;
              r2 = r0.length;
              r1 = r1[4];
              if (!(r2 > r1)) { block = 342; continue; }
              r0 = [];
            case 342:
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

  // F13430 · devRootOf
  function make13430(env) {
    return H.capture(function devRootOf(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.root;
      r0 = "";
      if (!(!(typeof r2 === "string"))) {
        r0 = r1.root;
      }
      return r0;
    }, env);
  }

  // F13431 · base64ToBytes
  function make13431(env) {
    return H.capture(function base64ToBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r27 = globalThis;
            r28 = H.globalValue("Int16Array");
            r29 = void 0;
            r19 = 128;
            r35 = r29;
            r34 = r19;
            r28 = Reflect.construct(r28, [r34]);
            r29 = H.isObject(r28) ? r28 : r29;
            r28 = r29.fill;
            r20 = -1;
            r30 = Reflect.apply(r28, r29, [r20]);
            r29 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
            r28 = r29.length;
            r16 = 0;
            r26 = r16 < r28;
            r10 = 1;
            r0 = 0;
            if (!r26) { block = 96; continue; }
          case 68:
            r28 = r29.charCodeAt;
            r28 = Reflect.apply(r28, r29, [r0]);
            r30[r28] = r0;
            r0 = r0 + r10;
            r28 = r29.length;
            if (r0 < r28) { block = 68; continue; }
          case 96:
            r29 = arg1;
            r31 = H.globalValue("Uint8Array");
            r28 = H.globalValue("Math");
            r27 = r28.floor;
            r32 = r29.length;
            r18 = 3;
            r0 = r32 * r18;
            r25 = 4;
            r0 = r0 / r25;
            r27 = Reflect.apply(r27, r28, [r0]);
            r17 = 2;
            r34 = r27 + r17;
            r28 = void 0;
            r35 = r28;
            r27 = Reflect.construct(r31, [r34]);
            r28 = H.isObject(r27) ? r27 : r28;
            r27 = r29.length;
            r26 = r16 < r27;
            r11 = 255;
            r21 = 16;
            r22 = 8;
            r23 = 6;
            r6 = 0;
            r7 = 0;
            r8 = 0;
            r0 = 0;
            r12 = 0;
            r13 = 0;
            r15 = 0;
            if (!r26) { block = 357; continue; }
          case 203:
            r27 = r29.charCodeAt;
            r31 = Reflect.apply(r27, r29, [r6]);
            r26 = r31 < r19;
            r14 = r6;
            r2 = r7;
            r1 = r8;
            r9 = r0;
            r27 = r20;
            if (!r26) { block = 240; continue; }
            r27 = r30[r31];
          case 240:
            r3 = r2;
            r4 = r1;
            r5 = r9;
            if (r27 < r16) { block = 323; continue; }
            r1 = r1 << r23;
            r1 = r1 | r27;
            r3 = r2 + r10;
            r4 = r1;
            r5 = r9;
            if (!(r3 === r25)) { block = 323; continue; }
            r2 = r1 >> r21;
            r2 = r2 & r11;
            r28[r9] = r2;
            r2 = r1 >> r22;
            r24 = r2 & r11;
            r2 = r9 + r10;
            r28[r2] = r24;
            r2 = r1 & r11;
            r1 = r9 + r17;
            r28[r1] = r2;
            r5 = r9 + r18;
            r3 = 0;
            r4 = 0;
          case 323:
            r6 = r14 + r10;
            r27 = r29.length;
            r7 = r3;
            r8 = r4;
            r0 = r5;
            r12 = r7;
            r13 = r8;
            r15 = r0;
            if (r6 < r27) { block = 203; continue; }
          case 357:
            if (r12 === r17) { block = 405; continue; }
            r0 = r15;
            if (!(r12 === r18)) { block = 421; continue; }
            r12 = 10;
            r12 = r13 >> r12;
            r12 = r12 & r11;
            r28[r15] = r12;
            r12 = r13 >> r17;
            r18 = r12 & r11;
            r12 = r15 + r10;
            r28[r12] = r18;
            r0 = r15 + r17;
            block = 421; continue;
          case 405:
            r13 = r13 >> r25;
            r13 = r13 & r11;
            r28[r15] = r13;
            r0 = r15 + r10;
          case 421:
            r27 = r28.subarray;
            r27 = Reflect.apply(r27, r28, [r16, r0]);
            return r27;
        }
      }
    }, env);
  }

  // F13432 · parseDevServer
  function make13432(env) {
    return H.capture(function parseDevServer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r1 = void 0;
              if (!(typeof r2 === "string")) { block = 267; continue; }
              r0 = r2.trim;
              r4 = Reflect.apply(r0, r2, []);
              r7 = "";
              if (r4 === r7) { block = 263; continue; }
              r2 = r4.length;
              r0 = 200;
              if (r2 > r0) { block = 263; continue; }
              handler = 257;
              r0 = globalThis;
              r2 = H.globalValue("URL");
              r3 = void 0;
              r14 = r3;
              r13 = r4;
              r2 = Reflect.construct(r2, [r13]);
              r1 = H.isObject(r2) ? r2 : r3;
              handler = -1;
              r2 = r1;
              r3 = r2.protocol;
              r2 = "http:";
              if (r3 === r2) { block = 115; continue; }
              r2 = r1;
              r3 = r2.protocol;
              r2 = "https:";
              if (!(r3 === r2)) { block = 253; continue; }
            case 115:
              handler = -1;
              r2 = r1;
              r2 = r2.pathname;
              r6 = "/";
              if (!(r2 === r6)) { block = 249; continue; }
              r2 = r1;
              r2 = r2.search;
              if (!(r2 === r7)) { block = 249; continue; }
              r2 = r1;
              r2 = r2.hash;
              if (!(r2 === r7)) { block = 249; continue; }
              r2 = r1;
              r5 = r2.port;
              if (r5) { block = 203; continue; }
              r2 = r1;
              r4 = r2.protocol;
              r2 = "80";
              r3 = "https:";
              if (!(r4 === r3)) { block = 200; continue; }
              r2 = "443";
            case 200:
              handler = -1;
              r5 = r2;
            case 203:
              handler = -1;
              r13 = r1.protocol;
              r11 = r1.hostname;
              r0 = H.globalValue("HermesInternal");
              r2 = r0.concat;
              r10 = ":";
              r12 = "//";
              r14 = r7;
              r9 = r5;
              r8 = r6;
              r0 = Reflect.apply(r2, r14, [r13, r12, r11, r10, r9, r8]);
              return r0;
            case 249:
              handler = -1;
              r0 = null;
              return r0;
            case 253:
              handler = -1;
              r0 = null;
              return r0;
            case 257:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 263:
              handler = -1;
              r0 = null;
              return r0;
            case 267:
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

  // F13433 · isPublicDevServer
  function make13433(env) {
    return H.capture(function isPublicDevServer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = void 0;
              r0 = void 0;
              handler = 352;
              r7 = arg1;
              r1 = globalThis;
              r1 = H.globalValue("URL");
              r2 = void 0;
              r8 = r2;
              r1 = Reflect.construct(r1, [r7]);
              r0 = H.isObject(r1) ? r1 : r2;
              handler = -1;
              r2 = r0.hostname;
              r0 = "localhost";
              if (r2 === r0) { block = 348; continue; }
              r0 = "0.0.0.0";
              if (r2 === r0) { block = 348; continue; }
              r1 = new RegExp("^\\[::(?:1)?\\]$", "");
              r0 = r1.test;
              r0 = Reflect.apply(r0, r1, [r2]);
              if (r0) { block = 348; continue; }
              r1 = new RegExp("\\.local$", "i");
              r0 = r1.test;
              r0 = Reflect.apply(r0, r1, [r2]);
              if (r0) { block = 348; continue; }
              r1 = new RegExp("^(\\d{1,3})\\.(\\d{1,3})\\.(\\d{1,3})\\.(\\d{1,3})$", "");
              r0 = r1.exec;
              r2 = Reflect.apply(r0, r1, [r2]);
              if (r2) { block = 153; continue; }
              r0 = true;
              return r0;
            case 153:
              handler = -1;
              r1 = r2.slice;
              r0 = 1;
              r2 = Reflect.apply(r1, r2, [r0]);
              r1 = r2.map;
              r0 = make24391(r6);
              r1 = Reflect.apply(r1, r2, [r0]);
              r2 = r1.some;
              r0 = make24392(r6);
              r0 = Reflect.apply(r2, r1, [r0]);
              if (r0) { block = 344; continue; }
              r4 = r1;
              r0 = H.begin(r4);
              r1 = r4;
              step = H.next(r0); if (step) { r3 = step.value; } else { r0 = r3 = void 0; };
              r1 = r0;
              r1 = r1 === r6;
              r2 = void 0;
              if (r1) { block = 230; continue; }
              r2 = r3;
            case 230:
              handler = -1;
              r3 = void 0;
              if (r1) { block = 260; continue; }
              step = H.next(r0); if (step) { r5 = step.value; } else { r0 = r5 = void 0; };
              r4 = r0;
              r4 = r4 === r6;
              r3 = void 0;
              r1 = r4;
              if (r4) { block = 260; continue; }
              r3 = r5;
              r1 = r4;
            case 260:
              handler = -1;
              if (r1) { block = 266; continue; }
              H.close(r0, false);
            case 266:
              handler = -1;
              r0 = 127;
              r0 = r2 === r0;
              if (r0) { block = 283; continue; }
              r1 = 10;
              r0 = r2 === r1;
            case 283:
              handler = -1;
              if (r0) { block = 306; continue; }
              r1 = 192;
              r1 = r2 === r1;
              if (!r1) { block = 303; continue; }
              r4 = 168;
              r1 = r3 === r4;
            case 303:
              handler = -1;
              r0 = r1;
            case 306:
              handler = -1;
              if (r0) { block = 339; continue; }
              r1 = 172;
              r1 = r2 === r1;
              if (!r1) { block = 326; continue; }
              r2 = 16;
              r1 = r3 >= r2;
            case 326:
              handler = -1;
              if (!r1) { block = 336; continue; }
              r2 = 31;
              r1 = r3 <= r2;
            case 336:
              handler = -1;
              r0 = r1;
            case 339:
              handler = -1;
              r0 = !r0;
              return r0;
            case 344:
              handler = -1;
              r0 = true;
              return r0;
            case 348:
              handler = -1;
              r0 = false;
              return r0;
            case 352:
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

  // F13434 · isRecord
  function make13434(env) {
    return H.capture(function isRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = typeof r4 === "object";
      if (!(!(typeof r4 === "object"))) {
        r1 = null;
        r0 = r4 !== r1;
      }
      if (r0) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F24390
  function make24390(env) {
    return H.capture(function fn24390(arg1, arg2) {
      const get_size = arg2.size;
      return arg1 + get_size;
    }, env);
  }

  // F24391
  function make24391(env) {
    return H.capture(function fn24391(arg1) {
      const global_Number = H.globalValue("Number");
      return global_Number(arg1);
    }, env);
  }

  // F24392
  function make24392(env) {
    return H.capture(function fn24392(arg1) {
      return arg1 > 255;
    }, env);
  }

  return make1903(void 0);
};
