// Metro 1539 · parseNativeReply
module.exports = function(H) {
  // F1540
  function make1540(env) {
    return H.capture(function module1539(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make11167(scope);
      const fn_parseNativeReply = make11169(void 0);
      scope[3] = fn_parseNativeReply;
      const fn_startTunnel = make11172(scope);
      scope[8] = fn_startTunnel;
      scope[9] = make11173(scope);
      const fn_stopTunnel = make11175(scope);
      scope[10] = fn_stopTunnel;
      const fn_tunnelPathState = make11177(scope);
      scope[11] = fn_tunnelPathState;
      scope[12] = make11178(scope);
      scope[13] = make11180(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canUseTunnel = make11168(scope);
      exports.clientPublicKey = make11171(scope);
      exports.newClientKey = make11170(scope);
      exports.parseNativeReply = fn_parseNativeReply;
      exports.startTunnel = fn_startTunnel;
      exports.stopOrphanTunnels = make11176(scope);
      exports.stopTunnel = fn_stopTunnel;
      exports.tunnelBaseUrl = make11174(scope);
      exports.tunnelMonitorFields = make11181(void 0);
      exports.tunnelPath = make11179(scope);
      exports.tunnelPathState = fn_tunnelPathState;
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
      const global_Map = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[4] = value7;
      scope[5] = "__";
      const global_Map2 = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map2, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[6] = value9;
      const global_Map3 = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map3, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[7] = value11;
      return void 0;
    }, env);
  }

  // F11167 · native
  function make11167(env) {
    return H.capture(function native() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = env;
      r0 = r0[1];
      r1 = void 0;
      r2 = H.pilot.codeexTunnel;
      r3 = false;
      r0 = Reflect.apply(r2, r1, [r0, r3]);
      return r0;
    }, env);
  }

  // F11168 · canUseTunnel
  function make11168(env) {
    return H.capture(function canUseTunnel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r2 = r2[1];
      r4 = void 0;
      r5 = H.pilot.codeexTunnel;
      r6 = false;
      r2 = Reflect.apply(r5, r4, [r2, r6]);
      if (r2) {
        r3 = r2.stop;
        if (!(!(typeof r3 === "function"))) {
          r3 = r2.startAsync;
          r0 = typeof r3 === "function";
          if (!(typeof r3 === "function")) {
            r2 = r2.start;
            r0 = typeof r2 === "function";
          }
          return r0;
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F11169 · parseNativeReply
  function make11169(env) {
    return H.capture(function parseNativeReply(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r1 = void 0;
              if (!(typeof r3 === "string")) { block = 124; continue; }
              if (!r3) { block = 124; continue; }
              handler = 110;
              r0 = globalThis;
              r2 = H.globalValue("JSON");
              r0 = r2.parse;
              r0 = Reflect.apply(r0, r2, [r3]);
              r1 = r0;
              if (!r0) { block = 67; continue; }
              r0 = r1;
              if (!(typeof r0 === "object")) { block = 67; continue; }
              r0 = r1;
              r0 = r0.error;
              if (typeof r0 === "string") { block = 89; continue; }
            case 67:
              handler = 110;
              r0 = {ok: true};
              r4 = r1;
              r5 = r0;
              r2 = H.spread(r5, r4);
              handler = -1;
              return r0;
            case 89:
              handler = 110;
              r0 = {ok: false, code: null};
              r1 = r1.error;
              r0.code = r1;
              handler = -1;
              return r0;
            case 110:
              handler = -1;
              r0 = caught;
              r0 = {ok: false, code: "unreadable"};
              return r0;
            case 124:
              handler = -1;
              r0 = {ok: false, code: "unreadable"};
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

  // F11170 · newClientKey
  function make11170(env) {
    return H.capture(function newClientKey() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r0 = env;
      r0 = r0[1];
      r10 = void 0;
      r11 = H.pilot.codeexTunnel;
      r12 = false;
      r1 = Reflect.apply(r11, r10, [r0, r12]);
      if (!(r1)) {
        r0 = "";
        return r0;
      }
      r0 = r1.newClientKey;
      r0 = Reflect.apply(r0, r1, []);
      if (!(r0)) {
        r0 = "";
      }
      return r0;
    }, env);
  }

  // F11171 · clientPublicKey
  function make11171(env) {
    return H.capture(function clientPublicKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r0 = env;
      r0 = r0[1];
      r12 = void 0;
      r13 = H.pilot.codeexTunnel;
      r14 = false;
      r2 = Reflect.apply(r13, r12, [r0, r14]);
      if (!(r2)) {
        r0 = "";
        return r0;
      }
      r1 = arg1;
      r0 = r2.publicKey;
      r0 = Reflect.apply(r0, r2, [r1]);
      if (!(r0)) {
        r0 = "";
      }
      return r0;
    }, env);
  }

  // F11172 · startTunnel
  function make11172(env) {
    return H.capture(function startTunnel(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F11173 · _startTunnel
  function make11173(env) {
    return H.capture(function _startTunnel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22987(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F11174 · tunnelBaseUrl
  function make11174(env) {
    return H.capture(function tunnelBaseUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[4];
      r3 = r4.get;
      r2 = arg1;
      r3 = Reflect.apply(r3, r4, [r2]);
      r0 = null;
      r1 = r3 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.baseUrl;
      }
      if (!(!(r2 == r0))) {
        r2 = "";
      }
      return r2;
    }, env);
  }

  // F11175 · stopTunnel
  function make11175(env) {
    return H.capture(function stopTunnel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r4 = arg1;
              r3 = r2[7];
              r1 = r3.set;
              r0 = r3.get;
              r5 = Reflect.apply(r0, r3, [r4]);
              r0 = null;
              if (!(r5 == r0)) { block = 33; continue; }
              r5 = 0;
            case 33:
              handler = -1;
              r0 = 1;
              r0 = r5 + r0;
              r0 = Reflect.apply(r1, r3, [r4, r0]);
              r3 = r2[4];
              r0 = r3.get;
              r1 = Reflect.apply(r0, r3, [r4]);
              r0 = r3.delete;
              r0 = Reflect.apply(r0, r3, [r4]);
              r0 = void 0;
              if (r1) { block = 77; continue; }
              return r0;
            case 77:
              handler = -1;
              r2 = r2[2];
              r3 = Reflect.apply(r2, r0, []);
              if (!r3) { block = 109; continue; }
              handler = 107;
              r2 = r3.stop;
              r1 = r1.handle;
              r1 = Reflect.apply(r2, r3, [r1]);
              block = 109; continue;
            case 107:
              handler = -1;
              r1 = caught;
            case 109:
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

  // F11176 · stopOrphanTunnels
  function make11176(env) {
    return H.capture(function stopOrphanTunnels(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r0 = void 0;
              r4 = void 0;
              r1 = globalThis;
              r6 = H.globalValue("Set");
              r3 = void 0;
              r11 = arg1;
              r12 = r3;
              r2 = Reflect.construct(r6, [r11]);
              r3 = H.isObject(r2) ? r2 : r3;
              r2 = H.globalValue("Set");
              r6 = r5[4];
              r1 = r6.keys;
              r10 = Reflect.apply(r1, r6, []);
              r1 = [];
              r9 = 0;
              r11 = r1;
              r9 = H.append(r11, r10, r9);
              r8 = r5[6];
              r6 = r8.keys;
              r10 = Reflect.apply(r6, r8, []);
              r11 = r1;
              r6 = H.append(r11, r10, r9);
              r7 = void 0;
              r12 = r7;
              r11 = r1;
              r6 = Reflect.construct(r2, [r11]);
              r1 = H.isObject(r6) ? r6 : r7;
              r2 = H.begin(r1);
            case 106:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 179; continue; }
              handler = 172;
              r4 = r8;
              r7 = r8.startsWith;
              r6 = r5[5];
              r6 = Reflect.apply(r7, r8, [r6]);
              if (r6) { block = 170; continue; }
              r7 = r3.has;
              r6 = r4;
              r6 = Reflect.apply(r7, r3, [r6]);
              if (r6) { block = 168; continue; }
              r7 = r5[10];
              r6 = r4;
              r6 = Reflect.apply(r7, r0, [r6]);
            case 168:
              handler = 172;
              block = 106; continue;
            case 170:
              handler = 172;
              block = 106; continue;
            case 172:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 179:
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

  // F11177 · tunnelPathState
  function make11177(env) {
    return H.capture(function tunnelPathState(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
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

  // F11178 · _tunnelPathState
  function make11178(env) {
    return H.capture(function _tunnelPathState() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22988(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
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

  // F11179 · tunnelPath
  function make11179(env) {
    return H.capture(function tunnelPath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F11180 · _tunnelPath
  function make11180(env) {
    return H.capture(function _tunnelPath() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22989(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F11181 · tunnelMonitorFields
  function make11181(env) {
    return H.capture(function tunnelMonitorFields(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = r1.tailcat;
            r3 = r1.tailcatKey;
            if (!r2) { block = 30; continue; }
            if (!r3) { block = 30; continue; }
            r1 = r2.address;
            if (r1) { block = 34; continue; }
          case 30:
            r1 = {};
            return r1;
          case 34:
            r1 = globalThis;
            r5 = H.globalValue("Number");
            r4 = r5.isInteger;
            r1 = r2.port;
            r1 = Reflect.apply(r4, r5, [r1]);
            if (!r1) { block = 107; continue; }
            r1 = r2.port;
            r0 = 0;
            if (r1 <= r0) { block = 107; continue; }
            r1 = {tunnelAddress: null, tunnelKey: null, tunnelPort: null};
            r4 = r2.address;
            r1.tunnelAddress = r4;
            r1.tunnelKey = r3;
            r2 = r2.port;
            r1.tunnelPort = r2;
            return r1;
          case 107:
            r1 = {};
            return r1;
        }
      }
    }, env);
  }

  // F22987
  function make22987(env) {
    return H.capture(function fn22987(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[7] = 0;
      scope[8] = 0;
      return H.generator(make31905(scope));
    }, env);
  }

  // F22988
  function make22988(env) {
    return H.capture(function fn22988(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make31906(scope));
    }, env);
  }

  // F22989
  function make22989(env) {
    return H.capture(function fn22989(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make31907(scope));
    }, env);
  }

  // F31905 · ?anon_0_
  function make31905(env) {
    return H.capture(function fn31905(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 660; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 623; continue; }
              handler = 612;
              r2 = r4;
              r1[8] = r4;
              r5 = r1[7];
              r7 = 0;
              if (r7 === r5) { block = 276; continue; }
              r5 = 1;
              if (r3 === r5) { block = 267; continue; }
              if (r3 === r4) { block = 248; continue; }
              r5 = r1[5];
              r8 = r1[6];
              r5[5] = r0;
              r9 = r8[7];
              r8 = r9.get;
              r5 = r5[0];
              r8 = Reflect.apply(r8, r9, [r5]);
              r1[4] = r8;
              r5 = null;
              if (!(r8 == r5)) { block = 120; continue; }
              r1[4] = r7;
            case 120:
              handler = 612;
              r5 = r1[5];
              r9 = r1[4];
              r8 = r5[3];
              if (!(r9 === r8)) { block = 233; continue; }
              r8 = r5[4];
              r8 = r8.generation;
              r5 = r5[3];
              if (r8 === r5) { block = 206; continue; }
              r5 = r1[5];
              r8 = r1[6];
              r11 = r8[8];
              r10 = r5[0];
              r9 = r5[1];
              r8 = r5[2];
              r5 = void 0;
              r8 = Reflect.apply(r11, r5, [r10, r9, r8]);
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r8;
              return r5;
            case 206:
              handler = 612;
              r5 = r1[5];
              r8 = r5[5];
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r8;
              return r5;
            case 233:
              handler = 612;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 248:
              handler = 612;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 267:
              handler = 612;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 276:
              handler = 612;
              r5 = 1;
              if (r3 === r5) { block = 603; continue; }
              if (r3 === r4) { block = 584; continue; }
              r12 = env.p;
              r1[6] = r12;
              r8 = H.scope(r12);
              r1[5] = r8;
              r14 = r1[0];
              r8[0] = r14;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              r8[2] = r9;
              r10 = void 0;
              r8[3] = r10;
              r8[4] = r10;
              r8[5] = r10;
              r8[6] = r10;
              r11 = r12[7];
              r9 = r11.get;
              r11 = Reflect.apply(r9, r11, [r14]);
              r1[3] = r11;
              r9 = null;
              if (!(r11 == r9)) { block = 381; continue; }
              r1[3] = r7;
            case 381:
              handler = 612;
              r11 = r1[3];
              r8[3] = r11;
              r13 = r12[6];
              r7 = r13.get;
              r7 = Reflect.apply(r7, r13, [r14]);
              r8[4] = r7;
              if (r7) { block = 551; continue; }
              r15 = r12[4];
              r9 = r15.get;
              r9 = Reflect.apply(r9, r15, [r14]);
              if (r9) { block = 532; continue; }
              r12 = r12[0];
              r15 = r12.default;
              r12 = make36624(r8);
              r12 = Reflect.apply(r15, r10, [r12]);
              r15 = Reflect.apply(r12, r10, []);
              r12 = r15.catch;
              r10 = make36625(r10);
              r10 = Reflect.apply(r12, r15, [r10]);
              r12 = {generation: null, task: null};
              r12.generation = r11;
              r12.task = r10;
              r8[6] = r12;
              r11 = r13.set;
              r11 = Reflect.apply(r11, r13, [r14, r12]);
              r11 = make36626(r8);
              r8 = r10.then;
              r8 = Reflect.apply(r8, r10, [r11, r11]);
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r10;
              return r8;
            case 532:
              handler = 612;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 551:
              handler = 612;
              r7 = r7.task;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 584:
              handler = 612;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 603:
              handler = 612;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 612:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[8] = r6;
              throw r5;
            case 623:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 658; continue; }
              if (r3 === r4) { block = 646; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 646:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 658:
              handler = -1;
              throw r0;
            case 660:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F31906 · ?anon_0_
  function make31906(env) {
    return H.capture(function fn31906(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 716; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = "relay";
              r9 = "unknown";
              r8 = "direct";
              if (r6 === r7) { block = 682; continue; }
            case 61:
              handler = 654;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r13 === r6) { block = 449; continue; }
              if (r5 === r6) { block = 416; continue; }
              if (r3 === r5) { block = 407; continue; }
              if (r3 === r4) { block = 384; continue; }
              r14 = r1[1];
              r6 = r1[2];
              r14 = Reflect.apply(r14, r11, [r0]);
              r6[2] = r14;
              r6 = r6[2];
              r6 = r6.ok;
              if (!r6) { block = 351; continue; }
              r6 = r1[2];
              r14 = r1[3];
              r16 = r14[4];
              r15 = r16.get;
              r14 = r6[0];
              r14 = Reflect.apply(r15, r16, [r14]);
              r6 = r6[1];
              if (!(r14 === r6)) { block = 351; continue; }
              r6 = r1[2];
              r6 = r6[2];
              r6 = r6.route;
              if (r6 === r8) { block = 208; continue; }
              r6 = r1[2];
              r6 = r6[2];
              r6 = r6.route;
              r14 = r9;
              if (!(r6 === r10)) { block = 222; continue; }
            case 208:
              handler = 654;
              r6 = r1[2];
              r6 = r6[2];
              r14 = r6.route;
            case 222:
              handler = 654;
              r6 = r1[2];
              r6[3] = r14;
              r14 = {route: null};
              r15 = r6[3];
              r14.route = r15;
              r15 = r6[3];
              if (!(r15 === r10)) { block = 287; continue; }
              r6 = r6[2];
              r6 = r6.relay;
              if (!(typeof r6 === "string")) { block = 287; continue; }
              r6 = r1[2];
              r6 = r6[2];
              r6 = r6.relay;
              if (r6) { block = 291; continue; }
            case 287:
              handler = 654;
              r6 = {};
              block = 318; continue;
            case 291:
              handler = 654;
              r16 = r1[2];
              r15 = {relay: null};
              r16 = r16[2];
              r16 = r16.relay;
              r15.relay = r16;
              r6 = r15;
            case 318:
              handler = 654;
              r18 = r14;
              r17 = r6;
              r6 = H.spread(r18, r17);
              r1[4] = r13;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 351:
              handler = 654;
              r1[4] = r13;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {route: "unknown"};
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 384:
              handler = 654;
              r1[4] = r13;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 407:
              handler = 654;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 416:
              handler = 654;
              r1[4] = r13;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {route: "unknown"};
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 449:
              handler = 654;
              if (r3 === r5) { block = 645; continue; }
              if (r3 === r4) { block = 626; continue; }
              r1[3] = r12;
              r14 = H.scope(null);
              r1[2] = r14;
              r16 = r1[0];
              r14[0] = r16;
              r14[1] = r11;
              r14[2] = r11;
              r14[3] = r11;
              r15 = r12[4];
              r6 = r15.get;
              r6 = Reflect.apply(r6, r15, [r16]);
              r14[1] = r6;
              r14 = r12[2];
              r15 = Reflect.apply(r14, r11, []);
              if (!r6) { block = 597; continue; }
              if (!r15) { block = 597; continue; }
              r14 = r15.path;
              if (!(typeof r14 === "function")) { block = 597; continue; }
              r1[4] = r5;
              r14 = r12[3];
              r1[1] = r14;
              r14 = r15.path;
              r6 = r6.handle;
              r14 = Reflect.apply(r14, r15, [r6]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 597:
              handler = 654;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {route: "unknown"};
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 626:
              handler = 654;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 645:
              handler = 654;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 654:
              handler = -1;
              r6 = caught;
              r14 = r1[4];
              if (r13 === r14) { block = 673; continue; }
              r1[5] = r5;
              block = 61; continue;
            case 673:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 682:
              handler = -1;
              if (r3 === r5) { block = 714; continue; }
              if (r3 === r4) { block = 702; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 702:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 714:
              handler = -1;
              throw r0;
            case 716:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F31907 · ?anon_0_
  function make31907(env) {
    return H.capture(function fn31907(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 252; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 215; continue; }
              handler = 204;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 120; continue; }
              r5 = 1;
              if (r3 === r5) { block = 111; continue; }
              if (r3 === r4) { block = 92; continue; }
              r7 = r0.route;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 92:
              handler = 204;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 111:
              handler = 204;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 120:
              handler = 204;
              r5 = 1;
              if (r3 === r5) { block = 195; continue; }
              if (r3 === r4) { block = 176; continue; }
              r9 = r1[0];
              r7 = env.p;
              r8 = r7[11];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 176:
              handler = 204;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 195:
              handler = 204;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 204:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 215:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 250; continue; }
              if (r3 === r4) { block = 238; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 238:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 250:
              handler = -1;
              throw r0;
            case 252:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36624
  function make36624(env) {
    return H.capture(function fn36624() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38295(scope));
    }, env);
  }

  // F36625
  function make36625(env) {
    return H.capture(function fn36625() {
      return null;
    }, env);
  }

  // F36626 · cleanup
  function make36626(env) {
    return H.capture(function cleanup() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = env.p;
      r3 = r2[6];
      r4 = r3.get;
      r2 = r1[0];
      r4 = Reflect.apply(r4, r3, [r2]);
      r1 = r1[6];
      if (!(!(r4 === r1))) {
        r1 = r3.delete;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38295 · ?anon_0_
  function make38295(env) {
    return H.capture(function fn38295() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 922; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r15 = 0;
              r5 = 1;
              r14 = globalThis;
              r13 = "http://127.0.0.1:";
              r12 = null;
              r11 = void 0;
              r10 = "";
              r9 = env.p;
              r8 = r9.p;
              if (r6 === r7) { block = 888; continue; }
            case 67:
              handler = 860;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r15 === r6) { block = 144; continue; }
              if (r5 === r6) { block = 95; continue; }
              r1[3] = r15;
              block = 741; continue;
            case 95:
              handler = 860;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r6 = r1[1];
              r6[1] = r0;
              block = 404; continue;
            case 116:
              handler = 860;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 135:
              handler = 860;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 144:
              handler = 860;
              if (r3 === r5) { block = 851; continue; }
              if (r3 === r4) { block = 832; continue; }
              r1[2] = r9;
              r20 = H.scope(null);
              r1[1] = r20;
              r20[0] = r11;
              r20[1] = r11;
              r20[2] = r11;
              r20[3] = r11;
              r6 = r8[2];
              r19 = Reflect.apply(r6, r11, []);
              r20[0] = r19;
              if (r19) { block = 218; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 218:
              handler = 860;
              r6 = r9[1];
              if (!r6) { block = 817; continue; }
              r16 = r6.address;
              if (!(typeof r16 === "string")) { block = 817; continue; }
              r16 = r6.address;
              if (r16 === r10) { block = 817; continue; }
              r17 = new RegExp("^privkey:[0-9a-f]{64}$", "");
              r16 = r17.test;
              r18 = r9[2];
              r16 = Reflect.apply(r16, r17, [r18]);
              if (r16) { block = 301; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              return r16;
            case 301:
              handler = 860;
              r21 = H.globalValue("Number");
              r17 = r21.isInteger;
              r16 = r6.port;
              r16 = Reflect.apply(r17, r21, [r16]);
              r17 = 0;
              if (!r16) { block = 333; continue; }
              r17 = r6.port;
            case 333:
              handler = 860;
              if (r17 <= r15) { block = 802; continue; }
              r16 = r19.startAsync;
              if (typeof r16 === "function") { block = 756; continue; }
              r16 = r19.start;
              if (typeof r16 === "function") { block = 382; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              return r16;
            case 382:
              handler = 860;
              r21 = r19.start;
              r16 = r6.address;
              r16 = Reflect.apply(r21, r19, [r16, r18, r17]);
              r20[1] = r16;
            case 404:
              handler = 860;
              r16 = r1[1];
              r20 = r1[2];
              r20 = r20.p;
              r21 = r20[3];
              r20 = r16[1];
              r20 = Reflect.apply(r21, r11, [r20]);
              r16[2] = r20;
              r16 = r16[2];
              r16 = r16.ok;
              if (!r16) { block = 528; continue; }
              r16 = r1[1];
              r21 = H.globalValue("Number");
              r20 = r21.isInteger;
              r16 = r16[2];
              r16 = r16.handle;
              r16 = Reflect.apply(r20, r21, [r16]);
              if (!r16) { block = 528; continue; }
              r16 = r1[1];
              r21 = H.globalValue("Number");
              r20 = r21.isInteger;
              r16 = r16[2];
              r16 = r16.port;
              r16 = Reflect.apply(r20, r21, [r16]);
              if (!r16) { block = 528; continue; }
              r16 = r1[1];
              r16 = r16[2];
              r16 = r16.port;
              if (r16) { block = 543; continue; }
            case 528:
              handler = 860;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              return r16;
            case 543:
              handler = 860;
              r16 = r1[2];
              r20 = r16.p;
              r21 = r20[7];
              r20 = r21.get;
              r16 = r16[0];
              r16 = Reflect.apply(r20, r21, [r16]);
              r1[0] = r16;
              if (!(r16 == r12)) { block = 581; continue; }
              r1[0] = r15;
            case 581:
              handler = 860;
              r20 = r1[2];
              r21 = r1[0];
              r16 = r20[3];
              if (!(r21 === r16)) { block = 704; continue; }
              r16 = r1[1];
              r21 = {handle: null, baseUrl: null};
              r22 = r16[2];
              r22 = r22.handle;
              r21.handle = r22;
              r22 = r16[2];
              r23 = r22.port;
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r22 = Reflect.apply(r22, r13, [r23]);
              r21.baseUrl = r22;
              r16[3] = r21;
              r21 = r20.p;
              r23 = r21[4];
              r22 = r23.set;
              r21 = r20[0];
              r20 = r16[3];
              r20 = Reflect.apply(r22, r23, [r21, r20]);
              r20 = r16[3];
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r20;
              return r16;
            case 704:
              handler = 860;
              r16 = r1[1];
              r1[3] = r5;
              r21 = r16[0];
              r20 = r21.stop;
              r16 = r16[2];
              r16 = r16.handle;
              r16 = Reflect.apply(r20, r21, [r16]);
              r1[3] = r15;
            case 741:
              handler = 860;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              return r16;
            case 756:
              handler = 860;
              r16 = r19.startAsync;
              r6 = r6.address;
              r16 = Reflect.apply(r16, r19, [r6, r18, r17]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 802:
              handler = 860;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 817:
              handler = 860;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 832:
              handler = 860;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 851:
              handler = 860;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 860:
              handler = -1;
              r6 = caught;
              r16 = r1[3];
              if (r15 === r16) { block = 879; continue; }
              r1[4] = r4;
              block = 67; continue;
            case 879:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 888:
              handler = -1;
              if (r3 === r5) { block = 920; continue; }
              if (r3 === r4) { block = 908; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 908:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 920:
              handler = -1;
              throw r0;
            case 922:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1540(void 0);
};
