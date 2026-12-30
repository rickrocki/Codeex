// Metro 2946 · ChatSlot
module.exports = function(H) {
  // F2947
  function make2947(env) {
    return H.capture(function module2946(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18982(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      scope[4] = imported4;
      scope[5] = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 1};
      return void 0;
    }, env);
  }

  // F18982 · ChatSlot
  function make18982(env) {
    return H.capture(function ChatSlot({chat, visible = true, preview, children}) {
      const React = env[2].default;
      const {View} = env[3];
      const {jsx} = env[4];
      const {usePageVisible, PageVisibleProvider} = env[0](env[1][5]);
      const pageVisible = usePageVisible();
      const retained = React.useRef(children);
      if (visible && children != null) retained.current = children;

      // Preview only the surface. Do not wake its subscriptions or allow
      // touches on either composer until the active chat changes.
      const target = H.pilot.codeexSessionTarget(React);
      const shown = target ? H.pilot.codeexMatchSession(chat, target.sessionId, target.deviceId) : visible || preview;
      const interactive = visible && !target;
      return jsx(View, {
        style: [env[5], {opacity: shown ? 1 : 0}],
        pointerEvents: interactive ? "auto" : "none",
        accessibilityElementsHidden: !interactive,
        importantForAccessibility: interactive ? "auto" : "no-hide-descendants",
        children: jsx(PageVisibleProvider, {
          visible: visible && pageVisible,
          children: retained.current,
        }),
      });
    }, env);
  }

  return make2947(void 0);
};
