// Metro 1097 · normalizeStat
module.exports = function(H) {
  // F1098
  function make1098(env) {
    return H.capture(function module1097(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = H.scope(env);
              r4 = metroRequire;
              r5[0] = r4;
              r2 = exports;
              r3 = dependencies;
              r5[1] = r3;
              r0 = void 0;
              r1 = make8169(r0);
              r5[8] = r1;
              r1 = make8170(r0);
              r5[9] = r1;
              r28 = make8178(r5);
              r5[15] = r28;
              r1 = make8179(r0);
              r5[16] = r1;
              r30 = make8182(r5);
              r5[17] = r30;
              r1 = make8183(r5);
              r5[18] = r1;
              r1 = globalThis;
              r8 = H.globalValue("Object");
              r7 = r8.defineProperty;
              r6 = "__esModule";
              r1 = {value: true};
              r1 = Reflect.apply(r7, r8, [r2, r6, r1]);
              r2.default = r0;
              r1 = r3[0];
              r7 = Reflect.apply(r4, r0, [r1]);
              r6 = r7.default;
              r1 = r3[1];
              r1 = Reflect.apply(r4, r0, [r1]);
              r1 = Reflect.apply(r6, r7, [r1]);
              r5[2] = r1;
              r1 = r3[2];
              r1 = Reflect.apply(r4, r0, [r1]);
              r1 = r3[0];
              r7 = Reflect.apply(r4, r0, [r1]);
              r6 = r7.default;
              r1 = r3[3];
              r1 = Reflect.apply(r4, r0, [r1]);
              r1 = Reflect.apply(r6, r7, [r1]);
              r5[3] = r1;
              r1 = r3[0];
              r7 = Reflect.apply(r4, r0, [r1]);
              r6 = r7.default;
              r1 = r3[4];
              r1 = Reflect.apply(r4, r0, [r1]);
              r39 = Reflect.apply(r6, r7, [r1]);
              r5[4] = r39;
              r1 = r3[0];
              r7 = Reflect.apply(r4, r0, [r1]);
              r6 = r7.default;
              r1 = r3[5];
              r1 = Reflect.apply(r4, r0, [r1]);
              r1 = Reflect.apply(r6, r7, [r1]);
              r5[5] = r1;
              r1 = r3[0];
              r7 = Reflect.apply(r4, r0, [r1]);
              r6 = r7.default;
              r1 = r3[6];
              r1 = Reflect.apply(r4, r0, [r1]);
              r7 = Reflect.apply(r6, r7, [r1]);
              r1 = null;
              r5[6] = r1;
              r15 = {};
              r5[7] = r15;
              r8 = make8198(r5);
              r1 = ["DocumentDir", "CacheDir", "PictureDir", "MusicDir", "MovieDir", "DownloadDir", "DCIMDir", "SDCardDir", "SDCardApplicationDir", "MainBundleDir", "LibraryDir", "ApplicationSupportDir", "RingtoneDir", "TemporaryDir", "ExternalCacheDir", "RoamingDir", "LegacyPictureDir", "LegacyMusicDir", "LegacyMovieDir", "LegacyDownloadDir", "LegacyDCIMDir", "LegacyRingtoneDir", "LegacySDCardDir"];
              r6 = H.begin(r1);
            case 311:
              handler = -1;
              r9 = r1;
              step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
              r10 = r6;
              if (r10 === r0) { block = 339; continue; }
              handler = 332;
              r9 = Reflect.apply(r8, r0, [r9]);
              block = 311; continue;
            case 332:
              handler = -1;
              r1 = caught;
              H.close(r6, true);
              throw r1;
            case 339:
              handler = -1;
              r36 = make8171(r5);
              r11 = make8172(r0);
              r10 = make8173(r5);
              r18 = make8174(r5);
              r31 = make8175(r5);
              r34 = make8176(r5);
              r37 = make8177(r5);
              r27 = make8180(r5);
              r26 = make8181(r5);
              r29 = make8184(r5);
              r25 = make8185(r5);
              r6 = make8186(r0);
              r21 = make8187(r5);
              r16 = make8188(r5);
              r20 = make8189(r5);
              r32 = make8190(r5);
              r33 = make8191(r5);
              r35 = make8192(r5);
              r38 = make8193(r5);
              r19 = make8194(r5);
              r12 = make8195(r5);
              r17 = make8196(r5);
              r8 = make8197(r5);
              r13 = ["utf8", "ascii", "base64"];
              r5[10] = r13;
              r1 = ["utf8", "ascii", "base64", "uri"];
              r5[11] = r1;
              r1 = [];
              r42 = 0;
              r44 = r1;
              r43 = r13;
              r13 = H.append(r44, r43, r42);
              r9 = "bytes";
              H.own(r1, r13, r9, true);
              r5[12] = r1;
              r1 = make8199(r5);
              r5[13] = r1;
              r1 = ["complete", "completeUnlessOpen", "untilFirstAuth", "none"];
              r5[14] = r1;
              r1 = r3[11];
              r1 = Reflect.apply(r4, r0, [r1]);
              r13 = r1.platformOnly;
              r9 = "ReactNativeBlobUtil.fs.excludeFromBackup";
              r22 = "ios";
              r1 = make8200(r5);
              r24 = Reflect.apply(r13, r0, [r22, r9, r1]);
              r1 = r3[11];
              r1 = Reflect.apply(r4, r0, [r1]);
              r13 = r1.platformOnly;
              r9 = "ReactNativeBlobUtil.fs.setAttributes";
              r1 = make8201(r5);
              r23 = Reflect.apply(r13, r0, [r22, r9, r1]);
              r1 = r3[11];
              r1 = Reflect.apply(r4, r0, [r1]);
              r13 = r1.platformOnly;
              r9 = "ReactNativeBlobUtil.fs.appGroupDir";
              r1 = make8202(r5);
              r9 = Reflect.apply(r13, r0, [r22, r9, r1]);
              r1 = r3[11];
              r1 = Reflect.apply(r4, r0, [r1]);
              r14 = r1.platformOnly;
              r13 = "ReactNativeBlobUtil.fs.bundlePath";
              r1 = make8203(r5);
              r22 = Reflect.apply(r14, r0, [r22, r13, r1]);
              r1 = r3[11];
              r1 = Reflect.apply(r4, r0, [r1]);
              r14 = r1.platformOnly;
              r13 = "ReactNativeBlobUtil.fs.sdCardDir";
              r41 = "android";
              r1 = make8204(r5);
              r14 = Reflect.apply(r14, r0, [r41, r13, r1]);
              r1 = r3[11];
              r1 = Reflect.apply(r4, r0, [r1]);
              r40 = r1.platformOnly;
              r13 = "ReactNativeBlobUtil.fs.sdCardApplicationDir";
              r1 = make8205(r5);
              r13 = Reflect.apply(r40, r0, [r41, r13, r1]);
              r1 = {ReactNativeBlobUtilSession: null, unlink: null, mkdir: null, session: null, ls: null, readStream: null, mv: null, cp: null, writeStream: null, writeFile: null, appendFile: null, readFile: null, read: null, write: null, touch: null, excludeFromBackup: null, setAttributes: null, appGroupDir: null, appGroupDirSync: null, bundlePath: null, externalDirs: null, hash: null, exists: null, createFile: null, isDir: null, stat: null, dirs: null, sdCardDir: null, sdCardApplicationDir: null, slice: null, asset: null, resource: null, df: null, readFileWithTransform: null, writeFileWithTransform: null, scanFile: null, lstat: null, pathForAppGroup: null, syncPathAppGroup: null};
              r39 = r39.default;
              r1.ReactNativeBlobUtilSession = r39;
              r1.unlink = r38;
              r1.mkdir = r37;
              r1.session = r36;
              r1.ls = r35;
              r1.readStream = r34;
              r1.mv = r33;
              r1.cp = r32;
              r1.writeStream = r31;
              r1.writeFile = r30;
              r1.appendFile = r29;
              r1.readFile = r28;
              r1.read = r27;
              r1.write = r26;
              r1.touch = r25;
              r1.excludeFromBackup = r24;
              r1.setAttributes = r23;
              r1.appGroupDir = r9;
              r1.appGroupDirSync = r6;
              r1.bundlePath = r22;
              r1.externalDirs = r21;
              r1.hash = r20;
              r1.exists = r19;
              r1.createFile = r18;
              r1.isDir = r17;
              r1.stat = r16;
              r1.dirs = r15;
              r1.sdCardDir = r14;
              r1.sdCardApplicationDir = r13;
              r1.slice = r12;
              r1.asset = r11;
              r1.resource = r10;
              r1.df = r8;
              r8 = r3[12];
              r8 = Reflect.apply(r4, r0, [r8]);
              r12 = r8.deprecatedAlias;
              r11 = "fs.readFile(path, encoding, {transform: true})";
              r10 = "fs.readFileWithTransform";
              r8 = make8206(r5);
              r8 = Reflect.apply(r12, r0, [r10, r11, r8]);
              r1.readFileWithTransform = r8;
              r8 = r3[12];
              r8 = Reflect.apply(r4, r0, [r8]);
              r12 = r8.deprecatedAlias;
              r11 = "fs.writeFile(path, data, encoding, {transform: true})";
              r10 = "fs.writeFileWithTransform";
              r8 = make8207(r5);
              r8 = Reflect.apply(r12, r0, [r10, r11, r8]);
              r1.writeFileWithTransform = r8;
              r8 = r3[12];
              r8 = Reflect.apply(r4, r0, [r8]);
              r11 = r8.deprecatedAlias;
              r7 = r7.default;
              r10 = r7.scan;
              r8 = "media.scan";
              r7 = "fs.scanFile";
              r7 = Reflect.apply(r11, r0, [r7, r8, r10]);
              r1.scanFile = r7;
              r7 = r3[12];
              r7 = Reflect.apply(r4, r0, [r7]);
              r10 = r7.deprecatedAlias;
              r8 = "fs.ls(path, {stats: true})";
              r7 = "fs.lstat";
              r5 = make8208(r5);
              r5 = Reflect.apply(r10, r0, [r7, r8, r5]);
              r1.lstat = r5;
              r5 = r3[12];
              r5 = Reflect.apply(r4, r0, [r5]);
              r8 = r5.deprecatedAlias;
              r7 = "fs.appGroupDir";
              r5 = "fs.pathForAppGroup";
              r5 = Reflect.apply(r8, r0, [r5, r7, r9]);
              r1.pathForAppGroup = r5;
              r3 = r3[12];
              r3 = Reflect.apply(r4, r0, [r3]);
              r5 = r3.deprecatedAlias;
              r4 = "fs.appGroupDirSync";
              r3 = "fs.syncPathAppGroup";
              r3 = Reflect.apply(r5, r0, [r3, r4, r6]);
              r1.syncPathAppGroup = r3;
              r2.default = r1;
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

  // F8169 · normalizeStat
  function make8169(env) {
    return H.capture(function normalizeStat(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r2 = r4.created;
      r0 = void 0;
      r3 = null;
      if (!(r2 === r0)) {
        r2 = r4.created;
        r3 = null;
        if (!(r2 === r3)) {
          r2 = globalThis;
          r5 = H.globalValue("Number");
          r2 = r4.created;
          r3 = Reflect.apply(r5, r0, [r2]);
        }
      }
      r2 = {};
      r9 = r2;
      r8 = r4;
      r5 = H.spread(r9, r8);
      r5 = globalThis;
      r7 = H.globalValue("Number");
      r6 = r4.size;
      r6 = Reflect.apply(r7, r0, [r6]);
      H.own(r2, "size", r6);
      r5 = H.globalValue("Number");
      r4 = r4.lastModified;
      r4 = Reflect.apply(r5, r0, [r4]);
      H.own(r2, "lastModified", r4);
      H.own(r2, "created", r3);
      return r2;
    }, env);
  }

  // F8170 · normalizeDf
  function make8170(env) {
    return H.capture(function normalizeDf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r0 = {};
              r4 = globalThis;
              r2 = H.globalValue("Object");
              r1 = r2.keys;
              r1 = Reflect.apply(r1, r2, [r5]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 31:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r1) { block = 73; continue; }
              handler = 66;
              r8 = H.globalValue("Number");
              r6 = r5[r7];
              r6 = Reflect.apply(r8, r1, [r6]);
              r0[r7] = r6;
              block = 31; continue;
            case 66:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 73:
              handler = -1;
              r1 = "internal_free";
              r1 = r1 in r0;
              if (!r1) { block = 137; continue; }
              r1 = "free";
              r1 = r1 in r0;
              if (r1) { block = 137; continue; }
              r1 = {free: null, total: null};
              r2 = r0.internal_free;
              r1.free = r2;
              r2 = r0.internal_total;
              r1.total = r2;
              r10 = r1;
              r9 = r0;
              r2 = H.spread(r10, r9);
              return r1;
            case 137:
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

  // F8171 · session
  function make8171(env) {
    return H.capture(function session(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r0 = env;
      r1 = r0[4];
      r3 = r1.default;
      r0 = r3.getSession;
      r3 = Reflect.apply(r0, r3, [r2]);
      r0 = r1.default;
      if (!(r3)) {
        r4 = r0.setSession;
        r3 = [];
        r3 = Reflect.apply(r4, r0, [r2, r3]);
        r4 = r1.default;
        r3 = void 0;
        r5 = [];
        r7 = r3;
        r6 = r2;
        r1 = Reflect.construct(r4, [r6, r5]);
        r1 = H.isObject(r1) ? r1 : r3;
        return r1;
      }
      r1 = void 0;
      r7 = r1;
      r6 = r2;
      r0 = Reflect.construct(r0, [r6]);
      r0 = H.isObject(r0) ? r0 : r1;
      return r0;
    }, env);
  }

  // F8172 · asset
  function make8172(env) {
    return H.capture(function asset(arg1) {
      return "bundle-assets://" + arg1;
    }, env);
  }

  // F8173 · resource
  function make8173(env) {
    return H.capture(function resource(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      if (!(!(typeof r5 === "string"))) {
        r2 = new RegExp("^[^/]+\\/[^/]+$", "");
        r1 = r2.test;
        r1 = Reflect.apply(r1, r2, [r5]);
        if (r1) {
          r1 = "bundle-res://";
          r1 = r1 + r5;
          return r1;
        }
      }
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[9];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r3 = r1.addCode;
      r1 = globalThis;
      r2 = H.globalValue("TypeError");
      r4 = H.globalValue("String");
      r6 = Reflect.apply(r4, r0, [r5]);
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r4 = "\"";
      r1 = "A resource is named \"<type>/<name>\", such as \"raw/sample\", not \"";
      r8 = Reflect.apply(r5, r1, [r6, r4]);
      r4 = void 0;
      r9 = r4;
      r1 = Reflect.construct(r2, [r8]);
      r2 = "EINVAL";
      r1 = H.isObject(r1) ? r1 : r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      throw r1;
    }, env);
  }

  // F8174 · createFile
  function make8174(env) {
    return H.capture(function createFile(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arguments[2];
            r0 = void 0;
            if (!(r6 === r0)) { block = 15; continue; }
            r6 = "utf8";
          case 15:
            r7 = env;
            r5 = H.scope(null);
            r9 = arg1;
            r5[0] = r0;
            if (!(typeof r9 === "string")) { block = 1035; continue; }
            r18 = r7[0];
            r8 = r7[1];
            r4 = r8[10];
            r4 = Reflect.apply(r18, r0, [r4]);
            r4 = r4.pathOf;
            r14 = Reflect.apply(r4, r0, [r9]);
            r2 = null;
            if (r6 === r2) { block = 122; continue; }
            if (!(typeof r6 === "object")) { block = 122; continue; }
            r4 = globalThis;
            r9 = H.globalValue("Array");
            r4 = r9.isArray;
            r4 = Reflect.apply(r4, r9, [r6]);
            if (r4) { block = 122; continue; }
            r4 = r6.encoding;
            r9 = [];
            r9[0] = r4;
            r9[1] = r6;
            block = 139; continue;
          case 122:
            r4 = [];
            r4[0] = r6;
            r6 = {};
            r4[1] = r6;
            r9 = r4;
          case 139:
            r6 = r9;
            r4 = H.begin(r6);
            r9 = r6;
            step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
            r10 = r4;
            r1 = r10 === r0;
            r16 = void 0;
            if (r1) { block = 167; continue; }
            r16 = r9;
          case 167:
            r9 = void 0;
            if (r1) { block = 197; continue; }
            step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
            r10 = r4;
            r3 = r10 === r0;
            r9 = void 0;
            r1 = r3;
            if (r3) { block = 197; continue; }
            r9 = r6;
            r1 = r3;
          case 197:
            r5[0] = r9;
            if (r1) { block = 207; continue; }
            H.close(r4, false);
          case 207:
            r15 = r7[11];
            r4 = "utf8";
            r6 = r4;
            if (r16 === r2) { block = 367; continue; }
            r6 = r4;
            if (r16 === r0) { block = 367; continue; }
            r4 = globalThis;
            r10 = H.globalValue("String");
            r11 = Reflect.apply(r10, r0, [r16]);
            r10 = r11.toLowerCase;
            r11 = Reflect.apply(r10, r11, []);
            r10 = r15.includes;
            r10 = Reflect.apply(r10, r15, [r11]);
            r6 = r11;
            if (r10) { block = 367; continue; }
            r10 = r8[9];
            r10 = Reflect.apply(r18, r0, [r10]);
            r11 = r10.addCode;
            r10 = H.globalValue("TypeError");
            r13 = r15.join;
            r12 = ", ";
            r15 = Reflect.apply(r13, r15, [r12]);
            r4 = H.globalValue("HermesInternal");
            r13 = r4.concat;
            r12 = "\", expected one of ";
            r4 = "Unsupported encoding \"";
            r26 = Reflect.apply(r13, r4, [r16, r12, r15]);
            r12 = void 0;
            r27 = r12;
            r4 = Reflect.construct(r10, [r26]);
            r10 = "EINVAL";
            r4 = H.isObject(r4) ? r4 : r12;
            r6 = Reflect.apply(r11, r0, [r10, r4]);
          case 367:
            r4 = globalThis;
            r10 = H.globalValue("Error");
            r1 = r6 instanceof r10;
            if (r1) { block = 1016; continue; }
            r17 = void 0;
            if (!r9) { block = 396; continue; }
            r17 = r9.protection;
          case 396:
            r9 = null;
            if (r17 === r0) { block = 519; continue; }
            r9 = null;
            if (r17 === r2) { block = 519; continue; }
            r15 = r7[14];
            r10 = r15.includes;
            r10 = Reflect.apply(r10, r15, [r17]);
            r9 = null;
            if (r10) { block = 519; continue; }
            r10 = r8[9];
            r10 = Reflect.apply(r18, r0, [r10]);
            r12 = r10.addCode;
            r11 = H.globalValue("TypeError");
            r13 = r15.join;
            r10 = ", ";
            r16 = Reflect.apply(r13, r15, [r10]);
            r10 = H.globalValue("HermesInternal");
            r15 = r10.concat;
            r13 = "\", expected one of ";
            r10 = "Unsupported protection \"";
            r26 = Reflect.apply(r15, r10, [r17, r13, r16]);
            r13 = void 0;
            r27 = r13;
            r10 = Reflect.construct(r11, [r26]);
            r11 = "EINVAL";
            r10 = H.isObject(r10) ? r10 : r13;
            r9 = Reflect.apply(r12, r0, [r11, r10]);
          case 519:
            if (r9) { block = 997; continue; }
            r17 = arg2;
            r10 = r8[8];
            r10 = Reflect.apply(r18, r0, [r10]);
            r10 = r10.isBinary;
            r10 = Reflect.apply(r10, r0, [r17]);
            if (!r10) { block = 562; continue; }
            r10 = "uri";
            if (!(r6 === r10)) { block = 884; continue; }
          case 562:
            r10 = "ascii";
            if (r6 === r10) { block = 757; continue; }
            if (!(typeof r17 === "string")) { block = 651; continue; }
            r10 = r8[7];
            r10 = Reflect.apply(r18, r0, [r10]);
            r10 = r10.requireNativeModule;
            r12 = Reflect.apply(r10, r0, []);
            r11 = r12.createFile;
            r13 = "uri";
            r10 = r17;
            if (!(r6 === r13)) { block = 639; continue; }
            r13 = r8[10];
            r13 = Reflect.apply(r18, r0, [r13]);
            r13 = r13.pathOf;
            r10 = Reflect.apply(r13, r0, [r17]);
          case 639:
            r10 = Reflect.apply(r11, r12, [r14, r10, r6]);
            block = 980; continue;
          case 651:
            r13 = H.globalValue("Promise");
            r12 = r13.reject;
            r11 = r8[9];
            r11 = Reflect.apply(r18, r0, [r11]);
            r16 = r11.addCode;
            r15 = H.globalValue("TypeError");
            r11 = H.globalValue("HermesInternal");
            r22 = r11.concat;
            r23 = "\"";
            r25 = "\", but it is \"";
            r27 = "\"data\" must be a String when encoding is \"";
            r24 = typeof r17;
            r26 = r6;
            r26 = Reflect.apply(r22, r27, [r26, r25, r24, r23]);
            r19 = void 0;
            r27 = r19;
            r11 = Reflect.construct(r15, [r26]);
            r15 = "EINVAL";
            r11 = H.isObject(r11) ? r11 : r19;
            r11 = Reflect.apply(r16, r0, [r15, r11]);
            r11 = Reflect.apply(r12, r13, [r11]);
            return r11;
          case 757:
            r12 = H.globalValue("Array");
            r11 = r12.isArray;
            r11 = Reflect.apply(r11, r12, [r17]);
            if (r11) { block = 849; continue; }
            r13 = H.globalValue("Promise");
            r12 = r13.reject;
            r11 = r8[9];
            r11 = Reflect.apply(r18, r0, [r11]);
            r16 = r11.addCode;
            r15 = H.globalValue("TypeError");
            r19 = void 0;
            r26 = "`data` of ASCII file must be an array with 0..255 numbers";
            r27 = r19;
            r11 = Reflect.construct(r15, [r26]);
            r15 = "EINVAL";
            r11 = H.isObject(r11) ? r11 : r19;
            r11 = Reflect.apply(r16, r0, [r15, r11]);
            r11 = Reflect.apply(r12, r13, [r11]);
            return r11;
          case 849:
            r11 = r8[7];
            r11 = Reflect.apply(r18, r0, [r11]);
            r11 = r11.requireNativeModule;
            r12 = Reflect.apply(r11, r0, []);
            r11 = r12.createFileASCII;
            r10 = Reflect.apply(r11, r12, [r14, r17]);
            block = 980; continue;
          case 884:
            r11 = r8[7];
            r11 = Reflect.apply(r18, r0, [r11]);
            r11 = r11.requireNativeModule;
            r13 = Reflect.apply(r11, r0, []);
            r12 = r13.createFile;
            r11 = r7[2];
            r15 = r11.default;
            r11 = r15.encode;
            r16 = r8[8];
            r16 = Reflect.apply(r18, r0, [r16]);
            r16 = r16.binaryStringOfBytes;
            r8 = r8[8];
            r8 = Reflect.apply(r18, r0, [r8]);
            r8 = r8.uint8Of;
            r8 = Reflect.apply(r8, r0, [r17]);
            r8 = Reflect.apply(r16, r0, [r8]);
            r11 = Reflect.apply(r11, r15, [r8]);
            r8 = "base64";
            r10 = Reflect.apply(r12, r13, [r14, r11, r8]);
          case 980:
            r8 = r10.then;
            r5 = make21263(r5);
            r5 = Reflect.apply(r8, r10, [r5]);
            return r5;
          case 997:
            r8 = H.globalValue("Promise");
            r5 = r8.reject;
            r5 = Reflect.apply(r5, r8, [r9]);
            return r5;
          case 1016:
            r5 = H.globalValue("Promise");
            r4 = r5.reject;
            r4 = Reflect.apply(r4, r5, [r6]);
            return r4;
          case 1035:
            r4 = globalThis;
            r6 = H.globalValue("Promise");
            r5 = r6.reject;
            r8 = r7[13];
            if (typeof r8 === "function") { block = 1071; continue; }
            r26 = "Trying to call a non-function";
            r8 = H.invalid(r26);
          case 1071:
            r8 = r7[0];
            r7 = r7[1];
            r7 = r7[9];
            r7 = Reflect.apply(r8, r0, [r7]);
            r8 = r7.addCode;
            r7 = H.globalValue("TypeError");
            r9 = void 0;
            r26 = "Missing argument \"path\" ";
            r27 = r9;
            r4 = Reflect.construct(r7, [r26]);
            r7 = "EINVAL";
            r4 = H.isObject(r4) ? r4 : r9;
            r4 = Reflect.apply(r8, r0, [r7, r4]);
            r4 = Reflect.apply(r5, r6, [r4]);
            return r4;
        }
      }
    }, env);
  }

  // F8175 · writeStream
  function make8175(env) {
    return H.capture(function writeStream(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = arguments[1];
            r0 = void 0;
            if (!(r12 === r0)) { block = 15; continue; }
            r12 = "utf8";
          case 15:
            r4 = arguments[2];
            if (!(r4 === r0)) { block = 24; continue; }
            r4 = false;
          case 24:
            r7 = env;
            r5 = H.scope(env);
            r10 = arg1;
            r5[0] = r4;
            r5[1] = r0;
            if (!(typeof r10 === "string")) { block = 491; continue; }
            r9 = r7[0];
            r8 = r7[1];
            r6 = r8[10];
            r6 = Reflect.apply(r9, r0, [r6]);
            r6 = r6.pathOf;
            r11 = Reflect.apply(r6, r0, [r10]);
            r10 = {append: null};
            r10.append = r4;
            r3 = null;
            if (r12 === r3) { block = 142; continue; }
            if (!(typeof r12 === "object")) { block = 142; continue; }
            r4 = globalThis;
            r6 = H.globalValue("Array");
            r4 = r6.isArray;
            r4 = Reflect.apply(r4, r6, [r12]);
            if (r4) { block = 142; continue; }
            r4 = r12.encoding;
            r6 = [];
            r6[0] = r4;
            r6[1] = r12;
            block = 157; continue;
          case 142:
            r4 = [];
            r4[0] = r12;
            r4[1] = r10;
            r6 = r4;
          case 157:
            r10 = r6;
            r4 = H.begin(r10);
            r6 = r10;
            step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
            r12 = r4;
            r1 = r12 === r0;
            r18 = void 0;
            if (r1) { block = 185; continue; }
            r18 = r6;
          case 185:
            r5[1] = r18;
            r6 = void 0;
            if (r1) { block = 219; continue; }
            step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
            r12 = r4;
            r2 = r12 === r0;
            r6 = void 0;
            r1 = r2;
            if (r2) { block = 219; continue; }
            r6 = r10;
            r1 = r2;
          case 219:
            if (r1) { block = 225; continue; }
            H.close(r4, false);
          case 225:
            r4 = globalThis;
            r10 = H.globalValue("Boolean");
            r6 = r6.append;
            r10 = Reflect.apply(r10, r0, [r6]);
            r5[0] = r10;
            r16 = r7[10];
            r12 = "utf8";
            r6 = r12;
            if (r18 === r3) { block = 406; continue; }
            r6 = r12;
            if (r18 === r0) { block = 406; continue; }
            r12 = H.globalValue("String");
            r13 = Reflect.apply(r12, r0, [r18]);
            r12 = r13.toLowerCase;
            r13 = Reflect.apply(r12, r13, []);
            r12 = r16.includes;
            r12 = Reflect.apply(r12, r16, [r13]);
            r6 = r13;
            if (r12) { block = 406; continue; }
            r12 = r8[9];
            r12 = Reflect.apply(r9, r0, [r12]);
            r14 = r12.addCode;
            r13 = H.globalValue("TypeError");
            r15 = r16.join;
            r12 = ", ";
            r17 = Reflect.apply(r15, r16, [r12]);
            r12 = H.globalValue("HermesInternal");
            r16 = r12.concat;
            r15 = "\", expected one of ";
            r12 = "Unsupported encoding \"";
            r21 = Reflect.apply(r16, r12, [r18, r15, r17]);
            r15 = void 0;
            r22 = r15;
            r12 = Reflect.construct(r13, [r21]);
            r13 = "EINVAL";
            r12 = H.isObject(r12) ? r12 : r15;
            r6 = Reflect.apply(r14, r0, [r13, r12]);
          case 406:
            r5[1] = r6;
            r12 = H.globalValue("Error");
            r3 = r6 instanceof r12;
            if (r3) { block = 472; continue; }
            r8 = r8[7];
            r8 = Reflect.apply(r9, r0, [r8]);
            r8 = r8.requireNativeModule;
            r9 = Reflect.apply(r8, r0, []);
            r8 = r9.writeStream;
            r9 = Reflect.apply(r8, r9, [r11, r6, r10]);
            r8 = r9.then;
            r5 = make21264(r5);
            r5 = Reflect.apply(r8, r9, [r5]);
            return r5;
          case 472:
            r5 = H.globalValue("Promise");
            r4 = r5.reject;
            r4 = Reflect.apply(r4, r5, [r6]);
            return r4;
          case 491:
            r4 = globalThis;
            r6 = H.globalValue("Promise");
            r5 = r6.reject;
            r8 = r7[13];
            if (typeof r8 === "function") { block = 527; continue; }
            r21 = "Trying to call a non-function";
            r8 = H.invalid(r21);
          case 527:
            r8 = r7[0];
            r7 = r7[1];
            r7 = r7[9];
            r7 = Reflect.apply(r8, r0, [r7]);
            r8 = r7.addCode;
            r7 = H.globalValue("TypeError");
            r9 = void 0;
            r21 = "Missing argument \"path\" ";
            r22 = r9;
            r4 = Reflect.construct(r7, [r21]);
            r7 = "EINVAL";
            r4 = H.isObject(r4) ? r4 : r9;
            r4 = Reflect.apply(r8, r0, [r7, r4]);
            r4 = Reflect.apply(r5, r6, [r4]);
            return r4;
        }
      }
    }, env);
  }

  // F8176 · readStream
  function make8176(env) {
    return H.capture(function readStream(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = arguments[1];
            r1 = void 0;
            if (!(r11 === r1)) { block = 15; continue; }
            r11 = "utf8";
          case 15:
            r5 = arguments[3];
            if (!(r5 === r1)) { block = 25; continue; }
            r5 = 10;
          case 25:
            r8 = env;
            r12 = arg1;
            if (!(typeof r12 === "string")) { block = 512; continue; }
            r6 = "";
            if (r12 === r6) { block = 512; continue; }
            r7 = arguments[2];
            r9 = r8[0];
            r6 = r8[1];
            r10 = r6[10];
            r10 = Reflect.apply(r9, r1, [r10]);
            r10 = r10.pathOf;
            r13 = Reflect.apply(r10, r1, [r12]);
            r10 = {bufferSize: null, tick: null};
            r10.bufferSize = r7;
            r10.tick = r5;
            r4 = null;
            if (r11 === r4) { block = 150; continue; }
            if (!(typeof r11 === "object")) { block = 150; continue; }
            r5 = globalThis;
            r7 = H.globalValue("Array");
            r5 = r7.isArray;
            r5 = Reflect.apply(r5, r7, [r11]);
            if (r5) { block = 150; continue; }
            r7 = r11.encoding;
            r5 = [];
            r5[0] = r7;
            r5[1] = r11;
            block = 165; continue;
          case 150:
            r7 = [];
            r7[0] = r11;
            r7[1] = r10;
            r5 = r7;
          case 165:
            r10 = r5;
            r7 = H.begin(r10);
            r5 = r10;
            step = H.next(r7); if (step) { r5 = step.value; } else { r7 = r5 = void 0; };
            r11 = r7;
            r2 = r11 === r1;
            r16 = void 0;
            if (r2) { block = 193; continue; }
            r16 = r5;
          case 193:
            r5 = void 0;
            if (r2) { block = 223; continue; }
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r11 = r7;
            r3 = r11 === r1;
            r5 = void 0;
            r2 = r3;
            if (r3) { block = 223; continue; }
            r5 = r10;
            r2 = r3;
          case 223:
            if (r2) { block = 229; continue; }
            H.close(r7, false);
          case 229:
            r12 = r5.bufferSize;
            r7 = r5.tick;
            r0 = 10;
            r11 = r0;
            if (r7 === r1) { block = 270; continue; }
            r7 = r5.tick;
            r11 = r0;
            if (r7 === r4) { block = 270; continue; }
            r11 = r5.tick;
          case 270:
            r15 = r8[10];
            r5 = "utf8";
            r7 = r5;
            if (r16 === r4) { block = 430; continue; }
            r7 = r5;
            if (r16 === r1) { block = 430; continue; }
            r5 = globalThis;
            r10 = H.globalValue("String");
            r14 = Reflect.apply(r10, r1, [r16]);
            r10 = r14.toLowerCase;
            r14 = Reflect.apply(r10, r14, []);
            r10 = r15.includes;
            r10 = Reflect.apply(r10, r15, [r14]);
            r7 = r14;
            if (r10) { block = 430; continue; }
            r6 = r6[9];
            r6 = Reflect.apply(r9, r1, [r6]);
            r9 = r6.addCode;
            r6 = H.globalValue("TypeError");
            r14 = r15.join;
            r10 = ", ";
            r15 = Reflect.apply(r14, r15, [r10]);
            r5 = H.globalValue("HermesInternal");
            r14 = r5.concat;
            r10 = "\", expected one of ";
            r5 = "Unsupported encoding \"";
            r20 = Reflect.apply(r14, r5, [r16, r10, r15]);
            r10 = void 0;
            r21 = r10;
            r5 = Reflect.construct(r6, [r20]);
            r6 = "EINVAL";
            r5 = H.isObject(r5) ? r5 : r10;
            r7 = Reflect.apply(r9, r1, [r6, r5]);
          case 430:
            r5 = globalThis;
            r6 = H.globalValue("Error");
            r4 = r7 instanceof r6;
            r6 = H.globalValue("Promise");
            if (r4) { block = 499; continue; }
            r9 = r6.resolve;
            r5 = r8[3];
            r5 = r5.default;
            r10 = void 0;
            r21 = r10;
            r20 = r13;
            r19 = r7;
            r18 = r12;
            r17 = r11;
            r5 = Reflect.construct(r5, [r20, r19, r18, r17]);
            r5 = H.isObject(r5) ? r5 : r10;
            r5 = Reflect.apply(r9, r6, [r5]);
            return r5;
          case 499:
            r5 = r6.reject;
            r5 = Reflect.apply(r5, r6, [r7]);
            return r5;
          case 512:
            r5 = globalThis;
            r7 = H.globalValue("Promise");
            r6 = r7.reject;
            r9 = r8[13];
            if (typeof r9 === "function") { block = 548; continue; }
            r20 = "Trying to call a non-function";
            r9 = H.invalid(r20);
          case 548:
            r9 = r8[0];
            r8 = r8[1];
            r8 = r8[9];
            r8 = Reflect.apply(r9, r1, [r8]);
            r9 = r8.addCode;
            r8 = H.globalValue("TypeError");
            r10 = void 0;
            r20 = "Missing argument \"path\" ";
            r21 = r10;
            r5 = Reflect.construct(r8, [r20]);
            r8 = "EINVAL";
            r5 = H.isObject(r5) ? r5 : r10;
            r5 = Reflect.apply(r9, r1, [r8, r5]);
            r5 = Reflect.apply(r6, r7, [r5]);
            return r5;
        }
      }
    }, env);
  }

  // F8177 · mkdir
  function make8177(env) {
    return H.capture(function mkdir(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = null;
      }
      r5 = env;
      r2 = H.scope(null);
      r8 = arg1;
      r2[0] = r4;
      if (!(!(typeof r8 === "string"))) {
        r6 = r5[0];
        r3 = r5[1];
        r7 = r3[10];
        r7 = Reflect.apply(r6, r0, [r7]);
        r7 = r7.pathOf;
        r7 = Reflect.apply(r7, r0, [r8]);
        r14 = void 0;
        if (r4) {
          r14 = r4.protection;
        }
        r1 = null;
        r4 = null;
        if (!(r14 === r0)) {
          r4 = null;
          if (!(r14 === r1)) {
            r13 = r5[14];
            r8 = r13.includes;
            r8 = Reflect.apply(r8, r13, [r14]);
            r4 = null;
            if (!(r8)) {
              r8 = r3[9];
              r8 = Reflect.apply(r6, r0, [r8]);
              r10 = r8.addCode;
              r8 = globalThis;
              r9 = H.globalValue("TypeError");
              r12 = r13.join;
              r11 = ", ";
              r13 = Reflect.apply(r12, r13, [r11]);
              r8 = H.globalValue("HermesInternal");
              r12 = r8.concat;
              r11 = "\", expected one of ";
              r8 = "Unsupported protection \"";
              r17 = Reflect.apply(r12, r8, [r14, r11, r13]);
              r11 = void 0;
              r18 = r11;
              r8 = Reflect.construct(r9, [r17]);
              r9 = "EINVAL";
              r8 = H.isObject(r8) ? r8 : r11;
              r4 = Reflect.apply(r10, r0, [r9, r8]);
            }
          }
        }
        if (!(r4)) {
          r3 = r3[7];
          r3 = Reflect.apply(r6, r0, [r3]);
          r3 = r3.requireNativeModule;
          r6 = Reflect.apply(r3, r0, []);
          r3 = r6.mkdir;
          r6 = Reflect.apply(r3, r6, [r7]);
          r3 = r6.then;
          r2 = make21265(r2);
          r2 = Reflect.apply(r3, r6, [r2]);
          return r2;
        }
        r2 = globalThis;
        r3 = H.globalValue("Promise");
        r2 = r3.reject;
        r2 = Reflect.apply(r2, r3, [r4]);
        return r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Promise");
      r3 = r4.reject;
      r6 = r5[13];
      if (!(typeof r6 === "function")) {
        r17 = "Trying to call a non-function";
        r6 = H.invalid(r17);
      }
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[9];
      r5 = Reflect.apply(r6, r0, [r5]);
      r6 = r5.addCode;
      r5 = H.globalValue("TypeError");
      r7 = void 0;
      r17 = "Missing argument \"path\" ";
      r18 = r7;
      r2 = Reflect.construct(r5, [r17]);
      r5 = "EINVAL";
      r2 = H.isObject(r2) ? r2 : r7;
      r2 = Reflect.apply(r6, r0, [r5, r2]);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F8178 · readFile
  function make8178(env) {
    return H.capture(function readFile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arguments[1];
            r0 = void 0;
            if (!(r10 === r0)) { block = 15; continue; }
            r10 = "utf8";
          case 15:
            r6 = arguments[2];
            if (!(r6 === r0)) { block = 24; continue; }
            r6 = null;
          case 24:
            r7 = env;
            r5 = arg1;
            if (!(typeof r5 === "string")) { block = 592; continue; }
            r9 = r7[0];
            r8 = r7[1];
            r4 = r8[10];
            r4 = Reflect.apply(r9, r0, [r4]);
            r4 = r4.pathOf;
            r11 = Reflect.apply(r4, r0, [r5]);
            r3 = null;
            if (r10 === r3) { block = 121; continue; }
            if (!(typeof r10 === "object")) { block = 121; continue; }
            r4 = globalThis;
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r4 = Reflect.apply(r4, r5, [r10]);
            if (r4) { block = 121; continue; }
            r4 = r10.encoding;
            r5 = [];
            r5[0] = r4;
            r5[1] = r10;
            block = 141; continue;
          case 121:
            r4 = [];
            r4[0] = r10;
            if (r6) { block = 134; continue; }
            r6 = {};
          case 134:
            r4[1] = r6;
            r5 = r4;
          case 141:
            r6 = r5;
            r4 = H.begin(r6);
            r5 = r6;
            step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
            r10 = r4;
            r1 = r10 === r0;
            r16 = void 0;
            if (r1) { block = 169; continue; }
            r16 = r5;
          case 169:
            r5 = void 0;
            if (r1) { block = 199; continue; }
            step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
            r10 = r4;
            r2 = r10 === r0;
            r5 = void 0;
            r1 = r2;
            if (r2) { block = 199; continue; }
            r5 = r6;
            r1 = r2;
          case 199:
            if (r1) { block = 205; continue; }
            H.close(r4, false);
          case 205:
            r15 = r7[12];
            r4 = "utf8";
            r6 = r4;
            if (r16 === r3) { block = 365; continue; }
            r6 = r4;
            if (r16 === r0) { block = 365; continue; }
            r4 = globalThis;
            r10 = H.globalValue("String");
            r12 = Reflect.apply(r10, r0, [r16]);
            r10 = r12.toLowerCase;
            r12 = Reflect.apply(r10, r12, []);
            r10 = r15.includes;
            r10 = Reflect.apply(r10, r15, [r12]);
            r6 = r12;
            if (r10) { block = 365; continue; }
            r10 = r8[9];
            r10 = Reflect.apply(r9, r0, [r10]);
            r12 = r10.addCode;
            r10 = H.globalValue("TypeError");
            r14 = r15.join;
            r13 = ", ";
            r15 = Reflect.apply(r14, r15, [r13]);
            r4 = H.globalValue("HermesInternal");
            r14 = r4.concat;
            r13 = "\", expected one of ";
            r4 = "Unsupported encoding \"";
            r19 = Reflect.apply(r14, r4, [r16, r13, r15]);
            r13 = void 0;
            r20 = r13;
            r4 = Reflect.construct(r10, [r19]);
            r10 = "EINVAL";
            r4 = H.isObject(r4) ? r4 : r13;
            r6 = Reflect.apply(r12, r0, [r10, r4]);
          case 365:
            r4 = globalThis;
            r10 = H.globalValue("Error");
            r3 = r6 instanceof r10;
            if (r3) { block = 573; continue; }
            r10 = "bytes";
            if (r6 === r10) { block = 504; continue; }
            r10 = r8[7];
            r10 = Reflect.apply(r9, r0, [r10]);
            r10 = r10.requireNativeModule;
            r13 = Reflect.apply(r10, r0, []);
            r12 = r13.readFile;
            r14 = H.globalValue("Boolean");
            r10 = r5.transform;
            r10 = Reflect.apply(r14, r0, [r10]);
            r15 = Reflect.apply(r12, r13, [r11, r6, r10]);
            r10 = "ascii";
            r3 = r6 === r10;
            if (r3) { block = 468; continue; }
            r12 = r15.then;
            r10 = r7[16];
            r10 = Reflect.apply(r12, r15, [r10]);
            block = 502; continue;
          case 468:
            r12 = r15;
            if (!r3) { block = 499; continue; }
            r14 = r15.then;
            r13 = r8[8];
            r13 = Reflect.apply(r9, r0, [r13]);
            r13 = r13.toUnsignedBytes;
            r12 = Reflect.apply(r14, r15, [r13]);
          case 499:
            r10 = r12;
          case 502:
            return r10;
          case 504:
            r8 = r8[7];
            r8 = Reflect.apply(r9, r0, [r8]);
            r8 = r8.requireNativeModule;
            r10 = Reflect.apply(r8, r0, []);
            r9 = r10.readFile;
            r8 = H.globalValue("Boolean");
            r5 = r5.transform;
            r8 = Reflect.apply(r8, r0, [r5]);
            r5 = "base64";
            r9 = Reflect.apply(r9, r10, [r11, r5, r8]);
            r8 = r9.then;
            r5 = make21266(r7);
            r5 = Reflect.apply(r8, r9, [r5]);
            return r5;
          case 573:
            r5 = H.globalValue("Promise");
            r4 = r5.reject;
            r4 = Reflect.apply(r4, r5, [r6]);
            return r4;
          case 592:
            r4 = globalThis;
            r6 = H.globalValue("Promise");
            r5 = r6.reject;
            r8 = r7[13];
            if (typeof r8 === "function") { block = 628; continue; }
            r19 = "Trying to call a non-function";
            r8 = H.invalid(r19);
          case 628:
            r8 = r7[0];
            r7 = r7[1];
            r7 = r7[9];
            r7 = Reflect.apply(r8, r0, [r7]);
            r8 = r7.addCode;
            r7 = H.globalValue("TypeError");
            r9 = void 0;
            r19 = "Missing argument \"path\" ";
            r20 = r9;
            r4 = Reflect.construct(r7, [r19]);
            r7 = "EINVAL";
            r4 = H.isObject(r4) ? r4 : r9;
            r4 = Reflect.apply(r8, r0, [r7, r4]);
            r4 = Reflect.apply(r5, r6, [r4]);
            return r4;
        }
      }
    }, env);
  }

  // F8179 · textOf
  function make8179(env) {
    return H.capture(function textOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("Array");
      r1 = r3.isArray;
      r3 = Reflect.apply(r1, r3, [r2]);
      r1 = r2;
      if (r3) {
        r3 = r2.length;
        r0 = 1;
        r1 = r2;
        if (!(!(r3 === r0))) {
          r3 = r2[0];
          r1 = r2;
          if (!(!(typeof r3 === "string"))) {
            r1 = r2[0];
          }
        }
      }
      return r1;
    }, env);
  }

  // F8180 · read
  function make8180(env) {
    return H.capture(function read(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r10 = arguments[1];
      r2 = void 0;
      if (!(!(r10 === r2))) {
        r10 = null;
      }
      r8 = env;
      r9 = H.scope(env);
      r7 = arg1;
      r9[0] = r2;
      if (!(!(typeof r7 === "string"))) {
        r11 = r8[0];
        r6 = r8[1];
        r5 = r6[10];
        r5 = Reflect.apply(r11, r2, [r5]);
        r5 = r5.pathOf;
        r15 = Reflect.apply(r5, r2, [r7]);
        if (!(r10)) {
          r10 = {};
        }
        r18 = r10.encoding;
        r17 = r8[12];
        r5 = "utf8";
        r3 = null;
        r7 = r5;
        if (!(r18 === r3)) {
          r7 = r5;
          if (!(r18 === r2)) {
            r5 = globalThis;
            r12 = H.globalValue("String");
            r13 = Reflect.apply(r12, r2, [r18]);
            r12 = r13.toLowerCase;
            r13 = Reflect.apply(r12, r13, []);
            r12 = r17.includes;
            r12 = Reflect.apply(r12, r17, [r13]);
            r7 = r13;
            if (!(r12)) {
              r12 = r6[9];
              r12 = Reflect.apply(r11, r2, [r12]);
              r13 = r12.addCode;
              r12 = H.globalValue("TypeError");
              r16 = r17.join;
              r14 = ", ";
              r17 = Reflect.apply(r16, r17, [r14]);
              r5 = H.globalValue("HermesInternal");
              r16 = r5.concat;
              r14 = "\", expected one of ";
              r5 = "Unsupported encoding \"";
              r21 = Reflect.apply(r16, r5, [r18, r14, r17]);
              r14 = void 0;
              r22 = r14;
              r5 = Reflect.construct(r12, [r21]);
              r12 = "EINVAL";
              r5 = H.isObject(r5) ? r5 : r14;
              r7 = Reflect.apply(r13, r2, [r12, r5]);
            }
          }
        }
        r9[0] = r7;
        r5 = globalThis;
        r12 = H.globalValue("Error");
        r4 = r7 instanceof r12;
        if (!(r4)) {
          r12 = r10.position;
          r0 = 0;
          r14 = 0;
          if (!(r12 === r2)) {
            r12 = r10.position;
            r14 = 0;
            if (!(r12 === r3)) {
              r14 = r10.position;
            }
          }
          r12 = r10.length;
          r1 = -1;
          r13 = r1;
          if (!(r12 === r2)) {
            r12 = r10.length;
            r13 = r1;
            if (!(r12 === r3)) {
              r13 = r10.length;
            }
          }
          r3 = r13 !== r1;
          if (r3) {
            r10 = typeof r13 === "number";
            if (!(!(typeof r13 === "number"))) {
              r16 = H.globalValue("Number");
              r12 = r16.isInteger;
              r10 = Reflect.apply(r12, r16, [r13]);
            }
            if (r10) {
              r10 = r13 >= r0;
            }
            r3 = !r10;
          }
          r10 = typeof r14 === "number";
          if (!(!(typeof r14 === "number"))) {
            r16 = H.globalValue("Number");
            r12 = r16.isInteger;
            r10 = Reflect.apply(r12, r16, [r14]);
          }
          if (r10) {
            r10 = r14 >= r0;
          }
          if (r10) {
            if (!(r3)) {
              r10 = r6[7];
              r10 = Reflect.apply(r11, r2, [r10]);
              r10 = r10.requireNativeModule;
              r12 = Reflect.apply(r10, r2, []);
              r10 = r12.readRange;
              r12 = Reflect.apply(r10, r12, [r15, r14, r13]);
              r10 = r12.then;
              r9 = make21267(r9);
              r9 = Reflect.apply(r10, r12, [r9]);
              return r9;
            }
          }
          r10 = H.globalValue("Promise");
          r9 = r10.reject;
          r6 = r6[9];
          r6 = Reflect.apply(r11, r2, [r6]);
          r12 = r6.addCode;
          r11 = H.globalValue("TypeError");
          r13 = void 0;
          r21 = "\"position\" and \"length\" must be whole numbers, 0 or more";
          r22 = r13;
          r6 = Reflect.construct(r11, [r21]);
          r11 = "EINVAL";
          r6 = H.isObject(r6) ? r6 : r13;
          r6 = Reflect.apply(r12, r2, [r11, r6]);
          r6 = Reflect.apply(r9, r10, [r6]);
          return r6;
        }
        r6 = H.globalValue("Promise");
        r5 = r6.reject;
        r5 = Reflect.apply(r5, r6, [r7]);
        return r5;
      }
      r5 = globalThis;
      r7 = H.globalValue("Promise");
      r6 = r7.reject;
      r9 = r8[13];
      if (!(typeof r9 === "function")) {
        r21 = "Trying to call a non-function";
        r9 = H.invalid(r21);
      }
      r9 = r8[0];
      r8 = r8[1];
      r8 = r8[9];
      r8 = Reflect.apply(r9, r2, [r8]);
      r9 = r8.addCode;
      r8 = H.globalValue("TypeError");
      r10 = void 0;
      r21 = "Missing argument \"path\" ";
      r22 = r10;
      r5 = Reflect.construct(r8, [r21]);
      r8 = "EINVAL";
      r5 = H.isObject(r5) ? r5 : r10;
      r5 = Reflect.apply(r9, r2, [r8, r5]);
      r5 = Reflect.apply(r6, r7, [r5]);
      return r5;
    }, env);
  }

  // F8181 · write
  function make8181(env) {
    return H.capture(function write(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arguments[2];
            r1 = void 0;
            if (!(r9 === r1)) { block = 11; continue; }
            r9 = null;
          case 11:
            r7 = env;
            r6 = arg1;
            if (!(typeof r6 === "string")) { block = 882; continue; }
            r8 = r7[0];
            r5 = r7[1];
            r4 = r5[10];
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.pathOf;
            r11 = Reflect.apply(r4, r1, [r6]);
            if (r9) { block = 58; continue; }
            r9 = {};
          case 58:
            r16 = r9.encoding;
            r15 = r7[10];
            r4 = "utf8";
            r3 = null;
            r6 = r4;
            if (r16 === r3) { block = 226; continue; }
            r6 = r4;
            if (r16 === r1) { block = 226; continue; }
            r4 = globalThis;
            r10 = H.globalValue("String");
            r12 = Reflect.apply(r10, r1, [r16]);
            r10 = r12.toLowerCase;
            r12 = Reflect.apply(r10, r12, []);
            r10 = r15.includes;
            r10 = Reflect.apply(r10, r15, [r12]);
            r6 = r12;
            if (r10) { block = 226; continue; }
            r10 = r5[9];
            r10 = Reflect.apply(r8, r1, [r10]);
            r12 = r10.addCode;
            r10 = H.globalValue("TypeError");
            r14 = r15.join;
            r13 = ", ";
            r15 = Reflect.apply(r14, r15, [r13]);
            r4 = H.globalValue("HermesInternal");
            r14 = r4.concat;
            r13 = "\", expected one of ";
            r4 = "Unsupported encoding \"";
            r23 = Reflect.apply(r14, r4, [r16, r13, r15]);
            r13 = void 0;
            r24 = r13;
            r4 = Reflect.construct(r10, [r23]);
            r10 = "EINVAL";
            r4 = H.isObject(r4) ? r4 : r13;
            r6 = Reflect.apply(r12, r1, [r10, r4]);
          case 226:
            r4 = globalThis;
            r10 = H.globalValue("Error");
            r2 = r6 instanceof r10;
            if (r2) { block = 863; continue; }
            r10 = r9.position;
            r2 = r10 === r1;
            if (r2) { block = 265; continue; }
            r10 = r9.position;
            r2 = r10 === r3;
          case 265:
            r10 = -1;
            if (r2) { block = 279; continue; }
            r10 = r9.position;
          case 279:
            if (r2) { block = 397; continue; }
            r9 = typeof r10 === "number";
            if (!(typeof r10 === "number")) { block = 312; continue; }
            r13 = H.globalValue("Number");
            r12 = r13.isInteger;
            r9 = Reflect.apply(r12, r13, [r10]);
          case 312:
            if (!r9) { block = 321; continue; }
            r0 = 0;
            r9 = r10 >= r0;
          case 321:
            if (r9) { block = 397; continue; }
            r13 = H.globalValue("Promise");
            r12 = r13.reject;
            r9 = r5[9];
            r9 = Reflect.apply(r8, r1, [r9]);
            r15 = r9.addCode;
            r14 = H.globalValue("TypeError");
            r16 = void 0;
            r23 = "\"position\" must be a whole number, 0 or more";
            r24 = r16;
            r9 = Reflect.construct(r14, [r23]);
            r14 = "EINVAL";
            r9 = H.isObject(r9) ? r9 : r16;
            r9 = Reflect.apply(r15, r1, [r14, r9]);
            r9 = Reflect.apply(r12, r13, [r9]);
            return r9;
          case 397:
            r16 = arg2;
            r9 = r5[8];
            r9 = Reflect.apply(r8, r1, [r9]);
            r9 = r9.isBinary;
            r9 = Reflect.apply(r9, r1, [r16]);
            if (r9) { block = 735; continue; }
            r9 = "ascii";
            if (r6 === r9) { block = 615; continue; }
            if (!(typeof r16 === "string")) { block = 523; continue; }
            r12 = "base64";
            r9 = r16;
            if (r6 === r12) { block = 518; continue; }
            r12 = r7[2];
            r14 = r12.default;
            r13 = r14.encode;
            r12 = r5[8];
            r12 = Reflect.apply(r8, r1, [r12]);
            r15 = r12.binaryStringOfBytes;
            r12 = r5[8];
            r12 = Reflect.apply(r8, r1, [r12]);
            r12 = r12.bytesOfUtf8;
            r12 = Reflect.apply(r12, r1, [r16]);
            r12 = Reflect.apply(r15, r1, [r12]);
            r9 = Reflect.apply(r13, r14, [r12]);
          case 518:
            block = 795; continue;
          case 523:
            r12 = r5[9];
            r12 = Reflect.apply(r8, r1, [r12]);
            r14 = r12.addCode;
            r13 = H.globalValue("TypeError");
            r12 = H.globalValue("HermesInternal");
            r19 = r12.concat;
            r20 = "\"";
            r22 = "\", but it is \"";
            r24 = "\"data\" must be a String when encoding is \"";
            r21 = typeof r16;
            r23 = r6;
            r23 = Reflect.apply(r19, r24, [r23, r22, r21, r20]);
            r15 = void 0;
            r24 = r15;
            r12 = Reflect.construct(r13, [r23]);
            r13 = "EINVAL";
            r12 = H.isObject(r12) ? r12 : r15;
            r9 = Reflect.apply(r14, r1, [r13, r12]);
            block = 795; continue;
          case 615:
            r13 = H.globalValue("Array");
            r12 = r13.isArray;
            r12 = Reflect.apply(r12, r13, [r16]);
            if (r12) { block = 690; continue; }
            r12 = r5[9];
            r12 = Reflect.apply(r8, r1, [r12]);
            r14 = r12.addCode;
            r13 = H.globalValue("TypeError");
            r15 = void 0;
            r23 = "\"data\" must be an Array when encoding is \"ascii\"";
            r24 = r15;
            r12 = Reflect.construct(r13, [r23]);
            r13 = "EINVAL";
            r12 = H.isObject(r12) ? r12 : r15;
            r12 = Reflect.apply(r14, r1, [r13, r12]);
            block = 730; continue;
          case 690:
            r13 = r7[2];
            r15 = r13.default;
            r14 = r15.encode;
            r13 = r5[8];
            r13 = Reflect.apply(r8, r1, [r13]);
            r13 = r13.binaryStringOfBytes;
            r13 = Reflect.apply(r13, r1, [r16]);
            r12 = Reflect.apply(r14, r15, [r13]);
          case 730:
            r9 = r12;
            block = 795; continue;
          case 735:
            r12 = r7[2];
            r14 = r12.default;
            r13 = r14.encode;
            r12 = r5[8];
            r12 = Reflect.apply(r8, r1, [r12]);
            r15 = r12.binaryStringOfBytes;
            r12 = r5[8];
            r12 = Reflect.apply(r8, r1, [r12]);
            r12 = r12.uint8Of;
            r12 = Reflect.apply(r12, r1, [r16]);
            r12 = Reflect.apply(r15, r1, [r12]);
            r9 = Reflect.apply(r13, r14, [r12]);
          case 795:
            r12 = H.globalValue("Error");
            r2 = r9 instanceof r12;
            if (r2) { block = 844; continue; }
            r5 = r5[7];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.requireNativeModule;
            r8 = Reflect.apply(r5, r1, []);
            r5 = r8.writeRange;
            r5 = Reflect.apply(r5, r8, [r11, r9, r10]);
            return r5;
          case 844:
            r8 = H.globalValue("Promise");
            r5 = r8.reject;
            r5 = Reflect.apply(r5, r8, [r9]);
            return r5;
          case 863:
            r5 = H.globalValue("Promise");
            r4 = r5.reject;
            r4 = Reflect.apply(r4, r5, [r6]);
            return r4;
          case 882:
            r4 = globalThis;
            r6 = H.globalValue("Promise");
            r5 = r6.reject;
            r8 = r7[13];
            if (typeof r8 === "function") { block = 918; continue; }
            r23 = "Trying to call a non-function";
            r8 = H.invalid(r23);
          case 918:
            r8 = r7[0];
            r7 = r7[1];
            r7 = r7[9];
            r7 = Reflect.apply(r8, r1, [r7]);
            r8 = r7.addCode;
            r7 = H.globalValue("TypeError");
            r9 = void 0;
            r23 = "Missing argument \"path\" ";
            r24 = r9;
            r4 = Reflect.construct(r7, [r23]);
            r7 = "EINVAL";
            r4 = H.isObject(r4) ? r4 : r9;
            r4 = Reflect.apply(r8, r1, [r7, r4]);
            r4 = Reflect.apply(r5, r6, [r4]);
            return r4;
        }
      }
    }, env);
  }

  // F8182 · writeFile
  function make8182(env) {
    return H.capture(function writeFile(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arguments[2];
            r0 = void 0;
            if (!(r9 === r0)) { block = 15; continue; }
            r9 = "utf8";
          case 15:
            r6 = arguments[3];
            if (!(r6 === r0)) { block = 24; continue; }
            r6 = null;
          case 24:
            r7 = env;
            r5 = H.scope(null);
            r8 = arg1;
            r5[0] = r0;
            if (!(typeof r8 === "string")) { block = 626; continue; }
            r11 = r7[0];
            r10 = r7[1];
            r4 = r10[10];
            r4 = Reflect.apply(r11, r0, [r4]);
            r4 = r4.pathOf;
            r12 = Reflect.apply(r4, r0, [r8]);
            r2 = null;
            if (r9 === r2) { block = 131; continue; }
            if (!(typeof r9 === "object")) { block = 131; continue; }
            r4 = globalThis;
            r8 = H.globalValue("Array");
            r4 = r8.isArray;
            r4 = Reflect.apply(r4, r8, [r9]);
            if (r4) { block = 131; continue; }
            r4 = r9.encoding;
            r8 = [];
            r8[0] = r4;
            r8[1] = r9;
            block = 151; continue;
          case 131:
            r4 = [];
            r4[0] = r9;
            if (r6) { block = 144; continue; }
            r6 = {};
          case 144:
            r4[1] = r6;
            r8 = r4;
          case 151:
            r6 = r8;
            r4 = H.begin(r6);
            r8 = r6;
            step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
            r9 = r4;
            r1 = r9 === r0;
            r17 = void 0;
            if (r1) { block = 179; continue; }
            r17 = r8;
          case 179:
            r8 = void 0;
            if (r1) { block = 209; continue; }
            step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
            r9 = r4;
            r3 = r9 === r0;
            r8 = void 0;
            r1 = r3;
            if (r3) { block = 209; continue; }
            r8 = r6;
            r1 = r3;
          case 209:
            r5[0] = r8;
            if (r1) { block = 219; continue; }
            H.close(r4, false);
          case 219:
            r16 = r7[11];
            r4 = "utf8";
            r6 = r4;
            if (r17 === r2) { block = 379; continue; }
            r6 = r4;
            if (r17 === r0) { block = 379; continue; }
            r4 = globalThis;
            r9 = H.globalValue("String");
            r13 = Reflect.apply(r9, r0, [r17]);
            r9 = r13.toLowerCase;
            r13 = Reflect.apply(r9, r13, []);
            r9 = r16.includes;
            r9 = Reflect.apply(r9, r16, [r13]);
            r6 = r13;
            if (r9) { block = 379; continue; }
            r9 = r10[9];
            r9 = Reflect.apply(r11, r0, [r9]);
            r13 = r9.addCode;
            r9 = H.globalValue("TypeError");
            r15 = r16.join;
            r14 = ", ";
            r16 = Reflect.apply(r15, r16, [r14]);
            r4 = H.globalValue("HermesInternal");
            r15 = r4.concat;
            r14 = "\", expected one of ";
            r4 = "Unsupported encoding \"";
            r22 = Reflect.apply(r15, r4, [r17, r14, r16]);
            r14 = void 0;
            r23 = r14;
            r4 = Reflect.construct(r9, [r22]);
            r9 = "EINVAL";
            r4 = H.isObject(r4) ? r4 : r14;
            r6 = Reflect.apply(r13, r0, [r9, r4]);
          case 379:
            r4 = globalThis;
            r9 = H.globalValue("Error");
            r1 = r6 instanceof r9;
            if (r1) { block = 607; continue; }
            r17 = void 0;
            if (!r8) { block = 408; continue; }
            r17 = r8.protection;
          case 408:
            r9 = null;
            if (r17 === r0) { block = 531; continue; }
            r9 = null;
            if (r17 === r2) { block = 531; continue; }
            r15 = r7[14];
            r13 = r15.includes;
            r13 = Reflect.apply(r13, r15, [r17]);
            r9 = null;
            if (r13) { block = 531; continue; }
            r10 = r10[9];
            r10 = Reflect.apply(r11, r0, [r10]);
            r13 = r10.addCode;
            r11 = H.globalValue("TypeError");
            r14 = r15.join;
            r10 = ", ";
            r16 = Reflect.apply(r14, r15, [r10]);
            r10 = H.globalValue("HermesInternal");
            r15 = r10.concat;
            r14 = "\", expected one of ";
            r10 = "Unsupported protection \"";
            r22 = Reflect.apply(r15, r10, [r17, r14, r16]);
            r14 = void 0;
            r23 = r14;
            r10 = Reflect.construct(r11, [r22]);
            r11 = "EINVAL";
            r10 = H.isObject(r10) ? r10 : r14;
            r9 = Reflect.apply(r13, r0, [r11, r10]);
          case 531:
            if (r9) { block = 588; continue; }
            r21 = arg2;
            r10 = r7[18];
            r13 = H.globalValue("Boolean");
            r8 = r8.transform;
            r19 = Reflect.apply(r13, r0, [r8]);
            r18 = false;
            r23 = void 0;
            r22 = r12;
            r20 = r6;
            r10 = Reflect.apply(r10, r23, [r22, r21, r20, r19, r18]);
            r8 = r10.then;
            r5 = make21268(r5);
            r5 = Reflect.apply(r8, r10, [r5]);
            return r5;
          case 588:
            r8 = H.globalValue("Promise");
            r5 = r8.reject;
            r5 = Reflect.apply(r5, r8, [r9]);
            return r5;
          case 607:
            r5 = H.globalValue("Promise");
            r4 = r5.reject;
            r4 = Reflect.apply(r4, r5, [r6]);
            return r4;
          case 626:
            r4 = globalThis;
            r6 = H.globalValue("Promise");
            r5 = r6.reject;
            r8 = r7[13];
            if (typeof r8 === "function") { block = 662; continue; }
            r22 = "Trying to call a non-function";
            r8 = H.invalid(r22);
          case 662:
            r8 = r7[0];
            r7 = r7[1];
            r7 = r7[9];
            r7 = Reflect.apply(r8, r0, [r7]);
            r8 = r7.addCode;
            r7 = H.globalValue("TypeError");
            r9 = void 0;
            r22 = "Missing argument \"path\" ";
            r23 = r9;
            r4 = Reflect.construct(r7, [r22]);
            r7 = "EINVAL";
            r4 = H.isObject(r4) ? r4 : r9;
            r4 = Reflect.apply(r8, r0, [r7, r4]);
            r4 = Reflect.apply(r5, r6, [r4]);
            return r4;
        }
      }
    }, env);
  }

  // F8183 · writeData
  function make8183(env) {
    return H.capture(function writeData(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r7 = arg1;
            r10 = arg2;
            r9 = arg3;
            r6 = arg4;
            r5 = arg5;
            r11 = r2[0];
            r1 = r2[1];
            r3 = r1[8];
            r0 = void 0;
            r3 = Reflect.apply(r11, r0, [r3]);
            r3 = r3.isBinary;
            r3 = Reflect.apply(r3, r0, [r10]);
            if (!r3) { block = 62; continue; }
            r3 = "uri";
            if (!(r9 === r3)) { block = 473; continue; }
          case 62:
            r3 = "ascii";
            if (r9 === r3) { block = 264; continue; }
            if (!(typeof r10 === "string")) { block = 163; continue; }
            r3 = r1[7];
            r3 = Reflect.apply(r11, r0, [r3]);
            r3 = r3.requireNativeModule;
            r8 = Reflect.apply(r3, r0, []);
            r4 = r8.writeFile;
            r12 = "uri";
            r3 = r10;
            if (!(r9 === r12)) { block = 139; continue; }
            r12 = r1[10];
            r12 = Reflect.apply(r11, r0, [r12]);
            r12 = r12.pathOf;
            r3 = Reflect.apply(r12, r0, [r10]);
          case 139:
            r21 = r8;
            r20 = r7;
            r19 = r9;
            r18 = r3;
            r17 = r6;
            r16 = r5;
            r3 = Reflect.apply(r4, r21, [r20, r19, r18, r17, r16]);
            return r3;
          case 163:
            r3 = globalThis;
            r8 = H.globalValue("Promise");
            r4 = r8.reject;
            r9 = r1[9];
            r9 = Reflect.apply(r11, r0, [r9]);
            r12 = r9.addCode;
            r9 = H.globalValue("TypeError");
            r3 = H.globalValue("HermesInternal");
            r15 = r3.concat;
            r14 = "\"";
            r13 = "\"data\" must be a String when encoding is \"utf8\" or \"base64\", but it is \"";
            r3 = typeof r10;
            r20 = Reflect.apply(r15, r13, [r3, r14]);
            r13 = void 0;
            r21 = r13;
            r3 = Reflect.construct(r9, [r20]);
            r9 = "EINVAL";
            r3 = H.isObject(r3) ? r3 : r13;
            r3 = Reflect.apply(r12, r0, [r9, r3]);
            r3 = Reflect.apply(r4, r8, [r3]);
            return r3;
          case 264:
            r3 = globalThis;
            if (r6) { block = 400; continue; }
            r8 = H.globalValue("Array");
            r4 = r8.isArray;
            r4 = Reflect.apply(r4, r8, [r10]);
            if (r4) { block = 364; continue; }
            r9 = H.globalValue("Promise");
            r8 = r9.reject;
            r4 = r1[9];
            r4 = Reflect.apply(r11, r0, [r4]);
            r13 = r4.addCode;
            r12 = H.globalValue("TypeError");
            r14 = void 0;
            r20 = "\"data\" must be an Array when encoding is \"ascii\"";
            r21 = r14;
            r4 = Reflect.construct(r12, [r20]);
            r12 = "EINVAL";
            r4 = H.isObject(r4) ? r4 : r14;
            r4 = Reflect.apply(r13, r0, [r12, r4]);
            r4 = Reflect.apply(r8, r9, [r4]);
            return r4;
          case 364:
            r4 = r1[7];
            r4 = Reflect.apply(r11, r0, [r4]);
            r4 = r4.requireNativeModule;
            r8 = Reflect.apply(r4, r0, []);
            r4 = r8.writeFileArray;
            r4 = Reflect.apply(r4, r8, [r7, r10, r5]);
            return r4;
          case 400:
            r8 = H.globalValue("Promise");
            r4 = r8.reject;
            r9 = r1[9];
            r9 = Reflect.apply(r11, r0, [r9]);
            r12 = r9.addCode;
            r9 = H.globalValue("TypeError");
            r13 = void 0;
            r20 = "ascii is not supported for converted files";
            r21 = r13;
            r3 = Reflect.construct(r9, [r20]);
            r9 = "EINVAL";
            r3 = H.isObject(r3) ? r3 : r13;
            r3 = Reflect.apply(r12, r0, [r9, r3]);
            r3 = Reflect.apply(r4, r8, [r3]);
            return r3;
          case 473:
            r3 = r1[7];
            r3 = Reflect.apply(r11, r0, [r3]);
            r3 = r3.requireNativeModule;
            r4 = Reflect.apply(r3, r0, []);
            r3 = r4.writeFile;
            r2 = r2[2];
            r8 = r2.default;
            r2 = r8.encode;
            r9 = r1[8];
            r9 = Reflect.apply(r11, r0, [r9]);
            r9 = r9.binaryStringOfBytes;
            r1 = r1[8];
            r1 = Reflect.apply(r11, r0, [r1]);
            r1 = r1.uint8Of;
            r1 = Reflect.apply(r1, r0, [r10]);
            r1 = Reflect.apply(r9, r0, [r1]);
            r18 = Reflect.apply(r2, r8, [r1]);
            r19 = "base64";
            r21 = r4;
            r20 = r7;
            r17 = r6;
            r16 = r5;
            r1 = Reflect.apply(r3, r21, [r20, r19, r18, r17, r16]);
            return r1;
        }
      }
    }, env);
  }

  // F8184 · appendFile
  function make8184(env) {
    return H.capture(function appendFile(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arguments[2];
            r0 = void 0;
            if (!(r5 === r0)) { block = 15; continue; }
            r5 = "utf8";
          case 15:
            r6 = env;
            r8 = arg1;
            if (!(typeof r8 === "string")) { block = 379; continue; }
            r7 = r6[0];
            r4 = r6[1];
            r3 = r4[10];
            r3 = Reflect.apply(r7, r0, [r3]);
            r3 = r3.pathOf;
            r8 = Reflect.apply(r3, r0, [r8]);
            r1 = null;
            if (r5 === r1) { block = 112; continue; }
            if (!(typeof r5 === "object")) { block = 112; continue; }
            r3 = globalThis;
            r9 = H.globalValue("Array");
            r3 = r9.isArray;
            r3 = Reflect.apply(r3, r9, [r5]);
            if (r3) { block = 112; continue; }
            r3 = r5.encoding;
            r9 = [];
            r9[0] = r3;
            r9[1] = r5;
            block = 129; continue;
          case 112:
            r3 = [];
            r3[0] = r5;
            r5 = {};
            r3[1] = r5;
            r9 = r3;
          case 129:
            r5 = r9;
            r3 = H.begin(r5);
            step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
            r9 = r3;
            r2 = r9 === r0;
            r12 = void 0;
            if (r2) { block = 154; continue; }
            r12 = r5;
          case 154:
            if (r2) { block = 160; continue; }
            H.close(r3, false);
          case 160:
            r11 = r6[11];
            r3 = "utf8";
            r5 = r3;
            if (r12 === r1) { block = 320; continue; }
            r5 = r3;
            if (r12 === r0) { block = 320; continue; }
            r3 = globalThis;
            r9 = H.globalValue("String");
            r10 = Reflect.apply(r9, r0, [r12]);
            r9 = r10.toLowerCase;
            r10 = Reflect.apply(r9, r10, []);
            r9 = r11.includes;
            r9 = Reflect.apply(r9, r11, [r10]);
            r5 = r10;
            if (r9) { block = 320; continue; }
            r4 = r4[9];
            r4 = Reflect.apply(r7, r0, [r4]);
            r7 = r4.addCode;
            r4 = H.globalValue("TypeError");
            r10 = r11.join;
            r9 = ", ";
            r11 = Reflect.apply(r10, r11, [r9]);
            r3 = H.globalValue("HermesInternal");
            r10 = r3.concat;
            r9 = "\", expected one of ";
            r3 = "Unsupported encoding \"";
            r17 = Reflect.apply(r10, r3, [r12, r9, r11]);
            r9 = void 0;
            r18 = r9;
            r3 = Reflect.construct(r4, [r17]);
            r4 = "EINVAL";
            r3 = H.isObject(r3) ? r3 : r9;
            r5 = Reflect.apply(r7, r0, [r4, r3]);
          case 320:
            r3 = globalThis;
            r4 = H.globalValue("Error");
            r1 = r5 instanceof r4;
            if (r1) { block = 360; continue; }
            r16 = arg2;
            r4 = r6[18];
            r13 = true;
            r14 = false;
            r18 = void 0;
            r17 = r8;
            r15 = r5;
            r4 = Reflect.apply(r4, r18, [r17, r16, r15, r14, r13]);
            return r4;
          case 360:
            r4 = H.globalValue("Promise");
            r3 = r4.reject;
            r3 = Reflect.apply(r3, r4, [r5]);
            return r3;
          case 379:
            r3 = globalThis;
            r5 = H.globalValue("Promise");
            r4 = r5.reject;
            r7 = r6[13];
            if (typeof r7 === "function") { block = 415; continue; }
            r17 = "Trying to call a non-function";
            r7 = H.invalid(r17);
          case 415:
            r7 = r6[0];
            r6 = r6[1];
            r6 = r6[9];
            r6 = Reflect.apply(r7, r0, [r6]);
            r7 = r6.addCode;
            r6 = H.globalValue("TypeError");
            r8 = void 0;
            r17 = "Missing argument \"path\" ";
            r18 = r8;
            r3 = Reflect.construct(r6, [r17]);
            r6 = "EINVAL";
            r3 = H.isObject(r3) ? r3 : r8;
            r3 = Reflect.apply(r7, r0, [r6, r3]);
            r3 = Reflect.apply(r4, r5, [r3]);
            return r3;
        }
      }
    }, env);
  }

  // F8185 · touch
  function make8185(env) {
    return H.capture(function touch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arguments[1];
            r1 = void 0;
            if (!(r3 === r1)) { block = 11; continue; }
            r3 = null;
          case 11:
            r6 = env;
            r5 = arg1;
            if (!(typeof r5 === "string")) { block = 532; continue; }
            r8 = r6[0];
            r7 = r6[1];
            r4 = r7[10];
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.pathOf;
            r10 = Reflect.apply(r4, r1, [r5]);
            if (r3) { block = 58; continue; }
            r3 = {};
          case 58:
            r4 = r3.mtime;
            if (r4 === r1) { block = 213; continue; }
            r5 = r3.mtime;
            r4 = null;
            if (r5 === r4) { block = 213; continue; }
            r11 = r3.mtime;
            r5 = globalThis;
            r9 = H.globalValue("Date");
            r2 = r11 instanceof r9;
            if (r2) { block = 167; continue; }
            r9 = null;
            if (!(typeof r11 === "number")) { block = 165; continue; }
            r13 = H.globalValue("Number");
            r12 = r13.isFinite;
            r12 = Reflect.apply(r12, r13, [r11]);
            r9 = null;
            if (!r12) { block = 165; continue; }
            r0 = 0;
            r2 = r11 >= r0;
            r9 = null;
            if (!r2) { block = 165; continue; }
            r13 = H.globalValue("Math");
            r12 = r13.floor;
            r9 = Reflect.apply(r12, r13, [r11]);
          case 165:
            block = 211; continue;
          case 167:
            r13 = H.globalValue("Number");
            r12 = r13.isFinite;
            r5 = r11.getTime;
            r5 = Reflect.apply(r5, r11, []);
            r5 = Reflect.apply(r12, r13, [r5]);
            r4 = null;
            if (!r5) { block = 208; continue; }
            r5 = r11.getTime;
            r4 = Reflect.apply(r5, r11, []);
          case 208:
            r9 = r4;
          case 211:
            block = 230; continue;
          case 213:
            r4 = globalThis;
            r5 = H.globalValue("Date");
            r4 = r5.now;
            r9 = Reflect.apply(r4, r5, []);
          case 230:
            r4 = r3.ctime;
            r0 = -1;
            r5 = r0;
            if (r4 === r1) { block = 398; continue; }
            r11 = r3.ctime;
            r4 = null;
            r5 = r0;
            if (r11 === r4) { block = 398; continue; }
            r12 = r3.ctime;
            r11 = globalThis;
            r3 = H.globalValue("Date");
            r2 = r12 instanceof r3;
            if (r2) { block = 351; continue; }
            r3 = null;
            if (!(typeof r12 === "number")) { block = 349; continue; }
            r14 = H.globalValue("Number");
            r13 = r14.isFinite;
            r13 = Reflect.apply(r13, r14, [r12]);
            r3 = null;
            if (!r13) { block = 349; continue; }
            r0 = 0;
            r2 = r12 >= r0;
            r3 = null;
            if (!r2) { block = 349; continue; }
            r14 = H.globalValue("Math");
            r13 = r14.floor;
            r3 = Reflect.apply(r13, r14, [r12]);
          case 349:
            block = 395; continue;
          case 351:
            r14 = H.globalValue("Number");
            r13 = r14.isFinite;
            r11 = r12.getTime;
            r11 = Reflect.apply(r11, r12, []);
            r11 = Reflect.apply(r13, r14, [r11]);
            r4 = null;
            if (!r11) { block = 392; continue; }
            r11 = r12.getTime;
            r4 = Reflect.apply(r11, r12, []);
          case 392:
            r3 = r4;
          case 395:
            r5 = r3;
          case 398:
            r2 = null;
            if (r9 == r2) { block = 457; continue; }
            if (r5 == r2) { block = 457; continue; }
            r3 = r7[7];
            r3 = Reflect.apply(r8, r1, [r3]);
            r3 = r3.requireNativeModule;
            r4 = Reflect.apply(r3, r1, []);
            r3 = r4.touch;
            r5 = Reflect.apply(r3, r4, [r10, r9, r5]);
            r4 = r5.then;
            r3 = make21269(r1);
            r3 = Reflect.apply(r4, r5, [r3]);
            return r3;
          case 457:
            r3 = globalThis;
            r5 = H.globalValue("Promise");
            r4 = r5.reject;
            r7 = r7[9];
            r7 = Reflect.apply(r8, r1, [r7]);
            r8 = r7.addCode;
            r7 = H.globalValue("TypeError");
            r9 = void 0;
            r17 = "\"mtime\" and \"ctime\" must be a Date or milliseconds since the epoch";
            r18 = r9;
            r3 = Reflect.construct(r7, [r17]);
            r7 = "EINVAL";
            r3 = H.isObject(r3) ? r3 : r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r3 = Reflect.apply(r4, r5, [r3]);
            return r3;
          case 532:
            r3 = globalThis;
            r5 = H.globalValue("Promise");
            r4 = r5.reject;
            r7 = r6[13];
            if (typeof r7 === "function") { block = 568; continue; }
            r17 = "Trying to call a non-function";
            r7 = H.invalid(r17);
          case 568:
            r7 = r6[0];
            r6 = r6[1];
            r6 = r6[9];
            r6 = Reflect.apply(r7, r1, [r6]);
            r7 = r6.addCode;
            r6 = H.globalValue("TypeError");
            r8 = void 0;
            r17 = "Missing argument \"path\" ";
            r18 = r8;
            r3 = Reflect.construct(r6, [r17]);
            r6 = "EINVAL";
            r3 = H.isObject(r3) ? r3 : r8;
            r3 = Reflect.apply(r7, r1, [r6, r3]);
            r3 = Reflect.apply(r4, r5, [r3]);
            return r3;
        }
      }
    }, env);
  }

  // F8186 · appGroupDirSync
  function make8186(env) {
    return H.capture(function appGroupDirSync(arg1) {
      return "";
    }, env);
  }

  // F8187 · externalDirs
  function make8187(env) {
    return H.capture(function externalDirs() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_requireNativeModule = value4.requireNativeModule;
      const value5 = get_requireNativeModule();
      const get_getExternalDirs = value5.getExternalDirs;
      const value6 = Reflect.apply(get_getExternalDirs, value5, []);
      const get_then = value6.then;
      const value7 = make21270(void 0);
      return Reflect.apply(get_then, value6, [value7]);
    }, env);
  }

  // F8188 · stat
  function make8188(env) {
    return H.capture(function stat(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r5 = arg1;
      if (!(!(typeof r5 === "string"))) {
        r6 = r4[0];
        r1 = r4[1];
        r2 = r1[7];
        r0 = void 0;
        r2 = Reflect.apply(r6, r0, [r2]);
        r2 = r2.requireNativeModule;
        r3 = Reflect.apply(r2, r0, []);
        r2 = r3.stat;
        r1 = r1[10];
        r1 = Reflect.apply(r6, r0, [r1]);
        r1 = r1.pathOf;
        r1 = Reflect.apply(r1, r0, [r5]);
        r3 = Reflect.apply(r2, r3, [r1]);
        r2 = r3.then;
        r1 = make21271(r0);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.reject;
      r5 = r4[13];
      if (!(typeof r5 === "function")) {
        r8 = "Trying to call a non-function";
        r5 = H.invalid(r8);
      }
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[9];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.addCode;
      r4 = H.globalValue("TypeError");
      r6 = void 0;
      r8 = "Missing argument \"path\" ";
      r9 = r6;
      r1 = Reflect.construct(r4, [r8]);
      r4 = "EINVAL";
      r1 = H.isObject(r1) ? r1 : r6;
      r1 = Reflect.apply(r5, r0, [r4, r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F8189 · hash
  function make8189(env) {
    return H.capture(function hash(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r6 = arg1;
      if (!(!(typeof r6 === "string"))) {
        r5 = arg2;
        if (!(!(typeof r5 === "string"))) {
          r7 = r4[0];
          r1 = r4[1];
          r2 = r1[7];
          r0 = void 0;
          r2 = Reflect.apply(r7, r0, [r2]);
          r2 = r2.requireNativeModule;
          r3 = Reflect.apply(r2, r0, []);
          r2 = r3.hash;
          r1 = r1[10];
          r1 = Reflect.apply(r7, r0, [r1]);
          r1 = r1.pathOf;
          r1 = Reflect.apply(r1, r0, [r6]);
          r1 = Reflect.apply(r2, r3, [r1, r5]);
          return r1;
        }
      }
      r1 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.reject;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[9];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.addCode;
      r4 = H.globalValue("TypeError");
      r6 = void 0;
      r9 = "Missing argument \"path\" and/or \"algorithm\"";
      r10 = r6;
      r1 = Reflect.construct(r4, [r9]);
      r4 = "EINVAL";
      r1 = H.isObject(r1) ? r1 : r6;
      r1 = Reflect.apply(r5, r0, [r4, r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F8190 · cp
  function make8190(env) {
    return H.capture(function cp(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r3 = arguments[2];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = null;
      }
      r5 = env;
      r2 = H.scope(null);
      r9 = arg1;
      r2[0] = r3;
      if (!(!(typeof r9 === "string"))) {
        r7 = arg2;
        if (!(!(typeof r7 === "string"))) {
          r13 = void 0;
          if (r3) {
            r13 = r3.protection;
          }
          r1 = null;
          r4 = null;
          if (!(r13 === r0)) {
            r4 = null;
            if (!(r13 === r1)) {
              r12 = r5[14];
              r3 = r12.includes;
              r3 = Reflect.apply(r3, r12, [r13]);
              r4 = null;
              if (!(r3)) {
                r6 = r5[0];
                r3 = r5[1];
                r3 = r3[9];
                r3 = Reflect.apply(r6, r0, [r3]);
                r8 = r3.addCode;
                r3 = globalThis;
                r6 = H.globalValue("TypeError");
                r11 = r12.join;
                r10 = ", ";
                r12 = Reflect.apply(r11, r12, [r10]);
                r3 = H.globalValue("HermesInternal");
                r11 = r3.concat;
                r10 = "\", expected one of ";
                r3 = "Unsupported protection \"";
                r16 = Reflect.apply(r11, r3, [r13, r10, r12]);
                r10 = void 0;
                r17 = r10;
                r3 = Reflect.construct(r6, [r16]);
                r6 = "EINVAL";
                r3 = H.isObject(r3) ? r3 : r10;
                r4 = Reflect.apply(r8, r0, [r6, r3]);
              }
            }
          }
          if (!(r4)) {
            r10 = r5[0];
            r3 = r5[1];
            r6 = r3[10];
            r6 = Reflect.apply(r10, r0, [r6]);
            r6 = r6.pathOf;
            r8 = Reflect.apply(r6, r0, [r7]);
            r6 = r3[7];
            r6 = Reflect.apply(r10, r0, [r6]);
            r6 = r6.requireNativeModule;
            r7 = Reflect.apply(r6, r0, []);
            r6 = r7.cp;
            r3 = r3[10];
            r3 = Reflect.apply(r10, r0, [r3]);
            r3 = r3.pathOf;
            r3 = Reflect.apply(r3, r0, [r9]);
            r6 = Reflect.apply(r6, r7, [r3, r8]);
            r3 = r6.then;
            r2 = make21272(r2);
            r2 = Reflect.apply(r3, r6, [r2]);
            return r2;
          }
          r2 = globalThis;
          r3 = H.globalValue("Promise");
          r2 = r3.reject;
          r2 = Reflect.apply(r2, r3, [r4]);
          return r2;
        }
      }
      r2 = globalThis;
      r4 = H.globalValue("Promise");
      r3 = r4.reject;
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[9];
      r5 = Reflect.apply(r6, r0, [r5]);
      r6 = r5.addCode;
      r5 = H.globalValue("TypeError");
      r7 = void 0;
      r16 = "Missing argument \"path\" and/or \"destination\"";
      r17 = r7;
      r2 = Reflect.construct(r5, [r16]);
      r5 = "EINVAL";
      r2 = H.isObject(r2) ? r2 : r7;
      r2 = Reflect.apply(r6, r0, [r5, r2]);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F8191 · mv
  function make8191(env) {
    return H.capture(function mv(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r3 = arguments[2];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = null;
      }
      r5 = env;
      r2 = H.scope(null);
      r9 = arg1;
      r2[0] = r3;
      if (!(!(typeof r9 === "string"))) {
        r7 = arg2;
        if (!(!(typeof r7 === "string"))) {
          r13 = void 0;
          if (r3) {
            r13 = r3.protection;
          }
          r1 = null;
          r4 = null;
          if (!(r13 === r0)) {
            r4 = null;
            if (!(r13 === r1)) {
              r12 = r5[14];
              r3 = r12.includes;
              r3 = Reflect.apply(r3, r12, [r13]);
              r4 = null;
              if (!(r3)) {
                r6 = r5[0];
                r3 = r5[1];
                r3 = r3[9];
                r3 = Reflect.apply(r6, r0, [r3]);
                r8 = r3.addCode;
                r3 = globalThis;
                r6 = H.globalValue("TypeError");
                r11 = r12.join;
                r10 = ", ";
                r12 = Reflect.apply(r11, r12, [r10]);
                r3 = H.globalValue("HermesInternal");
                r11 = r3.concat;
                r10 = "\", expected one of ";
                r3 = "Unsupported protection \"";
                r16 = Reflect.apply(r11, r3, [r13, r10, r12]);
                r10 = void 0;
                r17 = r10;
                r3 = Reflect.construct(r6, [r16]);
                r6 = "EINVAL";
                r3 = H.isObject(r3) ? r3 : r10;
                r4 = Reflect.apply(r8, r0, [r6, r3]);
              }
            }
          }
          if (!(r4)) {
            r10 = r5[0];
            r3 = r5[1];
            r6 = r3[10];
            r6 = Reflect.apply(r10, r0, [r6]);
            r6 = r6.pathOf;
            r8 = Reflect.apply(r6, r0, [r7]);
            r6 = r3[7];
            r6 = Reflect.apply(r10, r0, [r6]);
            r6 = r6.requireNativeModule;
            r7 = Reflect.apply(r6, r0, []);
            r6 = r7.mv;
            r3 = r3[10];
            r3 = Reflect.apply(r10, r0, [r3]);
            r3 = r3.pathOf;
            r3 = Reflect.apply(r3, r0, [r9]);
            r6 = Reflect.apply(r6, r7, [r3, r8]);
            r3 = r6.then;
            r2 = make21273(r2);
            r2 = Reflect.apply(r3, r6, [r2]);
            return r2;
          }
          r2 = globalThis;
          r3 = H.globalValue("Promise");
          r2 = r3.reject;
          r2 = Reflect.apply(r2, r3, [r4]);
          return r2;
        }
      }
      r2 = globalThis;
      r4 = H.globalValue("Promise");
      r3 = r4.reject;
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[9];
      r5 = Reflect.apply(r6, r0, [r5]);
      r6 = r5.addCode;
      r5 = H.globalValue("TypeError");
      r7 = void 0;
      r16 = "Missing argument \"path\" and/or \"destination\"";
      r17 = r7;
      r2 = Reflect.construct(r5, [r16]);
      r5 = "EINVAL";
      r2 = H.isObject(r2) ? r2 : r7;
      r2 = Reflect.apply(r6, r0, [r5, r2]);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F8192 · ls
  function make8192(env) {
    return H.capture(function ls(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arguments[1];
            r0 = void 0;
            if (!(r6 === r0)) { block = 11; continue; }
            r6 = null;
          case 11:
            r5 = env;
            r7 = arg1;
            if (!(typeof r7 === "string")) { block = 144; continue; }
            r3 = r5[0];
            r2 = r5[1];
            r4 = r2[10];
            r4 = Reflect.apply(r3, r0, [r4]);
            r4 = r4.pathOf;
            r4 = Reflect.apply(r4, r0, [r7]);
            if (!r6) { block = 65; continue; }
            r6 = r6.stats;
            if (r6) { block = 97; continue; }
          case 65:
            r6 = r2[7];
            r6 = Reflect.apply(r3, r0, [r6]);
            r6 = r6.requireNativeModule;
            r7 = Reflect.apply(r6, r0, []);
            r6 = r7.ls;
            r6 = Reflect.apply(r6, r7, [r4]);
            return r6;
          case 97:
            r2 = r2[7];
            r2 = Reflect.apply(r3, r0, [r2]);
            r2 = r2.requireNativeModule;
            r3 = Reflect.apply(r2, r0, []);
            r2 = r3.lstat;
            r4 = Reflect.apply(r2, r3, [r4]);
            r3 = r4.then;
            r2 = make21274(r5);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r2;
          case 144:
            r2 = globalThis;
            r4 = H.globalValue("Promise");
            r3 = r4.reject;
            r6 = r5[13];
            if (typeof r6 === "function") { block = 180; continue; }
            r9 = "Trying to call a non-function";
            r6 = H.invalid(r9);
          case 180:
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[9];
            r5 = Reflect.apply(r6, r0, [r5]);
            r6 = r5.addCode;
            r5 = H.globalValue("TypeError");
            r7 = void 0;
            r9 = "Missing argument \"path\" ";
            r10 = r7;
            r2 = Reflect.construct(r5, [r9]);
            r5 = "EINVAL";
            r2 = H.isObject(r2) ? r2 : r7;
            r2 = Reflect.apply(r6, r0, [r5, r2]);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r2;
        }
      }
    }, env);
  }

  // F8193 · unlink
  function make8193(env) {
    return H.capture(function unlink(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r5 = arg1;
      if (!(!(typeof r5 === "string"))) {
        r6 = r4[0];
        r1 = r4[1];
        r2 = r1[7];
        r0 = void 0;
        r2 = Reflect.apply(r6, r0, [r2]);
        r2 = r2.requireNativeModule;
        r3 = Reflect.apply(r2, r0, []);
        r2 = r3.unlink;
        r1 = r1[10];
        r1 = Reflect.apply(r6, r0, [r1]);
        r1 = r1.pathOf;
        r1 = Reflect.apply(r1, r0, [r5]);
        r3 = Reflect.apply(r2, r3, [r1]);
        r2 = r3.then;
        r1 = make21275(r0);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.reject;
      r5 = r4[13];
      if (!(typeof r5 === "function")) {
        r8 = "Trying to call a non-function";
        r5 = H.invalid(r8);
      }
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[9];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.addCode;
      r4 = H.globalValue("TypeError");
      r6 = void 0;
      r8 = "Missing argument \"path\" ";
      r9 = r6;
      r1 = Reflect.construct(r4, [r8]);
      r4 = "EINVAL";
      r1 = H.isObject(r1) ? r1 : r6;
      r1 = Reflect.apply(r5, r0, [r4, r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F8194 · exists
  function make8194(env) {
    return H.capture(function exists(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r5 = arg1;
      if (!(!(typeof r5 === "string"))) {
        r6 = r4[0];
        r1 = r4[1];
        r2 = r1[7];
        r0 = void 0;
        r2 = Reflect.apply(r6, r0, [r2]);
        r2 = r2.requireNativeModule;
        r3 = Reflect.apply(r2, r0, []);
        r2 = r3.exists;
        r1 = r1[10];
        r1 = Reflect.apply(r6, r0, [r1]);
        r1 = r1.pathOf;
        r1 = Reflect.apply(r1, r0, [r5]);
        r3 = Reflect.apply(r2, r3, [r1]);
        r2 = r3.then;
        r1 = make21276(r0);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.reject;
      r5 = r4[13];
      if (!(typeof r5 === "function")) {
        r8 = "Trying to call a non-function";
        r5 = H.invalid(r8);
      }
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[9];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.addCode;
      r4 = H.globalValue("TypeError");
      r6 = void 0;
      r8 = "Missing argument \"path\" ";
      r9 = r6;
      r1 = Reflect.construct(r4, [r8]);
      r4 = "EINVAL";
      r1 = H.isObject(r1) ? r1 : r6;
      r1 = Reflect.apply(r5, r0, [r4, r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F8195 · slice
  function make8195(env) {
    return H.capture(function slice(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r2 = H.scope(env);
            r8 = arg1;
            r3 = arg3;
            r2[0] = r3;
            r3 = arg4;
            r2[1] = r3;
            if (!(typeof r8 === "string")) { block = 218; continue; }
            r4 = arg2;
            if (!(typeof r4 === "string")) { block = 218; continue; }
            r6 = r5[0];
            r3 = r5[1];
            r7 = r3[10];
            r1 = void 0;
            r7 = Reflect.apply(r6, r1, [r7]);
            r7 = r7.pathOf;
            r7 = Reflect.apply(r7, r1, [r8]);
            r2[2] = r7;
            r3 = r3[10];
            r3 = Reflect.apply(r6, r1, [r3]);
            r3 = r3.pathOf;
            r3 = Reflect.apply(r3, r1, [r4]);
            r2[3] = r3;
            r3 = globalThis;
            r4 = H.globalValue("Promise");
            r3 = r4.resolve;
            r7 = Reflect.apply(r3, r4, []);
            r0 = 0;
            r2[4] = r0;
            r3 = r2[0];
            if (r3 < r0) { block = 156; continue; }
            r3 = r2[1];
            if (r3 < r0) { block = 156; continue; }
            r3 = r2[0];
            if (!r3) { block = 156; continue; }
            r3 = r2[1];
            r4 = r7;
            if (r3) { block = 186; continue; }
          case 156:
            r6 = r7.then;
            r3 = make21277(r2);
            r7 = Reflect.apply(r6, r7, [r3]);
            r6 = r7.then;
            r3 = make21278(r2);
            r4 = Reflect.apply(r6, r7, [r3]);
          case 186:
            r3 = r4.then;
            r2 = make21279(r2);
            r4 = Reflect.apply(r3, r4, [r2]);
            r3 = r4.then;
            r2 = make21280(r1);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r2;
          case 218:
            r2 = globalThis;
            r4 = H.globalValue("Promise");
            r3 = r4.reject;
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[9];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r5.addCode;
            r5 = H.globalValue("TypeError");
            r7 = void 0;
            r10 = "Missing argument \"src\" and/or \"destination\"";
            r11 = r7;
            r2 = Reflect.construct(r5, [r10]);
            r5 = "EINVAL";
            r2 = H.isObject(r2) ? r2 : r7;
            r2 = Reflect.apply(r6, r1, [r5, r2]);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r2;
        }
      }
    }, env);
  }

  // F8196 · isDir
  function make8196(env) {
    return H.capture(function isDir(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r5 = arg1;
      if (!(!(typeof r5 === "string"))) {
        r6 = r4[0];
        r1 = r4[1];
        r2 = r1[7];
        r0 = void 0;
        r2 = Reflect.apply(r6, r0, [r2]);
        r2 = r2.requireNativeModule;
        r3 = Reflect.apply(r2, r0, []);
        r2 = r3.exists;
        r1 = r1[10];
        r1 = Reflect.apply(r6, r0, [r1]);
        r1 = r1.pathOf;
        r1 = Reflect.apply(r1, r0, [r5]);
        r3 = Reflect.apply(r2, r3, [r1]);
        r2 = r3.then;
        r1 = make21281(r0);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.reject;
      r5 = r4[13];
      if (!(typeof r5 === "function")) {
        r8 = "Trying to call a non-function";
        r5 = H.invalid(r8);
      }
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[9];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.addCode;
      r4 = H.globalValue("TypeError");
      r6 = void 0;
      r8 = "Missing argument \"path\" ";
      r9 = r6;
      r1 = Reflect.construct(r4, [r8]);
      r4 = "EINVAL";
      r1 = H.isObject(r1) ? r1 : r6;
      r1 = Reflect.apply(r5, r0, [r4, r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F8197 · df
  function make8197(env) {
    return H.capture(function df() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_requireNativeModule = value4.requireNativeModule;
      const value5 = get_requireNativeModule();
      const get_df = value5.df;
      const value6 = Reflect.apply(get_df, value5, []);
      const get_then = value6.then;
      const value7 = make21282(env);
      return Reflect.apply(get_then, value6, [value7]);
    }, env);
  }

  // F8198 · _loop
  function make8198(env) {
    return H.capture(function _loop(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = env[7];
      const value2 = {enumerable: true, get: null};
      value2.get = make21283(scope);
      Reflect.apply(get_defineProperty, global_Object, [value, arg1, value2]);
      return void 0;
    }, env);
  }

  // F8199 · missingPath
  function make8199(env) {
    return H.capture(function missingPath() {
    }, env);
  }

  // F8200
  function make8200(env) {
    return H.capture(function fn8200(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r5 = arg1;
      if (!(!(typeof r5 === "string"))) {
        r6 = r4[0];
        r1 = r4[1];
        r2 = r1[7];
        r0 = void 0;
        r2 = Reflect.apply(r6, r0, [r2]);
        r2 = r2.requireNativeModule;
        r3 = Reflect.apply(r2, r0, []);
        r2 = r3.excludeFromBackupKey;
        r1 = r1[10];
        r1 = Reflect.apply(r6, r0, [r1]);
        r1 = r1.pathOf;
        r5 = Reflect.apply(r1, r0, [r5]);
        r1 = "file://";
        r1 = r1 + r5;
        r3 = Reflect.apply(r2, r3, [r1]);
        r2 = r3.then;
        r1 = make21284(r0);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.reject;
      r5 = r4[13];
      if (!(typeof r5 === "function")) {
        r8 = "Trying to call a non-function";
        r5 = H.invalid(r8);
      }
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[9];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.addCode;
      r4 = H.globalValue("TypeError");
      r6 = void 0;
      r8 = "Missing argument \"path\" ";
      r9 = r6;
      r1 = Reflect.construct(r4, [r8]);
      r4 = "EINVAL";
      r1 = H.isObject(r1) ? r1 : r6;
      r1 = Reflect.apply(r5, r0, [r4, r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F8201
  function make8201(env) {
    return H.capture(function fn8201(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r8 = arg1;
            if (!(typeof r8 === "string")) { block = 537; continue; }
            r2 = arg2;
            r1 = null;
            if (r2 === r1) { block = 452; continue; }
            if (!(typeof r2 === "object")) { block = 452; continue; }
            r0 = void 0;
            r12 = void 0;
            if (!r2) { block = 47; continue; }
            r12 = r2.protection;
          case 47:
            r4 = null;
            if (r12 === r0) { block = 186; continue; }
            r4 = null;
            if (r12 === r1) { block = 186; continue; }
            r11 = r5[14];
            r3 = r11.includes;
            r3 = Reflect.apply(r3, r11, [r12]);
            r4 = null;
            if (r3) { block = 186; continue; }
            r6 = r5[0];
            r3 = r5[1];
            r3 = r3[9];
            r3 = Reflect.apply(r6, r0, [r3]);
            r7 = r3.addCode;
            r3 = globalThis;
            r6 = H.globalValue("TypeError");
            r10 = r11.join;
            r9 = ", ";
            r11 = Reflect.apply(r10, r11, [r9]);
            r3 = H.globalValue("HermesInternal");
            r10 = r3.concat;
            r9 = "\", expected one of ";
            r3 = "Unsupported protection \"";
            r15 = Reflect.apply(r10, r3, [r12, r9, r11]);
            r9 = void 0;
            r16 = r9;
            r3 = Reflect.construct(r6, [r15]);
            r6 = "EINVAL";
            r3 = H.isObject(r3) ? r3 : r9;
            r4 = Reflect.apply(r7, r0, [r6, r3]);
          case 186:
            if (r4) { block = 431; continue; }
            r7 = {};
            r3 = r2.protection;
            if (r3 === r0) { block = 226; continue; }
            r3 = r2.protection;
            if (r3 === r1) { block = 226; continue; }
            r3 = r2.protection;
            r7.protection = r3;
          case 226:
            r3 = r2.excludeFromBackup;
            if (r3 === r0) { block = 272; continue; }
            r3 = r2.excludeFromBackup;
            if (r3 === r1) { block = 272; continue; }
            r3 = r2.excludeFromBackup;
            if (!(typeof r3 === "boolean")) { block = 348; continue; }
            r2 = r2.excludeFromBackup;
            r7.excludeFromBackup = r2;
          case 272:
            r9 = r5[0];
            r2 = r5[1];
            r3 = r2[7];
            r3 = Reflect.apply(r9, r0, [r3]);
            r3 = r3.requireNativeModule;
            r6 = Reflect.apply(r3, r0, []);
            r3 = r6.setAttributes;
            r2 = r2[10];
            r2 = Reflect.apply(r9, r0, [r2]);
            r2 = r2.pathOf;
            r2 = Reflect.apply(r2, r0, [r8]);
            r6 = Reflect.apply(r3, r6, [r2, r7]);
            r3 = r6.then;
            r2 = make21285(r0);
            r2 = Reflect.apply(r3, r6, [r2]);
            return r2;
          case 348:
            r2 = globalThis;
            r6 = H.globalValue("Promise");
            r3 = r6.reject;
            r8 = r5[0];
            r7 = r5[1];
            r7 = r7[9];
            r7 = Reflect.apply(r8, r0, [r7]);
            r8 = r7.addCode;
            r7 = H.globalValue("TypeError");
            r9 = void 0;
            r15 = "\"excludeFromBackup\" must be a boolean";
            r16 = r9;
            r2 = Reflect.construct(r7, [r15]);
            r7 = "EINVAL";
            r2 = H.isObject(r2) ? r2 : r9;
            r2 = Reflect.apply(r8, r0, [r7, r2]);
            r2 = Reflect.apply(r3, r6, [r2]);
            return r2;
          case 431:
            r2 = globalThis;
            r3 = H.globalValue("Promise");
            r2 = r3.reject;
            r2 = Reflect.apply(r2, r3, [r4]);
            return r2;
          case 452:
            r2 = globalThis;
            r4 = H.globalValue("Promise");
            r3 = r4.reject;
            r7 = r5[0];
            r6 = r5[1];
            r6 = r6[9];
            r0 = void 0;
            r6 = Reflect.apply(r7, r0, [r6]);
            r7 = r6.addCode;
            r6 = H.globalValue("TypeError");
            r8 = void 0;
            r15 = "Missing argument \"attributes\"";
            r16 = r8;
            r2 = Reflect.construct(r6, [r15]);
            r6 = "EINVAL";
            r2 = H.isObject(r2) ? r2 : r8;
            r2 = Reflect.apply(r7, r0, [r6, r2]);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r2;
          case 537:
            r2 = globalThis;
            r4 = H.globalValue("Promise");
            r3 = r4.reject;
            r6 = r5[13];
            if (typeof r6 === "function") { block = 573; continue; }
            r15 = "Trying to call a non-function";
            r6 = H.invalid(r15);
          case 573:
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[9];
            r0 = void 0;
            r5 = Reflect.apply(r6, r0, [r5]);
            r6 = r5.addCode;
            r5 = H.globalValue("TypeError");
            r7 = void 0;
            r15 = "Missing argument \"path\" ";
            r16 = r7;
            r2 = Reflect.construct(r5, [r15]);
            r5 = "EINVAL";
            r2 = H.isObject(r2) ? r2 : r7;
            r2 = Reflect.apply(r6, r0, [r5, r2]);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r2;
        }
      }
    }, env);
  }

  // F8202
  function make8202(env) {
    return H.capture(function fn8202(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_requireNativeModule = value4.requireNativeModule;
      const value5 = get_requireNativeModule();
      const get_pathForAppGroup = value5.pathForAppGroup;
      return Reflect.apply(get_pathForAppGroup, value5, [arg1]);
    }, env);
  }

  // F8203
  function make8203(env) {
    return H.capture(function fn8203(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r7 = arg1;
      if (!(!(typeof r7 === "string"))) {
        r6 = "";
        if (!(r7 === r6)) {
          r2 = r4[0];
          r1 = r4[1];
          r1 = r1[7];
          r0 = void 0;
          r1 = Reflect.apply(r2, r0, [r1]);
          r1 = r1.requireNativeModule;
          r3 = Reflect.apply(r1, r0, []);
          r2 = r3.bundlePath;
          r5 = r7.replace;
          r1 = new RegExp("\\.bundle$", "");
          r1 = Reflect.apply(r5, r7, [r1, r6]);
          r1 = Reflect.apply(r2, r3, [r1]);
          return r1;
        }
      }
      r1 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.reject;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[9];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.addCode;
      r4 = H.globalValue("TypeError");
      r6 = void 0;
      r9 = "Missing argument \"name\"";
      r10 = r6;
      r1 = Reflect.construct(r4, [r9]);
      r4 = "EINVAL";
      r1 = H.isObject(r1) ? r1 : r6;
      r1 = Reflect.apply(r5, r0, [r4, r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F8204
  function make8204(env) {
    return H.capture(function fn8204() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_requireNativeModule = value4.requireNativeModule;
      const value5 = get_requireNativeModule();
      const get_getSDCardDir = value5.getSDCardDir;
      return Reflect.apply(get_getSDCardDir, value5, []);
    }, env);
  }

  // F8205
  function make8205(env) {
    return H.capture(function fn8205() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_requireNativeModule = value4.requireNativeModule;
      const value5 = get_requireNativeModule();
      const get_getSDCardApplicationDir = value5.getSDCardApplicationDir;
      return Reflect.apply(get_getSDCardApplicationDir, value5, []);
    }, env);
  }

  // F8206
  function make8206(env) {
    return H.capture(function fn8206(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = "utf8";
      }
      r1 = env;
      r3 = arg1;
      r2 = r1[15];
      r1 = {transform: true};
      r1 = Reflect.apply(r2, r0, [r3, r4, r1]);
      return r1;
    }, env);
  }

  // F8207
  function make8207(env) {
    return H.capture(function fn8207(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arguments[2];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = "utf8";
      }
      r1 = env;
      r9 = arg1;
      r8 = arg2;
      r2 = r1[17];
      r6 = {transform: true};
      r10 = void 0;
      r7 = r5;
      r1 = Reflect.apply(r2, r10, [r9, r8, r7, r6]);
      return r1;
    }, env);
  }

  // F8208
  function make8208(env) {
    return H.capture(function fn8208(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r6 = arg1;
            if (!(typeof r6 === "string")) { block = 126; continue; }
            r1 = {stats: true};
            r3 = r5[0];
            r2 = r5[1];
            r4 = r2[10];
            r0 = void 0;
            r4 = Reflect.apply(r3, r0, [r4]);
            r4 = r4.pathOf;
            r4 = Reflect.apply(r4, r0, [r6]);
            r1 = r1.stats;
            r2 = r2[7];
            r2 = Reflect.apply(r3, r0, [r2]);
            r2 = r2.requireNativeModule;
            r3 = Reflect.apply(r2, r0, []);
            if (r1) { block = 98; continue; }
            r1 = r3.ls;
            r1 = Reflect.apply(r1, r3, [r4]);
            block = 231; continue;
          case 98:
            r2 = r3.lstat;
            r4 = Reflect.apply(r2, r3, [r4]);
            r3 = r4.then;
            r2 = make21274(r5);
            r1 = Reflect.apply(r3, r4, [r2]);
            block = 231; continue;
          case 126:
            r2 = globalThis;
            r4 = H.globalValue("Promise");
            r3 = r4.reject;
            r6 = r5[13];
            if (typeof r6 === "function") { block = 162; continue; }
            r9 = "Trying to call a non-function";
            r6 = H.invalid(r9);
          case 162:
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[9];
            r0 = void 0;
            r5 = Reflect.apply(r6, r0, [r5]);
            r6 = r5.addCode;
            r5 = H.globalValue("TypeError");
            r7 = void 0;
            r9 = "Missing argument \"path\" ";
            r10 = r7;
            r2 = Reflect.construct(r5, [r9]);
            r5 = "EINVAL";
            r2 = H.isObject(r2) ? r2 : r7;
            r2 = Reflect.apply(r6, r0, [r5, r2]);
            r1 = Reflect.apply(r3, r4, [r2]);
          case 231:
            return r1;
        }
      }
    }, env);
  }

  // F21263
  function make21263(env) {
    return H.capture(function fn21263() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r0 = env;
      r0 = r0[0];
      if (r0) {
        r0 = r0.protection;
      }
      r0 = globalThis;
      r1 = H.globalValue("Promise");
      r0 = r1.resolve;
      r0 = Reflect.apply(r0, r1, []);
      return r0;
    }, env);
  }

  // F21264
  function make21264(env) {
    return H.capture(function fn21264(arg1) {
      const get_p = env.p;
      const value = get_p[5];
      const get_default = value.default;
      const value2 = env[1];
      const value3 = env[0];
      const value4 = Reflect.construct(get_default, [arg1, value2, value3]);
      return H.isObject(value4) ? value4 : void 0;
    }, env);
  }

  // F21265
  function make21265(env) {
    return H.capture(function fn21265() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r0 = env;
      r0 = r0[0];
      if (r0) {
        r0 = r0.protection;
      }
      r0 = globalThis;
      r1 = H.globalValue("Promise");
      r0 = r1.resolve;
      r0 = Reflect.apply(r0, r1, []);
      return r0;
    }, env);
  }

  // F21266
  function make21266(env) {
    return H.capture(function fn21266(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r3 = globalThis;
      r4 = H.globalValue("Array");
      r3 = r4.isArray;
      r3 = Reflect.apply(r3, r4, [r2]);
      r5 = r2;
      if (r3) {
        r3 = r2.length;
        r0 = 1;
        r5 = r2;
        if (!(!(r3 === r0))) {
          r3 = r2[0];
          r5 = r2;
          if (!(!(typeof r3 === "string"))) {
            r5 = r2[0];
          }
        }
      }
      r2 = env;
      r3 = r2[2];
      r4 = r3.default;
      r3 = r4.decode;
      if (!(r5)) {
        r5 = "";
      }
      r3 = Reflect.apply(r3, r4, [r5]);
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[8];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.uint8OfBinaryString;
      r2 = Reflect.apply(r2, r1, [r3]);
      return r2;
    }, env);
  }

  // F21267
  function make21267(env) {
    return H.capture(function fn21267(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = arg1;
      r1 = env;
      r9 = r1[0];
      r2 = "base64";
      r1 = r6;
      if (!(r9 === r2)) {
        r2 = env.p;
        r3 = r2[2];
        r5 = r3.default;
        r4 = r5.decode;
        r3 = r6;
        if (!(r6)) {
          r3 = "";
        }
        r3 = Reflect.apply(r4, r5, [r3]);
        r4 = "bytes";
        if (!(r9 === r4)) {
          r7 = r2[0];
          r5 = r2[1];
          r4 = r5[8];
          r0 = void 0;
          r4 = Reflect.apply(r7, r0, [r4]);
          r4 = r4.bytesOfBinaryString;
          r6 = Reflect.apply(r4, r0, [r3]);
          r8 = "ascii";
          r4 = r6;
          if (!(r9 === r8)) {
            r5 = r5[8];
            r5 = Reflect.apply(r7, r0, [r5]);
            r5 = r5.utf8OfBytes;
            r4 = Reflect.apply(r5, r0, [r6]);
          }
          r1 = r4;
        } else {
          r4 = r2[0];
          r2 = r2[1];
          r2 = r2[8];
          r0 = void 0;
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = r2.uint8OfBinaryString;
          r1 = Reflect.apply(r2, r0, [r3]);
        }
      }
      return r1;
    }, env);
  }

  // F21268
  function make21268(env) {
    return H.capture(function fn21268(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = H.scope(null);
      r1 = arg1;
      r0[0] = r1;
      r1 = env;
      r1 = r1[0];
      if (r1) {
        r1 = r1.protection;
      }
      r1 = globalThis;
      r2 = H.globalValue("Promise");
      r1 = r2.resolve;
      r2 = Reflect.apply(r1, r2, []);
      r1 = r2.then;
      r0 = make31124(r0);
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F21269
  function make21269(env) {
    return H.capture(function fn21269() {
      return void 0;
    }, env);
  }

  // F21270
  function make21270(env) {
    return H.capture(function fn21270(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Array");
      r1 = r2.isArray;
      r1 = Reflect.apply(r1, r2, [r0]);
      if (!(r1)) {
        r0 = [];
      }
      return r0;
    }, env);
  }

  // F21271
  function make21271(env) {
    return H.capture(function fn21271(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg1;
      r2 = r5;
      if (r2) {
        r3 = r5.created;
        r0 = void 0;
        r4 = null;
        if (!(r3 === r0)) {
          r3 = r5.created;
          r4 = null;
          if (!(r3 === r4)) {
            r3 = globalThis;
            r6 = H.globalValue("Number");
            r3 = r5.created;
            r4 = Reflect.apply(r6, r0, [r3]);
          }
        }
        r3 = {};
        r10 = r3;
        r9 = r5;
        r6 = H.spread(r10, r9);
        r6 = globalThis;
        r8 = H.globalValue("Number");
        r7 = r5.size;
        r7 = Reflect.apply(r8, r0, [r7]);
        H.own(r3, "size", r7);
        r6 = H.globalValue("Number");
        r5 = r5.lastModified;
        r5 = Reflect.apply(r6, r0, [r5]);
        H.own(r3, "lastModified", r5);
        H.own(r3, "created", r4);
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F21272
  function make21272(env) {
    return H.capture(function fn21272() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r0 = env;
      r0 = r0[0];
      if (r0) {
        r0 = r0.protection;
      }
      r0 = globalThis;
      r1 = H.globalValue("Promise");
      r0 = r1.resolve;
      r0 = Reflect.apply(r0, r1, []);
      return r0;
    }, env);
  }

  // F21273
  function make21273(env) {
    return H.capture(function fn21273() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r0 = env;
      r0 = r0[0];
      if (r0) {
        r0 = r0.protection;
      }
      r0 = globalThis;
      r1 = H.globalValue("Promise");
      r0 = r1.resolve;
      r0 = Reflect.apply(r0, r1, []);
      return r0;
    }, env);
  }

  // F21274
  function make21274(env) {
    return H.capture(function fn21274(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = globalThis;
      r1 = H.globalValue("Array");
      r0 = r1.isArray;
      r1 = Reflect.apply(r0, r1, [r3]);
      r0 = r3;
      if (r1) {
        r1 = env;
        r2 = r3.map;
        r1 = r1[8];
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F21275
  function make21275(env) {
    return H.capture(function fn21275() {
      return void 0;
    }, env);
  }

  // F21276
  function make21276(env) {
    return H.capture(function fn21276(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Boolean");
      r1 = r3;
      if (r1) {
        r1 = r3.exists;
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F21277
  function make21277(env) {
    return H.capture(function fn21277() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env.p;
      r1 = env;
      r4 = r1[2];
      if (!(!(typeof r4 === "string"))) {
        r6 = r5[0];
        r1 = r5[1];
        r2 = r1[7];
        r0 = void 0;
        r2 = Reflect.apply(r6, r0, [r2]);
        r2 = r2.requireNativeModule;
        r3 = Reflect.apply(r2, r0, []);
        r2 = r3.stat;
        r1 = r1[10];
        r1 = Reflect.apply(r6, r0, [r1]);
        r1 = r1.pathOf;
        r1 = Reflect.apply(r1, r0, [r4]);
        r3 = Reflect.apply(r2, r3, [r1]);
        r2 = r3.then;
        r1 = make21271(r0);
        r1 = Reflect.apply(r2, r3, [r1]);
      } else {
        r2 = globalThis;
        r4 = H.globalValue("Promise");
        r3 = r4.reject;
        r6 = r5[13];
        if (!(typeof r6 === "function")) {
          r9 = "Trying to call a non-function";
          r6 = H.invalid(r9);
        }
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[9];
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r5]);
        r6 = r5.addCode;
        r5 = H.globalValue("TypeError");
        r7 = void 0;
        r9 = "Missing argument \"path\" ";
        r10 = r7;
        r2 = Reflect.construct(r5, [r9]);
        r5 = "EINVAL";
        r2 = H.isObject(r2) ? r2 : r7;
        r2 = Reflect.apply(r6, r0, [r5, r2]);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F21278
  function make21278(env) {
    return H.capture(function fn21278(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = globalThis;
            r6 = H.globalValue("Math");
            r4 = r6.floor;
            r2 = arg1;
            r2 = r2.size;
            r8 = Reflect.apply(r4, r6, [r2]);
            r3[4] = r8;
            r4 = r3[0];
            if (r4) { block = 42; continue; }
            r4 = 0;
          case 42:
            r0 = 0;
            if (r4 < r0) { block = 66; continue; }
            r2 = r4;
            if (r4) { block = 87; continue; }
            r2 = r4;
            if (r2 === r0) { block = 87; continue; }
            r2 = r8;
            block = 87; continue;
          case 66:
            r7 = H.globalValue("Math");
            r6 = r7.max;
            r4 = r8 + r4;
            r2 = Reflect.apply(r6, r7, [r0, r4]);
          case 87:
            r3[0] = r2;
            r7 = r3[1];
            r4 = r3[4];
            if (r7 < r0) { block = 121; continue; }
            r2 = r7;
            if (r7) { block = 142; continue; }
            r2 = r7;
            if (r2 === r0) { block = 142; continue; }
            r2 = r4;
            block = 142; continue;
          case 121:
            r6 = H.globalValue("Math");
            r5 = r6.max;
            r4 = r4 + r7;
            r2 = Reflect.apply(r5, r6, [r0, r4]);
          case 142:
            r3[1] = r2;
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F21279
  function make21279(env) {
    return H.capture(function fn21279() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_requireNativeModule = value4.requireNativeModule;
      const value5 = get_requireNativeModule();
      const get_slice = value5.slice;
      const value6 = env[2];
      const value7 = env[3];
      const value8 = env[0];
      const value9 = env[1];
      return Reflect.apply(get_slice, value5, [value6, value7, value8, value9]);
    }, env);
  }

  // F21280
  function make21280(env) {
    return H.capture(function fn21280() {
      return void 0;
    }, env);
  }

  // F21281
  function make21281(env) {
    return H.capture(function fn21281(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Boolean");
      r1 = r3;
      if (r1) {
        r1 = r3.isDirectory;
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F21282
  function make21282(env) {
    return H.capture(function fn21282(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = r3;
      if (r1) {
        r2 = env;
        r2 = r2[9];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F21283 · get
  function make21283(env) {
    return H.capture(function get() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env.p;
      r2 = r3[6];
      r1 = null;
      if (!(!(r2 == r1))) {
        r4 = r3[0];
        r2 = r3[1];
        r2 = r2[7];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.requireNativeModule;
        r4 = Reflect.apply(r2, r0, []);
        r2 = r4.getConstants;
        r2 = Reflect.apply(r2, r4, []);
        r3[6] = r2;
      }
      r2 = env;
      r3 = r3[6];
      r2 = r2[0];
      r2 = r3[r2];
      if (!(!(r2 == r1))) {
        r2 = "";
      }
      return r2;
    }, env);
  }

  // F21284
  function make21284(env) {
    return H.capture(function fn21284() {
      return void 0;
    }, env);
  }

  // F21285
  function make21285(env) {
    return H.capture(function fn21285() {
      return void 0;
    }, env);
  }

  // F31124
  function make31124(env) {
    return H.capture(function fn31124() {
      return env[0];
    }, env);
  }

  return make1098(void 0);
};
