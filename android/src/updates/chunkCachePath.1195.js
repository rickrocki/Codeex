// Metro 1195 · chunkCachePath
module.exports = function(H) {
  // F1196
  function make1196(env) {
    return H.capture(function module1195(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_chunkCachePath = make9086(scope);
      scope[3] = fn_chunkCachePath;
      scope[4] = make9088(scope);
      scope[5] = make9090(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.cachedChunkUsable = make9087(scope);
      exports.chunkCacheDir = make9085(scope);
      exports.chunkCachePath = fn_chunkCachePath;
      exports.pruneChunkCache = make9089(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      const get_default3 = value7.default;
      const get_fs = get_default3.fs;
      const get_dirs = get_fs.dirs;
      const get_DocumentDir = get_dirs.DocumentDir;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value8 = Reflect.apply(get_concat, "", [get_DocumentDir, "/dsh-chunk-cache"]);
      scope[2] = value8;
      return void 0;
    }, env);
  }

  // F9085 · chunkCacheDir
  function make9085(env) {
    return H.capture(function chunkCacheDir() {
      return env[2];
    }, env);
  }

  // F9086 · chunkCachePath
  function make9086(env) {
    return H.capture(function chunkCachePath(arg1) {
      const value = env[2];
      const get_toLowerCase = arg1.toLowerCase;
      const value2 = Reflect.apply(get_toLowerCase, arg1, []);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, "/", value2]);
    }, env);
  }

  // F9087 · cachedChunkUsable
  function make9087(env) {
    return H.capture(function cachedChunkUsable(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[4];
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

  // F9088 · _cachedChunkUsable
  function make9088(env) {
    return H.capture(function _cachedChunkUsable() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make21774(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[4] = r2;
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

  // F9089 · pruneChunkCache
  function make9089(env) {
    return H.capture(function pruneChunkCache(arg1) {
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

  // F9090 · _pruneChunkCache
  function make9090(env) {
    return H.capture(function _pruneChunkCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make21775(r4);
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

  // F21774
  function make21774(env) {
    return H.capture(function fn21774(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make31310(scope));
    }, env);
  }

  // F21775
  function make21775(env) {
    return H.capture(function fn21775(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make31311(scope));
    }, env);
  }

  // F31310 · ?anon_0_
  function make31310(env) {
    return H.capture(function fn31310(arg1, arg2) {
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
              if (r0 === r4) { block = 626; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = "sha256";
              r8 = globalThis;
              if (r6 === r7) { block = 592; continue; }
            case 55:
              handler = 564;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r12 === r6) { block = 396; continue; }
              if (r5 === r6) { block = 373; continue; }
              if (r4 === r6) { block = 196; continue; }
              if (r3 === r5) { block = 187; continue; }
              if (r3 === r4) { block = 164; continue; }
              r6 = r1[2];
              r6[4] = r0;
              r14 = H.globalValue("String");
              r13 = r6[4];
              r14 = Reflect.apply(r14, r10, [r13]);
              r13 = r14.toLowerCase;
              r13 = Reflect.apply(r13, r14, []);
              r14 = r6[0];
              r6 = r14.toLowerCase;
              r6 = Reflect.apply(r6, r14, []);
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = r13 === r6;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 164:
              handler = 564;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 187:
              handler = 564;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 196:
              handler = 564;
              if (r3 === r5) { block = 364; continue; }
              if (r3 === r4) { block = 341; continue; }
              r6 = r1[2];
              r6[3] = r0;
              r13 = r6[3];
              if (!r13) { block = 318; continue; }
              r14 = H.globalValue("Number");
              r13 = r6[3];
              r13 = r13.size;
              r13 = Reflect.apply(r14, r10, [r13]);
              r6 = r6[1];
              if (!(r13 === r6)) { block = 318; continue; }
              r6 = r1[2];
              r13 = r1[3];
              r13 = r13[1];
              r13 = r13.default;
              r14 = r13.fs;
              r13 = r14.hash;
              r6 = r6[2];
              r13 = Reflect.apply(r13, r14, [r6, r9]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 318:
              handler = 564;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 341:
              handler = 564;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 364:
              handler = 564;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 373:
              handler = 564;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 396:
              handler = 564;
              if (r3 === r5) { block = 555; continue; }
              if (r3 === r4) { block = 536; continue; }
              r1[3] = r11;
              r6 = H.scope(null);
              r1[2] = r6;
              r14 = r1[0];
              r6[0] = r14;
              r13 = r1[1];
              r6[1] = r13;
              r6[2] = r10;
              r6[3] = r10;
              r6[4] = r10;
              r13 = r11[3];
              r14 = Reflect.apply(r13, r10, [r14]);
              r6[2] = r14;
              r1[4] = r5;
              r6 = r11[1];
              r6 = r6.default;
              r13 = r6.fs;
              r6 = r13.stat;
              r14 = Reflect.apply(r6, r13, [r14]);
              r13 = r14.catch;
              r6 = make36336(r10);
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 536:
              handler = 564;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 555:
              handler = 564;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 564:
              handler = -1;
              r6 = caught;
              r13 = r1[4];
              if (r12 === r13) { block = 583; continue; }
              r1[5] = r5;
              block = 55; continue;
            case 583:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 592:
              handler = -1;
              if (r3 === r5) { block = 624; continue; }
              if (r3 === r4) { block = 612; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 612:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 624:
              handler = -1;
              throw r0;
            case 626:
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

  // F31311 · ?anon_0_
  function make31311(env) {
    return H.capture(function fn31311(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 494; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r6 === r7) { block = 460; continue; }
            case 51:
              handler = 432;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 267; continue; }
              if (r5 === r6) { block = 244; continue; }
              if (r4 === r6) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 97; continue; }
              r1[3] = r11;
              block = 248; continue;
            case 97:
              handler = 432;
              r1[3] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 120:
              handler = 432;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 129:
              handler = 432;
              if (r3 === r5) { block = 235; continue; }
              if (r3 === r4) { block = 212; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r13 = H.globalValue("Promise");
              r12 = r13.all;
              r15 = r6[1];
              r14 = r15.map;
              r6 = make36338(r6);
              r6 = Reflect.apply(r6, r9, []);
              r6 = Reflect.apply(r14, r15, [r6]);
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[2] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 212:
              handler = 432;
              r1[3] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 235:
              handler = 432;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 244:
              handler = 432;
              r1[3] = r11;
            case 248:
              handler = 432;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 267:
              handler = 432;
              if (r3 === r5) { block = 423; continue; }
              if (r3 === r4) { block = 404; continue; }
              r12 = H.scope(r10);
              r1[1] = r12;
              r15 = r1[0];
              r12[0] = r9;
              r12[1] = r9;
              r14 = H.globalValue("Set");
              r13 = r15.map;
              r6 = make36337(r9);
              r16 = Reflect.apply(r13, r15, [r6]);
              r13 = void 0;
              r17 = r13;
              r6 = Reflect.construct(r14, [r16]);
              r6 = H.isObject(r6) ? r6 : r13;
              r12[0] = r6;
              r1[3] = r5;
              r6 = r10[1];
              r6 = r6.default;
              r13 = r6.fs;
              r12 = r13.ls;
              r6 = r10[2];
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[2] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 404:
              handler = 432;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 423:
              handler = 432;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 432:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 451; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 451:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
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
              r1[4] = r0;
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

  // F36336
  function make36336(env) {
    return H.capture(function fn36336() {
      return null;
    }, env);
  }

  // F36337
  function make36337(env) {
    return H.capture(function fn36337(arg1) {
      const get_sha256 = arg1.sha256;
      const get_toLowerCase = get_sha256.toLowerCase;
      return Reflect.apply(get_toLowerCase, get_sha256, []);
    }, env);
  }

  // F36338
  function make36338(env) {
    return H.capture(function fn36338() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[0];
      const get_default = value.default;
      const value2 = make38194(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38195(scope);
    }, env);
  }

  // F38194
  function make38194(env) {
    return H.capture(function fn38194(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make38846(scope));
    }, env);
  }

  // F38195
  function make38195(env) {
    return H.capture(function fn38195(arg1) {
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

  // F38846 · ?anon_0_
  function make38846(env) {
    return H.capture(function fn38846(arg1) {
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
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 373; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = globalThis;
              r11 = "/";
              r10 = "";
              r9 = env.p;
              r8 = r9.p;
              if (r6 === r7) { block = 339; continue; }
            case 61:
              handler = 311;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r13 === r6) { block = 138; continue; }
              if (r5 === r6) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 97; continue; }
              r1[3] = r13;
              block = 264; continue;
            case 97:
              handler = 311;
              r1[3] = r13;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 120:
              handler = 311;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 129:
              handler = 311;
              r1[3] = r13;
              block = 264; continue;
            case 138:
              handler = 311;
              if (r3 === r5) { block = 302; continue; }
              if (r3 === r4) { block = 283; continue; }
              r17 = r1[0];
              r15 = r8[0];
              r14 = r15.has;
              r6 = r17.toLowerCase;
              r6 = Reflect.apply(r6, r17, []);
              r6 = Reflect.apply(r14, r15, [r6]);
              if (r6) { block = 264; continue; }
              r1[3] = r5;
              r6 = r9.p.p;
              r14 = r6[1];
              r14 = r14.default;
              r15 = r14.fs;
              r14 = r15.unlink;
              r16 = r6[2];
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r10, [r16, r11, r17]);
              r14 = Reflect.apply(r14, r15, [r6]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 264:
              handler = 311;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 283:
              handler = 311;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 302:
              handler = 311;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 311:
              handler = -1;
              r6 = caught;
              r14 = r1[3];
              if (r13 === r14) { block = 330; continue; }
              r1[2] = r5;
              block = 61; continue;
            case 330:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 339:
              handler = -1;
              if (r3 === r5) { block = 371; continue; }
              if (r3 === r4) { block = 359; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 359:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 371:
              handler = -1;
              throw r0;
            case 373:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  return make1196(void 0);
};
