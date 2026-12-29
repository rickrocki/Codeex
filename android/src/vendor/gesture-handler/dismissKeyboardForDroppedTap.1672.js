// Metro 1672 · dismissKeyboardForDroppedTap
module.exports = function(H) {
  // F1673
  function make1673(env) {
    return H.capture(function module1672(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.JSResponderContext = void 0;
      exports.dismissKeyboardForDroppedTap = make11726(scope);
      exports.isKeyboardDismissingTap = make11725(scope);
      exports.setKeyboardVisibility = make11724(scope);
      exports.updateResponderEventValue = make11723(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[0] = imported3;
      const get_createContext = value4.createContext;
      const value6 = Reflect.apply(get_createContext, value4, [null]);
      exports.JSResponderContext = value6;
      scope[1] = false;
      scope[2] = false;
      return void 0;
    }, env);
  }

  // F11723 · updateResponderEventValue
  function make11723(env) {
    return H.capture(function updateResponderEventValue(arg1, arg2) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r0 = null;
      r1 = r2 == r0;
      r0 = void 0;
      r3 = void 0;
      if (!(r1)) {
        r3 = r2.isRNGHResponderEvent;
      }
      if (r3) {
        r2 = arg2;
        r3.current = r2;
      }
      return r0;
    }, env);
  }

  // F11724 · setKeyboardVisibility
  function make11724(env) {
    return H.capture(function setKeyboardVisibility(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = arg1;
      r3[1] = r2;
      if (r2) {
        r4 = r3[0];
        r4 = r4.TextInput;
        r6 = r4.State;
        r5 = r6.currentlyFocusedInput;
        r0 = null;
        r1 = r5 == r0;
        r4 = void 0;
        if (!(r1)) {
          r4 = Reflect.apply(r5, r6, []);
        }
        r2 = r4 != r0;
      }
      r3[2] = r2;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F11725 · isKeyboardDismissingTap
  function make11725(env) {
    return H.capture(function isKeyboardDismissingTap(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r0 = null;
      if (!(r2 == r0)) {
        r4 = r2.keyboardShouldPersistTaps;
        r2 = !r4;
        if (r4) {
          r3 = "never";
          r2 = r4 === r3;
        }
        r4 = env;
        if (r2) {
          r2 = r4[1];
        }
        if (r2) {
          r3 = r4[2];
          if (!(r3)) {
            r4 = r4[0];
            r4 = r4.TextInput;
            r6 = r4.State;
            r5 = r6.currentlyFocusedInput;
            r1 = r5 == r0;
            r4 = void 0;
            if (!(r1)) {
              r4 = Reflect.apply(r5, r6, []);
            }
            r3 = r4 != r0;
          }
          r2 = r3;
        }
        return r2;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F11726 · dismissKeyboardForDroppedTap
  function make11726(env) {
    return H.capture(function dismissKeyboardForDroppedTap() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r3 = r3[0];
      r4 = r3.TextInput;
      r6 = r4.State;
      r4 = r6.currentlyFocusedInput;
      r0 = null;
      r2 = r4 == r0;
      r1 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r5 = Reflect.apply(r4, r6, []);
      }
      if (!(r5 == r0)) {
        r3 = r3.TextInput;
        r4 = r3.State;
        r3 = r4.blurTextInput;
        r3 = Reflect.apply(r3, r4, [r5]);
      }
      return r1;
    }, env);
  }

  return make1673(void 0);
};
