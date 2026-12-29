// Metro 776 · pnpm_lrgbTs1
module.exports = function(H) {
  // F777
  function make777(env) {
    return H.capture(function module776(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r5 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r2 = void 0;
      r5.default = r2;
      r7 = [];
      r4 = {code: "(function pnpm_lrgbTs1(c=0){const abs=Math.abs(c);if(abs>0.0031308){return(Math.sign(c)||1)*(1.055*Math.pow(abs,1/2.4)-0.055);}return c*12.92;})"};
      r7[0] = r4;
      r4 = r7;
      r6 = H.begin(r4);
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      if (!(r1)) {
        H.close(r6, false);
      }
      r6 = make20801(r2);
      r0 = 5265218603714.0;
      r6.__workletHash = r0;
      r6.__initData = r4;
      r4 = [];
      r7 = {code: "(function pnpm_lrgbTs2({r:r,g:g,b:b,alpha:alpha}){let[channelFromLrgb]=this.__closure;return{r:channelFromLrgb(r),g:channelFromLrgb(g),b:channelFromLrgb(b),alpha:alpha};})"};
      r4[0] = r7;
      r4[1] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r9 = r4;
      r7 = H.begin(r9);
      r4 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r4 = r7;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r6[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = make20802(r6);
      r6 = [];
      r6[0] = r8;
      r7.__closure = r6;
      r0 = 7397840547621.0;
      r7.__workletHash = r0;
      r7.__initData = r4;
      r8 = [];
      r4 = {code: "(function pnpm_lrgbTs3(c=0){const abs=Math.abs(c);if(abs<=0.04045){return c/12.92;}return(Math.sign(c)||1)*Math.pow((abs+0.055)/1.055,2.4);})"};
      r8[0] = r4;
      r4 = r8;
      r6 = H.begin(r4);
      step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r8;
      }
      if (!(r1)) {
        H.close(r6, false);
      }
      r6 = make20803(r2);
      r0 = 12729944084267.0;
      r6.__workletHash = r0;
      r6.__initData = r4;
      r4 = [];
      r8 = {code: "(function pnpm_lrgbTs4({r:r,g:g,b:b,alpha:alpha}){let[channelToLrgb]=this.__closure;return{r:channelToLrgb(r),g:channelToLrgb(g),b:channelToLrgb(b),alpha:alpha};})"};
      r4[0] = r8;
      r4[1] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r10 = r4;
      r8 = H.begin(r10);
      r4 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r4 = r8;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r3 = r11 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r10;
          r1 = r3;
        }
      }
      r6[0] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r8 = make20804(r6);
      r6 = [];
      r6[0] = r9;
      r8.__closure = r6;
      r0 = 11818237099427.0;
      r8.__workletHash = r0;
      r8.__initData = r4;
      r4 = {convert: null};
      r6 = {fromRgb: null, toRgb: null};
      r6.fromRgb = r8;
      r6.toRgb = r7;
      r4.convert = r6;
      r5.default = r4;
      return r2;
    }, env);
  }

  // F20801 · pnpm_lrgbTs1
  function make20801(env) {
    return H.capture(function pnpm_lrgbTs1() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arguments[0];
      r2 = void 0;
      if (!(!(r3 === r2))) {
        r3 = 0;
      }
      r4 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.abs;
      r6 = Reflect.apply(r5, r6, [r3]);
      r0 = 0.0031308;
      r7 = r3;
      if (!(r6 > r0)) {
        r0 = 12.92;
        r0 = r7 * r0;
        return r0;
      }
      r5 = H.globalValue("Math");
      r3 = r5.sign;
      r3 = Reflect.apply(r3, r5, [r7]);
      if (!(r3)) {
        r3 = 1;
      }
      r5 = H.globalValue("Math");
      r4 = r5.pow;
      r0 = 0.4166666666666667;
      r4 = Reflect.apply(r4, r5, [r6, r0]);
      r0 = 1.055;
      r1 = r0 * r4;
      r0 = 0.055;
      r0 = r1 - r0;
      r0 = r3 * r0;
      return r0;
    }, env);
  }

  // F20802 · pnpm_lrgbTs2
  function make20802(env) {
    return H.capture(function pnpm_lrgbTs2(arg1) {
      "use strict";
      const get_r = arg1.r;
      const get_g = arg1.g;
      const get_b = arg1.b;
      const get_alpha = arg1.alpha;
      const value = {r: null, g: null, b: null, alpha: null};
      const value2 = env[0];
      const value3 = value2(get_r);
      value.r = value3;
      const value4 = value2(get_g);
      value.g = value4;
      const value5 = value2(get_b);
      value.b = value5;
      value.alpha = get_alpha;
      return value;
    }, env);
  }

  // F20803 · pnpm_lrgbTs3
  function make20803(env) {
    return H.capture(function pnpm_lrgbTs3() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arguments[0];
      r2 = void 0;
      if (!(!(r3 === r2))) {
        r3 = 0;
      }
      r4 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.abs;
      r7 = Reflect.apply(r5, r6, [r3]);
      r0 = 0.04045;
      if (!(r7 <= r0)) {
        r6 = H.globalValue("Math");
        r5 = r6.sign;
        r5 = Reflect.apply(r5, r6, [r3]);
        if (!(r5)) {
          r5 = 1;
        }
        r6 = H.globalValue("Math");
        r4 = r6.pow;
        r0 = 0.055;
        r7 = r7 + r0;
        r1 = 2.4;
        r0 = 1.055;
        r0 = r7 / r0;
        r4 = Reflect.apply(r4, r6, [r0, r1]);
        r4 = r5 * r4;
        return r4;
      }
      r0 = 12.92;
      r0 = r3 / r0;
      return r0;
    }, env);
  }

  // F20804 · pnpm_lrgbTs4
  function make20804(env) {
    return H.capture(function pnpm_lrgbTs4(arg1) {
      "use strict";
      const get_r = arg1.r;
      const get_g = arg1.g;
      const get_b = arg1.b;
      const get_alpha = arg1.alpha;
      const value = {r: null, g: null, b: null, alpha: null};
      const value2 = env[0];
      const value3 = value2(get_r);
      value.r = value3;
      const value4 = value2(get_g);
      value.g = value4;
      const value5 = value2(get_b);
      value.b = value5;
      value.alpha = get_alpha;
      return value;
    }, env);
  }

  return make777(void 0);
};
