// Metro 1907 · readInstalled
module.exports = function(H) {
  // F1908
  function make1908(env) {
    return H.capture(function module1907(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make13471(scope);
      const fn_readInstalled = make13472(scope);
      scope[11] = fn_readInstalled;
      scope[12] = make13473(scope);
      scope[13] = make13474(void 0);
      const fn_extensionAssetPath = make13475(scope);
      scope[14] = fn_extensionAssetPath;
      scope[15] = make13476(scope);
      const fn_extensionEntryPath = make13477(scope);
      scope[16] = fn_extensionEntryPath;
      scope[17] = make13478(scope);
      const fn_verifyVersion = make13479(scope);
      scope[18] = fn_verifyVersion;
      scope[19] = make13480(scope);
      scope[20] = make13481(scope);
      scope[21] = make13482(scope);
      scope[22] = make13484(scope);
      scope[23] = make13486(scope);
      scope[24] = make13487(scope);
      scope[25] = make13488(scope);
      scope[26] = make13490(scope);
      scope[27] = make13492(scope);
      scope[28] = make13493(scope);
      scope[29] = make13494(scope);
      scope[30] = make13495(scope);
      scope[31] = make13496(scope);
      scope[32] = make13497(void 0);
      scope[33] = make13498(scope);
      scope[34] = make13499(scope);
      scope[35] = make13501(scope);
      scope[36] = make13502(scope);
      scope[37] = make13503(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EXTENSIONS_ROOT = void 0;
      exports.STORE_DIR_NAME = void 0;
      exports.base64BytesOf = make13470(void 0);
      exports.extensionAssetPath = fn_extensionAssetPath;
      exports.extensionEntryPath = fn_extensionEntryPath;
      exports.installExtension = make13489(scope);
      exports.installLocalExtension = make13491(scope);
      exports.readInstalled = fn_readInstalled;
      exports.reconcileDeclarations = make13483(scope);
      exports.resolveInstalled = make13485(scope);
      exports.uninstallExtension = make13500(scope);
      exports.verifyVersion = fn_verifyVersion;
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
      const get_default3 = value7.default;
      const get_fs = get_default3.fs;
      const get_dirs = get_fs.dirs;
      const get_DocumentDir = get_dirs.DocumentDir;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value8 = Reflect.apply(get_concat, "", [get_DocumentDir, "/extensions"]);
      exports.EXTENSIONS_ROOT = value8;
      scope[4] = value8;
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value9 = Reflect.apply(get_concat2, "", [value8, "/installed.json"]);
      scope[5] = value9;
      exports.STORE_DIR_NAME = "data";
      scope[6] = "data";
      scope[7] = 20000;
      scope[8] = 2;
      scope[9] = 8;
      scope[38] = make13504(void 0);
      return void 0;
    }, env);
  }

  // F13470 · base64BytesOf
  function make13470(env) {
    return H.capture(function base64BytesOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg1;
      r4 = r7.endsWith;
      r3 = "==";
      r3 = Reflect.apply(r4, r7, [r3]);
      r1 = 2;
      if (!(r3)) {
        r4 = r7.endsWith;
        r3 = "=";
        r3 = Reflect.apply(r4, r7, [r3]);
        r0 = 0;
        if (r3) {
          r0 = 1;
        }
        r1 = r0;
      }
      r5 = globalThis;
      r4 = H.globalValue("Math");
      r3 = r4.max;
      r6 = H.globalValue("Math");
      r5 = r6.floor;
      r7 = r7.length;
      r0 = 3;
      r2 = r7 * r0;
      r0 = 4;
      r0 = r2 / r0;
      r5 = Reflect.apply(r5, r6, [r0]);
      r0 = r5 - r1;
      r1 = 0;
      r3 = Reflect.apply(r3, r4, [r1, r0]);
      return r3;
    }, env);
  }

  // F13471 · narrowVersion
  function make13471(env) {
    return H.capture(function narrowVersion(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r5 = void 0;
              r4 = void 0;
              r3 = void 0;
              if (!r2) { block = 876; continue; }
              if (!(typeof r2 === "object")) { block = 876; continue; }
              r0 = r2.versionName;
              if (!(typeof r0 === "string")) { block = 872; continue; }
              r0 = globalThis;
              r6 = H.globalValue("Array");
              r1 = r6.isArray;
              r0 = r2.files;
              r0 = Reflect.apply(r1, r6, [r0]);
              if (!r0) { block = 872; continue; }
              r6 = [];
              r7 = r2.files;
              r0 = r7;
              r1 = H.begin(r0);
            case 83:
              handler = -1;
              r7 = r0;
              step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
              r8 = r1;
              if (r8 === r5) { block = 276; continue; }
              handler = 269;
              r4 = r7;
              if (typeof r7 === "string") { block = 259; continue; }
              r7 = r4;
              if (!r7) { block = 249; continue; }
              r7 = r4;
              if (!(typeof r7 === "object")) { block = 249; continue; }
              r7 = r4;
              r3 = r7;
              r7 = r7.path;
              if (!(typeof r7 === "string")) { block = 239; continue; }
              r7 = r3;
              r7 = r7.size;
              if (!(typeof r7 === "number")) { block = 239; continue; }
              r7 = r3;
              r7 = r7.sha256;
              if (!(typeof r7 === "string")) { block = 239; continue; }
              r8 = r6.push;
              r7 = {path: null, size: null, sha256: null};
              r9 = r3;
              r10 = r9.path;
              r7.path = r10;
              r10 = r9.size;
              r7.size = r10;
              r9 = r9.sha256;
              r7.sha256 = r9;
              r7 = Reflect.apply(r8, r6, [r7]);
              block = 83; continue;
            case 239:
              handler = -1;
              r0 = r1;
              H.close(r0, false);
              r0 = null;
              return r0;
            case 249:
              handler = -1;
              r0 = r1;
              H.close(r0, false);
              r0 = null;
              return r0;
            case 259:
              handler = -1;
              r0 = r1;
              H.close(r0, false);
              r0 = null;
              return r0;
            case 269:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 276:
              handler = -1;
              r0 = r6.length;
              r1 = 0;
              if (r0 === r1) { block = 868; continue; }
              r3 = env;
              r0 = {};
              r4 = r3[0];
              r3 = r3[1];
              r7 = r3[3];
              r7 = Reflect.apply(r4, r5, [r7]);
              r7 = r7.parseExtensionMetadata;
              r11 = Reflect.apply(r7, r5, [r2]);
              r12 = r0;
              r7 = H.spread(r12, r11);
              r8 = r2.id;
              r7 = 0;
              if (!(typeof r8 === "number")) { block = 350; continue; }
              r7 = r2.id;
            case 350:
              handler = -1;
              H.own(r0, "id", r7);
              r9 = r2.slug;
              r8 = "";
              r7 = r8;
              if (!(typeof r9 === "string")) { block = 381; continue; }
              r7 = r2.slug;
            case 381:
              handler = -1;
              H.own(r0, "slug", r7);
              r7 = r2.name;
              if (typeof r7 === "string") { block = 413; continue; }
              r7 = r2.slug;
              if (r7) { block = 411; continue; }
              r7 = r8;
            case 411:
              handler = -1;
              block = 418; continue;
            case 413:
              handler = -1;
              r7 = r2.name;
            case 418:
              handler = -1;
              H.own(r0, "name", r7);
              r7 = r2.versionName;
              H.own(r0, "versionName", r7);
              r8 = r2.apiVersion;
              r7 = "1";
              if (!(typeof r8 === "string")) { block = 462; continue; }
              r7 = r2.apiVersion;
            case 462:
              handler = -1;
              H.own(r0, "apiVersion", r7);
              H.own(r0, "files", r6);
              r6 = r3[4];
              r6 = Reflect.apply(r4, r5, [r6]);
              r7 = r6.declaredCapabilities;
              r6 = r2.capabilities;
              r6 = Reflect.apply(r7, r5, [r6]);
              H.own(r0, "capabilities", r6);
              r7 = r2.origin;
              r6 = "plugin";
              if (r7 === r6) { block = 544; continue; }
              r9 = r2.origin;
              r7 = "store";
              r8 = "dev";
              if (!(r9 === r8)) { block = 541; continue; }
              r7 = r8;
            case 541:
              handler = -1;
              r6 = r7;
            case 544:
              handler = -1;
              H.own(r0, "origin", r6);
              r6 = r3[5];
              r6 = Reflect.apply(r4, r5, [r6]);
              r7 = r6.entryOfRecord;
              r6 = r2.entry;
              r6 = Reflect.apply(r7, r5, [r6]);
              H.own(r0, "entry", r6);
              r6 = r3[6];
              r6 = Reflect.apply(r4, r5, [r6]);
              r7 = r6.hostDataOfRecord;
              r6 = r2.hostData;
              r6 = Reflect.apply(r7, r5, [r6]);
              H.own(r0, "hostData", r6);
              r6 = r3[7];
              r6 = Reflect.apply(r4, r5, [r6]);
              r7 = r6.dockOfRecord;
              r6 = r2.dock;
              r6 = Reflect.apply(r7, r5, [r6]);
              H.own(r0, "dock", r6);
              r6 = r3[8];
              r6 = Reflect.apply(r4, r5, [r6]);
              r7 = r6.toolbarOfRecord;
              r6 = r2.toolbar;
              r6 = Reflect.apply(r7, r5, [r6]);
              H.own(r0, "toolbar", r6);
              r6 = r3[9];
              r6 = Reflect.apply(r4, r5, [r6]);
              r7 = r6.pageOriginOfRecord;
              r6 = r2.pageOrigin;
              r6 = Reflect.apply(r7, r5, [r6]);
              H.own(r0, "pageOrigin", r6);
              r6 = r3[10];
              r6 = Reflect.apply(r4, r5, [r6]);
              r7 = r6.chromeOfRecord;
              r6 = r2.chrome;
              r6 = Reflect.apply(r7, r5, [r6]);
              H.own(r0, "chrome", r6);
              r6 = r3[10];
              r6 = Reflect.apply(r4, r5, [r6]);
              r7 = r6.swipeOfRecord;
              r6 = r2.swipe;
              r6 = Reflect.apply(r7, r5, [r6]);
              H.own(r0, "swipe", r6);
              r6 = r3[11];
              r6 = Reflect.apply(r4, r5, [r6]);
              r7 = r6.parseSwipeWhen;
              r6 = r2.swipeWhen;
              r6 = Reflect.apply(r7, r5, [r6]);
              H.own(r0, "swipeWhen", r6);
              r3 = r3[12];
              r3 = Reflect.apply(r4, r5, [r3]);
              r4 = r3.placementOfRecord;
              r3 = r2.placement;
              r3 = Reflect.apply(r4, r5, [r3]);
              H.own(r0, "placement", r3);
              r3 = r2.installedAt;
              r1 = 0;
              if (!(typeof r3 === "number")) { block = 860; continue; }
              r1 = r2.installedAt;
            case 860:
              handler = -1;
              H.own(r0, "installedAt", r1);
              return r0;
            case 868:
              handler = -1;
              r0 = null;
              return r0;
            case 872:
              handler = -1;
              r0 = null;
              return r0;
            case 876:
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

  // F13472 · readInstalled
  function make13472(env) {
    return H.capture(function readInstalled() {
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

  // F13473 · _readInstalled
  function make13473(env) {
    return H.capture(function _readInstalled() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24399(r4);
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

  // F13474 · versionDirOf
  function make13474(env) {
    return H.capture(function versionDirOf(arg1, arg2) {
      const global_encodeURIComponent = H.globalValue("encodeURIComponent");
      const value = global_encodeURIComponent(arg1);
      const global_encodeURIComponent2 = H.globalValue("encodeURIComponent");
      const value2 = global_encodeURIComponent2(arg2);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, "/", value2]);
    }, env);
  }

  // F13475 · extensionAssetPath
  function make13475(env) {
    return H.capture(function extensionAssetPath(arg1, arg2, arg3) {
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

  // F13476 · _extensionAssetPath
  function make13476(env) {
    return H.capture(function _extensionAssetPath() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24400(r4);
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

  // F13477 · extensionEntryPath
  function make13477(env) {
    return H.capture(function extensionEntryPath(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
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

  // F13478 · _extensionEntryPath
  function make13478(env) {
    return H.capture(function _extensionEntryPath() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24401(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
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

  // F13479 · verifyVersion
  function make13479(env) {
    return H.capture(function verifyVersion(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[19];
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

  // F13480 · _verifyVersion
  function make13480(env) {
    return H.capture(function _verifyVersion() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24402(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[19] = r2;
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

  // F13481 · reconcileRecord
  function make13481(env) {
    return H.capture(function reconcileRecord(arg1) {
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

  // F13482 · _reconcileRecord
  function make13482(env) {
    return H.capture(function _reconcileRecord() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24403(r4);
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

  // F13483 · reconcileDeclarations
  function make13483(env) {
    return H.capture(function reconcileDeclarations(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[22];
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

  // F13484 · _reconcileDeclarations
  function make13484(env) {
    return H.capture(function _reconcileDeclarations() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24404(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[22] = r2;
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

  // F13485 · resolveInstalled
  function make13485(env) {
    return H.capture(function resolveInstalled(arg1) {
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

  // F13486 · _resolveInstalled
  function make13486(env) {
    return H.capture(function _resolveInstalled() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24405(r4);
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

  // F13487 · writeRecord
  function make13487(env) {
    return H.capture(function writeRecord(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[25];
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

  // F13488 · _writeRecord
  function make13488(env) {
    return H.capture(function _writeRecord() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24406(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[25] = r2;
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

  // F13489 · installExtension
  function make13489(env) {
    return H.capture(function installExtension(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[26];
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

  // F13490 · _installExtension
  function make13490(env) {
    return H.capture(function _installExtension() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24407(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[26] = r2;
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

  // F13491 · installLocalExtension
  function make13491(env) {
    return H.capture(function installLocalExtension(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[27];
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

  // F13492 · _installLocalExtension
  function make13492(env) {
    return H.capture(function _installLocalExtension() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24408(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[27] = r2;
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

  // F13493 · stageAndCommit
  function make13493(env) {
    return H.capture(function stageAndCommit(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[29];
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

  // F13494 · _stageAndCommit
  function make13494(env) {
    return H.capture(function _stageAndCommit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24409(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[29] = r2;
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

  // F13495 · manifestOf
  function make13495(env) {
    return H.capture(function manifestOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[31];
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

  // F13496 · _manifestOf
  function make13496(env) {
    return H.capture(function _manifestOf() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24410(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[31] = r2;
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

  // F13497 · stripPrevious
  function make13497(env) {
    return H.capture(function stripPrevious(arg1) {
      arg1.previous;
      const value = {};
      const value2 = Object.setPrototypeOf({previous: 0}, null);
      return H.spread(value, arg1, value2);
    }, env);
  }

  // F13498 · pruneOldVersions
  function make13498(env) {
    return H.capture(function pruneOldVersions(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[34];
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

  // F13499 · _pruneOldVersions
  function make13499(env) {
    return H.capture(function _pruneOldVersions() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24411(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[34] = r2;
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

  // F13500 · uninstallExtension
  function make13500(env) {
    return H.capture(function uninstallExtension(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[35];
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

  // F13501 · _uninstallExtension
  function make13501(env) {
    return H.capture(function _uninstallExtension() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24412(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[35] = r2;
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

  // F13502 · fetchFileWithRetry
  function make13502(env) {
    return H.capture(function fetchFileWithRetry(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[37];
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

  // F13503 · _fetchFileWithRetry
  function make13503(env) {
    return H.capture(function _fetchFileWithRetry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24413(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[37] = r2;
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

  // F13504 · normalizeSha
  function make13504(env) {
    return H.capture(function normalizeSha(arg1) {
      const global_String = H.globalValue("String");
      const value = global_String(arg1);
      const get_trim = value.trim;
      const value2 = Reflect.apply(get_trim, value, []);
      const get_toLowerCase = value2.toLowerCase;
      return Reflect.apply(get_toLowerCase, value2, []);
    }, env);
  }

  // F24399
  function make24399(env) {
    return H.capture(function fn24399() {
      const scope = H.scope(env);
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make32710(scope));
    }, env);
  }

  // F24400
  function make24400(env) {
    return H.capture(function fn24400(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[6] = 0;
      scope[5] = 0;
      return H.generator(make32711(scope));
    }, env);
  }

  // F24401
  function make24401(env) {
    return H.capture(function fn24401(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[5] = 0;
      scope[6] = 0;
      const value2 = H.generator(make32712(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24402
  function make24402(env) {
    return H.capture(function fn24402(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make32713(scope));
    }, env);
  }

  // F24403
  function make24403(env) {
    return H.capture(function fn24403(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make32714(scope));
    }, env);
  }

  // F24404
  function make24404(env) {
    return H.capture(function fn24404(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make32715(scope));
    }, env);
  }

  // F24405
  function make24405(env) {
    return H.capture(function fn24405(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make32716(scope));
    }, env);
  }

  // F24406
  function make24406(env) {
    return H.capture(function fn24406(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      return H.generator(make32717(scope));
    }, env);
  }

  // F24407
  function make24407(env) {
    return H.capture(function fn24407(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = 0;
      return H.generator(make32718(scope));
    }, env);
  }

  // F24408
  function make24408(env) {
    return H.capture(function fn24408(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[6] = 0;
      return H.generator(make32719(scope));
    }, env);
  }

  // F24409
  function make24409(env) {
    return H.capture(function fn24409(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[14] = 0;
      scope[15] = 0;
      scope[13] = 0;
      return H.generator(make32720(scope));
    }, env);
  }

  // F24410
  function make24410(env) {
    return H.capture(function fn24410(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make32721(scope));
    }, env);
  }

  // F24411
  function make24411(env) {
    return H.capture(function fn24411(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make32722(scope));
    }, env);
  }

  // F24412
  function make24412(env) {
    return H.capture(function fn24412(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make32723(scope));
    }, env);
  }

  // F24413
  function make24413(env) {
    return H.capture(function fn24413(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make32724(scope));
    }, env);
  }

  // F32710 · ?anon_0_
  function make32710(env) {
    return H.capture(function fn32710() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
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
              if (r0 === r4) { block = 963; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = "utf8";
              r11 = globalThis;
              r10 = null;
              r9 = "previous";
              r8 = "current";
              if (r16 === r7) { block = 929; continue; }
            case 67:
              handler = 881;
              r2 = r4;
              r1[9] = r4;
              r16 = r1[8];
              if (r15 === r16) { block = 731; continue; }
              if (r5 === r16) { block = 706; continue; }
              if (r4 === r16) { block = 116; continue; }
              r16 = r1[6];
              r6 = r16;
              r1[7] = r5;
              r17 = r1[0];
              H.close(r17, true);
              throw r16;
            case 116:
              handler = 881;
              if (r3 === r5) { block = 697; continue; }
              if (r3 === r4) { block = 674; continue; }
              r16 = r1[4];
              r16[0] = r0;
              r19 = H.globalValue("JSON");
              r18 = r19.parse;
              r17 = r16[0];
              r17 = Reflect.apply(r18, r19, [r17]);
              r16[1] = r17;
              r16 = r16[1];
              if (!r16) { block = 649; continue; }
              r16 = r1[4];
              r17 = r16[1];
              if (!(typeof r17 === "object")) { block = 649; continue; }
              r17 = {};
              r16[2] = r17;
              r18 = H.globalValue("Object");
              r17 = r18.entries;
              r16 = r16[1];
              r16 = Reflect.apply(r17, r18, [r16]);
              r1[1] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[1] = r17;
              r1[0] = r16;
            case 232:
              handler = 881;
              r17 = r1[1];
              r16 = r1[0];
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r1[0] = r16;
              if (r16 === r13) { block = 618; continue; }
              r1[7] = r4;
              r1[2] = r17;
              r16 = r17;
              r18 = H.begin(r16);
              r1[2] = r16;
              r1[3] = r13;
              r17 = r18;
              step = H.next(r17); if (step) { r16 = step.value; } else { r17 = r16 = void 0; };
              r20 = r17;
              r17 = r20 === r13;
              if (r17) { block = 298; continue; }
              r1[3] = r16;
            case 298:
              handler = 881;
              r18 = r1[4];
              r16 = r1[3];
              r18[3] = r16;
              r1[3] = r13;
              r16 = r20;
              if (r17) { block = 354; continue; }
              r19 = r1[2];
              r18 = r20;
              step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
              r19 = r18 === r13;
              r17 = r19;
              r16 = r18;
              if (r19) { block = 354; continue; }
              r1[3] = r20;
              r17 = r19;
              r16 = r18;
            case 354:
              handler = 881;
              r19 = r1[4];
              r18 = r1[3];
              r19[4] = r18;
              if (r17) { block = 372; continue; }
              H.close(r16, false);
            case 372:
              handler = 881;
              r16 = r1[4];
              r17 = r16[4];
              r16[5] = r17;
              r17 = r16[5];
              r18 = r17 !== r10;
              if (!r18) { block = 404; continue; }
              r17 = r16[5];
              r18 = typeof r17 === "object";
            case 404:
              handler = 881;
              if (!r18) { block = 433; continue; }
              r16 = r16[5];
              r16 = r8 in r16;
              if (r16) { block = 430; continue; }
              r17 = r1[4];
              r17 = r17[5];
              r16 = r9 in r17;
            case 430:
              handler = 881;
              r18 = r16;
            case 433:
              handler = 881;
              r16 = r1[4];
              r17 = r1[5];
              r16[6] = r18;
              r18 = r17[10];
              r17 = r16[6];
              if (r17) { block = 462; continue; }
              r17 = r16[4];
              block = 471; continue;
            case 462:
              handler = 881;
              r16 = r16[5];
              r17 = r16.current;
            case 471:
              handler = 881;
              r16 = r1[4];
              r17 = Reflect.apply(r18, r13, [r17]);
              r16[7] = r17;
              r16 = r16[7];
              if (r16) { block = 500; continue; }
              r1[7] = r5;
              block = 232; continue;
            case 500:
              handler = 881;
              r17 = r1[4];
              r18 = r17[6];
              r16 = null;
              if (!r18) { block = 536; continue; }
              r18 = r1[5];
              r18 = r18[10];
              r17 = r17[5];
              r17 = r17.previous;
              r16 = Reflect.apply(r18, r13, [r17]);
            case 536:
              handler = 881;
              r19 = r1[4];
              r19[8] = r16;
              r18 = r19[2];
              r17 = r19[3];
              r16 = {};
              r21 = r19[7];
              r22 = r16;
              r20 = H.spread(r22, r21);
              r19 = r19[7];
              r20 = r19.slug;
              if (r20) { block = 585; continue; }
              r19 = r1[4];
              r20 = r19[3];
            case 585:
              handler = 881;
              r19 = r1[4];
              H.own(r16, "slug", r20);
              r19 = r19[8];
              H.own(r16, "previous", r19);
              r18[r17] = r16;
              r1[7] = r5;
              block = 232; continue;
            case 618:
              handler = 881;
              r16 = r1[4];
              r17 = r16[2];
              r1[7] = r15;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 649:
              handler = 881;
              r1[7] = r15;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {};
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 674:
              handler = 881;
              r1[7] = r15;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 697:
              handler = 881;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 706:
              handler = 881;
              r1[7] = r15;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {};
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 731:
              handler = 881;
              if (r3 === r5) { block = 872; continue; }
              if (r3 === r4) { block = 853; continue; }
              r1[5] = r14;
              r16 = H.scope(null);
              r1[4] = r16;
              r16[0] = r13;
              r16[1] = r13;
              r16[2] = r13;
              r16[3] = r13;
              r16[4] = r13;
              r16[5] = r13;
              r16[6] = r13;
              r16[7] = r13;
              r16[8] = r13;
              r1[7] = r5;
              r16 = r14[3];
              r16 = r16.default;
              r18 = r16.fs;
              r17 = r18.readFile;
              r16 = r14[5];
              r17 = Reflect.apply(r17, r18, [r16, r12]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 853:
              handler = 881;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 872:
              handler = 881;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 881:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[6] = r16;
              r16 = r1[7];
              if (r15 === r16) { block = 920; continue; }
              if (r5 === r16) { block = 911; continue; }
              r1[8] = r7;
              block = 67; continue;
            case 911:
              handler = -1;
              r1[8] = r5;
              block = 67; continue;
            case 920:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 929:
              handler = -1;
              if (r3 === r5) { block = 961; continue; }
              if (r3 === r4) { block = 949; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 949:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 961:
              handler = -1;
              throw r0;
            case 963:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32711 · ?anon_0_
  function make32711(env) {
    return H.capture(function fn32711(arg1, arg2, arg3) {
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
              if (r0 === r4) { block = 426; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = globalThis;
              r11 = "/";
              r10 = "";
              r9 = "file://";
              if (r6 === r7) { block = 392; continue; }
            case 65:
              handler = 364;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[4];
              if (r15 === r6) { block = 195; continue; }
              if (r5 === r6) { block = 176; continue; }
              if (r3 === r5) { block = 167; continue; }
              if (r3 === r4) { block = 144; continue; }
              r16 = null;
              if (!r0) { block = 121; continue; }
              r6 = r1[3];
              r17 = r6[0];
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r16 = Reflect.apply(r6, r9, [r17]);
            case 121:
              handler = 364;
              r1[5] = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 144:
              handler = 364;
              r1[5] = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 167:
              handler = 364;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 176:
              handler = 364;
              r1[5] = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 195:
              handler = 364;
              if (r3 === r5) { block = 355; continue; }
              if (r3 === r4) { block = 336; continue; }
              r6 = H.scope(null);
              r1[3] = r6;
              r20 = r1[0];
              r17 = r1[1];
              r21 = r1[2];
              r6[0] = r13;
              r18 = r14[4];
              r16 = r14[13];
              r23 = Reflect.apply(r16, r13, [r20, r17]);
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r26 = r10;
              r25 = r18;
              r24 = r11;
              r22 = r11;
              r17 = Reflect.apply(r16, r26, [r25, r24, r23, r22, r21]);
              r6[0] = r17;
              r1[5] = r5;
              r6 = r14[3];
              r6 = r6.default;
              r16 = r6.fs;
              r6 = r16.exists;
              r16 = Reflect.apply(r6, r16, [r17]);
              r1[4] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 336:
              handler = 364;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 355:
              handler = 364;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 364:
              handler = -1;
              r6 = caught;
              r16 = r1[5];
              if (r15 === r16) { block = 383; continue; }
              r1[4] = r5;
              block = 65; continue;
            case 383:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 392:
              handler = -1;
              if (r3 === r5) { block = 424; continue; }
              if (r3 === r4) { block = 412; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 412:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 424:
              handler = -1;
              throw r0;
            case 426:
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

  // F32712 · ?anon_0_
  function make32712(env) {
    return H.capture(function fn32712(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 314; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 277; continue; }
              handler = 266;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 147; continue; }
              r5 = 1;
              if (r3 === r5) { block = 138; continue; }
              if (r3 === r4) { block = 119; continue; }
              r5 = r1[3];
              r7 = r1[4];
              r10 = r7[14];
              r9 = r5[0];
              r8 = r5[1];
              r7 = r5[2];
              r5 = void 0;
              r7 = Reflect.apply(r10, r5, [r9, r8, r7]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 119:
              handler = 266;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 138:
              handler = 266;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 147:
              handler = 266;
              r5 = 1;
              if (r3 === r5) { block = 257; continue; }
              if (r3 === r4) { block = 238; continue; }
              r7 = env.p;
              r1[4] = r7;
              r8 = H.scope(null);
              r1[3] = r8;
              r9 = void 0;
              r8[2] = r9;
              r7 = r1[0];
              r8[0] = r7;
              r7 = r1[1];
              r8[1] = r7;
              r7 = r1[2];
              if (!(r7 === r9)) { block = 211; continue; }
              r7 = "index.html";
            case 211:
              handler = 266;
              r8[2] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 238:
              handler = 266;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 257:
              handler = 266;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 266:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 277:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 312; continue; }
              if (r3 === r4) { block = 300; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 300:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 312:
              handler = -1;
              throw r0;
            case 314:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F32713 · ?anon_0_
  function make32713(env) {
    return H.capture(function fn32713(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1197; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 5;
              r16 = 0;
              r15 = globalThis;
              r14 = "/";
              r13 = "";
              r12 = "sha256";
              r11 = 6;
              r10 = void 0;
              r9 = env.p;
              r8 = 4;
              if (r18 === r7) { block = 1163; continue; }
            case 72:
              handler = 1102;
              r2 = r4;
              r1[10] = r4;
              r18 = r1[9];
              if (r16 === r18) { block = 629; continue; }
              if (r5 === r18) { block = 606; continue; }
              if (r4 === r18) { block = 586; continue; }
              if (r7 === r18) { block = 431; continue; }
              if (r8 === r18) { block = 286; continue; }
              if (r17 === r18) { block = 266; continue; }
              if (r3 === r5) { block = 257; continue; }
              if (r3 === r4) { block = 223; continue; }
              r18 = r1[5];
              r19 = r1[6];
              r18[7] = r0;
              r20 = r19[38];
              r19 = r18[7];
              r19 = Reflect.apply(r20, r10, [r19]);
              r18 = r18[5];
              r18 = r18.sha256;
              r18 = Reflect.apply(r20, r10, [r18]);
              if (!(r19 === r18)) { block = 189; continue; }
              r1[8] = r5;
              block = 927; continue;
            case 189:
              handler = 1102;
              r1[8] = r5;
              r18 = r1[3];
              H.close(r18, false);
              r1[8] = r16;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: false, done: true};
              return r18;
            case 223:
              handler = 1102;
              r1[8] = r5;
              r18 = r1[3];
              H.close(r18, false);
              r1[8] = r16;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 257:
              handler = 1102;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 266:
              handler = 1102;
              r18 = r1[7];
              r6 = r18;
              r1[8] = r5;
              r19 = r1[3];
              H.close(r19, true);
              throw r18;
            case 286:
              handler = 1102;
              if (r3 === r5) { block = 422; continue; }
              if (r3 === r4) { block = 388; continue; }
              r18 = r1[5];
              r18[4] = r0;
              r19 = r18[4];
              if (!r19) { block = 354; continue; }
              r20 = H.globalValue("Number");
              r19 = r18[4];
              r19 = r19.size;
              r19 = Reflect.apply(r20, r10, [r19]);
              r18 = r18[2];
              r18 = r18.size;
              if (!(r19 === r18)) { block = 354; continue; }
              r1[8] = r5;
              block = 768; continue;
            case 354:
              handler = 1102;
              r1[8] = r5;
              r18 = r1[1];
              H.close(r18, false);
              r1[8] = r16;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: false, done: true};
              return r18;
            case 388:
              handler = 1102;
              r1[8] = r5;
              r18 = r1[1];
              H.close(r18, false);
              r1[8] = r16;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 422:
              handler = 1102;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 431:
              handler = 1102;
              if (r3 === r5) { block = 577; continue; }
              if (r3 === r4) { block = 543; continue; }
              if (r0) { block = 479; continue; }
              r1[8] = r5;
              r18 = r1[1];
              H.close(r18, false);
              r1[8] = r16;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: false, done: true};
              return r18;
            case 479:
              handler = 1102;
              r18 = r1[5];
              r19 = r1[6];
              r19 = r19[3];
              r19 = r19.default;
              r20 = r19.fs;
              r19 = r20.stat;
              r18 = r18[3];
              r19 = Reflect.apply(r19, r20, [r18]);
              r1[9] = r8;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 543:
              handler = 1102;
              r1[8] = r5;
              r18 = r1[1];
              H.close(r18, false);
              r1[8] = r16;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 577:
              handler = 1102;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 586:
              handler = 1102;
              r18 = r1[7];
              r6 = r18;
              r1[8] = r5;
              r19 = r1[1];
              H.close(r19, true);
              throw r18;
            case 606:
              handler = 1102;
              r1[8] = r16;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: false, done: true};
              return r18;
            case 629:
              handler = 1102;
              if (r3 === r5) { block = 1093; continue; }
              if (r3 === r4) { block = 1074; continue; }
              r1[6] = r9;
              r20 = H.scope(null);
              r1[5] = r20;
              r18 = r1[0];
              r20[0] = r18;
              r20[1] = r10;
              r20[2] = r10;
              r20[3] = r10;
              r20[4] = r10;
              r20[5] = r10;
              r20[6] = r10;
              r20[7] = r10;
              r1[8] = r5;
              r22 = r9[4];
              r23 = r9[13];
              r21 = r18.slug;
              r19 = r18.versionName;
              r21 = Reflect.apply(r23, r10, [r21, r19]);
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r19 = Reflect.apply(r19, r13, [r22, r14, r21]);
              r20[1] = r19;
              r18 = r18.files;
              r1[2] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[2] = r19;
              r1[1] = r18;
            case 768:
              handler = 1102;
              r19 = r1[2];
              r18 = r1[1];
              step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
              r1[1] = r18;
              if (r18 === r10) { block = 895; continue; }
              r18 = r1[5];
              r19 = r1[6];
              r1[8] = r4;
              r18[2] = r20;
              r22 = r18[1];
              r20 = r18[2];
              r21 = r20.path;
              r20 = H.globalValue("HermesInternal");
              r20 = r20.concat;
              r20 = Reflect.apply(r20, r13, [r22, r14, r21]);
              r18[3] = r20;
              r19 = r19[3];
              r19 = r19.default;
              r20 = r19.fs;
              r19 = r20.exists;
              r18 = r18[3];
              r19 = Reflect.apply(r19, r20, [r18]);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 895:
              handler = 1102;
              r18 = r1[5];
              r18 = r18[0];
              r18 = r18.files;
              r1[4] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[4] = r19;
              r1[3] = r18;
            case 927:
              handler = 1102;
              r19 = r1[4];
              r18 = r1[3];
              step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
              r1[3] = r18;
              if (r18 === r10) { block = 1055; continue; }
              r18 = r1[5];
              r19 = r1[6];
              r1[8] = r7;
              r18[5] = r20;
              r22 = r18[1];
              r20 = r18[5];
              r21 = r20.path;
              r20 = H.globalValue("HermesInternal");
              r20 = r20.concat;
              r20 = Reflect.apply(r20, r13, [r22, r14, r21]);
              r18[6] = r20;
              r19 = r19[3];
              r19 = r19.default;
              r20 = r19.fs;
              r19 = r20.hash;
              r18 = r18[6];
              r19 = Reflect.apply(r19, r20, [r18, r12]);
              r1[9] = r11;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 1055:
              handler = 1102;
              r1[8] = r16;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: true, done: true};
              return r18;
            case 1074:
              handler = 1102;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1093:
              handler = 1102;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1102:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[7] = r18;
              r18 = r1[8];
              if (r16 === r18) { block = 1154; continue; }
              if (r5 === r18) { block = 1145; continue; }
              if (r4 === r18) { block = 1136; continue; }
              r1[9] = r17;
              block = 72; continue;
            case 1136:
              handler = -1;
              r1[9] = r4;
              block = 72; continue;
            case 1145:
              handler = -1;
              r1[9] = r5;
              block = 72; continue;
            case 1154:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 1163:
              handler = -1;
              if (r3 === r5) { block = 1195; continue; }
              if (r3 === r4) { block = 1183; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1183:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1195:
              handler = -1;
              throw r0;
            case 1197:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32714 · ?anon_0_
  function make32714(env) {
    return H.capture(function fn32714(arg1) {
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
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1609; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r21 = 0;
              r20 = env.p;
              r19 = void 0;
              r18 = globalThis;
              r17 = "/";
              r16 = "";
              r15 = true;
              r14 = ",";
              r13 = null;
              r12 = "screen";
              r11 = "on";
              r10 = "bare";
              r9 = "frame";
              r8 = false;
              if (r6 === r7) { block = 1575; continue; }
            case 87:
              handler = 1547;
              r2 = r4;
              r1[10] = r4;
              r6 = r1[9];
              if (r21 === r6) { block = 1348; continue; }
              if (r5 === r6) { block = 1317; continue; }
              if (r4 === r6) { block = 218; continue; }
              if (r3 === r5) { block = 209; continue; }
              if (r3 === r4) { block = 186; continue; }
              r6 = r1[6];
              r22 = r1[7];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[13];
              r22 = Reflect.apply(r23, r19, [r22]);
              r22 = r22.notifyExtensionsChanged;
              r22 = Reflect.apply(r22, r19, []);
              r22 = r6[13];
              r1[8] = r21;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 186:
              handler = 1547;
              r1[8] = r21;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 209:
              handler = 1547;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 218:
              handler = 1547;
              if (r3 === r5) { block = 1308; continue; }
              if (r3 === r4) { block = 1285; continue; }
              r6 = r1[6];
              r6[1] = r0;
              r22 = r6[0];
              r22 = r22.hostData;
              r6[2] = r22;
              r6[3] = r8;
              r6 = r6[2];
              if (!(r6 === r13)) { block = 306; continue; }
              r6 = r1[6];
              r6 = r6[1];
              r6 = r6.hostData;
              if (r6 === r13) { block = 306; continue; }
              r6 = r1[6];
              r22 = r6[1];
              r22 = r22.hostData;
              r6[2] = r22;
              r6[3] = r15;
            case 306:
              handler = 1547;
              r6 = r1[6];
              r22 = r6[0];
              r22 = r22.entry;
              r6[4] = r22;
              r6 = r6[4];
              if (!(r6 === r13)) { block = 372; continue; }
              r6 = r1[6];
              r6 = r6[1];
              r6 = r6.entry;
              if (r6 === r13) { block = 372; continue; }
              r6 = r1[6];
              r22 = r6[1];
              r22 = r22.entry;
              r6[4] = r22;
              r6[3] = r15;
            case 372:
              handler = 1547;
              r6 = r1[6];
              r22 = r6[0];
              r22 = r22.pageOrigin;
              r6[5] = r22;
              r6 = r6[5];
              if (!(r6 === r13)) { block = 438; continue; }
              r6 = r1[6];
              r6 = r6[1];
              r6 = r6.pageOrigin;
              if (r6 === r13) { block = 438; continue; }
              r6 = r1[6];
              r22 = r6[1];
              r22 = r22.pageOrigin;
              r6[5] = r22;
              r6[3] = r15;
            case 438:
              handler = 1547;
              r6 = r1[6];
              r6 = r6[0];
              r6 = r6.chrome;
              r1[1] = r6;
              if (!(r6 == r13)) { block = 464; continue; }
              r1[1] = r9;
            case 464:
              handler = 1547;
              r6 = r1[6];
              r22 = r1[1];
              r6[6] = r22;
              r22 = r6[6];
              if (!(r22 === r9)) { block = 510; continue; }
              r6 = r6[1];
              r6 = r6.chrome;
              if (!(r6 === r10)) { block = 510; continue; }
              r6 = r1[6];
              r6[6] = r10;
              r6[3] = r15;
            case 510:
              handler = 1547;
              r6 = r1[6];
              r6 = r6[0];
              r6 = r6.swipe;
              r1[2] = r6;
              if (!(r6 == r13)) { block = 536; continue; }
              r1[2] = r11;
            case 536:
              handler = 1547;
              r6 = r1[6];
              r22 = r1[2];
              r6[7] = r22;
              r6 = r6[1];
              r6 = r6.swipe;
              if (r6 === r13) { block = 606; continue; }
              r6 = r1[6];
              r22 = r6[7];
              r6 = r6[1];
              r6 = r6.swipe;
              if (r22 === r6) { block = 606; continue; }
              r6 = r1[6];
              r22 = r6[1];
              r22 = r22.swipe;
              r6[7] = r22;
              r6[3] = r15;
            case 606:
              handler = 1547;
              r6 = r1[6];
              r6 = r6[0];
              r6 = r6.swipeWhen;
              r1[3] = r6;
              if (!(r6 == r13)) { block = 636; continue; }
              r6 = [];
              r1[3] = r6;
            case 636:
              handler = 1547;
              r6 = r1[6];
              r22 = r1[3];
              r6[8] = r22;
              r6 = r6[1];
              r6 = r6.swipeWhen;
              r6 = r6.length;
              if (!(r6 > r21)) { block = 743; continue; }
              r6 = r1[6];
              r24 = H.globalValue("JSON");
              r23 = r24.stringify;
              r22 = r6[8];
              r22 = Reflect.apply(r23, r24, [r22]);
              r24 = H.globalValue("JSON");
              r23 = r24.stringify;
              r6 = r6[1];
              r6 = r6.swipeWhen;
              r6 = Reflect.apply(r23, r24, [r6]);
              if (r22 === r6) { block = 743; continue; }
              r6 = r1[6];
              r22 = r6[1];
              r22 = r22.swipeWhen;
              r6[8] = r22;
              r6[3] = r15;
            case 743:
              handler = 1547;
              r6 = r1[6];
              r6 = r6[0];
              r6 = r6.placement;
              r1[4] = r6;
              if (!(r6 == r13)) { block = 769; continue; }
              r1[4] = r12;
            case 769:
              handler = 1547;
              r6 = r1[6];
              r22 = r1[4];
              r6[9] = r22;
              r22 = r6[9];
              if (!(r22 === r12)) { block = 825; continue; }
              r6 = r6[1];
              r6 = r6.placement;
              if (r6 === r12) { block = 825; continue; }
              r6 = r1[6];
              r22 = r6[1];
              r22 = r22.placement;
              r6[9] = r22;
              r6[3] = r15;
            case 825:
              handler = 1547;
              r6 = r1[6];
              r22 = r6[0];
              r22 = r22.dock;
              r6[10] = r22;
              r6 = r6[10];
              if (!(r6 === r13)) { block = 891; continue; }
              r6 = r1[6];
              r6 = r6[1];
              r6 = r6.dock;
              if (r6 === r13) { block = 891; continue; }
              r6 = r1[6];
              r22 = r6[1];
              r22 = r22.dock;
              r6[10] = r22;
              r6[3] = r15;
            case 891:
              handler = 1547;
              r6 = r1[6];
              r6 = r6[0];
              r6 = r6.toolbar;
              r1[5] = r6;
              if (!(r6 == r13)) { block = 921; continue; }
              r6 = [];
              r1[5] = r6;
            case 921:
              handler = 1547;
              r6 = r1[6];
              r22 = r1[5];
              r6[11] = r22;
              r6 = r6[11];
              r6 = r6.length;
              if (!(r6 === r21)) { block = 991; continue; }
              r6 = r1[6];
              r6 = r6[1];
              r6 = r6.toolbar;
              r6 = r6.length;
              if (!(r6 > r21)) { block = 991; continue; }
              r6 = r1[6];
              r22 = r6[1];
              r22 = r22.toolbar;
              r6[11] = r22;
              r6[3] = r15;
            case 991:
              handler = 1547;
              r6 = r1[6];
              r22 = r1[7];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[4];
              r22 = Reflect.apply(r23, r19, [r22]);
              r22 = r22.initialCapabilities;
              r22 = Reflect.apply(r22, r19, []);
              r6[12] = r22;
              r23 = r6[12];
              r22 = r23.join;
              r22 = Reflect.apply(r22, r23, [r14]);
              r6 = r6[0];
              r23 = r6.capabilities;
              r6 = r23.join;
              r6 = Reflect.apply(r6, r23, [r14]);
              if (r22 === r6) { block = 1076; continue; }
              r6 = r1[6];
              r6[3] = r15;
            case 1076:
              handler = 1547;
              r6 = r1[6];
              r22 = r6[3];
              if (r22) { block = 1114; continue; }
              r23 = r6[0];
              r1[8] = r21;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 1114:
              handler = 1547;
              r22 = r1[7];
              r23 = {};
              r26 = r6[0];
              r27 = r23;
              r24 = H.spread(r27, r26);
              r24 = r6[2];
              H.own(r23, "hostData", r24);
              r24 = r6[4];
              H.own(r23, "entry", r24);
              r24 = r6[5];
              H.own(r23, "pageOrigin", r24);
              r24 = r6[6];
              H.own(r23, "chrome", r24);
              r24 = r6[7];
              H.own(r23, "swipe", r24);
              r24 = r6[8];
              H.own(r23, "swipeWhen", r24);
              r24 = r6[9];
              H.own(r23, "placement", r24);
              r24 = r6[10];
              H.own(r23, "dock", r24);
              r24 = r6[11];
              H.own(r23, "toolbar", r24);
              r24 = r6[12];
              H.own(r23, "capabilities", r24);
              r6[13] = r23;
              r23 = r22[24];
              r22 = r6[13];
              r22 = r22.slug;
              r6 = r6[13];
              r22 = Reflect.apply(r23, r19, [r22, r6]);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r22;
              return r6;
            case 1285:
              handler = 1547;
              r1[8] = r21;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1308:
              handler = 1547;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1317:
              handler = 1547;
              r6 = r1[6];
              r1[8] = r21;
              r22 = r6[0];
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 1348:
              handler = 1547;
              if (r3 === r5) { block = 1538; continue; }
              if (r3 === r4) { block = 1519; continue; }
              r1[7] = r20;
              r22 = H.scope(null);
              r1[6] = r22;
              r6 = r1[0];
              r22[0] = r6;
              r22[1] = r19;
              r22[2] = r19;
              r22[3] = r19;
              r22[4] = r19;
              r22[5] = r19;
              r22[6] = r19;
              r22[7] = r19;
              r22[8] = r19;
              r22[9] = r19;
              r22[10] = r19;
              r22[11] = r19;
              r22[12] = r19;
              r22[13] = r19;
              r1[8] = r5;
              r23 = r20[4];
              r24 = r20[13];
              r22 = r6.slug;
              r6 = r6.versionName;
              r22 = Reflect.apply(r24, r19, [r22, r6]);
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r22 = Reflect.apply(r6, r16, [r23, r17, r22]);
              r6 = r20[30];
              r22 = Reflect.apply(r6, r19, [r22]);
              r1[9] = r4;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r22;
              return r6;
            case 1519:
              handler = 1547;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1538:
              handler = 1547;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1547:
              handler = -1;
              r6 = caught;
              r22 = r1[8];
              if (r21 === r22) { block = 1566; continue; }
              r1[9] = r5;
              block = 87; continue;
            case 1566:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 1575:
              handler = -1;
              if (r3 === r5) { block = 1607; continue; }
              if (r3 === r4) { block = 1595; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1595:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1607:
              handler = -1;
              throw r0;
            case 1609:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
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

  // F32715 · ?anon_0_
  function make32715(env) {
    return H.capture(function fn32715(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 454; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              r5 = 1;
              if (r6 === r7) { block = 420; continue; }
            case 49:
              handler = 392;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r10 === r6) { block = 295; continue; }
              if (r5 === r6) { block = 169; continue; }
              if (r4 === r6) { block = 138; continue; }
              if (r3 === r5) { block = 129; continue; }
              if (r3 === r4) { block = 106; continue; }
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 106:
              handler = 392;
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 129:
              handler = 392;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 138:
              handler = 392;
              r6 = r1[1];
              r1[3] = r10;
              r11 = r6[1];
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 169:
              handler = 392;
              if (r3 === r5) { block = 286; continue; }
              if (r3 === r4) { block = 267; continue; }
              r6 = r1[1];
              r11 = r6[0];
              r11 = r0[r11];
              r6[1] = r11;
              r6 = r6[1];
              if (r6) { block = 215; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 215:
              handler = 392;
              r6 = r1[1];
              r11 = r1[2];
              r1[3] = r5;
              r11 = r11[20];
              r6 = r6[1];
              r11 = Reflect.apply(r11, r8, [r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 267:
              handler = 392;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 286:
              handler = 392;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 295:
              handler = 392;
              if (r3 === r5) { block = 383; continue; }
              if (r3 === r4) { block = 364; continue; }
              r1[2] = r9;
              r6 = H.scope(null);
              r1[1] = r6;
              r11 = r1[0];
              r6[0] = r11;
              r6[1] = r8;
              r6 = r9[11];
              r11 = Reflect.apply(r6, r8, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 364:
              handler = 392;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 383:
              handler = 392;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 392:
              handler = -1;
              r6 = caught;
              r11 = r1[3];
              if (r10 === r11) { block = 411; continue; }
              r1[4] = r4;
              block = 49; continue;
            case 411:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 420:
              handler = -1;
              if (r3 === r5) { block = 452; continue; }
              if (r3 === r4) { block = 440; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 440:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 452:
              handler = -1;
              throw r0;
            case 454:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F32716 · ?anon_0_
  function make32716(env) {
    return H.capture(function fn32716(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 1342; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1305; continue; }
              handler = 1294;
              r2 = r4;
              r1[6] = r4;
              r9 = r1[5];
              r5 = 0;
              if (r5 === r9) { block = 1173; continue; }
              r5 = 1;
              if (r5 === r9) { block = 1032; continue; }
              if (r4 === r9) { block = 814; continue; }
              if (r6 === r9) { block = 698; continue; }
              r7 = 4;
              if (r7 === r9) { block = 607; continue; }
              r7 = 5;
              if (r7 === r9) { block = 451; continue; }
              r8 = 6;
              if (r8 === r9) { block = 343; continue; }
              r8 = 7;
              if (r8 === r9) { block = 211; continue; }
              if (r3 === r5) { block = 202; continue; }
              if (r3 === r4) { block = 183; continue; }
              r9 = r1[1];
              r8 = r1[4];
              H.own(r9, "record", r0);
              r8 = r8[4];
              H.own(r9, "entry", r8);
              r8 = true;
              H.own(r9, "rolledBack", r8);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r9 = r1[1];
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 183:
              handler = 1294;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r0;
              return r8;
            case 202:
              handler = 1294;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 211:
              handler = 1294;
              if (r3 === r5) { block = 334; continue; }
              if (r3 === r4) { block = 315; continue; }
              r8 = r1[4];
              r9 = r1[3];
              r12 = r9[0];
              r10 = r9[1];
              r11 = r10[13];
              r10 = void 0;
              r11 = Reflect.apply(r12, r10, [r11]);
              r11 = r11.notifyExtensionsChanged;
              r11 = Reflect.apply(r11, r10, []);
              r12 = {};
              r1[1] = r12;
              r11 = "ready";
              H.own(r12, "kind", r11);
              r9 = r9[20];
              r8 = r8[5];
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = 8;
              r1[5] = r8;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 315:
              handler = 1294;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r0;
              return r8;
            case 334:
              handler = 1294;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 343:
              handler = 1294;
              if (r3 === r5) { block = 442; continue; }
              if (r3 === r4) { block = 423; continue; }
              if (!r0) { block = 856; continue; }
              r8 = r1[4];
              r9 = r1[3];
              r11 = r9[16];
              r9 = r8[3];
              r10 = r9.slug;
              r8 = r8[3];
              r9 = r8.versionName;
              r8 = void 0;
              r8 = Reflect.apply(r11, r8, [r10, r9]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 423:
              handler = 1294;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 442:
              handler = 1294;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 451:
              handler = 1294;
              if (r3 === r5) { block = 598; continue; }
              if (r3 === r4) { block = 579; continue; }
              r7 = r1[4];
              r7[4] = r0;
              r8 = r7[4];
              if (!r8) { block = 856; continue; }
              r8 = r1[3];
              r9 = {};
              r13 = r7[3];
              r14 = r9;
              r10 = H.spread(r14, r13);
              r10 = r7[1];
              r10 = r10.slug;
              H.own(r9, "slug", r10);
              r10 = null;
              H.own(r9, "previous", r10);
              r7[5] = r9;
              r10 = r8[24];
              r8 = r7[1];
              r9 = r8.slug;
              r8 = r7[5];
              r7 = void 0;
              r8 = Reflect.apply(r10, r7, [r9, r8]);
              r7 = 7;
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 579:
              handler = 1294;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 598:
              handler = 1294;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 607:
              handler = 1294;
              if (r3 === r5) { block = 689; continue; }
              if (r3 === r4) { block = 670; continue; }
              r8 = r1[2];
              r7 = r1[4];
              H.own(r8, "record", r0);
              r7 = r7[2];
              H.own(r8, "entry", r7);
              r7 = false;
              H.own(r8, "rolledBack", r7);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r8 = r1[2];
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 670:
              handler = 1294;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 689:
              handler = 1294;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 698:
              handler = 1294;
              if (r3 === r5) { block = 805; continue; }
              if (r3 === r4) { block = 786; continue; }
              r7 = r1[4];
              r7[2] = r0;
              r8 = r7[2];
              if (!r8) { block = 831; continue; }
              r8 = r1[3];
              r10 = {};
              r1[2] = r10;
              r9 = "ready";
              H.own(r10, "kind", r9);
              r9 = r8[20];
              r8 = r7[1];
              r7 = void 0;
              r8 = Reflect.apply(r9, r7, [r8]);
              r7 = 4;
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 786:
              handler = 1294;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 805:
              handler = 1294;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 814:
              handler = 1294;
              if (r3 === r5) { block = 1023; continue; }
              if (r3 === r4) { block = 1004; continue; }
              if (r0) { block = 938; continue; }
            case 831:
              handler = 1294;
              r7 = r1[4];
              r8 = r7[1];
              r8 = r8.previous;
              r7[3] = r8;
              r7 = r7[3];
              if (r7) { block = 885; continue; }
            case 856:
              handler = 1294;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r8 = {kind: "broken"};
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 885:
              handler = 1294;
              r7 = r1[4];
              r8 = r1[3];
              r9 = r8[18];
              r8 = r7[3];
              r7 = void 0;
              r8 = Reflect.apply(r9, r7, [r8]);
              r7 = 6;
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 938:
              handler = 1294;
              r7 = r1[4];
              r8 = r1[3];
              r10 = r8[16];
              r8 = r7[1];
              r9 = r8.slug;
              r7 = r7[1];
              r8 = r7.versionName;
              r7 = void 0;
              r8 = Reflect.apply(r10, r7, [r9, r8]);
              r1[5] = r6;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1004:
              handler = 1294;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 1023:
              handler = 1294;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 1032:
              handler = 1294;
              if (r3 === r5) { block = 1164; continue; }
              if (r3 === r4) { block = 1145; continue; }
              r7 = r1[4];
              r8 = r7[0];
              r8 = r0[r8];
              r7[1] = r8;
              r7 = r7[1];
              if (r7) { block = 1095; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r8 = {kind: "missing"};
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 1095:
              handler = 1294;
              r7 = r1[4];
              r8 = r1[3];
              r9 = r8[18];
              r8 = r7[1];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1145:
              handler = 1294;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1164:
              handler = 1294;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 1173:
              handler = 1294;
              r5 = 1;
              if (r3 === r5) { block = 1285; continue; }
              if (r3 === r4) { block = 1266; continue; }
              r7 = env.p;
              r1[3] = r7;
              r9 = H.scope(null);
              r1[4] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r9[2] = r8;
              r9[3] = r8;
              r9[4] = r8;
              r9[5] = r8;
              r7 = r7[11];
              r7 = Reflect.apply(r7, r8, []);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1266:
              handler = 1294;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1285:
              handler = 1294;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 1294:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 1305:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1340; continue; }
              if (r3 === r4) { block = 1328; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1328:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1340:
              handler = -1;
              throw r0;
            case 1342:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F32717 · ?anon_0_
  function make32717(env) {
    return H.capture(function fn32717(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 899; continue; }
              r0 = arg2;
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r5 = 1;
              r11 = globalThis;
              r10 = null;
              r9 = "utf8";
              r8 = 4;
              if (r15 === r7) { block = 865; continue; }
            case 62:
              handler = 830;
              r2 = r4;
              r1[11] = r4;
              r15 = r1[10];
              if (r14 === r15) { block = 705; continue; }
              if (r5 === r15) { block = 295; continue; }
              if (r4 === r15) { block = 275; continue; }
              if (r7 === r15) { block = 153; continue; }
              if (r3 === r5) { block = 144; continue; }
              if (r3 === r4) { block = 125; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 125:
              handler = 830;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 144:
              handler = 830;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 153:
              handler = 830;
              if (r3 === r5) { block = 266; continue; }
              if (r3 === r4) { block = 247; continue; }
              r15 = r1[6];
              r16 = r1[7];
              r17 = r16[3];
              r17 = r17.default;
              r18 = r17.fs;
              r17 = r18.writeFile;
              r16 = r16[5];
              r20 = H.globalValue("JSON");
              r19 = r20.stringify;
              r15 = r15[3];
              r15 = Reflect.apply(r19, r20, [r15]);
              r16 = Reflect.apply(r17, r18, [r16, r15, r9]);
              r1[10] = r8;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 247:
              handler = 830;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 266:
              handler = 830;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 275:
              handler = 830;
              r15 = r1[8];
              r6 = r15;
              r1[9] = r14;
              r16 = r1[2];
              H.close(r16, true);
              throw r15;
            case 295:
              handler = 830;
              if (r3 === r5) { block = 696; continue; }
              if (r3 === r4) { block = 677; continue; }
              r15 = r1[6];
              r15[2] = r0;
              r18 = r15[2];
              r17 = r15[0];
              r16 = r15[1];
              r18[r17] = r16;
              r16 = {};
              r15[3] = r16;
              r17 = H.globalValue("Object");
              r16 = r17.entries;
              r15 = r15[2];
              r15 = Reflect.apply(r16, r17, [r15]);
              r1[3] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[3] = r16;
              r1[2] = r15;
            case 377:
              handler = 830;
              r16 = r1[3];
              r15 = r1[2];
              step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
              r1[2] = r15;
              if (r15 === r12) { block = 602; continue; }
              r1[9] = r5;
              r1[4] = r16;
              r15 = r16;
              r17 = H.begin(r15);
              r1[4] = r15;
              r1[5] = r12;
              r16 = r17;
              step = H.next(r16); if (step) { r15 = step.value; } else { r16 = r15 = void 0; };
              r19 = r16;
              r16 = r19 === r12;
              if (r16) { block = 443; continue; }
              r1[5] = r15;
            case 443:
              handler = 830;
              r17 = r1[6];
              r15 = r1[5];
              r17[4] = r15;
              r1[5] = r12;
              r15 = r19;
              if (r16) { block = 499; continue; }
              r18 = r1[4];
              r17 = r19;
              step = H.next(r17); if (step) { r19 = step.value; } else { r17 = r19 = void 0; };
              r18 = r17 === r12;
              r16 = r18;
              r15 = r17;
              if (r18) { block = 499; continue; }
              r1[5] = r19;
              r16 = r18;
              r15 = r17;
            case 499:
              handler = 830;
              r18 = r1[6];
              r17 = r1[5];
              r18[5] = r17;
              if (r16) { block = 517; continue; }
              H.close(r15, false);
            case 517:
              handler = 830;
              r18 = r1[6];
              r17 = r18[5];
              r15 = r17.previous;
              r18[6] = r15;
              r23 = {};
              r21 = Object.setPrototypeOf({previous: 0}, r10);
              r22 = r17;
              r15 = H.spread(r23, r22, r21);
              r18[7] = r15;
              r17 = r18[3];
              r16 = r18[4];
              r15 = {current: null, previous: null};
              r19 = r18[7];
              r15.current = r19;
              r18 = r18[6];
              r15.previous = r18;
              r17[r16] = r15;
              r1[9] = r14;
              block = 377; continue;
            case 602:
              handler = 830;
              r15 = r1[7];
              r16 = r15[3];
              r16 = r16.default;
              r17 = r16.fs;
              r16 = r17.mkdir;
              r15 = r15[4];
              r17 = Reflect.apply(r16, r17, [r15]);
              r16 = r17.catch;
              r15 = make36992(r12);
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 677:
              handler = 830;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 696:
              handler = 830;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 705:
              handler = 830;
              if (r3 === r5) { block = 821; continue; }
              if (r3 === r4) { block = 802; continue; }
              r1[7] = r13;
              r15 = H.scope(null);
              r1[6] = r15;
              r16 = r1[0];
              r15[0] = r16;
              r16 = r1[1];
              r15[1] = r16;
              r15[2] = r12;
              r15[3] = r12;
              r15[4] = r12;
              r15[5] = r12;
              r15[6] = r12;
              r15[7] = r12;
              r15 = r13[11];
              r16 = Reflect.apply(r15, r12, []);
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 802:
              handler = 830;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 821:
              handler = 830;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 830:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[8] = r15;
              r15 = r1[9];
              if (r14 === r15) { block = 856; continue; }
              r1[10] = r4;
              block = 62; continue;
            case 856:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 865:
              handler = -1;
              if (r3 === r5) { block = 897; continue; }
              if (r3 === r4) { block = 885; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 885:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 897:
              handler = -1;
              throw r0;
            case 899:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32718 · ?anon_0_
  function make32718(env) {
    return H.capture(function fn32718(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 225; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 188; continue; }
              handler = 177;
              r2 = r4;
              r1[4] = r4;
              r5 = 1;
              if (r3 === r5) { block = 168; continue; }
              if (r3 === r4) { block = 149; continue; }
              r8 = env.p;
              r5 = H.scope(r8);
              r12 = r1[0];
              r5[0] = r12;
              r11 = r1[1];
              r14 = r1[2];
              r16 = r1[3];
              r9 = r8[28];
              r8 = {};
              r17 = r8;
              r7 = H.spread(r17, r16);
              r7 = "store";
              H.own(r8, "origin", r7);
              r18 = void 0;
              r15 = make36993(r5);
              r17 = r12;
              r16 = r11;
              r13 = r8;
              r7 = Reflect.apply(r9, r18, [r17, r16, r15, r14, r13]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 149:
              handler = 177;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 168:
              handler = 177;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 177:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 188:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 223; continue; }
              if (r3 === r4) { block = 211; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 211:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 223:
              handler = -1;
              throw r0;
            case 225:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F32719 · ?anon_0_
  function make32719(env) {
    return H.capture(function fn32719(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 272; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 235; continue; }
              handler = 224;
              r2 = r4;
              r1[6] = r4;
              r5 = 1;
              if (r3 === r5) { block = 215; continue; }
              if (r3 === r4) { block = 196; continue; }
              r12 = r1[0];
              r11 = r1[1];
              r10 = r1[2];
              r9 = r1[3];
              r14 = r1[4];
              r5 = env.p;
              r8 = r5[28];
              r13 = null;
              r15 = r14 == r13;
              r5 = void 0;
              if (r15) { block = 107; continue; }
              r5 = r14.origin;
            case 107:
              handler = 224;
              r1[5] = r5;
              if (!(r5 == r13)) { block = 123; continue; }
              r5 = "dev";
              r1[5] = r5;
            case 123:
              handler = 224;
              r5 = {origin: null, approved: null};
              r15 = r1[5];
              r5.origin = r15;
              r15 = r14 == r13;
              r13 = void 0;
              if (r15) { block = 152; continue; }
              r13 = r14.approved;
            case 152:
              handler = 224;
              r5.approved = r13;
              r21 = void 0;
              r20 = r12;
              r19 = r11;
              r18 = r10;
              r17 = r9;
              r16 = r5;
              r7 = Reflect.apply(r8, r21, [r20, r19, r18, r17, r16]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 196:
              handler = 224;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 215:
              handler = 224;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 224:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 235:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 270; continue; }
              if (r3 === r4) { block = 258; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 258:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 270:
              handler = -1;
              throw r0;
            case 272:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32720 · ?anon_0_
  function make32720(env) {
    return H.capture(function fn32720(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49;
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
              if (r0 === r4) { block = 2763; continue; }
              r0 = arg2;
              r3 = arg1;
              r31 = r2;
              r7 = 3;
              r30 = 8;
              r5 = 1;
              r29 = 0;
              r28 = void 0;
              r27 = "err.ext.emptyManifest";
              r26 = globalThis;
              r25 = "/";
              r24 = "";
              r23 = "/.staging-";
              r22 = env.p;
              r21 = false;
              r20 = 5;
              r19 = true;
              r18 = 6;
              r17 = 7;
              r16 = 4;
              r15 = 11;
              r14 = 9;
              r13 = 12;
              r12 = 10;
              r11 = 13;
              r10 = null;
              r9 = "on";
              r8 = 14;
              if (r31 === r7) { block = 2729; continue; }
            case 112:
              handler = 2681;
              r2 = r4;
              r1[15] = r4;
              r31 = r1[14];
              switch (r31) {
                case 0: block = 2230; break;
                case 1: block = 2013; break;
                case 2: block = 1942; break;
                case 3: block = 1827; break;
                case 4: block = 1671; break;
                case 5: block = 1487; break;
                case 6: block = 1441; break;
                case 7: block = 1332; break;
                case 8: block = 1238; break;
                case 9: block = 1192; break;
                case 10: block = 1091; break;
                case 11: block = 1008; break;
                case 12: block = 254; break;
                case 13: block = 141; break;
                default: block = 2568;
              }
              continue;
            case 141:
              handler = 2681;
              if (r3 === r5) { block = 245; continue; }
              if (r3 === r4) { block = 226; continue; }
              r34 = r1[10];
              r31 = r1[11];
              r33 = r31[24];
              r31 = r34[0];
              r32 = r31.slug;
              r31 = {};
              r40 = r34[14];
              r41 = r31;
              r35 = H.spread(r41, r40);
              r34 = r34[15];
              H.own(r31, "previous", r34);
              r32 = Reflect.apply(r33, r28, [r32, r31]);
              r1[14] = r8;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 226:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 245:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 254:
              handler = 2681;
              if (r3 === r5) { block = 999; continue; }
              if (r3 === r4) { block = 980; continue; }
              r31 = r1[10];
              r33 = r1[11];
              r31[13] = r0;
              r32 = {};
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[3];
              r33 = Reflect.apply(r34, r28, [r33]);
              r34 = r33.parseExtensionMetadata;
              r33 = r31[0];
              r40 = Reflect.apply(r34, r28, [r33]);
              r41 = r32;
              r33 = H.spread(r41, r40);
              r31 = r31[0];
              r31 = r31.id;
              r1[5] = r31;
              if (!(r31 == r10)) { block = 342; continue; }
              r1[5] = r29;
            case 342:
              handler = 2681;
              r31 = r1[10];
              r33 = r1[11];
              r34 = r1[5];
              H.own(r32, "id", r34);
              r34 = r31[0];
              r34 = r34.slug;
              H.own(r32, "slug", r34);
              r34 = r31[0];
              r34 = r34.name;
              H.own(r32, "name", r34);
              r34 = r31[0];
              r34 = r34.versionName;
              H.own(r32, "versionName", r34);
              r34 = r31[0];
              r34 = r34.apiVersion;
              H.own(r32, "apiVersion", r34);
              r36 = r31[1];
              r35 = r36.map;
              r34 = r31.p;
              r34 = make37001(r34);
              r34 = Reflect.apply(r35, r36, [r34]);
              H.own(r32, "files", r34);
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[4];
              r33 = Reflect.apply(r34, r28, [r33]);
              r34 = r33.initialCapabilities;
              r1[6] = r29;
              r31 = r31[4];
              r31 = r31.approved;
              r1[7] = r31;
              if (!(r31 == r10)) { block = 504; continue; }
              r31 = [];
              r1[7] = r31;
            case 504:
              handler = 2681;
              r31 = r1[10];
              r40 = r1[7];
              r33 = [];
              r39 = r1[6];
              r41 = r33;
              r35 = H.append(r41, r40, r39);
              r1[6] = r35;
              r35 = r31[12];
              r36 = r35 == r10;
              r31 = void 0;
              if (r36) { block = 550; continue; }
              r31 = r35.capabilities;
            case 550:
              handler = 2681;
              r1[8] = r31;
              if (!(r31 == r10)) { block = 566; continue; }
              r31 = [];
              r1[8] = r31;
            case 566:
              handler = 2681;
              r31 = r1[10];
              r40 = r1[8];
              r39 = r1[6];
              r41 = r33;
              r35 = H.append(r41, r40, r39);
              r1[6] = r35;
              r33 = Reflect.apply(r34, r28, [r33]);
              H.own(r32, "capabilities", r33);
              r33 = r31[4];
              r33 = r33.origin;
              H.own(r32, "origin", r33);
              r33 = r31[13];
              r33 = r33.entry;
              H.own(r32, "entry", r33);
              r33 = r31[13];
              r33 = r33.hostData;
              H.own(r32, "hostData", r33);
              r33 = r31[13];
              r33 = r33.dock;
              H.own(r32, "dock", r33);
              r33 = r31[13];
              r33 = r33.toolbar;
              H.own(r32, "toolbar", r33);
              r33 = r31[13];
              r33 = r33.pageOrigin;
              H.own(r32, "pageOrigin", r33);
              r33 = r31[13];
              r33 = r33.chrome;
              H.own(r32, "chrome", r33);
              r31 = r31[13];
              r31 = r31.swipe;
              r1[9] = r31;
              if (!(r31 == r10)) { block = 734; continue; }
              r1[9] = r9;
            case 734:
              handler = 2681;
              r31 = r1[10];
              r33 = r1[9];
              H.own(r32, "swipe", r33);
              r33 = r31[13];
              r33 = r33.swipeWhen;
              H.own(r32, "swipeWhen", r33);
              r33 = r31[13];
              r33 = r33.placement;
              H.own(r32, "placement", r33);
              r34 = H.globalValue("Date");
              r33 = r34.now;
              r33 = Reflect.apply(r33, r34, []);
              H.own(r32, "installedAt", r33);
              r31[14] = r32;
              r31 = r31[12];
              r33 = null;
              if (!r31) { block = 865; continue; }
              r31 = r1[10];
              r32 = r31[12];
              r32 = r32.versionName;
              r31 = r31[0];
              r31 = r31.versionName;
              r33 = null;
              if (r32 === r31) { block = 865; continue; }
              r31 = r1[10];
              r32 = r1[11];
              r32 = r32[32];
              r31 = r31[12];
              r33 = Reflect.apply(r32, r28, [r31]);
            case 865:
              handler = 2681;
              r31 = r1[10];
              r32 = r1[11];
              r31[15] = r33;
              r33 = r32[33];
              r32 = r31[0];
              r32 = r32.slug;
              r34 = r31[0];
              r34 = r34.versionName;
              r35 = [];
              r35[0] = r34;
              r34 = r31[15];
              r36 = r34 == r10;
              r31 = void 0;
              if (r36) { block = 927; continue; }
              r31 = r34.versionName;
            case 927:
              handler = 2681;
              r35[1] = r31;
              r34 = r35.filter;
              r31 = H.globalValue("Boolean");
              r31 = Reflect.apply(r34, r35, [r31]);
              r32 = Reflect.apply(r33, r28, [r32, r31]);
              r1[14] = r11;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 980:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 999:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1008:
              handler = 2681;
              if (r3 === r5) { block = 1082; continue; }
              if (r3 === r4) { block = 1059; continue; }
              r1[13] = r29;
              r31 = r1[11];
              r31 = r31[11];
              r32 = Reflect.apply(r31, r28, []);
              r1[14] = r12;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 1059:
              handler = 2681;
              r1[13] = r29;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 1082:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1091:
              handler = 2681;
              if (r3 === r5) { block = 1183; continue; }
              if (r3 === r4) { block = 1164; continue; }
              r31 = r1[10];
              r32 = r1[11];
              r33 = r31[0];
              r33 = r33.slug;
              r33 = r0[r33];
              r31[12] = r33;
              r32 = r32[30];
              r31 = r31[11];
              r32 = Reflect.apply(r32, r28, [r31]);
              r1[14] = r13;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 1164:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 1183:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1192:
              handler = 2681;
              if (r3 === r5) { block = 1229; continue; }
              if (r3 === r4) { block = 1210; continue; }
              r31 = r1[10];
              r31 = r31[17];
              throw r31;
            case 1210:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 1229:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1238:
              handler = 2681;
              r31 = r1[10];
              r32 = r1[11];
              r33 = r1[12];
              r6 = r33;
              r1[13] = r29;
              r31[17] = r33;
              r32 = r32[3];
              r32 = r32.default;
              r33 = r32.fs;
              r32 = r33.unlink;
              r31 = r31[5];
              r33 = Reflect.apply(r32, r33, [r31]);
              r32 = r33.catch;
              r31 = make37000(r28);
              r32 = Reflect.apply(r32, r33, [r31]);
              r1[14] = r14;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 1332:
              handler = 2681;
              if (r3 === r5) { block = 1432; continue; }
              if (r3 === r4) { block = 1413; continue; }
              r31 = r1[10];
              r32 = r1[11];
              r1[13] = r4;
              r32 = r32[3];
              r32 = r32.default;
              r34 = r32.fs;
              r33 = r34.mv;
              r32 = r31[5];
              r31 = r31[11];
              r32 = Reflect.apply(r33, r34, [r32, r31]);
              r1[14] = r15;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 1413:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 1432:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1441:
              handler = 2681;
              if (r3 === r5) { block = 1478; continue; }
              if (r3 === r4) { block = 1459; continue; }
              r31 = r1[10];
              r31 = r31[16];
              throw r31;
            case 1459:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 1478:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1487:
              handler = 2681;
              if (r3 === r5) { block = 1662; continue; }
              if (r3 === r4) { block = 1639; continue; }
              r1[13] = r29;
              r31 = r1[10];
              r32 = r1[11];
              r35 = r32[4];
              r36 = r32[13];
              r33 = r31[0];
              r34 = r33.slug;
              r33 = r31[0];
              r33 = r33.versionName;
              r34 = Reflect.apply(r36, r28, [r34, r33]);
              r33 = H.globalValue("HermesInternal");
              r33 = r33.concat;
              r33 = Reflect.apply(r33, r24, [r35, r25, r34]);
              r31[11] = r33;
              r32 = r32[3];
              r32 = r32.default;
              r33 = r32.fs;
              r32 = r33.unlink;
              r31 = r31[11];
              r33 = Reflect.apply(r32, r33, [r31]);
              r32 = r33.catch;
              r31 = make36998(r28);
              r32 = Reflect.apply(r32, r33, [r31]);
              r1[14] = r16;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 1639:
              handler = 2681;
              r1[13] = r29;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 1662:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1671:
              handler = 2681;
              if (r3 === r5) { block = 1818; continue; }
              if (r3 === r4) { block = 1799; continue; }
              r31 = r1[10];
              r34 = r1[11];
              r32 = r34[3];
              r32 = r32.default;
              r33 = r32.fs;
              r32 = r33.mkdir;
              r35 = r34[4];
              r34 = H.globalValue("encodeURIComponent");
              r31 = r31[0];
              r31 = r31.slug;
              r34 = Reflect.apply(r34, r28, [r31]);
              r31 = H.globalValue("HermesInternal");
              r31 = r31.concat;
              r31 = Reflect.apply(r31, r24, [r35, r25, r34]);
              r33 = Reflect.apply(r32, r33, [r31]);
              r32 = r33.catch;
              r31 = make36999(r28);
              r32 = Reflect.apply(r32, r33, [r31]);
              r1[14] = r17;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 1799:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 1818:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1827:
              handler = 2681;
              if (r3 === r5) { block = 1933; continue; }
              if (r3 === r4) { block = 1914; continue; }
              r31 = r1[10];
              r32 = r1[11];
              r32 = r32[3];
              r32 = r32.default;
              r33 = r32.fs;
              r32 = r33.unlink;
              r31 = r31[5];
              r33 = Reflect.apply(r32, r33, [r31]);
              r32 = r33.catch;
              r31 = make36997(r28);
              r32 = Reflect.apply(r32, r33, [r31]);
              r1[14] = r18;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 1914:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 1933:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1942:
              handler = 2681;
              r31 = r1[10];
              r32 = r1[12];
              r6 = r32;
              r1[13] = r29;
              r31[16] = r32;
              r31[6] = r19;
              r33 = H.globalValue("Promise");
              r32 = r33.allSettled;
              r31 = r31[10];
              r32 = Reflect.apply(r32, r33, [r31]);
              r1[14] = r7;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 2013:
              handler = 2681;
              if (r3 === r5) { block = 2221; continue; }
              if (r3 === r4) { block = 2202; continue; }
              r32 = r1[10];
              r31 = r1[11];
              r32[6] = r21;
              r33 = {count: 0};
              r32[7] = r33;
              r33 = make36995(r32);
              r33 = Reflect.apply(r33, r28, []);
              r32[8] = r33;
              r33 = {value: 0};
              r32[9] = r33;
              r35 = H.globalValue("Array");
              r34 = r35.from;
              r33 = {length: null};
              r38 = H.globalValue("Math");
              r37 = r38.min;
              r36 = r31[9];
              r31 = r32[1];
              r31 = r31.length;
              r31 = Reflect.apply(r37, r38, [r36, r31]);
              r33.length = r31;
              r31 = make36996(r32);
              r31 = Reflect.apply(r34, r35, [r33, r31]);
              r32[10] = r31;
              r31 = r1[10];
              r1[13] = r5;
              r33 = H.globalValue("Promise");
              r32 = r33.all;
              r31 = r31[10];
              r32 = Reflect.apply(r32, r33, [r31]);
              r1[14] = r20;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 2202:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 2221:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 2230:
              handler = 2681;
              if (r3 === r5) { block = 2559; continue; }
              if (r3 === r4) { block = 2540; continue; }
              r1[11] = r22;
              r31 = H.scope(r22);
              r1[10] = r31;
              r32 = r1[0];
              r31[0] = r32;
              r33 = r1[1];
              r31[1] = r33;
              r34 = r1[2];
              r31[2] = r34;
              r34 = r1[3];
              r31[3] = r34;
              r34 = r1[4];
              r31[4] = r34;
              r31[5] = r28;
              r31[6] = r28;
              r31[7] = r28;
              r31[8] = r28;
              r31[9] = r28;
              r31[10] = r28;
              r31[11] = r28;
              r31[12] = r28;
              r31[13] = r28;
              r31[14] = r28;
              r31[15] = r28;
              r33 = r33.length;
              if (r33 === r29) { block = 2497; continue; }
              r34 = r22[4];
              r33 = H.globalValue("encodeURIComponent");
              r32 = r32.slug;
              r33 = Reflect.apply(r33, r28, [r32]);
              r32 = H.globalValue("HermesInternal");
              r32 = r32.concat;
              r34 = Reflect.apply(r32, r24, [r34, r25, r33]);
              r33 = H.globalValue("Date");
              r32 = r33.now;
              r33 = Reflect.apply(r32, r33, []);
              r32 = H.globalValue("HermesInternal");
              r32 = r32.concat;
              r33 = Reflect.apply(r32, r24, [r34, r23, r33]);
              r31[5] = r33;
              r31 = r22[3];
              r31 = r31.default;
              r32 = r31.fs;
              r31 = r32.mkdir;
              r33 = Reflect.apply(r31, r32, [r33]);
              r32 = r33.catch;
              r31 = make36994(r28);
              r32 = Reflect.apply(r32, r33, [r31]);
              r1[14] = r5;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 2497:
              handler = 2681;
              r32 = r22[0];
              r31 = r22[1];
              r31 = r31[15];
              r31 = Reflect.apply(r32, r28, [r31]);
              r31 = r31.LocalizedError;
              r32 = void 0;
              r42 = r32;
              r41 = r27;
              r31 = Reflect.construct(r31, [r41]);
              r31 = H.isObject(r31) ? r31 : r32;
              throw r31;
            case 2540:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 2559:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 2568:
              handler = 2681;
              if (r3 === r5) { block = 2672; continue; }
              if (r3 === r4) { block = 2653; continue; }
              r31 = r1[10];
              r32 = r1[11];
              r33 = r32[0];
              r32 = r32[1];
              r32 = r32[13];
              r32 = Reflect.apply(r33, r28, [r32]);
              r32 = r32.notifyExtensionsChanged;
              r32 = Reflect.apply(r32, r28, []);
              r32 = {};
              r40 = r31[14];
              r41 = r32;
              r33 = H.spread(r41, r40);
              r31 = r31[15];
              H.own(r32, "previous", r31);
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r32;
              return r31;
            case 2653:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 2672:
              handler = 2681;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 2681:
              handler = -1;
              r31 = caught;
              r6 = r31;
              r1[12] = r31;
              r31 = r1[13];
              if (r29 === r31) { block = 2720; continue; }
              if (r5 === r31) { block = 2711; continue; }
              r1[14] = r30;
              block = 112; continue;
            case 2711:
              handler = -1;
              r1[14] = r4;
              block = 112; continue;
            case 2720:
              handler = -1;
              r2 = r7;
              r1[15] = r7;
              throw r6;
            case 2729:
              handler = -1;
              if (r3 === r5) { block = 2761; continue; }
              if (r3 === r4) { block = 2749; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2749:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2761:
              handler = -1;
              throw r0;
            case 2763:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[15] = r0;
              r41 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r41);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32721 · ?anon_0_
  function make32721(env) {
    return H.capture(function fn32721(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 828; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = globalThis;
              r11 = "/manifest.json";
              r10 = "";
              r9 = "utf8";
              r8 = null;
              if (r6 === r7) { block = 794; continue; }
            case 69:
              handler = 766;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r15 === r6) { block = 627; continue; }
              if (r5 === r6) { block = 578; continue; }
              if (r3 === r5) { block = 569; continue; }
              if (r3 === r4) { block = 546; continue; }
              r6 = r1[1];
              r17 = r1[2];
              r6[0] = r0;
              r19 = H.globalValue("JSON");
              r18 = r19.parse;
              r16 = r6[0];
              r16 = Reflect.apply(r18, r19, [r16]);
              r6[1] = r16;
              r16 = {entry: null, hostData: null, pageOrigin: null, chrome: null, swipe: null, swipeWhen: null, placement: null, dock: null, toolbar: null};
              r19 = r17[0];
              r18 = r17[1];
              r18 = r18[5];
              r18 = Reflect.apply(r19, r13, [r18]);
              r19 = r18.entryOfManifest;
              r18 = r6[1];
              r18 = Reflect.apply(r19, r13, [r18]);
              r16.entry = r18;
              r19 = r17[0];
              r18 = r17[1];
              r18 = r18[6];
              r18 = Reflect.apply(r19, r13, [r18]);
              r19 = r18.hostDataOfManifest;
              r18 = r6[1];
              r18 = Reflect.apply(r19, r13, [r18]);
              r16.hostData = r18;
              r19 = r17[0];
              r18 = r17[1];
              r18 = r18[9];
              r18 = Reflect.apply(r19, r13, [r18]);
              r19 = r18.pageOriginOfManifest;
              r18 = r6[1];
              r18 = Reflect.apply(r19, r13, [r18]);
              r16.pageOrigin = r18;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[10];
              r17 = Reflect.apply(r18, r13, [r17]);
              r18 = r17.chromeOfManifest;
              r17 = r6[1];
              r17 = Reflect.apply(r18, r13, [r17]);
              r16.chrome = r17;
              r17 = r6[1];
              r18 = r17 == r8;
              r6 = void 0;
              if (r18) { block = 317; continue; }
              r6 = r17.swipe;
            case 317:
              handler = 766;
              r18 = null;
              if (!(typeof r6 === "string")) { block = 367; continue; }
              r6 = r1[1];
              r17 = r1[2];
              r19 = r17[0];
              r17 = r17[1];
              r17 = r17[10];
              r17 = Reflect.apply(r19, r13, [r17]);
              r17 = r17.swipeOfManifest;
              r6 = r6[1];
              r18 = Reflect.apply(r17, r13, [r6]);
            case 367:
              handler = 766;
              r6 = r1[1];
              r17 = r1[2];
              r16.swipe = r18;
              r19 = r17[0];
              r18 = r17[1];
              r18 = r18[11];
              r18 = Reflect.apply(r19, r13, [r18]);
              r19 = r18.swipeWhenOfManifest;
              r18 = r6[1];
              r18 = Reflect.apply(r19, r13, [r18]);
              r16.swipeWhen = r18;
              r19 = r17[0];
              r18 = r17[1];
              r18 = r18[12];
              r18 = Reflect.apply(r19, r13, [r18]);
              r19 = r18.placementOfManifest;
              r18 = r6[1];
              r18 = Reflect.apply(r19, r13, [r18]);
              r16.placement = r18;
              r19 = r17[0];
              r18 = r17[1];
              r18 = r18[7];
              r18 = Reflect.apply(r19, r13, [r18]);
              r19 = r18.dockOfManifest;
              r18 = r6[1];
              r18 = Reflect.apply(r19, r13, [r18]);
              r16.dock = r18;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[8];
              r17 = Reflect.apply(r18, r13, [r17]);
              r17 = r17.toolbarOfManifest;
              r6 = r6[1];
              r6 = Reflect.apply(r17, r13, [r6]);
              r16.toolbar = r6;
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 546:
              handler = 766;
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 569:
              handler = 766;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 578:
              handler = 766;
              r1[3] = r15;
              r16 = {entry: null, hostData: null, pageOrigin: null, chrome: "frame", swipe: null, swipeWhen: null, placement: "screen", dock: null, toolbar: null};
              r6 = [];
              r16.swipeWhen = r6;
              r6 = [];
              r16.toolbar = r6;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 627:
              handler = 766;
              if (r3 === r5) { block = 757; continue; }
              if (r3 === r4) { block = 738; continue; }
              r1[2] = r14;
              r6 = H.scope(null);
              r1[1] = r6;
              r18 = r1[0];
              r6[0] = r13;
              r6[1] = r13;
              r1[3] = r5;
              r6 = r14[3];
              r6 = r6.default;
              r17 = r6.fs;
              r16 = r17.readFile;
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r10, [r18, r11]);
              r16 = Reflect.apply(r16, r17, [r6, r9]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 738:
              handler = 766;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 757:
              handler = 766;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 766:
              handler = -1;
              r6 = caught;
              r16 = r1[3];
              if (r15 === r16) { block = 785; continue; }
              r1[4] = r5;
              block = 69; continue;
            case 785:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 794:
              handler = -1;
              if (r3 === r5) { block = 826; continue; }
              if (r3 === r4) { block = 814; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 814:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 826:
              handler = -1;
              throw r0;
            case 828:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32722 · ?anon_0_
  function make32722(env) {
    return H.capture(function fn32722(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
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
              if (r0 === r4) { block = 752; continue; }
              r0 = arg2;
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = globalThis;
              r10 = "/";
              r9 = "";
              r8 = 4;
              if (r15 === r7) { block = 718; continue; }
            case 62:
              handler = 670;
              r2 = r4;
              r1[9] = r4;
              r15 = r1[8];
              if (r14 === r15) { block = 443; continue; }
              if (r5 === r15) { block = 420; continue; }
              if (r4 === r15) { block = 172; continue; }
              if (r7 === r15) { block = 152; continue; }
              if (r3 === r5) { block = 143; continue; }
              if (r3 === r4) { block = 109; continue; }
              r1[7] = r5;
              block = 216; continue;
            case 109:
              handler = 670;
              r1[7] = r5;
              r15 = r1[2];
              H.close(r15, false);
              r1[7] = r14;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 143:
              handler = 670;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 152:
              handler = 670;
              r15 = r1[6];
              r6 = r15;
              r1[7] = r5;
              r16 = r1[2];
              H.close(r16, true);
              throw r15;
            case 172:
              handler = 670;
              if (r3 === r5) { block = 411; continue; }
              if (r3 === r4) { block = 388; continue; }
              r15 = r1[4];
              r15[2] = r0;
              r15 = r15[2];
              r1[3] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[3] = r16;
              r1[2] = r15;
            case 216:
              handler = 670;
              r16 = r1[3];
              r15 = r1[2];
              step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
              r1[2] = r15;
              if (r15 === r12) { block = 382; continue; }
              r15 = r1[4];
              r1[7] = r4;
              r15[3] = r16;
              r17 = r15[1];
              r16 = r17.has;
              r15 = r15[3];
              r15 = Reflect.apply(r16, r17, [r15]);
              if (r15) { block = 373; continue; }
              r15 = r1[4];
              r16 = r1[5];
              r16 = r16[3];
              r16 = r16.default;
              r17 = r16.fs;
              r16 = r17.unlink;
              r19 = r15[0];
              r18 = r15[3];
              r15 = H.globalValue("HermesInternal");
              r15 = r15.concat;
              r15 = Reflect.apply(r15, r9, [r19, r10, r18]);
              r17 = Reflect.apply(r16, r17, [r15]);
              r16 = r17.catch;
              r15 = make37003(r12);
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[8] = r8;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 373:
              handler = 670;
              r1[7] = r5;
              block = 216; continue;
            case 382:
              handler = 670;
              r1[7] = r14;
              block = 424; continue;
            case 388:
              handler = 670;
              r1[7] = r14;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 411:
              handler = 670;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 420:
              handler = 670;
              r1[7] = r14;
            case 424:
              handler = 670;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 443:
              handler = 670;
              if (r3 === r5) { block = 661; continue; }
              if (r3 === r4) { block = 642; continue; }
              r1[5] = r13;
              r15 = H.scope(null);
              r1[4] = r15;
              r17 = r1[0];
              r20 = r1[1];
              r15[0] = r12;
              r15[1] = r12;
              r15[2] = r12;
              r15[3] = r12;
              r18 = r13[4];
              r16 = H.globalValue("encodeURIComponent");
              r17 = Reflect.apply(r16, r12, [r17]);
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r17 = Reflect.apply(r16, r9, [r18, r10, r17]);
              r15[0] = r17;
              r19 = H.globalValue("Set");
              r18 = r20.map;
              r16 = make37002(r12);
              r23 = Reflect.apply(r18, r20, [r16]);
              r18 = void 0;
              r24 = r18;
              r16 = Reflect.construct(r19, [r23]);
              r18 = H.isObject(r16) ? r16 : r18;
              r15[1] = r18;
              r16 = r18.add;
              r15 = r13[6];
              r15 = Reflect.apply(r16, r18, [r15]);
              r1[7] = r5;
              r15 = r13[3];
              r15 = r15.default;
              r16 = r15.fs;
              r15 = r16.ls;
              r16 = Reflect.apply(r15, r16, [r17]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 642:
              handler = 670;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 661:
              handler = 670;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 670:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[6] = r15;
              r15 = r1[7];
              if (r14 === r15) { block = 709; continue; }
              if (r5 === r15) { block = 700; continue; }
              r1[8] = r7;
              block = 62; continue;
            case 700:
              handler = -1;
              r1[8] = r5;
              block = 62; continue;
            case 709:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 718:
              handler = -1;
              if (r3 === r5) { block = 750; continue; }
              if (r3 === r4) { block = 738; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 738:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 750:
              handler = -1;
              throw r0;
            case 752:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32723 · ?anon_0_
  function make32723(env) {
    return H.capture(function fn32723(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 959; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = globalThis;
              r12 = "/";
              r11 = "";
              r5 = 1;
              r10 = "utf8";
              r9 = 4;
              r8 = null;
              if (r17 === r7) { block = 925; continue; }
            case 70:
              handler = 890;
              r2 = r4;
              r1[10] = r4;
              r17 = r1[9];
              if (r16 === r17) { block = 702; continue; }
              if (r5 === r17) { block = 627; continue; }
              if (r4 === r17) { block = 209; continue; }
              if (r7 === r17) { block = 189; continue; }
              if (r3 === r5) { block = 180; continue; }
              if (r3 === r4) { block = 161; continue; }
              r17 = r1[6];
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[13];
              r17 = Reflect.apply(r18, r14, [r17]);
              r17 = r17.notifyExtensionsChanged;
              r17 = Reflect.apply(r17, r14, []);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 161:
              handler = 890;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 180:
              handler = 890;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 189:
              handler = 890;
              r17 = r1[7];
              r6 = r17;
              r1[8] = r16;
              r18 = r1[1];
              H.close(r18, true);
              throw r17;
            case 209:
              handler = 890;
              if (r3 === r5) { block = 618; continue; }
              if (r3 === r4) { block = 599; continue; }
              r17 = r1[5];
              r17[1] = r0;
              r19 = r17[1];
              r18 = r17[0];
              r18 = delete r19[r18];
              r18 = {};
              r17[2] = r18;
              r19 = H.globalValue("Object");
              r18 = r19.entries;
              r17 = r17[1];
              r17 = Reflect.apply(r18, r19, [r17]);
              r1[2] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[2] = r18;
              r1[1] = r17;
            case 288:
              handler = 890;
              r18 = r1[2];
              r17 = r1[1];
              step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
              r1[1] = r17;
              if (r17 === r14) { block = 513; continue; }
              r1[8] = r5;
              r1[3] = r18;
              r17 = r18;
              r19 = H.begin(r17);
              r1[3] = r17;
              r1[4] = r14;
              r18 = r19;
              step = H.next(r18); if (step) { r17 = step.value; } else { r18 = r17 = void 0; };
              r21 = r18;
              r18 = r21 === r14;
              if (r18) { block = 354; continue; }
              r1[4] = r17;
            case 354:
              handler = 890;
              r19 = r1[5];
              r17 = r1[4];
              r19[3] = r17;
              r1[4] = r14;
              r17 = r21;
              if (r18) { block = 410; continue; }
              r20 = r1[3];
              r19 = r21;
              step = H.next(r19); if (step) { r21 = step.value; } else { r19 = r21 = void 0; };
              r20 = r19 === r14;
              r18 = r20;
              r17 = r19;
              if (r20) { block = 410; continue; }
              r1[4] = r21;
              r18 = r20;
              r17 = r19;
            case 410:
              handler = 890;
              r20 = r1[5];
              r19 = r1[4];
              r20[4] = r19;
              if (r18) { block = 428; continue; }
              H.close(r17, false);
            case 428:
              handler = 890;
              r20 = r1[5];
              r19 = r20[4];
              r17 = r19.previous;
              r20[5] = r17;
              r25 = {};
              r23 = Object.setPrototypeOf({previous: 0}, r8);
              r24 = r19;
              r17 = H.spread(r25, r24, r23);
              r20[6] = r17;
              r19 = r20[2];
              r18 = r20[3];
              r17 = {current: null, previous: null};
              r21 = r20[6];
              r17.current = r21;
              r20 = r20[5];
              r17.previous = r20;
              r19[r18] = r17;
              r1[8] = r16;
              block = 288; continue;
            case 513:
              handler = 890;
              r17 = r1[5];
              r18 = r1[6];
              r19 = r18[3];
              r19 = r19.default;
              r20 = r19.fs;
              r19 = r20.writeFile;
              r18 = r18[5];
              r22 = H.globalValue("JSON");
              r21 = r22.stringify;
              r17 = r17[2];
              r17 = Reflect.apply(r21, r22, [r17]);
              r18 = Reflect.apply(r19, r20, [r18, r17, r10]);
              r1[9] = r9;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 599:
              handler = 890;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 618:
              handler = 890;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 627:
              handler = 890;
              if (r3 === r5) { block = 693; continue; }
              if (r3 === r4) { block = 674; continue; }
              r17 = r1[6];
              r17 = r17[11];
              r18 = Reflect.apply(r17, r14, []);
              r1[9] = r4;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 674:
              handler = 890;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 693:
              handler = 890;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 702:
              handler = 890;
              if (r3 === r5) { block = 881; continue; }
              if (r3 === r4) { block = 862; continue; }
              r1[6] = r15;
              r17 = H.scope(null);
              r1[5] = r17;
              r20 = r1[0];
              r17[0] = r20;
              r17[1] = r14;
              r17[2] = r14;
              r17[3] = r14;
              r17[4] = r14;
              r17[5] = r14;
              r17[6] = r14;
              r17 = r15[3];
              r17 = r17.default;
              r19 = r17.fs;
              r18 = r19.unlink;
              r21 = r15[4];
              r17 = H.globalValue("encodeURIComponent");
              r20 = Reflect.apply(r17, r14, [r20]);
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r11, [r21, r12, r20]);
              r19 = Reflect.apply(r18, r19, [r17]);
              r18 = r19.catch;
              r17 = make37004(r14);
              r18 = Reflect.apply(r18, r19, [r17]);
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 862:
              handler = 890;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 881:
              handler = 890;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 890:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[7] = r17;
              r17 = r1[8];
              if (r16 === r17) { block = 916; continue; }
              r1[9] = r7;
              block = 70; continue;
            case 916:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 925:
              handler = -1;
              if (r3 === r5) { block = 957; continue; }
              if (r3 === r4) { block = 945; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 945:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 957:
              handler = -1;
              throw r0;
            case 959:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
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

  // F32724 · ?anon_0_
  function make32724(env) {
    return H.capture(function fn32724(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 874; continue; }
              r0 = arg2;
              r3 = arg1;
              r21 = r2;
              r7 = 3;
              r20 = 0;
              r19 = void 0;
              r18 = "err.ext.downloadFailed";
              r17 = globalThis;
              r16 = null;
              r5 = 1;
              r15 = "iterator.next() did not return an object";
              r14 = Symbol;
              r13 = "iterator is not an object";
              r12 = env.p;
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r21 === r7) { block = 840; continue; }
            case 92:
              handler = 805;
              r2 = r4;
              r1[11] = r4;
              r21 = r1[10];
              if (r20 === r21) { block = 379; continue; }
              if (r5 === r21) { block = 229; continue; }
              r29 = r1[5];
              r23 = r1[9];
              r6 = r23;
              r1[8] = r20;
              r28 = r8;
              r22 = H.method(r29, r28);
              if (r22 === r19) { block = 189; continue; }
              r21 = r1[5];
              r21 = Reflect.apply(r22, r21, [r23]);
              r29 = r21;
              r28 = r9;
              r22 = H.verify(r29, r28);
              r22 = r21.done;
              if (r22) { block = 180; continue; }
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r21;
            case 180:
              handler = 805;
              r1[3] = r21;
              block = 573; continue;
            case 189:
              handler = 805;
              r29 = r1[5];
              r28 = r10;
              r22 = H.method(r29, r28);
              if (r22 === r19) { block = 219; continue; }
              r21 = r1[5];
              r29 = Reflect.apply(r22, r21, []);
              r28 = r11;
              r21 = H.verify(r29, r28);
            case 219:
              handler = 805;
              r29 = "yield* delegate must have a .throw() method";
              r21 = H.invalid(r29);
            case 229:
              handler = 805;
              r1[8] = r5;
              if (r3 === r5) { block = 370; continue; }
              r1[2] = r0;
              if (r3 === r4) { block = 260; continue; }
              r1[8] = r20;
              r25 = r0;
              block = 525; continue;
            case 260:
              handler = 805;
              r1[2] = r0;
              r1[8] = r20;
              r29 = r1[5];
              r28 = r10;
              r23 = H.method(r29, r28);
              if (r23 === r19) { block = 351; continue; }
              r22 = r1[5];
              r21 = r1[2];
              r21 = Reflect.apply(r23, r22, [r21]);
              r29 = r21;
              r28 = r11;
              r22 = H.verify(r29, r28);
              r22 = r21.done;
              if (r22) { block = 327; continue; }
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r21;
            case 327:
              handler = 805;
              r22 = r21.value;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 351:
              handler = 805;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 370:
              handler = 805;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 379:
              handler = 805;
              if (r3 === r5) { block = 796; continue; }
              if (r3 === r4) { block = 777; continue; }
              r1[7] = r12;
              r23 = H.scope(r12);
              r1[6] = r23;
              r21 = r1[0];
              r23[0] = r21;
              r21 = r1[1];
              r23[1] = r21;
              r23[4] = r19;
              r23[2] = r16;
              r21 = make37005(r23);
              r23[3] = r21;
              r23[5] = r20;
              r24 = r23[5];
              r21 = r12[8];
              r26 = r23;
              r22 = r12;
              r23 = r26;
              if (!(r24 <= r21)) { block = 644; continue; }
            case 469:
              handler = 805;
              r24 = r26[3];
              r21 = r26[5];
              r24 = Reflect.apply(r24, r19, [r21]);
              r21 = r14.iterator;
              r21 = r24[r21];
              r21 = Reflect.apply(r21, r24, []);
              r1[5] = r21;
              r29 = r21;
              r28 = r13;
              r24 = H.verify(r29, r28);
              r21 = r21.next;
              r1[4] = r21;
              r1[2] = r19;
              r25 = void 0;
            case 525:
              handler = 805;
              r24 = r1[4];
              r21 = r1[5];
              r21 = Reflect.apply(r24, r21, [r25]);
              r29 = r21;
              r28 = r15;
              r24 = H.verify(r29, r28);
              r1[3] = r21;
              r24 = r21.done;
              if (r24) { block = 573; continue; }
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r21;
            case 573:
              handler = 805;
              r21 = r1[6];
              r24 = r1[3];
              r24 = r24.value;
              r21[4] = r24;
              r24 = r21[4];
              r21 = r1[6];
              if (r24) { block = 748; continue; }
              r24 = r21[5];
              r24 = r24 + r5;
              r21[5] = r24;
              r27 = r1[7];
              r25 = r21[5];
              r24 = r27[8];
              r26 = r21;
              r22 = r27;
              r23 = r26;
              if (r25 <= r24) { block = 469; continue; }
            case 644:
              handler = 805;
              r24 = r22[0];
              r22 = r22[1];
              r22 = r22[15];
              r22 = Reflect.apply(r24, r19, [r22]);
              r24 = r22.LocalizedError;
              r22 = {path: null, detail: null};
              r25 = r23[1];
              r22.path = r25;
              r25 = H.globalValue("String");
              r26 = r23[2];
              r27 = r26 == r16;
              r23 = void 0;
              if (r27) { block = 705; continue; }
              r23 = r26.message;
            case 705:
              handler = 805;
              if (r23) { block = 716; continue; }
              r26 = r1[6];
              r23 = r26[2];
            case 716:
              handler = 805;
              r23 = Reflect.apply(r25, r19, [r23]);
              r22.detail = r23;
              r23 = void 0;
              r30 = r23;
              r29 = r18;
              r28 = r22;
              r22 = Reflect.construct(r24, [r29, r28]);
              r22 = H.isObject(r22) ? r22 : r23;
              throw r22;
            case 748:
              handler = 805;
              r21 = r21[4];
              r22 = r21.v;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 777:
              handler = 805;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 796:
              handler = 805;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 805:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[9] = r21;
              r21 = r1[8];
              if (r20 === r21) { block = 831; continue; }
              r1[10] = r4;
              block = 92; continue;
            case 831:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 840:
              handler = -1;
              if (r3 === r5) { block = 872; continue; }
              if (r3 === r4) { block = 860; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 860:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 872:
              handler = -1;
              throw r0;
            case 874:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r29 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r29);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36992
  function make36992(env) {
    return H.capture(function fn36992() {
      return void 0;
    }, env);
  }

  // F36993
  function make36993(env) {
    return H.capture(function fn36993(arg1) {
      const get_p = env.p;
      const value = get_p[36];
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[14];
      const value5 = value2(value4);
      const get_extensionFileUrl = value5.extensionFileUrl;
      const value6 = env[0];
      const get_assetBaseUrl = value6.assetBaseUrl;
      const value7 = get_extensionFileUrl(get_assetBaseUrl, arg1);
      return value(value7, arg1);
    }, env);
  }

  // F36994
  function make36994(env) {
    return H.capture(function fn36994() {
      return void 0;
    }, env);
  }

  // F36995
  function make36995(env) {
    return H.capture(function fn36995() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38433(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38434(scope);
    }, env);
  }

  // F36996
  function make36996(env) {
    return H.capture(function fn36996() {
      const value = env[8];
      return value();
    }, env);
  }

  // F36997
  function make36997(env) {
    return H.capture(function fn36997() {
      return void 0;
    }, env);
  }

  // F36998
  function make36998(env) {
    return H.capture(function fn36998() {
      return void 0;
    }, env);
  }

  // F36999
  function make36999(env) {
    return H.capture(function fn36999() {
      return void 0;
    }, env);
  }

  // F37000
  function make37000(env) {
    return H.capture(function fn37000() {
      return void 0;
    }, env);
  }

  // F37001
  function make37001(env) {
    return H.capture(function fn37001(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = {path: null, size: null, sha256: null};
      r2 = r3.path;
      r1.path = r2;
      r2 = r3.size;
      r1.size = r2;
      r2 = env;
      r2 = r2[38];
      r3 = r3.sha256;
      if (!(typeof r2 === "function")) {
        r4 = "Trying to call a non-function";
        r2 = H.invalid(r4);
      }
      r2 = globalThis;
      r2 = H.globalValue("String");
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r2 = r3.trim;
      r3 = Reflect.apply(r2, r3, []);
      r2 = r3.toLowerCase;
      r2 = Reflect.apply(r2, r3, []);
      r1.sha256 = r2;
      return r1;
    }, env);
  }

  // F37002
  function make37002(env) {
    return H.capture(function fn37002(arg1) {
      const global_encodeURIComponent = H.globalValue("encodeURIComponent");
      return global_encodeURIComponent(arg1);
    }, env);
  }

  // F37003
  function make37003(env) {
    return H.capture(function fn37003() {
      return void 0;
    }, env);
  }

  // F37004
  function make37004(env) {
    return H.capture(function fn37004() {
      return void 0;
    }, env);
  }

  // F37005 · _loop
  function make37005(env) {
    return H.capture(function _loop(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[5] = 0;
      return H.generator(make38435(scope));
    }, env);
  }

  // F38433
  function make38433(env) {
    return H.capture(function fn38433() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38972(scope));
    }, env);
  }

  // F38434 · worker
  function make38434(env) {
    return H.capture(function worker() {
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

  // F38435 · _loop
  function make38435(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 728; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = r13.p;
              r10 = globalThis;
              r9 = 4;
              r8 = "HTTP ";
              if (r15 === r7) { block = 694; continue; }
            case 64:
              handler = 659;
              r2 = r4;
              r1[8] = r4;
              r15 = r1[7];
              if (r14 === r15) { block = 505; continue; }
              if (r5 === r15) { block = 429; continue; }
              if (r4 === r15) { block = 374; continue; }
              if (r7 === r15) { block = 199; continue; }
              if (r3 === r5) { block = 190; continue; }
              if (r3 === r4) { block = 167; continue; }
              r15 = r1[1];
              r16 = r1[2];
              r17 = void 0;
              r22 = r17;
              r21 = r0;
              r15 = Reflect.construct(r15, [r21]);
              r15 = H.isObject(r15) ? r15 : r17;
              H.own(r16, "v", r15);
              r1[5] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = r1[2];
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 167:
              handler = 659;
              r1[5] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 190:
              handler = 659;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 199:
              handler = 659;
              if (r3 === r5) { block = 365; continue; }
              if (r3 === r4) { block = 342; continue; }
              r15 = r1[3];
              r15[1] = r0;
              r15 = r15[1];
              r16 = r15.ok;
              r15 = r1[3];
              if (r16) { block = 285; continue; }
              r18 = H.globalValue("Error");
              r16 = r15[1];
              r17 = r16.status;
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r21 = Reflect.apply(r16, r8, [r17]);
              r17 = void 0;
              r22 = r17;
              r16 = Reflect.construct(r18, [r21]);
              r16 = H.isObject(r16) ? r16 : r17;
              throw r16;
            case 285:
              handler = 659;
              r16 = {};
              r1[2] = r16;
              r16 = H.globalValue("Uint8Array");
              r1[1] = r16;
              r16 = r15[1];
              r15 = r16.arrayBuffer;
              r16 = Reflect.apply(r15, r16, []);
              r1[7] = r9;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 342:
              handler = 659;
              r1[5] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 365:
              handler = 659;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 374:
              handler = 659;
              if (r3 === r5) { block = 420; continue; }
              if (r3 === r4) { block = 401; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 401:
              handler = 659;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 420:
              handler = 659;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 429:
              handler = 659;
              r15 = r1[3];
              r17 = r1[4];
              r16 = r1[6];
              r6 = r16;
              r1[5] = r14;
              r17[2] = r16;
              r17 = H.globalValue("Promise");
              r16 = void 0;
              r21 = make38973(r15);
              r22 = r16;
              r15 = Reflect.construct(r17, [r21]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r16 = H.isObject(r15) ? r15 : r16;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 505:
              handler = 659;
              if (r3 === r5) { block = 650; continue; }
              if (r3 === r4) { block = 631; continue; }
              r1[4] = r13;
              r15 = H.scope(null);
              r1[3] = r15;
              r16 = r1[0];
              r15[0] = r16;
              r15[1] = r12;
              r1[5] = r5;
              r16 = r11[0];
              r15 = r11[1];
              r15 = r15[17];
              r15 = Reflect.apply(r16, r12, [r15]);
              r18 = r15.requestWithTimeout;
              r17 = r13[0];
              r16 = {headers: null};
              r15 = {accept: "*/*"};
              r16.headers = r15;
              r15 = r11[7];
              r16 = Reflect.apply(r18, r12, [r17, r16, r15]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 631:
              handler = 659;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 650:
              handler = 659;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 659:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[6] = r15;
              r15 = r1[5];
              if (r14 === r15) { block = 685; continue; }
              r1[7] = r5;
              block = 64; continue;
            case 685:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 694:
              handler = -1;
              if (r3 === r5) { block = 726; continue; }
              if (r3 === r4) { block = 714; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 714:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 726:
              handler = -1;
              throw r0;
            case 728:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38972 · ?anon_0_
  function make38972(env) {
    return H.capture(function fn38972() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 1226; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1189; continue; }
              handler = 1178;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r11 = 0;
              if (r11 === r7) { block = 798; continue; }
              r5 = 1;
              if (r5 === r7) { block = 703; continue; }
              if (r4 === r7) { block = 442; continue; }
              if (r6 === r7) { block = 330; continue; }
              if (r3 === r5) { block = 321; continue; }
              if (r3 === r4) { block = 302; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[5] = r0;
              r8 = r8.p.p;
              r9 = r8[38];
              r8 = r7[5];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r7 = r7[1];
              r7 = r7.sha256;
              r7 = Reflect.apply(r9, r10, [r7]);
              if (!(r8 === r7)) { block = 224; continue; }
              r7 = r1[1];
              r7 = r7.p;
              r9 = r7[7];
              r8 = r9.count;
              r8 = r8 + r5;
              r9.count = r8;
              r9 = r7[3];
              r7 = null;
              if (r9 == r7) { block = 858; continue; }
              r7 = r1[1];
              r7 = r7.p;
              r8 = r7[7];
              r8 = r8.count;
              r7 = r7[1];
              r7 = r7.length;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              block = 858; continue;
            case 224:
              handler = 1178;
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[15];
              r8 = Reflect.apply(r9, r10, [r8]);
              r10 = r8.LocalizedError;
              r9 = {path: null};
              r7 = r7[1];
              r7 = r7.path;
              r9.path = r7;
              r8 = void 0;
              r17 = "err.ext.verifyFailed";
              r18 = r8;
              r16 = r9;
              r7 = Reflect.construct(r10, [r17, r16]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 302:
              handler = 1178;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 321:
              handler = 1178;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 330:
              handler = 1178;
              if (r3 === r5) { block = 433; continue; }
              if (r3 === r4) { block = 414; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8.p.p;
              r8 = r8[3];
              r8 = r8.default;
              r10 = r8.fs;
              r9 = r10.hash;
              r8 = r7[2];
              r7 = "sha256";
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r7 = 4;
              r1[2] = r7;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 414:
              handler = 1178;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 433:
              handler = 1178;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 442:
              handler = 1178;
              if (r3 === r5) { block = 694; continue; }
              if (r3 === r4) { block = 675; continue; }
              r7 = r1[0];
              r7[4] = r0;
              r8 = r7[4];
              r8 = r8.byteLength;
              r7 = r7[1];
              r7 = r7.size;
              if (!(r8 === r7)) { block = 595; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8.p.p;
              r9 = r8[3];
              r9 = r9.default;
              r12 = r9.fs;
              r10 = r12.writeFile;
              r9 = r7[2];
              r14 = r8[0];
              r8 = r8[1];
              r8 = r8[16];
              r13 = void 0;
              r8 = Reflect.apply(r14, r13, [r8]);
              r8 = r8.bytesToBase64;
              r7 = r7[4];
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = "base64";
              r8 = Reflect.apply(r10, r12, [r9, r8, r7]);
              r1[2] = r6;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 595:
              handler = 1178;
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8.p.p;
              r10 = r8[0];
              r8 = r8[1];
              r9 = r8[15];
              r8 = void 0;
              r8 = Reflect.apply(r10, r8, [r9]);
              r10 = r8.LocalizedError;
              r9 = {path: null};
              r7 = r7[1];
              r7 = r7.path;
              r9.path = r7;
              r8 = void 0;
              r17 = "err.ext.sizeMismatch";
              r18 = r8;
              r16 = r9;
              r7 = Reflect.construct(r10, [r17, r16]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 675:
              handler = 1178;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 694:
              handler = 1178;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 703:
              handler = 1178;
              if (r3 === r5) { block = 789; continue; }
              if (r3 === r4) { block = 770; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8.p;
              r9 = r8[2];
              r7 = r7[1];
              r8 = r7.path;
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 770:
              handler = 1178;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 789:
              handler = 1178;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 798:
              handler = 1178;
              r5 = 1;
              if (r3 === r5) { block = 1169; continue; }
              if (r3 === r4) { block = 1150; continue; }
              r5 = env.p;
              r1[1] = r5;
              r7 = H.scope(null);
              r1[0] = r7;
              r5 = void 0;
              r7[0] = r5;
              r7[1] = r5;
              r7[2] = r5;
              r7[3] = r5;
              r7[4] = r5;
              r7[5] = r5;
            case 858:
              handler = 1178;
              r5 = r1[1];
              r5 = r5.p;
              r7 = r5[6];
              if (r7) { block = 1131; continue; }
              r7 = r1[0];
              r10 = r5[9];
              r8 = r10.value;
              r8 = H.numeric(r8);
              r9 = H.inc(r8);
              r10.value = r9;
              r7[0] = r8;
              r7 = r7[0];
              r5 = r5[1];
              r5 = r5.length;
              if (r7 >= r5) { block = 1112; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r8 = r7.p;
              r10 = r8[1];
              r9 = r5[0];
              r9 = r10[r9];
              r5[1] = r9;
              r12 = r8[5];
              r8 = r5[1];
              r10 = r8.path;
              r8 = globalThis;
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r13 = "/";
              r8 = "";
              r8 = Reflect.apply(r9, r8, [r12, r13, r10]);
              r5[2] = r8;
              r10 = r5[2];
              r9 = r10.slice;
              r12 = r5[2];
              r8 = r12.lastIndexOf;
              r8 = Reflect.apply(r8, r12, [r13]);
              r8 = Reflect.apply(r9, r10, [r11, r8]);
              r5[3] = r8;
              r7 = r7.p.p;
              r7 = r7[3];
              r7 = r7.default;
              r8 = r7.fs;
              r7 = r8.mkdir;
              r5 = r5[3];
              r8 = Reflect.apply(r7, r8, [r5]);
              r7 = r8.catch;
              r5 = void 0;
              r5 = make39210(r5);
              r7 = Reflect.apply(r7, r8, [r5]);
              r5 = 1;
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1112:
              handler = 1178;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 1131:
              handler = 1178;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 1150:
              handler = 1178;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1169:
              handler = 1178;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 1178:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 1189:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1224; continue; }
              if (r3 === r4) { block = 1212; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1212:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1224:
              handler = -1;
              throw r0;
            case 1226:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F38973
  function make38973(env) {
    return H.capture(function fn38973(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[0];
      const value2 = value + 1;
      const value3 = 400 * value2;
      return global_setTimeout(arg1, value3);
    }, env);
  }

  // F39210
  function make39210(env) {
    return H.capture(function fn39210() {
      return void 0;
    }, env);
  }

  return make1908(void 0);
};
