// Metro 1552 · displayImageUri
module.exports = function(H) {
  // F1553
  function make1553(env) {
    return H.capture(function module1552(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MESSAGE_IMAGE_LONG_SIDE = void 0;
      exports.MESSAGE_IMAGE_MAX_RATIO = void 0;
      exports.MESSAGE_IMAGE_MIN_RATIO = void 0;
      exports.MESSAGE_IMAGE_PENDING_BOX = void 0;
      exports.MESSAGE_IMAGE_TILE_BOX = void 0;
      exports.MESSAGE_IMAGE_TILE_SIZE = void 0;
      exports.displayImageUri = make11304(void 0);
      exports.messageImageBox = make11305(scope);
      exports.messageImageCoverFill = make11306(void 0);
      exports.MESSAGE_IMAGE_LONG_SIDE = 240;
      scope[0] = 240;
      exports.MESSAGE_IMAGE_TILE_SIZE = 64;
      const get_25 = 0.25;
      exports.MESSAGE_IMAGE_MIN_RATIO = get_25;
      scope[1] = get_25;
      exports.MESSAGE_IMAGE_MAX_RATIO = 4;
      scope[2] = 4;
      const value2 = {width: 64, height: 64, crop: "center"};
      exports.MESSAGE_IMAGE_TILE_BOX = value2;
      const value3 = {width: 240, height: 240, crop: "center"};
      exports.MESSAGE_IMAGE_PENDING_BOX = value3;
      scope[3] = value3;
      return void 0;
    }, env);
  }

  // F11304 · displayImageUri
  function make11304(env) {
    return H.capture(function displayImageUri(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      if (!(r4)) {
        r0 = void 0;
        return r0;
      }
      r2 = r4.startsWith;
      r1 = "/";
      r2 = Reflect.apply(r2, r4, [r1]);
      r1 = r4;
      if (r2) {
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r3 = r2.concat;
        r2 = "file://";
        r1 = Reflect.apply(r3, r2, [r4]);
      }
      return r1;
    }, env);
  }

  // F11305 · messageImageBox
  function make11305(env) {
    return H.capture(function messageImageBox(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r6 = arg1;
            r0 = 0;
            if (!(r6 > r0)) { block = 19; continue; }
            r12 = arg2;
            if (r12 > r0) { block = 25; continue; }
          case 19:
            r5 = r11[3];
            return r5;
          case 25:
            r9 = r6 / r12;
            r8 = globalThis;
            r10 = H.globalValue("Math");
            r7 = r10.min;
            r4 = r11[2];
            r13 = H.globalValue("Math");
            r5 = r13.max;
            r3 = r11[1];
            r5 = Reflect.apply(r5, r13, [r3, r9]);
            r10 = Reflect.apply(r7, r10, [r4, r5]);
            r0 = 1;
            if (r10 >= r0) { block = 104; continue; }
            r7 = {width: null, height: null};
            r2 = r11[0];
            r1 = r2 * r10;
            r7.width = r1;
            r7.height = r2;
            block = 129; continue;
          case 104:
            r5 = {width: null, height: null};
            r2 = r11[0];
            r5.width = r2;
            r1 = r2 / r10;
            r5.height = r1;
            r7 = r5;
          case 129:
            r11 = H.globalValue("Math");
            r10 = r11.min;
            r5 = r7.width;
            r6 = r6 / r5;
            r5 = r7.height;
            r5 = r12 / r5;
            r10 = Reflect.apply(r10, r11, [r0, r6, r5]);
            r6 = "top";
            if (r9 < r3) { block = 186; continue; }
            r5 = null;
            if (!(r9 > r4)) { block = 183; continue; }
            r5 = "left";
          case 183:
            r6 = r5;
          case 186:
            r5 = {width: null, height: null, crop: null};
            r12 = H.globalValue("Math");
            r11 = r12.round;
            r9 = r7.width;
            r9 = r9 * r10;
            r9 = Reflect.apply(r11, r12, [r9]);
            r5.width = r9;
            r9 = H.globalValue("Math");
            r8 = r9.round;
            r7 = r7.height;
            r7 = r7 * r10;
            r7 = Reflect.apply(r8, r9, [r7]);
            r5.height = r7;
            r5.crop = r6;
            return r5;
        }
      }
    }, env);
  }

  // F11306 · messageImageCoverFill
  function make11306(env) {
    return H.capture(function messageImageCoverFill(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r4 = arg2;
            r5 = arg3;
            r2 = r1.crop;
            r0 = "top";
            if (!(r2 === r0)) { block = 29; continue; }
            if (!r4) { block = 29; continue; }
            if (r5) { block = 127; continue; }
          case 29:
            r2 = r1.crop;
            r0 = "left";
            if (!(r2 === r0)) { block = 49; continue; }
            if (!r4) { block = 49; continue; }
            if (r5) { block = 75; continue; }
          case 49:
            r0 = {width: null, height: null};
            r2 = r1.width;
            r0.width = r2;
            r2 = r1.height;
            r0.height = r2;
            return r0;
          case 75:
            r0 = {width: null, height: null};
            r2 = globalThis;
            r6 = H.globalValue("Math");
            r3 = r6.round;
            r2 = r1.height;
            r2 = r2 * r4;
            r2 = r2 / r5;
            r2 = Reflect.apply(r3, r6, [r2]);
            r0.width = r2;
            r2 = r1.height;
            r0.height = r2;
            return r0;
          case 127:
            r0 = {width: null, height: null};
            r2 = r1.width;
            r0.width = r2;
            r2 = globalThis;
            r3 = H.globalValue("Math");
            r2 = r3.round;
            r1 = r1.width;
            r1 = r1 * r5;
            r1 = r1 / r4;
            r1 = Reflect.apply(r2, r3, [r1]);
            r0.height = r1;
            return r0;
        }
      }
    }, env);
  }

  return make1553(void 0);
};
