// Metro 827 · createSingleCSSAnimationProperties
module.exports = function(H) {
  // F828
  function make828(env) {
    return H.capture(function module827(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createSingleCSSAnimationProperties = make7144(scope);
      return void 0;
    }, env);
  }

  // F7144 · createSingleCSSAnimationProperties
  function make7144(env) {
    return H.capture(function createSingleCSSAnimationProperties(arg1) {
      "use strict";
      const scope = H.scope(null);
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_convertPropertiesToArrays = value4.convertPropertiesToArrays;
      const value5 = get_convertPropertiesToArrays(arg1);
      const get_animationName = value5.animationName;
      const get_animationDuration = value5.animationDuration;
      scope[0] = get_animationDuration;
      const get_animationTimingFunction = value5.animationTimingFunction;
      scope[1] = get_animationTimingFunction;
      const get_animationDelay = value5.animationDelay;
      scope[2] = get_animationDelay;
      const get_animationIterationCount = value5.animationIterationCount;
      scope[3] = get_animationIterationCount;
      const get_animationDirection = value5.animationDirection;
      scope[4] = get_animationDirection;
      const get_animationFillMode = value5.animationFillMode;
      scope[5] = get_animationFillMode;
      const get_animationPlayState = value5.animationPlayState;
      scope[6] = get_animationPlayState;
      const get_map = get_animationName.map;
      const value6 = make20851(scope);
      return Reflect.apply(get_map, get_animationName, [value6]);
    }, env);
  }

  // F20851
  function make20851(env) {
    return H.capture(function fn20851(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8;
      r4 = env;
      r6 = arg2;
      r2 = {animationName: null, animationDuration: null, animationTimingFunction: null, animationDelay: null, animationIterationCount: null, animationDirection: null, animationFillMode: null, animationPlayState: null};
      r3 = arg1;
      r2.animationName = r3;
      r8 = r4[0];
      r0 = null;
      r1 = r8 == r0;
      r5 = void 0;
      if (!(r1)) {
        r7 = r8.length;
        r7 = r6 % r7;
        r5 = r8[r7];
      }
      r2.animationDuration = r5;
      r8 = r4[1];
      r1 = r8 == r0;
      r5 = void 0;
      if (!(r1)) {
        r7 = r8.length;
        r7 = r6 % r7;
        r5 = r8[r7];
      }
      r2.animationTimingFunction = r5;
      r8 = r4[2];
      r1 = r8 == r0;
      r5 = void 0;
      if (!(r1)) {
        r7 = r8.length;
        r7 = r6 % r7;
        r5 = r8[r7];
      }
      r2.animationDelay = r5;
      r8 = r4[3];
      r1 = r8 == r0;
      r5 = void 0;
      if (!(r1)) {
        r7 = r8.length;
        r7 = r6 % r7;
        r5 = r8[r7];
      }
      r2.animationIterationCount = r5;
      r8 = r4[4];
      r1 = r8 == r0;
      r5 = void 0;
      if (!(r1)) {
        r7 = r8.length;
        r7 = r6 % r7;
        r5 = r8[r7];
      }
      r2.animationDirection = r5;
      r8 = r4[5];
      r1 = r8 == r0;
      r5 = void 0;
      if (!(r1)) {
        r7 = r8.length;
        r7 = r6 % r7;
        r5 = r8[r7];
      }
      r2.animationFillMode = r5;
      r5 = r4[6];
      r0 = r5 == r0;
      r3 = void 0;
      if (!(r0)) {
        r4 = r5.length;
        r4 = r6 % r4;
        r3 = r5[r4];
      }
      r2.animationPlayState = r3;
      return r2;
    }, env);
  }

  return make828(void 0);
};
