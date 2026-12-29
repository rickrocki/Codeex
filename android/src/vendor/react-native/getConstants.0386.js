// Metro 386 · getConstants
module.exports = function(H) {
  // F387
  function make387(env) {
    return H.capture(function module386(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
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
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const get_getEnforcing = value4.getEnforcing;
      const value5 = Reflect.apply(get_getEnforcing, value4, ["StatusBarManager"]);
      scope[0] = value5;
      scope[1] = null;
      const value6 = {getConstants: null, getHeight: null, addListener: null, removeListeners: null, setStyle: null, setHidden: null, getVerticalBarEdge: null};
      value6.getConstants = make5344(scope);
      value6.getHeight = make5345(scope);
      value6.addListener = make5346(scope);
      value6.removeListeners = make5347(scope);
      value6.setStyle = make5348(scope);
      value6.setHidden = make5349(scope);
      value6.getVerticalBarEdge = make5350(scope);
      exports.default = value6;
      return void 0;
    }, env);
  }

  // F5344 · getConstants
  function make5344(env) {
    return H.capture(function getConstants() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[1];
      r0 = null;
      if (!(!(r2 == r0))) {
        r3 = r1[0];
        r2 = r3.getConstants;
        r2 = Reflect.apply(r2, r3, []);
        r1[1] = r2;
      }
      r1 = r1[1];
      return r1;
    }, env);
  }

  // F5345 · getHeight
  function make5345(env) {
    return H.capture(function getHeight(arg1) {
      const value = env[0];
      const get_getHeight = value.getHeight;
      Reflect.apply(get_getHeight, value, [arg1]);
      return void 0;
    }, env);
  }

  // F5346 · addListener
  function make5346(env) {
    return H.capture(function addListener(arg1) {
      const value = env[0];
      const get_addListener = value.addListener;
      Reflect.apply(get_addListener, value, [arg1]);
      return void 0;
    }, env);
  }

  // F5347 · removeListeners
  function make5347(env) {
    return H.capture(function removeListeners(arg1) {
      const value = env[0];
      const get_removeListeners = value.removeListeners;
      Reflect.apply(get_removeListeners, value, [arg1]);
      return void 0;
    }, env);
  }

  // F5348 · setStyle
  function make5348(env) {
    return H.capture(function setStyle(arg1, arg2) {
      const value = env[0];
      const get_setStyle = value.setStyle;
      Reflect.apply(get_setStyle, value, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F5349 · setHidden
  function make5349(env) {
    return H.capture(function setHidden(arg1, arg2) {
      const value = env[0];
      const get_setHidden = value.setHidden;
      Reflect.apply(get_setHidden, value, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F5350 · getVerticalBarEdge
  function make5350(env) {
    return H.capture(function getVerticalBarEdge() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r4 = r2[0];
      r3 = r4.getVerticalBarEdge;
      r0 = null;
      r1 = r3 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = Reflect.apply(r3, r4, []);
      }
      if (!(!(r2 == r0))) {
        r2 = null;
      }
      return r2;
    }, env);
  }

  return make387(void 0);
};
