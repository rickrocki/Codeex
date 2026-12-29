// Metro 1818 · projectDrawerDevices
module.exports = function(H) {
  // F1819
  function make1819(env) {
    return H.capture(function module1818(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.projectDrawerDevices = make12663(scope);
      exports.reuseDrawerGroups = make12662(scope);
      exports.sameFields = make12661(void 0);
      return void 0;
    }, env);
  }

  // F12661 · sameFields
  function make12661(env) {
    return H.capture(function sameFields(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = H.scope(env);
      r5 = arg1;
      r2[0] = r5;
      r6 = arg2;
      r2[1] = r6;
      if (!(r5 === r6)) {
        r1 = globalThis;
        r4 = H.globalValue("Object");
        r3 = r4.keys;
        r4 = Reflect.apply(r3, r4, [r5]);
        r3 = r4.length;
        r5 = H.globalValue("Object");
        r1 = r5.keys;
        r1 = Reflect.apply(r1, r5, [r6]);
        r1 = r1.length;
        r1 = r3 === r1;
        if (r1) {
          r3 = r4.every;
          r2 = make23853(r2);
          r1 = Reflect.apply(r3, r4, [r2]);
        }
        return r1;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F12662 · reuseDrawerGroups
  function make12662(env) {
    return H.capture(function reuseDrawerGroups(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r1 = arg2;
      if (r4) {
        if (!(r4 === r1)) {
          r2 = env;
          r3 = H.scope(env);
          r5 = globalThis;
          r7 = H.globalValue("Map");
          r6 = r4.map;
          r0 = void 0;
          r5 = make23855(r0);
          r9 = Reflect.apply(r6, r4, [r5]);
          r6 = void 0;
          r10 = r6;
          r5 = Reflect.construct(r7, [r9]);
          r5 = H.isObject(r5) ? r5 : r6;
          r3[0] = r5;
          r5 = r1.map;
          r3 = make23856(r3);
          r3 = Reflect.apply(r5, r1, [r3]);
          r5 = r2[0];
          r2 = r2[1];
          r2 = r2[0];
          r2 = Reflect.apply(r5, r0, [r2]);
          r2 = r2.reuseRows;
          r2 = Reflect.apply(r2, r0, [r4, r3]);
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F12663 · projectDrawerDevices
  function make12663(env) {
    return H.capture(function projectDrawerDevices(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = arg1;
      r2 = globalThis;
      r8 = H.globalValue("Map");
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r5 = void 0;
      if (!(r1)) {
        r3 = r4.map;
        r2 = make23857(r0);
        r5 = Reflect.apply(r3, r4, [r2]);
      }
      r2 = env;
      r3 = H.scope(env);
      r6 = arg2;
      r7 = void 0;
      r11 = r7;
      r10 = r5;
      r5 = Reflect.construct(r8, [r10]);
      r5 = H.isObject(r5) ? r5 : r7;
      r3[0] = r5;
      r5 = r6.map;
      r3 = make23858(r3);
      r3 = Reflect.apply(r5, r6, [r3]);
      r5 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.reuseRows;
      r2 = Reflect.apply(r2, r0, [r4, r3]);
      return r2;
    }, env);
  }

  // F23853
  function make23853(env) {
    return H.capture(function fn23853(arg1) {
      const global_Object = H.globalValue("Object");
      const get_is = global_Object.is;
      const value = env[0];
      const value2 = value[arg1];
      const value3 = env[1];
      const value4 = value3[arg1];
      return Reflect.apply(get_is, global_Object, [value2, value4]);
    }, env);
  }

  // F23854
  function make23854(env) {
    return H.capture(function fn23854(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r5 = arg1;
      r1 = globalThis;
      r4 = H.globalValue("Object");
      r1 = r4.hasOwn;
      r2 = r3[1];
      r1 = Reflect.apply(r1, r4, [r2, r5]);
      if (r1) {
        r4 = r3[2];
        r3 = r3[0];
        r3 = r3[r5];
        r2 = r2[r5];
        r0 = void 0;
        r1 = Reflect.apply(r4, r0, [r3, r2]);
      }
      return r1;
    }, env);
  }

  // F23855
  function make23855(env) {
    return H.capture(function fn23855(arg1) {
      const get_key = arg1.key;
      const value = [];
      value[0] = get_key;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F23856
  function make23856(env) {
    return H.capture(function fn23856(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = env.p;
      r4 = H.scope(r2);
      r1 = arg1;
      r3 = env;
      r6 = r3[0];
      r5 = r6.get;
      r3 = r1.key;
      r3 = Reflect.apply(r5, r6, [r3]);
      r4[0] = r3;
      if (r3) {
        if (!(r3 === r1)) {
          r6 = r1.sessions;
          r5 = r6.map;
          r4 = make32405(r4);
          r5 = Reflect.apply(r5, r6, [r4]);
          r4 = r2[0];
          r2 = r2[1];
          r2 = r2[0];
          r0 = void 0;
          r2 = Reflect.apply(r4, r0, [r2]);
          r4 = r2.reuseRows;
          r2 = r3.sessions;
          r7 = Reflect.apply(r4, r0, [r2, r5]);
          r10 = r3.lineageCaptions;
          r12 = r1.lineageCaptions;
          r5 = globalThis;
          r2 = H.globalValue("Object");
          r2 = r2.is;
          r8 = H.scope(null);
          r8[0] = r10;
          r8[1] = r12;
          r8[2] = r2;
          r2 = true;
          if (!(r10 === r12)) {
            r2 = false;
            if (r10) {
              r2 = false;
              if (r12) {
                r9 = H.globalValue("Object");
                r6 = r9.keys;
                r10 = Reflect.apply(r6, r9, [r10]);
                r9 = r10.length;
                r11 = H.globalValue("Object");
                r6 = r11.keys;
                r6 = Reflect.apply(r6, r11, [r12]);
                r6 = r6.length;
                r6 = r9 === r6;
                if (r6) {
                  r9 = r10.every;
                  r8 = make23854(r8);
                  r6 = Reflect.apply(r9, r10, [r8]);
                }
                r2 = r6;
              }
            }
          }
          if (!(r2)) {
            r6 = r1.lineageCaptions;
          } else {
            r6 = r3.lineageCaptions;
          }
          r2 = {};
          r14 = r2;
          r13 = r1;
          r8 = H.spread(r14, r13);
          H.own(r2, "sessions", r7);
          if (r6) {
            r2.lineageCaptions = r6;
          }
          r6 = H.scope(null);
          r6[0] = r3;
          r6[1] = r2;
          r4 = true;
          if (!(r3 === r2)) {
            r8 = H.globalValue("Object");
            r7 = r8.keys;
            r8 = Reflect.apply(r7, r8, [r3]);
            r7 = r8.length;
            r9 = H.globalValue("Object");
            r5 = r9.keys;
            r5 = Reflect.apply(r5, r9, [r2]);
            r5 = r5.length;
            r5 = r7 === r5;
            if (r5) {
              r7 = r8.every;
              r6 = make23853(r6);
              r5 = Reflect.apply(r7, r8, [r6]);
            }
            r4 = r5;
          }
          if (r4) {
            r2 = r3;
          }
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F23857
  function make23857(env) {
    return H.capture(function fn23857(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = [];
      value[0] = get_deviceId;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F23858
  function make23858(env) {
    return H.capture(function fn23858(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r0 = arg1;
      r3 = {deviceId: null, name: null, online: null};
      r1 = r0.deviceId;
      r3.deviceId = r1;
      r2 = r0.name;
      if (!(r2)) {
        r2 = r0.deviceId;
      }
      r1 = env;
      r3.name = r2;
      r2 = r0.online;
      r3.online = r2;
      r2 = r1[0];
      r1 = r2.get;
      r0 = r0.deviceId;
      r1 = Reflect.apply(r1, r2, [r0]);
      r0 = r3;
      if (r1) {
        r5 = H.scope(null);
        r5[0] = r1;
        r5[1] = r3;
        r2 = true;
        if (!(r1 === r3)) {
          r4 = globalThis;
          r7 = H.globalValue("Object");
          r6 = r7.keys;
          r7 = Reflect.apply(r6, r7, [r1]);
          r6 = r7.length;
          r8 = H.globalValue("Object");
          r4 = r8.keys;
          r4 = Reflect.apply(r4, r8, [r3]);
          r4 = r4.length;
          r4 = r6 === r4;
          if (r4) {
            r6 = r7.every;
            r5 = make23853(r5);
            r4 = Reflect.apply(r6, r7, [r5]);
          }
          r2 = r4;
        }
        r0 = r3;
        if (r2) {
          r0 = r1;
        }
      }
      return r0;
    }, env);
  }

  // F32405
  function make32405(env) {
    return H.capture(function fn32405(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r0 = env;
      r0 = r0[0];
      r1 = r0.sessions;
      r0 = arg2;
      r1 = r1[r0];
      r0 = r3;
      if (r1) {
        r5 = H.scope(null);
        r5[0] = r1;
        r5[1] = r3;
        r2 = true;
        if (!(r1 === r3)) {
          r4 = globalThis;
          r7 = H.globalValue("Object");
          r6 = r7.keys;
          r7 = Reflect.apply(r6, r7, [r1]);
          r6 = r7.length;
          r8 = H.globalValue("Object");
          r4 = r8.keys;
          r4 = Reflect.apply(r4, r8, [r3]);
          r4 = r4.length;
          r4 = r6 === r4;
          if (r4) {
            r6 = r7.every;
            r5 = make23853(r5);
            r4 = Reflect.apply(r6, r7, [r5]);
          }
          r2 = r4;
        }
        r0 = r3;
        if (r2) {
          r0 = r1;
        }
      }
      return r0;
    }, env);
  }

  return make1819(void 0);
};
