// Metro 2449 · useDeviceSnapshotView
module.exports = function(H) {
  // F2450
  function make2450(env) {
    return H.capture(function module2449(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDeviceSnapshotView = make16929(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F16929 · useDeviceSnapshotView
  function make16929(env) {
    return H.capture(function useDeviceSnapshotView(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r8 = H.scope(env);
            r11 = arg1;
            r8[0] = r11;
            r12 = arg2;
            r8[1] = r12;
            r6 = r4[0];
            r5 = r4[1];
            r5 = r5[1];
            r2 = void 0;
            r5 = Reflect.apply(r6, r2, [r5]);
            r5 = r5.c;
            r0 = 13;
            r10 = Reflect.apply(r5, r2, [r0]);
            r5 = r10[0];
            if (!(r5 === r12)) { block = 74; continue; }
            r5 = r10[1];
            if (!(r5 === r11)) { block = 74; continue; }
            r6 = r10[2];
            block = 102; continue;
          case 74:
            r5 = make27349(r8);
            r0 = 0;
            r10[r0] = r12;
            r0 = 1;
            r10[r0] = r11;
            r0 = 2;
            r10[r0] = r5;
            r6 = r5;
          case 102:
            r5 = r4[2];
            r4 = r5.useState;
            r6 = Reflect.apply(r4, r2, [r6]);
            r9 = r6;
            r4 = H.begin(r9);
            r6 = r9;
            step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
            r7 = r4;
            r1 = r7 === r2;
            r7 = void 0;
            if (r1) { block = 144; continue; }
            r7 = r6;
          case 144:
            r6 = void 0;
            if (r1) { block = 174; continue; }
            step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
            r13 = r4;
            r3 = r13 === r2;
            r6 = void 0;
            r1 = r3;
            if (r3) { block = 174; continue; }
            r6 = r9;
            r1 = r3;
          case 174:
            r8[2] = r6;
            if (r1) { block = 184; continue; }
            H.close(r4, false);
          case 184:
            r4 = r10[3];
            if (!(r4 === r12)) { block = 246; continue; }
            r4 = r10[4];
            if (!(r4 === r11)) { block = 246; continue; }
            r6 = r10[5];
            r4 = r7.select;
            if (!(r6 === r4)) { block = 246; continue; }
            r6 = r10[6];
            r4 = r7.source;
            if (!(r6 === r4)) { block = 246; continue; }
            r6 = r10[7];
            r4 = r7.value;
            if (!(r6 === r4)) { block = 246; continue; }
            r4 = r10[8];
            block = 348; continue;
          case 246:
            r6 = r7.source;
            if (!(r6 === r11)) { block = 265; continue; }
            r6 = r7.select;
            if (r6 === r12) { block = 282; continue; }
          case 265:
            r6 = r11.getSnapshot;
            r6 = Reflect.apply(r6, r11, []);
            r6 = Reflect.apply(r12, r2, [r6]);
            block = 287; continue;
          case 282:
            r6 = r7.value;
          case 287:
            r0 = 3;
            r10[r0] = r12;
            r0 = 4;
            r10[r0] = r11;
            r9 = r7.select;
            r0 = 5;
            r10[r0] = r9;
            r9 = r7.source;
            r0 = 6;
            r10[r0] = r9;
            r7 = r7.value;
            r0 = 7;
            r10[r0] = r7;
            r0 = 8;
            r10[r0] = r6;
            r4 = r6;
          case 348:
            r6 = r10[9];
            if (!(r6 === r12)) { block = 374; continue; }
            r6 = r10[10];
            if (!(r6 === r11)) { block = 374; continue; }
            r7 = r10[11];
            r6 = r10[12];
            block = 425; continue;
          case 374:
            r8 = make27350(r8);
            r9 = [];
            r9[0] = r11;
            r9[1] = r12;
            r0 = 9;
            r10[r0] = r12;
            r0 = 10;
            r10[r0] = r11;
            r0 = 11;
            r10[r0] = r8;
            r0 = 12;
            r10[r0] = r9;
            r6 = r9;
            r7 = r8;
          case 425:
            r5 = r5.useEffect;
            r5 = Reflect.apply(r5, r2, [r7, r6]);
            return r4;
        }
      }
    }, env);
  }

  // F27349 · t0
  function make27349(env) {
    return H.capture(function t0() {
      const value = {source: null, select: null, value: null};
      const value2 = env[0];
      value.source = value2;
      const value3 = env[1];
      value.select = value3;
      const get_getSnapshot = value2.getSnapshot;
      const value4 = Reflect.apply(get_getSnapshot, value2, []);
      const value5 = value3(value4);
      value.value = value5;
      return value;
    }, env);
  }

  // F27350 · t2
  function make27350(env) {
    return H.capture(function t2() {
      const scope = H.scope(env);
      const value = env[1];
      const value2 = env[0];
      const get_getSnapshot = value2.getSnapshot;
      const value3 = Reflect.apply(get_getSnapshot, value2, []);
      const value4 = value(value3);
      scope[0] = value4;
      const value5 = env[2];
      const value6 = make34239(scope);
      value5(value6);
      const get_subscribe = value2.subscribe;
      const fn_publish = make34238(scope);
      return Reflect.apply(get_subscribe, value2, [fn_publish]);
    }, env);
  }

  // F34238 · publish
  function make34238(env) {
    return H.capture(function publish() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = env.p;
      r1 = H.scope(r2);
      r4 = r2[1];
      r5 = r2[0];
      r2 = r5.getSnapshot;
      r2 = Reflect.apply(r2, r5, []);
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r1[0] = r2;
      r4 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.is;
      r4 = r3[0];
      r4 = Reflect.apply(r5, r6, [r4, r2]);
      if (!(r4)) {
        r3[0] = r2;
        r2 = env.p.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[2];
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.runBackgroundUpdate;
        r1 = make37527(r1);
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F34239
  function make34239(env) {
    return H.capture(function fn34239(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r0 = arg1;
            r1 = r0.source;
            r3 = env.p;
            r4 = r3[0];
            if (!(r1 === r4)) { block = 68; continue; }
            r5 = r0.select;
            r1 = r3[1];
            if (!(r5 === r1)) { block = 68; continue; }
            r1 = globalThis;
            r7 = H.globalValue("Object");
            r6 = r7.is;
            r5 = r0.value;
            r1 = r2[0];
            r1 = Reflect.apply(r6, r7, [r5, r1]);
            if (r1) { block = 101; continue; }
          case 68:
            r1 = {source: null, select: null, value: null};
            r1.source = r4;
            r3 = r3[1];
            r1.select = r3;
            r2 = r2[0];
            r1.value = r2;
            r0 = r1;
          case 101:
            return r0;
        }
      }
    }, env);
  }

  // F37527
  function make37527(env) {
    return H.capture(function fn37527() {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = {source: null, select: null, value: null};
      const value3 = get_p[0];
      value2.source = value3;
      const value4 = get_p[1];
      value2.select = value4;
      const value5 = env[0];
      value2.value = value5;
      return value(value2);
    }, env);
  }

  return make2450(void 0);
};
