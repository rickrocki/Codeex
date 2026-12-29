// Metro 1534 · clearRouteSwitch
module.exports = function(H) {
  // F1535
  function make1535(env) {
    return H.capture(function module1534(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make11135(scope);
      scope[7] = make11142(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ROUTE_SWITCH_TTL_MS = void 0;
      exports.clearRouteSwitch = make11137(scope);
      exports.noteRouteSwitch = make11136(scope);
      exports.resetRouteSwitch = make11143(scope);
      exports.routeSwitchLabel = make11140(scope);
      exports.routeSwitchOf = make11138(scope);
      exports.setRouteSwitchSuspended = make11141(scope);
      exports.subscribeRouteSwitch = make11139(scope);
      exports.ROUTE_SWITCH_TTL_MS = 15000;
      scope[2] = 15000;
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[3] = value3;
      const global_Map2 = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[4] = value5;
      scope[5] = false;
      return void 0;
    }, env);
  }

  // F11135 · emit
  function make11135(env) {
    return H.capture(function emit(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[4];
              r1 = r2.get;
              r0 = arg1;
              r0 = Reflect.apply(r1, r2, [r0]);
              if (r0) { block = 27; continue; }
              r1 = void 0;
              return r1;
            case 27:
              handler = -1;
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 35:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 62; continue; }
              handler = 55;
              r3 = Reflect.apply(r3, r0, []);
              block = 35; continue;
            case 55:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 62:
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

  // F11136 · noteRouteSwitch
  function make11136(env) {
    return H.capture(function noteRouteSwitch(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r8 = arguments[3];
            r1 = void 0;
            if (!(r8 === r1)) { block = 39; continue; }
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[0];
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.foregroundNow;
            r8 = Reflect.apply(r4, r1, []);
          case 39:
            r4 = r3[5];
            if (r4) { block = 268; continue; }
            r4 = arg1;
            if (r4) { block = 57; continue; }
            return r1;
          case 57:
            r13 = arg2;
            r5 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r6 = Reflect.apply(r6, r7, [r13]);
            if (!r6) { block = 103; continue; }
            r9 = arg3;
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r6 = Reflect.apply(r6, r7, [r9]);
            if (r6) { block = 105; continue; }
          case 103:
            return r1;
          case 105:
            r7 = H.globalValue("Math");
            r6 = r7.floor;
            r9 = Reflect.apply(r6, r7, [r9]);
            r0 = 2;
            if (r9 < r0) { block = 266; continue; }
            r7 = H.globalValue("Math");
            r6 = r7.min;
            r11 = H.globalValue("Math");
            r10 = r11.max;
            r12 = H.globalValue("Math");
            r5 = r12.floor;
            r5 = Reflect.apply(r5, r12, [r13]);
            r0 = 1;
            r5 = Reflect.apply(r10, r11, [r0, r5]);
            r10 = Reflect.apply(r6, r7, [r9, r5]);
            r7 = r3[3];
            r5 = r7.get;
            r5 = Reflect.apply(r5, r7, [r4]);
            if (!r5) { block = 220; continue; }
            r6 = r5.attempt;
            if (!(r6 === r10)) { block = 220; continue; }
            r5 = r5.total;
            if (r5 === r9) { block = 264; continue; }
          case 220:
            r6 = r7.set;
            r5 = {attempt: null, total: null, at: null};
            r5.attempt = r10;
            r5.total = r9;
            r5.at = r8;
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r3 = r3[6];
            r2 = Reflect.apply(r3, r1, [r4]);
            return r1;
          case 264:
            return r1;
          case 266:
            return r1;
          case 268:
            return r1;
        }
      }
    }, env);
  }

  // F11137 · clearRouteSwitch
  function make11137(env) {
    return H.capture(function clearRouteSwitch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r2 = env;
      r5 = r2[3];
      r4 = r5.delete;
      r4 = Reflect.apply(r4, r5, [r3]);
      if (!(r4)) {
        return r0;
      }
      r2 = r2[6];
      r1 = Reflect.apply(r2, r0, [r3]);
      return r0;
    }, env);
  }

  // F11138 · routeSwitchOf
  function make11138(env) {
    return H.capture(function routeSwitchOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[3];
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F11139 · subscribeRouteSwitch
  function make11139(env) {
    return H.capture(function subscribeRouteSwitch(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r0 = H.scope(env);
      r6 = arg1;
      r0[0] = r6;
      r3 = arg2;
      r0[1] = r3;
      r1 = env;
      r5 = r1[4];
      r1 = r5.get;
      r1 = Reflect.apply(r1, r5, [r6]);
      r0[2] = r1;
      r2 = r1;
      if (!(r2)) {
        r1 = globalThis;
        r1 = H.globalValue("Set");
        r4 = void 0;
        r9 = r4;
        r1 = Reflect.construct(r1, []);
        r1 = H.isObject(r1) ? r1 : r4;
        r0[2] = r1;
        r4 = r5.set;
        r4 = Reflect.apply(r4, r5, [r6, r1]);
        r2 = r1;
      }
      r1 = r2.add;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = make22979(r0);
      return r0;
    }, env);
  }

  // F11140 · routeSwitchLabel
  function make11140(env) {
    return H.capture(function routeSwitchLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r5 = arguments[1];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r3 = r4[0];
        r2 = r4[1];
        r2 = r2[0];
        r2 = Reflect.apply(r3, r1, [r2]);
        r2 = r2.foregroundNow;
        r5 = Reflect.apply(r2, r1, []);
      }
      r3 = arg1;
      if (!(r3)) {
        r1 = null;
        return r1;
      }
      r2 = r3.attempt;
      r0 = 2;
      if (!(r2 < r0)) {
        r2 = r3.total;
        if (!(r2 < r0)) {
          r2 = r3.at;
          r2 = r5 - r2;
          r1 = r4[2];
          if (!(r2 > r1)) {
            r2 = {attempt: null, total: null};
            r4 = r3.attempt;
            r2.attempt = r4;
            r3 = r3.total;
            r2.total = r3;
            return r2;
          }
          r1 = null;
          return r1;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F11141 · setRouteSwitchSuspended
  function make11141(env) {
    return H.capture(function setRouteSwitchSuspended(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = arg1;
      r1[5] = r2;
      if (r2) {
        r1 = r1[7];
        r0 = void 0;
        r0 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F11142 · clearAll
  function make11142(env) {
    return H.capture(function clearAll() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r2 = r3[3];
              r0 = r2.keys;
              r7 = Reflect.apply(r0, r2, []);
              r0 = [];
              r6 = 0;
              r8 = r0;
              r1 = H.append(r8, r7, r6);
              r1 = r2.clear;
              r1 = Reflect.apply(r1, r2, []);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 47:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 79; continue; }
              handler = 72;
              r4 = r3[6];
              r4 = Reflect.apply(r4, r0, [r5]);
              block = 47; continue;
            case 72:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 79:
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

  // F11143 · resetRouteSwitch
  function make11143(env) {
    return H.capture(function resetRouteSwitch() {
      env[5] = false;
      const value = env[7];
      value();
      return void 0;
    }, env);
  }

  // F22979
  function make22979(env) {
    return H.capture(function fn22979() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[2];
      r1 = null;
      if (!(r3 == r1)) {
        r5 = r3.delete;
        r4 = r2[1];
        r4 = Reflect.apply(r5, r3, [r4]);
      }
      if (r3) {
        r3 = r3.size;
        r0 = 0;
        if (!(!(r3 === r0))) {
          r3 = env.p;
          r4 = r3[4];
          r3 = r4.delete;
          r2 = r2[0];
          r2 = Reflect.apply(r3, r4, [r2]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make1535(void 0);
};
