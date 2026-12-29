// Metro 1576 · MountRegistry
module.exports = function(H) {
  // F1577
  function make1577(env) {
    return H.capture(function module1576(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MountRegistry = void 0;
      const fn_MountRegistry = make11409(void 0);
      const fn_addMountListener = make11410(void 0);
      H.own(fn_MountRegistry, "addMountListener", fn_addMountListener, false);
      const fn_addUnmountListener = make11411(void 0);
      H.own(fn_MountRegistry, "addUnmountListener", fn_addUnmountListener, false);
      const fn_gestureHandlerWillMount = make11412(void 0);
      H.own(fn_MountRegistry, "gestureHandlerWillMount", fn_gestureHandlerWillMount, false);
      const fn_gestureHandlerWillUnmount = make11413(void 0);
      H.own(fn_MountRegistry, "gestureHandlerWillUnmount", fn_gestureHandlerWillUnmount, false);
      const fn_gestureWillMount = make11414(void 0);
      H.own(fn_MountRegistry, "gestureWillMount", fn_gestureWillMount, false);
      const fn_gestureWillUnmount = make11415(void 0);
      H.own(fn_MountRegistry, "gestureWillUnmount", fn_gestureWillUnmount, false);
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      H.own(fn_MountRegistry, "mountListeners", value3);
      const global_Set2 = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      H.own(fn_MountRegistry, "unmountListeners", value5);
      exports.MountRegistry = fn_MountRegistry;
      return void 0;
    }, env);
  }

  // F11409 · MountRegistry
  function make11409(env) {
    return H.capture(function MountRegistry() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      return H.objectOf(get_prototype);
    }, env);
  }

  // F11410 · addMountListener
  function make11410(env) {
    return H.capture(function addMountListener(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[1] = this;
      scope[0] = arg1;
      const get_mountListeners = this.mountListeners;
      const get_add = get_mountListeners.add;
      Reflect.apply(get_add, get_mountListeners, [arg1]);
      return make23132(scope);
    }, env);
  }

  // F11411 · addUnmountListener
  function make11411(env) {
    return H.capture(function addUnmountListener(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[1] = this;
      scope[0] = arg1;
      const get_unmountListeners = this.unmountListeners;
      const get_add = get_unmountListeners.add;
      Reflect.apply(get_add, get_unmountListeners, [arg1]);
      return make23133(scope);
    }, env);
  }

  // F11412 · gestureHandlerWillMount
  function make11412(env) {
    return H.capture(function gestureHandlerWillMount(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_mountListeners = this.mountListeners;
      const get_forEach = get_mountListeners.forEach;
      const value = make23134(scope);
      Reflect.apply(get_forEach, get_mountListeners, [value]);
      return void 0;
    }, env);
  }

  // F11413 · gestureHandlerWillUnmount
  function make11413(env) {
    return H.capture(function gestureHandlerWillUnmount(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_unmountListeners = this.unmountListeners;
      const get_forEach = get_unmountListeners.forEach;
      const value = make23135(scope);
      Reflect.apply(get_forEach, get_unmountListeners, [value]);
      return void 0;
    }, env);
  }

  // F11414 · gestureWillMount
  function make11414(env) {
    return H.capture(function gestureWillMount(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_mountListeners = this.mountListeners;
      const get_forEach = get_mountListeners.forEach;
      const value = make23136(scope);
      Reflect.apply(get_forEach, get_mountListeners, [value]);
      return void 0;
    }, env);
  }

  // F11415 · gestureWillUnmount
  function make11415(env) {
    return H.capture(function gestureWillUnmount(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_unmountListeners = this.unmountListeners;
      const get_forEach = get_unmountListeners.forEach;
      const value = make23137(scope);
      Reflect.apply(get_forEach, get_unmountListeners, [value]);
      return void 0;
    }, env);
  }

  // F23132
  function make23132(env) {
    return H.capture(function fn23132() {
      "use strict";
      const value = env[1];
      const get_mountListeners = value.mountListeners;
      const get_delete = get_mountListeners.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, get_mountListeners, [value2]);
      return void 0;
    }, env);
  }

  // F23133
  function make23133(env) {
    return H.capture(function fn23133() {
      "use strict";
      const value = env[1];
      const get_unmountListeners = value.unmountListeners;
      const get_delete = get_unmountListeners.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, get_unmountListeners, [value2]);
      return void 0;
    }, env);
  }

  // F23134
  function make23134(env) {
    return H.capture(function fn23134(arg1) {
      "use strict";
      const value = env[0];
      return arg1(value);
    }, env);
  }

  // F23135
  function make23135(env) {
    return H.capture(function fn23135(arg1) {
      "use strict";
      const value = env[0];
      return arg1(value);
    }, env);
  }

  // F23136
  function make23136(env) {
    return H.capture(function fn23136(arg1) {
      "use strict";
      const value = env[0];
      return arg1(value);
    }, env);
  }

  // F23137
  function make23137(env) {
    return H.capture(function fn23137(arg1) {
      "use strict";
      const value = env[0];
      return arg1(value);
    }, env);
  }

  return make1577(void 0);
};
