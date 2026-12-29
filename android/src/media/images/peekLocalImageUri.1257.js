// Metro 1257 · peekLocalImageUri
module.exports = function(H) {
  // F1258
  function make1258(env) {
    return H.capture(function module1257(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_peekLocalImageUri = make9679(scope);
      scope[4] = fn_peekLocalImageUri;
      const fn_forgetLocalImage = make9682(scope);
      scope[5] = fn_forgetLocalImage;
      const fn_retainLocalImage = make9683(scope);
      scope[6] = fn_retainLocalImage;
      const fn_cancelLocalImageFetch = make9684(scope);
      scope[7] = fn_cancelLocalImageFetch;
      const fn_ensureLocalImage = make9688(scope);
      scope[8] = fn_ensureLocalImage;
      scope[9] = make9689(scope);
      scope[10] = make9691(scope);
      scope[11] = make9693(scope);
      scope[12] = make9695(scope);
      scope[17] = make9696(void 0);
      scope[18] = make9697(scope);
      scope[19] = make9698(scope);
      scope[20] = make9699(scope);
      scope[21] = make9700(scope);
      scope[24] = make9701(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LOCAL_IMAGE_REARM_DELAY_MS = void 0;
      exports.cancelLocalImageFetch = fn_cancelLocalImageFetch;
      exports.clearLocalImageCaches = make9692(scope);
      exports.ensureLocalImage = fn_ensureLocalImage;
      exports.forgetLocalImage = fn_forgetLocalImage;
      exports.localImageCacheBytes = make9694(scope);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make9702(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "localImageResource", value2]);
      exports.localImageRetryDelayMs = make9678(scope);
      exports.localImageRevisionOf = make9687(scope);
      exports.localImageUriForExport = make9690(scope);
      exports.peekLocalImageFailure = make9680(scope);
      exports.peekLocalImageTooLarge = make9681(scope);
      exports.peekLocalImageUri = fn_peekLocalImageUri;
      exports.rearmLocalImage = make9685(scope);
      exports.retainLocalImage = fn_retainLocalImage;
      exports.subscribeLocalImages = make9686(scope);
      const value3 = dependencies[1];
      const imported = metroRequire(value3);
      const get_default = imported.default;
      const value4 = dependencies[2];
      const imported2 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value5;
      const value6 = dependencies[1];
      const imported3 = metroRequire(value6);
      const get_default2 = imported3.default;
      const value7 = dependencies[3];
      const imported4 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value8;
      const value9 = dependencies[4];
      const imported5 = metroRequire(value9);
      const get_IMAGE_REARM_DELAY_MS = imported5.IMAGE_REARM_DELAY_MS;
      exports.LOCAL_IMAGE_REARM_DELAY_MS = get_IMAGE_REARM_DELAY_MS;
      scope[13] = 134217728;
      scope[14] = 300000;
      scope[15] = 16;
      scope[16] = 64;
      scope[22] = 0;
      scope[23] = false;
      const value10 = dependencies[0];
      const imported6 = metroRequire(value10);
      const get_localImageResource = imported6.localImageResource;
      const get_subscribeAll = get_localImageResource.subscribeAll;
      const value11 = make9703(scope);
      Reflect.apply(get_subscribeAll, get_localImageResource, [value11]);
      return void 0;
    }, env);
  }

  // F9678 · localImageRetryDelayMs
  function make9678(env) {
    return H.capture(function localImageRetryDelayMs(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_imageRetryDelayMs = value4.imageRetryDelayMs;
      return get_imageRetryDelayMs(arg1);
    }, env);
  }

  // F9679 · peekLocalImageUri
  function make9679(env) {
    return H.capture(function peekLocalImageUri(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r2 = r3[0];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r6 = r2.localImageResource;
      r5 = r6.peek;
      r2 = {id: null};
      r7 = arg1;
      r2.id = r7;
      r1 = null;
      r5 = Reflect.apply(r5, r6, [r1, r2]);
      r1 = r5 == r1;
      r2 = void 0;
      if (!(r1)) {
        r2 = r5.uri;
      }
      r3 = r3[5];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.markImageInUse;
      r3 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F9680 · peekLocalImageFailure
  function make9680(env) {
    return H.capture(function peekLocalImageFailure(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r4 = r2.localImageResource;
      r3 = r4.peek;
      r2 = {id: null};
      r5 = arg1;
      r2.id = r5;
      r0 = null;
      r2 = Reflect.apply(r3, r4, [r0, r2]);
      r0 = r2 == r0;
      r4 = void 0;
      if (!(r0)) {
        r4 = r2.phase;
      }
      r3 = "missing";
      r0 = r4 === r3;
      if (r0) {
        r2 = r2.retryAt;
        r0 = r2 === r1;
      }
      return r0;
    }, env);
  }

  // F9681 · peekLocalImageTooLarge
  function make9681(env) {
    return H.capture(function peekLocalImageTooLarge(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r4 = r2.localImageResource;
      r3 = r4.peek;
      r2 = {id: null};
      r5 = arg1;
      r2.id = r5;
      r0 = null;
      r2 = Reflect.apply(r3, r4, [r0, r2]);
      r0 = r2 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r2.phase;
      }
      r2 = "tooLarge";
      r0 = r3 === r2;
      return r0;
    }, env);
  }

  // F9682 · forgetLocalImage
  function make9682(env) {
    return H.capture(function forgetLocalImage(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_localImageResource = value4.localImageResource;
      const get_forget = get_localImageResource.forget;
      Reflect.apply(get_forget, get_localImageResource, [arg1]);
      return void 0;
    }, env);
  }

  // F9683 · retainLocalImage
  function make9683(env) {
    return H.capture(function retainLocalImage(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_localImageResource = value4.localImageResource;
      const get_retain = get_localImageResource.retain;
      Reflect.apply(get_retain, get_localImageResource, [arg1]);
      return void 0;
    }, env);
  }

  // F9684 · cancelLocalImageFetch
  function make9684(env) {
    return H.capture(function cancelLocalImageFetch(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_localImageResource = value4.localImageResource;
      const get_release = get_localImageResource.release;
      const value5 = {keepStartedOnCancel: true};
      Reflect.apply(get_release, get_localImageResource, [arg1, value5]);
      return void 0;
    }, env);
  }

  // F9685 · rearmLocalImage
  function make9685(env) {
    return H.capture(function rearmLocalImage(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_localImageResource = value4.localImageResource;
      const get_rearm = get_localImageResource.rearm;
      Reflect.apply(get_rearm, get_localImageResource, [arg1]);
      return void 0;
    }, env);
  }

  // F9686 · subscribeLocalImages
  function make9686(env) {
    return H.capture(function subscribeLocalImages(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_localImageResource = value4.localImageResource;
      const get_subscribeAll = get_localImageResource.subscribeAll;
      return Reflect.apply(get_subscribeAll, get_localImageResource, [arg1]);
    }, env);
  }

  // F9687 · localImageRevisionOf
  function make9687(env) {
    return H.capture(function localImageRevisionOf(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_localImageResource = value4.localImageResource;
      const get_revisionOf = get_localImageResource.revisionOf;
      return Reflect.apply(get_revisionOf, get_localImageResource, [arg1]);
    }, env);
  }

  // F9688 · ensureLocalImage
  function make9688(env) {
    return H.capture(function ensureLocalImage(arg1, arg2) {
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

  // F9689 · _ensureLocalImage
  function make9689(env) {
    return H.capture(function _ensureLocalImage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22103(r4);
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

  // F9690 · localImageUriForExport
  function make9690(env) {
    return H.capture(function localImageUriForExport(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F9691 · _localImageUriForExport
  function make9691(env) {
    return H.capture(function _localImageUriForExport() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22104(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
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

  // F9692 · clearLocalImageCaches
  function make9692(env) {
    return H.capture(function clearLocalImageCaches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F9693 · _clearLocalImageCaches
  function make9693(env) {
    return H.capture(function _clearLocalImageCaches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22105(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F9694 · localImageCacheBytes
  function make9694(env) {
    return H.capture(function localImageCacheBytes() {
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

  // F9695 · _localImageCacheBytes
  function make9695(env) {
    return H.capture(function _localImageCacheBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22106(r4);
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

  // F9696 · yieldTurn
  function make9696(env) {
    return H.capture(function yieldTurn() {
      const global_Promise = H.globalValue("Promise");
      const value = make22107(void 0);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F9697 · listLocalImageCacheFiles
  function make9697(env) {
    return H.capture(function listLocalImageCacheFiles() {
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

  // F9698 · _listLocalImageCacheFiles
  function make9698(env) {
    return H.capture(function _listLocalImageCacheFiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22108(r4);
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

  // F9699 · pruneLocalImageCache
  function make9699(env) {
    return H.capture(function pruneLocalImageCache() {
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

  // F9700 · _pruneLocalImageCache
  function make9700(env) {
    return H.capture(function _pruneLocalImageCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22109(r4);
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

  // F9701 · scheduleLocalImagePrune
  function make9701(env) {
    return H.capture(function scheduleLocalImagePrune() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[23];
      if (!(r0)) {
        r2 = globalThis;
        r3 = H.globalValue("Date");
        r2 = r3.now;
        r2 = Reflect.apply(r2, r3, []);
        r3 = r1[22];
        r3 = r2 - r3;
        r0 = r1[14];
        if (!(r3 < r0)) {
          r1[22] = r2;
          r0 = true;
          r1[23] = r0;
          r2 = r1[20];
          r0 = void 0;
          r4 = Reflect.apply(r2, r0, []);
          r3 = r4.catch;
          r2 = make22110(r0);
          r3 = Reflect.apply(r3, r4, [r2]);
          r2 = r3.finally;
          r1 = make22111(r1);
          r1 = Reflect.apply(r2, r3, [r1]);
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F9702 · get
  function make9702(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.localImageResource;
    }, env);
  }

  // F9703
  function make9703(env) {
    return H.capture(function fn9703() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[23];
      if (!(r0)) {
        r2 = globalThis;
        r3 = H.globalValue("Date");
        r2 = r3.now;
        r2 = Reflect.apply(r2, r3, []);
        r3 = r1[22];
        r3 = r2 - r3;
        r0 = r1[14];
        if (!(r3 < r0)) {
          r1[22] = r2;
          r0 = true;
          r1[23] = r0;
          r2 = r1[20];
          r0 = void 0;
          r4 = Reflect.apply(r2, r0, []);
          r3 = r4.catch;
          r2 = make22110(r0);
          r3 = Reflect.apply(r3, r4, [r2]);
          r2 = r3.finally;
          r1 = make22111(r1);
          r1 = Reflect.apply(r2, r3, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22103
  function make22103(env) {
    return H.capture(function fn22103(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[5] = 0;
      scope[6] = 0;
      const value2 = H.generator(make31477(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F22104
  function make22104(env) {
    return H.capture(function fn22104(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31478(scope));
    }, env);
  }

  // F22105
  function make22105(env) {
    return H.capture(function fn22105() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make31479(scope));
    }, env);
  }

  // F22106
  function make22106(env) {
    return H.capture(function fn22106() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31480(scope));
    }, env);
  }

  // F22107
  function make22107(env) {
    return H.capture(function fn22107(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      return global_setTimeout(arg1, 0);
    }, env);
  }

  // F22108
  function make22108(env) {
    return H.capture(function fn22108() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31481(scope));
    }, env);
  }

  // F22109
  function make22109(env) {
    return H.capture(function fn22109() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31482(scope));
    }, env);
  }

  // F22110
  function make22110(env) {
    return H.capture(function fn22110() {
      return void 0;
    }, env);
  }

  // F22111
  function make22111(env) {
    return H.capture(function fn22111() {
      env[23] = false;
      return void 0;
    }, env);
  }

  // F31477 · ?anon_0_
  function make31477(env) {
    return H.capture(function fn31477(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 560; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 523; continue; }
              handler = 512;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 397; continue; }
              r5 = 1;
              if (r5 === r7) { block = 245; continue; }
              if (r3 === r5) { block = 236; continue; }
              if (r3 === r4) { block = 217; continue; }
              r9 = r1[3];
              r7 = r1[4];
              r11 = r7[0];
              r8 = r7[1];
              r10 = r8[5];
              r8 = void 0;
              r10 = Reflect.apply(r11, r8, [r10]);
              r10 = r10.markImageInUse;
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[0];
              r7 = Reflect.apply(r11, r8, [r7]);
              r12 = r7.localImageResource;
              r11 = r12.peek;
              r7 = {id: null};
              r9 = r9[1];
              r7.id = r9;
              r9 = null;
              r7 = Reflect.apply(r11, r12, [r9, r7]);
              r11 = r7 == r9;
              r9 = void 0;
              if (r11) { block = 181; continue; }
              r9 = r7.uri;
            case 181:
              handler = 512;
              r7 = r1[4];
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[24];
              r7 = Reflect.apply(r7, r8, []);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 217:
              handler = 512;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 236:
              handler = 512;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 245:
              handler = 512;
              if (r3 === r5) { block = 388; continue; }
              if (r3 === r4) { block = 369; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r10 = r8[0];
              r8 = r8[1];
              r9 = r8[0];
              r8 = void 0;
              r8 = Reflect.apply(r10, r8, [r9]);
              r12 = r8.localImageResource;
              r11 = r12.ensure;
              r10 = {id: null};
              r8 = r7[1];
              r10.id = r8;
              r14 = r7[0];
              r8 = {managed: true, autoRetry: null, keepStartedOnCancel: true};
              r7 = r7[2];
              r8.autoRetry = r7;
              r16 = null;
              r17 = r12;
              r15 = r10;
              r13 = r8;
              r7 = Reflect.apply(r11, r17, [r16, r15, r14, r13]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 369:
              handler = 512;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 388:
              handler = 512;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 397:
              handler = 512;
              r5 = 1;
              if (r3 === r5) { block = 503; continue; }
              if (r3 === r4) { block = 484; continue; }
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
              if (!(r7 === r9)) { block = 457; continue; }
              r7 = true;
            case 457:
              handler = 512;
              r8[2] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 484:
              handler = 512;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 503:
              handler = 512;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 512:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 523:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 558; continue; }
              if (r3 === r4) { block = 546; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 546:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 558:
              handler = -1;
              throw r0;
            case 560:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F31478 · ?anon_0_
  function make31478(env) {
    return H.capture(function fn31478(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 728; continue; }
              r0 = arg2;
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = false;
              r12 = void 0;
              r11 = "";
              r10 = null;
              r9 = "missing";
              r8 = env.p;
              if (r15 === r7) { block = 694; continue; }
            case 61:
              handler = 659;
              r2 = r4;
              r1[7] = r4;
              r15 = r1[6];
              if (r14 === r15) { block = 322; continue; }
              if (r5 === r15) { block = 288; continue; }
              if (r4 === r15) { block = 162; continue; }
              if (r3 === r5) { block = 153; continue; }
              if (r3 === r4) { block = 109; continue; }
              if (r0) { block = 577; continue; }
              block = 556; continue;
            case 109:
              handler = 659;
              r1[5] = r14;
              r15 = r1[2];
              r16 = r1[3];
              r16 = r16[7];
              r15 = r15[1];
              r15 = Reflect.apply(r16, r12, [r15]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 153:
              handler = 659;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 162:
              handler = 659;
              if (r3 === r5) { block = 279; continue; }
              if (r3 === r4) { block = 235; continue; }
              r15 = r1[2];
              r16 = r1[3];
              r16 = r16[4];
              r15 = r15[1];
              r16 = Reflect.apply(r16, r12, [r15]);
              r1[5] = r14;
              r15 = r1[2];
              r17 = r1[3];
              r17 = r17[7];
              r15 = r15[1];
              r15 = Reflect.apply(r17, r12, [r15]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 235:
              handler = 659;
              r1[5] = r14;
              r15 = r1[2];
              r16 = r1[3];
              r16 = r16[7];
              r15 = r15[1];
              r15 = Reflect.apply(r16, r12, [r15]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 279:
              handler = 659;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 288:
              handler = 659;
              r16 = r1[2];
              r17 = r1[3];
              r15 = r1[4];
              r6 = r15;
              r1[5] = r14;
              r17 = r17[7];
              r16 = r16[1];
              r16 = Reflect.apply(r17, r12, [r16]);
              throw r15;
            case 322:
              handler = 659;
              if (r3 === r5) { block = 650; continue; }
              if (r3 === r4) { block = 631; continue; }
              r1[3] = r8;
              r15 = H.scope(null);
              r1[2] = r15;
              r16 = r1[0];
              r15[0] = r16;
              r18 = r1[1];
              r15[1] = r18;
              r15 = r8[6];
              r15 = Reflect.apply(r15, r12, [r18]);
              r1[5] = r5;
              r16 = r8[0];
              r15 = r8[1];
              r15 = r15[0];
              r15 = Reflect.apply(r16, r12, [r15]);
              r17 = r15.localImageResource;
              r16 = r17.peek;
              r15 = {id: null};
              r15.id = r18;
              r15 = Reflect.apply(r16, r17, [r10, r15]);
              r17 = r15 == r10;
              r16 = void 0;
              if (r17) { block = 438; continue; }
              r16 = r15.phase;
            case 438:
              handler = 659;
              if (r16 === r9) { block = 556; continue; }
              r17 = r15 == r10;
              r16 = void 0;
              if (r17) { block = 456; continue; }
              r16 = r15.uri;
            case 456:
              handler = 659;
              if (!r16) { block = 577; continue; }
              r16 = r8[3];
              r16 = r16.default;
              r17 = r16.fs;
              r16 = r17.exists;
              r19 = r15.uri;
              r18 = r19.replace;
              r15 = new RegExp("^file:\\/\\/", "");
              r15 = Reflect.apply(r18, r19, [r15, r11]);
              r17 = Reflect.apply(r16, r17, [r15]);
              r16 = r17.catch;
              r15 = make36403(r12);
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 556:
              handler = 659;
              r15 = r1[2];
              r16 = r1[3];
              r16 = r16[5];
              r15 = r15[1];
              r15 = Reflect.apply(r16, r12, [r15]);
            case 577:
              handler = 659;
              r15 = r1[2];
              r16 = r1[3];
              r17 = r16[8];
              r16 = r15[0];
              r15 = r15[1];
              r16 = Reflect.apply(r17, r12, [r16, r15, r13]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 631:
              handler = 659;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 650:
              handler = 659;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 659:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[4] = r15;
              r15 = r1[5];
              if (r14 === r15) { block = 685; continue; }
              r1[6] = r5;
              block = 61; continue;
            case 685:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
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
              r1[7] = r0;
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

  // F31479 · ?anon_0_
  function make31479(env) {
    return H.capture(function fn31479() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 494; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 460; continue; }
            case 49:
              handler = 432;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r10 === r6) { block = 273; continue; }
              if (r5 === r6) { block = 250; continue; }
              if (r4 === r6) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (!(r3 === r4)) { block = 129; continue; }
              r1[2] = r10;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 109:
              handler = 432;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 118:
              handler = 432;
              if (r3 === r5) { block = 241; continue; }
              if (r3 === r4) { block = 218; continue; }
              if (r0) { block = 135; continue; }
            case 129:
              handler = 432;
              r1[2] = r10;
              block = 254; continue;
            case 135:
              handler = 432;
              r6 = r1[0];
              r11 = r6[3];
              r11 = r11.default;
              r12 = r11.fs;
              r11 = r12.unlink;
              r13 = r6[0];
              r6 = r6[1];
              r6 = r6[0];
              r6 = Reflect.apply(r13, r8, [r6]);
              r6 = r6.localImageDir;
              r6 = Reflect.apply(r6, r8, []);
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[1] = r7;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 218:
              handler = 432;
              r1[2] = r10;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 241:
              handler = 432;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 250:
              handler = 432;
              r1[2] = r10;
            case 254:
              handler = 432;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 273:
              handler = 432;
              if (r3 === r5) { block = 423; continue; }
              if (r3 === r4) { block = 404; continue; }
              r1[0] = r9;
              r11 = r9[0];
              r6 = r9[1];
              r6 = r6[0];
              r6 = Reflect.apply(r11, r8, [r6]);
              r11 = r6.localImageResource;
              r6 = r11.clearAll;
              r6 = Reflect.apply(r6, r11, []);
              r1[2] = r5;
              r6 = r9[3];
              r6 = r6.default;
              r12 = r6.fs;
              r11 = r12.exists;
              r13 = r9[0];
              r6 = r9[1];
              r6 = r6[0];
              r6 = Reflect.apply(r13, r8, [r6]);
              r6 = r6.localImageDir;
              r6 = Reflect.apply(r6, r8, []);
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 404:
              handler = 432;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 423:
              handler = 432;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 432:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 451; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 451:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 460:
              handler = -1;
              if (r3 === r5) { block = 492; continue; }
              if (r3 === r4) { block = 480; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 480:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 492:
              handler = -1;
              throw r0;
            case 494:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F31480 · ?anon_0_
  function make31480(env) {
    return H.capture(function fn31480() {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 768; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 4;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = globalThis;
              r10 = "/";
              r9 = "";
              r8 = 5;
              if (r16 === r7) { block = 734; continue; }
            case 65:
              handler = 673;
              r2 = r4;
              r1[7] = r4;
              r16 = r1[6];
              if (r14 === r16) { block = 510; continue; }
              if (r5 === r16) { block = 487; continue; }
              if (r4 === r16) { block = 262; continue; }
              if (r7 === r16) { block = 242; continue; }
              if (r15 === r16) { block = 232; continue; }
              if (r3 === r5) { block = 223; continue; }
              if (r3 === r4) { block = 193; continue; }
              r16 = r1[2];
              r16[4] = r0;
              r17 = r16[4];
              if (!r17) { block = 187; continue; }
              r18 = H.globalValue("Number");
              r17 = r18.isFinite;
              r16 = r16[4];
              r16 = r16.size;
              r16 = Reflect.apply(r17, r18, [r16]);
              if (!r16) { block = 187; continue; }
              r17 = r1[2];
              r18 = r17[2];
              r16 = r17[4];
              r16 = r16.size;
              r16 = r18 + r16;
              r17[2] = r16;
            case 187:
              handler = 673;
              r1[5] = r4;
              block = 236; continue;
            case 193:
              handler = 673;
              r1[5] = r14;
              r16 = r1[0];
              H.close(r16, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 223:
              handler = 673;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 232:
              handler = 673;
              r1[5] = r4;
            case 236:
              handler = 673;
              r1[5] = r14;
              block = 314; continue;
            case 242:
              handler = 673;
              r16 = r1[4];
              r6 = r16;
              r1[5] = r14;
              r17 = r1[0];
              H.close(r17, true);
              throw r16;
            case 262:
              handler = 673;
              if (r3 === r5) { block = 478; continue; }
              if (r3 === r4) { block = 455; continue; }
              r16 = r1[2];
              r16[1] = r0;
              r1[5] = r14;
              r16[2] = r14;
              r16 = r16[1];
              r1[1] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[1] = r17;
              r1[0] = r16;
            case 314:
              handler = 673;
              r17 = r1[1];
              r16 = r1[0];
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r1[0] = r16;
              if (r16 === r12) { block = 428; continue; }
              r16 = r1[2];
              r16[3] = r17;
              r17 = r1[3];
              r1[5] = r7;
              r17 = r17[3];
              r17 = r17.default;
              r18 = r17.fs;
              r17 = r18.stat;
              r20 = r16[0];
              r19 = r16[3];
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r16 = Reflect.apply(r16, r9, [r20, r10, r19]);
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 428:
              handler = 673;
              r16 = r1[2];
              r17 = r16[2];
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 455:
              handler = 673;
              r1[5] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 478:
              handler = 673;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 487:
              handler = 673;
              r1[5] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: 0, done: true};
              return r16;
            case 510:
              handler = 673;
              if (r3 === r5) { block = 664; continue; }
              if (r3 === r4) { block = 645; continue; }
              r1[3] = r13;
              r16 = H.scope(null);
              r1[2] = r16;
              r16[0] = r12;
              r16[1] = r12;
              r16[2] = r12;
              r16[3] = r12;
              r16[4] = r12;
              r18 = r13[0];
              r17 = r13[1];
              r17 = r17[0];
              r17 = Reflect.apply(r18, r12, [r17]);
              r17 = r17.localImageDir;
              r18 = Reflect.apply(r17, r12, []);
              r16[0] = r18;
              r1[5] = r5;
              r16 = r13[3];
              r16 = r16.default;
              r17 = r16.fs;
              r16 = r17.ls;
              r17 = Reflect.apply(r16, r17, [r18]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 645:
              handler = 673;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 664:
              handler = 673;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 673:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[4] = r16;
              r16 = r1[5];
              if (r14 === r16) { block = 725; continue; }
              if (r5 === r16) { block = 716; continue; }
              if (r4 === r16) { block = 707; continue; }
              r1[6] = r15;
              block = 65; continue;
            case 707:
              handler = -1;
              r1[6] = r7;
              block = 65; continue;
            case 716:
              handler = -1;
              r1[6] = r5;
              block = 65; continue;
            case 725:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 734:
              handler = -1;
              if (r3 === r5) { block = 766; continue; }
              if (r3 === r4) { block = 754; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 754:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 766:
              handler = -1;
              throw r0;
            case 768:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F31481 · ?anon_0_
  function make31481(env) {
    return H.capture(function fn31481() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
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
              if (r0 === r4) { block = 914; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 4;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = globalThis;
              r8 = 5;
              if (r14 === r7) { block = 880; continue; }
            case 57:
              handler = 832;
              r2 = r4;
              r1[7] = r4;
              r14 = r1[6];
              if (r12 === r14) { block = 660; continue; }
              if (r5 === r14) { block = 633; continue; }
              if (r4 === r14) { block = 409; continue; }
              if (r7 === r14) { block = 156; continue; }
              if (r13 === r14) { block = 136; continue; }
              if (r3 === r5) { block = 127; continue; }
              if (!(r3 === r4)) { block = 296; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 127:
              handler = 832;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 136:
              handler = 832;
              r14 = r1[4];
              r6 = r14;
              r1[5] = r12;
              r15 = r1[0];
              H.close(r15, true);
              throw r14;
            case 156:
              handler = 832;
              if (r3 === r5) { block = 400; continue; }
              if (r3 === r4) { block = 381; continue; }
              r14 = r1[2];
              r14[5] = r0;
              r14 = r14[5];
              r1[1] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[1] = r15;
              r1[0] = r14;
            case 200:
              handler = 832;
              r15 = r1[1];
              r14 = r1[0];
              step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
              r1[0] = r14;
              if (r14 === r10) { block = 263; continue; }
              r14 = r1[2];
              r1[5] = r4;
              r14[6] = r15;
              r15 = r14[6];
              if (!r15) { block = 257; continue; }
              r16 = r14[2];
              r15 = r16.push;
              r14 = r14[6];
              r14 = Reflect.apply(r15, r16, [r14]);
            case 257:
              handler = 832;
              r1[5] = r12;
              block = 200; continue;
            case 263:
              handler = 832;
              r15 = r1[2];
              r14 = r1[3];
              r16 = r15[3];
              r14 = r14[15];
              r15 = r15[1];
              r15 = r15.length;
              r14 = r16 + r14;
              if (r14 < r15) { block = 342; continue; }
            case 296:
              handler = 832;
              r14 = r1[2];
              r15 = r1[3];
              r16 = r14[3];
              r15 = r15[15];
              r15 = r16 + r15;
              r14[3] = r15;
              r15 = r14[3];
              r14 = r14[1];
              r14 = r14.length;
              if (r15 < r14) { block = 491; continue; }
              block = 464; continue;
            case 342:
              handler = 832;
              r14 = r1[3];
              r14 = r14[17];
              r15 = Reflect.apply(r14, r10, []);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 381:
              handler = 832;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 400:
              handler = 832;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 409:
              handler = 832;
              if (r3 === r5) { block = 624; continue; }
              if (r3 === r4) { block = 601; continue; }
              r14 = r1[2];
              r14[1] = r0;
              r1[5] = r12;
              r15 = [];
              r14[2] = r15;
              r14[3] = r12;
              r15 = r14[3];
              r14 = r14[1];
              r14 = r14.length;
              if (r15 < r14) { block = 491; continue; }
            case 464:
              handler = 832;
              r14 = r1[2];
              r15 = r14[2];
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 491:
              handler = 832;
              r14 = r1[2];
              r15 = r1[3];
              r18 = r14[1];
              r17 = r18.slice;
              r16 = r14[3];
              r19 = r14[3];
              r15 = r15[15];
              r15 = r19 + r15;
              r15 = Reflect.apply(r17, r18, [r16, r15]);
              r14[4] = r15;
              r16 = H.globalValue("Promise");
              r15 = r16.all;
              r18 = r14[4];
              r17 = r18.map;
              r14 = make36404(r14);
              r14 = Reflect.apply(r14, r10, []);
              r14 = Reflect.apply(r17, r18, [r14]);
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 601:
              handler = 832;
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 624:
              handler = 832;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 633:
              handler = 832;
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = [];
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 660:
              handler = 832;
              if (r3 === r5) { block = 823; continue; }
              if (r3 === r4) { block = 804; continue; }
              r1[3] = r11;
              r14 = H.scope(r11);
              r1[2] = r14;
              r14[0] = r10;
              r14[1] = r10;
              r14[2] = r10;
              r14[3] = r10;
              r14[4] = r10;
              r14[5] = r10;
              r14[6] = r10;
              r16 = r11[0];
              r15 = r11[1];
              r15 = r15[0];
              r15 = Reflect.apply(r16, r10, [r15]);
              r15 = r15.localImageDir;
              r16 = Reflect.apply(r15, r10, []);
              r14[0] = r16;
              r1[5] = r5;
              r14 = r11[3];
              r14 = r14.default;
              r15 = r14.fs;
              r14 = r15.ls;
              r15 = Reflect.apply(r14, r15, [r16]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 804:
              handler = 832;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 823:
              handler = 832;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 832:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[4] = r14;
              r14 = r1[5];
              if (r12 === r14) { block = 871; continue; }
              if (r5 === r14) { block = 862; continue; }
              r1[6] = r13;
              block = 57; continue;
            case 862:
              handler = -1;
              r1[6] = r5;
              block = 57; continue;
            case 871:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 880:
              handler = -1;
              if (r3 === r5) { block = 912; continue; }
              if (r3 === r4) { block = 900; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 900:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 912:
              handler = -1;
              throw r0;
            case 914:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F31482 · ?anon_0_
  function make31482(env) {
    return H.capture(function fn31482() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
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
              if (r0 === r4) { block = 990; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = 4;
              r10 = 5;
              r9 = globalThis;
              r8 = "file://";
              if (r15 === r7) { block = 956; continue; }
            case 63:
              handler = 908;
              r2 = r4;
              r1[7] = r4;
              r15 = r1[6];
              if (r14 === r15) { block = 802; continue; }
              if (r5 === r15) { block = 412; continue; }
              if (r4 === r15) { block = 392; continue; }
              if (r7 === r15) { block = 312; continue; }
              if (r11 === r15) { block = 156; continue; }
              if (r3 === r5) { block = 147; continue; }
              if (!(r3 === r4)) { block = 348; continue; }
              r1[5] = r14;
              r15 = r1[0];
              H.close(r15, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 147:
              handler = 908;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 156:
              handler = 908;
              if (r3 === r5) { block = 303; continue; }
              if (r3 === r4) { block = 273; continue; }
              r16 = r1[2];
              r15 = r1[3];
              r17 = r15[0];
              r15 = r15[1];
              r15 = r15[0];
              r15 = Reflect.apply(r17, r12, [r15]);
              r18 = r15.localImageResource;
              r17 = r18.forgetByUri;
              r15 = r16[4];
              r19 = r15.path;
              r15 = H.globalValue("HermesInternal");
              r15 = r15.concat;
              r15 = Reflect.apply(r15, r8, [r19]);
              r15 = Reflect.apply(r17, r18, [r15]);
              r17 = r16[1];
              r15 = r16[4];
              r15 = r15.size;
              r15 = r17 - r15;
              r16[1] = r15;
              r15 = r16[3];
              r15 = r15 + r5;
              r16[3] = r15;
              r1[5] = r5;
              block = 316; continue;
            case 273:
              handler = 908;
              r1[5] = r14;
              r15 = r1[0];
              H.close(r15, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 303:
              handler = 908;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 312:
              handler = 908;
              r1[5] = r5;
            case 316:
              handler = 908;
              r16 = r1[2];
              r15 = r16[3];
              if (!(r15 > r14)) { block = 348; continue; }
              r15 = r1[3];
              r17 = r16[3];
              r16 = r15[15];
              r16 = r17 % r16;
              if (r16 === r14) { block = 357; continue; }
            case 348:
              handler = 908;
              r1[5] = r14;
              block = 570; continue;
            case 357:
              handler = 908;
              r15 = r15[17];
              r16 = Reflect.apply(r15, r12, []);
              r1[6] = r10;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 392:
              handler = 908;
              r15 = r1[4];
              r6 = r15;
              r1[5] = r14;
              r16 = r1[0];
              H.close(r16, true);
              throw r15;
            case 412:
              handler = 908;
              if (r3 === r5) { block = 793; continue; }
              if (r3 === r4) { block = 774; continue; }
              r15 = r1[2];
              r15[0] = r0;
              r15 = r15[0];
              r15 = r15.length;
              if (r15 === r14) { block = 755; continue; }
              r16 = r1[2];
              r15 = r1[3];
              r19 = r16[0];
              r18 = r19.reduce;
              r17 = make36405(r12);
              r17 = Reflect.apply(r18, r19, [r17, r14]);
              r16[1] = r17;
              r16 = r16[1];
              r15 = r15[13];
              if (r16 <= r15) { block = 736; continue; }
              r15 = r1[2];
              r18 = r15[0];
              r17 = r18.filter;
              r16 = r15.p;
              r16 = make36406(r16);
              r18 = Reflect.apply(r17, r18, [r16]);
              r17 = r18.sort;
              r16 = make36407(r12);
              r16 = Reflect.apply(r17, r18, [r16]);
              r15[2] = r16;
              r15[3] = r14;
              r15 = r15[2];
              r1[1] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[1] = r16;
              r1[0] = r15;
            case 570:
              handler = 908;
              r16 = r1[1];
              r15 = r1[0];
              step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
              r1[0] = r15;
              if (r15 === r12) { block = 717; continue; }
              r16 = r1[2];
              r15 = r1[3];
              r1[5] = r5;
              r16[4] = r17;
              r16 = r16[1];
              r15 = r15[13];
              if (r16 <= r15) { block = 706; continue; }
              r15 = r1[2];
              r16 = r1[3];
              r18 = r15[3];
              r17 = r16[16];
              if (r18 >= r17) { block = 706; continue; }
              r1[5] = r4;
              r16 = r16[3];
              r16 = r16.default;
              r17 = r16.fs;
              r16 = r17.unlink;
              r15 = r15[4];
              r15 = r15.path;
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[6] = r11;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 706:
              handler = 908;
              r1[5] = r14;
              r15 = r1[0];
              H.close(r15, false);
            case 717:
              handler = 908;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 736:
              handler = 908;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 755:
              handler = 908;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 774:
              handler = 908;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 793:
              handler = 908;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 802:
              handler = 908;
              if (r3 === r5) { block = 899; continue; }
              if (r3 === r4) { block = 880; continue; }
              r1[3] = r13;
              r15 = H.scope(r13);
              r1[2] = r15;
              r15[0] = r12;
              r15[1] = r12;
              r15[2] = r12;
              r15[3] = r12;
              r15[4] = r12;
              r15 = r13[18];
              r16 = Reflect.apply(r15, r12, []);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 880:
              handler = 908;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 899:
              handler = 908;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 908:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[4] = r15;
              r15 = r1[5];
              if (r14 === r15) { block = 947; continue; }
              if (r5 === r15) { block = 938; continue; }
              r1[6] = r7;
              block = 63; continue;
            case 938:
              handler = -1;
              r1[6] = r4;
              block = 63; continue;
            case 947:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 956:
              handler = -1;
              if (r3 === r5) { block = 988; continue; }
              if (r3 === r4) { block = 976; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 976:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 988:
              handler = -1;
              throw r0;
            case 990:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F36403
  function make36403(env) {
    return H.capture(function fn36403() {
      return false;
    }, env);
  }

  // F36404
  function make36404(env) {
    return H.capture(function fn36404() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38216(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38217(scope);
    }, env);
  }

  // F36405
  function make36405(env) {
    return H.capture(function fn36405(arg1, arg2) {
      const get_size = arg2.size;
      return arg1 + get_size;
    }, env);
  }

  // F36406
  function make36406(env) {
    return H.capture(function fn36406(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r4 = r3.at;
      r0 = 0;
      r1 = r4 > r0;
      if (r1) {
        r4 = env;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[5];
        r2 = void 0;
        r4 = Reflect.apply(r5, r2, [r4]);
        r4 = r4.isImageInUse;
        r3 = r3.path;
        r3 = Reflect.apply(r4, r2, [r3]);
        r1 = !r3;
      }
      return r1;
    }, env);
  }

  // F36407
  function make36407(env) {
    return H.capture(function fn36407(arg1, arg2) {
      const get_at = arg1.at;
      const get_at2 = arg2.at;
      return get_at - get_at2;
    }, env);
  }

  // F38216
  function make38216(env) {
    return H.capture(function fn38216(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make38852(scope));
    }, env);
  }

  // F38217
  function make38217(env) {
    return H.capture(function fn38217(arg1) {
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

  // F38852 · ?anon_0_
  function make38852(env) {
    return H.capture(function fn38852(arg1) {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 558; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r8 = env.p;
              r14 = void 0;
              r13 = r8.p;
              r12 = globalThis;
              r11 = "/";
              r10 = "";
              r9 = r8.p.p;
              r8 = "directory";
              if (r6 === r7) { block = 524; continue; }
            case 71:
              handler = 496;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r15 === r6) { block = 353; continue; }
              if (r5 === r6) { block = 334; continue; }
              if (r3 === r5) { block = 325; continue; }
              if (r3 === r4) { block = 302; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r16 = r6[1];
              if (!r16) { block = 283; continue; }
              r6 = r6[1];
              r6 = r6.type;
              if (r6 === r8) { block = 283; continue; }
              r6 = r1[1];
              r17 = H.globalValue("Number");
              r16 = r17.isFinite;
              r6 = r6[1];
              r6 = r6.size;
              r6 = Reflect.apply(r16, r17, [r6]);
              if (!r6) { block = 283; continue; }
              r6 = r1[1];
              r16 = {path: null, size: null, at: null};
              r17 = r6[0];
              r16.path = r17;
              r17 = r6[1];
              r17 = r17.size;
              r16.size = r17;
              r18 = H.globalValue("Number");
              r17 = r18.isFinite;
              r6 = r6[1];
              r6 = r6.lastModified;
              r17 = Reflect.apply(r17, r18, [r6]);
              r6 = 0;
              if (!r17) { block = 256; continue; }
              r17 = r1[1];
              r17 = r17[1];
              r6 = r17.lastModified;
            case 256:
              handler = 496;
              r16.at = r6;
              r1[3] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 283:
              handler = 496;
              r1[3] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 302:
              handler = 496;
              r1[3] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 325:
              handler = 496;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 334:
              handler = 496;
              r1[3] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 353:
              handler = 496;
              if (r3 === r5) { block = 487; continue; }
              if (r3 === r4) { block = 468; continue; }
              r6 = H.scope(null);
              r1[1] = r6;
              r18 = r1[0];
              r6[0] = r14;
              r6[1] = r14;
              r17 = r13[0];
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r17 = Reflect.apply(r16, r10, [r17, r11, r18]);
              r6[0] = r17;
              r1[3] = r5;
              r6 = r9[3];
              r6 = r6.default;
              r16 = r6.fs;
              r6 = r16.stat;
              r16 = Reflect.apply(r6, r16, [r17]);
              r1[2] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 468:
              handler = 496;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 487:
              handler = 496;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 496:
              handler = -1;
              r6 = caught;
              r16 = r1[3];
              if (r15 === r16) { block = 515; continue; }
              r1[2] = r5;
              block = 71; continue;
            case 515:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 524:
              handler = -1;
              if (r3 === r5) { block = 556; continue; }
              if (r3 === r4) { block = 544; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 544:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 556:
              handler = -1;
              throw r0;
            case 558:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  return make1258(void 0);
};
