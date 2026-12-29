// Metro 2810 · useLiveChannel
module.exports = function(H) {
  // F2811
  function make2811(env) {
    return H.capture(function module2810(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make18381(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useLiveChannel = make18380(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const global_Set = H.globalValue("Set");
      const value3 = ["lan", "ipv6", "relay", "tunnel", "p2p", "tcp", "cloudflare", "custom"];
      const value4 = Reflect.construct(global_Set, [value3]);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[3] = value5;
      return void 0;
    }, env);
  }

  // F18380 · useLiveChannel
  function make18380(env) {
    return H.capture(function useLiveChannel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r7 = H.scope(env);
      r10 = arg1;
      r7[0] = r10;
      r5 = r4[0];
      r3 = r4[1];
      r3 = r3[1];
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.c;
      r0 = 4;
      r8 = Reflect.apply(r3, r1, [r0]);
      r3 = r8[0];
      if (!(!(r3 === r10))) {
        r6 = r8[1];
      } else {
        r3 = make29168(r7);
        r0 = 0;
        r8[r0] = r10;
        r0 = 1;
        r8[r0] = r3;
        r6 = r3;
      }
      r9 = r8[2];
      r3 = null;
      r2 = r10 == r3;
      r5 = void 0;
      if (!(r2)) {
        r11 = r10.session;
        r2 = r11 == r3;
        r5 = void 0;
        if (!(r2)) {
          r5 = r11.connectionChannel;
        }
      }
      if (!(!(r9 === r5))) {
        r5 = r8[3];
      } else {
        r2 = r10 == r3;
        r9 = void 0;
        if (!(r2)) {
          r10 = r10.session;
          r2 = r10 == r3;
          r9 = void 0;
          if (!(r2)) {
            r9 = r10.connectionChannel;
          }
        }
        r7 = make29169(r7);
        r0 = 2;
        r8[r0] = r9;
        r0 = 3;
        r8[r0] = r7;
        r5 = r7;
      }
      r4 = r4[2];
      r4 = r4.useSyncExternalStore;
      r4 = Reflect.apply(r4, r1, [r6, r5]);
      r3 = null;
      if (r4) {
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F18381 · _temp
  function make18381(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F29168 · t0
  function make29168(env) {
    return H.capture(function t0(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r3 = r0[0];
      if (!(r3)) {
        r0 = env.p;
        r0 = r0[4];
      } else {
        r2 = arg1;
        r1 = r3.watchRoutes;
        r0 = Reflect.apply(r1, r3, [r2]);
      }
      return r0;
    }, env);
  }

  // F29169 · t1
  function make29169(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r3 = r3[0];
      r0 = null;
      r2 = r3 == r0;
      r4 = void 0;
      if (!(r2)) {
        r3 = r3.session;
        r0 = r3 == r0;
        r4 = void 0;
        if (!(r0)) {
          r4 = r3.connectionChannel;
        }
      }
      r6 = "";
      r3 = r6;
      if (r4) {
        r5 = env.p;
        r7 = r5[3];
        r5 = r7.has;
        r5 = Reflect.apply(r5, r7, [r4]);
        r3 = r6;
        if (r5) {
          r3 = r4;
        }
      }
      return r3;
    }, env);
  }

  return make2811(void 0);
};
