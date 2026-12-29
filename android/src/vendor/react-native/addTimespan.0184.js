// Metro 184 · addTimespan
module.exports = function(H) {
  // F185
  function make185(env) {
    return H.capture(function module184(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      scope[0] = false;
      const value2 = {addTimespan: null, append: null, clear: null, clearCompleted: null, close: null, currentTimestamp: null, getExtras: null, getPoints: null, getPointExtras: null, getTimespans: null, hasTimespan: null, isClosed: null, logEverything: null, markPoint: null, removeExtra: null, setExtra: null, startTimespan: null, stopTimespan: null};
      value2.addTimespan = make4399(scope);
      value2.append = make4400(scope);
      value2.clear = make4401(scope);
      value2.clearCompleted = make4402(scope);
      value2.close = make4403(scope);
      value2.currentTimestamp = make4404(scope);
      value2.getExtras = make4405(scope);
      value2.getPoints = make4406(scope);
      value2.getPointExtras = make4407(scope);
      value2.getTimespans = make4408(scope);
      value2.hasTimespan = make4409(scope);
      value2.isClosed = make4410(scope);
      value2.logEverything = make4411(scope);
      value2.markPoint = make4412(scope);
      value2.removeExtra = make4413(scope);
      value2.setExtra = make4414(scope);
      value2.startTimespan = make4415(scope);
      value2.stopTimespan = make4416(scope);
      exports.default = value2;
      return void 0;
    }, env);
  }

  // F4399 · addTimespan
  function make4399(env) {
    return H.capture(function addTimespan() {
      var r0, r1;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r0 = true;
        r1[0] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4400 · append
  function make4400(env) {
    return H.capture(function append() {
      var r0, r1;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r0 = true;
        r1[0] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4401 · clear
  function make4401(env) {
    return H.capture(function clear() {
      var r0, r1;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r0 = true;
        r1[0] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4402 · clearCompleted
  function make4402(env) {
    return H.capture(function clearCompleted() {
      var r0, r1;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r0 = true;
        r1[0] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4403 · close
  function make4403(env) {
    return H.capture(function close() {
      var r0, r1;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r0 = true;
        r1[0] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4404 · currentTimestamp
  function make4404(env) {
    return H.capture(function currentTimestamp() {
      var r0, r1, r2;
      r2 = env;
      r1 = r2[0];
      if (!(r1)) {
        r1 = true;
        r2[0] = r1;
      }
      r0 = 0;
      return r0;
    }, env);
  }

  // F4405 · getExtras
  function make4405(env) {
    return H.capture(function getExtras() {
      var r0, r1;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r0 = true;
        r1[0] = r0;
      }
      r1 = {};
      return r1;
    }, env);
  }

  // F4406 · getPoints
  function make4406(env) {
    return H.capture(function getPoints() {
      var r0, r1;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r0 = true;
        r1[0] = r0;
      }
      r1 = {};
      return r1;
    }, env);
  }

  // F4407 · getPointExtras
  function make4407(env) {
    return H.capture(function getPointExtras() {
      var r0, r1;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r0 = true;
        r1[0] = r0;
      }
      r1 = {};
      return r1;
    }, env);
  }

  // F4408 · getTimespans
  function make4408(env) {
    return H.capture(function getTimespans() {
      var r0, r1;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r0 = true;
        r1[0] = r0;
      }
      r1 = {};
      return r1;
    }, env);
  }

  // F4409 · hasTimespan
  function make4409(env) {
    return H.capture(function hasTimespan() {
      var r0, r1;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r0 = true;
        r1[0] = r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F4410 · isClosed
  function make4410(env) {
    return H.capture(function isClosed() {
      var r0, r1;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r0 = true;
        r1[0] = r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F4411 · logEverything
  function make4411(env) {
    return H.capture(function logEverything() {
      var r0, r1;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r0 = true;
        r1[0] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4412 · markPoint
  function make4412(env) {
    return H.capture(function markPoint() {
      var r0, r1;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r0 = true;
        r1[0] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4413 · removeExtra
  function make4413(env) {
    return H.capture(function removeExtra() {
      var r0, r1;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r0 = true;
        r1[0] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4414 · setExtra
  function make4414(env) {
    return H.capture(function setExtra() {
      var r0, r1;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r0 = true;
        r1[0] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4415 · startTimespan
  function make4415(env) {
    return H.capture(function startTimespan() {
      var r0, r1;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r0 = true;
        r1[0] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4416 · stopTimespan
  function make4416(env) {
    return H.capture(function stopTimespan() {
      var r0, r1;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r0 = true;
        r1[0] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make185(void 0);
};
