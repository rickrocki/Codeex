// Metro 1571 · findGesture
module.exports = function(H) {
  // F1572
  function make1572(env) {
    return H.capture(function module1571(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.findGesture = make11393(scope);
      exports.findHandler = make11392(scope);
      exports.findHandlerByTestID = make11395(scope);
      exports.findOldGestureHandler = make11394(scope);
      exports.handlerIDToTag = void 0;
      exports.registerGesture = make11386(scope);
      exports.registerHandler = make11388(scope);
      exports.registerOldGestureHandler = make11389(scope);
      exports.unregisterGesture = make11387(scope);
      exports.unregisterHandler = make11391(scope);
      exports.unregisterOldGestureHandler = make11390(scope);
      const value2 = {};
      exports.handlerIDToTag = value2;
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[2] = value4;
      const global_Map2 = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map2, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[3] = value6;
      const global_Map3 = H.globalValue("Map");
      const value7 = Reflect.construct(global_Map3, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[4] = value8;
      const global_Map4 = H.globalValue("Map");
      const value9 = Reflect.construct(global_Map4, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[5] = value10;
      return void 0;
    }, env);
  }

  // F11386 · registerGesture
  function make11386(env) {
    return H.capture(function registerGesture(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[0];
      r1 = r2[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.isTestEnv;
      r1 = Reflect.apply(r1, r0, []);
      if (!(r1)) {
        return r0;
      }
      r4 = arg1;
      r1 = arg2;
      r5 = r2[2];
      r3 = r5.set;
      r3 = Reflect.apply(r3, r5, [r4, r1]);
      r3 = r1.config;
      r3 = r3.testID;
      if (r3) {
        r3 = r2[5];
        r2 = r3.set;
        r1 = r1.config;
        r1 = r1.testID;
        r1 = Reflect.apply(r2, r3, [r1, r4]);
      }
      return r0;
    }, env);
  }

  // F11387 · unregisterGesture
  function make11387(env) {
    return H.capture(function unregisterGesture(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = env;
      r4 = r6[0];
      r3 = r6[1];
      r3 = r3[0];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.isTestEnv;
      r3 = Reflect.apply(r3, r0, []);
      if (!(r3)) {
        return r0;
      }
      r5 = arg1;
      r4 = r6[2];
      r3 = r4.get;
      r3 = Reflect.apply(r3, r4, [r5]);
      r1 = null;
      r2 = r3 == r1;
      r7 = void 0;
      if (!(r2)) {
        r8 = r3.config;
        r1 = r8 == r1;
        r7 = void 0;
        if (!(r1)) {
          r7 = r8.testID;
        }
      }
      if (r7) {
        r7 = r6[5];
        r6 = r7.delete;
        r3 = r3.config;
        r3 = r3.testID;
        r3 = Reflect.apply(r6, r7, [r3]);
      }
      r3 = r4.delete;
      r3 = Reflect.apply(r3, r4, [r5]);
      return r0;
    }, env);
  }

  // F11388 · registerHandler
  function make11388(env) {
    return H.capture(function registerHandler(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r4 = arg1;
      r5 = r1[3];
      r3 = r5.set;
      r2 = arg2;
      r2 = Reflect.apply(r3, r5, [r4, r2]);
      r3 = r1[0];
      r2 = r1[1];
      r2 = r2[0];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.isTestEnv;
      r2 = Reflect.apply(r2, r0, []);
      if (r2) {
        r3 = arg3;
        if (r3) {
          r2 = r1[5];
          r1 = r2.set;
          r1 = Reflect.apply(r1, r2, [r3, r4]);
        }
      }
      return r0;
    }, env);
  }

  // F11389 · registerOldGestureHandler
  function make11389(env) {
    return H.capture(function registerOldGestureHandler(arg1, arg2) {
      const value = env[4];
      const get_set = value.set;
      Reflect.apply(get_set, value, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F11390 · unregisterOldGestureHandler
  function make11390(env) {
    return H.capture(function unregisterOldGestureHandler(arg1) {
      const value = env[4];
      const get_delete = value.delete;
      Reflect.apply(get_delete, value, [arg1]);
      return void 0;
    }, env);
  }

  // F11391 · unregisterHandler
  function make11391(env) {
    return H.capture(function unregisterHandler(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[3];
      r3 = r4.delete;
      r2 = arg1;
      r2 = Reflect.apply(r3, r4, [r2]);
      r3 = r1[0];
      r2 = r1[1];
      r2 = r2[0];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.isTestEnv;
      r2 = Reflect.apply(r2, r0, []);
      if (r2) {
        r3 = arg2;
        if (r3) {
          r2 = r1[5];
          r1 = r2.delete;
          r1 = Reflect.apply(r1, r2, [r3]);
        }
      }
      return r0;
    }, env);
  }

  // F11392 · findHandler
  function make11392(env) {
    return H.capture(function findHandler(arg1) {
      const value = env[3];
      const get_get = value.get;
      return Reflect.apply(get_get, value, [arg1]);
    }, env);
  }

  // F11393 · findGesture
  function make11393(env) {
    return H.capture(function findGesture(arg1) {
      const value = env[2];
      const get_get = value.get;
      return Reflect.apply(get_get, value, [arg1]);
    }, env);
  }

  // F11394 · findOldGestureHandler
  function make11394(env) {
    return H.capture(function findOldGestureHandler(arg1) {
      const value = env[4];
      const get_get = value.get;
      return Reflect.apply(get_get, value, [arg1]);
    }, env);
  }

  // F11395 · findHandlerByTestID
  function make11395(env) {
    return H.capture(function findHandlerByTestID(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[5];
      r3 = r4.get;
      r1 = arg1;
      r4 = Reflect.apply(r3, r4, [r1]);
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r0 = null;
        return r0;
      }
      r3 = r2[3];
      r1 = r3.get;
      r1 = Reflect.apply(r1, r3, [r4]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r3 = r2[2];
        r2 = r3.get;
        r1 = Reflect.apply(r2, r3, [r4]);
      }
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  return make1572(void 0);
};
