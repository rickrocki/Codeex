// Metro 73 · structuredClone
module.exports = function(H) {
  // F74
  function make74(env) {
    return H.capture(function module73(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make3728(scope);
      scope[7] = make3729(scope);
      scope[9] = make3731(scope);
      scope[10] = make3732(scope);
      scope[11] = make3733(void 0);
      scope[12] = make3734(void 0);
      scope[13] = make3735(void 0);
      scope[14] = make3736(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make3730(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const global_Number = H.globalValue("Number");
      const value5 = [];
      value5[0] = global_Number;
      const global_String = H.globalValue("String");
      value5[1] = global_String;
      const global_Boolean = H.globalValue("Boolean");
      value5[2] = global_Boolean;
      const global_Date = H.globalValue("Date");
      value5[3] = global_Date;
      scope[3] = value5;
      const global_Object2 = H.globalValue("Object");
      const get_prototype = global_Object2.prototype;
      scope[4] = get_prototype;
      const global_Map = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[5] = value7;
      const global_Symbol = H.globalValue("Symbol");
      const value8 = global_Symbol("nonSerializableObject");
      scope[8] = value8;
      const global_WeakMap = H.globalValue("WeakMap");
      const get_prototype2 = global_WeakMap.prototype;
      get_prototype2[value8] = true;
      const global_WeakSet = H.globalValue("WeakSet");
      const get_prototype3 = global_WeakSet.prototype;
      get_prototype3[value8] = true;
      const global_Promise = H.globalValue("Promise");
      const get_prototype4 = global_Promise.prototype;
      get_prototype4[value8] = true;
      return void 0;
    }, env);
  }

  // F3728 · structuredCloneInternal
  function make3728(env) {
    return H.capture(function structuredCloneInternal(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r3 = void 0;
              r15 = void 0;
              r14 = void 0;
              r4 = void 0;
              r16 = void 0;
              r9 = void 0;
              r20 = void 0;
              r19 = void 0;
              r17 = null;
              if (r0 == r17) { block = 1809; continue; }
              r1 = typeof r0;
              r13 = "boolean";
              if (r13 === r1) { block = 1807; continue; }
              r12 = "number";
              if (r12 === r1) { block = 1807; continue; }
              r11 = "string";
              if (r11 === r1) { block = 1807; continue; }
              r10 = "bigint";
              if (r10 === r1) { block = 1807; continue; }
              r1 = env;
              if (!(typeof r0 === "object")) { block = 1735; continue; }
              r5 = r1[5];
              r6 = r5;
              r2 = r5.get;
              r2 = Reflect.apply(r2, r5, [r0]);
              if (!(r2 === r3)) { block = 1733; continue; }
              r5 = globalThis;
              r8 = H.globalValue("Array");
              r7 = r8.isArray;
              r7 = Reflect.apply(r7, r8, [r0]);
              if (r7) { block = 1608; continue; }
              r8 = H.globalValue("Object");
              r7 = r8.getPrototypeOf;
              r8 = Reflect.apply(r7, r8, [r0]);
              r7 = r1[4];
              if (r8 === r7) { block = 1377; continue; }
              r7 = H.globalValue("ArrayBuffer");
              r7 = r0 instanceof r7;
              if (r7) { block = 1366; continue; }
              r7 = H.globalValue("DataView");
              r7 = r0 instanceof r7;
              if (r7) { block = 1302; continue; }
              r7 = r1[12];
              r7 = Reflect.apply(r7, r3, [r0]);
              if (r7) { block = 1277; continue; }
              r7 = H.globalValue("BigInt");
              r7 = r0 instanceof r7;
              if (r7) { block = 1240; continue; }
              r18 = r1[3];
              r8 = r18;
              r7 = H.begin(r8);
            case 239:
              handler = -1;
              r18 = r8;
              step = H.next(r7); if (step) { r18 = step.value; } else { r7 = r18 = void 0; };
              r21 = r7;
              if (r21 === r3) { block = 316; continue; }
              handler = 309;
              r4 = r18;
              r18 = r0 instanceof r18;
              if (r18) { block = 265; continue; }
              block = 239; continue;
            case 265:
              handler = 309;
              r8 = void 0;
              r28 = r8;
              r27 = r0;
              r4 = Reflect.construct(r4, [r27]);
              r4 = H.isObject(r4) ? r4 : r8;
              r18 = r1[5];
              r6 = r18;
              r8 = r18.set;
              r8 = Reflect.apply(r8, r18, [r0, r4]);
              handler = -1;
              r8 = r7;
              H.close(r8, false);
              return r4;
            case 309:
              handler = -1;
              r4 = caught;
              H.close(r7, true);
              throw r4;
            case 316:
              handler = -1;
              r4 = H.globalValue("Map");
              r4 = r0 instanceof r4;
              if (r4) { block = 1069; continue; }
              r4 = H.globalValue("Set");
              r4 = r0 instanceof r4;
              if (r4) { block = 980; continue; }
              r4 = H.globalValue("RegExp");
              r4 = r0 instanceof r4;
              if (r4) { block = 929; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r4 = r7[2];
              r4 = Reflect.apply(r8, r3, [r4]);
              r4 = r4.getPlatformObjectClone;
              r4 = Reflect.apply(r4, r3, [r0]);
              if (!(r4 == r17)) { block = 904; continue; }
              r17 = H.globalValue("AggregateError");
              r17 = r0 instanceof r17;
              if (r17) { block = 775; continue; }
              r17 = H.globalValue("Error");
              r17 = r0 instanceof r17;
              if (r17) { block = 736; continue; }
              r17 = r1[14];
              r17 = Reflect.apply(r17, r3, [r0]);
              if (r17) { block = 666; continue; }
              r7 = r7[2];
              r7 = Reflect.apply(r8, r3, [r7]);
              r7 = r7.isPlatformObject;
              r7 = Reflect.apply(r7, r3, [r0]);
              if (r7) { block = 666; continue; }
              r7 = {};
              r17 = r1[5];
              r6 = r17;
              r8 = r17.set;
              r8 = Reflect.apply(r8, r17, [r0, r7]);
              r17 = H.globalValue("Object");
              r8 = r17.keys;
              r21 = Reflect.apply(r8, r17, [r0]);
              r17 = H.globalValue("Object");
              r8 = r17.hasOwn;
              r18 = "__proto__";
              r8 = Reflect.apply(r8, r17, [r0, r18]);
              if (r8) { block = 586; continue; }
              r8 = r21.length;
              r22 = 0;
              r8 = r22 < r8;
              r17 = 1;
              if (!r8) { block = 664; continue; }
            case 550:
              handler = -1;
              r23 = r21[r22];
              r24 = r1[6];
              r8 = r0[r23];
              r8 = Reflect.apply(r24, r3, [r8]);
              r7[r23] = r8;
              r22 = r22 + r17;
              r8 = r21.length;
              if (r22 < r8) { block = 550; continue; }
              block = 664; continue;
            case 586:
              handler = -1;
              r8 = r21;
              r17 = H.begin(r8);
            case 592:
              handler = -1;
              r21 = r8;
              step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
              r22 = r17;
              if (r22 === r3) { block = 664; continue; }
              handler = 657;
              r20 = r21;
              r23 = r1[6];
              r22 = r0[r21];
              r19 = Reflect.apply(r23, r3, [r22]);
              if (r21 === r18) { block = 638; continue; }
              r22 = r20;
              r21 = r19;
              r7[r22] = r21;
              block = 655; continue;
            case 638:
              handler = 657;
              r23 = r1[11];
              r22 = r20;
              r21 = r19;
              r21 = Reflect.apply(r23, r3, [r7, r22, r21]);
            case 655:
              handler = 657;
              block = 592; continue;
            case 657:
              handler = -1;
              r8 = caught;
              H.close(r17, true);
              throw r8;
            case 664:
              handler = -1;
              return r7;
            case 666:
              handler = -1;
              r7 = r1[2];
              r18 = r7.default;
              r7 = H.globalValue("String");
              r19 = Reflect.apply(r7, r3, [r0]);
              r7 = H.globalValue("HermesInternal");
              r17 = r7.concat;
              r8 = " could not be cloned.";
              r7 = "Failed to execute 'structuredClone' on 'Window': ";
              r27 = Reflect.apply(r17, r7, [r19, r8]);
              r8 = void 0;
              r26 = "DataCloneError";
              r28 = r8;
              r7 = Reflect.construct(r18, [r27, r26]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 736:
              handler = -1;
              r7 = r1[13];
              r7 = Reflect.apply(r7, r3, [r0]);
              r17 = r1[5];
              r6 = r17;
              r8 = r17.set;
              r8 = Reflect.apply(r8, r17, [r0, r7]);
              r8 = r1[7];
              r8 = Reflect.apply(r8, r3, [r0, r7]);
              return r7;
            case 775:
              handler = -1;
              r18 = H.globalValue("AggregateError");
              r26 = r0.message;
              r8 = void 0;
              r27 = [];
              r28 = r8;
              r7 = Reflect.construct(r18, [r27, r26]);
              r7 = H.isObject(r7) ? r7 : r8;
              r17 = r1[5];
              r6 = r17;
              r8 = r17.set;
              r8 = Reflect.apply(r8, r17, [r0, r7]);
              r17 = r1[6];
              r8 = r0.errors;
              r8 = Reflect.apply(r17, r3, [r8]);
              r18 = H.globalValue("Array");
              r17 = r18.isArray;
              r17 = Reflect.apply(r17, r18, [r8]);
              if (r17) { block = 886; continue; }
              r19 = H.globalValue("TypeError");
              r18 = void 0;
              r27 = "AggregateError errors must be an array";
              r28 = r18;
              r17 = Reflect.construct(r19, [r27]);
              r17 = H.isObject(r17) ? r17 : r18;
              throw r17;
            case 886:
              handler = -1;
              r7.errors = r8;
              r8 = r1[7];
              r8 = Reflect.apply(r8, r3, [r0, r7]);
              return r7;
            case 904:
              handler = -1;
              r4 = Reflect.apply(r4, r3, [r0]);
              r8 = r1[5];
              r6 = r8;
              r7 = r8.set;
              r7 = Reflect.apply(r7, r8, [r0, r4]);
              return r4;
            case 929:
              handler = -1;
              r17 = H.globalValue("RegExp");
              r27 = r0.source;
              r26 = r0.flags;
              r7 = void 0;
              r28 = r7;
              r4 = Reflect.construct(r17, [r27, r26]);
              r4 = H.isObject(r4) ? r4 : r7;
              r8 = r1[5];
              r6 = r8;
              r7 = r8.set;
              r7 = Reflect.apply(r7, r8, [r0, r4]);
              return r4;
            case 980:
              handler = -1;
              r4 = H.globalValue("Set");
              r7 = void 0;
              r28 = r7;
              r4 = Reflect.construct(r4, []);
              r4 = H.isObject(r4) ? r4 : r7;
              r8 = r1[5];
              r6 = r8;
              r7 = r8.set;
              r7 = Reflect.apply(r7, r8, [r0, r4]);
              r7 = r0;
              r8 = H.begin(r7);
            case 1025:
              handler = -1;
              r17 = r7;
              step = H.next(r8); if (step) { r19 = step.value; } else { r8 = r19 = void 0; };
              r17 = r8;
              if (r17 === r3) { block = 1067; continue; }
              handler = 1060;
              r18 = r4.add;
              r17 = r1[6];
              r17 = Reflect.apply(r17, r3, [r19]);
              r17 = Reflect.apply(r18, r4, [r17]);
              block = 1025; continue;
            case 1060:
              handler = -1;
              r7 = caught;
              H.close(r8, true);
              throw r7;
            case 1067:
              handler = -1;
              return r4;
            case 1069:
              handler = -1;
              r4 = H.globalValue("Map");
              r7 = void 0;
              r28 = r7;
              r4 = Reflect.construct(r4, []);
              r4 = H.isObject(r4) ? r4 : r7;
              r8 = r1[5];
              r6 = r8;
              r7 = r8.set;
              r7 = Reflect.apply(r7, r8, [r0, r4]);
              r7 = r0;
              r8 = H.begin(r7);
            case 1114:
              handler = -1;
              r17 = r7;
              step = H.next(r8); if (step) { r18 = step.value; } else { r8 = r18 = void 0; };
              r17 = r8;
              if (r17 === r3) { block = 1238; continue; }
              handler = 1231;
              r20 = r18;
              r17 = H.begin(r20);
              r18 = r20;
              step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
              r18 = r17;
              r18 = r18 === r3;
              r19 = void 0;
              if (r18) { block = 1156; continue; }
              r19 = r21;
            case 1156:
              handler = 1231;
              r16 = r19;
              r19 = void 0;
              if (r18) { block = 1189; continue; }
              step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
              r20 = r17;
              r20 = r20 === r3;
              r19 = void 0;
              r18 = r20;
              if (r20) { block = 1189; continue; }
              r19 = r21;
              r18 = r20;
            case 1189:
              handler = 1231;
              r9 = r19;
              if (r18) { block = 1198; continue; }
              H.close(r17, false);
            case 1198:
              handler = 1231;
              r19 = r4.set;
              r20 = r1[6];
              r17 = r16;
              r18 = Reflect.apply(r20, r3, [r17]);
              r17 = r9;
              r17 = Reflect.apply(r20, r3, [r17]);
              r17 = Reflect.apply(r19, r4, [r18, r17]);
              block = 1114; continue;
            case 1231:
              handler = -1;
              r7 = caught;
              H.close(r8, true);
              throw r7;
            case 1238:
              handler = -1;
              return r4;
            case 1240:
              handler = -1;
              r7 = H.globalValue("Object");
              r4 = r0.valueOf;
              r4 = Reflect.apply(r4, r0, []);
              r4 = Reflect.apply(r7, r3, [r4]);
              r8 = r6;
              r7 = r8.set;
              r7 = Reflect.apply(r7, r8, [r0, r4]);
              return r4;
            case 1277:
              handler = -1;
              r4 = r1[10];
              r4 = Reflect.apply(r4, r3, [r0]);
              r8 = r6;
              r7 = r8.set;
              r7 = Reflect.apply(r7, r8, [r0, r4]);
              return r4;
            case 1302:
              handler = -1;
              r16 = H.globalValue("DataView");
              r7 = r1[9];
              r4 = r0.buffer;
              r27 = Reflect.apply(r7, r3, [r4]);
              r26 = r0.byteOffset;
              r25 = r0.byteLength;
              r7 = void 0;
              r28 = r7;
              r4 = Reflect.construct(r16, [r27, r26, r25]);
              r4 = H.isObject(r4) ? r4 : r7;
              r8 = r6;
              r7 = r8.set;
              r7 = Reflect.apply(r7, r8, [r0, r4]);
              return r4;
            case 1366:
              handler = -1;
              r4 = r1[9];
              r4 = Reflect.apply(r4, r3, [r0]);
              return r4;
            case 1377:
              handler = -1;
              r4 = {};
              r8 = r6;
              r7 = r8.set;
              r7 = Reflect.apply(r7, r8, [r0, r4]);
              r8 = H.globalValue("Object");
              r7 = r8.keys;
              r16 = Reflect.apply(r7, r8, [r0]);
              r8 = H.globalValue("Object");
              r7 = r8.hasOwn;
              r9 = "__proto__";
              r7 = Reflect.apply(r7, r8, [r0, r9]);
              if (r7) { block = 1528; continue; }
              r7 = r16.length;
              r18 = 0;
              r7 = r18 < r7;
              r17 = 1;
              r8 = "undefined";
              if (!r7) { block = 1606; continue; }
            case 1460:
              handler = -1;
              r20 = r16[r18];
              r19 = r0[r20];
              r7 = r18;
              r21 = typeof r19;
              if (r8 === r21) { block = 1509; continue; }
              if (r13 === r21) { block = 1509; continue; }
              if (r12 === r21) { block = 1509; continue; }
              if (r11 === r21) { block = 1509; continue; }
              if (r10 === r21) { block = 1509; continue; }
              r21 = r1[6];
              r21 = Reflect.apply(r21, r3, [r19]);
              r4[r20] = r21;
              block = 1513; continue;
            case 1509:
              handler = -1;
              r4[r20] = r19;
            case 1513:
              handler = -1;
              r18 = r7 + r17;
              r7 = r16.length;
              if (r18 < r7) { block = 1460; continue; }
              block = 1606; continue;
            case 1528:
              handler = -1;
              r7 = r16;
              r8 = H.begin(r7);
            case 1534:
              handler = -1;
              r16 = r7;
              step = H.next(r8); if (step) { r16 = step.value; } else { r8 = r16 = void 0; };
              r17 = r8;
              if (r17 === r3) { block = 1606; continue; }
              handler = 1599;
              r15 = r16;
              r18 = r1[6];
              r17 = r0[r16];
              r14 = Reflect.apply(r18, r3, [r17]);
              if (r16 === r9) { block = 1580; continue; }
              r17 = r15;
              r16 = r14;
              r4[r17] = r16;
              block = 1597; continue;
            case 1580:
              handler = 1599;
              r18 = r1[11];
              r17 = r15;
              r16 = r14;
              r16 = Reflect.apply(r18, r3, [r4, r17, r16]);
            case 1597:
              handler = 1599;
              block = 1534; continue;
            case 1599:
              handler = -1;
              r7 = caught;
              H.close(r8, true);
              throw r7;
            case 1606:
              handler = -1;
              return r4;
            case 1608:
              handler = -1;
              r4 = [];
              r7 = r6;
              r6 = r7.set;
              r6 = Reflect.apply(r6, r7, [r0, r4]);
              r6 = H.globalValue("Object");
              r5 = r6.keys;
              r9 = Reflect.apply(r5, r6, [r0]);
              r5 = r9.length;
              r8 = 0;
              r5 = r8 < r5;
              r7 = 1;
              r6 = "undefined";
              if (!r5) { block = 1731; continue; }
            case 1665:
              handler = -1;
              r15 = r9[r8];
              r14 = r0[r15];
              r5 = r8;
              r16 = typeof r14;
              if (r6 === r16) { block = 1714; continue; }
              if (r13 === r16) { block = 1714; continue; }
              if (r12 === r16) { block = 1714; continue; }
              if (r11 === r16) { block = 1714; continue; }
              if (r10 === r16) { block = 1714; continue; }
              r16 = r1[6];
              r16 = Reflect.apply(r16, r3, [r14]);
              r4[r15] = r16;
              block = 1718; continue;
            case 1714:
              handler = -1;
              r4[r15] = r14;
            case 1718:
              handler = -1;
              r8 = r5 + r7;
              r5 = r9.length;
              if (r8 < r5) { block = 1665; continue; }
            case 1731:
              handler = -1;
              return r4;
            case 1733:
              handler = -1;
              return r2;
            case 1735:
              handler = -1;
              r1 = r1[2];
              r4 = r1.default;
              r1 = globalThis;
              r2 = H.globalValue("String");
              r5 = Reflect.apply(r2, r3, [r0]);
              r1 = H.globalValue("HermesInternal");
              r3 = r1.concat;
              r2 = " could not be cloned.";
              r1 = "Failed to execute 'structuredClone' on 'Window': ";
              r27 = Reflect.apply(r3, r1, [r5, r2]);
              r2 = void 0;
              r26 = "DataCloneError";
              r28 = r2;
              r1 = Reflect.construct(r4, [r27, r26]);
              r1 = H.isObject(r1) ? r1 : r2;
              throw r1;
            case 1807:
              handler = -1;
              return r0;
            case 1809:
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

  // F3729 · cloneErrorProperties
  function make3729(env) {
    return H.capture(function cloneErrorProperties(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = arg1;
      r2 = arg2;
      r3 = globalThis;
      r5 = H.globalValue("Object");
      r4 = r5.hasOwn;
      r6 = "cause";
      r4 = Reflect.apply(r4, r5, [r1, r6]);
      if (r4) {
        r7 = env;
        r5 = H.globalValue("Object");
        r4 = r5.defineProperty;
        r3 = {configurable: true, value: null, writable: true};
        r8 = r7[6];
        r7 = r1.cause;
        r0 = void 0;
        r7 = Reflect.apply(r8, r0, [r7]);
        r3.value = r7;
        r3 = Reflect.apply(r4, r5, [r2, r6, r3]);
      }
      r1 = r1.stack;
      r2.stack = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3730 · structuredClone
  function make3730(env) {
    return H.capture(function structuredClone(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              handler = 33;
              r3 = arg1;
              r2 = r1[6];
              r0 = void 0;
              r0 = Reflect.apply(r2, r0, [r3]);
              handler = -1;
              r3 = r1[5];
              r2 = r3.clear;
              r2 = Reflect.apply(r2, r3, []);
              return r0;
            case 33:
              handler = -1;
              r0 = caught;
              r2 = r1[5];
              r1 = r2.clear;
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

  // F3731 · cloneArrayBuffer
  function make3731(env) {
    return H.capture(function cloneArrayBuffer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r2 = env;
      r5 = r2[5];
      r2 = r5.get;
      r2 = Reflect.apply(r2, r5, [r6]);
      r3 = globalThis;
      r3 = H.globalValue("ArrayBuffer");
      r1 = r2 instanceof r3;
      if (!(r1)) {
        r3 = r6.slice;
        r0 = 0;
        r3 = Reflect.apply(r3, r6, [r0]);
        r4 = r5.set;
        r4 = Reflect.apply(r4, r5, [r6, r3]);
        return r3;
      }
      return r2;
    }, env);
  }

  // F3732 · cloneTypedArray
  function make3732(env) {
    return H.capture(function cloneTypedArray(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r8 = r7.buffer;
            r2 = env;
            r5 = r2[5];
            r2 = r5.get;
            r3 = Reflect.apply(r2, r5, [r8]);
            r2 = globalThis;
            r4 = H.globalValue("ArrayBuffer");
            r1 = r3 instanceof r4;
            r6 = r3;
            if (r1) { block = 70; continue; }
            r3 = r8.slice;
            r0 = 0;
            r3 = Reflect.apply(r3, r8, [r0]);
            r4 = r5.set;
            r4 = Reflect.apply(r4, r5, [r8, r3]);
            r6 = r3;
          case 70:
            r5 = r7.byteOffset;
            r4 = r7.length;
            r3 = H.globalValue("Int8Array");
            r1 = r7 instanceof r3;
            if (r1) { block = 659; continue; }
            r3 = H.globalValue("Uint8Array");
            r1 = r7 instanceof r3;
            if (r1) { block = 627; continue; }
            r3 = H.globalValue("Uint8ClampedArray");
            r1 = r7 instanceof r3;
            if (r1) { block = 595; continue; }
            r3 = H.globalValue("Int16Array");
            r1 = r7 instanceof r3;
            if (r1) { block = 563; continue; }
            r3 = H.globalValue("Uint16Array");
            r1 = r7 instanceof r3;
            if (r1) { block = 531; continue; }
            r3 = H.globalValue("Int32Array");
            r1 = r7 instanceof r3;
            if (r1) { block = 499; continue; }
            r3 = H.globalValue("Uint32Array");
            r1 = r7 instanceof r3;
            if (r1) { block = 467; continue; }
            r3 = r2.Float16Array;
            if (typeof r3 === "undefined") { block = 223; continue; }
            r3 = H.globalValue("Float16Array");
            r1 = r7 instanceof r3;
            if (r1) { block = 435; continue; }
          case 223:
            r3 = H.globalValue("Float32Array");
            r1 = r7 instanceof r3;
            if (r1) { block = 403; continue; }
            r3 = H.globalValue("Float64Array");
            r1 = r7 instanceof r3;
            if (r1) { block = 371; continue; }
            r3 = H.globalValue("BigInt64Array");
            r1 = r7 instanceof r3;
            if (r1) { block = 339; continue; }
            r3 = H.globalValue("BigUint64Array");
            r1 = r7 instanceof r3;
            if (r1) { block = 307; continue; }
            r8 = H.globalValue("TypeError");
            r7 = void 0;
            r11 = "Unsupported typed array";
            r12 = r7;
            r3 = Reflect.construct(r8, [r11]);
            r3 = H.isObject(r3) ? r3 : r7;
            throw r3;
          case 307:
            r3 = H.globalValue("BigUint64Array");
            r7 = void 0;
            r12 = r7;
            r11 = r6;
            r10 = r5;
            r9 = r4;
            r3 = Reflect.construct(r3, [r11, r10, r9]);
            r3 = H.isObject(r3) ? r3 : r7;
            return r3;
          case 339:
            r3 = H.globalValue("BigInt64Array");
            r7 = void 0;
            r12 = r7;
            r11 = r6;
            r10 = r5;
            r9 = r4;
            r3 = Reflect.construct(r3, [r11, r10, r9]);
            r3 = H.isObject(r3) ? r3 : r7;
            return r3;
          case 371:
            r3 = H.globalValue("Float64Array");
            r7 = void 0;
            r12 = r7;
            r11 = r6;
            r10 = r5;
            r9 = r4;
            r3 = Reflect.construct(r3, [r11, r10, r9]);
            r3 = H.isObject(r3) ? r3 : r7;
            return r3;
          case 403:
            r3 = H.globalValue("Float32Array");
            r7 = void 0;
            r12 = r7;
            r11 = r6;
            r10 = r5;
            r9 = r4;
            r3 = Reflect.construct(r3, [r11, r10, r9]);
            r3 = H.isObject(r3) ? r3 : r7;
            return r3;
          case 435:
            r3 = H.globalValue("Float16Array");
            r7 = void 0;
            r12 = r7;
            r11 = r6;
            r10 = r5;
            r9 = r4;
            r3 = Reflect.construct(r3, [r11, r10, r9]);
            r3 = H.isObject(r3) ? r3 : r7;
            return r3;
          case 467:
            r3 = H.globalValue("Uint32Array");
            r7 = void 0;
            r12 = r7;
            r11 = r6;
            r10 = r5;
            r9 = r4;
            r3 = Reflect.construct(r3, [r11, r10, r9]);
            r3 = H.isObject(r3) ? r3 : r7;
            return r3;
          case 499:
            r3 = H.globalValue("Int32Array");
            r7 = void 0;
            r12 = r7;
            r11 = r6;
            r10 = r5;
            r9 = r4;
            r3 = Reflect.construct(r3, [r11, r10, r9]);
            r3 = H.isObject(r3) ? r3 : r7;
            return r3;
          case 531:
            r3 = H.globalValue("Uint16Array");
            r7 = void 0;
            r12 = r7;
            r11 = r6;
            r10 = r5;
            r9 = r4;
            r3 = Reflect.construct(r3, [r11, r10, r9]);
            r3 = H.isObject(r3) ? r3 : r7;
            return r3;
          case 563:
            r3 = H.globalValue("Int16Array");
            r7 = void 0;
            r12 = r7;
            r11 = r6;
            r10 = r5;
            r9 = r4;
            r3 = Reflect.construct(r3, [r11, r10, r9]);
            r3 = H.isObject(r3) ? r3 : r7;
            return r3;
          case 595:
            r3 = H.globalValue("Uint8ClampedArray");
            r7 = void 0;
            r12 = r7;
            r11 = r6;
            r10 = r5;
            r9 = r4;
            r3 = Reflect.construct(r3, [r11, r10, r9]);
            r3 = H.isObject(r3) ? r3 : r7;
            return r3;
          case 627:
            r3 = H.globalValue("Uint8Array");
            r7 = void 0;
            r12 = r7;
            r11 = r6;
            r10 = r5;
            r9 = r4;
            r3 = Reflect.construct(r3, [r11, r10, r9]);
            r3 = H.isObject(r3) ? r3 : r7;
            return r3;
          case 659:
            r2 = H.globalValue("Int8Array");
            r3 = void 0;
            r12 = r3;
            r11 = r6;
            r10 = r5;
            r9 = r4;
            r2 = Reflect.construct(r2, [r11, r10, r9]);
            r2 = H.isObject(r2) ? r2 : r3;
            return r2;
        }
      }
    }, env);
  }

  // F3733 · defineEnumerableProperty
  function make3733(env) {
    return H.capture(function defineEnumerableProperty(arg1, arg2, arg3) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {configurable: true, enumerable: true, value: null, writable: true};
      value.value = arg3;
      Reflect.apply(get_defineProperty, global_Object, [arg1, arg2, value]);
      return void 0;
    }, env);
  }

  // F3734 · isTypedArray
  function make3734(env) {
    return H.capture(function isTypedArray(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("ArrayBuffer");
      r1 = r4.isView;
      r1 = Reflect.apply(r1, r4, [r3]);
      if (r1) {
        r2 = H.globalValue("DataView");
        r0 = r3 instanceof r2;
        r1 = !r0;
      }
      return r1;
    }, env);
  }

  // F3735 · createErrorClone
  function make3735(env) {
    return H.capture(function createErrorClone(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = arg1;
      r2 = r0.name;
      r1 = "EvalError";
      if (!(r1 === r2)) {
        r1 = "RangeError";
        if (!(r1 === r2)) {
          r1 = "ReferenceError";
          if (!(r1 === r2)) {
            r1 = "SyntaxError";
            if (!(r1 === r2)) {
              r1 = "TypeError";
              if (!(r1 === r2)) {
                r1 = "URIError";
                if (!(r1 === r2)) {
                  r1 = globalThis;
                  r3 = H.globalValue("Error");
                  r4 = r0.message;
                  r2 = void 0;
                  r5 = r2;
                  r1 = Reflect.construct(r3, [r4]);
                  r1 = H.isObject(r1) ? r1 : r2;
                  return r1;
                }
                r1 = globalThis;
                r3 = H.globalValue("URIError");
                r4 = r0.message;
                r2 = void 0;
                r5 = r2;
                r1 = Reflect.construct(r3, [r4]);
                r1 = H.isObject(r1) ? r1 : r2;
                return r1;
              }
              r1 = globalThis;
              r3 = H.globalValue("TypeError");
              r4 = r0.message;
              r2 = void 0;
              r5 = r2;
              r1 = Reflect.construct(r3, [r4]);
              r1 = H.isObject(r1) ? r1 : r2;
              return r1;
            }
            r1 = globalThis;
            r3 = H.globalValue("SyntaxError");
            r4 = r0.message;
            r2 = void 0;
            r5 = r2;
            r1 = Reflect.construct(r3, [r4]);
            r1 = H.isObject(r1) ? r1 : r2;
            return r1;
          }
          r1 = globalThis;
          r3 = H.globalValue("ReferenceError");
          r4 = r0.message;
          r2 = void 0;
          r5 = r2;
          r1 = Reflect.construct(r3, [r4]);
          r1 = H.isObject(r1) ? r1 : r2;
          return r1;
        }
        r1 = globalThis;
        r3 = H.globalValue("RangeError");
        r4 = r0.message;
        r2 = void 0;
        r5 = r2;
        r1 = Reflect.construct(r3, [r4]);
        r1 = H.isObject(r1) ? r1 : r2;
        return r1;
      }
      r1 = globalThis;
      r2 = H.globalValue("EvalError");
      r4 = r0.message;
      r1 = void 0;
      r5 = r1;
      r0 = Reflect.construct(r2, [r4]);
      r0 = H.isObject(r0) ? r0 : r1;
      return r0;
    }, env);
  }

  // F3736 · isNonSerializableObject
  function make3736(env) {
    return H.capture(function isNonSerializableObject(arg1) {
      const value = env[8];
      return value in arg1;
    }, env);
  }

  return make74(void 0);
};
