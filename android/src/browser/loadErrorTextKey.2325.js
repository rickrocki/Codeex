// Metro 2325 · loadErrorTextKey
module.exports = function(H) {
  // F2326
  function make2326(env) {
    return H.capture(function module2325(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.loadErrorTextKey = make16258(scope);
      const value2 = [-6, -102];
      scope[0] = value2;
      const value3 = [-2, -8, -9];
      scope[1] = value3;
      const value4 = [-1004];
      scope[2] = value4;
      const value5 = [-1003, -1001, -1005, -1006];
      scope[3] = value5;
      const value6 = [-1200, -1201, -1202, -1203, -1204, -1205, -1206];
      scope[4] = value6;
      const value7 = [-1009];
      scope[5] = value7;
      const value8 = new RegExp("ERR_CONNECTION_REFUSED", "i");
      scope[6] = value8;
      const value9 = new RegExp("ERR_INTERNET_DISCONNECTED", "i");
      scope[7] = value9;
      const value10 = new RegExp("ERR_NAME_NOT_RESOLVED|ERR_TIMED_OUT|ERR_ADDRESS_UNREACHABLE", "i");
      scope[8] = value10;
      return void 0;
    }, env);
  }

  // F16258 · loadErrorTextKey
  function make16258(env) {
    return H.capture(function loadErrorTextKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r3 = r2.platform;
      r6 = r2.code;
      r4 = r2.description;
      r2 = "android";
      r0 = r3 === r2;
      if (!(r0)) {
        r2 = "ios";
        if (!(r3 === r2)) {
          r1 = null;
          return r1;
        }
      }
      if (!(r4)) {
        r4 = "";
      }
      r2 = env;
      if (!(r0)) {
        r5 = r2[2];
        r3 = r5.includes;
        r3 = Reflect.apply(r3, r5, [r6]);
        if (!(r3)) {
          r5 = r2[4];
          r3 = r5.includes;
          r3 = Reflect.apply(r3, r5, [r6]);
          if (!(r3)) {
            r5 = r2[5];
            r3 = r5.includes;
            r3 = Reflect.apply(r3, r5, [r6]);
            if (!(r3)) {
              r5 = r2[3];
              r3 = r5.includes;
              r3 = Reflect.apply(r3, r5, [r6]);
              if (!(r3)) {
                r0 = null;
                return r0;
              }
              r3 = "misc.preview.hostUnreachable";
              return r3;
            }
            r3 = "browser.page.offline";
            return r3;
          }
          r3 = "misc.preview.hostUnreachable";
          return r3;
        }
        r3 = "misc.preview.portNoService";
        return r3;
      }
      r5 = r2[0];
      r3 = r5.includes;
      r3 = Reflect.apply(r3, r5, [r6]);
      if (!(r3)) {
        r5 = r2[6];
        r3 = r5.test;
        r3 = Reflect.apply(r3, r5, [r4]);
        if (!(r3)) {
          r5 = r2[7];
          r3 = r5.test;
          r3 = Reflect.apply(r3, r5, [r4]);
          if (!(r3)) {
            r5 = r2[1];
            r3 = r5.includes;
            r3 = Reflect.apply(r3, r5, [r6]);
            if (!(r3)) {
              r3 = r2[8];
              r2 = r3.test;
              r2 = Reflect.apply(r2, r3, [r4]);
              if (!(r2)) {
                r0 = null;
                return r0;
              }
            }
            r2 = "misc.preview.hostUnreachable";
            return r2;
          }
          r2 = "browser.page.offline";
          return r2;
        }
      }
      r2 = "misc.preview.portNoService";
      return r2;
    }, env);
  }

  return make2326(void 0);
};
