// Metro 889 · useFrameCallback
module.exports = function(H) {
  // F890
  function make890(env) {
    return H.capture(function module889(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useFrameCallback = make7378(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const get_default = imported2.default;
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported2, [imported3]);
      const get_default2 = value5.default;
      const value6 = Reflect.construct(get_default2, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[1] = value7;
      return void 0;
    }, env);
  }

  // F7378 · useFrameCallback
  function make7378(env) {
    return H.capture(function useFrameCallback(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = H.scope(env);
      r7 = arg1;
      r3[0] = r7;
      r6 = arguments[1];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = true;
      }
      r2 = env;
      r3[1] = r0;
      r4 = r2[0];
      r5 = r4.useRef;
      r2 = {setActive: null, isActive: null, callbackId: -1};
      r8 = make20956(r3);
      r2.setActive = r8;
      r2.isActive = r6;
      r2 = Reflect.apply(r5, r0, [r2]);
      r3[1] = r2;
      r5 = r4.useEffect;
      r4 = [];
      r4[0] = r7;
      r4[1] = r6;
      r3 = make20957(r3);
      r3 = Reflect.apply(r5, r0, [r3, r4]);
      r2 = r2.current;
      return r2;
    }, env);
  }

  // F20956 · setActive
  function make20956(env) {
    return H.capture(function setActive(arg1) {
      "use strict";
      const get_p = env.p;
      const value = get_p[1];
      const get_manageStateFrameCallback = value.manageStateFrameCallback;
      const value2 = env[1];
      const get_current = value2.current;
      const get_callbackId = get_current.callbackId;
      Reflect.apply(get_manageStateFrameCallback, value, [get_callbackId, arg1]);
      const get_current2 = value2.current;
      get_current2.isActive = arg1;
      return void 0;
    }, env);
  }

  // F20957
  function make20957(env) {
    return H.capture(function fn20957() {
      "use strict";
      const get_p = env.p;
      const scope = H.scope(get_p);
      const value = env[1];
      const get_current = value.current;
      const value2 = get_p[1];
      const get_registerFrameCallback = value2.registerFrameCallback;
      const value3 = env[0];
      const value4 = Reflect.apply(get_registerFrameCallback, value2, [value3]);
      get_current.callbackId = value4;
      const get_current2 = value.current;
      scope[0] = get_current2;
      const get_current3 = value.current;
      const get_setActive = get_current3.setActive;
      const get_current4 = value.current;
      const get_isActive = get_current4.isActive;
      Reflect.apply(get_setActive, get_current3, [get_isActive]);
      return make31039(scope);
    }, env);
  }

  // F31039
  function make31039(env) {
    return H.capture(function fn31039() {
      "use strict";
      const get_p = env.p;
      const value = get_p[1];
      const get_unregisterFrameCallback = value.unregisterFrameCallback;
      const value2 = env[0];
      const get_callbackId = value2.callbackId;
      Reflect.apply(get_unregisterFrameCallback, value, [get_callbackId]);
      const value3 = -1;
      value2.callbackId = value3;
      return void 0;
    }, env);
  }

  return make890(void 0);
};
