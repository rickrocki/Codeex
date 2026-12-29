// Metro 2492 · parseExtensionUniversalLink
module.exports = function(H) {
  // F2493
  function make2493(env) {
    return H.capture(function module2492(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.parseExtensionUniversalLink = make17115(void 0);
      return void 0;
    }, env);
  }

  // F17115 · parseExtensionUniversalLink
  function make17115(env) {
    return H.capture(function parseExtensionUniversalLink(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r1 = void 0;
              handler = 192;
              r5 = arg1;
              r2 = globalThis;
              r2 = H.globalValue("URL");
              r3 = void 0;
              r6 = r3;
              r2 = Reflect.construct(r2, [r5]);
              r2 = H.isObject(r2) ? r2 : r3;
              r0 = r2;
              r3 = r2.origin;
              r2 = "https://ai-hub.wnluo.com";
              if (!(r3 === r2)) { block = 188; continue; }
              r2 = r0;
              r3 = r2.pathname;
              r2 = "/extensions";
              if (r3 === r2) { block = 180; continue; }
              r2 = r0;
              r3 = r2.pathname;
              r2 = "/extensions/";
              if (r3 === r2) { block = 180; continue; }
              r3 = new RegExp("^\\/extensions\\/([A-Za-z0-9._-]{1,64})\\/?$", "");
              r2 = r3.exec;
              r0 = r0.pathname;
              r0 = Reflect.apply(r2, r3, [r0]);
              r1 = r0;
              if (!r0) { block = 176; continue; }
              r0 = r1;
              r2 = r0[1];
              r0 = ".";
              if (r2 === r0) { block = 176; continue; }
              r0 = r1;
              r2 = r0[1];
              r0 = "..";
              if (r2 === r0) { block = 176; continue; }
              r0 = {slug: null};
              r1 = r1[1];
              r0.slug = r1;
              handler = -1;
              return r0;
            case 176:
              handler = -1;
              r0 = null;
              return r0;
            case 180:
              handler = -1;
              r0 = {slug: null};
              return r0;
            case 188:
              handler = -1;
              r0 = null;
              return r0;
            case 192:
              handler = -1;
              r0 = caught;
              r0 = null;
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

  return make2493(void 0);
};
