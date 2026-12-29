// Metro 84 · dispatchTrustedEvent
module.exports = function(H) {
  // F85
  function make85(env) {
    return H.capture(function module84(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EVENT_TARGET_GET_DECLARATIVE_LISTENER_KEY = void 0;
      exports.EVENT_TARGET_GET_THE_PARENT_KEY = void 0;
      exports.INTERNAL_DISPATCH_METHOD_KEY = void 0;
      exports.dispatchTrustedEvent = make3868(scope);
      exports.getEventTargetParent = make3867(scope);
      const global_Symbol = H.globalValue("Symbol");
      const value2 = global_Symbol("EventTarget[get the parent]");
      exports.EVENT_TARGET_GET_THE_PARENT_KEY = value2;
      scope[2] = value2;
      const global_Symbol2 = H.globalValue("Symbol");
      const value3 = global_Symbol2("EventTarget[get listener from props]");
      exports.EVENT_TARGET_GET_DECLARATIVE_LISTENER_KEY = value3;
      const global_Symbol3 = H.globalValue("Symbol");
      const value4 = global_Symbol3("EventTarget[dispatch]");
      exports.INTERNAL_DISPATCH_METHOD_KEY = value4;
      scope[3] = value4;
      const global_Symbol4 = H.globalValue("Symbol");
      const value5 = global_Symbol4("EventTarget[dispatch parent cache]");
      scope[4] = value5;
      return void 0;
    }, env);
  }

  // F3867 · getEventTargetParent
  function make3867(env) {
    return H.capture(function getEventTargetParent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r4 = arg1;
      r3 = r2[4];
      r1 = r4[r3];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r2 = r2[2];
        r2 = r4[r2];
        r2 = Reflect.apply(r2, r4, []);
        r4[r3] = r2;
        return r2;
      }
      return r1;
    }, env);
  }

  // F3868 · dispatchTrustedEvent
  function make3868(env) {
    return H.capture(function dispatchTrustedEvent(arg1, arg2, arg3) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_setIsTrusted = value4.setIsTrusted;
      get_setIsTrusted(arg2, true);
      const value5 = env[3];
      const value6 = arg1[value5];
      return Reflect.apply(value6, arg1, [arg2, arg3]);
    }, env);
  }

  return make85(void 0);
};
