// Metro 802 · NativeEventsManager
module.exports = function(H) {
  // F803
  function make803(env) {
    return H.capture(function module802(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r1 = metroRequire;
      r3[0] = r1;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r1 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r5, r6, [r2, r4, r1]);
      r0 = void 0;
      r2.NativeEventsManager = r0;
      r1 = Symbol("#managedComponent");
      r3[2] = r1;
      r1 = Symbol("#componentOptions");
      r3[3] = r1;
      r1 = Symbol("#eventViewTag");
      r3[4] = r1;
      r1 = Symbol("#registeredProps");
      r3[5] = r1;
      r1 = make7033(r3); r4 = r1.prototype;
      r5 = r4;
      r6 = "attachEvents";
      r4 = make7034(r3);
      H.own(r5, r6, r4, false);
      r6 = "detachEvents";
      r4 = make7035(r3);
      H.own(r5, r6, r4, false);
      r6 = "updateEvents";
      r4 = make7036(r3);
      H.own(r5, r6, r4, false);
      r4 = "getEventViewTag";
      r3 = make7037(r3);
      H.own(r5, r4, r3, false);
      r2.NativeEventsManager = r1;
      return r0;
    }, env);
  }

  // F7033 · NativeEventsManager
  function make7033(env) {
    return H.capture(function NativeEventsManager(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = new.target;
      r2 = r2.prototype;
      r2 = H.objectOf(r2);
      r7 = r3[2];
      r1 = r7 in r2;
      if (!(r1)) {
        r1 = void 0;
        H.own(r2, r7, r1, false);
        r5 = r3[3];
        H.own(r2, r5, r1, false);
        r4 = r3[4];
        r0 = -1;
        H.own(r2, r4, r0, false);
        r6 = r3[5];
        H.own(r2, r6, r1, false);
        r3 = arg1;
        H.setPrivate(r2, r7, r3);
        r3 = r3.props;
        H.setPrivate(r2, r6, r3);
        r3 = arg2;
        H.setPrivate(r2, r5, r3);
        r3 = r2.getEventViewTag;
        r3 = Reflect.apply(r3, r2, []);
        H.setPrivate(r2, r4, r3);
        return r2;
      }
      r8 = "Cannot initialize private field twice.";
      r2 = H.invalid(r8);
    }, env);
  }

  // F7034 · attachEvents
  function make7034(env) {
    return H.capture(function attachEvents() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = this;
            r9 = env;
            r4 = r9[5];
            r5 = r9[2];
            r5 = H.readPrivate(r10, r5);
            r5 = r5.props;
            H.setPrivate(r10, r4, r5);
            r5 = r9[4];
            r5 = H.readPrivate(r10, r5);
            r0 = -1;
            if (r5 === r0) { block = 179; continue; }
            r8 = H.readPrivate(r10, r4);
            r6 = r8;
            r2 = void 0;
            r4 = "workletEventHandler";
            r7 = H.keys(r6); r1 = 0; r0 = r7 && r7.length;
            if (r7 === void 0) { block = 177; continue; }
          case 73:
            r5 = r7[r1++];
            if (r5 === void 0) { block = 177; continue; }
            r14 = r5;
            r11 = r8[r14];
            r16 = r9[0];
            r13 = r9[1];
            r12 = r13[2];
            r12 = Reflect.apply(r16, r2, [r12]);
            r12 = r12.has;
            r12 = Reflect.apply(r12, r2, [r4, r11]);
            if (!r12) { block = 145; continue; }
            r15 = r11.workletEventHandler;
            r13 = r13[3];
            r13 = Reflect.apply(r16, r2, [r13]);
            r13 = r13.WorkletEventHandler;
            r12 = r15 instanceof r13;
          case 145:
            if (!r12) { block = 73; continue; }
            r13 = r11.workletEventHandler;
            r12 = r13.registerForEvents;
            r11 = r9[4];
            r11 = H.readPrivate(r10, r11);
            r11 = Reflect.apply(r12, r13, [r11, r14]);
            block = 73; continue;
          case 177:
            return r2;
          case 179:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F7035 · detachEvents
  function make7035(env) {
    return H.capture(function detachEvents() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = this;
            r9 = env;
            r4 = r9[5];
            r8 = H.readPrivate(r10, r4);
            r6 = r8;
            r2 = void 0;
            r4 = "workletEventHandler";
            r7 = H.keys(r6); r0 = 0; r1 = r7 && r7.length;
            if (r7 === void 0) { block = 136; continue; }
          case 32:
            r5 = r7[r0++];
            if (r5 === void 0) { block = 136; continue; }
            r14 = r5;
            r11 = r8[r14];
            r16 = r9[0];
            r13 = r9[1];
            r12 = r13[2];
            r12 = Reflect.apply(r16, r2, [r12]);
            r12 = r12.has;
            r12 = Reflect.apply(r12, r2, [r4, r11]);
            if (!r12) { block = 104; continue; }
            r15 = r11.workletEventHandler;
            r13 = r13[3];
            r13 = Reflect.apply(r16, r2, [r13]);
            r13 = r13.WorkletEventHandler;
            r12 = r15 instanceof r13;
          case 104:
            if (!r12) { block = 32; continue; }
            r13 = r11.workletEventHandler;
            r12 = r13.unregisterFromEvents;
            r11 = r9[4];
            r11 = H.readPrivate(r10, r11);
            r11 = Reflect.apply(r12, r13, [r11, r14]);
            block = 32; continue;
          case 136:
            return r2;
        }
      }
    }, env);
  }

  // F7036 · updateEvents
  function make7036(env) {
    return H.capture(function updateEvents() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = this;
            r12 = env;
            r11 = arguments[0];
            r2 = void 0;
            if (!(r11 === r2)) { block = 24; continue; }
            r4 = r12[5];
            r11 = H.readPrivate(r5, r4);
          case 24:
            r7 = r12[5];
            r4 = r12[2];
            r4 = H.readPrivate(r5, r4);
            r4 = r4.props;
            H.setPrivate(r5, r7, r4);
            r4 = r5.getEventViewTag;
            r3 = true;
            r6 = Reflect.apply(r4, r5, [r3]);
            r4 = r12[4];
            r8 = H.readPrivate(r5, r4);
            if (!(r8 === r6)) { block = 504; continue; }
            r8 = H.readPrivate(r5, r4);
            r0 = -1;
            if (r8 === r0) { block = 502; continue; }
            r9 = r11;
            r13 = "workletEventHandler";
            r10 = H.keys(r9); r1 = 0; r0 = r10 && r10.length;
            if (r10 === void 0) { block = 301; continue; }
          case 112:
            r8 = r10[r1++];
            if (r8 === void 0) { block = 301; continue; }
            r17 = r8;
            r15 = r11[r17];
            r20 = r12[0];
            r14 = r12[1];
            r16 = r14[2];
            r16 = Reflect.apply(r20, r2, [r16]);
            r16 = r16.has;
            r16 = Reflect.apply(r16, r2, [r13, r15]);
            if (!r16) { block = 187; continue; }
            r19 = r15.workletEventHandler;
            r18 = r14[3];
            r18 = Reflect.apply(r20, r2, [r18]);
            r18 = r18.WorkletEventHandler;
            r16 = r19 instanceof r18;
          case 187:
            if (!r16) { block = 112; continue; }
            r16 = r15.workletEventHandler;
            r15 = r12[5];
            r15 = H.readPrivate(r5, r15);
            r15 = r15[r17];
            r18 = r14[2];
            r18 = Reflect.apply(r20, r2, [r18]);
            r18 = r18.has;
            r18 = Reflect.apply(r18, r2, [r13, r15]);
            if (!r18) { block = 257; continue; }
            r19 = r15.workletEventHandler;
            r14 = r14[3];
            r14 = Reflect.apply(r20, r2, [r14]);
            r14 = r14.WorkletEventHandler;
            r18 = r19 instanceof r14;
          case 257:
            r14 = void 0;
            if (!r18) { block = 268; continue; }
            r14 = r15.workletEventHandler;
          case 268:
            if (r14 === r16) { block = 112; continue; }
            r15 = r16.unregisterFromEvents;
            r14 = r12[4];
            r14 = H.readPrivate(r5, r14);
            r14 = Reflect.apply(r15, r16, [r14, r17]);
            block = 112; continue;
          case 301:
            r10 = H.readPrivate(r5, r7);
            r8 = r10;
            r9 = H.keys(r8); r1 = 0; r0 = r9 && r9.length;
            if (r9 === void 0) { block = 500; continue; }
          case 320:
            r7 = r9[r1++];
            if (r7 === void 0) { block = 500; continue; }
            r17 = r7;
            r15 = r10[r17];
            r20 = r12[0];
            r14 = r12[1];
            r16 = r14[2];
            r16 = Reflect.apply(r20, r2, [r16]);
            r16 = r16.has;
            r16 = Reflect.apply(r16, r2, [r13, r15]);
            if (!r16) { block = 395; continue; }
            r19 = r15.workletEventHandler;
            r18 = r14[3];
            r18 = Reflect.apply(r20, r2, [r18]);
            r18 = r18.WorkletEventHandler;
            r16 = r19 instanceof r18;
          case 395:
            if (!r16) { block = 320; continue; }
            r16 = r15.workletEventHandler;
            r15 = r11[r17];
            r18 = r14[2];
            r18 = Reflect.apply(r20, r2, [r18]);
            r18 = r18.has;
            r18 = Reflect.apply(r18, r2, [r13, r15]);
            if (!r18) { block = 456; continue; }
            r19 = r15.workletEventHandler;
            r14 = r14[3];
            r14 = Reflect.apply(r20, r2, [r14]);
            r14 = r14.WorkletEventHandler;
            r18 = r19 instanceof r14;
          case 456:
            r14 = void 0;
            if (!r18) { block = 467; continue; }
            r14 = r15.workletEventHandler;
          case 467:
            if (r14 === r16) { block = 320; continue; }
            r15 = r16.registerForEvents;
            r14 = r12[4];
            r14 = H.readPrivate(r5, r14);
            r14 = Reflect.apply(r15, r16, [r14, r17]);
            block = 320; continue;
          case 500:
            return r2;
          case 502:
            return r2;
          case 504:
            r9 = r11;
            r7 = "workletEventHandler";
            r10 = H.keys(r9); r1 = 0; r0 = r10 && r10.length;
            if (r10 === void 0) { block = 623; continue; }
          case 519:
            r8 = r10[r1++];
            if (r8 === void 0) { block = 623; continue; }
            r16 = r8;
            r13 = r11[r16];
            r18 = r12[0];
            r15 = r12[1];
            r14 = r15[2];
            r14 = Reflect.apply(r18, r2, [r14]);
            r14 = r14.has;
            r14 = Reflect.apply(r14, r2, [r7, r13]);
            if (!r14) { block = 591; continue; }
            r17 = r13.workletEventHandler;
            r15 = r15[3];
            r15 = Reflect.apply(r18, r2, [r15]);
            r15 = r15.WorkletEventHandler;
            r14 = r17 instanceof r15;
          case 591:
            if (!r14) { block = 519; continue; }
            r15 = r13.workletEventHandler;
            r14 = r15.unregisterFromEvents;
            r13 = r12[4];
            r13 = H.readPrivate(r5, r13);
            r13 = Reflect.apply(r14, r15, [r13, r16]);
            block = 519; continue;
          case 623:
            H.setPrivate(r5, r4, r6);
            r4 = r5.attachEvents;
            r4 = Reflect.apply(r4, r5, []);
            return r2;
        }
      }
    }, env);
  }

  // F7037 · getEventViewTag
  function make7037(env) {
    return H.capture(function getEventViewTag() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r8 = arguments[0];
      r1 = void 0;
      if (!(!(r8 === r1))) {
        r8 = false;
      }
      r7 = this;
      r5 = env;
      r4 = r5[2];
      r6 = H.readPrivate(r7, r4);
      r6 = r6._componentRef;
      r2 = null;
      r3 = r6 == r2;
      r9 = void 0;
      if (!(r3)) {
        r9 = r6.getScrollableNode;
      }
      if (!(r9)) {
        r9 = r5[3];
        r10 = H.readPrivate(r7, r9);
        r3 = r10 == r2;
        r9 = void 0;
        if (!(r3)) {
          r9 = r10.setNativeProps;
        }
        if (!(r9)) {
          if (!(r8)) {
            r9 = H.readPrivate(r7, r4);
            r8 = r9.getComponentViewTag;
            r8 = Reflect.apply(r8, r9, []);
            return r8;
          }
          r3 = r6 == r2;
          r8 = void 0;
          if (!(r3)) {
            r8 = r6.__nativeTag;
          }
          if (!(r8)) {
            if (!(r6)) {
              r0 = -1;
              return r0;
            }
            r10 = r5[0];
            r9 = r5[1];
            r8 = r9[1];
            r8 = Reflect.apply(r10, r1, [r8]);
            r11 = r8.findHostInstance;
            r8 = H.readPrivate(r7, r4);
            r11 = Reflect.apply(r11, r1, [r8]);
            r3 = r11 == r2;
            r8 = void 0;
            if (!(r3)) {
              r8 = r11.__nativeTag;
            }
            if (!(!(r8 == r2))) {
              r9 = r9[0];
              r9 = Reflect.apply(r10, r1, [r9]);
              r9 = r9.findNodeHandle;
              r8 = Reflect.apply(r9, r1, [r6]);
            }
            if (!(!(r8 == r2))) {
              r8 = -1;
            }
            return r8;
          }
          r8 = r6.__nativeTag;
          if (!(!(r8 == r2))) {
            r8 = -1;
          }
          return r8;
        }
        r7 = H.readPrivate(r7, r4);
        r4 = r7.getComponentViewTag;
        r4 = Reflect.apply(r4, r7, []);
        return r4;
      }
      r4 = r6.getScrollableNode;
      r4 = Reflect.apply(r4, r6, []);
      if (!(typeof r4 === "number")) {
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[0];
        r5 = Reflect.apply(r6, r1, [r5]);
        r5 = r5.findNodeHandle;
        r5 = Reflect.apply(r5, r1, [r4]);
        if (!(!(r5 == r2))) {
          r5 = -1;
        }
        return r5;
      }
      return r4;
    }, env);
  }

  return make803(void 0);
};
