// Metro 815 · applyCSSAnimations
module.exports = function(H) {
  // F816
  function make816(env) {
    return H.capture(function module815(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.applyCSSAnimations = make7113(scope);
      exports.markNodeAsRemovable = make7109(scope);
      exports.registerCSSKeyframes = make7111(scope);
      exports.registerPseudoStyles = make7117(scope);
      exports.runCSSTransition = make7115(scope);
      exports.setCSSEventHandler = make7108(scope);
      exports.setViewStyle = make7107(scope);
      exports.unmarkNodeAsRemovable = make7110(scope);
      exports.unregisterCSSAnimations = make7114(scope);
      exports.unregisterCSSKeyframes = make7112(scope);
      exports.unregisterCSSTransition = make7116(scope);
      exports.unregisterPseudoStyles = make7118(scope);
      return void 0;
    }, env);
  }

  // F7107 · setViewStyle
  function make7107(env) {
    return H.capture(function setViewStyle(arg1, arg2) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_ReanimatedModule = value4.ReanimatedModule;
      const get_setViewStyle = get_ReanimatedModule.setViewStyle;
      Reflect.apply(get_setViewStyle, get_ReanimatedModule, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F7108 · setCSSEventHandler
  function make7108(env) {
    return H.capture(function setCSSEventHandler(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_ReanimatedModule = value4.ReanimatedModule;
      const get_setCSSEventHandler = get_ReanimatedModule.setCSSEventHandler;
      Reflect.apply(get_setCSSEventHandler, get_ReanimatedModule, [arg1]);
      return void 0;
    }, env);
  }

  // F7109 · markNodeAsRemovable
  function make7109(env) {
    return H.capture(function markNodeAsRemovable(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_ReanimatedModule = value4.ReanimatedModule;
      const get_markNodeAsRemovable = get_ReanimatedModule.markNodeAsRemovable;
      Reflect.apply(get_markNodeAsRemovable, get_ReanimatedModule, [arg1]);
      return void 0;
    }, env);
  }

  // F7110 · unmarkNodeAsRemovable
  function make7110(env) {
    return H.capture(function unmarkNodeAsRemovable(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_ReanimatedModule = value4.ReanimatedModule;
      const get_unmarkNodeAsRemovable = get_ReanimatedModule.unmarkNodeAsRemovable;
      Reflect.apply(get_unmarkNodeAsRemovable, get_ReanimatedModule, [arg1]);
      return void 0;
    }, env);
  }

  // F7111 · registerCSSKeyframes
  function make7111(env) {
    return H.capture(function registerCSSKeyframes(arg1, arg2, arg3) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_ReanimatedModule = value4.ReanimatedModule;
      const get_registerCSSKeyframes = get_ReanimatedModule.registerCSSKeyframes;
      Reflect.apply(get_registerCSSKeyframes, get_ReanimatedModule, [arg1, arg2, arg3]);
      return void 0;
    }, env);
  }

  // F7112 · unregisterCSSKeyframes
  function make7112(env) {
    return H.capture(function unregisterCSSKeyframes(arg1, arg2) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_ReanimatedModule = value4.ReanimatedModule;
      const get_unregisterCSSKeyframes = get_ReanimatedModule.unregisterCSSKeyframes;
      Reflect.apply(get_unregisterCSSKeyframes, get_ReanimatedModule, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F7113 · applyCSSAnimations
  function make7113(env) {
    return H.capture(function applyCSSAnimations(arg1, arg2, arg3) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_ReanimatedModule = value4.ReanimatedModule;
      const get_applyCSSAnimations = get_ReanimatedModule.applyCSSAnimations;
      Reflect.apply(get_applyCSSAnimations, get_ReanimatedModule, [arg1, arg2, arg3]);
      return void 0;
    }, env);
  }

  // F7114 · unregisterCSSAnimations
  function make7114(env) {
    return H.capture(function unregisterCSSAnimations(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_ReanimatedModule = value4.ReanimatedModule;
      const get_unregisterCSSAnimations = get_ReanimatedModule.unregisterCSSAnimations;
      Reflect.apply(get_unregisterCSSAnimations, get_ReanimatedModule, [arg1]);
      return void 0;
    }, env);
  }

  // F7115 · runCSSTransition
  function make7115(env) {
    return H.capture(function runCSSTransition(arg1, arg2, arg3) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_ReanimatedModule = value4.ReanimatedModule;
      const get_runCSSTransition = get_ReanimatedModule.runCSSTransition;
      Reflect.apply(get_runCSSTransition, get_ReanimatedModule, [arg1, arg2, arg3]);
      return void 0;
    }, env);
  }

  // F7116 · unregisterCSSTransition
  function make7116(env) {
    return H.capture(function unregisterCSSTransition(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_ReanimatedModule = value4.ReanimatedModule;
      const get_unregisterCSSTransition = get_ReanimatedModule.unregisterCSSTransition;
      Reflect.apply(get_unregisterCSSTransition, get_ReanimatedModule, [arg1]);
      return void 0;
    }, env);
  }

  // F7117 · registerPseudoStyles
  function make7117(env) {
    return H.capture(function registerPseudoStyles(arg1, arg2) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_ReanimatedModule = value4.ReanimatedModule;
      const get_registerPseudoStyles = get_ReanimatedModule.registerPseudoStyles;
      Reflect.apply(get_registerPseudoStyles, get_ReanimatedModule, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F7118 · unregisterPseudoStyles
  function make7118(env) {
    return H.capture(function unregisterPseudoStyles(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_ReanimatedModule = value4.ReanimatedModule;
      const get_unregisterPseudoStyles = get_ReanimatedModule.unregisterPseudoStyles;
      Reflect.apply(get_unregisterPseudoStyles, get_ReanimatedModule, [arg1]);
      return void 0;
    }, env);
  }

  return make816(void 0);
};
