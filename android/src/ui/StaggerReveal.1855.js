// Metro 1855 · StaggerReveal
module.exports = function(H) {
  // F1856
  function make1856(env) {
    return H.capture(function module1855(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.StaggerReveal = make12962(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      const value6 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[2] = value6;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      scope[3] = imported5;
      return void 0;
    }, env);
  }

  // F12962 · StaggerReveal
  function make12962(env) {
    return H.capture(function StaggerReveal(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = arg1;
            r15 = r4[0];
            r12 = r4[1];
            r5 = r12[5];
            r1 = void 0;
            r5 = Reflect.apply(r15, r1, [r5]);
            r5 = r5.c;
            r0 = 10;
            r5 = Reflect.apply(r5, r1, [r0]);
            r9 = r3.index;
            r11 = r3.count;
            r10 = r3.enabled;
            r6 = r3.children;
            r3 = r12[6];
            r3 = Reflect.apply(r15, r1, [r3]);
            r3 = r3.useReduceMotionPreference;
            r7 = Reflect.apply(r3, r1, []);
            if (r9 === r1) { block = 331; continue; }
            r3 = r5[2];
            if (!(r3 === r11)) { block = 122; continue; }
            r3 = r5[3];
            if (!(r3 === r10)) { block = 122; continue; }
            r3 = r5[4];
            if (!(r3 === r9)) { block = 122; continue; }
            r3 = r5[5];
            if (!(r3 === r7)) { block = 122; continue; }
            r8 = r5[6];
            block = 240; continue;
          case 122:
            r3 = void 0;
            if (!r10) { block = 202; continue; }
            r2 = false;
            r3 = void 0;
            if (!(r7 === r2)) { block = 202; continue; }
            r13 = r4[2];
            r14 = r13.FadeIn;
            r13 = r14.duration;
            r0 = 120;
            r14 = Reflect.apply(r13, r14, [r0]);
            r13 = r14.delay;
            r12 = r12[7];
            r12 = Reflect.apply(r15, r1, [r12]);
            r15 = r12.drawerStaggerDelayMs;
            r2 = null;
            r12 = r11;
            if (!(r12 == r2)) { block = 191; continue; }
            r12 = 1;
          case 191:
            r12 = Reflect.apply(r15, r1, [r9, r12]);
            r3 = Reflect.apply(r13, r14, [r12]);
          case 202:
            r0 = 2;
            r5[r0] = r11;
            r0 = 3;
            r5[r0] = r10;
            r0 = 4;
            r5[r0] = r9;
            r0 = 5;
            r5[r0] = r7;
            r0 = 6;
            r5[r0] = r3;
            r8 = r3;
          case 240:
            r3 = r5[7];
            if (!(r3 === r6)) { block = 262; continue; }
            r3 = r5[8];
            if (!(r3 === r8)) { block = 262; continue; }
            r3 = r5[9];
            block = 329; continue;
          case 262:
            r7 = r4[3];
            r10 = r7.jsx;
            r7 = r4[2];
            r7 = r7.default;
            r9 = r7.View;
            r7 = {entering: null, children: null};
            r7.entering = r8;
            r7.children = r6;
            r7 = Reflect.apply(r10, r1, [r9, r7]);
            r0 = 7;
            r5[r0] = r6;
            r0 = 8;
            r5[r0] = r8;
            r0 = 9;
            r5[r0] = r7;
            r3 = r7;
          case 329:
            return r3;
          case 331:
            r3 = r5[0];
            if (!(r3 === r6)) { block = 345; continue; }
            r3 = r5[1];
            block = 391; continue;
          case 345:
            r4 = r4[3];
            r8 = r4.jsx;
            r7 = r4.Fragment;
            r4 = {children: null};
            r4.children = r6;
            r4 = Reflect.apply(r8, r1, [r7, r4]);
            r0 = 0;
            r5[r0] = r6;
            r0 = 1;
            r5[r0] = r4;
            r3 = r4;
          case 391:
            return r3;
        }
      }
    }, env);
  }

  return make1856(void 0);
};
