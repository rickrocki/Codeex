// Metro 2056 · resolveAdmonitionColors
module.exports = function(H) {
  // F2057
  function make2057(env) {
    return H.capture(function module2056(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ADMONITION_TYPES = void 0;
      exports.resolveAdmonitionColors = make14460(scope);
      const value2 = ["note", "tip", "important", "warning", "caution"];
      exports.ADMONITION_TYPES = value2;
      scope[2] = value2;
      const value3 = {note: "#0969DA", tip: "#1A7F37", important: "#8250DF", warning: "#9A6700", caution: "#CF222E"};
      scope[3] = value3;
      return void 0;
    }, env);
  }

  // F14460 · resolveAdmonitionColors
  function make14460(env) {
    return H.capture(function resolveAdmonitionColors(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r6 = arg1;
              r5 = void 0;
              r8 = void 0;
              r7 = void 0;
              r1 = r9[0];
              r0 = r9[1];
              r0 = r0[0];
              r0 = Reflect.apply(r1, r5, [r0]);
              r1 = r0.normalizeColor;
              r0 = "transparent";
              r4 = Reflect.apply(r1, r5, [r0]);
              r0 = {};
              r1 = r9[2];
              r3 = r1;
              r2 = H.begin(r3);
              r1 = null;
            case 58:
              handler = -1;
              r10 = r3;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r11 = r2;
              if (r11 === r5) { block = 297; continue; }
              handler = 290;
              r8 = r10;
              r10 = r6 == r1;
              r12 = void 0;
              if (r10) { block = 94; continue; }
              r10 = r8;
              r12 = r6[r10];
            case 94:
              handler = 290;
              r7 = r12;
              r11 = r8;
              r13 = r12 == r1;
              r10 = void 0;
              if (r13) { block = 114; continue; }
              r10 = r12.color;
            case 114:
              handler = 290;
              r12 = void 0;
              if (!r10) { block = 155; continue; }
              r13 = r9[0];
              r10 = r9[1];
              r10 = r10[0];
              r10 = Reflect.apply(r13, r5, [r10]);
              r13 = r10.normalizeColor;
              r10 = r7;
              r10 = r10.color;
              r12 = Reflect.apply(r13, r5, [r10]);
            case 155:
              handler = 290;
              if (!(r12 == r1)) { block = 198; continue; }
              r13 = r9[0];
              r10 = r9[1];
              r10 = r10[0];
              r10 = Reflect.apply(r13, r5, [r10]);
              r13 = r10.normalizeColor;
              r14 = r9[3];
              r10 = r8;
              r10 = r14[r10];
              r12 = Reflect.apply(r13, r5, [r10]);
            case 198:
              handler = 290;
              r10 = {color: null, backgroundColor: null};
              r10.color = r12;
              r12 = r7;
              r14 = r12 == r1;
              r13 = void 0;
              if (r14) { block = 225; continue; }
              r13 = r12.backgroundColor;
            case 225:
              handler = 290;
              r12 = r4;
              if (!r13) { block = 277; continue; }
              r14 = r9[0];
              r13 = r9[1];
              r13 = r13[0];
              r13 = Reflect.apply(r14, r5, [r13]);
              r14 = r13.normalizeColor;
              r13 = r7;
              r13 = r13.backgroundColor;
              r13 = Reflect.apply(r14, r5, [r13]);
              if (!(r13 == r1)) { block = 274; continue; }
              r13 = r4;
            case 274:
              handler = 290;
              r12 = r13;
            case 277:
              handler = 290;
              r10.backgroundColor = r12;
              r0[r11] = r10;
              block = 58; continue;
            case 290:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 297:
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

  return make2057(void 0);
};
