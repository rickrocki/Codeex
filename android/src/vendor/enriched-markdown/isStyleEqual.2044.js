// Metro 2044 · isStyleEqual
module.exports = function(H) {
  // F2045
  function make2045(env) {
    return H.capture(function module2044(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make14435(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isStyleEqual = make14436(scope);
      exports.mergeSubStyle = make14434(scope);
      exports.normalizeColor = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const fn_normalizeColor = make14437(scope);
      scope[3] = fn_normalizeColor;
      exports.normalizeColor = fn_normalizeColor;
      return void 0;
    }, env);
  }

  // F14434 · mergeSubStyle
  function make14434(env) {
    return H.capture(function mergeSubStyle(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r11 = arg1;
            r10 = arg2;
            if (r10) { block = 14; continue; }
            return r11;
          case 14:
            r4 = {};
            r19 = r4;
            r18 = r11;
            r5 = H.spread(r19, r18);
            r19 = r4;
            r18 = r10;
            r5 = H.spread(r19, r18);
            r8 = r4;
            r3 = null;
            r2 = void 0;
            r6 = "color";
            r5 = globalThis;
            r9 = H.keys(r8); r0 = 0; r1 = r9 && r9.length;
            if (r9 === void 0) { block = 322; continue; }
          case 60:
            r7 = r9[r0++];
            if (r7 === void 0) { block = 322; continue; }
            r14 = r7;
            r15 = r11[r14];
            r16 = r10[r14];
            if (!(typeof r15 === "object")) { block = 171; continue; }
            if (r15 === r3) { block = 171; continue; }
            r17 = H.globalValue("Array");
            r13 = r17.isArray;
            r13 = Reflect.apply(r13, r17, [r15]);
            if (r13) { block = 171; continue; }
            if (!(typeof r16 === "object")) { block = 171; continue; }
            if (r16 === r3) { block = 171; continue; }
            r17 = H.globalValue("Array");
            r13 = r17.isArray;
            r13 = Reflect.apply(r13, r17, [r16]);
            if (r13) { block = 171; continue; }
            r13 = {};
            r19 = r13;
            r18 = r15;
            r17 = H.spread(r19, r18);
            r19 = r13;
            r18 = r16;
            r16 = H.spread(r19, r18);
            r4[r14] = r13;
          case 171:
            r13 = r14.toLowerCase;
            r16 = Reflect.apply(r13, r14, []);
            r13 = r16.includes;
            r13 = Reflect.apply(r13, r16, [r6]);
            if (!r13) { block = 60; continue; }
            r17 = r4[r14];
            if (typeof r17 === "string") { block = 228; continue; }
            if (r17 === r2) { block = 219; continue; }
            if (!(r17 === r3)) { block = 60; continue; }
          case 219:
            r4[r14] = r15;
            block = 60; continue;
          case 228:
            r13 = r12[3];
            if (typeof r13 === "function") { block = 250; continue; }
            r19 = "Trying to call a non-function";
            r13 = H.invalid(r19);
          case 250:
            r13 = void 0;
            if (!r17) { block = 306; continue; }
            r16 = r12[2];
            r16 = r16.processColor;
            r16 = Reflect.apply(r16, r2, [r17]);
            if (r16 === r3) { block = 281; continue; }
            r13 = r16;
            if (!(r13 === r2)) { block = 306; continue; }
          case 281:
            r17 = r12[0];
            r16 = r12[1];
            r16 = r16[1];
            r16 = Reflect.apply(r17, r2, [r16]);
            r16 = r16.isDev;
            r13 = void 0;
          case 306:
            if (!(r13 == r3)) { block = 313; continue; }
            r13 = r15;
          case 313:
            r4[r14] = r13;
            block = 60; continue;
          case 322:
            return r4;
        }
      }
    }, env);
  }

  // F14435 · isSubStyleEqual
  function make14435(env) {
    return H.capture(function isSubStyleEqual(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r6 = arg1;
              r5 = arg2;
              r4 = void 0;
              r8 = void 0;
              r7 = void 0;
              r1 = globalThis;
              r2 = H.globalValue("Object");
              r0 = r2.keys;
              r0 = Reflect.apply(r0, r2, [r6]);
              r2 = r0.length;
              r3 = H.globalValue("Object");
              r1 = r3.keys;
              r1 = Reflect.apply(r1, r3, [r5]);
              r1 = r1.length;
              if (!(r2 === r1)) { block = 188; continue; }
              r3 = r0;
              r1 = H.begin(r3);
              r2 = 0;
              r0 = null;
            case 76:
              handler = -1;
              r10 = r3;
              step = H.next(r1); if (step) { r10 = step.value; } else { r1 = r10 = void 0; };
              r11 = r1;
              if (r11 === r4) { block = 184; continue; }
              handler = 177;
              r11 = r6[r10];
              r8 = r11;
              r10 = r5[r10];
              r7 = r10;
              if (r11 === r10) { block = 175; continue; }
              r10 = r8;
              if (!(typeof r10 === "object")) { block = 163; continue; }
              r10 = r8;
              if (r10 === r0) { block = 163; continue; }
              r10 = r7;
              if (!(typeof r10 === "object")) { block = 163; continue; }
              r10 = r7;
              if (r10 === r0) { block = 163; continue; }
              r12 = r9[4];
              r11 = r8;
              r10 = r7;
              r10 = Reflect.apply(r12, r2, [r11, r10]);
              if (r10) { block = 173; continue; }
            case 163:
              handler = -1;
              r10 = r1;
              H.close(r10, false);
              r10 = false;
              return r10;
            case 173:
              handler = 177;
              block = 76; continue;
            case 175:
              handler = 177;
              block = 76; continue;
            case 177:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 184:
              handler = -1;
              r0 = true;
              return r0;
            case 188:
              handler = -1;
              r0 = false;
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

  // F14436 · isStyleEqual
  function make14436(env) {
    return H.capture(function isStyleEqual(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r5 = arg1;
              r4 = arg2;
              r3 = void 0;
              r7 = void 0;
              r6 = void 0;
              r2 = arg3;
              r1 = H.begin(r2);
              r0 = 0;
            case 23:
              handler = -1;
              r9 = r2;
              step = H.next(r1); if (step) { r9 = step.value; } else { r1 = r9 = void 0; };
              r10 = r1;
              if (r10 === r3) { block = 117; continue; }
              handler = 110;
              r10 = r5[r9];
              r7 = r10;
              r9 = r4[r9];
              r6 = r9;
              if (r10 === r9) { block = 108; continue; }
              r9 = r7;
              if (!r9) { block = 67; continue; }
              r9 = r6;
              if (r9) { block = 77; continue; }
            case 67:
              handler = -1;
              r9 = r1;
              H.close(r9, false);
              r9 = false;
              return r9;
            case 77:
              handler = 110;
              r11 = r8[4];
              r10 = r7;
              r9 = r6;
              r9 = Reflect.apply(r11, r0, [r10, r9]);
              if (r9) { block = 106; continue; }
              handler = -1;
              r9 = r1;
              H.close(r9, false);
              r9 = false;
              return r9;
            case 106:
              handler = 110;
              block = 23; continue;
            case 108:
              handler = 110;
              block = 23; continue;
            case 110:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 117:
              handler = -1;
              r0 = true;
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

  // F14437 · normalizeColor
  function make14437(env) {
    return H.capture(function normalizeColor(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = void 0;
      if (!(r4)) {
        return r0;
      }
      r2 = env;
      r3 = r2[2];
      r3 = r3.processColor;
      r3 = Reflect.apply(r3, r0, [r4]);
      r1 = null;
      if (!(r3 === r1)) {
        if (!(r3 === r0)) {
          return r3;
        }
      }
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[1];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.isDev;
      return r0;
    }, env);
  }

  return make2045(void 0);
};
