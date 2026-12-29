// Metro 1236 · embedSessionImages
module.exports = function(H) {
  // F1237
  function make1237(env) {
    return H.capture(function module1236(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make9489(void 0);
      scope[6] = make9490(void 0);
      scope[7] = make9491(scope);
      scope[8] = make9492(scope);
      scope[9] = make9493(scope);
      scope[10] = make9494(scope);
      scope[11] = make9495(scope);
      scope[12] = make9496(scope);
      scope[13] = make9497(scope);
      scope[14] = make9498(scope);
      scope[15] = make9499(scope);
      scope[16] = make9500(scope);
      scope[17] = make9502(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EXPORT_IMAGE_BUDGET = void 0;
      exports.embedSessionImages = make9501(scope);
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
      exports.EXPORT_IMAGE_BUDGET = 20971520;
      scope[4] = 20971520;
      return void 0;
    }, env);
  }

  // F9489 · utf8Length
  function make9489(env) {
    return H.capture(function utf8Length(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = void 0;
              r13 = void 0;
              r11 = 0;
              r0 = 0;
              r10 = arg1;
              r2 = H.begin(r10);
              r9 = 3;
              r8 = 65536;
              r7 = 4;
              r6 = 2048;
              r5 = 2;
              r4 = 128;
              r3 = 1;
              r1 = null;
            case 43:
              handler = -1;
              r14 = r10;
              step = H.next(r2); if (step) { r15 = step.value; } else { r2 = r15 = void 0; };
              r14 = r2;
              if (r14 === r12) { block = 138; continue; }
              handler = 131;
              r14 = r15.codePointAt;
              r14 = Reflect.apply(r14, r15, [r11]);
              if (!(r14 == r1)) { block = 74; continue; }
              r14 = 0;
            case 74:
              handler = 131;
              r13 = r14;
              r15 = r0;
              r16 = r14 < r4;
              r14 = r3;
              if (r16) { block = 125; continue; }
              r16 = r13;
              r17 = r16 < r6;
              r16 = r5;
              if (r17) { block = 122; continue; }
              r17 = r13;
              r18 = r17 < r8;
              r17 = r7;
              if (!r18) { block = 119; continue; }
              r17 = r9;
            case 119:
              handler = 131;
              r16 = r17;
            case 122:
              handler = 131;
              r14 = r16;
            case 125:
              handler = 131;
              r0 = r15 + r14;
              block = 43; continue;
            case 131:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 138:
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

  // F9490 · mediaTypeOf
  function make9490(env) {
    return H.capture(function mediaTypeOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r3 = r4.split;
      r2 = new RegExp("[?#]", "");
      r2 = Reflect.apply(r3, r4, [r2]);
      r4 = r2[0];
      r3 = r4.split;
      r2 = ".";
      r3 = Reflect.apply(r3, r4, [r2]);
      r2 = r3.pop;
      r4 = Reflect.apply(r2, r3, []);
      r0 = null;
      r1 = r4 == r0;
      r3 = void 0;
      if (!(r1)) {
        r2 = r4.toLowerCase;
        r3 = Reflect.apply(r2, r4, []);
      }
      if (!(!(r3 == r0))) {
        r3 = "";
      }
      r2 = {jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif", svg: "image/svg+xml", avif: "image/avif"};
      r2 = r2[r3];
      if (!(!(r2 == r0))) {
        r2 = "image/png";
      }
      return r2;
    }, env);
  }

  // F9491 · fileImage
  function make9491(env) {
    return H.capture(function fileImage(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F9492 · _fileImage
  function make9492(env) {
    return H.capture(function _fileImage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22016(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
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

  // F9493 · attachmentUri
  function make9493(env) {
    return H.capture(function attachmentUri(arg1, arg2) {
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

  // F9494 · _attachmentUri
  function make9494(env) {
    return H.capture(function _attachmentUri() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22017(r4);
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

  // F9495 · remoteImage
  function make9495(env) {
    return H.capture(function remoteImage(arg1, arg2) {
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

  // F9496 · _remoteImage
  function make9496(env) {
    return H.capture(function _remoteImage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22018(r4);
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

  // F9497 · loadImage
  function make9497(env) {
    return H.capture(function loadImage(arg1, arg2, arg3) {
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

  // F9498 · _loadImage
  function make9498(env) {
    return H.capture(function _loadImage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22019(r4);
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

  // F9499 · resourceKey
  function make9499(env) {
    return H.capture(function resourceKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = arg1;
      if (!(typeof r4 === "string")) {
        r2 = r4.attachmentId;
        if (!(r2)) {
          r2 = r4.uri;
          if (!(r2)) {
            r5 = r4.data;
            r3 = "";
            if (r5) {
              r9 = r4.mediaType;
              r8 = r4.data;
              r5 = globalThis;
              r5 = H.globalValue("HermesInternal");
              r7 = r5.concat;
              r6 = ";base64,";
              r5 = "data:";
              r3 = Reflect.apply(r7, r5, [r9, r6, r8]);
            }
            r2 = r3;
          }
        } else {
          r6 = r4.attachmentId;
          r3 = globalThis;
          r3 = H.globalValue("HermesInternal");
          r5 = r3.concat;
          r3 = "attachment:";
          r2 = Reflect.apply(r5, r3, [r6]);
        }
        return r2;
      }
      r2 = env;
      r5 = r2[0];
      r3 = r2[1];
      r2 = r3[5];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.parseLocalImageUrl;
      r6 = Reflect.apply(r2, r0, [r4]);
      r2 = r4;
      if (r6) {
        r3 = r3[5];
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.parseLocalImageUrl;
        r3 = Reflect.apply(r3, r0, [r4]);
        r1 = null;
        r1 = r3 == r1;
        r5 = void 0;
        if (!(r1)) {
          r5 = r3.id;
        }
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r4 = r3.concat;
        r3 = "local:";
        r2 = Reflect.apply(r4, r3, [r5]);
      }
      return r2;
    }, env);
  }

  // F9500 · extraImages
  function make9500(env) {
    return H.capture(function extraImages(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = arg1;
      r2 = globalThis;
      r6 = H.globalValue("Set");
      r7 = r4.images;
      r1 = null;
      if (!(!(r7 == r1))) {
        r7 = [];
      }
      r2 = env;
      r3 = H.scope(env);
      r5 = r7.map;
      r2 = r2[15];
      r10 = Reflect.apply(r5, r7, [r2]);
      r5 = void 0;
      r11 = r5;
      r2 = Reflect.construct(r6, [r10]);
      r2 = H.isObject(r2) ? r2 : r5;
      r3[0] = r2;
      r5 = r4.images;
      if (!(!(r5 == r1))) {
        r5 = [];
      }
      r2 = [];
      r8 = 0;
      r10 = r2;
      r9 = r5;
      r0 = H.append(r10, r9, r8);
      r5 = r4.blocks;
      if (!(!(r5 == r1))) {
        r5 = [];
      }
      r4 = r5.flatMap;
      r3 = make22020(r3);
      r9 = Reflect.apply(r4, r5, [r3]);
      r10 = r2;
      r8 = r0;
      r0 = H.append(r10, r9, r8);
      return r2;
    }, env);
  }

  // F9501 · embedSessionImages
  function make9501(env) {
    return H.capture(function embedSessionImages(arg1, arg2, arg3) {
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

  // F9502 · _embedSessionImages
  function make9502(env) {
    return H.capture(function _embedSessionImages() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22021(r4);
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

  // F22016
  function make22016(env) {
    return H.capture(function fn22016(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make31431(scope));
    }, env);
  }

  // F22017
  function make22017(env) {
    return H.capture(function fn22017(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make31432(scope));
    }, env);
  }

  // F22018
  function make22018(env) {
    return H.capture(function fn22018(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[9] = 0;
      scope[10] = 0;
      scope[7] = 0;
      return H.generator(make31433(scope));
    }, env);
  }

  // F22019
  function make22019(env) {
    return H.capture(function fn22019(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31434(scope));
    }, env);
  }

  // F22020
  function make22020(env) {
    return H.capture(function fn22020(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r3 = r2.type;
      r1 = "tool-call";
      if (!(r3 === r1)) {
        r1 = [];
      } else {
        r4 = r2.images;
        r0 = null;
        if (!(!(r4 == r0))) {
          r4 = [];
        }
        r2 = env;
        r3 = r4.filter;
        r2 = make31435(r2);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F22021
  function make22021(env) {
    return H.capture(function fn22021(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = arguments[3];
      scope[3] = value;
      scope[27] = 0;
      scope[28] = 0;
      scope[25] = 0;
      const value2 = H.generator(make31436(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F31431 · ?anon_0_
  function make31431(env) {
    return H.capture(function fn31431(arg1, arg2, arg3) {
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
              if (r0 === r4) { block = 696; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 659; continue; }
              handler = 648;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 420; continue; }
              r5 = 1;
              if (r5 === r7) { block = 209; continue; }
              if (r3 === r5) { block = 200; continue; }
              if (r3 === r4) { block = 181; continue; }
              r7 = r1[3];
              r7[4] = r0;
              r8 = r7[4];
              if (r8) { block = 114; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r8 = {value: "missing", done: true};
              return r8;
            case 114:
              handler = 648;
              r8 = {uri: null, bytes: null};
              r10 = r7[2];
              r9 = r7[4];
              r9 = r10 + r9;
              r8.uri = r9;
              r9 = r7[2];
              r9 = r9.length;
              r7 = r7[4];
              r7 = r7.length;
              r7 = r9 + r7;
              r8.bytes = r7;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 181:
              handler = 648;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 200:
              handler = 648;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 209:
              handler = 648;
              if (r3 === r5) { block = 411; continue; }
              if (r3 === r4) { block = 392; continue; }
              r7 = r1[3];
              r7[3] = r0;
              r8 = globalThis;
              r10 = H.globalValue("Math");
              r9 = r10.ceil;
              r12 = H.globalValue("Number");
              r8 = r7[3];
              r11 = r8.size;
              r8 = void 0;
              r8 = Reflect.apply(r12, r8, [r11]);
              r8 = r8 / r6;
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = 4;
              r9 = r9 * r8;
              r8 = r7[2];
              r8 = r8.length;
              r8 = r9 + r8;
              r7 = r7[0];
              if (r8 > r7) { block = 373; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r8 = r8[3];
              r8 = r8.default;
              r10 = r8.fs;
              r9 = r10.readFile;
              r8 = r7[1];
              r7 = "base64";
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 373:
              handler = 648;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: "overBudget", done: true};
              return r5;
            case 392:
              handler = 648;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 411:
              handler = 648;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 420:
              handler = 648;
              r5 = 1;
              if (r3 === r5) { block = 639; continue; }
              if (r3 === r4) { block = 620; continue; }
              r7 = env.p;
              r1[4] = r7;
              r10 = H.scope(null);
              r1[3] = r10;
              r14 = r1[0];
              r13 = r1[1];
              r8 = r1[2];
              r10[0] = r8;
              r11 = void 0;
              r10[1] = r11;
              r10[2] = r11;
              r10[3] = r11;
              r10[4] = r11;
              r12 = r14.replace;
              r9 = "";
              r8 = new RegExp("^file:\\/\\/", "");
              r9 = Reflect.apply(r12, r14, [r8, r9]);
              r10[1] = r9;
              if (r13) { block = 533; continue; }
              r8 = r7[6];
              r13 = Reflect.apply(r8, r11, [r9]);
            case 533:
              handler = 648;
              r8 = globalThis;
              r8 = H.globalValue("HermesInternal");
              r12 = r8.concat;
              r11 = ";base64,";
              r8 = "data:";
              r8 = Reflect.apply(r12, r8, [r13, r11]);
              r10[2] = r8;
              r7 = r7[3];
              r7 = r7.default;
              r8 = r7.fs;
              r7 = r8.stat;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 620:
              handler = 648;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 639:
              handler = 648;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 648:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 659:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 694; continue; }
              if (r3 === r4) { block = 682; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 682:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 694:
              handler = -1;
              throw r0;
            case 696:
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

  // F31432 · ?anon_0_
  function make31432(env) {
    return H.capture(function fn31432(arg1, arg2) {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 805; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 768; continue; }
              handler = 757;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 208; continue; }
              r5 = 1;
              if (r5 === r7) { block = 161; continue; }
              if (r3 === r5) { block = 152; continue; }
              if (r3 === r4) { block = 133; continue; }
              r7 = r1[2];
              r7[4] = r0;
              r7 = r7[4];
              r9 = r7.status;
              r7 = "ready";
              r8 = void 0;
              if (!(r9 === r7)) { block = 114; continue; }
              r7 = r1[2];
              r7 = r7[4];
              r8 = r7.uri;
            case 114:
              handler = 757;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 133:
              handler = 757;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 152:
              handler = 757;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 161:
              handler = 757;
              if (r3 === r5) { block = 199; continue; }
              if (r3 === r4) { block = 180; continue; }
              if (r0) { block = 568; continue; }
              block = 511; continue;
            case 180:
              handler = 757;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 199:
              handler = 757;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 208:
              handler = 757;
              r5 = 1;
              if (r3 === r5) { block = 748; continue; }
              if (r3 === r4) { block = 729; continue; }
              r9 = env.p;
              r1[3] = r9;
              r10 = H.scope(r9);
              r1[2] = r10;
              r12 = r1[0];
              r11 = r1[1];
              r10[0] = r11;
              r7 = void 0;
              r10[1] = r7;
              r10[2] = r7;
              r10[3] = r7;
              r10[4] = r7;
              r8 = r12.api;
              r10[1] = r8;
              r12 = r12.sessionId;
              r10[2] = r12;
              r11 = r11.attachmentId;
              r10[3] = r11;
              if (r11) { block = 323; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 323:
              handler = 757;
              r13 = r9[0];
              r10 = r9[1];
              r10 = r10[3];
              r10 = Reflect.apply(r13, r7, [r10]);
              r10 = r10.peekAttachment;
              r8 = r8.session;
              r8 = Reflect.apply(r10, r7, [r8, r12, r11]);
              r10 = null;
              r11 = r8 == r10;
              r12 = void 0;
              if (r11) { block = 374; continue; }
              r12 = r8.status;
            case 374:
              handler = 757;
              r11 = "missing";
              if (r12 === r11) { block = 511; continue; }
              r10 = r8 == r10;
              r11 = void 0;
              if (r10) { block = 399; continue; }
              r11 = r8.status;
            case 399:
              handler = 757;
              r10 = "ready";
              if (!(r11 === r10)) { block = 568; continue; }
              r9 = r9[3];
              r9 = r9.default;
              r10 = r9.fs;
              r9 = r10.exists;
              r13 = r8.uri;
              r12 = r13.replace;
              r11 = "";
              r8 = new RegExp("^file:\\/\\/", "");
              r8 = Reflect.apply(r12, r13, [r8, r11]);
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = r9.catch;
              r7 = make36370(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 511:
              handler = 757;
              r5 = r1[2];
              r7 = r1[3];
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r10 = void 0;
              r7 = Reflect.apply(r8, r10, [r7]);
              r9 = r7.forgetAttachment;
              r7 = r5[1];
              r8 = r7.session;
              r7 = r5[2];
              r5 = r5[3];
              r5 = Reflect.apply(r9, r10, [r8, r7, r5]);
            case 568:
              handler = 757;
              r5 = r1[2];
              r7 = r1[3];
              r9 = r7[0];
              r8 = r7[1];
              r8 = r8[3];
              r13 = void 0;
              r8 = Reflect.apply(r9, r13, [r8]);
              r12 = r8.ensureAttachment;
              r8 = r5[1];
              r11 = r8.session;
              r10 = r5[2];
              r9 = r5[3];
              r8 = r5[0];
              r8 = r8.mediaType;
              r14 = r7[0];
              r7 = r7[1];
              r7 = r7[4];
              r7 = Reflect.apply(r14, r13, [r7]);
              r14 = r7.canFetchAttachmentFile;
              r7 = r5[1];
              r14 = Reflect.apply(r14, r13, [r7]);
              r7 = void 0;
              if (!r14) { block = 673; continue; }
              r14 = r1[2];
              r7 = make36372(r14);
            case 673:
              handler = 757;
              r16 = make36371(r5);
              r21 = void 0;
              r20 = r11;
              r19 = r10;
              r18 = r9;
              r17 = r8;
              r15 = r7;
              r7 = Reflect.apply(r12, r21, [r20, r19, r18, r17, r16, r15]);
              r1[4] = r4;
              r5 = 1;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 729:
              handler = 757;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 748:
              handler = 757;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 757:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 768:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 803; continue; }
              if (r3 === r4) { block = 791; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 791:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 803:
              handler = -1;
              throw r0;
            case 805:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F31433 · ?anon_0_
  function make31433(env) {
    return H.capture(function fn31433(arg1, arg2) {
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
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1532; continue; }
              r0 = arg2;
              r3 = arg1;
              r23 = r2;
              r7 = 3;
              r22 = 0;
              r21 = env.p;
              r20 = void 0;
              r19 = "GET";
              r5 = 1;
              r18 = 4;
              r17 = 5;
              r16 = "image/";
              r15 = ";";
              r14 = null;
              r13 = globalThis;
              r12 = 300;
              r11 = 200;
              r10 = 8;
              r9 = 6;
              r8 = 7;
              if (r23 === r7) { block = 1498; continue; }
            case 95:
              handler = 1463;
              r2 = r4;
              r1[10] = r4;
              r23 = r1[9];
              if (r22 === r23) { block = 1305; continue; }
              if (r5 === r23) { block = 708; continue; }
              if (r4 === r23) { block = 601; continue; }
              if (r7 === r23) { block = 562; continue; }
              if (r18 === r23) { block = 312; continue; }
              if (r17 === r23) { block = 273; continue; }
              if (r9 === r23) { block = 234; continue; }
              if (r8 === r23) { block = 195; continue; }
              if (r3 === r5) { block = 186; continue; }
              if (!(r3 === r4)) { block = 627; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 186:
              handler = 1463;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 195:
              handler = 1463;
              if (r3 === r5) { block = 225; continue; }
              if (!(r3 === r4)) { block = 342; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 225:
              handler = 1463;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 234:
              handler = 1463;
              if (r3 === r5) { block = 264; continue; }
              if (!(r3 === r4)) { block = 455; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 264:
              handler = 1463;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 273:
              handler = 1463;
              if (r3 === r5) { block = 303; continue; }
              if (!(r3 === r4)) { block = 1016; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 303:
              handler = 1463;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 312:
              handler = 1463;
              if (r3 === r5) { block = 553; continue; }
              r1[3] = r0;
              if (r3 === r4) { block = 440; continue; }
              r1[7] = r22;
              r23 = r1[5];
              r24 = r23[3];
              if (r24) { block = 365; continue; }
            case 342:
              handler = 1463;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r25 = r1[3];
              r24 = {value: null, done: true};
              r24.value = r25;
              return r24;
            case 365:
              handler = 1463;
              r24 = r1[6];
              r24 = r24[3];
              r24 = r24.default;
              r25 = r24.fs;
              r24 = r25.unlink;
              r23 = r23[3];
              r25 = Reflect.apply(r24, r25, [r23]);
              r24 = r25.catch;
              r23 = make36373(r20);
              r24 = Reflect.apply(r24, r25, [r23]);
              r1[9] = r8;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 440:
              handler = 1463;
              r1[7] = r22;
              r23 = r1[5];
              r24 = r23[3];
              if (r24) { block = 478; continue; }
            case 455:
              handler = 1463;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r25 = r1[3];
              r24 = {value: null, done: true};
              r24.value = r25;
              return r24;
            case 478:
              handler = 1463;
              r24 = r1[6];
              r24 = r24[3];
              r24 = r24.default;
              r25 = r24.fs;
              r24 = r25.unlink;
              r23 = r23[3];
              r25 = Reflect.apply(r24, r25, [r23]);
              r24 = r25.catch;
              r23 = make36373(r20);
              r24 = Reflect.apply(r24, r25, [r23]);
              r1[9] = r9;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 553:
              handler = 1463;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 562:
              handler = 1463;
              if (r3 === r5) { block = 592; continue; }
              if (!(r3 === r4)) { block = 1183; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 592:
              handler = 1463;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 601:
              handler = 1463;
              r23 = r1[5];
              r24 = r1[8];
              r6 = r24;
              r1[4] = r24;
              r1[7] = r22;
              r24 = r23[3];
              if (r24) { block = 633; continue; }
            case 627:
              handler = 1463;
              r24 = r1[4];
              throw r24;
            case 633:
              handler = 1463;
              r24 = r1[6];
              r24 = r24[3];
              r24 = r24.default;
              r25 = r24.fs;
              r24 = r25.unlink;
              r23 = r23[3];
              r25 = Reflect.apply(r24, r25, [r23]);
              r24 = r25.catch;
              r23 = make36373(r20);
              r24 = Reflect.apply(r24, r25, [r23]);
              r1[9] = r10;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 708:
              handler = 1463;
              if (r3 === r5) { block = 1296; continue; }
              if (r3 === r4) { block = 1277; continue; }
              r23 = r1[5];
              r23[2] = r0;
              r25 = r23[2];
              r24 = r25.path;
              r24 = Reflect.apply(r24, r25, []);
              r23[3] = r24;
              r23 = r23[3];
              if (r23) { block = 773; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: "missing", done: true};
              return r23;
            case 773:
              handler = 1463;
              r23 = r1[5];
              r1[7] = r5;
              r25 = r23[2];
              r24 = r25.info;
              r24 = Reflect.apply(r24, r25, []);
              r23[4] = r24;
              r23 = r23[4];
              r23 = r23.status;
              if (r23 < r11) { block = 1168; continue; }
              r23 = r1[5];
              r23 = r23[4];
              r23 = r23.status;
              if (r23 >= r12) { block = 1168; continue; }
              r23 = r1[5];
              r25 = H.globalValue("Object");
              r24 = r25.entries;
              r23 = r23[4];
              r23 = r23.headers;
              r1[2] = r23;
              if (!(r23 == r14)) { block = 873; continue; }
              r23 = {};
              r1[2] = r23;
            case 873:
              handler = 1463;
              r23 = r1[2];
              r25 = Reflect.apply(r24, r25, [r23]);
              r24 = r25.find;
              r23 = make36374(r20);
              r23 = Reflect.apply(r24, r25, [r23]);
              r25 = r23 == r14;
              r24 = void 0;
              if (r25) { block = 910; continue; }
              r24 = r23[1];
            case 910:
              handler = 1463;
              r23 = r1[5];
              r23[5] = r24;
              r24 = r23[5];
              if (typeof r24 === "string") { block = 949; continue; }
              r24 = r1[6];
              r25 = r24[6];
              r24 = r23[0];
              r24 = Reflect.apply(r25, r20, [r24]);
              block = 976; continue;
            case 949:
              handler = 1463;
              r25 = r23[5];
              r23 = r25.split;
              r23 = Reflect.apply(r23, r25, [r15]);
              r25 = r23[0];
              r23 = r25.trim;
              r24 = Reflect.apply(r23, r25, []);
            case 976:
              handler = 1463;
              r23 = r1[5];
              r23[6] = r24;
              r24 = r23[6];
              r23 = r24.startsWith;
              r23 = Reflect.apply(r23, r24, [r16]);
              if (r23) { block = 1110; continue; }
              r1[7] = r22;
              r23 = r1[5];
              r24 = r23[3];
              if (r24) { block = 1035; continue; }
            case 1016:
              handler = 1463;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r24 = {value: "missing", done: true};
              return r24;
            case 1035:
              handler = 1463;
              r24 = r1[6];
              r24 = r24[3];
              r24 = r24.default;
              r25 = r24.fs;
              r24 = r25.unlink;
              r23 = r23[3];
              r25 = Reflect.apply(r24, r25, [r23]);
              r24 = r25.catch;
              r23 = make36373(r20);
              r24 = Reflect.apply(r24, r25, [r23]);
              r1[9] = r17;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1110:
              handler = 1463;
              r23 = r1[5];
              r24 = r1[6];
              r26 = r24[7];
              r25 = r23[3];
              r24 = r23[6];
              r23 = r23[1];
              r24 = Reflect.apply(r26, r20, [r25, r24, r23]);
              r1[9] = r18;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1168:
              handler = 1463;
              r1[7] = r22;
              r23 = r1[5];
              r24 = r23[3];
              if (r24) { block = 1202; continue; }
            case 1183:
              handler = 1463;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r24 = {value: "missing", done: true};
              return r24;
            case 1202:
              handler = 1463;
              r24 = r1[6];
              r24 = r24[3];
              r24 = r24.default;
              r25 = r24.fs;
              r24 = r25.unlink;
              r23 = r23[3];
              r25 = Reflect.apply(r24, r25, [r23]);
              r24 = r25.catch;
              r23 = make36373(r20);
              r24 = Reflect.apply(r24, r25, [r23]);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1277:
              handler = 1463;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1296:
              handler = 1463;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1305:
              handler = 1463;
              if (r3 === r5) { block = 1454; continue; }
              if (r3 === r4) { block = 1435; continue; }
              r1[6] = r21;
              r23 = H.scope(null);
              r1[5] = r23;
              r25 = r1[0];
              r23[0] = r25;
              r24 = r1[1];
              r23[1] = r24;
              r23[2] = r20;
              r23[3] = r20;
              r23[4] = r20;
              r23[5] = r20;
              r23[6] = r20;
              r23 = r21[3];
              r26 = r23.default;
              r24 = r26.config;
              r23 = {fileCache: true, timeout: 30000};
              r24 = Reflect.apply(r24, r26, [r23]);
              r23 = r24.fetch;
              r24 = Reflect.apply(r23, r24, [r19, r25]);
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1435:
              handler = 1463;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1454:
              handler = 1463;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1463:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[8] = r23;
              r23 = r1[7];
              if (r22 === r23) { block = 1489; continue; }
              r1[9] = r4;
              block = 95; continue;
            case 1489:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 1498:
              handler = -1;
              if (r3 === r5) { block = 1530; continue; }
              if (r3 === r4) { block = 1518; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1518:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1530:
              handler = -1;
              throw r0;
            case 1532:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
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

  // F31434 · ?anon_0_
  function make31434(env) {
    return H.capture(function fn31434(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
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
              if (r0 === r4) { block = 1567; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r22 = 0;
              r21 = globalThis;
              r20 = ";base64,";
              r19 = "data:";
              r18 = void 0;
              r17 = 4;
              r16 = "file://";
              r15 = null;
              r14 = 6;
              r13 = 8;
              r12 = 9;
              r11 = env.p;
              r10 = 5;
              r9 = "missing";
              r8 = 7;
              if (r6 === r7) { block = 1533; continue; }
            case 93:
              handler = 1492;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r22 === r6) { block = 745; continue; }
              if (r5 === r6) { block = 722; continue; }
              if (r4 === r6) { block = 713; continue; }
              if (r7 === r6) { block = 650; continue; }
              if (r17 === r6) { block = 507; continue; }
              if (r10 === r6) { block = 464; continue; }
              if (r14 === r6) { block = 333; continue; }
              if (r8 === r6) { block = 290; continue; }
              if (r13 === r6) { block = 227; continue; }
              if (r3 === r5) { block = 218; continue; }
              if (r3 === r4) { block = 195; continue; }
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 195:
              handler = 1492;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 218:
              handler = 1492;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 227:
              handler = 1492;
              if (r3 === r5) { block = 281; continue; }
              if (r3 === r4) { block = 258; continue; }
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 258:
              handler = 1492;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 281:
              handler = 1492;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 290:
              handler = 1492;
              if (r3 === r5) { block = 324; continue; }
              r24 = r0;
              if (!(r3 === r4)) { block = 359; continue; }
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 324:
              handler = 1492;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 333:
              handler = 1492;
              if (r3 === r5) { block = 455; continue; }
              if (r3 === r4) { block = 432; continue; }
              r6 = r1[3];
              r6[4] = r0;
              r23 = r6[4];
              r24 = r9;
              if (r23) { block = 382; continue; }
            case 359:
              handler = 1492;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 382:
              handler = 1492;
              r23 = r1[4];
              r24 = r23[7];
              r23 = r6[4];
              r6 = r6[2];
              r23 = Reflect.apply(r24, r18, [r23, r18, r6]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r23;
              return r6;
            case 432:
              handler = 1492;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 455:
              handler = 1492;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 464:
              handler = 1492;
              if (r3 === r5) { block = 498; continue; }
              r24 = r0;
              if (!(r3 === r4)) { block = 536; continue; }
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 498:
              handler = 1492;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 507:
              handler = 1492;
              if (r3 === r5) { block = 641; continue; }
              if (r3 === r4) { block = 618; continue; }
              r6 = r1[3];
              r6[3] = r0;
              r23 = r6[3];
              r24 = r9;
              if (r23) { block = 559; continue; }
            case 536:
              handler = 1492;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 559:
              handler = 1492;
              r23 = r1[4];
              r25 = r23[7];
              r24 = r6[3];
              r23 = r6[1];
              r23 = r23.mediaType;
              r6 = r6[2];
              r23 = Reflect.apply(r25, r18, [r24, r23, r6]);
              r1[6] = r10;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r23;
              return r6;
            case 618:
              handler = 1492;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 641:
              handler = 1492;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 650:
              handler = 1492;
              if (r3 === r5) { block = 704; continue; }
              if (r3 === r4) { block = 681; continue; }
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 681:
              handler = 1492;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 704:
              handler = 1492;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 713:
              handler = 1492;
              r1[5] = r5;
              block = 1210; continue;
            case 722:
              handler = 1492;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: "missing", done: true};
              return r6;
            case 745:
              handler = 1492;
              if (r3 === r5) { block = 1483; continue; }
              if (r3 === r4) { block = 1464; continue; }
              r1[4] = r11;
              r23 = H.scope(null);
              r1[3] = r23;
              r24 = r1[0];
              r23[0] = r24;
              r6 = r1[1];
              r23[1] = r6;
              r25 = r1[2];
              r23[2] = r25;
              r23[3] = r18;
              r23[4] = r18;
              r1[5] = r5;
              if (!(typeof r6 === "string")) { block = 1172; continue; }
              r26 = new RegExp("^data:image\\/", "i");
              r23 = r26.test;
              r23 = Reflect.apply(r23, r26, [r6]);
              if (r23) { block = 1126; continue; }
              r27 = r11[0];
              r26 = r11[1];
              r23 = r26[5];
              r23 = Reflect.apply(r27, r18, [r23]);
              r23 = r23.parseLocalImageUrl;
              r23 = Reflect.apply(r23, r18, [r6]);
              if (r23) { block = 1042; continue; }
              r29 = new RegExp("^https?:\\/\\/", "i");
              r28 = r29.test;
              r28 = Reflect.apply(r28, r29, [r6]);
              if (r28) { block = 1005; continue; }
              r28 = r6.startsWith;
              r28 = Reflect.apply(r28, r6, [r16]);
              if (!r28) { block = 944; continue; }
              r28 = r26[5];
              r28 = Reflect.apply(r27, r18, [r28]);
              r28 = r28.isRenderableImageUrl;
              r28 = Reflect.apply(r28, r18, [r6]);
              if (r28) { block = 967; continue; }
            case 944:
              handler = 1492;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r28 = {value: "missing", done: true};
              return r28;
            case 967:
              handler = 1492;
              r28 = r11[7];
              r29 = Reflect.apply(r28, r18, [r6, r18, r25]);
              r1[6] = r12;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 1005:
              handler = 1492;
              r28 = r11[11];
              r29 = Reflect.apply(r28, r18, [r6, r25]);
              r1[6] = r13;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 1042:
              handler = 1492;
              if (r24) { block = 1068; continue; }
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r28 = {value: "missing", done: true};
              return r28;
            case 1068:
              handler = 1492;
              r26 = r26[6];
              r26 = Reflect.apply(r27, r18, [r26]);
              r26 = r26.localImageUriForExport;
              r24 = r24.api;
              r23 = r23.id;
              r24 = Reflect.apply(r26, r18, [r24, r23]);
              r1[6] = r14;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1126:
              handler = 1492;
              r24 = {uri: null, bytes: null};
              r24.uri = r6;
              r23 = r11[5];
              r23 = Reflect.apply(r23, r18, [r6]);
              r24.bytes = r23;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 1172:
              handler = 1492;
              r23 = r6.data;
              if (r23) { block = 1345; continue; }
              r26 = r6.uri;
              r24 = r26 == r15;
              r23 = void 0;
              if (r24) { block = 1207; continue; }
              r24 = r26.startsWith;
              r23 = Reflect.apply(r24, r26, [r16]);
            case 1207:
              handler = 1492;
              if (r23) { block = 1293; continue; }
            case 1210:
              handler = 1492;
              r23 = r1[3];
              r24 = r23[0];
              if (r24) { block = 1244; continue; }
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r24 = {value: "missing", done: true};
              return r24;
            case 1244:
              handler = 1492;
              r24 = r1[4];
              r26 = r24[9];
              r24 = r23[0];
              r23 = r23[1];
              r24 = Reflect.apply(r26, r18, [r24, r23]);
              r1[6] = r17;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1293:
              handler = 1492;
              r1[5] = r4;
              r26 = r11[7];
              r24 = r6.uri;
              r23 = r6.mediaType;
              r24 = Reflect.apply(r26, r18, [r24, r23, r25]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1345:
              handler = 1492;
              r24 = r6.mediaType;
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r23 = Reflect.apply(r23, r19, [r24, r20]);
              r26 = r23.length;
              r24 = r6.data;
              r24 = r24.length;
              r24 = r26 + r24;
              if (r24 > r25) { block = 1441; continue; }
              r6 = r6.data;
              r6 = r23 + r6;
              r23 = {uri: null, bytes: null};
              r23.uri = r6;
              r6 = r6.length;
              r23.bytes = r6;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r23;
              return r6;
            case 1441:
              handler = 1492;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: "overBudget", done: true};
              return r6;
            case 1464:
              handler = 1492;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1483:
              handler = 1492;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1492:
              handler = -1;
              r6 = caught;
              r23 = r1[5];
              if (r22 === r23) { block = 1524; continue; }
              if (r5 === r23) { block = 1515; continue; }
              r1[6] = r4;
              block = 93; continue;
            case 1515:
              handler = -1;
              r1[6] = r5;
              block = 93; continue;
            case 1524:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1533:
              handler = -1;
              if (r3 === r5) { block = 1565; continue; }
              if (r3 === r4) { block = 1553; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1553:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1565:
              handler = -1;
              throw r0;
            case 1567:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r32 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r32);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31435
  function make31435(env) {
    return H.capture(function fn31435(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = arg1;
      r2 = env;
      r4 = r2[0];
      r3 = r4.has;
      if (!(typeof r7 === "string")) {
        r2 = r7.attachmentId;
        if (!(r2)) {
          r2 = r7.uri;
          if (!(r2)) {
            r6 = r7.data;
            r5 = "";
            if (r6) {
              r11 = r7.mediaType;
              r10 = r7.data;
              r6 = globalThis;
              r6 = H.globalValue("HermesInternal");
              r9 = r6.concat;
              r8 = ";base64,";
              r6 = "data:";
              r5 = Reflect.apply(r9, r6, [r11, r8, r10]);
            }
            r2 = r5;
          }
        } else {
          r8 = r7.attachmentId;
          r5 = globalThis;
          r5 = H.globalValue("HermesInternal");
          r6 = r5.concat;
          r5 = "attachment:";
          r2 = Reflect.apply(r6, r5, [r8]);
        }
      } else {
        r5 = env.p;
        r8 = r5[0];
        r6 = r5[1];
        r5 = r6[5];
        r0 = void 0;
        r5 = Reflect.apply(r8, r0, [r5]);
        r5 = r5.parseLocalImageUrl;
        r9 = Reflect.apply(r5, r0, [r7]);
        r5 = r7;
        if (r9) {
          r6 = r6[5];
          r6 = Reflect.apply(r8, r0, [r6]);
          r6 = r6.parseLocalImageUrl;
          r6 = Reflect.apply(r6, r0, [r7]);
          r1 = null;
          r1 = r6 == r1;
          r8 = void 0;
          if (!(r1)) {
            r8 = r6.id;
          }
          r6 = globalThis;
          r6 = H.globalValue("HermesInternal");
          r7 = r6.concat;
          r6 = "local:";
          r5 = Reflect.apply(r7, r6, [r8]);
        }
        r2 = r5;
      }
      r2 = Reflect.apply(r3, r4, [r2]);
      r1 = !r2;
      return r1;
    }, env);
  }

  // F31436 · ?anon_0_
  function make31436(env) {
    return H.capture(function fn31436(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[28];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2065; continue; }
              r0 = arg2;
              r3 = arg1;
              r22 = r2;
              r7 = 3;
              r21 = 4;
              r20 = 6;
              r19 = 7;
              r18 = 9;
              r5 = 1;
              r17 = 0;
              r16 = void 0;
              r15 = "";
              r14 = null;
              r13 = 10;
              r12 = "image/png";
              r11 = 5;
              r10 = env.p;
              r9 = globalThis;
              r8 = 8;
              if (r22 === r7) { block = 2031; continue; }
            case 82:
              handler = 1944;
              r2 = r4;
              r1[28] = r4;
              r22 = r1[27];
              switch (r22) {
                case 0: block = 1222; break;
                case 1: block = 1045; break;
                case 2: block = 1025; break;
                case 3: block = 374; break;
                case 4: block = 354; break;
                case 5: block = 268; break;
                case 6: block = 248; break;
                case 7: block = 228; break;
                case 8: block = 131; break;
                case 9: block = 111; break;
                default: block = 1395;
              }
              continue;
            case 111:
              handler = 1944;
              r22 = r1[26];
              r6 = r22;
              r1[25] = r5;
              r23 = r1[15];
              H.close(r23, true);
              throw r22;
            case 131:
              handler = 1944;
              if (r3 === r5) { block = 219; continue; }
              if (r3 === r4) { block = 167; continue; }
              r24 = r1[19];
              r23 = r1[20];
              r22 = r0.markdown;
              r22 = Reflect.apply(r24, r23, [r22]);
              r1[25] = r7;
              block = 778; continue;
            case 167:
              handler = 1944;
              r1[25] = r7;
              r22 = r1[13];
              H.close(r22, false);
              r1[25] = r5;
              r22 = r1[11];
              H.close(r22, false);
              r1[25] = r17;
              r22 = r1[4];
              H.close(r22, false);
              r2 = r7;
              r1[28] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 219:
              handler = 1944;
              r2 = r7;
              r1[28] = r7;
              throw r0;
            case 228:
              handler = 1944;
              r22 = r1[26];
              r6 = r22;
              r1[25] = r7;
              r23 = r1[13];
              H.close(r23, true);
              throw r22;
            case 248:
              handler = 1944;
              r22 = r1[26];
              r6 = r22;
              r1[25] = r5;
              r23 = r1[11];
              H.close(r23, true);
              throw r22;
            case 268:
              handler = 1944;
              if (r3 === r5) { block = 345; continue; }
              if (r3 === r4) { block = 304; continue; }
              r24 = r1[24];
              r23 = r1[23];
              r22 = r0.markdown;
              r22 = Reflect.apply(r24, r23, [r22]);
              r1[25] = r5;
              block = 439; continue;
            case 304:
              handler = 1944;
              r1[25] = r5;
              r22 = r1[7];
              H.close(r22, false);
              r1[25] = r17;
              r22 = r1[4];
              H.close(r22, false);
              r2 = r7;
              r1[28] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 345:
              handler = 1944;
              r2 = r7;
              r1[28] = r7;
              throw r0;
            case 354:
              handler = 1944;
              r22 = r1[26];
              r6 = r22;
              r1[25] = r5;
              r23 = r1[7];
              H.close(r23, true);
              throw r22;
            case 374:
              handler = 1944;
              if (r3 === r5) { block = 1016; continue; }
              if (r3 === r4) { block = 986; continue; }
              r22 = r1[22];
              r23 = r1[21];
              r22[10] = r0;
              r24 = [];
              r22[11] = r24;
              r23 = r23[16];
              r22 = r22[9];
              r22 = Reflect.apply(r23, r16, [r22]);
              r1[8] = r22;
              r23 = r22;
              r22 = H.begin(r23);
              r1[8] = r23;
              r1[7] = r22;
            case 439:
              handler = 1944;
              r23 = r1[8];
              r22 = r1[7];
              step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
              r1[7] = r22;
              if (r22 === r16) { block = 585; continue; }
              r22 = r1[22];
              r1[25] = r4;
              r22[12] = r23;
              r22 = r22[3];
              r22 = Reflect.apply(r22, r16, []);
              if (r22) { block = 498; continue; }
              r1[25] = r5;
              r22 = r1[7];
              H.close(r22, false);
              block = 585; continue;
            case 498:
              handler = 1944;
              r22 = r1[22];
              r23 = r22[11];
              r1[23] = r23;
              r23 = r23.push;
              r1[24] = r23;
              r24 = r22[7];
              r23 = r22[12];
              r22 = r22[12];
              r22 = r22.name;
              if (r22) { block = 552; continue; }
              r25 = r1[22];
              r25 = r25[12];
              r22 = r25.mediaType;
            case 552:
              handler = 1944;
              r23 = Reflect.apply(r24, r16, [r23, r22]);
              r1[27] = r11;
              r2 = r5;
              r1[28] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 585:
              handler = 1944;
              r22 = r1[22];
              r22 = r22[9];
              r22 = r22.blocks;
              r1[9] = r22;
              if (!(r22 == r14)) { block = 615; continue; }
              r22 = [];
              r1[9] = r22;
            case 615:
              handler = 1944;
              r22 = r1[9];
              r1[12] = r22;
              r23 = r22;
              r22 = H.begin(r23);
              r1[12] = r23;
              r1[11] = r22;
            case 637:
              handler = 1944;
              r23 = r1[12];
              r22 = r1[11];
              step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
              r1[11] = r22;
              if (r22 === r16) { block = 929; continue; }
              r22 = r1[22];
              r1[25] = r7;
              r22[13] = r23;
              r22 = r22[13];
              r23 = r22.type;
              r22 = "tool-call";
              if (!(r23 === r22)) { block = 920; continue; }
              r22 = r1[22];
              r22 = r22[13];
              r22 = r22.output;
              if (!r22) { block = 920; continue; }
              r22 = r1[22];
              r23 = r1[21];
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[7];
              r23 = Reflect.apply(r24, r16, [r23]);
              r23 = r23.markdownImageOccurrences;
              r22 = r22[13];
              r22 = r22.output;
              r22 = Reflect.apply(r23, r16, [r22]);
              r1[14] = r22;
              r23 = r22;
              r22 = H.begin(r23);
              r1[14] = r23;
              r1[13] = r22;
            case 778:
              handler = 1944;
              r23 = r1[14];
              r22 = r1[13];
              step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
              r1[13] = r22;
              if (r22 === r16) { block = 911; continue; }
              r22 = r1[22];
              r1[25] = r21;
              r22[14] = r23;
              r22 = r22[3];
              r22 = Reflect.apply(r22, r16, []);
              if (r22) { block = 834; continue; }
              r1[25] = r7;
              r22 = r1[13];
              H.close(r22, false);
              block = 911; continue;
            case 834:
              handler = 1944;
              r22 = r1[22];
              r23 = r22[11];
              r1[20] = r23;
              r23 = r23.push;
              r1[19] = r23;
              r24 = r22[7];
              r23 = r22[14];
              r23 = r23.url;
              r22 = r22[14];
              r22 = r22.alt;
              r23 = Reflect.apply(r24, r16, [r23, r22]);
              r1[27] = r8;
              r2 = r5;
              r1[28] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 911:
              handler = 1944;
              r1[25] = r5;
              block = 637; continue;
            case 920:
              handler = 1944;
              r1[25] = r5;
              block = 637; continue;
            case 929:
              handler = 1944;
              r22 = r1[22];
              r22 = r22[9];
              r22 = r22.unavailableImages;
              r1[10] = r22;
              if (!(r22 == r14)) { block = 959; continue; }
              r22 = [];
              r1[10] = r22;
            case 959:
              handler = 1944;
              r22 = r1[10];
              r1[16] = r22;
              r23 = r22;
              r22 = H.begin(r23);
              r1[16] = r23;
              r1[15] = r22;
              block = 1432; continue;
            case 986:
              handler = 1944;
              r1[25] = r17;
              r22 = r1[4];
              H.close(r22, false);
              r2 = r7;
              r1[28] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1016:
              handler = 1944;
              r2 = r7;
              r1[28] = r7;
              throw r0;
            case 1025:
              handler = 1944;
              r22 = r1[26];
              r6 = r22;
              r1[25] = r17;
              r23 = r1[4];
              H.close(r23, true);
              throw r22;
            case 1045:
              handler = 1944;
              if (r3 === r5) { block = 1213; continue; }
              if (r3 === r4) { block = 1194; continue; }
              r22 = r1[22];
              r23 = {byMessageId: null, embedded: 0, missing: 0, overBudget: 0, encodedBytes: 0};
              r24 = H.globalValue("Map");
              r25 = void 0;
              r30 = r25;
              r24 = Reflect.construct(r24, []);
              r24 = H.isObject(r24) ? r24 : r25;
              r23.byMessageId = r24;
              r22[4] = r23;
              r23 = r22[4];
              r23 = r23.byMessageId;
              r22[5] = r23;
              r23 = H.globalValue("Map");
              r24 = void 0;
              r30 = r24;
              r23 = Reflect.construct(r23, []);
              r23 = H.isObject(r23) ? r23 : r24;
              r22[6] = r23;
              r23 = make36376(r22);
              r23 = Reflect.apply(r23, r16, []);
              r22[7] = r23;
              r23 = make36377(r22);
              r23 = Reflect.apply(r23, r16, []);
              r22[8] = r23;
              r22 = r22[0];
              r1[5] = r22;
              r23 = r22;
              r22 = H.begin(r23);
              r1[5] = r23;
              r1[4] = r22;
              block = 1686; continue;
            case 1194:
              handler = 1944;
              r2 = r7;
              r1[28] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1213:
              handler = 1944;
              r2 = r7;
              r1[28] = r7;
              throw r0;
            case 1222:
              handler = 1944;
              if (r3 === r5) { block = 1386; continue; }
              if (r3 === r4) { block = 1367; continue; }
              r1[21] = r10;
              r22 = H.scope(r10);
              r1[22] = r22;
              r22[3] = r16;
              r23 = r1[0];
              r22[0] = r23;
              r23 = r1[1];
              r22[1] = r23;
              r23 = r1[2];
              r22[2] = r23;
              r23 = r1[3];
              if (!(r23 === r16)) { block = 1292; continue; }
              r23 = make36375(r16);
            case 1292:
              handler = 1944;
              r22[3] = r23;
              r22[4] = r16;
              r22[5] = r16;
              r22[6] = r16;
              r22[7] = r16;
              r22[8] = r16;
              r22[9] = r16;
              r22[10] = r16;
              r22[11] = r16;
              r22[12] = r16;
              r22[13] = r16;
              r22[14] = r16;
              r22[15] = r16;
              r1[27] = r5;
              r2 = r5;
              r1[28] = r5;
              handler = -1;
              r22 = {value: void 0, done: false};
              return r22;
            case 1367:
              handler = 1944;
              r2 = r7;
              r1[28] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1386:
              handler = 1944;
              r2 = r7;
              r1[28] = r7;
              throw r0;
            case 1395:
              handler = 1944;
              if (r3 === r5) { block = 1935; continue; }
              if (r3 === r4) { block = 1894; continue; }
              r24 = r1[17];
              r23 = r1[18];
              r22 = r0.markdown;
              r22 = Reflect.apply(r24, r23, [r22]);
              r1[25] = r5;
            case 1432:
              handler = 1944;
              r23 = r1[16];
              r22 = r1[15];
              step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
              r1[15] = r22;
              if (r22 === r16) { block = 1632; continue; }
              r22 = r1[22];
              r1[25] = r11;
              r22[15] = r23;
              r22 = r22[3];
              r22 = Reflect.apply(r22, r16, []);
              if (r22) { block = 1494; continue; }
              r1[25] = r5;
              r22 = r1[15];
              H.close(r22, false);
              block = 1632; continue;
            case 1494:
              handler = 1944;
              r22 = r1[22];
              r23 = r22[11];
              r1[18] = r23;
              r23 = r23.push;
              r1[17] = r23;
              r24 = r22[7];
              r23 = {};
              r28 = r22[15];
              r29 = r23;
              r25 = H.spread(r29, r28);
              r22 = r22[15];
              r25 = r22.mediaType;
              if (r25) { block = 1547; continue; }
              r25 = r12;
            case 1547:
              handler = 1944;
              r22 = r1[22];
              H.own(r23, "mediaType", r25);
              r22 = r22[15];
              r22 = r22.name;
              if (r22) { block = 1582; continue; }
              r25 = r1[22];
              r25 = r25[15];
              r22 = r25.mediaType;
            case 1582:
              handler = 1944;
              if (r22) { block = 1599; continue; }
              r25 = r1[22];
              r25 = r25[15];
              r22 = r25.attachmentId;
            case 1599:
              handler = 1944;
              r23 = Reflect.apply(r24, r16, [r23, r22]);
              r1[27] = r13;
              r2 = r5;
              r1[28] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1632:
              handler = 1944;
              r26 = r1[22];
              r25 = r26[5];
              r24 = r25.set;
              r22 = r26[9];
              r23 = r22.id;
              r22 = {text: null, images: null};
              r27 = r26[10];
              r22.text = r27;
              r26 = r26[11];
              r22.images = r26;
              r22 = Reflect.apply(r24, r25, [r23, r22]);
              r1[25] = r17;
            case 1686:
              handler = 1944;
              r23 = r1[5];
              r22 = r1[4];
              step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
              r1[4] = r22;
              if (r22 === r16) { block = 1867; continue; }
              r22 = r1[22];
              r1[25] = r5;
              r22[9] = r23;
              r22 = r22[3];
              r22 = Reflect.apply(r22, r16, []);
              if (r22) { block = 1745; continue; }
              r1[25] = r17;
              r22 = r1[4];
              H.close(r22, false);
              block = 1867; continue;
            case 1745:
              handler = 1944;
              r22 = r1[22];
              r22 = r22[9];
              r22 = r22.pending;
              if (r22) { block = 1858; continue; }
              r22 = r1[22];
              r22 = r22[9];
              r22 = r22.kind;
              if (r22) { block = 1858; continue; }
              r22 = r1[22];
              r22 = r22[9];
              r22 = r22.role;
              if (!r22) { block = 1858; continue; }
              r22 = r1[22];
              r23 = r22[8];
              r22 = r22[9];
              r22 = r22.text;
              r1[6] = r22;
              if (!(r22 == r14)) { block = 1822; continue; }
              r1[6] = r15;
            case 1822:
              handler = 1944;
              r22 = r1[6];
              r23 = Reflect.apply(r23, r16, [r22]);
              r1[27] = r7;
              r2 = r5;
              r1[28] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1858:
              handler = 1944;
              r1[25] = r17;
              block = 1686; continue;
            case 1867:
              handler = 1944;
              r22 = r1[22];
              r23 = r22[4];
              r2 = r7;
              r1[28] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 1894:
              handler = 1944;
              r1[25] = r5;
              r22 = r1[15];
              H.close(r22, false);
              r1[25] = r17;
              r22 = r1[4];
              H.close(r22, false);
              r2 = r7;
              r1[28] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1935:
              handler = 1944;
              r2 = r7;
              r1[28] = r7;
              throw r0;
            case 1944:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[26] = r22;
              r22 = r1[25];
              if (r17 === r22) { block = 2022; continue; }
              if (r5 === r22) { block = 2013; continue; }
              if (r4 === r22) { block = 2004; continue; }
              if (r7 === r22) { block = 1995; continue; }
              if (r21 === r22) { block = 1986; continue; }
              r1[27] = r18;
              block = 82; continue;
            case 1986:
              handler = -1;
              r1[27] = r19;
              block = 82; continue;
            case 1995:
              handler = -1;
              r1[27] = r20;
              block = 82; continue;
            case 2004:
              handler = -1;
              r1[27] = r21;
              block = 82; continue;
            case 2013:
              handler = -1;
              r1[27] = r4;
              block = 82; continue;
            case 2022:
              handler = -1;
              r2 = r7;
              r1[28] = r7;
              throw r6;
            case 2031:
              handler = -1;
              if (r3 === r5) { block = 2063; continue; }
              if (r3 === r4) { block = 2051; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2051:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2063:
              handler = -1;
              throw r0;
            case 2065:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[28] = r0;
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

  // F36370
  function make36370(env) {
    return H.capture(function fn36370() {
      return false;
    }, env);
  }

  // F36371
  function make36371(env) {
    return H.capture(function fn36371() {
      const value = env[1];
      const get_sessionAttachment = value.sessionAttachment;
      const value2 = env[2];
      const value3 = env[3];
      return Reflect.apply(get_sessionAttachment, value, [value2, value3]);
    }, env);
  }

  // F36372
  function make36372(env) {
    return H.capture(function fn36372(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_fetchAttachmentToFile = value4.fetchAttachmentToFile;
      const value5 = env[1];
      const value6 = env[2];
      const value7 = env[3];
      const value8 = value2[3];
      const value9 = value(value8);
      const get_sessionDir = value9.sessionDir;
      const get_session = value5.session;
      const value10 = get_sessionDir(get_session, value6);
      const value11 = make38205(env);
      return get_fetchAttachmentToFile(value5, value6, value7, value10, value11, arg1);
    }, env);
  }

  // F36373
  function make36373(env) {
    return H.capture(function fn36373() {
      return void 0;
    }, env);
  }

  // F36374
  function make36374(env) {
    return H.capture(function fn36374(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      r2 = arg1;
      r1 = H.begin(r2);
      step = H.next(r1); if (step) { r3 = step.value; } else { r1 = r3 = void 0; };
      r4 = r1;
      r2 = void 0;
      r0 = r4 === r2;
      if (!(r0)) {
        r2 = r3;
      }
      if (!(r0)) {
        H.close(r1, false);
      }
      r1 = r2.toLowerCase;
      r2 = Reflect.apply(r1, r2, []);
      r1 = "content-type";
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F36375 · isActive
  function make36375(env) {
    return H.capture(function isActive() {
      return true;
    }, env);
  }

  // F36376
  function make36376(env) {
    return H.capture(function fn36376() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38206(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38207(scope);
    }, env);
  }

  // F36377
  function make36377(env) {
    return H.capture(function fn36377() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38208(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38209(scope);
    }, env);
  }

  // F38205
  function make38205(env) {
    return H.capture(function fn38205(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_attachmentPath = value4.attachmentPath;
      const value5 = env[1];
      const get_session = value5.session;
      const value6 = env[2];
      const value7 = env[3];
      return get_attachmentPath(get_session, value6, value7, arg1);
    }, env);
  }

  // F38206
  function make38206(env) {
    return H.capture(function fn38206(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make38848(scope));
    }, env);
  }

  // F38207 · embed
  function make38207(env) {
    return H.capture(function embed(arg1, arg2) {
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

  // F38208
  function make38208(env) {
    return H.capture(function fn38208(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make38849(scope));
    }, env);
  }

  // F38209 · rewrite
  function make38209(env) {
    return H.capture(function rewrite(arg1) {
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

  // F38848 · ?anon_0_
  function make38848(env) {
    return H.capture(function fn38848(arg1, arg2) {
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
              if (r0 === r4) { block = 775; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 738; continue; }
              handler = 727;
              r2 = r4;
              r1[6] = r4;
              r5 = r1[5];
              r13 = 0;
              if (r13 === r5) { block = 101; continue; }
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              r5 = r0;
              if (!(r3 === r4)) { block = 278; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 92:
              handler = 727;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 101:
              handler = 727;
              r7 = 1;
              if (r3 === r7) { block = 718; continue; }
              if (r3 === r4) { block = 699; continue; }
              r8 = env.p;
              r1[4] = r8;
              r14 = H.scope(null);
              r1[3] = r14;
              r12 = r1[0];
              r9 = r1[1];
              r14[0] = r9;
              r11 = void 0;
              r14[1] = r11;
              r14[2] = r11;
              r14[3] = r11;
              r9 = r8.p.p;
              r15 = r9[4];
              r8 = r8.p;
              r10 = r8[4];
              r10 = r10.encodedBytes;
              r10 = r15 - r10;
              r14[1] = r10;
              r15 = r9[15];
              r16 = Reflect.apply(r15, r11, [r12]);
              r14[2] = r16;
              r15 = r8[6];
              r14 = r15.get;
              r15 = Reflect.apply(r14, r15, [r16]);
              r1[2] = r15;
              r14 = null;
              if (!(r15 == r14)) { block = 282; continue; }
              r5 = "overBudget";
              if (r10 <= r13) { block = 278; continue; }
              r9 = r9[13];
              r8 = r8[1];
              r8 = Reflect.apply(r9, r11, [r8, r12, r10]);
              r1[5] = r7;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 278:
              handler = 727;
              r1[2] = r5;
            case 282:
              handler = 727;
              r5 = r1[3];
              r7 = r1[4];
              r8 = r1[2];
              r5[3] = r8;
              r7 = r7.p;
              r10 = r7[6];
              r9 = r10.set;
              r8 = r5[2];
              r7 = r5[3];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r7 = r5[3];
              r5 = "missing";
              if (r7 === r5) { block = 616; continue; }
              r5 = r1[3];
              r8 = r5[3];
              r7 = "overBudget";
              if (r8 === r7) { block = 533; continue; }
              r7 = r5[3];
              r7 = r7.bytes;
              r5 = r5[1];
              if (r7 > r5) { block = 533; continue; }
              r5 = r1[3];
              r8 = r1[4];
              r7 = r8.p;
              r10 = r7[4];
              r11 = r10.embedded;
              r9 = 1;
              r9 = r11 + r9;
              r10.embedded = r9;
              r9 = r7[4];
              r10 = r9.encodedBytes;
              r7 = r5[3];
              r7 = r7.bytes;
              r7 = r10 + r7;
              r9.encodedBytes = r7;
              r7 = {markdown: null, uri: null};
              r8 = r8.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[7];
              r11 = void 0;
              r8 = Reflect.apply(r9, r11, [r8]);
              r10 = r8.imageMarkdown;
              r9 = r5[0];
              r8 = r5[3];
              r8 = r8.uri;
              r8 = Reflect.apply(r10, r11, [r9, r8]);
              r7.markdown = r8;
              r5 = r5[3];
              r5 = r5.uri;
              r7.uri = r5;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 533:
              handler = 727;
              r5 = r1[3];
              r7 = r1[4];
              r8 = r7.p;
              r9 = r8[4];
              r10 = r9.overBudget;
              r7 = 1;
              r7 = r10 + r7;
              r9.overBudget = r7;
              r7 = {markdown: null};
              r9 = r8[2];
              r8 = r9.overBudget;
              r5 = r5[0];
              r5 = Reflect.apply(r8, r9, [r5]);
              r7.markdown = r5;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 616:
              handler = 727;
              r5 = r1[3];
              r7 = r1[4];
              r8 = r7.p;
              r9 = r8[4];
              r10 = r9.missing;
              r7 = 1;
              r7 = r10 + r7;
              r9.missing = r7;
              r7 = {markdown: null};
              r9 = r8[2];
              r8 = r9.missing;
              r5 = r5[0];
              r5 = Reflect.apply(r8, r9, [r5]);
              r7.markdown = r5;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 699:
              handler = 727;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 718:
              handler = 727;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 727:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 738:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 773; continue; }
              if (r3 === r4) { block = 761; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 761:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 773:
              handler = -1;
              throw r0;
            case 775:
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

  // F38849 · ?anon_0_
  function make38849(env) {
    return H.capture(function fn38849(arg1) {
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 745; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = "";
              r10 = void 0;
              r9 = env.p;
              r8 = r9.p.p;
              if (r13 === r7) { block = 711; continue; }
            case 57:
              handler = 676;
              r2 = r4;
              r1[8] = r4;
              r13 = r1[7];
              if (r12 === r13) { block = 345; continue; }
              if (r5 === r13) { block = 325; continue; }
              if (r3 === r5) { block = 316; continue; }
              if (r3 === r4) { block = 286; continue; }
              r13 = r1[3];
              r13[4] = r0;
              r17 = r13[1];
              r16 = r17.push;
              r19 = r13[0];
              r18 = r19.slice;
              r15 = r13[2];
              r14 = r13[3];
              r14 = r14.start;
              r15 = Reflect.apply(r18, r19, [r15, r14]);
              r13 = r13[4];
              r13 = r13.uri;
              r14 = r1[3];
              if (r13) { block = 169; continue; }
              r13 = r14[4];
              r13 = r13.markdown;
              block = 254; continue;
            case 169:
              handler = 676;
              r21 = r14[0];
              r20 = r21.slice;
              r18 = r14[3];
              r19 = r18.start;
              r18 = r14[3];
              r18 = r18.urlStart;
              r19 = Reflect.apply(r20, r21, [r19, r18]);
              r18 = r14[4];
              r18 = r18.uri;
              r18 = r19 + r18;
              r21 = r14[0];
              r20 = r21.slice;
              r19 = r14[3];
              r19 = r19.urlEnd;
              r14 = r14[3];
              r14 = r14.end;
              r14 = Reflect.apply(r20, r21, [r19, r14]);
              r13 = r18 + r14;
            case 254:
              handler = 676;
              r14 = r1[3];
              r13 = Reflect.apply(r16, r17, [r15, r13]);
              r13 = r14[3];
              r13 = r13.end;
              r14[2] = r13;
              r1[6] = r12;
              block = 447; continue;
            case 286:
              handler = 676;
              r1[6] = r12;
              r13 = r1[1];
              H.close(r13, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 316:
              handler = 676;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 325:
              handler = 676;
              r13 = r1[5];
              r6 = r13;
              r1[6] = r12;
              r14 = r1[1];
              H.close(r14, true);
              throw r13;
            case 345:
              handler = 676;
              if (r3 === r5) { block = 667; continue; }
              if (r3 === r4) { block = 648; continue; }
              r1[4] = r9;
              r13 = H.scope(null);
              r1[3] = r13;
              r14 = r1[0];
              r13[0] = r14;
              r13[3] = r10;
              r13[4] = r10;
              r15 = [];
              r13[1] = r15;
              r13[2] = r12;
              r15 = r8[0];
              r13 = r8[1];
              r13 = r13[7];
              r13 = Reflect.apply(r15, r10, [r13]);
              r13 = r13.markdownImageOccurrences;
              r13 = Reflect.apply(r13, r10, [r14]);
              r1[2] = r13;
              r14 = r13;
              r13 = H.begin(r14);
              r1[2] = r14;
              r1[1] = r13;
            case 447:
              handler = 676;
              r14 = r1[2];
              r13 = r1[1];
              step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
              r1[1] = r13;
              if (r13 === r10) { block = 579; continue; }
              r14 = r1[3];
              r13 = r1[4];
              r1[6] = r5;
              r14[3] = r15;
              r13 = r13.p;
              r13 = r13[3];
              r13 = Reflect.apply(r13, r10, []);
              if (r13) { block = 511; continue; }
              r1[6] = r12;
              r13 = r1[1];
              H.close(r13, false);
              block = 579; continue;
            case 511:
              handler = 676;
              r13 = r1[3];
              r14 = r1[4];
              r14 = r14.p;
              r15 = r14[7];
              r14 = r13[3];
              r14 = r14.url;
              r13 = r13[3];
              r13 = r13.alt;
              r14 = Reflect.apply(r15, r10, [r14, r13]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 579:
              handler = 676;
              r13 = r1[3];
              r16 = r13[1];
              r15 = r16.push;
              r18 = r13[0];
              r17 = r18.slice;
              r14 = r13[2];
              r14 = Reflect.apply(r17, r18, [r14]);
              r14 = Reflect.apply(r15, r16, [r14]);
              r14 = r13[1];
              r13 = r14.join;
              r14 = Reflect.apply(r13, r14, [r11]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 648:
              handler = 676;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 667:
              handler = 676;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 676:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[5] = r13;
              r13 = r1[6];
              if (r12 === r13) { block = 702; continue; }
              r1[7] = r5;
              block = 57; continue;
            case 702:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 711:
              handler = -1;
              if (r3 === r5) { block = 743; continue; }
              if (r3 === r4) { block = 731; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 731:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 743:
              handler = -1;
              throw r0;
            case 745:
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

  return make1237(void 0);
};
