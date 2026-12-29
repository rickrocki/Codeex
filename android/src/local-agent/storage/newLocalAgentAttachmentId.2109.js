// Metro 2109 · newLocalAgentAttachmentId
module.exports = function(H) {
  // F2110
  function make2110(env) {
    return H.capture(function module2109(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.newLocalAgentAttachmentId = make14755(void 0);
      exports.newLocalAgentMessageId = make14754(void 0);
      return void 0;
    }, env);
  }

  // F14754 · newLocalAgentMessageId
  function make14754(env) {
    return H.capture(function newLocalAgentMessageId() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      const global_Math = H.globalValue("Math");
      const get_random = global_Math.random;
      const value2 = Reflect.apply(get_random, global_Math, []);
      const get_toString = value2.toString;
      const value3 = Reflect.apply(get_toString, value2, [36]);
      const get_slice = value3.slice;
      const value4 = Reflect.apply(get_slice, value3, [2, 8]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "local-agent-message-", [value, "-", value4]);
    }, env);
  }

  // F14755 · newLocalAgentAttachmentId
  function make14755(env) {
    return H.capture(function newLocalAgentAttachmentId() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      const global_Math = H.globalValue("Math");
      const get_random = global_Math.random;
      const value2 = Reflect.apply(get_random, global_Math, []);
      const get_toString = value2.toString;
      const value3 = Reflect.apply(get_toString, value2, [36]);
      const get_slice = value3.slice;
      const value4 = Reflect.apply(get_slice, value3, [2, 8]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "local-agent-attachment-", [value, "-", value4]);
    }, env);
  }

  return make2110(void 0);
};
