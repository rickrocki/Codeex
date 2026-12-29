// Metro 812 · CSSCallbacksRegistry
module.exports = function(H) {
  // F813
  function make813(env) {
    return H.capture(function module812(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = H.scope(env);
      r2 = exports;
      r0 = void 0;
      r1 = make7093(r0);
      r4[0] = r1;
      r3 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r6, r7, [r2, r5, r1]);
      r2.default = r0;
      r1 = make7094(r0); r5 = r1.prototype;
      r6 = r5;
      r7 = "register";
      r5 = make7095(r0);
      H.own(r6, r7, r5, false);
      r7 = "unregister";
      r5 = make7096(r0);
      H.own(r6, r7, r5, false);
      r7 = "retire";
      r5 = make7097(r0);
      H.own(r6, r7, r5, false);
      r5 = "dispatch";
      r4 = make7098(r4);
      H.own(r6, r5, r4, false);
      r5 = "clear";
      r4 = make7099(r0);
      H.own(r6, r5, r4, false);
      r1 = r1.prototype;
      r1 = Object.setPrototypeOf({subscribersByTag: null, retiringByTag: null}, r1);
      r4 = H.globalValue("Map");
      r5 = void 0;
      r11 = r5;
      r4 = Reflect.construct(r4, []);
      r4 = H.isObject(r4) ? r4 : r5;
      r1.subscribersByTag = r4;
      r3 = H.globalValue("Map");
      r4 = void 0;
      r11 = r4;
      r3 = Reflect.construct(r3, []);
      r3 = H.isObject(r3) ? r3 : r4;
      r1.retiringByTag = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7093 · subscribersFor
  function make7093(env) {
    return H.capture(function subscribersFor(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r4 = arg2;
      r2 = arg3;
      r1 = r4.get;
      r5 = Reflect.apply(r1, r4, [r3]);
      r1 = r2.get;
      r3 = Reflect.apply(r1, r2, [r3]);
      if (!(r3)) {
        return r5;
      }
      r1 = r3;
      if (r5) {
        r2 = globalThis;
        r4 = H.globalValue("Set");
        r2 = [];
        r6 = 0;
        r8 = r2;
        r7 = r5;
        r6 = H.append(r8, r7, r6);
        r8 = r2;
        r7 = r3;
        r0 = H.append(r8, r7, r6);
        r3 = void 0;
        r9 = r3;
        r8 = r2;
        r2 = Reflect.construct(r4, [r8]);
        r1 = H.isObject(r2) ? r2 : r3;
      }
      return r1;
    }, env);
  }

  // F7094 · CSSCallbacksRegistry
  function make7094(env) {
    return H.capture(function CSSCallbacksRegistry() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({subscribersByTag: null, retiringByTag: null}, get_prototype);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value.subscribersByTag = value3;
      const global_Map2 = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      value.retiringByTag = value5;
      return value;
    }, env);
  }

  // F7095 · register
  function make7095(env) {
    return H.capture(function register(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = this;
      r6 = arg1;
      r3 = arg2;
      r4 = r1.retiringByTag;
      r2 = r4.get;
      r4 = Reflect.apply(r2, r4, [r6]);
      r0 = null;
      if (!(r4 == r0)) {
        r2 = r4.delete;
        r2 = Reflect.apply(r2, r4, [r3]);
      }
      r5 = r1.subscribersByTag;
      r1 = r5.get;
      r2 = Reflect.apply(r1, r5, [r6]);
      if (!(r2)) {
        r4 = r5.set;
        r1 = globalThis;
        r8 = H.globalValue("Set");
        r1 = [];
        r1[0] = r3;
        r7 = void 0;
        r11 = r7;
        r10 = r1;
        r1 = Reflect.construct(r8, [r10]);
        r1 = H.isObject(r1) ? r1 : r7;
        r1 = Reflect.apply(r4, r5, [r6, r1]);
      } else {
        r1 = r2.add;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7096 · unregister
  function make7096(env) {
    return H.capture(function unregister(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = this;
      r4 = arg1;
      r5 = r2.subscribersByTag;
      r3 = r5.get;
      r3 = Reflect.apply(r3, r5, [r4]);
      if (!(r3)) {
        r1 = void 0;
        return r1;
      }
      r6 = arg2;
      r5 = r3.delete;
      r5 = Reflect.apply(r5, r3, [r6]);
      r3 = r3.size;
      r0 = 0;
      if (!(!(r3 === r0))) {
        r3 = r2.subscribersByTag;
        r2 = r3.delete;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F7097 · retire
  function make7097(env) {
    return H.capture(function retire(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = this;
      r6 = arg1;
      r3 = arg2;
      r2 = r1.unregister;
      r2 = Reflect.apply(r2, r1, [r6, r3]);
      r5 = r1.retiringByTag;
      r1 = r5.get;
      r2 = Reflect.apply(r1, r5, [r6]);
      if (!(r2)) {
        r4 = r5.set;
        r1 = globalThis;
        r8 = H.globalValue("Set");
        r1 = [];
        r1[0] = r3;
        r7 = void 0;
        r11 = r7;
        r10 = r1;
        r1 = Reflect.construct(r8, [r10]);
        r1 = H.isObject(r1) ? r1 : r7;
        r1 = Reflect.apply(r4, r5, [r6, r1]);
      } else {
        r1 = r2.add;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7098 · dispatch
  function make7098(env) {
    return H.capture(function dispatch(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = this;
              r9 = env;
              r0 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = r10.retiringByTag;
              r4 = globalThis;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r19 = r2;
              r1 = Reflect.construct(r1, []);
              r1 = H.isObject(r1) ? r1 : r2;
              r10.retiringByTag = r1;
              r3 = arg1;
              r2 = H.begin(r3);
              r1 = 0;
            case 57:
              handler = -1;
              r11 = r3;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r12 = r2;
              if (r12 === r0) { block = 198; continue; }
              handler = 191;
              r8 = r11;
              r13 = r9[0];
              r12 = r11.tag;
              r11 = r10.subscribersByTag;
              r11 = Reflect.apply(r13, r1, [r12, r11, r5]);
              r7 = r11;
              if (r11) { block = 107; continue; }
              block = 57; continue;
            case 107:
              handler = 191;
              r13 = r7;
              r11 = r13;
              r12 = H.begin(r11);
            case 116:
              handler = 191;
              r13 = r11;
              step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
              r14 = r12;
              if (r14 === r0) { block = 186; continue; }
              handler = 179;
              r6 = r13;
              handler = 152;
              r15 = r6;
              r14 = r15.handleCSSEvent;
              r13 = r8;
              r13 = Reflect.apply(r14, r15, [r13]);
              block = 177; continue;
            case 152:
              handler = 179;
              r15 = caught;
              r13 = H.globalValue("globalThis");
              r14 = r13.ErrorUtils;
              r13 = r14.reportFatalError;
              r13 = Reflect.apply(r13, r14, [r15]);
            case 177:
              handler = 179;
              block = 116; continue;
            case 179:
              handler = 191;
              r11 = caught;
              H.close(r12, true);
              throw r11;
            case 186:
              handler = 191;
              block = 57; continue;
            case 191:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 198:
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

  // F7099 · clear
  function make7099(env) {
    return H.capture(function clear() {
      "use strict";
      const get_subscribersByTag = this.subscribersByTag;
      const get_clear = get_subscribersByTag.clear;
      Reflect.apply(get_clear, get_subscribersByTag, []);
      const get_retiringByTag = this.retiringByTag;
      const get_clear2 = get_retiringByTag.clear;
      Reflect.apply(get_clear2, get_retiringByTag, []);
      return void 0;
    }, env);
  }

  return make813(void 0);
};
