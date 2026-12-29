// Metro 228 · dispatchNativeEvent
module.exports = function(H) {
  // F229
  function make229(env) {
    return H.capture(function module228(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make4568(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F4568 · dispatchNativeEvent
  function make4568(env) {
    return H.capture(function dispatchNativeEvent(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = env;
              r6 = arg1;
              r17 = arg2;
              r14 = arg3;
              r2 = void 0;
              r5 = void 0;
              r7 = void 0;
              r16 = void 0;
              r10 = void 0;
              r9 = void 0;
              r12 = void 0;
              r0 = void 0;
              r4 = void 0;
              r3 = r11[0];
              r1 = r11[1];
              r8 = r1[2];
              r8 = Reflect.apply(r3, r2, [r8]);
              r8 = r8.processResponderEvent;
              r8 = Reflect.apply(r8, r2, [r17, r6, r14]);
              handler = 544;
              r8 = null;
              if (r6 == r8) { block = 523; continue; }
              r13 = r1[3];
              r13 = Reflect.apply(r3, r2, [r13]);
              r13 = r13.customBubblingEventTypes;
              r13 = r13[r17];
              r5 = r13;
              r15 = r1[3];
              r15 = Reflect.apply(r3, r2, [r15]);
              r15 = r15.customDirectEventTypes;
              r7 = r15[r17];
              if (!(r13 == r8)) { block = 124; continue; }
              r13 = r7;
              if (r13 == r8) { block = 502; continue; }
            case 124:
              handler = 544;
              r13 = r5;
              r13 = r13 != r8;
              if (!r13) { block = 155; continue; }
              r15 = r5;
              r15 = r15.phasedRegistrationNames;
              r18 = r15.skipBubbling;
              r15 = true;
              r13 = r18 !== r15;
            case 155:
              handler = 544;
              r16 = r13;
              r13 = r5;
              r15 = r13 == r8;
              if (!r15) { block = 175; continue; }
              r13 = r7;
              r15 = r13 != r8;
            case 175:
              handler = 544;
              r13 = r1[4];
              r13 = Reflect.apply(r3, r2, [r13]);
              r13 = r13.topLevelTypeToEventType;
              r10 = Reflect.apply(r13, r2, [r17]);
              r13 = {bubbles: null, cancelable: true, rnIsDirect: null};
              r13.bubbles = r16;
              r13.rnIsDirect = r15;
              r9 = r13;
              r13 = r14.timeStamp;
              if (!(r13 == r8)) { block = 228; continue; }
              r13 = r14.timestamp;
            case 228:
              handler = 544;
              r12 = r13;
              if (!(typeof r13 === "number")) { block = 263; continue; }
              r13 = r1[5];
              r13 = Reflect.apply(r3, r2, [r13]);
              r15 = r13.setEventInitTimeStamp;
              r13 = r9;
              r12 = Reflect.apply(r15, r2, [r13, r12]);
            case 263:
              handler = 544;
              r11 = r11[2];
              r13 = r11.default;
              r12 = r10;
              r11 = r9;
              r9 = r5;
              if (!(r9 == r8)) { block = 288; continue; }
              r9 = r7;
            case 288:
              handler = 544;
              r10 = void 0;
              r23 = r10;
              r22 = r12;
              r21 = r11;
              r20 = r14;
              r19 = r9;
              r9 = Reflect.construct(r13, [r22, r21, r20, r19]);
              r0 = H.isObject(r9) ? r9 : r10;
              r9 = r5;
              if (!(r9 == r8)) { block = 394; continue; }
              r9 = r7;
              if (r9 == r8) { block = 475; continue; }
              r9 = r1[5];
              r9 = Reflect.apply(r3, r2, [r9]);
              r10 = r9.setBubbledPropName;
              r9 = r0;
              r7 = r7.registrationName;
              if (!(r7 == r8)) { block = 362; continue; }
              r7 = null;
            case 362:
              handler = 544;
              r7 = Reflect.apply(r10, r2, [r9, r7]);
              r7 = r1[5];
              r7 = Reflect.apply(r3, r2, [r7]);
              r9 = r7.setCapturedPropName;
              r7 = r0;
              r7 = Reflect.apply(r9, r2, [r7, r8]);
              block = 475; continue;
            case 394:
              handler = 544;
              r5 = r5.phasedRegistrationNames;
              r4 = r5;
              r7 = r1[5];
              r7 = Reflect.apply(r3, r2, [r7]);
              r9 = r7.setBubbledPropName;
              r7 = r0;
              r5 = r5.bubbled;
              if (!(r5 == r8)) { block = 433; continue; }
              r5 = null;
            case 433:
              handler = 544;
              r5 = Reflect.apply(r9, r2, [r7, r5]);
              r5 = r1[5];
              r5 = Reflect.apply(r3, r2, [r5]);
              r7 = r5.setCapturedPropName;
              r5 = r0;
              r4 = r4.captured;
              if (!(r4 == r8)) { block = 469; continue; }
              r4 = null;
            case 469:
              handler = 544;
              r4 = Reflect.apply(r7, r2, [r5, r4]);
            case 475:
              handler = 544;
              r4 = r1[6];
              r4 = Reflect.apply(r3, r2, [r4]);
              r5 = r4.dispatchTrustedEvent;
              r4 = r0;
              r0 = true;
              r0 = Reflect.apply(r5, r2, [r6, r4, r0]);
            case 502:
              handler = -1;
              r0 = r1[2];
              r0 = Reflect.apply(r3, r2, [r0]);
              r0 = r0.rethrowCaughtError;
              r0 = Reflect.apply(r0, r2, []);
              return r2;
            case 523:
              handler = -1;
              r0 = r1[2];
              r0 = Reflect.apply(r3, r2, [r0]);
              r0 = r0.rethrowCaughtError;
              r0 = Reflect.apply(r0, r2, []);
              return r2;
            case 544:
              handler = -1;
              r0 = caught;
              r1 = r1[2];
              r1 = Reflect.apply(r3, r2, [r1]);
              r1 = r1.rethrowCaughtError;
              r1 = Reflect.apply(r1, r2, []);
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

  return make229(void 0);
};
