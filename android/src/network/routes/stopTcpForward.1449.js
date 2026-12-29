// Metro 1449 · stopTcpForward
module.exports = function(H) {
  // F1450
  function make1450(env) {
    return H.capture(function module1449(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make10151(scope);
      scope[8] = make10153(void 0);
      scope[9] = make10155(scope);
      scope[10] = make10156(scope);
      scope[11] = make10157(scope);
      const fn_stopTcpForward = make10164(scope);
      scope[14] = fn_stopTcpForward;
      const fn_parseHttpForwardTarget = make10166(void 0);
      scope[15] = fn_parseHttpForwardTarget;
      scope[16] = make10170(scope);
      scope[17] = make10174(void 0);
      scope[18] = make10177(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canUseTcpChannel = make10175(void 0);
      exports.canUseTcpForward = make10152(scope);
      exports.customRouteDialBase = make10179(scope);
      exports.dialBaseForUrl = make10169(scope);
      exports.forwardDialBase = make10167(scope);
      exports.forwardOriginOf = make10159(scope);
      exports.listTcpForwards = make10160(scope);
      exports.parseHttpForwardTarget = fn_parseHttpForwardTarget;
      exports.parseTcpTarget = make10172(void 0);
      exports.parseUrlTarget = make10178(void 0);
      exports.rebuildTcpForwards = make10163(scope);
      exports.startTcpForward = make10154(scope);
      exports.stopTcpForward = fn_stopTcpForward;
      exports.stopTcpForwardExcept = make10165(scope);
      exports.subscribeTcpForwards = make10162(scope);
      exports.tcpChannelBase = make10176(scope);
      exports.tcpForwardFor = make10158(scope);
      exports.tcpForwardKey = make10171(void 0);
      exports.tcpForwardsGeneration = make10161(scope);
      exports.tcpTargetFromUrl = make10173(scope);
      exports.urlDialBase = make10168(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const global_Map = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[5] = value7;
      const global_Map2 = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map2, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[6] = value9;
      const global_Map3 = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map3, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[7] = value11;
      scope[12] = 0;
      const global_Set = H.globalValue("Set");
      const value12 = Reflect.construct(global_Set, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[13] = value13;
      return void 0;
    }, env);
  }

  // F10151 · native
  function make10151(env) {
    return H.capture(function native() {
      const value = env[3];
      const get_NativeModules = value.NativeModules;
      return get_NativeModules.DSHTcpForward;
    }, env);
  }

  // F10152 · canUseTcpForward
  function make10152(env) {
    return H.capture(function canUseTcpForward() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r3 = r1.DSHTcpForward;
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

  // F10153 · keyOf
  function make10153(env) {
    return H.capture(function keyOf(arg1, arg2) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, ":", arg2]);
    }, env);
  }

  // F10154 · startTcpForward
  function make10154(env) {
    return H.capture(function startTcpForward(arg1, arg2) {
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

  // F10155 · _startTcpForward
  function make10155(env) {
    return H.capture(function _startTcpForward() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22531(r4);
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

  // F10156 · spawnForward
  function make10156(env) {
    return H.capture(function spawnForward(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F10157 · _spawnForward
  function make10157(env) {
    return H.capture(function _spawnForward() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22532(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F10158 · tcpForwardFor
  function make10158(env) {
    return H.capture(function tcpForwardFor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg1;
      r1 = env;
      r3 = r1[5];
      r2 = r3.get;
      r1 = globalThis;
      r4 = H.globalValue("String");
      if (!(r5)) {
        r5 = "";
      }
      r7 = arg2;
      r0 = void 0;
      r5 = Reflect.apply(r4, r0, [r5]);
      r4 = r5.trim;
      r6 = Reflect.apply(r4, r5, []);
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r4 = ":";
      r1 = "";
      r1 = Reflect.apply(r5, r1, [r6, r4, r7]);
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F10159 · forwardOriginOf
  function make10159(env) {
    return H.capture(function forwardOriginOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("String");
      if (!(r2)) {
        r2 = "";
      }
      r0 = void 0;
      r2 = Reflect.apply(r1, r0, [r2]);
      r1 = r2.trim;
      r4 = Reflect.apply(r1, r2, []);
      r3 = r4.replace;
      r2 = "";
      r1 = new RegExp("\\/+$", "");
      r4 = Reflect.apply(r3, r4, [r1, r2]);
      if (!(r4)) {
        return r2;
      }
      r1 = env;
      r3 = r1[6];
      r1 = r3.get;
      r1 = Reflect.apply(r1, r3, [r4]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F10160 · listTcpForwards
  function make10160(env) {
    return H.capture(function listTcpForwards() {
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value = env[5];
      const get_values = value.values;
      const value2 = Reflect.apply(get_values, value, []);
      return Reflect.apply(get_from, global_Array, [value2]);
    }, env);
  }

  // F10161 · tcpForwardsGeneration
  function make10161(env) {
    return H.capture(function tcpForwardsGeneration() {
      return env[12];
    }, env);
  }

  // F10162 · subscribeTcpForwards
  function make10162(env) {
    return H.capture(function subscribeTcpForwards(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[13];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make22533(scope);
    }, env);
  }

  // F10163 · rebuildTcpForwards
  function make10163(env) {
    return H.capture(function rebuildTcpForwards() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r3 = void 0;
              r2 = r1[14];
              r2 = Reflect.apply(r2, r0, []);
              r4 = r1[12];
              r2 = 1;
              r2 = r4 + r2;
              r1[12] = r2;
              r2 = globalThis;
              r4 = H.globalValue("Array");
              r2 = r4.from;
              r1 = r1[13];
              r4 = Reflect.apply(r2, r4, [r1]);
              r1 = r4;
              r2 = H.begin(r1);
            case 58:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 95; continue; }
              handler = 88;
              r3 = r4;
              handler = 84;
              r4 = r3;
              r4 = Reflect.apply(r4, r0, []);
              block = 86; continue;
            case 84:
              handler = 88;
              r4 = caught;
            case 86:
              handler = 88;
              block = 58; continue;
            case 88:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 95:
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

  // F10164 · stopTcpForward
  function make10164(env) {
    return H.capture(function stopTcpForward(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r6 = arg1;
              r0 = void 0;
              r8 = void 0;
              r1 = r2[4];
              r3 = Reflect.apply(r1, r0, []);
              if (r6 === r0) { block = 29; continue; }
              r5 = arg2;
              if (!(r5 === r0)) { block = 134; continue; }
            case 29:
              handler = -1;
              r4 = r2[5];
              r1 = r4.values;
              r1 = Reflect.apply(r1, r4, []);
              r7 = r1;
              r4 = H.begin(r7);
              r1 = null;
            case 50:
              handler = -1;
              r9 = r7;
              step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
              r10 = r4;
              if (r10 === r0) { block = 104; continue; }
              handler = 97;
              r8 = r9;
              handler = 93;
              if (r3 == r1) { block = 91; continue; }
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
              r1 = caught;
              H.close(r4, true);
              throw r1;
            case 104:
              handler = -1;
              r4 = r2[5];
              r1 = r4.clear;
              r1 = Reflect.apply(r1, r4, []);
              r4 = r2[6];
              r1 = r4.clear;
              r1 = Reflect.apply(r1, r4, []);
              return r0;
            case 134:
              handler = -1;
              r4 = r2[8];
              r1 = globalThis;
              r1 = H.globalValue("String");
              r6 = Reflect.apply(r1, r0, [r6]);
              r1 = r6.trim;
              r1 = Reflect.apply(r1, r6, []);
              r6 = Reflect.apply(r4, r0, [r1, r5]);
              r5 = r2[5];
              r1 = r5.get;
              r1 = Reflect.apply(r1, r5, [r6]);
              if (r1) { block = 185; continue; }
              return r0;
            case 185:
              handler = -1;
              r4 = r5.delete;
              r4 = Reflect.apply(r4, r5, [r6]);
              r5 = r2[6];
              r4 = r5.delete;
              r2 = r1.baseUrl;
              r2 = Reflect.apply(r4, r5, [r2]);
              handler = 239;
              r2 = null;
              if (r3 == r2) { block = 237; continue; }
              r2 = r3.stop;
              r1 = r1.handle;
              r1 = Reflect.apply(r2, r3, [r1]);
            case 237:
              handler = 239;
              block = 241; continue;
            case 239:
              handler = -1;
              r1 = caught;
            case 241:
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

  // F10165 · stopTcpForwardExcept
  function make10165(env) {
    return H.capture(function stopTcpForwardExcept(arg1) {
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
              r2 = r8[4];
              r4 = Reflect.apply(r2, r0, []);
              r3 = H.globalValue("Array");
              r2 = r3.from;
              r9 = r8[5];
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
              if (r9 === r0) { block = 267; continue; }
              handler = 260;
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
              handler = 260;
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
              handler = 260;
              r6 = r11;
              if (r10) { block = 167; continue; }
              H.close(r9, false);
            case 167:
              handler = 260;
              r10 = r5.has;
              r9 = r7;
              r9 = Reflect.apply(r10, r5, [r9]);
              if (r9) { block = 255; continue; }
              r11 = r8[5];
              r10 = r11.delete;
              r9 = r7;
              r9 = Reflect.apply(r10, r11, [r9]);
              r11 = r8[6];
              r10 = r11.delete;
              r9 = r6;
              r9 = r9.baseUrl;
              r9 = Reflect.apply(r10, r11, [r9]);
              handler = 248;
              if (r4 == r1) { block = 246; continue; }
              r10 = r4.stop;
              r9 = r6;
              r9 = r9.handle;
              r9 = Reflect.apply(r10, r4, [r9]);
            case 246:
              handler = 248;
              block = 250; continue;
            case 248:
              handler = 260;
              r9 = caught;
            case 250:
              handler = 260;
              block = 80; continue;
            case 255:
              handler = 260;
              block = 80; continue;
            case 260:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 267:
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

  // F10166 · parseHttpForwardTarget
  function make10166(env) {
    return H.capture(function parseHttpForwardTarget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r6 = globalThis;
            r7 = H.globalValue("String");
            if (r8) { block = 18; continue; }
            r8 = "";
          case 18:
            r3 = void 0;
            r8 = Reflect.apply(r7, r3, [r8]);
            r7 = r8.trim;
            r9 = Reflect.apply(r7, r8, []);
            r8 = r9.replace;
            r11 = "";
            r7 = new RegExp("\\/+$", "");
            r9 = Reflect.apply(r8, r9, [r7, r11]);
            r8 = new RegExp("^http:\\/\\/(\\[[^\\]]+\\]|[^/:?#]+)(?::(\\d+))?$", "i");
            r7 = r8.exec;
            r9 = Reflect.apply(r7, r8, [r9]);
            if (r9) { block = 94; continue; }
            r1 = null;
            return r1;
          case 94:
            r10 = r9[1];
            r8 = r10.replace;
            r7 = new RegExp("^\\[|\\]$", "g");
            r8 = Reflect.apply(r8, r10, [r7, r11]);
            r7 = r8.trim;
            r8 = Reflect.apply(r7, r8, []);
            if (r8) { block = 139; continue; }
            r1 = null;
            return r1;
          case 139:
            r7 = r8.toLowerCase;
            r11 = Reflect.apply(r7, r8, []);
            r7 = "localhost";
            r1 = true;
            if (r11 === r7) { block = 456; continue; }
            r10 = r11.endsWith;
            r7 = ".local";
            r7 = Reflect.apply(r10, r11, [r7]);
            r1 = true;
            if (r7) { block = 456; continue; }
            r7 = "::1";
            r1 = true;
            if (r11 === r7) { block = 456; continue; }
            r10 = r11.includes;
            r7 = ":";
            r7 = Reflect.apply(r10, r11, [r7]);
            if (r7) { block = 384; continue; }
            r10 = new RegExp("^(\\d{1,3})\\.(\\d{1,3})\\.(\\d{1,3})\\.(\\d{1,3})$", "");
            r7 = r10.exec;
            r7 = Reflect.apply(r7, r10, [r11]);
            r1 = false;
            if (!r7) { block = 456; continue; }
            r12 = H.globalValue("Number");
            r10 = r7[1];
            r10 = Reflect.apply(r12, r3, [r10]);
            r12 = H.globalValue("Number");
            r7 = r7[2];
            r7 = Reflect.apply(r12, r3, [r7]);
            r0 = 0;
            r1 = true;
            if (r10 === r0) { block = 456; continue; }
            r0 = 10;
            r1 = true;
            if (r10 === r0) { block = 456; continue; }
            r0 = 127;
            r1 = true;
            if (r10 === r0) { block = 456; continue; }
            r0 = 192;
            if (!(r10 === r0)) { block = 336; continue; }
            r0 = 168;
            r1 = true;
            if (r7 === r0) { block = 456; continue; }
          case 336:
            r0 = 172;
            if (!(r10 === r0)) { block = 362; continue; }
            r0 = 16;
            if (!(r7 >= r0)) { block = 362; continue; }
            r0 = 31;
            r5 = r7 <= r0;
            r1 = true;
            if (r5) { block = 456; continue; }
          case 362:
            r0 = 169;
            r1 = false;
            if (!(r10 === r0)) { block = 456; continue; }
            r0 = 254;
            r1 = false;
            if (!(r7 === r0)) { block = 456; continue; }
            r1 = true;
            block = 456; continue;
          case 384:
            r7 = "::";
            r1 = true;
            if (r11 === r7) { block = 456; continue; }
            r10 = new RegExp("^fe[89ab]", "");
            r7 = r10.test;
            r7 = Reflect.apply(r7, r10, [r11]);
            r1 = true;
            if (r7) { block = 456; continue; }
            r10 = new RegExp("^f[cd]", "");
            r7 = r10.test;
            r7 = Reflect.apply(r7, r10, [r11]);
            r1 = false;
            if (!r7) { block = 456; continue; }
            r1 = true;
          case 456:
            if (r1) { block = 540; continue; }
            r10 = r9[2];
            r7 = 80;
            if (!r10) { block = 484; continue; }
            r10 = H.globalValue("Number");
            r9 = r9[2];
            r7 = Reflect.apply(r10, r3, [r9]);
          case 484:
            r9 = H.globalValue("Number");
            r6 = r9.isInteger;
            r6 = Reflect.apply(r6, r9, [r7]);
            if (!r6) { block = 536; continue; }
            r0 = 0;
            if (r7 <= r0) { block = 536; continue; }
            r0 = 65535;
            if (r7 > r0) { block = 536; continue; }
            r6 = {host: null, port: null};
            r6.host = r8;
            r6.port = r7;
            return r6;
          case 536:
            r3 = null;
            return r3;
          case 540:
            r3 = null;
            return r3;
        }
      }
    }, env);
  }

  // F10167 · forwardDialBase
  function make10167(env) {
    return H.capture(function forwardDialBase(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r5 = r4[15];
      r0 = void 0;
      r3 = arg1;
      r3 = Reflect.apply(r5, r0, [r3]);
      if (!(r3)) {
        r5 = "";
        return r5;
      }
      r6 = r4[5];
      r5 = r6.get;
      r9 = r3.host;
      r8 = r3.port;
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r7 = r3.concat;
      r3 = ":";
      r4 = "";
      r3 = Reflect.apply(r7, r4, [r9, r3, r8]);
      r5 = Reflect.apply(r5, r6, [r3]);
      r1 = null;
      r2 = r5 == r1;
      r3 = void 0;
      if (!(r2)) {
        r3 = r5.baseUrl;
      }
      if (!(!(r3 == r1))) {
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F10168 · urlDialBase
  function make10168(env) {
    return H.capture(function urlDialBase(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = arg1;
      r5 = globalThis;
      r3 = H.globalValue("String");
      if (!(r4)) {
        r4 = "";
      }
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r4]);
      r3 = r4.trim;
      r7 = Reflect.apply(r3, r4, []);
      r4 = r7.replace;
      r6 = "";
      r3 = new RegExp("\\/+$", "");
      r4 = Reflect.apply(r4, r7, [r3, r6]);
      if (!(r4)) {
        return r6;
      }
      r7 = env;
      r3 = r7[15];
      r9 = Reflect.apply(r3, r0, [r4]);
      r3 = r6;
      if (r9) {
        r8 = r7[5];
        r7 = r8.get;
        r11 = r9.host;
        r10 = r9.port;
        r5 = H.globalValue("HermesInternal");
        r9 = r5.concat;
        r5 = ":";
        r5 = Reflect.apply(r9, r6, [r11, r5, r10]);
        r7 = Reflect.apply(r7, r8, [r5]);
        r1 = null;
        r2 = r7 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r7.baseUrl;
        }
        if (!(!(r5 == r1))) {
          r5 = r6;
        }
        r3 = r5;
      }
      if (!(r3)) {
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F10169 · dialBaseForUrl
  function make10169(env) {
    return H.capture(function dialBaseForUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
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

  // F10170 · _dialBaseForUrl
  function make10170(env) {
    return H.capture(function _dialBaseForUrl() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22534(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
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

  // F10171 · tcpForwardKey
  function make10171(env) {
    return H.capture(function tcpForwardKey(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("String");
      if (!(r3)) {
        r3 = "";
      }
      r5 = arg2;
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r2 = r3.trim;
      r4 = Reflect.apply(r2, r3, []);
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = ":";
      r1 = "";
      r1 = Reflect.apply(r3, r1, [r4, r2, r5]);
      return r1;
    }, env);
  }

  // F10172 · parseTcpTarget
  function make10172(env) {
    return H.capture(function parseTcpTarget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg1;
      r3 = globalThis;
      r4 = H.globalValue("String");
      if (!(r5)) {
        r5 = "";
      }
      r1 = void 0;
      r5 = Reflect.apply(r4, r1, [r5]);
      r4 = r5.trim;
      r6 = Reflect.apply(r4, r5, []);
      r5 = new RegExp("^(\\[[^\\]]+\\]|[^\\s/:?#]+):(\\d+)$", "");
      r4 = r5.exec;
      r4 = Reflect.apply(r4, r5, [r6]);
      if (!(r4)) {
        r2 = null;
        return r2;
      }
      r8 = r4[1];
      r7 = r8.replace;
      r6 = "";
      r5 = new RegExp("^\\[|\\]$", "g");
      r6 = Reflect.apply(r7, r8, [r5, r6]);
      r5 = r6.trim;
      r5 = Reflect.apply(r5, r6, []);
      r6 = H.globalValue("Number");
      r4 = r4[2];
      r4 = Reflect.apply(r6, r1, [r4]);
      if (r5) {
        r6 = H.globalValue("Number");
        r3 = r6.isInteger;
        r3 = Reflect.apply(r3, r6, [r4]);
        if (r3) {
          r0 = 0;
          if (!(r4 <= r0)) {
            r0 = 65535;
            if (!(r4 > r0)) {
              r3 = {host: null, port: null};
              r3.host = r5;
              r3.port = r4;
              return r3;
            }
          }
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F10173 · tcpTargetFromUrl
  function make10173(env) {
    return H.capture(function tcpTargetFromUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r2 = r1[15];
      r0 = void 0;
      r1 = arg1;
      r1 = Reflect.apply(r2, r0, [r1]);
      if (!(r1)) {
        r0 = null;
        return r0;
      }
      r3 = r1.host;
      r2 = r3.includes;
      r5 = ":";
      r2 = Reflect.apply(r2, r3, [r5]);
      r7 = r1.host;
      if (!(r2)) {
        r4 = r7;
      } else {
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r6 = r2.concat;
        r3 = "]";
        r2 = "[";
        r4 = Reflect.apply(r6, r2, [r7, r3]);
      }
      r3 = r1.port;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r1 = "";
      r1 = Reflect.apply(r2, r1, [r4, r5, r3]);
      return r1;
    }, env);
  }

  // F10174 · bracketHost
  function make10174(env) {
    return H.capture(function bracketHost(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r3 = globalThis;
      r1 = H.globalValue("String");
      if (!(r2)) {
        r2 = "";
      }
      r0 = void 0;
      r2 = Reflect.apply(r1, r0, [r2]);
      r1 = r2.trim;
      r1 = Reflect.apply(r1, r2, []);
      if (!(r1)) {
        r2 = "";
        return r2;
      }
      r2 = r1.startsWith;
      r5 = "[";
      r2 = Reflect.apply(r2, r1, [r5]);
      if (!(r2)) {
        r4 = r1.includes;
        r2 = ":";
        r4 = Reflect.apply(r4, r1, [r2]);
        r2 = r1;
        if (r4) {
          r3 = H.globalValue("HermesInternal");
          r4 = r3.concat;
          r3 = "]";
          r2 = Reflect.apply(r4, r5, [r1, r3]);
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F10175 · canUseTcpChannel
  function make10175(env) {
    return H.capture(function canUseTcpChannel() {
      return true;
    }, env);
  }

  // F10176 · tcpChannelBase
  function make10176(env) {
    return H.capture(function tcpChannelBase(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[18];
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

  // F10177 · _tcpChannelBase
  function make10177(env) {
    return H.capture(function _tcpChannelBase() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22535(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[18] = r2;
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

  // F10178 · parseUrlTarget
  function make10178(env) {
    return H.capture(function parseUrlTarget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = arg1;
      r4 = globalThis;
      r5 = H.globalValue("String");
      if (!(r6)) {
        r6 = "";
      }
      r2 = void 0;
      r6 = Reflect.apply(r5, r2, [r6]);
      r5 = r6.trim;
      r8 = Reflect.apply(r5, r6, []);
      r7 = r8.replace;
      r6 = "";
      r5 = new RegExp("\\/+$", "");
      r7 = Reflect.apply(r7, r8, [r5, r6]);
      r6 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/(\\[[^\\]]+\\]|[^/:?#]+):(\\d+)$", "i");
      r5 = r6.exec;
      r5 = Reflect.apply(r5, r6, [r7]);
      if (!(r5)) {
        r3 = null;
        return r3;
      }
      r8 = r5[1];
      r7 = r8.startsWith;
      r6 = "[";
      r6 = Reflect.apply(r7, r8, [r6]);
      r8 = r5[1];
      if (!(r6)) {
        r6 = r8;
      } else {
        r7 = r8.slice;
        r1 = -1;
        r0 = 1;
        r6 = Reflect.apply(r7, r8, [r0, r1]);
      }
      r7 = H.globalValue("Number");
      r5 = r5[2];
      r5 = Reflect.apply(r7, r2, [r5]);
      if (r6) {
        r7 = H.globalValue("Number");
        r4 = r7.isInteger;
        r4 = Reflect.apply(r4, r7, [r5]);
        if (r4) {
          r0 = 1;
          if (!(r5 < r0)) {
            r0 = 65535;
            if (!(r5 > r0)) {
              r4 = {host: null, port: null};
              r4.host = r6;
              r4.port = r5;
              return r4;
            }
          }
        }
      }
      r2 = null;
      return r2;
    }, env);
  }

  // F10179 · customRouteDialBase
  function make10179(env) {
    return H.capture(function customRouteDialBase(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r6 = arg1;
      r2 = null;
      r3 = r6 == r2;
      r1 = void 0;
      r4 = void 0;
      if (!(r3)) {
        r4 = r6.url;
      }
      r5 = "";
      r7 = r5;
      if (!(!(typeof r4 === "string"))) {
        r8 = r6.url;
        r4 = r8.trim;
        r9 = Reflect.apply(r4, r8, []);
        r8 = r9.replace;
        r4 = new RegExp("\\/+$", "");
        r7 = Reflect.apply(r8, r9, [r4, r5]);
      }
      if (!(r7)) {
        return r5;
      }
      r12 = env;
      r8 = r12[0];
      r4 = r12[1];
      r9 = r4[3];
      r9 = Reflect.apply(r8, r1, [r9]);
      r9 = r9.isMqttRoute;
      r9 = Reflect.apply(r9, r1, [r6]);
      if (!(r9)) {
        r3 = r6 == r2;
        r9 = void 0;
        if (!(r3)) {
          r9 = r6.transport;
        }
        r6 = "tcp";
        if (!(!(r9 === r6))) {
          r6 = globalThis;
          r10 = H.globalValue("String");
          r9 = r7;
          if (!(r7)) {
            r9 = r5;
          }
          r10 = Reflect.apply(r10, r1, [r9]);
          r9 = r10.trim;
          r11 = Reflect.apply(r9, r10, []);
          r10 = new RegExp("^(\\[[^\\]]+\\]|[^\\s/:?#]+):(\\d+)$", "");
          r9 = r10.exec;
          r10 = Reflect.apply(r9, r10, [r11]);
          r9 = null;
          if (r10) {
            r14 = r10[1];
            r13 = r14.replace;
            r11 = new RegExp("^\\[|\\]$", "g");
            r13 = Reflect.apply(r13, r14, [r11, r5]);
            r11 = r13.trim;
            r13 = Reflect.apply(r11, r13, []);
            r11 = H.globalValue("Number");
            r10 = r10[2];
            r11 = Reflect.apply(r11, r1, [r10]);
            r9 = null;
            if (r13) {
              r14 = H.globalValue("Number");
              r10 = r14.isInteger;
              r10 = Reflect.apply(r10, r14, [r11]);
              r9 = null;
              if (r10) {
                r0 = 0;
                r3 = r11 <= r0;
                r9 = null;
                if (!(r3)) {
                  r0 = 65535;
                  r3 = r11 > r0;
                  r9 = null;
                  if (!(r3)) {
                    r10 = {host: null, port: null};
                    r10.host = r13;
                    r10.port = r11;
                    r9 = r10;
                  }
                }
              }
            }
          }
          if (!(r9)) {
            return r5;
          }
          r11 = r9.host;
          r10 = H.globalValue("String");
          if (!(r11)) {
            r11 = r5;
          }
          r11 = Reflect.apply(r10, r1, [r11]);
          r10 = r11.trim;
          r16 = Reflect.apply(r10, r11, []);
          r13 = r5;
          if (r16) {
            r10 = r16.startsWith;
            r15 = "[";
            r10 = Reflect.apply(r10, r16, [r15]);
            r13 = r16;
            if (!(r10)) {
              r11 = r16.includes;
              r10 = ":";
              r11 = Reflect.apply(r11, r16, [r10]);
              r10 = r16;
              if (r11) {
                r11 = H.globalValue("HermesInternal");
                r14 = r11.concat;
                r11 = "]";
                r10 = Reflect.apply(r14, r15, [r16, r11]);
              }
              r13 = r10;
            }
          }
          r11 = r9.port;
          r6 = H.globalValue("HermesInternal");
          r10 = r6.concat;
          r9 = ":";
          r6 = "http://";
          r6 = Reflect.apply(r10, r6, [r13, r9, r11]);
          return r6;
        }
        r11 = globalThis;
        r9 = H.globalValue("String");
        r6 = r7;
        if (!(r6)) {
          r6 = r5;
        }
        r9 = Reflect.apply(r9, r1, [r6]);
        r6 = r9.trim;
        r10 = Reflect.apply(r6, r9, []);
        r9 = r10.replace;
        r6 = new RegExp("\\/+$", "");
        r10 = Reflect.apply(r9, r10, [r6, r5]);
        r6 = r5;
        if (r10) {
          r9 = r12[15];
          r14 = Reflect.apply(r9, r1, [r10]);
          r9 = r5;
          if (r14) {
            r13 = r12[5];
            r12 = r13.get;
            r16 = r14.host;
            r15 = r14.port;
            r11 = H.globalValue("HermesInternal");
            r14 = r11.concat;
            r11 = ":";
            r11 = Reflect.apply(r14, r5, [r16, r11, r15]);
            r12 = Reflect.apply(r12, r13, [r11]);
            r3 = r12 == r2;
            r11 = void 0;
            if (!(r3)) {
              r11 = r12.baseUrl;
            }
            if (!(!(r11 == r2))) {
              r11 = r5;
            }
            r9 = r11;
          }
          if (!(r9)) {
            r9 = r10;
          }
          r6 = r9;
        }
        return r6;
      }
      r6 = arg2;
      r4 = r4[3];
      r4 = Reflect.apply(r8, r1, [r4]);
      r4 = r4.mqttBridgeFor;
      if (!(r6)) {
        r6 = r5;
      }
      r6 = Reflect.apply(r4, r1, [r7, r6]);
      r3 = r6 == r2;
      r4 = void 0;
      if (!(r3)) {
        r4 = r6.baseUrl;
      }
      if (!(!(r4 == r2))) {
        r4 = r5;
      }
      return r4;
    }, env);
  }

  // F22531
  function make22531(env) {
    return H.capture(function fn22531(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31672(scope));
    }, env);
  }

  // F22532
  function make22532(env) {
    return H.capture(function fn22532(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31673(scope));
    }, env);
  }

  // F22533
  function make22533(env) {
    return H.capture(function fn22533() {
      const get_p = env.p;
      const value = get_p[13];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F22534
  function make22534(env) {
    return H.capture(function fn22534(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make31674(scope));
    }, env);
  }

  // F22535
  function make22535(env) {
    return H.capture(function fn22535(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make31675(scope));
    }, env);
  }

  // F31672 · ?anon_0_
  function make31672(env) {
    return H.capture(function fn31672(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 671; continue; }
              r0 = arg2;
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r13 = 0;
              r5 = 1;
              r12 = void 0;
              r11 = 65535;
              r10 = globalThis;
              r9 = "";
              r8 = env.p;
              if (r14 === r7) { block = 637; continue; }
            case 61:
              handler = 602;
              r2 = r4;
              r1[7] = r4;
              r14 = r1[6];
              if (r13 === r14) { block = 299; continue; }
              if (r5 === r14) { block = 244; continue; }
              if (r4 === r14) { block = 205; continue; }
              if (r3 === r5) { block = 196; continue; }
              if (r3 === r4) { block = 147; continue; }
              r1[5] = r13;
              r14 = r1[2];
              r15 = r1[3];
              r16 = r15[7];
              r15 = r16.delete;
              r14 = r14[0];
              r14 = Reflect.apply(r15, r16, [r14]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 147:
              handler = 602;
              r1[5] = r13;
              r14 = r1[2];
              r15 = r1[3];
              r16 = r15[7];
              r15 = r16.delete;
              r14 = r14[0];
              r14 = Reflect.apply(r15, r16, [r14]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 196:
              handler = 602;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 205:
              handler = 602;
              r15 = r1[2];
              r16 = r1[3];
              r14 = r1[4];
              r6 = r14;
              r1[5] = r13;
              r17 = r16[7];
              r16 = r17.delete;
              r15 = r15[0];
              r15 = Reflect.apply(r16, r17, [r15]);
              throw r14;
            case 244:
              handler = 602;
              if (r3 === r5) { block = 290; continue; }
              if (r3 === r4) { block = 271; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 271:
              handler = 602;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 290:
              handler = 602;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 299:
              handler = 602;
              if (r3 === r5) { block = 593; continue; }
              if (r3 === r4) { block = 574; continue; }
              r1[3] = r8;
              r14 = H.scope(null);
              r1[2] = r14;
              r16 = r1[0];
              r18 = r1[1];
              r14[0] = r12;
              r15 = H.globalValue("String");
              if (r16) { block = 351; continue; }
              r16 = r9;
            case 351:
              handler = 602;
              r16 = Reflect.apply(r15, r12, [r16]);
              r15 = r16.trim;
              r17 = Reflect.apply(r15, r16, []);
              if (!r17) { block = 559; continue; }
              r16 = H.globalValue("Number");
              r15 = r16.isInteger;
              r15 = Reflect.apply(r15, r16, [r18]);
              if (!r15) { block = 559; continue; }
              if (r18 <= r13) { block = 559; continue; }
              if (r18 > r11) { block = 559; continue; }
              r15 = r8[8];
              r19 = Reflect.apply(r15, r12, [r17, r18]);
              r14[0] = r19;
              r15 = r8[5];
              r14 = r15.get;
              r15 = Reflect.apply(r14, r15, [r19]);
              if (r15) { block = 540; continue; }
              r16 = r8[7];
              r14 = r16.get;
              r16 = Reflect.apply(r14, r16, [r19]);
              if (r16) { block = 513; continue; }
              r14 = r8[10];
              r17 = Reflect.apply(r14, r12, [r17, r18, r19]);
              r18 = r8[7];
              r14 = r18.set;
              r14 = Reflect.apply(r14, r18, [r19, r17]);
              r1[5] = r5;
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r17;
              return r14;
            case 513:
              handler = 602;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r16;
              return r14;
            case 540:
              handler = 602;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 559:
              handler = 602;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              return r14;
            case 574:
              handler = 602;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 593:
              handler = 602;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 602:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[4] = r14;
              r14 = r1[5];
              if (r13 === r14) { block = 628; continue; }
              r1[6] = r4;
              block = 61; continue;
            case 628:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 637:
              handler = -1;
              if (r3 === r5) { block = 669; continue; }
              if (r3 === r4) { block = 657; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 657:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 669:
              handler = -1;
              throw r0;
            case 671:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31673 · ?anon_0_
  function make31673(env) {
    return H.capture(function fn31673(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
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
              if (r0 === r4) { block = 876; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = globalThis;
              r10 = "http://127.0.0.1:";
              r9 = ":";
              r8 = "http://";
              if (r6 === r7) { block = 842; continue; }
            case 67:
              handler = 801;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r14 === r6) { block = 618; continue; }
              if (r5 === r6) { block = 599; continue; }
              if (r4 === r6) { block = 115; continue; }
              r1[5] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 115:
              handler = 801;
              if (r3 === r5) { block = 590; continue; }
              if (r3 === r4) { block = 567; continue; }
              r15 = r1[3];
              r15[3] = r0;
              r1[5] = r14;
              r6 = r15[3];
              if (!(typeof r6 === "string")) { block = 552; continue; }
              r6 = r15[3];
              if (!r6) { block = 552; continue; }
              r1[5] = r4;
              r17 = H.globalValue("JSON");
              r16 = r17.parse;
              r6 = r15[3];
              r6 = Reflect.apply(r16, r17, [r6]);
              r15[4] = r6;
              r1[5] = r14;
              r6 = r1[3];
              r15 = r6[4];
              if (!r15) { block = 537; continue; }
              r6 = r6[4];
              r6 = r6.error;
              if (typeof r6 === "string") { block = 537; continue; }
              r6 = r1[3];
              r16 = H.globalValue("Number");
              r15 = r6[4];
              r15 = r15.handle;
              r15 = Reflect.apply(r16, r12, [r15]);
              r6[5] = r15;
              r16 = H.globalValue("Number");
              r15 = r6[4];
              r15 = r15.port;
              r15 = Reflect.apply(r16, r12, [r15]);
              r6[6] = r15;
              r16 = H.globalValue("Number");
              r15 = r16.isInteger;
              r6 = r6[5];
              r6 = Reflect.apply(r15, r16, [r6]);
              if (!r6) { block = 522; continue; }
              r6 = r1[3];
              r6 = r6[5];
              if (r6 <= r14) { block = 522; continue; }
              r6 = r1[3];
              r16 = H.globalValue("Number");
              r15 = r16.isInteger;
              r6 = r6[6];
              r6 = Reflect.apply(r15, r16, [r6]);
              if (!r6) { block = 522; continue; }
              r6 = r1[3];
              r6 = r6[6];
              if (r6 <= r14) { block = 522; continue; }
              r6 = r1[3];
              r15 = r1[4];
              r16 = {handle: null, baseUrl: null};
              r17 = r6[5];
              r16.handle = r17;
              r18 = r6[6];
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r10, [r18]);
              r16.baseUrl = r17;
              r6[7] = r16;
              r19 = r15[5];
              r18 = r19.set;
              r17 = r6[2];
              r16 = r6[7];
              r16 = Reflect.apply(r18, r19, [r17, r16]);
              r18 = r15[6];
              r17 = r18.set;
              r16 = r6[7];
              r16 = r16.baseUrl;
              r19 = r15[17];
              r15 = r6[0];
              r20 = Reflect.apply(r19, r12, [r15]);
              r19 = r6[1];
              r15 = H.globalValue("HermesInternal");
              r15 = r15.concat;
              r15 = Reflect.apply(r15, r8, [r20, r9, r19]);
              r15 = Reflect.apply(r17, r18, [r16, r15]);
              r15 = r6[7];
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r15;
              return r6;
            case 522:
              handler = 801;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 537:
              handler = 801;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 552:
              handler = 801;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 567:
              handler = 801;
              r1[5] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 590:
              handler = 801;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 599:
              handler = 801;
              r1[5] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 618:
              handler = 801;
              if (r3 === r5) { block = 792; continue; }
              if (r3 === r4) { block = 773; continue; }
              r1[4] = r13;
              r6 = H.scope(null);
              r1[3] = r6;
              r17 = r1[0];
              r6[0] = r17;
              r16 = r1[1];
              r6[1] = r16;
              r15 = r1[2];
              r6[2] = r15;
              r6[3] = r12;
              r6[4] = r12;
              r6[5] = r12;
              r6[6] = r12;
              r6[7] = r12;
              r6 = r13[4];
              r15 = Reflect.apply(r6, r12, []);
              if (!r15) { block = 758; continue; }
              r6 = r15.startAsync;
              if (!(typeof r6 === "function")) { block = 758; continue; }
              r1[5] = r5;
              r6 = r15.startAsync;
              r15 = Reflect.apply(r6, r15, [r17, r16]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 758:
              handler = 801;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 773:
              handler = 801;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 792:
              handler = 801;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 801:
              handler = -1;
              r6 = caught;
              r15 = r1[5];
              if (r14 === r15) { block = 833; continue; }
              if (r5 === r15) { block = 824; continue; }
              r1[6] = r7;
              block = 67; continue;
            case 824:
              handler = -1;
              r1[6] = r5;
              block = 67; continue;
            case 833:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 842:
              handler = -1;
              if (r3 === r5) { block = 874; continue; }
              if (r3 === r4) { block = 862; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 862:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 874:
              handler = -1;
              throw r0;
            case 876:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31674 · ?anon_0_
  function make31674(env) {
    return H.capture(function fn31674(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 326; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 289; continue; }
              handler = 278;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 269; continue; }
              if (r3 === r4) { block = 250; continue; }
              r8 = r1[0];
              r5 = globalThis;
              r7 = H.globalValue("String");
              if (r8) { block = 82; continue; }
              r8 = "";
            case 82:
              handler = 278;
              r10 = void 0;
              r8 = Reflect.apply(r7, r10, [r8]);
              r7 = r8.trim;
              r11 = Reflect.apply(r7, r8, []);
              r9 = r11.replace;
              r8 = "";
              r7 = new RegExp("\\/+$", "");
              r11 = Reflect.apply(r9, r11, [r7, r8]);
              if (r11) { block = 149; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r7 = {value: "", done: true};
              return r7;
            case 149:
              handler = 278;
              r8 = env.p;
              r7 = r8[15];
              r7 = Reflect.apply(r7, r10, [r11]);
              if (r7) { block = 183; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r9 = {value: null, done: true};
              r9.value = r11;
              return r9;
            case 183:
              handler = 278;
              r9 = r8[17];
              r8 = r7.host;
              r10 = Reflect.apply(r9, r10, [r8]);
              r9 = r7.port;
              r5 = H.globalValue("HermesInternal");
              r8 = r5.concat;
              r7 = ":";
              r5 = "http://";
              r7 = Reflect.apply(r8, r5, [r10, r7, r9]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 250:
              handler = 278;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 269:
              handler = 278;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 278:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 289:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 324; continue; }
              if (r3 === r4) { block = 312; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 312:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 324:
              handler = -1;
              throw r0;
            case 326:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31675 · ?anon_0_
  function make31675(env) {
    return H.capture(function fn31675(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 280; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 243; continue; }
              handler = 232;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 223; continue; }
              if (r3 === r4) { block = 204; continue; }
              r7 = r1[0];
              if (!r7) { block = 189; continue; }
              r5 = r7.host;
              if (!r5) { block = 189; continue; }
              r5 = globalThis;
              r10 = H.globalValue("Number");
              r9 = r10.isInteger;
              r8 = r7.port;
              r8 = Reflect.apply(r9, r10, [r8]);
              if (!r8) { block = 189; continue; }
              r9 = r7.port;
              r8 = 0;
              if (r9 <= r8) { block = 189; continue; }
              r8 = env.p;
              r10 = r8[17];
              r9 = r7.host;
              r8 = void 0;
              r10 = Reflect.apply(r10, r8, [r9]);
              r9 = r7.port;
              r5 = H.globalValue("HermesInternal");
              r8 = r5.concat;
              r7 = ":";
              r5 = "http://";
              r7 = Reflect.apply(r8, r5, [r10, r7, r9]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 189:
              handler = 232;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 204:
              handler = 232;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 223:
              handler = 232;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 232:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 243:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 278; continue; }
              if (r3 === r4) { block = 266; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 266:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 278:
              handler = -1;
              throw r0;
            case 280:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1450(void 0);
};
