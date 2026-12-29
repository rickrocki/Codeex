// Metro 2499 · clearForwardedProgress
module.exports = function(H) {
  // F2500
  function make2500(env) {
    return H.capture(function module2499(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[8] = make17136(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearForwardedProgress = make17144(scope);
      exports.formatUploadSpeed = make17139(void 0);
      exports.forwardedProgress = make17141(scope);
      exports.forwardedProgressVersion = make17145(scope);
      exports.forwardedSpeed = make17140(scope);
      exports.forwardedWaiting = make17143(scope);
      exports.setForwardedProgress = make17137(scope);
      exports.setForwardedSpeed = make17138(scope);
      exports.setForwardedWaiting = make17142(scope);
      exports.subscribeForwardedProgress = make17146(scope);
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      const global_Map = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[1] = value5;
      const global_Set2 = H.globalValue("Set");
      const value6 = Reflect.construct(global_Set2, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[2] = value7;
      const global_Map2 = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map2, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[3] = value9;
      const global_Map3 = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map3, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[4] = value11;
      const get_3 = 0.3;
      scope[5] = get_3;
      scope[6] = 0;
      scope[7] = make17147(void 0);
      return void 0;
    }, env);
  }

  // F17136 · notify
  function make17136(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[6];
              r1 = 1;
              r1 = r2 + r1;
              r0[6] = r1;
              r0 = r0[0];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 30:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 57; continue; }
              handler = 50;
              r3 = Reflect.apply(r3, r0, []);
              block = 30; continue;
            case 50:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 57:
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

  // F17137 · setForwardedProgress
  function make17137(env) {
    return H.capture(function setForwardedProgress(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r3 = r2[7];
      if (!(typeof r3 === "function")) {
        r11 = "Trying to call a non-function";
        r3 = H.invalid(r11);
      }
      r8 = arg1;
      r7 = arg2;
      r6 = arg3;
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = "\u0000";
      r3 = "";
      r5 = Reflect.apply(r5, r3, [r8, r4, r7]);
      r4 = r2[1];
      r3 = r4.get;
      r3 = Reflect.apply(r3, r4, [r5]);
      if (!(r3 === r6)) {
        r3 = r4.set;
        r3 = Reflect.apply(r3, r4, [r5, r6]);
        r2 = r2[8];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F17138 · setForwardedSpeed
  function make17138(env) {
    return H.capture(function setForwardedSpeed(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = env;
      r5 = r4[7];
      if (!(typeof r5 === "function")) {
        r15 = "Trying to call a non-function";
        r5 = H.invalid(r15);
      }
      r11 = arg1;
      r10 = arg2;
      r9 = arg3;
      r5 = globalThis;
      r6 = H.globalValue("HermesInternal");
      r8 = r6.concat;
      r7 = "\u0000";
      r6 = "";
      r6 = Reflect.apply(r8, r6, [r11, r7, r10]);
      r8 = H.globalValue("Date");
      r7 = r8.now;
      r11 = Reflect.apply(r7, r8, []);
      r12 = r4[4];
      r7 = r12.get;
      r7 = Reflect.apply(r7, r12, [r6]);
      r10 = r12.set;
      r8 = {sent: null, at: null};
      r8.sent = r9;
      r8.at = r11;
      r8 = Reflect.apply(r10, r12, [r6, r8]);
      if (r7) {
        r8 = arg4;
        r1 = 0;
        if (!(r8 <= r1)) {
          r8 = r7.sent;
          r8 = r9 - r8;
          r10 = H.globalValue("Math");
          r9 = r10.max;
          r7 = r7.at;
          r7 = r11 - r7;
          r0 = 1;
          r7 = Reflect.apply(r9, r10, [r0, r7]);
          if (!(r8 < r1)) {
            r0 = 1000;
            r0 = r8 * r0;
            r0 = r0 / r7;
            r8 = r4[3];
            r7 = r8.get;
            r9 = Reflect.apply(r7, r8, [r6]);
            r3 = void 0;
            r7 = r0;
            if (!(r9 === r3)) {
              r0 = r0 - r9;
              r2 = r4[5];
              r0 = r0 * r2;
              r7 = r9 + r0;
            }
            r9 = H.globalValue("Math");
            r5 = r9.abs;
            r10 = r8.get;
            r10 = Reflect.apply(r10, r8, [r6]);
            r2 = null;
            if (!(!(r10 == r2))) {
              r10 = 0;
            }
            r1 = r10 - r7;
            r5 = Reflect.apply(r5, r9, [r1]);
            r1 = 1024;
            if (!(r5 < r1)) {
              r5 = r8.set;
              r5 = Reflect.apply(r5, r8, [r6, r7]);
              r5 = r4[8];
              r2 = Reflect.apply(r5, r3, []);
              return r3;
            }
            return r3;
          }
          r5 = r4[3];
          r4 = r5.delete;
          r4 = Reflect.apply(r4, r5, [r6]);
          r3 = void 0;
          return r3;
        }
      }
      r3 = void 0;
      return r3;
    }, env);
  }

  // F17139 · formatUploadSpeed
  function make17139(env) {
    return H.capture(function formatUploadSpeed(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg1;
      r4 = globalThis;
      r7 = H.globalValue("Number");
      r6 = r7.isFinite;
      r6 = Reflect.apply(r6, r7, [r5]);
      if (r6) {
        r0 = 0;
        if (!(r5 <= r0)) {
          r0 = 1024;
          r1 = r5 / r0;
          if (!(r1 < r0)) {
            r2 = r1 / r0;
            r5 = r2.toFixed;
            r0 = 1;
            r8 = Reflect.apply(r5, r2, [r0]);
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r6 = " MB/s";
            r5 = "";
            r5 = Reflect.apply(r7, r5, [r8, r6]);
            return r5;
          }
          r0 = 10;
          if (!(r1 < r0)) {
            r6 = H.globalValue("String");
            r7 = H.globalValue("Math");
            r5 = r7.round;
            r5 = Reflect.apply(r5, r7, [r1]);
            r3 = void 0;
            r7 = Reflect.apply(r6, r3, [r5]);
          } else {
            r5 = r1.toFixed;
            r0 = 1;
            r7 = Reflect.apply(r5, r1, [r0]);
          }
          r4 = H.globalValue("HermesInternal");
          r6 = r4.concat;
          r5 = " KB/s";
          r4 = "";
          r4 = Reflect.apply(r6, r4, [r7, r5]);
          return r4;
        }
      }
      r4 = "";
      return r4;
    }, env);
  }

  // F17140 · forwardedSpeed
  function make17140(env) {
    return H.capture(function forwardedSpeed(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r0 = env;
      r2 = r0[3];
      r1 = r2.get;
      r0 = r0[7];
      if (!(typeof r0 === "function")) {
        r9 = "Trying to call a non-function";
        r0 = H.invalid(r9);
      }
      r6 = arg1;
      r5 = arg2;
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r4 = r0.concat;
      r3 = "\u0000";
      r0 = "";
      r0 = Reflect.apply(r4, r0, [r6, r3, r5]);
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F17141 · forwardedProgress
  function make17141(env) {
    return H.capture(function forwardedProgress(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r0 = env;
      r2 = r0[1];
      r1 = r2.get;
      r0 = r0[7];
      if (!(typeof r0 === "function")) {
        r9 = "Trying to call a non-function";
        r0 = H.invalid(r9);
      }
      r6 = arg1;
      r5 = arg2;
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r4 = r0.concat;
      r3 = "\u0000";
      r0 = "";
      r0 = Reflect.apply(r4, r0, [r6, r3, r5]);
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F17142 · setForwardedWaiting
  function make17142(env) {
    return H.capture(function setForwardedWaiting(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r3 = r2[7];
      if (!(typeof r3 === "function")) {
        r11 = "Trying to call a non-function";
        r3 = H.invalid(r11);
      }
      r8 = arg1;
      r7 = arg2;
      r3 = arg3;
      r4 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r6 = r4.concat;
      r5 = "\u0000";
      r4 = "";
      r5 = Reflect.apply(r6, r4, [r8, r5, r7]);
      r4 = r2[2];
      r6 = r4.has;
      r6 = Reflect.apply(r6, r4, [r5]);
      if (!(r6 === r3)) {
        if (!(r3)) {
          r3 = r4.delete;
          r3 = Reflect.apply(r3, r4, [r5]);
        } else {
          r3 = r4.add;
          r3 = Reflect.apply(r3, r4, [r5]);
        }
        r2 = r2[8];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F17143 · forwardedWaiting
  function make17143(env) {
    return H.capture(function forwardedWaiting(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r0 = env;
      r2 = r0[2];
      r1 = r2.has;
      r0 = r0[7];
      if (!(typeof r0 === "function")) {
        r9 = "Trying to call a non-function";
        r0 = H.invalid(r9);
      }
      r6 = arg1;
      r5 = arg2;
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r4 = r0.concat;
      r3 = "\u0000";
      r0 = "";
      r0 = Reflect.apply(r4, r0, [r6, r3, r5]);
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F17144 · clearForwardedProgress
  function make17144(env) {
    return H.capture(function clearForwardedProgress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r2 = void 0;
              r8 = void 0;
              r9 = void 0;
              r7 = void 0;
              r3 = globalThis;
              r3 = H.globalValue("HermesInternal");
              r6 = r3.concat;
              r5 = "\u0000";
              r4 = "";
              r3 = arg1;
              r6 = Reflect.apply(r6, r4, [r3, r5]);
              r2 = false;
              r4 = r1[1];
              r3 = r4.keys;
              r5 = Reflect.apply(r3, r4, []);
              r3 = r5;
              r4 = H.begin(r3);
            case 66:
              handler = -1;
              r10 = r3;
              step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
              r10 = r4;
              if (r10 === r0) { block = 124; continue; }
              handler = 117;
              r8 = r11;
              r10 = r11.startsWith;
              r10 = Reflect.apply(r10, r11, [r6]);
              if (!r10) { block = 115; continue; }
              r12 = r1[1];
              r11 = r12.delete;
              r10 = r8;
              r10 = Reflect.apply(r11, r12, [r10]);
              r2 = true;
            case 115:
              handler = 117;
              block = 66; continue;
            case 117:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 124:
              handler = -1;
              r14 = r1[2];
              r10 = [];
              r15 = r10;
              r13 = 0;
              r3 = H.append(r15, r14, r13);
              r3 = r10;
              r8 = H.begin(r3);
            case 147:
              handler = -1;
              r10 = r3;
              step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
              r10 = r8;
              if (r10 === r0) { block = 205; continue; }
              handler = 198;
              r9 = r11;
              r10 = r11.startsWith;
              r10 = Reflect.apply(r10, r11, [r6]);
              if (!r10) { block = 196; continue; }
              r12 = r1[2];
              r11 = r12.delete;
              r10 = r9;
              r10 = Reflect.apply(r11, r12, [r10]);
              r2 = true;
            case 196:
              handler = 198;
              block = 147; continue;
            case 198:
              handler = -1;
              r3 = caught;
              H.close(r8, true);
              throw r3;
            case 205:
              handler = -1;
              r8 = r1[3];
              r3 = r8.keys;
              r14 = Reflect.apply(r3, r8, []);
              r8 = [];
              r15 = r8;
              r13 = 0;
              r3 = H.append(r15, r14, r13);
              r3 = r8;
              r4 = H.begin(r3);
            case 237:
              handler = -1;
              r8 = r3;
              step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
              r8 = r4;
              if (r8 === r0) { block = 309; continue; }
              handler = 302;
              r7 = r9;
              r8 = r9.startsWith;
              r8 = Reflect.apply(r8, r9, [r6]);
              if (!r8) { block = 300; continue; }
              r9 = r1[3];
              r8 = r9.delete;
              r10 = r7;
              r8 = Reflect.apply(r8, r9, [r10]);
              r9 = r1[4];
              r8 = r9.delete;
              r8 = Reflect.apply(r8, r9, [r10]);
              r2 = true;
            case 300:
              handler = 302;
              block = 237; continue;
            case 302:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 309:
              handler = -1;
              if (!r2) { block = 320; continue; }
              r1 = r1[8];
              r1 = Reflect.apply(r1, r0, []);
            case 320:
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

  // F17145 · forwardedProgressVersion
  function make17145(env) {
    return H.capture(function forwardedProgressVersion() {
      return env[6];
    }, env);
  }

  // F17146 · subscribeForwardedProgress
  function make17146(env) {
    return H.capture(function subscribeForwardedProgress(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27467(scope);
    }, env);
  }

  // F17147 · keyOf
  function make17147(env) {
    return H.capture(function keyOf(arg1, arg2) {
    }, env);
  }

  // F27467
  function make27467(env) {
    return H.capture(function fn27467() {
      const get_p = env.p;
      const value = get_p[0];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2500(void 0);
};
