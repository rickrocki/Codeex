// Metro 45 · Dimensions
module.exports = function(H) {
  // F46
  function make46(env) {
    return H.capture(function module45(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      const value11 = dependencies[0];
      const imported7 = metroRequire(value11);
      const get_default4 = imported7.default;
      const value12 = dependencies[4];
      const imported8 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[0] = value13;
      const get_default5 = value7.default;
      const value14 = Reflect.construct(get_default5, []);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[1] = value15;
      scope[2] = false;
      const fn_Dimensions = make3274(void 0);
      const fn_get = make3275(scope);
      H.own(fn_Dimensions, "get", fn_get, false);
      const fn_set = make3276(scope);
      H.own(fn_Dimensions, "set", fn_set, false);
      const fn_addEventListener = make3277(scope);
      H.own(fn_Dimensions, "addEventListener", fn_addEventListener, false);
      scope[4] = fn_Dimensions;
      const get_default6 = value4.default;
      const get_addListener = get_default6.addListener;
      const value16 = make3278(scope);
      Reflect.apply(get_addListener, get_default6, ["didUpdateDimensions", value16]);
      const get_set = fn_Dimensions.set;
      const get_default7 = value10.default;
      const get_getConstants = get_default7.getConstants;
      const value17 = Reflect.apply(get_getConstants, get_default7, []);
      const get_Dimensions = value17.Dimensions;
      Reflect.apply(get_set, fn_Dimensions, [get_Dimensions]);
      exports.default = fn_Dimensions;
      return void 0;
    }, env);
  }

  // F3274 · Dimensions
  function make3274(env) {
    return H.capture(function Dimensions() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      return H.objectOf(get_prototype);
    }, env);
  }

  // F3275 · get
  function make3275(env) {
    return H.capture(function get(arg1) {
      "use strict";
      const value = env[0];
      const get_default = value.default;
      const value2 = env[3];
      const value3 = value2[arg1];
      const value4 = "No dimension set for key " + arg1;
      get_default(value3, value4);
      const value5 = env[3];
      return value5[arg1];
    }, env);
  }

  // F3276 · set
  function make3276(env) {
    return H.capture(function set(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r3 = r1.screen;
            r4 = r1.window;
            r5 = r1.windowPhysicalPixels;
            if (!r5) { block = 97; continue; }
            r2 = {width: null, height: null, scale: null, fontScale: null};
            r7 = r5.width;
            r6 = r5.scale;
            r6 = r7 / r6;
            r2.width = r6;
            r7 = r5.height;
            r6 = r5.scale;
            r6 = r7 / r6;
            r2.height = r6;
            r6 = r5.scale;
            r2.scale = r6;
            r5 = r5.fontScale;
            r2.fontScale = r5;
            r4 = r2;
          case 97:
            r2 = r1.screenPhysicalPixels;
            if (r2) { block = 119; continue; }
            r0 = null;
            if (!(r3 == r0)) { block = 190; continue; }
            r3 = r4;
            block = 190; continue;
          case 119:
            r1 = {width: null, height: null, scale: null, fontScale: null};
            r6 = r2.width;
            r5 = r2.scale;
            r5 = r6 / r5;
            r1.width = r5;
            r6 = r2.height;
            r5 = r2.scale;
            r5 = r6 / r5;
            r1.height = r5;
            r5 = r2.scale;
            r1.scale = r5;
            r2 = r2.fontScale;
            r1.fontScale = r2;
            r3 = r1;
          case 190:
            r1 = env;
            r2 = {window: null, screen: null};
            r2.window = r4;
            r2.screen = r3;
            r1[3] = r2;
            r0 = r1[2];
            if (r0) { block = 226; continue; }
            r0 = true;
            r1[2] = r0;
            block = 250; continue;
          case 226:
            r4 = r1[1];
            r3 = r4.emit;
            r2 = r1[3];
            r1 = "change";
            r1 = Reflect.apply(r3, r4, [r1, r2]);
          case 250:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F3277 · addEventListener
  function make3277(env) {
    return H.capture(function addEventListener(arg1, arg2) {
      "use strict";
      const value = env[0];
      const get_default = value.default;
      const value2 = arg1 === "change";
      get_default(value2, "Trying to subscribe to unknown event: \"%s\"", arg1);
      const value3 = env[1];
      const get_addListener = value3.addListener;
      return Reflect.apply(get_addListener, value3, [arg1, arg2]);
    }, env);
  }

  // F3278
  function make3278(env) {
    return H.capture(function fn3278(arg1) {
      const value = env[4];
      const get_set = value.set;
      Reflect.apply(get_set, value, [arg1]);
      return void 0;
    }, env);
  }

  return make46(void 0);
};
