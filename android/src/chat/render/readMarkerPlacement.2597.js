// Metro 2597 · readMarkerPlacement
module.exports = function(H) {
  // F2598
  function make2598(env) {
    return H.capture(function module2597(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.readMarkerPlacement = make17576(scope);
      return void 0;
    }, env);
  }

  // F17576 · readMarkerPlacement
  function make17576(env) {
    return H.capture(function readMarkerPlacement(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r23 = env;
            r16 = arg2;
            r22 = arg3;
            if (!(typeof r16 === "number")) { block = 527; continue; }
            r15 = globalThis;
            r18 = H.globalValue("Number");
            r17 = r18.isFinite;
            r17 = Reflect.apply(r17, r18, [r16]);
            if (!r17) { block = 527; continue; }
            r1 = 0;
            if (r16 <= r1) { block = 527; continue; }
            r21 = arg1;
            r18 = H.globalValue("Array");
            r17 = r18.isArray;
            r17 = Reflect.apply(r17, r18, [r21]);
            if (!r17) { block = 523; continue; }
            r17 = r21.length;
            if (r17 === r1) { block = 523; continue; }
            r17 = r21.length;
            r8 = r1 < r17;
            r3 = -1;
            r7 = 1;
            r11 = void 0;
            r12 = null;
            r20 = "message";
            r2 = 0;
            r9 = false;
            r18 = 0;
            r19 = 0;
            r6 = r3;
            if (!r8) { block = 334; continue; }
          case 130:
            r25 = r21[r2];
            r5 = r2;
            r10 = r9;
            r24 = r18;
            r4 = r3;
            r17 = 0;
            if (!r25) { block = 251; continue; }
            r26 = r25.kind;
            r17 = 0;
            if (!(r26 === r20)) { block = 251; continue; }
            r25 = r25.item;
            r8 = r25 == r12;
            r26 = void 0;
            if (r8) { block = 182; continue; }
            r26 = r25.time;
          case 182:
            r17 = 0;
            if (!(typeof r26 === "number")) { block = 251; continue; }
            r27 = H.globalValue("Number");
            r25 = r27.isFinite;
            r25 = Reflect.apply(r25, r27, [r26]);
            r17 = 0;
            if (!r25) { block = 251; continue; }
            r8 = r26 <= r1;
            r17 = 0;
            if (r8) { block = 251; continue; }
            r27 = r23[0];
            r25 = r23[1];
            r25 = r25[0];
            r25 = Reflect.apply(r27, r11, [r25]);
            r25 = r25.hostToLocal;
            r17 = Reflect.apply(r25, r11, [r26, r22]);
          case 251:
            r8 = r10;
            r0 = r4;
            if (r17 <= r1) { block = 303; continue; }
            r14 = r17 <= r16;
            r8 = true;
            r24 = r17;
            r0 = r4;
            if (r14) { block = 303; continue; }
            r8 = r10;
            r24 = r17;
            r0 = r4;
            if (!(r4 < r1)) { block = 303; continue; }
            r24 = r17;
            r0 = r5;
            r8 = r10;
            if (r8) { block = 303; continue; }
            return r12;
          case 303:
            r2 = r5 + r7;
            r17 = r21.length;
            r9 = r8;
            r18 = r24;
            r3 = r0;
            r19 = r18;
            r6 = r3;
            if (r2 < r17) { block = 130; continue; }
          case 334:
            if (r6 < r1) { block = 521; continue; }
            r17 = H.globalValue("Date");
            r18 = void 0;
            r33 = r18;
            r32 = r19;
            r17 = Reflect.construct(r17, [r32]);
            r18 = H.isObject(r17) ? r17 : r18;
            r17 = r18.getFullYear;
            r32 = Reflect.apply(r17, r18, []);
            r17 = r18.getMonth;
            r30 = Reflect.apply(r17, r18, []);
            r17 = r18.getDate;
            r28 = Reflect.apply(r17, r18, []);
            r17 = H.globalValue("HermesInternal");
            r17 = r17.concat;
            r22 = "/";
            r21 = "";
            r33 = r21;
            r31 = r22;
            r29 = r22;
            r17 = Reflect.apply(r17, r33, [r32, r31, r30, r29, r28]);
            r18 = H.globalValue("Date");
            r19 = void 0;
            r33 = r19;
            r32 = r16;
            r18 = Reflect.construct(r18, [r32]);
            r23 = H.isObject(r18) ? r18 : r19;
            r18 = r23.getFullYear;
            r32 = Reflect.apply(r18, r23, []);
            r18 = r23.getMonth;
            r30 = Reflect.apply(r18, r23, []);
            r18 = r23.getDate;
            r28 = Reflect.apply(r18, r23, []);
            r15 = H.globalValue("HermesInternal");
            r15 = r15.concat;
            r33 = r21;
            r15 = Reflect.apply(r15, r33, [r32, r31, r30, r29, r28]);
            if (r17 === r15) { block = 519; continue; }
            r15 = {rowIndex: null, at: null};
            r15.rowIndex = r6;
            r15.at = r16;
            return r15;
          case 519:
            return r12;
          case 521:
            return r12;
          case 523:
            r12 = null;
            return r12;
          case 527:
            r12 = null;
            return r12;
        }
      }
    }, env);
  }

  return make2598(void 0);
};
