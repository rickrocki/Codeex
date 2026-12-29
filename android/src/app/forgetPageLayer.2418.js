// Metro 2418 · forgetPageLayer
module.exports = function(H) {
  // F2419
  function make2419(env) {
    return H.capture(function module2418(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.forgetPageLayer = make16705(scope);
      exports.markPageLayerPushed = make16703(scope);
      exports.takePageLayersFrom = make16704(scope);
      const value2 = [];
      scope[0] = value2;
      return void 0;
    }, env);
  }

  // F16703 · markPageLayerPushed
  function make16703(env) {
    return H.capture(function markPageLayerPushed(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r2 = H.scope(null);
      r6 = arg1;
      r2[0] = r6;
      r5 = r3[0];
      r4 = r5.some;
      r2 = make27223(r2);
      r2 = Reflect.apply(r4, r5, [r2]);
      if (!(r2)) {
        r5 = arg2;
        r8 = r3[0];
        r2 = [];
        r7 = 0;
        r9 = r2;
        r0 = H.append(r9, r8, r7);
        r4 = {kind: null, depth: null};
        r4.kind = r6;
        r4.depth = r5;
        H.own(r2, r0, r4, true);
        r3[0] = r2;
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F16704 · takePageLayersFrom
  function make16704(env) {
    return H.capture(function takePageLayersFrom(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r3 = H.scope(null);
      r2 = arg1;
      r3[0] = r2;
      r6 = r4[0];
      r5 = r6.filter;
      r2 = make27224(r3);
      r6 = Reflect.apply(r5, r6, [r2]);
      r5 = r6.map;
      r1 = void 0;
      r2 = make27225(r1);
      r2 = Reflect.apply(r5, r6, [r2]);
      r5 = r2.length;
      r0 = 0;
      if (!(r5 === r0)) {
        r6 = r4[0];
        r5 = r6.filter;
        r3 = make27226(r3);
        r3 = Reflect.apply(r5, r6, [r3]);
        r4[0] = r3;
        return r2;
      }
      r2 = [];
      return r2;
    }, env);
  }

  // F16705 · forgetPageLayer
  function make16705(env) {
    return H.capture(function forgetPageLayer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = H.scope(null);
      r3 = arg1;
      r1[0] = r3;
      r5 = r2[0];
      r4 = r5.some;
      r3 = make27227(r1);
      r3 = Reflect.apply(r4, r5, [r3]);
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r4 = r2[0];
      r3 = r4.filter;
      r1 = make27228(r1);
      r1 = Reflect.apply(r3, r4, [r1]);
      r2[0] = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27223
  function make27223(env) {
    return H.capture(function fn27223(arg1) {
      const get_kind = arg1.kind;
      const value = env[0];
      return get_kind === value;
    }, env);
  }

  // F27224
  function make27224(env) {
    return H.capture(function fn27224(arg1) {
      const get_depth = arg1.depth;
      const value = env[0];
      return get_depth >= value;
    }, env);
  }

  // F27225
  function make27225(env) {
    return H.capture(function fn27225(arg1) {
      return arg1.kind;
    }, env);
  }

  // F27226
  function make27226(env) {
    return H.capture(function fn27226(arg1) {
      const get_depth = arg1.depth;
      const value = env[0];
      return get_depth < value;
    }, env);
  }

  // F27227
  function make27227(env) {
    return H.capture(function fn27227(arg1) {
      const get_kind = arg1.kind;
      const value = env[0];
      return get_kind === value;
    }, env);
  }

  // F27228
  function make27228(env) {
    return H.capture(function fn27228(arg1) {
      const get_kind = arg1.kind;
      const value = env[0];
      return get_kind !== value;
    }, env);
  }

  return make2419(void 0);
};
