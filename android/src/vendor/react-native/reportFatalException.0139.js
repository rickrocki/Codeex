// Metro 139 · reportFatalException
module.exports = function(H) {
  // F140
  function make140(env) {
    return H.capture(function module139(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const get_getEnforcing = value4.getEnforcing;
      const value5 = Reflect.apply(get_getEnforcing, value4, ["ExceptionsManager"]);
      scope[0] = value5;
      const value6 = {reportFatalException: null, reportSoftException: null, dismissRedbox: null, reportException: null};
      value6.reportFatalException = make4145(scope);
      value6.reportSoftException = make4146(scope);
      value6.dismissRedbox = make4147(scope);
      value6.reportException = make4148(scope);
      scope[1] = value6;
      exports.default = value6;
      return void 0;
    }, env);
  }

  // F4145 · reportFatalException
  function make4145(env) {
    return H.capture(function reportFatalException(arg1, arg2, arg3) {
      const value = env[0];
      const get_reportFatalException = value.reportFatalException;
      Reflect.apply(get_reportFatalException, value, [arg1, arg2, arg3]);
      return void 0;
    }, env);
  }

  // F4146 · reportSoftException
  function make4146(env) {
    return H.capture(function reportSoftException(arg1, arg2, arg3) {
      const value = env[0];
      const get_reportSoftException = value.reportSoftException;
      Reflect.apply(get_reportSoftException, value, [arg1, arg2, arg3]);
      return void 0;
    }, env);
  }

  // F4147 · dismissRedbox
  function make4147(env) {
    return H.capture(function dismissRedbox() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[0];
      r1 = r2.dismissRedbox;
      if (r1) {
        r1 = r2.dismissRedbox;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4148 · reportException
  function make4148(env) {
    return H.capture(function reportException(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r3 = arg1;
      r2 = r4[0];
      r1 = r2.reportException;
      if (!(r1)) {
        r1 = r3.isFatal;
        r7 = r4[1];
        if (!(r1)) {
          r6 = r7.reportSoftException;
          r5 = r3.message;
          r4 = r3.stack;
          r1 = r3.id;
          r1 = Reflect.apply(r6, r7, [r5, r4, r1]);
        } else {
          r6 = r7.reportFatalException;
          r5 = r3.message;
          r4 = r3.stack;
          r1 = r3.id;
          r1 = Reflect.apply(r6, r7, [r5, r4, r1]);
        }
        r0 = void 0;
        return r0;
      }
      r1 = r2.reportException;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  return make140(void 0);
};
