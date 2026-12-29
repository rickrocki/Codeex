// Metro 122 · finally
module.exports = function(H) {
  // F123
  function make123(env) {
    return H.capture(function module122(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const value = dependencies[0];
      const imported = metroRequire(value);
      moduleRecord.exports = imported;
      const value2 = dependencies[0];
      const imported2 = metroRequire(value2);
      const get_prototype = imported2.prototype;
      get_prototype.finally = make4100(scope);
      return void 0;
    }, env);
  }

  // F4100
  function make4100(env) {
    return H.capture(function fn4100(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_then = this.then;
      const value = make19396(scope);
      const value2 = make19395(scope);
      return Reflect.apply(get_then, this, [value2, value]);
    }, env);
  }

  // F19395
  function make19395(env) {
    return H.capture(function fn19395(arg1) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_resolve = value4.resolve;
      const value5 = env[0];
      const value6 = value5();
      const value7 = Reflect.apply(get_resolve, value4, [value6]);
      const get_then = value7.then;
      const value8 = make30446(scope);
      return Reflect.apply(get_then, value7, [value8]);
    }, env);
  }

  // F19396
  function make19396(env) {
    return H.capture(function fn19396(arg1) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_resolve = value4.resolve;
      const value5 = env[0];
      const value6 = value5();
      const value7 = Reflect.apply(get_resolve, value4, [value6]);
      const get_then = value7.then;
      const value8 = make30447(scope);
      return Reflect.apply(get_then, value7, [value8]);
    }, env);
  }

  // F30446
  function make30446(env) {
    return H.capture(function fn30446() {
      "use strict";
      return env[0];
    }, env);
  }

  // F30447
  function make30447(env) {
    return H.capture(function fn30447() {
      "use strict";
      const value = env[0];
      throw value;
    }, env);
  }

  return make123(void 0);
};
