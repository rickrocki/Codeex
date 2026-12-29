// Metro 2470 · isRemoteRoute
module.exports = function(H) {
  // F2471
  function make2471(env) {
    return H.capture(function module2470(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make17022(void 0);
      const fn_isRemoteRoute = make17023(scope);
      scope[3] = fn_isRemoteRoute;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isRemoteRoute = fn_isRemoteRoute;
      exports.noReachableRemoteRoute = make17024(scope);
      exports.staleRouteHintVisible = make17025(scope);
      return void 0;
    }, env);
  }

  // F17022 · norm
  function make17022(env) {
    return H.capture(function norm(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("String");
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "";
      }
      r0 = void 0;
      r2 = Reflect.apply(r1, r0, [r2]);
      r1 = r2.trim;
      r4 = Reflect.apply(r1, r2, []);
      r3 = r4.replace;
      r2 = "";
      r1 = new RegExp("\\/+$", "");
      r1 = Reflect.apply(r3, r4, [r1, r2]);
      return r1;
    }, env);
  }

  // F17023 · isRemoteRoute
  function make17023(env) {
    return H.capture(function isRemoteRoute(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg1;
      r4 = r2;
      if (r4) {
        r4 = r2.url;
      }
      r3 = globalThis;
      r3 = H.globalValue("String");
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = "";
      }
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r4]);
      r3 = r4.trim;
      r6 = Reflect.apply(r3, r4, []);
      r5 = r6.replace;
      r4 = "";
      r3 = new RegExp("\\/+$", "");
      r4 = Reflect.apply(r5, r6, [r3, r4]);
      if (!(r4)) {
        r1 = false;
        return r1;
      }
      r2 = r2.channel;
      r3 = "lan";
      if (!(!(r2 === r3))) {
        r2 = env;
        r5 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r2 = Reflect.apply(r5, r0, [r2]);
        r2 = r2.directChannelKind;
        r2 = Reflect.apply(r2, r0, [r4]);
        r0 = r2 !== r3;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F17024 · noReachableRemoteRoute
  function make17024(env) {
    return H.capture(function noReachableRemoteRoute(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r8 = arguments[1];
      r1 = void 0;
      if (!(!(r8 === r1))) {
        r8 = [];
      }
      r2 = H.scope(null);
      r6 = arg1;
      r2[0] = r1;
      r1 = null;
      if (!(!(r6 == r1))) {
        r6 = [];
      }
      r5 = env;
      r4 = r6.filter;
      r3 = r5[3];
      r4 = Reflect.apply(r4, r6, [r3]);
      r3 = r4.length;
      r0 = 0;
      if (!(r3 === r0)) {
        r3 = globalThis;
        r6 = H.globalValue("Set");
        if (!(!(r8 == r1))) {
          r8 = [];
        }
        r7 = r8.map;
        r5 = r5[2];
        r7 = Reflect.apply(r7, r8, [r5]);
        r5 = r7.filter;
        r3 = H.globalValue("Boolean");
        r9 = Reflect.apply(r5, r7, [r3]);
        r5 = void 0;
        r10 = r5;
        r3 = Reflect.construct(r6, [r9]);
        r3 = H.isObject(r3) ? r3 : r5;
        r2[0] = r3;
        r3 = r4.every;
        r2 = make27415(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
        return r2;
      }
      r1 = true;
      return r1;
    }, env);
  }

  // F17025 · staleRouteHintVisible
  function make17025(env) {
    return H.capture(function staleRouteHintVisible(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arg1;
      if (r3) {
        r4 = r3.stalled;
        r2 = true;
        if (!(!(r4 === r2))) {
          r4 = r3.networkOnline;
          if (!(!(r4 === r2))) {
            r4 = r3.onLocalNetwork;
            if (!(r4 === r2)) {
              r7 = r3.candidates;
              r9 = r3.suspended;
              r1 = void 0;
              if (!(!(r9 === r1))) {
                r9 = [];
              }
              r3 = H.scope(null);
              r3[0] = r1;
              r1 = null;
              if (!(!(r7 == r1))) {
                r7 = [];
              }
              r6 = env;
              r5 = r7.filter;
              r4 = r6[3];
              r5 = Reflect.apply(r5, r7, [r4]);
              r4 = r5.length;
              r0 = 0;
              r2 = true;
              if (!(r4 === r0)) {
                r4 = globalThis;
                r7 = H.globalValue("Set");
                if (!(!(r9 == r1))) {
                  r9 = [];
                }
                r8 = r9.map;
                r6 = r6[2];
                r8 = Reflect.apply(r8, r9, [r6]);
                r6 = r8.filter;
                r4 = H.globalValue("Boolean");
                r10 = Reflect.apply(r6, r8, [r4]);
                r6 = void 0;
                r11 = r6;
                r4 = Reflect.construct(r7, [r10]);
                r4 = H.isObject(r4) ? r4 : r6;
                r3[0] = r4;
                r4 = r5.every;
                r3 = make27415(r3);
                r2 = Reflect.apply(r4, r5, [r3]);
              }
              return r2;
            }
            r1 = false;
            return r1;
          }
        }
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F27415
  function make27415(env) {
    return H.capture(function fn27415(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r3 = r1[0];
      r2 = r3.has;
      r1 = arg1;
      r4 = r1.url;
      r1 = globalThis;
      r1 = H.globalValue("String");
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = "";
      }
      r0 = void 0;
      r4 = Reflect.apply(r1, r0, [r4]);
      r1 = r4.trim;
      r6 = Reflect.apply(r1, r4, []);
      r5 = r6.replace;
      r4 = "";
      r1 = new RegExp("\\/+$", "");
      r1 = Reflect.apply(r5, r6, [r1, r4]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  return make2471(void 0);
};
