// Metro 2253 · stopFeedbackLive
module.exports = function(H) {
  // F2254
  function make2254(env) {
    return H.capture(function module2253(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[13] = make15845(scope);
      scope[14] = make15846(scope);
      scope[15] = make15847(scope);
      scope[16] = make15848(scope);
      scope[17] = make15849(scope);
      scope[18] = make15850(scope);
      const fn_stopFeedbackLive = make15852(scope);
      scope[19] = fn_stopFeedbackLive;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.startFeedbackLive = make15851(scope);
      exports.stopFeedbackLive = fn_stopFeedbackLive;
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
      scope[4] = 15000;
      scope[5] = 60000;
      scope[6] = 3000;
      scope[7] = 60000;
      const global_Map = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[8] = value7;
      scope[9] = false;
      scope[10] = null;
      scope[11] = null;
      scope[12] = null;
      return void 0;
    }, env);
  }

  // F15845 · stopOne
  function make15845(env) {
    return H.capture(function stopOne(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = env;
              r2 = r0[8];
              r0 = r2.get;
              r1 = Reflect.apply(r0, r2, [r3]);
              if (r1) { block = 27; continue; }
              r0 = void 0;
              return r0;
            case 27:
              handler = -1;
              r0 = r2.delete;
              r0 = Reflect.apply(r0, r2, [r3]);
              r2 = r1.generation;
              r0 = 1;
              r0 = r2 + r0;
              r1.generation = r0;
              r2 = r1.timer;
              r0 = null;
              if (r2 === r0) { block = 89; continue; }
              r2 = globalThis;
              r4 = H.globalValue("clearTimeout");
              r3 = r1.timer;
              r2 = void 0;
              r2 = Reflect.apply(r4, r2, [r3]);
            case 89:
              handler = 111;
              r1 = r1.handle;
              if (r1 == r0) { block = 109; continue; }
              r0 = r1.close;
              r0 = Reflect.apply(r0, r1, []);
            case 109:
              handler = 111;
              block = 113; continue;
            case 111:
              handler = -1;
              r0 = caught;
            case 113:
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

  // F15846 · scheduleRetry
  function make15846(env) {
    return H.capture(function scheduleRetry(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r9 = env;
      r4 = H.scope(env);
      r5 = arg1;
      r4[0] = r5;
      r5 = arg2;
      r4[1] = r5;
      r1 = r9[9];
      if (r1) {
        r7 = r9[0];
        r6 = r9[1];
        r6 = r6[3];
        r1 = void 0;
        r6 = Reflect.apply(r7, r1, [r6]);
        r6 = r6.isAppActive;
        r6 = Reflect.apply(r6, r1, []);
        if (r6) {
          r6 = r5.timer;
          r2 = null;
          if (!(!(r6 === r2))) {
            r6 = globalThis;
            r8 = H.globalValue("Math");
            r7 = r8.min;
            r2 = r9[7];
            r3 = r9[6];
            r11 = H.globalValue("Math");
            r10 = r11.min;
            r9 = r5.retries;
            r0 = 10;
            r12 = Reflect.apply(r10, r11, [r9, r0]);
            r13 = 2;
            r0 = r13 ** r12;
            r0 = r3 * r0;
            r7 = Reflect.apply(r7, r8, [r2, r0]);
            r8 = r5.retries;
            r0 = 1;
            r8 = r8 + r0;
            r5.retries = r8;
            r6 = H.globalValue("setTimeout");
            r4 = make26222(r4);
            r4 = Reflect.apply(r6, r1, [r4, r7]);
            r5.timer = r4;
            return r1;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F15847 · openOne
  function make15847(env) {
    return H.capture(function openOne(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r7 = H.scope(env);
              r3 = arg1;
              r7[0] = r3;
              r2 = arg2;
              r7[1] = r2;
              r11 = r1[0];
              r9 = r1[1];
              r4 = r9[4];
              r0 = void 0;
              r4 = Reflect.apply(r11, r0, [r4]);
              r4 = r4.feedbackSnapshot;
              r4 = Reflect.apply(r4, r0, []);
              r6 = r4.threads;
              r5 = r6.find;
              r4 = make26223(r7);
              r5 = Reflect.apply(r5, r6, [r4]);
              if (r5) { block = 75; continue; }
              return r0;
            case 75:
              handler = -1;
              r4 = r9[5];
              r4 = Reflect.apply(r11, r0, [r4]);
              r4 = r4.feedbackLiveAfter;
              r6 = Reflect.apply(r4, r0, [r5]);
              r8 = globalThis;
              r10 = H.globalValue("URLSearchParams");
              r4 = {thread_key: null};
              r4.thread_key = r3;
              r5 = void 0;
              r18 = r5;
              r17 = r4;
              r4 = Reflect.construct(r10, [r17]);
              r10 = H.isObject(r4) ? r4 : r5;
              r4 = null;
              if (r6 === r4) { block = 163; continue; }
              r12 = r10.set;
              r5 = H.globalValue("String");
              r6 = Reflect.apply(r5, r0, [r6]);
              r5 = "after";
              r5 = Reflect.apply(r12, r10, [r5, r6]);
            case 163:
              handler = -1;
              r5 = r2.generation;
              r5 = H.inc(r5);
              r2.generation = r5;
              r7[2] = r5;
              handler = 367;
              r5 = r9[6];
              r5 = Reflect.apply(r11, r0, [r5]);
              r6 = r5.openNativeStream;
              r5 = {url: null, headers: null, plaintext: true, liveness: null, onOpen: null, onMessage: null, onError: null, onClose: null};
              r12 = r9[7];
              r12 = Reflect.apply(r11, r0, [r12]);
              r13 = r12.PLATFORM_ORIGIN;
              r9 = r9[5];
              r9 = Reflect.apply(r11, r0, [r9]);
              r16 = r9.FEEDBACK_EVENTS_PATH;
              r9 = r10.toString;
              r14 = Reflect.apply(r9, r10, []);
              r8 = H.globalValue("HermesInternal");
              r10 = r8.concat;
              r15 = "?";
              r18 = "";
              r17 = r13;
              r8 = Reflect.apply(r10, r18, [r17, r16, r15, r14]);
              r5.url = r8;
              r8 = {accept: "text/event-stream"};
              r5.headers = r8;
              r8 = {connectMs: null, silentMs: null};
              r9 = r1[4];
              r8.connectMs = r9;
              r9 = r1[5];
              r8.silentMs = r9;
              r5.liveness = r8;
              r8 = make26224(r7);
              r5.onOpen = r8;
              r8 = make26225(r7);
              r5.onMessage = r8;
              r8 = make26226(r7);
              r5.onError = r8;
              r7 = make26227(r7);
              r5.onClose = r7;
              r5 = Reflect.apply(r6, r0, [r5]);
              r2.handle = r5;
              block = 385; continue;
            case 367:
              handler = -1;
              r5 = caught;
              r2.handle = r4;
              r1 = r1[14];
              r1 = Reflect.apply(r1, r0, [r3, r2]);
            case 385:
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

  // F15848 · handleFrame
  function make15848(env) {
    return H.capture(function handleFrame(arg1, arg2) {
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

  // F15849 · _handleFrame
  function make15849(env) {
    return H.capture(function _handleFrame() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26228(r4);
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

  // F15850 · reconcile
  function make15850(env) {
    return H.capture(function reconcile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r0 = void 0;
              r7 = void 0;
              r4 = void 0;
              r1 = r5[9];
              if (!r1) { block = 46; continue; }
              r2 = r5[0];
              r1 = r5[1];
              r3 = r1[3];
              r3 = Reflect.apply(r2, r0, [r3]);
              r3 = r3.isAppActive;
              r3 = Reflect.apply(r3, r0, []);
              if (r3) { block = 48; continue; }
            case 46:
              handler = -1;
              return r0;
            case 48:
              handler = -1;
              r6 = globalThis;
              r6 = H.globalValue("Set");
              r1 = r1[4];
              r1 = Reflect.apply(r2, r0, [r1]);
              r1 = r1.feedbackSnapshot;
              r1 = Reflect.apply(r1, r0, []);
              r8 = r1.threads;
              r2 = r8.map;
              r1 = make26229(r0);
              r12 = Reflect.apply(r2, r8, [r1]);
              r2 = void 0;
              r13 = r2;
              r1 = Reflect.construct(r6, [r12]);
              r6 = H.isObject(r1) ? r1 : r2;
              r2 = r5[8];
              r3 = r2;
              r1 = r2.keys;
              r11 = Reflect.apply(r1, r2, []);
              r8 = [];
              r10 = 0;
              r12 = r8;
              r1 = H.append(r12, r11, r10);
              r1 = r8;
              r2 = H.begin(r1);
            case 146:
              handler = -1;
              r8 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r0) { block = 197; continue; }
              handler = 190;
              r7 = r9;
              r8 = r6.has;
              r8 = Reflect.apply(r8, r6, [r9]);
              if (r8) { block = 188; continue; }
              r9 = r5[13];
              r8 = r7;
              r8 = Reflect.apply(r9, r0, [r8]);
            case 188:
              handler = 190;
              block = 146; continue;
            case 190:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 197:
              handler = -1;
              r1 = r6;
              r2 = H.begin(r1);
            case 203:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 286; continue; }
              handler = 279;
              r4 = r8;
              r7 = r5[8];
              r3 = r7;
              r6 = r7.get;
              r6 = Reflect.apply(r6, r7, [r8]);
              if (r6) { block = 277; continue; }
              r8 = {handle: null, retries: 0, timer: null, generation: 0};
              r9 = r3;
              r6 = r9.set;
              r7 = r4;
              r6 = Reflect.apply(r6, r9, [r7, r8]);
              r6 = r5[15];
              r6 = Reflect.apply(r6, r0, [r7, r8]);
            case 277:
              handler = 279;
              block = 203; continue;
            case 279:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 286:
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

  // F15851 · startFeedbackLive
  function make15851(env) {
    return H.capture(function startFeedbackLive() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r0 = r1[9];
      if (!(r0)) {
        r0 = true;
        r1[9] = r0;
        r4 = r1[0];
        r3 = r1[1];
        r2 = r3[6];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.canNativeStream;
        r2 = Reflect.apply(r2, r0, []);
        if (r2) {
          r2 = r3[6];
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = r2.hasNativeRequestStream;
          r2 = Reflect.apply(r2, r0, []);
          if (r2) {
            r2 = r3[4];
            r2 = Reflect.apply(r4, r0, [r2]);
            r5 = r2.subscribeFeedback;
            r2 = r1[18];
            r5 = Reflect.apply(r5, r0, [r2]);
            r1[10] = r5;
            r3 = r3[3];
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.onAppResume;
            r3 = Reflect.apply(r3, r0, [r2]);
            r1[11] = r3;
            r3 = r1[3];
            r6 = r3.AppState;
            r5 = r6.addEventListener;
            r4 = "change";
            r3 = make26231(r1);
            r3 = Reflect.apply(r5, r6, [r4, r3]);
            r1[12] = r3;
            r0 = Reflect.apply(r2, r0, []);
          }
        }
        r1 = r1[19];
        return r1;
      }
      r0 = void 0;
      r1 = make26230(r0);
      return r1;
    }, env);
  }

  // F15852 · stopFeedbackLive
  function make15852(env) {
    return H.capture(function stopFeedbackLive() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = r3[9];
              if (r0) { block = 14; continue; }
              r0 = void 0;
              return r0;
            case 14:
              handler = -1;
              r0 = false;
              r3[9] = r0;
              r2 = r3[10];
              r0 = null;
              if (r2 == r0) { block = 36; continue; }
              r1 = void 0;
              r1 = Reflect.apply(r2, r1, []);
            case 36:
              handler = -1;
              r2 = r3[11];
              if (r2 == r0) { block = 50; continue; }
              r1 = void 0;
              r1 = Reflect.apply(r2, r1, []);
            case 50:
              handler = -1;
              r2 = r3[12];
              if (r2 == r0) { block = 68; continue; }
              r1 = r2.remove;
              r1 = Reflect.apply(r1, r2, []);
            case 68:
              handler = -1;
              r3[10] = r0;
              r3[11] = r0;
              r3[12] = r0;
              r1 = r3[8];
              r0 = r1.keys;
              r7 = Reflect.apply(r0, r1, []);
              r0 = [];
              r6 = 0;
              r8 = r0;
              r1 = H.append(r8, r7, r6);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 114:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 146; continue; }
              handler = 139;
              r4 = r3[13];
              r4 = Reflect.apply(r4, r0, [r5]);
              block = 114; continue;
            case 139:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 146:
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

  // F26222
  function make26222(env) {
    return H.capture(function fn26222() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r3 = r1[1];
      r0 = null;
      r3.timer = r0;
      r2 = env.p;
      r0 = r2[9];
      if (r0) {
        r5 = r2[0];
        r4 = r2[1];
        r4 = r4[3];
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r4 = r4.isAppActive;
        r4 = Reflect.apply(r4, r0, []);
        if (r4) {
          r2 = r2[15];
          r1 = r1[0];
          r0 = Reflect.apply(r2, r0, [r1, r3]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26223
  function make26223(env) {
    return H.capture(function fn26223(arg1) {
      const get_thread_key = arg1.thread_key;
      const value = env[0];
      return get_thread_key === value;
    }, env);
  }

  // F26224 · onOpen
  function make26224(env) {
    return H.capture(function onOpen() {
      const value = env[1];
      value.retries = 0;
      return void 0;
    }, env);
  }

  // F26225 · onMessage
  function make26225(env) {
    return H.capture(function onMessage(arg1) {
      const get_p = env.p;
      const value = get_p[16];
      const value2 = env[0];
      value(value2, arg1);
      return void 0;
    }, env);
  }

  // F26226 · onError
  function make26226(env) {
    return H.capture(function onError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r7 = r4[2];
      r6 = r4[1];
      r5 = r6.generation;
      if (!(!(r7 === r5))) {
        r5 = arg1;
        r2 = null;
        r6.handle = r2;
        r5 = r5.status;
        r0 = 404;
        if (!(r5 === r0)) {
          r10 = env.p;
          r7 = r4[0];
          r5 = H.scope(r10);
          r5[0] = r7;
          r5[1] = r6;
          r1 = r10[9];
          if (r1) {
            r8 = r10[0];
            r7 = r10[1];
            r7 = r7[3];
            r1 = void 0;
            r7 = Reflect.apply(r8, r1, [r7]);
            r7 = r7.isAppActive;
            r7 = Reflect.apply(r7, r1, []);
            if (r7) {
              r7 = r6.timer;
              if (!(!(r7 === r2))) {
                r7 = globalThis;
                r9 = H.globalValue("Math");
                r8 = r9.min;
                r2 = r10[7];
                r3 = r10[6];
                r12 = H.globalValue("Math");
                r11 = r12.min;
                r10 = r6.retries;
                r0 = 10;
                r13 = Reflect.apply(r11, r12, [r10, r0]);
                r14 = 2;
                r0 = r14 ** r13;
                r0 = r3 * r0;
                r8 = Reflect.apply(r8, r9, [r2, r0]);
                r9 = r6.retries;
                r0 = 1;
                r9 = r9 + r0;
                r6.retries = r9;
                r7 = H.globalValue("setTimeout");
                r5 = make26222(r5);
                r5 = Reflect.apply(r7, r1, [r5, r8]);
                r6.timer = r5;
              }
            }
          }
          r1 = void 0;
          return r1;
        }
        r5 = env.p;
        r5 = r5[13];
        r4 = r4[0];
        r1 = void 0;
        r2 = Reflect.apply(r5, r1, [r4]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26227 · onClose
  function make26227(env) {
    return H.capture(function onClose() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r7 = r4[2];
      r5 = r4[1];
      r6 = r5.generation;
      if (!(!(r7 === r6))) {
        r2 = null;
        r5.handle = r2;
        r9 = env.p;
        r6 = r4[0];
        r4 = H.scope(r9);
        r4[0] = r6;
        r4[1] = r5;
        r1 = r9[9];
        if (r1) {
          r7 = r9[0];
          r6 = r9[1];
          r6 = r6[3];
          r1 = void 0;
          r6 = Reflect.apply(r7, r1, [r6]);
          r6 = r6.isAppActive;
          r6 = Reflect.apply(r6, r1, []);
          if (r6) {
            r6 = r5.timer;
            if (!(!(r6 === r2))) {
              r6 = globalThis;
              r8 = H.globalValue("Math");
              r7 = r8.min;
              r2 = r9[7];
              r3 = r9[6];
              r11 = H.globalValue("Math");
              r10 = r11.min;
              r9 = r5.retries;
              r0 = 10;
              r12 = Reflect.apply(r10, r11, [r9, r0]);
              r13 = 2;
              r0 = r13 ** r12;
              r0 = r3 * r0;
              r7 = Reflect.apply(r7, r8, [r2, r0]);
              r8 = r5.retries;
              r0 = 1;
              r8 = r8 + r0;
              r5.retries = r8;
              r6 = H.globalValue("setTimeout");
              r4 = make26222(r4);
              r4 = Reflect.apply(r6, r1, [r4, r7]);
              r5.timer = r4;
            }
          }
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26228
  function make26228(env) {
    return H.capture(function fn26228(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make33630(scope));
    }, env);
  }

  // F26229
  function make26229(env) {
    return H.capture(function fn26229(arg1) {
      return arg1.thread_key;
    }, env);
  }

  // F26230
  function make26230(env) {
    return H.capture(function fn26230() {
      return void 0;
    }, env);
  }

  // F26231
  function make26231(env) {
    return H.capture(function fn26231(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = "active";
              r1 = arg1;
              if (r1 === r2) { block = 80; continue; }
              r2 = r0[8];
              r1 = r2.keys;
              r7 = Reflect.apply(r1, r2, []);
              r1 = [];
              r6 = 0;
              r8 = r1;
              r2 = H.append(r8, r7, r6);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 48:
              handler = -1;
              r4 = r3;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r1) { block = 90; continue; }
              handler = 73;
              r4 = r0[13];
              r4 = Reflect.apply(r4, r1, [r5]);
              block = 48; continue;
            case 73:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 80:
              handler = -1;
              r1 = r0[18];
              r0 = void 0;
              r0 = Reflect.apply(r1, r0, []);
            case 90:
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

  // F33630 · ?anon_0_
  function make33630(env) {
    return H.capture(function fn33630(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 330; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 293; continue; }
              handler = 282;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 282;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 282;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 282;
              r5 = 1;
              if (r3 === r5) { block = 273; continue; }
              if (r3 === r4) { block = 254; continue; }
              r7 = env.p;
              r9 = r1[0];
              r12 = r1[1];
              r10 = r7[0];
              r7 = r7[1];
              r11 = r7[5];
              r8 = void 0;
              r11 = Reflect.apply(r10, r8, [r11]);
              r11 = r11.feedbackLiveEvent;
              r11 = Reflect.apply(r11, r8, [r12]);
              if (!r11) { block = 235; continue; }
              r12 = r11.kind;
              r11 = "reply";
              if (!(r12 === r11)) { block = 235; continue; }
              r7 = r7[4];
              r7 = Reflect.apply(r10, r8, [r7]);
              r7 = r7.refreshFeedbackThread;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 235:
              handler = 282;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 254:
              handler = 282;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 273:
              handler = 282;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 282:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 293:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 328; continue; }
              if (r3 === r4) { block = 316; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 316:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 328:
              handler = -1;
              throw r0;
            case 330:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  return make2254(void 0);
};
