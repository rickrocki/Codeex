// Metro 688 · EventTargetLite
module.exports = function(H) {
  // F689
  function make689(env) {
    return H.capture(function module688(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = exports;
      r1 = globalThis;
      r5 = H.globalValue("Object");
      r4 = r5.defineProperty;
      r3 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r4, r5, [r2, r3, r1]);
      r0 = void 0;
      r2.EventTargetLite = r0;
      r1 = make6402(r0); r3 = r1.prototype;
      r5 = r3;
      r4 = "addEventListener";
      r3 = make6403(r0);
      H.own(r5, r4, r3, false);
      r4 = "removeEventListener";
      r3 = make6404(r0);
      H.own(r5, r4, r3, false);
      r4 = "removeRegistration";
      r3 = make6405(r0);
      H.own(r5, r4, r3, false);
      r4 = "__getHandler";
      r3 = make6406(r0);
      H.own(r5, r4, r3, false);
      r4 = "__setHandler";
      r3 = make6407(r0);
      H.own(r5, r4, r3, false);
      r4 = "__plainHandler";
      r3 = make6408(r0);
      H.own(r5, r4, r3, false);
      r4 = "__dispatch";
      r3 = make6409(r0);
      H.own(r5, r4, r3, false);
      r4 = "invokeListener";
      r3 = make6410(r0);
      H.own(r5, r4, r3, false);
      r2.EventTargetLite = r1;
      return r0;
    }, env);
  }

  // F6402 · EventTargetLite
  function make6402(env) {
    return H.capture(function EventTargetLite() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({eventListeners: null, handlerRegistrations: null, handlers: null}, get_prototype);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value.eventListeners = value3;
      const global_Map2 = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      value.handlerRegistrations = value5;
      const global_Map3 = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map3, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      value.handlers = value7;
      return value;
    }, env);
  }

  // F6403 · addEventListener
  function make6403(env) {
    return H.capture(function addEventListener(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = this;
            r2 = H.scope(env);
            r2[5] = r7;
            r9 = arg1;
            r2[1] = r9;
            r5 = arg2;
            r2[2] = r5;
            if (!(typeof r5 === "function")) { block = 243; continue; }
            r4 = arg3;
            if (!(typeof r4 === "object")) { block = 49; continue; }
            r0 = null;
            if (!(r4 === r0)) { block = 51; continue; }
          case 49:
            r4 = {};
          case 51:
            r6 = r4.signal;
            r0 = null;
            r1 = r6 == r0;
            r0 = void 0;
            r3 = void 0;
            if (r1) { block = 75; continue; }
            r3 = r6.aborted;
          case 75:
            r1 = true;
            if (r3 === r1) { block = 241; continue; }
            r6 = r7.eventListeners;
            r3 = r6.get;
            r6 = Reflect.apply(r3, r6, [r9]);
            if (!(r6 === r0)) { block = 128; continue; }
            r3 = [];
            r8 = r7.eventListeners;
            r7 = r8.set;
            r7 = Reflect.apply(r7, r8, [r9, r3]);
            r6 = r3;
          case 128:
            r7 = r6.some;
            r3 = make20493(r2);
            r3 = Reflect.apply(r7, r6, [r3]);
            if (r3) { block = 239; continue; }
            r3 = {listener: null, once: null, removed: false};
            r3.listener = r5;
            r5 = r4.once;
            r1 = r5 === r1;
            r3.once = r1;
            r2[3] = r3;
            r5 = r6.push;
            r5 = Reflect.apply(r5, r6, [r3]);
            r7 = r4.signal;
            r2[4] = r7;
            if (r7 === r0) { block = 237; continue; }
            r6 = make20494(r2);
            r2[0] = r6;
            r5 = r7.addEventListener;
            r4 = "abort";
            r4 = Reflect.apply(r5, r7, [r4, r6]);
            r2 = make20495(r2);
            r3.detachAbort = r2;
          case 237:
            return r0;
          case 239:
            return r0;
          case 241:
            return r0;
          case 243:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F6404 · removeEventListener
  function make6404(env) {
    return H.capture(function removeEventListener(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = this;
      r2 = H.scope(env);
      r4 = arg1;
      r3 = arg2;
      r2[0] = r3;
      r6 = r5.eventListeners;
      r3 = r6.get;
      r7 = Reflect.apply(r3, r6, [r4]);
      r0 = null;
      r1 = r7 == r0;
      r0 = void 0;
      r3 = void 0;
      if (!(r1)) {
        r6 = r7.find;
        r2 = make20496(r2);
        r3 = Reflect.apply(r6, r7, [r2]);
      }
      if (!(r3 === r0)) {
        r2 = r5.removeRegistration;
        r2 = Reflect.apply(r2, r5, [r4, r3]);
      }
      return r0;
    }, env);
  }

  // F6405 · removeRegistration
  function make6405(env) {
    return H.capture(function removeRegistration(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = this;
      r5 = r3.eventListeners;
      r4 = r5.get;
      r3 = arg1;
      r6 = Reflect.apply(r4, r5, [r3]);
      r2 = void 0;
      if (!(r6 === r2)) {
        r4 = arg2;
        r3 = r6.indexOf;
        r5 = Reflect.apply(r3, r6, [r4]);
        r0 = -1;
        if (!(r5 === r0)) {
          r1 = true;
          r4.removed = r1;
          r3 = r6.splice;
          r0 = 1;
          r3 = Reflect.apply(r3, r6, [r5, r0]);
          r3 = r4.detachAbort;
          r1 = null;
          if (!(r3 == r1)) {
            r3 = Reflect.apply(r3, r4, []);
          }
        }
        return r2;
      }
      return r2;
    }, env);
  }

  // F6406 · __getHandler
  function make6406(env) {
    return H.capture(function __getHandler(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = this;
      r3 = r1.handlers;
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

  // F6407 · __setHandler
  function make6407(env) {
    return H.capture(function __setHandler(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = this;
      r2 = H.scope(env);
      r2[1] = r1;
      r3 = arg1;
      r2[0] = r3;
      r4 = arg2;
      r0 = null;
      r7 = null;
      if (!(!(typeof r4 === "function"))) {
        r7 = r4;
      }
      r5 = r1.handlerRegistrations;
      r4 = r5.get;
      r4 = Reflect.apply(r4, r5, [r3]);
      if (!(r7 === r0)) {
        r6 = r1.handlers;
        r5 = r6.set;
        r5 = Reflect.apply(r5, r6, [r3, r7]);
        r0 = void 0;
        if (!(!(r4 === r0))) {
          r6 = {listener: null, once: false, removed: false};
          r2 = make20497(r2);
          r6.listener = r2;
          r5 = r1.handlerRegistrations;
          r2 = r5.set;
          r2 = Reflect.apply(r2, r5, [r3, r6]);
          r5 = r1.eventListeners;
          r2 = r5.get;
          r5 = Reflect.apply(r2, r5, [r3]);
          if (!(!(r5 === r0))) {
            r2 = [];
            r8 = r1.eventListeners;
            r7 = r8.set;
            r7 = Reflect.apply(r7, r8, [r3, r2]);
            r5 = r2;
          }
          r2 = r5.push;
          r2 = Reflect.apply(r2, r5, [r6]);
          return r0;
        }
        return r0;
      }
      r5 = r1.handlers;
      r2 = r5.delete;
      r2 = Reflect.apply(r2, r5, [r3]);
      r0 = void 0;
      if (!(r4 === r0)) {
        r2 = r1.removeRegistration;
        r2 = Reflect.apply(r2, r1, [r3, r4]);
        r2 = r1.handlerRegistrations;
        r1 = r2.delete;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F6408 · __plainHandler
  function make6408(env) {
    return H.capture(function __plainHandler(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r4 = arg1;
      r3 = r2.handlerRegistrations;
      r1 = r3.has;
      r1 = Reflect.apply(r1, r3, [r4]);
      if (!(r1)) {
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r3 = r1.concat;
        r1 = "on";
        r1 = Reflect.apply(r3, r1, [r4]);
        r2 = r2[r1];
        r1 = void 0;
        if (!(!(typeof r2 === "function"))) {
          r1 = r2;
        }
        return r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F6409 · __dispatch
  function make6409(env) {
    return H.capture(function __dispatch(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = this;
              r4 = arg1;
              r0 = void 0;
              r5 = void 0;
              r3 = {type: null, target: null, currentTarget: null, loaded: 0, total: 0, lengthComputable: false};
              r3.type = r4;
              r3.target = r6;
              r3.currentTarget = r6;
              r9 = arg2;
              r10 = r3;
              r1 = H.spread(r10, r9);
              r1 = r6.__plainHandler;
              r2 = Reflect.apply(r1, r6, [r4]);
              if (r2 === r0) { block = 69; continue; }
              r1 = r6.invokeListener;
              r1 = Reflect.apply(r1, r6, [r2, r3]);
            case 69:
              handler = -1;
              r2 = r6.eventListeners;
              r1 = r2.get;
              r7 = Reflect.apply(r1, r2, [r4]);
              if (r7 === r0) { block = 200; continue; }
              r1 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.from;
              r7 = Reflect.apply(r1, r2, [r7]);
              r1 = r7;
              r2 = H.begin(r1);
            case 113:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r0) { block = 198; continue; }
              handler = 191;
              r5 = r7;
              r7 = r7.removed;
              if (r7) { block = 189; continue; }
              r7 = r5;
              r7 = r7.once;
              if (!r7) { block = 166; continue; }
              r8 = r6.removeRegistration;
              r7 = r5;
              r7 = Reflect.apply(r8, r6, [r4, r7]);
            case 166:
              handler = 191;
              r8 = r6.invokeListener;
              r7 = r5;
              r7 = r7.listener;
              r7 = Reflect.apply(r8, r6, [r7, r3]);
              block = 113; continue;
            case 189:
              handler = 191;
              block = 113; continue;
            case 191:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 198:
              handler = -1;
              return r0;
            case 200:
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

  // F6410 · invokeListener
  function make6410(env) {
    return H.capture(function invokeListener(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 33;
              r2 = this;
              r1 = arg1;
              r0 = arg2;
              r3 = r1.call;
              if (r3 === Function.prototype.call) { block = 26; continue; }
              r3 = Reflect.apply(r3, r1, [r2, r0]);
              block = 31; continue;
            case 26:
              handler = 33;
              r0 = Reflect.apply(r1, r2, [r0]);
            case 31:
              handler = 33;
              block = 35; continue;
            case 33:
              handler = -1;
              r0 = caught;
            case 35:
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

  // F20493
  function make20493(env) {
    return H.capture(function fn20493(arg1) {
      "use strict";
      const get_listener = arg1.listener;
      const value = env[2];
      return get_listener === value;
    }, env);
  }

  // F20494 · onAbort
  function make20494(env) {
    return H.capture(function onAbort() {
      "use strict";
      const value = env[5];
      const get_removeRegistration = value.removeRegistration;
      const value2 = env[1];
      const value3 = env[3];
      return Reflect.apply(get_removeRegistration, value, [value2, value3]);
    }, env);
  }

  // F20495
  function make20495(env) {
    return H.capture(function fn20495() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = r2[4];
      r4 = r5.removeEventListener;
      r0 = null;
      r0 = r4 == r0;
      r1 = void 0;
      if (!(r0)) {
        r3 = r2[0];
        r2 = "abort";
        r1 = Reflect.apply(r4, r5, [r2, r3]);
      }
      return r1;
    }, env);
  }

  // F20496
  function make20496(env) {
    return H.capture(function fn20496(arg1) {
      "use strict";
      const get_listener = arg1.listener;
      const value = env[0];
      return get_listener === value;
    }, env);
  }

  // F20497 · listener
  function make20497(env) {
    return H.capture(function listener(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r5 = r1[1];
      r3 = r5.handlers;
      r2 = r3.get;
      r1 = r1[0];
      r4 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      r0 = r4 == r0;
      r1 = void 0;
      if (!(r0)) {
        r3 = arg1;
        r2 = r4.call;
        if (!(r2 === Function.prototype.call)) {
          r2 = Reflect.apply(r2, r4, [r5, r3]);
        } else {
          r2 = Reflect.apply(r4, r5, [r3]);
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  return make689(void 0);
};
