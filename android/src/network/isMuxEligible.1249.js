// Metro 1249 · isMuxEligible
module.exports = function(H) {
  // F1250
  function make1250(env) {
    return H.capture(function module1249(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MUX_ELIGIBLE_PATHS = void 0;
      exports.isMuxEligible = make9596(scope);
      exports.mayRetryWriteTransport = make9599(scope);
      exports.shouldFallbackMux = make9597(void 0);
      exports.shouldTryNextRoute = make9598(void 0);
      const global_Set = H.globalValue("Set");
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_PATH = imported.PATH;
      const get_send = get_PATH.send;
      const value3 = [];
      value3[0] = get_send;
      const value4 = dependencies[0];
      const imported2 = metroRequire(value4);
      const get_PATH2 = imported2.PATH;
      const get_stop = get_PATH2.stop;
      value3[1] = get_stop;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_PATH3 = imported3.PATH;
      const get_questionRespond = get_PATH3.questionRespond;
      value3[2] = get_questionRespond;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_PATH4 = imported4.PATH;
      const get_approvalRespond = get_PATH4.approvalRespond;
      value3[3] = get_approvalRespond;
      const value7 = dependencies[0];
      const imported5 = metroRequire(value7);
      const get_PATH5 = imported5.PATH;
      const get_actionCardAct = get_PATH5.actionCardAct;
      value3[4] = get_actionCardAct;
      const get_map = value3.map;
      const value8 = make9600(scope);
      const value9 = Reflect.apply(get_map, value3, [value8]);
      const value10 = Reflect.construct(global_Set, [value9]);
      const value11 = H.isObject(value10) ? value10 : void 0;
      exports.MUX_ELIGIBLE_PATHS = value11;
      scope[2] = value11;
      return void 0;
    }, env);
  }

  // F9596 · isMuxEligible
  function make9596(env) {
    return H.capture(function isMuxEligible(arg1) {
      const value = env[2];
      const get_has = value.has;
      const get_split = arg1.split;
      const value2 = Reflect.apply(get_split, arg1, ["?"]);
      const value3 = value2[0];
      return Reflect.apply(get_has, value, [value3]);
    }, env);
  }

  // F9597 · shouldFallbackMux
  function make9597(env) {
    return H.capture(function shouldFallbackMux(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = 500;
      r1 = r3 >= r0;
      if (!(r1)) {
        r0 = 401;
        r1 = r3 === r0;
      }
      if (!(r1)) {
        r0 = 403;
        r1 = r3 === r0;
      }
      if (!(r1)) {
        r0 = 408;
        r1 = r3 === r0;
      }
      if (!(r1)) {
        r0 = 429;
        r1 = r3 === r0;
      }
      return r1;
    }, env);
  }

  // F9598 · shouldTryNextRoute
  function make9598(env) {
    return H.capture(function shouldTryNextRoute(arg1, arg2) {
      var r0, r1, r2, r3;
      r3 = arg2;
      if (!(r3)) {
        r1 = false;
        return r1;
      }
      r3 = arg1;
      r0 = 500;
      r1 = r3 >= r0;
      if (!(r1)) {
        r0 = 401;
        r1 = r3 === r0;
      }
      if (!(r1)) {
        r0 = 403;
        r1 = r3 === r0;
      }
      if (!(r1)) {
        r0 = 408;
        r1 = r3 === r0;
      }
      if (!(r1)) {
        r0 = 429;
        r1 = r3 === r0;
      }
      return r1;
    }, env);
  }

  // F9599 · mayRetryWriteTransport
  function make9599(env) {
    return H.capture(function mayRetryWriteTransport(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r3 = r2.apiError;
            if (r3) { block = 281; continue; }
            r4 = r2.networkType;
            r3 = "cellular";
            if (!(r4 === r3)) { block = 277; continue; }
            r4 = r2.channel;
            r3 = "lan";
            if (r4 === r3) { block = 61; continue; }
            r4 = r2.channel;
            r3 = "ipv6";
            if (!(r4 === r3)) { block = 273; continue; }
          case 61:
            r3 = env;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[1];
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.isPrivateLanHost;
            r4 = r2.url;
            r2 = globalThis;
            r2 = H.globalValue("String");
            if (r4) { block = 109; continue; }
            r4 = "";
          case 109:
            r4 = Reflect.apply(r2, r1, [r4]);
            r2 = r4.trim;
            r6 = Reflect.apply(r2, r4, []);
            r4 = r6.replace;
            r5 = "";
            r2 = new RegExp("^https?:\\/\\/", "i");
            r6 = Reflect.apply(r4, r6, [r2, r5]);
            r4 = r6.split;
            r2 = new RegExp("[/?#]", "");
            r2 = Reflect.apply(r4, r6, [r2]);
            r7 = r2[0];
            r4 = r7.startsWith;
            r2 = "[";
            r2 = Reflect.apply(r4, r7, [r2]);
            if (r2) { block = 224; continue; }
            r4 = r7.replace;
            r2 = new RegExp(":\\d+$", "");
            r2 = Reflect.apply(r4, r7, [r2, r5]);
            block = 266; continue;
          case 224:
            r5 = r7.indexOf;
            r4 = "]";
            r6 = Reflect.apply(r5, r7, [r4]);
            r0 = 0;
            r4 = r7;
            if (!(r6 > r0)) { block = 263; continue; }
            r5 = r7.slice;
            r0 = 1;
            r4 = Reflect.apply(r5, r7, [r0, r6]);
          case 263:
            r2 = r4;
          case 266:
            r2 = Reflect.apply(r3, r1, [r2]);
            return r2;
          case 273:
            r1 = false;
            return r1;
          case 277:
            r1 = false;
            return r1;
          case 281:
            r1 = false;
            return r1;
        }
      }
    }, env);
  }

  // F9600
  function make9600(env) {
    return H.capture(function fn9600(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_API_BASE = value4.API_BASE;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_API_BASE, arg1]);
    }, env);
  }

  return make1250(void 0);
};
