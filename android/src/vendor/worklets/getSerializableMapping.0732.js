// Metro 732 · getSerializableMapping
module.exports = function(H) {
  // F733
  function make733(env) {
    return H.capture(function module732(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getSerializableMapping = make6618(scope);
      exports.hasSerializableMapping = make6619(scope);
      exports.removeSerializableMapping = make6620(scope);
      exports.setSerializableMapping = make6617(scope);
      return void 0;
    }, env);
  }

  // F6617 · setSerializableMapping
  function make6617(env) {
    return H.capture(function setSerializableMapping(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r5 = arg2;
      r2 = r1[0];
      r1 = r1[1];
      r3 = r1[0];
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r3 = r3.isSerializableRef;
      r4 = Reflect.apply(r3, r0, [r5]);
      r3 = r5;
      if (!(r4)) {
        r4 = r1[0];
        r4 = Reflect.apply(r2, r0, [r4]);
        r4 = r4.createSerializable;
        r3 = Reflect.apply(r4, r0, [r5]);
      }
      r6 = arg1;
      r4 = r1[1];
      r4 = Reflect.apply(r2, r0, [r4]);
      r5 = r4.serializableMappingCache;
      r4 = r5.set;
      r4 = Reflect.apply(r4, r5, [r6, r3]);
      r1 = r1[1];
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.serializableMappingCache;
      r1 = r2.set;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r0;
    }, env);
  }

  // F6618 · getSerializableMapping
  function make6618(env) {
    return H.capture(function getSerializableMapping(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_getCachedSerializable = value4.getCachedSerializable;
      return get_getCachedSerializable(arg1);
    }, env);
  }

  // F6619 · hasSerializableMapping
  function make6619(env) {
    return H.capture(function hasSerializableMapping(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_getCachedSerializable = value4.getCachedSerializable;
      const value5 = get_getCachedSerializable(arg1);
      return value5 !== void 0;
    }, env);
  }

  // F6620 · removeSerializableMapping
  function make6620(env) {
    return H.capture(function removeSerializableMapping(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = arg1;
      r2 = r1[0];
      r1 = r1[1];
      r4 = r1[1];
      r0 = void 0;
      r4 = Reflect.apply(r2, r0, [r4]);
      r5 = r4.serializableMappingCache;
      r4 = r5.get;
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r1[1];
      r4 = Reflect.apply(r2, r0, [r4]);
      r4 = r4.serializableMappingFlag;
      if (!(r5 === r4)) {
        r1 = r1[1];
        r1 = Reflect.apply(r2, r0, [r1]);
        r2 = r1.serializableMappingCache;
        r1 = r2.delete;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  return make733(void 0);
};
