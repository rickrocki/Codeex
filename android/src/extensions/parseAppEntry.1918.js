// Metro 1918 · parseAppEntry
module.exports = function(H) {
  // F1919
  function make1919(env) {
    return H.capture(function module1918(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_parseAppEntry = make13561(scope);
      scope[8] = fn_parseAppEntry;
      scope[9] = make13564(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.parseAppCatalogDoc = make13562(scope);
      exports.parseAppEntry = fn_parseAppEntry;
      exports.parseStoreCatalogDoc = make13563(scope);
      exports.toExtensionSummary = make13565(void 0);
      scope[2] = make13566(void 0);
      scope[3] = make13567(void 0);
      scope[4] = make13568(scope);
      scope[5] = make13569(void 0);
      const value2 = new RegExp("^[A-Za-z0-9._-]{1,64}$", "");
      scope[6] = value2;
      const value3 = new RegExp("^[a-f0-9]{64}$", "i");
      scope[7] = value3;
      return void 0;
    }, env);
  }

  // F13561 · parseAppEntry
  function make13561(env) {
    return H.capture(function parseAppEntry(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      r19 = env;
      r5 = r19[2];
      if (!(typeof r5 === "function")) {
        r26 = "Trying to call a non-function";
        r6 = H.invalid(r26);
      }
      r7 = arg1;
      r2 = typeof r7 === "object";
      if (!(!(typeof r7 === "object"))) {
        r3 = null;
        r2 = r7 !== r3;
      }
      if (r2) {
        r6 = globalThis;
        r8 = H.globalValue("Array");
        r6 = r8.isArray;
        r6 = Reflect.apply(r6, r8, [r7]);
        r2 = !r6;
      }
      if (!(r2)) {
        r2 = null;
        return r2;
      }
      r6 = r19[3];
      r9 = r7.slug;
      if (!(typeof r6 === "function")) {
        r26 = "Trying to call a non-function";
        r8 = H.invalid(r26);
      }
      r2 = null;
      r18 = null;
      if (!(!(typeof r9 === "string"))) {
        r8 = r9.trim;
        r8 = Reflect.apply(r8, r9, []);
        r18 = null;
        if (r8) {
          r8 = r9.trim;
          r9 = Reflect.apply(r8, r9, []);
          r8 = r9.slice;
          r1 = 64;
          r0 = 0;
          r18 = Reflect.apply(r8, r9, [r0, r1]);
        }
      }
      r9 = r7.name;
      if (!(typeof r6 === "function")) {
        r26 = "Trying to call a non-function";
        r8 = H.invalid(r26);
      }
      r17 = null;
      if (!(!(typeof r9 === "string"))) {
        r8 = r9.trim;
        r8 = Reflect.apply(r8, r9, []);
        r17 = null;
        if (r8) {
          r8 = r9.trim;
          r9 = Reflect.apply(r8, r9, []);
          r8 = r9.slice;
          r1 = 400;
          r0 = 0;
          r17 = Reflect.apply(r8, r9, [r0, r1]);
        }
      }
      r9 = r7.versionName;
      if (!(typeof r6 === "function")) {
        r26 = "Trying to call a non-function";
        r8 = H.invalid(r26);
      }
      r16 = null;
      if (!(!(typeof r9 === "string"))) {
        r8 = r9.trim;
        r8 = Reflect.apply(r8, r9, []);
        r16 = null;
        if (r8) {
          r8 = r9.trim;
          r9 = Reflect.apply(r8, r9, []);
          r8 = r9.slice;
          r1 = 64;
          r0 = 0;
          r16 = Reflect.apply(r8, r9, [r0, r1]);
        }
      }
      r8 = r19[5];
      r9 = r7.buildNumber;
      if (!(typeof r8 === "function")) {
        r26 = "Trying to call a non-function";
        r10 = H.invalid(r26);
      }
      r15 = null;
      if (!(!(typeof r9 === "number"))) {
        r10 = globalThis;
        r11 = H.globalValue("Number");
        r10 = r11.isSafeInteger;
        r10 = Reflect.apply(r10, r11, [r9]);
        r15 = null;
        if (r10) {
          r0 = 0;
          r3 = r9 >= r0;
          r15 = null;
          if (r3) {
            r15 = r9;
          }
        }
      }
      if (!(!(r15 == r2))) {
        r10 = arg2;
        r9 = null;
        if (!(!(typeof r10 === "number"))) {
          r9 = r10;
        }
        r15 = r9;
      }
      r10 = r7.apiVersion;
      if (!(typeof r6 === "function")) {
        r26 = "Trying to call a non-function";
        r9 = H.invalid(r26);
      }
      r14 = null;
      if (!(!(typeof r10 === "string"))) {
        r9 = r10.trim;
        r9 = Reflect.apply(r9, r10, []);
        r14 = null;
        if (r9) {
          r9 = r10.trim;
          r10 = Reflect.apply(r9, r10, []);
          r9 = r10.slice;
          r1 = 32;
          r0 = 0;
          r14 = Reflect.apply(r9, r10, [r0, r1]);
        }
      }
      if (r18) {
        r10 = r19[6];
        r9 = r10.test;
        r9 = Reflect.apply(r9, r10, [r18]);
        if (r9) {
          if (r17) {
            if (r16) {
              if (!(r15 === r2)) {
                if (r14) {
                  r11 = r7.archive;
                  if (!(typeof r5 === "function")) {
                    r26 = "Trying to call a non-function";
                    r9 = H.invalid(r26);
                  }
                  r3 = typeof r11 === "object";
                  if (!(!(typeof r11 === "object"))) {
                    r3 = r11 !== r2;
                  }
                  if (r3) {
                    r9 = globalThis;
                    r10 = H.globalValue("Array");
                    r9 = r10.isArray;
                    r9 = Reflect.apply(r9, r10, [r11]);
                    r3 = !r9;
                  }
                  r13 = null;
                  if (r3) {
                    r10 = r19[4];
                    r9 = r7.archive;
                    r9 = r9.url;
                    r3 = void 0;
                    r12 = Reflect.apply(r10, r3, [r9]);
                    r9 = r7.archive;
                    r9 = r9.size;
                    if (!(typeof r8 === "function")) {
                      r26 = "Trying to call a non-function";
                      r10 = H.invalid(r26);
                    }
                    r11 = null;
                    if (!(!(typeof r9 === "number"))) {
                      r10 = globalThis;
                      r20 = H.globalValue("Number");
                      r10 = r20.isSafeInteger;
                      r10 = Reflect.apply(r10, r20, [r9]);
                      r11 = null;
                      if (r10) {
                        r0 = 0;
                        r3 = r9 >= r0;
                        r11 = null;
                        if (r3) {
                          r11 = r9;
                        }
                      }
                    }
                    r9 = r7.archive;
                    r20 = r9.sha256;
                    if (!(typeof r6 === "function")) {
                      r26 = "Trying to call a non-function";
                      r9 = H.invalid(r26);
                    }
                    r10 = null;
                    if (!(!(typeof r20 === "string"))) {
                      r9 = r20.trim;
                      r9 = Reflect.apply(r9, r20, []);
                      r10 = null;
                      if (r9) {
                        r9 = r20.trim;
                        r20 = Reflect.apply(r9, r20, []);
                        r9 = r20.slice;
                        r1 = 64;
                        r0 = 0;
                        r10 = Reflect.apply(r9, r20, [r0, r1]);
                      }
                    }
                    r13 = null;
                    if (r12) {
                      r13 = null;
                      if (!(r11 === r2)) {
                        r13 = null;
                        if (r10) {
                          r20 = r19[7];
                          r9 = r20.test;
                          r9 = Reflect.apply(r9, r20, [r10]);
                          r13 = null;
                          if (r9) {
                            r9 = {url: null, size: null, sha256: null};
                            r9.url = r12;
                            r9.size = r11;
                            r9.sha256 = r10;
                            r13 = r9;
                          }
                        }
                      }
                    }
                  }
                  r10 = r7.files;
                  if (!(typeof r5 === "function")) {
                    r26 = "Trying to call a non-function";
                    r5 = H.invalid(r26);
                  }
                  r3 = typeof r10 === "object";
                  if (!(!(typeof r10 === "object"))) {
                    r3 = r10 !== r2;
                  }
                  if (r3) {
                    r5 = globalThis;
                    r9 = H.globalValue("Array");
                    r5 = r9.isArray;
                    r5 = Reflect.apply(r5, r9, [r10]);
                    r3 = !r5;
                  }
                  r12 = null;
                  if (r3) {
                    r9 = r19[4];
                    r5 = r7.files;
                    r5 = r5.url;
                    r3 = void 0;
                    r11 = Reflect.apply(r9, r3, [r5]);
                    r5 = r7.files;
                    r5 = r5.count;
                    if (!(typeof r8 === "function")) {
                      r26 = "Trying to call a non-function";
                      r9 = H.invalid(r26);
                    }
                    r10 = null;
                    if (!(!(typeof r5 === "number"))) {
                      r9 = globalThis;
                      r20 = H.globalValue("Number");
                      r9 = r20.isSafeInteger;
                      r9 = Reflect.apply(r9, r20, [r5]);
                      r10 = null;
                      if (r9) {
                        r0 = 0;
                        r3 = r5 >= r0;
                        r10 = null;
                        if (r3) {
                          r10 = r5;
                        }
                      }
                    }
                    r5 = r7.files;
                    r5 = r5.size;
                    if (!(typeof r8 === "function")) {
                      r26 = "Trying to call a non-function";
                      r9 = H.invalid(r26);
                    }
                    r9 = null;
                    if (!(!(typeof r5 === "number"))) {
                      r20 = globalThis;
                      r21 = H.globalValue("Number");
                      r20 = r21.isSafeInteger;
                      r20 = Reflect.apply(r20, r21, [r5]);
                      r9 = null;
                      if (r20) {
                        r0 = 0;
                        r3 = r5 >= r0;
                        r9 = null;
                        if (r3) {
                          r9 = r5;
                        }
                      }
                    }
                    r12 = null;
                    if (r11) {
                      r12 = null;
                      if (!(r10 === r2)) {
                        r12 = null;
                        if (!(r9 === r2)) {
                          r5 = {url: null, count: null, size: null};
                          r5.url = r11;
                          r5.count = r10;
                          r5.size = r9;
                          r12 = r5;
                        }
                      }
                    }
                  }
                  if (!(r13)) {
                    if (!(r12)) {
                      return r2;
                    }
                  }
                  r9 = r19[4];
                  r5 = r7.manifestUrl;
                  r3 = void 0;
                  r10 = Reflect.apply(r9, r3, [r5]);
                  r5 = r7.assetBaseUrl;
                  r5 = Reflect.apply(r9, r3, [r5]);
                  r4 = r12 == r2;
                  r23 = void 0;
                  if (!(r4)) {
                    r23 = r12.url;
                  }
                  if (!(!(r23 == r2))) {
                    r11 = null;
                    if (r13) {
                      r24 = r13.url;
                      r22 = r24.replace;
                      r21 = ".files.json";
                      r20 = new RegExp("\\.zip$", "i");
                      r11 = Reflect.apply(r22, r24, [r20, r21]);
                    }
                    r23 = r11;
                  }
                  r11 = r10;
                  if (!(!(r11 == r2))) {
                    r11 = r23;
                  }
                  r10 = r5;
                  if (!(!(r10 == r2))) {
                    r5 = null;
                    if (r23) {
                      r22 = r23.replace;
                      r21 = "/";
                      r20 = new RegExp("\\/[^/]+$", "");
                      r5 = Reflect.apply(r22, r23, [r20, r21]);
                    }
                    r10 = r5;
                  }
                  r5 = r7.fileCount;
                  if (!(typeof r8 === "function")) {
                    r26 = "Trying to call a non-function";
                    r8 = H.invalid(r26);
                  }
                  r8 = null;
                  if (!(!(typeof r5 === "number"))) {
                    r20 = globalThis;
                    r21 = H.globalValue("Number");
                    r20 = r21.isSafeInteger;
                    r20 = Reflect.apply(r20, r21, [r5]);
                    r8 = null;
                    if (r20) {
                      r0 = 0;
                      r4 = r5 >= r0;
                      r8 = null;
                      if (r4) {
                        r8 = r5;
                      }
                    }
                  }
                  if (!(!(r8 == r2))) {
                    r4 = r12 == r2;
                    r5 = void 0;
                    if (!(r4)) {
                      r5 = r12.count;
                    }
                    r8 = r5;
                  }
                  if (!(!(r8 == r2))) {
                    r8 = 0;
                  }
                  r5 = {};
                  r20 = r19[0];
                  r19 = r19[1];
                  r19 = r19[0];
                  r19 = Reflect.apply(r20, r3, [r19]);
                  r19 = r19.parseExtensionMetadata;
                  r25 = Reflect.apply(r19, r3, [r7]);
                  r26 = r5;
                  r19 = H.spread(r26, r25);
                  H.own(r5, "slug", r18);
                  H.own(r5, "name", r17);
                  H.own(r5, "versionName", r16);
                  H.own(r5, "buildNumber", r15);
                  H.own(r5, "apiVersion", r14);
                  r16 = r7.author;
                  if (!(typeof r6 === "function")) {
                    r26 = "Trying to call a non-function";
                    r14 = H.invalid(r26);
                  }
                  r14 = null;
                  if (!(!(typeof r16 === "string"))) {
                    r15 = r16.trim;
                    r15 = Reflect.apply(r15, r16, []);
                    r14 = null;
                    if (r15) {
                      r15 = r16.trim;
                      r16 = Reflect.apply(r15, r16, []);
                      r15 = r16.slice;
                      r1 = 400;
                      r0 = 0;
                      r14 = Reflect.apply(r15, r16, [r0, r1]);
                    }
                  }
                  H.own(r5, "author", r14);
                  r16 = r7.description;
                  if (!(typeof r6 === "function")) {
                    r26 = "Trying to call a non-function";
                    r14 = H.invalid(r26);
                  }
                  r14 = null;
                  if (!(!(typeof r16 === "string"))) {
                    r15 = r16.trim;
                    r15 = Reflect.apply(r15, r16, []);
                    r14 = null;
                    if (r15) {
                      r15 = r16.trim;
                      r16 = Reflect.apply(r15, r16, []);
                      r15 = r16.slice;
                      r1 = 400;
                      r0 = 0;
                      r14 = Reflect.apply(r15, r16, [r0, r1]);
                    }
                  }
                  H.own(r5, "description", r14);
                  H.own(r5, "archive", r13);
                  H.own(r5, "files", r12);
                  H.own(r5, "manifestUrl", r11);
                  H.own(r5, "assetBaseUrl", r10);
                  H.own(r5, "fileCount", r8);
                  r8 = r7.iconUrl;
                  r8 = Reflect.apply(r9, r3, [r8]);
                  H.own(r5, "iconUrl", r8);
                  r8 = r7.releaseNotes;
                  if (!(typeof r6 === "function")) {
                    r26 = "Trying to call a non-function";
                    r6 = H.invalid(r26);
                  }
                  r6 = null;
                  if (!(!(typeof r8 === "string"))) {
                    r7 = r8.trim;
                    r7 = Reflect.apply(r7, r8, []);
                    r6 = null;
                    if (r7) {
                      r7 = r8.trim;
                      r8 = Reflect.apply(r7, r8, []);
                      r7 = r8.slice;
                      r1 = 400;
                      r0 = 0;
                      r6 = Reflect.apply(r7, r8, [r0, r1]);
                    }
                  }
                  H.own(r5, "releaseNotes", r6);
                  return r5;
                }
              }
            }
          }
        }
      }
      return r2;
    }, env);
  }

  // F13562 · parseAppCatalogDoc
  function make13562(env) {
    return H.capture(function parseAppCatalogDoc(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r2 = arg1;
              r6 = void 0;
              r9 = void 0;
              r0 = r4[2];
              r0 = Reflect.apply(r0, r6, [r2]);
              if (r0) { block = 26; continue; }
              r0 = null;
              return r0;
            case 26:
              handler = -1;
              r10 = r2.extensions;
              r0 = globalThis;
              r3 = H.globalValue("Array");
              r1 = r3.isArray;
              r1 = Reflect.apply(r1, r3, [r10]);
              r3 = null;
              if (r1) { block = 57; continue; }
              return r3;
            case 57:
              handler = -1;
              r5 = r4[5];
              r1 = r2.buildNumber;
              r8 = Reflect.apply(r5, r6, [r1]);
              if (!(r8 == r3)) { block = 78; continue; }
              r8 = 0;
            case 78:
              handler = -1;
              r1 = [];
              r0 = H.globalValue("Set");
              r5 = void 0;
              r15 = r5;
              r0 = Reflect.construct(r0, []);
              r7 = H.isObject(r0) ? r0 : r5;
              r0 = r10;
              r5 = H.begin(r0);
            case 109:
              handler = -1;
              r10 = r0;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r10 = r5;
              if (r10 === r6) { block = 199; continue; }
              handler = 192;
              r10 = r4[8];
              r10 = Reflect.apply(r10, r6, [r11, r8]);
              r9 = r10;
              if (!r10) { block = 190; continue; }
              r11 = r7.has;
              r10 = r9;
              r10 = r10.slug;
              r10 = Reflect.apply(r11, r7, [r10]);
              if (r10) { block = 190; continue; }
              r12 = r7.add;
              r11 = r9;
              r10 = r11.slug;
              r10 = Reflect.apply(r12, r7, [r10]);
              r10 = r1.push;
              r10 = Reflect.apply(r10, r1, [r11]);
              block = 109; continue;
            case 190:
              handler = 192;
              block = 109; continue;
            case 192:
              handler = -1;
              r0 = caught;
              H.close(r5, true);
              throw r0;
            case 199:
              handler = -1;
              r8 = r4[5];
              r0 = r2.schema;
              r5 = Reflect.apply(r8, r6, [r0]);
              if (!(r5 == r3)) { block = 221; continue; }
              r5 = 1;
            case 221:
              handler = -1;
              r0 = {schema: null, channel: null, buildNumber: null, apiVersion: null, generatedAt: null, extensions: null};
              r0.schema = r5;
              r5 = r4[3];
              r4 = r2.channel;
              r7 = 32;
              r4 = Reflect.apply(r5, r6, [r4, r7]);
              if (!(r4 == r3)) { block = 263; continue; }
              r4 = "stable";
            case 263:
              handler = -1;
              r0.channel = r4;
              r4 = r2.buildNumber;
              r4 = Reflect.apply(r8, r6, [r4]);
              if (!(r4 == r3)) { block = 284; continue; }
              r4 = 0;
            case 284:
              handler = -1;
              r0.buildNumber = r4;
              r4 = r2.apiVersion;
              r4 = Reflect.apply(r5, r6, [r4, r7]);
              if (!(r4 == r3)) { block = 310; continue; }
              r4 = "1";
            case 310:
              handler = -1;
              r0.apiVersion = r4;
              r4 = r2.generatedAt;
              r2 = 64;
              r2 = Reflect.apply(r5, r6, [r4, r2]);
              if (!(r2 == r3)) { block = 337; continue; }
              r2 = "";
            case 337:
              handler = -1;
              r0.generatedAt = r2;
              r0.extensions = r1;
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

  // F13563 · parseStoreCatalogDoc
  function make13563(env) {
    return H.capture(function parseStoreCatalogDoc(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r2 = arg1;
              r6 = void 0;
              r11 = void 0;
              r10 = void 0;
              r0 = r4[2];
              r0 = Reflect.apply(r0, r6, [r2]);
              if (r0) { block = 28; continue; }
              r0 = null;
              return r0;
            case 28:
              handler = -1;
              r0 = r2.data;
              r7 = globalThis;
              r3 = H.globalValue("Array");
              r1 = r3.isArray;
              r1 = Reflect.apply(r1, r3, [r0]);
              r3 = null;
              if (r1) { block = 58; continue; }
              return r3;
            case 58:
              handler = -1;
              r5 = r4[5];
              r1 = r2.buildNumber;
              r5 = Reflect.apply(r5, r6, [r1]);
              if (!(r5 == r3)) { block = 79; continue; }
              r5 = 0;
            case 79:
              handler = -1;
              r1 = [];
              r7 = H.globalValue("Set");
              r8 = void 0;
              r20 = r8;
              r7 = Reflect.construct(r7, []);
              r9 = H.isObject(r7) ? r7 : r8;
              r8 = r0;
              r7 = H.begin(r8);
            case 110:
              handler = -1;
              r12 = r8;
              step = H.next(r7); if (step) { r13 = step.value; } else { r7 = r13 = void 0; };
              r12 = r7;
              if (r12 === r6) { block = 485; continue; }
              handler = 478;
              r11 = r13;
              r12 = r4[2];
              r12 = Reflect.apply(r12, r6, [r13]);
              if (r12) { block = 144; continue; }
              block = 110; continue;
            case 144:
              handler = 478;
              r13 = r4[8];
              r12 = {slug: null, name: null, description: null, versionName: null, buildNumber: null, apiVersion: null, releaseNotes: null, iconUrl: null, author: null, manifestUrl: null, assetBaseUrl: null, fileCount: null, files: null, purpose: null, sourceUrl: null, publicUrl: null, ageRating: null, sourcePackage: null};
              r14 = r11;
              r15 = r14.slug;
              r12.slug = r15;
              r15 = r14.name;
              r12.name = r15;
              r15 = r14.description;
              r12.description = r15;
              r15 = r14.version_name;
              r12.versionName = r15;
              r16 = r4[9];
              r14 = r14.build_number;
              r14 = Reflect.apply(r16, r6, [r14]);
              if (!(r14 == r3)) { block = 220; continue; }
              r14 = r5;
            case 220:
              handler = 478;
              r12.buildNumber = r14;
              r14 = r11;
              r15 = r14.api_version;
              r12.apiVersion = r15;
              r15 = r14.release_notes;
              r12.releaseNotes = r15;
              r15 = r14.icon_url;
              r12.iconUrl = r15;
              r15 = r14.manifest_url;
              r12.manifestUrl = r15;
              r15 = r14.asset_base_url;
              r12.assetBaseUrl = r15;
              r14 = r14.file_count;
              r14 = Reflect.apply(r16, r6, [r14]);
              if (!(r14 == r3)) { block = 294; continue; }
              r14 = 0;
            case 294:
              handler = 478;
              r12.fileCount = r14;
              r15 = {url: null, count: null, size: null};
              r14 = r11;
              r17 = r14.manifest_url;
              r15.url = r17;
              r14 = r14.file_count;
              r14 = Reflect.apply(r16, r6, [r14]);
              if (!(r14 == r3)) { block = 338; continue; }
              r14 = 0;
            case 338:
              handler = 478;
              r15.count = r14;
              r14 = r11;
              r16 = r14.size;
              r15.size = r16;
              r12.files = r15;
              r15 = r14.purpose;
              r12.purpose = r15;
              r15 = r14.source_url;
              r12.sourceUrl = r15;
              r15 = r14.public_url;
              r12.publicUrl = r15;
              r15 = r14.age_rating;
              r12.ageRating = r15;
              r14 = r14.source_package;
              r12.sourcePackage = r14;
              r12 = Reflect.apply(r13, r6, [r12]);
              r10 = r12;
              if (!r12) { block = 473; continue; }
              r13 = r9.has;
              r12 = r10;
              r12 = r12.slug;
              r12 = Reflect.apply(r13, r9, [r12]);
              if (r12) { block = 473; continue; }
              r14 = r9.add;
              r13 = r10;
              r12 = r13.slug;
              r12 = Reflect.apply(r14, r9, [r12]);
              r12 = r1.push;
              r12 = Reflect.apply(r12, r1, [r13]);
              block = 110; continue;
            case 473:
              handler = 478;
              block = 110; continue;
            case 478:
              handler = -1;
              r0 = caught;
              H.close(r7, true);
              throw r0;
            case 485:
              handler = -1;
              r0 = {schema: 1, channel: "stable", buildNumber: null, apiVersion: null, generatedAt: null, extensions: null};
              r0.buildNumber = r5;
              r5 = r4[3];
              r7 = r2.apiVersion;
              r4 = 32;
              r4 = Reflect.apply(r5, r6, [r7, r4]);
              if (!(r4 == r3)) { block = 528; continue; }
              r4 = "1";
            case 528:
              handler = -1;
              r0.apiVersion = r4;
              r4 = r2.generatedAt;
              r2 = 64;
              r2 = Reflect.apply(r5, r6, [r4, r2]);
              if (!(r2 == r3)) { block = 555; continue; }
              r2 = "";
            case 555:
              handler = -1;
              r0.generatedAt = r2;
              r0.extensions = r1;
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

  // F13564 · numberish
  function make13564(env) {
    return H.capture(function numberish(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      if (!(typeof r4 === "string")) {
        r3 = env;
        r3 = r3[5];
        if (!(typeof r3 === "function")) {
          r7 = "Trying to call a non-function";
          r3 = H.invalid(r7);
        }
        r3 = null;
        if (!(!(typeof r4 === "number"))) {
          r5 = globalThis;
          r6 = H.globalValue("Number");
          r5 = r6.isSafeInteger;
          r5 = Reflect.apply(r5, r6, [r4]);
          r3 = null;
          if (r5) {
            r0 = 0;
            r2 = r4 >= r0;
            r3 = null;
            if (r2) {
              r3 = r4;
            }
          }
        }
        return r3;
      }
      r3 = r4.trim;
      r5 = Reflect.apply(r3, r4, []);
      r4 = new RegExp("^\\d+$", "");
      r3 = r4.test;
      r3 = Reflect.apply(r3, r4, [r5]);
      if (!(r3)) {
        r2 = null;
        return r2;
      }
      r3 = globalThis;
      r4 = H.globalValue("Number");
      r2 = void 0;
      r4 = Reflect.apply(r4, r2, [r5]);
      r5 = H.globalValue("Number");
      r3 = r5.isSafeInteger;
      r5 = Reflect.apply(r3, r5, [r4]);
      r3 = null;
      if (r5) {
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F13565 · toExtensionSummary
  function make13565(env) {
    return H.capture(function toExtensionSummary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r4 = r5.manifestUrl;
            if (!r4) { block = 21; continue; }
            r4 = r5.assetBaseUrl;
            if (r4) { block = 25; continue; }
          case 21:
            r2 = null;
            return r2;
          case 25:
            r4 = {};
            r9 = r4;
            r8 = r5;
            r6 = H.spread(r9, r8);
            r0 = 0;
            H.own(r4, "id", r0);
            r6 = r5.slug;
            H.own(r4, "slug", r6);
            r6 = r5.name;
            H.own(r4, "name", r6);
            r6 = r5.description;
            H.own(r4, "description", r6);
            r6 = r5.iconUrl;
            H.own(r4, "iconUrl", r6);
            r6 = r5.apiVersion;
            H.own(r4, "apiVersion", r6);
            r6 = r5.versionName;
            H.own(r4, "versionName", r6);
            r6 = globalThis;
            r7 = H.globalValue("String");
            r6 = r5.buildNumber;
            r1 = void 0;
            r6 = Reflect.apply(r7, r1, [r6]);
            H.own(r4, "buildNumber", r6);
            r7 = r5.archive;
            r2 = null;
            r3 = r7 == r2;
            r6 = void 0;
            if (r3) { block = 163; continue; }
            r6 = r7.size;
          case 163:
            if (!(r6 == r2)) { block = 169; continue; }
            r6 = 0;
          case 169:
            H.own(r4, "size", r6);
            r7 = r5.archive;
            r3 = r7 == r2;
            r6 = void 0;
            if (r3) { block = 196; continue; }
            r6 = r7.sha256;
          case 196:
            if (!(r6 == r2)) { block = 204; continue; }
            r6 = "";
          case 204:
            H.own(r4, "sha256", r6);
            r6 = r5.releaseNotes;
            H.own(r4, "releaseNotes", r6);
            r6 = r5.manifestUrl;
            H.own(r4, "manifestUrl", r6);
            r6 = r5.assetBaseUrl;
            H.own(r4, "assetBaseUrl", r6);
            r5 = r5.fileCount;
            H.own(r4, "fileCount", r5);
            return r4;
        }
      }
    }, env);
  }

  // F13566 · isRecord
  function make13566(env) {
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

  // F13567 · text
  function make13567(env) {
    return H.capture(function text(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arguments[1];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r5 = 400;
      }
      r4 = arg1;
      r2 = null;
      if (!(!(typeof r4 === "string"))) {
        r3 = r4.trim;
        r3 = Reflect.apply(r3, r4, []);
        r2 = null;
        if (r3) {
          r3 = r4.trim;
          r4 = Reflect.apply(r3, r4, []);
          r3 = r4.slice;
          r0 = 0;
          r2 = Reflect.apply(r3, r4, [r0, r5]);
        }
      }
      return r2;
    }, env);
  }

  // F13568 · https
  function make13568(env) {
    return H.capture(function https(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arguments[1];
              r2 = void 0;
              if (!(r3 === r2)) { block = 15; continue; }
              r3 = 1000;
            case 15:
              handler = -1;
              r0 = env;
              r1 = arg1;
              r0 = r0[3];
              r1 = Reflect.apply(r0, r2, [r1, r3]);
              if (r1) { block = 38; continue; }
              r0 = null;
              return r0;
            case 38:
              handler = 87;
              r0 = globalThis;
              r0 = H.globalValue("URL");
              r2 = void 0;
              r6 = r2;
              r5 = r1;
              r0 = Reflect.construct(r0, [r5]);
              r0 = H.isObject(r0) ? r0 : r2;
              r3 = r0.protocol;
              r2 = "https:";
              r0 = null;
              if (!(r3 === r2)) { block = 85; continue; }
              r0 = r1;
            case 85:
              handler = -1;
              return r0;
            case 87:
              handler = -1;
              r0 = caught;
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

  // F13569 · integer
  function make13569(env) {
    return H.capture(function integer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = null;
      if (!(!(typeof r4 === "number"))) {
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isSafeInteger;
        r5 = Reflect.apply(r5, r6, [r4]);
        r3 = null;
        if (r5) {
          r0 = 0;
          r2 = r4 >= r0;
          r3 = null;
          if (r2) {
            r3 = r4;
          }
        }
      }
      return r3;
    }, env);
  }

  return make1919(void 0);
};
