// Metro 2718 · accountPayloadOf
module.exports = function(H) {
  // F2719
  function make2719(env) {
    return H.capture(function module2718(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.accountPayloadOf = make18083(void 0);
      return void 0;
    }, env);
  }

  // F18083 · accountPayloadOf
  function make18083(env) {
    return H.capture(function accountPayloadOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r5 = r3.profile;
      r1 = {ok: true, status: null, balance: null, avatarUrl: null, links: null};
      r2 = r3.status;
      r1.status = r2;
      r2 = r3.balance;
      r1.balance = r2;
      r7 = r5.status;
      r4 = null;
      r6 = "ready";
      r2 = null;
      if (!(!(r7 === r6))) {
        r7 = r5.avatarUrl;
        r5 = null;
        if (!(!(typeof r7 === "string"))) {
          r6 = r7.trim;
          r7 = Reflect.apply(r6, r7, []);
          r6 = "";
          r5 = null;
          if (!(r7 === r6)) {
            r8 = new RegExp("^https:\\/\\/", "i");
            r6 = r8.test;
            r8 = Reflect.apply(r6, r8, [r7]);
            r6 = null;
            if (r8) {
              r6 = r7;
            }
            r5 = r6;
          }
        }
        r2 = r5;
      }
      r1.avatarUrl = r2;
      r2 = r3.links;
      r0 = r2 == r4;
      r7 = void 0;
      if (!(r0)) {
        r7 = r2.usageUrl;
      }
      r5 = null;
      if (!(!(typeof r7 === "string"))) {
        r2 = r7.trim;
        r7 = Reflect.apply(r2, r7, []);
        r2 = "";
        r5 = null;
        if (!(r7 === r2)) {
          r8 = new RegExp("^https:\\/\\/", "i");
          r2 = r8.test;
          r8 = Reflect.apply(r2, r8, [r7]);
          r2 = null;
          if (r8) {
            r2 = r7;
          }
          r5 = r2;
        }
      }
      r2 = {usageUrl: null, topUpUrl: null};
      r2.usageUrl = r5;
      r3 = r3.links;
      r0 = r3 == r4;
      r6 = void 0;
      if (!(r0)) {
        r6 = r3.topUpUrl;
      }
      r3 = null;
      if (!(!(typeof r6 === "string"))) {
        r5 = r6.trim;
        r5 = Reflect.apply(r5, r6, []);
        r6 = "";
        r3 = null;
        if (!(r5 === r6)) {
          r7 = new RegExp("^https:\\/\\/", "i");
          r6 = r7.test;
          r6 = Reflect.apply(r6, r7, [r5]);
          r4 = null;
          if (r6) {
            r4 = r5;
          }
          r3 = r4;
        }
      }
      r2.topUpUrl = r3;
      r1.links = r2;
      return r1;
    }, env);
  }

  return make2719(void 0);
};
