// Metro 1549 · hostWebPath
module.exports = function(H) {
  // F1550
  function make1550(env) {
    return H.capture(function module1549(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.hostWebPath = make11290(void 0);
      exports.normalizeHostWeb = make11289(scope);
      exports.remapHostWebUrl = make11291(void 0);
      scope[0] = "host-web-unavailable";
      return void 0;
    }, env);
  }

  // F11289 · normalizeHostWeb
  function make11289(env) {
    return H.capture(function normalizeHostWeb(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
            r3 = r2.available;
            r1 = true;
            if (!(r3 === r1)) { block = 188; continue; }
            r3 = r2.port;
            if (typeof r3 === "number") { block = 60; continue; }
            r3 = globalThis;
            r3 = H.globalValue("Number");
            r5 = r3.NaN;
            block = 65; continue;
          case 60:
            r5 = r2.port;
          case 65:
            r6 = r2.token;
            r3 = "";
            r4 = r3;
            if (!(typeof r6 === "string")) { block = 101; continue; }
            r7 = r2.token;
            r6 = r7.trim;
            r4 = Reflect.apply(r6, r7, []);
          case 101:
            r6 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isInteger;
            r6 = Reflect.apply(r6, r7, [r5]);
            if (!r6) { block = 176; continue; }
            r0 = 1;
            if (r5 < r0) { block = 176; continue; }
            r0 = 65535;
            if (r5 > r0) { block = 176; continue; }
            if (r4 === r3) { block = 164; continue; }
            r3 = {status: "ready", port: null, token: null};
            r3.port = r5;
            r3.token = r4;
            return r3;
          case 164:
            r3 = {status: "unavailable", reason: "host-web-no-token"};
            return r3;
          case 176:
            r3 = {status: "unavailable", reason: "host-web-bad-port"};
            return r3;
          case 188:
            r3 = r2.reason;
            if (!(typeof r3 === "string")) { block = 223; continue; }
            r4 = r2.reason;
            r3 = r4.trim;
            r4 = Reflect.apply(r3, r4, []);
            r3 = "";
            if (!(r4 === r3)) { block = 232; continue; }
          case 223:
            r3 = env;
            r3 = r3[0];
            block = 246; continue;
          case 232:
            r4 = r2.reason;
            r2 = r4.trim;
            r3 = Reflect.apply(r2, r4, []);
          case 246:
            r2 = {status: "unavailable", reason: null};
            r2.reason = r3;
            return r2;
        }
      }
    }, env);
  }

  // F11290 · hostWebPath
  function make11290(env) {
    return H.capture(function hostWebPath(arg1) {
      const global_encodeURIComponent = H.globalValue("encodeURIComponent");
      const value = global_encodeURIComponent(arg1);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "/?token=", [value]);
    }, env);
  }

  // F11291 · remapHostWebUrl
  function make11291(env) {
    return H.capture(function remapHostWebUrl(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r4 = void 0;
              r1 = void 0;
              if (r5) { block = 14; continue; }
              r0 = null;
              return r0;
            case 14:
              handler = 257;
              r0 = globalThis;
              r2 = H.globalValue("URL");
              r3 = void 0;
              r11 = r3;
              r10 = r5;
              r2 = Reflect.construct(r2, [r10]);
              r1 = H.isObject(r2) ? r2 : r3;
              handler = -1;
              r2 = r1;
              r3 = r2.protocol;
              r2 = "http:";
              if (!(r3 === r2)) { block = 253; continue; }
              r2 = r1;
              r3 = r2.hostname;
              r2 = r3.toLowerCase;
              r6 = Reflect.apply(r2, r3, []);
              r5 = r6.replace;
              r3 = "";
              r2 = new RegExp("^\\[|\\]$", "g");
              r3 = Reflect.apply(r5, r6, [r2, r3]);
              r2 = "localhost";
              if (r3 === r2) { block = 139; continue; }
              r2 = "127.0.0.1";
              if (r3 === r2) { block = 139; continue; }
              r2 = "::1";
              if (!(r3 === r2)) { block = 249; continue; }
            case 139:
              handler = -1;
              r5 = arg2;
              r2 = r1;
              r3 = r2.port;
              r2 = H.globalValue("String");
              r2 = Reflect.apply(r2, r4, [r5]);
              if (!(r3 === r2)) { block = 245; continue; }
              r5 = arg3;
              r2 = 0;
              if (r5 <= r2) { block = 241; continue; }
              r2 = r1;
              r3 = r2.port;
              r2 = H.globalValue("String");
              r2 = Reflect.apply(r2, r4, [r5]);
              if (r3 === r2) { block = 241; continue; }
              r9 = r1.pathname;
              r8 = r1.search;
              r7 = r1.hash;
              r0 = H.globalValue("HermesInternal");
              r1 = r0.concat;
              r11 = "http://localhost:";
              r10 = r5;
              r0 = Reflect.apply(r1, r11, [r10, r9, r8, r7]);
              return r0;
            case 241:
              handler = -1;
              r0 = null;
              return r0;
            case 245:
              handler = -1;
              r0 = null;
              return r0;
            case 249:
              handler = -1;
              r0 = null;
              return r0;
            case 253:
              handler = -1;
              r0 = null;
              return r0;
            case 257:
              handler = -1;
              r0 = caught;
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

  return make1550(void 0);
};
