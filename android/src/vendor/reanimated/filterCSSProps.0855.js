// Metro 855 · filterCSSProps
module.exports = function(H) {
  // F856
  function make856(env) {
    return H.capture(function module855(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.filterCSSProps = make7292(scope);
      return void 0;
    }, env);
  }

  // F7292 · filterCSSProps
  function make7292(env) {
    return H.capture(function filterCSSProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = arg1;
            r4 = {};
            r8 = r5;
            r2 = void 0;
            r9 = H.keys(r8); r0 = 0; r1 = r9 && r9.length;
            if (r9 === void 0) { block = 74; continue; }
          case 21:
            r7 = r9[r0++];
            if (r7 === void 0) { block = 74; continue; }
            r11 = r7;
            r12 = r6[0];
            r10 = r6[1];
            r10 = r10[0];
            r10 = Reflect.apply(r12, r2, [r10]);
            r10 = r10.isCSSCallbackProp;
            r10 = Reflect.apply(r10, r2, [r11]);
            if (r10) { block = 21; continue; }
            r10 = r5[r11];
            r4[r11] = r10;
            block = 21; continue;
          case 74:
            r7 = "style";
            r3 = r7 in r5;
            if (!r3) { block = 268; continue; }
            r8 = r5.style;
            r5 = globalThis;
            r7 = H.globalValue("Array");
            r5 = r7.isArray;
            r5 = Reflect.apply(r5, r7, [r8]);
            if (r5) { block = 247; continue; }
            r5 = r8;
            if (!r8) { block = 262; continue; }
            r5 = r8;
            if (!(typeof r5 === "object")) { block = 262; continue; }
            r11 = {};
            r9 = r8;
            r5 = r11;
            r10 = H.keys(r9); r0 = 0; r1 = r10 && r10.length;
            if (r10 === void 0) { block = 262; continue; }
          case 153:
            r5 = r11;
            r7 = r10[r0++];
            if (r7 === void 0) { block = 262; continue; }
            r13 = r7;
            r15 = r6[0];
            r14 = r6[1];
            r12 = r14[0];
            r12 = Reflect.apply(r15, r2, [r12]);
            r12 = r12.isCSSConfigProp;
            r12 = Reflect.apply(r12, r2, [r13]);
            if (r12) { block = 153; continue; }
            r12 = r8[r13];
            r14 = r14[0];
            r14 = Reflect.apply(r15, r2, [r14]);
            r14 = r14.isPseudoSelectorValue;
            r14 = Reflect.apply(r14, r2, [r12]);
            if (r14) { block = 232; continue; }
            r11[r13] = r12;
            block = 153; continue;
          case 232:
            r12 = r12.default;
            if (r12 === r2) { block = 153; continue; }
            r11[r13] = r12;
            block = 153; continue;
          case 247:
            r7 = r8.map;
            r6 = make20885(r6);
            r5 = Reflect.apply(r7, r8, [r6]);
          case 262:
            r4.style = r5;
          case 268:
            return r4;
        }
      }
    }, env);
  }

  // F20885
  function make20885(env) {
    return H.capture(function fn20885(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = arg1;
            r3 = globalThis;
            r5 = H.globalValue("Array");
            r3 = r5.isArray;
            r3 = Reflect.apply(r3, r5, [r6]);
            if (r3) { block = 162; continue; }
            r3 = r6;
            if (!r6) { block = 177; continue; }
            r3 = r6;
            if (!(typeof r3 === "object")) { block = 177; continue; }
            r9 = {};
            r7 = r6;
            r2 = void 0;
            r3 = r9;
            r8 = H.keys(r7); r0 = 0; r1 = r8 && r8.length;
            if (r8 === void 0) { block = 177; continue; }
          case 68:
            r3 = r9;
            r5 = r8[r0++];
            if (r5 === void 0) { block = 177; continue; }
            r11 = r5;
            r13 = r4[0];
            r12 = r4[1];
            r10 = r12[0];
            r10 = Reflect.apply(r13, r2, [r10]);
            r10 = r10.isCSSConfigProp;
            r10 = Reflect.apply(r10, r2, [r11]);
            if (r10) { block = 68; continue; }
            r10 = r6[r11];
            r12 = r12[0];
            r12 = Reflect.apply(r13, r2, [r12]);
            r12 = r12.isPseudoSelectorValue;
            r12 = Reflect.apply(r12, r2, [r10]);
            if (r12) { block = 147; continue; }
            r9[r11] = r10;
            block = 68; continue;
          case 147:
            r10 = r10.default;
            if (r10 === r2) { block = 68; continue; }
            r9[r11] = r10;
            block = 68; continue;
          case 162:
            r5 = r6.map;
            r4 = make20885(r4);
            r3 = Reflect.apply(r5, r6, [r4]);
          case 177:
            return r3;
        }
      }
    }, env);
  }

  return make856(void 0);
};
