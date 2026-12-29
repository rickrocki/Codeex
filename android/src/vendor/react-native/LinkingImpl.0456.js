// Metro 456 · LinkingImpl
module.exports = function(H) {
  // F457
  function make457(env) {
    return H.capture(function module456(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = H.scope(env);
      r7 = metroRequire;
      r2 = exports;
      r4 = dependencies;
      r3 = globalThis;
      r8 = H.globalValue("Object");
      r6 = r8.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r6, r8, [r2, r5, r3]);
      r0 = void 0;
      r2.default = r0;
      r3 = r4[0];
      r6 = Reflect.apply(r7, r0, [r3]);
      r5 = r6.default;
      r3 = r4[1];
      r3 = Reflect.apply(r7, r0, [r3]);
      r3 = Reflect.apply(r5, r6, [r3]);
      r5 = r4[0];
      r8 = Reflect.apply(r7, r0, [r5]);
      r6 = r8.default;
      r5 = r4[2];
      r5 = Reflect.apply(r7, r0, [r5]);
      r5 = Reflect.apply(r6, r8, [r5]);
      r5 = r4[0];
      r8 = Reflect.apply(r7, r0, [r5]);
      r6 = r8.default;
      r5 = r4[3];
      r5 = Reflect.apply(r7, r0, [r5]);
      r5 = Reflect.apply(r6, r8, [r5]);
      r1[0] = r5;
      r5 = r4[0];
      r8 = Reflect.apply(r7, r0, [r5]);
      r6 = r8.default;
      r5 = r4[4];
      r5 = Reflect.apply(r7, r0, [r5]);
      r5 = Reflect.apply(r6, r8, [r5]);
      r5 = r4[0];
      r8 = Reflect.apply(r7, r0, [r5]);
      r6 = r8.default;
      r5 = r4[5];
      r5 = Reflect.apply(r7, r0, [r5]);
      r5 = Reflect.apply(r6, r8, [r5]);
      r1[1] = r5;
      r5 = r4[0];
      r6 = Reflect.apply(r7, r0, [r5]);
      r5 = r6.default;
      r4 = r4[6];
      r4 = Reflect.apply(r7, r0, [r4]);
      r4 = Reflect.apply(r5, r6, [r4]);
      r1[2] = r4;
      r4 = r3.default;
      r4 = H.derived(make5479(r1), r4); r3 = r4.prototype;
      r6 = r3;
      r5 = "addEventListener";
      r3 = make5480(r0);
      H.own(r6, r5, r3, false);
      r5 = "openURL";
      r3 = make5481(r1);
      H.own(r6, r5, r3, false);
      r5 = "canOpenURL";
      r3 = make5482(r1);
      H.own(r6, r5, r3, false);
      r5 = "openSettings";
      r3 = make5483(r1);
      H.own(r6, r5, r3, false);
      r5 = "getInitialURL";
      r3 = make5484(r1);
      H.own(r6, r5, r3, false);
      r5 = "sendIntent";
      r3 = make5485(r1);
      H.own(r6, r5, r3, false);
      r5 = "_validateURL";
      r3 = make5486(r1);
      H.own(r6, r5, r3, false);
      r1[3] = r4;
      r1 = H.proto(r4);
      r3 = void 0;
      r12 = r3;
      r11 = void 0;
      r1 = Reflect.construct(r1, [r11], r4);
      r4 = H.EMPTY;
      if (r4 !== H.EMPTY) H.invalid('Repeated super call');
      r1 = H.isObject(r1) ? r1 : r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F5479 · LinkingImpl
  function make5479(env) {
    return H.capture(function LinkingImpl() {
      "use strict";
      const get_target = new.target;
      const value = env[3];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [void 0], get_target);
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      return H.isObject(value3) ? value3 : void 0;
    }, env);
  }

  // F5480 · addEventListener
  function make5480(env) {
    return H.capture(function addEventListener(arg1, arg2) {
      "use strict";
      const get_addListener = this.addListener;
      return Reflect.apply(get_addListener, this, [arg1, arg2]);
    }, env);
  }

  // F5481 · openURL
  function make5481(env) {
    return H.capture(function openURL(arg1) {
      "use strict";
      const get__validateURL = this._validateURL;
      Reflect.apply(get__validateURL, this, [arg1]);
      const value = env[2];
      const get_default = value.default;
      const value2 = env[0];
      const get_default2 = value2.default;
      const value3 = get_default(get_default2);
      const get_openURL = value3.openURL;
      return Reflect.apply(get_openURL, value3, [arg1]);
    }, env);
  }

  // F5482 · canOpenURL
  function make5482(env) {
    return H.capture(function canOpenURL(arg1) {
      "use strict";
      const get__validateURL = this._validateURL;
      Reflect.apply(get__validateURL, this, [arg1]);
      const value = env[2];
      const get_default = value.default;
      const value2 = env[0];
      const get_default2 = value2.default;
      const value3 = get_default(get_default2);
      const get_canOpenURL = value3.canOpenURL;
      return Reflect.apply(get_canOpenURL, value3, [arg1]);
    }, env);
  }

  // F5483 · openSettings
  function make5483(env) {
    return H.capture(function openSettings() {
      "use strict";
      const value = env[2];
      const get_default = value.default;
      const value2 = env[0];
      const get_default2 = value2.default;
      const value3 = get_default(get_default2);
      const get_openSettings = value3.openSettings;
      return Reflect.apply(get_openSettings, value3, []);
    }, env);
  }

  // F5484 · getInitialURL
  function make5484(env) {
    return H.capture(function getInitialURL() {
      "use strict";
      const value = env[2];
      const get_default = value.default;
      const value2 = env[0];
      const get_default2 = value2.default;
      const value3 = get_default(get_default2);
      const get_getInitialURL = value3.getInitialURL;
      return Reflect.apply(get_getInitialURL, value3, []);
    }, env);
  }

  // F5485 · sendIntent
  function make5485(env) {
    return H.capture(function sendIntent(arg1, arg2) {
      "use strict";
      const value = env[2];
      const get_default = value.default;
      const value2 = env[0];
      const get_default2 = value2.default;
      const value3 = get_default(get_default2);
      const get_sendIntent = value3.sendIntent;
      return Reflect.apply(get_sendIntent, value3, [arg1, arg2]);
    }, env);
  }

  // F5486 · _validateURL
  function make5486(env) {
    return H.capture(function _validateURL(arg1) {
      "use strict";
      const value = env[1];
      const get_default = value.default;
      const value2 = "Invalid URL: should be a string. Was: " + arg1;
      const value3 = typeof arg1 === "string";
      get_default(value3, value2);
      const get_default2 = value.default;
      get_default2(arg1, "Invalid URL: cannot be empty");
      return void 0;
    }, env);
  }

  return make457(void 0);
};
