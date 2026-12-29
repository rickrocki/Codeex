// Metro 362 · KeyboardImpl
module.exports = function(H) {
  // F363
  function make363(env) {
    return H.capture(function module362(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = H.scope(env);
      r8 = metroRequire;
      r3 = exports;
      r2 = dependencies;
      r5 = globalThis;
      r9 = H.globalValue("Object");
      r7 = r9.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r7, r9, [r3, r6, r5]);
      r0 = void 0;
      r3.default = r0;
      r5 = r2[0];
      r7 = Reflect.apply(r8, r0, [r5]);
      r6 = r7.default;
      r5 = r2[1];
      r5 = Reflect.apply(r8, r0, [r5]);
      r5 = Reflect.apply(r6, r7, [r5]);
      r4[0] = r5;
      r6 = r2[0];
      r9 = Reflect.apply(r8, r0, [r6]);
      r7 = r9.default;
      r6 = r2[2];
      r6 = Reflect.apply(r8, r0, [r6]);
      r6 = Reflect.apply(r7, r9, [r6]);
      r4[1] = r6;
      r6 = r2[0];
      r9 = Reflect.apply(r8, r0, [r6]);
      r7 = r9.default;
      r6 = r2[3];
      r6 = Reflect.apply(r8, r0, [r6]);
      r6 = Reflect.apply(r7, r9, [r6]);
      r4[2] = r6;
      r6 = r2[0];
      r9 = Reflect.apply(r8, r0, [r6]);
      r7 = r9.default;
      r6 = r2[4];
      r6 = Reflect.apply(r8, r0, [r6]);
      r6 = Reflect.apply(r7, r9, [r6]);
      r6 = r2[0];
      r7 = Reflect.apply(r8, r0, [r6]);
      r6 = r7.default;
      r2 = r2[5];
      r2 = Reflect.apply(r8, r0, [r2]);
      r2 = Reflect.apply(r6, r7, [r2]);
      r2 = make5288(r4); r6 = r2.prototype;
      r7 = r6;
      r8 = "addListener";
      r6 = make5289(r0);
      H.own(r7, r8, r6, false);
      r8 = "removeAllListeners";
      r6 = make5290(r0);
      H.own(r7, r8, r6, false);
      r8 = "dismiss";
      r6 = make5291(r4);
      H.own(r7, r8, r6, false);
      r8 = "isVisible";
      r6 = make5292(r0);
      H.own(r7, r8, r6, false);
      r8 = "metrics";
      r6 = make5293(r0);
      H.own(r7, r8, r6, false);
      r6 = "scheduleLayoutAnimation";
      r4 = make5294(r4);
      H.own(r7, r6, r4, false);
      r4 = H.scope(env);
      r2 = r2.prototype;
      r2 = H.objectOf(r2);
      r4[0] = r2;
      r5 = r5.default;
      r6 = void 0;
      r12 = null;
      r13 = r6;
      r5 = Reflect.construct(r5, [r12]);
      r5 = H.isObject(r5) ? r5 : r6;
      H.own(r2, "_emitter", r5);
      r7 = r2.addListener;
      r6 = "keyboardDidShow";
      r5 = make19821(r4);
      r5 = Reflect.apply(r7, r2, [r6, r5]);
      r6 = r2.addListener;
      r5 = "keyboardDidHide";
      r4 = make19822(r4);
      r4 = Reflect.apply(r6, r2, [r5, r4]);
      r3.default = r2;
      return r0;
    }, env);
  }

  // F5288 · KeyboardImpl
  function make5288(env) {
    return H.capture(function KeyboardImpl() {
      "use strict";
      const scope = H.scope(null);
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      scope[0] = value;
      const value2 = env[0];
      const get_default = value2.default;
      const value3 = Reflect.construct(get_default, [null]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      H.own(value, "_emitter", value4);
      const get_addListener = value.addListener;
      const value5 = make19821(scope);
      Reflect.apply(get_addListener, value, ["keyboardDidShow", value5]);
      const get_addListener2 = value.addListener;
      const value6 = make19822(scope);
      Reflect.apply(get_addListener2, value, ["keyboardDidHide", value6]);
      return value;
    }, env);
  }

  // F5289 · addListener
  function make5289(env) {
    return H.capture(function addListener(arg1, arg2, arg3) {
      "use strict";
      const get__emitter = this._emitter;
      const get_addListener = get__emitter.addListener;
      return Reflect.apply(get_addListener, get__emitter, [arg1, arg2]);
    }, env);
  }

  // F5290 · removeAllListeners
  function make5290(env) {
    return H.capture(function removeAllListeners(arg1) {
      "use strict";
      const get__emitter = this._emitter;
      const get_removeAllListeners = get__emitter.removeAllListeners;
      Reflect.apply(get_removeAllListeners, get__emitter, [arg1]);
      return void 0;
    }, env);
  }

  // F5291 · dismiss
  function make5291(env) {
    return H.capture(function dismiss() {
      "use strict";
      const value = env[2];
      const get_default = value.default;
      get_default();
      return void 0;
    }, env);
  }

  // F5292 · isVisible
  function make5292(env) {
    return H.capture(function isVisible() {
      "use strict";
      const get__currentlyShowing = this._currentlyShowing;
      const value = !get__currentlyShowing;
      return !value;
    }, env);
  }

  // F5293 · metrics
  function make5293(env) {
    return H.capture(function metrics() {
      "use strict";
      var r0, r1, r2;
      r1 = this;
      r2 = r1._currentlyShowing;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.endCoordinates;
      }
      return r1;
    }, env);
  }

  // F5294 · scheduleLayoutAnimation
  function make5294(env) {
    return H.capture(function scheduleLayoutAnimation(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r6 = r2.duration;
      r8 = r2.easing;
      r1 = null;
      if (!(r6 == r1)) {
        r0 = 0;
        if (!(r6 === r0)) {
          r2 = env;
          r7 = r2[1];
          r4 = r7.default;
          r3 = r4.configureNext;
          r2 = {duration: null, update: null};
          r2.duration = r6;
          r5 = {duration: null, type: null};
          r5.duration = r6;
          r6 = r8 != r1;
          if (r6) {
            r7 = r7.default;
            r7 = r7.Types;
            r6 = r7[r8];
          }
          if (!(r6)) {
            r6 = "keyboard";
          }
          r5.type = r6;
          r2.update = r5;
          r2 = Reflect.apply(r3, r4, [r2]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F19821
  function make19821(env) {
    return H.capture(function fn19821(arg1) {
      "use strict";
      const value = env[0];
      value._currentlyShowing = arg1;
      return void 0;
    }, env);
  }

  // F19822
  function make19822(env) {
    return H.capture(function fn19822(arg1) {
      "use strict";
      const value = env[0];
      value._currentlyShowing = null;
      return void 0;
    }, env);
  }

  return make363(void 0);
};
