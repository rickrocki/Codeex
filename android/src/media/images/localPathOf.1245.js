// Metro 1245 · localPathOf
module.exports = function(H) {
  // F1246
  function make1246(env) {
    return H.capture(function module1245(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.localPathOf = make9577(void 0);
      return void 0;
    }, env);
  }

  // F9577 · localPathOf
  function make9577(env) {
    return H.capture(function localPathOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r2 = r1.startsWith;
              r0 = "file://";
              r2 = Reflect.apply(r2, r1, [r0]);
              if (r2) { block = 24; continue; }
              return r1;
            case 24:
              handler = -1;
              r2 = r1.slice;
              r0 = r0.length;
              r0 = Reflect.apply(r2, r1, [r0]);
              r3 = r0.startsWith;
              r2 = "/";
              r2 = Reflect.apply(r3, r0, [r2]);
              if (r2) { block = 58; continue; }
              return r1;
            case 58:
              handler = 75;
              r1 = globalThis;
              r2 = H.globalValue("decodeURIComponent");
              r1 = void 0;
              r1 = Reflect.apply(r2, r1, [r0]);
              handler = -1;
              return r1;
            case 75:
              handler = -1;
              r1 = caught;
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

  return make1246(void 0);
};
