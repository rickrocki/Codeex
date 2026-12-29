// Metro 675 · serializableMappingCache
module.exports = function(H) {
  // F676
  function make676(env) {
    return H.capture(function module675(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.serializableMappingCache = void 0;
      exports.serializableMappingEntries = void 0;
      exports.serializableMappingFlag = void 0;
      const global_Symbol = H.globalValue("Symbol");
      const value2 = global_Symbol("serializable flag");
      exports.serializableMappingFlag = value2;
      scope[2] = value2;
      const global_WeakMap = H.globalValue("WeakMap");
      const value3 = Reflect.construct(global_WeakMap, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      exports.serializableMappingEntries = value4;
      scope[3] = value4;
      const value5 = {set: null, get: null, delete: null};
      value5.set = make6365(scope);
      value5.get = make6366(scope);
      value5.delete = make6367(scope);
      exports.serializableMappingCache = value5;
      return void 0;
    }, env);
  }

  // F6365 · set
  function make6365(env) {
    return H.capture(function set(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r7 = arg1;
      r10 = arg2;
      r6 = r4[3];
      if (!(r10)) {
        r8 = r6.set;
        r5 = r6.get;
        r12 = Reflect.apply(r5, r6, [r7]);
        r11 = r4[0];
        r9 = r4[1];
        r5 = r9[0];
        r2 = void 0;
        r5 = Reflect.apply(r11, r2, [r5]);
        r5 = r5.remoteFunctionBearingFlag;
        r0 = r12 === r5;
        if (!(r0)) {
          r1 = typeof r7 === "function";
          if (!(!(typeof r7 === "function"))) {
            r5 = r7.__remoteFunction;
            r3 = true;
            r1 = r5 === r3;
          }
          r0 = r1;
        }
        if (!(r0)) {
          r5 = r4[2];
        } else {
          r9 = r9[0];
          r9 = Reflect.apply(r11, r2, [r9]);
          r5 = r9.remoteFunctionBearingFlag;
        }
        r5 = Reflect.apply(r8, r6, [r7, r5]);
      } else {
        r5 = r6.get;
        r9 = Reflect.apply(r5, r6, [r10]);
        r8 = r4[0];
        r4 = r4[1];
        r5 = r4[0];
        r2 = void 0;
        r5 = Reflect.apply(r8, r2, [r5]);
        r5 = r5.remoteFunctionBearingFlag;
        r0 = r9 === r5;
        if (!(r0)) {
          r1 = typeof r10 === "function";
          if (!(!(typeof r10 === "function"))) {
            r5 = r10.__remoteFunction;
            r3 = true;
            r1 = r5 === r3;
          }
          r0 = r1;
        }
        r5 = r6.set;
        if (!(r0)) {
          r9 = Reflect.apply(r5, r6, [r7, r10]);
        } else {
          r9 = r4[0];
          r9 = Reflect.apply(r8, r2, [r9]);
          r9 = r9.RemoteFunctionBearingEntry;
          r4 = r4[0];
          r4 = Reflect.apply(r8, r2, [r4]);
          r4 = r4.RemoteFunctionBearingEntryKind;
          r13 = r4.Strong;
          r8 = void 0;
          r15 = r8;
          r14 = r10;
          r4 = Reflect.construct(r9, [r14, r13]);
          r4 = H.isObject(r4) ? r4 : r8;
          r4 = Reflect.apply(r5, r6, [r7, r4]);
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F6366 · get
  function make6366(env) {
    return H.capture(function get(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r5 = r4[3];
      r3 = r5.get;
      r2 = arg1;
      r2 = Reflect.apply(r3, r5, [r2]);
      r5 = r4[0];
      r3 = r4[1];
      r6 = r3[0];
      r0 = void 0;
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = r6.RemoteFunctionBearingEntry;
      r1 = r2 instanceof r6;
      if (!(r1)) {
        r3 = r3[0];
        r3 = Reflect.apply(r5, r0, [r3]);
        r5 = r3.remoteFunctionBearingFlag;
        r3 = r2;
        if (!(!(r3 === r5))) {
          r3 = r4[2];
        }
        return r3;
      }
      r2 = r2.ref;
      return r2;
    }, env);
  }

  // F6367 · delete
  function make6367(env) {
    return H.capture(function fn6367(arg1) {
      "use strict";
      const value = env[3];
      const get_delete = value.delete;
      return Reflect.apply(get_delete, value, [arg1]);
    }, env);
  }

  return make676(void 0);
};
