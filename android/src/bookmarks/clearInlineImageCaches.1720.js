// Metro 1720 · clearInlineImageCaches
module.exports = function(H) {
  // F1721
  function make1721(env) {
    return H.capture(function module1720(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make11824(scope);
      scope[9] = make11826(scope);
      scope[10] = make11828(scope);
      scope[16] = make11829(void 0);
      scope[17] = make11830(scope);
      scope[18] = make11831(scope);
      scope[19] = make11832(scope);
      scope[20] = make11833(scope);
      scope[23] = make11834(scope);
      scope[24] = make11835(scope);
      scope[25] = make11836(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearInlineImageCaches = make11827(scope);
      exports.ensureInlineImageFile = make11838(scope);
      exports.inlineImageCacheBytes = make11825(scope);
      exports.peekInlineImageFile = make11837(scope);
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
      scope[4] = 256;
      const global_Map = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[5] = value9;
      const global_Map2 = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map2, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[6] = value11;
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value12 = Reflect.apply(get_resolve, global_Promise, []);
      scope[7] = value12;
      scope[11] = 67108864;
      scope[12] = 300000;
      scope[13] = 16;
      scope[14] = 64;
      const value13 = new RegExp("^inline-[0-9a-z]+-[0-9a-z]+\\.[a-z0-9]+$", "i");
      scope[15] = value13;
      scope[21] = 0;
      scope[22] = false;
      return void 0;
    }, env);
  }

  // F11824 · cacheDir
  function make11824(env) {
    return H.capture(function cacheDir() {
      const value = env[3];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_CacheDir = get_dirs.CacheDir;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[3];
      const value5 = value2(value4);
      const get_INLINE_IMAGE_DIR_NAME = value5.INLINE_IMAGE_DIR_NAME;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_CacheDir, "/", get_INLINE_IMAGE_DIR_NAME]);
    }, env);
  }

  // F11825 · inlineImageCacheBytes
  function make11825(env) {
    return H.capture(function inlineImageCacheBytes() {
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

  // F11826 · _inlineImageCacheBytes
  function make11826(env) {
    return H.capture(function _inlineImageCacheBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23386(r4);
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

  // F11827 · clearInlineImageCaches
  function make11827(env) {
    return H.capture(function clearInlineImageCaches() {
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

  // F11828 · _clearInlineImageCaches
  function make11828(env) {
    return H.capture(function _clearInlineImageCaches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23387(r4);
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

  // F11829 · yieldTurn
  function make11829(env) {
    return H.capture(function yieldTurn() {
      const global_Promise = H.globalValue("Promise");
      const value = make23388(void 0);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F11830 · listInlineImageCacheFiles
  function make11830(env) {
    return H.capture(function listInlineImageCacheFiles() {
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

  // F11831 · _listInlineImageCacheFiles
  function make11831(env) {
    return H.capture(function _listInlineImageCacheFiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23389(r4);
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

  // F11832 · pruneInlineImageCache
  function make11832(env) {
    return H.capture(function pruneInlineImageCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[20];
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

  // F11833 · _pruneInlineImageCache
  function make11833(env) {
    return H.capture(function _pruneInlineImageCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23390(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[20] = r2;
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

  // F11834 · scheduleInlineImagePrune
  function make11834(env) {
    return H.capture(function scheduleInlineImagePrune() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[22];
      if (!(r0)) {
        r2 = globalThis;
        r3 = H.globalValue("Date");
        r2 = r3.now;
        r2 = Reflect.apply(r2, r3, []);
        r3 = r1[21];
        r3 = r2 - r3;
        r0 = r1[12];
        if (!(r3 < r0)) {
          r1[21] = r2;
          r0 = true;
          r1[22] = r0;
          r2 = r1[19];
          r0 = void 0;
          r4 = Reflect.apply(r2, r0, []);
          r3 = r4.catch;
          r2 = make23391(r0);
          r3 = Reflect.apply(r3, r4, [r2]);
          r2 = r3.finally;
          r1 = make23392(r1);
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

  // F11835 · remember
  function make11835(env) {
    return H.capture(function remember(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = arg1;
            r1 = r2[5];
            r3 = r1.delete;
            r3 = Reflect.apply(r3, r1, [r5]);
            r4 = r1.set;
            r3 = arg2;
            r3 = Reflect.apply(r4, r1, [r5, r3]);
            r1 = r1.size;
            r0 = r2[4];
            if (!(r1 > r0)) { block = 105; continue; }
          case 47:
            r1 = r2[5];
            r3 = r1.keys;
            r4 = Reflect.apply(r3, r1, []);
            r3 = r4.next;
            r3 = Reflect.apply(r3, r4, []);
            r4 = r3.done;
            if (r4) { block = 109; continue; }
            r4 = r1.delete;
            r3 = r3.value;
            r3 = Reflect.apply(r4, r1, [r3]);
            r1 = r1.size;
            r0 = r2[4];
            if (r1 > r0) { block = 47; continue; }
          case 105:
            r0 = void 0;
            return r0;
          case 109:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F11836 · serial
  function make11836(env) {
    return H.capture(function serial(arg1) {
      const value = env[7];
      const get_then = value.then;
      const value2 = Reflect.apply(get_then, value, [arg1, arg1]);
      const get_then2 = value2.then;
      const value3 = make23394(void 0);
      const value4 = make23393(void 0);
      const value5 = Reflect.apply(get_then2, value2, [value4, value3]);
      env[7] = value5;
      return value2;
    }, env);
  }

  // F11837 · peekInlineImageFile
  function make11837(env) {
    return H.capture(function peekInlineImageFile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = r3[0];
            r1 = r3[1];
            r1 = r1[3];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r2 = r1.inlineImageCacheName;
            r1 = arg1;
            r5 = Reflect.apply(r2, r0, [r1]);
            if (r5) { block = 41; continue; }
            return r0;
          case 41:
            r2 = r3[5];
            r1 = r2.get;
            r1 = Reflect.apply(r1, r2, [r5]);
            if (r1) { block = 60; continue; }
            return r0;
          case 60:
            r4 = r2.delete;
            r4 = Reflect.apply(r4, r2, [r5]);
            r4 = r2.set;
            r4 = Reflect.apply(r4, r2, [r5, r1]);
            r2 = r2.size;
            r0 = r3[4];
            if (!(r2 > r0)) { block = 152; continue; }
          case 94:
            r2 = r3[5];
            r4 = r2.keys;
            r5 = Reflect.apply(r4, r2, []);
            r4 = r5.next;
            r4 = Reflect.apply(r4, r5, []);
            r5 = r4.done;
            if (r5) { block = 152; continue; }
            r5 = r2.delete;
            r4 = r4.value;
            r4 = Reflect.apply(r5, r2, [r4]);
            r2 = r2.size;
            r0 = r3[4];
            if (r2 > r0) { block = 94; continue; }
          case 152:
            return r1;
        }
      }
    }, env);
  }

  // F11838 · ensureInlineImageFile
  function make11838(env) {
    return H.capture(function ensureInlineImageFile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r5 = arg1;
            r2[0] = r5;
            r6 = r3[0];
            r4 = r3[1];
            r1 = r4[3];
            r0 = void 0;
            r1 = Reflect.apply(r6, r0, [r1]);
            r1 = r1.parseInlineImage;
            r1 = Reflect.apply(r1, r0, [r5]);
            r2[1] = r1;
            r4 = r4[3];
            r4 = Reflect.apply(r6, r0, [r4]);
            r4 = r4.inlineImageCacheName;
            r5 = Reflect.apply(r4, r0, [r5]);
            r2[2] = r5;
            if (!r1) { block = 77; continue; }
            if (r5) { block = 97; continue; }
          case 77:
            r1 = globalThis;
            r4 = H.globalValue("Promise");
            r1 = r4.resolve;
            r1 = Reflect.apply(r1, r4, [r0]);
            return r1;
          case 97:
            r4 = r3[6];
            r1 = r4.get;
            r1 = Reflect.apply(r1, r4, [r5]);
            if (r1) { block = 166; continue; }
            r3 = r3[2];
            r6 = r3.default;
            r3 = make23395(r2);
            r3 = Reflect.apply(r6, r0, [r3]);
            r6 = Reflect.apply(r3, r0, []);
            r3 = r6.finally;
            r2 = make23396(r2);
            r2 = Reflect.apply(r3, r6, [r2]);
            r3 = r4.set;
            r3 = Reflect.apply(r3, r4, [r5, r2]);
            return r2;
          case 166:
            return r1;
        }
      }
    }, env);
  }

  // F23386
  function make23386(env) {
    return H.capture(function fn23386() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32092(scope));
    }, env);
  }

  // F23387
  function make23387(env) {
    return H.capture(function fn23387() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make32093(scope));
    }, env);
  }

  // F23388
  function make23388(env) {
    return H.capture(function fn23388(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      return global_setTimeout(arg1, 0);
    }, env);
  }

  // F23389
  function make23389(env) {
    return H.capture(function fn23389() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32094(scope));
    }, env);
  }

  // F23390
  function make23390(env) {
    return H.capture(function fn23390() {
      const scope = H.scope(env);
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      return H.generator(make32095(scope));
    }, env);
  }

  // F23391
  function make23391(env) {
    return H.capture(function fn23391() {
      return void 0;
    }, env);
  }

  // F23392
  function make23392(env) {
    return H.capture(function fn23392() {
      env[22] = false;
      return void 0;
    }, env);
  }

  // F23393
  function make23393(env) {
    return H.capture(function fn23393() {
      return void 0;
    }, env);
  }

  // F23394
  function make23394(env) {
    return H.capture(function fn23394() {
      return void 0;
    }, env);
  }

  // F23395
  function make23395(env) {
    return H.capture(function fn23395() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make32096(scope));
    }, env);
  }

  // F23396
  function make23396(env) {
    return H.capture(function fn23396() {
      const get_p = env.p;
      const value = get_p[6];
      const get_delete = value.delete;
      const value2 = env[2];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F32092 · ?anon_0_
  function make32092(env) {
    return H.capture(function fn32092() {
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
              if (r0 === r4) { block = 743; continue; }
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
              if (r16 === r7) { block = 709; continue; }
            case 65:
              handler = 648;
              r2 = r4;
              r1[7] = r4;
              r16 = r1[6];
              if (r14 === r16) { block = 518; continue; }
              if (r5 === r16) { block = 495; continue; }
              if (r4 === r16) { block = 266; continue; }
              if (r7 === r16) { block = 246; continue; }
              if (r15 === r16) { block = 236; continue; }
              if (r3 === r5) { block = 227; continue; }
              if (r3 === r4) { block = 193; continue; }
              r16 = r1[2];
              r16[3] = r0;
              r17 = r16[3];
              if (!r17) { block = 187; continue; }
              r18 = H.globalValue("Number");
              r17 = r18.isFinite;
              r16 = r16[3];
              r16 = r16.size;
              r16 = Reflect.apply(r17, r18, [r16]);
              if (!r16) { block = 187; continue; }
              r17 = r1[2];
              r18 = r17[1];
              r16 = r17[3];
              r16 = r16.size;
              r16 = r18 + r16;
              r17[1] = r16;
            case 187:
              handler = 648;
              r1[5] = r4;
              block = 240; continue;
            case 193:
              handler = 648;
              r1[5] = r5;
              r16 = r1[0];
              H.close(r16, false);
              r1[5] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 227:
              handler = 648;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 236:
              handler = 648;
              r1[5] = r4;
            case 240:
              handler = 648;
              r1[5] = r5;
              block = 314; continue;
            case 246:
              handler = 648;
              r16 = r1[4];
              r6 = r16;
              r1[5] = r5;
              r17 = r1[0];
              H.close(r17, true);
              throw r16;
            case 266:
              handler = 648;
              if (r3 === r5) { block = 486; continue; }
              if (r3 === r4) { block = 463; continue; }
              r16 = r1[2];
              r16[0] = r0;
              r16[1] = r14;
              r16 = r16[0];
              r1[1] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[1] = r17;
              r1[0] = r16;
            case 314:
              handler = 648;
              r17 = r1[1];
              r16 = r1[0];
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r1[0] = r16;
              if (r16 === r12) { block = 432; continue; }
              r16 = r1[2];
              r16[2] = r17;
              r19 = r1[3];
              r1[5] = r7;
              r17 = r19[3];
              r17 = r17.default;
              r18 = r17.fs;
              r17 = r18.stat;
              r19 = r19[8];
              r20 = Reflect.apply(r19, r12, []);
              r19 = r16[2];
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
            case 432:
              handler = 648;
              r16 = r1[2];
              r17 = r16[1];
              r1[5] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 463:
              handler = 648;
              r1[5] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 486:
              handler = 648;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 495:
              handler = 648;
              r1[5] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: 0, done: true};
              return r16;
            case 518:
              handler = 648;
              if (r3 === r5) { block = 639; continue; }
              if (r3 === r4) { block = 620; continue; }
              r1[3] = r13;
              r16 = H.scope(null);
              r1[2] = r16;
              r16[0] = r12;
              r16[1] = r12;
              r16[2] = r12;
              r16[3] = r12;
              r1[5] = r5;
              r16 = r13[3];
              r16 = r16.default;
              r18 = r16.fs;
              r17 = r18.ls;
              r16 = r13[8];
              r16 = Reflect.apply(r16, r12, []);
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 620:
              handler = 648;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 639:
              handler = 648;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 648:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[4] = r16;
              r16 = r1[5];
              if (r14 === r16) { block = 700; continue; }
              if (r5 === r16) { block = 691; continue; }
              if (r4 === r16) { block = 682; continue; }
              r1[6] = r15;
              block = 65; continue;
            case 682:
              handler = -1;
              r1[6] = r7;
              block = 65; continue;
            case 691:
              handler = -1;
              r1[6] = r5;
              block = 65; continue;
            case 700:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 709:
              handler = -1;
              if (r3 === r5) { block = 741; continue; }
              if (r3 === r4) { block = 729; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 729:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 741:
              handler = -1;
              throw r0;
            case 743:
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

  // F32093 · ?anon_0_
  function make32093(env) {
    return H.capture(function fn32093() {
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
              if (r0 === r4) { block = 455; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 421; continue; }
            case 49:
              handler = 393;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r10 === r6) { block = 254; continue; }
              if (r5 === r6) { block = 231; continue; }
              if (r4 === r6) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (!(r3 === r4)) { block = 129; continue; }
              r1[2] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 109:
              handler = 393;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 118:
              handler = 393;
              if (r3 === r5) { block = 222; continue; }
              if (r3 === r4) { block = 199; continue; }
              if (r0) { block = 135; continue; }
            case 129:
              handler = 393;
              r1[2] = r10;
              block = 235; continue;
            case 135:
              handler = 393;
              r6 = r1[0];
              r11 = r1[1];
              r11 = r11[3];
              r11 = r11.default;
              r12 = r11.fs;
              r11 = r12.unlink;
              r6 = r6[0];
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 199:
              handler = 393;
              r1[2] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 222:
              handler = 393;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 231:
              handler = 393;
              r1[2] = r10;
            case 235:
              handler = 393;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 254:
              handler = 393;
              if (r3 === r5) { block = 384; continue; }
              if (r3 === r4) { block = 365; continue; }
              r1[1] = r9;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r8;
              r12 = r9[5];
              r11 = r12.clear;
              r11 = Reflect.apply(r11, r12, []);
              r1[2] = r5;
              r11 = r9[8];
              r12 = Reflect.apply(r11, r8, []);
              r6[0] = r12;
              r6 = r9[3];
              r6 = r6.default;
              r11 = r6.fs;
              r6 = r11.exists;
              r11 = Reflect.apply(r6, r11, [r12]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 365:
              handler = 393;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 384:
              handler = 393;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 393:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 412; continue; }
              r1[3] = r5;
              block = 49; continue;
            case 412:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 421:
              handler = -1;
              if (r3 === r5) { block = 453; continue; }
              if (r3 === r4) { block = 441; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 441:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 453:
              handler = -1;
              throw r0;
            case 455:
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

  // F32094 · ?anon_0_
  function make32094(env) {
    return H.capture(function fn32094() {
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
              if (r0 === r4) { block = 926; continue; }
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
              if (r14 === r7) { block = 892; continue; }
            case 57:
              handler = 844;
              r2 = r4;
              r1[7] = r4;
              r14 = r1[6];
              if (r12 === r14) { block = 690; continue; }
              if (r5 === r14) { block = 663; continue; }
              if (r4 === r14) { block = 412; continue; }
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
              handler = 844;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 136:
              handler = 844;
              r14 = r1[4];
              r6 = r14;
              r1[5] = r12;
              r15 = r1[0];
              H.close(r15, true);
              throw r14;
            case 156:
              handler = 844;
              if (r3 === r5) { block = 403; continue; }
              if (r3 === r4) { block = 384; continue; }
              r14 = r1[2];
              r14[6] = r0;
              r14 = r14[6];
              r1[1] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[1] = r15;
              r1[0] = r14;
            case 200:
              handler = 844;
              r15 = r1[1];
              r14 = r1[0];
              step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
              r1[0] = r14;
              if (r14 === r10) { block = 263; continue; }
              r14 = r1[2];
              r1[5] = r4;
              r14[7] = r15;
              r15 = r14[7];
              if (!r15) { block = 257; continue; }
              r16 = r14[2];
              r15 = r16.push;
              r14 = r14[7];
              r14 = Reflect.apply(r15, r16, [r14]);
            case 257:
              handler = 844;
              r1[5] = r12;
              block = 200; continue;
            case 263:
              handler = 844;
              r15 = r1[2];
              r14 = r1[3];
              r16 = r15[4];
              r14 = r14[13];
              r15 = r15[3];
              r15 = r15.length;
              r14 = r16 + r14;
              if (r14 < r15) { block = 345; continue; }
            case 296:
              handler = 844;
              r14 = r1[2];
              r15 = r1[3];
              r16 = r14[4];
              r15 = r15[13];
              r15 = r16 + r15;
              r14[4] = r15;
              r15 = r14[4];
              r14 = r14[3];
              r14 = r14.length;
              if (r15 < r14) { block = 521; continue; }
              block = 494; continue;
            case 345:
              handler = 844;
              r14 = r1[3];
              r14 = r14[16];
              r15 = Reflect.apply(r14, r10, []);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 384:
              handler = 844;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 403:
              handler = 844;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 412:
              handler = 844;
              if (r3 === r5) { block = 654; continue; }
              if (r3 === r4) { block = 631; continue; }
              r14 = r1[2];
              r14[1] = r0;
              r1[5] = r12;
              r15 = [];
              r14[2] = r15;
              r17 = r14[1];
              r16 = r17.filter;
              r15 = r14.p;
              r15 = make36727(r15);
              r15 = Reflect.apply(r16, r17, [r15]);
              r14[3] = r15;
              r14[4] = r12;
              r15 = r14[4];
              r14 = r14[3];
              r14 = r14.length;
              if (r15 < r14) { block = 521; continue; }
            case 494:
              handler = 844;
              r14 = r1[2];
              r15 = r14[2];
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 521:
              handler = 844;
              r14 = r1[2];
              r15 = r1[3];
              r18 = r14[3];
              r17 = r18.slice;
              r16 = r14[4];
              r19 = r14[4];
              r15 = r15[13];
              r15 = r19 + r15;
              r15 = Reflect.apply(r17, r18, [r16, r15]);
              r14[5] = r15;
              r16 = H.globalValue("Promise");
              r15 = r16.all;
              r18 = r14[5];
              r17 = r18.map;
              r14 = make36728(r14);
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
            case 631:
              handler = 844;
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 654:
              handler = 844;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 663:
              handler = 844;
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = [];
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 690:
              handler = 844;
              if (r3 === r5) { block = 835; continue; }
              if (r3 === r4) { block = 816; continue; }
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
              r14[7] = r10;
              r15 = r11[8];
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
            case 816:
              handler = 844;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 835:
              handler = 844;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 844:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[4] = r14;
              r14 = r1[5];
              if (r12 === r14) { block = 883; continue; }
              if (r5 === r14) { block = 874; continue; }
              r1[6] = r13;
              block = 57; continue;
            case 874:
              handler = -1;
              r1[6] = r5;
              block = 57; continue;
            case 883:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 892:
              handler = -1;
              if (r3 === r5) { block = 924; continue; }
              if (r3 === r4) { block = 912; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 912:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 924:
              handler = -1;
              throw r0;
            case 926:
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

  // F32095 · ?anon_0_
  function make32095(env) {
    return H.capture(function fn32095() {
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
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1257; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r15 = 5;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = 4;
              r10 = globalThis;
              r9 = 6;
              r8 = "file://";
              if (r16 === r7) { block = 1223; continue; }
            case 66:
              handler = 1162;
              r2 = r4;
              r1[11] = r4;
              r16 = r1[10];
              if (r14 === r16) { block = 1045; continue; }
              if (r5 === r16) { block = 617; continue; }
              if (r4 === r16) { block = 597; continue; }
              if (r7 === r16) { block = 517; continue; }
              if (r11 === r16) { block = 183; continue; }
              if (r15 === r16) { block = 163; continue; }
              if (r3 === r5) { block = 154; continue; }
              if (!(r3 === r4)) { block = 553; continue; }
              r1[9] = r14;
              r16 = r1[0];
              H.close(r16, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 154:
              handler = 1162;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 163:
              handler = 1162;
              r16 = r1[8];
              r6 = r16;
              r1[9] = r4;
              r17 = r1[2];
              H.close(r17, true);
              throw r16;
            case 183:
              handler = 1162;
              if (r3 === r5) { block = 508; continue; }
              if (r3 === r4) { block = 478; continue; }
              r18 = r1[6];
              r16 = r1[7];
              r19 = r18[1];
              r17 = r18[5];
              r17 = r17.size;
              r17 = r19 - r17;
              r18[1] = r17;
              r17 = r18[4];
              r17 = r17 + r5;
              r18[4] = r17;
              r16 = r16[5];
              r1[3] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[3] = r17;
              r1[2] = r16;
            case 260:
              handler = 1162;
              r17 = r1[3];
              r16 = r1[2];
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r1[2] = r16;
              if (r16 === r12) { block = 472; continue; }
              r1[9] = r7;
              r1[4] = r17;
              r16 = r17;
              r18 = H.begin(r16);
              r1[4] = r16;
              r1[5] = r12;
              r17 = r18;
              step = H.next(r17); if (step) { r16 = step.value; } else { r17 = r16 = void 0; };
              r20 = r17;
              r17 = r20 === r12;
              if (r17) { block = 326; continue; }
              r1[5] = r16;
            case 326:
              handler = 1162;
              r18 = r1[6];
              r16 = r1[5];
              r18[6] = r16;
              r1[5] = r12;
              r16 = r20;
              if (r17) { block = 382; continue; }
              r19 = r1[4];
              r18 = r20;
              step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
              r19 = r18 === r12;
              r17 = r19;
              r16 = r18;
              if (r19) { block = 382; continue; }
              r1[5] = r20;
              r17 = r19;
              r16 = r18;
            case 382:
              handler = 1162;
              r19 = r1[6];
              r18 = r1[5];
              r19[7] = r18;
              if (r17) { block = 400; continue; }
              H.close(r16, false);
            case 400:
              handler = 1162;
              r16 = r1[6];
              r17 = r16[7];
              r16 = r16[5];
              r18 = r16.path;
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r16 = Reflect.apply(r16, r8, [r18]);
              if (!(r17 === r16)) { block = 463; continue; }
              r16 = r1[6];
              r17 = r1[7];
              r18 = r17[5];
              r17 = r18.delete;
              r16 = r16[6];
              r16 = Reflect.apply(r17, r18, [r16]);
            case 463:
              handler = 1162;
              r1[9] = r4;
              block = 260; continue;
            case 472:
              handler = 1162;
              r1[9] = r5;
              block = 521; continue;
            case 478:
              handler = 1162;
              r1[9] = r14;
              r16 = r1[0];
              H.close(r16, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 508:
              handler = 1162;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 517:
              handler = 1162;
              r1[9] = r5;
            case 521:
              handler = 1162;
              r17 = r1[6];
              r16 = r17[4];
              if (!(r16 > r14)) { block = 553; continue; }
              r16 = r1[7];
              r18 = r17[4];
              r17 = r16[13];
              r17 = r18 % r17;
              if (r17 === r14) { block = 562; continue; }
            case 553:
              handler = 1162;
              r1[9] = r14;
              block = 813; continue;
            case 562:
              handler = 1162;
              r16 = r16[16];
              r17 = Reflect.apply(r16, r12, []);
              r1[10] = r9;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 597:
              handler = 1162;
              r16 = r1[8];
              r6 = r16;
              r1[9] = r14;
              r17 = r1[0];
              H.close(r17, true);
              throw r16;
            case 617:
              handler = 1162;
              if (r3 === r5) { block = 1036; continue; }
              if (r3 === r4) { block = 1017; continue; }
              r16 = r1[6];
              r16[0] = r0;
              r16 = r16[0];
              r16 = r16.length;
              if (r16 === r14) { block = 998; continue; }
              r17 = r1[6];
              r16 = r1[7];
              r20 = r17[0];
              r19 = r20.reduce;
              r18 = make36729(r12);
              r18 = Reflect.apply(r19, r20, [r18, r14]);
              r17[1] = r18;
              r17 = r17[1];
              r16 = r16[11];
              if (r17 <= r16) { block = 979; continue; }
              r16 = r1[6];
              r17 = r1[7];
              r19 = H.globalValue("Set");
              r18 = r17[5];
              r17 = r18.values;
              r22 = Reflect.apply(r17, r18, []);
              r18 = void 0;
              r23 = r18;
              r17 = Reflect.construct(r19, [r22]);
              r17 = H.isObject(r17) ? r17 : r18;
              r16[2] = r17;
              r19 = r16[0];
              r18 = r19.filter;
              r17 = make36730(r16);
              r19 = Reflect.apply(r18, r19, [r17]);
              r18 = r19.sort;
              r17 = make36731(r12);
              r17 = Reflect.apply(r18, r19, [r17]);
              r16[3] = r17;
              r16[4] = r14;
              r16 = r16[3];
              r1[1] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[1] = r17;
              r1[0] = r16;
            case 813:
              handler = 1162;
              r17 = r1[1];
              r16 = r1[0];
              step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
              r1[0] = r16;
              if (r16 === r12) { block = 960; continue; }
              r17 = r1[6];
              r16 = r1[7];
              r1[9] = r5;
              r17[5] = r18;
              r17 = r17[1];
              r16 = r16[11];
              if (r17 <= r16) { block = 949; continue; }
              r16 = r1[6];
              r17 = r1[7];
              r19 = r16[4];
              r18 = r17[14];
              if (r19 >= r18) { block = 949; continue; }
              r1[9] = r4;
              r17 = r17[3];
              r17 = r17.default;
              r18 = r17.fs;
              r17 = r18.unlink;
              r16 = r16[5];
              r16 = r16.path;
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[10] = r11;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 949:
              handler = 1162;
              r1[9] = r14;
              r16 = r1[0];
              H.close(r16, false);
            case 960:
              handler = 1162;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 979:
              handler = 1162;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 998:
              handler = 1162;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 1017:
              handler = 1162;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1036:
              handler = 1162;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1045:
              handler = 1162;
              if (r3 === r5) { block = 1153; continue; }
              if (r3 === r4) { block = 1134; continue; }
              r1[7] = r13;
              r16 = H.scope(null);
              r1[6] = r16;
              r16[0] = r12;
              r16[1] = r12;
              r16[2] = r12;
              r16[3] = r12;
              r16[4] = r12;
              r16[5] = r12;
              r16[6] = r12;
              r16[7] = r12;
              r16 = r13[17];
              r17 = Reflect.apply(r16, r12, []);
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1134:
              handler = 1162;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1153:
              handler = 1162;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1162:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[8] = r16;
              r16 = r1[9];
              if (r14 === r16) { block = 1214; continue; }
              if (r5 === r16) { block = 1205; continue; }
              if (r4 === r16) { block = 1196; continue; }
              r1[10] = r15;
              block = 66; continue;
            case 1196:
              handler = -1;
              r1[10] = r7;
              block = 66; continue;
            case 1205:
              handler = -1;
              r1[10] = r4;
              block = 66; continue;
            case 1214:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1223:
              handler = -1;
              if (r3 === r5) { block = 1255; continue; }
              if (r3 === r4) { block = 1243; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1243:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1255:
              handler = -1;
              throw r0;
            case 1257:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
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

  // F32096 · ?anon_0_
  function make32096(env) {
    return H.capture(function fn32096() {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 713; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = r15.p;
              r12 = globalThis;
              r11 = "/";
              r10 = "";
              r9 = 4;
              r8 = "file://";
              if (r6 === r7) { block = 679; continue; }
            case 72:
              handler = 638;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r16 === r6) { block = 471; continue; }
              if (r5 === r6) { block = 396; continue; }
              if (r4 === r6) { block = 373; continue; }
              if (r7 === r6) { block = 240; continue; }
              if (r3 === r5) { block = 231; continue; }
              if (r3 === r4) { block = 208; continue; }
              r6 = r1[0];
              r18 = r1[1];
              r19 = r6[1];
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r8, [r19]);
              r6[3] = r17;
              r17 = r18.p;
              r20 = r17[24];
              r19 = r18[2];
              r18 = r6[3];
              r18 = Reflect.apply(r20, r14, [r19, r18]);
              r17 = r17[23];
              r17 = Reflect.apply(r17, r14, []);
              r17 = r6[3];
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 208:
              handler = 638;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 231:
              handler = 638;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 240:
              handler = 638;
              if (r3 === r5) { block = 364; continue; }
              if (r3 === r4) { block = 341; continue; }
              if (r0) { block = 260; continue; }
              r1[2] = r16;
              block = 400; continue;
            case 260:
              handler = 638;
              r6 = r1[0];
              r17 = r1[1];
              r19 = r6[1];
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r18 = Reflect.apply(r18, r8, [r19]);
              r6[2] = r18;
              r18 = r17.p;
              r19 = r18[24];
              r18 = r17[2];
              r17 = r6[2];
              r17 = Reflect.apply(r19, r14, [r18, r17]);
              r17 = r6[2];
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 341:
              handler = 638;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 364:
              handler = 638;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 373:
              handler = 638;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 396:
              handler = 638;
              r1[2] = r16;
            case 400:
              handler = 638;
              r6 = r1[0];
              r17 = r1[1];
              r1[2] = r4;
              r18 = r17.p;
              r17 = r18[25];
              r18 = r18[2];
              r18 = r18.default;
              r6 = make36732(r6);
              r6 = Reflect.apply(r18, r14, [r6]);
              r17 = Reflect.apply(r17, r14, [r6]);
              r1[3] = r9;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 471:
              handler = 638;
              if (r3 === r5) { block = 629; continue; }
              if (r3 === r4) { block = 610; continue; }
              r1[1] = r15;
              r6 = H.scope(r15);
              r1[0] = r6;
              r6[0] = r14;
              r6[1] = r14;
              r6[2] = r14;
              r6[3] = r14;
              r17 = r13[8];
              r19 = Reflect.apply(r17, r14, []);
              r6[0] = r19;
              r18 = r15[2];
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r18 = Reflect.apply(r17, r10, [r19, r11, r18]);
              r6[1] = r18;
              r1[2] = r5;
              r6 = r13[3];
              r6 = r6.default;
              r17 = r6.fs;
              r6 = r17.exists;
              r17 = Reflect.apply(r6, r17, [r18]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 610:
              handler = 638;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 629:
              handler = 638;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 638:
              handler = -1;
              r6 = caught;
              r17 = r1[2];
              if (r16 === r17) { block = 670; continue; }
              if (r5 === r17) { block = 661; continue; }
              r1[3] = r4;
              block = 72; continue;
            case 661:
              handler = -1;
              r1[3] = r5;
              block = 72; continue;
            case 670:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 679:
              handler = -1;
              if (r3 === r5) { block = 711; continue; }
              if (r3 === r4) { block = 699; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 699:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 711:
              handler = -1;
              throw r0;
            case 713:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F36727
  function make36727(env) {
    return H.capture(function fn36727(arg1) {
      const value = env[15];
      const get_test = value.test;
      return Reflect.apply(get_test, value, [arg1]);
    }, env);
  }

  // F36728
  function make36728(env) {
    return H.capture(function fn36728() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38312(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38313(scope);
    }, env);
  }

  // F36729
  function make36729(env) {
    return H.capture(function fn36729(arg1, arg2) {
      const get_size = arg2.size;
      return arg1 + get_size;
    }, env);
  }

  // F36730
  function make36730(env) {
    return H.capture(function fn36730(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r4 = r3.at;
      r0 = 0;
      r1 = r4 > r0;
      if (r1) {
        r4 = env;
        r5 = r4[2];
        r4 = r5.has;
        r7 = r3.path;
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r6 = r3.concat;
        r3 = "file://";
        r3 = Reflect.apply(r6, r3, [r7]);
        r3 = Reflect.apply(r4, r5, [r3]);
        r1 = !r3;
      }
      return r1;
    }, env);
  }

  // F36731
  function make36731(env) {
    return H.capture(function fn36731(arg1, arg2) {
      const get_at = arg1.at;
      const get_at2 = arg2.at;
      return get_at - get_at2;
    }, env);
  }

  // F36732
  function make36732(env) {
    return H.capture(function fn36732() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make38314(scope));
    }, env);
  }

  // F38312
  function make38312(env) {
    return H.capture(function fn38312(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make38915(scope));
    }, env);
  }

  // F38313
  function make38313(env) {
    return H.capture(function fn38313(arg1) {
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

  // F38314 · ?anon_0_
  function make38314(env) {
    return H.capture(function fn38314() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 577; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = r12.p.p;
              r10 = void 0;
              r9 = "base64";
              r8 = 4;
              if (r6 === r7) { block = 543; continue; }
            case 60:
              handler = 515;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r13 === r6) { block = 415; continue; }
              if (r5 === r6) { block = 304; continue; }
              if (r4 === r6) { block = 249; continue; }
              if (r7 === r6) { block = 136; continue; }
              if (r3 === r5) { block = 127; continue; }
              if (!(r3 === r4)) { block = 211; continue; }
              r1[2] = r13;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 127:
              handler = 515;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 136:
              handler = 515;
              if (r3 === r5) { block = 240; continue; }
              if (r3 === r4) { block = 217; continue; }
              if (r0) { block = 211; continue; }
              r6 = r1[0];
              r14 = r6.p.p;
              r14 = r14[3];
              r14 = r14.default;
              r15 = r14.fs;
              r14 = r15.mkdir;
              r6 = r6[0];
              r14 = Reflect.apply(r14, r15, [r6]);
              r1[1] = r8;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 211:
              handler = 515;
              r1[2] = r13;
              block = 308; continue;
            case 217:
              handler = 515;
              r1[2] = r13;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 240:
              handler = 515;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 249:
              handler = 515;
              if (r3 === r5) { block = 295; continue; }
              if (r3 === r4) { block = 276; continue; }
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 276:
              handler = 515;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 295:
              handler = 515;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 304:
              handler = 515;
              r1[2] = r13;
            case 308:
              handler = 515;
              r6 = r1[0];
              r17 = r6.p.p;
              r14 = r17[3];
              r14 = r14.default;
              r16 = r14.fs;
              r15 = r16.writeFile;
              r14 = r6[1];
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[3];
              r17 = Reflect.apply(r18, r10, [r17]);
              r18 = r17.inlineImageBase64;
              r6 = r6.p;
              r17 = r6[0];
              r6 = r6[1];
              r6 = Reflect.apply(r18, r10, [r17, r6]);
              r14 = Reflect.apply(r15, r16, [r14, r6, r9]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 415:
              handler = 515;
              if (r3 === r5) { block = 506; continue; }
              if (r3 === r4) { block = 487; continue; }
              r1[0] = r12;
              r1[2] = r5;
              r6 = r11[3];
              r6 = r6.default;
              r15 = r6.fs;
              r14 = r15.exists;
              r6 = r12[0];
              r14 = Reflect.apply(r14, r15, [r6]);
              r1[1] = r7;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 487:
              handler = 515;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 506:
              handler = 515;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 515:
              handler = -1;
              r6 = caught;
              r14 = r1[2];
              if (r13 === r14) { block = 534; continue; }
              r1[1] = r5;
              block = 60; continue;
            case 534:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 543:
              handler = -1;
              if (r3 === r5) { block = 575; continue; }
              if (r3 === r4) { block = 563; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 563:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 575:
              handler = -1;
              throw r0;
            case 577:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F38915 · ?anon_0_
  function make38915(env) {
    return H.capture(function fn38915(arg1) {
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

  return make1721(void 0);
};
