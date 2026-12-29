// Metro 2837 · longTextOutside
module.exports = function(H) {
  // F2838
  function make2838(env) {
    return H.capture(function module2837(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make18481(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LONG_TEXT_INSERT_THRESHOLD = void 0;
      exports.LONG_TEXT_NEAR_EMPTY_LIMIT = void 0;
      exports.longTextOutside = make18483(void 0);
      exports.longTextSpanForInsertion = make18482(scope);
      exports.rebaseLongTextSpan = make18485(scope);
      exports.replaceLongTextBlock = make18486(void 0);
      exports.replaceLongTextOutside = make18484(scope);
      exports.LONG_TEXT_INSERT_THRESHOLD = 2000;
      scope[0] = 2000;
      exports.LONG_TEXT_NEAR_EMPTY_LIMIT = 20;
      scope[1] = 20;
      return void 0;
    }, env);
  }

  // F18481 · textEdit
  function make18481(env) {
    return H.capture(function textEdit(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = arg1;
            r9 = arg2;
            r6 = r13.length;
            r0 = 0;
            r5 = r0 < r6;
            r3 = 0;
            if (!r5) { block = 101; continue; }
            r6 = r9.length;
            r5 = r0 < r6;
            r3 = 0;
            if (!r5) { block = 101; continue; }
            r7 = r13[0];
            r6 = r9[0];
            r2 = 1;
            r1 = 0;
            r3 = 0;
            if (!(r7 === r6)) { block = 101; continue; }
          case 55:
            r0 = r1 + r2;
            r6 = r13.length;
            r3 = r0;
            if (!(r0 < r6)) { block = 101; continue; }
            r6 = r9.length;
            r3 = r0;
            if (!(r0 < r6)) { block = 101; continue; }
            r7 = r13[r0];
            r6 = r9[r0];
            r1 = r0;
            r3 = r1;
            if (r7 === r6) { block = 55; continue; }
          case 101:
            r14 = r13.length;
            r15 = r9.length;
            r8 = r15;
            r7 = r14;
            if (!(r14 > r3)) { block = 226; continue; }
            r8 = r15;
            r7 = r14;
            if (!(r15 > r3)) { block = 226; continue; }
            r1 = 1;
            r2 = r14 - r1;
            r10 = r13[r2];
            r2 = r15 - r1;
            r6 = r9[r2];
            r12 = r15;
            r11 = r14;
            r8 = r12;
            r7 = r11;
            if (!(r10 === r6)) { block = 226; continue; }
          case 166:
            r2 = r11 - r1;
            r0 = r12 - r1;
            r8 = r0;
            r7 = r2;
            if (!(r3 < r2)) { block = 226; continue; }
            r8 = r0;
            r7 = r2;
            if (!(r3 < r0)) { block = 226; continue; }
            r4 = r2 - r1;
            r10 = r13[r4];
            r4 = r0 - r1;
            r6 = r9[r4];
            r12 = r0;
            r11 = r2;
            r8 = r12;
            r7 = r11;
            if (r10 === r6) { block = 166; continue; }
          case 226:
            r6 = {start: null, end: null, inserted: null};
            r6.start = r3;
            r6.end = r7;
            r7 = r9.slice;
            r7 = Reflect.apply(r7, r9, [r3, r8]);
            r6.inserted = r7;
            return r6;
        }
      }
    }, env);
  }

  // F18482 · longTextSpanForInsertion
  function make18482(env) {
    return H.capture(function longTextSpanForInsertion(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = arg1;
      r1 = r4.trim;
      r1 = Reflect.apply(r1, r4, []);
      r1 = r1.length;
      r0 = r3[1];
      if (!(r1 > r0)) {
        r2 = arg2;
        r5 = r2.length;
        r1 = r4.length;
        if (!(r5 <= r1)) {
          r1 = r3[2];
          r0 = void 0;
          r2 = Reflect.apply(r1, r0, [r4, r2]);
          r1 = r2.inserted;
          r1 = r1.length;
          r0 = r3[0];
          if (!(r1 < r0)) {
            r1 = {start: null, end: null};
            r3 = r2.start;
            r1.start = r3;
            r3 = r2.start;
            r2 = r2.inserted;
            r2 = r2.length;
            r2 = r3 + r2;
            r1.end = r2;
            return r1;
          }
          r0 = null;
          return r0;
        }
        r0 = null;
        return r0;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F18483 · longTextOutside
  function make18483(env) {
    return H.capture(function longTextOutside(arg1, arg2) {
      const get_slice = arg1.slice;
      const get_start = arg2.start;
      const value = Reflect.apply(get_slice, arg1, [0, get_start]);
      const get_slice2 = arg1.slice;
      const get_end = arg2.end;
      const value2 = Reflect.apply(get_slice2, arg1, [get_end]);
      return value + value2;
    }, env);
  }

  // F18484 · replaceLongTextOutside
  function make18484(env) {
    return H.capture(function replaceLongTextOutside(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r2 = arg2;
            r7 = arg3;
            r4 = r6.slice;
            r3 = r2.start;
            r0 = 0;
            r4 = Reflect.apply(r4, r6, [r0, r3]);
            r5 = r6.slice;
            r3 = r2.end;
            r3 = Reflect.apply(r5, r6, [r3]);
            r4 = r4 + r3;
            r3 = env;
            r3 = r3[2];
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, [r4, r7]);
            r4 = r2.start;
            r8 = r3.end;
            r5 = r2.start;
            if (!(r8 <= r5)) { block = 94; continue; }
            r8 = r3.start;
            r5 = r2.start;
            if (r8 < r5) { block = 133; continue; }
          case 94:
            r9 = r3.start;
            r8 = r2.start;
            r5 = r4;
            if (!(r9 < r8)) { block = 166; continue; }
            r9 = r3.start;
            r8 = r3.inserted;
            r8 = r8.length;
            r5 = r9 + r8;
            block = 166; continue;
          case 133:
            r8 = r3.inserted;
            r8 = r8.length;
            r9 = r3.end;
            r3 = r3.start;
            r3 = r9 - r3;
            r3 = r8 - r3;
            r5 = r4 + r3;
          case 166:
            r4 = r6.slice;
            r3 = r2.start;
            r2 = r2.end;
            r4 = Reflect.apply(r4, r6, [r3, r2]);
            r2 = {text: null, span: null};
            r3 = r7.slice;
            r3 = Reflect.apply(r3, r7, [r0, r5]);
            r6 = r3 + r4;
            r3 = r7.slice;
            r3 = Reflect.apply(r3, r7, [r5]);
            r3 = r6 + r3;
            r2.text = r3;
            r3 = {start: null, end: null};
            r3.start = r5;
            r4 = r4.length;
            r4 = r5 + r4;
            r3.end = r4;
            r2.span = r3;
            return r2;
        }
      }
    }, env);
  }

  // F18485 · rebaseLongTextSpan
  function make18485(env) {
    return H.capture(function rebaseLongTextSpan(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg3;
            if (!r3) { block = 12; continue; }
            r9 = arg2;
            if (r9) { block = 16; continue; }
          case 12:
            r2 = null;
            return r2;
          case 16:
            r8 = arg1;
            if (r8 === r9) { block = 225; continue; }
            r4 = env;
            r4 = r4[2];
            r2 = void 0;
            r4 = Reflect.apply(r4, r2, [r8, r9]);
            r6 = r4.end;
            r5 = r3.start;
            if (r6 <= r5) { block = 162; continue; }
            r6 = r4.start;
            r5 = r3.end;
            if (r6 >= r5) { block = 160; continue; }
            r7 = r8.slice;
            r6 = r3.start;
            r5 = r3.end;
            r6 = Reflect.apply(r7, r8, [r6, r5]);
            r5 = r9.indexOf;
            r7 = Reflect.apply(r5, r9, [r6]);
            if (!r6) { block = 156; continue; }
            r1 = 0;
            if (r7 < r1) { block = 156; continue; }
            r8 = r9.indexOf;
            r0 = 1;
            r5 = r7 + r0;
            r5 = Reflect.apply(r8, r9, [r6, r5]);
            if (r5 >= r1) { block = 156; continue; }
            r5 = {start: null, end: null};
            r5.start = r7;
            r6 = r6.length;
            r6 = r7 + r6;
            r5.end = r6;
            return r5;
          case 156:
            r2 = null;
            return r2;
          case 160:
            return r3;
          case 162:
            r5 = r4.inserted;
            r5 = r5.length;
            r6 = r4.end;
            r4 = r4.start;
            r4 = r6 - r4;
            r6 = r5 - r4;
            r4 = {start: null, end: null};
            r5 = r3.start;
            r5 = r5 + r6;
            r4.start = r5;
            r5 = r3.end;
            r5 = r5 + r6;
            r4.end = r5;
            return r4;
          case 225:
            return r3;
        }
      }
    }, env);
  }

  // F18486 · replaceLongTextBlock
  function make18486(env) {
    return H.capture(function replaceLongTextBlock(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg1;
      r5 = arg2;
      r4 = arg3;
      r1 = {text: null, span: null};
      r3 = r7.slice;
      r2 = r5.start;
      r0 = 0;
      r2 = Reflect.apply(r3, r7, [r0, r2]);
      r3 = r2 + r4;
      r6 = r7.slice;
      r2 = r5.end;
      r2 = Reflect.apply(r6, r7, [r2]);
      r2 = r3 + r2;
      r1.text = r2;
      r2 = null;
      if (r4) {
        r3 = {start: null, end: null};
        r6 = r5.start;
        r3.start = r6;
        r5 = r5.start;
        r4 = r4.length;
        r4 = r5 + r4;
        r3.end = r4;
        r2 = r3;
      }
      r1.span = r2;
      return r1;
    }, env);
  }

  return make2838(void 0);
};
