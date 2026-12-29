// Metro 2166 · takeDeferredSessionActions
module.exports = function(H) {
  // F2167
  function make2167(env) {
    return H.capture(function module2166(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_takeDeferredSessionActions = make15276(scope);
      scope[1] = fn_takeDeferredSessionActions;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.deferSessionAction = make15275(scope);
      exports.dropDeferredSessionActions = make15277(scope);
      exports.flushDeferredSessionActions = make15279(scope);
      exports.setDeferredActionHandler = make15278(scope);
      exports.takeDeferredSessionActions = fn_takeDeferredSessionActions;
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      scope[2] = null;
      return void 0;
    }, env);
  }

  // F15275 · deferSessionAction
  function make15275(env) {
    return H.capture(function deferSessionAction(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(null);
      r5 = arg1;
      r6 = arg2;
      r3[0] = r6;
      if (!(r5)) {
        r1 = void 0;
        return r1;
      }
      r2 = env;
      r4 = r2[0];
      r2 = r4.get;
      r2 = Reflect.apply(r2, r4, [r5]);
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = [];
      }
      r7 = r2.findIndex;
      r3 = make25858(r3);
      r7 = Reflect.apply(r7, r2, [r3]);
      r0 = 0;
      r3 = r2;
      if (!(!(r7 >= r0))) {
        r2 = r3.splice;
        r0 = 1;
        r2 = Reflect.apply(r2, r3, [r7, r0]);
      }
      r2 = r3.push;
      r2 = Reflect.apply(r2, r3, [r6]);
      r2 = r4.set;
      r2 = Reflect.apply(r2, r4, [r5, r3]);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F15276 · takeDeferredSessionActions
  function make15276(env) {
    return H.capture(function takeDeferredSessionActions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = env;
      r2 = r0[0];
      r0 = r2.get;
      r0 = Reflect.apply(r0, r2, [r3]);
      if (!(r0)) {
        r1 = [];
        return r1;
      }
      r1 = r2.delete;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r0;
    }, env);
  }

  // F15277 · dropDeferredSessionActions
  function make15277(env) {
    return H.capture(function dropDeferredSessionActions(arg1) {
      const value = env[0];
      const get_delete = value.delete;
      Reflect.apply(get_delete, value, [arg1]);
      return void 0;
    }, env);
  }

  // F15278 · setDeferredActionHandler
  function make15278(env) {
    return H.capture(function setDeferredActionHandler(arg1) {
      env[2] = arg1;
      return void 0;
    }, env);
  }

  // F15279 · flushDeferredSessionActions
  function make15279(env) {
    return H.capture(function flushDeferredSessionActions(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r5 = arg1;
              r4 = arg2;
              r3 = arg3;
              r1 = r6[1];
              r0 = void 0;
              r7 = Reflect.apply(r1, r0, [r5]);
              r1 = r6[2];
              if (!r1) { block = 94; continue; }
              r2 = r7.length;
              r1 = 0;
              if (r2 === r1) { block = 94; continue; }
              r1 = r7;
              r2 = H.begin(r1);
            case 47:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r0) { block = 92; continue; }
              handler = 85;
              r7 = r6[2];
              r13 = void 0;
              r12 = r4;
              r11 = r3;
              r10 = r8;
              r9 = r5;
              r7 = Reflect.apply(r7, r13, [r12, r11, r10, r9]);
              block = 47; continue;
            case 85:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 92:
              handler = -1;
              return r0;
            case 94:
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

  // F25858
  function make25858(env) {
    return H.capture(function fn25858(arg1) {
      const get_kind = arg1.kind;
      const value = env[0];
      const get_kind2 = value.kind;
      return get_kind === get_kind2;
    }, env);
  }

  return make2167(void 0);
};
