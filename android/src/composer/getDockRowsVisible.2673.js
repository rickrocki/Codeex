// Metro 2673 · getDockRowsVisible
module.exports = function(H) {
  // F2674
  function make2674(env) {
    return H.capture(function module2673(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[4] = make17880(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DOCK_ROWS_DEFAULT_VISIBLE = void 0;
      exports.DOCK_ROWS_STORAGE_KEY = void 0;
      exports.getDockRowsVisible = make17881(scope);
      exports.subscribeDockRowsVisible = make17882(scope);
      exports.toggleDockRowsVisible = make17883(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      exports.DOCK_ROWS_STORAGE_KEY = "dsh.ui.dockRowsVisible.v1";
      scope[1] = "dsh.ui.dockRowsVisible.v1";
      exports.DOCK_ROWS_DEFAULT_VISIBLE = false;
      scope[2] = false;
      const global_Set = H.globalValue("Set");
      const value5 = Reflect.construct(global_Set, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[3] = value6;
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value7 = Reflect.apply(get_resolve, global_Promise, []);
      const get_then = value7.then;
      const value8 = make17884(scope);
      const value9 = Reflect.apply(get_then, value7, [value8]);
      const get_then2 = value9.then;
      const value10 = make17885(scope);
      const value11 = Reflect.apply(get_then2, value9, [value10]);
      const get_catch = value11.catch;
      const value12 = make17886(void 0);
      Reflect.apply(get_catch, value11, [value12]);
      return void 0;
    }, env);
  }

  // F17880 · emit
  function make17880(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[3];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
              handler = -1;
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

  // F17881 · getDockRowsVisible
  function make17881(env) {
    return H.capture(function getDockRowsVisible() {
      return env[2];
    }, env);
  }

  // F17882 · subscribeDockRowsVisible
  function make17882(env) {
    return H.capture(function subscribeDockRowsVisible(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[3];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make28323(scope);
    }, env);
  }

  // F17883 · toggleDockRowsVisible
  function make17883(env) {
    return H.capture(function toggleDockRowsVisible() {
      const value = env[2];
      const value2 = !value;
      env[2] = value2;
      const value3 = env[4];
      value3();
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value4 = Reflect.apply(get_resolve, global_Promise, []);
      const get_then = value4.then;
      const value5 = make28324(env);
      const value6 = Reflect.apply(get_then, value4, [value5]);
      const get_catch = value6.catch;
      const value7 = make28325(void 0);
      Reflect.apply(get_catch, value6, [value7]);
      return void 0;
    }, env);
  }

  // F17884
  function make17884(env) {
    return H.capture(function fn17884() {
      const value = env[0];
      const get_default = value.default;
      const get_getItem = get_default.getItem;
      const value2 = env[1];
      return Reflect.apply(get_getItem, get_default, [value2]);
    }, env);
  }

  // F17885
  function make17885(env) {
    return H.capture(function fn17885(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r5 = arg1;
      r0 = null;
      if (!(r5 === r0)) {
        r0 = void 0;
        if (!(r5 === r0)) {
          r3 = env;
          r4 = "true";
          r1 = r5 === r4;
          r2 = r3[2];
          if (!(r1 === r2)) {
            r3[2] = r1;
            r3 = r3[4];
            r1 = Reflect.apply(r3, r0, []);
            return r0;
          }
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F17886
  function make17886(env) {
    return H.capture(function fn17886() {
      return void 0;
    }, env);
  }

  // F28323
  function make28323(env) {
    return H.capture(function fn28323() {
      const get_p = env.p;
      const value = get_p[3];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F28324
  function make28324(env) {
    return H.capture(function fn28324() {
      const value = env[0];
      const get_default = value.default;
      const get_setItem = get_default.setItem;
      const value2 = env[1];
      const global_String = H.globalValue("String");
      const value3 = env[2];
      const value4 = global_String(value3);
      return Reflect.apply(get_setItem, get_default, [value2, value4]);
    }, env);
  }

  // F28325
  function make28325(env) {
    return H.capture(function fn28325() {
      return void 0;
    }, env);
  }

  return make2674(void 0);
};
