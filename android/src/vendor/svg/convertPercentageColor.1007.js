// Metro 1007 · convertPercentageColor
module.exports = function(H) {
  // F1008
  function make1008(env) {
    return H.capture(function module1007(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.RGB_RGBA_PATTERN = void 0;
      exports.convertPercentageColor = void 0;
      const value2 = new RegExp("^rgba?\\(\\s*(100%|\\d{1,2}(\\.\\d+)?%)\\s*,\\s*(100%|\\d{1,2}(\\.\\d+)?%)\\s*,\\s*(100%|\\d{1,2}(\\.\\d+)?%)\\s*(?:,\\s*(1|0(\\.\\d+)?|100%|\\d{1,2}(\\.\\d+)?%)\\s*)?\\)$", "");
      exports.RGB_RGBA_PATTERN = value2;
      scope[0] = value2;
      scope[1] = make7877(void 0);
      scope[2] = make7878(void 0);
      exports.convertPercentageColor = make7879(scope);
      return void 0;
    }, env);
  }

  // F7877 · percentTo255
  function make7877(env) {
    return H.capture(function percentTo255(arg1) {
    }, env);
  }

  // F7878 · parseAlpha
  function make7878(env) {
    return H.capture(function parseAlpha(arg1) {
    }, env);
  }

  // F7879 · convertPercentageColor
  function make7879(env) {
    return H.capture(function convertPercentageColor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r3 = arg1;
      if (!(!(typeof r3 === "string"))) {
        r8 = env;
        r5 = r3.replace;
        r14 = "";
        r4 = new RegExp("\\s", "g");
        r5 = Reflect.apply(r5, r3, [r4, r14]);
        r7 = r8[0];
        r4 = r7.test;
        r6 = Reflect.apply(r4, r7, [r5]);
        r4 = r3;
        if (r6) {
          r6 = r7.exec;
          r6 = Reflect.apply(r6, r7, [r5]);
          if (r6) {
            r13 = r6[1];
            r16 = r6[3];
            r15 = r6[5];
            r10 = r6[7];
            r6 = r8[1];
            if (!(typeof r6 === "function")) {
              r21 = "Trying to call a non-function";
              r7 = H.invalid(r21);
            }
            r7 = globalThis;
            r11 = H.globalValue("Math");
            r9 = r11.round;
            r12 = H.globalValue("parseFloat");
            r2 = void 0;
            r12 = Reflect.apply(r12, r2, [r13]);
            r0 = 2.55;
            r1 = r12 * r0;
            r13 = Reflect.apply(r9, r11, [r1]);
            if (!(typeof r6 === "function")) {
              r21 = "Trying to call a non-function";
              r9 = H.invalid(r21);
            }
            r11 = H.globalValue("Math");
            r9 = r11.round;
            r12 = H.globalValue("parseFloat");
            r12 = Reflect.apply(r12, r2, [r16]);
            r1 = r12 * r0;
            r11 = Reflect.apply(r9, r11, [r1]);
            if (!(typeof r6 === "function")) {
              r21 = "Trying to call a non-function";
              r6 = H.invalid(r21);
            }
            r9 = H.globalValue("Math");
            r6 = r9.round;
            r12 = H.globalValue("parseFloat");
            r12 = Reflect.apply(r12, r2, [r15]);
            r0 = r12 * r0;
            r17 = Reflect.apply(r6, r9, [r0]);
            r6 = H.globalValue("HermesInternal");
            r6 = r6.concat;
            r12 = ", ";
            r22 = r14;
            r21 = r13;
            r20 = r12;
            r19 = r11;
            r18 = r12;
            r11 = Reflect.apply(r6, r22, [r21, r20, r19, r18, r17]);
            if (!(r10)) {
              r6 = H.globalValue("HermesInternal");
              r13 = r6.concat;
              r9 = ")";
              r6 = "rgb(";
              r6 = Reflect.apply(r13, r6, [r11, r9]);
            } else {
              r8 = r8[2];
              if (!(typeof r8 === "function")) {
                r21 = "Trying to call a non-function";
                r8 = H.invalid(r21);
              }
              r9 = r10.endsWith;
              r8 = "%";
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = H.globalValue("parseFloat");
              r8 = Reflect.apply(r8, r2, [r10]);
              if (!(r9)) {
                r10 = r8;
              } else {
                r0 = 100;
                r10 = r8 / r0;
              }
              r7 = H.globalValue("HermesInternal");
              r9 = r7.concat;
              r18 = ")";
              r22 = "rgba(";
              r21 = r11;
              r20 = r12;
              r19 = r10;
              r6 = Reflect.apply(r9, r22, [r21, r20, r19, r18]);
            }
            r5 = r6;
          }
          r4 = r5;
        }
        return r4;
      }
      return r3;
    }, env);
  }

  return make1008(void 0);
};
