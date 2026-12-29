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
    return H.capture(function useChatHandover(active, keyOf) {
      const React = env[2];
      const committed = React.useRef({active: null, retained: null});
      const last = committed.current;
      const key = active && keyOf(active);
      const previous = last.active && keyOf(last.active) !== key ? last.active : last.retained;
      const retained = active && previous && keyOf(previous) !== key ? previous : null;

      // The destination now mounts in the first commit. Keep one previous
      // surface without a render-phase update or a second "reveal" commit.
      React.useLayoutEffect(() => {
        const keep = retained && keyOf(retained);
        for (const chat of [last.active, last.retained]) {
          if (!chat) continue;
          const id = keyOf(chat);
          if (id !== key && id !== keep) env[0](env[1][1]).abortSessionHistory(id);
        }
        committed.current = {active, retained};
      }, [active, retained, keyOf]);
      return retained;
    }, env);
  }

  return make2962(void 0);
};
