// Metro 2127 · messageContextCost
module.exports = function(H) {
  // F2128
  function make2128(env) {
    return H.capture(function module2127(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.messageContextCost = make14978(void 0);
      return void 0;
    }, env);
  }

  // F14978 · messageContextCost
  function make14978(env) {
    return H.capture(function messageContextCost(arg1, arg2) {
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const get_text = arg1.text;
      const value = Reflect.apply(get_from, global_Array, [get_text]);
      const get_length = value.length;
      const value2 = get_length + 8;
      const get_reduce = arg2.reduce;
      const value3 = make25618(void 0);
      const value4 = Reflect.apply(get_reduce, arg2, [value3, 0]);
      return value2 + value4;
    }, env);
  }

  // F25618
  function make25618(env) {
    return H.capture(function fn25618(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r4 = arg2;
      r5 = r4.kind;
      r3 = 4096;
      r2 = "image";
      if (!(r5 === r2)) {
        r5 = r4.kind;
        r2 = "video";
        if (!(r5 === r2)) {
          r2 = r4.size;
          r5 = r4.name;
          r5 = r5.length;
          r0 = 2;
          r0 = r5 * r0;
          r2 = r2 + r0;
          r0 = 16;
          r2 = r2 + r0;
        } else {
          r4 = r4.name;
          r4 = r4.length;
          r0 = 2;
          r1 = r4 * r0;
          r0 = 32;
          r2 = r1 + r0;
        }
        r3 = r2;
      }
      r2 = arg1;
      r2 = r2 + r3;
      return r2;
    }, env);
  }

  return make2128(void 0);
};
