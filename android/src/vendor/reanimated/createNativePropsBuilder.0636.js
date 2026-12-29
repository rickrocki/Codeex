// Metro 636 · createNativePropsBuilder
module.exports = function(H) {
  // F637
  function make637(env) {
    return H.capture(function module636(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createNativePropsBuilder = make6147(scope);
      exports.stylePropsBuilder = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {code: "(function pnpm_propsBuilderTs1(value,context){let[configValue]=this.__closure;return configValue.process(value,context);})"};
      scope[3] = value5;
      const value6 = dependencies[3];
      const imported3 = metroRequire(value6);
      const get_STYLE_PROPERTIES_CONFIG = imported3.STYLE_PROPERTIES_CONFIG;
      const scope2 = H.scope(scope);
      scope2[0] = get_STYLE_PROPERTIES_CONFIG;
      const get_default2 = value4.default;
      const value7 = {config: null, processConfigValue: null};
      value7.config = get_STYLE_PROPERTIES_CONFIG;
      value7.processConfigValue = make20313(scope2);
      const value8 = get_default2(value7);
      exports.stylePropsBuilder = value8;
      return void 0;
    }, env);
  }

  // F6147 · createNativePropsBuilder
  function make6147(env) {
    return H.capture(function createNativePropsBuilder(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_default = value.default;
      const value2 = {config: null, processConfigValue: null};
      value2.config = arg1;
      value2.processConfigValue = make20313(scope);
      return get_default(value2);
    }, env);
  }

  // F20313 · processConfigValue
  function make20313(env) {
    return H.capture(function processConfigValue(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r5 = arg1;
      r4 = true;
      if (!(r5 === r4)) {
        r6 = env.p;
        r8 = r6[0];
        r7 = r6[1];
        r9 = r7[2];
        r2 = void 0;
        r9 = Reflect.apply(r8, r2, [r9]);
        r9 = r9.isConfigPropertyAlias;
        r9 = Reflect.apply(r9, r2, [r5]);
        if (!(r9)) {
          r7 = r7[2];
          r7 = Reflect.apply(r8, r2, [r7]);
          r7 = r7.hasValueProcessor;
          r7 = Reflect.apply(r7, r2, [r5]);
          if (!(r7)) {
            return r2;
          }
          r6 = r6[3];
          r7 = [];
          r7[0] = r6;
          r7[1] = r5;
          r6 = r7;
          r8 = H.begin(r6);
          r7 = r6;
          step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
          r7 = r8;
          r1 = r7 === r2;
          r7 = void 0;
          if (!(r1)) {
            r7 = r9;
          }
          r9 = void 0;
          if (!(r1)) {
            step = H.next(r8); if (step) { r6 = step.value; } else { r8 = r6 = void 0; };
            r10 = r8;
            r3 = r10 === r2;
            r9 = void 0;
            r1 = r3;
            if (!(r3)) {
              r9 = r6;
              r1 = r3;
            }
          }
          r6 = H.scope(null);
          r6[0] = r9;
          if (!(r1)) {
            H.close(r8, false);
          }
          r6 = make36043(r6);
          r8 = [];
          r8[0] = r9;
          r6.__closure = r8;
          r0 = 12070742086007.0;
          r6.__workletHash = r0;
          r6.__initData = r7;
          return r6;
        }
        r6 = env;
        r6 = r6[0];
        r5 = r5.as;
        r5 = r6[r5];
        return r5;
      }
      return r4;
    }, env);
  }

  // F36043 · pnpm_propsBuilderTs1
  function make36043(env) {
    return H.capture(function pnpm_propsBuilderTs1(arg1, arg2) {
      "use strict";
      const value = env[0];
      const get_process = value.process;
      return Reflect.apply(get_process, value, [arg1, arg2]);
    }, env);
  }

  return make637(void 0);
};
