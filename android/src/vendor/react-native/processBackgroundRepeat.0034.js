// Metro 34 · processBackgroundRepeat
module.exports = function(H) {
  // F35
  function make35(env) {
    return H.capture(function module34(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = make3247(void 0);
      scope[1] = make3249(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make3248(scope);
      return void 0;
    }, env);
  }

  // F3247 · isBackgroundRepeatKeyword
  function make3247(env) {
    return H.capture(function isBackgroundRepeatKeyword(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = "repeat";
      r0 = r3 === r2;
      if (!(r0)) {
        r2 = "space";
        r0 = r3 === r2;
      }
      if (!(r0)) {
        r2 = "round";
        r0 = r3 === r2;
      }
      if (!(r0)) {
        r2 = "no-repeat";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F3248 · processBackgroundRepeat
  function make3248(env) {
    return H.capture(function processBackgroundRepeat(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r1 = null;
      if (!(r2 == r1)) {
        r3 = globalThis;
        r4 = H.globalValue("Array");
        r3 = r4.isArray;
        r3 = Reflect.apply(r3, r4, [r2]);
        if (!(r3)) {
          r3 = [];
          if (!(!(typeof r2 === "string"))) {
            r4 = env;
            r5 = r4[1];
            r7 = r2.replace;
            r6 = " ";
            r4 = new RegExp("\\n", "g");
            r4 = Reflect.apply(r7, r2, [r4, r6]);
            r0 = 0;
            r3 = Reflect.apply(r5, r0, [r4]);
          }
          return r3;
        }
        return r2;
      }
      r2 = [];
      return r2;
    }, env);
  }

  // F3249 · parseBackgroundRepeatCSSString
  function make3249(env) {
    return H.capture(function parseBackgroundRepeatCSSString(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r22 = env;
              r3 = arg1;
              r13 = void 0;
              r21 = void 0;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r0 = [];
              r2 = r3.split;
              r1 = ",";
              r3 = Reflect.apply(r2, r3, [r1]);
              r2 = r3.map;
              r1 = make19267(r13);
              r1 = Reflect.apply(r2, r3, [r1]);
              r12 = r1;
              r2 = H.begin(r12);
              r11 = "no-repeat";
              r10 = "round";
              r9 = "space";
              r8 = "repeat";
              r7 = "repeat-y";
              r6 = "repeat-x";
              r5 = null;
              r4 = 0;
              r3 = 2;
              r1 = 1;
            case 107:
              handler = -1;
              r23 = r12;
              step = H.next(r2); if (step) { r23 = step.value; } else { r2 = r23 = void 0; };
              r24 = r2;
              if (r24 === r13) { block = 600; continue; }
              handler = 593;
              r21 = r23;
              r23 = r23.length;
              if (r23 === r4) { block = 581; continue; }
              r25 = r21;
              r24 = r25.split;
              r23 = new RegExp("\\s+", "");
              r25 = Reflect.apply(r24, r25, [r23]);
              r24 = r25.filter;
              r23 = make19268(r13);
              r23 = Reflect.apply(r24, r25, [r23]);
              r20 = r23;
              r23 = r23.length;
              if (r23 === r1) { block = 345; continue; }
              r23 = r20;
              r23 = r23.length;
              if (!(r23 === r3)) { block = 564; continue; }
              r24 = r20;
              r23 = r24[0];
              r17 = r23;
              r16 = r24[1];
              if (r23 == r5) { block = 333; continue; }
              r23 = r16;
              if (r23 == r5) { block = 333; continue; }
              r24 = r17;
              r23 = r24.toLowerCase;
              r23 = Reflect.apply(r23, r24, []);
              r15 = r23;
              r25 = r16;
              r24 = r25.toLowerCase;
              r14 = Reflect.apply(r24, r25, []);
              r24 = r22[0];
              r23 = Reflect.apply(r24, r4, [r23]);
              if (!r23) { block = 286; continue; }
              r23 = r14;
              r23 = Reflect.apply(r24, r4, [r23]);
              if (r23) { block = 298; continue; }
            case 286:
              handler = -1;
              r23 = [];
              r24 = r2;
              H.close(r24, false);
              return r23;
            case 298:
              handler = 593;
              r24 = r0.push;
              r23 = {x: null, y: null};
              r25 = r15;
              r23.x = r25;
              r25 = r14;
              r23.y = r25;
              r23 = Reflect.apply(r24, r0, [r23]);
              block = 564; continue;
            case 333:
              handler = -1;
              r23 = [];
              r24 = r2;
              H.close(r24, false);
              return r23;
            case 345:
              handler = 593;
              r23 = r20;
              r23 = r23[0];
              r19 = r23;
              if (r23 == r5) { block = 569; continue; }
              r24 = r19;
              r23 = r24.toLowerCase;
              r23 = Reflect.apply(r23, r24, []);
              r18 = r23;
              if (r23 === r6) { block = 544; continue; }
              r23 = r18;
              if (r23 === r7) { block = 522; continue; }
              r23 = r18;
              if (r23 === r8) { block = 500; continue; }
              r23 = r18;
              if (r23 === r9) { block = 478; continue; }
              r23 = r18;
              if (r23 === r10) { block = 456; continue; }
              r23 = r18;
              if (r23 === r11) { block = 434; continue; }
              handler = -1;
              r23 = [];
              r24 = r2;
              H.close(r24, false);
              return r23;
            case 434:
              handler = 593;
              r24 = r0.push;
              r23 = {x: "no-repeat", y: "no-repeat"};
              r23 = Reflect.apply(r24, r0, [r23]);
              block = 564; continue;
            case 456:
              handler = 593;
              r24 = r0.push;
              r23 = {x: "round", y: "round"};
              r23 = Reflect.apply(r24, r0, [r23]);
              block = 564; continue;
            case 478:
              handler = 593;
              r24 = r0.push;
              r23 = {x: "space", y: "space"};
              r23 = Reflect.apply(r24, r0, [r23]);
              block = 564; continue;
            case 500:
              handler = 593;
              r24 = r0.push;
              r23 = {x: "repeat", y: "repeat"};
              r23 = Reflect.apply(r24, r0, [r23]);
              block = 564; continue;
            case 522:
              handler = 593;
              r24 = r0.push;
              r23 = {x: "no-repeat", y: "repeat"};
              r23 = Reflect.apply(r24, r0, [r23]);
              block = 564; continue;
            case 544:
              handler = 593;
              r24 = r0.push;
              r23 = {x: "repeat", y: "no-repeat"};
              r23 = Reflect.apply(r24, r0, [r23]);
            case 564:
              handler = 593;
              block = 107; continue;
            case 569:
              handler = -1;
              r1 = [];
              r3 = r2;
              H.close(r3, false);
              return r1;
            case 581:
              handler = -1;
              r1 = [];
              r3 = r2;
              H.close(r3, false);
              return r1;
            case 593:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 600:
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

  // F19267
  function make19267(env) {
    return H.capture(function fn19267(arg1) {
      "use strict";
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F19268
  function make19268(env) {
    return H.capture(function fn19268(arg1) {
      "use strict";
      const get_length = arg1.length;
      return get_length > 0;
    }, env);
  }

  return make35(void 0);
};
