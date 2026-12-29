// Metro 1854 · normalizeImageMediaType
module.exports = function(H) {
  // F1855
  function make1855(env) {
    return H.capture(function module1854(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_normalizeImageMediaType = make12954(scope);
      scope[6] = fn_normalizeImageMediaType;
      const fn_imageTypeAllowed = make12955(void 0);
      scope[7] = fn_imageTypeAllowed;
      const fn_imagePickError = make12956(scope);
      scope[8] = fn_imagePickError;
      const fn_attachmentErrorText = make12959(scope);
      scope[9] = fn_attachmentErrorText;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEFAULT_IMAGE_LIMITS = void 0;
      exports.attachmentErrorText = fn_attachmentErrorText;
      exports.attachmentErrorTextFromError = make12960(scope);
      exports.collectPickedImages = make12957(scope);
      exports.imagePickError = fn_imagePickError;
      exports.imageSizeText = make12951(void 0);
      exports.imageSubmitError = make12958(scope);
      exports.imageTypeAllowed = fn_imageTypeAllowed;
      exports.normalizeImageLimits = make12952(scope);
      exports.normalizeImageMediaType = fn_normalizeImageMediaType;
      exports.splitPickedMedia = make12953(void 0);
      scope[2] = make12961(scope);
      const value2 = {maxImageBytes: 20971520, maxImagesPerMessage: 20, maxMessageImageBytes: 209715200, maxImagePixels: 64000000, maxImageDimension: 8192, mediaTypes: null};
      const value3 = ["image/png", "image/jpeg", "image/webp", "image/gif"];
      value2.mediaTypes = value3;
      exports.DEFAULT_IMAGE_LIMITS = value2;
      scope[3] = value2;
      const value4 = {"image/jpg": "image/jpeg", "image/pjpeg": "image/jpeg", "image/jpe": "image/jpeg", "image/x-png": "image/png", "image/x-webp": "image/webp", "image/x-gif": "image/gif"};
      scope[4] = value4;
      const value5 = {png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", jpe: "image/jpeg", webp: "image/webp", gif: "image/gif"};
      scope[5] = value5;
      return void 0;
    }, env);
  }

  // F12951 · imageSizeText
  function make12951(env) {
    return H.capture(function imageSizeText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r0 = 1048576;
      r3 = arg1;
      r0 = r3 / r0;
      r3 = globalThis;
      r5 = H.globalValue("Number");
      r4 = r5.isInteger;
      r4 = Reflect.apply(r4, r5, [r0]);
      if (!(r4)) {
        r4 = r0.toFixed;
        r1 = 1;
        r6 = Reflect.apply(r4, r0, [r1]);
      } else {
        r4 = H.globalValue("String");
        r2 = void 0;
        r6 = Reflect.apply(r4, r2, [r0]);
      }
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = "MB";
      r3 = "";
      r3 = Reflect.apply(r5, r3, [r6, r4]);
      return r3;
    }, env);
  }

  // F12952 · normalizeImageLimits
  function make12952(env) {
    return H.capture(function normalizeImageLimits(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = env;
      r6 = arg1;
      if (r6) {
        if (!(!(typeof r6 === "object"))) {
          r9 = globalThis;
          r4 = H.globalValue("Array");
          r3 = r4.isArray;
          r3 = Reflect.apply(r3, r4, [r6]);
          if (!(r3)) {
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r3 = r6.mediaTypes;
            r3 = Reflect.apply(r4, r5, [r3]);
            if (!(r3)) {
              r4 = [];
            } else {
              r7 = r6.mediaTypes;
              r5 = r7.filter;
              r1 = void 0;
              r3 = make24084(r1);
              r4 = Reflect.apply(r5, r7, [r3]);
            }
            r3 = r6.maxImageBytes;
            r5 = r2[3];
            r8 = r5.maxImageBytes;
            r7 = r8;
            if (!(!(typeof r3 === "number"))) {
              r11 = H.globalValue("Number");
              r10 = r11.isFinite;
              r10 = Reflect.apply(r10, r11, [r3]);
              r7 = r8;
              if (r10) {
                r0 = 0;
                r7 = r8;
                if (!(!(r3 > r0))) {
                  r7 = r3;
                }
              }
            }
            r3 = {maxImageBytes: null, maxImagesPerMessage: null, maxMessageImageBytes: null, maxImagePixels: null, maxImageDimension: null, mediaTypes: null};
            r3.maxImageBytes = r7;
            r8 = r6.maxImagesPerMessage;
            r10 = r5.maxImagesPerMessage;
            r7 = r10;
            if (!(!(typeof r8 === "number"))) {
              r12 = H.globalValue("Number");
              r11 = r12.isFinite;
              r11 = Reflect.apply(r11, r12, [r8]);
              r7 = r10;
              if (r11) {
                r0 = 0;
                r7 = r10;
                if (!(!(r8 > r0))) {
                  r7 = r8;
                }
              }
            }
            r3.maxImagesPerMessage = r7;
            r8 = r6.maxMessageImageBytes;
            r10 = r5.maxMessageImageBytes;
            r7 = r10;
            if (!(!(typeof r8 === "number"))) {
              r12 = H.globalValue("Number");
              r11 = r12.isFinite;
              r11 = Reflect.apply(r11, r12, [r8]);
              r7 = r10;
              if (r11) {
                r0 = 0;
                r7 = r10;
                if (!(!(r8 > r0))) {
                  r7 = r8;
                }
              }
            }
            r3.maxMessageImageBytes = r7;
            r8 = r6.maxImagePixels;
            r10 = r5.maxImagePixels;
            r7 = r10;
            if (!(!(typeof r8 === "number"))) {
              r12 = H.globalValue("Number");
              r11 = r12.isFinite;
              r11 = Reflect.apply(r11, r12, [r8]);
              r7 = r10;
              if (r11) {
                r0 = 0;
                r7 = r10;
                if (!(!(r8 > r0))) {
                  r7 = r8;
                }
              }
            }
            r3.maxImagePixels = r7;
            r7 = r6.maxImageDimension;
            r8 = r5.maxImageDimension;
            r6 = r8;
            if (!(!(typeof r7 === "number"))) {
              r10 = H.globalValue("Number");
              r9 = r10.isFinite;
              r9 = Reflect.apply(r9, r10, [r7]);
              r6 = r8;
              if (r9) {
                r0 = 0;
                r6 = r8;
                if (!(!(r7 > r0))) {
                  r6 = r7;
                }
              }
            }
            r3.maxImageDimension = r6;
            r6 = r4.length;
            r0 = 0;
            if (!(r6 > r0)) {
              r4 = r5.mediaTypes;
            }
            r3.mediaTypes = r4;
            return r3;
          }
        }
      }
      r2 = r2[3];
      return r2;
    }, env);
  }

  // F12953 · splitPickedMedia
  function make12953(env) {
    return H.capture(function splitPickedMedia(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_filter = arg1.filter;
      const value = make24085(void 0);
      const value2 = Reflect.apply(get_filter, arg1, [value]);
      const get_map = value2.map;
      const value3 = make24086(scope);
      const value4 = Reflect.apply(get_map, value2, [value3]);
      const value5 = {images: null, videos: null};
      const get_filter2 = arg1.filter;
      const value6 = make24087(void 0);
      const value7 = Reflect.apply(get_filter2, arg1, [value6]);
      value5.images = value7;
      value5.videos = value4;
      return value5;
    }, env);
  }

  // F12954 · normalizeImageMediaType
  function make12954(env) {
    return H.capture(function normalizeImageMediaType(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = arg1;
            if (!(typeof r5 === "string")) { block = 75; continue; }
            r4 = r5.split;
            r3 = ";";
            r3 = Reflect.apply(r4, r5, [r3]);
            r4 = r3[0];
            r3 = r4.trim;
            r4 = Reflect.apply(r3, r4, []);
            r3 = r4.toLowerCase;
            r3 = Reflect.apply(r3, r4, []);
            r5 = r3.includes;
            r4 = "/";
            r4 = Reflect.apply(r5, r3, [r4]);
            if (r4) { block = 292; continue; }
            if (r3) { block = 182; continue; }
          case 75:
            r7 = arg2;
            r6 = "";
            r4 = r6;
            if (!(typeof r7 === "string")) { block = 180; continue; }
            r5 = r7.trim;
            r7 = Reflect.apply(r5, r7, []);
            r5 = r7.toLowerCase;
            r9 = Reflect.apply(r5, r7, []);
            r4 = r6;
            if (!r9) { block = 180; continue; }
            r7 = r9.lastIndexOf;
            r5 = ".";
            r5 = Reflect.apply(r7, r9, [r5]);
            r0 = 0;
            r7 = r9;
            if (!(r5 >= r0)) { block = 160; continue; }
            r8 = r9.slice;
            r0 = 1;
            r5 = r5 + r0;
            r7 = Reflect.apply(r8, r9, [r5]);
          case 160:
            r5 = r2[5];
            r5 = r5[r7];
            r1 = null;
            if (!(r5 == r1)) { block = 177; continue; }
            r5 = r6;
          case 177:
            r4 = r5;
          case 180:
            return r4;
          case 182:
            r6 = "";
            r4 = r6;
            if (!(typeof r3 === "string")) { block = 284; continue; }
            r5 = r3.trim;
            r7 = Reflect.apply(r5, r3, []);
            r5 = r7.toLowerCase;
            r9 = Reflect.apply(r5, r7, []);
            r4 = r6;
            if (!r9) { block = 284; continue; }
            r7 = r9.lastIndexOf;
            r5 = ".";
            r5 = Reflect.apply(r7, r9, [r5]);
            r0 = 0;
            r7 = r9;
            if (!(r5 >= r0)) { block = 264; continue; }
            r8 = r9.slice;
            r0 = 1;
            r5 = r5 + r0;
            r7 = Reflect.apply(r8, r9, [r5]);
          case 264:
            r5 = r2[5];
            r5 = r5[r7];
            r1 = null;
            if (!(r5 == r1)) { block = 281; continue; }
            r5 = r6;
          case 281:
            r4 = r5;
          case 284:
            if (r4) { block = 290; continue; }
            r4 = r3;
          case 290:
            return r4;
          case 292:
            r2 = r2[4];
            r2 = r2[r3];
            r1 = null;
            if (!(r2 == r1)) { block = 309; continue; }
            r2 = r3;
          case 309:
            return r2;
        }
      }
    }, env);
  }

  // F12955 · imageTypeAllowed
  function make12955(env) {
    return H.capture(function imageTypeAllowed(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      if (!(!(typeof r3 === "string"))) {
        r1 = H.scope(env);
        r2 = r3.trim;
        r3 = Reflect.apply(r2, r3, []);
        r2 = r3.toLowerCase;
        r3 = Reflect.apply(r2, r3, []);
        r1[0] = r3;
        r2 = "";
        if (!(r3 === r2)) {
          r2 = arg2;
          r3 = r2.mediaTypes;
          r2 = r3.some;
          r1 = make24088(r1);
          r1 = Reflect.apply(r2, r3, [r1]);
          return r1;
        }
        r0 = false;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F12956 · imagePickError
  function make12956(env) {
    return H.capture(function imagePickError(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arguments[3];
            r1 = void 0;
            if (!(r3 === r1)) { block = 16; continue; }
            r2 = env;
            r3 = r2[2];
          case 16:
            r7 = arg1;
            if (!(typeof r7 === "string")) { block = 49; continue; }
            r4 = r7.startsWith;
            r2 = "video/";
            r2 = Reflect.apply(r4, r7, [r2]);
            if (r2) { block = 180; continue; }
          case 49:
            r2 = arg3;
            r4 = false;
            if (!(typeof r7 === "string")) { block = 121; continue; }
            r5 = H.scope(null);
            r6 = r7.trim;
            r7 = Reflect.apply(r6, r7, []);
            r6 = r7.toLowerCase;
            r7 = Reflect.apply(r6, r7, []);
            r5[0] = r7;
            r6 = "";
            r4 = false;
            if (r7 === r6) { block = 121; continue; }
            r7 = r2.mediaTypes;
            r6 = r7.some;
            r5 = make24088(r5);
            r4 = Reflect.apply(r6, r7, [r5]);
          case 121:
            if (r4) { block = 135; continue; }
            r4 = "svc.image.onlyTypes";
            r4 = Reflect.apply(r3, r1, [r4]);
            return r4;
          case 135:
            r5 = arg2;
            r4 = r2.maxImagesPerMessage;
            if (r5 >= r4) { block = 152; continue; }
            r0 = null;
            return r0;
          case 152:
            r4 = {count: null};
            r2 = r2.maxImagesPerMessage;
            r4.count = r2;
            r2 = "svc.image.tooMany";
            r2 = Reflect.apply(r3, r1, [r2, r4]);
            return r2;
          case 180:
            r2 = "svc.image.noVideo";
            r2 = Reflect.apply(r3, r1, [r2]);
            return r2;
        }
      }
    }, env);
  }

  // F12957 · collectPickedImages
  function make12957(env) {
    return H.capture(function collectPickedImages(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r29 = env;
              r28 = arg2;
              r27 = arg3;
              r26 = arg4;
              r25 = arguments[4];
              r24 = void 0;
              if (!(r25 === r24)) { block = 25; continue; }
              r25 = r29[2];
            case 25:
              handler = -1;
              r0 = arg1;
              r22 = void 0;
              r21 = void 0;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r4 = [];
              r15 = 0;
              r3 = 0;
              r2 = null;
              r1 = null;
              r23 = 0;
              r14 = r0;
              r5 = H.begin(r14);
              r13 = "count";
              r12 = "type";
              r11 = 1;
              r10 = globalThis;
              r9 = ".jpg";
              r8 = "-";
              r7 = "image-";
              r6 = "image/jpeg";
              r0 = "";
            case 99:
              handler = -1;
              r30 = r14;
              step = H.next(r5); if (step) { r30 = step.value; } else { r5 = r30 = void 0; };
              r31 = r5;
              if (r31 === r24) { block = 541; continue; }
              handler = 534;
              r22 = r30;
              r31 = r23;
              r23 = r31 + r11;
              r31 = r30.uri;
              r30 = r0;
              if (!(typeof r31 === "string")) { block = 150; continue; }
              r31 = r22;
              r30 = r31.uri;
            case 150:
              handler = 534;
              r21 = r30;
              if (r30) { block = 158; continue; }
              block = 99; continue;
            case 158:
              handler = 534;
              r32 = r29[6];
              r30 = r22;
              r31 = r30.type;
              r30 = r30.fileName;
              r32 = Reflect.apply(r32, r24, [r31, r30]);
              if (r32) { block = 188; continue; }
              r32 = r6;
            case 188:
              handler = 534;
              r20 = r32;
              r31 = r29[8];
              r30 = r4.length;
              r37 = r28 + r30;
              r39 = void 0;
              r38 = r32;
              r36 = r27;
              r35 = r25;
              r30 = Reflect.apply(r31, r39, [r38, r37, r36, r35]);
              r19 = r30;
              if (r30) { block = 488; continue; }
              r30 = r22;
              r30 = r30.fileName;
              if (!(typeof r30 === "string")) { block = 257; continue; }
              r30 = r22;
              r30 = r30.fileName;
              if (r30) { block = 289; continue; }
            case 257:
              handler = 534;
              r36 = r23;
              r30 = H.globalValue("HermesInternal");
              r30 = r30.concat;
              r39 = r7;
              r38 = r26;
              r37 = r8;
              r35 = r9;
              r30 = Reflect.apply(r30, r39, [r38, r37, r36, r35]);
              block = 298; continue;
            case 289:
              handler = 534;
              r31 = r22;
              r30 = r31.fileName;
            case 298:
              handler = 534;
              r18 = r30;
              r30 = r22;
              r31 = r30.width;
              r30 = void 0;
              if (!(typeof r31 === "number")) { block = 344; continue; }
              r31 = r22;
              r31 = r31.width;
              r31 = r31 > r15;
              r30 = void 0;
              if (!r31) { block = 344; continue; }
              r31 = r22;
              r30 = r31.width;
            case 344:
              handler = 534;
              r17 = r30;
              r30 = r22;
              r31 = r30.height;
              r30 = void 0;
              if (!(typeof r31 === "number")) { block = 390; continue; }
              r31 = r22;
              r31 = r31.height;
              r31 = r31 > r15;
              r30 = void 0;
              if (!r31) { block = 390; continue; }
              r31 = r22;
              r30 = r31.height;
            case 390:
              handler = 534;
              r16 = r30;
              r31 = r4.push;
              r30 = {mediaType: null, uri: null, name: null};
              r32 = r20;
              r30.mediaType = r32;
              r32 = r21;
              r30.uri = r32;
              r32 = r18;
              r30.name = r32;
              r32 = r17;
              if (!r32) { block = 441; continue; }
              r32 = r16;
              if (r32) { block = 445; continue; }
            case 441:
              handler = 534;
              r32 = {};
              block = 468; continue;
            case 445:
              handler = 534;
              r33 = {width: null, height: null};
              r34 = r17;
              r33.width = r34;
              r34 = r16;
              r33.height = r34;
              r32 = r33;
            case 468:
              handler = 534;
              r38 = r30;
              r37 = r32;
              r32 = H.spread(r38, r37);
              r30 = Reflect.apply(r31, r4, [r30]);
              block = 99; continue;
            case 488:
              handler = 534;
              r30 = r3;
              r3 = r30 + r11;
              r30 = r2;
              if (r30) { block = 529; continue; }
              r2 = r19;
              r31 = r29[7];
              r30 = r20;
              r31 = Reflect.apply(r31, r24, [r30, r27]);
              r30 = r12;
              if (!r31) { block = 526; continue; }
              r30 = r13;
            case 526:
              handler = 534;
              r1 = r30;
            case 529:
              handler = 534;
              block = 99; continue;
            case 534:
              handler = -1;
              r0 = caught;
              H.close(r5, true);
              throw r0;
            case 541:
              handler = -1;
              r0 = {attachments: null, rejectedCount: null, error: null, reason: null};
              r0.attachments = r4;
              r0.rejectedCount = r3;
              r0.error = r2;
              r0.reason = r1;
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

  // F12958 · imageSubmitError
  function make12958(env) {
    return H.capture(function imageSubmitError(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = arguments[3];
      r2 = void 0;
      if (!(!(r6 === r2))) {
        r4 = env;
        r6 = r4[2];
      }
      r7 = arg1;
      r4 = arg3;
      r5 = r4.maxImageBytes;
      if (!(r7 > r5)) {
        r7 = arg2;
        r5 = r4.maxMessageImageBytes;
        if (!(r7 > r5)) {
          r3 = null;
          return r3;
        }
        r5 = r4.maxMessageImageBytes;
        r0 = 1048576;
        r0 = r5 / r0;
        r5 = globalThis;
        r8 = H.globalValue("Number");
        r7 = r8.isInteger;
        r7 = Reflect.apply(r7, r8, [r0]);
        if (!(r7)) {
          r7 = r0.toFixed;
          r1 = 1;
          r10 = Reflect.apply(r7, r0, [r1]);
        } else {
          r7 = H.globalValue("String");
          r10 = Reflect.apply(r7, r2, [r0]);
        }
        r7 = {size: null};
        r5 = H.globalValue("HermesInternal");
        r9 = r5.concat;
        r8 = "MB";
        r5 = "";
        r5 = Reflect.apply(r9, r5, [r10, r8]);
        r7.size = r5;
        r5 = "svc.image.totalTooLarge";
        r5 = Reflect.apply(r6, r2, [r5, r7]);
        return r5;
      }
      r4 = r4.maxImageBytes;
      r0 = 1048576;
      r0 = r4 / r0;
      r4 = globalThis;
      r7 = H.globalValue("Number");
      r5 = r7.isInteger;
      r5 = Reflect.apply(r5, r7, [r0]);
      if (!(r5)) {
        r5 = r0.toFixed;
        r1 = 1;
        r9 = Reflect.apply(r5, r0, [r1]);
      } else {
        r5 = H.globalValue("String");
        r9 = Reflect.apply(r5, r2, [r0]);
      }
      r5 = {size: null};
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r7 = "MB";
      r4 = "";
      r4 = Reflect.apply(r8, r4, [r9, r7]);
      r5.size = r4;
      r4 = "svc.image.tooLarge";
      r4 = Reflect.apply(r6, r2, [r4, r5]);
      return r4;
    }, env);
  }

  // F12959 · attachmentErrorText
  function make12959(env) {
    return H.capture(function attachmentErrorText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = arguments[2];
      r2 = void 0;
      if (!(!(r4 === r2))) {
        r3 = env;
        r4 = r3[2];
      }
      r3 = arg1;
      r9 = "";
      r5 = r9;
      if (!(!(typeof r3 === "string"))) {
        r5 = r3;
      }
      r3 = "MODEL_DOES_NOT_SUPPORT_IMAGES";
      if (!(r3 === r5)) {
        r3 = "SUBAGENT_IMAGE_UNSUPPORTED";
        if (!(r3 === r5)) {
          r3 = "IMAGE_TOO_MANY_PIXELS";
          if (!(r3 === r5)) {
            r3 = arg2;
            r6 = "IMAGE_DIMENSION_TOO_LARGE";
            if (!(r6 === r5)) {
              r6 = "INVALID_IMAGE";
              if (!(r6 === r5)) {
                r6 = "IMAGE_TYPE_MISMATCH";
                if (!(r6 === r5)) {
                  r6 = "TOO_MANY_IMAGES";
                  if (!(r6 === r5)) {
                    r6 = "IMAGE_TOO_LARGE";
                    if (!(r6 === r5)) {
                      r6 = "IMAGES_TOO_LARGE";
                      if (!(r6 === r5)) {
                        if (!(r5)) {
                          r6 = "svc.image.unknownReason";
                          r5 = Reflect.apply(r4, r2, [r6]);
                        }
                        r6 = {reason: null};
                        r6.reason = r5;
                        r5 = "svc.image.sendFailed";
                        r5 = Reflect.apply(r4, r2, [r5, r6]);
                        return r5;
                      }
                      r5 = r3.maxMessageImageBytes;
                      r0 = 1048576;
                      r0 = r5 / r0;
                      r5 = globalThis;
                      r7 = H.globalValue("Number");
                      r6 = r7.isInteger;
                      r6 = Reflect.apply(r6, r7, [r0]);
                      if (!(r6)) {
                        r6 = r0.toFixed;
                        r1 = 1;
                        r8 = Reflect.apply(r6, r0, [r1]);
                      } else {
                        r6 = H.globalValue("String");
                        r8 = Reflect.apply(r6, r2, [r0]);
                      }
                      r6 = {size: null};
                      r5 = H.globalValue("HermesInternal");
                      r7 = r5.concat;
                      r5 = "MB";
                      r5 = Reflect.apply(r7, r9, [r8, r5]);
                      r6.size = r5;
                      r5 = "svc.image.totalTooLarge";
                      r5 = Reflect.apply(r4, r2, [r5, r6]);
                      return r5;
                    }
                    r5 = r3.maxImageBytes;
                    r0 = 1048576;
                    r0 = r5 / r0;
                    r5 = globalThis;
                    r7 = H.globalValue("Number");
                    r6 = r7.isInteger;
                    r6 = Reflect.apply(r6, r7, [r0]);
                    if (!(r6)) {
                      r6 = r0.toFixed;
                      r1 = 1;
                      r8 = Reflect.apply(r6, r0, [r1]);
                    } else {
                      r6 = H.globalValue("String");
                      r8 = Reflect.apply(r6, r2, [r0]);
                    }
                    r6 = {size: null};
                    r5 = H.globalValue("HermesInternal");
                    r7 = r5.concat;
                    r5 = "MB";
                    r5 = Reflect.apply(r7, r9, [r8, r5]);
                    r6.size = r5;
                    r5 = "svc.image.tooLarge";
                    r5 = Reflect.apply(r4, r2, [r5, r6]);
                    return r5;
                  }
                  r6 = {count: null};
                  r5 = r3.maxImagesPerMessage;
                  r6.count = r5;
                  r5 = "svc.image.tooMany";
                  r5 = Reflect.apply(r4, r2, [r5, r6]);
                  return r5;
                }
              }
              r5 = "svc.image.onlyTypes";
              r5 = Reflect.apply(r4, r2, [r5]);
              return r5;
            }
            r5 = {max: null};
            r3 = r3.maxImageDimension;
            r5.max = r3;
            r3 = "svc.image.dimension";
            r3 = Reflect.apply(r4, r2, [r3, r5]);
            return r3;
          }
          r3 = "svc.image.tooBig";
          r3 = Reflect.apply(r4, r2, [r3]);
          return r3;
        }
        r3 = "svc.image.subagentNoImage";
        r3 = Reflect.apply(r4, r2, [r3]);
        return r3;
      }
      r3 = "svc.image.modelNoImage";
      r3 = Reflect.apply(r4, r2, [r3]);
      return r3;
    }, env);
  }

  // F12960 · attachmentErrorTextFromError
  function make12960(env) {
    return H.capture(function attachmentErrorTextFromError(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r4 = arguments[2];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = r1[2];
      }
      r2 = arg1;
      if (r2) {
        if (!(!(typeof r2 === "object"))) {
          r5 = r2.code;
          r3 = "attachment-error";
          if (!(!(r5 === r3))) {
            r2 = r2.details;
            r3 = void 0;
            if (r2) {
              r3 = void 0;
              if (!(!(typeof r2 === "object"))) {
                r5 = globalThis;
                r6 = H.globalValue("Array");
                r5 = r6.isArray;
                r5 = Reflect.apply(r5, r6, [r2]);
                r3 = void 0;
                if (!(r5)) {
                  r3 = r2.reason;
                }
              }
            }
            if (!(!(typeof r3 === "string"))) {
              r2 = r3.trim;
              r5 = Reflect.apply(r2, r3, []);
              r2 = "";
              if (!(r5 === r2)) {
                r2 = arg2;
                r1 = r1[9];
                r1 = Reflect.apply(r1, r0, [r3, r2, r4]);
                return r1;
              }
            }
            r0 = null;
            return r0;
          }
          r0 = null;
          return r0;
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F12961 · sourceLimitsText
  function make12961(env) {
    return H.capture(function sourceLimitsText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F24084
  function make24084(env) {
    return H.capture(function fn24084(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r3 = Reflect.apply(r2, r3, []);
        r2 = "";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F24085
  function make24085(env) {
    return H.capture(function fn24085(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r4 = r3.type;
      r2 = typeof r4 === "string";
      if (!(!(typeof r4 === "string"))) {
        r5 = r3.type;
        r4 = r5.toLowerCase;
        r6 = Reflect.apply(r4, r5, []);
        r5 = r6.startsWith;
        r4 = "video/";
        r2 = Reflect.apply(r5, r6, [r4]);
      }
      if (r2) {
        r4 = r3.uri;
        r2 = typeof r4 === "string";
      }
      if (r2) {
        r3 = r3.uri;
        r3 = r3.length;
        r0 = 0;
        r2 = r3 > r0;
      }
      return r2;
    }, env);
  }

  // F24086
  function make24086(env) {
    return H.capture(function fn24086(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r1 = r2.fileName;
            if (!(typeof r1 === "string")) { block = 26; continue; }
            r1 = r2.fileName;
            if (r1) { block = 75; continue; }
          case 26:
            r3 = env;
            r1 = arg2;
            r6 = r3[0];
            r0 = 1;
            r5 = r1 + r0;
            r1 = globalThis;
            r1 = H.globalValue("HermesInternal");
            r4 = r1.concat;
            r3 = "-";
            r1 = "video-";
            r3 = Reflect.apply(r4, r1, [r6, r3, r5]);
            block = 81; continue;
          case 75:
            r3 = r2.fileName;
          case 81:
            r1 = {name: null, uri: null};
            r1.name = r3;
            r2 = r2.uri;
            r1.uri = r2;
            return r1;
        }
      }
    }, env);
  }

  // F24087
  function make24087(env) {
    return H.capture(function fn24087(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r3 = r2.type;
      r1 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r3 = r2.type;
        r2 = r3.toLowerCase;
        r4 = Reflect.apply(r2, r3, []);
        r3 = r4.startsWith;
        r2 = "video/";
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      r0 = !r1;
      return r0;
    }, env);
  }

  // F24088
  function make24088(env) {
    return H.capture(function fn24088(arg1) {
      const get_trim = arg1.trim;
      const value = Reflect.apply(get_trim, arg1, []);
      const get_toLowerCase = value.toLowerCase;
      const value2 = Reflect.apply(get_toLowerCase, value, []);
      const value3 = env[0];
      return value2 === value3;
    }, env);
  }

  return make1855(void 0);
};
