// Metro 2961 · useChatHandover
module.exports = function(H) {
  // F2962
  function make2962(env) {
    return H.capture(function module2961(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatHandover = make19012(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F19012 · useChatHandover
  function make19012(env) {
    return H.capture(function useChatHandover(active, keyOf, parents, apiFor, keepOnHome) {
      const React = env[2];
      const committed = React.useRef([]);
      const previous = committed.current;
      const slots = new Map();
      // Keep the navigation stack intact. Only ordinary, identified chats
      // can outlive the stack. Never revive a draft or a disconnected API.
      const add = chat => {
        const key = keyOf(chat);
        slots.set(key, {chat, api: apiFor(chat.deviceId)});
      };
      if (active) {
        add(active);
        for (const parent of parents) {
          if (!slots.has(keyOf(parent))) add(parent);
        }
      }
      if (active || keepOnHome) {
        for (const {chat, api} of previous) {
          if (slots.size >= 3) break;
          if (!chat.sessionId || chat.pending || !chat.deviceId || !api ||
              apiFor(chat.deviceId) !== api || slots.has(keyOf(chat))) continue;
          if (active && H.pilot.codeexMatchSession(active, chat.sessionId, chat.deviceId)) continue;
          slots.set(keyOf(chat), {chat, api});
        }
      }
      // Never evict from a speculative render. Active is first in LRU
      // order and last in paint order.
      React.useLayoutEffect(() => {
        for (const {chat} of previous) {
          const key = keyOf(chat);
          if (!slots.has(key)) env[0](env[1][1]).abortSessionHistory(key);
        }
        committed.current = Array.from(slots.values());
      });
      return Array.from(slots.values(), entry => entry.chat).reverse();
    }, env);
  }

  return make2962(void 0);
};
