// Metro 691 · toArrayBuffer
module.exports = function(H) {
  // F692
  function make692(env) {
    return H.capture(function module691(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.toArrayBuffer = make6420(void 0);
      return void 0;
    }, env);
  }

  // F6420 · toArrayBuffer
  function make6420(env) {
    return H.capture(function toArrayBuffer(arg1) {
      "use strict";
      const get_buffer = arg1.buffer;
      const get_slice = get_buffer.slice;
      const get_byteOffset = arg1.byteOffset;
      const get_byteOffset2 = arg1.byteOffset;
      const get_byteLength = arg1.byteLength;
      const value = get_byteOffset2 + get_byteLength;
      return Reflect.apply(get_slice, get_buffer, [get_byteOffset, value]);
    }, env);
  }

  return make692(void 0);
};
