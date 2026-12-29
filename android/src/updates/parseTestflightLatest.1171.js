// Metro 1171 · parseTestflightLatest
module.exports = function(H) {
  // F1172
  function make1172(env) {
    return H.capture(function module1171(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[1] = make8918(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.TESTFLIGHT_JOIN_HOST = void 0;
      exports.parseTestflightLatest = make8919(scope);
      exports.testflightUpdateDecision = make8920(void 0);
      exports.TESTFLIGHT_JOIN_HOST = "testflight.apple.com";
      scope[0] = "testflight.apple.com";
      return void 0;
    }, env);
  }

  // F8918 · joinUrlOf
  function make8918(env) {
    return H.capture(function joinUrlOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = void 0;
              if (!(typeof r3 === "string")) { block = 160; continue; }
              r2 = r3.length;
              r1 = 0;
              if (r2 === r1) { block = 160; continue; }
              handler = 154;
              r1 = globalThis;
              r1 = H.globalValue("URL");
              r2 = void 0;
              r5 = r2;
              r4 = r3;
              r1 = Reflect.construct(r1, [r4]);
              r1 = H.isObject(r1) ? r1 : r2;
              r0 = r1;
              r2 = r1.protocol;
              r1 = "https:";
              if (!(r2 === r1)) { block = 150; continue; }
              r1 = env;
              r2 = r0;
              r2 = r2.hostname;
              r1 = r1[0];
              if (!(r2 === r1)) { block = 146; continue; }
              r3 = new RegExp("^\\/join\\/[A-Za-z0-9]+$", "");
              r2 = r3.test;
              r1 = r0;
              r1 = r1.pathname;
              r1 = Reflect.apply(r2, r3, [r1]);
              if (r1) { block = 132; continue; }
              handler = -1;
              r1 = null;
              return r1;
            case 132:
              handler = 154;
              r1 = r0;
              r0 = r1.toString;
              r0 = Reflect.apply(r0, r1, []);
              handler = -1;
              return r0;
            case 146:
              handler = -1;
              r0 = null;
              return r0;
            case 150:
              handler = -1;
              r0 = null;
              return r0;
            case 154:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 160:
              handler = -1;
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

  // F8919 · parseTestflightLatest
  function make8919(env) {
    return H.capture(function parseTestflightLatest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      if (r1) {
        if (!(!(typeof r1 === "object"))) {
          r2 = r1.versionName;
          r3 = "";
          r4 = r3;
          if (!(!(typeof r2 === "string"))) {
            r5 = r1.versionName;
            r2 = r5.trim;
            r4 = Reflect.apply(r2, r5, []);
          }
          r5 = new RegExp("^\\d+\\.\\d+\\.\\d+$", "");
          r2 = r5.test;
          r2 = Reflect.apply(r2, r5, [r4]);
          if (!(r2)) {
            r0 = null;
            return r0;
          }
          r2 = r1.buildNumber;
          if (!(typeof r2 === "number")) {
            r2 = r1.buildNumber;
            if (!(!(typeof r2 === "string"))) {
              r5 = r1.buildNumber;
              r2 = r5.trim;
              r3 = Reflect.apply(r2, r5, []);
            }
          } else {
            r2 = globalThis;
            r5 = H.globalValue("String");
            r2 = r1.buildNumber;
            r0 = void 0;
            r3 = Reflect.apply(r5, r0, [r2]);
          }
          r5 = new RegExp("^[1-9]\\d{0,8}$", "");
          r2 = r5.test;
          r2 = Reflect.apply(r2, r5, [r3]);
          if (!(r2)) {
            r0 = null;
            return r0;
          }
          r2 = env;
          r2 = r2[1];
          r1 = r1.joinUrl;
          r0 = void 0;
          r2 = Reflect.apply(r2, r0, [r1]);
          if (!(r2)) {
            r0 = null;
            return r0;
          }
          r1 = {versionName: null, buildNumber: null, joinUrl: null};
          r1.versionName = r4;
          r1.buildNumber = r3;
          r1.joinUrl = r2;
          return r1;
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F8920 · testflightUpdateDecision
  function make8920(env) {
    return H.capture(function testflightUpdateDecision(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      if (!(r2)) {
        r1 = null;
        return r1;
      }
      r4 = arg2;
      r5 = globalThis;
      r3 = H.globalValue("Number");
      r1 = void 0;
      r4 = Reflect.apply(r3, r1, [r4]);
      r6 = H.globalValue("Number");
      r3 = r6.isSafeInteger;
      r3 = Reflect.apply(r3, r6, [r4]);
      if (r3) {
        r0 = 0;
        if (!(r4 <= r0)) {
          r6 = H.globalValue("Number");
          r3 = r2.buildNumber;
          r3 = Reflect.apply(r6, r1, [r3]);
          r6 = H.globalValue("Number");
          r5 = r6.isSafeInteger;
          r5 = Reflect.apply(r5, r6, [r3]);
          if (r5) {
            if (!(r3 <= r4)) {
              return r2;
            }
          }
          r1 = null;
          return r1;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  return make1172(void 0);
};
