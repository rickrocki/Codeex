// Metro 941 · processColorSVG
module.exports = function(H) {
  // F942
  function make942(env) {
    return H.capture(function module941(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ERROR_MESSAGES = void 0;
      exports.processColorOrPlatformColorSVG = void 0;
      exports.processColorSVG = void 0;
      const value2 = {invalidColor: null};
      value2.invalidColor = make7478(void 0);
      exports.ERROR_MESSAGES = value2;
      scope[2] = value2;
      const fn_processColorSVG = make7479(scope);
      scope[3] = fn_processColorSVG;
      exports.processColorSVG = fn_processColorSVG;
      exports.processColorOrPlatformColorSVG = make7480(scope);
      return void 0;
    }, env);
  }

  // F7478 · invalidColor
  function make7478(env) {
    return H.capture(function invalidColor(arg1) {
      "use strict";
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = Reflect.apply(get_stringify, global_JSON, [arg1]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid color value: ", [value]);
    }, env);
  }

  // F7479 · processColorSVG
  function make7479(env) {
    return H.capture(function processColorSVG(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r4 = arg1;
            r3 = r6[0];
            r2 = r6[1];
            r2 = r2[0];
            r1 = void 0;
            r2 = Reflect.apply(r3, r1, [r2]);
            r2 = r2.processColorNumber;
            r2 = Reflect.apply(r2, r1, [r4]);
            r3 = "none";
            if (r4 === r3) { block = 144; continue; }
            r1 = null;
            if (!(r2 === r1)) { block = 124; continue; }
            r3 = "currentColor";
            if (r4 === r3) { block = 122; continue; }
            r5 = globalThis;
            r7 = H.globalValue("Error");
            r8 = r6[2];
            r6 = r8.invalidColor;
            r8 = Reflect.apply(r6, r8, [r4]);
            r5 = H.globalValue("HermesInternal");
            r6 = r5.concat;
            r5 = "[Reanimated] ";
            r9 = Reflect.apply(r6, r5, [r8]);
            r6 = void 0;
            r10 = r6;
            r5 = Reflect.construct(r7, [r9]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 122:
            return r3;
          case 124:
            r0 = 0;
            if (!(r2 === r0)) { block = 138; continue; }
            r3 = "transparent";
            if (r4 === r3) { block = 140; continue; }
          case 138:
            return r2;
          case 140:
            r1 = false;
            return r1;
          case 144:
            r0 = 0;
            return r0;
        }
      }
    }, env);
  }

  // F7480 · processColorOrPlatformColorSVG
  function make7480(env) {
    return H.capture(function processColorOrPlatformColorSVG(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = arg1;
            if (!(typeof r3 === "object")) { block = 23; continue; }
            r1 = null;
            if (!(r3 === r1)) { block = 187; continue; }
          case 23:
            r4 = r2[3];
            if (typeof r4 === "function") { block = 45; continue; }
            r10 = "Trying to call a non-function";
            r4 = H.invalid(r10);
          case 45:
            r5 = r2[0];
            r4 = r2[1];
            r4 = r4[0];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.processColorNumber;
            r6 = Reflect.apply(r4, r1, [r3]);
            r0 = 0;
            r5 = "none";
            r4 = 0;
            if (r3 === r5) { block = 185; continue; }
            r1 = null;
            if (!(r6 === r1)) { block = 165; continue; }
            r4 = "currentColor";
            if (r3 === r4) { block = 185; continue; }
            r5 = globalThis;
            r8 = H.globalValue("Error");
            r9 = r2[2];
            r7 = r9.invalidColor;
            r9 = Reflect.apply(r7, r9, [r3]);
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r5 = "[Reanimated] ";
            r10 = Reflect.apply(r7, r5, [r9]);
            r7 = void 0;
            r11 = r7;
            r5 = Reflect.construct(r8, [r10]);
            r5 = H.isObject(r5) ? r5 : r7;
            throw r5;
          case 165:
            r4 = r6;
            if (!(r6 === r0)) { block = 185; continue; }
            r5 = "transparent";
            r4 = r6;
            if (!(r3 === r5)) { block = 185; continue; }
            r4 = false;
          case 185:
            return r4;
          case 187:
            r4 = r2[0];
            r2 = r2[1];
            r2 = r2[0];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = r2.processColor;
            r2 = Reflect.apply(r2, r1, [r3]);
            return r2;
        }
      }
    }, env);
  }

  return make942(void 0);
};
