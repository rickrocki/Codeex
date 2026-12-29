// Metro 1510 · pairFailureBranch
module.exports = function(H) {
  // F1511
  function make1511(env) {
    return H.capture(function module1510(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.pairFailureBranch = make10933(void 0);
      exports.pairFailureHelpKey = make10934(void 0);
      return void 0;
    }, env);
  }

  // F10933 · pairFailureBranch
  function make10933(env) {
    return H.capture(function pairFailureBranch(arg1) {
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r3 = r2.directUrl;
            if (r3) { block = 88; continue; }
            r3 = r2.tcpUrl;
            if (r3) { block = 88; continue; }
            r5 = r2.customRoutes;
            r0 = null;
            r1 = r5 == r0;
            r4 = void 0;
            if (r1) { block = 43; continue; }
            r4 = r5.length;
          case 43:
            if (r4) { block = 88; continue; }
            r4 = r2.relayUrl;
            if (r4) { block = 82; continue; }
            r2 = r2.relayUrls;
            r0 = r2 == r0;
            r3 = void 0;
            if (r0) { block = 75; continue; }
            r3 = r2.length;
          case 75:
            r2 = "lan";
            if (!r3) { block = 86; continue; }
          case 82:
            r2 = "relay";
          case 86:
            return r2;
          case 88:
            r2 = "provider";
            return r2;
        }
      }
    }, env);
  }

  // F10934 · pairFailureHelpKey
  function make10934(env) {
    return H.capture(function pairFailureHelpKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = "pair.fail.provider";
      r1 = "provider";
      if (!(r3 === r1)) {
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r2 = r1.concat;
        r1 = "pair.fail.";
        r0 = Reflect.apply(r2, r1, [r3]);
      }
      return r0;
    }, env);
  }

  return make1511(void 0);
};
