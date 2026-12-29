// Metro 432 · VirtualArray
module.exports = function(H) {
  // F433
  function make433(env) {
    return H.capture(function module432(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.VirtualArray = void 0;
      exports.VirtualArray = make5452(void 0);
      return void 0;
    }, env);
  }

  // F5452 · VirtualArray
  function make5452(env) {
    return H.capture(function VirtualArray(arg1) {
      "use strict";
      const scope = H.scope(env);
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      scope[1] = value;
      scope[0] = void 0;
      const value2 = [];
      H.append(value2, arg1, 0);
      scope[0] = value2;
      const get_length = value2.length;
      value.size = get_length;
      value.at = make19897(scope);
      return value;
    }, env);
  }

  // F19897
  function make19897(env) {
    return H.capture(function fn19897(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r6 = arg1;
      r0 = 0;
      if (!(r6 < r0)) {
        r1 = r2[1];
        r1 = r1.size;
        if (!(r6 >= r1)) {
          r1 = r2[0];
          r1 = r1[r6];
          return r1;
        }
      }
      r1 = globalThis;
      r3 = H.globalValue("RangeError");
      r2 = r2[1];
      r5 = r2.size;
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r2 = " from a collection of size ";
      r1 = "Cannot get index ";
      r9 = Reflect.apply(r4, r1, [r6, r2, r5]);
      r2 = void 0;
      r10 = r2;
      r1 = Reflect.construct(r3, [r9]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  return make433(void 0);
};
