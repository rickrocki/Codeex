// Metro 2631 · useChunkedMarkdown
module.exports = function(H) {
  // F2632
  function make2632(env) {
    return H.capture(function module2631(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChunkedMarkdown = make17725(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 120;
      scope[4] = false;
      const value3 = [];
      scope[5] = value3;
      return void 0;
    }, env);
  }

  // F17725 · useChunkedMarkdown
  function make17725(env) {
    return H.capture(function useChunkedMarkdown(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r10 = arg1;
            r4[0] = r10;
            r9 = arguments[1];
            r2 = void 0;
            if (!(r9 === r2)) { block = 21; continue; }
            r9 = false;
          case 21:
            r5 = arguments[2];
            if (!(r5 === r2)) { block = 30; continue; }
            r5 = true;
          case 30:
            r13 = arguments[3];
            if (!(r13 === r2)) { block = 39; continue; }
            r13 = false;
          case 39:
            r6 = env;
            r4[1] = r2;
            r4[2] = r2;
            r4[3] = r2;
            r4[4] = r2;
            r4[5] = r2;
            r8 = r6[2];
            r11 = r8.useMemo;
            r7 = [];
            r7[0] = r10;
            r6 = make28175(r4);
            r7 = Reflect.apply(r11, r2, [r6, r7]);
            r6 = r7.chunks;
            r4[1] = r6;
            r11 = r7.chunked;
            r7 = r8.useState;
            r0 = 1;
            r7 = Reflect.apply(r7, r2, [r0]);
            r15 = r7;
            r12 = H.begin(r15);
            r7 = r15;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r7 = r12;
            r1 = r7 === r2;
            r7 = void 0;
            if (r1) { block = 147; continue; }
            r7 = r14;
          case 147:
            r4[2] = r7;
            r14 = void 0;
            if (r1) { block = 181; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r16 = r12;
            r3 = r16 === r2;
            r14 = void 0;
            r1 = r3;
            if (r3) { block = 181; continue; }
            r14 = r15;
            r1 = r3;
          case 181:
            r4[3] = r14;
            if (r1) { block = 191; continue; }
            H.close(r12, false);
          case 191:
            r12 = r8.useRef;
            r1 = null;
            r12 = Reflect.apply(r12, r2, [r1]);
            if (r13) { block = 232; continue; }
            r13 = r12.current;
            if (r13 === r1) { block = 238; continue; }
            r13 = r12.current;
            if (r13 === r10) { block = 238; continue; }
            r12.current = r1;
            block = 238; continue;
          case 232:
            r12.current = r10;
          case 238:
            r13 = r12.current;
            r1 = r13 !== r1;
            if (!r1) { block = 259; continue; }
            r12 = r12.current;
            r1 = r12 === r10;
          case 259:
            r4[4] = r1;
            r14 = r8.useEffect;
            r13 = [];
            r13[0] = r10;
            r12 = make28176(r4);
            r12 = Reflect.apply(r14, r2, [r12, r13]);
            if (!r5) { block = 293; continue; }
            r5 = r11;
          case 293:
            if (!r5) { block = 299; continue; }
            r5 = !r9;
          case 299:
            if (!r5) { block = 305; continue; }
            r5 = !r1;
          case 305:
            r4[5] = r5;
            r12 = r8.useEffect;
            r11 = [];
            r11[0] = r5;
            r9 = r6.length;
            r11[1] = r9;
            r11[2] = r7;
            r9 = make28177(r4);
            r9 = Reflect.apply(r12, r2, [r9, r11]);
            r9 = r8.useMemo;
            r8 = [];
            r8[0] = r5;
            r8[1] = r6;
            r8[2] = r7;
            r8[3] = r10;
            r8[4] = r1;
            r4 = make28178(r4);
            r8 = Reflect.apply(r9, r2, [r4, r8]);
            r4 = {shown: null, pending: null};
            r4.shown = r8;
            if (!r5) { block = 402; continue; }
            r5 = !r1;
          case 402:
            if (!r5) { block = 414; continue; }
            r6 = r6.length;
            r5 = r7 < r6;
          case 414:
            r4.pending = r5;
            return r4;
        }
      }
    }, env);
  }

  // F28172 · release
  function make28172(env) {
    return H.capture(function release() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r0 = r2[2];
      if (!(r0)) {
        r0 = true;
        r2[2] = r0;
        r3 = r2[3];
        r0 = null;
        if (!(r3 == r0)) {
          r1 = void 0;
          r3 = Reflect.apply(r3, r1, []);
        }
        r2[3] = r0;
        r2 = env.p;
        r0 = false;
        r2[4] = r0;
        if (!(r0)) {
          r3 = r2[5];
          r2 = r3.shift;
          r2 = Reflect.apply(r2, r3, []);
          if (r2) {
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, []);
          }
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28173 · grant
  function make28173(env) {
    return H.capture(function grant() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r3 = env.p;
      r1 = true;
      r3[4] = r1;
      r0 = r4[1];
      if (!(r0)) {
        r5 = r4[0];
        r7 = r4[4];
        r6 = H.enclosing(r5);
        r5 = H.scope(r6);
        r5[0] = r7;
        r7 = globalThis;
        r7 = H.globalValue("setTimeout");
        r6 = r6.p;
        r2 = r6[3];
        r0 = void 0;
        r6 = make37709(r5);
        r6 = Reflect.apply(r7, r0, [r6, r2]);
        r5[1] = r6;
        r5 = make37710(r5);
        r4[3] = r5;
        return r0;
      }
      r0 = r4[2];
      if (!(r0)) {
        r4[2] = r1;
        r5 = r4[3];
        r1 = null;
        if (!(r5 == r1)) {
          r0 = void 0;
          r5 = Reflect.apply(r5, r0, []);
        }
        r4[3] = r1;
        r1 = false;
        r3[4] = r1;
        if (!(r1)) {
          r4 = r3[5];
          r3 = r4.shift;
          r3 = Reflect.apply(r3, r4, []);
          if (r3) {
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, []);
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28174
  function make28174(env) {
    return H.capture(function fn28174() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r0 = r2[1];
      if (!(r0)) {
        r0 = true;
        r2[1] = r0;
        r1 = r2[2];
        if (!(r1)) {
          r2[2] = r0;
          r3 = r2[3];
          r0 = null;
          if (!(r3 == r0)) {
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, []);
          }
          r2[3] = r0;
          r2 = env.p;
          r0 = false;
          r2[4] = r0;
          if (!(r0)) {
            r3 = r2[5];
            r2 = r3.shift;
            r2 = Reflect.apply(r2, r3, []);
            if (r2) {
              r0 = void 0;
              r2 = Reflect.apply(r2, r0, []);
            }
          }
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28175
  function make28175(env) {
    return H.capture(function fn28175() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_splitLongReply = value4.splitLongReply;
      const value5 = env[0];
      return get_splitLongReply(value5);
    }, env);
  }

  // F28176
  function make28176(env) {
    return H.capture(function fn28176() {
      const value = env[3];
      value(1);
      return void 0;
    }, env);
  }

  // F28177
  function make28177(env) {
    return H.capture(function fn28177() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r2 = r4[5];
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r3 = r4[2];
      r2 = r4[1];
      r2 = r2.length;
      if (!(r3 >= r2)) {
        r3 = env.p;
        r2 = H.scope(r3);
        r4 = make34668(r4);
        r2[0] = r4;
        r0 = false;
        r2[1] = r0;
        r2[2] = r0;
        r0 = null;
        r2[3] = r0;
        r5 = make28172(r2);
        r2[4] = r5;
        r0 = r3[4];
        if (!(r0)) {
          r0 = true;
          r3[4] = r0;
          r4 = H.scope(env);
          r4[0] = r5;
          r1 = void 0;
          r4[1] = r1;
          r5 = globalThis;
          r6 = H.globalValue("setTimeout");
          r0 = r3[3];
          r5 = make37709(r4);
          r5 = Reflect.apply(r6, r1, [r5, r0]);
          r4[1] = r5;
          r4 = make37710(r4);
          r2[3] = r4;
        } else {
          r5 = make28173(r2);
          r4 = r3[5];
          r3 = r4.push;
          r3 = Reflect.apply(r3, r4, [r5]);
        }
        r2 = make28174(r2);
        return r2;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28178
  function make28178(env) {
    return H.capture(function fn28178() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r2 = r4[5];
      if (!(r2)) {
        r2 = r4[0];
      } else {
        r1 = r4[4];
        if (!(r1)) {
          r6 = r4[1];
          r5 = r6.slice;
          r3 = globalThis;
          r8 = H.globalValue("Math");
          r7 = r8.max;
          r3 = r4[2];
          r0 = 1;
          r3 = Reflect.apply(r7, r8, [r0, r3]);
          r0 = 0;
          r6 = Reflect.apply(r5, r6, [r0, r3]);
          r5 = r6.join;
          r3 = "";
          r3 = Reflect.apply(r5, r6, [r3]);
        } else {
          r3 = r4[0];
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F34668
  function make34668(env) {
    return H.capture(function fn34668(arg1) {
    }, env);
  }

  // F37709
  function make37709(env) {
    return H.capture(function fn37709() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_runBackgroundUpdate = value5.runBackgroundUpdate;
      const value6 = make38675(env);
      get_runBackgroundUpdate(value6);
      return void 0;
    }, env);
  }

  // F37710
  function make37710(env) {
    return H.capture(function fn37710() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[1];
      return global_clearTimeout(value);
    }, env);
  }

  // F38675
  function make38675(env) {
    return H.capture(function fn38675() {
      const get_p = env.p;
      const value = get_p[3];
      const value2 = make39112(void 0);
      value(value2);
      const value3 = env[0];
      value3();
      return void 0;
    }, env);
  }

  // F39112
  function make39112(env) {
    return H.capture(function fn39112(arg1) {
      return arg1 + 1;
    }, env);
  }

  return make2632(void 0);
};
