// Metro 2175 · catalogKindsOf
module.exports = function(H) {
  // F2176
  function make2176(env) {
    return H.capture(function module2175(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.catalogKindsOf = make15319(void 0);
      exports.notifyCatalogChanged = make15318(scope);
      exports.subscribeCatalogChanged = make15317(scope);
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      return void 0;
    }, env);
  }

  // F15317 · subscribeCatalogChanged
  function make15317(env) {
    return H.capture(function subscribeCatalogChanged(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make25903(scope);
    }, env);
  }

  // F15318 · notifyCatalogChanged
  function make15318(env) {
    return H.capture(function notifyCatalogChanged(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = void 0;
              r4 = void 0;
              r2 = r3.filter;
              r1 = make25904(r0);
              r3 = Reflect.apply(r2, r3, [r1]);
              r1 = r3.length;
              r2 = 0;
              if (r1 === r2) { block = 99; continue; }
              r1 = env;
              r8 = r1[0];
              r5 = [];
              r9 = r5;
              r7 = 0;
              r1 = H.append(r9, r8, r7);
              r1 = r5;
              r2 = H.begin(r1);
            case 59:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 97; continue; }
              handler = 90;
              r4 = r5;
              handler = 86;
              r5 = r4;
              r5 = Reflect.apply(r5, r0, [r3]);
              block = 88; continue;
            case 86:
              handler = 90;
              r5 = caught;
            case 88:
              handler = 90;
              block = 59; continue;
            case 90:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 97:
              handler = -1;
              return r0;
            case 99:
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

  // F15319 · catalogKindsOf
  function make15319(env) {
    return H.capture(function catalogKindsOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r5 = void 0;
              r6 = void 0;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r1]);
              r0 = [];
              if (r2) { block = 34; continue; }
              return r0;
            case 34:
              handler = -1;
              r4 = r1;
              r2 = H.begin(r4);
              r3 = "models";
              r1 = "commands";
            case 48:
              handler = -1;
              r7 = r4;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r5) { block = 114; continue; }
              handler = 107;
              r6 = r7;
              if (r7 === r1) { block = 76; continue; }
              r7 = r6;
              if (!(r7 === r3)) { block = 105; continue; }
            case 76:
              handler = 107;
              r8 = r0.includes;
              r7 = r6;
              r7 = Reflect.apply(r8, r0, [r7]);
              if (r7) { block = 105; continue; }
              r8 = r0.push;
              r7 = r6;
              r7 = Reflect.apply(r8, r0, [r7]);
            case 105:
              handler = 107;
              block = 48; continue;
            case 107:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 114:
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

  // F25903
  function make25903(env) {
    return H.capture(function fn25903() {
      const get_p = env.p;
      const value = get_p[0];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F25904
  function make25904(env) {
    return H.capture(function fn25904(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = "commands";
      r0 = r3 === r2;
      if (!(r0)) {
        r2 = "models";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  return make2176(void 0);
};
