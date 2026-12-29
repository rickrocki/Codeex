// Metro 35 · processBackgroundSize
module.exports = function(H) {
  // F36
  function make36(env) {
    return H.capture(function module35(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = make3251(scope);
      scope[1] = make3252(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make3250(scope);
      return void 0;
    }, env);
  }

  // F3250 · processBackgroundSize
  function make3250(env) {
    return H.capture(function processBackgroundSize(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r1 = null;
            if (r7 == r1) { block = 92; continue; }
            if (typeof r7 === "string") { block = 47; continue; }
            r2 = [];
            r3 = globalThis;
            r4 = H.globalValue("Array");
            r3 = r4.isArray;
            r3 = Reflect.apply(r3, r4, [r7]);
            if (!r3) { block = 90; continue; }
            r2 = r7;
            block = 90; continue;
          case 47:
            r3 = env;
            r4 = r3[0];
            r6 = r7.replace;
            r5 = " ";
            r3 = new RegExp("\\n", "g");
            r3 = Reflect.apply(r6, r7, [r3, r5]);
            r0 = 0;
            r2 = Reflect.apply(r4, r0, [r3]);
          case 90:
            return r2;
          case 92:
            r2 = [];
            return r2;
        }
      }
    }, env);
  }

  // F3251 · parseBackgroundSizeCSSString
  function make3251(env) {
    return H.capture(function parseBackgroundSizeCSSString(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r13 = env;
              r3 = arg1;
              r7 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r0 = [];
              r2 = r3.split;
              r1 = ",";
              r3 = Reflect.apply(r2, r3, [r1]);
              r2 = r3.map;
              r1 = make19269(r7);
              r1 = Reflect.apply(r2, r3, [r1]);
              r6 = r1;
              r2 = H.begin(r6);
              r5 = null;
              r4 = 0;
              r3 = 1;
              r1 = 2;
            case 69:
              handler = -1;
              r14 = r6;
              step = H.next(r2); if (step) { r14 = step.value; } else { r2 = r14 = void 0; };
              r15 = r2;
              if (r15 === r7) { block = 366; continue; }
              handler = 359;
              r12 = r14;
              r14 = r14.length;
              if (r14 === r4) { block = 347; continue; }
              r16 = r12;
              r15 = r16.split;
              r14 = new RegExp("\\s+", "");
              r16 = Reflect.apply(r15, r16, [r14]);
              r15 = r16.filter;
              r14 = make19270(r7);
              r14 = Reflect.apply(r15, r16, [r14]);
              r11 = r14;
              r14 = r14.length;
              if (r14 === r1) { block = 243; continue; }
              r14 = r11;
              r14 = r14.length;
              if (!(r14 === r3)) { block = 342; continue; }
              r15 = r13[1];
              r14 = r11;
              r16 = r14[0];
              r14 = r16.toLowerCase;
              r14 = Reflect.apply(r14, r16, []);
              r14 = Reflect.apply(r15, r4, [r14]);
              r8 = r14;
              if (!(r14 == r5)) { block = 214; continue; }
              handler = -1;
              r14 = [];
              r15 = r2;
              H.close(r15, false);
              return r14;
            case 214:
              handler = 359;
              r15 = r0.push;
              r14 = {x: null, y: "auto"};
              r16 = r8;
              r14.x = r16;
              r14 = Reflect.apply(r15, r0, [r14]);
              block = 342; continue;
            case 243:
              handler = 359;
              r16 = r13[1];
              r15 = r11;
              r17 = r15[0];
              r14 = r17.toLowerCase;
              r14 = Reflect.apply(r14, r17, []);
              r14 = Reflect.apply(r16, r4, [r14]);
              r10 = r14;
              r17 = r15[1];
              r15 = r17.toLowerCase;
              r15 = Reflect.apply(r15, r17, []);
              r9 = Reflect.apply(r16, r4, [r15]);
              if (r14 == r5) { block = 300; continue; }
              r14 = r9;
              if (!(r14 == r5)) { block = 312; continue; }
            case 300:
              handler = -1;
              r14 = [];
              r15 = r2;
              H.close(r15, false);
              return r14;
            case 312:
              handler = 359;
              r15 = r0.push;
              r14 = {x: null, y: null};
              r16 = r10;
              r14.x = r16;
              r16 = r9;
              r14.y = r16;
              r14 = Reflect.apply(r15, r0, [r14]);
            case 342:
              handler = 359;
              block = 69; continue;
            case 347:
              handler = -1;
              r1 = [];
              r3 = r2;
              H.close(r3, false);
              return r1;
            case 359:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 366:
              handler = -1;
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

  // F3252 · getValidLengthPercentageSizeOrNull
  function make3252(env) {
    return H.capture(function getValidLengthPercentageSizeOrNull(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = null;
            if (r3 == r2) { block = 127; continue; }
            r5 = r3.endsWith;
            r4 = "px";
            r4 = Reflect.apply(r5, r3, [r4]);
            if (!r4) { block = 72; continue; }
            r5 = globalThis;
            r4 = H.globalValue("parseFloat");
            r1 = void 0;
            r4 = Reflect.apply(r4, r1, [r3]);
            r6 = H.globalValue("Number");
            r5 = r6.isNaN;
            r5 = Reflect.apply(r5, r6, [r4]);
            if (r5) { block = 72; continue; }
            r0 = 0;
            if (!(r4 >= r0)) { block = 72; continue; }
            return r4;
          case 72:
            r5 = r3.endsWith;
            r4 = "%";
            r4 = Reflect.apply(r5, r3, [r4]);
            if (!r4) { block = 113; continue; }
            r4 = globalThis;
            r4 = H.globalValue("parseFloat");
            r1 = void 0;
            r4 = Reflect.apply(r4, r1, [r3]);
            r0 = 0;
            if (r4 >= r0) { block = 125; continue; }
          case 113:
            r4 = "auto";
            if (r3 === r4) { block = 123; continue; }
            return r2;
          case 123:
            return r3;
          case 125:
            return r3;
          case 127:
            return r2;
        }
      }
    }, env);
  }

  // F19269
  function make19269(env) {
    return H.capture(function fn19269(arg1) {
      "use strict";
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F19270
  function make19270(env) {
    return H.capture(function fn19270(arg1) {
      "use strict";
      const get_length = arg1.length;
      return get_length > 0;
    }, env);
  }

  return make36(void 0);
};
