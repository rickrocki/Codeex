// Metro 1453 · formatLatencyCapped
module.exports = function(H) {
  // F1454
  function make1454(env) {
    return H.capture(function module1453(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LATENCY_DISPLAY_CAP_MS = void 0;
      exports.LATENCY_PROBE_MIN_INTERVAL_MS = void 0;
      exports.TUNNEL_PROBE_ATTEMPTS = void 0;
      exports.TUNNEL_PROBE_BUDGET_MS = void 0;
      exports.TUNNEL_PROBE_TIMEOUT_MS = void 0;
      exports.formatLatencyCapped = make10230(scope);
      exports.formatLatencyMs = make10229(void 0);
      exports.ipv6ChannelAllowed = make10227(scope);
      exports.ipv6TestNote = make10231(scope);
      exports.latencyProbeTarget = make10234(void 0);
      exports.probeHealthUrl = make10228(scope);
      exports.probeOptionsFor = make10232(scope);
      exports.probeRoundBudgetMs = make10233(void 0);
      exports.shouldMeasureLatency = make10235(scope);
      scope[2] = make10236(scope);
      exports.LATENCY_DISPLAY_CAP_MS = 1000;
      scope[3] = 1000;
      exports.TUNNEL_PROBE_BUDGET_MS = 8000;
      exports.TUNNEL_PROBE_ATTEMPTS = 3;
      scope[4] = 3;
      const global_Math = H.globalValue("Math");
      const get_floor = global_Math.floor;
      const get_6666666666665 = 2666.6666666666665;
      const value2 = Reflect.apply(get_floor, global_Math, [get_6666666666665]);
      exports.TUNNEL_PROBE_TIMEOUT_MS = value2;
      scope[5] = value2;
      exports.LATENCY_PROBE_MIN_INTERVAL_MS = 20000;
      scope[6] = 20000;
      return void 0;
    }, env);
  }

  // F10227 · ipv6ChannelAllowed
  function make10227(env) {
    return H.capture(function ipv6ChannelAllowed(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_discoveryAllowed = value4.discoveryAllowed;
      return get_discoveryAllowed(arg1, "ipv6");
    }, env);
  }

  // F10228 · probeHealthUrl
  function make10228(env) {
    return H.capture(function probeHealthUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("String");
      if (!(r4)) {
        r4 = "";
      }
      r2 = env;
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r4]);
      r3 = r4.trim;
      r6 = Reflect.apply(r3, r4, []);
      r4 = r6.replace;
      r5 = "";
      r3 = new RegExp("\\/+$", "");
      r4 = Reflect.apply(r4, r6, [r3, r5]);
      r6 = r2[0];
      r2 = r2[1];
      r3 = r2[4];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r3.API_BASE;
      r2 = r2[4];
      r2 = Reflect.apply(r6, r0, [r2]);
      r2 = r2.PATH;
      r2 = r2.health;
      r1 = H.globalValue("HermesInternal");
      r1 = r1.concat;
      r1 = Reflect.apply(r1, r5, [r4, r3, r2]);
      return r1;
    }, env);
  }

  // F10229 · formatLatencyMs
  function make10229(env) {
    return H.capture(function formatLatencyMs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      if (!(!(typeof r5 === "number"))) {
        r2 = globalThis;
        r4 = H.globalValue("Number");
        r3 = r4.isFinite;
        r3 = Reflect.apply(r3, r4, [r5]);
        if (r3) {
          r0 = 0;
          if (!(r5 < r0)) {
            r0 = 1;
            if (!(r5 < r0)) {
              r4 = H.globalValue("Math");
              r3 = r4.round;
              r5 = Reflect.apply(r3, r4, [r5]);
              r2 = H.globalValue("HermesInternal");
              r4 = r2.concat;
              r3 = " ms";
              r2 = "";
              r2 = Reflect.apply(r4, r2, [r5, r3]);
              return r2;
            }
            r2 = "<1 ms";
            return r2;
          }
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F10230 · formatLatencyCapped
  function make10230(env) {
    return H.capture(function formatLatencyCapped(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            if (!(typeof r9 === "number")) { block = 43; continue; }
            r4 = globalThis;
            r6 = H.globalValue("Number");
            r5 = r6.isFinite;
            r5 = Reflect.apply(r5, r6, [r9]);
            if (!r5) { block = 43; continue; }
            r5 = env;
            r3 = r5[3];
            if (r9 >= r3) { block = 148; continue; }
          case 43:
            r5 = null;
            if (!(typeof r9 === "number")) { block = 146; continue; }
            r6 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r9]);
            r5 = null;
            if (!r7) { block = 146; continue; }
            r0 = 0;
            r2 = r9 < r0;
            r5 = null;
            if (r2) { block = 146; continue; }
            r0 = 1;
            r2 = r9 < r0;
            r5 = "<1 ms";
            if (r2) { block = 146; continue; }
            r8 = H.globalValue("Math");
            r7 = r8.round;
            r9 = Reflect.apply(r7, r8, [r9]);
            r6 = H.globalValue("HermesInternal");
            r8 = r6.concat;
            r7 = " ms";
            r6 = "";
            r5 = Reflect.apply(r8, r6, [r9, r7]);
          case 146:
            return r5;
          case 148:
            r4 = H.globalValue("HermesInternal");
            r6 = r4.concat;
            r5 = "+ ms";
            r4 = "";
            r0 = 1;
            r0 = r3 - r0;
            r4 = Reflect.apply(r6, r4, [r0, r5]);
            return r4;
        }
      }
    }, env);
  }

  // F10231 · ipv6TestNote
  function make10231(env) {
    return H.capture(function ipv6TestNote(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r4 = arg1;
      r1 = "svc.probe.generic";
      r3 = "cellular";
      if (!(!(r4 === r3))) {
        r1 = "svc.probe.cellular";
      }
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F10232 · probeOptionsFor
  function make10232(env) {
    return H.capture(function probeOptionsFor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[0];
      r1 = r2[1];
      r1 = r1[3];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r3 = r1.budgetOf;
      r1 = arg1;
      r3 = Reflect.apply(r3, r0, [r1]);
      r1 = "tunnel";
      if (!(r3 === r1)) {
        return r0;
      }
      r1 = {attempts: null, timeoutMs: null};
      r0 = r2[4];
      r1.attempts = r0;
      r2 = r2[5];
      r1.timeoutMs = r2;
      return r1;
    }, env);
  }

  // F10233 · probeRoundBudgetMs
  function make10233(env) {
    return H.capture(function probeRoundBudgetMs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r5 = r3.attempts;
      r0 = 1;
      r4 = r0;
      if (!(!(typeof r5 === "number"))) {
        r5 = globalThis;
        r8 = H.globalValue("Number");
        r7 = r8.isFinite;
        r6 = r3.attempts;
        r6 = Reflect.apply(r7, r8, [r6]);
        r4 = r0;
        if (r6) {
          r6 = r3.attempts;
          r1 = 0;
          r2 = r6 > r1;
          r4 = r0;
          if (r2) {
            r7 = H.globalValue("Math");
            r6 = r7.floor;
            r5 = r3.attempts;
            r4 = Reflect.apply(r6, r7, [r5]);
          }
        }
      }
      r3 = r3.timeoutMs;
      r3 = r4 * r3;
      return r3;
    }, env);
  }

  // F10234 · latencyProbeTarget
  function make10234(env) {
    return H.capture(function latencyProbeTarget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = globalThis;
            r3 = H.globalValue("String");
            r2 = r1.baseUrl;
            if (r2) { block = 23; continue; }
            r2 = "";
          case 23:
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r2]);
            r2 = r3.trim;
            r3 = Reflect.apply(r2, r3, []);
            if (r3) { block = 46; continue; }
            r0 = null;
            return r0;
          case 46:
            r2 = r1.viaMqttRescue;
            if (r2) { block = 182; continue; }
            r4 = r1.connectionChannel;
            r2 = "lan";
            if (r4 === r2) { block = 160; continue; }
            r4 = r1.connectionChannel;
            r2 = "ipv6";
            if (r4 === r2) { block = 160; continue; }
            r4 = r1.connectionChannel;
            r2 = "relay";
            if (r4 === r2) { block = 160; continue; }
            r4 = r1.connectionChannel;
            r2 = "tunnel";
            if (r4 === r2) { block = 160; continue; }
            r4 = r1.connectionChannel;
            r2 = "p2p";
            if (r4 === r2) { block = 160; continue; }
            r4 = r1.connectionChannel;
            r2 = "tcp";
            if (r4 === r2) { block = 160; continue; }
            r5 = r1.connectionChannel;
            r2 = "unknown";
            r4 = "custom";
            if (!(r5 === r4)) { block = 166; continue; }
          case 160:
            r2 = r1.connectionChannel;
          case 166:
            r1 = {url: null, channel: null};
            r1.url = r3;
            r1.channel = r2;
            return r1;
          case 182:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F10235 · shouldMeasureLatency
  function make10235(env) {
    return H.capture(function shouldMeasureLatency(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r5 = arg1;
      r4 = r5.online;
      r3 = false;
      if (!(r4 === r3)) {
        r6 = r5.now;
        r4 = r5.lastMeasuredAt;
        r4 = r6 - r4;
        r5 = r5.lastMeasuredAt;
        r0 = 0;
        r1 = r5 === r0;
        if (!(r1)) {
          r1 = r4 < r0;
        }
        if (!(r1)) {
          r5 = env;
          r2 = r5[6];
          r1 = r4 >= r2;
        }
        return r1;
      }
      return r3;
    }, env);
  }

  // F10236 · sourceProbeText
  function make10236(env) {
    return H.capture(function sourceProbeText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  return make1454(void 0);
};
