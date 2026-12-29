// Metro 91 · currentlyFocusedInput
module.exports = function(H) {
  // F92
  function make92(env) {
    return H.capture(function module91(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      Reflect.apply(get_default, imported, [imported2]);
      scope[2] = null;
      const global_Set = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[3] = value5;
      const value6 = {currentlyFocusedInput: null, focusInput: null, blurInput: null, currentlyFocusedField: null, focusField: null, blurField: null, focusTextInput: null, blurTextInput: null, registerInput: null, unregisterInput: null, isTextInput: null};
      value6.currentlyFocusedInput = make3917(scope);
      value6.focusInput = make3919(scope);
      value6.blurInput = make3920(scope);
      value6.currentlyFocusedField = make3918(scope);
      value6.focusField = make3921(void 0);
      value6.blurField = make3922(void 0);
      value6.focusTextInput = make3923(scope);
      value6.blurTextInput = make3924(scope);
      value6.registerInput = make3925(scope);
      value6.unregisterInput = make3926(scope);
      value6.isTextInput = make3927(scope);
      exports.default = value6;
      return void 0;
    }, env);
  }

  // F3917 · currentlyFocusedInput
  function make3917(env) {
    return H.capture(function currentlyFocusedInput() {
      return env[2];
    }, env);
  }

  // F3918 · currentlyFocusedField
  function make3918(env) {
    return H.capture(function currentlyFocusedField() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_findNodeHandle = value4.findNodeHandle;
      const value5 = env[2];
      return Reflect.apply(get_findNodeHandle, value4, [value5]);
    }, env);
  }

  // F3919 · focusInput
  function make3919(env) {
    return H.capture(function focusInput(arg1) {
      var r0, r1, r2, r3;
      r2 = env;
      r1 = arg1;
      r3 = r2[2];
      if (!(r3 === r1)) {
        r0 = null;
        if (!(r1 == r0)) {
          r2[2] = r1;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3920 · blurInput
  function make3920(env) {
    return H.capture(function blurInput(arg1) {
      var r0, r1, r2, r3;
      r1 = env;
      r2 = arg1;
      r3 = r1[2];
      if (!(!(r3 === r2))) {
        r0 = null;
        if (!(r2 == r0)) {
          r1[2] = r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3921 · focusField
  function make3921(env) {
    return H.capture(function focusField(arg1) {
      return void 0;
    }, env);
  }

  // F3922 · blurField
  function make3922(env) {
    return H.capture(function blurField(arg1) {
      return void 0;
    }, env);
  }

  // F3923 · focusTextInput
  function make3923(env) {
    return H.capture(function focusTextInput(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      if (!(typeof r5 === "number")) {
        r1 = null;
        if (!(r5 == r1)) {
          r3 = env;
          r4 = r3[2];
          r0 = r4 !== r5;
          if (r0) {
            r6 = r5.currentProps;
            r2 = r6 == r1;
            r4 = void 0;
            if (!(r2)) {
              r4 = r6.editable;
            }
            r2 = false;
            r0 = r4 !== r2;
          }
          if (!(r0)) {
            r0 = void 0;
            return r0;
          }
          r4 = r3[2];
          if (!(r4 === r5)) {
            if (!(r5 == r1)) {
              r3[2] = r5;
            }
          }
          r4 = r3[0];
          r3 = r3[1];
          r3 = r3[3];
          r1 = void 0;
          r3 = Reflect.apply(r4, r1, [r3]);
          r4 = r3.Commands;
          r3 = r4.focus;
          r3 = Reflect.apply(r3, r4, [r5]);
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F3924 · blurTextInput
  function make3924(env) {
    return H.capture(function blurTextInput(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      if (!(typeof r3 === "number")) {
        r1 = env;
        r2 = r1[2];
        if (!(!(r2 === r3))) {
          r0 = null;
          if (!(r3 == r0)) {
            r2 = r1[2];
            if (!(!(r2 === r3))) {
              if (!(r3 == r0)) {
                r1[2] = r0;
              }
            }
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[3];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r2 = r1.Commands;
            r1 = r2.blur;
            r1 = Reflect.apply(r1, r2, [r3]);
          }
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3925 · registerInput
  function make3925(env) {
    return H.capture(function registerInput(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      if (!(typeof r3 === "number")) {
        r1 = env;
        r2 = r1[3];
        r1 = r2.add;
        r1 = Reflect.apply(r1, r2, [r3]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3926 · unregisterInput
  function make3926(env) {
    return H.capture(function unregisterInput(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      if (!(typeof r3 === "number")) {
        r1 = env;
        r2 = r1[3];
        r1 = r2.delete;
        r1 = Reflect.apply(r1, r2, [r3]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3927 · isTextInput
  function make3927(env) {
    return H.capture(function isTextInput(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      if (!(typeof r3 === "number")) {
        r1 = env;
        r2 = r1[3];
        r1 = r2.has;
        r1 = Reflect.apply(r1, r2, [r3]);
        return r1;
      }
      r0 = false;
      return r0;
    }, env);
  }

  return make92(void 0);
};
