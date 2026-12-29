// Metro 612 · failureCauseKeys
module.exports = function(H) {
  // F613
  function make613(env) {
    return H.capture(function module612(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.failureCauseKeys = make5855(scope);
      exports.failureCauseOf = make5854(scope);
      const global_Set = H.globalValue("Set");
      const value2 = ["AUTH", "QUOTA", "ACCOUNT_QUOTA", "ACCOUNT_SIGNED_OUT", "ACCOUNT_SIGN_IN_REQUIRED"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[0] = value4;
      const global_Set2 = H.globalValue("Set");
      const value5 = ["tunnel-unavailable", "plugin_too_old"];
      const value6 = Reflect.construct(global_Set2, [value5]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[1] = value7;
      const value8 = new RegExp("not connected to this relay", "i");
      scope[2] = value8;
      const global_Set3 = H.globalValue("Set");
      const value9 = ["err.relay.hostOffline", "err.relay.unavailable", "err.relay.upstreamTimeout"];
      const value10 = Reflect.construct(global_Set3, [value9]);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[3] = value11;
      scope[4] = "err.net.httpFailed";
      const global_Set4 = H.globalValue("Set");
      const value12 = [502, 503, 504];
      const value13 = Reflect.construct(global_Set4, [value12]);
      const value14 = H.isObject(value13) ? value13 : void 0;
      scope[5] = value14;
      scope[6] = "err.net.connectFailed";
      scope[7] = "err.net.internalUnknown";
      const value15 = {network: "network", relay: "relay", model: "model"};
      scope[8] = value15;
      return void 0;
    }, env);
  }

  // F5854 · failureCauseOf
  function make5854(env) {
    return H.capture(function failureCauseOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = arg1;
            if (typeof r3 === "string") { block = 379; continue; }
            if (!r3) { block = 28; continue; }
            r2 = r3;
            if (typeof r3 === "object") { block = 30; continue; }
          case 28:
            r2 = {};
          case 30:
            r4 = r2.code;
            r7 = "";
            r2 = r7;
            if (!(typeof r4 === "string")) { block = 53; continue; }
            r2 = r4;
          case 53:
            if (!r3) { block = 67; continue; }
            r4 = r3;
            if (typeof r3 === "object") { block = 69; continue; }
          case 67:
            r4 = {};
          case 69:
            r5 = r4.i18nKey;
            r4 = r7;
            if (!(typeof r5 === "string")) { block = 89; continue; }
            r4 = r5;
          case 89:
            r6 = r1[0];
            r5 = r6.has;
            r5 = Reflect.apply(r5, r6, [r2]);
            if (r5) { block = 373; continue; }
            r6 = r1[1];
            r5 = r6.has;
            r5 = Reflect.apply(r5, r6, [r2]);
            if (r5) { block = 367; continue; }
            r6 = r1[3];
            r5 = r6.has;
            r5 = Reflect.apply(r5, r6, [r4]);
            if (r5) { block = 367; continue; }
            r6 = r1[2];
            r5 = r6.test;
            if (!r3) { block = 172; continue; }
            r8 = r3;
            if (typeof r3 === "object") { block = 174; continue; }
          case 172:
            r8 = {};
          case 174:
            r8 = r8.message;
            if (!(typeof r8 === "string")) { block = 190; continue; }
            r7 = r8;
          case 190:
            r5 = Reflect.apply(r5, r6, [r7]);
            if (r5) { block = 361; continue; }
            r6 = r1[4];
            r5 = false;
            if (!(r4 === r6)) { block = 279; continue; }
            if (!r3) { block = 225; continue; }
            r6 = r3;
            if (typeof r6 === "object") { block = 227; continue; }
          case 225:
            r6 = {};
          case 227:
            r6 = r6.i18nParams;
            r0 = null;
            r0 = r6 == r0;
            r9 = void 0;
            if (r0) { block = 249; continue; }
            r9 = r6.status;
          case 249:
            r6 = typeof r9 === "number";
            if (!(typeof r9 === "number")) { block = 276; continue; }
            r8 = r1[5];
            r7 = r8.has;
            r6 = Reflect.apply(r7, r8, [r9]);
          case 276:
            r5 = r6;
          case 279:
            if (r5) { block = 355; continue; }
            r5 = r1[7];
            if (r4 === r5) { block = 347; continue; }
            r5 = r1[6];
            if (r4 === r5) { block = 341; continue; }
            r5 = "timeout";
            if (r2 === r5) { block = 341; continue; }
            if (r4) { block = 337; continue; }
            if (r2) { block = 333; continue; }
            r2 = globalThis;
            r2 = H.globalValue("Error");
            r0 = r3 instanceof r2;
            if (!r0) { block = 333; continue; }
            r2 = "network";
            return r2;
          case 333:
            r0 = null;
            return r0;
          case 337:
            r0 = null;
            return r0;
          case 341:
            r2 = "network";
            return r2;
          case 347:
            r2 = "host-stuck";
            return r2;
          case 355:
            r2 = "relay";
            return r2;
          case 361:
            r2 = "relay";
            return r2;
          case 367:
            r2 = "relay";
            return r2;
          case 373:
            r2 = "model";
            return r2;
          case 379:
            r2 = r1[2];
            r1 = r2.test;
            r2 = Reflect.apply(r1, r2, [r3]);
            r1 = null;
            if (!r2) { block = 402; continue; }
            r1 = "relay";
          case 402:
            return r1;
        }
      }
    }, env);
  }

  // F5855 · failureCauseKeys
  function make5855(env) {
    return H.capture(function failureCauseKeys(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = r1[8];
      r1 = arg1;
      r5 = r2[r1];
      if (!(r5)) {
        r0 = null;
        return r0;
      }
      r1 = {title: null, body: null, action: null};
      r2 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r6 = r3.concat;
      r3 = ".title";
      r4 = "err.cause.";
      r3 = Reflect.apply(r6, r4, [r5, r3]);
      r1.title = r3;
      r3 = H.globalValue("HermesInternal");
      r6 = r3.concat;
      r3 = ".body";
      r3 = Reflect.apply(r6, r4, [r5, r3]);
      r1.body = r3;
      r2 = H.globalValue("HermesInternal");
      r3 = r2.concat;
      r2 = ".action";
      r2 = Reflect.apply(r3, r4, [r5, r2]);
      r1.action = r2;
      return r1;
    }, env);
  }

  return make613(void 0);
};
