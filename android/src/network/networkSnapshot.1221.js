// Metro 1221 · networkSnapshot
module.exports = function(H) {
  // F1222
  function make1222(env) {
    return H.capture(function module1221(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_networkSignature = make9336(void 0);
      scope[0] = fn_networkSignature;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NETWORK_FLAP_MS = void 0;
      exports.NETWORK_SETTLE_MS = void 0;
      exports.isSameNetworkFlap = make9339(scope);
      exports.mayStillBeLan = make9340(void 0);
      exports.networkAction = make9338(void 0);
      exports.networkSignature = fn_networkSignature;
      exports.networkSnapshotOf = make9337(scope);
      exports.NETWORK_SETTLE_MS = 800;
      exports.NETWORK_FLAP_MS = 5000;
      scope[1] = 5000;
      return void 0;
    }, env);
  }

  // F9336 · networkSignature
  function make9336(env) {
    return H.capture(function networkSignature(state) {
      function nonempty(value) {
        return typeof value === 'string' && value.length > 0 ? value : undefined;
      }
      const details = state?.details;
      const info = details && typeof details === 'object' ? details : {};
      const parts = [
        nonempty(state?.type) ?? 'unknown',
        nonempty(info.ipAddress),
        nonempty(info.subnet),
        nonempty(info.ssid)
      ];
      if (nonempty(state?.type) === 'cellular') {
        parts.push(nonempty(info.carrier), nonempty(info.cellularGeneration));
      }
      return parts.filter(value => value !== undefined).join('|');
    }, env);
  }

  // F9337 · networkSnapshotOf
  function make9337(env) {
    return H.capture(function networkSnapshotOf(state) {
      const networkSignature = env[0];
      const connected = state?.isConnected === true;
      const signature = networkSignature(state);
      const type = state?.type;
      return {
        connected,
        signature,
        type: typeof type === 'string' && type.length > 0 ? type : 'unknown',
        expensive: state?.isConnectionExpensive === true
      };
    }, env);
  }

  // F9338 · networkAction
  function make9338(env) {
    return H.capture(function networkAction(previous, current) {
      if (previous === null) return 'none';
      if (!current.connected) return previous.connected ? 'lost' : 'none';
      if (!previous.connected || previous.signature !== current.signature) return 'restored';
      return 'none';
    }, env);
  }

  // F9339 · isSameNetworkFlap
  function make9339(env) {
    return H.capture(function isSameNetworkFlap(previousSignature, current, lostAt, now) {
      if (!current.connected || previousSignature.length === 0 ||
          current.signature !== previousSignature || lostAt <= 0) return false;
      const elapsed = now - lostAt;
      return elapsed >= 0 && elapsed <= env[1];
    }, env);
  }

  // F9340 · mayStillBeLan
  function make9340(env) {
    return H.capture(function mayStillBeLan(snapshot) {
      return snapshot.connected && snapshot.type !== 'cellular';
    }, env);
  }

  // F21958
  function make21958(env) {
    return H.capture(function fn21958(arg1) {
      return arg1 !== void 0;
    }, env);
  }

  return make1222(void 0);
};
