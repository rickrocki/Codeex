// Metro 312 · fromBouncinessAndSpeed
module.exports = function(H) {
  // F313
  function make313(env) {
    return H.capture(function module312(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.fromBouncinessAndSpeed = make5001(void 0);
      exports.fromOrigamiTensionAndFriction = make5000(void 0);
      return void 0;
    }, env);
  }

  // F5000 · fromOrigamiTensionAndFriction
  function make5000(env) {
    return H.capture(function fromOrigamiTensionAndFriction(arg1, arg2) {
      "use strict";
      const value = {stiffness: null, damping: null};
      const value2 = arg1 - 30;
      const get_62 = 3.62;
      const value3 = value2 * get_62;
      const value4 = value3 + 194;
      value.stiffness = value4;
      const value5 = arg2 - 8;
      const value6 = value5 * 3;
      const value7 = value6 + 25;
      value.damping = value7;
      return value;
    }, env);
  }

  // F5001 · fromBouncinessAndSpeed
  function make5001(env) {
    return H.capture(function fromBouncinessAndSpeed(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = 1.7;
            r9 = arg1;
            r0 = r9 / r5;
            r9 = arg2;
            r3 = r9 / r5;
            r2 = 0.5;
            r1 = 199.5;
            r4 = 20;
            r5 = 0;
            r3 = r3 - r5;
            r3 = r3 / r4;
            r3 = r3 * r1;
            r3 = r2 + r3;
            r2 = 18;
            if (r3 <= r2) { block = 299; continue; }
            if (!(r2 < r3)) { block = 86; continue; }
            r2 = 44;
            if (r3 <= r2) { block = 199; continue; }
          case 86:
            r9 = globalThis;
            r11 = H.globalValue("Math");
            r10 = r11.pow;
            r2 = 3;
            r10 = Reflect.apply(r10, r11, [r3, r2]);
            r2 = 4.5e-07;
            r6 = r2 * r10;
            r10 = H.globalValue("Math");
            r9 = r10.pow;
            r2 = 2;
            r9 = Reflect.apply(r9, r10, [r3, r2]);
            r2 = 0.000332;
            r2 = r2 * r9;
            r1 = 5.84;
            r7 = 0.1078;
            r7 = r7 * r3;
            r2 = r6 - r2;
            r2 = r2 + r7;
            r2 = r2 + r1;
            block = 407; continue;
          case 199:
            r9 = globalThis;
            r11 = H.globalValue("Math");
            r10 = r11.pow;
            r1 = 3;
            r10 = Reflect.apply(r10, r11, [r3, r1]);
            r1 = 4.4e-05;
            r8 = r1 * r10;
            r10 = H.globalValue("Math");
            r9 = r10.pow;
            r7 = 2;
            r9 = Reflect.apply(r9, r10, [r3, r7]);
            r1 = 0.006;
            r1 = r1 * r9;
            r6 = 0.36;
            r6 = r6 * r3;
            r1 = r8 - r1;
            r1 = r1 + r6;
            r2 = r1 + r7;
            block = 407; continue;
          case 299:
            r9 = globalThis;
            r11 = H.globalValue("Math");
            r10 = r11.pow;
            r1 = 3;
            r10 = Reflect.apply(r10, r11, [r3, r1]);
            r1 = 0.0007;
            r8 = r1 * r10;
            r10 = H.globalValue("Math");
            r9 = r10.pow;
            r1 = 2;
            r9 = Reflect.apply(r9, r10, [r3, r1]);
            r1 = 0.031;
            r1 = r1 * r9;
            r7 = 1.28;
            r6 = 0.64;
            r6 = r6 * r3;
            r1 = r8 - r1;
            r1 = r1 + r6;
            r2 = r1 + r7;
          case 407:
            r0 = r0 - r5;
            r4 = r0 / r4;
            r0 = 0.8;
            r0 = r4 * r0;
            r4 = r5 + r0;
            r5 = r4 * r4;
            r0 = 2;
            r0 = r0 * r4;
            r1 = r0 - r5;
            r9 = {stiffness: null, damping: null};
            r5 = 194;
            r4 = 3.62;
            r0 = 30;
            r0 = r3 - r0;
            r0 = r0 * r4;
            r0 = r0 + r5;
            r9.stiffness = r0;
            r5 = 25;
            r4 = 3;
            r3 = 8;
            r0 = 1;
            r0 = r0 - r1;
            r2 = r0 * r2;
            r0 = 0.01;
            r0 = r1 * r0;
            r0 = r0 + r2;
            r0 = r0 - r3;
            r0 = r0 * r4;
            r0 = r0 + r5;
            r9.damping = r0;
            return r9;
        }
      }
    }, env);
  }

  return make313(void 0);
};
