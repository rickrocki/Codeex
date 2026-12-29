// Metro 1645 · applyRelationProp
module.exports = function(H) {
  // F1646
  function make1646(env) {
    return H.capture(function module1645(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.applyRelationProp = make11623(void 0);
      exports.getTVProps = make11622(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      return void 0;
    }, env);
  }

  // F11622 · getTVProps
  function make11622(env) {
    return H.capture(function getTVProps(arg1) {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[0];
      r1 = r1.Platform;
      r1 = r1.isTV;
      if (!(r1)) {
        r1 = {};
        return r1;
      }
      r1 = arg1;
      r2 = r1.focusable;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = r1.isTVSelectable;
      }
      if (!(!(r2 == r0))) {
        r2 = true;
      }
      r1 = {isTVSelectable: null};
      r1.isTVSelectable = r2;
      return r1;
    }, env);
  }

  // F11623 · applyRelationProp
  function make11623(env) {
    return H.capture(function applyRelationProp(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg3;
      if (!(r5)) {
        r1 = void 0;
        return r1;
      }
      r4 = arg1;
      r3 = arg2;
      r2 = globalThis;
      r6 = H.globalValue("Array");
      r2 = r6.isArray;
      r2 = Reflect.apply(r2, r6, [r5]);
      r3 = r4[r3];
      if (!(r2)) {
        r2 = Reflect.apply(r3, r4, [r5]);
      } else {
        r2 = [];
        r7 = 0;
        r9 = r2;
        r8 = r5;
        r0 = H.append(r9, r8, r7);
        r9 = r3;
        r8 = r2;
        r7 = r4;
        r2 = Reflect.apply(r9, r7, r8);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make1646(void 0);
};
