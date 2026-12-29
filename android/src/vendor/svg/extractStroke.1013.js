// Metro 1013 · extractStroke
module.exports = function(H) {
  // F1014
  function make1014(env) {
    return H.capture(function module1013(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make7886(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[2] = value10;
      const value11 = {butt: 0, square: 2, round: 1};
      scope[3] = value11;
      const value12 = {miter: 0, bevel: 2, round: 1};
      scope[4] = value12;
      const value13 = {none: 0, default: 0, nonScalingStroke: 1, "non-scaling-stroke": 1, inherit: 2, uri: 3};
      scope[5] = value13;
      return void 0;
    }, env);
  }

  // F7886 · extractStroke
  function make7886(env) {
    return H.capture(function extractStroke(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r6 = env;
      r5 = arg1;
      r7 = arg2;
      r10 = arg3;
      r16 = r7.stroke;
      r14 = r7.strokeOpacity;
      r12 = r7.strokeLinecap;
      r11 = r7.strokeLinejoin;
      r8 = r7.strokeDasharray;
      r13 = r7.strokeWidth;
      r4 = r7.strokeDashoffset;
      r9 = r7.strokeMiterlimit;
      r7 = r7.vectorEffect;
      r3 = null;
      if (!(r16 == r3)) {
        r17 = r10.push;
        r15 = "stroke";
        r15 = Reflect.apply(r17, r10, [r15]);
        r15 = r6[0];
        r15 = r15.default;
        r2 = void 0;
        r15 = Reflect.apply(r15, r2, [r16]);
        r5.stroke = r15;
      }
      if (!(r13 == r3)) {
        r16 = r10.push;
        r15 = "strokeWidth";
        r15 = Reflect.apply(r16, r10, [r15]);
        r5.strokeWidth = r13;
      }
      if (!(r14 == r3)) {
        r15 = r10.push;
        r13 = "strokeOpacity";
        r13 = Reflect.apply(r15, r10, [r13]);
        r13 = r6[1];
        r13 = r13.default;
        r2 = void 0;
        r13 = Reflect.apply(r13, r2, [r14]);
        r5.strokeOpacity = r13;
      }
      if (!(r8 == r3)) {
        r14 = r10.push;
        r13 = "strokeDasharray";
        r13 = Reflect.apply(r14, r10, [r13]);
        r15 = null;
        if (r8) {
          r13 = "none";
          r15 = null;
          if (!(r8 === r13)) {
            r13 = r6[2];
            r13 = r13.default;
            r2 = void 0;
            r15 = Reflect.apply(r13, r2, [r8]);
          }
        }
        r13 = r15;
        if (r15) {
          r14 = r15.length;
          r0 = 2;
          r1 = r14 % r0;
          r0 = 1;
          r13 = r15;
          if (!(!(r1 === r0))) {
            r14 = r15.concat;
            r13 = Reflect.apply(r14, r15, [r15]);
          }
        }
        r5.strokeDasharray = r13;
      }
      if (!(r4 == r3)) {
        r14 = r10.push;
        r13 = "strokeDashoffset";
        r13 = Reflect.apply(r14, r10, [r13]);
        r2 = null;
        if (r8) {
          r2 = null;
          if (r4) {
            r0 = +r4;
            if (!(r0)) {
              r0 = 0;
            }
            r2 = r0;
          }
        }
        r5.strokeDashoffset = r2;
      }
      if (!(r12 == r3)) {
        r8 = r10.push;
        r4 = "strokeLinecap";
        r4 = Reflect.apply(r8, r10, [r4]);
        r4 = r12;
        if (r4) {
          r8 = r6[3];
          r4 = r8[r12];
        }
        if (!(r4)) {
          r4 = 0;
        }
        r5.strokeLinecap = r4;
      }
      if (!(r11 == r3)) {
        r8 = r10.push;
        r4 = "strokeLinejoin";
        r4 = Reflect.apply(r8, r10, [r4]);
        r4 = r11;
        if (r4) {
          r8 = r6[4];
          r4 = r8[r11];
        }
        if (!(r4)) {
          r4 = 0;
        }
        r5.strokeLinejoin = r4;
      }
      if (!(r9 == r3)) {
        r8 = r10.push;
        r4 = "strokeMiterlimit";
        r4 = Reflect.apply(r8, r10, [r4]);
        r4 = r9;
        if (r9) {
          r4 = r9;
          if (!(typeof r4 === "number")) {
            r8 = globalThis;
            r8 = H.globalValue("parseFloat");
            r2 = void 0;
            r4 = Reflect.apply(r8, r2, [r9]);
          }
        }
        if (!(r4)) {
          r4 = 4;
        }
        r5.strokeMiterlimit = r4;
      }
      if (!(r7 == r3)) {
        r4 = r7;
        if (r4) {
          r6 = r6[5];
          r4 = r6[r7];
        }
        if (!(r4)) {
          r4 = 0;
        }
        r5.vectorEffect = r4;
      }
      r3 = void 0;
      return r3;
    }, env);
  }

  return make1014(void 0);
};
