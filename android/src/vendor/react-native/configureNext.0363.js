// Metro 363 · configureNext
module.exports = function(H) {
  // F364
  function make364(env) {
    return H.capture(function module363(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_configureNext = make5296(scope);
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
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[2] = value7;
      const get_isLayoutAnimationEnabled = value4.isLayoutAnimationEnabled;
      const value8 = Reflect.apply(get_isLayoutAnimationEnabled, value4, []);
      scope[3] = value8;
      const value9 = {easeInEaseOut: null, linear: null, spring: null};
      const value10 = {duration: 300, create: null, update: null, delete: null};
      const value11 = {type: "easeInEaseOut", property: "opacity"};
      value10.create = value11;
      const value12 = {type: "easeInEaseOut"};
      value10.update = value12;
      const value13 = {type: "easeInEaseOut", property: "opacity"};
      value10.delete = value13;
      value9.easeInEaseOut = value10;
      const value14 = {duration: 500, create: null, update: null, delete: null};
      const value15 = {type: "linear", property: "opacity"};
      value14.create = value15;
      const value16 = {type: "linear"};
      value14.update = value16;
      const value17 = {type: "linear", property: "opacity"};
      value14.delete = value17;
      value9.linear = value14;
      const value18 = {duration: 700, create: null, update: null, delete: null};
      const value19 = {type: "linear", property: "opacity"};
      value18.create = value19;
      const value20 = {type: "spring", springDamping: 0.4};
      value18.update = value20;
      const value21 = {type: "linear", property: "opacity"};
      value18.delete = value21;
      value9.spring = value18;
      const value22 = {configureNext: null, create: null, Types: null, Properties: null, checkConfig: null, Presets: null, easeInEaseOut: null, linear: null, spring: null, setEnabled: null};
      value22.configureNext = fn_configureNext;
      value22.create = make5297(void 0);
      const global_Object2 = H.globalValue("Object");
      const get_freeze = global_Object2.freeze;
      const value23 = {spring: "spring", linear: "linear", easeInEaseOut: "easeInEaseOut", easeIn: "easeIn", easeOut: "easeOut", keyboard: "keyboard"};
      const value24 = Reflect.apply(get_freeze, global_Object2, [value23]);
      value22.Types = value24;
      const global_Object3 = H.globalValue("Object");
      const get_freeze2 = global_Object3.freeze;
      const value25 = {opacity: "opacity", scaleX: "scaleX", scaleY: "scaleY", scaleXY: "scaleXY"};
      const value26 = Reflect.apply(get_freeze2, global_Object3, [value25]);
      value22.Properties = value26;
      value22.checkConfig = make5298(void 0);
      value22.Presets = value9;
      const get_bind = fn_configureNext.bind;
      const get_easeInEaseOut = value9.easeInEaseOut;
      const value27 = Reflect.apply(get_bind, fn_configureNext, [null, get_easeInEaseOut]);
      value22.easeInEaseOut = value27;
      const get_bind2 = fn_configureNext.bind;
      const get_linear = value9.linear;
      const value28 = Reflect.apply(get_bind2, fn_configureNext, [null, get_linear]);
      value22.linear = value28;
      const get_bind3 = fn_configureNext.bind;
      const get_spring = value9.spring;
      const value29 = Reflect.apply(get_bind3, fn_configureNext, [null, get_spring]);
      value22.spring = value29;
      value22.setEnabled = make5295(scope);
      exports.default = value22;
      return void 0;
    }, env);
  }

  // F5295 · setLayoutAnimationEnabled
  function make5295(env) {
    return H.capture(function setLayoutAnimationEnabled(arg1) {
      "use strict";
      env[3] = arg1;
      return void 0;
    }, env);
  }

  // F5296 · configureNext
  function make5296(env) {
    return H.capture(function configureNext(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r6 = H.scope(null);
      r5 = arg2;
      r6[0] = r5;
      r5 = r4[2];
      r5 = r5.default;
      r5 = r5.isDisableAnimations;
      if (!(r5)) {
        r5 = r4[3];
        if (!(r5)) {
          r1 = void 0;
          return r1;
        }
        r8 = arg1;
        r1 = false;
        r6[1] = r1;
        r5 = globalThis;
        r9 = H.globalValue("setTimeout");
        r5 = r8.duration;
        r2 = null;
        if (!(!(r5 == r2))) {
          r5 = 0;
        }
        r7 = make19823(r6);
        r0 = 17;
        r5 = r5 + r0;
        r1 = void 0;
        r5 = Reflect.apply(r9, r1, [r7, r5]);
        r6[2] = r5;
        r9 = r4[0];
        r4 = r4[1];
        r5 = r4[4];
        r5 = Reflect.apply(r9, r1, [r5]);
        r5 = r5.getFabricUIManager;
        r6 = Reflect.apply(r5, r1, []);
        r3 = r6 == r2;
        r10 = void 0;
        if (!(r3)) {
          r10 = r6.configureNextLayoutAnimation;
        }
        r5 = arg3;
        if (!(r10)) {
          r10 = r4[5];
          r10 = Reflect.apply(r9, r1, [r10]);
          r11 = r10.default;
          r3 = r11 == r2;
          r10 = void 0;
          if (!(r3)) {
            r10 = r11.configureNextLayoutAnimation;
          }
          if (r10) {
            r4 = r4[5];
            r4 = Reflect.apply(r9, r1, [r4]);
            r10 = r4.default;
            r9 = r10.configureNextLayoutAnimation;
            r4 = r5;
            if (!(!(r5 == r2))) {
              r4 = make19825(r1);
            }
            r4 = Reflect.apply(r9, r10, [r8, r7, r4]);
          }
          return r1;
        }
        r4 = r6.configureNextLayoutAnimation;
        if (!(!(r5 == r2))) {
          r5 = make19824(r1);
        }
        r4 = Reflect.apply(r4, r6, [r8, r7, r5]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F5297 · createLayoutAnimation
  function make5297(env) {
    return H.capture(function createLayoutAnimation(arg1, arg2, arg3) {
      "use strict";
      const value = {duration: null, create: null, update: null, delete: null};
      value.duration = arg1;
      const value2 = {type: null, property: null};
      value2.type = arg2;
      value2.property = arg3;
      value.create = value2;
      const value3 = {type: null};
      value3.type = arg2;
      value.update = value3;
      const value4 = {type: null, property: null};
      value4.type = arg2;
      value4.property = arg3;
      value.delete = value4;
      return value;
    }, env);
  }

  // F5298 · checkConfig
  function make5298(env) {
    return H.capture(function checkConfig() {
      "use strict";
      H.rest(arguments, 0);
      return void 0;
    }, env);
  }

  // F19823 · onAnimationComplete
  function make19823(env) {
    return H.capture(function onAnimationComplete() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = r2[1];
      if (!(r0)) {
        r0 = true;
        r2[1] = r0;
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2[2];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2 = r2[0];
        r1 = null;
        if (!(r2 == r1)) {
          r2 = Reflect.apply(r2, r0, []);
        }
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19824
  function make19824(env) {
    return H.capture(function fn19824() {
      "use strict";
      return void 0;
    }, env);
  }

  // F19825
  function make19825(env) {
    return H.capture(function fn19825() {
      "use strict";
      return void 0;
    }, env);
  }

  return make364(void 0);
};
