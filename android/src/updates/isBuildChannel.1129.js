// Metro 1129 · isBuildChannel
module.exports = function(H) {
  // F1130
  function make1130(env) {
    return H.capture(function module1129(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CHINA_STOREFRONTS = void 0;
      exports.RUSSIA_STOREFRONTS = void 0;
      exports.isBuildChannel = make8358(scope);
      exports.isChinaStorefront = make8361(scope);
      exports.isFreeUser = make8365(scope);
      exports.isPaidChannel = make8359(scope);
      exports.isRussiaStorefront = make8362(scope);
      exports.isStorefrontExempt = make8364(scope);
      exports.resolveChannel = make8360(scope);
      exports.shouldShowPaywall = make8366(scope);
      exports.shouldShowSubscriptionEntry = make8367(scope);
      exports.showsChinaOnlyFooter = make8363(scope);
      const value2 = ["direct", "direct-paid", "appstore", "dev"];
      scope[0] = value2;
      const value3 = ["appstore", "direct-paid"];
      scope[1] = value3;
      const value4 = ["CHN", "CN", "HKG", "MAC", "TWN"];
      exports.CHINA_STOREFRONTS = value4;
      scope[2] = value4;
      const value5 = ["RUS"];
      exports.RUSSIA_STOREFRONTS = value5;
      scope[3] = value5;
      return void 0;
    }, env);
  }

  // F8358 · isBuildChannel
  function make8358(env) {
    return H.capture(function isBuildChannel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r1 = env;
        r2 = r1[0];
        r1 = r2.includes;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F8359 · isPaidChannel
  function make8359(env) {
    return H.capture(function isPaidChannel(arg1) {
      const value = env[1];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  // F8360 · resolveChannel
  function make8360(env) {
    return H.capture(function resolveChannel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r3 = arg2;
      if (r1) {
        if (!(!(typeof r1 === "object"))) {
          r6 = r1.channel;
          r2 = typeof r6 === "string";
          if (!(!(typeof r6 === "string"))) {
            r4 = env;
            r5 = r4[0];
            r4 = r5.includes;
            r2 = Reflect.apply(r4, r5, [r6]);
          }
          if (!(r2)) {
            r2 = r1.packageName;
            r5 = "";
            if (!(!(typeof r2 === "string"))) {
              r5 = r1.packageName;
            }
            r2 = r1.debuggable;
            r0 = true;
            if (!(r2 === r0)) {
              r4 = r5.endsWith;
              r2 = ".debug";
              r2 = Reflect.apply(r4, r5, [r2]);
              if (!(r2)) {
                r2 = "direct";
                r4 = "ios";
                if (!(!(r3 === r4))) {
                  r2 = "appstore";
                }
                return r2;
              }
            }
            r2 = "dev";
            return r2;
          }
          r1 = r1.channel;
          return r1;
        }
      }
      r1 = "direct";
      r2 = "ios";
      if (!(!(r3 === r2))) {
        r1 = "appstore";
      }
      return r1;
    }, env);
  }

  // F8361 · isChinaStorefront
  function make8361(env) {
    return H.capture(function isChinaStorefront(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      if (r4) {
        r1 = r4.trim;
        r2 = Reflect.apply(r1, r4, []);
        r1 = "";
        if (!(r2 === r1)) {
          r1 = env;
          r3 = r1[2];
          r2 = r3.includes;
          r1 = r4.trim;
          r4 = Reflect.apply(r1, r4, []);
          r1 = r4.toUpperCase;
          r1 = Reflect.apply(r1, r4, []);
          r1 = Reflect.apply(r2, r3, [r1]);
          return r1;
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F8362 · isRussiaStorefront
  function make8362(env) {
    return H.capture(function isRussiaStorefront(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      if (r4) {
        r1 = r4.trim;
        r2 = Reflect.apply(r1, r4, []);
        r1 = "";
        if (!(r2 === r1)) {
          r1 = env;
          r3 = r1[3];
          r2 = r3.includes;
          r1 = r4.trim;
          r4 = Reflect.apply(r1, r4, []);
          r1 = r4.toUpperCase;
          r1 = Reflect.apply(r1, r4, []);
          r1 = Reflect.apply(r2, r3, [r1]);
          return r1;
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F8363 · showsChinaOnlyFooter
  function make8363(env) {
    return H.capture(function showsChinaOnlyFooter(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = "ios";
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r5 = arg2;
        if (r5) {
          r1 = r5.trim;
          r1 = Reflect.apply(r1, r5, []);
          r3 = "";
          if (!(r1 === r3)) {
            r1 = false;
            if (r5) {
              r2 = r5.trim;
              r2 = Reflect.apply(r2, r5, []);
              r1 = false;
              if (!(r2 === r3)) {
                r2 = env;
                r4 = r2[2];
                r3 = r4.includes;
                r2 = r5.trim;
                r5 = Reflect.apply(r2, r5, []);
                r2 = r5.toUpperCase;
                r2 = Reflect.apply(r2, r5, []);
                r1 = Reflect.apply(r3, r4, [r2]);
              }
            }
            return r1;
          }
        }
        r0 = true;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F8364 · isStorefrontExempt
  function make8364(env) {
    return H.capture(function isStorefrontExempt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = "appstore";
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r3 = env;
        r6 = arg2;
        r1 = false;
        if (r6) {
          r2 = r6.trim;
          r4 = Reflect.apply(r2, r6, []);
          r2 = "";
          r1 = false;
          if (!(r4 === r2)) {
            r5 = r3[2];
            r4 = r5.includes;
            r2 = r6.trim;
            r7 = Reflect.apply(r2, r6, []);
            r2 = r7.toUpperCase;
            r2 = Reflect.apply(r2, r7, []);
            r1 = Reflect.apply(r4, r5, [r2]);
          }
        }
        if (!(r1)) {
          r2 = false;
          if (r6) {
            r4 = r6.trim;
            r5 = Reflect.apply(r4, r6, []);
            r4 = "";
            r2 = false;
            if (!(r5 === r4)) {
              r5 = r3[3];
              r4 = r5.includes;
              r3 = r6.trim;
              r6 = Reflect.apply(r3, r6, []);
              r3 = r6.toUpperCase;
              r3 = Reflect.apply(r3, r6, []);
              r2 = Reflect.apply(r4, r5, [r3]);
            }
          }
          r1 = r2;
        }
        return r1;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F8365 · isFreeUser
  function make8365(env) {
    return H.capture(function isFreeUser(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = arg1;
      r2 = r1.paidMode;
      if (!(r2)) {
        r0 = true;
        return r0;
      }
      r3 = r1.channel;
      r7 = r1.storefrontCountry;
      r2 = "appstore";
      r1 = false;
      if (!(!(r3 === r2))) {
        r4 = env;
        r2 = false;
        if (r7) {
          r3 = r7.trim;
          r5 = Reflect.apply(r3, r7, []);
          r3 = "";
          r2 = false;
          if (!(r5 === r3)) {
            r6 = r4[2];
            r5 = r6.includes;
            r3 = r7.trim;
            r8 = Reflect.apply(r3, r7, []);
            r3 = r8.toUpperCase;
            r3 = Reflect.apply(r3, r8, []);
            r2 = Reflect.apply(r5, r6, [r3]);
          }
        }
        if (!(r2)) {
          r3 = false;
          if (r7) {
            r5 = r7.trim;
            r6 = Reflect.apply(r5, r7, []);
            r5 = "";
            r3 = false;
            if (!(r6 === r5)) {
              r6 = r4[3];
              r5 = r6.includes;
              r4 = r7.trim;
              r7 = Reflect.apply(r4, r7, []);
              r4 = r7.toUpperCase;
              r4 = Reflect.apply(r4, r7, []);
              r3 = Reflect.apply(r5, r6, [r4]);
            }
          }
          r2 = r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F8366 · shouldShowPaywall
  function make8366(env) {
    return H.capture(function shouldShowPaywall(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = arg1;
      r3 = r1.paidMode;
      r2 = true;
      if (r3) {
        r5 = r1.channel;
        r9 = r1.storefrontCountry;
        r4 = "appstore";
        r3 = false;
        if (!(!(r5 === r4))) {
          r6 = env;
          r4 = false;
          if (r9) {
            r5 = r9.trim;
            r7 = Reflect.apply(r5, r9, []);
            r5 = "";
            r4 = false;
            if (!(r7 === r5)) {
              r8 = r6[2];
              r7 = r8.includes;
              r5 = r9.trim;
              r10 = Reflect.apply(r5, r9, []);
              r5 = r10.toUpperCase;
              r5 = Reflect.apply(r5, r10, []);
              r4 = Reflect.apply(r7, r8, [r5]);
            }
          }
          if (!(r4)) {
            r5 = false;
            if (r9) {
              r7 = r9.trim;
              r8 = Reflect.apply(r7, r9, []);
              r7 = "";
              r5 = false;
              if (!(r8 === r7)) {
                r8 = r6[3];
                r7 = r8.includes;
                r6 = r9.trim;
                r9 = Reflect.apply(r6, r9, []);
                r6 = r9.toUpperCase;
                r6 = Reflect.apply(r6, r9, []);
                r5 = Reflect.apply(r7, r8, [r6]);
              }
            }
            r4 = r5;
          }
          r3 = r4;
        }
        r2 = r3;
      }
      if (!(r2)) {
        r2 = r1.entitled;
        r0 = null;
        if (!(r2 === r0)) {
          r2 = r1.entitled;
          if (!(r2)) {
            r1 = r1.trialExpired;
            return r1;
          }
          r0 = false;
          return r0;
        }
        r0 = false;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F8367 · shouldShowSubscriptionEntry
  function make8367(env) {
    return H.capture(function shouldShowSubscriptionEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = arg1;
      r3 = r2.paidMode;
      r1 = true;
      if (r3) {
        r4 = r2.channel;
        r8 = r2.storefrontCountry;
        r3 = "appstore";
        r2 = false;
        if (!(!(r4 === r3))) {
          r5 = env;
          r3 = false;
          if (r8) {
            r4 = r8.trim;
            r6 = Reflect.apply(r4, r8, []);
            r4 = "";
            r3 = false;
            if (!(r6 === r4)) {
              r7 = r5[2];
              r6 = r7.includes;
              r4 = r8.trim;
              r9 = Reflect.apply(r4, r8, []);
              r4 = r9.toUpperCase;
              r4 = Reflect.apply(r4, r9, []);
              r3 = Reflect.apply(r6, r7, [r4]);
            }
          }
          if (!(r3)) {
            r4 = false;
            if (r8) {
              r6 = r8.trim;
              r7 = Reflect.apply(r6, r8, []);
              r6 = "";
              r4 = false;
              if (!(r7 === r6)) {
                r7 = r5[3];
                r6 = r7.includes;
                r5 = r8.trim;
                r8 = Reflect.apply(r5, r8, []);
                r5 = r8.toUpperCase;
                r5 = Reflect.apply(r5, r8, []);
                r4 = Reflect.apply(r6, r7, [r5]);
              }
            }
            r3 = r4;
          }
          r2 = r3;
        }
        r1 = r2;
      }
      r0 = !r1;
      return r0;
    }, env);
  }

  return make1130(void 0);
};
