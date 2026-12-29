// Metro 2388 · emptySnapshot
module.exports = function(H) {
  // F2389
  function make2389(env) {
    return H.capture(function module2388(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make16530(scope);
      const value = dependencies[0];
      const imported = metroRequire(value);
      scope[0] = imported;
      const value2 = [];
      scope[1] = value2;
      return void 0;
    }, env);
  }

  // F16530 · emptySnapshot
  function make16530(env) {
    return H.capture(function emptySnapshot(arg1) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = {platform: "android", capturedAt: null, permission: null, channels: null, activeIds: null, live: null, lastDelivered: null, notes: null};
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value2 = Reflect.apply(get_now, global_Date, []);
      value.capturedAt = value2;
      const value3 = {notificationsEnabled: false, soundEnabled: null, lockscreenEnabled: null, alertEnabled: null, notificationCenterEnabled: null};
      value.permission = value3;
      const value4 = [];
      value.channels = value4;
      const value5 = [];
      value.activeIds = value5;
      const value6 = {supported: false, promoted: null, cards: null};
      const value7 = [];
      value6.cards = value7;
      value.live = value6;
      const value8 = env[1];
      const value9 = [];
      const value10 = H.append(value9, value8, 0);
      H.own(value9, value10, arg1, true);
      value.notes = value9;
      return Reflect.apply(get_stringify, global_JSON, [value]);
    }, env);
  }

  return make2389(void 0);
};
