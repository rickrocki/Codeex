// Metro 1199 · yieldToMain
module.exports = function(H) {
  // F1200
  function make1200(env) {
    return H.capture(function module1199(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make9211(scope);
      const fn_yieldToMain = make9212(void 0);
      scope[5] = fn_yieldToMain;
      scope[6] = make9214(scope);
      scope[8] = make9215(scope);
      scope[9] = make9217(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEFAULT_CHUNK_SIZE = void 0;
      exports.DEFAULT_SLICE_MS = void 0;
      exports.IDLE_PRIORITY = void 0;
      exports.chunked = make9213(scope);
      exports.clearIdleQueue = make9220(scope);
      exports.idleQueueSize = make9221(scope);
      exports.setUiBusy = make9218(scope);
      exports.sliced = make9216(scope);
      exports.whenIdle = make9219(scope);
      exports.yieldToMain = fn_yieldToMain;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      exports.DEFAULT_CHUNK_SIZE = 50;
      scope[3] = 50;
      exports.DEFAULT_SLICE_MS = 8;
      scope[7] = 8;
      const value5 = {critical: 0, visible: 1, background: 2, maintenance: 3};
      exports.IDLE_PRIORITY = value5;
      scope[10] = value5;
      const value6 = [];
      scope[11] = value6;
      scope[12] = null;
      scope[13] = false;
      scope[14] = 0;
      scope[15] = false;
      return void 0;
    }, env);
  }

  // F9211 · currentChunkSize
  function make9211(env) {
    return H.capture(function currentChunkSize() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = void 0;
              r1 = void 0;
              handler = 77;
              r4 = r0[0];
              r2 = r0[1];
              r2 = r2[2];
              r2 = Reflect.apply(r4, r3, [r2]);
              r2 = r2.activeLoadBudget;
              r2 = Reflect.apply(r2, r3, []);
              r4 = r2.chunkSize;
              r1 = r4;
              r2 = globalThis;
              r3 = H.globalValue("Number");
              r2 = r3.isFinite;
              r2 = Reflect.apply(r2, r3, [r4]);
              if (!r2) { block = 73; continue; }
              r3 = r1;
              r2 = 0;
              if (r3 > r2) { block = 75; continue; }
            case 73:
              handler = 77;
              block = 79; continue;
            case 75:
              handler = -1;
              return r1;
            case 77:
              handler = -1;
              r1 = caught;
            case 79:
              handler = -1;
              r0 = r0[3];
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

  // F9212 · yieldToMain
  function make9212(env) {
    return H.capture(function yieldToMain() {
      const global_Promise = H.globalValue("Promise");
      const value = make21877(void 0);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F9213 · chunked
  function make9213(env) {
    return H.capture(function chunked(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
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

  // F9214 · _chunked
  function make9214(env) {
    return H.capture(function _chunked() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21878(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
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

  // F9215 · currentSliceMs
  function make9215(env) {
    return H.capture(function currentSliceMs() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = void 0;
              r1 = void 0;
              handler = 77;
              r4 = r0[0];
              r2 = r0[1];
              r2 = r2[2];
              r2 = Reflect.apply(r4, r3, [r2]);
              r2 = r2.activeLoadBudget;
              r2 = Reflect.apply(r2, r3, []);
              r4 = r2.sliceMs;
              r1 = r4;
              r2 = globalThis;
              r3 = H.globalValue("Number");
              r2 = r3.isFinite;
              r2 = Reflect.apply(r2, r3, [r4]);
              if (!r2) { block = 73; continue; }
              r3 = r1;
              r2 = 0;
              if (r3 > r2) { block = 75; continue; }
            case 73:
              handler = 77;
              block = 79; continue;
            case 75:
              handler = -1;
              return r1;
            case 77:
              handler = -1;
              r1 = caught;
            case 79:
              handler = -1;
              r0 = r0[7];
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

  // F9216 · sliced
  function make9216(env) {
    return H.capture(function sliced(arg1, arg2) {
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

  // F9217 · _sliced
  function make9217(env) {
    return H.capture(function _sliced() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21879(r4);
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

  // F9218 · setUiBusy
  function make9218(env) {
    return H.capture(function setUiBusy(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = arg1;
      r3[15] = r2;
      if (!(r2)) {
        r4 = r3[12];
        r1 = null;
        if (!(!(r4 === r1))) {
          r1 = r3[13];
          if (!(r1)) {
            if (!(r2)) {
              r2 = r3[11];
              r2 = r2.length;
              r0 = 0;
              if (!(r2 === r0)) {
                r2 = globalThis;
                r4 = H.globalValue("setTimeout");
                r1 = void 0;
                r2 = make21881(r3);
                r2 = Reflect.apply(r4, r1, [r2, r0]);
                r3[12] = r2;
              }
            }
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F9219 · whenIdle
  function make9219(env) {
    return H.capture(function whenIdle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r4 = arguments[1];
      r2 = void 0;
      if (!(!(r4 === r2))) {
        r3 = r5[10];
        r4 = r3.background;
      }
      r3 = H.scope(env);
      r6 = arg1;
      r3[0] = r2;
      r7 = {run: null, priority: null, order: null};
      r7.run = r6;
      r7.priority = r4;
      r4 = r5[14];
      r4 = H.numeric(r4);
      r6 = H.inc(r4);
      r5[14] = r6;
      r7.order = r4;
      r3[0] = r7;
      r4 = r5[11];
      r6 = r4.push;
      r6 = Reflect.apply(r6, r4, [r7]);
      r6 = r5[12];
      r1 = null;
      if (!(!(r6 === r1))) {
        r1 = r5[13];
        if (!(r1)) {
          r6 = r5[15];
          if (!(r6)) {
            r4 = r4.length;
            r0 = 0;
            if (!(r4 === r0)) {
              r4 = globalThis;
              r6 = H.globalValue("setTimeout");
              r4 = make21881(r5);
              r4 = Reflect.apply(r6, r2, [r4, r0]);
              r5[12] = r4;
            }
          }
        }
      }
      r3 = make21880(r3);
      return r3;
    }, env);
  }

  // F9220 · clearIdleQueue
  function make9220(env) {
    return H.capture(function clearIdleQueue() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[11];
      r0 = 0;
      r4.length = r0;
      r4 = r3[12];
      r2 = null;
      if (!(r4 === r2)) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3[12];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r3[12] = r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F9221 · idleQueueSize
  function make9221(env) {
    return H.capture(function idleQueueSize() {
      const value = env[11];
      return value.length;
    }, env);
  }

  // F21877
  function make21877(env) {
    return H.capture(function fn21877(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      global_setTimeout(arg1, 0);
      return void 0;
    }, env);
  }

  // F21878
  function make21878(env) {
    return H.capture(function fn21878(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[6] = 0;
      scope[7] = 0;
      const value2 = H.generator(make31350(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F21879
  function make21879(env) {
    return H.capture(function fn21879(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[6] = 0;
      scope[7] = 0;
      const value2 = H.generator(make31351(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F21880
  function make21880(env) {
    return H.capture(function fn21880() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env.p;
      r4 = r2[11];
      r3 = r4.indexOf;
      r2 = env;
      r2 = r2[0];
      r3 = Reflect.apply(r3, r4, [r2]);
      r0 = 0;
      if (!(!(r3 >= r0))) {
        r2 = r4.splice;
        r0 = 1;
        r2 = Reflect.apply(r2, r4, [r3, r0]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F21881
  function make21881(env) {
    return H.capture(function fn21881() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = null;
              r1[12] = r0;
              r2 = r1[15];
              r0 = void 0;
              if (r2) { block = 112; continue; }
              r3 = r1[11];
              r4 = r3.sort;
              r2 = make31352(r0);
              r2 = Reflect.apply(r4, r3, [r2]);
              r2 = r3.shift;
              r5 = Reflect.apply(r2, r3, []);
              if (r5) { block = 52; continue; }
              return r0;
            case 52:
              handler = -1;
              r2 = true;
              r1[13] = r2;
              r1 = make31353(r1);
              handler = 104;
              r2 = globalThis;
              r4 = H.globalValue("Promise");
              r3 = r4.resolve;
              r2 = r5.run;
              r2 = Reflect.apply(r2, r5, []);
              r3 = Reflect.apply(r3, r4, [r2]);
              r2 = r3.then;
              r2 = Reflect.apply(r2, r3, [r1, r1]);
              block = 110; continue;
            case 104:
              handler = -1;
              r2 = caught;
              r1 = Reflect.apply(r1, r0, []);
            case 110:
              handler = -1;
              return r0;
            case 112:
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

  // F31350 · ?anon_0_
  function make31350(env) {
    return H.capture(function fn31350(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 693; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 656; continue; }
              handler = 645;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r8 = 0;
              if (r8 === r7) { block = 510; continue; }
              r5 = 1;
              if (r5 === r7) { block = 105; continue; }
              if (r3 === r5) { block = 96; continue; }
              if (!(r3 === r4)) { block = 347; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 96:
              handler = 645;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 105:
              handler = 645;
              if (r3 === r5) { block = 501; continue; }
              if (r3 === r4) { block = 482; continue; }
              r7 = r1[4];
              r9 = globalThis;
              r11 = H.globalValue("Math");
              r10 = r11.max;
              r7 = r7[2];
              r9 = r7.chunkSize;
              r1[3] = r9;
              r7 = null;
              if (!(r9 == r7)) { block = 174; continue; }
              r7 = r1[5];
              r9 = r7[4];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, []);
              r1[3] = r7;
            case 174:
              handler = 645;
              r7 = r1[4];
              r9 = r1[3];
              r9 = Reflect.apply(r10, r11, [r5, r9]);
              r7[3] = r9;
              r9 = r7[2];
              r9 = r9.isStale;
              r7[4] = r9;
              r7[5] = r8;
              r8 = r7[5];
              r7 = r7[0];
              if (!(r8 < r7)) { block = 386; continue; }
            case 225:
              handler = 645;
              r7 = r1[4];
              r9 = r7[4];
              r7 = null;
              r10 = r9 == r7;
              r8 = void 0;
              r7 = void 0;
              if (r10) { block = 250; continue; }
              r7 = Reflect.apply(r9, r8, []);
            case 250:
              handler = 645;
              if (r7) { block = 463; continue; }
              r7 = r1[4];
              r9 = globalThis;
              r12 = H.globalValue("Math");
              r11 = r12.min;
              r10 = r7[0];
              r13 = r7[5];
              r9 = r7[3];
              r9 = r13 + r9;
              r9 = Reflect.apply(r11, r12, [r10, r9]);
              r7[6] = r9;
              r11 = r7[1];
              r10 = r7[5];
              r9 = r7[6];
              r9 = Reflect.apply(r11, r8, [r10, r9]);
              r7[7] = r9;
              r9 = r7[7];
              r7 = false;
              if (r9 === r7) { block = 444; continue; }
              r7 = r1[4];
              r9 = r7[6];
              r7 = r7[0];
              if (r9 < r7) { block = 405; continue; }
            case 347:
              handler = 645;
              r9 = r1[4];
              r10 = r9[5];
              r7 = r9[3];
              r7 = r10 + r7;
              r9[5] = r7;
              r7 = r1[4];
              r9 = r7[5];
              r7 = r7[0];
              if (r9 < r7) { block = 225; continue; }
            case 386:
              handler = 645;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 405:
              handler = 645;
              r7 = r1[5];
              r7 = r7[5];
              r7 = Reflect.apply(r7, r8, []);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 444:
              handler = 645;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 463:
              handler = 645;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 482:
              handler = 645;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 501:
              handler = 645;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 510:
              handler = 645;
              r5 = 1;
              if (r3 === r5) { block = 636; continue; }
              if (r3 === r4) { block = 617; continue; }
              r7 = env.p;
              r1[5] = r7;
              r8 = H.scope(null);
              r1[4] = r8;
              r7 = void 0;
              r8[2] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              if (!(r9 === r7)) { block = 570; continue; }
              r9 = {};
            case 570:
              handler = 645;
              r8[2] = r9;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r8[6] = r7;
              r8[7] = r7;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 617:
              handler = 645;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 636:
              handler = 645;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 645:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 656:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 691; continue; }
              if (r3 === r4) { block = 679; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 679:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 691:
              handler = -1;
              throw r0;
            case 693:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31351 · ?anon_0_
  function make31351(env) {
    return H.capture(function fn31351(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 768; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 731; continue; }
              handler = 720;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r8 = 0;
              if (r8 === r7) { block = 589; continue; }
              r5 = 1;
              if (r5 === r7) { block = 105; continue; }
              if (r3 === r5) { block = 96; continue; }
              if (!(r3 === r4)) { block = 460; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 96:
              handler = 720;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 105:
              handler = 720;
              if (r3 === r5) { block = 580; continue; }
              if (r3 === r4) { block = 561; continue; }
              r7 = r1[4];
              r9 = globalThis;
              r11 = H.globalValue("Math");
              r10 = r11.max;
              r7 = r7[2];
              r9 = r7.sliceMs;
              r1[3] = r9;
              r7 = null;
              if (!(r9 == r7)) { block = 174; continue; }
              r7 = r1[5];
              r9 = r7[8];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, []);
              r1[3] = r7;
            case 174:
              handler = 720;
              r7 = r1[4];
              r9 = r1[3];
              r9 = Reflect.apply(r10, r11, [r5, r9]);
              r7[3] = r9;
              r9 = r7[2];
              r9 = r9.isStale;
              r7[4] = r9;
              r7[5] = r8;
              r8 = r7[5];
              r7 = r7[0];
              r7 = r7.length;
              if (!(r8 < r7)) { block = 484; continue; }
            case 230:
              handler = 720;
              r7 = r1[4];
              r9 = r7[4];
              r7 = null;
              r10 = r9 == r7;
              r8 = void 0;
              r7 = void 0;
              if (r10) { block = 255; continue; }
              r7 = Reflect.apply(r9, r8, []);
            case 255:
              handler = 720;
              if (r7) { block = 542; continue; }
              r7 = r1[4];
              r10 = globalThis;
              r11 = H.globalValue("Date");
              r9 = r11.now;
              r9 = Reflect.apply(r9, r11, []);
              r7[6] = r9;
              r9 = r7[5];
              r7 = r7[0];
              r7 = r7.length;
              if (!(r9 < r7)) { block = 439; continue; }
              r7 = r1[4];
              r11 = H.globalValue("Date");
              r9 = r11.now;
              r11 = Reflect.apply(r9, r11, []);
              r9 = r7[6];
              r9 = r11 - r9;
              r7 = r7[3];
              if (!(r9 < r7)) { block = 439; continue; }
            case 341:
              handler = 720;
              r9 = r1[4];
              r12 = r9[1];
              r11 = r9[0];
              r7 = r9[5];
              r11 = r11[r7];
              r7 = r9[5];
              r7 = Reflect.apply(r12, r8, [r11, r7]);
              r7 = r9[5];
              r7 = r7 + r5;
              r9[5] = r7;
              r7 = r1[4];
              r9 = r7[5];
              r7 = r7[0];
              r7 = r7.length;
              if (!(r9 < r7)) { block = 439; continue; }
              r7 = r1[4];
              r11 = H.globalValue("Date");
              r9 = r11.now;
              r11 = Reflect.apply(r9, r11, []);
              r9 = r7[6];
              r9 = r11 - r9;
              r7 = r7[3];
              if (r9 < r7) { block = 341; continue; }
            case 439:
              handler = 720;
              r7 = r1[4];
              r9 = r7[5];
              r7 = r7[0];
              r7 = r7.length;
              if (r9 < r7) { block = 503; continue; }
            case 460:
              handler = 720;
              r7 = r1[4];
              r9 = r7[5];
              r7 = r7[0];
              r7 = r7.length;
              if (r9 < r7) { block = 230; continue; }
            case 484:
              handler = 720;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 503:
              handler = 720;
              r7 = r1[5];
              r7 = r7[5];
              r7 = Reflect.apply(r7, r8, []);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 542:
              handler = 720;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 561:
              handler = 720;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 580:
              handler = 720;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 589:
              handler = 720;
              r5 = 1;
              if (r3 === r5) { block = 711; continue; }
              if (r3 === r4) { block = 692; continue; }
              r7 = env.p;
              r1[5] = r7;
              r8 = H.scope(null);
              r1[4] = r8;
              r7 = void 0;
              r8[2] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              if (!(r9 === r7)) { block = 649; continue; }
              r9 = {};
            case 649:
              handler = 720;
              r8[2] = r9;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r8[6] = r7;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 692:
              handler = 720;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 711:
              handler = 720;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 720:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 731:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 766; continue; }
              if (r3 === r4) { block = 754; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 754:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 766:
              handler = -1;
              throw r0;
            case 768:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F31352
  function make31352(env) {
    return H.capture(function fn31352(arg1, arg2) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = arg2;
      r3 = r2.priority;
      r0 = r1.priority;
      r0 = r3 - r0;
      if (!(r0)) {
        r2 = r2.order;
        r1 = r1.order;
        r0 = r2 - r1;
      }
      return r0;
    }, env);
  }

  // F31353 · finished
  function make31353(env) {
    return H.capture(function finished() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = false;
      r3[13] = r1;
      r2 = r3[12];
      r1 = null;
      if (!(!(r2 === r1))) {
        r2 = r3[15];
        if (!(r2)) {
          r2 = r3[11];
          r2 = r2.length;
          r0 = 0;
          if (!(r2 === r0)) {
            r2 = globalThis;
            r4 = H.globalValue("setTimeout");
            r1 = void 0;
            r2 = make21881(r3);
            r2 = Reflect.apply(r4, r1, [r2, r0]);
            r3[12] = r2;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make1200(void 0);
};
