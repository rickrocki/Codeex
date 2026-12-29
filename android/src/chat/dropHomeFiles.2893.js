// Metro 2893 · dropHomeFiles
module.exports = function(H) {
  // F2894
  function make2894(env) {
    return H.capture(function module2893(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.dropHomeFiles = make18693(scope);
      exports.stashHomeFiles = make18691(scope);
      exports.takeHomeFiles = make18692(scope);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      return void 0;
    }, env);
  }

  // F18691 · stashHomeFiles
  function make18691(env) {
    return H.capture(function stashHomeFiles(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      if (r5) {
        r7 = arg2;
        r2 = r7.length;
        r0 = 0;
        if (!(r2 === r0)) {
          r2 = env;
          r4 = r2[0];
          r3 = r4.set;
          r6 = r7.map;
          r1 = void 0;
          r2 = make29532(r1);
          r2 = Reflect.apply(r6, r7, [r2]);
          r2 = Reflect.apply(r3, r4, [r5, r2]);
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F18692 · takeHomeFiles
  function make18692(env) {
    return H.capture(function takeHomeFiles(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      if (!(r4)) {
        r0 = void 0;
        return r0;
      }
      r1 = env;
      r3 = r1[0];
      r1 = r3.get;
      r1 = Reflect.apply(r1, r3, [r4]);
      if (r1) {
        r2 = r3.delete;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      return r1;
    }, env);
  }

  // F18693 · dropHomeFiles
  function make18693(env) {
    return H.capture(function dropHomeFiles(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = env;
      r2 = r1[0];
      if (!(r3)) {
        r1 = r2.clear;
        r1 = Reflect.apply(r1, r2, []);
      } else {
        r1 = r2.delete;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29532
  function make29532(env) {
    return H.capture(function fn29532(arg1) {
      const value = {name: null, uri: null};
      const get_name = arg1.name;
      value.name = get_name;
      const get_uri = arg1.uri;
      value.uri = get_uri;
      return value;
    }, env);
  }

  return make2894(void 0);
};
