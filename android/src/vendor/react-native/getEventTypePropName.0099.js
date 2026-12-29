// Metro 99 · getEventTypePropName
module.exports = function(H) {
  // F100
  function make100(env) {
    return H.capture(function module99(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getEventTypePropName = make3970(scope);
      exports.topLevelTypeToEventType = make3969(void 0);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[2] = value3;
      return void 0;
    }, env);
  }

  // F3969 · topLevelTypeToEventType
  function make3969(env) {
    return H.capture(function topLevelTypeToEventType(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = r3.charCodeAt;
            r0 = 3;
            r2 = Reflect.apply(r2, r3, [r0]);
            r5 = r3.startsWith;
            r4 = "top";
            r4 = Reflect.apply(r5, r3, [r4]);
            if (!r4) { block = 48; continue; }
            r1 = 65;
            if (!(r2 >= r1)) { block = 48; continue; }
            r1 = 90;
            if (r2 <= r1) { block = 50; continue; }
          case 48:
            return r3;
          case 50:
            r2 = r3.slice;
            r3 = Reflect.apply(r2, r3, [r0]);
            r2 = r3.toLowerCase;
            r2 = Reflect.apply(r2, r3, []);
            return r2;
        }
      }
    }, env);
  }

  // F3970 · getEventTypePropName
  function make3970(env) {
    return H.capture(function getEventTypePropName(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r18 = env;
            r12 = arg1;
            r7 = arg2;
            r11 = r18[2];
            r8 = r11.get;
            r8 = Reflect.apply(r8, r11, [r12]);
            r5 = void 0;
            if (!(r8 === r5)) { block = 449; continue; }
            r10 = r18[0];
            r9 = r18[1];
            r9 = r9[0];
            r9 = Reflect.apply(r10, r5, [r9]);
            r13 = r9.customBubblingEventTypes;
            r6 = null;
            r0 = 3;
            r3 = 90;
            r4 = 65;
            r17 = "top";
            r14 = H.keys(r13); r1 = 0; r2 = r14 && r14.length;
            if (r14 === void 0) { block = 240; continue; }
          case 81:
            r10 = r14[r1++];
            if (r10 === void 0) { block = 240; continue; }
            r15 = r10;
            r9 = r15.charCodeAt;
            r16 = Reflect.apply(r9, r15, [r0]);
            r9 = r15.startsWith;
            r19 = Reflect.apply(r9, r15, [r17]);
            r9 = r15;
            if (!r19) { block = 156; continue; }
            r9 = r15;
            if (!(r16 >= r4)) { block = 156; continue; }
            r9 = r15;
            if (!(r16 <= r3)) { block = 156; continue; }
            r16 = r15.slice;
            r19 = Reflect.apply(r16, r15, [r0]);
            r16 = r19.toLowerCase;
            r9 = Reflect.apply(r16, r19, []);
          case 156:
            if (!(r9 === r12)) { block = 81; continue; }
            r16 = r18[0];
            r9 = r18[1];
            r9 = r9[0];
            r9 = Reflect.apply(r16, r5, [r9]);
            r9 = r9.customBubblingEventTypes;
            r9 = r9[r15];
            r9 = r9.phasedRegistrationNames;
            if (r9 == r6) { block = 81; continue; }
            r13 = r9.bubbled;
            if (!(r13 == r6)) { block = 209; continue; }
            r13 = null;
          case 209:
            r10 = {bubbled: null, captured: null};
            r10.bubbled = r13;
            r9 = r9.captured;
            if (!(r9 == r6)) { block = 231; continue; }
            r9 = null;
          case 231:
            r10.captured = r9;
            block = 413; continue;
          case 240:
            r13 = r18[0];
            r9 = r18[1];
            r9 = r9[0];
            r9 = Reflect.apply(r13, r5, [r9]);
            r15 = r9.customDirectEventTypes;
            r10 = null;
            r16 = H.keys(r15); r1 = 0; r2 = r16 && r16.length;
            if (r16 === void 0) { block = 413; continue; }
          case 276:
            r10 = null;
            r14 = r16[r1++];
            if (r14 === void 0) { block = 413; continue; }
            r13 = r14;
            r9 = r13.charCodeAt;
            r19 = Reflect.apply(r9, r13, [r0]);
            r9 = r13.startsWith;
            r20 = Reflect.apply(r9, r13, [r17]);
            r9 = r13;
            if (!r20) { block = 353; continue; }
            r9 = r13;
            if (!(r19 >= r4)) { block = 353; continue; }
            r9 = r13;
            if (!(r19 <= r3)) { block = 353; continue; }
            r19 = r13.slice;
            r20 = Reflect.apply(r19, r13, [r0]);
            r19 = r20.toLowerCase;
            r9 = Reflect.apply(r19, r20, []);
          case 353:
            if (!(r9 === r12)) { block = 276; continue; }
            r19 = r18[0];
            r9 = r18[1];
            r9 = r9[0];
            r9 = Reflect.apply(r19, r5, [r9]);
            r9 = r9.customDirectEventTypes;
            r13 = r9[r13];
            r9 = r13.registrationName;
            if (r9 == r6) { block = 276; continue; }
            r9 = {bubbled: null, captured: null};
            r13 = r13.registrationName;
            r9.bubbled = r13;
            r10 = r9;
          case 413:
            if (!(r10 == r6)) { block = 419; continue; }
            return r6;
          case 419:
            r9 = r11.set;
            r9 = Reflect.apply(r9, r11, [r12, r10]);
            if (r7) { block = 441; continue; }
            r9 = r10.bubbled;
            block = 447; continue;
          case 441:
            r9 = r10.captured;
          case 447:
            return r9;
          case 449:
            if (r7) { block = 460; continue; }
            r7 = r8.bubbled;
            block = 466; continue;
          case 460:
            r7 = r8.captured;
          case 466:
            return r7;
        }
      }
    }, env);
  }

  return make100(void 0);
};
