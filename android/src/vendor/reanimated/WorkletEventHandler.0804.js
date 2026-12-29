// Metro 804 · WorkletEventHandler
module.exports = function(H) {
  // F805
  function make805(env) {
    return H.capture(function module804(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r6 = metroRequire;
      r3[0] = r6;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r4 = make7041(r3);
      r3[5] = r4;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r5 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r2, r5, r4]);
      r0 = void 0;
      r2.WorkletEventHandler = r0;
      r4 = r1[0];
      r7 = Reflect.apply(r6, r0, [r4]);
      r5 = r7.default;
      r4 = r1[1];
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = Reflect.apply(r5, r7, [r4]);
      r3[2] = r4;
      r4 = r1[0];
      r5 = Reflect.apply(r6, r0, [r4]);
      r4 = r5.default;
      r1 = r1[2];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r4, r5, [r1]);
      r5 = r1.default;
      r4 = "registrationsByViewTag";
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[3] = r4;
      r4 = r1.default;
      r1 = "register";
      r1 = Reflect.apply(r4, r0, [r1]);
      r3[4] = r1;
      r1 = make7042(r3); r4 = r1.prototype;
      r5 = r4;
      r6 = "updateEventHandler";
      r4 = make7043(r3);
      H.own(r5, r6, r4, false);
      r6 = "registerForEvents";
      r4 = make7044(r3);
      H.own(r5, r6, r4, false);
      r4 = "unregisterFromEvents";
      r3 = make7045(r3);
      H.own(r5, r4, r3, false);
      r2.WorkletEventHandler = r1;
      return r0;
    }, env);
  }

  // F7041 · _register2
  function make7041(env) {
    return H.capture(function _register2(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = this;
            r1 = H.scope(env);
            r1[1] = r2;
            r3 = arg1;
            r1[0] = r3;
            r3 = r2.eventNames;
            r3 = r3.length;
            r0 = 0;
            if (r3 > r0) { block = 50; continue; }
            r4 = arg2;
            if (!r4) { block = 50; continue; }
            r3 = [];
            r3[0] = r4;
            block = 56; continue;
          case 50:
            r3 = r2.eventNames;
          case 56:
            r2 = r3.map;
            r1 = make20824(r1);
            r1 = Reflect.apply(r2, r3, [r1]);
            return r1;
        }
      }
    }, env);
  }

  // F7042 · WorkletEventHandler
  function make7042(env) {
    return H.capture(function WorkletEventHandler(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value2 = env[4];
      const value3 = {value: null};
      const value4 = env[5];
      value3.value = value4;
      Reflect.apply(get_defineProperty, global_Object, [value, value2, value3]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value5 = env[3];
      const value6 = {writable: true, value: void 0};
      Reflect.apply(get_defineProperty2, global_Object2, [value, value5, value6]);
      value.worklet = arg1;
      value.eventNames = arg2;
      const value7 = env[2];
      const get_default = value7.default;
      const value8 = get_default(value, value5);
      const global_Map = H.globalValue("Map");
      const value9 = Reflect.construct(global_Map, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      value8[value5] = value10;
      return value;
    }, env);
  }

  // F7043 · updateEventHandler
  function make7043(env) {
    return H.capture(function updateEventHandler(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = this;
              r7 = env;
              r0 = void 0;
              r6 = void 0;
              r5 = void 0;
              r4 = void 0;
              r3 = void 0;
              r1 = arg1;
              r8.worklet = r1;
              r1 = arg2;
              r8.eventNames = r1;
              r1 = r7[2];
              r1 = r1.default;
              r2 = r7[3];
              r1 = Reflect.apply(r1, r0, [r8, r2]);
              r9 = r1[r2];
              r1 = r9;
              r2 = H.begin(r1);
            case 63:
              handler = -1;
              r9 = r1;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r9 = r2;
              if (r9 === r0) { block = 337; continue; }
              handler = 330;
              r12 = r10;
              r9 = H.begin(r12);
              r10 = r12;
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r10 = r9;
              r10 = r10 === r0;
              r11 = void 0;
              if (r10) { block = 108; continue; }
              r11 = r13;
            case 108:
              handler = 330;
              r6 = r11;
              r11 = void 0;
              if (r10) { block = 141; continue; }
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r12 = r9;
              r12 = r12 === r0;
              r11 = void 0;
              r10 = r12;
              if (r12) { block = 141; continue; }
              r11 = r13;
              r10 = r12;
            case 141:
              handler = 330;
              r5 = r11;
              if (r10) { block = 150; continue; }
              H.close(r9, false);
            case 150:
              handler = 330;
              r11 = r5;
              r9 = r11;
              r10 = H.begin(r9);
            case 159:
              handler = 330;
              r11 = r9;
              step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
              r11 = r10;
              if (r11 === r0) { block = 325; continue; }
              handler = 318;
              r14 = r12;
              r11 = H.begin(r14);
              r12 = r14;
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r12 = r11;
              r12 = r12 === r0;
              r13 = void 0;
              if (r12) { block = 204; continue; }
              r13 = r15;
            case 204:
              handler = 318;
              r4 = r13;
              r13 = void 0;
              if (r12) { block = 237; continue; }
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r14 = r11;
              r14 = r14 === r0;
              r13 = void 0;
              r12 = r14;
              if (r14) { block = 237; continue; }
              r13 = r15;
              r12 = r14;
            case 237:
              handler = 318;
              r3 = r13;
              if (r12) { block = 246; continue; }
              H.close(r11, false);
            case 246:
              handler = 318;
              r13 = r3;
              r12 = r13.forEach;
              r11 = make20825(r7);
              r11 = Reflect.apply(r12, r13, [r11]);
              r14 = r5;
              r13 = r14.set;
              r12 = r4;
              r11 = r7[2];
              r15 = r11.default;
              r11 = r7[4];
              r16 = Reflect.apply(r15, r0, [r8, r11]);
              r15 = r16[r11];
              r11 = r6;
              r11 = Reflect.apply(r15, r16, [r11, r12]);
              r11 = Reflect.apply(r13, r14, [r12, r11]);
              block = 159; continue;
            case 318:
              handler = 330;
              r9 = caught;
              H.close(r10, true);
              throw r9;
            case 325:
              handler = 330;
              block = 63; continue;
            case 330:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 337:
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

  // F7044 · registerForEvents
  function make7044(env) {
    return H.capture(function registerForEvents(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = this;
      r7 = env;
      r5 = arg1;
      r2 = r7[2];
      r4 = r2.default;
      r3 = r7[3];
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r6, r3]);
      r8 = r4[r3];
      r4 = r8.get;
      r4 = Reflect.apply(r4, r8, [r5]);
      r1 = null;
      if (!(!(r4 == r1))) {
        r8 = globalThis;
        r8 = H.globalValue("Map");
        r9 = void 0;
        r13 = r9;
        r8 = Reflect.construct(r8, []);
        r4 = H.isObject(r8) ? r8 : r9;
      }
      r9 = arg2;
      r8 = r4.set;
      r10 = r2.default;
      r7 = r7[4];
      r10 = Reflect.apply(r10, r0, [r6, r7]);
      r7 = r10[r7];
      r7 = Reflect.apply(r7, r10, [r5, r9]);
      r7 = Reflect.apply(r8, r4, [r9, r7]);
      r2 = r2.default;
      r2 = Reflect.apply(r2, r0, [r6, r3]);
      r3 = r2[r3];
      r2 = r3.set;
      r2 = Reflect.apply(r2, r3, [r5, r4]);
      return r0;
    }, env);
  }

  // F7045 · unregisterFromEvents
  function make7045(env) {
    return H.capture(function unregisterFromEvents(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = this;
      r7 = env;
      r5 = arg1;
      r9 = arg2;
      r3 = r7[2];
      r8 = r3.default;
      r4 = r7[3];
      r1 = void 0;
      r8 = Reflect.apply(r8, r1, [r6, r4]);
      r10 = r8[r4];
      r8 = r10.get;
      r8 = Reflect.apply(r8, r10, [r5]);
      r2 = null;
      if (!(r8 == r2)) {
        r10 = r8.get;
        r11 = Reflect.apply(r10, r8, [r9]);
        if (!(r11 == r2)) {
          r10 = r11.forEach;
          r7 = make20826(r7);
          r7 = Reflect.apply(r10, r11, [r7]);
        }
      }
      if (!(r8 == r2)) {
        r7 = r8.delete;
        r7 = Reflect.apply(r7, r8, [r9]);
      }
      r2 = r8 == r2;
      r7 = void 0;
      if (!(r2)) {
        r7 = r8.size;
      }
      r0 = 0;
      if (!(!(r7 === r0))) {
        r3 = r3.default;
        r3 = Reflect.apply(r3, r1, [r6, r4]);
        r4 = r3[r4];
        r3 = r4.delete;
        r3 = Reflect.apply(r3, r4, [r5]);
      }
      return r1;
    }, env);
  }

  // F20824
  function make20824(env) {
    return H.capture(function fn20824(arg1) {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_registerEventHandler = value4.registerEventHandler;
      const value5 = env[1];
      const get_worklet = value5.worklet;
      const value6 = env[0];
      return get_registerEventHandler(get_worklet, arg1, value6);
    }, env);
  }

  // F20825
  function make20825(env) {
    return H.capture(function fn20825(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_unregisterEventHandler = value4.unregisterEventHandler;
      return get_unregisterEventHandler(arg1);
    }, env);
  }

  // F20826
  function make20826(env) {
    return H.capture(function fn20826(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_unregisterEventHandler = value4.unregisterEventHandler;
      get_unregisterEventHandler(arg1);
      return void 0;
    }, env);
  }

  return make805(void 0);
};
