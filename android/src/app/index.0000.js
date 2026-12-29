// Metro 0 · index
module.exports = function(H) {
  // F1
  function make1(env) {
    return H.capture(function (global, metroRequire, importDefault, importAll, module, exports, deps) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = deps;
      scope[7] = make3061(scope);

      metroRequire(deps[0]);
      const ReactNative = metroRequire(deps[1]);
      scope[2] = metroRequire(deps[2]).default(metroRequire(deps[3])); // App
      scope[3] = metroRequire(deps[2]).default(metroRequire(deps[4])); // Browser
      scope[4] = metroRequire(deps[2]).default(metroRequire(deps[5])); // Extension
      metroRequire(deps[6]);
      scope[5] = metroRequire(deps[7]); // JSX runtime
      scope[6] = { flex: 1 };

      const { installErrorGuard } = metroRequire(deps[8]);
      installErrorGuard();
      const { installHermesGcSupervisor } = metroRequire(deps[9]);
      installHermesGcSupervisor();
      const { isDevBuildPackage } = metroRequire(deps[10]);
      if (isDevBuildPackage()) {
        const { installDebugFreeze } = metroRequire(deps[11]);
        installDebugFreeze();
        const { installHeapStatsProbe } = metroRequire(deps[12]);
        installHeapStatsProbe();
      }
      const { installLocalFetchGate } = metroRequire(deps[13]);
      installLocalFetchGate();
      const { startDevMetroSupervisor } = metroRequire(deps[14]);
      startDevMetroSupervisor();

      ReactNative.AppRegistry.registerComponent(metroRequire(deps[16]).name, make3062(scope));
      ReactNative.AppRegistry.registerComponent('DshBrowser', make3063(scope));
      ReactNative.AppRegistry.registerComponent('DshExtension', make3064(scope));
    }, env);
  }

  // F3061 · Root
  function make3061(env) {
    return H.capture(function Root() {
      const metroRequire = env[0], deps = env[1], App = env[2], runtime = env[5];
      if (H.renderRoot) return H.renderRoot({Screen: App.default, style: env[6]});
      const jsx = runtime.jsx;
      const { GestureHandlerRootView } = metroRequire(deps[15]);
      return jsx(GestureHandlerRootView, {
        style: env[6],
        children: (0, runtime.jsx)(App.default, {}),
      });
    }, env);
  }

  // F3062
  function make3062(env) {
    return H.capture(function () {
      return env[7]; // Root
    }, env);
  }

  // F3063
  function make3063(env) {
    return H.capture(function () {
      return env[3].default; // Standalone browser
    }, env);
  }

  // F3064
  function make3064(env) {
    return H.capture(function () {
      return env[4].default; // Standalone extension
    }, env);
  }

  return make1(void 0);
};
