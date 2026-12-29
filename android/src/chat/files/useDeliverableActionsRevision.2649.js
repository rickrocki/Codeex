// Metro 2649 · useDeliverableActionsRevision
module.exports = function(H) {
  // F2650
  function make2650(env) {
    return H.capture(function module2649(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDeliverableActionsRevision = make17785(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17785 · useDeliverableActionsRevision
  function make17785(env) {
    return H.capture(function useDeliverableActionsRevision() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_subscribeDeliverableActions = value5.subscribeDeliverableActions;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_deliverableActionsRevision = value7.deliverableActionsRevision;
      const value8 = value3[1];
      const value9 = value2(value8);
      const get_deliverableActionsRevision2 = value9.deliverableActionsRevision;
      return get_useSyncExternalStore(get_subscribeDeliverableActions, get_deliverableActionsRevision, get_deliverableActionsRevision2);
    }, env);
  }

  return make2650(void 0);
};
