// Metro 2779 · attentionAreaHeight
module.exports = function(H) {
  // F2780
  function make2780(env) {
    return H.capture(function module2779(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ATTENTION_AREA_MARGIN = void 0;
      exports.ATTENTION_BOTTOM_PAD = void 0;
      exports.ATTENTION_COLLAPSED_HEIGHT = void 0;
      exports.ATTENTION_HEADER_HEIGHT = void 0;
      exports.ATTENTION_LIST_MAX_HEIGHT = void 0;
      exports.ATTENTION_MAX_ROWS = void 0;
      exports.ATTENTION_MORE_MAX_ROWS = void 0;
      exports.ATTENTION_ROW_HEIGHT = void 0;
      exports.attentionAreaHeight = make18294(scope);
      exports.attentionHasMoreTier = make18287(scope);
      exports.attentionListMaxHeight = make18292(scope);
      exports.attentionMaxRows = make18290(scope);
      exports.attentionRowHeight = make18291(scope);
      exports.attentionRowsHeight = make18293(scope);
      exports.decodeAttentionExpandLevel = make18286(scope);
      exports.encodeAttentionExpandLevel = make18285(scope);
      exports.nextAttentionExpandLevel = make18288(scope);
      exports.titleTapAttentionLevel = make18289(void 0);
      scope[0] = "v2:";
      exports.ATTENTION_HEADER_HEIGHT = 36;
      scope[1] = 36;
      exports.ATTENTION_ROW_HEIGHT = 39;
      scope[2] = 39;
      const get_5 = 3.5;
      exports.ATTENTION_MAX_ROWS = get_5;
      scope[3] = get_5;
      exports.ATTENTION_MORE_MAX_ROWS = 7;
      scope[4] = 7;
      exports.ATTENTION_BOTTOM_PAD = 4;
      scope[5] = 4;
      exports.ATTENTION_AREA_MARGIN = 4;
      scope[6] = 4;
      scope[7] = 33;
      const get_52 = 135.5;
      exports.ATTENTION_LIST_MAX_HEIGHT = get_52;
      exports.ATTENTION_COLLAPSED_HEIGHT = 44;
      scope[8] = 44;
      return void 0;
    }, env);
  }

  // F18285 · encodeAttentionExpandLevel
  function make18285(env) {
    return H.capture(function encodeAttentionExpandLevel(arg1) {
      const value = env[0];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, arg1]);
    }, env);
  }

  // F18286 · decodeAttentionExpandLevel
  function make18286(env) {
    return H.capture(function decodeAttentionExpandLevel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            if (!r6) { block = 26; continue; }
            r3 = env;
            r4 = r6.startsWith;
            r3 = r3[0];
            r4 = Reflect.apply(r4, r6, [r3]);
            if (r4) { block = 43; continue; }
          case 26:
            r0 = 1;
            r4 = "1";
            if (!(r6 === r4)) { block = 41; continue; }
            r0 = 0;
          case 41:
            return r0;
          case 43:
            r4 = globalThis;
            r4 = H.globalValue("Number");
            r5 = r6.slice;
            r3 = r3.length;
            r3 = Reflect.apply(r5, r6, [r3]);
            r2 = void 0;
            r4 = Reflect.apply(r4, r2, [r3]);
            r0 = 0;
            if (r4 === r0) { block = 89; continue; }
            r3 = 1;
            r0 = 2;
            if (!(r4 === r0)) { block = 92; continue; }
          case 89:
            r3 = r4;
          case 92:
            return r3;
        }
      }
    }, env);
  }

  // F18287 · attentionHasMoreTier
  function make18287(env) {
    return H.capture(function attentionHasMoreTier(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg2;
      r0 = 1;
      r2 = arg1;
      r2 = r2 === r0;
      if (r2) {
        r4 = globalThis;
        r5 = H.globalValue("Number");
        r4 = r5.isFinite;
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      if (r2) {
        r4 = env;
        r1 = r4[3];
        r2 = r3 > r1;
      }
      return r2;
    }, env);
  }

  // F18288 · nextAttentionExpandLevel
  function make18288(env) {
    return H.capture(function nextAttentionExpandLevel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg1;
      r0 = 1;
      r4 = r5 === r0;
      if (r4) {
        r7 = arg2;
        r6 = r4;
        if (r6) {
          r8 = globalThis;
          r9 = H.globalValue("Number");
          r8 = r9.isFinite;
          r6 = Reflect.apply(r8, r9, [r7]);
        }
        if (r6) {
          r8 = env;
          r3 = r8[3];
          r6 = r7 > r3;
        }
        if (!(r6)) {
          r1 = 0;
          return r1;
        }
      }
      r1 = 2;
      if (!(r4)) {
        if (!(!(r5 === r1))) {
          r0 = 0;
        }
        return r0;
      }
      return r1;
    }, env);
  }

  // F18289 · titleTapAttentionLevel
  function make18289(env) {
    return H.capture(function titleTapAttentionLevel(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r0 = 0;
      if (!(!(r2 === r0))) {
        r0 = 1;
      }
      return r0;
    }, env);
  }

  // F18290 · attentionMaxRows
  function make18290(env) {
    return H.capture(function attentionMaxRows() {
      var r0, r1, r2, r3, r4;
      r4 = arguments[0];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = 1;
      }
      r3 = env;
      r0 = 2;
      if (!(r4 === r0)) {
        r1 = r3[3];
      } else {
        r1 = r3[4];
      }
      return r1;
    }, env);
  }

  // F18291 · attentionRowHeight
  function make18291(env) {
    return H.capture(function attentionRowHeight() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = arguments[0];
      r2 = void 0;
      if (!(!(r4 === r2))) {
        r4 = 1;
      }
      r5 = env;
      r2 = r5[7];
      r3 = globalThis;
      r7 = H.globalValue("Number");
      r6 = r7.isFinite;
      r6 = Reflect.apply(r6, r7, [r4]);
      r0 = 1;
      r8 = r4;
      r4 = r0;
      if (r6) {
        r7 = H.globalValue("Math");
        r6 = r7.max;
        r4 = Reflect.apply(r6, r7, [r0, r8]);
      }
      r1 = r2 * r4;
      r4 = H.globalValue("Math");
      r3 = r4.max;
      r2 = r5[2];
      r1 = r1 + r0;
      r3 = Reflect.apply(r3, r4, [r2, r1]);
      return r3;
    }, env);
  }

  // F18292 · attentionListMaxHeight
  function make18292(env) {
    return H.capture(function attentionListMaxHeight() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = arguments[0];
      r3 = void 0;
      if (!(!(r6 === r3))) {
        r6 = 1;
      }
      r5 = arguments[1];
      if (!(!(r5 === r3))) {
        r5 = 1;
      }
      if (!(!(r5 === r3))) {
        r5 = 1;
      }
      r7 = env;
      r0 = 2;
      if (!(r5 === r0)) {
        r2 = r7[3];
      } else {
        r2 = r7[4];
      }
      if (!(!(r6 === r3))) {
        r6 = 1;
      }
      r3 = r7[7];
      r5 = globalThis;
      r9 = H.globalValue("Number");
      r8 = r9.isFinite;
      r8 = Reflect.apply(r8, r9, [r6]);
      r1 = 1;
      r10 = r6;
      r6 = r1;
      if (r8) {
        r9 = H.globalValue("Math");
        r8 = r9.max;
        r6 = Reflect.apply(r8, r9, [r1, r10]);
      }
      r0 = r3 * r6;
      r6 = H.globalValue("Math");
      r5 = r6.max;
      r3 = r7[2];
      r0 = r0 + r1;
      r5 = Reflect.apply(r5, r6, [r3, r0]);
      r0 = r2 * r5;
      r0 = r0 - r1;
      return r0;
    }, env);
  }

  // F18293 · attentionRowsHeight
  function make18293(env) {
    return H.capture(function attentionRowsHeight(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = arguments[1];
      r3 = void 0;
      if (!(!(r7 === r3))) {
        r7 = 1;
      }
      r11 = arguments[2];
      if (!(!(r11 === r3))) {
        r11 = 1;
      }
      r10 = arg1;
      r5 = globalThis;
      r8 = H.globalValue("Number");
      r6 = r8.isFinite;
      r6 = Reflect.apply(r6, r8, [r10]);
      if (r6) {
        r0 = 0;
        if (!(r10 <= r0)) {
          if (!(r11 === r0)) {
            r9 = H.globalValue("Math");
            r6 = r9.min;
            if (!(!(r11 === r3))) {
              r11 = 1;
            }
            r8 = env;
            r0 = 2;
            if (!(r11 === r0)) {
              r2 = r8[3];
            } else {
              r2 = r8[4];
            }
            r6 = Reflect.apply(r6, r9, [r10, r2]);
            if (!(!(r7 === r3))) {
              r7 = 1;
            }
            r3 = r8[7];
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r9 = Reflect.apply(r9, r10, [r7]);
            r0 = 1;
            r11 = r7;
            r7 = r0;
            if (r9) {
              r10 = H.globalValue("Math");
              r9 = r10.max;
              r7 = Reflect.apply(r9, r10, [r0, r11]);
            }
            r1 = r3 * r7;
            r7 = H.globalValue("Math");
            r5 = r7.max;
            r3 = r8[2];
            r1 = r1 + r0;
            r5 = Reflect.apply(r5, r7, [r3, r1]);
            r5 = r6 * r5;
            r0 = r5 - r0;
            return r0;
          }
        }
      }
      r0 = 0;
      return r0;
    }, env);
  }

  // F18294 · attentionAreaHeight
  function make18294(env) {
    return H.capture(function attentionAreaHeight(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r8 = arguments[1];
      r3 = void 0;
      if (!(!(r8 === r3))) {
        r8 = 1;
      }
      r11 = arguments[2];
      if (!(!(r11 === r3))) {
        r11 = 1;
      }
      r10 = arg1;
      r6 = globalThis;
      r7 = H.globalValue("Number");
      r5 = r7.isFinite;
      r5 = Reflect.apply(r5, r7, [r10]);
      if (r5) {
        r0 = 0;
        if (!(r10 <= r0)) {
          r5 = env;
          if (!(r11 === r0)) {
            r9 = H.globalValue("Math");
            r7 = r9.min;
            if (!(!(r11 === r3))) {
              r11 = 1;
            }
            r0 = 2;
            if (!(r11 === r0)) {
              r2 = r5[3];
            } else {
              r2 = r5[4];
            }
            r7 = Reflect.apply(r7, r9, [r10, r2]);
            r2 = r5[1];
            if (!(!(r8 === r3))) {
              r8 = 1;
            }
            r3 = r5[7];
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r9 = Reflect.apply(r9, r10, [r8]);
            r1 = 1;
            r11 = r8;
            r8 = r1;
            if (r9) {
              r10 = H.globalValue("Math");
              r9 = r10.max;
              r8 = Reflect.apply(r9, r10, [r1, r11]);
            }
            r0 = r3 * r8;
            r8 = H.globalValue("Math");
            r6 = r8.max;
            r3 = r5[2];
            r0 = r0 + r1;
            r6 = Reflect.apply(r6, r8, [r3, r0]);
            r6 = r7 * r6;
            r0 = r2 + r6;
            r3 = r5[5];
            r2 = r5[6];
            r0 = r0 - r1;
            r0 = r0 + r3;
            r0 = r0 + r2;
            return r0;
          }
          r2 = r5[8];
          return r2;
        }
      }
      r0 = 0;
      return r0;
    }, env);
  }

  return make2780(void 0);
};
