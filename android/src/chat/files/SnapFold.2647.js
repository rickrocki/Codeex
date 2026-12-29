// Metro 2647 · SnapFold
module.exports = function(H) {
  // F2648
  function make2648(env) {
    return H.capture(function module2647(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make17782(scope);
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

  // F17782 · SnapFold
  function make17782(env) {
    return H.capture(function SnapFold(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = arg1;
            r5 = r4[0];
            r3 = r4[1];
            r3 = r3[5];
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.c;
            r0 = 6;
            r5 = Reflect.apply(r3, r1, [r0]);
            r3 = r6.open;
            r9 = r6.fade;
            r7 = r6.style;
            r8 = r6.children;
            if (r3) { block = 67; continue; }
            r2 = null;
            return r2;
          case 67:
            r3 = r5[0];
            if (!(r3 === r9)) { block = 81; continue; }
            r6 = r5[1];
            block = 165; continue;
          case 81:
            r3 = void 0;
            if (!r9) { block = 149; continue; }
            r10 = r4[2];
            r12 = r10.FadeIn;
            r11 = r12.duration;
            r0 = 140;
            r12 = Reflect.apply(r11, r12, [r0]);
            r11 = r12.easing;
            r14 = r10.Easing;
            r13 = r14.out;
            r10 = r10.Easing;
            r10 = r10.quad;
            r10 = Reflect.apply(r13, r14, [r10]);
            r3 = Reflect.apply(r11, r12, [r10]);
          case 149:
            r0 = 0;
            r5[r0] = r9;
            r0 = 1;
            r5[r0] = r3;
            r6 = r3;
          case 165:
            r3 = r5[2];
            if (!(r3 === r8)) { block = 195; continue; }
            r3 = r5[3];
            if (!(r3 === r7)) { block = 195; continue; }
            r3 = r5[4];
            if (!(r3 === r6)) { block = 195; continue; }
            r3 = r5[5];
            block = 277; continue;
          case 195:
            r9 = r4[3];
            r10 = r9.jsx;
            r4 = r4[2];
            r4 = r4.default;
            r9 = r4.View;
            r4 = {entering: null, style: null, children: null};
            r4.entering = r6;
            r4.style = r7;
            r4.children = r8;
            r4 = Reflect.apply(r10, r1, [r9, r4]);
            r0 = 2;
            r5[r0] = r8;
            r0 = 3;
            r5[r0] = r7;
            r0 = 4;
            r5[r0] = r6;
            r0 = 5;
            r5[r0] = r4;
            r3 = r4;
          case 277:
            return r3;
        }
      }
    }, env);
  }

  return make2648(void 0);
};
