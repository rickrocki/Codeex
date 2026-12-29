// Metro 2768 · deviceGroupTopOffsetsOf
module.exports = function(H) {
  // F2769
  function make2769(env) {
    return H.capture(function module2768(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make18266(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.deviceGroupTopOffsetsOf = make18265(scope);
      exports.groupTopOffsetsOf = make18264(scope);
      scope[2] = 4;
      return void 0;
    }, env);
  }

  // F18264 · groupTopOffsetsOf
  function make18264(env) {
    return H.capture(function groupTopOffsetsOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r22 = r5.groups;
            r21 = r5.isExpanded;
            r20 = r5.isShowAll;
            r19 = r5.selectMode;
            r3 = void 0;
            if (!(r19 === r3)) { block = 35; continue; }
            r19 = false;
          case 35:
            r18 = r5.collapsedLimit;
            r8 = r5.metrics;
            r17 = r5.isDeviceExpanded;
            r16 = r5.withDeviceRows;
            if (!(r16 === r3)) { block = 65; continue; }
            r16 = false;
          case 65:
            r7 = r5.baseOffset;
            if (!(r7 === r3)) { block = 77; continue; }
            r7 = 0;
          case 77:
            r15 = env;
            r14 = r5.outerGroupMargin;
            if (!(r14 === r3)) { block = 94; continue; }
            r14 = r15[2];
          case 94:
            r24 = r5.leadingDeviceRows;
            if (!(r24 === r3)) { block = 106; continue; }
            r24 = 0;
          case 106:
            r6 = r15[0];
            r5 = r15[1];
            r9 = r5[0];
            r9 = Reflect.apply(r6, r3, [r9]);
            r10 = r9.rowHeightOf;
            r9 = "group";
            r13 = Reflect.apply(r10, r3, [r9, r8]);
            r9 = r5[0];
            r9 = Reflect.apply(r6, r3, [r9]);
            r10 = r9.rowHeightOf;
            r9 = "session";
            r12 = Reflect.apply(r10, r3, [r9, r8]);
            r9 = r5[0];
            r9 = Reflect.apply(r6, r3, [r9]);
            r10 = r9.rowHeightOf;
            r9 = "overflow";
            r11 = Reflect.apply(r10, r3, [r9, r8]);
            r5 = r5[0];
            r5 = Reflect.apply(r6, r3, [r5]);
            r6 = r5.rowHeightOf;
            r5 = "device";
            r10 = Reflect.apply(r6, r3, [r5, r8]);
            r9 = globalThis;
            r8 = H.globalValue("Array");
            r33 = r22.length;
            r6 = void 0;
            r34 = r6;
            r5 = Reflect.construct(r8, [r33]);
            r0 = 0;
            r8 = r7;
            if (!(r24 > r0)) { block = 263; continue; }
            r4 = r15[2];
            r23 = r10 + r4;
            r2 = r24 * r23;
            r8 = r7 + r2;
          case 263:
            r5 = H.isObject(r5) ? r5 : r6;
            r6 = r22.length;
            r4 = r0 < r6;
            r2 = 1;
            r0 = 0;
            r7 = void 0;
            if (!r4) { block = 493; continue; }
          case 289:
            r26 = r22[r0];
            r1 = r0;
            r24 = r7;
            r27 = r8;
            r25 = r24;
            r6 = r27;
            if (!r16) { block = 361; continue; }
            r23 = r26.deviceId;
            r6 = r27;
            r25 = r24;
            if (r23 === r25) { block = 361; continue; }
            r28 = r26.deviceId;
            if (!r17) { block = 354; continue; }
            r23 = Reflect.apply(r17, r3, [r26]);
            if (r23) { block = 354; continue; }
            r5[r1] = r27;
            r24 = r28;
            r23 = r27;
            block = 471; continue;
          case 354:
            r6 = r27 + r10;
            r25 = r28;
          case 361:
            r5[r1] = r6;
            r6 = r6 + r14;
            r28 = r6 + r13;
            if (r19) { block = 387; continue; }
            r27 = Reflect.apply(r21, r3, [r1]);
            r6 = r28;
            if (!r27) { block = 460; continue; }
          case 387:
            r26 = r26.sessions;
            r27 = r26.length;
            r26 = r27;
            if (r19) { block = 435; continue; }
            r30 = Reflect.apply(r20, r3, [r1]);
            r29 = r27;
            if (r30) { block = 432; continue; }
            r31 = H.globalValue("Math");
            r30 = r31.min;
            r29 = Reflect.apply(r30, r31, [r27, r18]);
          case 432:
            r26 = r29;
          case 435:
            r26 = r26 * r12;
            r26 = r28 + r26;
            r6 = r26;
            if (r19) { block = 460; continue; }
            r6 = r26;
            if (!(r27 > r18)) { block = 460; continue; }
            r6 = r26 + r11;
          case 460:
            r4 = r15[2];
            r23 = r6 + r4;
            r24 = r25;
          case 471:
            r0 = r1 + r2;
            r6 = r22.length;
            r7 = r24;
            r8 = r23;
            if (r0 < r6) { block = 289; continue; }
          case 493:
            return r5;
        }
      }
    }, env);
  }

  // F18265 · deviceGroupTopOffsetsOf
  function make18265(env) {
    return H.capture(function deviceGroupTopOffsetsOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r14 = env;
              r0 = arg1;
              r11 = void 0;
              r13 = void 0;
              r12 = void 0;
              r1 = r0.devices;
              r10 = r0.groupsByDevice;
              r9 = r0.isExpanded;
              r8 = r0.isShowAll;
              r7 = r0.selectMode;
              if (!(r7 === r11)) { block = 48; continue; }
              r7 = false;
            case 48:
              handler = -1;
              r6 = r0.collapsedLimit;
              r5 = r0.metrics;
              r2 = r0.baseOffset;
              if (!(r2 === r11)) { block = 72; continue; }
              r2 = 0;
            case 72:
              handler = -1;
              r0 = globalThis;
              r0 = H.globalValue("Map");
              r3 = void 0;
              r28 = r3;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r3;
              r13 = r2;
              r4 = r1;
              r2 = H.begin(r4);
              r3 = null;
              r1 = "device";
            case 110:
              handler = -1;
              r15 = r4;
              step = H.next(r2); if (step) { r15 = step.value; } else { r2 = r15 = void 0; };
              r16 = r2;
              if (r16 === r11) { block = 299; continue; }
              handler = 292;
              r12 = r15;
              r17 = r13;
              r18 = r14[0];
              r16 = r14[1];
              r16 = r16[0];
              r16 = Reflect.apply(r18, r11, [r16]);
              r16 = r16.rowHeightOf;
              r16 = Reflect.apply(r16, r11, [r1, r5]);
              r13 = r17 + r16;
              r15 = r15.expanded;
              if (r15) { block = 177; continue; }
              block = 110; continue;
            case 177:
              handler = 292;
              r16 = r10.get;
              r15 = r12;
              r15 = r15.deviceId;
              r17 = Reflect.apply(r16, r10, [r15]);
              if (!(r17 == r3)) { block = 203; continue; }
              r17 = [];
            case 203:
              handler = 292;
              r15 = r17;
              r16 = H.begin(r15);
            case 209:
              handler = 292;
              r17 = r15;
              step = H.next(r16); if (step) { r21 = step.value; } else { r16 = r21 = void 0; };
              r17 = r16;
              if (r17 === r11) { block = 287; continue; }
              handler = 280;
              r19 = r0.set;
              r17 = r21.key;
              r18 = r13;
              r17 = Reflect.apply(r19, r0, [r17, r18]);
              r20 = r14[3];
              r26 = Reflect.apply(r9, r11, [r21]);
              r25 = Reflect.apply(r8, r11, [r21]);
              r28 = void 0;
              r27 = r21;
              r24 = r7;
              r23 = r6;
              r22 = r5;
              r17 = Reflect.apply(r20, r28, [r27, r26, r25, r24, r23, r22]);
              r13 = r18 + r17;
              block = 209; continue;
            case 280:
              handler = 292;
              r15 = caught;
              H.close(r16, true);
              throw r15;
            case 287:
              handler = 292;
              block = 110; continue;
            case 292:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 299:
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

  // F18266 · groupBlockHeightOf
  function make18266(env) {
    return H.capture(function groupBlockHeightOf(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r7 = arg4;
            r4 = arg6;
            r3 = r2[0];
            r1 = r2[1];
            r5 = r1[0];
            r0 = void 0;
            r5 = Reflect.apply(r3, r0, [r5]);
            r6 = r5.rowHeightOf;
            r5 = "group";
            r8 = Reflect.apply(r6, r0, [r5, r4]);
            r5 = r1[0];
            r5 = Reflect.apply(r3, r0, [r5]);
            r6 = r5.rowHeightOf;
            r5 = "session";
            r9 = Reflect.apply(r6, r0, [r5, r4]);
            r1 = r1[0];
            r1 = Reflect.apply(r3, r0, [r1]);
            r3 = r1.rowHeightOf;
            r1 = "overflow";
            r4 = Reflect.apply(r3, r0, [r1, r4]);
            if (r7) { block = 106; continue; }
            r3 = arg2;
            r1 = r8;
            if (!r3) { block = 185; continue; }
          case 106:
            r3 = arg1;
            r6 = arg5;
            r3 = r3.sessions;
            r5 = r3.length;
            r3 = r5;
            if (r7) { block = 160; continue; }
            r11 = arg3;
            r10 = r5;
            if (r11) { block = 157; continue; }
            r11 = globalThis;
            r12 = H.globalValue("Math");
            r11 = r12.min;
            r10 = Reflect.apply(r11, r12, [r5, r6]);
          case 157:
            r3 = r10;
          case 160:
            r3 = r3 * r9;
            r3 = r8 + r3;
            r1 = r3;
            if (r7) { block = 185; continue; }
            r1 = r3;
            if (!(r5 > r6)) { block = 185; continue; }
            r1 = r3 + r4;
          case 185:
            r0 = r2[2];
            r1 = r1 + r0;
            return r1;
        }
      }
    }, env);
  }

  return make2769(void 0);
};
