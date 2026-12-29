// Metro 1826 · useOrderPreview
module.exports = function(H) {
  // F1827
  function make1827(env) {
    return H.capture(function module1826(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useOrderPreview = make12690(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      scope[1] = 10000;
      scope[2] = "\u0001";
      return void 0;
    }, env);
  }

  // F12690 · useOrderPreview
  function make12690(env) {
    return H.capture(function useOrderPreview(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r3 = H.scope(env);
      r6 = arg1;
      r3[0] = r6;
      r5 = arg2;
      r3[1] = r5;
      r4 = env;
      r4 = r4[0];
      r7 = r4.useState;
      r1 = null;
      r0 = void 0;
      r7 = Reflect.apply(r7, r0, [r1]);
      r10 = r7;
      r8 = H.begin(r10);
      r7 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r3[2] = r7;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r2 = r11 === r0;
        r9 = void 0;
        r1 = r2;
        if (!(r2)) {
          r9 = r10;
          r1 = r2;
        }
      }
      r3[3] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r10 = r4.useMemo;
      r9 = [];
      r9[0] = r6;
      r9[1] = r5;
      r8 = make23900(r3);
      r8 = Reflect.apply(r10, r0, [r8, r9]);
      r3[4] = r8;
      r10 = r4.useMemo;
      r9 = [];
      r9[0] = r6;
      r9[1] = r5;
      r9[2] = r7;
      r6 = make23901(r3);
      r6 = Reflect.apply(r10, r0, [r6, r9]);
      r9 = r4.useRef;
      r9 = Reflect.apply(r9, r0, [r6]);
      r3[5] = r9;
      r9.current = r6;
      r10 = r4.useEffect;
      r9 = [];
      r9[0] = r8;
      r9[1] = r7;
      r8 = make23902(r3);
      r8 = Reflect.apply(r10, r0, [r8, r9]);
      r9 = r4.useEffect;
      r8 = [];
      r8[0] = r7;
      r7 = make23903(r3);
      r7 = Reflect.apply(r9, r0, [r7, r8]);
      r8 = r4.useCallback;
      r7 = [];
      r7[0] = r5;
      r5 = make23904(r3);
      r5 = Reflect.apply(r8, r0, [r5, r7]);
      r7 = r4.useCallback;
      r4 = [];
      r3 = make23905(r3);
      r4 = Reflect.apply(r7, r0, [r3, r4]);
      r3 = {items: null, previewMove: null, dropPreview: null};
      r3.items = r6;
      r3.previewMove = r5;
      r3.dropPreview = r4;
      return r3;
    }, env);
  }

  // F23900
  function make23900(env) {
    return H.capture(function fn23900() {
      const value = env[0];
      const get_map = value.map;
      const value2 = env[1];
      const value3 = Reflect.apply(get_map, value, [value2]);
      const get_join = value3.join;
      const get_p = env.p;
      const value4 = get_p[2];
      return Reflect.apply(get_join, value3, [value4]);
    }, env);
  }

  // F23901
  function make23901(env) {
    return H.capture(function fn23901() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r4 = void 0;
              r8 = void 0;
              r7 = void 0;
              r5 = void 0;
              r9 = r6[2];
              if (r9) { block = 24; continue; }
              r0 = r6[0];
              return r0;
            case 24:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Map");
              r3 = r6[0];
              r1 = r3.map;
              r0 = make32420(r6);
              r11 = Reflect.apply(r1, r3, [r0]);
              r1 = void 0;
              r12 = r1;
              r0 = Reflect.construct(r2, [r11]);
              r3 = H.isObject(r0) ? r0 : r1;
              r0 = [];
              r1 = r9;
              r2 = H.begin(r1);
            case 76:
              handler = -1;
              r9 = r1;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r9 = r2;
              if (r9 === r4) { block = 147; continue; }
              handler = 140;
              r8 = r10;
              r9 = r3.get;
              r9 = Reflect.apply(r9, r3, [r10]);
              r7 = r9;
              if (r9 === r4) { block = 138; continue; }
              r10 = r0.push;
              r9 = r7;
              r9 = Reflect.apply(r10, r0, [r9]);
              r10 = r3.delete;
              r9 = r8;
              r9 = Reflect.apply(r10, r3, [r9]);
              block = 76; continue;
            case 138:
              handler = 140;
              block = 76; continue;
            case 140:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 147:
              handler = -1;
              r7 = r6[0];
              r1 = r7;
              r2 = H.begin(r1);
            case 157:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 218; continue; }
              handler = 211;
              r5 = r9;
              r8 = r3.delete;
              r7 = r6[1];
              r7 = Reflect.apply(r7, r4, [r9]);
              r7 = Reflect.apply(r8, r3, [r7]);
              if (!r7) { block = 209; continue; }
              r8 = r0.push;
              r7 = r5;
              r7 = Reflect.apply(r8, r0, [r7]);
            case 209:
              handler = 211;
              block = 157; continue;
            case 211:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 218:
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

  // F23902
  function make23902(env) {
    return H.capture(function fn23902() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = r2[2];
      if (r5) {
        r4 = r5.join;
        r3 = env.p;
        r3 = r3[2];
        r4 = Reflect.apply(r4, r5, [r3]);
        r3 = r2[4];
        if (!(!(r4 === r3))) {
          r2 = r2[3];
          r1 = null;
          r0 = void 0;
          r2 = Reflect.apply(r2, r0, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23903
  function make23903(env) {
    return H.capture(function fn23903() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[2];
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r2 = H.scope(env);
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r5 = env.p;
      r1 = r5[1];
      r0 = void 0;
      r3 = make32421(r3);
      r3 = Reflect.apply(r4, r0, [r3, r1]);
      r2[0] = r3;
      r2 = make32422(r2);
      return r2;
    }, env);
  }

  // F23904
  function make23904(env) {
    return H.capture(function fn23904(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      r4 = env;
      r7 = arg1;
      r8 = arg2;
      r5 = r4[5];
      r9 = r5.current;
      r6 = r9.map;
      r5 = r4[1];
      r6 = Reflect.apply(r6, r9, [r5]);
      if (!(r7 === r8)) {
        r1 = 0;
        if (!(r7 < r1)) {
          r5 = r6.length;
          if (!(r7 >= r5)) {
            if (!(r8 < r1)) {
              r5 = r6.length;
              if (!(r8 >= r5)) {
                r5 = r6.slice;
                r5 = Reflect.apply(r5, r6, []);
                r6 = r5.splice;
                r0 = 1;
                r9 = Reflect.apply(r6, r5, [r7, r0]);
                r7 = r9;
                r6 = H.begin(r7);
                step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
                r7 = r6;
                r2 = void 0;
                r3 = r7 === r2;
                r7 = void 0;
                if (!(r3)) {
                  r7 = r9;
                }
                if (!(r3)) {
                  H.close(r6, false);
                }
                r6 = r5.splice;
                r6 = Reflect.apply(r6, r5, [r8, r1, r7]);
                r4 = r4[3];
                r4 = Reflect.apply(r4, r2, [r5]);
                return r2;
              }
            }
          }
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F23905
  function make23905(env) {
    return H.capture(function fn23905() {
      const value = env[3];
      return value(null);
    }, env);
  }

  // F32420
  function make32420(env) {
    return H.capture(function fn32420(arg1) {
      const value = env[1];
      const value2 = value(arg1);
      const value3 = [];
      value3[0] = value2;
      value3[1] = arg1;
      return value3;
    }, env);
  }

  // F32421
  function make32421(env) {
    return H.capture(function fn32421() {
      const value = env[3];
      return value(null);
    }, env);
  }

  // F32422
  function make32422(env) {
    return H.capture(function fn32422() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  return make1827(void 0);
};
