// Metro 1450 · canUseMqttBridge
module.exports = function(H) {
  // F1451
  function make1451(env) {
    return H.capture(function module1450(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make10180(scope);
      const fn_canUseMqttBridge = make10181(scope);
      scope[3] = fn_canUseMqttBridge;
      const fn_parseMqttBroker = make10182(void 0);
      scope[4] = fn_parseMqttBroker;
      const fn_isMqttRoute = make10183(void 0);
      scope[5] = fn_isMqttRoute;
      const fn_mqttWakeupNotice = make10184(scope);
      scope[8] = fn_mqttWakeupNotice;
      const fn_mqttWakeupPayload = make10186(scope);
      scope[9] = fn_mqttWakeupPayload;
      scope[10] = make10189(scope);
      scope[13] = make10195(void 0);
      const fn_startMqttBridge = make10196(scope);
      scope[16] = fn_startMqttBridge;
      scope[17] = make10197(scope);
      scope[18] = make10198(scope);
      scope[19] = make10199(scope);
      const fn_stopMqttBridge = make10202(scope);
      scope[20] = fn_stopMqttBridge;
      const fn_stopMqttBridgeExcept = make10203(scope);
      scope[21] = fn_stopMqttBridgeExcept;
      const fn_runningMqttBase = make10205(scope);
      scope[22] = fn_runningMqttBase;
      const fn_mqttRescueBase = make10206(scope);
      scope[23] = fn_mqttRescueBase;
      scope[24] = make10208(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MQTT_KEEPALIVE_MAX_SEC = void 0;
      exports.MQTT_NOTICE_MAX_BYTES = void 0;
      exports.MQTT_WAKEUP_CURSOR = void 0;
      exports.MQTT_WAKEUP_VERSION = void 0;
      exports.canUseMqttBridge = fn_canUseMqttBridge;
      exports.ensureMqttRescue = make10207(scope);
      exports.isMqttRoute = fn_isMqttRoute;
      exports.mqttBridgeFor = make10200(scope);
      exports.mqttBridgeKey = make10201(void 0);
      exports.mqttRescueBase = fn_mqttRescueBase;
      exports.mqttRoutesFor = make10194(scope);
      exports.mqttServesText = make10190(scope);
      exports.mqttTransportOf = make10192(void 0);
      exports.mqttWakeupFromPath = make10187(scope);
      exports.mqttWakeupKey = make10185(void 0);
      exports.mqttWakeupNotice = fn_mqttWakeupNotice;
      exports.mqttWakeupPayload = fn_mqttWakeupPayload;
      exports.parseMqttBroker = fn_parseMqttBroker;
      exports.pinMqttLast = make10191(void 0);
      exports.runningMqttBase = fn_runningMqttBase;
      exports.sendMqttWakeup = make10188(scope);
      exports.startMqttBridge = fn_startMqttBridge;
      exports.stopMqttBridge = fn_stopMqttBridge;
      exports.stopMqttBridgeExcept = fn_stopMqttBridgeExcept;
      exports.stopMqttRescue = make10209(scope);
      exports.stopOrphanMqttBridges = make10204(scope);
      exports.withoutMqtt = make10193(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      exports.MQTT_WAKEUP_VERSION = 2;
      scope[6] = 2;
      exports.MQTT_KEEPALIVE_MAX_SEC = 60;
      exports.MQTT_NOTICE_MAX_BYTES = 4096;
      exports.MQTT_WAKEUP_CURSOR = "wakeup";
      scope[7] = "wakeup";
      const value6 = ["/session/local-image", "/session/attachment", "/session/file", "/session/archive", "/file/read", "/upload", "/voice/transcribe", "/voice/note", "/voice/speak", "/extension/dev/archive", "/extension/catalog/archive", "/extension/dev/file", "/extension/catalog/file"];
      scope[11] = value6;
      scope[12] = "/api/mobile/v1";
      const global_Map = H.globalValue("Map");
      const value7 = Reflect.construct(global_Map, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[14] = value8;
      const global_Map2 = H.globalValue("Map");
      const value9 = Reflect.construct(global_Map2, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[15] = value10;
      return void 0;
    }, env);
  }

  // F10180 · native
  function make10180(env) {
    return H.capture(function native() {
      const value = env[1];
      const get_NativeModules = value.NativeModules;
      return get_NativeModules.DSHMQTT;
    }, env);
  }

  // F10181 · canUseMqttBridge
  function make10181(env) {
    return H.capture(function canUseMqttBridge() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[1];
      r1 = r1.NativeModules;
      r3 = r1.DSHMQTT;
      r1 = globalThis;
      r2 = H.globalValue("Boolean");
      r1 = r3;
      if (r1) {
        r4 = r3.startAsync;
        r1 = typeof r4 === "function";
      }
      if (r1) {
        r3 = r3.stop;
        r1 = typeof r3 === "function";
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F10182 · parseMqttBroker
  function make10182(env) {
    return H.capture(function parseMqttBroker(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r5 = "";
      r1 = r5;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r4 = Reflect.apply(r2, r3, []);
        r3 = r4.replace;
        r2 = new RegExp("\\/+$", "");
        r1 = Reflect.apply(r3, r4, [r2, r5]);
      }
      r3 = new RegExp("^wss:\\/\\/[^\\s/?#]+", "i");
      r2 = r3.test;
      r2 = Reflect.apply(r2, r3, [r1]);
      if (!(r2)) {
        r0 = null;
        return r0;
      }
      return r1;
    }, env);
  }

  // F10183 · isMqttRoute
  function make10183(env) {
    return H.capture(function isMqttRoute(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = null;
      r0 = r1 == r0;
      r2 = void 0;
      if (!(r0)) {
        r2 = r1.transport;
      }
      r1 = "mqtt";
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F10184 · mqttWakeupNotice
  function make10184(env) {
    return H.capture(function mqttWakeupNotice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.scope(null);
            r4 = arg1;
            r5[0] = r4;
            if (r4) { block = 20; continue; }
            r2 = null;
            return r2;
          case 20:
            r7 = ["method", "path", "headers", "body"];
            r6 = r7.some;
            r5 = make22536(r5);
            r5 = Reflect.apply(r6, r7, [r5]);
            if (r5) { block = 323; continue; }
            r8 = env;
            r5 = "v";
            r2 = r5 in r4;
            if (!r2) { block = 82; continue; }
            r5 = r4.v;
            r2 = r8[6];
            if (!(r5 === r2)) { block = 319; continue; }
          case 82:
            r5 = r4.sessionId;
            r9 = "";
            r7 = r9;
            if (!(typeof r5 === "string")) { block = 116; continue; }
            r6 = r4.sessionId;
            r5 = r6.trim;
            r7 = Reflect.apply(r5, r6, []);
          case 116:
            if (!r7) { block = 315; continue; }
            r5 = r7.length;
            r1 = 256;
            if (r5 > r1) { block = 315; continue; }
            r5 = r4.seq;
            r2 = null;
            r6 = null;
            if (!(typeof r5 === "number")) { block = 207; continue; }
            r5 = globalThis;
            r11 = H.globalValue("Number");
            r10 = r11.isSafeInteger;
            r5 = r4.seq;
            r5 = Reflect.apply(r10, r11, [r5]);
            r6 = null;
            if (!r5) { block = 207; continue; }
            r5 = r4.seq;
            r0 = 0;
            r3 = r5 >= r0;
            r6 = null;
            if (!r3) { block = 207; continue; }
            r6 = r4.seq;
          case 207:
            r10 = r4.cursor;
            r5 = r9;
            if (!(typeof r10 === "string")) { block = 274; continue; }
            r10 = r4.cursor;
            r10 = r10.length;
            r0 = 0;
            r3 = r10 > r0;
            r5 = r9;
            if (!r3) { block = 274; continue; }
            r10 = r4.cursor;
            r10 = r10.length;
            r3 = r10 <= r1;
            r5 = r9;
            if (!r3) { block = 274; continue; }
            r5 = r4.cursor;
          case 274:
            if (!(r6 === r2)) { block = 283; continue; }
            if (r5) { block = 283; continue; }
            return r2;
          case 283:
            r4 = {v: null, sessionId: null, seq: null, cursor: null};
            r2 = r8[6];
            r4.v = r2;
            r4.sessionId = r7;
            r4.seq = r6;
            r4.cursor = r5;
            return r4;
          case 315:
            r2 = null;
            return r2;
          case 319:
            r2 = null;
            return r2;
          case 323:
            r2 = null;
            return r2;
        }
      }
    }, env);
  }

  // F10185 · mqttWakeupKey
  function make10185(env) {
    return H.capture(function mqttWakeupKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r1 = r2.seq;
      r0 = null;
      if (!(!(r1 === r0))) {
        r6 = r2.sessionId;
        r5 = r2.cursor;
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r4 = r1.concat;
        r3 = "|cursor:";
        r1 = "";
        r1 = Reflect.apply(r4, r1, [r6, r3, r5]);
      } else {
        r6 = r2.sessionId;
        r5 = r2.seq;
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r4 = r2.concat;
        r3 = "|seq:";
        r2 = "";
        r1 = Reflect.apply(r4, r2, [r6, r3, r5]);
      }
      return r1;
    }, env);
  }

  // F10186 · mqttWakeupPayload
  function make10186(env) {
    return H.capture(function mqttWakeupPayload(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r3 = {v: null, sessionId: null};
      r2 = env;
      r0 = r2[6];
      r3.v = r0;
      r2 = r1.sessionId;
      r3.sessionId = r2;
      r2 = r1.seq;
      r0 = null;
      if (!(r2 === r0)) {
        r2 = r1.seq;
        r3.seq = r2;
      }
      r2 = r1.cursor;
      if (r2) {
        r1 = r1.cursor;
        r3.cursor = r1;
      }
      r1 = globalThis;
      r2 = H.globalValue("JSON");
      r1 = r2.stringify;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F10187 · mqttWakeupFromPath
  function make10187(env) {
    return H.capture(function mqttWakeupFromPath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arguments[1];
      r2 = void 0;
      if (!(!(r5 === r2))) {
        r5 = "";
      }
      r3 = arg1;
      r4 = "";
      r6 = r4;
      if (!(!(typeof r3 === "string"))) {
        r6 = r3;
      }
      r7 = r6.indexOf;
      r3 = "?";
      r7 = Reflect.apply(r7, r6, [r3]);
      r3 = globalThis;
      r8 = H.globalValue("URLSearchParams");
      r0 = 0;
      r1 = r7 >= r0;
      r10 = r6;
      r6 = r4;
      if (r1) {
        r9 = r10.slice;
        r0 = 1;
        r7 = r7 + r0;
        r6 = Reflect.apply(r9, r10, [r7]);
      }
      r7 = void 0;
      r12 = r7;
      r11 = r6;
      r6 = Reflect.construct(r8, [r11]);
      r9 = H.isObject(r6) ? r6 : r7;
      r7 = r9.get;
      r6 = "sessionId";
      r7 = Reflect.apply(r7, r9, [r6]);
      if (!(r7)) {
        r7 = r5;
      }
      r6 = r9.get;
      r5 = "afterSeq";
      r5 = Reflect.apply(r6, r9, [r5]);
      r1 = null;
      r6 = null;
      if (!(r5 === r1)) {
        r10 = new RegExp("^\\d+$", "");
        r8 = r10.test;
        r8 = Reflect.apply(r8, r10, [r5]);
        r6 = null;
        if (r8) {
          r3 = H.globalValue("Number");
          r6 = Reflect.apply(r3, r2, [r5]);
        }
      }
      r3 = env;
      r8 = r9.get;
      r5 = "cursor";
      r5 = Reflect.apply(r8, r9, [r5]);
      if (!(r5)) {
        if (!(!(r6 === r1))) {
          r4 = r3[7];
        }
        r5 = r4;
      }
      r4 = r3[8];
      r3 = {sessionId: null, seq: null, cursor: null};
      r3.sessionId = r7;
      r3.seq = r6;
      r3.cursor = r5;
      r3 = Reflect.apply(r4, r2, [r3]);
      return r3;
    }, env);
  }

  // F10188 · sendMqttWakeup
  function make10188(env) {
    return H.capture(function sendMqttWakeup(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F10189 · _sendMqttWakeup
  function make10189(env) {
    return H.capture(function _sendMqttWakeup() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22537(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F10190 · mqttServesText
  function make10190(env) {
    return H.capture(function mqttServesText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r5 = "";
      r4 = r5;
      if (!(!(typeof r2 === "string"))) {
        r4 = r2;
      }
      r3 = r4.split;
      r2 = "?";
      r2 = Reflect.apply(r3, r4, [r2]);
      r4 = r2[0];
      r3 = r4.replace;
      r2 = new RegExp("\\/+$", "");
      r6 = Reflect.apply(r3, r4, [r2, r5]);
      if (!(r6)) {
        r1 = true;
        return r1;
      }
      r3 = env;
      r4 = r6.indexOf;
      r2 = r3[12];
      r7 = Reflect.apply(r4, r6, [r2]);
      r0 = 0;
      r4 = r6;
      if (!(!(r7 >= r0))) {
        r5 = r6.slice;
        r2 = r2.length;
        r2 = r7 + r2;
        r4 = Reflect.apply(r5, r6, [r2]);
      }
      r2 = H.scope(null);
      r2[0] = r4;
      r4 = r3[11];
      r3 = r4.some;
      r2 = make22538(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      r1 = !r2;
      return r1;
    }, env);
  }

  // F10191 · pinMqttLast
  function make10191(env) {
    return H.capture(function pinMqttLast(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r6 = void 0;
              r7 = void 0;
              r4 = [];
              r3 = [];
              r5 = r1;
              r2 = H.begin(r5);
              r0 = "mqtt";
            case 25:
              handler = -1;
              r8 = r5;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r6) { block = 80; continue; }
              handler = 73;
              r7 = r8;
              r8 = r8.transport;
              r10 = r4;
              if (!(r8 === r0)) { block = 58; continue; }
              r10 = r3;
            case 58:
              handler = 73;
              r9 = r10.push;
              r8 = r7;
              r8 = Reflect.apply(r9, r10, [r8]);
              block = 25; continue;
            case 73:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 80:
              handler = -1;
              r0 = r3.length;
              r2 = 0;
              if (r0 > r2) { block = 109; continue; }
              r0 = [];
              r13 = r0;
              r12 = r1;
              r11 = 0;
              r1 = H.append(r13, r12, r11);
              block = 138; continue;
            case 109:
              handler = -1;
              r1 = [];
              r13 = r1;
              r12 = r4;
              r11 = 0;
              r11 = H.append(r13, r12, r11);
              r13 = r1;
              r12 = r3;
              r2 = H.append(r13, r12, r11);
              r0 = r1;
            case 138:
              handler = -1;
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

  // F10192 · mqttTransportOf
  function make10192(env) {
    return H.capture(function mqttTransportOf(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r0 = null;
      r0 = r2 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r2.transport;
      }
      r2 = "mqtt";
      r1 = void 0;
      if (!(!(r3 === r2))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F10193 · withoutMqtt
  function make10193(env) {
    return H.capture(function withoutMqtt(arg1) {
      const get_filter = arg1.filter;
      const value = make22539(void 0);
      return Reflect.apply(get_filter, arg1, [value]);
    }, env);
  }

  // F10194 · mqttRoutesFor
  function make10194(env) {
    return H.capture(function mqttRoutesFor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = arg2;
      r6 = "";
      r5 = r6;
      if (!(!(typeof r3 === "string"))) {
        r5 = r3;
      }
      r4 = r5.split;
      r3 = "?";
      r3 = Reflect.apply(r4, r5, [r3]);
      r5 = r3[0];
      r4 = r5.replace;
      r3 = new RegExp("\\/+$", "");
      r7 = Reflect.apply(r4, r5, [r3, r6]);
      r1 = true;
      if (r7) {
        r4 = env;
        r5 = r7.indexOf;
        r3 = r4[12];
        r8 = Reflect.apply(r5, r7, [r3]);
        r0 = 0;
        r5 = r7;
        if (!(!(r8 >= r0))) {
          r6 = r7.slice;
          r3 = r3.length;
          r3 = r8 + r3;
          r5 = Reflect.apply(r6, r7, [r3]);
        }
        r3 = H.scope(null);
        r3[0] = r5;
        r5 = r4[11];
        r4 = r5.some;
        r3 = make22538(r3);
        r3 = Reflect.apply(r4, r5, [r3]);
        r1 = !r3;
      }
      r5 = arg1;
      if (!(r1)) {
        r4 = r5.filter;
        r1 = void 0;
        r3 = make22539(r1);
        r4 = Reflect.apply(r4, r5, [r3]);
        r3 = {routes: null, blocked: null};
        r3.routes = r4;
        r4 = r4.length;
        r0 = 0;
        r4 = r4 === r0;
        if (r4) {
          r7 = r5.some;
          r6 = make22540(r1);
          r4 = Reflect.apply(r7, r5, [r6]);
        }
        r3.blocked = r4;
        return r3;
      }
      r3 = {routes: null, blocked: false};
      r4 = [];
      r9 = 0;
      r11 = r4;
      r10 = r5;
      r0 = H.append(r11, r10, r9);
      r3.routes = r4;
      return r3;
    }, env);
  }

  // F10195 · keyOf
  function make10195(env) {
    return H.capture(function keyOf(arg1, arg2) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, "|", arg2]);
    }, env);
  }

  // F10196 · startMqttBridge
  function make10196(env) {
    return H.capture(function startMqttBridge(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F10197 · _startMqttBridge
  function make10197(env) {
    return H.capture(function _startMqttBridge() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22541(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F10198 · spawnBridge
  function make10198(env) {
    return H.capture(function spawnBridge(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[19];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F10199 · _spawnBridge
  function make10199(env) {
    return H.capture(function _spawnBridge() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22542(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[19] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F10200 · mqttBridgeFor
  function make10200(env) {
    return H.capture(function mqttBridgeFor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r7 = "";
            r1 = r7;
            if (!(typeof r3 === "string")) { block = 52; continue; }
            r2 = r3.trim;
            r4 = Reflect.apply(r2, r3, []);
            r3 = r4.replace;
            r2 = new RegExp("\\/+$", "");
            r1 = Reflect.apply(r3, r4, [r2, r7]);
          case 52:
            r3 = new RegExp("^wss:\\/\\/[^\\s/?#]+", "i");
            r2 = r3.test;
            r2 = Reflect.apply(r2, r3, [r1]);
            r0 = null;
            r6 = null;
            if (!r2) { block = 86; continue; }
            r6 = r1;
          case 86:
            r2 = arg2;
            r5 = r7;
            if (!(typeof r2 === "string")) { block = 109; continue; }
            r1 = r2.trim;
            r5 = Reflect.apply(r1, r2, []);
          case 109:
            if (!r6) { block = 115; continue; }
            if (r5) { block = 117; continue; }
          case 115:
            return r0;
          case 117:
            r1 = env;
            r3 = r1[14];
            r2 = r3.get;
            r1 = globalThis;
            r1 = H.globalValue("HermesInternal");
            r4 = r1.concat;
            r1 = "|";
            r1 = Reflect.apply(r4, r7, [r6, r1, r5]);
            r1 = Reflect.apply(r2, r3, [r1]);
            if (!(r1 == r0)) { block = 166; continue; }
            r1 = null;
          case 166:
            return r1;
        }
      }
    }, env);
  }

  // F10201 · mqttBridgeKey
  function make10201(env) {
    return H.capture(function mqttBridgeKey(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r4 = "";
      r0 = r4;
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r3 = Reflect.apply(r1, r2, []);
        r2 = r3.replace;
        r1 = new RegExp("\\/+$", "");
        r0 = Reflect.apply(r2, r3, [r1, r4]);
      }
      r2 = new RegExp("^wss:\\/\\/[^\\s/?#]+", "i");
      r1 = r2.test;
      r1 = Reflect.apply(r1, r2, [r0]);
      r3 = null;
      if (r1) {
        r3 = r0;
      }
      if (!(r3)) {
        r3 = r4;
      }
      r1 = arg2;
      r2 = r4;
      if (!(!(typeof r1 === "string"))) {
        r0 = r1.trim;
        r2 = Reflect.apply(r0, r1, []);
      }
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r1 = r0.concat;
      r0 = "|";
      r0 = Reflect.apply(r1, r4, [r3, r0, r2]);
      return r0;
    }, env);
  }

  // F10202 · stopMqttBridge
  function make10202(env) {
    return H.capture(function stopMqttBridge(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r4 = arg1;
              r0 = void 0;
              r8 = void 0;
              r2 = r1[2];
              r3 = Reflect.apply(r2, r0, []);
              if (r4 === r0) { block = 29; continue; }
              r6 = arg2;
              if (!(r6 === r0)) { block = 120; continue; }
            case 29:
              handler = -1;
              r5 = r1[14];
              r2 = r5.values;
              r2 = Reflect.apply(r2, r5, []);
              r7 = r2;
              r5 = H.begin(r7);
              r2 = null;
            case 50:
              handler = -1;
              r9 = r7;
              step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
              r10 = r5;
              if (r10 === r0) { block = 104; continue; }
              handler = 97;
              r8 = r9;
              handler = 93;
              if (r3 == r2) { block = 91; continue; }
              r10 = r3.stop;
              r9 = r8;
              r9 = r9.handle;
              r9 = Reflect.apply(r10, r3, [r9]);
            case 91:
              handler = 93;
              block = 95; continue;
            case 93:
              handler = 97;
              r9 = caught;
            case 95:
              handler = 97;
              block = 50; continue;
            case 97:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 104:
              handler = -1;
              r5 = r1[14];
              r2 = r5.clear;
              r2 = Reflect.apply(r2, r5, []);
              return r0;
            case 120:
              handler = -1;
              r5 = r1[13];
              r2 = r1[4];
              r4 = Reflect.apply(r2, r0, [r4]);
              if (r4) { block = 140; continue; }
              r4 = "";
            case 140:
              handler = -1;
              r2 = globalThis;
              r2 = H.globalValue("String");
              if (r6) { block = 155; continue; }
              r6 = "";
            case 155:
              handler = -1;
              r6 = Reflect.apply(r2, r0, [r6]);
              r2 = r6.trim;
              r2 = Reflect.apply(r2, r6, []);
              r5 = Reflect.apply(r5, r0, [r4, r2]);
              r4 = r1[14];
              r1 = r4.get;
              r1 = Reflect.apply(r1, r4, [r5]);
              if (r1) { block = 194; continue; }
              return r0;
            case 194:
              handler = -1;
              r2 = r4.delete;
              r2 = Reflect.apply(r2, r4, [r5]);
              handler = 229;
              r2 = null;
              if (r3 == r2) { block = 227; continue; }
              r2 = r3.stop;
              r1 = r1.handle;
              r1 = Reflect.apply(r2, r3, [r1]);
            case 227:
              handler = 229;
              block = 231; continue;
            case 229:
              handler = -1;
              r1 = caught;
            case 231:
              handler = -1;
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

  // F10203 · stopMqttBridgeExcept
  function make10203(env) {
    return H.capture(function stopMqttBridgeExcept(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r0 = void 0;
              r7 = void 0;
              r6 = void 0;
              r1 = globalThis;
              r4 = H.globalValue("Set");
              r3 = void 0;
              r14 = arg1;
              r15 = r3;
              r2 = Reflect.construct(r4, [r14]);
              r5 = H.isObject(r2) ? r2 : r3;
              r2 = r8[2];
              r4 = Reflect.apply(r2, r0, []);
              r3 = H.globalValue("Array");
              r2 = r3.from;
              r9 = r8[14];
              r1 = r9.entries;
              r1 = Reflect.apply(r1, r9, []);
              r1 = Reflect.apply(r2, r3, [r1]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = null;
            case 80:
              handler = -1;
              r9 = r3;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r9 = r2;
              if (r9 === r0) { block = 245; continue; }
              handler = 238;
              r12 = r10;
              r9 = H.begin(r12);
              r10 = r12;
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r10 = r9;
              r10 = r10 === r0;
              r11 = void 0;
              if (r10) { block = 125; continue; }
              r11 = r13;
            case 125:
              handler = 238;
              r7 = r11;
              r11 = void 0;
              if (r10) { block = 158; continue; }
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r12 = r9;
              r12 = r12 === r0;
              r11 = void 0;
              r10 = r12;
              if (r12) { block = 158; continue; }
              r11 = r13;
              r10 = r12;
            case 158:
              handler = 238;
              r6 = r11;
              if (r10) { block = 167; continue; }
              H.close(r9, false);
            case 167:
              handler = 238;
              r10 = r5.has;
              r9 = r7;
              r9 = Reflect.apply(r10, r5, [r9]);
              if (r9) { block = 233; continue; }
              r11 = r8[14];
              r10 = r11.delete;
              r9 = r7;
              r9 = Reflect.apply(r10, r11, [r9]);
              handler = 226;
              if (r4 == r1) { block = 224; continue; }
              r10 = r4.stop;
              r9 = r6;
              r9 = r9.handle;
              r9 = Reflect.apply(r10, r4, [r9]);
            case 224:
              handler = 226;
              block = 228; continue;
            case 226:
              handler = 238;
              r9 = caught;
            case 228:
              handler = 238;
              block = 80; continue;
            case 233:
              handler = 238;
              block = 80; continue;
            case 238:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 245:
              handler = -1;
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

  // F10204 · stopOrphanMqttBridges
  function make10204(env) {
    return H.capture(function stopOrphanMqttBridges(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = arg1;
              r0 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = globalThis;
              r2 = H.globalValue("Set");
              r4 = void 0;
              r20 = r4;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r4;
              if (r3) { block = 46; continue; }
              r3 = [];
            case 46:
              handler = -1;
              r6 = r3;
              r4 = H.begin(r6);
              r5 = null;
              r3 = "";
            case 58:
              handler = -1;
              r12 = r6;
              step = H.next(r4); if (step) { r12 = step.value; } else { r4 = r12 = void 0; };
              r13 = r4;
              if (r13 === r0) { block = 303; continue; }
              handler = 296;
              r11 = r12;
              r14 = r12 == r5;
              r13 = void 0;
              if (r14) { block = 92; continue; }
              r13 = r12.instanceId;
            case 92:
              handler = 296;
              r12 = r3;
              if (!(typeof r13 === "string")) { block = 120; continue; }
              r13 = r11;
              r14 = r13.instanceId;
              r13 = r14.trim;
              r12 = Reflect.apply(r13, r14, []);
            case 120:
              handler = 296;
              r10 = r12;
              if (r12) { block = 128; continue; }
              block = 58; continue;
            case 128:
              handler = 296;
              r14 = H.globalValue("Array");
              r13 = r14.isArray;
              r15 = r11;
              r16 = r15 == r5;
              r12 = void 0;
              if (r16) { block = 157; continue; }
              r12 = r15.customRoutes;
            case 157:
              handler = 296;
              r12 = Reflect.apply(r13, r14, [r12]);
              if (r12) { block = 171; continue; }
              r14 = [];
              block = 180; continue;
            case 171:
              handler = 296;
              r12 = r11;
              r14 = r12.customRoutes;
            case 180:
              handler = 296;
              r12 = r14;
              r13 = H.begin(r12);
            case 186:
              handler = 296;
              r14 = r12;
              step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
              r14 = r13;
              if (r14 === r0) { block = 291; continue; }
              handler = 284;
              r9 = r15;
              r14 = r1[5];
              r14 = Reflect.apply(r14, r0, [r15]);
              if (!r14) { block = 282; continue; }
              r14 = r9;
              r14 = r14.url;
              if (!(typeof r14 === "string")) { block = 282; continue; }
              r15 = r1[4];
              r14 = r9;
              r14 = r14.url;
              r14 = Reflect.apply(r15, r0, [r14]);
              r8 = r14;
              if (!r14) { block = 280; continue; }
              r15 = r2.add;
              r17 = r1[13];
              r16 = r8;
              r14 = r10;
              r14 = Reflect.apply(r17, r0, [r16, r14]);
              r14 = Reflect.apply(r15, r2, [r14]);
            case 280:
              handler = 284;
              block = 186; continue;
            case 282:
              handler = 284;
              block = 186; continue;
            case 284:
              handler = 296;
              r12 = caught;
              H.close(r13, true);
              throw r12;
            case 291:
              handler = 296;
              block = 58; continue;
            case 296:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 303:
              handler = -1;
              r1 = r1[21];
              r1 = Reflect.apply(r1, r0, [r2]);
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

  // F10205 · runningMqttBase
  function make10205(env) {
    return H.capture(function runningMqttBase(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r2 = "";
            r1 = r2;
            if (!(typeof r4 === "string")) { block = 52; continue; }
            r3 = r4.trim;
            r5 = Reflect.apply(r3, r4, []);
            r4 = r5.replace;
            r3 = new RegExp("\\/+$", "");
            r1 = Reflect.apply(r4, r5, [r3, r2]);
          case 52:
            r4 = new RegExp("^wss:\\/\\/[^\\s/?#]+", "i");
            r3 = r4.test;
            r3 = Reflect.apply(r3, r4, [r1]);
            r0 = null;
            r7 = null;
            if (!r3) { block = 86; continue; }
            r7 = r1;
          case 86:
            r3 = arg2;
            r6 = r2;
            if (!(typeof r3 === "string")) { block = 109; continue; }
            r1 = r3.trim;
            r6 = Reflect.apply(r1, r3, []);
          case 109:
            if (!r7) { block = 115; continue; }
            if (r6) { block = 117; continue; }
          case 115:
            return r2;
          case 117:
            r1 = env;
            r4 = r1[14];
            r3 = r4.get;
            r1 = globalThis;
            r1 = H.globalValue("HermesInternal");
            r5 = r1.concat;
            r1 = "|";
            r1 = Reflect.apply(r5, r2, [r7, r1, r6]);
            r3 = Reflect.apply(r3, r4, [r1]);
            r0 = r3 == r0;
            r1 = void 0;
            if (r0) { block = 174; continue; }
            r1 = r3.baseUrl;
          case 174:
            if (r1) { block = 180; continue; }
            r1 = r2;
          case 180:
            return r1;
        }
      }
    }, env);
  }

  // F10206 · mqttRescueBase
  function make10206(env) {
    return H.capture(function mqttRescueBase(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r1 = arg1;
              r4 = void 0;
              r6 = void 0;
              r5 = void 0;
              r2 = null;
              r0 = r1 == r2;
              r8 = void 0;
              if (r0) { block = 28; continue; }
              r8 = r1.instanceId;
            case 28:
              handler = -1;
              r0 = "";
              r3 = r0;
              if (!(typeof r8 === "string")) { block = 57; continue; }
              r9 = r1.instanceId;
              r8 = r9.trim;
              r3 = Reflect.apply(r8, r9, []);
            case 57:
              handler = -1;
              r8 = globalThis;
              r9 = H.globalValue("Array");
              r8 = r9.isArray;
              r10 = r1 == r2;
              r2 = void 0;
              if (r10) { block = 85; continue; }
              r2 = r1.customRoutes;
            case 85:
              handler = -1;
              r2 = Reflect.apply(r8, r9, [r2]);
              if (r2) { block = 99; continue; }
              r8 = [];
              block = 105; continue;
            case 99:
              handler = -1;
              r8 = r1.customRoutes;
            case 105:
              handler = -1;
              r1 = r8;
              r2 = H.begin(r1);
            case 111:
              handler = -1;
              r8 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r4) { block = 202; continue; }
              handler = 195;
              r6 = r9;
              r8 = r7[5];
              r8 = Reflect.apply(r8, r4, [r9]);
              if (!r8) { block = 193; continue; }
              r8 = r6;
              r8 = r8.url;
              if (!(typeof r8 === "string")) { block = 193; continue; }
              r9 = r7[22];
              r8 = r6;
              r8 = r8.url;
              r8 = Reflect.apply(r9, r4, [r8, r3]);
              r5 = r8;
              if (r8) { block = 182; continue; }
              block = 111; continue;
            case 182:
              handler = 195;
              r8 = r5;
              handler = -1;
              r9 = r2;
              H.close(r9, false);
              return r8;
            case 193:
              handler = 195;
              block = 111; continue;
            case 195:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 202:
              handler = -1;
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

  // F10207 · ensureMqttRescue
  function make10207(env) {
    return H.capture(function ensureMqttRescue(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[24];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F10208 · _ensureMqttRescue
  function make10208(env) {
    return H.capture(function _ensureMqttRescue() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22543(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[24] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F10209 · stopMqttRescue
  function make10209(env) {
    return H.capture(function stopMqttRescue(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r5 = arguments[1];
              r0 = void 0;
              if (!(r5 === r0)) { block = 16; continue; }
              r5 = "";
            case 16:
              handler = -1;
              r1 = arg1;
              r4 = void 0;
              r2 = null;
              r3 = r1 == r2;
              r7 = void 0;
              if (r3) { block = 37; continue; }
              r7 = r1.instanceId;
            case 37:
              handler = -1;
              r3 = "";
              if (!(typeof r7 === "string")) { block = 63; continue; }
              r8 = r1.instanceId;
              r7 = r8.trim;
              r3 = Reflect.apply(r7, r8, []);
            case 63:
              handler = -1;
              r7 = globalThis;
              r8 = H.globalValue("Array");
              r7 = r8.isArray;
              r9 = r1 == r2;
              r2 = void 0;
              if (r9) { block = 91; continue; }
              r2 = r1.customRoutes;
            case 91:
              handler = -1;
              r2 = Reflect.apply(r7, r8, [r2]);
              if (r2) { block = 105; continue; }
              r7 = [];
              block = 111; continue;
            case 105:
              handler = -1;
              r7 = r1.customRoutes;
            case 111:
              handler = -1;
              r1 = r7;
              r2 = H.begin(r1);
            case 117:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r0) { block = 215; continue; }
              handler = 208;
              r4 = r8;
              r7 = r6[5];
              r7 = Reflect.apply(r7, r0, [r8]);
              if (!r7) { block = 206; continue; }
              r7 = r4;
              r7 = r7.url;
              if (!(typeof r7 === "string")) { block = 206; continue; }
              r8 = r6[22];
              r7 = r4;
              r7 = r7.url;
              r7 = Reflect.apply(r8, r0, [r7, r3]);
              if (r7 === r5) { block = 204; continue; }
              r8 = r6[20];
              r7 = r4;
              r7 = r7.url;
              r7 = Reflect.apply(r8, r0, [r7, r3]);
              block = 117; continue;
            case 204:
              handler = 208;
              block = 117; continue;
            case 206:
              handler = 208;
              block = 117; continue;
            case 208:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 215:
              handler = -1;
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

  // F22536
  function make22536(env) {
    return H.capture(function fn22536(arg1) {
      const value = env[0];
      return arg1 in value;
    }, env);
  }

  // F22537
  function make22537(env) {
    return H.capture(function fn22537(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[7] = 0;
      scope[6] = 0;
      return H.generator(make31676(scope));
    }, env);
  }

  // F22538
  function make22538(env) {
    return H.capture(function fn22538(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r0 = env;
      r3 = r0[0];
      r0 = r3 === r6;
      if (!(r0)) {
        r2 = r3.startsWith;
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r5 = r1.concat;
        r4 = "/";
        r1 = "";
        r1 = Reflect.apply(r5, r1, [r6, r4]);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F22539
  function make22539(env) {
    return H.capture(function fn22539(arg1) {
      const get_transport = arg1.transport;
      return get_transport !== "mqtt";
    }, env);
  }

  // F22540
  function make22540(env) {
    return H.capture(function fn22540(arg1) {
      const get_transport = arg1.transport;
      return get_transport === "mqtt";
    }, env);
  }

  // F22541
  function make22541(env) {
    return H.capture(function fn22541(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31677(scope));
    }, env);
  }

  // F22542
  function make22542(env) {
    return H.capture(function fn22542(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31678(scope));
    }, env);
  }

  // F22543
  function make22543(env) {
    return H.capture(function fn22543(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make31679(scope));
    }, env);
  }

  // F31676 · ?anon_0_
  function make31676(env) {
    return H.capture(function fn31676(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 900; continue; }
              r0 = arg2;
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = globalThis;
              r14 = 1500;
              r13 = void 0;
              r12 = "/";
              r11 = "";
              r10 = null;
              r9 = "abort";
              r8 = env.p;
              if (r17 === r7) { block = 866; continue; }
            case 71:
              handler = 818;
              r2 = r4;
              r1[7] = r4;
              r17 = r1[4];
              if (r16 === r17) { block = 446; continue; }
              if (r5 === r17) { block = 382; continue; }
              if (r4 === r17) { block = 308; continue; }
              if (r3 === r5) { block = 299; continue; }
              if (r3 === r4) { block = 225; continue; }
              r17 = r1[3];
              r17[4] = r0;
              r18 = H.globalValue("Boolean");
              r19 = r17[4];
              r20 = r19 == r10;
              r17 = void 0;
              if (r20) { block = 146; continue; }
              r17 = r19.ok;
            case 146:
              handler = 818;
              r18 = Reflect.apply(r18, r13, [r17]);
              r1[6] = r16;
              r17 = r1[3];
              r20 = H.globalValue("clearTimeout");
              r19 = r17[3];
              r19 = Reflect.apply(r20, r13, [r19]);
              r20 = r17[0];
              if (r20 == r10) { block = 206; continue; }
              r19 = r20.removeEventListener;
              if (r19 == r10) { block = 206; continue; }
              r17 = r1[3];
              r17 = r17[2];
              r17 = Reflect.apply(r19, r20, [r9, r17]);
            case 206:
              handler = 818;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 225:
              handler = 818;
              r1[6] = r16;
              r17 = r1[3];
              r19 = H.globalValue("clearTimeout");
              r18 = r17[3];
              r18 = Reflect.apply(r19, r13, [r18]);
              r19 = r17[0];
              if (r19 == r10) { block = 280; continue; }
              r18 = r19.removeEventListener;
              if (r18 == r10) { block = 280; continue; }
              r17 = r1[3];
              r17 = r17[2];
              r17 = Reflect.apply(r18, r19, [r9, r17]);
            case 280:
              handler = 818;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 299:
              handler = 818;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 308:
              handler = 818;
              r1[6] = r16;
              r17 = r1[3];
              r19 = H.globalValue("clearTimeout");
              r18 = r17[3];
              r18 = Reflect.apply(r19, r13, [r18]);
              r19 = r17[0];
              if (r19 == r10) { block = 363; continue; }
              r18 = r19.removeEventListener;
              if (r18 == r10) { block = 363; continue; }
              r17 = r1[3];
              r17 = r17[2];
              r17 = Reflect.apply(r18, r19, [r9, r17]);
            case 363:
              handler = 818;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: false, done: true};
              return r17;
            case 382:
              handler = 818;
              r18 = r1[3];
              r17 = r1[5];
              r6 = r17;
              r1[6] = r16;
              r20 = H.globalValue("clearTimeout");
              r19 = r18[3];
              r19 = Reflect.apply(r20, r13, [r19]);
              r20 = r18[0];
              if (r20 == r10) { block = 444; continue; }
              r19 = r20.removeEventListener;
              if (r19 == r10) { block = 444; continue; }
              r18 = r1[3];
              r18 = r18[2];
              r18 = Reflect.apply(r19, r20, [r9, r18]);
            case 444:
              handler = 818;
              throw r17;
            case 446:
              handler = 818;
              if (r3 === r5) { block = 809; continue; }
              if (r3 === r4) { block = 790; continue; }
              r19 = H.scope(null);
              r1[3] = r19;
              r20 = r1[0];
              r22 = r1[1];
              r23 = r1[2];
              r19[0] = r23;
              r19[1] = r13;
              r19[2] = r13;
              r19[3] = r13;
              r19[4] = r13;
              r18 = r11;
              if (!(typeof r20 === "string")) { block = 547; continue; }
              r17 = r20.trim;
              r21 = Reflect.apply(r17, r20, []);
              r20 = r21.replace;
              r17 = new RegExp("\\/+$", "");
              r18 = Reflect.apply(r20, r21, [r17, r11]);
            case 547:
              handler = 818;
              if (!r18) { block = 562; continue; }
              r17 = r8[8];
              r17 = Reflect.apply(r17, r13, [r22]);
              if (r17) { block = 581; continue; }
            case 562:
              handler = 818;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: false, done: true};
              return r17;
            case 581:
              handler = 818;
              r17 = H.globalValue("AbortController");
              r20 = void 0;
              r28 = r20;
              r17 = Reflect.construct(r17, []);
              r20 = H.isObject(r17) ? r17 : r20;
              r19[1] = r20;
              r21 = make36487(r19);
              r19[2] = r21;
              if (r23 == r10) { block = 646; continue; }
              r24 = r23.addEventListener;
              if (r24 == r10) { block = 646; continue; }
              r17 = {once: true};
              r17 = Reflect.apply(r24, r23, [r9, r21, r17]);
            case 646:
              handler = 818;
              r24 = r23 == r10;
              r17 = void 0;
              if (r24) { block = 661; continue; }
              r17 = r23.aborted;
            case 661:
              handler = 818;
              if (!r17) { block = 668; continue; }
              r17 = Reflect.apply(r21, r13, []);
            case 668:
              handler = 818;
              r17 = H.globalValue("setTimeout");
              r17 = Reflect.apply(r17, r13, [r21, r14]);
              r19[3] = r17;
              r1[6] = r4;
              r19 = H.globalValue("fetch");
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r18 = Reflect.apply(r17, r11, [r18, r12]);
              r17 = {method: "POST", headers: null, body: null, signal: null};
              r21 = {"content-type": "application/json"};
              r17.headers = r21;
              r21 = r8[9];
              r21 = Reflect.apply(r21, r13, [r22]);
              r17.body = r21;
              r20 = r20.signal;
              r17.signal = r20;
              r18 = Reflect.apply(r19, r13, [r18, r17]);
              r1[4] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 790:
              handler = 818;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 809:
              handler = 818;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 818:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[5] = r17;
              r17 = r1[6];
              if (r16 === r17) { block = 857; continue; }
              if (r5 === r17) { block = 848; continue; }
              r1[4] = r4;
              block = 71; continue;
            case 848:
              handler = -1;
              r1[4] = r5;
              block = 71; continue;
            case 857:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 866:
              handler = -1;
              if (r3 === r5) { block = 898; continue; }
              if (r3 === r4) { block = 886; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 886:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 898:
              handler = -1;
              throw r0;
            case 900:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31677 · ?anon_0_
  function make31677(env) {
    return H.capture(function fn31677(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 629; continue; }
              r0 = arg2;
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r11 = 0;
              r5 = 1;
              r10 = void 0;
              r9 = env.p;
              r8 = "";
              if (r12 === r7) { block = 595; continue; }
            case 53:
              handler = 560;
              r2 = r4;
              r1[7] = r4;
              r12 = r1[6];
              if (r11 === r12) { block = 291; continue; }
              if (r5 === r12) { block = 236; continue; }
              if (r4 === r12) { block = 197; continue; }
              if (r3 === r5) { block = 188; continue; }
              if (r3 === r4) { block = 139; continue; }
              r1[5] = r11;
              r12 = r1[2];
              r13 = r1[3];
              r14 = r13[15];
              r13 = r14.delete;
              r12 = r12[0];
              r12 = Reflect.apply(r13, r14, [r12]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 139:
              handler = 560;
              r1[5] = r11;
              r12 = r1[2];
              r13 = r1[3];
              r14 = r13[15];
              r13 = r14.delete;
              r12 = r12[0];
              r12 = Reflect.apply(r13, r14, [r12]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 188:
              handler = 560;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 197:
              handler = 560;
              r13 = r1[2];
              r14 = r1[3];
              r12 = r1[4];
              r6 = r12;
              r1[5] = r11;
              r15 = r14[15];
              r14 = r15.delete;
              r13 = r13[0];
              r13 = Reflect.apply(r14, r15, [r13]);
              throw r12;
            case 236:
              handler = 560;
              if (r3 === r5) { block = 282; continue; }
              if (r3 === r4) { block = 263; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 263:
              handler = 560;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 282:
              handler = 560;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 291:
              handler = 560;
              if (r3 === r5) { block = 551; continue; }
              if (r3 === r4) { block = 532; continue; }
              r1[3] = r9;
              r12 = H.scope(null);
              r1[2] = r12;
              r15 = r1[0];
              r14 = r1[1];
              r12[0] = r10;
              r13 = r9[4];
              r16 = Reflect.apply(r13, r10, [r15]);
              r15 = r8;
              if (!(typeof r14 === "string")) { block = 360; continue; }
              r13 = r14.trim;
              r15 = Reflect.apply(r13, r14, []);
            case 360:
              handler = 560;
              if (!r16) { block = 366; continue; }
              if (r15) { block = 381; continue; }
            case 366:
              handler = 560;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              return r13;
            case 381:
              handler = 560;
              r13 = r9[13];
              r17 = Reflect.apply(r13, r10, [r16, r15]);
              r12[0] = r17;
              r13 = r9[14];
              r12 = r13.get;
              r13 = Reflect.apply(r12, r13, [r17]);
              if (r13) { block = 513; continue; }
              r14 = r9[15];
              r12 = r14.get;
              r14 = Reflect.apply(r12, r14, [r17]);
              if (r14) { block = 486; continue; }
              r12 = r9[18];
              r15 = Reflect.apply(r12, r10, [r16, r15, r17]);
              r16 = r9[15];
              r12 = r16.set;
              r12 = Reflect.apply(r12, r16, [r17, r15]);
              r1[5] = r5;
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r15;
              return r12;
            case 486:
              handler = 560;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r14;
              return r12;
            case 513:
              handler = 560;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 532:
              handler = 560;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 551:
              handler = 560;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 560:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[4] = r12;
              r12 = r1[5];
              if (r11 === r12) { block = 586; continue; }
              r1[6] = r4;
              block = 53; continue;
            case 586:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 595:
              handler = -1;
              if (r3 === r5) { block = 627; continue; }
              if (r3 === r4) { block = 615; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 615:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 627:
              handler = -1;
              throw r0;
            case 629:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31678 · ?anon_0_
  function make31678(env) {
    return H.capture(function fn31678(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 793; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = globalThis;
              r8 = "http://127.0.0.1:";
              if (r6 === r7) { block = 759; continue; }
            case 57:
              handler = 718;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r12 === r6) { block = 543; continue; }
              if (r5 === r6) { block = 524; continue; }
              if (r4 === r6) { block = 105; continue; }
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 105:
              handler = 718;
              if (r3 === r5) { block = 515; continue; }
              if (r3 === r4) { block = 492; continue; }
              r13 = r1[3];
              r13[1] = r0;
              r1[5] = r12;
              r6 = r13[1];
              if (!(typeof r6 === "string")) { block = 477; continue; }
              r6 = r13[1];
              if (!r6) { block = 477; continue; }
              r1[5] = r4;
              r15 = H.globalValue("JSON");
              r14 = r15.parse;
              r6 = r13[1];
              r6 = Reflect.apply(r14, r15, [r6]);
              r13[2] = r6;
              r1[5] = r12;
              r6 = r1[3];
              r13 = r6[2];
              if (!r13) { block = 462; continue; }
              r6 = r6[2];
              r6 = r6.error;
              if (typeof r6 === "string") { block = 462; continue; }
              r6 = r1[3];
              r14 = H.globalValue("Number");
              r13 = r6[2];
              r13 = r13.handle;
              r13 = Reflect.apply(r14, r10, [r13]);
              r6[3] = r13;
              r14 = H.globalValue("Number");
              r13 = r6[2];
              r13 = r13.port;
              r13 = Reflect.apply(r14, r10, [r13]);
              r6[4] = r13;
              r14 = H.globalValue("Number");
              r13 = r14.isInteger;
              r6 = r6[3];
              r6 = Reflect.apply(r13, r14, [r6]);
              if (!r6) { block = 447; continue; }
              r6 = r1[3];
              r6 = r6[3];
              if (r6 <= r12) { block = 447; continue; }
              r6 = r1[3];
              r14 = H.globalValue("Number");
              r13 = r14.isInteger;
              r6 = r6[4];
              r6 = Reflect.apply(r13, r14, [r6]);
              if (!r6) { block = 447; continue; }
              r6 = r1[3];
              r6 = r6[4];
              if (r6 <= r12) { block = 447; continue; }
              r6 = r1[3];
              r13 = r1[4];
              r14 = {handle: null, baseUrl: null};
              r15 = r6[3];
              r14.handle = r15;
              r16 = r6[4];
              r15 = H.globalValue("HermesInternal");
              r15 = r15.concat;
              r15 = Reflect.apply(r15, r8, [r16]);
              r14.baseUrl = r15;
              r6[5] = r14;
              r16 = r13[14];
              r15 = r16.set;
              r14 = r6[0];
              r13 = r6[5];
              r13 = Reflect.apply(r15, r16, [r14, r13]);
              r13 = r6[5];
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 447:
              handler = 718;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 462:
              handler = 718;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 477:
              handler = 718;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 492:
              handler = 718;
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 515:
              handler = 718;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 524:
              handler = 718;
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 543:
              handler = 718;
              if (r3 === r5) { block = 709; continue; }
              if (r3 === r4) { block = 690; continue; }
              r1[4] = r11;
              r6 = H.scope(null);
              r1[3] = r6;
              r15 = r1[0];
              r14 = r1[1];
              r13 = r1[2];
              r6[0] = r13;
              r6[1] = r10;
              r6[2] = r10;
              r6[3] = r10;
              r6[4] = r10;
              r6[5] = r10;
              r6 = r11[2];
              r13 = Reflect.apply(r6, r10, []);
              if (!r13) { block = 675; continue; }
              r6 = r13.startAsync;
              if (!(typeof r6 === "function")) { block = 675; continue; }
              r1[5] = r5;
              r6 = r13.startAsync;
              r13 = Reflect.apply(r6, r13, [r15, r14]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 675:
              handler = 718;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 690:
              handler = 718;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 709:
              handler = 718;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 718:
              handler = -1;
              r6 = caught;
              r13 = r1[5];
              if (r12 === r13) { block = 750; continue; }
              if (r5 === r13) { block = 741; continue; }
              r1[6] = r7;
              block = 57; continue;
            case 741:
              handler = -1;
              r1[6] = r5;
              block = 57; continue;
            case 750:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 759:
              handler = -1;
              if (r3 === r5) { block = 791; continue; }
              if (r3 === r4) { block = 779; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 779:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 791:
              handler = -1;
              throw r0;
            case 793:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31679 · ?anon_0_
  function make31679(env) {
    return H.capture(function fn31679(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 747; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = globalThis;
              r10 = null;
              r9 = "";
              r8 = env.p;
              if (r14 === r7) { block = 713; continue; }
            case 57:
              handler = 678;
              r2 = r4;
              r1[8] = r4;
              r14 = r1[7];
              if (r13 === r14) { block = 209; continue; }
              if (r5 === r14) { block = 189; continue; }
              if (r3 === r5) { block = 180; continue; }
              if (r3 === r4) { block = 150; continue; }
              r14 = r1[3];
              r14[3] = r0;
              r15 = r14[3];
              if (r15) { block = 111; continue; }
              r1[6] = r13;
              block = 431; continue;
            case 111:
              handler = 678;
              r14 = r14[3];
              r15 = r14.baseUrl;
              r1[6] = r13;
              r14 = r1[1];
              H.close(r14, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 150:
              handler = 678;
              r1[6] = r13;
              r14 = r1[1];
              H.close(r14, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 180:
              handler = 678;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 189:
              handler = 678;
              r14 = r1[5];
              r6 = r14;
              r1[6] = r13;
              r15 = r1[1];
              H.close(r15, true);
              throw r14;
            case 209:
              handler = 678;
              if (r3 === r5) { block = 669; continue; }
              if (r3 === r4) { block = 650; continue; }
              r1[4] = r8;
              r15 = H.scope(null);
              r1[3] = r15;
              r16 = r1[0];
              r15[0] = r12;
              r15[1] = r12;
              r15[2] = r12;
              r15[3] = r12;
              r14 = r8[3];
              r14 = Reflect.apply(r14, r12, []);
              if (r14) { block = 287; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: "", done: true};
              return r14;
            case 287:
              handler = 678;
              r14 = r16 == r10;
              r17 = void 0;
              if (r14) { block = 301; continue; }
              r17 = r16.instanceId;
            case 301:
              handler = 678;
              r14 = r9;
              if (!(typeof r17 === "string")) { block = 326; continue; }
              r18 = r16.instanceId;
              r17 = r18.trim;
              r14 = Reflect.apply(r17, r18, []);
            case 326:
              handler = 678;
              r15[0] = r14;
              if (r14) { block = 352; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: "", done: true};
              return r14;
            case 352:
              handler = 678;
              r14 = r8[23];
              r15 = Reflect.apply(r14, r12, [r16]);
              if (r15) { block = 631; continue; }
              r18 = H.globalValue("Array");
              r17 = r18.isArray;
              r19 = r16 == r10;
              r14 = void 0;
              if (r19) { block = 393; continue; }
              r14 = r16.customRoutes;
            case 393:
              handler = 678;
              r14 = Reflect.apply(r17, r18, [r14]);
              if (r14) { block = 407; continue; }
              r14 = [];
              block = 413; continue;
            case 407:
              handler = 678;
              r14 = r16.customRoutes;
            case 413:
              handler = 678;
              r1[2] = r14;
              r16 = r14;
              r14 = H.begin(r16);
              r1[2] = r16;
              r1[1] = r14;
            case 431:
              handler = 678;
              r16 = r1[2];
              r14 = r1[1];
              step = H.next(r14); if (step) { r17 = step.value; } else { r14 = r17 = void 0; };
              r1[1] = r14;
              if (r14 === r12) { block = 612; continue; }
              r14 = r1[3];
              r16 = r1[4];
              r1[6] = r5;
              r14[1] = r17;
              r16 = r16[5];
              r14 = r14[1];
              r14 = Reflect.apply(r16, r12, [r14]);
              if (!r14) { block = 603; continue; }
              r14 = r1[3];
              r14 = r14[1];
              r14 = r14.url;
              if (!(typeof r14 === "string")) { block = 603; continue; }
              r14 = r1[3];
              r16 = r1[4];
              r17 = r16[4];
              r16 = r14[1];
              r16 = r16.url;
              r16 = Reflect.apply(r17, r12, [r16]);
              r14[2] = r16;
              r14 = r14[2];
              if (r14) { block = 550; continue; }
              r1[6] = r13;
              block = 431; continue;
            case 550:
              handler = 678;
              r14 = r1[3];
              r16 = r1[4];
              r17 = r16[16];
              r16 = r14[2];
              r14 = r14[0];
              r16 = Reflect.apply(r17, r12, [r16, r14]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r16;
              return r14;
            case 603:
              handler = 678;
              r1[6] = r13;
              block = 431; continue;
            case 612:
              handler = 678;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: "", done: true};
              return r14;
            case 631:
              handler = 678;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 650:
              handler = 678;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 669:
              handler = 678;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 678:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[5] = r14;
              r14 = r1[6];
              if (r13 === r14) { block = 704; continue; }
              r1[7] = r5;
              block = 57; continue;
            case 704:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 713:
              handler = -1;
              if (r3 === r5) { block = 745; continue; }
              if (r3 === r4) { block = 733; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 733:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 745:
              handler = -1;
              throw r0;
            case 747:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36487 · abort
  function make36487(env) {
    return H.capture(function abort() {
      const value = env[1];
      const get_abort = value.abort;
      return Reflect.apply(get_abort, value, []);
    }, env);
  }

  return make1451(void 0);
};
