// Metro 2396 · useFoldGeometry
module.exports = function(H) {
  // F2397
  function make2397(env) {
    return H.capture(function module2396(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_useFoldGeometry = make16579(scope);
      scope[4] = fn_useFoldGeometry;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useFoldGeometry = fn_useFoldGeometry;
      exports.useFoldGuide = make16580(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      scope[3] = imported2;
      return void 0;
    }, env);
  }

  // F16579 · useFoldGeometry
  function make16579(env) {
    return H.capture(function useFoldGeometry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r8 = r5[0];
            r4 = r5[1];
            r6 = r4[2];
            r1 = void 0;
            r6 = Reflect.apply(r8, r1, [r6]);
            r6 = r6.useWindowSize;
            r6 = Reflect.apply(r6, r1, []);
            r7 = r6.width;
            r6 = r6.height;
            r10 = r5[2];
            r5 = r10.useState;
            r2 = null;
            r5 = Reflect.apply(r5, r1, [r2]);
            r9 = r5;
            r11 = H.begin(r9);
            r5 = r9;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r5 = r11;
            r2 = r5 === r1;
            r5 = void 0;
            if (r2) { block = 86; continue; }
            r5 = r12;
          case 86:
            r12 = void 0;
            if (r2) { block = 116; continue; }
            step = H.next(r11); if (step) { r9 = step.value; } else { r11 = r9 = void 0; };
            r13 = r11;
            r3 = r13 === r1;
            r12 = void 0;
            r2 = r3;
            if (r3) { block = 116; continue; }
            r12 = r9;
            r2 = r3;
          case 116:
            r9 = H.scope(env);
            r9[0] = r12;
            if (r2) { block = 129; continue; }
            H.close(r11, false);
          case 129:
            r12 = r10.useRef;
            r11 = {seq: 0, width: null, height: null};
            r11.width = r7;
            r11.height = r6;
            r12 = Reflect.apply(r12, r1, [r11]);
            r9[1] = r12;
            r11 = r12.current;
            r11 = r11.width;
            if (!(r11 === r7)) { block = 189; continue; }
            r11 = r12.current;
            r11 = r11.height;
            if (r11 === r6) { block = 234; continue; }
          case 189:
            r11 = {seq: null, width: null, height: null};
            r13 = r12.current;
            r13 = r13.seq;
            r0 = 1;
            r13 = r13 + r0;
            r11.seq = r13;
            r11.width = r7;
            r11.height = r6;
            r12.current = r11;
          case 234:
            r13 = r10.useCallback;
            r12 = [];
            r11 = make27141(r9);
            r12 = Reflect.apply(r13, r1, [r11, r12]);
            r9[2] = r12;
            r14 = r10.useEffect;
            r13 = [];
            r13[0] = r12;
            r11 = make27142(r9);
            r11 = Reflect.apply(r14, r1, [r11, r13]);
            r14 = r10.useEffect;
            r13 = [];
            r13[0] = r7;
            r13[1] = r6;
            r13[2] = r12;
            r11 = make27143(r9);
            r11 = Reflect.apply(r14, r1, [r11, r13]);
            r11 = r10.useEffect;
            r10 = [];
            r10[0] = r12;
            r9 = make27144(r9);
            r9 = Reflect.apply(r11, r1, [r9, r10]);
            r4 = r4[3];
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.foldGeometryForFrame;
            r4 = Reflect.apply(r4, r1, [r5, r7, r6]);
            return r4;
        }
      }
    }, env);
  }

  // F16580 · useFoldGuide
  function make16580(env) {
    return H.capture(function useFoldGuide() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r6 = r2[0];
      r3 = r2[1];
      r4 = r3[4];
      r1 = void 0;
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.c;
      r0 = 2;
      r4 = Reflect.apply(r4, r1, [r0]);
      r2 = r2[4];
      r5 = Reflect.apply(r2, r1, []);
      r2 = r4[0];
      if (!(!(r2 === r5))) {
        r2 = r4[1];
      } else {
        r3 = r3[3];
        r3 = Reflect.apply(r6, r1, [r3]);
        r3 = r3.foldGuide;
        r3 = Reflect.apply(r3, r1, [r5]);
        r0 = 0;
        r4[r0] = r5;
        r0 = 1;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F27141
  function make27141(env) {
    return H.capture(function fn27141(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value = Reflect.apply(get_resolve, global_Promise, []);
      const get_then = value.then;
      const value2 = make34084(scope);
      Reflect.apply(get_then, value, [value2]);
      return void 0;
    }, env);
  }

  // F27142
  function make27142(env) {
    return H.capture(function fn27142() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r3 = r1[0];
      r2 = r1[1];
      r1 = r2[3];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.canReadFold;
      r1 = Reflect.apply(r1, r0, []);
      if (!(r1)) {
        return r0;
      }
      r1 = env;
      r2 = r2[3];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.subscribeFoldGeometry;
      r1 = make34085(r1);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F27143
  function make27143(env) {
    return H.capture(function fn27143() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env.p;
      r4 = r2[0];
      r3 = r2[1];
      r2 = r3[3];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.canReadFold;
      r2 = Reflect.apply(r2, r0, []);
      if (!(r2)) {
        return r0;
      }
      r5 = env;
      r2 = H.scope(env);
      r1 = true;
      r2[0] = r1;
      r5 = r5[1];
      r5 = r5.current;
      r2[1] = r5;
      r3 = r3[3];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.loadFoldGeometry;
      r5 = Reflect.apply(r3, r0, []);
      r4 = r5.then;
      r3 = make34086(r2);
      r3 = Reflect.apply(r4, r5, [r3]);
      r2 = make34087(r2);
      return r2;
    }, env);
  }

  // F27144
  function make27144(env) {
    return H.capture(function fn27144() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env.p;
      r3 = r2[0];
      r1 = r2[1];
      r1 = r1[3];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.canReadFold;
      r1 = Reflect.apply(r1, r0, []);
      if (!(r1)) {
        return r0;
      }
      r1 = H.scope(env);
      r0 = false;
      r1[0] = r0;
      r2 = r2[3];
      r5 = r2.AppState;
      r4 = r5.addEventListener;
      r3 = "change";
      r2 = make34088(r1);
      r2 = Reflect.apply(r4, r5, [r3, r2]);
      r1[1] = r2;
      r1 = make34089(r1);
      return r1;
    }, env);
  }

  // F34084
  function make34084(env) {
    return H.capture(function fn34084() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r2 = r5[0];
      r4 = r2.seq;
      r1 = env.p;
      r3 = r1[1];
      r3 = r3.current;
      r3 = r3.seq;
      if (!(!(r4 === r3))) {
        r4 = r2.width;
        r3 = r2.height;
        r2 = r1[0];
        r1 = {};
        r6 = r5[1];
        r7 = r1;
        r5 = H.spread(r7, r6);
        H.own(r1, "width", r4);
        H.own(r1, "height", r3);
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34085
  function make34085(env) {
    return H.capture(function fn34085(arg1) {
      const value = env[2];
      const value2 = env[1];
      const get_current = value2.current;
      return value(get_current, arg1);
    }, env);
  }

  // F34086
  function make34086(env) {
    return H.capture(function fn34086(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[0];
      if (r0) {
        r3 = arg1;
        r2 = env.p;
        r2 = r2[2];
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1, r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34087
  function make34087(env) {
    return H.capture(function fn34087() {
      env[0] = false;
      return void 0;
    }, env);
  }

  // F34088
  function make34088(env) {
    return H.capture(function fn34088(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = arg1;
      r2 = "background";
      if (!(r3 === r2)) {
        r2 = "active";
        if (!(!(r3 === r2))) {
          r0 = r1[0];
          if (r0) {
            r3 = env.p;
            r2 = H.scope(r3);
            r0 = false;
            r1[0] = r0;
            r3 = r3[1];
            r3 = r3.current;
            r2[0] = r3;
            r3 = env.p.p;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[3];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.loadFoldGeometry;
            r4 = Reflect.apply(r3, r0, []);
            r3 = r4.then;
            r2 = make37417(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r0;
          }
        }
        r0 = void 0;
        return r0;
      }
      r0 = true;
      r1[0] = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34089
  function make34089(env) {
    return H.capture(function fn34089() {
      const value = env[1];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  // F37417
  function make37417(env) {
    return H.capture(function fn37417(arg1) {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      return value(value2, arg1);
    }, env);
  }

  return make2397(void 0);
};
