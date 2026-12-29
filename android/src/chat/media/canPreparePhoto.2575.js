// Metro 2575 · canPreparePhoto
module.exports = function(H) {
  // F2576
  function make2576(env) {
    return H.capture(function module2575(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make17495(scope);
      const fn_canPreparePhoto = make17496(scope);
      scope[8] = fn_canPreparePhoto;
      scope[9] = make17499(scope);
      const fn_preparePhoto = make17500(scope);
      scope[11] = fn_preparePhoto;
      scope[12] = make17501(scope);
      const fn_placeholderAttachment = make17502(void 0);
      scope[13] = fn_placeholderAttachment;
      const fn_photoAttachmentFields = make17503(void 0);
      scope[14] = fn_photoAttachmentFields;
      const fn_photoExceedsLimits = make17504(void 0);
      scope[15] = fn_photoExceedsLimits;
      const fn_settledAttachment = make17505(scope);
      scope[16] = fn_settledAttachment;
      const fn_preparePhotosInPlace = make17508(scope);
      scope[17] = fn_preparePhotosInPlace;
      scope[18] = make17509(scope);
      scope[19] = make17512(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PHOTO_PREP_MAX_SIDE = void 0;
      exports.PHOTO_PREP_QUALITY = void 0;
      exports.PHOTO_PREP_TIMEOUT_MS = void 0;
      exports.canPreparePhoto = fn_canPreparePhoto;
      exports.dropPlaceholders = make17507(void 0);
      exports.legacyPhotoPickerOptions = make17497(scope);
      exports.photoAttachmentFields = fn_photoAttachmentFields;
      exports.photoExceedsLimits = fn_photoExceedsLimits;
      exports.photoPickerCompression = make17498(scope);
      exports.pickPhotosIntoDraft = make17511(scope);
      exports.placeholderAttachment = fn_placeholderAttachment;
      exports.preparePhoto = fn_preparePhoto;
      exports.preparePhotosInPlace = fn_preparePhotosInPlace;
      exports.preparingCount = make17510(void 0);
      exports.replaceAttachment = make17506(void 0);
      exports.settledAttachment = fn_settledAttachment;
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
      exports.PHOTO_PREP_MAX_SIDE = 2048;
      scope[4] = 2048;
      const get_8 = 0.8;
      exports.PHOTO_PREP_QUALITY = get_8;
      scope[5] = get_8;
      scope[6] = "file://";
      exports.PHOTO_PREP_TIMEOUT_MS = 15000;
      scope[10] = 15000;
      return void 0;
    }, env);
  }

  // F17495 · photoPrepNative
  function make17495(env) {
    return H.capture(function photoPrepNative() {
      const value = env[3];
      const get_NativeModules = value.NativeModules;
      return get_NativeModules.DSHPhotoPrep;
    }, env);
  }

  // F17496 · canPreparePhoto
  function make17496(env) {
    return H.capture(function canPreparePhoto() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r2 = r1.DSHPhotoPrep;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.prepare;
      }
      r0 = typeof r1 === "function";
      return r0;
    }, env);
  }

  // F17497 · legacyPhotoPickerOptions
  function make17497(env) {
    return H.capture(function legacyPhotoPickerOptions() {
      const value = {maxWidth: null, maxHeight: null, quality: 0.8};
      const value2 = env[4];
      value.maxWidth = value2;
      value.maxHeight = value2;
      return value;
    }, env);
  }

  // F17498 · photoPickerCompression
  function make17498(env) {
    return H.capture(function photoPickerCompression() {
      var r0, r1, r2, r3;
      r2 = env;
      r1 = r2[3];
      r1 = r1.NativeModules;
      r3 = r1.DSHPhotoPrep;
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r3.prepare;
      }
      if (!(typeof r1 === "function")) {
        r1 = {maxWidth: null, maxHeight: null, quality: 0.8};
        r0 = r2[4];
        r1.maxWidth = r0;
        r1.maxHeight = r0;
      } else {
        r1 = {};
      }
      return r1;
    }, env);
  }

  // F17499 · normalizePrepared
  function make17499(env) {
    return H.capture(function normalizePrepared(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r2 = null;
            r1 = r6 == r2;
            r4 = void 0;
            if (r1) { block = 19; continue; }
            r4 = r6.path;
          case 19:
            r7 = arg2;
            r11 = r7;
            if (!(typeof r4 === "string")) { block = 49; continue; }
            r4 = r6.path;
            r11 = r7;
            if (!r4) { block = 49; continue; }
            r11 = r6.path;
          case 49:
            r1 = r6 == r2;
            r4 = void 0;
            if (r1) { block = 64; continue; }
            r4 = r6.takenAt;
          case 64:
            r0 = 0;
            r8 = 0;
            if (!(typeof r4 === "number")) { block = 111; continue; }
            r7 = globalThis;
            r9 = H.globalValue("Number");
            r7 = r9.isFinite;
            r7 = Reflect.apply(r7, r9, [r4]);
            r8 = 0;
            if (!r7) { block = 111; continue; }
            r1 = r4 > r0;
            r8 = 0;
            if (!r1) { block = 111; continue; }
            r8 = r4;
          case 111:
            r4 = {path: null, uri: null, mediaType: null, width: null, height: null, bytes: null, originalWidth: null, originalHeight: null, originalBytes: null, takenAt: null, compressed: null, keptOriginal: null};
            r4.path = r11;
            r1 = r6 == r2;
            r7 = void 0;
            if (r1) { block = 139; continue; }
            r7 = r6.uri;
          case 139:
            if (!(typeof r7 === "string")) { block = 155; continue; }
            r7 = r6.uri;
            if (r7) { block = 187; continue; }
          case 155:
            r7 = env;
            r10 = r7[6];
            r7 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r9 = r7.concat;
            r7 = "";
            r7 = Reflect.apply(r9, r7, [r10, r11]);
            block = 192; continue;
          case 187:
            r7 = r6.uri;
          case 192:
            r4.uri = r7;
            r1 = r6 == r2;
            r9 = void 0;
            if (r1) { block = 210; continue; }
            r9 = r6.mediaType;
          case 210:
            r10 = "";
            r7 = r10;
            if (!(typeof r9 === "string")) { block = 241; continue; }
            r9 = r6.mediaType;
            r7 = r10;
            if (!r9) { block = 241; continue; }
            r7 = r6.mediaType;
          case 241:
            r4.mediaType = r7;
            r1 = r6 == r2;
            r9 = void 0;
            if (r1) { block = 259; continue; }
            r9 = r6.width;
          case 259:
            r7 = 0;
            if (!(typeof r9 === "number")) { block = 304; continue; }
            r10 = globalThis;
            r11 = H.globalValue("Number");
            r10 = r11.isFinite;
            r10 = Reflect.apply(r10, r11, [r9]);
            r7 = 0;
            if (!r10) { block = 304; continue; }
            r1 = r9 > r0;
            r7 = 0;
            if (!r1) { block = 304; continue; }
            r7 = r9;
          case 304:
            r4.width = r7;
            r1 = r6 == r2;
            r9 = void 0;
            if (r1) { block = 322; continue; }
            r9 = r6.height;
          case 322:
            r7 = 0;
            if (!(typeof r9 === "number")) { block = 367; continue; }
            r10 = globalThis;
            r11 = H.globalValue("Number");
            r10 = r11.isFinite;
            r10 = Reflect.apply(r10, r11, [r9]);
            r7 = 0;
            if (!r10) { block = 367; continue; }
            r1 = r9 > r0;
            r7 = 0;
            if (!r1) { block = 367; continue; }
            r7 = r9;
          case 367:
            r4.height = r7;
            r1 = r6 == r2;
            r9 = void 0;
            if (r1) { block = 385; continue; }
            r9 = r6.bytes;
          case 385:
            r7 = 0;
            if (!(typeof r9 === "number")) { block = 430; continue; }
            r10 = globalThis;
            r11 = H.globalValue("Number");
            r10 = r11.isFinite;
            r10 = Reflect.apply(r10, r11, [r9]);
            r7 = 0;
            if (!r10) { block = 430; continue; }
            r1 = r9 > r0;
            r7 = 0;
            if (!r1) { block = 430; continue; }
            r7 = r9;
          case 430:
            r4.bytes = r7;
            r1 = r6 == r2;
            r9 = void 0;
            if (r1) { block = 449; continue; }
            r9 = r6.originalWidth;
          case 449:
            r7 = 0;
            if (!(typeof r9 === "number")) { block = 494; continue; }
            r10 = globalThis;
            r11 = H.globalValue("Number");
            r10 = r11.isFinite;
            r10 = Reflect.apply(r10, r11, [r9]);
            r7 = 0;
            if (!r10) { block = 494; continue; }
            r1 = r9 > r0;
            r7 = 0;
            if (!r1) { block = 494; continue; }
            r7 = r9;
          case 494:
            r4.originalWidth = r7;
            r1 = r6 == r2;
            r9 = void 0;
            if (r1) { block = 513; continue; }
            r9 = r6.originalHeight;
          case 513:
            r7 = 0;
            if (!(typeof r9 === "number")) { block = 558; continue; }
            r10 = globalThis;
            r11 = H.globalValue("Number");
            r10 = r11.isFinite;
            r10 = Reflect.apply(r10, r11, [r9]);
            r7 = 0;
            if (!r10) { block = 558; continue; }
            r1 = r9 > r0;
            r7 = 0;
            if (!r1) { block = 558; continue; }
            r7 = r9;
          case 558:
            r4.originalHeight = r7;
            r1 = r6 == r2;
            r9 = void 0;
            if (r1) { block = 577; continue; }
            r9 = r6.originalBytes;
          case 577:
            r7 = 0;
            if (!(typeof r9 === "number")) { block = 622; continue; }
            r10 = globalThis;
            r11 = H.globalValue("Number");
            r10 = r11.isFinite;
            r10 = Reflect.apply(r10, r11, [r9]);
            r7 = 0;
            if (!r10) { block = 622; continue; }
            r1 = r9 > r0;
            r7 = 0;
            if (!r1) { block = 622; continue; }
            r7 = r9;
          case 622:
            r4.originalBytes = r7;
            r1 = r8 > r0;
            r7 = null;
            if (!r1) { block = 638; continue; }
            r7 = r8;
          case 638:
            r4.takenAt = r7;
            r1 = r6 == r2;
            r7 = void 0;
            if (r1) { block = 657; continue; }
            r7 = r6.compressed;
          case 657:
            r1 = true;
            r3 = r7 === r1;
            r4.compressed = r3;
            r2 = r6 == r2;
            r5 = void 0;
            if (r2) { block = 682; continue; }
            r5 = r6.keptOriginal;
          case 682:
            r1 = r5 === r1;
            r4.keptOriginal = r1;
            return r4;
        }
      }
    }, env);
  }

  // F17500 · preparePhoto
  function make17500(env) {
    return H.capture(function preparePhoto(arg1, arg2) {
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

  // F17501 · _preparePhoto
  function make17501(env) {
    return H.capture(function _preparePhoto() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27899(r4);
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

  // F17502 · placeholderAttachment
  function make17502(env) {
    return H.capture(function placeholderAttachment(arg1) {
      const value = {};
      H.spread(value, arg1);
      H.own(value, "preparing", true);
      return value;
    }, env);
  }

  // F17503 · photoAttachmentFields
  function make17503(env) {
    return H.capture(function photoAttachmentFields(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r7 = r5.width;
            if (r7) { block = 17; continue; }
            r7 = r5.originalWidth;
          case 17:
            r6 = r5.height;
            if (r6) { block = 31; continue; }
            r6 = r5.originalHeight;
          case 31:
            r2 = {uri: null};
            r3 = r5.uri;
            r2.uri = r3;
            r3 = r5.mediaType;
            if (r3) { block = 66; continue; }
            r3 = {mediaType: "image/jpeg"};
            block = 84; continue;
          case 66:
            r4 = {mediaType: null};
            r8 = r5.mediaType;
            r4.mediaType = r8;
            r3 = r4;
          case 84:
            r10 = r2;
            r9 = r3;
            r3 = H.spread(r10, r9);
            r0 = 0;
            if (!(r7 > r0)) { block = 104; continue; }
            if (r6 > r0) { block = 108; continue; }
          case 104:
            r3 = {};
            block = 125; continue;
          case 108:
            r4 = {width: null, height: null};
            r4.width = r7;
            r4.height = r6;
            r3 = r4;
          case 125:
            r10 = r2;
            r9 = r3;
            r3 = H.spread(r10, r9);
            r3 = r5.originalWidth;
            if (r3 > r0) { block = 149; continue; }
            r3 = {};
            block = 168; continue;
          case 149:
            r4 = {originalWidth: null};
            r6 = r5.originalWidth;
            r4.originalWidth = r6;
            r3 = r4;
          case 168:
            r10 = r2;
            r9 = r3;
            r3 = H.spread(r10, r9);
            r3 = r5.originalHeight;
            if (r3 > r0) { block = 192; continue; }
            r3 = {};
            block = 211; continue;
          case 192:
            r4 = {originalHeight: null};
            r6 = r5.originalHeight;
            r4.originalHeight = r6;
            r3 = r4;
          case 211:
            r10 = r2;
            r9 = r3;
            r3 = H.spread(r10, r9);
            r3 = r5.takenAt;
            r1 = null;
            if (!(r3 === r1)) { block = 237; continue; }
            r4 = {};
            block = 256; continue;
          case 237:
            r3 = {takenAt: null};
            r5 = r5.takenAt;
            r3.takenAt = r5;
            r4 = r3;
          case 256:
            r3 = arg2;
            r10 = r2;
            r9 = r4;
            r4 = H.spread(r10, r9);
            H.own(r2, "raw", r3);
            return r2;
        }
      }
    }, env);
  }

  // F17504 · photoExceedsLimits
  function make17504(env) {
    return H.capture(function photoExceedsLimits(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r4 = arg1;
      r3 = r4.originalWidth;
      if (!(r3)) {
        r3 = r4.width;
      }
      r2 = r4.originalHeight;
      if (!(r2)) {
        r2 = r4.height;
      }
      r1 = arg2;
      r5 = r4.bytes;
      r4 = r1.maxImageBytes;
      if (!(r5 > r4)) {
        r4 = r1.maxImageDimension;
        if (!(r3 > r4)) {
          r4 = r1.maxImageDimension;
          if (!(r2 > r4)) {
            r2 = r3 * r2;
            r1 = r1.maxImagePixels;
            r0 = r2 > r1;
            return r0;
          }
        }
        r0 = true;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F17505 · settledAttachment
  function make17505(env) {
    return H.capture(function settledAttachment(arg1, arg2) {
      const value = {};
      H.spread(value, arg1);
      H.spread(value, arg2);
      H.own(value, "preparing", void 0);
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[5];
      const value5 = value2(value4);
      const get_carryMediaTrace = value5.carryMediaTrace;
      get_carryMediaTrace(arg1, value);
      return value;
    }, env);
  }

  // F17506 · replaceAttachment
  function make17506(env) {
    return H.capture(function replaceAttachment(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(env);
      r1 = arg1;
      r4 = arg2;
      r2[0] = r4;
      r3 = arg3;
      r2[1] = r3;
      r3 = r1.indexOf;
      r3 = Reflect.apply(r3, r1, [r4]);
      r0 = 0;
      if (!(r3 >= r0)) {
        r5 = r1.findIndex;
        r4 = make27900(r2);
        r3 = Reflect.apply(r5, r1, [r4]);
      }
      r2[2] = r3;
      if (!(r3 < r0)) {
        r3 = r1.map;
        r2 = make27901(r2);
        r2 = Reflect.apply(r3, r1, [r2]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F17507 · dropPlaceholders
  function make17507(env) {
    return H.capture(function dropPlaceholders(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg1;
      r7 = arg2;
      r3 = r7.length;
      r0 = 0;
      if (!(r3 === r0)) {
        r3 = H.scope(env);
        r4 = globalThis;
        r5 = H.globalValue("Set");
        r6 = void 0;
        r9 = r6;
        r8 = r7;
        r5 = Reflect.construct(r5, [r8]);
        r5 = H.isObject(r5) ? r5 : r6;
        r3[0] = r5;
        r6 = H.globalValue("Set");
        r5 = r7.map;
        r1 = void 0;
        r4 = make27902(r1);
        r8 = Reflect.apply(r5, r7, [r4]);
        r5 = void 0;
        r9 = r5;
        r4 = Reflect.construct(r6, [r8]);
        r4 = H.isObject(r4) ? r4 : r5;
        r3[1] = r4;
        r4 = r2.filter;
        r3 = make27903(r3);
        r3 = Reflect.apply(r4, r2, [r3]);
        r5 = r3.length;
        r4 = r2.length;
        if (!(!(r5 === r4))) {
          r3 = r2;
        }
        return r3;
      }
      return r2;
    }, env);
  }

  // F17508 · preparePhotosInPlace
  function make17508(env) {
    return H.capture(function preparePhotosInPlace(arg1, arg2) {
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

  // F17509 · _preparePhotosInPlace
  function make17509(env) {
    return H.capture(function _preparePhotosInPlace() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27904(r4);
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

  // F17510 · preparingCount
  function make17510(env) {
    return H.capture(function preparingCount(arg1) {
      const get_reduce = arg1.reduce;
      const value = make27905(void 0);
      return Reflect.apply(get_reduce, arg1, [value, 0]);
    }, env);
  }

  // F17511 · pickPhotosIntoDraft
  function make17511(env) {
    return H.capture(function pickPhotosIntoDraft(arg1) {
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

  // F17512 · _pickPhotosIntoDraft
  function make17512(env) {
    return H.capture(function _pickPhotosIntoDraft() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27906(r4);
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

  // F27899
  function make27899(env) {
    return H.capture(function fn27899(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[11] = 0;
      scope[12] = 0;
      scope[10] = 0;
      const value2 = H.generator(make34531(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27900
  function make27900(env) {
    return H.capture(function fn27900(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r5 = r3.uri;
      r2 = env;
      r2 = r2[0];
      r4 = r2.uri;
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.name;
        r2 = r2.name;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F27901
  function make27901(env) {
    return H.capture(function fn27901(arg1, arg2) {
      var r0, r1, r2, r3;
      r1 = env;
      r0 = arg1;
      r3 = r1[2];
      r2 = arg2;
      if (!(!(r2 === r3))) {
        r0 = r1[1];
      }
      return r0;
    }, env);
  }

  // F27902
  function make27902(env) {
    return H.capture(function fn27902(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r5 = r1.uri;
      r0 = null;
      if (!(!(r5 == r0))) {
        r5 = "";
      }
      r4 = r1.name;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = "\u0000";
      r1 = "";
      r1 = Reflect.apply(r3, r1, [r5, r2, r4]);
      return r1;
    }, env);
  }

  // F27903
  function make27903(env) {
    return H.capture(function fn27903(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r2 = arg1;
      r5 = r3[0];
      r4 = r5.has;
      r4 = Reflect.apply(r4, r5, [r2]);
      r0 = !r4;
      if (!(r4)) {
        r4 = r3[1];
        r3 = r4.has;
        r8 = r2.uri;
        r1 = null;
        if (!(!(r8 == r1))) {
          r8 = "";
        }
        r7 = r2.name;
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r6 = r2.concat;
        r5 = "\u0000";
        r2 = "";
        r2 = Reflect.apply(r6, r2, [r8, r5, r7]);
        r2 = Reflect.apply(r3, r4, [r2]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F27904
  function make27904(env) {
    return H.capture(function fn27904(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[12] = 0;
      scope[13] = 0;
      scope[11] = 0;
      const value2 = H.generator(make34532(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27905
  function make27905(env) {
    return H.capture(function fn27905(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r2 = arg2;
      r4 = r2.preparing;
      r1 = true;
      r2 = r3;
      if (!(!(r4 === r1))) {
        r0 = 1;
        r2 = r3 + r0;
      }
      return r2;
    }, env);
  }

  // F27906
  function make27906(env) {
    return H.capture(function fn27906(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[7] = 0;
      scope[6] = 0;
      return H.generator(make34533(scope));
    }, env);
  }

  // F34531 · ?anon_0_
  function make34531(env) {
    return H.capture(function fn34531(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[12];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1688; continue; }
              r0 = arg2;
              r3 = arg1;
              r21 = r2;
              r7 = 3;
              r20 = 4;
              r19 = 6;
              r5 = 1;
              r18 = 0;
              r17 = void 0;
              r16 = env.p;
              r15 = "center";
              r14 = 5;
              r13 = globalThis;
              r12 = "image=";
              r11 = "media:dest-path";
              r10 = null;
              r9 = 7;
              r8 = "photo-prep-timeout";
              if (r21 === r7) { block = 1654; continue; }
            case 87:
              handler = 1580;
              r2 = r4;
              r1[12] = r4;
              r21 = r1[11];
              if (r18 === r21) { block = 1440; continue; }
              if (r5 === r21) { block = 1222; continue; }
              if (r4 === r21) { block = 1107; continue; }
              if (r7 === r21) { block = 1067; continue; }
              if (r20 === r21) { block = 946; continue; }
              if (r14 === r21) { block = 400; continue; }
              if (r19 === r21) { block = 354; continue; }
              if (r3 === r5) { block = 345; continue; }
              if (r3 === r4) { block = 295; continue; }
              r21 = r1[7];
              r21[9] = r0;
              r23 = r21[9];
              r22 = r21[6];
              if (r23 === r22) { block = 253; continue; }
              r22 = r1[8];
              r24 = r22[9];
              r23 = r21[9];
              r22 = r21[4];
              r23 = Reflect.apply(r24, r17, [r23, r22]);
              r1[10] = r18;
              r22 = r1[7];
              r24 = r22[7];
              if (r24 === r10) { block = 234; continue; }
              r24 = H.globalValue("clearTimeout");
              r22 = r22[7];
              r22 = Reflect.apply(r24, r17, [r22]);
            case 234:
              handler = 1580;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 253:
              handler = 1580;
              r1[10] = r18;
              r22 = r21[7];
              if (r22 === r10) { block = 280; continue; }
              r22 = H.globalValue("clearTimeout");
              r21 = r21[7];
              r21 = Reflect.apply(r22, r17, [r21]);
            case 280:
              handler = 1580;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              return r21;
            case 295:
              handler = 1580;
              r1[10] = r18;
              r21 = r1[7];
              r22 = r21[7];
              if (r22 === r10) { block = 326; continue; }
              r22 = H.globalValue("clearTimeout");
              r21 = r21[7];
              r21 = Reflect.apply(r22, r17, [r21]);
            case 326:
              handler = 1580;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 345:
              handler = 1580;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 354:
              handler = 1580;
              r1[10] = r18;
              r21 = r1[7];
              r22 = r21[7];
              if (r22 === r10) { block = 385; continue; }
              r22 = H.globalValue("clearTimeout");
              r21 = r21[7];
              r21 = Reflect.apply(r22, r17, [r21]);
            case 385:
              handler = 1580;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              return r21;
            case 400:
              handler = 1580;
              if (r3 === r5) { block = 937; continue; }
              if (r3 === r4) { block = 812; continue; }
              r21 = r1[7];
              r21[4] = r0;
              r1[10] = r18;
              r22 = r1[8];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r17, [r22]);
              r24 = r22.endActionPhase;
              r23 = r21[5];
              r22 = r21[1];
              r22 = r22.traceId;
              r21 = r21[1];
              r21 = r21.traceIndex;
              r1[6] = r21;
              if (!(r21 == r10)) { block = 489; continue; }
              r1[6] = r18;
            case 489:
              handler = 1580;
              r25 = r1[6];
              r21 = H.globalValue("HermesInternal");
              r21 = r21.concat;
              r32 = Reflect.apply(r21, r12, [r25]);
              r36 = void 0;
              r35 = r11;
              r34 = r23;
              r33 = r22;
              r21 = Reflect.apply(r24, r36, [r35, r34, r33, r32]);
              r22 = r1[7];
              r21 = H.globalValue("Symbol");
              r21 = Reflect.apply(r21, r17, [r8]);
              r22[6] = r21;
              r22[7] = r10;
              r24 = H.globalValue("Promise");
              r23 = void 0;
              r35 = make37663(r22);
              r36 = r23;
              r21 = Reflect.construct(r24, [r35]);
              r21 = H.isObject(r21) ? r21 : r23;
              r22[8] = r21;
              r24 = r1[7];
              r1[10] = r20;
              r23 = H.globalValue("Promise");
              r22 = r23.race;
              r28 = r24[3];
              r27 = r28.prepare;
              r26 = r24[0];
              r25 = r24[4];
              r21 = {maxSide: null, quality: null, raw: null};
              r29 = r24[1];
              r29 = r29.maxSide;
              r21.maxSide = r29;
              r29 = r24[1];
              r29 = r29.quality;
              r21.quality = r29;
              r29 = r24[1];
              r29 = r29.raw;
              r21.raw = r29;
              r24 = r24[1];
              r24 = r24.traceId;
              if (r24) { block = 684; continue; }
              r29 = {};
              block = 743; continue;
            case 684:
              handler = 1580;
              r30 = r1[7];
              r24 = {traceId: null, traceIndex: null, traceRun: null};
              r31 = r30[1];
              r31 = r31.traceId;
              r24.traceId = r31;
              r31 = r30[1];
              r31 = r31.traceIndex;
              r24.traceIndex = r31;
              r30 = r30[1];
              r30 = r30.traceRun;
              r24.traceRun = r30;
              r29 = r24;
            case 743:
              handler = 1580;
              r24 = r1[7];
              r35 = r21;
              r34 = r29;
              r29 = H.spread(r35, r34);
              r25 = Reflect.apply(r27, r28, [r26, r25, r21]);
              r21 = [];
              r21[0] = r25;
              r24 = r24[8];
              r21[1] = r24;
              r22 = Reflect.apply(r22, r23, [r21]);
              r1[11] = r9;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 812:
              handler = 1580;
              r1[10] = r18;
              r21 = r1[7];
              r22 = r1[8];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r17, [r22]);
              r24 = r22.endActionPhase;
              r23 = r21[5];
              r22 = r21[1];
              r22 = r22.traceId;
              r21 = r21[1];
              r21 = r21.traceIndex;
              r1[4] = r21;
              if (!(r21 == r10)) { block = 883; continue; }
              r1[4] = r18;
            case 883:
              handler = 1580;
              r25 = r1[4];
              r21 = H.globalValue("HermesInternal");
              r21 = r21.concat;
              r32 = Reflect.apply(r21, r12, [r25]);
              r36 = void 0;
              r35 = r11;
              r34 = r23;
              r33 = r22;
              r21 = Reflect.apply(r24, r36, [r35, r34, r33, r32]);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 937:
              handler = 1580;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 946:
              handler = 1580;
              r1[10] = r18;
              r21 = r1[7];
              r22 = r1[8];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r17, [r22]);
              r24 = r22.endActionPhase;
              r23 = r21[5];
              r22 = r21[1];
              r22 = r22.traceId;
              r21 = r21[1];
              r21 = r21.traceIndex;
              r1[5] = r21;
              if (!(r21 == r10)) { block = 1017; continue; }
              r1[5] = r18;
            case 1017:
              handler = 1580;
              r25 = r1[5];
              r21 = H.globalValue("HermesInternal");
              r21 = r21.concat;
              r32 = Reflect.apply(r21, r12, [r25]);
              r36 = void 0;
              r35 = r11;
              r34 = r23;
              r33 = r22;
              r21 = Reflect.apply(r24, r36, [r35, r34, r33, r32]);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              return r21;
            case 1067:
              handler = 1580;
              r22 = r1[7];
              r21 = r1[9];
              r6 = r21;
              r1[10] = r18;
              r23 = r22[7];
              if (r23 === r10) { block = 1105; continue; }
              r23 = H.globalValue("clearTimeout");
              r22 = r22[7];
              r22 = Reflect.apply(r23, r17, [r22]);
            case 1105:
              handler = 1580;
              throw r21;
            case 1107:
              handler = 1580;
              r22 = r1[7];
              r23 = r1[8];
              r21 = r1[9];
              r6 = r21;
              r1[10] = r18;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[3];
              r23 = Reflect.apply(r24, r17, [r23]);
              r25 = r23.endActionPhase;
              r24 = r22[5];
              r23 = r22[1];
              r23 = r23.traceId;
              r22 = r22[1];
              r22 = r22.traceIndex;
              r1[3] = r22;
              if (!(r22 == r10)) { block = 1185; continue; }
              r1[3] = r18;
            case 1185:
              handler = 1580;
              r26 = r1[3];
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r32 = Reflect.apply(r22, r12, [r26]);
              r36 = void 0;
              r35 = r11;
              r34 = r24;
              r33 = r23;
              r22 = Reflect.apply(r25, r36, [r35, r34, r33, r32]);
              throw r21;
            case 1222:
              handler = 1580;
              if (r3 === r5) { block = 1431; continue; }
              if (r3 === r4) { block = 1412; continue; }
              r21 = r1[7];
              r22 = r1[8];
              r22 = r22[7];
              r22 = Reflect.apply(r22, r17, []);
              r21[3] = r22;
              r21 = r21[3];
              if (!r21) { block = 1397; continue; }
              r21 = r1[7];
              r21 = r21[3];
              r21 = r21.prepare;
              if (!(typeof r21 === "function")) { block = 1397; continue; }
              r22 = r1[7];
              r21 = r22[0];
              if (!r21) { block = 1397; continue; }
              r21 = r1[8];
              r23 = r21[0];
              r21 = r21[1];
              r21 = r21[3];
              r21 = Reflect.apply(r23, r17, [r21]);
              r21 = r21.beginActionWork;
              r21 = Reflect.apply(r21, r17, [r15]);
              r22[5] = r21;
              r21 = r1[8];
              r1[10] = r7;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[4];
              r21 = Reflect.apply(r22, r17, [r21]);
              r21 = r21.pickedImageDestPath;
              r22 = Reflect.apply(r21, r17, []);
              r1[11] = r14;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1397:
              handler = 1580;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              return r21;
            case 1412:
              handler = 1580;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1431:
              handler = 1580;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1440:
              handler = 1580;
              if (r3 === r5) { block = 1571; continue; }
              if (r3 === r4) { block = 1552; continue; }
              r1[8] = r16;
              r21 = H.scope(null);
              r1[7] = r21;
              r21[2] = r17;
              r22 = r1[0];
              r21[0] = r22;
              r22 = r1[1];
              r21[1] = r22;
              r22 = r1[2];
              if (!(r22 === r17)) { block = 1497; continue; }
              r22 = r16[10];
            case 1497:
              handler = 1580;
              r21[2] = r22;
              r21[3] = r17;
              r21[4] = r17;
              r21[5] = r17;
              r21[6] = r17;
              r21[7] = r17;
              r21[8] = r17;
              r21[9] = r17;
              r1[11] = r5;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r21 = {value: void 0, done: false};
              return r21;
            case 1552:
              handler = 1580;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1571:
              handler = 1580;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1580:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[9] = r21;
              r21 = r1[10];
              if (r18 === r21) { block = 1645; continue; }
              if (r5 === r21) { block = 1636; continue; }
              if (r4 === r21) { block = 1627; continue; }
              if (r7 === r21) { block = 1618; continue; }
              r1[11] = r19;
              block = 87; continue;
            case 1618:
              handler = -1;
              r1[11] = r20;
              block = 87; continue;
            case 1627:
              handler = -1;
              r1[11] = r7;
              block = 87; continue;
            case 1636:
              handler = -1;
              r1[11] = r4;
              block = 87; continue;
            case 1645:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 1654:
              handler = -1;
              if (r3 === r5) { block = 1686; continue; }
              if (r3 === r4) { block = 1674; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1674:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1686:
              handler = -1;
              throw r0;
            case 1688:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
              r35 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r35);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34532 · ?anon_0_
  function make34532(env) {
    return H.capture(function fn34532(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[13];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2442; continue; }
              r0 = arg2;
              r3 = arg1;
              r30 = r2;
              r7 = 3;
              r29 = 5;
              r28 = 6;
              r5 = 1;
              r27 = 0;
              r26 = void 0;
              r25 = env.p;
              r24 = "center";
              r23 = "prepare-start";
              r22 = null;
              r21 = 4;
              r20 = "draft-replace";
              r19 = 7;
              r18 = "prepare-result";
              r17 = globalThis;
              r16 = " bytes=";
              r15 = " height=";
              r14 = "width=";
              r13 = "prepare-await";
              r12 = "fallback";
              r11 = false;
              r10 = "compress-fallback";
              r9 = "copy-fallback";
              r8 = "image";
              if (r30 === r7) { block = 2408; continue; }
            case 133:
              handler = 2347;
              r2 = r4;
              r1[13] = r4;
              r30 = r1[12];
              if (r27 === r30) { block = 2182; continue; }
              if (r5 === r30) { block = 1621; continue; }
              if (r4 === r30) { block = 1601; continue; }
              if (r7 === r30) { block = 943; continue; }
              if (r21 === r30) { block = 792; continue; }
              if (r29 === r30) { block = 692; continue; }
              if (r28 === r30) { block = 427; continue; }
              if (r3 === r5) { block = 418; continue; }
              if (r3 === r4) { block = 297; continue; }
              r36 = r1[8];
              r30 = r1[9];
              r36[15] = r0;
              r32 = r36[5];
              r31 = r32.copiedFallback;
              r31 = r31 + r5;
              r32.copiedFallback = r31;
              r33 = r36[1];
              r32 = r33.onReplace;
              r31 = r36[6];
              r35 = r30[16];
              r34 = r36[6];
              r30 = {uri: null, raw: false};
              r36 = r36[15];
              r30.uri = r36;
              r30 = Reflect.apply(r35, r26, [r34, r30]);
              r30 = Reflect.apply(r32, r33, [r31, r30]);
              r1[11] = r4;
              block = 592; continue;
            case 297:
              handler = 2347;
              r1[11] = r5;
              r30 = r1[8];
              r31 = r1[9];
              r33 = r31[0];
              r32 = r31[1];
              r32 = r32[5];
              r32 = Reflect.apply(r33, r26, [r32]);
              r34 = r32.mediaTracePhase;
              r33 = r30[8];
              r32 = r30[14];
              r32 = Reflect.apply(r34, r26, [r33, r9, r32]);
              r32 = r31[0];
              r31 = r31[1];
              r31 = r31[5];
              r31 = Reflect.apply(r32, r26, [r31]);
              r31 = r31.mediaTraceMark;
              r42 = r30[8];
              r43 = void 0;
              r41 = r20;
              r40 = 0;
              r39 = r9;
              r30 = Reflect.apply(r31, r43, [r42, r41, r40, r39]);
              r1[11] = r27;
              r30 = r1[5];
              H.close(r30, false);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 418:
              handler = 2347;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 427:
              handler = 2347;
              r30 = r1[8];
              r31 = r1[9];
              r32 = r1[10];
              r6 = r32;
              r1[11] = r4;
              r30[16] = r32;
              r32 = r31[0];
              r31 = r31[1];
              r31 = r31[6];
              r31 = Reflect.apply(r32, r26, [r31]);
              r33 = r31.reportTransferFailure;
              r32 = r30[16];
              r30 = r30[6];
              r35 = r30.name;
              if (r35) { block = 492; continue; }
              r35 = r8;
            case 492:
              handler = 2347;
              r31 = {operation: "upload", name: null, stage: "prepare", sourcePath: null};
              r30 = r1[8];
              r34 = r1[9];
              r31.name = r35;
              r35 = r30[7];
              r31.sourcePath = r35;
              r31 = Reflect.apply(r33, r26, [r32, r31]);
              r32 = r30[5];
              r31 = r32.failed;
              r31 = r31 + r5;
              r32.failed = r31;
              r33 = r30[1];
              r32 = r33.onReplace;
              r31 = r30[6];
              r35 = r34[16];
              r34 = r30[6];
              r30 = {failed: true};
              r30 = Reflect.apply(r35, r26, [r34, r30]);
              r30 = Reflect.apply(r32, r33, [r31, r30]);
            case 592:
              handler = 2347;
              r1[11] = r5;
              r30 = r1[8];
              r31 = r1[9];
              r33 = r31[0];
              r32 = r31[1];
              r32 = r32[5];
              r32 = Reflect.apply(r33, r26, [r32]);
              r34 = r32.mediaTracePhase;
              r33 = r30[8];
              r32 = r30[14];
              r32 = Reflect.apply(r34, r26, [r33, r9, r32]);
              r32 = r31[0];
              r31 = r31[1];
              r31 = r31[5];
              r31 = Reflect.apply(r32, r26, [r31]);
              r31 = r31.mediaTraceMark;
              r42 = r30[8];
              r43 = void 0;
              r41 = r20;
              r40 = 0;
              r39 = r9;
              r30 = Reflect.apply(r31, r43, [r42, r41, r40, r39]);
              r1[11] = r27;
              block = 1778; continue;
            case 692:
              handler = 2347;
              r31 = r1[8];
              r32 = r1[9];
              r30 = r1[10];
              r6 = r30;
              r1[11] = r5;
              r34 = r32[0];
              r33 = r32[1];
              r33 = r33[5];
              r33 = Reflect.apply(r34, r26, [r33]);
              r35 = r33.mediaTracePhase;
              r34 = r31[8];
              r33 = r31[14];
              r33 = Reflect.apply(r35, r26, [r34, r9, r33]);
              r33 = r32[0];
              r32 = r32[1];
              r32 = r32[5];
              r32 = Reflect.apply(r33, r26, [r32]);
              r32 = r32.mediaTraceMark;
              r42 = r31[8];
              r43 = void 0;
              r41 = r20;
              r40 = 0;
              r39 = r9;
              r31 = Reflect.apply(r32, r43, [r42, r41, r40, r39]);
              throw r30;
            case 792:
              handler = 2347;
              if (r3 === r5) { block = 934; continue; }
              if (r3 === r4) { block = 904; continue; }
              r30 = r1[8];
              r31 = r1[9];
              r30[13] = r0;
              r32 = r31[0];
              r31 = r31[1];
              r31 = r31[5];
              r31 = Reflect.apply(r32, r26, [r31]);
              r33 = r31.mediaTracePhase;
              r32 = r30[8];
              r31 = r30[12];
              r31 = Reflect.apply(r33, r26, [r32, r10, r31]);
              r30 = r30[13];
              if (!r30) { block = 1196; continue; }
              r30 = r1[8];
              r31 = r30[13];
              r30[10] = r31;
              r30[11] = r11;
              r31 = r30[5];
              r30 = r31.compressedFallback;
              r30 = r30 + r5;
              r31.compressedFallback = r30;
              block = 1196; continue;
            case 904:
              handler = 2347;
              r1[11] = r27;
              r30 = r1[5];
              H.close(r30, false);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 934:
              handler = 2347;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 943:
              handler = 2347;
              if (r3 === r5) { block = 1592; continue; }
              if (r3 === r4) { block = 1562; continue; }
              r30 = r1[8];
              r31 = r1[9];
              r30[10] = r0;
              r33 = r31[0];
              r32 = r31[1];
              r32 = r32[5];
              r32 = Reflect.apply(r33, r26, [r32]);
              r34 = r32.mediaTracePhase;
              r33 = r30[8];
              r32 = r30[9];
              r32 = Reflect.apply(r34, r26, [r33, r13, r32]);
              r32 = r31[0];
              r31 = r31[1];
              r31 = r31[5];
              r31 = Reflect.apply(r32, r26, [r31]);
              r33 = r31.mediaTraceMark;
              r32 = r30[8];
              r30 = r30[10];
              r31 = r12;
              if (!r30) { block = 1099; continue; }
              r30 = r1[8];
              r34 = r30[10];
              r42 = r34.width;
              r34 = r30[10];
              r40 = r34.height;
              r30 = r30[10];
              r38 = r30.bytes;
              r30 = H.globalValue("HermesInternal");
              r30 = r30.concat;
              r43 = r14;
              r41 = r15;
              r39 = r16;
              r31 = Reflect.apply(r30, r43, [r42, r41, r40, r39, r38]);
            case 1099:
              handler = 2347;
              r30 = r1[8];
              r43 = void 0;
              r42 = r32;
              r41 = r18;
              r40 = 0;
              r39 = r31;
              r31 = Reflect.apply(r33, r43, [r42, r41, r40, r39]);
              r31 = r30[1];
              r31 = r31.raw;
              r30[11] = r31;
              r30 = r30[10];
              if (!r30) { block = 1196; continue; }
              r30 = r1[8];
              r30 = r30[1];
              r30 = r30.raw;
              if (!r30) { block = 1196; continue; }
              r30 = r1[8];
              r31 = r1[9];
              r32 = r31[15];
              r31 = r30[10];
              r30 = r30[1];
              r30 = r30.limits;
              r30 = Reflect.apply(r32, r26, [r31, r30]);
              if (r30) { block = 1377; continue; }
            case 1196:
              handler = 2347;
              r30 = r1[8];
              r33 = r30[10];
              r36 = r1[9];
              r32 = r36[0];
              r31 = r36[1];
              if (r33) { block = 1291; continue; }
              r33 = r31[3];
              r33 = Reflect.apply(r32, r26, [r33]);
              r33 = r33.beginActionWork;
              r33 = Reflect.apply(r33, r26, [r24]);
              r30[14] = r33;
              r33 = r1[8];
              r1[11] = r7;
              r34 = r33[4];
              r33 = r33[7];
              r34 = Reflect.apply(r34, r26, [r33]);
              r1[12] = r19;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r34;
              return r33;
            case 1291:
              handler = 2347;
              r31 = r31[5];
              r31 = Reflect.apply(r32, r26, [r31]);
              r32 = r31.mediaTraceMark;
              r31 = r30[8];
              r31 = Reflect.apply(r32, r26, [r31, r20]);
              r33 = r30[1];
              r32 = r33.onReplace;
              r31 = r30[6];
              r35 = r36[16];
              r34 = r30[6];
              r37 = r36[14];
              r36 = r30[10];
              r30 = r30[11];
              r30 = Reflect.apply(r37, r26, [r36, r30]);
              r30 = Reflect.apply(r35, r26, [r34, r30]);
              r30 = Reflect.apply(r32, r33, [r31, r30]);
              r1[11] = r27;
              block = 1778; continue;
            case 1377:
              handler = 2347;
              r33 = r1[8];
              r34 = r1[9];
              r31 = r34[0];
              r30 = r34[1];
              r30 = r30[3];
              r30 = Reflect.apply(r31, r26, [r30]);
              r30 = r30.beginActionWork;
              r30 = Reflect.apply(r30, r26, [r24]);
              r33[12] = r30;
              r32 = r33[3];
              r31 = r33[7];
              r30 = {maxSide: null, quality: null, raw: false};
              r35 = r34[4];
              r30.maxSide = r35;
              r34 = r34[5];
              r30.quality = r34;
              r33 = r33[8];
              if (r33) { block = 1462; continue; }
              r33 = {};
              block = 1519; continue;
            case 1462:
              handler = 2347;
              r35 = r1[8];
              r34 = {traceId: null, traceIndex: null, traceRun: null};
              r36 = r35[8];
              r36 = r36.id;
              r34.traceId = r36;
              r36 = r35[8];
              r36 = r36.index;
              r34.traceIndex = r36;
              r35 = r35[8];
              r35 = r35.recording;
              r34.traceRun = r35;
              r33 = r34;
            case 1519:
              handler = 2347;
              r42 = r30;
              r41 = r33;
              r33 = H.spread(r42, r41);
              r31 = Reflect.apply(r32, r26, [r31, r30]);
              r1[12] = r21;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 1562:
              handler = 2347;
              r1[11] = r27;
              r30 = r1[5];
              H.close(r30, false);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 1592:
              handler = 2347;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1601:
              handler = 2347;
              r30 = r1[10];
              r6 = r30;
              r1[11] = r27;
              r31 = r1[5];
              H.close(r31, true);
              throw r30;
            case 1621:
              handler = 2347;
              if (r3 === r5) { block = 2173; continue; }
              if (r3 === r4) { block = 2154; continue; }
              r30 = r1[8];
              r30 = r30[2];
              r30 = r30.prepare;
              r1[3] = r30;
              if (!(r30 == r22)) { block = 1669; continue; }
              r30 = r1[9];
              r30 = r30[11];
              r1[3] = r30;
            case 1669:
              handler = 2347;
              r30 = r1[8];
              r31 = r1[3];
              r30[3] = r31;
              r30 = r30[2];
              r30 = r30.copy;
              r1[4] = r30;
              if (!(r30 == r22)) { block = 1730; continue; }
              r30 = r1[9];
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[4];
              r30 = Reflect.apply(r31, r26, [r30]);
              r30 = r30.cachePickedImage;
              r1[4] = r30;
            case 1730:
              handler = 2347;
              r30 = r1[8];
              r31 = r1[4];
              r30[4] = r31;
              r31 = {compressedFallback: 0, copiedFallback: 0, failed: 0};
              r30[5] = r31;
              r30 = r30[0];
              r1[6] = r30;
              r31 = r30;
              r30 = H.begin(r31);
              r1[6] = r31;
              r1[5] = r30;
            case 1778:
              handler = 2347;
              r31 = r1[6];
              r30 = r1[5];
              step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
              r1[5] = r30;
              if (r30 === r26) { block = 2127; continue; }
              r30 = r1[8];
              r1[11] = r5;
              r30[6] = r31;
              r30 = r30[6];
              r30 = r30.uri;
              r1[7] = r30;
              if (!(r30 == r22)) { block = 1838; continue; }
              r30 = "";
              r1[7] = r30;
            case 1838:
              handler = 2347;
              r33 = r1[8];
              r30 = r1[7];
              r33[7] = r30;
              r30 = r33[7];
              if (r30) { block = 1863; continue; }
              r1[11] = r27;
              block = 1778; continue;
            case 1863:
              handler = 2347;
              r34 = r1[9];
              r31 = r34[0];
              r30 = r34[1];
              r30 = r30[5];
              r30 = Reflect.apply(r31, r26, [r30]);
              r31 = r30.mediaTraceOf;
              r30 = r33[6];
              r30 = Reflect.apply(r31, r26, [r30]);
              r33[8] = r30;
              r31 = r34[0];
              r30 = r34[1];
              r30 = r30[3];
              r30 = Reflect.apply(r31, r26, [r30]);
              r30 = r30.beginActionWork;
              r30 = Reflect.apply(r30, r26, [r24]);
              r33[9] = r30;
              r31 = r34[0];
              r30 = r34[1];
              r30 = r30[5];
              r30 = Reflect.apply(r31, r26, [r30]);
              r31 = r30.mediaTraceMark;
              r30 = r33[8];
              r30 = Reflect.apply(r31, r26, [r30, r23]);
              r32 = r33[3];
              r31 = r33[7];
              r30 = {maxSide: null, quality: null, raw: null};
              r35 = r34[4];
              r30.maxSide = r35;
              r34 = r34[5];
              r30.quality = r34;
              r34 = r33[1];
              r34 = r34.raw;
              r30.raw = r34;
              r33 = r33[8];
              if (r33) { block = 2027; continue; }
              r33 = {};
              block = 2084; continue;
            case 2027:
              handler = 2347;
              r35 = r1[8];
              r34 = {traceId: null, traceIndex: null, traceRun: null};
              r36 = r35[8];
              r36 = r36.id;
              r34.traceId = r36;
              r36 = r35[8];
              r36 = r36.index;
              r34.traceIndex = r36;
              r35 = r35[8];
              r35 = r35.recording;
              r34.traceRun = r35;
              r33 = r34;
            case 2084:
              handler = 2347;
              r42 = r30;
              r41 = r33;
              r33 = H.spread(r42, r41);
              r31 = Reflect.apply(r32, r26, [r31, r30]);
              r1[12] = r7;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 2127:
              handler = 2347;
              r30 = r1[8];
              r31 = r30[5];
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r31;
              return r30;
            case 2154:
              handler = 2347;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 2173:
              handler = 2347;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 2182:
              handler = 2347;
              if (r3 === r5) { block = 2338; continue; }
              if (r3 === r4) { block = 2319; continue; }
              r1[9] = r25;
              r30 = H.scope(null);
              r1[8] = r30;
              r30[2] = r26;
              r31 = r1[0];
              r30[0] = r31;
              r31 = r1[1];
              r30[1] = r31;
              r31 = r1[2];
              if (!(r31 === r26)) { block = 2240; continue; }
              r31 = {};
            case 2240:
              handler = 2347;
              r30[2] = r31;
              r30[3] = r26;
              r30[4] = r26;
              r30[5] = r26;
              r30[6] = r26;
              r30[7] = r26;
              r30[8] = r26;
              r30[9] = r26;
              r30[10] = r26;
              r30[11] = r26;
              r30[12] = r26;
              r30[13] = r26;
              r30[14] = r26;
              r30[15] = r26;
              r1[12] = r5;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r30 = {value: void 0, done: false};
              return r30;
            case 2319:
              handler = 2347;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 2338:
              handler = 2347;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 2347:
              handler = -1;
              r30 = caught;
              r6 = r30;
              r1[10] = r30;
              r30 = r1[11];
              if (r27 === r30) { block = 2399; continue; }
              if (r5 === r30) { block = 2390; continue; }
              if (r4 === r30) { block = 2381; continue; }
              r1[12] = r28;
              block = 133; continue;
            case 2381:
              handler = -1;
              r1[12] = r29;
              block = 133; continue;
            case 2390:
              handler = -1;
              r1[12] = r4;
              block = 133; continue;
            case 2399:
              handler = -1;
              r2 = r7;
              r1[13] = r7;
              throw r6;
            case 2408:
              handler = -1;
              if (r3 === r5) { block = 2440; continue; }
              if (r3 === r4) { block = 2428; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2428:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2440:
              handler = -1;
              throw r0;
            case 2442:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[13] = r0;
              r42 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r42);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34533 · ?anon_0_
  function make34533(env) {
    return H.capture(function fn34533(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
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
              if (r0 === r4) { block = 906; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = 4;
              r8 = env.p;
              if (r12 === r7) { block = 872; continue; }
            case 52:
              handler = 824;
              r2 = r4;
              r1[7] = r4;
              r12 = r1[4];
              if (r11 === r12) { block = 324; continue; }
              if (r5 === r12) { block = 192; continue; }
              if (r4 === r12) { block = 172; continue; }
              if (r7 === r12) { block = 128; continue; }
              if (r3 === r5) { block = 119; continue; }
              r13 = r0;
              if (!(r3 === r4)) { block = 631; continue; }
              r1[6] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 119:
              handler = 824;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 128:
              handler = 824;
              r12 = r1[3];
              r14 = r1[5];
              r6 = r14;
              r1[6] = r11;
              r12[5] = r14;
              r16 = r12[0];
              r15 = r16.onAbort;
              r14 = r12[3];
              r14 = Reflect.apply(r15, r16, [r14]);
              r12 = r12[5];
              throw r12;
            case 172:
              handler = 824;
              r12 = r1[5];
              r6 = r12;
              r1[6] = r11;
              r14 = r1[1];
              H.close(r14, true);
              throw r12;
            case 192:
              handler = 824;
              if (r3 === r5) { block = 315; continue; }
              if (r3 === r4) { block = 296; continue; }
              r12 = r1[3];
              r12[2] = r0;
              r14 = {error: null, reason: null, accepted: null, prepared: null};
              r15 = r12[2];
              r15 = r15.error;
              r14.error = r15;
              r15 = r12[2];
              r15 = r15.reason;
              r14.reason = r15;
              r12 = r12[2];
              r12 = r12.attachments;
              r12 = r12.length;
              r14.accepted = r12;
              r12 = {compressedFallback: 0, copiedFallback: 0, failed: 0};
              r14.prepared = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r14;
              return r12;
            case 296:
              handler = 824;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 315:
              handler = 824;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 324:
              handler = 824;
              if (r3 === r5) { block = 815; continue; }
              if (r3 === r4) { block = 796; continue; }
              r12 = H.scope(null);
              r1[3] = r12;
              r15 = r1[0];
              r12[0] = r15;
              r12[1] = r10;
              r12[2] = r10;
              r12[3] = r10;
              r12[4] = r10;
              r16 = r8[0];
              r14 = r8[1];
              r17 = r14[7];
              r17 = Reflect.apply(r16, r10, [r17]);
              r22 = r17.collectPickedImages;
              r28 = r15.assets;
              r27 = r15.currentCount;
              r26 = r15.limits;
              r25 = r15.now;
              r24 = r15.text;
              r29 = void 0;
              r17 = Reflect.apply(r22, r29, [r28, r27, r26, r25, r24]);
              r12[1] = r17;
              r17 = r17.attachments;
              r18 = r8[8];
              r18 = Reflect.apply(r18, r10, []);
              if (r18) { block = 531; continue; }
              r14 = r14[4];
              r14 = Reflect.apply(r16, r10, [r14]);
              r22 = r14.cachePickedImages;
              r28 = r15.assets;
              r27 = r15.currentCount;
              r26 = r15.limits;
              r25 = r15.now;
              r24 = r15.text;
              r23 = make37664(r12);
              r29 = void 0;
              r16 = Reflect.apply(r22, r29, [r28, r27, r26, r25, r24, r23]);
              r1[4] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r16;
              return r14;
            case 531:
              handler = 824;
              r16 = r17.map;
              r14 = r8[13];
              r14 = Reflect.apply(r16, r17, [r14]);
              r12[3] = r14;
              r1[2] = r14;
              r16 = r14;
              r12 = H.begin(r16);
              r1[2] = r16;
              r1[1] = r12;
            case 567:
              handler = 824;
              r16 = r1[2];
              r12 = r1[1];
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r1[1] = r12;
              if (r12 === r10) { block = 608; continue; }
              r1[6] = r5;
              r12 = r15.onPlaceholder;
              r12 = Reflect.apply(r12, r15, [r16]);
              r1[6] = r11;
              block = 567; continue;
            case 608:
              handler = 824;
              r1[6] = r4;
              r12 = r14.length;
              if (r12 > r11) { block = 719; continue; }
              r13 = {compressedFallback: 0, copiedFallback: 0, failed: 0};
            case 631:
              handler = 824;
              r12 = r1[3];
              r12[4] = r13;
              r13 = {error: null, reason: null, accepted: null, prepared: null};
              r16 = r12[1];
              r16 = r16.error;
              r13.error = r16;
              r16 = r12[1];
              r16 = r16.reason;
              r13.reason = r16;
              r16 = r12[3];
              r16 = r16.length;
              r13.accepted = r16;
              r12 = r12[4];
              r13.prepared = r12;
              r1[6] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 719:
              handler = 824;
              r13 = r8[17];
              r12 = {raw: null, limits: null, onReplace: null};
              r16 = r15.raw;
              r12.raw = r16;
              r16 = r15.limits;
              r12.limits = r16;
              r15 = r15.onReplace;
              r12.onReplace = r15;
              r13 = Reflect.apply(r13, r10, [r14, r12]);
              r1[4] = r9;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 796:
              handler = 824;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 815:
              handler = 824;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 824:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[5] = r12;
              r12 = r1[6];
              if (r11 === r12) { block = 863; continue; }
              if (r5 === r12) { block = 854; continue; }
              r1[4] = r7;
              block = 52; continue;
            case 854:
              handler = -1;
              r1[4] = r4;
              block = 52; continue;
            case 863:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 872:
              handler = -1;
              if (r3 === r5) { block = 904; continue; }
              if (r3 === r4) { block = 892; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 892:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 904:
              handler = -1;
              throw r0;
            case 906:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37663
  function make37663(env) {
    return H.capture(function fn37663(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_setTimeout = H.globalValue("setTimeout");
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value = env[2];
      const value2 = Reflect.apply(get_max, global_Math, [1, value]);
      const value3 = make38664(scope);
      const value4 = global_setTimeout(value3, value2);
      env[7] = value4;
      return void 0;
    }, env);
  }

  // F37664
  function make37664(env) {
    return H.capture(function fn37664(arg1) {
      const value = env[0];
      const get_onPlaceholder = value.onPlaceholder;
      return Reflect.apply(get_onPlaceholder, value, [arg1]);
    }, env);
  }

  // F38664
  function make38664(env) {
    return H.capture(function fn38664() {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[6];
      return value(value2);
    }, env);
  }

  return make2576(void 0);
};
