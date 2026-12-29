// Metro 674 · createSerializable
module.exports = function(H) {
  // F675
  function make675(env) {
    return H.capture(function module674(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r11 = H.scope(env);
      r8 = metroRequire;
      r11[0] = r8;
      r5 = exports;
      r7 = dependencies;
      r11[1] = r7;
      r4 = make6335(r11);
      r11[5] = r4;
      r4 = make6336(r11);
      r11[6] = r4;
      r6 = make6338(r11);
      r11[10] = r6;
      r4 = make6357(r11);
      r11[12] = r4;
      r4 = make6358(r11);
      r11[13] = r4;
      r4 = make6359(r11);
      r11[14] = r4;
      r4 = make6360(r11);
      r11[15] = r4;
      r4 = make6361(r11);
      r11[16] = r4;
      r4 = make6362(r11);
      r11[17] = r4;
      r2 = void 0;
      r4 = make6363(r2);
      r11[18] = r4;
      r9 = globalThis;
      r13 = H.globalValue("Object");
      r12 = r13.defineProperty;
      r10 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r12, r13, [r5, r10, r4]);
      r5.createSerializable = r6;
      r4 = make6339(r11);
      r5.createSerializableArray = r4;
      r4 = make6345(r11);
      r5.createSerializableArrayBuffer = r4;
      r4 = make6346(r11);
      r5.createSerializableArrayBufferView = r4;
      r4 = make6351(r11);
      r5.createSerializableBigInt = r4;
      r4 = make6350(r11);
      r5.createSerializableBoolean = r4;
      r4 = make6343(r11);
      r5.createSerializableError = r4;
      r4 = make6347(r11);
      r5.createSerializableHostObject = r4;
      r4 = make6341(r11);
      r5.createSerializableMap = r4;
      r4 = make6352(r11);
      r5.createSerializableNull = r4;
      r4 = make6349(r11);
      r5.createSerializableNumber = r4;
      r4 = make6340(r11);
      r5.createSerializableObject = r4;
      r4 = make6344(r11);
      r5.createSerializableRegExp = r4;
      r4 = make6355(r11);
      r5.createSerializableRemoteFunction = r4;
      r4 = make6342(r11);
      r5.createSerializableSet = r4;
      r4 = make6348(r11);
      r5.createSerializableString = r4;
      r4 = make6353(r11);
      r5.createSerializableUndefined = r4;
      r4 = make6354(r11);
      r5.createSerializableWorklet = r4;
      r4 = make6337(r11);
      r5.getCachedSerializable = r4;
      r5.isSerializableRef = r2;
      r4 = make6364(r11);
      r5.makeShareable = r4;
      r5.makeShareableCloneOnUIRecursive = r2;
      r4 = make6356(r11);
      r5.registerCustomSerializable = r4;
      r4 = [];
      r10 = {code: "(function isHostObject_Pnpm_serializableNativeTs1(value){let[MAGIC_KEY]=this.__closure;return MAGIC_KEY in value;})"};
      r4[0] = r10;
      r10 = "REANIMATED_MAGIC_KEY";
      r4[1] = r10;
      r10 = H.scope(env);
      r10[0] = r2;
      r14 = r4;
      r12 = H.begin(r14);
      r4 = r14;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r4 = r12;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r13;
      }
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
        r15 = r12;
        r3 = r15 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r14;
          r1 = r3;
        }
      }
      r10[0] = r13;
      if (!(r1)) {
        H.close(r12, false);
      }
      r10 = make20480(r10);
      r12 = [];
      r12[0] = r13;
      r10.__closure = r12;
      r0 = 16769335311987.0;
      r10.__workletHash = r0;
      r10.__initData = r4;
      r11[2] = r10;
      r13 = [];
      r4 = {code: "(function isSerializableRef_Pnpm_serializableNativeTs2(value){return typeof value==='object'&&value!==null&&'__serializableRef'in value&&value.__serializableRef===true;})"};
      r13[0] = r4;
      r12 = r13;
      r4 = H.begin(r12);
      step = H.next(r4); if (step) { r13 = step.value; } else { r4 = r13 = void 0; };
      r12 = r4;
      r1 = r12 === r2;
      r12 = void 0;
      if (!(r1)) {
        r12 = r13;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20481(r2);
      r0 = 3674680766244.0;
      r4.__workletHash = r0;
      r4.__initData = r12;
      r5.isSerializableRef = r4;
      r13 = [];
      r4 = {code: "(function isPlainJSObject_Pnpm_serializableNativeTs3(object){return Object.getPrototypeOf(object)===Object.prototype;})"};
      r13[0] = r4;
      r12 = r13;
      r4 = H.begin(r12);
      step = H.next(r4); if (step) { r13 = step.value; } else { r4 = r13 = void 0; };
      r12 = r4;
      r1 = r12 === r2;
      r12 = void 0;
      if (!(r1)) {
        r12 = r13;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20482(r2);
      r0 = 13283265035698.0;
      r4.__workletHash = r0;
      r4.__initData = r12;
      r11[3] = r4;
      r0 = 0;
      r11[4] = r0;
      r4 = ["Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Uint16Array", "Int32Array", "Uint32Array", "Float32Array", "Float64Array", "BigInt64Array", "BigUint64Array", "DataView"];
      r11[7] = r4;
      r0 = 30;
      r11[8] = r0;
      r12 = r7[4];
      r12 = Reflect.apply(r8, r2, [r12]);
      r12 = r12.isBundleModeEnabled;
      r12 = Reflect.apply(r12, r2, []);
      if (r12) {
        r12 = {imported: "createSerializable", source: null};
        r13 = r7[5];
        r12.source = r13;
        r6.__bundleData = r12;
      }
      r12 = H.globalValue("globalThis");
      r12 = r12.__customSerializationRegistry;
      if (!(r12)) {
        r13 = H.globalValue("globalThis");
        r12 = [];
        r13.__customSerializationRegistry = r12;
      }
      r9 = H.globalValue("globalThis");
      r9 = r9.__customSerializationRegistry;
      r11[11] = r9;
      r9 = [];
      r11 = {code: H.text[4]};
      r9[0] = r11;
      r9[1] = r10;
      r9[2] = r4;
      r1 = false;
      r9[3] = r1;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r14 = r9;
      r10 = H.begin(r14);
      r9 = r14;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r13 = void 0;
      if (!(r1)) {
        r11 = r14;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r11;
          r1 = r3;
        }
      }
      r4[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        r11 = r14;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r15 = r10;
        r3 = r15 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r4[1] = r12;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
        r15 = r10;
        r3 = r15 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r14;
          r1 = r3;
        }
      }
      r4[2] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r4 = make20483(r4);
      r10 = [];
      r10[0] = r13;
      r10[1] = r12;
      r10[2] = r11;
      r4.__closure = r10;
      r0 = 7876646859788.0;
      r4.__workletHash = r0;
      r4.__initData = r9;
      r7 = r7[4];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.isBundleModeEnabled;
      r7 = Reflect.apply(r7, r2, []);
      if (r7) {
        r4 = r6;
      }
      r5.makeShareableCloneOnUIRecursive = r4;
      return r2;
    }, env);
  }

  // F6335 · markRemoteFunctionBearing
  function make6335(env) {
    return H.capture(function markRemoteFunctionBearing(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_serializableMappingEntries = value4.serializableMappingEntries;
      const get_set = get_serializableMappingEntries.set;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_remoteFunctionBearingFlag = value6.remoteFunctionBearingFlag;
      Reflect.apply(get_set, get_serializableMappingEntries, [arg1, get_remoteFunctionBearingFlag]);
      return void 0;
    }, env);
  }

  // F6336 · cacheClone
  function make6336(env) {
    return H.capture(function cacheClone(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r8 = arg1;
      r5 = arg2;
      r6 = r2[0];
      r2 = r2[1];
      r3 = r2[0];
      r0 = void 0;
      r3 = Reflect.apply(r6, r0, [r3]);
      r7 = r3.serializableMappingEntries;
      r4 = r7.set;
      r1 = arg3;
      if (!(r1)) {
        r3 = Reflect.apply(r4, r7, [r8, r5]);
        r3 = r2[0];
        r3 = Reflect.apply(r6, r0, [r3]);
        r10 = r3.serializableMappingEntries;
        r9 = r10.set;
        r3 = r2[0];
        r3 = Reflect.apply(r6, r0, [r3]);
        r3 = r3.serializableMappingFlag;
        r3 = Reflect.apply(r9, r10, [r5, r3]);
        return r0;
      }
      r3 = r2[1];
      r3 = Reflect.apply(r6, r0, [r3]);
      r9 = r3.RemoteFunctionBearingEntry;
      r3 = r9.forClone;
      r1 = false;
      r3 = Reflect.apply(r3, r9, [r5, r1]);
      r3 = Reflect.apply(r4, r7, [r8, r3]);
      r3 = r2[0];
      r3 = Reflect.apply(r6, r0, [r3]);
      r4 = r3.serializableMappingEntries;
      r3 = r4.set;
      r2 = r2[1];
      r2 = Reflect.apply(r6, r0, [r2]);
      r2 = r2.remoteFunctionBearingFlag;
      r2 = Reflect.apply(r3, r4, [r5, r2]);
      return r0;
    }, env);
  }

  // F6337 · getCachedSerializable
  function make6337(env) {
    return H.capture(function getCachedSerializable(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arg1;
            r7 = r3[0];
            r6 = r3[1];
            r2 = r6[0];
            r0 = void 0;
            r2 = Reflect.apply(r7, r0, [r2]);
            r5 = r2.serializableMappingEntries;
            r2 = r5.get;
            r5 = Reflect.apply(r2, r5, [r4]);
            r2 = void 0;
            if (r5 === r2) { block = 132; continue; }
            r8 = r6[0];
            r8 = Reflect.apply(r7, r0, [r8]);
            r8 = r8.serializableMappingFlag;
            r2 = r4;
            if (r5 === r8) { block = 132; continue; }
            r8 = r5.__serializableRef;
            r1 = true;
            r2 = r5;
            if (r8 === r1) { block = 132; continue; }
            r1 = false;
            if (r8 === r1) { block = 117; continue; }
            r6 = r6[1];
            r6 = Reflect.apply(r7, r0, [r6]);
            r6 = r6.remoteFunctionBearingFlag;
            r2 = r5;
            if (!(r5 === r6)) { block = 132; continue; }
            r2 = r4;
            block = 132; continue;
          case 117:
            r4 = r5.deref;
            r3 = r3[5];
            r2 = Reflect.apply(r4, r5, [r3]);
          case 132:
            return r2;
        }
      }
    }, env);
  }

  // F6338 · createSerializable
  function make6338(env) {
    return H.capture(function createSerializable(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = arguments[1];
            r4 = void 0;
            if (!(r12 === r4)) { block = 11; continue; }
            r12 = false;
          case 11:
            r11 = arguments[2];
            if (!(r11 === r4)) { block = 20; continue; }
            r11 = 0;
          case 20:
            r7 = env;
            r9 = arg1;
            r5 = r7[8];
            if (r11 >= r5) { block = 40; continue; }
            r7[9] = r4;
            block = 87; continue;
          case 40:
            if (r11 === r5) { block = 83; continue; }
            r8 = r7[9];
            if (!(r9 === r8)) { block = 87; continue; }
            r8 = globalThis;
            r13 = H.globalValue("Error");
            r10 = void 0;
            r24 = "[Worklets] Trying to convert a cyclic object to a serializable. This is not supported.";
            r25 = r10;
            r8 = Reflect.construct(r13, [r24]);
            r8 = H.isObject(r8) ? r8 : r10;
            throw r8;
          case 83:
            r7[9] = r9;
          case 87:
            if (typeof r9 === "string") { block = 2347; continue; }
            if (typeof r9 === "number") { block = 2311; continue; }
            if (typeof r9 === "boolean") { block = 2275; continue; }
            if (typeof r9 === "bigint") { block = 2239; continue; }
            if (typeof r9 === "symbol") { block = 2190; continue; }
            if (r9 === r4) { block = 2155; continue; }
            r5 = null;
            if (r9 === r5) { block = 2120; continue; }
            r16 = r7[0];
            r13 = r7[1];
            r8 = r13[0];
            r8 = Reflect.apply(r16, r4, [r8]);
            r10 = r8.serializableMappingEntries;
            r8 = r10.get;
            r15 = Reflect.apply(r8, r10, [r9]);
            r8 = void 0;
            if (r15 === r8) { block = 299; continue; }
            r10 = r13[0];
            r10 = Reflect.apply(r16, r4, [r10]);
            r10 = r10.serializableMappingFlag;
            r8 = r9;
            if (r15 === r10) { block = 299; continue; }
            r10 = r15.__serializableRef;
            r6 = true;
            r8 = r15;
            if (r10 === r6) { block = 299; continue; }
            r6 = false;
            if (r10 === r6) { block = 263; continue; }
            r10 = r13[1];
            r10 = Reflect.apply(r16, r4, [r10]);
            r10 = r10.remoteFunctionBearingFlag;
            r8 = r15;
            if (!(r15 === r10)) { block = 299; continue; }
            r6 = r7[4];
            r1 = H.inc(r6);
            r7[4] = r1;
            r8 = r9;
            block = 299; continue;
          case 263:
            r14 = r15.deref;
            r10 = r7[5];
            r10 = Reflect.apply(r14, r15, [r10]);
            r8 = r10;
            if (r10 === r4) { block = 299; continue; }
            r6 = r7[4];
            r1 = H.inc(r6);
            r7[4] = r1;
            r8 = r10;
          case 299:
            if (!(r8 === r4)) { block = 2118; continue; }
            r10 = globalThis;
            r15 = H.globalValue("Array");
            r14 = r15.isArray;
            r14 = Reflect.apply(r14, r15, [r9]);
            if (r14) { block = 2103; continue; }
            if (!(typeof r9 === "function")) { block = 551; continue; }
            r14 = H.globalValue("globalThis");
            r14 = r14._WORKLETS_BUNDLE_MODE_ENABLED;
            if (!r14) { block = 365; continue; }
            r14 = r9.__bundleData;
            if (r14) { block = 1990; continue; }
          case 365:
            r14 = r9.__remoteFunction;
            if (r14) { block = 1977; continue; }
            r14 = r13[2];
            r14 = Reflect.apply(r16, r4, [r14]);
            r14 = r14.isWorkletFunction;
            r14 = Reflect.apply(r14, r4, [r9]);
            if (r14) { block = 551; continue; }
            r14 = r13[6];
            r14 = Reflect.apply(r16, r4, [r14]);
            r15 = r14.WorkletsModule;
            r14 = r15.createSerializableNonWorkletFunction;
            r14 = Reflect.apply(r14, r15, [r9, r4]);
            r6 = r7[4];
            r1 = H.inc(r6);
            r7[4] = r1;
            r15 = H.globalValue("globalThis");
            r15 = r15.WeakRef;
            if (!r15) { block = 508; continue; }
            r15 = r13[0];
            r15 = Reflect.apply(r16, r4, [r15]);
            r18 = r15.serializableMappingEntries;
            r17 = r18.set;
            r15 = r13[1];
            r15 = Reflect.apply(r16, r4, [r15]);
            r19 = r15.RemoteFunctionBearingEntry;
            r15 = r19.forRemoteFunction;
            r15 = Reflect.apply(r15, r19, [r14]);
            r15 = Reflect.apply(r17, r18, [r9, r15]);
          case 508:
            r15 = r13[0];
            r15 = Reflect.apply(r16, r4, [r15]);
            r18 = r15.serializableMappingEntries;
            r17 = r18.set;
            r15 = r13[1];
            r15 = Reflect.apply(r16, r4, [r15]);
            r15 = r15.remoteFunctionBearingFlag;
            r15 = Reflect.apply(r17, r18, [r14, r15]);
            return r14;
          case 551:
            r15 = H.globalValue("Object");
            r14 = r15.getPrototypeOf;
            r15 = Reflect.apply(r14, r15, [r9]);
            r5 = r15 !== r5;
            if (!r5) { block = 608; continue; }
            r14 = r7[2];
            if (typeof r14 === "function") { block = 597; continue; }
            r24 = "Trying to call a non-function";
            r17 = H.invalid(r24);
          case 597:
            r14 = H.enclosing(r14);
            r14 = r14[0];
            r5 = r14 in r15;
          case 608:
            if (r5) { block = 1865; continue; }
            r14 = r7[2];
            if (typeof r14 === "function") { block = 636; continue; }
            r24 = "Trying to call a non-function";
            r15 = H.invalid(r24);
          case 636:
            r14 = H.enclosing(r14);
            r14 = r14[0];
            r5 = r14 in r9;
            if (r5) { block = 1770; continue; }
            r14 = r7[3];
            if (typeof r14 === "function") { block = 675; continue; }
            r24 = "Trying to call a non-function";
            r15 = H.invalid(r24);
          case 675:
            r17 = H.globalValue("Object");
            r15 = r17.getPrototypeOf;
            r17 = Reflect.apply(r15, r17, [r9]);
            r15 = H.globalValue("Object");
            r15 = r15.prototype;
            if (r17 === r15) { block = 715; continue; }
            if (!(typeof r9 === "function")) { block = 741; continue; }
          case 715:
            r15 = r13[2];
            r15 = Reflect.apply(r16, r4, [r15]);
            r15 = r15.isWorkletFunction;
            r15 = Reflect.apply(r15, r4, [r9]);
            if (r15) { block = 1755; continue; }
          case 741:
            r15 = r13[3];
            r15 = Reflect.apply(r16, r4, [r15]);
            r15 = r15.isSynchronizable;
            r15 = Reflect.apply(r15, r4, [r9]);
            if (r15) { block = 1712; continue; }
            if (typeof r14 === "function") { block = 785; continue; }
            r24 = "Trying to call a non-function";
            r14 = H.invalid(r24);
          case 785:
            r15 = H.globalValue("Object");
            r14 = r15.getPrototypeOf;
            r15 = Reflect.apply(r14, r15, [r9]);
            r14 = H.globalValue("Object");
            r14 = r14.prototype;
            if (r15 === r14) { block = 1697; continue; }
            if (typeof r9 === "function") { block = 1697; continue; }
            r14 = H.globalValue("Set");
            r5 = r9 instanceof r14;
            if (r5) { block = 1684; continue; }
            r14 = H.globalValue("Map");
            r5 = r9 instanceof r14;
            if (r5) { block = 1671; continue; }
            r14 = H.globalValue("RegExp");
            r5 = r9 instanceof r14;
            if (r5) { block = 1565; continue; }
            r14 = H.globalValue("Error");
            r5 = r9 instanceof r14;
            if (r5) { block = 1452; continue; }
            r14 = H.globalValue("ArrayBuffer");
            r5 = r9 instanceof r14;
            if (r5) { block = 1357; continue; }
            r15 = H.globalValue("ArrayBuffer");
            r14 = r15.isView;
            r14 = Reflect.apply(r14, r15, [r9]);
            if (r14) { block = 1143; continue; }
            r6 = r7[4];
            r14 = r7[11];
            r14 = r14.length;
            r0 = 0;
            r5 = r0 < r14;
            r2 = 1;
            if (!r5) { block = 1004; continue; }
          case 956:
            r15 = r7[11];
            r14 = r15[r0];
            r17 = r14.determine;
            r14 = r14.pack;
            r17 = Reflect.apply(r17, r4, [r9]);
            r7[4] = r6;
            r1 = r0;
            if (r17) { block = 1039; continue; }
            r0 = r1 + r2;
            r15 = r15.length;
            if (r0 < r15) { block = 956; continue; }
          case 1004:
            r17 = r7[0];
            r15 = r7[1];
            r15 = r15[6];
            r15 = Reflect.apply(r17, r4, [r15]);
            r17 = r15.WorkletsModule;
            r15 = r17.createSerializableUndefined;
            r15 = Reflect.apply(r15, r17, []);
            return r15;
          case 1039:
            r15 = Reflect.apply(r14, r4, [r9]);
            r7[4] = r6;
            r14 = r7[10];
            r18 = Reflect.apply(r14, r4, [r15]);
            r19 = r7[0];
            r15 = r7[1];
            r14 = r15[6];
            r14 = Reflect.apply(r19, r4, [r14]);
            r17 = r14.WorkletsModule;
            r14 = r17.createCustomSerializable;
            r14 = Reflect.apply(r14, r17, [r18, r1]);
            r5 = r7[4];
            if (r5 === r6) { block = 1141; continue; }
            r17 = r15[0];
            r17 = Reflect.apply(r19, r4, [r17]);
            r18 = r17.serializableMappingEntries;
            r17 = r18.set;
            r15 = r15[1];
            r15 = Reflect.apply(r19, r4, [r15]);
            r15 = r15.remoteFunctionBearingFlag;
            r15 = Reflect.apply(r17, r18, [r14, r15]);
          case 1141:
            return r14;
          case 1143:
            r14 = r9.constructor;
            r20 = r14.name;
            r15 = r7[7];
            r14 = r15.includes;
            r14 = Reflect.apply(r14, r15, [r20]);
            if (r14) { block = 1221; continue; }
            r17 = H.globalValue("Error");
            r14 = H.globalValue("HermesInternal");
            r18 = r14.concat;
            r15 = "`.";
            r14 = "[Worklets] Invalid array view name `";
            r24 = Reflect.apply(r18, r14, [r20, r15]);
            r15 = void 0;
            r25 = r15;
            r14 = Reflect.construct(r17, [r24]);
            r14 = H.isObject(r14) ? r14 : r15;
            throw r14;
          case 1221:
            r14 = "DataView";
            if (r20 === r14) { block = 1236; continue; }
            r19 = r9.length;
            block = 1242; continue;
          case 1236:
            r19 = r9.byteLength;
          case 1242:
            r14 = r13[6];
            r14 = Reflect.apply(r16, r4, [r14]);
            r18 = r14.WorkletsModule;
            r17 = r18.createSerializableArrayBufferView;
            r23 = r9.buffer;
            r22 = r9.byteOffset;
            r25 = r18;
            r24 = r20;
            r21 = r19;
            r14 = Reflect.apply(r17, r25, [r24, r23, r22, r21]);
            r15 = r13[0];
            r15 = Reflect.apply(r16, r4, [r15]);
            r17 = r15.serializableMappingEntries;
            r15 = r17.set;
            r15 = Reflect.apply(r15, r17, [r9, r14]);
            r15 = r13[0];
            r15 = Reflect.apply(r16, r4, [r15]);
            r18 = r15.serializableMappingEntries;
            r17 = r18.set;
            r15 = r13[0];
            r15 = Reflect.apply(r16, r4, [r15]);
            r15 = r15.serializableMappingFlag;
            r15 = Reflect.apply(r17, r18, [r14, r15]);
            return r14;
          case 1357:
            r14 = r13[6];
            r14 = Reflect.apply(r16, r4, [r14]);
            r15 = r14.WorkletsModule;
            r14 = r15.createSerializableArrayBuffer;
            r14 = Reflect.apply(r14, r15, [r9]);
            r15 = r13[0];
            r15 = Reflect.apply(r16, r4, [r15]);
            r17 = r15.serializableMappingEntries;
            r15 = r17.set;
            r15 = Reflect.apply(r15, r17, [r9, r14]);
            r15 = r13[0];
            r15 = Reflect.apply(r16, r4, [r15]);
            r18 = r15.serializableMappingEntries;
            r17 = r18.set;
            r15 = r13[0];
            r15 = Reflect.apply(r16, r4, [r15]);
            r15 = r15.serializableMappingFlag;
            r15 = Reflect.apply(r17, r18, [r14, r15]);
            return r14;
          case 1452:
            r19 = r9.name;
            r18 = r9.message;
            r17 = r9.stack;
            r14 = r13[6];
            r14 = Reflect.apply(r16, r4, [r14]);
            r15 = r14.WorkletsModule;
            r14 = r15.createSerializableError;
            r14 = Reflect.apply(r14, r15, [r19, r18, r17]);
            r15 = r13[0];
            r15 = Reflect.apply(r16, r4, [r15]);
            r17 = r15.serializableMappingEntries;
            r15 = r17.set;
            r15 = Reflect.apply(r15, r17, [r9, r14]);
            r15 = r13[0];
            r15 = Reflect.apply(r16, r4, [r15]);
            r18 = r15.serializableMappingEntries;
            r17 = r18.set;
            r15 = r13[0];
            r15 = Reflect.apply(r16, r4, [r15]);
            r15 = r15.serializableMappingFlag;
            r15 = Reflect.apply(r17, r18, [r14, r15]);
            return r14;
          case 1565:
            r14 = r13[6];
            r14 = Reflect.apply(r16, r4, [r14]);
            r18 = r14.WorkletsModule;
            r17 = r18.createSerializableRegExp;
            r15 = r9.source;
            r14 = r9.flags;
            r14 = Reflect.apply(r17, r18, [r15, r14]);
            r15 = r13[0];
            r15 = Reflect.apply(r16, r4, [r15]);
            r17 = r15.serializableMappingEntries;
            r15 = r17.set;
            r15 = Reflect.apply(r15, r17, [r9, r14]);
            r15 = r13[0];
            r15 = Reflect.apply(r16, r4, [r15]);
            r18 = r15.serializableMappingEntries;
            r17 = r18.set;
            r15 = r13[0];
            r15 = Reflect.apply(r16, r4, [r15]);
            r15 = r15.serializableMappingFlag;
            r15 = Reflect.apply(r17, r18, [r14, r15]);
            return r14;
          case 1671:
            r14 = r7[16];
            r1 = 0;
            r14 = Reflect.apply(r14, r1, [r9]);
            return r14;
          case 1684:
            r14 = r7[17];
            r1 = 0;
            r14 = Reflect.apply(r14, r1, [r9]);
            return r14;
          case 1697:
            r14 = r7[15];
            r1 = 0;
            r14 = Reflect.apply(r14, r1, [r9, r12, r11]);
            return r14;
          case 1712:
            r14 = r13[0];
            r14 = Reflect.apply(r16, r4, [r14]);
            r17 = r14.serializableMappingEntries;
            r15 = r17.set;
            r14 = r13[0];
            r14 = Reflect.apply(r16, r4, [r14]);
            r14 = r14.serializableMappingFlag;
            r14 = Reflect.apply(r15, r17, [r9, r14]);
            return r9;
          case 1755:
            r14 = r7[14];
            r1 = 0;
            r14 = Reflect.apply(r14, r1, [r9, r12, r11]);
            return r14;
          case 1770:
            r14 = r13[6];
            r14 = Reflect.apply(r16, r4, [r14]);
            r15 = r14.WorkletsModule;
            r14 = r15.createSerializableHostObject;
            r14 = Reflect.apply(r14, r15, [r9]);
            r15 = r13[0];
            r15 = Reflect.apply(r16, r4, [r15]);
            r17 = r15.serializableMappingEntries;
            r15 = r17.set;
            r15 = Reflect.apply(r15, r17, [r9, r14]);
            r15 = r13[0];
            r15 = Reflect.apply(r16, r4, [r15]);
            r18 = r15.serializableMappingEntries;
            r17 = r18.set;
            r15 = r13[0];
            r15 = Reflect.apply(r16, r4, [r15]);
            r15 = r15.serializableMappingFlag;
            r15 = Reflect.apply(r17, r18, [r14, r15]);
            return r14;
          case 1865:
            r14 = H.globalValue("Object");
            r10 = r14.getPrototypeOf;
            r17 = Reflect.apply(r10, r14, [r9]);
            r6 = r7[4];
            r10 = r7[12];
            r1 = 0;
            r15 = Reflect.apply(r10, r1, [r9, r12, r11]);
            r10 = r13[6];
            r10 = Reflect.apply(r16, r4, [r10]);
            r14 = r10.WorkletsModule;
            r10 = r14.createSerializableTurboModuleLike;
            r10 = Reflect.apply(r10, r14, [r15, r17]);
            r5 = r7[4];
            if (r5 === r6) { block = 1975; continue; }
            r14 = r13[0];
            r14 = Reflect.apply(r16, r4, [r14]);
            r17 = r14.serializableMappingEntries;
            r15 = r17.set;
            r14 = r13[1];
            r14 = Reflect.apply(r16, r4, [r14]);
            r14 = r14.remoteFunctionBearingFlag;
            r14 = Reflect.apply(r15, r17, [r10, r14]);
          case 1975:
            return r10;
          case 1977:
            r5 = r7[4];
            r1 = H.inc(r5);
            r7[4] = r1;
            return r9;
          case 1990:
            r10 = r9.__bundleData;
            r17 = r10.source;
            r15 = r10.imported;
            r10 = r13[6];
            r10 = Reflect.apply(r16, r4, [r10]);
            r14 = r10.WorkletsModule;
            r10 = r14.createSerializableImport;
            r10 = Reflect.apply(r10, r14, [r17, r15]);
            r14 = r13[0];
            r14 = Reflect.apply(r16, r4, [r14]);
            r15 = r14.serializableMappingEntries;
            r14 = r15.set;
            r14 = Reflect.apply(r14, r15, [r9, r10]);
            r14 = r13[0];
            r14 = Reflect.apply(r16, r4, [r14]);
            r15 = r14.serializableMappingEntries;
            r14 = r15.set;
            r13 = r13[0];
            r13 = Reflect.apply(r16, r4, [r13]);
            r13 = r13.serializableMappingFlag;
            r13 = Reflect.apply(r14, r15, [r10, r13]);
            return r10;
          case 2103:
            r10 = r7[13];
            r1 = 0;
            r10 = Reflect.apply(r10, r1, [r9, r12, r11]);
            return r10;
          case 2118:
            return r8;
          case 2120:
            r10 = r7[0];
            r8 = r7[1];
            r8 = r8[6];
            r8 = Reflect.apply(r10, r4, [r8]);
            r10 = r8.WorkletsModule;
            r8 = r10.createSerializableNull;
            r8 = Reflect.apply(r8, r10, []);
            return r8;
          case 2155:
            r10 = r7[0];
            r8 = r7[1];
            r8 = r8[6];
            r8 = Reflect.apply(r10, r4, [r8]);
            r10 = r8.WorkletsModule;
            r8 = r10.createSerializableUndefined;
            r8 = Reflect.apply(r8, r10, []);
            return r8;
          case 2190:
            r8 = globalThis;
            r8 = H.globalValue("String");
            r11 = Reflect.apply(r8, r4, [r9]);
            r10 = r7[0];
            r8 = r7[1];
            r8 = r8[6];
            r8 = Reflect.apply(r10, r4, [r8]);
            r10 = r8.WorkletsModule;
            r8 = r10.createSerializableString;
            r8 = Reflect.apply(r8, r10, [r11]);
            return r8;
          case 2239:
            r10 = r7[0];
            r8 = r7[1];
            r8 = r8[6];
            r8 = Reflect.apply(r10, r4, [r8]);
            r10 = r8.WorkletsModule;
            r8 = r10.createSerializableBigInt;
            r8 = Reflect.apply(r8, r10, [r9]);
            return r8;
          case 2275:
            r10 = r7[0];
            r8 = r7[1];
            r8 = r8[6];
            r8 = Reflect.apply(r10, r4, [r8]);
            r10 = r8.WorkletsModule;
            r8 = r10.createSerializableBoolean;
            r8 = Reflect.apply(r8, r10, [r9]);
            return r8;
          case 2311:
            r10 = r7[0];
            r8 = r7[1];
            r8 = r8[6];
            r8 = Reflect.apply(r10, r4, [r8]);
            r10 = r8.WorkletsModule;
            r8 = r10.createSerializableNumber;
            r8 = Reflect.apply(r8, r10, [r9]);
            return r8;
          case 2347:
            r8 = r7[0];
            r7 = r7[1];
            r7 = r7[6];
            r7 = Reflect.apply(r8, r4, [r7]);
            r8 = r7.WorkletsModule;
            r7 = r8.createSerializableString;
            r7 = Reflect.apply(r7, r8, [r9]);
            return r7;
        }
      }
    }, env);
  }

  // F6339 · createSerializableArray
  function make6339(env) {
    return H.capture(function createSerializableArray(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = arg1;
            r7 = r4[0];
            r6 = r4[1];
            r3 = r6[0];
            r1 = void 0;
            r3 = Reflect.apply(r7, r1, [r3]);
            r8 = r3.serializableMappingEntries;
            r3 = r8.get;
            r8 = Reflect.apply(r3, r8, [r5]);
            r3 = void 0;
            if (r8 === r3) { block = 164; continue; }
            r9 = r6[0];
            r9 = Reflect.apply(r7, r1, [r9]);
            r9 = r9.serializableMappingFlag;
            r3 = r5;
            if (r8 === r9) { block = 164; continue; }
            r9 = r8.__serializableRef;
            r2 = true;
            r3 = r8;
            if (r9 === r2) { block = 164; continue; }
            r2 = false;
            if (r9 === r2) { block = 128; continue; }
            r6 = r6[1];
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.remoteFunctionBearingFlag;
            r3 = r8;
            if (!(r8 === r6)) { block = 164; continue; }
            r2 = r4[4];
            r0 = H.inc(r2);
            r4[4] = r0;
            r3 = r5;
            block = 164; continue;
          case 128:
            r7 = r8.deref;
            r6 = r4[5];
            r6 = Reflect.apply(r7, r8, [r6]);
            r3 = r6;
            if (r6 === r1) { block = 164; continue; }
            r1 = r4[4];
            r0 = H.inc(r1);
            r4[4] = r0;
            r3 = r6;
          case 164:
            r1 = null;
            if (!(r3 == r1)) { block = 185; continue; }
            r4 = r4[13];
            r0 = 0;
            r1 = false;
            r3 = Reflect.apply(r4, r0, [r5, r1, r0]);
          case 185:
            return r3;
        }
      }
    }, env);
  }

  // F6340 · createSerializableObject
  function make6340(env) {
    return H.capture(function createSerializableObject(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = arg1;
            r7 = r4[0];
            r6 = r4[1];
            r3 = r6[0];
            r1 = void 0;
            r3 = Reflect.apply(r7, r1, [r3]);
            r8 = r3.serializableMappingEntries;
            r3 = r8.get;
            r8 = Reflect.apply(r3, r8, [r5]);
            r3 = void 0;
            if (r8 === r3) { block = 164; continue; }
            r9 = r6[0];
            r9 = Reflect.apply(r7, r1, [r9]);
            r9 = r9.serializableMappingFlag;
            r3 = r5;
            if (r8 === r9) { block = 164; continue; }
            r9 = r8.__serializableRef;
            r2 = true;
            r3 = r8;
            if (r9 === r2) { block = 164; continue; }
            r2 = false;
            if (r9 === r2) { block = 128; continue; }
            r6 = r6[1];
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.remoteFunctionBearingFlag;
            r3 = r8;
            if (!(r8 === r6)) { block = 164; continue; }
            r2 = r4[4];
            r0 = H.inc(r2);
            r4[4] = r0;
            r3 = r5;
            block = 164; continue;
          case 128:
            r7 = r8.deref;
            r6 = r4[5];
            r6 = Reflect.apply(r7, r8, [r6]);
            r3 = r6;
            if (r6 === r1) { block = 164; continue; }
            r1 = r4[4];
            r0 = H.inc(r1);
            r4[4] = r0;
            r3 = r6;
          case 164:
            r1 = null;
            if (!(r3 == r1)) { block = 185; continue; }
            r4 = r4[15];
            r0 = 0;
            r1 = false;
            r3 = Reflect.apply(r4, r0, [r5, r1, r0]);
          case 185:
            return r3;
        }
      }
    }, env);
  }

  // F6341 · createSerializableMap
  function make6341(env) {
    return H.capture(function createSerializableMap(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = arg1;
            r7 = r4[0];
            r6 = r4[1];
            r3 = r6[0];
            r1 = void 0;
            r3 = Reflect.apply(r7, r1, [r3]);
            r8 = r3.serializableMappingEntries;
            r3 = r8.get;
            r8 = Reflect.apply(r3, r8, [r5]);
            r3 = void 0;
            if (r8 === r3) { block = 164; continue; }
            r9 = r6[0];
            r9 = Reflect.apply(r7, r1, [r9]);
            r9 = r9.serializableMappingFlag;
            r3 = r5;
            if (r8 === r9) { block = 164; continue; }
            r9 = r8.__serializableRef;
            r2 = true;
            r3 = r8;
            if (r9 === r2) { block = 164; continue; }
            r2 = false;
            if (r9 === r2) { block = 128; continue; }
            r6 = r6[1];
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.remoteFunctionBearingFlag;
            r3 = r8;
            if (!(r8 === r6)) { block = 164; continue; }
            r2 = r4[4];
            r0 = H.inc(r2);
            r4[4] = r0;
            r3 = r5;
            block = 164; continue;
          case 128:
            r7 = r8.deref;
            r6 = r4[5];
            r6 = Reflect.apply(r7, r8, [r6]);
            r3 = r6;
            if (r6 === r1) { block = 164; continue; }
            r1 = r4[4];
            r0 = H.inc(r1);
            r4[4] = r0;
            r3 = r6;
          case 164:
            r1 = null;
            if (!(r3 == r1)) { block = 181; continue; }
            r4 = r4[16];
            r0 = 0;
            r3 = Reflect.apply(r4, r0, [r5]);
          case 181:
            return r3;
        }
      }
    }, env);
  }

  // F6342 · createSerializableSet
  function make6342(env) {
    return H.capture(function createSerializableSet(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = arg1;
            r7 = r4[0];
            r6 = r4[1];
            r3 = r6[0];
            r1 = void 0;
            r3 = Reflect.apply(r7, r1, [r3]);
            r8 = r3.serializableMappingEntries;
            r3 = r8.get;
            r8 = Reflect.apply(r3, r8, [r5]);
            r3 = void 0;
            if (r8 === r3) { block = 164; continue; }
            r9 = r6[0];
            r9 = Reflect.apply(r7, r1, [r9]);
            r9 = r9.serializableMappingFlag;
            r3 = r5;
            if (r8 === r9) { block = 164; continue; }
            r9 = r8.__serializableRef;
            r2 = true;
            r3 = r8;
            if (r9 === r2) { block = 164; continue; }
            r2 = false;
            if (r9 === r2) { block = 128; continue; }
            r6 = r6[1];
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.remoteFunctionBearingFlag;
            r3 = r8;
            if (!(r8 === r6)) { block = 164; continue; }
            r2 = r4[4];
            r0 = H.inc(r2);
            r4[4] = r0;
            r3 = r5;
            block = 164; continue;
          case 128:
            r7 = r8.deref;
            r6 = r4[5];
            r6 = Reflect.apply(r7, r8, [r6]);
            r3 = r6;
            if (r6 === r1) { block = 164; continue; }
            r1 = r4[4];
            r0 = H.inc(r1);
            r4[4] = r0;
            r3 = r6;
          case 164:
            r1 = null;
            if (!(r3 == r1)) { block = 181; continue; }
            r4 = r4[17];
            r0 = 0;
            r3 = Reflect.apply(r4, r0, [r5]);
          case 181:
            return r3;
        }
      }
    }, env);
  }

  // F6343 · createSerializableError
  function make6343(env) {
    return H.capture(function createSerializableError(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r9 = arg1;
            r8 = r6[0];
            r5 = r6[1];
            r3 = r5[0];
            r1 = void 0;
            r3 = Reflect.apply(r8, r1, [r3]);
            r4 = r3.serializableMappingEntries;
            r3 = r4.get;
            r10 = Reflect.apply(r3, r4, [r9]);
            r3 = void 0;
            if (r10 === r3) { block = 164; continue; }
            r4 = r5[0];
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.serializableMappingFlag;
            r3 = r9;
            if (r10 === r4) { block = 164; continue; }
            r4 = r10.__serializableRef;
            r2 = true;
            r3 = r10;
            if (r4 === r2) { block = 164; continue; }
            r2 = false;
            if (r4 === r2) { block = 128; continue; }
            r4 = r5[1];
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.remoteFunctionBearingFlag;
            r3 = r10;
            if (!(r10 === r4)) { block = 164; continue; }
            r2 = r6[4];
            r0 = H.inc(r2);
            r6[4] = r0;
            r3 = r9;
            block = 164; continue;
          case 128:
            r7 = r10.deref;
            r4 = r6[5];
            r4 = Reflect.apply(r7, r10, [r4]);
            r3 = r4;
            if (r4 === r1) { block = 164; continue; }
            r2 = r6[4];
            r0 = H.inc(r2);
            r6[4] = r0;
            r3 = r4;
          case 164:
            r2 = null;
            if (!(r3 == r2)) { block = 284; continue; }
            r11 = r9.name;
            r10 = r9.message;
            r7 = r9.stack;
            r4 = r5[6];
            r4 = Reflect.apply(r8, r1, [r4]);
            r6 = r4.WorkletsModule;
            r4 = r6.createSerializableError;
            r4 = Reflect.apply(r4, r6, [r11, r10, r7]);
            r6 = r5[0];
            r6 = Reflect.apply(r8, r1, [r6]);
            r7 = r6.serializableMappingEntries;
            r6 = r7.set;
            r6 = Reflect.apply(r6, r7, [r9, r4]);
            r6 = r5[0];
            r6 = Reflect.apply(r8, r1, [r6]);
            r7 = r6.serializableMappingEntries;
            r6 = r7.set;
            r5 = r5[0];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.serializableMappingFlag;
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r3 = r4;
          case 284:
            return r3;
        }
      }
    }, env);
  }

  // F6344 · createSerializableRegExp
  function make6344(env) {
    return H.capture(function createSerializableRegExp(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r9 = arg1;
            r8 = r6[0];
            r5 = r6[1];
            r3 = r5[0];
            r1 = void 0;
            r3 = Reflect.apply(r8, r1, [r3]);
            r4 = r3.serializableMappingEntries;
            r3 = r4.get;
            r10 = Reflect.apply(r3, r4, [r9]);
            r3 = void 0;
            if (r10 === r3) { block = 164; continue; }
            r4 = r5[0];
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.serializableMappingFlag;
            r3 = r9;
            if (r10 === r4) { block = 164; continue; }
            r4 = r10.__serializableRef;
            r2 = true;
            r3 = r10;
            if (r4 === r2) { block = 164; continue; }
            r2 = false;
            if (r4 === r2) { block = 128; continue; }
            r4 = r5[1];
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.remoteFunctionBearingFlag;
            r3 = r10;
            if (!(r10 === r4)) { block = 164; continue; }
            r2 = r6[4];
            r0 = H.inc(r2);
            r6[4] = r0;
            r3 = r9;
            block = 164; continue;
          case 128:
            r7 = r10.deref;
            r4 = r6[5];
            r4 = Reflect.apply(r7, r10, [r4]);
            r3 = r4;
            if (r4 === r1) { block = 164; continue; }
            r2 = r6[4];
            r0 = H.inc(r2);
            r6[4] = r0;
            r3 = r4;
          case 164:
            r2 = null;
            if (!(r3 == r2)) { block = 277; continue; }
            r4 = r5[6];
            r4 = Reflect.apply(r8, r1, [r4]);
            r10 = r4.WorkletsModule;
            r7 = r10.createSerializableRegExp;
            r6 = r9.source;
            r4 = r9.flags;
            r4 = Reflect.apply(r7, r10, [r6, r4]);
            r6 = r5[0];
            r6 = Reflect.apply(r8, r1, [r6]);
            r7 = r6.serializableMappingEntries;
            r6 = r7.set;
            r6 = Reflect.apply(r6, r7, [r9, r4]);
            r6 = r5[0];
            r6 = Reflect.apply(r8, r1, [r6]);
            r7 = r6.serializableMappingEntries;
            r6 = r7.set;
            r5 = r5[0];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.serializableMappingFlag;
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r3 = r4;
          case 277:
            return r3;
        }
      }
    }, env);
  }

  // F6345 · createSerializableArrayBuffer
  function make6345(env) {
    return H.capture(function createSerializableArrayBuffer(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r9 = arg1;
            r8 = r6[0];
            r5 = r6[1];
            r3 = r5[0];
            r1 = void 0;
            r3 = Reflect.apply(r8, r1, [r3]);
            r4 = r3.serializableMappingEntries;
            r3 = r4.get;
            r10 = Reflect.apply(r3, r4, [r9]);
            r3 = void 0;
            if (r10 === r3) { block = 164; continue; }
            r4 = r5[0];
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.serializableMappingFlag;
            r3 = r9;
            if (r10 === r4) { block = 164; continue; }
            r4 = r10.__serializableRef;
            r2 = true;
            r3 = r10;
            if (r4 === r2) { block = 164; continue; }
            r2 = false;
            if (r4 === r2) { block = 128; continue; }
            r4 = r5[1];
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.remoteFunctionBearingFlag;
            r3 = r10;
            if (!(r10 === r4)) { block = 164; continue; }
            r2 = r6[4];
            r0 = H.inc(r2);
            r6[4] = r0;
            r3 = r9;
            block = 164; continue;
          case 128:
            r7 = r10.deref;
            r4 = r6[5];
            r4 = Reflect.apply(r7, r10, [r4]);
            r3 = r4;
            if (r4 === r1) { block = 164; continue; }
            r2 = r6[4];
            r0 = H.inc(r2);
            r6[4] = r0;
            r3 = r4;
          case 164:
            r2 = null;
            if (!(r3 == r2)) { block = 266; continue; }
            r4 = r5[6];
            r4 = Reflect.apply(r8, r1, [r4]);
            r6 = r4.WorkletsModule;
            r4 = r6.createSerializableArrayBuffer;
            r4 = Reflect.apply(r4, r6, [r9]);
            r6 = r5[0];
            r6 = Reflect.apply(r8, r1, [r6]);
            r7 = r6.serializableMappingEntries;
            r6 = r7.set;
            r6 = Reflect.apply(r6, r7, [r9, r4]);
            r6 = r5[0];
            r6 = Reflect.apply(r8, r1, [r6]);
            r7 = r6.serializableMappingEntries;
            r6 = r7.set;
            r5 = r5[0];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.serializableMappingFlag;
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r3 = r4;
          case 266:
            return r3;
        }
      }
    }, env);
  }

  // F6346 · createSerializableArrayBufferView
  function make6346(env) {
    return H.capture(function createSerializableArrayBufferView(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r9 = arg1;
            r8 = r4[0];
            r5 = r4[1];
            r3 = r5[0];
            r1 = void 0;
            r3 = Reflect.apply(r8, r1, [r3]);
            r6 = r3.serializableMappingEntries;
            r3 = r6.get;
            r10 = Reflect.apply(r3, r6, [r9]);
            r3 = void 0;
            if (r10 === r3) { block = 164; continue; }
            r6 = r5[0];
            r6 = Reflect.apply(r8, r1, [r6]);
            r6 = r6.serializableMappingFlag;
            r3 = r9;
            if (r10 === r6) { block = 164; continue; }
            r6 = r10.__serializableRef;
            r2 = true;
            r3 = r10;
            if (r6 === r2) { block = 164; continue; }
            r2 = false;
            if (r6 === r2) { block = 128; continue; }
            r6 = r5[1];
            r6 = Reflect.apply(r8, r1, [r6]);
            r6 = r6.remoteFunctionBearingFlag;
            r3 = r10;
            if (!(r10 === r6)) { block = 164; continue; }
            r2 = r4[4];
            r0 = H.inc(r2);
            r4[4] = r0;
            r3 = r9;
            block = 164; continue;
          case 128:
            r7 = r10.deref;
            r6 = r4[5];
            r6 = Reflect.apply(r7, r10, [r6]);
            r3 = r6;
            if (r6 === r1) { block = 164; continue; }
            r2 = r4[4];
            r0 = H.inc(r2);
            r4[4] = r0;
            r3 = r6;
          case 164:
            r2 = null;
            if (!(r3 == r2)) { block = 390; continue; }
            r6 = r9.constructor;
            r12 = r6.name;
            r6 = r4[7];
            r4 = r6.includes;
            r4 = Reflect.apply(r4, r6, [r12]);
            if (r4) { block = 253; continue; }
            r4 = globalThis;
            r7 = H.globalValue("Error");
            r4 = H.globalValue("HermesInternal");
            r10 = r4.concat;
            r6 = "`.";
            r4 = "[Worklets] Invalid array view name `";
            r16 = Reflect.apply(r10, r4, [r12, r6]);
            r6 = void 0;
            r17 = r6;
            r4 = Reflect.construct(r7, [r16]);
            r4 = H.isObject(r4) ? r4 : r6;
            throw r4;
          case 253:
            r4 = "DataView";
            if (r12 === r4) { block = 268; continue; }
            r11 = r9.length;
            block = 274; continue;
          case 268:
            r11 = r9.byteLength;
          case 274:
            r4 = r5[6];
            r4 = Reflect.apply(r8, r1, [r4]);
            r10 = r4.WorkletsModule;
            r7 = r10.createSerializableArrayBufferView;
            r15 = r9.buffer;
            r14 = r9.byteOffset;
            r17 = r10;
            r16 = r12;
            r13 = r11;
            r4 = Reflect.apply(r7, r17, [r16, r15, r14, r13]);
            r6 = r5[0];
            r6 = Reflect.apply(r8, r1, [r6]);
            r7 = r6.serializableMappingEntries;
            r6 = r7.set;
            r6 = Reflect.apply(r6, r7, [r9, r4]);
            r6 = r5[0];
            r6 = Reflect.apply(r8, r1, [r6]);
            r7 = r6.serializableMappingEntries;
            r6 = r7.set;
            r5 = r5[0];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.serializableMappingFlag;
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r3 = r4;
          case 390:
            return r3;
        }
      }
    }, env);
  }

  // F6347 · createSerializableHostObject
  function make6347(env) {
    return H.capture(function createSerializableHostObject(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r9 = arg1;
            r8 = r6[0];
            r5 = r6[1];
            r3 = r5[0];
            r1 = void 0;
            r3 = Reflect.apply(r8, r1, [r3]);
            r4 = r3.serializableMappingEntries;
            r3 = r4.get;
            r10 = Reflect.apply(r3, r4, [r9]);
            r3 = void 0;
            if (r10 === r3) { block = 164; continue; }
            r4 = r5[0];
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.serializableMappingFlag;
            r3 = r9;
            if (r10 === r4) { block = 164; continue; }
            r4 = r10.__serializableRef;
            r2 = true;
            r3 = r10;
            if (r4 === r2) { block = 164; continue; }
            r2 = false;
            if (r4 === r2) { block = 128; continue; }
            r4 = r5[1];
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.remoteFunctionBearingFlag;
            r3 = r10;
            if (!(r10 === r4)) { block = 164; continue; }
            r2 = r6[4];
            r0 = H.inc(r2);
            r6[4] = r0;
            r3 = r9;
            block = 164; continue;
          case 128:
            r7 = r10.deref;
            r4 = r6[5];
            r4 = Reflect.apply(r7, r10, [r4]);
            r3 = r4;
            if (r4 === r1) { block = 164; continue; }
            r2 = r6[4];
            r0 = H.inc(r2);
            r6[4] = r0;
            r3 = r4;
          case 164:
            r2 = null;
            if (!(r3 == r2)) { block = 266; continue; }
            r4 = r5[6];
            r4 = Reflect.apply(r8, r1, [r4]);
            r6 = r4.WorkletsModule;
            r4 = r6.createSerializableHostObject;
            r4 = Reflect.apply(r4, r6, [r9]);
            r6 = r5[0];
            r6 = Reflect.apply(r8, r1, [r6]);
            r7 = r6.serializableMappingEntries;
            r6 = r7.set;
            r6 = Reflect.apply(r6, r7, [r9, r4]);
            r6 = r5[0];
            r6 = Reflect.apply(r8, r1, [r6]);
            r7 = r6.serializableMappingEntries;
            r6 = r7.set;
            r5 = r5[0];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.serializableMappingFlag;
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r3 = r4;
          case 266:
            return r3;
        }
      }
    }, env);
  }

  // F6348 · createSerializableString
  function make6348(env) {
    return H.capture(function createSerializableString(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_WorkletsModule = value4.WorkletsModule;
      const get_createSerializableString = get_WorkletsModule.createSerializableString;
      const value5 = Reflect.apply(get_createSerializableString, get_WorkletsModule, [arg1]);
      const value6 = value2[0];
      const value7 = value(value6);
      const get_serializableMappingEntries = value7.serializableMappingEntries;
      const get_set = get_serializableMappingEntries.set;
      const value8 = value2[0];
      const value9 = value(value8);
      const get_serializableMappingFlag = value9.serializableMappingFlag;
      Reflect.apply(get_set, get_serializableMappingEntries, [value5, get_serializableMappingFlag]);
      return value5;
    }, env);
  }

  // F6349 · createSerializableNumber
  function make6349(env) {
    return H.capture(function createSerializableNumber(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_WorkletsModule = value4.WorkletsModule;
      const get_createSerializableNumber = get_WorkletsModule.createSerializableNumber;
      const value5 = Reflect.apply(get_createSerializableNumber, get_WorkletsModule, [arg1]);
      const value6 = value2[0];
      const value7 = value(value6);
      const get_serializableMappingEntries = value7.serializableMappingEntries;
      const get_set = get_serializableMappingEntries.set;
      const value8 = value2[0];
      const value9 = value(value8);
      const get_serializableMappingFlag = value9.serializableMappingFlag;
      Reflect.apply(get_set, get_serializableMappingEntries, [value5, get_serializableMappingFlag]);
      return value5;
    }, env);
  }

  // F6350 · createSerializableBoolean
  function make6350(env) {
    return H.capture(function createSerializableBoolean(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_WorkletsModule = value4.WorkletsModule;
      const get_createSerializableBoolean = get_WorkletsModule.createSerializableBoolean;
      const value5 = Reflect.apply(get_createSerializableBoolean, get_WorkletsModule, [arg1]);
      const value6 = value2[0];
      const value7 = value(value6);
      const get_serializableMappingEntries = value7.serializableMappingEntries;
      const get_set = get_serializableMappingEntries.set;
      const value8 = value2[0];
      const value9 = value(value8);
      const get_serializableMappingFlag = value9.serializableMappingFlag;
      Reflect.apply(get_set, get_serializableMappingEntries, [value5, get_serializableMappingFlag]);
      return value5;
    }, env);
  }

  // F6351 · createSerializableBigInt
  function make6351(env) {
    return H.capture(function createSerializableBigInt(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_WorkletsModule = value4.WorkletsModule;
      const get_createSerializableBigInt = get_WorkletsModule.createSerializableBigInt;
      const value5 = Reflect.apply(get_createSerializableBigInt, get_WorkletsModule, [arg1]);
      const value6 = value2[0];
      const value7 = value(value6);
      const get_serializableMappingEntries = value7.serializableMappingEntries;
      const get_set = get_serializableMappingEntries.set;
      const value8 = value2[0];
      const value9 = value(value8);
      const get_serializableMappingFlag = value9.serializableMappingFlag;
      Reflect.apply(get_set, get_serializableMappingEntries, [value5, get_serializableMappingFlag]);
      return value5;
    }, env);
  }

  // F6352 · createSerializableNull
  function make6352(env) {
    return H.capture(function createSerializableNull(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_WorkletsModule = value4.WorkletsModule;
      const get_createSerializableNull = get_WorkletsModule.createSerializableNull;
      const value5 = Reflect.apply(get_createSerializableNull, get_WorkletsModule, []);
      const value6 = value2[0];
      const value7 = value(value6);
      const get_serializableMappingEntries = value7.serializableMappingEntries;
      const get_set = get_serializableMappingEntries.set;
      const value8 = value2[0];
      const value9 = value(value8);
      const get_serializableMappingFlag = value9.serializableMappingFlag;
      Reflect.apply(get_set, get_serializableMappingEntries, [value5, get_serializableMappingFlag]);
      return value5;
    }, env);
  }

  // F6353 · createSerializableUndefined
  function make6353(env) {
    return H.capture(function createSerializableUndefined(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_WorkletsModule = value4.WorkletsModule;
      const get_createSerializableUndefined = get_WorkletsModule.createSerializableUndefined;
      const value5 = Reflect.apply(get_createSerializableUndefined, get_WorkletsModule, []);
      const value6 = value2[0];
      const value7 = value(value6);
      const get_serializableMappingEntries = value7.serializableMappingEntries;
      const get_set = get_serializableMappingEntries.set;
      const value8 = value2[0];
      const value9 = value(value8);
      const get_serializableMappingFlag = value9.serializableMappingFlag;
      Reflect.apply(get_set, get_serializableMappingEntries, [value5, get_serializableMappingFlag]);
      return value5;
    }, env);
  }

  // F6354 · createSerializableWorklet
  function make6354(env) {
    return H.capture(function createSerializableWorklet(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = arg1;
            r7 = r4[0];
            r6 = r4[1];
            r3 = r6[0];
            r1 = void 0;
            r3 = Reflect.apply(r7, r1, [r3]);
            r8 = r3.serializableMappingEntries;
            r3 = r8.get;
            r8 = Reflect.apply(r3, r8, [r5]);
            r3 = void 0;
            if (r8 === r3) { block = 164; continue; }
            r9 = r6[0];
            r9 = Reflect.apply(r7, r1, [r9]);
            r9 = r9.serializableMappingFlag;
            r3 = r5;
            if (r8 === r9) { block = 164; continue; }
            r9 = r8.__serializableRef;
            r2 = true;
            r3 = r8;
            if (r9 === r2) { block = 164; continue; }
            r2 = false;
            if (r9 === r2) { block = 128; continue; }
            r6 = r6[1];
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.remoteFunctionBearingFlag;
            r3 = r8;
            if (!(r8 === r6)) { block = 164; continue; }
            r2 = r4[4];
            r0 = H.inc(r2);
            r4[4] = r0;
            r3 = r5;
            block = 164; continue;
          case 128:
            r7 = r8.deref;
            r6 = r4[5];
            r6 = Reflect.apply(r7, r8, [r6]);
            r3 = r6;
            if (r6 === r1) { block = 164; continue; }
            r1 = r4[4];
            r0 = H.inc(r1);
            r4[4] = r0;
            r3 = r6;
          case 164:
            r1 = null;
            if (!(r3 == r1)) { block = 185; continue; }
            r4 = r4[14];
            r0 = 0;
            r1 = false;
            r3 = Reflect.apply(r4, r0, [r5, r1, r0]);
          case 185:
            return r3;
        }
      }
    }, env);
  }

  // F6355 · createSerializableRemoteFunction
  function make6355(env) {
    return H.capture(function createSerializableRemoteFunction(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r10 = arg1;
            r8 = r6[0];
            r5 = r6[1];
            r3 = r5[0];
            r1 = void 0;
            r3 = Reflect.apply(r8, r1, [r3]);
            r4 = r3.serializableMappingEntries;
            r3 = r4.get;
            r9 = Reflect.apply(r3, r4, [r10]);
            r3 = void 0;
            if (r9 === r3) { block = 164; continue; }
            r4 = r5[0];
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.serializableMappingFlag;
            r3 = r10;
            if (r9 === r4) { block = 164; continue; }
            r4 = r9.__serializableRef;
            r2 = true;
            r3 = r9;
            if (r4 === r2) { block = 164; continue; }
            r2 = false;
            if (r4 === r2) { block = 128; continue; }
            r4 = r5[1];
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.remoteFunctionBearingFlag;
            r3 = r9;
            if (!(r9 === r4)) { block = 164; continue; }
            r2 = r6[4];
            r0 = H.inc(r2);
            r6[4] = r0;
            r3 = r10;
            block = 164; continue;
          case 128:
            r7 = r9.deref;
            r4 = r6[5];
            r4 = Reflect.apply(r7, r9, [r4]);
            r3 = r4;
            if (r4 === r1) { block = 164; continue; }
            r2 = r6[4];
            r0 = H.inc(r2);
            r6[4] = r0;
            r3 = r4;
          case 164:
            r2 = null;
            if (!(r3 == r2)) { block = 324; continue; }
            r4 = r5[6];
            r4 = Reflect.apply(r8, r1, [r4]);
            r7 = r4.WorkletsModule;
            r4 = r7.createSerializableNonWorkletFunction;
            r4 = Reflect.apply(r4, r7, [r10, r1]);
            r2 = r6[4];
            r0 = H.inc(r2);
            r6[4] = r0;
            r6 = globalThis;
            r6 = H.globalValue("globalThis");
            r6 = r6.WeakRef;
            if (!r6) { block = 280; continue; }
            r6 = r5[0];
            r6 = Reflect.apply(r8, r1, [r6]);
            r9 = r6.serializableMappingEntries;
            r7 = r9.set;
            r6 = r5[1];
            r6 = Reflect.apply(r8, r1, [r6]);
            r11 = r6.RemoteFunctionBearingEntry;
            r6 = r11.forRemoteFunction;
            r6 = Reflect.apply(r6, r11, [r4]);
            r6 = Reflect.apply(r7, r9, [r10, r6]);
          case 280:
            r6 = r5[0];
            r6 = Reflect.apply(r8, r1, [r6]);
            r7 = r6.serializableMappingEntries;
            r6 = r7.set;
            r5 = r5[1];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.remoteFunctionBearingFlag;
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r3 = r4;
          case 324:
            return r3;
        }
      }
    }, env);
  }

  // F6356 · registerCustomSerializable
  function make6356(env) {
    return H.capture(function registerCustomSerializable(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = env;
      r5 = H.scope(null);
      r6 = arg1;
      r3 = r6.name;
      r5[0] = r3;
      r4 = r6.determine;
      r3 = r6.pack;
      r8 = r6.unpack;
      r7 = r2[11];
      r9 = r7.some;
      r5 = make20475(r5);
      r5 = Reflect.apply(r9, r7, [r5]);
      if (!(r5)) {
        r5 = r7.push;
        r5 = Reflect.apply(r5, r7, [r6]);
        r6 = r2[0];
        r5 = r2[1];
        r5 = r5[6];
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
        r6 = r5.WorkletsModule;
        r5 = r6.registerCustomSerializable;
        r2 = r2[10];
        r4 = Reflect.apply(r2, r1, [r4]);
        r12 = Reflect.apply(r2, r1, [r3]);
        r11 = Reflect.apply(r2, r1, [r8]);
        r7 = r7.length;
        r0 = 1;
        r10 = r7 - r0;
        r14 = r6;
        r13 = r4;
        r2 = Reflect.apply(r5, r14, [r13, r12, r11, r10]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F6357 · cloneObjectProperties
  function make6357(env) {
    return H.capture(function cloneObjectProperties(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = H.scope(env);
              r0 = arg2;
              r6[0] = r0;
              r0 = arg3;
              r6[1] = r0;
              r5 = void 0;
              r7 = void 0;
              r1 = globalThis;
              r3 = H.globalValue("Object");
              r2 = r3.create;
              r0 = null;
              r0 = Reflect.apply(r2, r3, [r0]);
              r6[2] = r0;
              r4 = make20476(r6);
              r3 = H.globalValue("Object");
              r2 = r3.entries;
              r1 = arg1;
              r1 = Reflect.apply(r2, r3, [r1]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 0;
            case 77:
              handler = -1;
              r8 = r3;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r5) { block = 184; continue; }
              handler = 177;
              r11 = r9;
              r8 = H.begin(r11);
              r9 = r11;
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r9 = r8;
              r9 = r9 === r5;
              r10 = void 0;
              if (r9) { block = 119; continue; }
              r10 = r12;
            case 119:
              handler = 177;
              r6[3] = r10;
              r10 = void 0;
              if (r9) { block = 153; continue; }
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r11 = r8;
              r11 = r11 === r5;
              r10 = void 0;
              r9 = r11;
              if (r11) { block = 153; continue; }
              r10 = r12;
              r9 = r11;
            case 153:
              handler = 177;
              r7 = r10;
              if (r9) { block = 162; continue; }
              H.close(r8, false);
            case 162:
              handler = 177;
              r8 = r7;
              r8 = Reflect.apply(r4, r1, [r8]);
              if (r8) { block = 175; continue; }
              block = 77; continue;
            case 175:
              handler = 177;
              block = 77; continue;
            case 177:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 184:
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

  // F6358 · cloneArray
  function make6358(env) {
    return H.capture(function cloneArray(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r3 = H.scope(env);
      r9 = arg1;
      r11 = arg2;
      r3[0] = r11;
      r4 = arg3;
      r3[1] = r4;
      r1 = r5[4];
      r4 = r9.map;
      r3 = make20477(r3);
      r8 = Reflect.apply(r4, r9, [r3]);
      r7 = r5[0];
      r4 = r5[1];
      r3 = r4[6];
      r0 = void 0;
      r3 = Reflect.apply(r7, r0, [r3]);
      r6 = r3.WorkletsModule;
      r3 = r6.createSerializableArray;
      r3 = Reflect.apply(r3, r6, [r8, r11]);
      r2 = r5[4];
      if (!(!(r2 === r1))) {
        r5 = r4[0];
        r5 = Reflect.apply(r7, r0, [r5]);
        r6 = r5.serializableMappingEntries;
        r5 = r6.set;
        r5 = Reflect.apply(r5, r6, [r9, r3]);
        r5 = r4[0];
        r5 = Reflect.apply(r7, r0, [r5]);
        r8 = r5.serializableMappingEntries;
        r6 = r8.set;
        r5 = r4[0];
        r5 = Reflect.apply(r7, r0, [r5]);
        r5 = r5.serializableMappingFlag;
        r5 = Reflect.apply(r6, r8, [r3, r5]);
      } else {
        r5 = r4[0];
        r5 = Reflect.apply(r7, r0, [r5]);
        r8 = r5.serializableMappingEntries;
        r6 = r8.set;
        r5 = r4[1];
        r5 = Reflect.apply(r7, r0, [r5]);
        r10 = r5.RemoteFunctionBearingEntry;
        r5 = r10.forClone;
        r5 = Reflect.apply(r5, r10, [r3, r11]);
        r5 = Reflect.apply(r6, r8, [r9, r5]);
        r5 = r4[0];
        r5 = Reflect.apply(r7, r0, [r5]);
        r6 = r5.serializableMappingEntries;
        r5 = r6.set;
        r4 = r4[1];
        r4 = Reflect.apply(r7, r0, [r4]);
        r4 = r4.remoteFunctionBearingFlag;
        r4 = Reflect.apply(r5, r6, [r3, r4]);
      }
      return r3;
    }, env);
  }

  // F6359 · cloneWorklet
  function make6359(env) {
    return H.capture(function cloneWorklet(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r10 = arg1;
      r4 = r10.__stackDetails;
      if (r4) {
        r4 = "__stackDetails";
        r1 = delete r10[r4];
      }
      r6 = env;
      r12 = arg2;
      r4 = arg3;
      r3 = r6[4];
      r5 = r6[12];
      r0 = 0;
      r9 = Reflect.apply(r5, r0, [r10, r12, r4]);
      r7 = r6[10];
      r5 = r10.__initData;
      r0 = 1;
      r4 = r4 + r0;
      r2 = true;
      r1 = void 0;
      r4 = Reflect.apply(r7, r1, [r5, r2, r4]);
      r9.__initData = r4;
      r8 = r6[0];
      r5 = r6[1];
      r4 = r5[6];
      r4 = Reflect.apply(r8, r1, [r4]);
      r7 = r4.WorkletsModule;
      r4 = r7.createSerializableWorklet;
      r4 = Reflect.apply(r4, r7, [r9, r2]);
      r2 = r6[4];
      if (!(!(r2 === r3))) {
        r6 = r5[0];
        r6 = Reflect.apply(r8, r1, [r6]);
        r7 = r6.serializableMappingEntries;
        r6 = r7.set;
        r6 = Reflect.apply(r6, r7, [r10, r4]);
        r6 = r5[0];
        r6 = Reflect.apply(r8, r1, [r6]);
        r9 = r6.serializableMappingEntries;
        r7 = r9.set;
        r6 = r5[0];
        r6 = Reflect.apply(r8, r1, [r6]);
        r6 = r6.serializableMappingFlag;
        r6 = Reflect.apply(r7, r9, [r4, r6]);
      } else {
        r6 = r5[0];
        r6 = Reflect.apply(r8, r1, [r6]);
        r9 = r6.serializableMappingEntries;
        r7 = r9.set;
        r6 = r5[1];
        r6 = Reflect.apply(r8, r1, [r6]);
        r11 = r6.RemoteFunctionBearingEntry;
        r6 = r11.forClone;
        r6 = Reflect.apply(r6, r11, [r4, r12]);
        r6 = Reflect.apply(r7, r9, [r10, r6]);
        r6 = r5[0];
        r6 = Reflect.apply(r8, r1, [r6]);
        r7 = r6.serializableMappingEntries;
        r6 = r7.set;
        r5 = r5[1];
        r5 = Reflect.apply(r8, r1, [r5]);
        r5 = r5.remoteFunctionBearingFlag;
        r5 = Reflect.apply(r6, r7, [r4, r5]);
      }
      return r4;
    }, env);
  }

  // F6360 · clonePlainJSObject
  function make6360(env) {
    return H.capture(function clonePlainJSObject(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r6 = env;
      r10 = arg1;
      r12 = arg2;
      r2 = r6[4];
      r5 = r6[12];
      r0 = 0;
      r4 = arg3;
      r9 = Reflect.apply(r5, r0, [r10, r12, r4]);
      r8 = r6[0];
      r5 = r6[1];
      r4 = r5[6];
      r1 = void 0;
      r4 = Reflect.apply(r8, r1, [r4]);
      r7 = r4.WorkletsModule;
      r4 = r7.createSerializableObject;
      r4 = Reflect.apply(r4, r7, [r9, r12, r10]);
      r3 = r6[4];
      if (!(!(r3 === r2))) {
        r6 = r5[0];
        r6 = Reflect.apply(r8, r1, [r6]);
        r7 = r6.serializableMappingEntries;
        r6 = r7.set;
        r6 = Reflect.apply(r6, r7, [r10, r4]);
        r6 = r5[0];
        r6 = Reflect.apply(r8, r1, [r6]);
        r9 = r6.serializableMappingEntries;
        r7 = r9.set;
        r6 = r5[0];
        r6 = Reflect.apply(r8, r1, [r6]);
        r6 = r6.serializableMappingFlag;
        r6 = Reflect.apply(r7, r9, [r4, r6]);
      } else {
        r6 = r5[0];
        r6 = Reflect.apply(r8, r1, [r6]);
        r9 = r6.serializableMappingEntries;
        r7 = r9.set;
        r6 = r5[1];
        r6 = Reflect.apply(r8, r1, [r6]);
        r11 = r6.RemoteFunctionBearingEntry;
        r6 = r11.forClone;
        r6 = Reflect.apply(r6, r11, [r4, r12]);
        r6 = Reflect.apply(r7, r9, [r10, r6]);
        r6 = r5[0];
        r6 = Reflect.apply(r8, r1, [r6]);
        r7 = r6.serializableMappingEntries;
        r6 = r7.set;
        r5 = r5[1];
        r5 = Reflect.apply(r8, r1, [r5]);
        r5 = r5.remoteFunctionBearingFlag;
        r5 = Reflect.apply(r6, r7, [r4, r5]);
      }
      return r4;
    }, env);
  }

  // F6361 · cloneMap
  function make6361(env) {
    return H.capture(function cloneMap(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = H.scope(env);
              r6 = arg1;
              r8 = void 0;
              r11 = void 0;
              r10 = void 0;
              r5 = [];
              r0[0] = r5;
              r4 = [];
              r0[1] = r4;
              r7 = r1[4];
              r9 = make20478(r0);
              r0 = r6.entries;
              r2 = Reflect.apply(r0, r6, []);
              r0 = r2;
              r3 = H.begin(r0);
              r2 = 0;
            case 57:
              handler = -1;
              r12 = r0;
              step = H.next(r3); if (step) { r13 = step.value; } else { r3 = r13 = void 0; };
              r12 = r3;
              if (r12 === r8) { block = 162; continue; }
              handler = 155;
              r15 = r13;
              r12 = H.begin(r15);
              r13 = r15;
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r13 = r12;
              r13 = r13 === r8;
              r14 = void 0;
              if (r13) { block = 99; continue; }
              r14 = r16;
            case 99:
              handler = 155;
              r11 = r14;
              r14 = void 0;
              if (r13) { block = 132; continue; }
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r15 = r12;
              r15 = r15 === r8;
              r14 = void 0;
              r13 = r15;
              if (r15) { block = 132; continue; }
              r14 = r16;
              r13 = r15;
            case 132:
              handler = 155;
              r10 = r14;
              if (r13) { block = 141; continue; }
              H.close(r12, false);
            case 141:
              handler = 155;
              r13 = r11;
              r12 = r10;
              r12 = Reflect.apply(r9, r2, [r13, r12]);
              block = 57; continue;
            case 155:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 162:
              handler = -1;
              r3 = r1[0];
              r0 = r1[1];
              r0 = r0[6];
              r0 = Reflect.apply(r3, r8, [r0]);
              r3 = r0.WorkletsModule;
              r0 = r3.createSerializableMap;
              r0 = Reflect.apply(r0, r3, [r5, r4]);
              r5 = r1[6];
              r3 = r1[4];
              r17 = false;
              r18 = r3 !== r7;
              r21 = 0;
              r20 = r6;
              r19 = r0;
              r3 = Reflect.apply(r5, r21, [r20, r19, r18, r17]);
              r1 = r1[18];
              r1 = Reflect.apply(r1, r2, [r2]);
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

  // F6362 · cloneSet
  function make6362(env) {
    return H.capture(function cloneSet(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = H.scope(env);
              r6 = arg1;
              r4 = [];
              r0[0] = r4;
              r7 = r1[4];
              r8 = make20479(r0);
              r0 = r6;
              r3 = H.begin(r0);
              r2 = 0;
              r5 = void 0;
            case 36:
              handler = -1;
              r9 = r0;
              step = H.next(r3); if (step) { r9 = step.value; } else { r3 = r9 = void 0; };
              r10 = r3;
              if (r10 === r5) { block = 64; continue; }
              handler = 57;
              r9 = Reflect.apply(r8, r2, [r9]);
              block = 36; continue;
            case 57:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 64:
              handler = -1;
              r3 = r1[0];
              r0 = r1[1];
              r0 = r0[6];
              r0 = Reflect.apply(r3, r5, [r0]);
              r3 = r0.WorkletsModule;
              r0 = r3.createSerializableSet;
              r0 = Reflect.apply(r0, r3, [r4]);
              r5 = r1[6];
              r3 = r1[4];
              r11 = false;
              r12 = r3 !== r7;
              r15 = 0;
              r14 = r6;
              r13 = r0;
              r3 = Reflect.apply(r5, r15, [r14, r13, r12, r11]);
              r1 = r1[18];
              r1 = Reflect.apply(r1, r2, [r2]);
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

  // F6363 · freezeObjectInDev
  function make6363(env) {
    return H.capture(function freezeObjectInDev(arg1) {
      "use strict";
      return void 0;
    }, env);
  }

  // F6364 · makeShareable
  function make6364(env) {
    return H.capture(function makeShareable(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r2 = arg1;
      r4 = r5[0];
      r3 = r5[1];
      r6 = r3[0];
      r0 = void 0;
      r6 = Reflect.apply(r4, r0, [r6]);
      r7 = r6.serializableMappingCache;
      r6 = r7.get;
      r6 = Reflect.apply(r6, r7, [r2]);
      if (!(r6)) {
        r5 = r5[10];
        r1 = true;
        r5 = Reflect.apply(r5, r0, [r2, r1]);
        r3 = r3[0];
        r3 = Reflect.apply(r4, r0, [r3]);
        r4 = r3.serializableMappingCache;
        r3 = r4.set;
        r3 = Reflect.apply(r3, r4, [r2, r5]);
        return r2;
      }
      return r2;
    }, env);
  }

  // F20475
  function make20475(env) {
    return H.capture(function fn20475(arg1) {
      "use strict";
      const get_name = arg1.name;
      const value = env[0];
      return get_name === value;
    }, env);
  }

  // F20476 · _loop
  function make20476(env) {
    return H.capture(function _loop(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = r2[3];
            r3 = "__initData";
            if (!(r4 === r3)) { block = 30; continue; }
            r3 = r2[2];
            r3 = r3.__initData;
            r1 = void 0;
            if (!(r3 === r1)) { block = 74; continue; }
          case 30:
            r7 = arg1;
            r3 = r2[2];
            r5 = env.p;
            r6 = r5[10];
            r5 = r2[0];
            r2 = r2[1];
            r0 = 1;
            r2 = r2 + r0;
            r1 = void 0;
            r2 = Reflect.apply(r6, r1, [r7, r5, r2]);
            r3[r4] = r2;
            return r1;
          case 74:
            r0 = 1;
            return r0;
        }
      }
    }, env);
  }

  // F20477
  function make20477(env) {
    return H.capture(function fn20477(arg1, arg2) {
      "use strict";
      const get_p = env.p;
      const value = get_p[10];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3 + 1;
      return value(arg1, value2, value4);
    }, env);
  }

  // F20478 · _loop2
  function make20478(env) {
    return H.capture(function _loop2(arg1, arg2) {
      "use strict";
      const value = env[0];
      const get_push = value.push;
      const get_p = env.p;
      const value2 = get_p[10];
      const value3 = value2(arg1);
      Reflect.apply(get_push, value, [value3]);
      const value4 = env[1];
      const get_push2 = value4.push;
      const value5 = value2(arg2);
      Reflect.apply(get_push2, value4, [value5]);
      return void 0;
    }, env);
  }

  // F20479 · _loop3
  function make20479(env) {
    return H.capture(function _loop3(arg1) {
      "use strict";
      const value = env[0];
      const get_push = value.push;
      const get_p = env.p;
      const value2 = get_p[10];
      const value3 = value2(arg1);
      Reflect.apply(get_push, value, [value3]);
      return void 0;
    }, env);
  }

  // F20480 · isHostObject
  function make20480(env) {
    return H.capture(function isHostObject(arg1) {
      "use strict";
      const value = env[0];
      return value in arg1;
    }, env);
  }

  // F20481 · isSerializableRef
  function make20481(env) {
    return H.capture(function isSerializableRef(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r2 = arg1;
      r0 = typeof r2 === "object";
      if (!(!(typeof r2 === "object"))) {
        r1 = null;
        r0 = r2 !== r1;
      }
      if (r0) {
        r3 = "__serializableRef";
        r0 = r3 in r2;
      }
      if (r0) {
        r2 = r2.__serializableRef;
        r1 = true;
        r0 = r2 === r1;
      }
      return r0;
    }, env);
  }

  // F20482 · isPlainJSObject
  function make20482(env) {
    return H.capture(function isPlainJSObject(arg1) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_getPrototypeOf = global_Object.getPrototypeOf;
      const value = Reflect.apply(get_getPrototypeOf, global_Object, [arg1]);
      const global_Object2 = H.globalValue("Object");
      const get_prototype = global_Object2.prototype;
      return value === get_prototype;
    }, env);
  }

  // F20483 · makeShareableCloneOnUIRecursiveLEGACY
  function make20483(env) {
    return H.capture(function makeShareableCloneOnUIRecursiveLEGACY(arg1) {
      "use strict";
      const scope = H.scope(env);
      const fn_cloneRecursive = make30882(scope);
      scope[0] = fn_cloneRecursive;
      return fn_cloneRecursive(arg1);
    }, env);
  }

  // F30882 · cloneRecursive
  function make30882(env) {
    return H.capture(function cloneRecursive(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r10 = void 0;
              r12 = void 0;
              r11 = void 0;
              if (!(typeof r2 === "object")) { block = 26; continue; }
              r0 = null;
              if (!(r2 === r0)) { block = 278; continue; }
            case 26:
              handler = -1;
              if (typeof r2 === "function") { block = 278; continue; }
              if (typeof r2 === "string") { block = 257; continue; }
              if (typeof r2 === "number") { block = 234; continue; }
              if (typeof r2 === "boolean") { block = 211; continue; }
              if (typeof r2 === "bigint") { block = 188; continue; }
              if (typeof r2 === "symbol") { block = 156; continue; }
              if (r2 === r10) { block = 134; continue; }
              r0 = null;
              if (r2 === r0) { block = 112; continue; }
              r0 = globalThis;
              r0 = H.globalValue("globalThis");
              r1 = r0.__workletsModuleProxy;
              r0 = r1.createSerializableLEGACY;
              r0 = Reflect.apply(r0, r1, [r2, r10]);
              return r0;
            case 112:
              handler = -1;
              r0 = globalThis;
              r1 = H.globalValue("globalThis");
              r0 = r1._createSerializableNull;
              r0 = Reflect.apply(r0, r1, []);
              return r0;
            case 134:
              handler = -1;
              r0 = globalThis;
              r1 = H.globalValue("globalThis");
              r0 = r1._createSerializableUndefined;
              r0 = Reflect.apply(r0, r1, []);
              return r0;
            case 156:
              handler = -1;
              r0 = globalThis;
              r3 = H.globalValue("globalThis");
              r1 = r3._createSerializableString;
              r0 = H.globalValue("String");
              r0 = Reflect.apply(r0, r10, [r2]);
              r0 = Reflect.apply(r1, r3, [r0]);
              return r0;
            case 188:
              handler = -1;
              r0 = globalThis;
              r1 = H.globalValue("globalThis");
              r0 = r1._createSerializableBigInt;
              r0 = Reflect.apply(r0, r1, [r2]);
              return r0;
            case 211:
              handler = -1;
              r0 = globalThis;
              r1 = H.globalValue("globalThis");
              r0 = r1._createSerializableBoolean;
              r0 = Reflect.apply(r0, r1, [r2]);
              return r0;
            case 234:
              handler = -1;
              r0 = globalThis;
              r1 = H.globalValue("globalThis");
              r0 = r1._createSerializableNumber;
              r0 = Reflect.apply(r0, r1, [r2]);
              return r0;
            case 257:
              handler = -1;
              r0 = globalThis;
              r1 = H.globalValue("globalThis");
              r0 = r1._createSerializableString;
              r0 = Reflect.apply(r0, r1, [r2]);
              return r0;
            case 278:
              handler = -1;
              r4 = env.p;
              r0 = r4[0];
              r0 = Reflect.apply(r0, r10, [r2]);
              if (r0) { block = 1259; continue; }
              r0 = r2.__remoteFunction;
              if (r0) { block = 1257; continue; }
              r0 = env;
              r1 = globalThis;
              r5 = H.globalValue("Array");
              r3 = r5.isArray;
              r3 = Reflect.apply(r3, r5, [r2]);
              if (r3) { block = 1222; continue; }
              r3 = r2.__synchronizableRef;
              if (r3) { block = 1201; continue; }
              r3 = r2.__serializableRef;
              if (r3) { block = 1199; continue; }
              r3 = H.scope(env);
              r5 = H.globalValue("Set");
              r5 = r2 instanceof r5;
              if (r5) { block = 1151; continue; }
              r5 = H.globalValue("Error");
              r5 = r2 instanceof r5;
              if (r5) { block = 1108; continue; }
              r5 = H.globalValue("RegExp");
              r5 = r2 instanceof r5;
              if (r5) { block = 1072; continue; }
              r5 = H.globalValue("ArrayBuffer");
              r5 = r2 instanceof r5;
              if (r5) { block = 1047; continue; }
              r6 = H.globalValue("ArrayBuffer");
              r5 = r6.isView;
              r5 = Reflect.apply(r5, r6, [r2]);
              if (r5) { block = 903; continue; }
              r5 = H.globalValue("Map");
              r5 = r2 instanceof r5;
              if (r5) { block = 846; continue; }
              r6 = H.globalValue("Object");
              r5 = r6.getPrototypeOf;
              r6 = Reflect.apply(r5, r6, [r2]);
              r5 = H.globalValue("Object");
              r5 = r5.prototype;
              if (r6 === r5) { block = 576; continue; }
              r5 = H.globalValue("globalThis");
              r5 = r5.__customSerializationRegistry;
              r9 = r5.length;
              r7 = 0;
              r5 = r7 < r9;
              r6 = 1;
              if (!r5) { block = 576; continue; }
            case 526:
              handler = -1;
              r5 = H.globalValue("globalThis");
              r5 = r5.__customSerializationRegistry;
              r5 = r5[r7];
              r8 = r5.determine;
              r5 = r5.pack;
              r13 = Reflect.apply(r8, r10, [r2]);
              r8 = r7;
              if (r13) { block = 806; continue; }
              r7 = r8 + r6;
              if (r7 < r9) { block = 526; continue; }
            case 576:
              handler = -1;
              r6 = r4[2];
              if (!r6) { block = 599; continue; }
              r6 = H.globalValue("Promise");
              r6 = r2 instanceof r6;
              if (r6) { block = 777; continue; }
            case 599:
              handler = -1;
              r9 = H.globalValue("Object");
              r7 = r9.create;
              r6 = null;
              r9 = Reflect.apply(r7, r9, [r6]);
              r7 = H.globalValue("Object");
              r6 = r7.entries;
              r13 = Reflect.apply(r6, r7, [r2]);
              r6 = r13;
              r7 = H.begin(r6);
            case 639:
              handler = -1;
              r13 = r6;
              step = H.next(r7); if (step) { r14 = step.value; } else { r7 = r14 = void 0; };
              r13 = r7;
              if (r13 === r10) { block = 751; continue; }
              handler = 744;
              r16 = r14;
              r13 = H.begin(r16);
              r14 = r16;
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r14 = r13;
              r14 = r14 === r10;
              r15 = void 0;
              if (r14) { block = 681; continue; }
              r15 = r17;
            case 681:
              handler = 744;
              r12 = r15;
              r15 = void 0;
              if (r14) { block = 714; continue; }
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r16 = r13;
              r16 = r16 === r10;
              r15 = void 0;
              r14 = r16;
              if (r16) { block = 714; continue; }
              r15 = r17;
              r14 = r16;
            case 714:
              handler = 744;
              r11 = r15;
              if (r14) { block = 723; continue; }
              H.close(r13, false);
            case 723:
              handler = 744;
              r14 = r12;
              r15 = r0[0];
              r13 = r11;
              r13 = Reflect.apply(r15, r10, [r13]);
              r9[r14] = r13;
              block = 639; continue;
            case 744:
              handler = -1;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 751:
              handler = -1;
              r6 = H.globalValue("globalThis");
              r7 = r6.__workletsModuleProxy;
              r6 = r7.createSerializableLEGACY;
              r6 = Reflect.apply(r6, r7, [r9, r2]);
              return r6;
            case 777:
              handler = -1;
              r9 = H.globalValue("Error");
              r7 = void 0;
              r21 = "[Worklets] Promises cannot be converted to serializable.";
              r22 = r7;
              r6 = Reflect.construct(r9, [r21]);
              r6 = H.isObject(r6) ? r6 : r7;
              throw r6;
            case 806:
              handler = -1;
              r9 = Reflect.apply(r5, r10, [r2]);
              r5 = H.globalValue("globalThis");
              r7 = r5.__workletsModuleProxy;
              r6 = r7.createCustomSerializable;
              r5 = r0[0];
              r5 = Reflect.apply(r5, r10, [r9]);
              r5 = Reflect.apply(r6, r7, [r5, r8]);
              return r5;
            case 846:
              handler = -1;
              r8 = [];
              r3[1] = r8;
              r7 = [];
              r3[2] = r7;
              r6 = r2.forEach;
              r5 = make36058(r3);
              r5 = Reflect.apply(r6, r2, [r5]);
              r5 = H.globalValue("globalThis");
              r6 = r5.__workletsModuleProxy;
              r5 = r6.createSerializableMap;
              r5 = Reflect.apply(r5, r6, [r8, r7]);
              return r5;
            case 903:
              handler = -1;
              r5 = r2.constructor;
              r9 = r5.name;
              r5 = r4[1];
              r4 = r5.includes;
              r4 = Reflect.apply(r4, r5, [r9]);
              if (r4) { block = 981; continue; }
              r6 = H.globalValue("Error");
              r4 = H.globalValue("HermesInternal");
              r7 = r4.concat;
              r5 = "`.";
              r4 = "[Worklets] Invalid array view name `";
              r21 = Reflect.apply(r7, r4, [r9, r5]);
              r5 = void 0;
              r22 = r5;
              r4 = Reflect.construct(r6, [r21]);
              r4 = H.isObject(r4) ? r4 : r5;
              throw r4;
            case 981:
              handler = -1;
              r4 = "DataView";
              if (r9 === r4) { block = 996; continue; }
              r8 = r2.length;
              block = 1002; continue;
            case 996:
              handler = -1;
              r8 = r2.byteLength;
            case 1002:
              handler = -1;
              r4 = H.globalValue("globalThis");
              r7 = r4.__workletsModuleProxy;
              r6 = r7.createSerializableArrayBufferView;
              r20 = r2.buffer;
              r19 = r2.byteOffset;
              r22 = r7;
              r21 = r9;
              r18 = r8;
              r4 = Reflect.apply(r6, r22, [r21, r20, r19, r18]);
              return r4;
            case 1047:
              handler = -1;
              r4 = H.globalValue("globalThis");
              r5 = r4.__workletsModuleProxy;
              r4 = r5.createSerializableArrayBuffer;
              r4 = Reflect.apply(r4, r5, [r2]);
              return r4;
            case 1072:
              handler = -1;
              r4 = H.globalValue("globalThis");
              r7 = r4.__workletsModuleProxy;
              r6 = r7.createSerializableRegExp;
              r5 = r2.source;
              r4 = r2.flags;
              r4 = Reflect.apply(r6, r7, [r5, r4]);
              return r4;
            case 1108:
              handler = -1;
              r8 = r2.name;
              r7 = r2.message;
              r6 = r2.stack;
              r4 = H.globalValue("globalThis");
              r5 = r4.__workletsModuleProxy;
              r4 = r5.createSerializableError;
              r4 = Reflect.apply(r4, r5, [r8, r7, r6]);
              return r4;
            case 1151:
              handler = -1;
              r5 = [];
              r3[0] = r5;
              r4 = r2.forEach;
              r3 = make36057(r3);
              r3 = Reflect.apply(r4, r2, [r3]);
              r3 = H.globalValue("globalThis");
              r4 = r3.__workletsModuleProxy;
              r3 = r4.createSerializableSet;
              r3 = Reflect.apply(r3, r4, [r5]);
              return r3;
            case 1199:
              handler = -1;
              return r2;
            case 1201:
              handler = -1;
              r4 = H.globalValue("globalThis");
              r3 = r4._createSerializableSynchronizable;
              r3 = Reflect.apply(r3, r4, [r2]);
              return r3;
            case 1222:
              handler = -1;
              r3 = H.globalValue("globalThis");
              r1 = r3._createSerializableArray;
              r4 = r2.map;
              r0 = r0[0];
              r0 = Reflect.apply(r4, r2, [r0]);
              r0 = Reflect.apply(r1, r3, [r0]);
              return r0;
            case 1257:
              handler = -1;
              return r2;
            case 1259:
              handler = -1;
              r0 = globalThis;
              r1 = H.globalValue("globalThis");
              r0 = r1._createSerializableHostObject;
              r0 = Reflect.apply(r0, r1, [r2]);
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

  // F36057
  function make36057(env) {
    return H.capture(function fn36057(arg1) {
      "use strict";
      const value = env[0];
      const get_push = value.push;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = value2(arg1);
      Reflect.apply(get_push, value, [value3]);
      return void 0;
    }, env);
  }

  // F36058
  function make36058(env) {
    return H.capture(function fn36058(arg1, arg2) {
      "use strict";
      const value = env[1];
      const get_push = value.push;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = value2(arg2);
      Reflect.apply(get_push, value, [value3]);
      const value4 = env[2];
      const get_push2 = value4.push;
      const value5 = value2(arg1);
      Reflect.apply(get_push2, value4, [value5]);
      return void 0;
    }, env);
  }

  return make675(void 0);
};
