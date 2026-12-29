// Metro 1719 · inlineImageBase64
module.exports = function(H) {
  // F1720
  function make1720(env) {
    return H.capture(function module1719(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.INLINE_IMAGE_DIR_NAME = void 0;
      exports.inlineImageBase64 = make11822(void 0);
      exports.inlineImageCacheName = make11823(scope);
      exports.parseInlineImage = make11821(scope);
      exports.INLINE_IMAGE_DIR_NAME = "dsh-inline-images";
      const value2 = {"image/png": "png", "image/jpeg": "jpg", "image/jpg": "jpg", "image/webp": "webp", "image/gif": "gif"};
      scope[0] = value2;
      scope[1] = 256;
      scope[2] = 128;
      scope[3] = 24;
      scope[4] = 32;
      scope[5] = 2147483647;
      return void 0;
    }, env);
  }

  // F11821 · parseInlineImage
  function make11821(env) {
    return H.capture(function parseInlineImage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      if (!(!(typeof r2 === "string"))) {
        r3 = r2.length;
        r0 = 0;
        if (!(r3 === r0)) {
          r4 = new RegExp("^data:(image\\/[a-z0-9.+-]+)((?:;[^,;]+)*);base64,", "i");
          r3 = r4.exec;
          r3 = Reflect.apply(r3, r4, [r2]);
          if (!(r3)) {
            r1 = null;
            return r1;
          }
          r5 = r3[1];
          r4 = r5.toLowerCase;
          r6 = Reflect.apply(r4, r5, []);
          r5 = "image/jpeg";
          r4 = "image/jpg";
          if (!(r6 === r4)) {
            r6 = r3[1];
            r4 = r6.toLowerCase;
            r5 = Reflect.apply(r4, r6, []);
          }
          r4 = env;
          r4 = r4[0];
          r4 = r4[r5];
          if (!(r4)) {
            r1 = null;
            return r1;
          }
          r3 = r3[0];
          r3 = r3.length;
          r2 = r2.length;
          if (!(r3 >= r2)) {
            r2 = {mediaType: null, extension: null, dataOffset: null};
            r2.mediaType = r5;
            r2.extension = r4;
            r2.dataOffset = r3;
            return r2;
          }
          r1 = null;
          return r1;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F11822 · inlineImageBase64
  function make11822(env) {
    return H.capture(function inlineImageBase64(arg1, arg2) {
      const get_slice = arg1.slice;
      const get_dataOffset = arg2.dataOffset;
      return Reflect.apply(get_slice, arg1, [get_dataOffset]);
    }, env);
  }

  // F11823 · inlineImageCacheName
  function make11823(env) {
    return H.capture(function inlineImageCacheName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r18 = arg1;
            r12 = null;
            r14 = null;
            if (!(typeof r18 === "string")) { block = 162; continue; }
            r13 = r18.length;
            r9 = 0;
            r14 = null;
            if (r13 === r9) { block = 162; continue; }
            r16 = new RegExp("^data:(image\\/[a-z0-9.+-]+)((?:;[^,;]+)*);base64,", "i");
            r13 = r16.exec;
            r13 = Reflect.apply(r13, r16, [r18]);
            r14 = null;
            if (!r13) { block = 162; continue; }
            r17 = r13[1];
            r16 = r17.toLowerCase;
            r17 = Reflect.apply(r16, r17, []);
            r19 = "image/jpeg";
            r16 = "image/jpg";
            if (r17 === r16) { block = 101; continue; }
            r17 = r13[1];
            r16 = r17.toLowerCase;
            r19 = Reflect.apply(r16, r17, []);
          case 101:
            r16 = r15[0];
            r17 = r16[r19];
            r14 = null;
            if (!r17) { block = 162; continue; }
            r13 = r13[0];
            r16 = r13.length;
            r13 = r18.length;
            r11 = r16 >= r13;
            r14 = null;
            if (r11) { block = 162; continue; }
            r13 = {mediaType: null, extension: null, dataOffset: null};
            r13.mediaType = r19;
            r13.extension = r17;
            r13.dataOffset = r16;
            r14 = r13;
          case 162:
            if (r14) { block = 167; continue; }
            return r12;
          case 167:
            r16 = r18.length;
            r13 = r16.toString;
            r10 = 36;
            r19 = Reflect.apply(r13, r16, [r10]);
            r17 = r14.dataOffset;
            r13 = r18.length;
            r16 = r13 - r17;
            r13 = globalThis;
            r23 = H.globalValue("Math");
            r22 = r23.min;
            r21 = r18.length;
            r12 = r15[1];
            r20 = r17 + r12;
            r21 = Reflect.apply(r22, r23, [r21, r20]);
            r12 = r17 < r21;
            r2 = 18652614;
            r5 = 31;
            r4 = 1;
            r20 = r17;
            r9 = r2;
            if (!r12) { block = 295; continue; }
          case 257:
            r22 = r18.charCodeAt;
            r22 = Reflect.apply(r22, r18, [r20]);
            r6 = r2 * r5;
            r22 = r6 + r22;
            r12 = r15[5];
            r2 = r22 % r12;
            r20 = r20 + r4;
            r9 = r2;
            if (r20 < r21) { block = 257; continue; }
          case 295:
            r12 = r15[2];
            r7 = r9;
            if (!(r16 > r12)) { block = 371; continue; }
            r20 = r18.length;
            r6 = r20 - r12;
            r20 = r18.length;
            r2 = r9;
            r9 = r2;
            if (!(r6 < r20)) { block = 368; continue; }
          case 330:
            r21 = r18.charCodeAt;
            r21 = Reflect.apply(r21, r18, [r6]);
            r8 = r2 * r5;
            r21 = r8 + r21;
            r12 = r15[5];
            r2 = r21 % r12;
            r6 = r6 + r4;
            r9 = r2;
            if (r6 < r20) { block = 330; continue; }
          case 368:
            r7 = r9;
          case 371:
            r12 = r15[4];
            r9 = r7;
            if (!(r16 >= r12)) { block = 524; continue; }
            r12 = r15[3];
            r6 = 0.5;
            r2 = r7;
            r9 = r2;
            r8 = 0;
            if (!(r8 < r12)) { block = 524; continue; }
          case 411:
            r21 = H.globalValue("Math");
            r20 = r21.floor;
            r11 = r15[4];
            r3 = r16 - r11;
            r12 = r15[3];
            r7 = r8 + r6;
            r7 = r3 * r7;
            r7 = r7 / r12;
            r20 = Reflect.apply(r20, r21, [r7]);
            r21 = r17 + r20;
            r20 = r21 + r11;
            r7 = r8;
            r0 = r2;
            r3 = r0;
            if (!(r21 < r20)) { block = 510; continue; }
          case 472:
            r22 = r18.charCodeAt;
            r22 = Reflect.apply(r22, r18, [r21]);
            r1 = r0 * r5;
            r22 = r1 + r22;
            r11 = r15[5];
            r0 = r22 % r11;
            r21 = r21 + r4;
            r3 = r0;
            if (r21 < r20) { block = 472; continue; }
          case 510:
            r8 = r7 + r4;
            r2 = r3;
            r9 = r2;
            if (r8 < r12) { block = 411; continue; }
          case 524:
            r9 = r9 * r5;
            r9 = r9 + r16;
            r12 = r15[5];
            r9 = r9 % r12;
            r15 = r9.toString;
            r26 = Reflect.apply(r15, r9, [r10]);
            r24 = r14.extension;
            r13 = H.globalValue("HermesInternal");
            r16 = r13.concat;
            r25 = ".";
            r27 = "-";
            r29 = "inline-";
            r28 = r19;
            r13 = Reflect.apply(r16, r29, [r28, r27, r26, r25, r24]);
            return r13;
        }
      }
    }, env);
  }

  return make1720(void 0);
};
