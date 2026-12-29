// Metro 63 · isProfilingRenderer
module.exports = function(H) {
  // F64
  function make64(env) {
    return H.capture(function module63(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.dispatchCommand = void 0;
      exports.findHostInstance_DEPRECATED = void 0;
      exports.findNodeHandle = void 0;
      exports.getNodeFromInternalInstanceHandle = void 0;
      exports.getPublicInstanceFromInternalInstanceHandle = void 0;
      exports.getPublicInstanceFromRootTag = void 0;
      exports.isChildPublicInstance = void 0;
      exports.isProfilingRenderer = make3381(void 0);
      exports.renderElement = make3380(scope);
      exports.sendAccessibilityEvent = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      Reflect.apply(get_default2, imported3, [imported4]);
      const get_default3 = value4.default;
      const get_dispatchCommand = get_default3.dispatchCommand;
      exports.dispatchCommand = get_dispatchCommand;
      const get_default4 = value4.default;
      const get_findHostInstance_DEPRECATED = get_default4.findHostInstance_DEPRECATED;
      exports.findHostInstance_DEPRECATED = get_findHostInstance_DEPRECATED;
      const get_default5 = value4.default;
      const get_findNodeHandle = get_default5.findNodeHandle;
      exports.findNodeHandle = get_findNodeHandle;
      const get_default6 = value4.default;
      const get_sendAccessibilityEvent = get_default6.sendAccessibilityEvent;
      exports.sendAccessibilityEvent = get_sendAccessibilityEvent;
      const get_default7 = value4.default;
      const get_isChildPublicInstance = get_default7.isChildPublicInstance;
      exports.isChildPublicInstance = get_isChildPublicInstance;
      const get_default8 = value4.default;
      const get_getNodeFromInternalInstanceHandle = get_default8.getNodeFromInternalInstanceHandle;
      exports.getNodeFromInternalInstanceHandle = get_getNodeFromInternalInstanceHandle;
      const get_default9 = value4.default;
      const get_getPublicInstanceFromInternalInstanceHandl = get_default9.getPublicInstanceFromInternalInstanceHandle;
      exports.getPublicInstanceFromInternalInstanceHandle = get_getPublicInstanceFromInternalInstanceHandl;
      const get_default10 = value4.default;
      const get_getPublicInstanceFromRootTag = get_default10.getPublicInstanceFromRootTag;
      exports.getPublicInstanceFromRootTag = get_getPublicInstanceFromRootTag;
      return void 0;
    }, env);
  }

  // F3380 · renderElement
  function make3380(env) {
    return H.capture(function renderElement(arg1) {
      const get_element = arg1.element;
      const get_rootTag = arg1.rootTag;
      const value = env[2];
      const get_default = value.default;
      const get_render = get_default.render;
      const global_Number = H.globalValue("Number");
      const value2 = global_Number(get_rootTag);
      const value3 = {onCaughtError: null, onUncaughtError: null, onRecoverableError: null};
      const value4 = env[0];
      const value5 = env[1];
      const value6 = value5[4];
      const value7 = value4(value6);
      const get_onCaughtError = value7.onCaughtError;
      value3.onCaughtError = get_onCaughtError;
      const value8 = value5[4];
      const value9 = value4(value8);
      const get_onUncaughtError = value9.onUncaughtError;
      value3.onUncaughtError = get_onUncaughtError;
      const value10 = value5[4];
      const value11 = value4(value10);
      const get_onRecoverableError = value11.onRecoverableError;
      value3.onRecoverableError = get_onRecoverableError;
      Reflect.apply(get_render, get_default, [get_element, value2, null, true, value3]);
      return void 0;
    }, env);
  }

  // F3381 · isProfilingRenderer
  function make3381(env) {
    return H.capture(function isProfilingRenderer() {
      const global_Boolean = H.globalValue("Boolean");
      return global_Boolean(false);
    }, env);
  }

  return make64(void 0);
};
