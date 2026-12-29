// Metro 1996 · textWidth
module.exports = function(H) {
  // F1997
  function make1997(env) {
    return H.capture(function module1996(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = make14039(void 0);
      const fn_textWidth = make14040(scope);
      scope[1] = fn_textWidth;
      const fn_longestLabel = make14043(scope);
      scope[2] = fn_longestLabel;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.fitLabel = make14041(scope);
      exports.labelStride = make14042(scope);
      exports.longestLabel = fn_longestLabel;
      exports.textWidth = fn_textWidth;
      return void 0;
    }, env);
  }

  // F14039 · charWidth
  function make14039(env) {
    return H.capture(function charWidth(arg1) {
      var r0, r1;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r0 = 4352;
            if (!(r1 >= r0)) { block = 26; continue; }
            r0 = 4447;
            if (r1 <= r0) { block = 191; continue; }
          case 26:
            r0 = 11904;
            if (!(r1 >= r0)) { block = 49; continue; }
            r0 = 42191;
            if (r1 <= r0) { block = 186; continue; }
          case 49:
            r0 = 44032;
            if (!(r1 >= r0)) { block = 69; continue; }
            r0 = 55203;
            if (r1 <= r0) { block = 181; continue; }
          case 69:
            r0 = 63744;
            if (!(r1 >= r0)) { block = 89; continue; }
            r0 = 64255;
            if (r1 <= r0) { block = 176; continue; }
          case 89:
            r0 = 65072;
            if (!(r1 >= r0)) { block = 109; continue; }
            r0 = 65103;
            if (r1 <= r0) { block = 171; continue; }
          case 109:
            r0 = 65280;
            if (!(r1 >= r0)) { block = 129; continue; }
            r0 = 65376;
            if (r1 <= r0) { block = 166; continue; }
          case 129:
            r0 = 65504;
            if (!(r1 >= r0)) { block = 149; continue; }
            r0 = 65510;
            if (r1 <= r0) { block = 161; continue; }
          case 149:
            r0 = 0.56;
            return r0;
          case 161:
            r0 = 1;
            return r0;
          case 166:
            r0 = 1;
            return r0;
          case 171:
            r0 = 1;
            return r0;
          case 176:
            r0 = 1;
            return r0;
          case 181:
            r0 = 1;
            return r0;
          case 186:
            r0 = 1;
            return r0;
          case 191:
            r0 = 1;
            return r0;
        }
      }
    }, env);
  }

  // F14040 · textWidth
  function make14040(env) {
    return H.capture(function textWidth(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r5 = 0;
              r0 = 0;
              r4 = arg1;
              r2 = H.begin(r4);
              r3 = void 0;
              r1 = null;
            case 17:
              handler = -1;
              r7 = r4;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r7 = r2;
              if (r7 === r3) { block = 73; continue; }
              handler = 66;
              r8 = r0;
              r9 = r6[0];
              r7 = r10.codePointAt;
              r7 = Reflect.apply(r7, r10, [r5]);
              if (!(r7 == r1)) { block = 55; continue; }
              r7 = 0;
            case 55:
              handler = 66;
              r7 = Reflect.apply(r9, r3, [r7]);
              r0 = r8 + r7;
              block = 17; continue;
            case 66:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 73:
              handler = -1;
              r1 = arg2;
              r0 = r0 * r1;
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

  // F14041 · fitLabel
  function make14041(env) {
    return H.capture(function fitLabel(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = env;
              r0 = arg1;
              r9 = arg2;
              r8 = arg3;
              r7 = void 0;
              r3 = void 0;
              r10 = void 0;
              r1 = r11[1];
              r1 = Reflect.apply(r1, r7, [r0, r8]);
              if (r1 <= r9) { block = 163; continue; }
              r5 = "";
              r3 = r5;
              r1 = r0;
              r6 = H.begin(r1);
              r2 = globalThis;
              r4 = "…";
            case 56:
              handler = -1;
              r12 = r1;
              step = H.next(r6); if (step) { r15 = step.value; } else { r6 = r15 = void 0; };
              r12 = r6;
              if (r12 === r7) { block = 135; continue; }
              handler = 128;
              r10 = r15;
              r13 = r11[1];
              r14 = r3;
              r12 = H.globalValue("HermesInternal");
              r12 = r12.concat;
              r12 = Reflect.apply(r12, r5, [r14, r15, r4]);
              r12 = Reflect.apply(r13, r7, [r12, r8]);
              if (r12 > r9) { block = 120; continue; }
              r13 = r3;
              r12 = r10;
              r3 = r13 + r12;
              block = 56; continue;
            case 120:
              handler = -1;
              r1 = r6;
              H.close(r1, false);
              block = 135; continue;
            case 128:
              handler = -1;
              r1 = caught;
              H.close(r6, true);
              throw r1;
            case 135:
              handler = -1;
              r6 = r3;
              r1 = r5;
              if (!r6) { block = 161; continue; }
              r2 = H.globalValue("HermesInternal");
              r2 = r2.concat;
              r1 = Reflect.apply(r2, r5, [r3, r4]);
            case 161:
              handler = -1;
              return r1;
            case 163:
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

  // F14042 · labelStride
  function make14042(env) {
    return H.capture(function labelStride(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r9 = arguments[2];
      r4 = void 0;
      if (!(!(r9 === r4))) {
        r9 = 11;
      }
      r5 = arg1;
      r6 = r5.length;
      r3 = 1;
      if (!(r6 <= r3)) {
        r10 = env;
        r12 = arg2;
        r8 = globalThis;
        r7 = H.globalValue("Math");
        r6 = r7.max;
        r0 = 2.4;
        r2 = r9 * r0;
        r11 = r10[1];
        r10 = r10[2];
        r10 = Reflect.apply(r10, r4, [r5]);
        r1 = Reflect.apply(r11, r4, [r10, r9]);
        r0 = 0.9;
        r0 = r9 * r0;
        r0 = r1 + r0;
        r6 = Reflect.apply(r6, r7, [r2, r0]);
        r9 = H.globalValue("Math");
        r7 = r9.max;
        r11 = H.globalValue("Math");
        r10 = r11.floor;
        r6 = r12 / r6;
        r6 = Reflect.apply(r10, r11, [r6]);
        r0 = 2;
        r10 = Reflect.apply(r7, r9, [r0, r6]);
        r7 = H.globalValue("Math");
        r6 = r7.max;
        r9 = H.globalValue("Math");
        r8 = r9.ceil;
        r5 = r5.length;
        r5 = r5 / r10;
        r5 = Reflect.apply(r8, r9, [r5]);
        r5 = Reflect.apply(r6, r7, [r3, r5]);
        return r5;
      }
      return r3;
    }, env);
  }

  // F14043 · longestLabel
  function make14043(env) {
    return H.capture(function longestLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r6 = void 0;
              r8 = void 0;
              r7 = void 0;
              r0 = "";
              r5 = arg1;
              r2 = H.begin(r5);
              r4 = 1;
              r3 = 12;
              r1 = 0;
            case 27:
              handler = -1;
              r10 = r5;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r11 = r2;
              if (r11 === r6) { block = 110; continue; }
              handler = 103;
              r8 = r10;
              r10 = r10.length;
              if (r10 > r3) { block = 58; continue; }
              r10 = r8;
              block = 72; continue;
            case 58:
              handler = 103;
              r12 = r8;
              r11 = r12.slice;
              r10 = Reflect.apply(r11, r12, [r1, r3]);
            case 72:
              handler = 103;
              r7 = r10;
              r12 = r9[1];
              r11 = Reflect.apply(r12, r6, [r10, r4]);
              r10 = r0;
              r10 = Reflect.apply(r12, r6, [r10, r4]);
              if (!(r10 < r11)) { block = 101; continue; }
              r0 = r7;
            case 101:
              handler = 103;
              block = 27; continue;
            case 103:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 110:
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

  return make1997(void 0);
};
