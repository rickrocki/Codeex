// Metro 2764 · useDrawerFloatDismiss
module.exports = function(H) {
  // F2765
  function make2765(env) {
    return H.capture(function module2764(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDrawerFloatDismiss = make18251(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18251 · useDrawerFloatDismiss
  function make18251(env) {
    return H.capture(function useDrawerFloatDismiss(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = H.scope(null);
            r10 = arg1;
            r6[0] = r10;
            r4 = arg2;
            r13 = arg3;
            r6[1] = r13;
            r14 = arg4;
            r6[2] = r14;
            r9 = arg5;
            r6[3] = r9;
            r15 = arg6;
            r6[4] = r15;
            r7 = r3[0];
            r5 = r3[1];
            r5 = r5[1];
            r1 = void 0;
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.c;
            r0 = 9;
            r8 = Reflect.apply(r5, r1, [r0]);
            r11 = r4.closeViewOptions;
            r6[5] = r11;
            r12 = r4.closeSearch;
            r6[6] = r12;
            r3 = r3[2];
            r4 = r3.useRef;
            r2 = null;
            r4 = Reflect.apply(r4, r1, [r2]);
            r6[7] = r4;
            r4 = r8[0];
            if (!(r4 === r15)) { block = 185; continue; }
            r4 = r8[1];
            if (!(r4 === r14)) { block = 185; continue; }
            r4 = r8[2];
            if (!(r4 === r13)) { block = 185; continue; }
            r4 = r8[3];
            if (!(r4 === r12)) { block = 185; continue; }
            r4 = r8[4];
            if (!(r4 === r11)) { block = 185; continue; }
            r4 = r8[5];
            if (!(r4 === r10)) { block = 185; continue; }
            r4 = r8[6];
            if (!(r4 === r9)) { block = 185; continue; }
            r5 = r8[7];
            r4 = r8[8];
            block = 290; continue;
          case 185:
            r6 = make28926(r6);
            r7 = [];
            r7[0] = r10;
            r7[1] = r9;
            r7[2] = r15;
            r7[3] = r11;
            r7[4] = r12;
            r7[5] = r13;
            r7[6] = r14;
            r0 = 0;
            r8[r0] = r15;
            r0 = 1;
            r8[r0] = r14;
            r0 = 2;
            r8[r0] = r13;
            r0 = 3;
            r8[r0] = r12;
            r0 = 4;
            r8[r0] = r11;
            r0 = 5;
            r8[r0] = r10;
            r0 = 6;
            r8[r0] = r9;
            r0 = 7;
            r8[r0] = r6;
            r0 = 8;
            r8[r0] = r7;
            r4 = r7;
            r5 = r6;
          case 290:
            r3 = r3.useEffect;
            r3 = Reflect.apply(r3, r1, [r5, r4]);
            return r1;
        }
      }
    }, env);
  }

  // F28926 · t0
  function make28926(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r7 = r1[7];
      r3 = r7.current;
      r2 = {live: null, sessionKey: null, archivedView: null};
      r5 = r1[0];
      r2.live = r5;
      r6 = r1[3];
      r2.sessionKey = r6;
      r4 = r1[4];
      r2.archivedView = r4;
      r7.current = r2;
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r2 = r3.live;
      if (r2) {
        r2 = !r5;
      }
      r5 = r3.sessionKey;
      r3 = r3.archivedView;
      if (!(r2)) {
        if (!(!(r5 === r6))) {
          if (!(!(r3 === r4))) {
            r0 = void 0;
            return r0;
          }
        }
      }
      if (r2) {
        r2 = r1[6];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, []);
      }
      r2 = r1[5];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      r2 = r1[1];
      r2 = Reflect.apply(r2, r0, []);
      r1 = r1[2];
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  return make2765(void 0);
};
