// Metro 225 · showErrorDialog
module.exports = function(H) {
  // F226
  function make226(env) {
    return H.capture(function module225(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      scope[0] = value4;
      const value5 = {showErrorDialog: null};
      value5.showErrorDialog = make4561(scope);
      exports.default = value5;
      return void 0;
    }, env);
  }

  // F4561 · showErrorDialog
  function make4561(env) {
    return H.capture(function showErrorDialog(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = arg1;
              r1 = r2.componentStack;
              r5 = r2.error;
              r2 = globalThis;
              r2 = H.globalValue("Error");
              r2 = r5 instanceof r2;
              r3 = r5;
              if (r2) { block = 104; continue; }
              if (typeof r5 === "string") { block = 76; continue; }
              r2 = r0[0];
              r6 = r2.SyntheticError;
              r4 = void 0;
              r8 = "Unspecified error";
              r9 = r4;
              r2 = Reflect.construct(r6, [r8]);
              r3 = H.isObject(r2) ? r2 : r4;
              block = 104; continue;
            case 76:
              handler = -1;
              r2 = r0[0];
              r2 = r2.SyntheticError;
              r4 = void 0;
              r9 = r4;
              r8 = r5;
              r2 = Reflect.construct(r2, [r8]);
              r3 = H.isObject(r2) ? r2 : r4;
            case 104:
              handler = 120;
              r3.componentStack = r1;
              r1 = true;
              r3.isComponentError = r1;
              block = 122; continue;
            case 120:
              handler = -1;
              r1 = caught;
            case 122:
              handler = -1;
              r0 = r0[0];
              r2 = r0.default;
              r1 = r2.handleException;
              r0 = false;
              r1 = Reflect.apply(r1, r2, [r3, r0]);
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make226(void 0);
};
