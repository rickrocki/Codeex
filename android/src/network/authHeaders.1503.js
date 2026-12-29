// Metro 1503 · authHeaders
module.exports = function(H) {
  // F1504
  function make1504(env) {
    return H.capture(function module1503(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.authHeaders = make10877(scope);
      exports.setAuthLanguageTag = make10876(scope);
      exports.setDeviceIdentityHeaders = make10875(scope);
      const value2 = {};
      scope[0] = value2;
      scope[1] = "";
      return void 0;
    }, env);
  }

  // F10875 · setDeviceIdentityHeaders
  function make10875(env) {
    return H.capture(function setDeviceIdentityHeaders(arg1) {
      const value = {};
      H.spread(value, arg1);
      env[0] = value;
      return void 0;
    }, env);
  }

  // F10876 · setAuthLanguageTag
  function make10876(env) {
    return H.capture(function setAuthLanguageTag(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = "";
      if (!(!(typeof r1 === "string"))) {
        r2 = r1;
      }
      r1 = env;
      r1[1] = r2;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F10877 · authHeaders
  function make10877(env) {
    return H.capture(function authHeaders(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = false;
      }
      r3 = arg1;
      r1 = {Cookie: null, Authorization: null, "X-Dsh-Instance": null, "X-Dsh-Mirror-Env": "1", "X-Dsh-Child-Rows": "1"};
      r4 = r3.cookie;
      r1.Cookie = r4;
      r7 = r3.token;
      r4 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r6 = r5.concat;
      r5 = "Bearer ";
      r5 = Reflect.apply(r6, r5, [r7]);
      r1.Authorization = r5;
      r5 = r3.instanceId;
      r1["X-Dsh-Instance"] = r5;
      r5 = r3.deviceCredential;
      if (r5) {
        r6 = r3.deviceCredential;
        r5 = r3.token;
        if (!(!(r6 === r5))) {
          r6 = r3.cookie;
          r8 = r3.token;
          r5 = H.globalValue("HermesInternal");
          r7 = r5.concat;
          r5 = "dsh_lan=";
          r5 = Reflect.apply(r7, r5, [r8]);
          if (!(!(r6 === r5))) {
            r5 = "Cookie";
            r0 = delete r1[r5];
          }
        }
      }
      r5 = r3.deviceId;
      if (!(!(typeof r5 === "string"))) {
        if (r5) {
          r1["X-Dsh-Device"] = r5;
        }
      }
      r5 = r3.deviceCredential;
      if (r5) {
        r3 = r3.deviceCredential;
        r1["X-Dsh-Device-Credential"] = r3;
      }
      r3 = env;
      r6 = H.globalValue("Object");
      r5 = r6.assign;
      r4 = r3[0];
      r4 = Reflect.apply(r5, r6, [r1, r4]);
      r3 = r3[1];
      if (r3) {
        r1["Accept-Language"] = r3;
      }
      if (r2) {
        r2 = "application/json";
        r1["Content-Type"] = r2;
      }
      r2 = arguments[2];
      if (r2) {
        r1["X-Dsh-Request-Id"] = r2;
      }
      return r1;
    }, env);
  }

  return make1504(void 0);
};
