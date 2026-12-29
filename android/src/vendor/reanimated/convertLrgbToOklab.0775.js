// Metro 775 · convertLrgbToOklab
module.exports = function(H) {
  // F776
  function make776(env) {
    return H.capture(function module775(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r8 = metroRequire;
      r5 = exports;
      r4 = dependencies;
      r6 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r9, r10, [r5, r7, r6]);
      r2 = void 0;
      r5.default = r2;
      r6 = r4[0];
      r7 = Reflect.apply(r8, r2, [r6]);
      r6 = r7.default;
      r4 = r4[1];
      r4 = Reflect.apply(r8, r2, [r4]);
      r6 = Reflect.apply(r6, r7, [r4]);
      r8 = [];
      r4 = {code: "(function convertLrgbToOklab_Pnpm_oklabTs1({r=0,g=0,b=0,alpha:alpha}){const L=Math.cbrt(0.41222147079999993*r+0.5363325363*g+0.0514459929*b);const M=Math.cbrt(0.2119034981999999*r+0.6806995450999999*g+0.1073969566*b);const S=Math.cbrt(0.08830246189999998*r+0.2817188376*g+0.6299787005000002*b);return{l:0.2104542553*L+0.793617785*M-0.0040720468*S,a:1.9779984951*L-2.428592205*M+0.4505937099*S,b:0.0259040371*L+0.7827717662*M-0.808675766*S,alpha:alpha};})"};
      r8[0] = r4;
      r4 = r8;
      r7 = H.begin(r4);
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r4 = r7;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r8;
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = make20797(r2);
      r0 = 2780270900612.0;
      r7.__workletHash = r0;
      r7.__initData = r4;
      r4 = [];
      r8 = {code: "(function convertRgbToOklab_Pnpm_oklabTs2(rgb){let[lrgb,convertLrgbToOklab]=this.__closure;const lrgbColor=lrgb.convert.fromRgb(rgb);const result=convertLrgbToOklab(lrgbColor);if(rgb.r===rgb.b&&rgb.b===rgb.g){result.a=result.b=0;}return result;})"};
      r4[0] = r8;
      r8 = r6.default;
      r4[1] = r8;
      r4[2] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r7[1] = r2;
      r11 = r4;
      r8 = H.begin(r11);
      r4 = r11;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r4 = r8;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r9;
      }
      r10 = void 0;
      if (!(r1)) {
        r9 = r11;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r7[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r11;
          r1 = r3;
        }
      }
      r7[1] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r8 = make20798(r7);
      r7 = [];
      r7[0] = r10;
      r7[1] = r9;
      r8.__closure = r7;
      r0 = 2421518391540.0;
      r8.__workletHash = r0;
      r8.__initData = r4;
      r9 = [];
      r4 = {code: "(function convertOklabToLrgb_Pnpm_oklabTs3({l=0,a=0,b=0,alpha:alpha}){const L=Math.pow(l*0.99999999845051981432+0.39633779217376785678*a+0.21580375806075880339*b,3);const M=Math.pow(l*1.0000000088817607767-0.1055613423236563494*a-0.063854174771705903402*b,3);const S=Math.pow(l*1.0000000546724109177-0.089484182094965759684*a-1.2914855378640917399*b,3);return{r:+4.076741661347994*L-3.307711590408193*M+0.230969928729428*S,g:-1.2684380040921763*L+2.6097574006633715*M-0.3413193963102197*S,b:-0.004196086541837188*L-0.7034186144594493*M+1.7076147009309444*S,alpha:alpha};})"};
      r9[0] = r4;
      r4 = r9;
      r7 = H.begin(r4);
      step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
      r4 = r7;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r9;
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = make20799(r2);
      r0 = 12470059961197.0;
      r7.__workletHash = r0;
      r7.__initData = r4;
      r4 = [];
      r9 = {code: "(function convertOklabToRgb_Pnpm_oklabTs4(labColor){let[convertOklabToLrgb,lrgb]=this.__closure;const roundChannel=function(channel){return Math.ceil(channel*100_000)/100_000;};const lrgbColor=convertOklabToLrgb(labColor);const rgbColor=lrgb.convert.toRgb(lrgbColor);rgbColor.r=roundChannel(rgbColor.r);rgbColor.g=roundChannel(rgbColor.g);rgbColor.b=roundChannel(rgbColor.b);return rgbColor;})"};
      r4[0] = r9;
      r4[1] = r7;
      r6 = r6.default;
      r4[2] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r6[1] = r2;
      r11 = r4;
      r7 = H.begin(r11);
      r4 = r11;
      step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
      r4 = r7;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r9;
      }
      r10 = void 0;
      if (!(r1)) {
        r9 = r11;
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r6[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r11;
          r1 = r3;
        }
      }
      r6[1] = r9;
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = make20800(r6);
      r6 = [];
      r6[0] = r10;
      r6[1] = r9;
      r7.__closure = r6;
      r0 = 10889156287459.0;
      r7.__workletHash = r0;
      r7.__initData = r4;
      r4 = {convert: null};
      r6 = {fromRgb: null, toRgb: null};
      r6.fromRgb = r8;
      r6.toRgb = r7;
      r4.convert = r6;
      r5.default = r4;
      return r2;
    }, env);
  }

  // F20797 · convertLrgbToOklab
  function make20797(env) {
    return H.capture(function convertLrgbToOklab(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = arg1;
      r11 = r4.r;
      r3 = void 0;
      if (!(!(r11 === r3))) {
        r11 = 0;
      }
      r10 = r4.g;
      if (!(!(r10 === r3))) {
        r10 = 0;
      }
      r9 = r4.b;
      if (!(!(r9 === r3))) {
        r9 = 0;
      }
      r5 = r4.alpha;
      r4 = globalThis;
      r7 = H.globalValue("Math");
      r6 = r7.cbrt;
      r0 = 0.41222147079999993;
      r2 = r0 * r11;
      r0 = 0.5363325363;
      r0 = r0 * r10;
      r1 = 0.0514459929;
      r1 = r1 * r9;
      r0 = r2 + r0;
      r0 = r0 + r1;
      r8 = Reflect.apply(r6, r7, [r0]);
      r7 = H.globalValue("Math");
      r6 = r7.cbrt;
      r0 = 0.2119034981999999;
      r2 = r0 * r11;
      r0 = 0.6806995450999999;
      r0 = r0 * r10;
      r1 = 0.1073969566;
      r1 = r1 * r9;
      r0 = r2 + r0;
      r0 = r0 + r1;
      r7 = Reflect.apply(r6, r7, [r0]);
      r6 = H.globalValue("Math");
      r4 = r6.cbrt;
      r0 = 0.08830246189999998;
      r2 = r0 * r11;
      r0 = 0.2817188376;
      r0 = r0 * r10;
      r1 = 0.6299787005000002;
      r1 = r1 * r9;
      r0 = r2 + r0;
      r0 = r0 + r1;
      r6 = Reflect.apply(r4, r6, [r0]);
      r4 = {l: null, a: null, b: null, alpha: null};
      r0 = 0.2104542553;
      r2 = r0 * r8;
      r0 = 0.793617785;
      r0 = r0 * r7;
      r1 = 0.0040720468;
      r1 = r1 * r6;
      r0 = r2 + r0;
      r0 = r0 - r1;
      r4.l = r0;
      r0 = 1.9779984951;
      r2 = r0 * r8;
      r0 = 2.428592205;
      r0 = r0 * r7;
      r1 = 0.4505937099;
      r1 = r1 * r6;
      r0 = r2 - r0;
      r0 = r0 + r1;
      r4.a = r0;
      r0 = 0.0259040371;
      r2 = r0 * r8;
      r0 = 0.7827717662;
      r0 = r0 * r7;
      r1 = 0.808675766;
      r1 = r1 * r6;
      r0 = r2 + r0;
      r0 = r0 - r1;
      r4.b = r0;
      r4.alpha = r5;
      return r4;
    }, env);
  }

  // F20798 · convertRgbToOklab
  function make20798(env) {
    return H.capture(function convertRgbToOklab(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r2[0];
      r5 = r4.convert;
      r4 = r5.fromRgb;
      r4 = Reflect.apply(r4, r5, [r3]);
      r2 = r2[1];
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r4]);
      r5 = r3.r;
      r4 = r3.b;
      if (!(!(r5 === r4))) {
        r4 = r3.b;
        r3 = r3.g;
        if (!(!(r4 === r3))) {
          r0 = 0;
          r2.b = r0;
          r2.a = r0;
        }
      }
      return r2;
    }, env);
  }

  // F20799 · convertOklabToLrgb
  function make20799(env) {
    return H.capture(function convertOklabToLrgb(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = arg1;
      r12 = r5.l;
      r4 = void 0;
      if (!(!(r12 === r4))) {
        r12 = 0;
      }
      r11 = r5.a;
      if (!(!(r11 === r4))) {
        r11 = 0;
      }
      r10 = r5.b;
      if (!(!(r10 === r4))) {
        r10 = 0;
      }
      r6 = r5.alpha;
      r5 = globalThis;
      r8 = H.globalValue("Math");
      r7 = r8.pow;
      r0 = 0.9999999984505198;
      r3 = r12 * r0;
      r0 = 0.39633779217376786;
      r0 = r0 * r11;
      r1 = 0.2158037580607588;
      r2 = r1 * r10;
      r1 = 3;
      r0 = r3 + r0;
      r0 = r0 + r2;
      r9 = Reflect.apply(r7, r8, [r0, r1]);
      r8 = H.globalValue("Math");
      r7 = r8.pow;
      r0 = 1.0000000088817609;
      r3 = r12 * r0;
      r0 = 0.10556134232365635;
      r0 = r0 * r11;
      r2 = 0.06385417477170591;
      r2 = r2 * r10;
      r0 = r3 - r0;
      r0 = r0 - r2;
      r8 = Reflect.apply(r7, r8, [r0, r1]);
      r7 = H.globalValue("Math");
      r5 = r7.pow;
      r0 = 1.0000000546724108;
      r3 = r12 * r0;
      r0 = 0.08948418209496575;
      r0 = r0 * r11;
      r2 = 1.2914855378640917;
      r2 = r2 * r10;
      r0 = r3 - r0;
      r0 = r0 - r2;
      r7 = Reflect.apply(r5, r7, [r0, r1]);
      r5 = {r: null, g: null, b: null, alpha: null};
      r0 = 4.076741661347994;
      r2 = r0 * r9;
      r0 = 3.307711590408193;
      r0 = r0 * r8;
      r1 = 0.230969928729428;
      r1 = r1 * r7;
      r0 = r2 - r0;
      r0 = r0 + r1;
      r5.r = r0;
      r0 = -1.2684380040921763;
      r2 = r0 * r9;
      r0 = 2.6097574006633715;
      r0 = r0 * r8;
      r1 = 0.3413193963102197;
      r1 = r1 * r7;
      r0 = r2 + r0;
      r0 = r0 - r1;
      r5.g = r0;
      r0 = -0.004196086541837188;
      r2 = r0 * r9;
      r0 = 0.7034186144594493;
      r0 = r0 * r8;
      r1 = 1.7076147009309444;
      r1 = r1 * r7;
      r0 = r2 - r0;
      r0 = r0 + r1;
      r5.b = r0;
      r5.alpha = r6;
      return r5;
    }, env);
  }

  // F20800 · convertOklabToRgb
  function make20800(env) {
    return H.capture(function convertOklabToRgb(arg1) {
      "use strict";
      const value = env[0];
      const value2 = value(arg1);
      const value3 = env[1];
      const get_convert = value3.convert;
      const get_toRgb = get_convert.toRgb;
      const value4 = Reflect.apply(get_toRgb, get_convert, [value2]);
      const get_r = value4.r;
      const global_Math = H.globalValue("Math");
      const get_ceil = global_Math.ceil;
      const value5 = get_r * 100000;
      const value6 = Reflect.apply(get_ceil, global_Math, [value5]);
      const value7 = value6 / 100000;
      value4.r = value7;
      const get_g = value4.g;
      const global_Math2 = H.globalValue("Math");
      const get_ceil2 = global_Math2.ceil;
      const value8 = get_g * 100000;
      const value9 = Reflect.apply(get_ceil2, global_Math2, [value8]);
      const value10 = value9 / 100000;
      value4.g = value10;
      const get_b = value4.b;
      const global_Math3 = H.globalValue("Math");
      const get_ceil3 = global_Math3.ceil;
      const value11 = get_b * 100000;
      const value12 = Reflect.apply(get_ceil3, global_Math3, [value11]);
      const value13 = value12 / 100000;
      value4.b = value13;
      return value4;
    }, env);
  }

  return make776(void 0);
};
