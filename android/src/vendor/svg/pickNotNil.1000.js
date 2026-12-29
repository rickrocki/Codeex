// Metro 1000 · pickNotNil
module.exports = function(H) {
  // F1001
  function make1001(env) {
    return H.capture(function module1000(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = make7814(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getRandomNumber = void 0;
      exports.idPattern = void 0;
      exports.pickNotNil = make7813(void 0);
      exports.warnUnimplementedFilter = void 0;
      const value2 = new RegExp("#([^)]+)'?\\)?$", "");
      exports.idPattern = value2;
      exports.getRandomNumber = make7815(void 0);
      const global_Set = H.globalValue("Set");
      Reflect.construct(global_Set, []);
      exports.warnUnimplementedFilter = make7816(scope);
      return void 0;
    }, env);
  }

  // F7813 · pickNotNil
  function make7813(env) {
    return H.capture(function pickNotNil(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r4 = {};
            r7 = r9;
            r2 = null;
            r3 = void 0;
            r5 = globalThis;
            r8 = H.keys(r7); r0 = 0; r1 = r8 && r8.length;
            if (r8 === void 0) { block = 94; continue; }
          case 22:
            r6 = r8[r0++];
            if (r6 === void 0) { block = 94; continue; }
            r11 = r6;
            r10 = H.globalValue("Object");
            r10 = r10.prototype;
            r12 = r10.hasOwnProperty;
            r10 = r12.call;
            if (r10 === Function.prototype.call) { block = 68; continue; }
            r10 = Reflect.apply(r10, r12, [r9, r11]);
            block = 73; continue;
          case 68:
            r10 = Reflect.apply(r12, r9, [r11]);
          case 73:
            if (!r10) { block = 22; continue; }
            r10 = r9[r11];
            if (r10 === r3) { block = 22; continue; }
            if (r10 === r2) { block = 22; continue; }
            r4[r11] = r10;
            block = 22; continue;
          case 94:
            return r4;
        }
      }
    }, env);
  }

  // F7814 · warnOnce
  function make7814(env) {
    return H.capture(function warnOnce(arg1) {
      H.rest(arguments, 1);
      return void 0;
    }, env);
  }

  // F7815 · getRandomNumber
  function make7815(env) {
    return H.capture(function getRandomNumber() {
      const global_Math = H.globalValue("Math");
      const get_floor = global_Math.floor;
      const global_Math2 = H.globalValue("Math");
      const get_random = global_Math2.random;
      const value = Reflect.apply(get_random, global_Math2, []);
      const global_Math3 = H.globalValue("Math");
      const get_floor2 = global_Math3.floor;
      const global_Math4 = H.globalValue("Math");
      const get_random2 = global_Math4.random;
      const value2 = Reflect.apply(get_random2, global_Math4, []);
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value3 = Reflect.apply(get_now, global_Date, []);
      const value4 = value2 * value3;
      const value5 = Reflect.apply(get_floor2, global_Math3, [value4]);
      const value6 = value * value5;
      return Reflect.apply(get_floor, global_Math, [value6]);
    }, env);
  }

  // F7816 · warnUnimplementedFilter
  function make7816(env) {
    return H.capture(function warnUnimplementedFilter() {
      const value = env[0];
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value2 = ["FeComponentTransfer", "FeConvolveMatrix", "FeDiffuseLighting", "FeDisplacementMap", "FeFuncA", "FeFuncB", "FeFuncG", "FeFuncR", "FeImage", "FeMorphology", "FePointLight", "FeSpecularLighting", "FeSpotLight", "FeTile", "FeTurbulence"];
      const value3 = Reflect.apply(get_stringify, global_JSON, [value2, null, 2]);
      value(true, "Some of the used filters are not yet supported on native platforms. Please check the USAGE.md for more info. Not implemented filters:\n", value3);
      return void 0;
    }, env);
  }

  return make1001(void 0);
};
