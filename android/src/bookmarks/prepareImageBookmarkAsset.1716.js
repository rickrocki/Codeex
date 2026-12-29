// Metro 1716 · prepareImageBookmarkAsset
module.exports = function(H) {
  // F1717
  function make1717(env) {
    return H.capture(function module1716(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make11792(scope);
      scope[6] = make11793(void 0);
      scope[7] = make11794(void 0);
      scope[8] = make11795(scope);
      scope[9] = make11796(scope);
      const fn_prepareImageBookmarkAsset = make11797(scope);
      scope[10] = fn_prepareImageBookmarkAsset;
      scope[11] = make11798(scope);
      scope[12] = make11799(scope);
      scope[13] = make11800(scope);
      const fn_prepareMessageBookmark = make11801(scope);
      scope[14] = fn_prepareMessageBookmark;
      scope[15] = make11802(scope);
      scope[16] = make11804(scope);
      scope[17] = make11806(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MAX_BOOKMARK_ASSET_BYTES = void 0;
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make11807(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "bookmarkImageRefs", value2]);
      exports.prepareImageBookmarkAsset = fn_prepareImageBookmarkAsset;
      exports.prepareMessageBookmark = fn_prepareMessageBookmark;
      exports.saveFileBookmark = make11805(scope);
      exports.saveImageBookmark = make11803(scope);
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
      exports.MAX_BOOKMARK_ASSET_BYTES = 209715200;
      scope[4] = 209715200;
      return void 0;
    }, env);
  }

  // F11792 · checkCancelled
  function make11792(env) {
    return H.capture(function checkCancelled(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = null;
      r2 = r4 == r0;
      r1 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r4 = r4.signal;
        r0 = r4 == r0;
        r3 = void 0;
        if (!(r0)) {
          r3 = r4.aborted;
        }
      }
      if (!(r3)) {
        return r1;
      }
      r3 = env;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[4];
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.DeliverableCancelledError;
      r4 = void 0;
      r6 = r4;
      r3 = Reflect.construct(r3, []);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F11793 · assetName
  function make11793(env) {
    return H.capture(function assetName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arguments[1];
      r4 = void 0;
      if (!(!(r5 === r4))) {
        r5 = "";
      }
      r6 = arg1;
      r3 = r6.split;
      r2 = new RegExp("[?#]", "u");
      r2 = Reflect.apply(r3, r6, [r2]);
      r7 = r2[0];
      r6 = r7.slice;
      r2 = r7.lastIndexOf;
      r3 = "/";
      r2 = Reflect.apply(r2, r7, [r3]);
      r0 = 1;
      r2 = r2 + r0;
      r2 = Reflect.apply(r6, r7, [r2]);
      if (r2) {
        r7 = r2.includes;
        r6 = ":";
        r6 = Reflect.apply(r7, r2, [r6]);
        if (!(r6)) {
          r7 = r2.includes;
          r6 = ";";
          r6 = Reflect.apply(r7, r2, [r6]);
          if (!(r6)) {
            return r2;
          }
        }
      }
      r2 = r5.split;
      r2 = Reflect.apply(r2, r5, [r3]);
      r5 = r2[1];
      r1 = null;
      r1 = r5 == r1;
      r4 = void 0;
      if (!(r1)) {
        r3 = r5.split;
        r2 = ";";
        r2 = Reflect.apply(r3, r5, [r2]);
        r4 = r2[0];
      }
      if (!(r4)) {
        r4 = "png";
      }
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r3 = r2.concat;
      r2 = "image.";
      r2 = Reflect.apply(r3, r2, [r4]);
      return r2;
    }, env);
  }

  // F11794 · mediaTypeOf
  function make11794(env) {
    return H.capture(function mediaTypeOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r3 = new RegExp("^data:([^;,]+)", "iu");
      r2 = r3.exec;
      r2 = Reflect.apply(r2, r3, [r5]);
      if (!(r2)) {
        r4 = r5.split;
        r3 = new RegExp("[?#]", "u");
        r3 = Reflect.apply(r4, r5, [r3]);
        r5 = r3[0];
        r4 = r5.split;
        r3 = ".";
        r4 = Reflect.apply(r4, r5, [r3]);
        r3 = r4.pop;
        r5 = Reflect.apply(r3, r4, []);
        r0 = null;
        r1 = r5 == r0;
        r4 = void 0;
        if (!(r1)) {
          r3 = r5.toLowerCase;
          r4 = Reflect.apply(r3, r5, []);
        }
        if (!(!(r4 == r0))) {
          r4 = "";
        }
        r3 = {png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", svg: "image/svg+xml", avif: "image/avif", heic: "image/heic"};
        r3 = r3[r4];
        if (!(!(r3 == r0))) {
          r3 = "application/octet-stream";
        }
        return r3;
      }
      r2 = r2[1];
      return r2;
    }, env);
  }

  // F11795 · checkedAsset
  function make11795(env) {
    return H.capture(function checkedAsset(arg1, arg2) {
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

  // F11796 · _checkedAsset
  function make11796(env) {
    return H.capture(function _checkedAsset() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23372(r4);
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

  // F11797 · prepareImageBookmarkAsset
  function make11797(env) {
    return H.capture(function prepareImageBookmarkAsset(arg1) {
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

  // F11798 · _prepareImageBookmarkAsset
  function make11798(env) {
    return H.capture(function _prepareImageBookmarkAsset() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23373(r4);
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

  // F11799 · attachmentAsset
  function make11799(env) {
    return H.capture(function attachmentAsset(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F11800 · _attachmentAsset
  function make11800(env) {
    return H.capture(function _attachmentAsset() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23374(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F11801 · prepareMessageBookmark
  function make11801(env) {
    return H.capture(function prepareMessageBookmark(arg1) {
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

  // F11802 · _prepareMessageBookmark
  function make11802(env) {
    return H.capture(function _prepareMessageBookmark() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23375(r4);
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

  // F11803 · saveImageBookmark
  function make11803(env) {
    return H.capture(function saveImageBookmark(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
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

  // F11804 · _saveImageBookmark
  function make11804(env) {
    return H.capture(function _saveImageBookmark() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23376(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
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

  // F11805 · saveFileBookmark
  function make11805(env) {
    return H.capture(function saveFileBookmark(arg1, arg2) {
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

  // F11806 · _saveFileBookmark
  function make11806(env) {
    return H.capture(function _saveFileBookmark() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23377(r4);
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

  // F11807 · get
  function make11807(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.bookmarkImageRefs;
    }, env);
  }

  // F23372
  function make23372(env) {
    return H.capture(function fn23372(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32081(scope));
    }, env);
  }

  // F23373
  function make23373(env) {
    return H.capture(function fn23373(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      const value2 = arguments[2];
      scope[2] = value2;
      scope[5] = 0;
      scope[6] = 0;
      const value3 = H.generator(make32082(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F23374
  function make23374(env) {
    return H.capture(function fn23374(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[7] = 0;
      scope[8] = 0;
      return H.generator(make32083(scope));
    }, env);
  }

  // F23375
  function make23375(env) {
    return H.capture(function fn23375(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      const value2 = arguments[2];
      scope[2] = value2;
      scope[28] = 0;
      scope[29] = 0;
      scope[26] = 0;
      const value3 = H.generator(make32084(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F23376
  function make23376(env) {
    return H.capture(function fn23376(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[8] = 0;
      scope[9] = 0;
      return H.generator(make32085(scope));
    }, env);
  }

  // F23377
  function make23377(env) {
    return H.capture(function fn23377(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make32086(scope));
    }, env);
  }

  // F32081 · ?anon_0_
  function make32081(env) {
    return H.capture(function fn32081(arg1, arg2) {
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
              if (r0 === r4) { block = 910; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 873; continue; }
              handler = 862;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 270; continue; }
              r5 = 1;
              if (r3 === r5) { block = 261; continue; }
              if (r3 === r4) { block = 242; continue; }
              r5 = r1[2];
              r5[3] = r0;
              r5 = r5[3];
              r7 = r5.type;
              r5 = "directory";
              if (r7 === r5) { block = 192; continue; }
              r7 = r1[2];
              r5 = r1[3];
              r8 = globalThis;
              r9 = H.globalValue("Number");
              r7 = r7[3];
              r7 = r7.size;
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r5 = r5[4];
              if (!(r7 > r5)) { block = 647; continue; }
              r5 = r1[3];
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[5];
              r5 = Reflect.apply(r7, r8, [r5]);
              r8 = r5.LocalizedError;
              r7 = void 0;
              r16 = "bookmarks.error.tooLarge";
              r17 = r7;
              r5 = Reflect.construct(r8, [r16]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 192:
              handler = 862;
              r5 = r1[3];
              r8 = r5[0];
              r5 = r5[1];
              r7 = r5[5];
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r8 = r5.LocalizedError;
              r7 = void 0;
              r16 = "bookmarks.error.assetUnavailable";
              r17 = r7;
              r5 = Reflect.construct(r8, [r16]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 242:
              handler = 862;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 261:
              handler = 862;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 270:
              handler = 862;
              r5 = 1;
              if (r3 === r5) { block = 853; continue; }
              if (r3 === r4) { block = 834; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r10 = r1[0];
              r8[0] = r10;
              r12 = r1[1];
              r8[1] = r12;
              r11 = void 0;
              r8[2] = r11;
              r8[3] = r11;
              r9 = r7[5];
              r9 = Reflect.apply(r9, r11, [r12]);
              r13 = r10.uri;
              r12 = r13.startsWith;
              r9 = "/";
              r9 = Reflect.apply(r12, r13, [r9]);
              r13 = r10.uri;
              if (r9) { block = 371; continue; }
              r9 = r13;
              block = 395; continue;
            case 371:
              handler = 862;
              r10 = globalThis;
              r10 = H.globalValue("HermesInternal");
              r12 = r10.concat;
              r10 = "file://";
              r9 = Reflect.apply(r12, r10, [r13]);
            case 395:
              handler = 862;
              r8[2] = r9;
              r10 = r9.startsWith;
              r8 = "file://";
              r8 = Reflect.apply(r10, r9, [r8]);
              r13 = r9;
              if (r8) { block = 756; continue; }
              r9 = r13.startsWith;
              r8 = "data:";
              r8 = Reflect.apply(r9, r13, [r8]);
              if (r8) { block = 539; continue; }
              r9 = new RegExp("^https?:\\/\\/", "iu");
              r8 = r9.test;
              r8 = Reflect.apply(r8, r9, [r13]);
              if (r8) { block = 647; continue; }
              r9 = r13.startsWith;
              r8 = "content://";
              r8 = Reflect.apply(r9, r13, [r8]);
              if (r8) { block = 647; continue; }
              r9 = r7[0];
              r8 = r7[1];
              r8 = r8[5];
              r8 = Reflect.apply(r9, r11, [r8]);
              r10 = r8.LocalizedError;
              r9 = void 0;
              r16 = "bookmarks.error.assetUnavailable";
              r17 = r9;
              r8 = Reflect.construct(r10, [r16]);
              r8 = H.isObject(r8) ? r8 : r9;
              throw r8;
            case 539:
              handler = 862;
              r9 = r13.indexOf;
              r8 = ",";
              r14 = Reflect.apply(r9, r13, [r8]);
              r9 = new RegExp(";base64,", "iu");
              r8 = r9.test;
              r8 = Reflect.apply(r8, r9, [r13]);
              if (r8) { block = 597; continue; }
              r8 = r13.length;
              r8 = r8 - r14;
              r9 = r8 - r5;
              block = 639; continue;
            case 597:
              handler = 862;
              r8 = globalThis;
              r12 = H.globalValue("Math");
              r10 = r12.floor;
              r8 = r13.length;
              r8 = r8 - r14;
              r8 = r8 - r5;
              r14 = 4;
              r8 = r8 * r6;
              r8 = r8 / r14;
              r9 = Reflect.apply(r10, r12, [r8]);
            case 639:
              handler = 862;
              r8 = r7[4];
              if (r9 > r8) { block = 712; continue; }
            case 647:
              handler = 862;
              r8 = r1[2];
              r9 = r1[3];
              r12 = r9[5];
              r10 = r8[1];
              r9 = void 0;
              r9 = Reflect.apply(r12, r9, [r10]);
              r9 = {};
              r15 = r8[0];
              r16 = r9;
              r10 = H.spread(r16, r15);
              r8 = r8[2];
              H.own(r9, "uri", r8);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 712:
              handler = 862;
              r9 = r7[0];
              r8 = r7[1];
              r8 = r8[5];
              r8 = Reflect.apply(r9, r11, [r8]);
              r10 = r8.LocalizedError;
              r9 = void 0;
              r16 = "bookmarks.error.tooLarge";
              r17 = r9;
              r8 = Reflect.construct(r10, [r16]);
              r8 = H.isObject(r8) ? r8 : r9;
              throw r8;
            case 756:
              handler = 862;
              r7 = r7[3];
              r7 = r7.default;
              r9 = r7.fs;
              r8 = r9.stat;
              r7 = globalThis;
              r10 = H.globalValue("decodeURIComponent");
              r12 = r13.slice;
              r7 = 7;
              r7 = Reflect.apply(r12, r13, [r7]);
              r7 = Reflect.apply(r10, r11, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 834:
              handler = 862;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 853:
              handler = 862;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 862:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 873:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 908; continue; }
              if (r3 === r4) { block = 896; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 896:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 908:
              handler = -1;
              throw r0;
            case 910:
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

  // F32082 · ?anon_0_
  function make32082(env) {
    return H.capture(function fn32082(arg1) {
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
              if (r0 === r4) { block = 1952; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1915; continue; }
              handler = 1904;
              r2 = r4;
              r1[6] = r4;
              r8 = r1[5];
              r5 = 0;
              if (r5 === r8) { block = 1750; continue; }
              r5 = 1;
              if (r5 === r8) { block = 689; continue; }
              if (r4 === r8) { block = 630; continue; }
              if (r6 === r8) { block = 475; continue; }
              r7 = 4;
              if (r7 === r8) { block = 322; continue; }
              r7 = 5;
              if (r7 === r8) { block = 214; continue; }
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r8 = r1[3];
              r8[10] = r0;
              r7 = r8[10];
              if (r7) { block = 173; continue; }
              r7 = r1[4];
              r10 = r7[0];
              r7 = r7[1];
              r9 = r7[5];
              r7 = void 0;
              r7 = Reflect.apply(r10, r7, [r9]);
              r10 = r7.LocalizedError;
              r9 = void 0;
              r20 = "bookmarks.error.assetUnavailable";
              r21 = r9;
              r7 = Reflect.construct(r10, [r20]);
              r7 = H.isObject(r7) ? r7 : r9;
              throw r7;
            case 173:
              handler = 1904;
              r7 = r8[10];
              r8[3] = r7;
              block = 978; continue;
            case 186:
              handler = 1904;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 205:
              handler = 1904;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 214:
              handler = 1904;
              if (r3 === r5) { block = 313; continue; }
              if (r3 === r4) { block = 294; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[10];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.ensureInlineImageFile;
              r7 = r7[3];
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = 6;
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 294:
              handler = 1904;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 313:
              handler = 1904;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 322:
              handler = 1904;
              if (r3 === r5) { block = 466; continue; }
              if (r3 === r4) { block = 447; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r7[7] = r0;
              r10 = r8[5];
              r8 = r7[2];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r7 = r7[7];
              r8 = r7.kind;
              r7 = "unsupported";
              if (r8 === r7) { block = 399; continue; }
              r8 = r1[3];
              r7 = r8[7];
              r7 = r7.url;
              r8[3] = r7;
              block = 838; continue;
            case 399:
              handler = 1904;
              r7 = r1[4];
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r7 = Reflect.apply(r8, r9, [r7]);
              r9 = r7.LocalizedError;
              r8 = void 0;
              r20 = "bookmarks.error.assetUnavailable";
              r21 = r8;
              r7 = Reflect.construct(r9, [r20]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 447:
              handler = 1904;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 466:
              handler = 1904;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 475:
              handler = 1904;
              if (r3 === r5) { block = 621; continue; }
              if (r3 === r4) { block = 602; continue; }
              r7 = r1[3];
              r7[6] = r0;
              r7 = r7[6];
              r7 = r7.uri;
              r8 = r1[3];
              if (r7) { block = 584; continue; }
              r7 = r1[4];
              r10 = r7[0];
              r7 = r7[1];
              r9 = r7[5];
              r7 = void 0;
              r7 = Reflect.apply(r10, r7, [r9]);
              r10 = r7.LocalizedError;
              r7 = r8[6];
              r11 = r7.phase;
              r7 = "bookmarks.error.assetUnavailable";
              r9 = "tooLarge";
              if (!(r11 === r9)) { block = 564; continue; }
              r7 = "bookmarks.error.tooLarge";
            case 564:
              handler = 1904;
              r9 = void 0;
              r21 = r9;
              r20 = r7;
              r7 = Reflect.construct(r10, [r20]);
              r7 = H.isObject(r7) ? r7 : r9;
              throw r7;
            case 584:
              handler = 1904;
              r7 = r8[6];
              r7 = r7.uri;
              r8[3] = r7;
              block = 785; continue;
            case 602:
              handler = 1904;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 621:
              handler = 1904;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 630:
              handler = 1904;
              if (r3 === r5) { block = 680; continue; }
              if (r3 === r4) { block = 661; continue; }
              if (!r0) { block = 1378; continue; }
              r8 = r1[3];
              r7 = r8[5];
              r8[3] = r7;
              block = 785; continue;
            case 661:
              handler = 1904;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 680:
              handler = 1904;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 689:
              handler = 1904;
              if (r3 === r5) { block = 1741; continue; }
              if (r3 === r4) { block = 1722; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r10 = r8[5];
              r9 = r7[2];
              r11 = void 0;
              r9 = Reflect.apply(r10, r11, [r9]);
              r9 = r7[0];
              r9 = r9.uri;
              r7[3] = r9;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[6];
              r8 = Reflect.apply(r9, r11, [r8]);
              r9 = r8.parseLocalImageUrl;
              r8 = r7[3];
              r8 = Reflect.apply(r9, r11, [r8]);
              r7[4] = r8;
              r7 = r7[4];
              if (r7) { block = 1319; continue; }
            case 785:
              handler = 1904;
              r7 = r1[3];
              r8 = r1[4];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[8];
              r12 = void 0;
              r8 = Reflect.apply(r9, r12, [r8]);
              r8 = r8.classifyAddress;
              r7 = r7[3];
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = "local";
              if (r8 === r7) { block = 1215; continue; }
            case 838:
              handler = 1904;
              r7 = r1[3];
              r7 = r7[0];
              r8 = r7.mediaType;
              if (r8) { block = 877; continue; }
              r7 = r1[3];
              r9 = r1[4];
              r10 = r9[7];
              r9 = r7[3];
              r7 = void 0;
              r8 = Reflect.apply(r10, r7, [r9]);
            case 877:
              handler = 1904;
              r7 = r1[3];
              r7[8] = r8;
              r7 = r7[0];
              r7 = r7.mediaType;
              if (r7) { block = 919; continue; }
              r7 = r1[3];
              r10 = r7[8];
              r9 = "image/png";
              r8 = "application/octet-stream";
              if (r10 === r8) { block = 930; continue; }
            case 919:
              handler = 1904;
              r8 = r1[3];
              r9 = r8[8];
              r7 = r8;
            case 930:
              handler = 1904;
              r8 = r1[4];
              r7[9] = r9;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[9];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r8 = r8.parseInlineImage;
              r7 = r7[3];
              r7 = Reflect.apply(r8, r10, [r7]);
              if (r7) { block = 1104; continue; }
            case 978:
              handler = 1904;
              r7 = r1[3];
              r8 = r1[4];
              r13 = r8[8];
              r9 = {};
              r19 = r7[0];
              r20 = r9;
              r8 = H.spread(r20, r19);
              r8 = r7[3];
              H.own(r9, "uri", r8);
              r7 = r7[0];
              r8 = r7.name;
              if (r8) { block = 1053; continue; }
              r7 = r1[3];
              r14 = r1[4];
              r16 = r14[6];
              r15 = r7[3];
              r14 = r7[9];
              r7 = void 0;
              r8 = Reflect.apply(r16, r7, [r15, r14]);
            case 1053:
              handler = 1904;
              r7 = r1[3];
              H.own(r9, "name", r8);
              r8 = r7[9];
              H.own(r9, "mediaType", r8);
              r8 = r7[2];
              r7 = void 0;
              r8 = Reflect.apply(r13, r7, [r9, r8]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 1104:
              handler = 1904;
              r7 = r1[3];
              r8 = r1[4];
              r9 = r8[8];
              r8 = {};
              r19 = r7[0];
              r20 = r8;
              r13 = H.spread(r20, r19);
              r13 = r7[3];
              H.own(r8, "uri", r13);
              r7 = r7[0];
              r13 = r7.name;
              if (r13) { block = 1155; continue; }
              r13 = "image";
            case 1155:
              handler = 1904;
              r7 = r1[3];
              H.own(r8, "name", r13);
              r13 = r7[9];
              H.own(r8, "mediaType", r13);
              r7 = r7[2];
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r7 = 5;
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1215:
              handler = 1904;
              r7 = r1[3];
              r8 = r1[4];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[8];
              r8 = Reflect.apply(r9, r12, [r8]);
              r10 = r8.resolveLocalAddress;
              r9 = r7[3];
              r7 = r7[1];
              r7 = r7.api;
              r8 = void 0;
              if (!r7) { block = 1273; continue; }
              r7 = r1[3];
              r8 = make36719(r7);
            case 1273:
              handler = 1904;
              r7 = r1[3];
              r7 = make36720(r7);
              r8 = Reflect.apply(r10, r12, [r9, r8, r7]);
              r7 = 4;
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1319:
              handler = 1904;
              r7 = r1[3];
              r8 = r1[4];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[7];
              r8 = Reflect.apply(r9, r11, [r8]);
              r9 = r8.peekLocalImageUri;
              r8 = r7[4];
              r8 = r8.id;
              r8 = Reflect.apply(r9, r11, [r8]);
              r7[5] = r8;
              r7 = r7[5];
              if (r7) { block = 1616; continue; }
            case 1378:
              handler = 1904;
              r7 = r1[3];
              r7 = r7[1];
              r7 = r7.api;
              if (r7) { block = 1444; continue; }
              r7 = r1[4];
              r9 = r7[0];
              r7 = r7[1];
              r8 = r7[5];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r9 = r7.LocalizedError;
              r8 = void 0;
              r20 = "bookmarks.error.assetUnavailable";
              r21 = r8;
              r7 = Reflect.construct(r9, [r20]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 1444:
              handler = 1904;
              r7 = r1[3];
              r8 = r1[4];
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[7];
              r14 = void 0;
              r9 = Reflect.apply(r10, r14, [r9]);
              r12 = r9.localImageResource;
              r10 = r12.forget;
              r9 = r7[4];
              r9 = r9.id;
              r9 = Reflect.apply(r10, r12, [r9]);
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[7];
              r8 = Reflect.apply(r9, r14, [r8]);
              r13 = r8.localImageResource;
              r12 = r13.ensure;
              r10 = r7[4];
              r8 = r7[1];
              r9 = r8.api;
              r7 = r7[2];
              r8 = null;
              r15 = r7 == r8;
              if (r15) { block = 1557; continue; }
              r14 = r7.signal;
            case 1557:
              handler = 1904;
              r7 = {signal: null, autoRetry: false};
              r7.signal = r14;
              r21 = r13;
              r20 = null;
              r19 = r10;
              r18 = r9;
              r17 = r7;
              r8 = Reflect.apply(r12, r21, [r20, r19, r18, r17]);
              r1[5] = r6;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1616:
              handler = 1904;
              r7 = r1[3];
              r8 = r1[4];
              r8 = r8[3];
              r8 = r8.default;
              r9 = r8.fs;
              r8 = r9.exists;
              r10 = globalThis;
              r10 = H.globalValue("decodeURIComponent");
              r14 = r7[5];
              r13 = r14.replace;
              r12 = "";
              r7 = new RegExp("^file:\\/\\/", "u");
              r7 = Reflect.apply(r13, r14, [r7, r12]);
              r7 = Reflect.apply(r10, r11, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1722:
              handler = 1904;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1741:
              handler = 1904;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 1750:
              handler = 1904;
              r5 = 1;
              if (r3 === r5) { block = 1895; continue; }
              if (r3 === r4) { block = 1876; continue; }
              r7 = env.p;
              r1[4] = r7;
              r8 = H.scope(null);
              r1[3] = r8;
              r7 = void 0;
              r8[1] = r7;
              r8[2] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 1809; continue; }
              r9 = {};
            case 1809:
              handler = 1904;
              r8[1] = r9;
              r9 = r1[2];
              r8[2] = r9;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r8[6] = r7;
              r8[7] = r7;
              r8[8] = r7;
              r8[9] = r7;
              r8[10] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 1876:
              handler = 1904;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1895:
              handler = 1904;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 1904:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 1915:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1950; continue; }
              if (r3 === r4) { block = 1938; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1938:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1950:
              handler = -1;
              throw r0;
            case 1952:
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

  // F32083 · ?anon_0_
  function make32083(env) {
    return H.capture(function fn32083(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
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
              if (r0 === r4) { block = 1092; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1055; continue; }
              handler = 1044;
              r2 = r4;
              r1[8] = r4;
              r7 = r1[7];
              r5 = 0;
              if (r5 === r7) { block = 201; continue; }
              r5 = 1;
              if (r5 === r7) { block = 154; continue; }
              if (r3 === r5) { block = 145; continue; }
              if (r3 === r4) { block = 126; continue; }
              r7 = r1[5];
              r7[6] = r0;
              r7 = r7[6];
              r8 = r7.uri;
              r1[4] = r8;
              r7 = null;
              if (!(r8 == r7)) { block = 109; continue; }
              r7 = "";
              r1[4] = r7;
            case 109:
              handler = 1044;
              r8 = r1[5];
              r7 = r1[4];
              r8[3] = r7;
              block = 845; continue;
            case 126:
              handler = 1044;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 145:
              handler = 1044;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 154:
              handler = 1044;
              if (r3 === r5) { block = 192; continue; }
              if (r3 === r4) { block = 173; continue; }
              if (r0) { block = 708; continue; }
              block = 622; continue;
            case 173:
              handler = 1044;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 192:
              handler = 1044;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 201:
              handler = 1044;
              r5 = 1;
              if (r3 === r5) { block = 1035; continue; }
              if (r3 === r4) { block = 1016; continue; }
              r8 = env.p;
              r1[6] = r8;
              r7 = H.scope(null);
              r1[5] = r7;
              r9 = r1[0];
              r7[0] = r9;
              r10 = r1[1];
              r13 = r1[2];
              r7[1] = r13;
              r11 = r1[3];
              r7[2] = r11;
              r11 = void 0;
              r7[3] = r11;
              r7[4] = r11;
              r7[5] = r11;
              r7[6] = r11;
              r12 = r9.uri;
              if (r12) { block = 346; continue; }
              r15 = r9.data;
              r14 = "";
              if (!r15) { block = 343; continue; }
              r19 = r9.mediaType;
              r18 = r9.data;
              r15 = globalThis;
              r15 = H.globalValue("HermesInternal");
              r17 = r15.concat;
              r16 = ";base64,";
              r15 = "data:";
              r14 = Reflect.apply(r17, r15, [r19, r16, r18]);
            case 343:
              handler = 1044;
              r12 = r14;
            case 346:
              handler = 1044;
              r7[3] = r12;
              r12 = r7[3];
              if (r12) { block = 845; continue; }
              r12 = r9.attachmentId;
              if (!r12) { block = 845; continue; }
              r12 = r13.api;
              if (!r12) { block = 845; continue; }
              r12 = {session: null, sessionId: null};
              r13 = r13.api;
              r13 = r13.session;
              r12.session = r13;
              r10 = r10.sessionId;
              r12.sessionId = r10;
              r7[4] = r12;
              r10 = {};
              r23 = r10;
              r22 = r9;
              r13 = H.spread(r23, r22);
              r9 = r9.attachmentId;
              H.own(r10, "attachmentId", r9);
              r7[5] = r10;
              r9 = r8[0];
              r7 = r8[1];
              r7 = r7[11];
              r7 = Reflect.apply(r9, r11, [r7]);
              r9 = r7.attachmentResource;
              r7 = r9.peek;
              r7 = Reflect.apply(r7, r9, [r12, r10]);
              r9 = null;
              r10 = r7 == r9;
              r12 = void 0;
              if (r10) { block = 495; continue; }
              r12 = r7.phase;
            case 495:
              handler = 1044;
              r10 = "missing";
              if (r12 === r10) { block = 622; continue; }
              r10 = r7 == r9;
              r9 = void 0;
              if (r10) { block = 517; continue; }
              r9 = r7.uri;
            case 517:
              handler = 1044;
              if (!r9) { block = 708; continue; }
              r8 = r8[3];
              r8 = r8.default;
              r9 = r8.fs;
              r8 = r9.exists;
              r10 = globalThis;
              r10 = H.globalValue("decodeURIComponent");
              r14 = r7.uri;
              r13 = r14.replace;
              r12 = "";
              r7 = new RegExp("^file:\\/\\/", "u");
              r7 = Reflect.apply(r13, r14, [r7, r12]);
              r7 = Reflect.apply(r10, r11, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 622:
              handler = 1044;
              r5 = r1[5];
              r9 = r1[6];
              r8 = r9[0];
              r7 = r9[1];
              r7 = r7[11];
              r11 = void 0;
              r7 = Reflect.apply(r8, r11, [r7]);
              r8 = r7.attachmentResource;
              r7 = r8.forget;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[11];
              r9 = Reflect.apply(r10, r11, [r9]);
              r11 = r9.attachmentResource;
              r10 = r11.key;
              r9 = r5[4];
              r5 = r5[5];
              r5 = Reflect.apply(r10, r11, [r9, r5]);
              r5 = Reflect.apply(r7, r8, [r5]);
            case 708:
              handler = 1044;
              r5 = r1[5];
              r7 = r1[6];
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[11];
              r12 = void 0;
              r7 = Reflect.apply(r8, r12, [r7]);
              r11 = r7.attachmentResource;
              r10 = r11.ensure;
              r9 = r5[4];
              r8 = r5[5];
              r7 = r5[1];
              r7 = r7.api;
              r5 = r5[2];
              r13 = null;
              r13 = r5 == r13;
              if (r13) { block = 782; continue; }
              r12 = r5.signal;
            case 782:
              handler = 1044;
              r5 = {signal: null, autoRetry: false};
              r5.signal = r12;
              r24 = r11;
              r23 = r9;
              r22 = r8;
              r21 = r7;
              r20 = r5;
              r7 = Reflect.apply(r10, r24, [r23, r22, r21, r20]);
              r1[7] = r4;
              r5 = 1;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 845:
              handler = 1044;
              r5 = r1[5];
              r8 = r5[3];
              r7 = r1[6];
              if (r8) { block = 906; continue; }
              r10 = r7[0];
              r8 = r7[1];
              r9 = r8[5];
              r8 = void 0;
              r8 = Reflect.apply(r10, r8, [r9]);
              r10 = r8.LocalizedError;
              r9 = void 0;
              r23 = "bookmarks.error.assetUnavailable";
              r24 = r9;
              r8 = Reflect.construct(r10, [r23]);
              r8 = H.isObject(r8) ? r8 : r9;
              throw r8;
            case 906:
              handler = 1044;
              r10 = r7[10];
              r9 = {uri: null, name: null, mediaType: null, width: null, height: null};
              r7 = r5[3];
              r9.uri = r7;
              r7 = r5[0];
              r7 = r7.name;
              r9.name = r7;
              r7 = r5[0];
              r7 = r7.mediaType;
              r9.mediaType = r7;
              r7 = r5[0];
              r7 = r7.width;
              r9.width = r7;
              r7 = r5[0];
              r7 = r7.height;
              r9.height = r7;
              r8 = r5[1];
              r7 = r5[2];
              r5 = void 0;
              r7 = Reflect.apply(r10, r5, [r9, r8, r7]);
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 1016:
              handler = 1044;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1035:
              handler = 1044;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 1044:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[8] = r6;
              throw r5;
            case 1055:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1090; continue; }
              if (r3 === r4) { block = 1078; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1078:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1090:
              handler = -1;
              throw r0;
            case 1092:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F32084 · ?anon_0_
  function make32084(env) {
    return H.capture(function fn32084(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[29];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2447; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r30 = r2;
              r7 = 3;
              r29 = 4;
              r28 = 6;
              r27 = 8;
              r26 = 9;
              r5 = 1;
              r25 = 0;
              r24 = void 0;
              r23 = "plain";
              r22 = 10;
              r21 = null;
              r20 = "bookmarks.error.assetUnavailable";
              r19 = 5;
              r18 = env.p;
              r17 = 7;
              r16 = "iterator.next() did not return an object";
              r15 = Symbol;
              r14 = "iterator is not an object";
              r13 = globalThis;
              r12 = "iterator.return() did not return an object";
              r11 = "return";
              r10 = "iterator.throw() did not return an object";
              r9 = "throw";
              r8 = 11;
              if (r30 === r7) { block = 2413; continue; }
            case 120:
              handler = 2326;
              r2 = r4;
              r1[29] = r4;
              r30 = r1[28];
              switch (r30) {
                case 0: block = 1490; break;
                case 1: block = 806; break;
                case 2: block = 786; break;
                case 3: block = 721; break;
                case 4: block = 701; break;
                case 5: block = 636; break;
                case 6: block = 616; break;
                case 7: block = 444; break;
                case 8: block = 329; break;
                case 9: block = 309; break;
                case 10: block = 149; break;
                default: block = 1641;
              }
              continue;
            case 149:
              handler = 2326;
              if (r3 === r5) { block = 300; continue; }
              if (r3 === r4) { block = 270; continue; }
              r30 = r1[24];
              r31 = r1[23];
              r30[11] = r0;
              r32 = r30[5];
              r1[19] = r32;
              r32 = r31[8];
              r31 = {name: null, uri: null, mediaType: null};
              r33 = r30[10];
              r33 = r33.name;
              r31.name = r33;
              r33 = r30[11];
              r33 = r33.uri;
              r31.uri = r33;
              r33 = r30[11];
              r33 = r33.mediaType;
              r31.mediaType = r33;
              r30 = r30[2];
              r31 = Reflect.apply(r32, r24, [r31, r30]);
              r1[28] = r8;
              r2 = r5;
              r1[29] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 270:
              handler = 2326;
              r1[26] = r25;
              r30 = r1[14];
              H.close(r30, false);
              r2 = r7;
              r1[29] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 300:
              handler = 2326;
              r2 = r7;
              r1[29] = r7;
              throw r0;
            case 309:
              handler = 2326;
              r30 = r1[27];
              r6 = r30;
              r1[26] = r25;
              r31 = r1[14];
              H.close(r31, true);
              throw r30;
            case 329:
              handler = 2326;
              r46 = r1[21];
              r32 = r1[27];
              r6 = r32;
              r1[26] = r7;
              r45 = r9;
              r31 = H.method(r46, r45);
              if (r31 === r24) { block = 404; continue; }
              r30 = r1[21];
              r30 = Reflect.apply(r31, r30, [r32]);
              r46 = r30;
              r45 = r10;
              r31 = H.verify(r46, r45);
              r31 = r30.done;
              if (r31) { block = 395; continue; }
              r1[28] = r17;
              r2 = r5;
              r1[29] = r5;
              handler = -1;
              return r30;
            case 395:
              handler = 2326;
              r1[13] = r30;
              block = 1387; continue;
            case 404:
              handler = 2326;
              r46 = r1[21];
              r45 = r11;
              r31 = H.method(r46, r45);
              if (r31 === r24) { block = 434; continue; }
              r30 = r1[21];
              r46 = Reflect.apply(r31, r30, []);
              r45 = r12;
              r30 = H.verify(r46, r45);
            case 434:
              handler = 2326;
              r46 = "yield* delegate must have a .throw() method";
              r30 = H.invalid(r46);
            case 444:
              handler = 2326;
              r1[26] = r29;
              if (r3 === r5) { block = 607; continue; }
              r1[12] = r0;
              if (r3 === r4) { block = 475; continue; }
              r1[26] = r7;
              r32 = r0;
              block = 1339; continue;
            case 475:
              handler = 2326;
              r1[12] = r0;
              r1[26] = r7;
              r46 = r1[21];
              r45 = r11;
              r33 = H.method(r46, r45);
              if (r33 === r24) { block = 577; continue; }
              r31 = r1[21];
              r30 = r1[12];
              r30 = Reflect.apply(r33, r31, [r30]);
              r46 = r30;
              r45 = r12;
              r31 = H.verify(r46, r45);
              r31 = r30.done;
              if (r31) { block = 542; continue; }
              r1[28] = r17;
              r2 = r5;
              r1[29] = r5;
              handler = -1;
              return r30;
            case 542:
              handler = 2326;
              r31 = r30.value;
              r1[26] = r25;
              r30 = r1[10];
              H.close(r30, false);
              r2 = r7;
              r1[29] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r31;
              return r30;
            case 577:
              handler = 2326;
              r1[26] = r25;
              r30 = r1[10];
              H.close(r30, false);
              r2 = r7;
              r1[29] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 607:
              handler = 2326;
              r2 = r7;
              r1[29] = r7;
              throw r0;
            case 616:
              handler = 2326;
              r30 = r1[27];
              r6 = r30;
              r1[26] = r25;
              r31 = r1[10];
              H.close(r31, true);
              throw r30;
            case 636:
              handler = 2326;
              if (r3 === r5) { block = 692; continue; }
              if (r3 === r4) { block = 662; continue; }
              r30 = r1[22];
              r30 = Reflect.apply(r30, r24, [r0]);
              r1[26] = r25;
              block = 1060; continue;
            case 662:
              handler = 2326;
              r1[26] = r25;
              r30 = r1[7];
              H.close(r30, false);
              r2 = r7;
              r1[29] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 692:
              handler = 2326;
              r2 = r7;
              r1[29] = r7;
              throw r0;
            case 701:
              handler = 2326;
              r30 = r1[27];
              r6 = r30;
              r1[26] = r25;
              r31 = r1[7];
              H.close(r31, true);
              throw r30;
            case 721:
              handler = 2326;
              if (r3 === r5) { block = 777; continue; }
              if (r3 === r4) { block = 747; continue; }
              r30 = r1[25];
              r30 = Reflect.apply(r30, r24, [r0]);
              r1[26] = r25;
              block = 914; continue;
            case 747:
              handler = 2326;
              r1[26] = r25;
              r30 = r1[5];
              H.close(r30, false);
              r2 = r7;
              r1[29] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 777:
              handler = 2326;
              r2 = r7;
              r1[29] = r7;
              throw r0;
            case 786:
              handler = 2326;
              r30 = r1[27];
              r6 = r30;
              r1[26] = r25;
              r31 = r1[5];
              H.close(r31, true);
              throw r30;
            case 806:
              handler = 2326;
              if (r3 === r5) { block = 1481; continue; }
              if (r3 === r4) { block = 1462; continue; }
              r30 = r1[24];
              r31 = [];
              r30[3] = r31;
              r31 = H.globalValue("Map");
              r33 = void 0;
              r47 = r33;
              r31 = Reflect.construct(r31, []);
              r31 = H.isObject(r31) ? r31 : r33;
              r30[4] = r31;
              r31 = make36721(r30);
              r30[5] = r31;
              r30 = r30[0];
              r30 = r30.assets;
              r1[3] = r30;
              if (!(r30 == r21)) { block = 892; continue; }
              r30 = [];
              r1[3] = r30;
            case 892:
              handler = 2326;
              r30 = r1[3];
              r1[6] = r30;
              r31 = r30;
              r30 = H.begin(r31);
              r1[6] = r31;
              r1[5] = r30;
            case 914:
              handler = 2326;
              r31 = r1[6];
              r30 = r1[5];
              step = H.next(r30); if (step) { r33 = step.value; } else { r30 = r33 = void 0; };
              r1[5] = r30;
              if (r30 === r24) { block = 1008; continue; }
              r30 = r1[24];
              r31 = r1[23];
              r1[26] = r5;
              r30[6] = r33;
              r33 = r30[5];
              r1[25] = r33;
              r34 = r31[10];
              r33 = r30[6];
              r31 = r30[1];
              r30 = r30[2];
              r31 = Reflect.apply(r34, r24, [r33, r31, r30]);
              r1[28] = r7;
              r2 = r5;
              r1[29] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 1008:
              handler = 2326;
              r30 = r1[24];
              r30 = r30[1];
              r30 = r30.images;
              r1[4] = r30;
              if (!(r30 == r21)) { block = 1038; continue; }
              r30 = [];
              r1[4] = r30;
            case 1038:
              handler = 2326;
              r30 = r1[4];
              r1[8] = r30;
              r31 = r30;
              r30 = H.begin(r31);
              r1[8] = r31;
              r1[7] = r30;
            case 1060:
              handler = 2326;
              r31 = r1[8];
              r30 = r1[7];
              step = H.next(r30); if (step) { r33 = step.value; } else { r30 = r33 = void 0; };
              r1[7] = r30;
              if (r30 === r24) { block = 1157; continue; }
              r30 = r1[24];
              r31 = r1[23];
              r1[26] = r4;
              r30[7] = r33;
              r33 = r30[5];
              r1[22] = r33;
              r35 = r31[12];
              r46 = r30[7];
              r45 = r30[0];
              r44 = r30[1];
              r43 = r30[2];
              r47 = void 0;
              r31 = Reflect.apply(r35, r47, [r46, r45, r44, r43]);
              r1[28] = r19;
              r2 = r5;
              r1[29] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 1157:
              handler = 2326;
              r30 = r1[24];
              r31 = make36722(r30);
              r30[8] = r31;
              r30 = r30[0];
              r30 = r30.format;
              if (r30 === r23) { block = 1231; continue; }
              r30 = r1[24];
              r31 = r1[23];
              r33 = r31[0];
              r31 = r31[1];
              r31 = r31[0];
              r31 = Reflect.apply(r33, r24, [r31]);
              r31 = r31.bookmarkImageRefs;
              r30 = r30[0];
              r30 = r30.text;
              r30 = Reflect.apply(r31, r24, [r30]);
              block = 1235; continue;
            case 1231:
              handler = 2326;
              r30 = [];
            case 1235:
              handler = 2326;
              r1[11] = r30;
              r31 = r30;
              r30 = H.begin(r31);
              r1[11] = r31;
              r1[10] = r30;
            case 1253:
              handler = 2326;
              r31 = r1[11];
              r30 = r1[10];
              step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
              r1[10] = r30;
              if (r30 === r24) { block = 1405; continue; }
              r30 = r1[24];
              r1[26] = r7;
              r30[9] = r31;
              r30 = r30[8];
              r31 = Reflect.apply(r30, r24, []);
              r30 = r15.iterator;
              r30 = r31[r30];
              r30 = Reflect.apply(r30, r31, []);
              r1[21] = r30;
              r46 = r30;
              r45 = r14;
              r31 = H.verify(r46, r45);
              r30 = r30.next;
              r1[20] = r30;
              r1[12] = r24;
              r32 = void 0;
            case 1339:
              handler = 2326;
              r31 = r1[20];
              r30 = r1[21];
              r30 = Reflect.apply(r31, r30, [r32]);
              r46 = r30;
              r45 = r16;
              r31 = H.verify(r46, r45);
              r1[13] = r30;
              r31 = r30.done;
              if (r31) { block = 1387; continue; }
              r1[28] = r17;
              r2 = r5;
              r1[29] = r5;
              handler = -1;
              return r30;
            case 1387:
              handler = 2326;
              r30 = r1[13];
              r30 = r30.value;
              r1[26] = r25;
              block = 1253; continue;
            case 1405:
              handler = 2326;
              r30 = r1[24];
              r30 = r30[1];
              r30 = r30.files;
              r1[9] = r30;
              if (!(r30 == r21)) { block = 1435; continue; }
              r30 = [];
              r1[9] = r30;
            case 1435:
              handler = 2326;
              r30 = r1[9];
              r1[15] = r30;
              r31 = r30;
              r30 = H.begin(r31);
              r1[15] = r31;
              r1[14] = r30;
              block = 1668; continue;
            case 1462:
              handler = 2326;
              r2 = r7;
              r1[29] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 1481:
              handler = 2326;
              r2 = r7;
              r1[29] = r7;
              throw r0;
            case 1490:
              handler = 2326;
              if (r3 === r5) { block = 1632; continue; }
              if (r3 === r4) { block = 1613; continue; }
              r1[23] = r18;
              r30 = H.scope(r18);
              r1[24] = r30;
              r30[1] = r24;
              r30[2] = r24;
              r31 = r1[0];
              r30[0] = r31;
              r31 = r1[1];
              if (!(r31 === r24)) { block = 1542; continue; }
              r31 = {};
            case 1542:
              handler = 2326;
              r30[1] = r31;
              r31 = r1[2];
              r30[2] = r31;
              r30[3] = r24;
              r30[4] = r24;
              r30[5] = r24;
              r30[6] = r24;
              r30[7] = r24;
              r30[8] = r24;
              r30[9] = r24;
              r30[10] = r24;
              r30[11] = r24;
              r1[28] = r5;
              r2 = r5;
              r1[29] = r5;
              handler = -1;
              r30 = {value: void 0, done: false};
              return r30;
            case 1613:
              handler = 2326;
              r2 = r7;
              r1[29] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 1632:
              handler = 2326;
              r2 = r7;
              r1[29] = r7;
              throw r0;
            case 1641:
              handler = 2326;
              if (r3 === r5) { block = 2317; continue; }
              if (r3 === r4) { block = 2287; continue; }
              r30 = r1[19];
              r30 = Reflect.apply(r30, r24, [r0]);
              r1[26] = r25;
            case 1668:
              handler = 2326;
              r31 = r1[15];
              r30 = r1[14];
              step = H.next(r30); if (step) { r32 = step.value; } else { r30 = r32 = void 0; };
              r1[14] = r30;
              if (r30 === r24) { block = 2097; continue; }
              r30 = r1[24];
              r31 = r1[23];
              r1[26] = r19;
              r30[10] = r32;
              r32 = r31[5];
              r31 = r30[2];
              r31 = Reflect.apply(r32, r24, [r31]);
              r30 = r30[1];
              r30 = r30.api;
              if (r30) { block = 1779; continue; }
              r30 = r1[23];
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[5];
              r30 = Reflect.apply(r31, r24, [r30]);
              r30 = r30.LocalizedError;
              r31 = void 0;
              r47 = r31;
              r46 = r20;
              r30 = Reflect.construct(r30, [r46]);
              r30 = H.isObject(r30) ? r30 : r31;
              throw r30;
            case 1779:
              handler = 2326;
              r30 = r1[24];
              r31 = r1[23];
              r32 = r31[0];
              r31 = r31[1];
              r31 = r31[13];
              r31 = Reflect.apply(r32, r24, [r31]);
              r36 = r31.fetchDeliverableFile;
              r31 = r30[1];
              r35 = r31.api;
              r31 = r30[0];
              r34 = r31.sessionId;
              r33 = {};
              r45 = r30[10];
              r46 = r33;
              r31 = H.spread(r46, r45);
              r30 = r30[10];
              r30 = r30.kind;
              r1[16] = r30;
              if (!(r30 == r21)) { block = 1907; continue; }
              r30 = r1[24];
              r31 = r1[23];
              r32 = r31[0];
              r31 = r31[1];
              r31 = r31[15];
              r31 = Reflect.apply(r32, r24, [r31]);
              r31 = r31.deliverableKindOf;
              r30 = r30[10];
              r30 = r30.name;
              r30 = Reflect.apply(r31, r24, [r30]);
              r1[16] = r30;
            case 1907:
              handler = 2326;
              r30 = r1[24];
              r31 = r1[16];
              H.own(r33, "kind", r31);
              r30 = r30[10];
              r30 = r30.presentation;
              r1[17] = r30;
              if (!(r30 == r21)) { block = 1957; continue; }
              r30 = r1[24];
              r30 = r30[0];
              r30 = r30.messageId;
              r1[17] = r30;
            case 1957:
              handler = 2326;
              r30 = r1[24];
              r31 = r1[17];
              H.own(r33, "presentation", r31);
              r31 = r30[2];
              r32 = r31 == r21;
              r30 = void 0;
              if (r32) { block = 1990; continue; }
              r30 = r31.onProgress;
            case 1990:
              handler = 2326;
              r1[18] = r30;
              if (!(r30 == r21)) { block = 2007; continue; }
              r30 = make36723(r24);
              r1[18] = r30;
            case 2007:
              handler = 2326;
              r30 = r1[24];
              r32 = r1[18];
              r31 = r30[1];
              r31 = r31.text;
              r37 = r30[2];
              r38 = r37 == r21;
              r30 = void 0;
              if (r38) { block = 2042; continue; }
              r30 = r37.signal;
            case 2042:
              handler = 2326;
              r47 = void 0;
              r46 = r35;
              r45 = r34;
              r44 = r33;
              r43 = r32;
              r42 = r31;
              r41 = void 0;
              r40 = void 0;
              r39 = r30;
              r31 = Reflect.apply(r36, r47, [r46, r45, r44, r43, r42, r41, r40, r39]);
              r1[28] = r22;
              r2 = r5;
              r1[29] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 2097:
              handler = 2326;
              r30 = r1[24];
              r31 = r1[23];
              r32 = r31[5];
              r31 = r30[2];
              r31 = Reflect.apply(r32, r24, [r31]);
              r31 = {};
              r45 = r30[0];
              r46 = r31;
              r32 = H.spread(r46, r45);
              r30 = r30[0];
              r30 = r30.format;
              if (r30 === r23) { block = 2198; continue; }
              r30 = r1[24];
              r32 = r1[23];
              r33 = r32[0];
              r32 = r32[1];
              r32 = r32[0];
              r32 = Reflect.apply(r33, r24, [r32]);
              r33 = r32.rewriteBookmarkImages;
              r32 = r30[0];
              r32 = r32.text;
              r30 = make36724(r30);
              r32 = Reflect.apply(r33, r24, [r32, r30]);
              block = 2211; continue;
            case 2198:
              handler = 2326;
              r30 = r1[24];
              r30 = r30[0];
              r32 = r30.text;
            case 2211:
              handler = 2326;
              r30 = r1[24];
              H.own(r31, "text", r32);
              r30 = r30[3];
              r30 = r30.length;
              if (r30) { block = 2237; continue; }
              r30 = {};
              block = 2258; continue;
            case 2237:
              handler = 2326;
              r33 = r1[24];
              r32 = {assets: null};
              r33 = r33[3];
              r32.assets = r33;
              r30 = r32;
            case 2258:
              handler = 2326;
              r46 = r31;
              r45 = r30;
              r30 = H.spread(r46, r45);
              r2 = r7;
              r1[29] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r31;
              return r30;
            case 2287:
              handler = 2326;
              r1[26] = r25;
              r30 = r1[14];
              H.close(r30, false);
              r2 = r7;
              r1[29] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 2317:
              handler = 2326;
              r2 = r7;
              r1[29] = r7;
              throw r0;
            case 2326:
              handler = -1;
              r30 = caught;
              r6 = r30;
              r1[27] = r30;
              r30 = r1[26];
              if (r25 === r30) { block = 2404; continue; }
              if (r5 === r30) { block = 2395; continue; }
              if (r4 === r30) { block = 2386; continue; }
              if (r7 === r30) { block = 2377; continue; }
              if (r29 === r30) { block = 2368; continue; }
              r1[28] = r26;
              block = 120; continue;
            case 2368:
              handler = -1;
              r1[28] = r27;
              block = 120; continue;
            case 2377:
              handler = -1;
              r1[28] = r28;
              block = 120; continue;
            case 2386:
              handler = -1;
              r1[28] = r29;
              block = 120; continue;
            case 2395:
              handler = -1;
              r1[28] = r4;
              block = 120; continue;
            case 2404:
              handler = -1;
              r2 = r7;
              r1[29] = r7;
              throw r6;
            case 2413:
              handler = -1;
              if (r3 === r5) { block = 2445; continue; }
              if (r3 === r4) { block = 2433; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2433:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2445:
              handler = -1;
              throw r0;
            case 2447:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[29] = r0;
              r46 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r46);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32085 · ?anon_0_
  function make32085(env) {
    return H.capture(function fn32085(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 602; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 565; continue; }
              handler = 554;
              r2 = r4;
              r1[9] = r4;
              r7 = r1[8];
              r5 = 0;
              if (r5 === r7) { block = 418; continue; }
              r5 = 1;
              if (r3 === r5) { block = 409; continue; }
              if (r3 === r4) { block = 390; continue; }
              r5 = r1[6];
              r5[3] = r0;
              r5 = r5[1];
              r5 = r5.sourceUri;
              r1[4] = r5;
              r7 = null;
              if (!(r5 == r7)) { block = 121; continue; }
              r5 = r1[6];
              r5 = r5[1];
              r5 = r5.uri;
              r1[4] = r5;
            case 121:
              handler = 554;
              r5 = r1[6];
              r8 = r1[7];
              r9 = r1[4];
              r5[4] = r9;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[9];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.inlineImageCacheName;
              r5 = r5[4];
              r5 = Reflect.apply(r8, r9, [r5]);
              r1[5] = r5;
              if (!(r5 == r7)) { block = 222; continue; }
              r5 = r1[6];
              r10 = r5[4];
              r8 = r10.replace;
              r7 = "$1";
              r5 = new RegExp("^.*\\/(dsh-(?:attachments|local-images|inline-images|deliverables|agent|chat-images)\\/)", "u");
              r5 = Reflect.apply(r8, r10, [r5, r7]);
              r1[5] = r5;
            case 222:
              handler = 554;
              r5 = r1[6];
              r7 = r1[7];
              r8 = r1[5];
              r5[5] = r8;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[16];
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.addBookmark;
              r7 = {};
              r14 = r5[0];
              r15 = r7;
              r10 = H.spread(r15, r14);
              r10 = "image";
              H.own(r7, "kind", r10);
              r10 = "";
              H.own(r7, "text", r10);
              r10 = r5[1];
              r10 = r10.name;
              H.own(r7, "title", r10);
              r11 = r5[3];
              r10 = [];
              r10[0] = r11;
              H.own(r7, "assets", r10);
              r12 = r5[5];
              r10 = globalThis;
              r10 = H.globalValue("HermesInternal");
              r11 = r10.concat;
              r10 = "image:";
              r10 = Reflect.apply(r11, r10, [r12]);
              H.own(r7, "captureKey", r10);
              r5 = r5[2];
              r7 = Reflect.apply(r8, r9, [r7, r5]);
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 390:
              handler = 554;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 409:
              handler = 554;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 418:
              handler = 554;
              r5 = 1;
              if (r3 === r5) { block = 545; continue; }
              if (r3 === r4) { block = 526; continue; }
              r7 = env.p;
              r1[7] = r7;
              r12 = H.scope(null);
              r1[6] = r12;
              r8 = r1[0];
              r12[0] = r8;
              r11 = r1[1];
              r12[1] = r11;
              r10 = r1[2];
              r9 = r1[3];
              r12[2] = r9;
              r8 = void 0;
              r12[3] = r8;
              r12[4] = r8;
              r12[5] = r8;
              r7 = r7[10];
              r7 = Reflect.apply(r7, r8, [r11, r10, r9]);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 526:
              handler = 554;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 545:
              handler = 554;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 554:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[9] = r6;
              throw r5;
            case 565:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 600; continue; }
              if (r3 === r4) { block = 588; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 588:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 600:
              handler = -1;
              throw r0;
            case 602:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F32086 · ?anon_0_
  function make32086(env) {
    return H.capture(function fn32086(arg1, arg2) {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1239; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1202; continue; }
              handler = 1191;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r5 = 0;
              if (r5 === r7) { block = 977; continue; }
              r5 = 1;
              if (r5 === r7) { block = 938; continue; }
              if (r4 === r7) { block = 168; continue; }
              if (r6 === r7) { block = 126; continue; }
              if (r3 === r5) { block = 117; continue; }
              if (r3 === r4) { block = 98; continue; }
              r7 = r1[4];
              r7[4] = r0;
              block = 580; continue;
            case 98:
              handler = 1191;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 117:
              handler = 1191;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 126:
              handler = 1191;
              if (r3 === r5) { block = 159; continue; }
              r8 = r0;
              if (!(r3 === r4)) { block = 565; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 159:
              handler = 1191;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 168:
              handler = 1191;
              if (r3 === r5) { block = 929; continue; }
              if (r3 === r4) { block = 910; continue; }
              r7 = r1[4];
              r7[3] = r0;
              r10 = {};
              r9 = r7[0];
              r19 = r9.source;
              r20 = r10;
              r9 = H.spread(r20, r19);
              r9 = "file";
              H.own(r10, "kind", r9);
              r9 = "";
              H.own(r10, "text", r9);
              r11 = r7[3];
              r11 = r11.name;
              H.own(r10, "title", r11);
              r12 = r7[3];
              r11 = [];
              r11[0] = r12;
              H.own(r10, "assets", r11);
              r7 = r7[0];
              r11 = r7.captureKey;
              r1[2] = r11;
              r7 = null;
              if (!(r11 == r7)) { block = 389; continue; }
              r7 = r1[4];
              r11 = r7[0];
              r11 = r11.source;
              r15 = r11.messageId;
              r11 = r7[3];
              r18 = r11.name;
              r7 = r7[3];
              r13 = r7.uri;
              r12 = r13.replace;
              r11 = "$1";
              r7 = new RegExp("^.*\\/(dsh-(?:deliverables|agent)\\/)", "u");
              r16 = Reflect.apply(r12, r13, [r7, r11]);
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r12 = r7.concat;
              r11 = ":";
              r21 = "file:";
              r20 = r15;
              r19 = r11;
              r17 = r11;
              r7 = Reflect.apply(r12, r21, [r20, r19, r18, r17, r16]);
              r1[2] = r7;
            case 389:
              handler = 1191;
              r7 = r1[4];
              r11 = r1[2];
              H.own(r10, "captureKey", r11);
              r7[4] = r10;
              r11 = new RegExp("\\.(?:md|markdown)$", "iu");
              r10 = r11.test;
              r7 = r7[3];
              r7 = r7.name;
              r7 = Reflect.apply(r10, r11, [r7]);
              if (!r7) { block = 580; continue; }
              r7 = r1[4];
              r7 = r7[3];
              r11 = r7.uri;
              r10 = r11.startsWith;
              r7 = "file://";
              r10 = Reflect.apply(r10, r11, [r7]);
              r7 = r1[4];
              if (r10) { block = 493; continue; }
              r10 = r7[3];
              r10 = r10.uri;
              block = 530; continue;
            case 493:
              handler = 1191;
              r11 = globalThis;
              r12 = H.globalValue("decodeURIComponent");
              r7 = r7[3];
              r13 = r7.uri;
              r11 = r13.slice;
              r7 = 7;
              r11 = Reflect.apply(r11, r13, [r7]);
              r7 = void 0;
              r10 = Reflect.apply(r12, r7, [r11]);
            case 530:
              handler = 1191;
              r7 = r1[4];
              r7[5] = r10;
              r11 = r7[5];
              r10 = r11.startsWith;
              r7 = "/";
              r7 = Reflect.apply(r10, r11, [r7]);
              r8 = r9;
              if (r7) { block = 839; continue; }
            case 565:
              handler = 1191;
              r7 = r1[4];
              r7[6] = r8;
              r8 = r7[6];
              if (r8) { block = 646; continue; }
            case 580:
              handler = 1191;
              r8 = r1[4];
              r9 = r1[5];
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[16];
              r11 = void 0;
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.addBookmark;
              r9 = r8[4];
              r8 = r8[1];
              r9 = Reflect.apply(r10, r11, [r9, r8]);
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 646:
              handler = 1191;
              r8 = r1[5];
              r11 = r8[14];
              r10 = {};
              r19 = r7[4];
              r20 = r10;
              r8 = H.spread(r20, r19);
              r8 = r7[6];
              H.own(r10, "text", r8);
              r8 = "markdown";
              H.own(r10, "format", r8);
              r9 = {};
              r8 = r7[0];
              r19 = r8.context;
              r20 = r9;
              r8 = H.spread(r20, r19);
              r7 = r7[0];
              r13 = r7.context;
              r12 = null;
              r14 = r13 == r12;
              r8 = void 0;
              r7 = void 0;
              if (r14) { block = 735; continue; }
              r7 = r13.documentPath;
            case 735:
              handler = 1191;
              r1[3] = r7;
              if (!(r7 == r12)) { block = 784; continue; }
              r7 = r1[4];
              r7 = r7[0];
              r7 = r7.source;
              r13 = r7.sourceKind;
              r12 = "local";
              r7 = void 0;
              if (!(r13 === r12)) { block = 780; continue; }
              r12 = r1[4];
              r7 = r12[5];
            case 780:
              handler = 1191;
              r1[3] = r7;
            case 784:
              handler = 1191;
              r7 = r1[4];
              r12 = r1[3];
              H.own(r9, "documentPath", r12);
              r7 = r7[1];
              r8 = Reflect.apply(r11, r8, [r10, r9, r7]);
              r7 = 4;
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 839:
              handler = 1191;
              r7 = r1[4];
              r8 = r1[5];
              r8 = r8[3];
              r8 = r8.default;
              r10 = r8.fs;
              r9 = r10.readFile;
              r8 = r7[5];
              r7 = "utf8";
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r1[6] = r6;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 910:
              handler = 1191;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 929:
              handler = 1191;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 938:
              handler = 1191;
              if (r3 === r5) { block = 968; continue; }
              r10 = r0;
              if (!(r3 === r4)) { block = 1064; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 968:
              handler = 1191;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 977:
              handler = 1191;
              r5 = 1;
              if (r3 === r5) { block = 1182; continue; }
              if (r3 === r4) { block = 1163; continue; }
              r7 = env.p;
              r1[5] = r7;
              r9 = H.scope(null);
              r1[4] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r7 = r1[1];
              r9[1] = r7;
              r7 = void 0;
              r9[2] = r7;
              r9[3] = r7;
              r9[4] = r7;
              r9[5] = r7;
              r9[6] = r7;
              r7 = r8.full;
              if (r7) { block = 1126; continue; }
              r10 = r8.asset;
            case 1064:
              handler = 1191;
              r7 = r1[4];
              r9 = r1[5];
              r7[2] = r10;
              r11 = r9[8];
              r10 = r7[2];
              r9 = r7[1];
              r7 = void 0;
              r9 = Reflect.apply(r11, r7, [r10, r9]);
              r1[6] = r4;
              r7 = 1;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 1126:
              handler = 1191;
              r7 = r8.full;
              r7 = Reflect.apply(r7, r8, []);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1163:
              handler = 1191;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1182:
              handler = 1191;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 1191:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 1202:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1237; continue; }
              if (r3 === r4) { block = 1225; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1225:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1237:
              handler = -1;
              throw r0;
            case 1239:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F36719
  function make36719(env) {
    return H.capture(function fn36719() {
      const value = env[1];
      const get_api = value.api;
      return get_api.session;
    }, env);
  }

  // F36720
  function make36720(env) {
    return H.capture(function fn36720() {
      var r0, r1, r2, r3, r4;
      r3 = env;
      r4 = r3[2];
      r0 = null;
      r2 = r4 == r0;
      r3 = void 0;
      if (!(r2)) {
        r4 = r4.signal;
        r0 = r4 == r0;
        r3 = void 0;
        if (!(r0)) {
          r3 = r4.aborted;
        }
      }
      r0 = !r3;
      return r0;
    }, env);
  }

  // F36721 · push
  function make36721(env) {
    return H.capture(function push(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = H.scope(null);
      r0 = arg1;
      r2[0] = r0;
      r4 = r1[3];
      r3 = r4.some;
      r2 = make38310(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      if (!(r2)) {
        r2 = r1[3];
        r1 = r2.push;
        r1 = Reflect.apply(r1, r2, [r0]);
      }
      return r0;
    }, env);
  }

  // F36722 · _loop
  function make36722(env) {
    return H.capture(function _loop() {
      const scope = H.scope(env);
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make38311(scope));
    }, env);
  }

  // F36723
  function make36723(env) {
    return H.capture(function fn36723() {
      return void 0;
    }, env);
  }

  // F36724
  function make36724(env) {
    return H.capture(function fn36724(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r7 = arg1;
      r5 = r4[4];
      r3 = r5.get;
      r3 = Reflect.apply(r3, r5, [r7]);
      r1 = null;
      if (!(!(r3 == r1))) {
        r6 = r4[4];
        r5 = r6.get;
        r4 = env.p;
        r8 = r4[0];
        r4 = r4[1];
        r4 = r4[12];
        r0 = void 0;
        r4 = Reflect.apply(r8, r0, [r4]);
        r8 = r4.markdownAssetRefs;
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r10 = r4.concat;
        r9 = ">)";
        r4 = "![](<";
        r4 = Reflect.apply(r10, r4, [r7, r9]);
        r4 = Reflect.apply(r8, r0, [r4]);
        r8 = r4[0];
        r2 = r8 == r1;
        r4 = void 0;
        if (!(r2)) {
          r4 = r8.raw;
        }
        if (!(!(r4 == r1))) {
          r4 = r7;
        }
        r3 = Reflect.apply(r5, r6, [r4]);
      }
      return r3;
    }, env);
  }

  // F38310
  function make38310(env) {
    return H.capture(function fn38310(arg1) {
      const get_uri = arg1.uri;
      const value = env[0];
      const get_uri2 = value.uri;
      return get_uri === get_uri2;
    }, env);
  }

  // F38311 · _loop
  function make38311(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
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
              if (r0 === r4) { block = 1620; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1583; continue; }
              handler = 1572;
              r2 = r4;
              r1[6] = r4;
              r8 = r1[5];
              r5 = 0;
              if (r5 === r8) { block = 756; continue; }
              r5 = 1;
              if (r5 === r8) { block = 604; continue; }
              if (r4 === r8) { block = 558; continue; }
              if (r6 === r8) { block = 413; continue; }
              r7 = 4;
              if (r7 === r8) { block = 364; continue; }
              if (r3 === r5) { block = 355; continue; }
              if (r3 === r4) { block = 336; continue; }
              r8 = r1[3];
              r7 = r1[4];
              r8[4] = r0;
              r8 = r8[4];
              r8 = r8.byteLength;
              r7 = r7.p;
              r7 = r7[4];
              if (r8 > r7) { block = 282; continue; }
              r8 = r1[3];
              r7 = r1[4];
              r9 = r7.p;
              r10 = r9[7];
              r7 = r8[1];
              r11 = void 0;
              r7 = Reflect.apply(r10, r11, [r7]);
              r8[5] = r7;
              r7 = {uri: null, name: null, mediaType: null};
              r13 = r8[5];
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[14];
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.bytesToBase64;
              r9 = r8[4];
              r12 = Reflect.apply(r10, r11, [r9]);
              r9 = globalThis;
              r9 = H.globalValue("HermesInternal");
              r11 = r9.concat;
              r10 = ";base64,";
              r9 = "data:";
              r9 = Reflect.apply(r11, r9, [r13, r10, r12]);
              r7.uri = r9;
              r9 = r8[2];
              r7.name = r9;
              r9 = r8[5];
              r7.mediaType = r9;
              r8[0] = r7;
              block = 623; continue;
            case 282:
              handler = 1572;
              r7 = r1[4];
              r7 = r7.p;
              r9 = r7[0];
              r7 = r7[1];
              r8 = r7[5];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r9 = r7.LocalizedError;
              r8 = void 0;
              r28 = "bookmarks.error.tooLarge";
              r29 = r8;
              r7 = Reflect.construct(r9, [r28]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 336:
              handler = 1572;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 355:
              handler = 1572;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 364:
              handler = 1572;
              if (r3 === r5) { block = 404; continue; }
              if (r3 === r4) { block = 385; continue; }
              r7 = r1[3];
              r7[0] = r0;
              block = 623; continue;
            case 385:
              handler = 1572;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 404:
              handler = 1572;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 413:
              handler = 1572;
              if (r3 === r5) { block = 549; continue; }
              if (r3 === r4) { block = 530; continue; }
              r8 = r1[3];
              r7 = r1[4];
              r8[3] = r0;
              r9 = r7.p;
              r10 = r9[8];
              r9 = {uri: null, name: null, mediaType: null};
              r11 = r8[3];
              r11 = r11.uri;
              r9.uri = r11;
              r11 = r8[2];
              r9.name = r11;
              r8 = r8[3];
              r8 = r8.mediaType;
              r9.mediaType = r8;
              r8 = r7[2];
              r7 = void 0;
              r8 = Reflect.apply(r10, r7, [r9, r8]);
              r7 = 4;
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 530:
              handler = 1572;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 549:
              handler = 1572;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 558:
              handler = 1572;
              if (r3 === r5) { block = 595; continue; }
              if (r3 === r4) { block = 576; continue; }
              r7 = r1[3];
              r7[0] = r0;
              block = 623; continue;
            case 576:
              handler = 1572;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 595:
              handler = 1572;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 604:
              handler = 1572;
              if (r3 === r5) { block = 747; continue; }
              if (r3 === r4) { block = 728; continue; }
              r5 = r1[3];
              r5[0] = r0;
            case 623:
              handler = 1572;
              r5 = r1[3];
              r10 = r1[4];
              r9 = r10[5];
              r8 = r5[0];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r9 = r10[4];
              r8 = r9.set;
              r7 = r10[9];
              r11 = r10[3];
              r10 = r11.findIndex;
              r5 = make38914(r5);
              r11 = Reflect.apply(r10, r11, [r5]);
              r5 = globalThis;
              r5 = H.globalValue("HermesInternal");
              r10 = r5.concat;
              r5 = "bookmark-asset:asset-";
              r5 = Reflect.apply(r10, r5, [r11]);
              r5 = Reflect.apply(r8, r9, [r7, r5]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 728:
              handler = 1572;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 747:
              handler = 1572;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 756:
              handler = 1572;
              r5 = 1;
              if (r3 === r5) { block = 1563; continue; }
              if (r3 === r4) { block = 1544; continue; }
              r7 = env.p;
              r1[4] = r7;
              r14 = H.scope(null);
              r1[3] = r14;
              r11 = void 0;
              r14[0] = r11;
              r14[1] = r11;
              r14[2] = r11;
              r14[3] = r11;
              r14[4] = r11;
              r14[5] = r11;
              r8 = r7.p;
              r10 = r8[5];
              r9 = r7[2];
              r9 = Reflect.apply(r10, r11, [r9]);
              r12 = new RegExp("^(?:https?:|data:|file:|content:|dsh-local-image:)", "iu");
              r10 = r12.test;
              r9 = r7[9];
              r9 = Reflect.apply(r10, r12, [r9]);
              if (r9) { block = 1484; continue; }
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[12];
              r9 = Reflect.apply(r10, r11, [r9]);
              r15 = r9.resolveRefAgainstDoc;
              r12 = r7[1];
              r9 = r12.documentPath;
              r1[0] = r9;
              r10 = null;
              if (!(r9 == r10)) { block = 918; continue; }
              r9 = "";
              r1[0] = r9;
            case 918:
              handler = 1572;
              r13 = r1[0];
              r9 = r7[9];
              r13 = Reflect.apply(r15, r11, [r13, r9]);
              r14[1] = r13;
              if (r13) { block = 983; continue; }
              r15 = r8[0];
              r9 = r8[1];
              r9 = r9[5];
              r9 = Reflect.apply(r15, r11, [r9]);
              r16 = r9.LocalizedError;
              r15 = void 0;
              r28 = "bookmarks.error.assetUnavailable";
              r29 = r15;
              r9 = Reflect.construct(r16, [r28]);
              r9 = H.isObject(r9) ? r9 : r15;
              throw r9;
            case 983:
              handler = 1572;
              r9 = r8[6];
              r9 = Reflect.apply(r9, r11, [r13]);
              r14[2] = r9;
              r14 = r7[0];
              r16 = r14.sourceKind;
              r15 = "local";
              if (!(r16 === r15)) { block = 1034; continue; }
              r16 = r13.startsWith;
              r15 = "/";
              r15 = Reflect.apply(r16, r13, [r15]);
              if (r15) { block = 1388; continue; }
            case 1034:
              handler = 1572;
              r15 = r12.api;
              if (r15) { block = 1185; continue; }
              r15 = r12.fetchAsset;
              if (r15) { block = 1098; continue; }
              r16 = r8[0];
              r15 = r8[1];
              r15 = r15[5];
              r15 = Reflect.apply(r16, r11, [r15]);
              r17 = r15.LocalizedError;
              r16 = void 0;
              r28 = "bookmarks.error.assetUnavailable";
              r29 = r16;
              r15 = Reflect.construct(r17, [r28]);
              r15 = H.isObject(r15) ? r15 : r16;
              throw r15;
            case 1098:
              handler = 1572;
              r17 = r12.fetchAsset;
              r15 = r12.text;
              r1[2] = r15;
              if (!(r15 == r10)) { block = 1126; continue; }
              r15 = make38913(r11);
              r1[2] = r15;
            case 1126:
              handler = 1572;
              r16 = r1[2];
              r18 = r7[2];
              r19 = r18 == r10;
              r15 = void 0;
              if (r19) { block = 1148; continue; }
              r15 = r18.signal;
            case 1148:
              handler = 1572;
              r16 = Reflect.apply(r17, r12, [r13, r16, r15]);
              r15 = 5;
              r1[5] = r15;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 1185:
              handler = 1572;
              r16 = r8[0];
              r15 = r8[1];
              r15 = r15[13];
              r15 = Reflect.apply(r16, r11, [r15]);
              r18 = r15.fetchDeliverableFile;
              r17 = r12.api;
              r16 = r14.sessionId;
              r15 = {path: null, name: null, kind: "image", presentation: null};
              r15.path = r13;
              r15.name = r9;
              r20 = r14.messageId;
              r14 = globalThis;
              r14 = H.globalValue("HermesInternal");
              r19 = r14.concat;
              r14 = "bookmark:";
              r14 = Reflect.apply(r19, r14, [r20]);
              r15.presentation = r14;
              r19 = r7[2];
              r20 = r19 == r10;
              r14 = void 0;
              if (r20) { block = 1289; continue; }
              r14 = r19.onProgress;
            case 1289:
              handler = 1572;
              r1[1] = r14;
              if (!(r14 == r10)) { block = 1306; continue; }
              r14 = make38912(r11);
              r1[1] = r14;
            case 1306:
              handler = 1572;
              r14 = r1[1];
              r12 = r12.text;
              r19 = r7[2];
              r20 = r19 == r10;
              r10 = void 0;
              if (r20) { block = 1333; continue; }
              r10 = r19.signal;
            case 1333:
              handler = 1572;
              r29 = void 0;
              r28 = r17;
              r27 = r16;
              r26 = r15;
              r25 = r14;
              r24 = r12;
              r23 = void 0;
              r22 = void 0;
              r21 = r10;
              r12 = Reflect.apply(r18, r29, [r28, r27, r26, r25, r24, r23, r22, r21]);
              r1[5] = r6;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r12;
              return r10;
            case 1388:
              handler = 1572;
              r12 = r8[8];
              r10 = {uri: null, name: null, mediaType: null};
              r14 = globalThis;
              r14 = H.globalValue("HermesInternal");
              r15 = r14.concat;
              r14 = "file://";
              r14 = Reflect.apply(r15, r14, [r13]);
              r10.uri = r14;
              r10.name = r9;
              r9 = r8[7];
              r9 = Reflect.apply(r9, r11, [r13]);
              r10.mediaType = r9;
              r9 = r7[2];
              r10 = Reflect.apply(r12, r11, [r10, r9]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r9 = {value: null, done: false};
              r9.value = r10;
              return r9;
            case 1484:
              handler = 1572;
              r10 = r8[10];
              r9 = {uri: null};
              r8 = r7[9];
              r9.uri = r8;
              r8 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1544:
              handler = 1572;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1563:
              handler = 1572;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 1572:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 1583:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1618; continue; }
              if (r3 === r4) { block = 1606; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1606:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1618:
              handler = -1;
              throw r0;
            case 1620:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F38912
  function make38912(env) {
    return H.capture(function fn38912() {
      return void 0;
    }, env);
  }

  // F38913
  function make38913(env) {
    return H.capture(function fn38913(arg1) {
      return arg1;
    }, env);
  }

  // F38914
  function make38914(env) {
    return H.capture(function fn38914(arg1) {
      const get_uri = arg1.uri;
      const value = env[0];
      const get_uri2 = value.uri;
      return get_uri === get_uri2;
    }, env);
  }

  return make1717(void 0);
};
