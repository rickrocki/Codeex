// Metro 940 · processSVGGradientStops
module.exports = function(H) {
  // F941
  function make941(env) {
    return H.capture(function module940(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.processSVGGradientStops = void 0;
      scope[2] = "No stops in SVG gradient";
      exports.processSVGGradientStops = make7477(scope);
      return void 0;
    }, env);
  }

  // F7477 · processSVGGradientStops
  function make7477(env) {
    return H.capture(function processSVGGradientStops(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = arg1;
              if (!r3) { block = 141; continue; }
              r1 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r3]);
              if (!r1) { block = 141; continue; }
              r2 = r3.length;
              r1 = 0;
              if (r2 === r1) { block = 141; continue; }
              r2 = r3.map;
              r1 = make21037(r0);
              r5 = Reflect.apply(r2, r3, [r1]);
              r2 = r5.sort;
              r4 = void 0;
              r1 = make21038(r4);
              r1 = Reflect.apply(r2, r5, [r1]);
              r1 = [];
              r2 = r5;
              r3 = H.begin(r2);
            case 86:
              handler = -1;
              r5 = r2;
              step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
              r6 = r3;
              if (r6 === r4) { block = 139; continue; }
              handler = 132;
              r7 = r1.push;
              r6 = r5.offset;
              r6 = Reflect.apply(r7, r1, [r6]);
              r6 = r1.push;
              r5 = r5.color;
              r5 = Reflect.apply(r6, r1, [r5]);
              block = 86; continue;
            case 132:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 139:
              handler = -1;
              return r1;
            case 141:
              handler = -1;
              r3 = r0[0];
              r1 = r0[1];
              r2 = r1[0];
              r1 = void 0;
              r1 = Reflect.apply(r3, r1, [r2]);
              r2 = r1.logger;
              r1 = r2.warn;
              r0 = r0[2];
              r0 = Reflect.apply(r1, r2, [r0]);
              r0 = [];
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

  // F21037
  function make21037(env) {
    return H.capture(function fn21037(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = env;
      r5 = arg1;
      r9 = r5.color;
      if (r9) {
        r8 = r6[0];
        r7 = r6[1];
        r7 = r7[1];
        r3 = void 0;
        r7 = Reflect.apply(r8, r3, [r7]);
        r8 = r7.processColorSVG;
        r7 = r5.color;
        r9 = Reflect.apply(r8, r3, [r7]);
      }
      r8 = r6[0];
      r7 = r6[1];
      r6 = r7[0];
      r3 = void 0;
      r6 = Reflect.apply(r8, r3, [r6]);
      r11 = r6.processStyleValue;
      r6 = r7[2];
      r6 = Reflect.apply(r8, r3, [r6]);
      r10 = r6.processPercentage;
      r6 = r5.opacity;
      r4 = null;
      if (!(!(r6 == r4))) {
        r6 = 1;
      }
      r12 = Reflect.apply(r11, r3, [r10, r6]);
      r6 = r9;
      if (!(!(typeof r9 === "number"))) {
        r6 = r9;
        if (!(!(typeof r12 === "number"))) {
          r10 = globalThis;
          r11 = H.globalValue("Math");
          r10 = r11.round;
          r0 = 24;
          r2 = r9 >>> r0;
          r1 = 255;
          r1 = r2 & r1;
          r1 = r1 * r12;
          r10 = Reflect.apply(r10, r11, [r1]);
          r1 = r10 << r0;
          r0 = 16777215;
          r0 = r9 & r0;
          r0 = r1 | r0;
          r6 = r0 >>> 0;
        }
      }
      r9 = r7[0];
      r9 = Reflect.apply(r8, r3, [r9]);
      r9 = r9.processStyleValue;
      r7 = r7[2];
      r7 = Reflect.apply(r8, r3, [r7]);
      r8 = r7.processPercentage;
      r7 = r5.offset;
      if (!(!(r7 == r4))) {
        r7 = 0;
      }
      r5 = {offset: null, color: null};
      r7 = Reflect.apply(r9, r3, [r8, r7]);
      r5.offset = r7;
      r5.color = r6;
      return r5;
    }, env);
  }

  // F21038
  function make21038(env) {
    return H.capture(function fn21038(arg1, arg2) {
      "use strict";
      const global_Number = H.globalValue("Number");
      const get_offset = arg1.offset;
      const value = global_Number(get_offset);
      const global_Number2 = H.globalValue("Number");
      const get_offset2 = arg2.offset;
      const value2 = global_Number2(get_offset2);
      return value - value2;
    }, env);
  }

  return make941(void 0);
};
