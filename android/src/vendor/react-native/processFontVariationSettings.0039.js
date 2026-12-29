// Metro 39 · processFontVariationSettings
module.exports = function(H) {
  // F40
  function make40(env) {
    return H.capture(function module39(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.default = make3261(env);
      return void 0;
    }, env);
  }

  // F3261 · processFontVariationSettings
  function make3261(env) {
    return H.capture(function processFontVariationSettings(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(env);
      r0 = arg1;
      r1[0] = r0;
      if (!(typeof r0 === "string")) {
        r2 = globalThis;
        r3 = H.globalValue("Object");
        r2 = r3.keys;
        r3 = Reflect.apply(r2, r3, [r0]);
        r2 = r3.sort;
        r3 = Reflect.apply(r2, r3, []);
        r2 = r3.map;
        r1 = make19274(r1);
        r3 = Reflect.apply(r2, r3, [r1]);
        r2 = r3.join;
        r1 = ", ";
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      return r0;
    }, env);
  }

  // F19273
  function make19273(env) {
    return H.capture(function fn19273(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r3 = r4.charCodeAt;
      r0 = 0;
      r3 = Reflect.apply(r3, r4, [r0]);
      r0 = 32;
      r1 = r3 < r0;
      if (!(r1)) {
        r0 = 126;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F19274
  function make19274(env) {
    return H.capture(function fn19274(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r2 = env;
            r2 = r2[0];
            r4 = r2[r6];
            r2 = globalThis;
            r5 = H.globalValue("Number");
            r3 = r5.isFinite;
            r3 = Reflect.apply(r3, r5, [r4]);
            if (r3) { block = 93; continue; }
            r7 = H.globalValue("Error");
            r3 = H.globalValue("String");
            r1 = void 0;
            r8 = Reflect.apply(r3, r1, [r4]);
            r3 = H.globalValue("HermesInternal");
            r5 = r3.concat;
            r3 = "Font variation axis values must be finite numbers: ";
            r11 = Reflect.apply(r5, r3, [r8]);
            r5 = void 0;
            r12 = r5;
            r3 = Reflect.construct(r7, [r11]);
            r3 = H.isObject(r3) ? r3 : r5;
            throw r3;
          case 93:
            r3 = r6.length;
            r0 = 4;
            if (!(r3 === r0)) { block = 315; continue; }
            r3 = r6.split;
            r8 = "";
            r7 = Reflect.apply(r3, r6, [r8]);
            r5 = r7.some;
            r1 = void 0;
            r3 = make19273(r1);
            r3 = Reflect.apply(r5, r7, [r3]);
            if (r3) { block = 315; continue; }
            r3 = r6.includes;
            r5 = "'";
            r3 = Reflect.apply(r3, r6, [r5]);
            if (r3) { block = 183; continue; }
            r3 = H.globalValue("HermesInternal");
            r3 = r3.concat;
            r7 = Reflect.apply(r3, r5, [r6, r5]);
            block = 219; continue;
          case 183:
            r3 = r6.includes;
            r5 = "\"";
            r3 = Reflect.apply(r3, r6, [r5]);
            if (r3) { block = 254; continue; }
            r3 = H.globalValue("HermesInternal");
            r3 = r3.concat;
            r7 = Reflect.apply(r3, r5, [r6, r5]);
          case 219:
            r3 = H.globalValue("String");
            r5 = Reflect.apply(r3, r1, [r4]);
            r3 = H.globalValue("HermesInternal");
            r4 = r3.concat;
            r3 = " ";
            r3 = Reflect.apply(r4, r8, [r7, r3, r5]);
            return r3;
          case 254:
            r5 = H.globalValue("Error");
            r4 = H.globalValue("JSON");
            r3 = r4.stringify;
            r7 = Reflect.apply(r3, r4, [r6]);
            r3 = H.globalValue("HermesInternal");
            r4 = r3.concat;
            r3 = "Font variation axis tags containing both quote characters must use the string form: ";
            r11 = Reflect.apply(r4, r3, [r7]);
            r4 = void 0;
            r12 = r4;
            r3 = Reflect.construct(r5, [r11]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
          case 315:
            r4 = H.globalValue("Error");
            r5 = H.globalValue("JSON");
            r3 = r5.stringify;
            r5 = Reflect.apply(r3, r5, [r6]);
            r2 = H.globalValue("HermesInternal");
            r3 = r2.concat;
            r2 = "Font variation axis tags must be exactly four printable ASCII characters: ";
            r11 = Reflect.apply(r3, r2, [r5]);
            r3 = void 0;
            r12 = r3;
            r2 = Reflect.construct(r4, [r11]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
        }
      }
    }, env);
  }

  return make40(void 0);
};
