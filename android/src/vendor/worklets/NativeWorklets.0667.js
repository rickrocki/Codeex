// Metro 667 · NativeWorklets
module.exports = function(H) {
  // F668
  function make668(env) {
    return H.capture(function module667(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r2.WorkletsModule = r0;
      r1 = Symbol("#workletsModuleProxy");
      r3[2] = r1;
      r1 = Symbol("#serializableUndefined");
      r3[3] = r1;
      r1 = Symbol("#serializableNull");
      r3[4] = r1;
      r1 = Symbol("#serializableTrue");
      r3[5] = r1;
      r1 = Symbol("#serializableFalse");
      r3[6] = r1;
      r1 = make6283(r3); r4 = r1.prototype;
      r5 = r4;
      r6 = "createSerializableImport";
      r4 = make6284(r3);
      H.own(r5, r6, r4, false);
      r6 = "createSerializableString";
      r4 = make6285(r3);
      H.own(r5, r6, r4, false);
      r6 = "createSerializableNumber";
      r4 = make6286(r3);
      H.own(r5, r6, r4, false);
      r6 = "createSerializableBoolean";
      r4 = make6287(r3);
      H.own(r5, r6, r4, false);
      r6 = "createSerializableBigInt";
      r4 = make6288(r3);
      H.own(r5, r6, r4, false);
      r6 = "createSerializableUndefined";
      r4 = make6289(r3);
      H.own(r5, r6, r4, false);
      r6 = "createSerializableNull";
      r4 = make6290(r3);
      H.own(r5, r6, r4, false);
      r6 = "createSerializableTurboModuleLike";
      r4 = make6291(r3);
      H.own(r5, r6, r4, false);
      r6 = "createSerializableObject";
      r4 = make6292(r3);
      H.own(r5, r6, r4, false);
      r6 = "createSerializableHostObject";
      r4 = make6293(r3);
      H.own(r5, r6, r4, false);
      r6 = "createSerializableArray";
      r4 = make6294(r3);
      H.own(r5, r6, r4, false);
      r6 = "createSerializableArrayBuffer";
      r4 = make6295(r3);
      H.own(r5, r6, r4, false);
      r6 = "createSerializableMap";
      r4 = make6296(r3);
      H.own(r5, r6, r4, false);
      r6 = "createSerializableSet";
      r4 = make6297(r3);
      H.own(r5, r6, r4, false);
      r6 = "createSerializableError";
      r4 = make6298(r3);
      H.own(r5, r6, r4, false);
      r6 = "createSerializableRegExp";
      r4 = make6299(r3);
      H.own(r5, r6, r4, false);
      r6 = "createSerializableArrayBufferView";
      r4 = make6300(r3);
      H.own(r5, r6, r4, false);
      r6 = "createSerializableNonWorkletFunction";
      r4 = make6301(r3);
      H.own(r5, r6, r4, false);
      r6 = "createSerializableWorklet";
      r4 = make6302(r3);
      H.own(r5, r6, r4, false);
      r6 = "makeWeakSerializableRef";
      r4 = make6303(r3);
      H.own(r5, r6, r4, false);
      r6 = "derefWeakSerializableRef";
      r4 = make6304(r3);
      H.own(r5, r6, r4, false);
      r6 = "createCustomSerializable";
      r4 = make6305(r3);
      H.own(r5, r6, r4, false);
      r6 = "registerCustomSerializable";
      r4 = make6306(r3);
      H.own(r5, r6, r4, false);
      r6 = "createShareable";
      r4 = make6307(r3);
      H.own(r5, r6, r4, false);
      r6 = "scheduleOnRN";
      r4 = make6308(r3);
      H.own(r5, r6, r4, false);
      r6 = "runOnRNSync";
      r4 = make6309(r3);
      H.own(r5, r6, r4, false);
      r6 = "scheduleOnUI";
      r4 = make6310(r3);
      H.own(r5, r6, r4, false);
      r6 = "runOnUISync";
      r4 = make6311(r3);
      H.own(r5, r6, r4, false);
      r6 = "createWorkletRuntime";
      r4 = make6312(r3);
      H.own(r5, r6, r4, false);
      r6 = "scheduleOnRuntime";
      r4 = make6313(r3);
      H.own(r5, r6, r4, false);
      r6 = "scheduleOnRuntimeWithId";
      r4 = make6314(r3);
      H.own(r5, r6, r4, false);
      r6 = "abortWorkletRuntime";
      r4 = make6315(r3);
      H.own(r5, r6, r4, false);
      r6 = "runOnRuntimeSync";
      r4 = make6316(r3);
      H.own(r5, r6, r4, false);
      r6 = "runOnRuntimeSyncWithId";
      r4 = make6317(r3);
      H.own(r5, r6, r4, false);
      r6 = "handlePromise";
      r4 = make6318(r3);
      H.own(r5, r6, r4, false);
      r6 = "createSynchronizable";
      r4 = make6319(r3);
      H.own(r5, r6, r4, false);
      r6 = "synchronizableGetDirty";
      r4 = make6320(r3);
      H.own(r5, r6, r4, false);
      r6 = "synchronizableGetBlocking";
      r4 = make6321(r3);
      H.own(r5, r6, r4, false);
      r6 = "synchronizableSetBlocking";
      r4 = make6322(r3);
      H.own(r5, r6, r4, false);
      r6 = "synchronizableSetDirty";
      r4 = make6323(r3);
      H.own(r5, r6, r4, false);
      r6 = "synchronizableLock";
      r4 = make6324(r3);
      H.own(r5, r6, r4, false);
      r6 = "synchronizableUnlock";
      r4 = make6325(r3);
      H.own(r5, r6, r4, false);
      r6 = "reportFatalErrorOnJS";
      r4 = make6326(r3);
      H.own(r5, r6, r4, false);
      r6 = "getStaticFeatureFlag";
      r4 = make6327(r3);
      H.own(r5, r6, r4, false);
      r6 = "setDynamicFeatureFlag";
      r4 = make6328(r3);
      H.own(r5, r6, r4, false);
      r6 = "isRuntimeAlive";
      r4 = make6329(r3);
      H.own(r5, r6, r4, false);
      r6 = "getCurrentThreadId";
      r4 = make6330(r3);
      H.own(r5, r6, r4, false);
      r6 = "getUIRuntimeHolder";
      r4 = make6331(r3);
      H.own(r5, r6, r4, false);
      r6 = "getUISchedulerHolder";
      r4 = make6332(r3);
      H.own(r5, r6, r4, false);
      r4 = "toggleSlowAnimationsOnUIRuntime";
      r3 = make6333(r3);
      H.own(r5, r4, r3, false);
      r10 = void 0;
      r1 = Reflect.construct(r1, []);
      r2.WorkletsModule = r1;
      return r0;
    }, env);
  }

  // F6283 · NativeWorklets
  function make6283(env) {
    return H.capture(function NativeWorklets() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65;
      r3 = env;
      r4 = new.target;
      r4 = r4.prototype;
      r4 = H.objectOf(r4);
      r5 = r3[2];
      r0 = r5 in r4;
      if (!(r0)) {
        r0 = void 0;
        H.own(r4, r5, r0, false);
        r9 = r3[3];
        H.own(r4, r9, r0, false);
        r10 = r3[4];
        H.own(r4, r10, r0, false);
        r8 = r3[5];
        H.own(r4, r8, r0, false);
        r6 = r3[6];
        H.own(r4, r6, r0, false);
        r11 = r3[0];
        r7 = r3[1];
        r3 = r7[0];
        r3 = Reflect.apply(r11, r0, [r3]);
        r3 = r3.isBundleModeEnabled;
        r12 = Reflect.apply(r3, r0, []);
        r3 = globalThis;
        r14 = H.globalValue("globalThis");
        r13 = r7[1];
        r13 = Reflect.apply(r11, r0, [r13]);
        r13 = r13.jsVersion;
        r14._WORKLETS_VERSION_JS = r13;
        r13 = r7[2];
        r13 = Reflect.apply(r11, r0, [r13]);
        r13 = r13.isRNRuntime;
        r13 = Reflect.apply(r13, r0, []);
        r14 = H.globalValue("globalThis");
        r14 = r14.__workletsModuleProxy;
        if (!(!(r14 === r0))) {
          if (r13) {
            r13 = r7[3];
            r13 = Reflect.apply(r11, r0, [r13]);
            r14 = r13.WorkletsTurboModule;
            r2 = null;
            if (!(r14 == r2)) {
              r13 = r14.installTurboModule;
              r13 = Reflect.apply(r13, r14, [r12]);
            }
            if (!(r12)) {
              r12 = H.globalValue("globalThis");
              r19 = r12.__workletsModuleProxy;
              r12 = r7[4];
              r12 = Reflect.apply(r11, r0, [r12]);
              r12 = r12.installValueUnpacker;
              r17 = r12.__initData;
              r12 = r7[5];
              r12 = Reflect.apply(r11, r0, [r12]);
              r12 = r12.installSynchronizableUnpacker;
              r16 = r12.__initData;
              r12 = r7[6];
              r12 = Reflect.apply(r11, r0, [r12]);
              r12 = r12.installCustomSerializableUnpacker;
              r15 = r12.__initData;
              r12 = r7[7];
              r12 = Reflect.apply(r11, r0, [r12]);
              r12 = r12.installShareableHostUnpacker;
              r14 = r12.__initData;
              r12 = r7[8];
              r12 = Reflect.apply(r11, r0, [r12]);
              r12 = r12.installShareableGuestUnpacker;
              r13 = r12.__initData;
              r12 = r7[9];
              r12 = Reflect.apply(r11, r0, [r12]);
              r12 = r12.installRemoteFunctionUnpacker;
              r12 = r12.__initData;
              r18 = r17.bytecode;
              if (!(!(r18 === r0))) {
                r37 = r19.loadUnpackersWithCode;
                r36 = r17.code;
                r35 = r17.location;
                if (!(!(r35 == r2))) {
                  r35 = "";
                }
                r34 = r17.sourceMap;
                if (!(!(r34 == r2))) {
                  r34 = "";
                }
                r33 = r16.code;
                r32 = r16.location;
                if (!(!(r32 == r2))) {
                  r32 = "";
                }
                r31 = r16.sourceMap;
                if (!(!(r31 == r2))) {
                  r31 = "";
                }
                r30 = r15.code;
                r29 = r15.location;
                if (!(!(r29 == r2))) {
                  r29 = "";
                }
                r28 = r15.sourceMap;
                if (!(!(r28 == r2))) {
                  r28 = "";
                }
                r27 = r14.code;
                r26 = r14.location;
                if (!(!(r26 == r2))) {
                  r26 = "";
                }
                r25 = r14.sourceMap;
                if (!(!(r25 == r2))) {
                  r25 = "";
                }
                r24 = r13.code;
                r23 = r13.location;
                if (!(!(r23 == r2))) {
                  r23 = "";
                }
                r22 = r13.sourceMap;
                if (!(!(r22 == r2))) {
                  r22 = "";
                }
                r21 = r12.code;
                r20 = r12.location;
                if (!(!(r20 == r2))) {
                  r20 = "";
                }
                r18 = r12.sourceMap;
                if (!(!(r18 == r2))) {
                  r18 = "";
                }
                r39 = false;
                r58 = r19;
                r57 = r36;
                r56 = r35;
                r55 = r34;
                r54 = r33;
                r53 = r32;
                r52 = r31;
                r51 = r30;
                r50 = r29;
                r49 = r28;
                r48 = r27;
                r47 = r26;
                r46 = r25;
                r45 = r24;
                r44 = r23;
                r43 = r22;
                r42 = r21;
                r41 = r20;
                r40 = r18;
                r18 = Reflect.apply(r37, r58, [r57, r56, r55, r54, r53, r52, r51, r50, r49, r48, r47, r46, r45, r44, r43, r42, r41, r40, r39]);
              } else {
                r18 = r19.loadUnpackersWithBytecode;
                r57 = r17.bytecode;
                r56 = r16.bytecode;
                r55 = r15.bytecode;
                r54 = r14.bytecode;
                r53 = r13.bytecode;
                r52 = r12.bytecode;
                r58 = r19;
                r12 = Reflect.apply(r18, r58, [r57, r56, r55, r54, r53, r52]);
              }
            }
            r7 = r7[3];
            r7 = Reflect.apply(r11, r0, [r7]);
            r11 = r7.WorkletsTurboModule;
            if (!(r11 == r2)) {
              r7 = r11.start;
              r7 = Reflect.apply(r7, r11, []);
            }
          }
        }
        r7 = H.globalValue("globalThis");
        r7 = r7.__workletsModuleProxy;
        if (!(r7 === r0)) {
          r7 = H.globalValue("globalThis");
          r7 = r7.__workletsModuleProxy;
          H.setPrivate(r4, r5, r7);
          r11 = H.readPrivate(r4, r5);
          r7 = r11.createSerializableNull;
          r7 = Reflect.apply(r7, r11, []);
          H.setPrivate(r4, r10, r7);
          r10 = H.readPrivate(r4, r5);
          r7 = r10.createSerializableUndefined;
          r7 = Reflect.apply(r7, r10, []);
          H.setPrivate(r4, r9, r7);
          r9 = H.readPrivate(r4, r5);
          r7 = r9.createSerializableBoolean;
          r0 = true;
          r7 = Reflect.apply(r7, r9, [r0]);
          H.setPrivate(r4, r8, r7);
          r7 = H.readPrivate(r4, r5);
          r5 = r7.createSerializableBoolean;
          r0 = false;
          r5 = Reflect.apply(r5, r7, [r0]);
          H.setPrivate(r4, r6, r5);
          return r4;
        }
        r5 = H.globalValue("Error");
        r4 = void 0;
        r57 = "[Worklets] Native part of Worklets doesn't seem to be initialized.\nSee https://docs.swmansion.com/react-native-worklets/docs/guides/troubleshooting#native-part-of-worklets-doesnt-seem-to-be-initialized for more details.";
        r58 = r4;
        r3 = Reflect.construct(r5, [r57]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      r57 = "Cannot initialize private field twice.";
      r3 = H.invalid(r57);
    }, env);
  }

  // F6284 · createSerializableImport
  function make6284(env) {
    return H.capture(function createSerializableImport(arg1, arg2) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_createSerializableImport = value2.createSerializableImport;
      return Reflect.apply(get_createSerializableImport, value2, [arg1, arg2]);
    }, env);
  }

  // F6285 · createSerializableString
  function make6285(env) {
    return H.capture(function createSerializableString(arg1) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_createSerializableString = value2.createSerializableString;
      return Reflect.apply(get_createSerializableString, value2, [arg1]);
    }, env);
  }

  // F6286 · createSerializableNumber
  function make6286(env) {
    return H.capture(function createSerializableNumber(arg1) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_createSerializableNumber = value2.createSerializableNumber;
      return Reflect.apply(get_createSerializableNumber, value2, [arg1]);
    }, env);
  }

  // F6287 · createSerializableBoolean
  function make6287(env) {
    return H.capture(function createSerializableBoolean(arg1) {
      "use strict";
      var r0, r1, r2;
      r2 = this;
      r1 = env;
      r0 = arg1;
      if (!(r0)) {
        r0 = r1[6];
        r0 = H.readPrivate(r2, r0);
      } else {
        r1 = r1[5];
        r0 = H.readPrivate(r2, r1);
      }
      return r0;
    }, env);
  }

  // F6288 · createSerializableBigInt
  function make6288(env) {
    return H.capture(function createSerializableBigInt(arg1) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_createSerializableBigInt = value2.createSerializableBigInt;
      return Reflect.apply(get_createSerializableBigInt, value2, [arg1]);
    }, env);
  }

  // F6289 · createSerializableUndefined
  function make6289(env) {
    return H.capture(function createSerializableUndefined() {
      "use strict";
      const value = env[3];
      return H.readPrivate(this, value);
    }, env);
  }

  // F6290 · createSerializableNull
  function make6290(env) {
    return H.capture(function createSerializableNull() {
      "use strict";
      const value = env[4];
      return H.readPrivate(this, value);
    }, env);
  }

  // F6291 · createSerializableTurboModuleLike
  function make6291(env) {
    return H.capture(function createSerializableTurboModuleLike(arg1, arg2) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_createSerializableTurboModuleLike = value2.createSerializableTurboModuleLike;
      return Reflect.apply(get_createSerializableTurboModuleLike, value2, [arg1, arg2]);
    }, env);
  }

  // F6292 · createSerializableObject
  function make6292(env) {
    return H.capture(function createSerializableObject(arg1, arg2, arg3) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_createSerializableObject = value2.createSerializableObject;
      return Reflect.apply(get_createSerializableObject, value2, [arg1, arg2, arg3]);
    }, env);
  }

  // F6293 · createSerializableHostObject
  function make6293(env) {
    return H.capture(function createSerializableHostObject(arg1) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_createSerializableHostObject = value2.createSerializableHostObject;
      return Reflect.apply(get_createSerializableHostObject, value2, [arg1]);
    }, env);
  }

  // F6294 · createSerializableArray
  function make6294(env) {
    return H.capture(function createSerializableArray(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = false;
      }
      r2 = this;
      r1 = env;
      r3 = arg1;
      r1 = r1[2];
      r2 = H.readPrivate(r2, r1);
      r1 = r2.createSerializableArray;
      r1 = Reflect.apply(r1, r2, [r3, r4]);
      return r1;
    }, env);
  }

  // F6295 · createSerializableArrayBuffer
  function make6295(env) {
    return H.capture(function createSerializableArrayBuffer(arg1) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_createSerializableArrayBuffer = value2.createSerializableArrayBuffer;
      return Reflect.apply(get_createSerializableArrayBuffer, value2, [arg1]);
    }, env);
  }

  // F6296 · createSerializableMap
  function make6296(env) {
    return H.capture(function createSerializableMap(arg1, arg2) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_createSerializableMap = value2.createSerializableMap;
      return Reflect.apply(get_createSerializableMap, value2, [arg1, arg2]);
    }, env);
  }

  // F6297 · createSerializableSet
  function make6297(env) {
    return H.capture(function createSerializableSet(arg1) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_createSerializableSet = value2.createSerializableSet;
      return Reflect.apply(get_createSerializableSet, value2, [arg1]);
    }, env);
  }

  // F6298 · createSerializableError
  function make6298(env) {
    return H.capture(function createSerializableError(arg1, arg2, arg3) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_createSerializableError = value2.createSerializableError;
      return Reflect.apply(get_createSerializableError, value2, [arg1, arg2, arg3]);
    }, env);
  }

  // F6299 · createSerializableRegExp
  function make6299(env) {
    return H.capture(function createSerializableRegExp(arg1, arg2) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_createSerializableRegExp = value2.createSerializableRegExp;
      return Reflect.apply(get_createSerializableRegExp, value2, [arg1, arg2]);
    }, env);
  }

  // F6300 · createSerializableArrayBufferView
  function make6300(env) {
    return H.capture(function createSerializableArrayBufferView(arg1, arg2, arg3, arg4) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_createSerializableArrayBufferView = value2.createSerializableArrayBufferView;
      return Reflect.apply(get_createSerializableArrayBufferView, value2, [arg1, arg2, arg3, arg4]);
    }, env);
  }

  // F6301 · createSerializableNonWorkletFunction
  function make6301(env) {
    return H.capture(function createSerializableNonWorkletFunction(arg1, arg2) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_createSerializableNonWorkletFunction = value2.createSerializableNonWorkletFunction;
      return Reflect.apply(get_createSerializableNonWorkletFunction, value2, [arg1, arg2]);
    }, env);
  }

  // F6302 · createSerializableWorklet
  function make6302(env) {
    return H.capture(function createSerializableWorklet(arg1, arg2) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_createSerializableWorklet = value2.createSerializableWorklet;
      return Reflect.apply(get_createSerializableWorklet, value2, [arg1, arg2]);
    }, env);
  }

  // F6303 · makeWeakSerializableRef
  function make6303(env) {
    return H.capture(function makeWeakSerializableRef(arg1) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_makeWeakSerializableRef = value2.makeWeakSerializableRef;
      return Reflect.apply(get_makeWeakSerializableRef, value2, [arg1]);
    }, env);
  }

  // F6304 · derefWeakSerializableRef
  function make6304(env) {
    return H.capture(function derefWeakSerializableRef(arg1) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_derefWeakSerializableRef = value2.derefWeakSerializableRef;
      return Reflect.apply(get_derefWeakSerializableRef, value2, [arg1]);
    }, env);
  }

  // F6305 · createCustomSerializable
  function make6305(env) {
    return H.capture(function createCustomSerializable(arg1, arg2) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_createCustomSerializable = value2.createCustomSerializable;
      return Reflect.apply(get_createCustomSerializable, value2, [arg1, arg2]);
    }, env);
  }

  // F6306 · registerCustomSerializable
  function make6306(env) {
    return H.capture(function registerCustomSerializable(arg1, arg2, arg3, arg4) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_registerCustomSerializable = value2.registerCustomSerializable;
      Reflect.apply(get_registerCustomSerializable, value2, [arg1, arg2, arg3, arg4]);
      return void 0;
    }, env);
  }

  // F6307 · createShareable
  function make6307(env) {
    return H.capture(function createShareable(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_createShareable = value2.createShareable;
      return Reflect.apply(get_createShareable, value2, [arg1, arg2, arg3, arg4, arg5]);
    }, env);
  }

  // F6308 · scheduleOnRN
  function make6308(env) {
    return H.capture(function scheduleOnRN(arg1, arg2, arg3) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_scheduleOnRN = value2.scheduleOnRN;
      Reflect.apply(get_scheduleOnRN, value2, [arg1, arg2, arg3]);
      return void 0;
    }, env);
  }

  // F6309 · runOnRNSync
  function make6309(env) {
    return H.capture(function runOnRNSync(arg1, arg2, arg3) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_runOnRNSync = value2.runOnRNSync;
      return Reflect.apply(get_runOnRNSync, value2, [arg1, arg2, arg3]);
    }, env);
  }

  // F6310 · scheduleOnUI
  function make6310(env) {
    return H.capture(function scheduleOnUI(arg1, arg2, arg3) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_scheduleOnUI = value2.scheduleOnUI;
      return Reflect.apply(get_scheduleOnUI, value2, [arg1, arg2, arg3]);
    }, env);
  }

  // F6311 · runOnUISync
  function make6311(env) {
    return H.capture(function runOnUISync(arg1, arg2) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_runOnUISync = value2.runOnUISync;
      return Reflect.apply(get_runOnUISync, value2, [arg1, arg2]);
    }, env);
  }

  // F6312 · createWorkletRuntime
  function make6312(env) {
    return H.capture(function createWorkletRuntime(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_createWorkletRuntime = value2.createWorkletRuntime;
      return Reflect.apply(get_createWorkletRuntime, value2, [arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8]);
    }, env);
  }

  // F6313 · scheduleOnRuntime
  function make6313(env) {
    return H.capture(function scheduleOnRuntime(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_scheduleOnRuntime = value2.scheduleOnRuntime;
      return Reflect.apply(get_scheduleOnRuntime, value2, [arg1, arg2, arg3, arg4, arg5]);
    }, env);
  }

  // F6314 · scheduleOnRuntimeWithId
  function make6314(env) {
    return H.capture(function scheduleOnRuntimeWithId(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_scheduleOnRuntimeWithId = value2.scheduleOnRuntimeWithId;
      return Reflect.apply(get_scheduleOnRuntimeWithId, value2, [arg1, arg2, arg3, arg4, arg5]);
    }, env);
  }

  // F6315 · abortWorkletRuntime
  function make6315(env) {
    return H.capture(function abortWorkletRuntime(arg1) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_abortWorkletRuntime = value2.abortWorkletRuntime;
      return Reflect.apply(get_abortWorkletRuntime, value2, [arg1]);
    }, env);
  }

  // F6316 · runOnRuntimeSync
  function make6316(env) {
    return H.capture(function runOnRuntimeSync(arg1, arg2, arg3) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_runOnRuntimeSync = value2.runOnRuntimeSync;
      return Reflect.apply(get_runOnRuntimeSync, value2, [arg1, arg2, arg3]);
    }, env);
  }

  // F6317 · runOnRuntimeSyncWithId
  function make6317(env) {
    return H.capture(function runOnRuntimeSyncWithId(arg1, arg2, arg3) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_runOnRuntimeSyncWithId = value2.runOnRuntimeSyncWithId;
      return Reflect.apply(get_runOnRuntimeSyncWithId, value2, [arg1, arg2, arg3]);
    }, env);
  }

  // F6318 · handlePromise
  function make6318(env) {
    return H.capture(function handlePromise(arg1, arg2) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_handlePromise = value2.handlePromise;
      return Reflect.apply(get_handlePromise, value2, [arg1, arg2]);
    }, env);
  }

  // F6319 · createSynchronizable
  function make6319(env) {
    return H.capture(function createSynchronizable(arg1, arg2) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_createSynchronizable = value2.createSynchronizable;
      return Reflect.apply(get_createSynchronizable, value2, [arg1, arg2]);
    }, env);
  }

  // F6320 · synchronizableGetDirty
  function make6320(env) {
    return H.capture(function synchronizableGetDirty(arg1) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_synchronizableGetDirty = value2.synchronizableGetDirty;
      return Reflect.apply(get_synchronizableGetDirty, value2, [arg1]);
    }, env);
  }

  // F6321 · synchronizableGetBlocking
  function make6321(env) {
    return H.capture(function synchronizableGetBlocking(arg1) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_synchronizableGetBlocking = value2.synchronizableGetBlocking;
      return Reflect.apply(get_synchronizableGetBlocking, value2, [arg1]);
    }, env);
  }

  // F6322 · synchronizableSetBlocking
  function make6322(env) {
    return H.capture(function synchronizableSetBlocking(arg1, arg2) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_synchronizableSetBlocking = value2.synchronizableSetBlocking;
      return Reflect.apply(get_synchronizableSetBlocking, value2, [arg1, arg2]);
    }, env);
  }

  // F6323 · synchronizableSetDirty
  function make6323(env) {
    return H.capture(function synchronizableSetDirty(arg1, arg2) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_synchronizableSetDirty = value2.synchronizableSetDirty;
      return Reflect.apply(get_synchronizableSetDirty, value2, [arg1, arg2]);
    }, env);
  }

  // F6324 · synchronizableLock
  function make6324(env) {
    return H.capture(function synchronizableLock(arg1) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_synchronizableLock = value2.synchronizableLock;
      return Reflect.apply(get_synchronizableLock, value2, [arg1]);
    }, env);
  }

  // F6325 · synchronizableUnlock
  function make6325(env) {
    return H.capture(function synchronizableUnlock(arg1) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_synchronizableUnlock = value2.synchronizableUnlock;
      return Reflect.apply(get_synchronizableUnlock, value2, [arg1]);
    }, env);
  }

  // F6326 · reportFatalErrorOnJS
  function make6326(env) {
    return H.capture(function reportFatalErrorOnJS(arg1, arg2, arg3) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_reportFatalErrorOnJS = value2.reportFatalErrorOnJS;
      return Reflect.apply(get_reportFatalErrorOnJS, value2, [arg1, arg2, arg3]);
    }, env);
  }

  // F6327 · getStaticFeatureFlag
  function make6327(env) {
    return H.capture(function getStaticFeatureFlag(arg1) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_getStaticFeatureFlag = value2.getStaticFeatureFlag;
      return Reflect.apply(get_getStaticFeatureFlag, value2, [arg1]);
    }, env);
  }

  // F6328 · setDynamicFeatureFlag
  function make6328(env) {
    return H.capture(function setDynamicFeatureFlag(arg1, arg2) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_setDynamicFeatureFlag = value2.setDynamicFeatureFlag;
      Reflect.apply(get_setDynamicFeatureFlag, value2, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F6329 · isRuntimeAlive
  function make6329(env) {
    return H.capture(function isRuntimeAlive(arg1) {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_isRuntimeAlive = value2.isRuntimeAlive;
      return Reflect.apply(get_isRuntimeAlive, value2, [arg1]);
    }, env);
  }

  // F6330 · getCurrentThreadId
  function make6330(env) {
    return H.capture(function getCurrentThreadId() {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_getCurrentThreadId = value2.getCurrentThreadId;
      return Reflect.apply(get_getCurrentThreadId, value2, []);
    }, env);
  }

  // F6331 · getUIRuntimeHolder
  function make6331(env) {
    return H.capture(function getUIRuntimeHolder() {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_getUIRuntimeHolder = value2.getUIRuntimeHolder;
      return Reflect.apply(get_getUIRuntimeHolder, value2, []);
    }, env);
  }

  // F6332 · getUISchedulerHolder
  function make6332(env) {
    return H.capture(function getUISchedulerHolder() {
      "use strict";
      const value = env[2];
      const value2 = H.readPrivate(this, value);
      const get_getUISchedulerHolder = value2.getUISchedulerHolder;
      return Reflect.apply(get_getUISchedulerHolder, value2, []);
    }, env);
  }

  // F6333 · toggleSlowAnimationsOnUIRuntime
  function make6333(env) {
    return H.capture(function toggleSlowAnimationsOnUIRuntime() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[3];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.WorkletsTurboModule;
      r1 = null;
      r2 = r5 == r1;
      r3 = void 0;
      if (!(r2)) {
        r4 = r5.toggleSlowAnimationsOnUIRuntime;
        r3 = Reflect.apply(r4, r5, []);
      }
      if (!(!(r3 == r1))) {
        r3 = false;
      }
      return r3;
    }, env);
  }

  return make668(void 0);
};
