// Metro 6 · StyleSheet
module.exports = function(H) {
  // F7
  function make7(env) {
    return H.capture(function module6(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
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
      scope[2] = value7;
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      const value11 = {};
      const fn_gethairlineWidth = make3166(scope);
      H.accessors(value11, "hairlineWidth", fn_gethairlineWidth, void 0, true);
      const value12 = {position: "absolute", left: 0, right: 0, top: 0, bottom: 0};
      H.own(value11, "absoluteFill", value12);
      const get_default4 = value4.default;
      H.own(value11, "compose", get_default4);
      const get_default5 = value10.default;
      H.own(value11, "flatten", get_default5);
      const fn_setStyleAttributePreprocessor = make3167(scope);
      H.own(value11, "setStyleAttributePreprocessor", fn_setStyleAttributePreprocessor);
      const fn_create = make3168(void 0);
      H.own(value11, "create", fn_create);
      exports.default = value11;
      return void 0;
    }, env);
  }

  // F3166 · get hairlineWidth
  function make3166(env) {
    return H.capture(function fn3166() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[3];
      r1 = null;
      if (!(!(r3 == r1))) {
        r4 = r2[0];
        r3 = r2[1];
        r3 = r3[4];
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
        r4 = r3.default;
        r3 = r4.roundToNearestPixel;
        r0 = 0.4;
        r3 = Reflect.apply(r3, r4, [r0]);
        r2[3] = r3;
        r0 = 0;
        if (!(!(r3 === r0))) {
          r3 = r4.get;
          r3 = Reflect.apply(r3, r4, []);
          r0 = 1;
          r0 = r0 / r3;
          r2[3] = r0;
        }
      }
      r2 = r2[3];
      return r2;
    }, env);
  }

  // F3167 · setStyleAttributePreprocessor
  function make3167(env) {
    return H.capture(function setStyleAttributePreprocessor(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r5 = arg2;
      r1 = env;
      r1 = r1[2];
      r2 = r1.default;
      r2 = r2[r3];
      r0 = true;
      if (!(r2 === r0)) {
        r2 = r1.default;
        r2 = r2[r3];
        if (!(typeof r2 === "object")) {
          r0 = void 0;
          return r0;
        }
        r2 = {};
        r4 = r1.default;
        r6 = r4[r3];
        r7 = r2;
        r4 = H.spread(r7, r6);
        H.own(r2, "process", r5);
      } else {
        r4 = {process: null};
        r4.process = r5;
        r2 = r4;
      }
      r1 = r1.default;
      r1[r3] = r2;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3168 · create
  function make3168(env) {
    return H.capture(function create(arg1) {
      "use strict";
      return arg1;
    }, env);
  }

  return make7(void 0);
};
