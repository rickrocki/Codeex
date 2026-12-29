// Metro 2632 · nextDrawnCount
module.exports = function(H) {
  // F2633
  function make2633(env) {
    return H.capture(function module2632(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LONG_REPLY_CHUNK_LIMIT = void 0;
      exports.LONG_REPLY_CHUNK_SIZE = void 0;
      exports.nextDrawnCount = make17727(void 0);
      exports.splitLongReply = make17726(scope);
      exports.LONG_REPLY_CHUNK_LIMIT = 3000;
      scope[0] = 3000;
      exports.LONG_REPLY_CHUNK_SIZE = 3000;
      scope[1] = 3000;
      return void 0;
    }, env);
  }

  // F17726 · splitLongReply
  function make17726(env) {
    return H.capture(function splitLongReply(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r8 = arguments[1];
            r5 = void 0;
            if (!(r8 === r5)) { block = 16; continue; }
            r8 = r7[0];
          case 16:
            r14 = arguments[2];
            if (!(r14 === r5)) { block = 27; continue; }
            r14 = r7[1];
          case 27:
            r9 = arg1;
            if (!(typeof r9 === "string")) { block = 225; continue; }
            r7 = r9.length;
            if (r7 <= r8) { block = 225; continue; }
            r8 = [];
            r7 = r9.length;
            r1 = 0;
            r5 = r1 < r7;
            r2 = 2;
            r3 = 1;
            r13 = "\n";
            r12 = globalThis;
            r4 = 300;
            r11 = "\n\n";
            r10 = 0;
            if (!r5) { block = 213; continue; }
          case 94:
            r15 = r10 + r14;
            r7 = r9.length;
            r17 = r10;
            if (r15 >= r7) { block = 175; continue; }
            r16 = H.globalValue("Math");
            r7 = r16.max;
            r0 = r15 - r4;
            r18 = Reflect.apply(r7, r16, [r1, r0]);
            r7 = r9.lastIndexOf;
            r7 = Reflect.apply(r7, r9, [r11, r15]);
            if (r7 > r18) { block = 169; continue; }
            r16 = r9.lastIndexOf;
            r16 = Reflect.apply(r16, r9, [r13, r15]);
            if (!(r16 > r18)) { block = 180; continue; }
            r15 = r16 + r3;
            block = 180; continue;
          case 169:
            r15 = r7 + r2;
            block = 180; continue;
          case 175:
            r15 = r9.length;
          case 180:
            r16 = r8.push;
            r7 = r9.slice;
            r7 = Reflect.apply(r7, r9, [r17, r15]);
            r7 = Reflect.apply(r16, r8, [r7]);
            r7 = r9.length;
            r10 = r15;
            if (r10 < r7) { block = 94; continue; }
          case 213:
            r7 = {chunks: null, chunked: true};
            r7.chunks = r8;
            return r7;
          case 225:
            if (typeof r9 === "string") { block = 245; continue; }
            r8 = [""];
            block = 256; continue;
          case 245:
            r7 = [];
            r7[0] = r9;
            r8 = r7;
          case 256:
            r7 = {chunks: null, chunked: false};
            r7.chunks = r8;
            return r7;
        }
      }
    }, env);
  }

  // F17727 · nextDrawnCount
  function make17727(env) {
    return H.capture(function nextDrawnCount(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arguments[2];
      r2 = void 0;
      if (!(!(r7 === r2))) {
        r7 = 1;
      }
      r6 = arg1;
      r8 = arg2;
      r3 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.max;
      r0 = 0;
      r5 = Reflect.apply(r4, r5, [r0, r6]);
      r6 = H.globalValue("Math");
      r4 = r6.max;
      r1 = 1;
      r4 = Reflect.apply(r4, r6, [r1, r7]);
      r6 = r5 + r4;
      r5 = H.globalValue("Math");
      r4 = r5.min;
      r7 = H.globalValue("Math");
      r3 = r7.max;
      r3 = Reflect.apply(r3, r7, [r0, r8]);
      r3 = Reflect.apply(r4, r5, [r6, r3]);
      return r3;
    }, env);
  }

  return make2633(void 0);
};
