// Metro 2535 · draftsToText
module.exports = function(H) {
  // F2536
  function make2536(env) {
    return H.capture(function module2535(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.draftsToText = make17301(scope);
      exports.reasoningDraftsToText = make17302(void 0);
      exports.toolCallsToArray = make17303(void 0);
      return void 0;
    }, env);
  }

  // F17301 · draftsToText
  function make17301(env) {
    return H.capture(function draftsToText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[0];
      r1 = r1[1];
      r2 = r1[0];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r4 = r2.draftsToText;
      r2 = arg1;
      r2 = Reflect.apply(r4, r0, [r2]);
      r1 = r1[1];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.hasVisibleText;
      r3 = Reflect.apply(r1, r0, [r2]);
      r1 = null;
      if (r3) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F17302 · reasoningDraftsToText
  function make17302(env) {
    return H.capture(function reasoningDraftsToText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r3 = r4.entries;
      r7 = Reflect.apply(r3, r4, []);
      r5 = [];
      r0 = 0;
      r8 = r5;
      r6 = 0;
      r1 = H.append(r8, r7, r6);
      r4 = r5.sort;
      r2 = void 0;
      r3 = make27751(r2);
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r5.map;
      r3 = make27752(r2);
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r5.join;
      r3 = "";
      r4 = Reflect.apply(r4, r5, [r3]);
      r3 = r4.length;
      r2 = r3 > r0;
      r3 = null;
      if (r2) {
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F17303 · toolCallsToArray
  function make17303(env) {
    return H.capture(function toolCallsToArray(arg1) {
      const get_entries = arg1.entries;
      const value = Reflect.apply(get_entries, arg1, []);
      const value2 = [];
      H.append(value2, value, 0);
      const get_sort = value2.sort;
      const value3 = make27753(void 0);
      const value4 = Reflect.apply(get_sort, value2, [value3]);
      const get_map = value4.map;
      const value5 = make27754(void 0);
      return Reflect.apply(get_map, value4, [value5]);
    }, env);
  }

  // F27751
  function make27751(env) {
    return H.capture(function fn27751(arg1, arg2) {
      const value = arg1[0];
      const value2 = arg2[0];
      return value - value2;
    }, env);
  }

  // F27752
  function make27752(env) {
    return H.capture(function fn27752(arg1) {
      var r0, r1, r2, r3, r4, r5, step, caught;
      r3 = arg1;
      r1 = H.begin(r3);
      r0 = r3;
      step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
      r0 = r1;
      r5 = void 0;
      r2 = r0 === r5;
      r0 = void 0;
      if (!(r2)) {
        step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
        r3 = r1;
        r3 = r3 === r5;
        r0 = void 0;
        r2 = r3;
        if (!(r3)) {
          r0 = r4;
          r2 = r3;
        }
      }
      if (!(r2)) {
        r2 = r1;
        H.close(r2, false);
      }
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  // F27753
  function make27753(env) {
    return H.capture(function fn27753(arg1, arg2) {
      const value = arg1[0];
      const value2 = arg2[0];
      return value - value2;
    }, env);
  }

  // F27754
  function make27754(env) {
    return H.capture(function fn27754(arg1) {
      var r0, r1, r2, r3, r4, r5, step, caught;
      r3 = arg1;
      r1 = H.begin(r3);
      r0 = r3;
      step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
      r0 = r1;
      r5 = void 0;
      r2 = r0 === r5;
      r0 = void 0;
      if (!(r2)) {
        step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
        r3 = r1;
        r3 = r3 === r5;
        r0 = void 0;
        r2 = r3;
        if (!(r3)) {
          r0 = r4;
          r2 = r3;
        }
      }
      if (!(r2)) {
        r2 = r1;
        H.close(r2, false);
      }
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  return make2536(void 0);
};
