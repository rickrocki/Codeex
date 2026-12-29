// Metro 720 · setupRequestAnimationFrame
module.exports = function(H) {
  // F721
  function make721(env) {
    return H.capture(function module720(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      r4 = exports;
      r3 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r6, r7, [r4, r5, r3]);
      r1 = void 0;
      r4.setupRequestAnimationFrame = r1;
      r6 = [];
      r3 = {code: H.text[6]};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make20576(r1);
      r0 = 7773821266291.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.setupRequestAnimationFrame = r3;
      return r1;
    }, env);
  }

  // F20576 · setupRequestAnimationFrame
  function make20576(env) {
    return H.capture(function setupRequestAnimationFrame() {
      "use strict";
      const scope = H.scope(env);
      scope[9] = make30902(scope);
      scope[10] = make30903(void 0);
      scope[11] = make30904(scope);
      scope[12] = make30905(scope);
      scope[13] = make30906(scope);
      scope[14] = make30907(void 0);
      scope[15] = make30911(scope);
      scope[16] = make30912(scope);
      const value = [];
      scope[0] = value;
      scope[1] = 0;
      scope[2] = 0;
      scope[3] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = [];
      scope[6] = value2;
      scope[7] = false;
      scope[8] = false;
      const global_globalThis = H.globalValue("globalThis");
      global_globalThis.requestAnimationFrame = make30908(scope);
      const global_globalThis2 = H.globalValue("globalThis");
      global_globalThis2.cancelAnimationFrame = make30909(scope);
      const global_globalThis3 = H.globalValue("globalThis");
      global_globalThis3.requestAnimationFrameFinalizer = make30910(scope);
      return void 0;
    }, env);
  }

  // F30902 · executeQueue
  function make30902(env) {
    return H.capture(function executeQueue(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r7 = arg1;
              r0 = void 0;
              r8 = void 0;
              r1 = void 0;
              r3 = r2[0];
              r2[3] = r3;
              r4 = [];
              r2[0] = r4;
              r4 = r2[1];
              r2[4] = r4;
              r4 = r2[2];
              r2[5] = r4;
              r2[1] = r4;
              r6 = [];
              r3 = r3.length;
              r5 = 0;
              if (r3 > r5) { block = 74; continue; }
              r3 = r2[10];
              r3 = Reflect.apply(r3, r5, [r6]);
              block = 141; continue;
            case 74:
              handler = -1;
              r9 = r2[3];
              r3 = r9;
              r4 = H.begin(r3);
            case 84:
              handler = -1;
              r9 = r3;
              step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
              r10 = r4;
              if (r10 === r0) { block = 141; continue; }
              handler = 134;
              r8 = r9;
              handler = 111;
              r9 = r8;
              r9 = Reflect.apply(r9, r0, [r7]);
              block = 123; continue;
            case 111:
              handler = 134;
              r10 = caught;
              r9 = r6.push;
              r9 = Reflect.apply(r9, r6, [r10]);
            case 123:
              handler = 134;
              r9 = r2[10];
              r9 = Reflect.apply(r9, r5, [r6]);
              block = 84; continue;
            case 134:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 141:
              handler = -1;
              r3 = r2[5];
              r2[4] = r3;
              r3 = [];
              r2[3] = r3;
              r4 = r2[6];
              r3 = [];
              r2[6] = r3;
              r1 = 0;
              handler = 211;
              r7 = r1;
              r3 = r4.length;
              if (!(r7 < r3)) { block = 209; continue; }
            case 183:
              handler = 211;
              r3 = r1;
              r7 = r4[r3];
              r7 = Reflect.apply(r7, r4, []);
              r7 = H.inc(r3);
              r1 = r7;
              r3 = r4.length;
              if (r7 < r3) { block = 183; continue; }
            case 209:
              handler = 211;
              block = 223; continue;
            case 211:
              handler = 293;
              r7 = caught;
              r3 = r6.push;
              r3 = Reflect.apply(r3, r6, [r7]);
            case 223:
              handler = -1;
              r7 = r1;
              r3 = r4.length;
              if (!(r7 < r3)) { block = 273; continue; }
              r7 = r4.slice;
              r8 = r1;
              r3 = 1;
              r3 = r8 + r3;
              r8 = Reflect.apply(r7, r4, [r3]);
              r7 = r8.concat;
              r3 = r2[6];
              r3 = Reflect.apply(r7, r8, [r3]);
              r2[6] = r3;
            case 273:
              handler = -1;
              r3 = r2[10];
              r3 = Reflect.apply(r3, r5, [r6]);
              r3 = r2[11];
              r3 = Reflect.apply(r3, r5, [r6]);
              return r0;
            case 293:
              handler = -1;
              r0 = caught;
              r5 = r1;
              r3 = r4.length;
              if (!(r5 < r3)) { block = 345; continue; }
              r3 = r4.slice;
              r5 = r1;
              r1 = 1;
              r1 = r5 + r1;
              r4 = Reflect.apply(r3, r4, [r1]);
              r3 = r4.concat;
              r1 = r2[6];
              r1 = Reflect.apply(r3, r4, [r1]);
              r2[6] = r1;
            case 345:
              handler = -1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F30903 · drainMicrotasks
  function make30903(env) {
    return H.capture(function drainMicrotasks(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r0 = globalThis;
            case 5:
              handler = 25;
              r3 = H.globalValue("globalThis");
              r2 = r3.__drainMicrotasks;
              r2 = Reflect.apply(r2, r3, []);
              handler = -1;
              r2 = void 0;
              return r2;
            case 25:
              handler = -1;
              r3 = caught;
              r2 = r1.push;
              r2 = Reflect.apply(r2, r1, [r3]);
              block = 5; continue;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F30904 · throwErrors
  function make30904(env) {
    return H.capture(function throwErrors(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r5 = arg1;
            r6 = r5.length;
            r2 = 0;
            if (r6 === r2) { block = 67; continue; }
            r6 = r5.length;
            r1 = 1;
            r4 = r1 < r6;
            r0 = r1;
            if (!r4) { block = 61; continue; }
          case 35:
            r8 = r7[12];
            r6 = r5[r0];
            r4 = Reflect.apply(r8, r2, [r6]);
            r0 = r0 + r1;
            r6 = r5.length;
            if (r0 < r6) { block = 35; continue; }
          case 61:
            r5 = r5[0];
            throw r5;
          case 67:
            r4 = void 0;
            return r4;
        }
      }
    }, env);
  }

  // F30905 · reportError
  function make30905(env) {
    return H.capture(function reportError(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 62;
              r0 = env;
              r2 = arg1;
              r1 = r0[13];
              r0 = 0;
              r0 = Reflect.apply(r1, r0, [r2]);
              r4 = r0.message;
              r3 = r0.stack;
              r2 = r0.name;
              r0 = globalThis;
              r0 = H.globalValue("globalThis");
              r1 = r0.__workletsModuleProxy;
              r0 = r1.reportFatalErrorOnJS;
              r0 = Reflect.apply(r0, r1, [r4, r3, r2]);
              block = 105; continue;
            case 62:
              handler = -1;
              r0 = caught;
              r0 = globalThis;
              r0 = H.globalValue("globalThis");
              r4 = r0.__workletsModuleProxy;
              r3 = r4.reportFatalErrorOnJS;
              r2 = "Error";
              r1 = "";
              r0 = "[Worklets] A requestAnimationFrame callback threw a value that cannot be reported.";
              r0 = Reflect.apply(r3, r4, [r0, r1, r2]);
            case 105:
              handler = -1;
              r0 = void 0;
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

  // F30906 · describeError
  function make30906(env) {
    return H.capture(function describeError(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r2 = globalThis;
      r2 = H.globalValue("Error");
      r1 = r4 instanceof r2;
      if (!(r1)) {
        r3 = env;
        r2 = {message: null, stack: "", name: "Error"};
        r3 = r3[14];
        r0 = 0;
        r3 = Reflect.apply(r3, r0, [r4]);
        r2.message = r3;
        return r2;
      }
      r2 = r4.message;
      r3 = "";
      r5 = r3;
      if (!(!(typeof r2 === "string"))) {
        r5 = r4.message;
      }
      r2 = {message: null, stack: null, name: null};
      r2.message = r5;
      r5 = r4.stack;
      if (!(!(typeof r5 === "string"))) {
        r3 = r4.stack;
      }
      r2.stack = r3;
      r5 = r4.name;
      r3 = "Error";
      if (!(!(typeof r5 === "string"))) {
        r3 = r4.name;
      }
      r2.name = r3;
      return r2;
    }, env);
  }

  // F30907 · describeThrownValue
  function make30907(env) {
    return H.capture(function describeThrownValue(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              handler = 20;
              r0 = globalThis;
              r1 = H.globalValue("String");
              r0 = void 0;
              r0 = Reflect.apply(r1, r0, [r2]);
              handler = -1;
              return r0;
            case 20:
              handler = -1;
              r0 = caught;
              r0 = globalThis;
              r0 = H.globalValue("Object");
              r0 = r0.prototype;
              r1 = r0.toString;
              r0 = r1.call;
              if (r0 === Function.prototype.call) { block = 56; continue; }
              r0 = Reflect.apply(r0, r1, [r2]);
              block = 60; continue;
            case 56:
              handler = -1;
              r0 = Reflect.apply(r1, r2, []);
            case 60:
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

  // F30908 · requestAnimationFrame
  function make30908(env) {
    return H.capture(function requestAnimationFrame(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r1 = r3[2];
      r0 = 1;
      r0 = r1 + r0;
      r3[2] = r0;
      r6 = r3[0];
      r5 = r6.push;
      r4 = arg1;
      r4 = Reflect.apply(r5, r6, [r4]);
      r2 = r3[7];
      if (!(r2)) {
        r2 = r3[8];
        if (!(r2)) {
          r2 = true;
          r3[7] = r2;
          r4 = globalThis;
          r5 = H.globalValue("globalThis");
          r4 = r5.__nativeRequestAnimationFrame;
          r3 = r3[16];
          r3 = Reflect.apply(r4, r5, [r3]);
        }
      }
      return r1;
    }, env);
  }

  // F30909 · cancelAnimationFrame
  function make30909(env) {
    return H.capture(function cancelAnimationFrame(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r4 = env;
      r2 = arg1;
      r0 = r4[4];
      if (!(r2 < r0)) {
        r0 = r4[2];
        if (!(r2 >= r0)) {
          r0 = r4[5];
          if (!(r2 < r0)) {
            r5 = r4[0];
            r0 = r4[1];
            r0 = r2 - r0;
            r1 = void 0;
            r3 = make36066(r1);
            r5[r0] = r3;
          } else {
            r3 = r4[3];
            r0 = r4[4];
            r0 = r2 - r0;
            r1 = void 0;
            r2 = make36065(r1);
            r3[r0] = r2;
          }
          r1 = void 0;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F30910 · requestAnimationFrameFinalizer
  function make30910(env) {
    return H.capture(function requestAnimationFrameFinalizer(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[6];
      r3 = r4.push;
      r2 = arg1;
      r2 = Reflect.apply(r3, r4, [r2]);
      r0 = r1[7];
      if (!(r0)) {
        r0 = r1[8];
        if (!(r0)) {
          r0 = true;
          r1[7] = r0;
          r2 = globalThis;
          r3 = H.globalValue("globalThis");
          r2 = r3.__nativeRequestAnimationFrame;
          r1 = r1[16];
          r1 = Reflect.apply(r2, r3, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30911 · requestFrame
  function make30911(env) {
    return H.capture(function requestFrame() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[7];
      if (!(r0)) {
        r0 = r1[8];
        if (!(r0)) {
          r0 = true;
          r1[7] = r0;
          r2 = globalThis;
          r3 = H.globalValue("globalThis");
          r2 = r3.__nativeRequestAnimationFrame;
          r1 = r1[16];
          r1 = Reflect.apply(r2, r3, [r1]);
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30912 · nativeFlushQueue
  function make30912(env) {
    return H.capture(function nativeFlushQueue(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r4 = arg1;
              r2 = false;
              r1[7] = r2;
              r0 = true;
              r1[8] = r0;
              r3 = globalThis;
              r0 = H.globalValue("globalThis");
              r0.__frameTimestamp = r4;
              handler = 97;
              r0 = r1[9];
              r5 = 0;
              r0 = Reflect.apply(r0, r5, [r4]);
              handler = -1;
              r4 = H.globalValue("globalThis");
              r0 = void 0;
              r4.__frameTimestamp = r0;
              r1[8] = r2;
              r4 = r1[0];
              r4 = r4.length;
              if (r4 > r5) { block = 87; continue; }
              r4 = r1[6];
              r4 = r4.length;
              if (!(r4 > r5)) { block = 95; continue; }
            case 87:
              handler = -1;
              r4 = r1[15];
              r4 = Reflect.apply(r4, r5, []);
            case 95:
              handler = -1;
              return r0;
            case 97:
              handler = -1;
              r0 = caught;
              r4 = H.globalValue("globalThis");
              r3 = void 0;
              r4.__frameTimestamp = r3;
              r1[8] = r2;
              r2 = r1[0];
              r3 = r2.length;
              r2 = 0;
              if (r3 > r2) { block = 145; continue; }
              r3 = r1[6];
              r3 = r3.length;
              if (!(r3 > r2)) { block = 153; continue; }
            case 145:
              handler = -1;
              r1 = r1[15];
              r1 = Reflect.apply(r1, r2, []);
            case 153:
              handler = -1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36065
  function make36065(env) {
    return H.capture(function fn36065() {
      "use strict";
      return void 0;
    }, env);
  }

  // F36066
  function make36066(env) {
    return H.capture(function fn36066() {
      "use strict";
      return void 0;
    }, env);
  }

  return make721(void 0);
};
