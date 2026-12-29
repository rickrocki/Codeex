// Metro 1762 · mqttLockableRoute
module.exports = function(H) {
  // F1763
  function make1763(env) {
    return H.capture(function module1762(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make12180(void 0);
      scope[4] = make12182(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.mqttLockableRoute = make12179(scope);
      exports.mqttRescueCandidate = make12181(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F12179 · mqttLockableRoute
  function make12179(env) {
    return H.capture(function mqttLockableRoute(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(null);
      r4 = arg1;
      r3 = arg2;
      r2[0] = r3;
      r3 = globalThis;
      r5 = H.globalValue("Array");
      r3 = r5.isArray;
      r3 = Reflect.apply(r3, r5, [r4]);
      if (!(r3)) {
        r4 = [];
      }
      r3 = r4.find;
      r2 = make23607(r2);
      r3 = Reflect.apply(r3, r4, [r2]);
      r2 = null;
      if (r3) {
        r4 = env;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[2];
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r4 = r4.mqttTransportOf;
        r4 = Reflect.apply(r4, r0, [r3]);
        r2 = null;
        if (!(r4)) {
          r2 = r3;
        }
      }
      return r2;
    }, env);
  }

  // F12180 · credentialProblem
  function make12180(env) {
    return H.capture(function credentialProblem(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r2 = globalThis;
      r3 = H.globalValue("String");
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r4.code;
      }
      if (!(r2)) {
        r2 = "";
      }
      r3 = Reflect.apply(r3, r0, [r2]);
      r2 = "unauthorized";
      r0 = r3 === r2;
      if (!(r0)) {
        r2 = "device-revoked";
        r0 = r3 === r2;
      }
      if (!(r0)) {
        r2 = "device-expired";
        r0 = r3 === r2;
      }
      if (!(r0)) {
        r2 = "device-unpaired";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F12181 · mqttRescueCandidate
  function make12181(env) {
    return H.capture(function mqttRescueCandidate(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[4];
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

  // F12182 · _mqttRescueCandidate
  function make12182(env) {
    return H.capture(function _mqttRescueCandidate() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23608(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[4] = r2;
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

  // F23607
  function make23607(env) {
    return H.capture(function fn23607(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r1 = r3;
      if (r1) {
        r2 = r3.url;
        r1 = typeof r2 === "string";
      }
      if (r1) {
        r2 = env;
        r4 = r3.url;
        r3 = r4.trim;
        r6 = Reflect.apply(r3, r4, []);
        r5 = r6.replace;
        r4 = "";
        r3 = new RegExp("\\/+$", "");
        r3 = Reflect.apply(r5, r6, [r3, r4]);
        r2 = r2[0];
        r1 = r3 === r2;
      }
      return r1;
    }, env);
  }

  // F23608
  function make23608(env) {
    return H.capture(function fn23608(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32217(scope));
    }, env);
  }

  // F32217 · ?anon_0_
  function make32217(env) {
    return H.capture(function fn32217(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 825; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 788; continue; }
              handler = 777;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 461; continue; }
              r5 = 1;
              if (r5 === r7) { block = 158; continue; }
              if (r3 === r5) { block = 149; continue; }
              if (r3 === r4) { block = 130; continue; }
              if (!r0) { block = 300; continue; }
              r7 = r1[1];
              r8 = globalThis;
              r10 = H.globalValue("setTimeout");
              r9 = 5000;
              r8 = void 0;
              r7 = make36802(r7);
              r7 = Reflect.apply(r10, r8, [r7, r9]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: "", done: true};
              return r7;
            case 130:
              handler = 777;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 149:
              handler = 777;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 158:
              handler = 777;
              if (r3 === r5) { block = 452; continue; }
              if (r3 === r4) { block = 433; continue; }
              r7 = r1[1];
              r7[2] = r0;
              r9 = r7[2];
              r8 = r1[2];
              r11 = r8[0];
              r8 = r8[1];
              r8 = r8[2];
              r10 = void 0;
              r8 = Reflect.apply(r11, r10, [r8]);
              if (r9) { block = 244; continue; }
              r11 = r8.stopMqttRescue;
              r9 = r7[0];
              r9 = Reflect.apply(r11, r10, [r9]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r9 = {value: "", done: true};
              return r9;
            case 244:
              handler = 777;
              r11 = r8.mqttWakeupFromPath;
              r9 = r7[1];
              r7 = r7[0];
              r8 = r7.sessionId;
              if (r8) { block = 279; continue; }
              r7 = r1[1];
              r7 = r7[0];
              r8 = r7.instanceId;
            case 279:
              handler = 777;
              r7 = r1[1];
              r8 = Reflect.apply(r11, r10, [r9, r8]);
              r7[3] = r8;
              r7 = r7[3];
              if (r7) { block = 361; continue; }
            case 300:
              handler = 777;
              r7 = r1[1];
              r8 = r1[2];
              r11 = r8[0];
              r8 = r8[1];
              r8 = r8[2];
              r9 = void 0;
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.stopMqttRescue;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: "", done: true};
              return r7;
            case 361:
              handler = 777;
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[2];
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.sendMqttWakeup;
              r8 = r7[2];
              r7 = r7[3];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 433:
              handler = 777;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 452:
              handler = 777;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 461:
              handler = 777;
              r5 = 1;
              if (r3 === r5) { block = 768; continue; }
              if (r3 === r4) { block = 749; continue; }
              r7 = env.p;
              r1[2] = r7;
              r10 = H.scope(r7);
              r1[1] = r10;
              r12 = r1[0];
              r9 = void 0;
              r10[0] = r9;
              r10[1] = r9;
              r10[2] = r9;
              r10[3] = r9;
              r8 = r12.session;
              r10[0] = r8;
              r13 = r12.path;
              r10[1] = r13;
              r11 = r12.error;
              r16 = r12.transportFailed;
              r15 = r12.last;
              r14 = r12.active;
              r10 = r12.aborted;
              r12 = r12.routes;
              if (!r16) { block = 730; continue; }
              if (!r15) { block = 730; continue; }
              if (!r14) { block = 730; continue; }
              if (r10) { block = 730; continue; }
              r14 = r7[0];
              r10 = r7[1];
              r10 = r10[2];
              r10 = Reflect.apply(r14, r9, [r10]);
              r10 = r10.mqttServesText;
              r10 = Reflect.apply(r10, r9, [r13]);
              if (!r10) { block = 730; continue; }
              r10 = r7[3];
              r10 = Reflect.apply(r10, r9, [r11]);
              if (r10) { block = 730; continue; }
              r11 = r12.some;
              r10 = make36801(r9);
              r10 = Reflect.apply(r11, r12, [r10]);
              if (r10) { block = 711; continue; }
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = r7.ensureMqttRescue;
              r7 = Reflect.apply(r7, r9, [r8]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 711:
              handler = 777;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: "", done: true};
              return r5;
            case 730:
              handler = 777;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: "", done: true};
              return r5;
            case 749:
              handler = 777;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 768:
              handler = 777;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 777:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 788:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 823; continue; }
              if (r3 === r4) { block = 811; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 811:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 823:
              handler = -1;
              throw r0;
            case 825:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F36801
  function make36801(env) {
    return H.capture(function fn36801(arg1) {
      const get_transport = arg1.transport;
      return get_transport === "mqtt";
    }, env);
  }

  // F36802
  function make36802(env) {
    return H.capture(function fn36802() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r2 = r1[2];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r4 = r2.mqttRescueBase;
      r2 = env;
      r2 = r2[0];
      r4 = Reflect.apply(r4, r0, [r2]);
      if (r4) {
        r1 = r1[2];
        r1 = Reflect.apply(r3, r0, [r1]);
        r1 = r1.stopMqttRescue;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      return r0;
    }, env);
  }

  return make1763(void 0);
};
