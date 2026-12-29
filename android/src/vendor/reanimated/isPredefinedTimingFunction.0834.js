// Metro 834 · isPredefinedTimingFunction
module.exports = function(H) {
  // F835
  function make835(env) {
    return H.capture(function module834(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ANIMATION_CALLBACK_PROPS = void 0;
      exports.TRANSITION_CALLBACK_PROPS = void 0;
      exports.isAnimationProp = void 0;
      exports.isArrayOfLength = void 0;
      exports.isCSSCallbackProp = void 0;
      exports.isCSSConfigProp = void 0;
      exports.isCSSKeyframesObject = void 0;
      exports.isCSSKeyframesRule = void 0;
      exports.isLength = void 0;
      exports.isPredefinedTimingFunction = void 0;
      exports.isPseudoSelectorValue = void 0;
      exports.isStepsModifier = void 0;
      exports.isTimeUnit = void 0;
      exports.isTransitionProp = void 0;
      exports.smellsLikeTimingFunction = void 0;
      const fn_isPredefinedTimingFunction = make7173(scope);
      scope[2] = fn_isPredefinedTimingFunction;
      exports.isPredefinedTimingFunction = fn_isPredefinedTimingFunction;
      exports.smellsLikeTimingFunction = make7174(scope);
      const fn_isAnimationProp = make7175(void 0);
      scope[3] = fn_isAnimationProp;
      exports.isAnimationProp = fn_isAnimationProp;
      const fn_isTransitionProp = make7176(void 0);
      scope[4] = fn_isTransitionProp;
      exports.isTransitionProp = fn_isTransitionProp;
      const value2 = ["onCSSAnimationStart", "onCSSAnimationEnd", "onCSSAnimationIteration", "onCSSAnimationCancel"];
      exports.ANIMATION_CALLBACK_PROPS = value2;
      const value3 = ["onCSSTransitionRun", "onCSSTransitionStart", "onCSSTransitionEnd", "onCSSTransitionCancel"];
      exports.TRANSITION_CALLBACK_PROPS = value3;
      const value4 = [];
      const value5 = H.append(value4, value2, 0);
      H.append(value4, value3, value5);
      const global_Set = H.globalValue("Set");
      const value6 = Reflect.construct(global_Set, [value4]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[5] = value7;
      exports.isStepsModifier = make7177(void 0);
      exports.isCSSConfigProp = make7178(scope);
      exports.isCSSCallbackProp = make7179(scope);
      exports.isTimeUnit = make7180(void 0);
      exports.isLength = make7181(scope);
      exports.isArrayOfLength = make7182(void 0);
      exports.isCSSKeyframesObject = make7183(void 0);
      exports.isCSSKeyframesRule = make7184(void 0);
      exports.isPseudoSelectorValue = make7185(void 0);
      return void 0;
    }, env);
  }

  // F7173 · isPredefinedTimingFunction
  function make7173(env) {
    return H.capture(function isPredefinedTimingFunction(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_VALID_PREDEFINED_TIMING_FUNCTIONS = value4.VALID_PREDEFINED_TIMING_FUNCTIONS;
      const get_includes = get_VALID_PREDEFINED_TIMING_FUNCTIONS.includes;
      return Reflect.apply(get_includes, get_VALID_PREDEFINED_TIMING_FUNCTIONS, [arg1]);
    }, env);
  }

  // F7174 · smellsLikeTimingFunction
  function make7174(env) {
    return H.capture(function smellsLikeTimingFunction(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[2];
      if (!(typeof r2 === "function")) {
        r7 = "Trying to call a non-function";
        r2 = H.invalid(r7);
      }
      r6 = arg1;
      r3 = r1[0];
      r2 = r1[1];
      r1 = r2[0];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r4 = r1.VALID_PREDEFINED_TIMING_FUNCTIONS;
      r1 = r4.includes;
      r1 = Reflect.apply(r1, r4, [r6]);
      if (!(r1)) {
        r2 = r2[0];
        r2 = Reflect.apply(r3, r0, [r2]);
        r4 = r2.VALID_PARAMETRIZED_TIMING_FUNCTIONS;
        r3 = r4.includes;
        r5 = r6.split;
        r2 = "(";
        r2 = Reflect.apply(r5, r6, [r2]);
        r5 = r2[0];
        r2 = r5.trim;
        r2 = Reflect.apply(r2, r5, []);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F7175 · isAnimationProp
  function make7175(env) {
    return H.capture(function isAnimationProp(arg1) {
      "use strict";
      var r0, r1, r2;
      r2 = arg1;
      r1 = "animationName";
      if (!(r1 === r2)) {
        r1 = "animationDuration";
        if (!(r1 === r2)) {
          r1 = "animationTimingFunction";
          if (!(r1 === r2)) {
            r1 = "animationDelay";
            if (!(r1 === r2)) {
              r1 = "animationIterationCount";
              if (!(r1 === r2)) {
                r1 = "animationDirection";
                if (!(r1 === r2)) {
                  r1 = "animationFillMode";
                  if (!(r1 === r2)) {
                    r1 = "animationPlayState";
                    if (!(r1 === r2)) {
                      r0 = false;
                      return r0;
                    }
                  }
                }
              }
            }
          }
        }
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F7176 · isTransitionProp
  function make7176(env) {
    return H.capture(function isTransitionProp(arg1) {
      "use strict";
      var r0, r1, r2;
      r2 = arg1;
      r1 = "transitionProperty";
      if (!(r1 === r2)) {
        r1 = "transitionDuration";
        if (!(r1 === r2)) {
          r1 = "transitionTimingFunction";
          if (!(r1 === r2)) {
            r1 = "transitionDelay";
            if (!(r1 === r2)) {
              r1 = "transitionBehavior";
              if (!(r1 === r2)) {
                r1 = "transition";
                if (!(r1 === r2)) {
                  r0 = false;
                  return r0;
                }
              }
            }
          }
        }
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F7177 · isStepsModifier
  function make7177(env) {
    return H.capture(function isStepsModifier(arg1) {
      "use strict";
      var r0, r1, r2;
      r2 = arg1;
      r1 = "jump-start";
      if (!(r1 === r2)) {
        r1 = "start";
        if (!(r1 === r2)) {
          r1 = "jump-end";
          if (!(r1 === r2)) {
            r1 = "end";
            if (!(r1 === r2)) {
              r1 = "jump-none";
              if (!(r1 === r2)) {
                r1 = "jump-both";
                if (!(r1 === r2)) {
                  r0 = false;
                  return r0;
                }
              }
            }
          }
        }
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F7178 · isCSSConfigProp
  function make7178(env) {
    return H.capture(function isCSSConfigProp(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[4];
      if (!(typeof r4 === "function")) {
        r6 = "Trying to call a non-function";
        r4 = H.invalid(r6);
      }
      r4 = arg1;
      r5 = "transitionProperty";
      r0 = true;
      if (!(r5 === r4)) {
        r5 = "transitionDuration";
        r0 = true;
        if (!(r5 === r4)) {
          r5 = "transitionTimingFunction";
          r0 = true;
          if (!(r5 === r4)) {
            r5 = "transitionDelay";
            r0 = true;
            if (!(r5 === r4)) {
              r5 = "transitionBehavior";
              r0 = true;
              if (!(r5 === r4)) {
                r5 = "transition";
                r0 = true;
                if (!(r5 === r4)) {
                  r0 = false;
                }
              }
            }
          }
        }
      }
      if (!(r0)) {
        r3 = r3[3];
        if (!(typeof r3 === "function")) {
          r6 = "Trying to call a non-function";
          r3 = H.invalid(r6);
        }
        r3 = "animationName";
        r1 = true;
        if (!(r3 === r4)) {
          r3 = "animationDuration";
          r1 = true;
          if (!(r3 === r4)) {
            r3 = "animationTimingFunction";
            r1 = true;
            if (!(r3 === r4)) {
              r3 = "animationDelay";
              r1 = true;
              if (!(r3 === r4)) {
                r3 = "animationIterationCount";
                r1 = true;
                if (!(r3 === r4)) {
                  r3 = "animationDirection";
                  r1 = true;
                  if (!(r3 === r4)) {
                    r3 = "animationFillMode";
                    r1 = true;
                    if (!(r3 === r4)) {
                      r3 = "animationPlayState";
                      r1 = true;
                      if (!(r3 === r4)) {
                        r1 = false;
                      }
                    }
                  }
                }
              }
            }
          }
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F7179 · isCSSCallbackProp
  function make7179(env) {
    return H.capture(function isCSSCallbackProp(arg1) {
      "use strict";
      const value = env[5];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  // F7180 · isTimeUnit
  function make7180(env) {
    return H.capture(function isTimeUnit(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = typeof r4 === "string";
      if (!(!(typeof r4 === "string"))) {
        r3 = new RegExp("^-?(\\d+)?(\\.\\d+)?(ms|s)$", "");
        r2 = r3.test;
        r2 = Reflect.apply(r2, r3, [r4]);
        if (!(r2)) {
          r3 = "0";
          r2 = r4 === r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F7181 · isLength
  function make7181(env) {
    return H.capture(function isLength(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = arg1;
      r4 = r1[0];
      r2 = r1[1];
      r1 = r2[1];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.isNumber;
      r1 = Reflect.apply(r1, r0, [r3]);
      if (!(r1)) {
        r2 = r2[1];
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.isPercentage;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F7182 · isArrayOfLength
  function make7182(env) {
    return H.capture(function isArrayOfLength(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("Array");
      r1 = r3.isArray;
      r1 = Reflect.apply(r1, r3, [r2]);
      if (r1) {
        r3 = arg2;
        r2 = r2.length;
        r1 = r2 === r3;
      }
      return r1;
    }, env);
  }

  // F7183 · isCSSKeyframesObject
  function make7183(env) {
    return H.capture(function isCSSKeyframesObject(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r1 = typeof r5 === "object";
      if (!(!(typeof r5 === "object"))) {
        r3 = globalThis;
        r4 = H.globalValue("Object");
        r3 = r4.keys;
        r3 = Reflect.apply(r3, r4, [r5]);
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F7184 · isCSSKeyframesRule
  function make7184(env) {
    return H.capture(function isCSSKeyframesRule(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = typeof r3 === "object";
      if (!(!(typeof r3 === "object"))) {
        r2 = "cssRules";
        r0 = r2 in r3;
      }
      if (r0) {
        r2 = "cssText";
        r0 = r2 in r3;
      }
      return r0;
    }, env);
  }

  // F7185 · isPseudoSelectorValue
  function make7185(env) {
    return H.capture(function isPseudoSelectorValue(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      if (r4) {
        if (!(!(typeof r4 === "object"))) {
          r2 = globalThis;
          r5 = H.globalValue("Array");
          r3 = r5.isArray;
          r3 = Reflect.apply(r3, r5, [r4]);
          if (!(r3)) {
            r3 = H.globalValue("Object");
            r2 = r3.keys;
            r4 = Reflect.apply(r2, r3, [r4]);
            r2 = r4.length;
            r0 = 0;
            if (!(r2 === r0)) {
              r3 = r4.every;
              r1 = void 0;
              r2 = make20857(r1);
              r2 = Reflect.apply(r3, r4, [r2]);
              return r2;
            }
            r1 = false;
            return r1;
          }
        }
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F20857
  function make20857(env) {
    return H.capture(function fn20857(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = "default";
      r0 = r3 === r0;
      if (!(r0)) {
        r2 = r3.startsWith;
        r1 = ":";
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  return make835(void 0);
};
