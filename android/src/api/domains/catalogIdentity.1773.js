// Metro 1773 · catalogIdentity
module.exports = function(H) {
  // F1774
  function make1774(env) {
    return H.capture(function module1773(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.catalogIdentity = make12222(void 0);
      exports.catalogRevQuery = make12223(void 0);
      exports.toCatalogFetch = make12224(void 0);
      return void 0;
    }, env);
  }

  // F12222 · catalogIdentity
  function make12222(env) {
    return H.capture(function catalogIdentity(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.deviceId;
      if (!(r2)) {
        r2 = "";
      }
      r0 = {deviceId: null, instanceId: null};
      r0.deviceId = r2;
      r1 = r1.instanceId;
      if (!(r1)) {
        r1 = "";
      }
      r0.instanceId = r1;
      return r0;
    }, env);
  }

  // F12223 · catalogRevQuery
  function make12223(env) {
    return H.capture(function catalogRevQuery(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = "";
      r4 = r1;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r4 = Reflect.apply(r2, r3, []);
      }
      if (r4) {
        r2 = globalThis;
        r3 = H.globalValue("encodeURIComponent");
        r0 = void 0;
        r4 = Reflect.apply(r3, r0, [r4]);
        r2 = H.globalValue("HermesInternal");
        r3 = r2.concat;
        r2 = "?rev=";
        r1 = Reflect.apply(r3, r2, [r4]);
      }
      return r1;
    }, env);
  }

  // F12224 · toCatalogFetch
  function make12224(env) {
    return H.capture(function toCatalogFetch(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 14; continue; }
            if (typeof r2 === "object") { block = 16; continue; }
          case 14:
            r2 = {};
          case 16:
            r3 = arg2;
            r1 = {items: null, revision: null, unchanged: null};
            r1.items = r3;
            r4 = r2.revision;
            r3 = "";
            if (!(typeof r4 === "string")) { block = 57; continue; }
            r3 = r2.revision;
          case 57:
            r1.revision = r3;
            r2 = r2.unchanged;
            r0 = true;
            r0 = r2 === r0;
            r1.unchanged = r0;
            return r1;
        }
      }
    }, env);
  }

  return make1774(void 0);
};
