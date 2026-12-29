// Metro 1540 · visibleCustomRoutes
module.exports = function(H) {
  // F1541
  function make1541(env) {
    return H.capture(function module1540(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.visibleCustomRoutes = make11182(void 0);
      return void 0;
    }, env);
  }

  // F11182 · visibleCustomRoutes
  function make11182(env) {
    return H.capture(function visibleCustomRoutes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("Array");
      r1 = r3.isArray;
      r1 = Reflect.apply(r1, r3, [r2]);
      r3 = r2;
      if (!(r1)) {
        r3 = [];
      }
      r2 = r3.filter;
      r0 = void 0;
      r1 = make22990(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F22990
  function make22990(env) {
    return H.capture(function fn22990(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = arg1;
      r1 = null;
      r0 = r2 == r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r2.transport;
      }
      r4 = "mqtt";
      r0 = r5 !== r4;
      if (r0) {
        r1 = r2 == r1;
        r3 = void 0;
        if (!(r1)) {
          r3 = r2.transport;
        }
        r2 = "public";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  return make1541(void 0);
};
