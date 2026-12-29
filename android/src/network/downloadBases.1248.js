// Metro 1248 · downloadBases
module.exports = function(H) {
  // F1249
  function make1249(env) {
    return H.capture(function module1248(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.downloadBases = make9594(void 0);
      exports.raceDownloadRoutes = make9595(scope);
      return void 0;
    }, env);
  }

  // F9594 · downloadBases
  function make9594(env) {
    return H.capture(function downloadBases(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(env);
              r8 = arg1;
              r0 = [];
              r1[0] = r0;
              r3 = void 0;
              r6 = make22071(r3);
              r2 = make22072(r1);
              r1 = r8.connectionBases;
              r5 = null;
              r4 = null;
              if (!(typeof r1 === "function")) { block = 57; continue; }
              r7 = r8.connectionBases;
              r1 = true;
              r4 = Reflect.apply(r7, r8, [r1]);
            case 57:
              handler = -1;
              r9 = r4;
              if (r9) { block = 67; continue; }
              r9 = [];
            case 67:
              handler = -1;
              r1 = r9;
              r7 = H.begin(r1);
            case 73:
              handler = -1;
              r9 = r1;
              step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
              r10 = r7;
              if (r10 === r3) { block = 106; continue; }
              handler = 99;
              r9 = Reflect.apply(r6, r3, [r9]);
              r9 = Reflect.apply(r2, r3, [r9]);
              block = 73; continue;
            case 99:
              handler = -1;
              r1 = caught;
              H.close(r7, true);
              throw r1;
            case 106:
              handler = -1;
              r7 = r8.base;
              r1 = "";
              r1 = Reflect.apply(r7, r8, [r1]);
              r1 = Reflect.apply(r6, r3, [r1]);
              r6 = r0.indexOf;
              r9 = Reflect.apply(r6, r0, [r1]);
              r6 = 0;
              if (!(r9 > r6)) { block = 171; continue; }
              r7 = r0.unshift;
              r8 = r0.splice;
              r6 = 1;
              r6 = Reflect.apply(r8, r0, [r9, r6]);
              r6 = r6[0];
              r6 = Reflect.apply(r7, r0, [r6]);
            case 171:
              handler = -1;
              if (!(r4 === r5)) { block = 180; continue; }
              r1 = Reflect.apply(r2, r3, [r1]);
            case 180:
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

  // F9595 · raceDownloadRoutes
  function make9595(env) {
    return H.capture(function raceDownloadRoutes(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      const global_Promise = H.globalValue("Promise");
      const value = make22073(scope);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F22071 · norm
  function make22071(env) {
    return H.capture(function norm(arg1) {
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
      r1 = Reflect.apply(r3, r4, [r1, r2]);
      return r1;
    }, env);
  }

  // F22072 · push
  function make22072(env) {
    return H.capture(function push(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      if (r3) {
        r1 = env;
        r2 = r1[0];
        r1 = r2.includes;
        r1 = Reflect.apply(r1, r2, [r3]);
        if (!(r1)) {
          r1 = r2.push;
          r1 = Reflect.apply(r1, r2, [r3]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22073
  function make22073(env) {
    return H.capture(function fn22073(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r6 = H.scope(env);
      r3 = arg1;
      r6[0] = r3;
      r3 = arg2;
      r6[1] = r3;
      r3 = [];
      r6[2] = r3;
      r0 = 0;
      r6[4] = r0;
      r6[5] = r0;
      r1 = false;
      r6[6] = r1;
      r3 = make31459(r6);
      r6[7] = r3;
      r4 = make31460(r6);
      r6[8] = r4;
      r10 = make31461(r6);
      r6[9] = r10;
      r3 = make31462(r6);
      r6[10] = r3;
      r3 = make31463(r6);
      r6[11] = r3;
      r7 = r5[4];
      r1 = null;
      if (!(r7 == r1)) {
        r9 = r7.addEventListener;
        r8 = "abort";
        r6 = {once: true};
        r6 = Reflect.apply(r9, r7, [r8, r10, r6]);
      }
      r2 = r7 == r1;
      r1 = void 0;
      r6 = void 0;
      if (!(r2)) {
        r6 = r7.aborted;
      }
      if (!(r6)) {
        r5 = r5[0];
        r5 = r5.length;
        if (!(r5)) {
          r5 = globalThis;
          r7 = H.globalValue("Error");
          r6 = void 0;
          r13 = "no download route";
          r14 = r6;
          r5 = Reflect.construct(r7, [r13]);
          r5 = H.isObject(r5) ? r5 : r6;
          r2 = Reflect.apply(r4, r1, [r1, r5]);
          return r1;
        }
        r2 = Reflect.apply(r3, r1, []);
        return r1;
      }
      r3 = env.p;
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[0];
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.DeliverableCancelledError;
      r5 = void 0;
      r14 = r5;
      r3 = Reflect.construct(r3, []);
      r3 = H.isObject(r3) ? r3 : r5;
      r2 = Reflect.apply(r4, r1, [r1, r3]);
      return r1;
    }, env);
  }

  // F31459 · clearTimer
  function make31459(env) {
    return H.capture(function clearTimer() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[3];
      r0 = void 0;
      if (!(r2 === r0)) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1[3];
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r1[3] = r0;
      return r0;
    }, env);
  }

  // F31460 · finish
  function make31460(env) {
    return H.capture(function finish(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = r1[6];
              r0 = void 0;
              if (r2) { block = 137; continue; }
              r2 = true;
              r1[6] = r2;
              r2 = r1[7];
              r2 = Reflect.apply(r2, r0, []);
              r2 = env.p;
              r5 = r2[4];
              r2 = null;
              if (r5 == r2) { block = 62; continue; }
              r4 = r5.removeEventListener;
              r3 = r1[9];
              r2 = "abort";
              r2 = Reflect.apply(r4, r5, [r2, r3]);
            case 62:
              handler = -1;
              r4 = r1[2];
              r2 = r4;
              r3 = H.begin(r2);
            case 72:
              handler = -1;
              r4 = r2;
              step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
              r4 = r3;
              if (r4 === r0) { block = 105; continue; }
              handler = 98;
              r4 = r5.abort;
              r4 = Reflect.apply(r4, r5, []);
              block = 72; continue;
            case 98:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 105:
              handler = -1;
              r2 = arg2;
              if (!(r2 === r0)) { block = 126; continue; }
              r4 = arg1;
              r3 = r1[0];
              r3 = Reflect.apply(r3, r0, [r4]);
              block = 135; continue;
            case 126:
              handler = -1;
              r1 = r1[1];
              r1 = Reflect.apply(r1, r0, [r2]);
            case 135:
              handler = -1;
              return r0;
            case 137:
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

  // F31461 · onAbort
  function make31461(env) {
    return H.capture(function onAbort() {
      const value = env[8];
      const value2 = env.p.p;
      const value3 = value2[0];
      const value4 = value2[1];
      const value5 = value4[0];
      const value6 = value3(value5);
      const get_DeliverableCancelledError = value6.DeliverableCancelledError;
      const value7 = Reflect.construct(get_DeliverableCancelledError, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      value(void 0, value8);
      return void 0;
    }, env);
  }

  // F31462 · arm
  function make31462(env) {
    return H.capture(function arm() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r3 = r4[3];
      r1 = void 0;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r3 = r4[3];
        r3 = Reflect.apply(r5, r1, [r3]);
      }
      r4[3] = r1;
      r2 = r4[6];
      if (!(r2)) {
        r0 = r4[4];
        r3 = env.p;
        r3 = r3[0];
        r3 = r3.length;
        if (!(!(r0 < r3))) {
          r3 = globalThis;
          r5 = H.globalValue("setTimeout");
          r3 = r4[11];
          r0 = 1200;
          r3 = Reflect.apply(r5, r1, [r3, r0]);
          r4[3] = r3;
        }
      }
      return r1;
    }, env);
  }

  // F31463 · launch
  function make31463(env) {
    return H.capture(function launch() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r3 = r5[6];
      if (!(r3)) {
        r0 = r5[4];
        r6 = env.p;
        r8 = r6[0];
        r6 = r8.length;
        if (!(r0 >= r6)) {
          r6 = r5[3];
          r3 = void 0;
          if (!(r6 === r3)) {
            r6 = globalThis;
            r7 = H.globalValue("clearTimeout");
            r6 = r5[3];
            r6 = Reflect.apply(r7, r3, [r6]);
          }
          r6 = H.scope(env);
          r5[3] = r3;
          r0 = r5[4];
          r1 = 1;
          r2 = r0 + r1;
          r5[4] = r2;
          r7 = r8[r0];
          r6[0] = r7;
          r7 = globalThis;
          r9 = H.globalValue("AbortController");
          r10 = void 0;
          r14 = r10;
          r9 = Reflect.construct(r9, []);
          r11 = H.isObject(r9) ? r9 : r10;
          r6[1] = r11;
          r10 = r5[2];
          r9 = r10.push;
          r9 = Reflect.apply(r9, r10, [r11]);
          r0 = r5[5];
          r0 = r0 + r1;
          r5[5] = r0;
          r9 = r5[3];
          if (!(r9 === r3)) {
            r10 = H.globalValue("clearTimeout");
            r9 = r5[3];
            r9 = Reflect.apply(r10, r3, [r9]);
          }
          r5[3] = r3;
          r4 = r5[6];
          if (!(r4)) {
            r0 = r5[4];
            r8 = r8.length;
            if (!(!(r0 < r8))) {
              r9 = H.globalValue("setTimeout");
              r8 = r5[11];
              r0 = 1200;
              r8 = Reflect.apply(r9, r3, [r8, r0]);
              r5[3] = r8;
            }
          }
          r8 = H.globalValue("Promise");
          r7 = r8.resolve;
          r8 = Reflect.apply(r7, r8, []);
          r7 = r8.then;
          r6 = make36400(r6);
          r8 = Reflect.apply(r7, r8, [r6]);
          r7 = r8.then;
          r6 = make36402(r5);
          r5 = make36401(r5);
          r5 = Reflect.apply(r7, r8, [r5, r6]);
          return r3;
        }
      }
      r3 = void 0;
      return r3;
    }, env);
  }

  // F36400
  function make36400(env) {
    return H.capture(function fn36400() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = r2[1];
      r3 = r1.signal;
      r3 = r3.aborted;
      if (!(r3)) {
        r3 = env.p.p;
        r4 = r3[1];
        r3 = r2[0];
        r2 = r1.signal;
        r1 = env.p;
        r1 = r1[10];
        r0 = void 0;
        r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
        return r1;
      }
      r1 = env.p.p.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.DeliverableCancelledError;
      r2 = void 0;
      r8 = r2;
      r1 = Reflect.construct(r1, []);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F36401
  function make36401(env) {
    return H.capture(function fn36401(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r5 = arg1;
      r1 = r4[5];
      r0 = 1;
      r0 = r1 - r0;
      r4[5] = r0;
      r2 = r4[6];
      if (!(r2)) {
        r4 = r4[8];
        r2 = void 0;
        r3 = Reflect.apply(r4, r2, [r5]);
        return r2;
      }
      r4 = env.p;
      r4 = r4[3];
      r2 = void 0;
      r6 = Reflect.apply(r4, r2, [r5]);
      r5 = r6.catch;
      r4 = make38215(r2);
      r4 = Reflect.apply(r5, r6, [r4]);
      return r2;
    }, env);
  }

  // F36402
  function make36402(env) {
    return H.capture(function fn36402(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r1 = r4[5];
            r0 = 1;
            r0 = r1 - r0;
            r4[5] = r0;
            r3 = r4[6];
            r2 = void 0;
            if (r3) { block = 106; continue; }
            r6 = arg1;
            r5 = env.p;
            r7 = r5[2];
            r7 = Reflect.apply(r7, r2, [r6]);
            if (r7) { block = 57; continue; }
            r7 = r4[8];
            r3 = Reflect.apply(r7, r2, [r2, r6]);
            return r2;
          case 57:
            r0 = r4[4];
            r5 = r5[0];
            r5 = r5.length;
            if (r0 < r5) { block = 96; continue; }
            r1 = r4[5];
            r0 = 0;
            if (!(r1 === r0)) { block = 104; continue; }
            r5 = r4[8];
            r3 = Reflect.apply(r5, r2, [r2, r6]);
            block = 104; continue;
          case 96:
            r4 = r4[11];
            r3 = Reflect.apply(r4, r2, []);
          case 104:
            return r2;
          case 106:
            return r2;
        }
      }
    }, env);
  }

  // F38215
  function make38215(env) {
    return H.capture(function fn38215() {
      return void 0;
    }, env);
  }

  return make1249(void 0);
};
