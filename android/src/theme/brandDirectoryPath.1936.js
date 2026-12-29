// Metro 1936 · brandDirectoryPath
module.exports = function(H) {
  // F1937
  function make1937(env) {
    return H.capture(function module1936(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[11] = make13615(scope);
      const fn_brandDirectoryPath = make13616(scope);
      scope[12] = fn_brandDirectoryPath;
      scope[13] = make13617(scope);
      scope[14] = make13618(scope);
      scope[15] = make13619(scope);
      scope[16] = make13620(scope);
      scope[17] = make13621(scope);
      const fn_hydrateBrand = make13622(scope);
      scope[18] = make13623(scope);
      scope[19] = make13625(scope);
      scope[20] = make13626(scope);
      scope[21] = make13627(scope);
      scope[22] = make13628(scope);
      scope[23] = make13629(scope);
      scope[24] = make13631(scope);
      scope[25] = make13633(scope);
      scope[26] = make13635(scope);
      scope[27] = make13637(scope);
      scope[28] = make13639(scope);
      scope[29] = make13641(scope);
      scope[30] = make13643(scope);
      scope[31] = make13645(scope);
      scope[32] = make13646(scope);
      scope[33] = make13647(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.BRAND_STORAGE_KEY = void 0;
      exports.brandDirectoryPath = fn_brandDirectoryPath;
      exports.clearBrandLogo = make13632(scope);
      exports.clearChatBackground = make13644(scope);
      exports.getBrand = make13613(scope);
      exports.hydrateBrand = fn_hydrateBrand;
      exports.pickBrandLogo = make13630(scope);
      exports.pickChatBackground = make13634(scope);
      exports.setBrandName = make13624(scope);
      exports.setChatBackgroundComposer = make13640(scope);
      exports.setChatBackgroundDim = make13642(scope);
      exports.setChatBackgroundFit = make13636(scope);
      exports.setChatBackgroundScope = make13638(scope);
      exports.subscribeBrand = make13614(scope);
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
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value10;
      exports.BRAND_STORAGE_KEY = "dsh.mobile.brand.v1";
      scope[5] = "dsh.mobile.brand.v1";
      scope[6] = "dsh-brand";
      scope[7] = 512;
      scope[8] = 1440;
      const value11 = {name: "", logoFile: "", logoUri: null, cardLogoFile: "", cardLogoUri: null, backgroundFile: "", backgroundUri: null, backgroundFit: null, backgroundScope: null, backgroundComposer: false, backgroundDim: null};
      const value12 = dependencies[4];
      const imported7 = metroRequire(value12);
      const get_DEFAULT_BACKGROUND_FIT = imported7.DEFAULT_BACKGROUND_FIT;
      value11.backgroundFit = get_DEFAULT_BACKGROUND_FIT;
      const value13 = dependencies[4];
      const imported8 = metroRequire(value13);
      const get_DEFAULT_BACKGROUND_SCOPE = imported8.DEFAULT_BACKGROUND_SCOPE;
      value11.backgroundScope = get_DEFAULT_BACKGROUND_SCOPE;
      scope[9] = value11;
      const global_Set = H.globalValue("Set");
      const value14 = Reflect.construct(global_Set, []);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[10] = value15;
      fn_hydrateBrand();
      return void 0;
    }, env);
  }

  // F13613 · getBrand
  function make13613(env) {
    return H.capture(function getBrand() {
      return env[9];
    }, env);
  }

  // F13614 · subscribeBrand
  function make13614(env) {
    return H.capture(function subscribeBrand(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[10];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make24525(scope);
    }, env);
  }

  // F13615 · apply
  function make13615(env) {
    return H.capture(function apply(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = arg1;
              r0[9] = r1;
              r1 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.from;
              r0 = r0[10];
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 40:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 67; continue; }
              handler = 60;
              r3 = Reflect.apply(r3, r0, []);
              block = 40; continue;
            case 60:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 67:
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

  // F13616 · brandDirectoryPath
  function make13616(env) {
    return H.capture(function brandDirectoryPath() {
      const value = env[4];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_DocumentDir = get_dirs.DocumentDir;
      const value2 = env[6];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_DocumentDir, "/", value2]);
    }, env);
  }

  // F13617 · brandFilePath
  function make13617(env) {
    return H.capture(function brandFilePath(arg1) {
      const value = env[4];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_DocumentDir = get_dirs.DocumentDir;
      const value2 = env[6];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value3 = Reflect.apply(get_concat, "", [get_DocumentDir, "/", value2]);
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      return Reflect.apply(get_concat2, "", [value3, "/", arg1]);
    }, env);
  }

  // F13618 · resolveUri
  function make13618(env) {
    return H.capture(function resolveUri(arg1) {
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

  // F13619 · _resolveUri
  function make13619(env) {
    return H.capture(function _resolveUri() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24526(r4);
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

  // F13620 · persist
  function make13620(env) {
    return H.capture(function persist() {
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

  // F13621 · _persist
  function make13621(env) {
    return H.capture(function _persist() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24527(r4);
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

  // F13622 · hydrateBrand
  function make13622(env) {
    return H.capture(function hydrateBrand() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[18];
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

  // F13623 · _hydrateBrand
  function make13623(env) {
    return H.capture(function _hydrateBrand() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24528(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[18] = r2;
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

  // F13624 · setBrandName
  function make13624(env) {
    return H.capture(function setBrandName(arg1) {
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

  // F13625 · _setBrandName
  function make13625(env) {
    return H.capture(function _setBrandName() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24529(r4);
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

  // F13626 · pickPhoto
  function make13626(env) {
    return H.capture(function pickPhoto(arg1) {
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

  // F13627 · _pickPhoto
  function make13627(env) {
    return H.capture(function _pickPhoto() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24530(r4);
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

  // F13628 · writeBrandFile
  function make13628(env) {
    return H.capture(function writeBrandFile(arg1, arg2) {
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

  // F13629 · _writeBrandFile
  function make13629(env) {
    return H.capture(function _writeBrandFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24531(r4);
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

  // F13630 · pickBrandLogo
  function make13630(env) {
    return H.capture(function pickBrandLogo() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[24];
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

  // F13631 · _pickBrandLogo
  function make13631(env) {
    return H.capture(function _pickBrandLogo() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24532(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[24] = r2;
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

  // F13632 · clearBrandLogo
  function make13632(env) {
    return H.capture(function clearBrandLogo() {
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

  // F13633 · _clearBrandLogo
  function make13633(env) {
    return H.capture(function _clearBrandLogo() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24533(r4);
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

  // F13634 · pickChatBackground
  function make13634(env) {
    return H.capture(function pickChatBackground() {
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

  // F13635 · _pickChatBackground
  function make13635(env) {
    return H.capture(function _pickChatBackground() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24534(r4);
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

  // F13636 · setChatBackgroundFit
  function make13636(env) {
    return H.capture(function setChatBackgroundFit(arg1) {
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

  // F13637 · _setChatBackgroundFit
  function make13637(env) {
    return H.capture(function _setChatBackgroundFit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24535(r4);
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

  // F13638 · setChatBackgroundScope
  function make13638(env) {
    return H.capture(function setChatBackgroundScope(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[28];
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

  // F13639 · _setChatBackgroundScope
  function make13639(env) {
    return H.capture(function _setChatBackgroundScope() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24536(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[28] = r2;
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

  // F13640 · setChatBackgroundComposer
  function make13640(env) {
    return H.capture(function setChatBackgroundComposer(arg1) {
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

  // F13641 · _setChatBackgroundComposer
  function make13641(env) {
    return H.capture(function _setChatBackgroundComposer() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24537(r4);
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

  // F13642 · setChatBackgroundDim
  function make13642(env) {
    return H.capture(function setChatBackgroundDim(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[30];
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

  // F13643 · _setChatBackgroundDim
  function make13643(env) {
    return H.capture(function _setChatBackgroundDim() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24538(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[30] = r2;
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

  // F13644 · clearChatBackground
  function make13644(env) {
    return H.capture(function clearChatBackground() {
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

  // F13645 · _clearChatBackground
  function make13645(env) {
    return H.capture(function _clearChatBackground() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24539(r4);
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

  // F13646 · removeBrandFile
  function make13646(env) {
    return H.capture(function removeBrandFile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[33];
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

  // F13647 · _removeBrandFile
  function make13647(env) {
    return H.capture(function _removeBrandFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24540(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[33] = r2;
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

  // F24525
  function make24525(env) {
    return H.capture(function fn24525() {
      const get_p = env.p;
      const value = get_p[10];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F24526
  function make24526(env) {
    return H.capture(function fn24526(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make32784(scope));
    }, env);
  }

  // F24527
  function make24527(env) {
    return H.capture(function fn24527() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make32785(scope));
    }, env);
  }

  // F24528
  function make24528(env) {
    return H.capture(function fn24528() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make32786(scope));
    }, env);
  }

  // F24529
  function make24529(env) {
    return H.capture(function fn24529(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make32787(scope));
    }, env);
  }

  // F24530
  function make24530(env) {
    return H.capture(function fn24530(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[5] = 0;
      scope[4] = 0;
      return H.generator(make32788(scope));
    }, env);
  }

  // F24531
  function make24531(env) {
    return H.capture(function fn24531(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make32789(scope));
    }, env);
  }

  // F24532
  function make24532(env) {
    return H.capture(function fn24532() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32790(scope));
    }, env);
  }

  // F24533
  function make24533(env) {
    return H.capture(function fn24533() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32791(scope));
    }, env);
  }

  // F24534
  function make24534(env) {
    return H.capture(function fn24534() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32792(scope));
    }, env);
  }

  // F24535
  function make24535(env) {
    return H.capture(function fn24535(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make32793(scope));
    }, env);
  }

  // F24536
  function make24536(env) {
    return H.capture(function fn24536(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make32794(scope));
    }, env);
  }

  // F24537
  function make24537(env) {
    return H.capture(function fn24537(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make32795(scope));
    }, env);
  }

  // F24538
  function make24538(env) {
    return H.capture(function fn24538(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make32796(scope));
    }, env);
  }

  // F24539
  function make24539(env) {
    return H.capture(function fn24539() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32797(scope));
    }, env);
  }

  // F24540
  function make24540(env) {
    return H.capture(function fn24540(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make32798(scope));
    }, env);
  }

  // F32784 · ?anon_0_
  function make32784(env) {
    return H.capture(function fn32784(arg1) {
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
              if (r0 === r4) { block = 409; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = env.p;
              r10 = globalThis;
              r9 = "file://";
              if (r6 === r7) { block = 375; continue; }
            case 57:
              handler = 347;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r13 === r6) { block = 203; continue; }
              if (r5 === r6) { block = 184; continue; }
              if (r3 === r5) { block = 175; continue; }
              if (r3 === r4) { block = 152; continue; }
              r14 = null;
              if (!r0) { block = 129; continue; }
              r6 = r1[1];
              r15 = r1[2];
              r15 = r15[13];
              r6 = r6[0];
              r15 = Reflect.apply(r15, r12, [r6]);
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r14 = Reflect.apply(r6, r9, [r15]);
            case 129:
              handler = 347;
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 152:
              handler = 347;
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 175:
              handler = 347;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 184:
              handler = 347;
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 203:
              handler = 347;
              if (r3 === r5) { block = 338; continue; }
              if (r3 === r4) { block = 319; continue; }
              r1[2] = r11;
              r6 = H.scope(null);
              r1[1] = r6;
              r16 = r1[0];
              r6[0] = r16;
              if (r16) { block = 254; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 254:
              handler = 347;
              r1[3] = r5;
              r6 = r11[4];
              r6 = r6.default;
              r15 = r6.fs;
              r14 = r15.exists;
              r6 = r11[13];
              r6 = Reflect.apply(r6, r12, [r16]);
              r14 = Reflect.apply(r14, r15, [r6]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 319:
              handler = 347;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 338:
              handler = 347;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 347:
              handler = -1;
              r6 = caught;
              r14 = r1[3];
              if (r13 === r14) { block = 366; continue; }
              r1[4] = r5;
              block = 57; continue;
            case 366:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 375:
              handler = -1;
              if (r3 === r5) { block = 407; continue; }
              if (r3 === r4) { block = 395; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 395:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 407:
              handler = -1;
              throw r0;
            case 409:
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

  // F32785 · ?anon_0_
  function make32785(env) {
    return H.capture(function fn32785() {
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
              if (r0 === r4) { block = 531; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 497; continue; }
            case 49:
              handler = 469;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r10 === r6) { block = 181; continue; }
              if (r5 === r6) { block = 158; continue; }
              if (r4 === r6) { block = 112; continue; }
              if (r3 === r5) { block = 103; continue; }
              if (!(r3 === r4)) { block = 120; continue; }
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 103:
              handler = 469;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 112:
              handler = 469;
              if (r3 === r5) { block = 149; continue; }
              if (r3 === r4) { block = 126; continue; }
            case 120:
              handler = 469;
              r1[2] = r10;
              block = 162; continue;
            case 126:
              handler = 469;
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 149:
              handler = 469;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 158:
              handler = 469;
              r1[2] = r10;
            case 162:
              handler = 469;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 181:
              handler = 469;
              if (r3 === r5) { block = 460; continue; }
              if (r3 === r4) { block = 441; continue; }
              r11 = r9[0];
              r6 = r9[1];
              r6 = r6[4];
              r6 = Reflect.apply(r11, r8, [r6]);
              r11 = r6.serializeBrandRecord;
              r6 = {name: null, logoFile: null, cardLogoFile: null, backgroundFile: null, backgroundFit: null, backgroundScope: null, backgroundComposer: null, backgroundDim: null};
              r12 = r9[9];
              r12 = r12.name;
              r6.name = r12;
              r12 = r9[9];
              r12 = r12.logoFile;
              r6.logoFile = r12;
              r12 = r9[9];
              r12 = r12.cardLogoFile;
              r6.cardLogoFile = r12;
              r12 = r9[9];
              r12 = r12.backgroundFile;
              r6.backgroundFile = r12;
              r12 = r9[9];
              r12 = r12.backgroundFit;
              r6.backgroundFit = r12;
              r12 = r9[9];
              r12 = r12.backgroundScope;
              r6.backgroundScope = r12;
              r12 = r9[9];
              r12 = r12.backgroundComposer;
              r6.backgroundComposer = r12;
              r12 = r9[9];
              r12 = r12.backgroundDim;
              r6.backgroundDim = r12;
              r13 = Reflect.apply(r11, r8, [r6]);
              r1[2] = r5;
              r6 = r9[3];
              r12 = r6.default;
              if (r13) { block = 398; continue; }
              r11 = r12.removeItem;
              r6 = r9[5];
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[1] = r7;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 398:
              handler = 469;
              r11 = r12.setItem;
              r6 = r9[5];
              r11 = Reflect.apply(r11, r12, [r6, r13]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 441:
              handler = 469;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 460:
              handler = 469;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 469:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 488; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 488:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 497:
              handler = -1;
              if (r3 === r5) { block = 529; continue; }
              if (r3 === r4) { block = 517; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 517:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 529:
              handler = -1;
              throw r0;
            case 531:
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

  // F32786 · ?anon_0_
  function make32786(env) {
    return H.capture(function fn32786() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 1154; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = 4;
              r10 = 5;
              r9 = 6;
              r8 = "";
              if (r6 === r7) { block = 1120; continue; }
            case 62:
              handler = 1092;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r14 === r6) { block = 882; continue; }
              if (r5 === r6) { block = 824; continue; }
              if (r4 === r6) { block = 730; continue; }
              if (r7 === r6) { block = 664; continue; }
              if (r11 === r6) { block = 570; continue; }
              if (r10 === r6) { block = 151; continue; }
              if (r3 === r5) { block = 142; continue; }
              if (!(r3 === r4)) { block = 484; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 142:
              handler = 1092;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 151:
              handler = 1092;
              if (r3 === r5) { block = 561; continue; }
              if (r3 === r4) { block = 542; continue; }
              r6 = r1[1];
              r15 = r1[2];
              r6[3] = r0;
              r16 = r15[11];
              r15 = {name: null, logoFile: null, logoUri: null, cardLogoFile: null, cardLogoUri: null, backgroundFile: null, backgroundUri: null, backgroundFit: null, backgroundScope: null, backgroundComposer: null, backgroundDim: null};
              r17 = r6[0];
              r17 = r17.name;
              r15.name = r17;
              r6 = r6[1];
              r17 = r8;
              if (!r6) { block = 228; continue; }
              r6 = r1[1];
              r6 = r6[0];
              r17 = r6.logoFile;
            case 228:
              handler = 1092;
              r6 = r1[1];
              r15.logoFile = r17;
              r17 = r6[1];
              r15.logoUri = r17;
              r18 = r6[2];
              r17 = r8;
              if (!r18) { block = 264; continue; }
              r6 = r6[0];
              r17 = r6.cardLogoFile;
            case 264:
              handler = 1092;
              r6 = r1[1];
              r15.cardLogoFile = r17;
              r17 = r6[2];
              r15.cardLogoUri = r17;
              r18 = r6[3];
              r17 = r8;
              if (!r18) { block = 300; continue; }
              r6 = r6[0];
              r17 = r6.backgroundFile;
            case 300:
              handler = 1092;
              r6 = r1[1];
              r15.backgroundFile = r17;
              r17 = r6[3];
              r15.backgroundUri = r17;
              r17 = r6[0];
              r17 = r17.backgroundFit;
              r15.backgroundFit = r17;
              r17 = r6[0];
              r17 = r17.backgroundScope;
              r15.backgroundScope = r17;
              r17 = r6[0];
              r17 = r17.backgroundComposer;
              r15.backgroundComposer = r17;
              r17 = r6[0];
              r17 = r17.backgroundDim;
              r15.backgroundDim = r17;
              r15 = Reflect.apply(r16, r12, [r15]);
              r6 = r6[0];
              r15 = r6.logoFile;
              if (!r15) { block = 401; continue; }
              r6 = r1[1];
              r6 = r6[1];
              r15 = !r6;
            case 401:
              handler = 1092;
              if (r15) { block = 435; continue; }
              r6 = r1[1];
              r6 = r6[0];
              r6 = r6.cardLogoFile;
              if (!r6) { block = 432; continue; }
              r16 = r1[1];
              r16 = r16[2];
              r6 = !r16;
            case 432:
              handler = 1092;
              r15 = r6;
            case 435:
              handler = 1092;
              if (r15) { block = 469; continue; }
              r6 = r1[1];
              r6 = r6[0];
              r6 = r6.backgroundFile;
              if (!r6) { block = 466; continue; }
              r16 = r1[1];
              r16 = r16[3];
              r6 = !r16;
            case 466:
              handler = 1092;
              r15 = r6;
            case 469:
              handler = 1092;
              r6 = r1[1];
              r6[4] = r15;
              r6 = r6[4];
              if (r6) { block = 503; continue; }
            case 484:
              handler = 1092;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 503:
              handler = 1092;
              r6 = r1[2];
              r6 = r6[16];
              r15 = Reflect.apply(r6, r12, []);
              r1[4] = r9;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 542:
              handler = 1092;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 561:
              handler = 1092;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 570:
              handler = 1092;
              if (r3 === r5) { block = 655; continue; }
              if (r3 === r4) { block = 636; continue; }
              r6 = r1[1];
              r15 = r1[2];
              r6[2] = r0;
              r15 = r15[14];
              r6 = r6[0];
              r6 = r6.backgroundFile;
              r15 = Reflect.apply(r15, r12, [r6]);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 636:
              handler = 1092;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 655:
              handler = 1092;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 664:
              handler = 1092;
              if (r3 === r5) { block = 721; continue; }
              if (r3 === r4) { block = 698; continue; }
              r6 = r1[0];
              r15 = r1[1];
              r6 = Reflect.apply(r6, r12, [r0]);
              r15[0] = r6;
              r1[3] = r14;
              block = 828; continue;
            case 698:
              handler = 1092;
              r1[3] = r14;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 721:
              handler = 1092;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 730:
              handler = 1092;
              if (r3 === r5) { block = 815; continue; }
              if (r3 === r4) { block = 796; continue; }
              r6 = r1[1];
              r15 = r1[2];
              r6[1] = r0;
              r15 = r15[14];
              r6 = r6[0];
              r6 = r6.cardLogoFile;
              r15 = Reflect.apply(r15, r12, [r6]);
              r1[4] = r11;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 796:
              handler = 1092;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 815:
              handler = 1092;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 824:
              handler = 1092;
              r1[3] = r14;
            case 828:
              handler = 1092;
              r6 = r1[1];
              r15 = r1[2];
              r15 = r15[14];
              r6 = r6[0];
              r6 = r6.logoFile;
              r15 = Reflect.apply(r15, r12, [r6]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 882:
              handler = 1092;
              if (r3 === r5) { block = 1083; continue; }
              if (r3 === r4) { block = 1064; continue; }
              r1[2] = r13;
              r17 = H.scope(null);
              r1[1] = r17;
              r17[0] = r12;
              r17[1] = r12;
              r17[2] = r12;
              r17[3] = r12;
              r17[4] = r12;
              r16 = {name: "", logoFile: "", cardLogoFile: "", backgroundFile: "", backgroundFit: null, backgroundScope: null, backgroundComposer: false, backgroundDim: null};
              r15 = r13[0];
              r6 = r13[1];
              r18 = r6[4];
              r18 = Reflect.apply(r15, r12, [r18]);
              r18 = r18.DEFAULT_BACKGROUND_FIT;
              r16.backgroundFit = r18;
              r18 = r6[4];
              r18 = Reflect.apply(r15, r12, [r18]);
              r18 = r18.DEFAULT_BACKGROUND_SCOPE;
              r16.backgroundScope = r18;
              r17[0] = r16;
              r1[3] = r5;
              r6 = r6[4];
              r6 = Reflect.apply(r15, r12, [r6]);
              r6 = r6.parseBrandRecord;
              r1[0] = r6;
              r6 = r13[3];
              r16 = r6.default;
              r15 = r16.getItem;
              r6 = r13[5];
              r15 = Reflect.apply(r15, r16, [r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 1064:
              handler = 1092;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1083:
              handler = 1092;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1092:
              handler = -1;
              r6 = caught;
              r15 = r1[3];
              if (r14 === r15) { block = 1111; continue; }
              r1[4] = r5;
              block = 62; continue;
            case 1111:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1120:
              handler = -1;
              if (r3 === r5) { block = 1152; continue; }
              if (r3 === r4) { block = 1140; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1140:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1152:
              handler = -1;
              throw r0;
            case 1154:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32787 · ?anon_0_
  function make32787(env) {
    return H.capture(function fn32787(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 339; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 302; continue; }
              handler = 291;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 291;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 291;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 291;
              r5 = 1;
              if (r3 === r5) { block = 282; continue; }
              if (r3 === r4) { block = 263; continue; }
              r7 = env.p;
              r10 = r1[0];
              r11 = r7[0];
              r8 = r7[1];
              r9 = r8[4];
              r8 = void 0;
              r9 = Reflect.apply(r11, r8, [r9]);
              r9 = r9.normalizeBrandName;
              r11 = Reflect.apply(r9, r8, [r10]);
              r9 = r7[9];
              r9 = r9.name;
              if (r11 === r9) { block = 244; continue; }
              r10 = r7[11];
              r9 = {};
              r13 = r7[9];
              r14 = r9;
              r12 = H.spread(r14, r13);
              H.own(r9, "name", r11);
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[16];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 244:
              handler = 291;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 263:
              handler = 291;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 282:
              handler = 291;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 291:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 302:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 337; continue; }
              if (r3 === r4) { block = 325; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 325:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 337:
              handler = -1;
              throw r0;
            case 339:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F32788 · ?anon_0_
  function make32788(env) {
    return H.capture(function fn32788(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 683; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = null;
              r8 = "";
              if (r6 === r7) { block = 649; continue; }
            case 55:
              handler = 621;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[3];
              if (r12 === r6) { block = 490; continue; }
              if (r5 === r6) { block = 457; continue; }
              if (r3 === r5) { block = 448; continue; }
              if (r3 === r4) { block = 425; continue; }
              r6 = r1[2];
              r6[1] = r0;
              r13 = r6[1];
              if (r13) { block = 142; continue; }
              r1[4] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {status: "cancel"};
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 142:
              handler = 621;
              r6 = r6[1];
              r6 = r6.didCancel;
              if (r6) { block = 392; continue; }
              r6 = r1[2];
              r6 = r6[1];
              r6 = r6.errorCode;
              if (r6) { block = 359; continue; }
              r6 = r1[2];
              r6 = r6[1];
              r6 = r6.assets;
              r14 = r6 == r9;
              r13 = void 0;
              if (r14) { block = 205; continue; }
              r13 = r6[0];
            case 205:
              handler = 621;
              r6 = r1[2];
              r6[2] = r13;
              r13 = r6[2];
              r14 = r13 == r9;
              r6 = void 0;
              if (r14) { block = 232; continue; }
              r6 = r13.base64;
            case 232:
              handler = 621;
              r1[1] = r6;
              if (!(r6 == r9)) { block = 244; continue; }
              r1[1] = r8;
            case 244:
              handler = 621;
              r6 = r1[2];
              r13 = r1[1];
              r6[3] = r13;
              r13 = r6[3];
              if (r13) { block = 296; continue; }
              r1[4] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {status: "failed"};
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 296:
              handler = 621;
              r13 = {status: "ok", base64: null, mimeType: null};
              r14 = r6[3];
              r13.base64 = r14;
              r14 = r6[2];
              r15 = r14 == r9;
              r6 = void 0;
              if (r15) { block = 332; continue; }
              r6 = r14.type;
            case 332:
              handler = 621;
              r13.mimeType = r6;
              r1[4] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 359:
              handler = 621;
              r1[4] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {status: "failed"};
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 392:
              handler = 621;
              r1[4] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {status: "cancel"};
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 425:
              handler = 621;
              r1[4] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 448:
              handler = 621;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 457:
              handler = 621;
              r1[4] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {status: "failed"};
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 490:
              handler = 621;
              if (r3 === r5) { block = 612; continue; }
              if (r3 === r4) { block = 593; continue; }
              r6 = H.scope(r11);
              r1[2] = r6;
              r13 = r1[0];
              r6[0] = r13;
              r6[1] = r10;
              r6[2] = r10;
              r6[3] = r10;
              r1[4] = r5;
              r14 = r11[0];
              r13 = r11[1];
              r13 = r13[5];
              r13 = Reflect.apply(r14, r10, [r13]);
              r13 = r13.withImagePickerLock;
              r6 = make37035(r6);
              r13 = Reflect.apply(r13, r10, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 593:
              handler = 621;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 612:
              handler = 621;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 621:
              handler = -1;
              r6 = caught;
              r13 = r1[4];
              if (r12 === r13) { block = 640; continue; }
              r1[3] = r5;
              block = 55; continue;
            case 640:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 649:
              handler = -1;
              if (r3 === r5) { block = 681; continue; }
              if (r3 === r4) { block = 669; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 669:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 681:
              handler = -1;
              throw r0;
            case 683:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32789 · ?anon_0_
  function make32789(env) {
    return H.capture(function fn32789(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 606; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = "base64";
              r8 = 4;
              if (r6 === r7) { block = 572; continue; }
            case 56:
              handler = 544;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r12 === r6) { block = 403; continue; }
              if (r5 === r6) { block = 380; continue; }
              if (r4 === r6) { block = 188; continue; }
              if (r7 === r6) { block = 148; continue; }
              if (r3 === r5) { block = 139; continue; }
              if (r3 === r4) { block = 116; continue; }
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 116:
              handler = 544;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 139:
              handler = 544;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 148:
              handler = 544;
              if (r3 === r5) { block = 179; continue; }
              if (!(r3 === r4)) { block = 269; continue; }
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 179:
              handler = 544;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 188:
              handler = 544;
              if (r3 === r5) { block = 371; continue; }
              if (r3 === r4) { block = 348; continue; }
              if (r0) { block = 269; continue; }
              r6 = r1[2];
              r13 = r1[3];
              r13 = r13[4];
              r13 = r13.default;
              r14 = r13.fs;
              r13 = r14.mkdir;
              r6 = r6[2];
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 269:
              handler = 544;
              r6 = r1[2];
              r13 = r1[3];
              r14 = r13[4];
              r14 = r14.default;
              r15 = r14.fs;
              r14 = r15.writeFile;
              r16 = r13[13];
              r13 = r6[0];
              r13 = Reflect.apply(r16, r10, [r13]);
              r6 = r6[1];
              r13 = Reflect.apply(r14, r15, [r13, r6, r9]);
              r1[5] = r8;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 348:
              handler = 544;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 371:
              handler = 544;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 380:
              handler = 544;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 403:
              handler = 544;
              if (r3 === r5) { block = 535; continue; }
              if (r3 === r4) { block = 516; continue; }
              r1[3] = r11;
              r6 = H.scope(null);
              r1[2] = r6;
              r13 = r1[0];
              r6[0] = r13;
              r13 = r1[1];
              r6[1] = r13;
              r6[2] = r10;
              r1[4] = r5;
              r13 = r11[12];
              r14 = Reflect.apply(r13, r10, []);
              r6[2] = r14;
              r6 = r11[4];
              r6 = r6.default;
              r13 = r6.fs;
              r6 = r13.exists;
              r13 = Reflect.apply(r6, r13, [r14]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 516:
              handler = 544;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 535:
              handler = 544;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 544:
              handler = -1;
              r6 = caught;
              r13 = r1[4];
              if (r12 === r13) { block = 563; continue; }
              r1[5] = r5;
              block = 56; continue;
            case 563:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 572:
              handler = -1;
              if (r3 === r5) { block = 604; continue; }
              if (r3 === r4) { block = 592; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 592:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 604:
              handler = -1;
              throw r0;
            case 606:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32790 · ?anon_0_
  function make32790(env) {
    return H.capture(function fn32790() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 860; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 823; continue; }
              handler = 812;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 702; continue; }
              r5 = 1;
              if (r5 === r7) { block = 464; continue; }
              if (r4 === r7) { block = 256; continue; }
              if (r6 === r7) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (!(r3 === r4)) { block = 150; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 107:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 116:
              handler = 812;
              if (r3 === r5) { block = 247; continue; }
              if (r3 === r4) { block = 228; continue; }
              r7 = r1[0];
              r8 = r7[2];
              if (!r8) { block = 150; continue; }
              r9 = r7[2];
              r8 = r7[1];
              if (!(r9 === r8)) { block = 179; continue; }
            case 150:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r9 = {status: "ok"};
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 179:
              handler = 812;
              r8 = r1[1];
              r9 = r8[32];
              r8 = r7[2];
              r7 = void 0;
              r8 = Reflect.apply(r9, r7, [r8]);
              r7 = 4;
              r1[2] = r7;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 228:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 247:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 256:
              handler = 812;
              if (r3 === r5) { block = 455; continue; }
              if (r3 === r4) { block = 436; continue; }
              if (r0) { block = 302; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = {status: "failed"};
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 302:
              handler = 812;
              r8 = r1[0];
              r7 = r1[1];
              r9 = r7[9];
              r9 = r9.logoFile;
              r8[2] = r9;
              r10 = r7[11];
              r9 = {};
              r15 = r7[9];
              r16 = r9;
              r11 = H.spread(r16, r15);
              r11 = r8[1];
              H.own(r9, "logoFile", r11);
              r12 = r7[13];
              r11 = r8[1];
              r8 = void 0;
              r13 = Reflect.apply(r12, r8, [r11]);
              r11 = globalThis;
              r11 = H.globalValue("HermesInternal");
              r12 = r11.concat;
              r11 = "file://";
              r11 = Reflect.apply(r12, r11, [r13]);
              H.own(r9, "logoUri", r11);
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[16];
              r8 = Reflect.apply(r7, r8, []);
              r1[2] = r6;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 436:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 455:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 464:
              handler = 812;
              if (r3 === r5) { block = 693; continue; }
              if (r3 === r4) { block = 674; continue; }
              r7 = r1[0];
              r7[0] = r0;
              r7 = r7[0];
              r8 = r7.status;
              r7 = "ok";
              if (!(r8 === r7)) { block = 647; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r13 = r8[0];
              r9 = r8[1];
              r11 = r9[4];
              r10 = void 0;
              r11 = Reflect.apply(r13, r10, [r11]);
              r12 = r11.brandLogoFileName;
              r11 = globalThis;
              r14 = H.globalValue("Date");
              r11 = r14.now;
              r11 = Reflect.apply(r11, r14, []);
              r9 = r9[4];
              r9 = Reflect.apply(r13, r10, [r9]);
              r13 = r9.brandLogoExtension;
              r9 = r7[0];
              r9 = r9.mimeType;
              r9 = Reflect.apply(r13, r10, [r9]);
              r9 = Reflect.apply(r12, r10, [r11, r9]);
              r7[1] = r9;
              r9 = r8[22];
              r8 = r7[1];
              r7 = r7[0];
              r7 = r7.base64;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 647:
              handler = 812;
              r5 = r1[0];
              r7 = r5[0];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 674:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 693:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 702:
              handler = 812;
              r5 = 1;
              if (r3 === r5) { block = 803; continue; }
              if (r3 === r4) { block = 784; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(null);
              r1[0] = r8;
              r9 = void 0;
              r8[0] = r9;
              r8[1] = r9;
              r8[2] = r9;
              r8 = r7[20];
              r7 = r7[7];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 784:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 803:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 812:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 823:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 858; continue; }
              if (r3 === r4) { block = 846; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 846:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 858:
              handler = -1;
              throw r0;
            case 860:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32791 · ?anon_0_
  function make32791(env) {
    return H.capture(function fn32791() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 434; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 397; continue; }
              handler = 386;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 207; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 386;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 386;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 386;
              if (r3 === r5) { block = 198; continue; }
              if (r3 === r4) { block = 179; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r9 = r8[32];
              r8 = r7[0];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 179:
              handler = 386;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 198:
              handler = 386;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 207:
              handler = 386;
              r5 = 1;
              if (r3 === r5) { block = 377; continue; }
              if (r3 === r4) { block = 358; continue; }
              r7 = env.p;
              r1[1] = r7;
              r10 = H.scope(null);
              r1[0] = r10;
              r8 = void 0;
              r10[0] = r8;
              r9 = r7[9];
              r9 = r9.logoFile;
              r10[0] = r9;
              if (r9) { block = 283; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 283:
              handler = 386;
              r10 = r7[11];
              r9 = {};
              r12 = r7[9];
              r13 = r9;
              r11 = H.spread(r13, r12);
              r11 = "";
              H.own(r9, "logoFile", r11);
              r11 = null;
              H.own(r9, "logoUri", r11);
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[16];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 358:
              handler = 386;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 377:
              handler = 386;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 386:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 397:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 432; continue; }
              if (r3 === r4) { block = 420; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 420:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 432:
              handler = -1;
              throw r0;
            case 434:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32792 · ?anon_0_
  function make32792(env) {
    return H.capture(function fn32792() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 860; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 823; continue; }
              handler = 812;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 702; continue; }
              r5 = 1;
              if (r5 === r7) { block = 464; continue; }
              if (r4 === r7) { block = 256; continue; }
              if (r6 === r7) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (!(r3 === r4)) { block = 150; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 107:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 116:
              handler = 812;
              if (r3 === r5) { block = 247; continue; }
              if (r3 === r4) { block = 228; continue; }
              r7 = r1[0];
              r8 = r7[2];
              if (!r8) { block = 150; continue; }
              r9 = r7[2];
              r8 = r7[1];
              if (!(r9 === r8)) { block = 179; continue; }
            case 150:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r9 = {status: "ok"};
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 179:
              handler = 812;
              r8 = r1[1];
              r9 = r8[32];
              r8 = r7[2];
              r7 = void 0;
              r8 = Reflect.apply(r9, r7, [r8]);
              r7 = 4;
              r1[2] = r7;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 228:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 247:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 256:
              handler = 812;
              if (r3 === r5) { block = 455; continue; }
              if (r3 === r4) { block = 436; continue; }
              if (r0) { block = 302; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = {status: "failed"};
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 302:
              handler = 812;
              r8 = r1[0];
              r7 = r1[1];
              r9 = r7[9];
              r9 = r9.backgroundFile;
              r8[2] = r9;
              r10 = r7[11];
              r9 = {};
              r15 = r7[9];
              r16 = r9;
              r11 = H.spread(r16, r15);
              r11 = r8[1];
              H.own(r9, "backgroundFile", r11);
              r12 = r7[13];
              r11 = r8[1];
              r8 = void 0;
              r13 = Reflect.apply(r12, r8, [r11]);
              r11 = globalThis;
              r11 = H.globalValue("HermesInternal");
              r12 = r11.concat;
              r11 = "file://";
              r11 = Reflect.apply(r12, r11, [r13]);
              H.own(r9, "backgroundUri", r11);
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[16];
              r8 = Reflect.apply(r7, r8, []);
              r1[2] = r6;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 436:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 455:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 464:
              handler = 812;
              if (r3 === r5) { block = 693; continue; }
              if (r3 === r4) { block = 674; continue; }
              r7 = r1[0];
              r7[0] = r0;
              r7 = r7[0];
              r8 = r7.status;
              r7 = "ok";
              if (!(r8 === r7)) { block = 647; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r13 = r8[0];
              r9 = r8[1];
              r11 = r9[4];
              r10 = void 0;
              r11 = Reflect.apply(r13, r10, [r11]);
              r12 = r11.brandBackgroundFileName;
              r11 = globalThis;
              r14 = H.globalValue("Date");
              r11 = r14.now;
              r11 = Reflect.apply(r11, r14, []);
              r9 = r9[4];
              r9 = Reflect.apply(r13, r10, [r9]);
              r13 = r9.brandLogoExtension;
              r9 = r7[0];
              r9 = r9.mimeType;
              r9 = Reflect.apply(r13, r10, [r9]);
              r9 = Reflect.apply(r12, r10, [r11, r9]);
              r7[1] = r9;
              r9 = r8[22];
              r8 = r7[1];
              r7 = r7[0];
              r7 = r7.base64;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 647:
              handler = 812;
              r5 = r1[0];
              r7 = r5[0];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 674:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 693:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 702:
              handler = 812;
              r5 = 1;
              if (r3 === r5) { block = 803; continue; }
              if (r3 === r4) { block = 784; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(null);
              r1[0] = r8;
              r9 = void 0;
              r8[0] = r9;
              r8[1] = r9;
              r8[2] = r9;
              r8 = r7[20];
              r7 = r7[8];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 784:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 803:
              handler = 812;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 812:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 823:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 858; continue; }
              if (r3 === r4) { block = 846; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 846:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 858:
              handler = -1;
              throw r0;
            case 860:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32793 · ?anon_0_
  function make32793(env) {
    return H.capture(function fn32793(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 340; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 303; continue; }
              handler = 292;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 292;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 292;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 292;
              r5 = 1;
              if (r3 === r5) { block = 283; continue; }
              if (r3 === r4) { block = 264; continue; }
              r7 = env.p;
              r10 = r1[0];
              r11 = r7[0];
              r8 = r7[1];
              r9 = r8[4];
              r8 = void 0;
              r9 = Reflect.apply(r11, r8, [r9]);
              r9 = r9.normalizeBackgroundFit;
              r11 = Reflect.apply(r9, r8, [r10]);
              r9 = r7[9];
              r9 = r9.backgroundFit;
              if (r11 === r9) { block = 245; continue; }
              r10 = r7[11];
              r9 = {};
              r13 = r7[9];
              r14 = r9;
              r12 = H.spread(r14, r13);
              H.own(r9, "backgroundFit", r11);
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[16];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 245:
              handler = 292;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 264:
              handler = 292;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 283:
              handler = 292;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 292:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 303:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 338; continue; }
              if (r3 === r4) { block = 326; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 326:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 338:
              handler = -1;
              throw r0;
            case 340:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F32794 · ?anon_0_
  function make32794(env) {
    return H.capture(function fn32794(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 340; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 303; continue; }
              handler = 292;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 292;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 292;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 292;
              r5 = 1;
              if (r3 === r5) { block = 283; continue; }
              if (r3 === r4) { block = 264; continue; }
              r7 = env.p;
              r10 = r1[0];
              r11 = r7[0];
              r8 = r7[1];
              r9 = r8[4];
              r8 = void 0;
              r9 = Reflect.apply(r11, r8, [r9]);
              r9 = r9.normalizeBackgroundScope;
              r11 = Reflect.apply(r9, r8, [r10]);
              r9 = r7[9];
              r9 = r9.backgroundScope;
              if (r11 === r9) { block = 245; continue; }
              r10 = r7[11];
              r9 = {};
              r13 = r7[9];
              r14 = r9;
              r12 = H.spread(r14, r13);
              H.own(r9, "backgroundScope", r11);
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[16];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 245:
              handler = 292;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 264:
              handler = 292;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 283:
              handler = 292;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 292:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 303:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 338; continue; }
              if (r3 === r4) { block = 326; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 326:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 338:
              handler = -1;
              throw r0;
            case 340:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F32795 · ?anon_0_
  function make32795(env) {
    return H.capture(function fn32795(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 309; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 272; continue; }
              handler = 261;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 261;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 261;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 261;
              r5 = 1;
              if (r3 === r5) { block = 252; continue; }
              if (r3 === r4) { block = 233; continue; }
              r7 = env.p;
              r8 = r1[0];
              r9 = r7[9];
              r9 = r9.backgroundComposer;
              if (r8 === r9) { block = 214; continue; }
              r10 = r7[11];
              r9 = {};
              r12 = r7[9];
              r13 = r9;
              r11 = H.spread(r13, r12);
              H.own(r9, "backgroundComposer", r8);
              r8 = void 0;
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[16];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 214:
              handler = 261;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 233:
              handler = 261;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 252:
              handler = 261;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 261:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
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
              r1[1] = r0;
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

  // F32796 · ?anon_0_
  function make32796(env) {
    return H.capture(function fn32796(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 340; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 303; continue; }
              handler = 292;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 292;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 292;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 292;
              r5 = 1;
              if (r3 === r5) { block = 283; continue; }
              if (r3 === r4) { block = 264; continue; }
              r7 = env.p;
              r10 = r1[0];
              r11 = r7[0];
              r8 = r7[1];
              r9 = r8[4];
              r8 = void 0;
              r9 = Reflect.apply(r11, r8, [r9]);
              r9 = r9.normalizeBackgroundDim;
              r11 = Reflect.apply(r9, r8, [r10]);
              r9 = r7[9];
              r9 = r9.backgroundDim;
              if (r11 === r9) { block = 245; continue; }
              r10 = r7[11];
              r9 = {};
              r13 = r7[9];
              r14 = r9;
              r12 = H.spread(r14, r13);
              H.own(r9, "backgroundDim", r11);
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[16];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 245:
              handler = 292;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 264:
              handler = 292;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 283:
              handler = 292;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 292:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 303:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 338; continue; }
              if (r3 === r4) { block = 326; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 326:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 338:
              handler = -1;
              throw r0;
            case 340:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F32797 · ?anon_0_
  function make32797(env) {
    return H.capture(function fn32797() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 434; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 397; continue; }
              handler = 386;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 207; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 386;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 386;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 386;
              if (r3 === r5) { block = 198; continue; }
              if (r3 === r4) { block = 179; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r9 = r8[32];
              r8 = r7[0];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 179:
              handler = 386;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 198:
              handler = 386;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 207:
              handler = 386;
              r5 = 1;
              if (r3 === r5) { block = 377; continue; }
              if (r3 === r4) { block = 358; continue; }
              r7 = env.p;
              r1[1] = r7;
              r10 = H.scope(null);
              r1[0] = r10;
              r8 = void 0;
              r10[0] = r8;
              r9 = r7[9];
              r9 = r9.backgroundFile;
              r10[0] = r9;
              if (r9) { block = 283; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 283:
              handler = 386;
              r10 = r7[11];
              r9 = {};
              r12 = r7[9];
              r13 = r9;
              r11 = H.spread(r13, r12);
              r11 = "";
              H.own(r9, "backgroundFile", r11);
              r11 = null;
              H.own(r9, "backgroundUri", r11);
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[16];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 358:
              handler = 386;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 377:
              handler = 386;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 386:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 397:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 432; continue; }
              if (r3 === r4) { block = 420; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 420:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 432:
              handler = -1;
              throw r0;
            case 434:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32798 · ?anon_0_
  function make32798(env) {
    return H.capture(function fn32798(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 443; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 409; continue; }
            case 49:
              handler = 381;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r10 === r6) { block = 254; continue; }
              if (r5 === r6) { block = 231; continue; }
              if (r4 === r6) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (!(r3 === r4)) { block = 129; continue; }
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 109:
              handler = 381;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 118:
              handler = 381;
              if (r3 === r5) { block = 222; continue; }
              if (r3 === r4) { block = 199; continue; }
              if (r0) { block = 135; continue; }
            case 129:
              handler = 381;
              r1[3] = r10;
              block = 235; continue;
            case 135:
              handler = 381;
              r6 = r1[1];
              r11 = r1[2];
              r11 = r11[4];
              r11 = r11.default;
              r12 = r11.fs;
              r11 = r12.unlink;
              r6 = r6[0];
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 199:
              handler = 381;
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 222:
              handler = 381;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 231:
              handler = 381;
              r1[3] = r10;
            case 235:
              handler = 381;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 254:
              handler = 381;
              if (r3 === r5) { block = 372; continue; }
              if (r3 === r4) { block = 353; continue; }
              r1[2] = r9;
              r6 = H.scope(null);
              r1[1] = r6;
              r12 = r1[0];
              r6[0] = r8;
              r1[3] = r5;
              r11 = r9[13];
              r12 = Reflect.apply(r11, r8, [r12]);
              r6[0] = r12;
              r6 = r9[4];
              r6 = r6.default;
              r11 = r6.fs;
              r6 = r11.exists;
              r11 = Reflect.apply(r6, r11, [r12]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 353:
              handler = 381;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 372:
              handler = 381;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 381:
              handler = -1;
              r6 = caught;
              r11 = r1[3];
              if (r10 === r11) { block = 400; continue; }
              r1[4] = r5;
              block = 49; continue;
            case 400:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 409:
              handler = -1;
              if (r3 === r5) { block = 441; continue; }
              if (r3 === r4) { block = 429; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 429:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 441:
              handler = -1;
              throw r0;
            case 443:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F37035
  function make37035(env) {
    return H.capture(function fn37035() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_launchImageLibrary = value4.launchImageLibrary;
      const value5 = {mediaType: "photo", selectionLimit: 1, includeBase64: true, quality: 0.9, maxWidth: null, maxHeight: null};
      const value6 = env[0];
      value5.maxWidth = value6;
      value5.maxHeight = value6;
      return get_launchImageLibrary(value5);
    }, env);
  }

  return make1937(void 0);
};
