// Metro 1498 · learnRouteLatency
module.exports = function(H) {
  // F1499
  function make1499(env) {
    return H.capture(function module1498(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.learnRouteLatency = make10816(scope);
      exports.recordRouteProbe = make10815(scope);
      exports.resetRouteFacts = make10817(scope);
      exports.routeFactsGeneration = make10814(scope);
      exports.setTimebaseSink = make10813(scope);
      scope[2] = 15000;
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[3] = value3;
      const global_Map2 = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[4] = value5;
      scope[5] = null;
      return void 0;
    }, env);
  }

  // F10813 · setTimebaseSink
  function make10813(env) {
    return H.capture(function setTimebaseSink(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = null;
      if (!(!(typeof r1 === "function"))) {
        r2 = r1;
      }
      r1 = env;
      r1[5] = r2;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F10814 · routeFactsGeneration
  function make10814(env) {
    return H.capture(function routeFactsGeneration(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[3];
      r3 = r4.get;
      r2 = arg1;
      r2 = Reflect.apply(r3, r4, [r2]);
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = 0;
      }
      return r2;
    }, env);
  }

  // F10815 · recordRouteProbe
  function make10815(env) {
    return H.capture(function recordRouteProbe(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = env;
      r3 = arg1;
      r7 = arg2;
      r2 = arg3;
      r4 = r7.foreign;
      if (!(r4)) {
        r4 = r7.verified;
        if (r4) {
          r5 = r1[0];
          r4 = r1[1];
          r4 = r4[0];
          r0 = void 0;
          r4 = Reflect.apply(r5, r0, [r4]);
          r4 = r4.noteRouteVerified;
          r4 = Reflect.apply(r4, r0, [r3, r2]);
        }
        r4 = r7.minMs;
        r0 = null;
        if (!(r4 === r0)) {
          r5 = arg4;
          r4 = "relay";
          if (!(r5 === r4)) {
            r5 = r1[0];
            r4 = r1[1];
            r4 = r4[0];
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r4]);
            r6 = r4.noteRouteLatency;
            r11 = r7.minMs;
            r4 = {ok: null, attempts: null};
            r8 = r7.ok;
            r4.ok = r8;
            r7 = r7.attempts;
            r4.attempts = r7;
            r13 = void 0;
            r12 = r3;
            r10 = r4;
            r9 = r2;
            r4 = Reflect.apply(r6, r13, [r12, r11, r10, r9]);
          }
        }
        r0 = void 0;
        return r0;
      }
      r4 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.noteRouteForeign;
      r1 = Reflect.apply(r1, r0, [r3, r2]);
      return r0;
    }, env);
  }

  // F10816 · learnRouteLatency
  function make10816(env) {
    return H.capture(function learnRouteLatency(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arguments[1];
            r1 = void 0;
            if (!(r6 === r1)) { block = 11; continue; }
            r6 = {};
          case 11:
            r3 = H.scope(env);
            r5 = arg1;
            r3[0] = r6;
            r3[1] = r1;
            r3[2] = r1;
            r3[3] = r1;
            r3[4] = r1;
            r8 = globalThis;
            r4 = H.globalValue("String");
            if (r5) { block = 52; continue; }
            r5 = "";
          case 52:
            r5 = Reflect.apply(r4, r1, [r5]);
            r4 = r5.trim;
            r9 = Reflect.apply(r4, r5, []);
            r7 = r9.replace;
            r4 = "";
            r5 = new RegExp("\\/+$", "");
            r5 = Reflect.apply(r7, r9, [r5, r4]);
            r3[1] = r5;
            if (r5) { block = 104; continue; }
            return r1;
          case 104:
            r9 = r6.scope;
            r2 = null;
            if (!(r9 == r2)) { block = 119; continue; }
            r9 = r4;
          case 119:
            r4 = env;
            r3[2] = r9;
            r10 = r4[3];
            r7 = r10.get;
            r7 = Reflect.apply(r7, r10, [r9]);
            r12 = r9;
            if (!(r7 == r2)) { block = 149; continue; }
            r7 = 0;
          case 149:
            r3[3] = r7;
            r11 = r4[4];
            r7 = r11.get;
            r7 = Reflect.apply(r7, r11, [r12]);
            if (r7) { block = 205; continue; }
            r9 = H.globalValue("Map");
            r10 = void 0;
            r15 = r10;
            r9 = Reflect.construct(r9, []);
            r9 = H.isObject(r9) ? r9 : r10;
            r10 = r11.set;
            r10 = Reflect.apply(r10, r11, [r12, r9]);
            r7 = r9;
          case 205:
            r9 = r7.get;
            r10 = Reflect.apply(r9, r7, [r5]);
            r9 = H.globalValue("performance");
            r8 = r9.now;
            r11 = Reflect.apply(r8, r9, []);
            r9 = r7;
            if (r10) { block = 242; continue; }
            r7 = r4[2];
            block = 251; continue;
          case 242:
            r8 = r10.at;
            r7 = r11 - r8;
          case 251:
            r2 = r10 == r2;
            r8 = void 0;
            if (r2) { block = 265; continue; }
            r8 = r10.pending;
          case 265:
            if (r8) { block = 393; continue; }
            r0 = 0;
            if (!(r7 >= r0)) { block = 285; continue; }
            r2 = r4[2];
            if (r7 < r2) { block = 393; continue; }
          case 285:
            r10 = {};
            r3[4] = r10;
            r8 = r9.set;
            r7 = {at: null, pending: null};
            r7.at = r11;
            r7.pending = r10;
            r7 = Reflect.apply(r8, r9, [r5, r7]);
            r7 = r4[0];
            r4 = r4[1];
            r4 = r4[1];
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.probeRoundTripDetail;
            r6 = Reflect.apply(r4, r1, [r5, r6]);
            r5 = r6.then;
            r4 = make22797(r3);
            r6 = Reflect.apply(r5, r6, [r4]);
            r5 = r6.catch;
            r4 = make22798(r1);
            r5 = Reflect.apply(r5, r6, [r4]);
            r4 = r5.finally;
            r3 = make22799(r3);
            r3 = Reflect.apply(r4, r5, [r3]);
            return r1;
          case 393:
            return r1;
        }
      }
    }, env);
  }

  // F10817 · resetRouteFacts
  function make10817(env) {
    return H.capture(function resetRouteFacts() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arguments[0];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = "";
      }
      r3 = env;
      r7 = r3[3];
      r6 = r7.set;
      r5 = r7.get;
      r5 = Reflect.apply(r5, r7, [r4]);
      r2 = null;
      if (!(!(r5 == r2))) {
        r5 = 0;
      }
      r0 = 1;
      r5 = r5 + r0;
      r5 = Reflect.apply(r6, r7, [r4, r5]);
      r6 = r3[4];
      r5 = r6.delete;
      r5 = Reflect.apply(r5, r6, [r4]);
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[0];
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.forgetRouteFacts;
      r3 = Reflect.apply(r3, r1, [r4]);
      return r1;
    }, env);
  }

  // F22797
  function make22797(env) {
    return H.capture(function fn22797(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = env.p;
            r8 = r3[2];
            r5 = r6[3];
            r4 = r5.get;
            r5 = Reflect.apply(r4, r5, [r8]);
            r2 = null;
            if (!(r5 == r2)) { block = 32; continue; }
            r5 = 0;
          case 32:
            r4 = r3[3];
            if (!(r5 === r4)) { block = 293; continue; }
            r4 = arg1;
            r7 = r3[1];
            r3 = r3[0];
            r9 = r3.channel;
            r5 = r4.foreign;
            if (r5) { block = 202; continue; }
            r5 = r4.verified;
            if (!r5) { block = 111; continue; }
            r10 = r6[0];
            r5 = r6[1];
            r5 = r5[0];
            r1 = void 0;
            r5 = Reflect.apply(r10, r1, [r5]);
            r5 = r5.noteRouteVerified;
            r5 = Reflect.apply(r5, r1, [r7, r8]);
          case 111:
            r5 = r4.minMs;
            if (r5 === r2) { block = 233; continue; }
            r5 = "relay";
            if (r9 === r5) { block = 233; continue; }
            r9 = r6[0];
            r5 = r6[1];
            r5 = r5[0];
            r1 = void 0;
            r5 = Reflect.apply(r9, r1, [r5]);
            r10 = r5.noteRouteLatency;
            r14 = r4.minMs;
            r5 = {ok: null, attempts: null};
            r11 = r4.ok;
            r5.ok = r11;
            r11 = r4.attempts;
            r5.attempts = r11;
            r16 = void 0;
            r15 = r7;
            r13 = r5;
            r12 = r8;
            r5 = Reflect.apply(r10, r16, [r15, r14, r13, r12]);
            block = 233; continue;
          case 202:
            r9 = r6[0];
            r5 = r6[1];
            r5 = r5[0];
            r1 = void 0;
            r5 = Reflect.apply(r9, r1, [r5]);
            r5 = r5.noteRouteForeign;
            r5 = Reflect.apply(r5, r1, [r7, r8]);
          case 233:
            r5 = r4.minMs;
            if (r5 === r2) { block = 289; continue; }
            r5 = r4.foreign;
            if (r5) { block = 289; continue; }
            r5 = r3.onMeasured;
            if (!(r5 == r2)) { block = 266; continue; }
            r5 = r6[5];
          case 266:
            if (r5 == r2) { block = 289; continue; }
            r4 = r4.minMs;
            r3 = r3.channel;
            r2 = void 0;
            r3 = Reflect.apply(r5, r2, [r4, r3]);
          case 289:
            r2 = void 0;
            return r2;
          case 293:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F22798
  function make22798(env) {
    return H.capture(function fn22798() {
      return void 0;
    }, env);
  }

  // F22799
  function make22799(env) {
    return H.capture(function fn22799() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r4 = env.p;
      r6 = r4[4];
      r5 = r6.get;
      r4 = r3[2];
      r7 = Reflect.apply(r5, r6, [r4]);
      r0 = null;
      r2 = r7 == r0;
      r1 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r6 = r7.get;
        r5 = r3[1];
        r4 = Reflect.apply(r6, r7, [r5]);
      }
      r0 = r4 == r0;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4.pending;
      }
      r3 = r3[4];
      if (!(!(r5 === r3))) {
        r3 = "pending";
        r0 = delete r4[r3];
      }
      return r1;
    }, env);
  }

  return make1499(void 0);
};
