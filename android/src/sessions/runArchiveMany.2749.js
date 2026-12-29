// Metro 2749 · runArchiveMany
module.exports = function(H) {
  // F2750
  function make2750(env) {
    return H.capture(function module2749(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.runArchiveMany = make18192(scope);
      exports.runMarkRead = make18196(scope);
      exports.runRemoveWorkspaces = make18194(scope);
      exports.setArchiveManyHandler = make18191(scope);
      exports.setMarkReadHandler = make18195(scope);
      exports.setRemoveWorkspacesHandler = make18193(scope);
      scope[0] = null;
      scope[1] = null;
      scope[2] = null;
      return void 0;
    }, env);
  }

  // F18191 · setArchiveManyHandler
  function make18191(env) {
    return H.capture(function setArchiveManyHandler(arg1) {
      env[0] = arg1;
      return void 0;
    }, env);
  }

  // F18192 · runArchiveMany
  function make18192(env) {
    return H.capture(function runArchiveMany(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[0];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F18193 · setRemoveWorkspacesHandler
  function make18193(env) {
    return H.capture(function setRemoveWorkspacesHandler(arg1) {
      env[1] = arg1;
      return void 0;
    }, env);
  }

  // F18194 · runRemoveWorkspaces
  function make18194(env) {
    return H.capture(function runRemoveWorkspaces(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[1];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F18195 · setMarkReadHandler
  function make18195(env) {
    return H.capture(function setMarkReadHandler(arg1) {
      env[2] = arg1;
      return void 0;
    }, env);
  }

  // F18196 · runMarkRead
  function make18196(env) {
    return H.capture(function runMarkRead(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[2];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2750(void 0);
};
