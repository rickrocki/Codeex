// Metro 2228 · useChatFollowReplies
module.exports = function(H) {
  // F2229
  function make2229(env) {
    return H.capture(function module2228(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatFollowReplies = make15720(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F15720 · useChatFollowReplies
  function make15720(env) {
    return H.capture(function useChatFollowReplies() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_subscribeChatFollowReplies = value5.subscribeChatFollowReplies;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_getChatFollowReplies = value7.getChatFollowReplies;
      const value8 = value3[1];
      const value9 = value2(value8);
      const get_getChatFollowReplies2 = value9.getChatFollowReplies;
      return get_useSyncExternalStore(get_subscribeChatFollowReplies, get_getChatFollowReplies, get_getChatFollowReplies2);
    }, env);
  }

  return make2229(void 0);
};
