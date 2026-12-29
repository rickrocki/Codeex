// Metro 2859 · canCatchAlbumPhoto
module.exports = function(H) {
  // F2860
  function make2860(env) {
    return H.capture(function module2859(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[7] = make18552(scope);
      scope[8] = make18553(scope);
      const fn_canCatchAlbumPhoto = make18554(scope);
      scope[9] = fn_canCatchAlbumPhoto;
      scope[10] = make18555(void 0);
      scope[11] = make18556(scope);
      scope[12] = make18557(scope);
      scope[13] = make18558(scope);
      scope[14] = make18559(scope);
      scope[15] = make18561(scope);
      scope[16] = make18563(scope);
      scope[17] = make18565(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ALBUM_INBOX_CHANGED_EVENT = void 0;
      exports.albumAccess = make18560(scope);
      exports.canCatchAlbumPhoto = fn_canCatchAlbumPhoto;
      exports.latestAlbumPhoto = make18564(scope);
      exports.requestAlbumAccess = make18562(scope);
      exports.subscribeAlbumChange = make18566(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      const get_Platform = imported3.Platform;
      scope[2] = get_Platform;
      exports.ALBUM_INBOX_CHANGED_EVENT = "DSHAlbumInboxChanged";
      scope[3] = "DSHAlbumInboxChanged";
      scope[4] = "READ_MEDIA_IMAGES";
      scope[5] = "READ_MEDIA_VISUAL_USER_SELECTED";
      scope[6] = "READ_EXTERNAL_STORAGE";
      return void 0;
    }, env);
  }

  // F18552 · androidApi
  function make18552(env) {
    return H.capture(function androidApi() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = globalThis;
      r3 = H.globalValue("Number");
      r2 = env;
      r2 = r2[2];
      r2 = r2.Version;
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      if (!(r2)) {
        r2 = 0;
      }
      return r2;
    }, env);
  }

  // F18553 · nativeModule
  function make18553(env) {
    return H.capture(function nativeModule() {
      var r0, r1;
      r1 = env;
      r1 = r1[1];
      r1 = r1.NativeModules;
      r1 = r1.DSHRecentPhoto;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F18554 · canCatchAlbumPhoto
  function make18554(env) {
    return H.capture(function canCatchAlbumPhoto() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[1];
      r1 = r1.NativeModules;
      r3 = r1.DSHRecentPhoto;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = null;
      }
      r1 = globalThis;
      r2 = H.globalValue("Boolean");
      r1 = r3;
      if (r1) {
        r3 = r3.latestAlbumPhoto;
        r1 = typeof r3 === "function";
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F18555 · normalizePhoto
  function make18555(env) {
    return H.capture(function normalizePhoto(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (!r5) { block = 391; continue; }
            if (!(typeof r5 === "object")) { block = 391; continue; }
            r3 = r5.uri;
            r2 = "";
            r4 = r2;
            if (!(typeof r3 === "string")) { block = 42; continue; }
            r4 = r5.uri;
          case 42:
            r3 = r5.takenAt;
            if (typeof r3 === "number") { block = 72; continue; }
            r3 = globalThis;
            r3 = H.globalValue("Number");
            r3 = r3.NaN;
            block = 78; continue;
          case 72:
            r3 = r5.takenAt;
          case 78:
            if (r4 === r2) { block = 387; continue; }
            r2 = globalThis;
            r6 = H.globalValue("Number");
            r2 = r6.isFinite;
            r2 = Reflect.apply(r2, r6, [r3]);
            if (!r2) { block = 387; continue; }
            r2 = {uri: null, takenAt: null, mediaType: null};
            r2.uri = r4;
            r2.takenAt = r3;
            r4 = r5.mediaType;
            r6 = "image/jpeg";
            r3 = r6;
            if (!(typeof r4 === "string")) { block = 163; continue; }
            r4 = r5.mediaType;
            r3 = r6;
            if (!r4) { block = 163; continue; }
            r3 = r5.mediaType;
          case 163:
            r2.mediaType = r3;
            r3 = r5.name;
            if (!(typeof r3 === "string")) { block = 188; continue; }
            r3 = r5.name;
            if (r3) { block = 192; continue; }
          case 188:
            r3 = {};
            block = 210; continue;
          case 192:
            r4 = {name: null};
            r6 = r5.name;
            r4.name = r6;
            r3 = r4;
          case 210:
            r8 = r2;
            r7 = r3;
            r3 = H.spread(r8, r7);
            r3 = r5.width;
            if (!(typeof r3 === "number")) { block = 244; continue; }
            r3 = r5.width;
            r0 = 0;
            if (r3 > r0) { block = 248; continue; }
          case 244:
            r3 = {};
            block = 266; continue;
          case 248:
            r4 = {width: null};
            r6 = r5.width;
            r4.width = r6;
            r3 = r4;
          case 266:
            r8 = r2;
            r7 = r3;
            r3 = H.spread(r8, r7);
            r3 = r5.height;
            if (!(typeof r3 === "number")) { block = 300; continue; }
            r3 = r5.height;
            r0 = 0;
            if (r3 > r0) { block = 304; continue; }
          case 300:
            r3 = {};
            block = 322; continue;
          case 304:
            r4 = {height: null};
            r6 = r5.height;
            r4.height = r6;
            r3 = r4;
          case 322:
            r8 = r2;
            r7 = r3;
            r3 = H.spread(r8, r7);
            r3 = r5.id;
            if (!(typeof r3 === "string")) { block = 353; continue; }
            r3 = r5.id;
            if (r3) { block = 357; continue; }
          case 353:
            r3 = {};
            block = 375; continue;
          case 357:
            r4 = {id: null};
            r5 = r5.id;
            r4.id = r5;
            r3 = r4;
          case 375:
            r8 = r2;
            r7 = r3;
            r3 = H.spread(r8, r7);
            return r2;
          case 387:
            r1 = null;
            return r1;
          case 391:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F18556 · androidAccess
  function make18556(env) {
    return H.capture(function androidAccess() {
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

  // F18557 · _androidAccess
  function make18557(env) {
    return H.capture(function _androidAccess() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29355(r4);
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

  // F18558 · androidRequest
  function make18558(env) {
    return H.capture(function androidRequest() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[14];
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

  // F18559 · _androidRequest
  function make18559(env) {
    return H.capture(function _androidRequest() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29356(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[14] = r2;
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

  // F18560 · albumAccess
  function make18560(env) {
    return H.capture(function albumAccess() {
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

  // F18561 · _albumAccess
  function make18561(env) {
    return H.capture(function _albumAccess() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29357(r4);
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

  // F18562 · requestAlbumAccess
  function make18562(env) {
    return H.capture(function requestAlbumAccess() {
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

  // F18563 · _requestAlbumAccess
  function make18563(env) {
    return H.capture(function _requestAlbumAccess() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29358(r4);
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

  // F18564 · latestAlbumPhoto
  function make18564(env) {
    return H.capture(function latestAlbumPhoto(arg1) {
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

  // F18565 · _latestAlbumPhoto
  function make18565(env) {
    return H.capture(function _latestAlbumPhoto() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29359(r4);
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

  // F18566 · subscribeAlbumChange
  function make18566(env) {
    return H.capture(function subscribeAlbumChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = H.scope(null);
      r3 = arg1;
      r1[0] = r3;
      r3 = r2[1];
      r4 = r3.NativeModules;
      r4 = r4.DSHRecentPhoto;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = null;
      }
      if (!(r4)) {
        r0 = void 0;
        r4 = make29360(r0);
        return r4;
      }
      r4 = r3.NativeModules;
      r7 = r4.DSHRecentPhoto;
      r3 = r3.NativeEventEmitter;
      r4 = void 0;
      r8 = r4;
      r3 = Reflect.construct(r3, [r7]);
      r5 = H.isObject(r3) ? r3 : r4;
      r4 = r5.addListener;
      r3 = r2[3];
      r2 = make29361(r1);
      r2 = Reflect.apply(r4, r5, [r3, r2]);
      r1[1] = r2;
      r1 = make29362(r1);
      return r1;
    }, env);
  }

  // F29355
  function make29355(env) {
    return H.capture(function fn29355() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make35245(scope));
    }, env);
  }

  // F29356
  function make29356(env) {
    return H.capture(function fn29356() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make35246(scope));
    }, env);
  }

  // F29357
  function make29357(env) {
    return H.capture(function fn29357() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35247(scope));
    }, env);
  }

  // F29358
  function make29358(env) {
    return H.capture(function fn29358() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35248(scope));
    }, env);
  }

  // F29359
  function make29359(env) {
    return H.capture(function fn29359(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make35249(scope));
    }, env);
  }

  // F29360
  function make29360(env) {
    return H.capture(function fn29360() {
      return void 0;
    }, env);
  }

  // F29361
  function make29361(env) {
    return H.capture(function fn29361() {
      const value = env[0];
      return value();
    }, env);
  }

  // F29362
  function make29362(env) {
    return H.capture(function fn29362() {
      const value = env[1];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  // F35245 · ?anon_0_
  function make35245(env) {
    return H.capture(function fn35245() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 566; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 529; continue; }
              handler = 518;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 345; continue; }
              r5 = 1;
              if (r5 === r7) { block = 200; continue; }
              if (r4 === r7) { block = 134; continue; }
              if (r3 === r5) { block = 125; continue; }
              if (r3 === r4) { block = 106; continue; }
              if (!r0) { block = 229; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: "limited", done: true};
              return r7;
            case 106:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 125:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 134:
              handler = 518;
              if (r3 === r5) { block = 191; continue; }
              if (r3 === r4) { block = 172; continue; }
              r8 = "denied";
              if (!r0) { block = 153; continue; }
              r8 = "granted";
            case 153:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 172:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 191:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 200:
              handler = 518;
              if (r3 === r5) { block = 336; continue; }
              if (r3 === r4) { block = 317; continue; }
              if (r0) { block = 298; continue; }
              r7 = r1[0];
              r8 = r7[0];
              r7 = 34;
              if (r8 >= r7) { block = 248; continue; }
            case 229:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: "denied", done: true};
              return r7;
            case 248:
              handler = 518;
              r8 = r1[0];
              r7 = r1[1];
              r9 = r8[1];
              r8 = r7[5];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[2] = r6;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 298:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: "granted", done: true};
              return r5;
            case 317:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 336:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 345:
              handler = 518;
              r5 = 1;
              if (r3 === r5) { block = 509; continue; }
              if (r3 === r4) { block = 490; continue; }
              r7 = env.p;
              r1[1] = r7;
              r10 = H.scope(r7);
              r1[0] = r10;
              r9 = void 0;
              r10[0] = r9;
              r10[1] = r9;
              r8 = r7[7];
              r11 = Reflect.apply(r8, r9, []);
              r10[0] = r11;
              r8 = make37884(r7);
              r10[1] = r8;
              r10 = 33;
              if (r11 >= r10) { block = 454; continue; }
              r10 = r7[6];
              r11 = Reflect.apply(r8, r9, [r10]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 454:
              handler = 518;
              r7 = r7[4];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 490:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 509:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 518:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 529:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 564; continue; }
              if (r3 === r4) { block = 552; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 552:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 564:
              handler = -1;
              throw r0;
            case 566:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F35246 · ?anon_0_
  function make35246(env) {
    return H.capture(function fn35246() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 619; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 582; continue; }
              handler = 571;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 368; continue; }
              r5 = 1;
              if (r5 === r7) { block = 218; continue; }
              if (r4 === r7) { block = 143; continue; }
              if (r3 === r5) { block = 134; continue; }
              if (r3 === r4) { block = 115; continue; }
              r7 = r1[0];
              r7 = r7[1];
              if (!(r0 === r7)) { block = 252; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: "limited", done: true};
              return r7;
            case 115:
              handler = 571;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 134:
              handler = 571;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 143:
              handler = 571;
              if (r3 === r5) { block = 209; continue; }
              if (r3 === r4) { block = 190; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r8 = "denied";
              if (!(r0 === r7)) { block = 171; continue; }
              r8 = "granted";
            case 171:
              handler = 571;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 190:
              handler = 571;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 209:
              handler = 571;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 218:
              handler = 571;
              if (r3 === r5) { block = 359; continue; }
              if (r3 === r4) { block = 340; continue; }
              r7 = r1[0];
              r8 = r7[1];
              if (r0 === r8) { block = 321; continue; }
              r8 = r7[0];
              r7 = 34;
              if (r8 >= r7) { block = 271; continue; }
            case 252:
              handler = 571;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: "denied", done: true};
              return r7;
            case 271:
              handler = 571;
              r8 = r1[0];
              r7 = r1[1];
              r9 = r8[2];
              r8 = r7[5];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[2] = r6;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 321:
              handler = 571;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: "granted", done: true};
              return r5;
            case 340:
              handler = 571;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 359:
              handler = 571;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 368:
              handler = 571;
              r5 = 1;
              if (r3 === r5) { block = 562; continue; }
              if (r3 === r4) { block = 543; continue; }
              r7 = env.p;
              r1[1] = r7;
              r10 = H.scope(r7);
              r1[0] = r10;
              r9 = void 0;
              r10[0] = r9;
              r10[1] = r9;
              r10[2] = r9;
              r8 = r7[7];
              r11 = Reflect.apply(r8, r9, []);
              r10[0] = r11;
              r8 = r7[1];
              r8 = r8.PermissionsAndroid;
              r8 = r8.RESULTS;
              r8 = r8.GRANTED;
              r10[1] = r8;
              r8 = make37885(r7);
              r10[2] = r8;
              r10 = 33;
              if (r11 >= r10) { block = 507; continue; }
              r10 = r7[6];
              r11 = Reflect.apply(r8, r9, [r10]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 507:
              handler = 571;
              r7 = r7[4];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 543:
              handler = 571;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 562:
              handler = 571;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 571:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 582:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 617; continue; }
              if (r3 === r4) { block = 605; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 605:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 617:
              handler = -1;
              throw r0;
            case 619:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F35247 · ?anon_0_
  function make35247(env) {
    return H.capture(function fn35247() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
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
              if (r0 === r4) { block = 192; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 155; continue; }
              handler = 144;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = env.p;
              r8 = r5[9];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, []);
              if (r8) { block = 89; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r8 = {value: "unsupported", done: true};
              return r8;
            case 89:
              handler = 144;
              r5 = r5[11];
              r7 = Reflect.apply(r5, r7, []);
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 144;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 144;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 144:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 155:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 190; continue; }
              if (r3 === r4) { block = 178; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 178:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 190:
              handler = -1;
              throw r0;
            case 192:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35248 · ?anon_0_
  function make35248(env) {
    return H.capture(function fn35248() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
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
              if (r0 === r4) { block = 192; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 155; continue; }
              handler = 144;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = env.p;
              r8 = r5[9];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, []);
              if (r8) { block = 89; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r8 = {value: "unsupported", done: true};
              return r8;
            case 89:
              handler = 144;
              r5 = r5[13];
              r7 = Reflect.apply(r5, r7, []);
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 144;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 144;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 144:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 155:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 190; continue; }
              if (r3 === r4) { block = 178; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 178:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 190:
              handler = -1;
              throw r0;
            case 192:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35249 · ?anon_0_
  function make35249(env) {
    return H.capture(function fn35249(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 308; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 271; continue; }
              handler = 260;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 125; continue; }
              r5 = 1;
              if (r3 === r5) { block = 116; continue; }
              if (r3 === r4) { block = 97; continue; }
              r7 = r1[1];
              r5 = void 0;
              r7 = Reflect.apply(r7, r5, [r0]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 97:
              handler = 260;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 116:
              handler = 260;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 125:
              handler = 260;
              r5 = 1;
              if (r3 === r5) { block = 251; continue; }
              if (r3 === r4) { block = 232; continue; }
              r7 = env.p;
              r9 = r1[0];
              r8 = r7[8];
              r10 = void 0;
              r8 = Reflect.apply(r8, r10, []);
              r11 = null;
              r11 = r8 == r11;
              if (r11) { block = 168; continue; }
              r10 = r8.latestAlbumPhoto;
            case 168:
              handler = 260;
              if (r10) { block = 186; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r10 = {value: null, done: true};
              return r10;
            case 186:
              handler = 260;
              r7 = r7[10];
              r1[1] = r7;
              r7 = r8.latestAlbumPhoto;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 232:
              handler = 260;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 251:
              handler = 260;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 260:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 271:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 306; continue; }
              if (r3 === r4) { block = 294; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 294:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 306:
              handler = -1;
              throw r0;
            case 308:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F37884 · check
  function make37884(env) {
    return H.capture(function check(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r6 = arg1;
      r1 = env;
      r1 = r1[1];
      r3 = r1.PermissionsAndroid;
      r2 = r3.check;
      r1 = r1.PermissionsAndroid;
      r1 = r1.PERMISSIONS;
      r1 = r1[r6];
      r0 = null;
      if (!(!(r1 == r0))) {
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r5 = r4.concat;
        r4 = "android.permission.";
        r1 = Reflect.apply(r5, r4, [r6]);
      }
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F37885 · ask
  function make37885(env) {
    return H.capture(function ask(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r6 = arg1;
      r1 = env;
      r1 = r1[1];
      r3 = r1.PermissionsAndroid;
      r2 = r3.request;
      r1 = r1.PermissionsAndroid;
      r1 = r1.PERMISSIONS;
      r1 = r1[r6];
      r0 = null;
      if (!(!(r1 == r0))) {
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r5 = r4.concat;
        r4 = "android.permission.";
        r1 = Reflect.apply(r5, r4, [r6]);
      }
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  return make2860(void 0);
};
