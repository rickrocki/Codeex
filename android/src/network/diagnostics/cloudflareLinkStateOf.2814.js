// Metro 2814 · cloudflareLinkStateOf
module.exports = function(H) {
  // F2815
  function make2815(env) {
    return H.capture(function module2814(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CLOUDFLARE_CONNECT_TIMEOUT_MS = void 0;
      exports.cloudflareLinkStateOf = make18400(scope);
      exports.CLOUDFLARE_CONNECT_TIMEOUT_MS = 10000;
      scope[0] = 10000;
      return void 0;
    }, env);
  }

  // F18400 · cloudflareLinkStateOf
  function make18400(env) {
    return H.capture(function cloudflareLinkStateOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arguments[1];
            r1 = void 0;
            if (!(r9 === r1)) { block = 26; continue; }
            r4 = globalThis;
            r5 = H.globalValue("Date");
            r4 = r5.now;
            r9 = Reflect.apply(r4, r5, []);
          case 26:
            r4 = arg1;
            if (r4) { block = 38; continue; }
            r5 = "off";
            return r5;
          case 38:
            r5 = r4.enabled;
            r2 = false;
            if (r5 === r2) { block = 304; continue; }
            r5 = r4.error;
            if (r5) { block = 298; continue; }
            r5 = r4.running;
            r2 = true;
            if (!(r5 === r2)) { block = 114; continue; }
            r5 = globalThis;
            r6 = H.globalValue("String");
            r5 = r4.url;
            if (r5) { block = 94; continue; }
            r5 = "";
          case 94:
            r6 = Reflect.apply(r6, r1, [r5]);
            r5 = r6.trim;
            r5 = Reflect.apply(r5, r6, []);
            if (r5) { block = 292; continue; }
          case 114:
            r5 = r4.starting;
            r1 = r5 === r2;
            if (r1) { block = 137; continue; }
            r5 = r4.retrying;
            r1 = r5 === r2;
          case 137:
            if (r1) { block = 150; continue; }
            r5 = r4.waitingForPort;
            r1 = r5 === r2;
          case 150:
            if (r1) { block = 187; continue; }
            r5 = r4.connectingForMs;
            r2 = typeof r5 === "number";
            if (!(typeof r5 === "number")) { block = 184; continue; }
            r5 = r4.connectingForMs;
            r0 = 0;
            r2 = r5 > r0;
          case 184:
            r1 = r2;
          case 187:
            if (r1) { block = 196; continue; }
            r5 = "idle";
            return r5;
          case 196:
            r5 = r4.connectingForMs;
            r0 = 0;
            r6 = 0;
            if (!(typeof r5 === "number")) { block = 220; continue; }
            r6 = r4.connectingForMs;
          case 220:
            r7 = r4.receivedAt;
            r5 = 0;
            if (!(typeof r7 === "number")) { block = 265; continue; }
            r7 = globalThis;
            r8 = H.globalValue("Math");
            r7 = r8.max;
            r4 = r4.receivedAt;
            r4 = r9 - r4;
            r5 = Reflect.apply(r7, r8, [r0, r4]);
          case 265:
            r4 = env;
            r5 = r6 + r5;
            r1 = r4[0];
            r4 = "connecting";
            if (!(r5 >= r1)) { block = 290; continue; }
            r4 = "error";
          case 290:
            return r4;
          case 292:
            r4 = "online";
            return r4;
          case 298:
            r4 = "error";
            return r4;
          case 304:
            r4 = "off";
            return r4;
        }
      }
    }, env);
  }

  return make2815(void 0);
};
