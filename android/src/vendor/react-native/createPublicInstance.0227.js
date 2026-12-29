// Metro 227 · createPublicInstance
module.exports = function(H) {
  // F228
  function make228(env) {
    return H.capture(function module227(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createPublicInstance = make4563(scope);
      exports.createPublicRootInstance = make4562(scope);
      exports.createPublicTextInstance = make4564(scope);
      exports.getInternalInstanceHandleFromPublicInstance = make4567(void 0);
      exports.getNativeTagFromPublicInstance = make4565(void 0);
      exports.getNodeFromPublicInstance = make4566(scope);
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
      const value8 = dependencies[2];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[2] = value10;
      const value11 = dependencies[0];
      const imported7 = metroRequire(value11);
      const get_default4 = imported7.default;
      const value12 = dependencies[5];
      const imported8 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[3] = value13;
      return void 0;
    }, env);
  }

  // F4562 · createPublicRootInstance
  function make4562(env) {
    return H.capture(function createPublicRootInstance(arg1) {
      const value = env[0];
      const get_createReactNativeDocument = value.createReactNativeDocument;
      return get_createReactNativeDocument(arg1);
    }, env);
  }

  // F4563 · createPublicInstance
  function make4563(env) {
    return H.capture(function createPublicInstance(arg1, arg2, arg3, arg4) {
      const value = env[1];
      const get_default = value.default;
      const value2 = Reflect.construct(get_default, [arg1, arg2, arg3, arg4]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F4564 · createPublicTextInstance
  function make4564(env) {
    return H.capture(function createPublicTextInstance(arg1, arg2) {
      const value = env[2];
      const get_default = value.default;
      const value2 = Reflect.construct(get_default, [arg1, arg2]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F4565 · getNativeTagFromPublicInstance
  function make4565(env) {
    return H.capture(function getNativeTagFromPublicInstance(arg1) {
      return arg1.__nativeTag;
    }, env);
  }

  // F4566 · getNodeFromPublicInstance
  function make4566(env) {
    return H.capture(function getNodeFromPublicInstance(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r2 = r1.__internalInstanceHandle;
      r0 = null;
      if (!(r2 == r0)) {
        r2 = env;
        r3 = r2[3];
        r2 = r3.getNodeFromInternalInstanceHandle;
        r1 = r1.__internalInstanceHandle;
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      return r0;
    }, env);
  }

  // F4567 · getInternalInstanceHandleFromPublicInstance
  function make4567(env) {
    return H.capture(function getInternalInstanceHandleFromPublicInstance(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1._internalInstanceHandle;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = r1.__internalInstanceHandle;
        return r2;
      }
      r1 = r1._internalInstanceHandle;
      return r1;
    }, env);
  }

  return make228(void 0);
};
