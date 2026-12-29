// Metro 354 · useWrapRefWithImageAttachedCallbacks
module.exports = function(H) {
  // F355
  function make355(env) {
    return H.capture(function module354(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.unstable_getImageComponentDecorator = make5264(scope);
      exports.unstable_registerImageAttachedCallback = make5265(scope);
      exports.unstable_setImageComponentDecorator = make5263(scope);
      exports.unstable_unregisterImageAttachedCallback = make5266(scope);
      exports.useWrapRefWithImageAttachedCallbacks = make5267(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      const global_Set = H.globalValue("Set");
      const value8 = Reflect.construct(global_Set, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[3] = value9;
      return void 0;
    }, env);
  }

  // F5263 · unstable_setImageComponentDecorator
  function make5263(env) {
    return H.capture(function unstable_setImageComponentDecorator(arg1) {
      env[2] = arg1;
      return void 0;
    }, env);
  }

  // F5264 · unstable_getImageComponentDecorator
  function make5264(env) {
    return H.capture(function unstable_getImageComponentDecorator() {
      return env[2];
    }, env);
  }

  // F5265 · unstable_registerImageAttachedCallback
  function make5265(env) {
    return H.capture(function unstable_registerImageAttachedCallback(arg1) {
      const value = env[3];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return void 0;
    }, env);
  }

  // F5266 · unstable_unregisterImageAttachedCallback
  function make5266(env) {
    return H.capture(function unstable_unregisterImageAttachedCallback(arg1) {
      const value = env[3];
      const get_delete = value.delete;
      Reflect.apply(get_delete, value, [arg1]);
      return void 0;
    }, env);
  }

  // F5267 · useWrapRefWithImageAttachedCallbacks
  function make5267(env) {
    return H.capture(function useWrapRefWithImageAttachedCallbacks(arg1) {
      const value = env[1];
      const get_useCallback = value.useCallback;
      const value2 = [];
      const value3 = make19777(env);
      const value4 = get_useCallback(value3, value2);
      const value5 = env[0];
      const get_default = value5.default;
      return get_default(arg1, value4);
    }, env);
  }

  // F19777
  function make19777(env) {
    return H.capture(function fn19777(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = [];
      scope[1] = value;
      const value2 = env[3];
      const get_forEach = value2.forEach;
      const value3 = make30550(scope);
      Reflect.apply(get_forEach, value2, [value3]);
      return make30551(scope);
    }, env);
  }

  // F30550
  function make30550(env) {
    return H.capture(function fn30550(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r0 = void 0;
      r3 = arg1;
      r4 = Reflect.apply(r3, r0, [r4]);
      r1 = null;
      if (!(r4 == r1)) {
        r3 = r2[1];
        r2 = r3.push;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      return r0;
    }, env);
  }

  // F30551
  function make30551(env) {
    return H.capture(function fn30551() {
      const value = env[1];
      const get_forEach = value.forEach;
      const value2 = make35930(void 0);
      return Reflect.apply(get_forEach, value, [value2]);
    }, env);
  }

  // F35930
  function make35930(env) {
    return H.capture(function fn35930(arg1) {
      return arg1();
    }, env);
  }

  return make355(void 0);
};
