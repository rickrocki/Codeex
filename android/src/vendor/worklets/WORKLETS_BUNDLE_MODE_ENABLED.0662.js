// Metro 662 · WORKLETS_BUNDLE_MODE_ENABLED
module.exports = function(H) {
  // F663
  function make663(env) {
    return H.capture(function module662(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make6195(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "RuntimeKind", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make6196(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "UIRuntimeId", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make6197(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "WorkletsModule", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make6198(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "abortWorkletRuntime", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make6199(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "callMicrotasks", value6]);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make6200(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "createSerializable", value7]);
      const global_Object8 = H.globalValue("Object");
      const get_defineProperty8 = global_Object8.defineProperty;
      const value8 = {enumerable: true, get: null};
      value8.get = make6201(scope);
      Reflect.apply(get_defineProperty8, global_Object8, [exports, "createSerializableArray", value8]);
      const global_Object9 = H.globalValue("Object");
      const get_defineProperty9 = global_Object9.defineProperty;
      const value9 = {enumerable: true, get: null};
      value9.get = make6202(scope);
      Reflect.apply(get_defineProperty9, global_Object9, [exports, "createSerializableArrayBuffer", value9]);
      const global_Object10 = H.globalValue("Object");
      const get_defineProperty10 = global_Object10.defineProperty;
      const value10 = {enumerable: true, get: null};
      value10.get = make6203(scope);
      Reflect.apply(get_defineProperty10, global_Object10, [exports, "createSerializableArrayBufferView", value10]);
      const global_Object11 = H.globalValue("Object");
      const get_defineProperty11 = global_Object11.defineProperty;
      const value11 = {enumerable: true, get: null};
      value11.get = make6204(scope);
      Reflect.apply(get_defineProperty11, global_Object11, [exports, "createSerializableBigInt", value11]);
      const global_Object12 = H.globalValue("Object");
      const get_defineProperty12 = global_Object12.defineProperty;
      const value12 = {enumerable: true, get: null};
      value12.get = make6205(scope);
      Reflect.apply(get_defineProperty12, global_Object12, [exports, "createSerializableBoolean", value12]);
      const global_Object13 = H.globalValue("Object");
      const get_defineProperty13 = global_Object13.defineProperty;
      const value13 = {enumerable: true, get: null};
      value13.get = make6206(scope);
      Reflect.apply(get_defineProperty13, global_Object13, [exports, "createSerializableError", value13]);
      const global_Object14 = H.globalValue("Object");
      const get_defineProperty14 = global_Object14.defineProperty;
      const value14 = {enumerable: true, get: null};
      value14.get = make6207(scope);
      Reflect.apply(get_defineProperty14, global_Object14, [exports, "createSerializableHostObject", value14]);
      const global_Object15 = H.globalValue("Object");
      const get_defineProperty15 = global_Object15.defineProperty;
      const value15 = {enumerable: true, get: null};
      value15.get = make6208(scope);
      Reflect.apply(get_defineProperty15, global_Object15, [exports, "createSerializableMap", value15]);
      const global_Object16 = H.globalValue("Object");
      const get_defineProperty16 = global_Object16.defineProperty;
      const value16 = {enumerable: true, get: null};
      value16.get = make6209(scope);
      Reflect.apply(get_defineProperty16, global_Object16, [exports, "createSerializableNull", value16]);
      const global_Object17 = H.globalValue("Object");
      const get_defineProperty17 = global_Object17.defineProperty;
      const value17 = {enumerable: true, get: null};
      value17.get = make6210(scope);
      Reflect.apply(get_defineProperty17, global_Object17, [exports, "createSerializableNumber", value17]);
      const global_Object18 = H.globalValue("Object");
      const get_defineProperty18 = global_Object18.defineProperty;
      const value18 = {enumerable: true, get: null};
      value18.get = make6211(scope);
      Reflect.apply(get_defineProperty18, global_Object18, [exports, "createSerializableObject", value18]);
      const global_Object19 = H.globalValue("Object");
      const get_defineProperty19 = global_Object19.defineProperty;
      const value19 = {enumerable: true, get: null};
      value19.get = make6212(scope);
      Reflect.apply(get_defineProperty19, global_Object19, [exports, "createSerializableRegExp", value19]);
      const global_Object20 = H.globalValue("Object");
      const get_defineProperty20 = global_Object20.defineProperty;
      const value20 = {enumerable: true, get: null};
      value20.get = make6213(scope);
      Reflect.apply(get_defineProperty20, global_Object20, [exports, "createSerializableRemoteFunction", value20]);
      const global_Object21 = H.globalValue("Object");
      const get_defineProperty21 = global_Object21.defineProperty;
      const value21 = {enumerable: true, get: null};
      value21.get = make6214(scope);
      Reflect.apply(get_defineProperty21, global_Object21, [exports, "createSerializableSet", value21]);
      const global_Object22 = H.globalValue("Object");
      const get_defineProperty22 = global_Object22.defineProperty;
      const value22 = {enumerable: true, get: null};
      value22.get = make6215(scope);
      Reflect.apply(get_defineProperty22, global_Object22, [exports, "createSerializableString", value22]);
      const global_Object23 = H.globalValue("Object");
      const get_defineProperty23 = global_Object23.defineProperty;
      const value23 = {enumerable: true, get: null};
      value23.get = make6216(scope);
      Reflect.apply(get_defineProperty23, global_Object23, [exports, "createSerializableUndefined", value23]);
      const global_Object24 = H.globalValue("Object");
      const get_defineProperty24 = global_Object24.defineProperty;
      const value24 = {enumerable: true, get: null};
      value24.get = make6217(scope);
      Reflect.apply(get_defineProperty24, global_Object24, [exports, "createSerializableWorklet", value24]);
      const global_Object25 = H.globalValue("Object");
      const get_defineProperty25 = global_Object25.defineProperty;
      const value25 = {enumerable: true, get: null};
      value25.get = make6218(scope);
      Reflect.apply(get_defineProperty25, global_Object25, [exports, "createShareable", value25]);
      const global_Object26 = H.globalValue("Object");
      const get_defineProperty26 = global_Object26.defineProperty;
      const value26 = {enumerable: true, get: null};
      value26.get = make6219(scope);
      Reflect.apply(get_defineProperty26, global_Object26, [exports, "createSynchronizable", value26]);
      const global_Object27 = H.globalValue("Object");
      const get_defineProperty27 = global_Object27.defineProperty;
      const value27 = {enumerable: true, get: null};
      value27.get = make6220(scope);
      Reflect.apply(get_defineProperty27, global_Object27, [exports, "createWorkletRuntime", value27]);
      const global_Object28 = H.globalValue("Object");
      const get_defineProperty28 = global_Object28.defineProperty;
      const value28 = {enumerable: true, get: null};
      value28.get = make6221(scope);
      Reflect.apply(get_defineProperty28, global_Object28, [exports, "executeOnUIRuntimeSync", value28]);
      const global_Object29 = H.globalValue("Object");
      const get_defineProperty29 = global_Object29.defineProperty;
      const value29 = {enumerable: true, get: null};
      value29.get = make6222(scope);
      Reflect.apply(get_defineProperty29, global_Object29, [exports, "getCurrentThreadId", value29]);
      const global_Object30 = H.globalValue("Object");
      const get_defineProperty30 = global_Object30.defineProperty;
      const value30 = {enumerable: true, get: null};
      value30.get = make6223(scope);
      Reflect.apply(get_defineProperty30, global_Object30, [exports, "getDynamicFeatureFlag", value30]);
      const global_Object31 = H.globalValue("Object");
      const get_defineProperty31 = global_Object31.defineProperty;
      const value31 = {enumerable: true, get: null};
      value31.get = make6224(scope);
      Reflect.apply(get_defineProperty31, global_Object31, [exports, "getRuntimeKind", value31]);
      const global_Object32 = H.globalValue("Object");
      const get_defineProperty32 = global_Object32.defineProperty;
      const value32 = {enumerable: true, get: null};
      value32.get = make6225(scope);
      Reflect.apply(get_defineProperty32, global_Object32, [exports, "getSerializableMapping", value32]);
      const global_Object33 = H.globalValue("Object");
      const get_defineProperty33 = global_Object33.defineProperty;
      const value33 = {enumerable: true, get: null};
      value33.get = make6226(scope);
      Reflect.apply(get_defineProperty33, global_Object33, [exports, "getStaticFeatureFlag", value33]);
      const global_Object34 = H.globalValue("Object");
      const get_defineProperty34 = global_Object34.defineProperty;
      const value34 = {enumerable: true, get: null};
      value34.get = make6227(scope);
      Reflect.apply(get_defineProperty34, global_Object34, [exports, "getUIRuntimeHolder", value34]);
      const global_Object35 = H.globalValue("Object");
      const get_defineProperty35 = global_Object35.defineProperty;
      const value35 = {enumerable: true, get: null};
      value35.get = make6228(scope);
      Reflect.apply(get_defineProperty35, global_Object35, [exports, "getUISchedulerHolder", value35]);
      const global_Object36 = H.globalValue("Object");
      const get_defineProperty36 = global_Object36.defineProperty;
      const value36 = {enumerable: true, get: null};
      value36.get = make6229(scope);
      Reflect.apply(get_defineProperty36, global_Object36, [exports, "hasSerializableMapping", value36]);
      const global_Object37 = H.globalValue("Object");
      const get_defineProperty37 = global_Object37.defineProperty;
      const value37 = {enumerable: true, get: null};
      value37.get = make6230(scope);
      Reflect.apply(get_defineProperty37, global_Object37, [exports, "isBundleModeEnabled", value37]);
      const global_Object38 = H.globalValue("Object");
      const get_defineProperty38 = global_Object38.defineProperty;
      const value38 = {enumerable: true, get: null};
      value38.get = make6231(scope);
      Reflect.apply(get_defineProperty38, global_Object38, [exports, "isRNRuntime", value38]);
      const global_Object39 = H.globalValue("Object");
      const get_defineProperty39 = global_Object39.defineProperty;
      const value39 = {enumerable: true, get: null};
      value39.get = make6232(scope);
      Reflect.apply(get_defineProperty39, global_Object39, [exports, "isSerializableRef", value39]);
      const global_Object40 = H.globalValue("Object");
      const get_defineProperty40 = global_Object40.defineProperty;
      const value40 = {enumerable: true, get: null};
      value40.get = make6233(scope);
      Reflect.apply(get_defineProperty40, global_Object40, [exports, "isShareable", value40]);
      const global_Object41 = H.globalValue("Object");
      const get_defineProperty41 = global_Object41.defineProperty;
      const value41 = {enumerable: true, get: null};
      value41.get = make6234(scope);
      Reflect.apply(get_defineProperty41, global_Object41, [exports, "isShareableRef", value41]);
      const global_Object42 = H.globalValue("Object");
      const get_defineProperty42 = global_Object42.defineProperty;
      const value42 = {enumerable: true, get: null};
      value42.get = make6235(scope);
      Reflect.apply(get_defineProperty42, global_Object42, [exports, "isSynchronizable", value42]);
      const global_Object43 = H.globalValue("Object");
      const get_defineProperty43 = global_Object43.defineProperty;
      const value43 = {enumerable: true, get: null};
      value43.get = make6236(scope);
      Reflect.apply(get_defineProperty43, global_Object43, [exports, "isUIRuntime", value43]);
      const global_Object44 = H.globalValue("Object");
      const get_defineProperty44 = global_Object44.defineProperty;
      const value44 = {enumerable: true, get: null};
      value44.get = make6237(scope);
      Reflect.apply(get_defineProperty44, global_Object44, [exports, "isWorkerRuntime", value44]);
      const global_Object45 = H.globalValue("Object");
      const get_defineProperty45 = global_Object45.defineProperty;
      const value45 = {enumerable: true, get: null};
      value45.get = make6238(scope);
      Reflect.apply(get_defineProperty45, global_Object45, [exports, "isWorkletFunction", value45]);
      const global_Object46 = H.globalValue("Object");
      const get_defineProperty46 = global_Object46.defineProperty;
      const value46 = {enumerable: true, get: null};
      value46.get = make6239(scope);
      Reflect.apply(get_defineProperty46, global_Object46, [exports, "isWorkletRuntime", value46]);
      const global_Object47 = H.globalValue("Object");
      const get_defineProperty47 = global_Object47.defineProperty;
      const value47 = {enumerable: true, get: null};
      value47.get = make6240(scope);
      Reflect.apply(get_defineProperty47, global_Object47, [exports, "makeShareable", value47]);
      const global_Object48 = H.globalValue("Object");
      const get_defineProperty48 = global_Object48.defineProperty;
      const value48 = {enumerable: true, get: null};
      value48.get = make6241(scope);
      Reflect.apply(get_defineProperty48, global_Object48, [exports, "makeShareableCloneOnUIRecursive", value48]);
      const global_Object49 = H.globalValue("Object");
      const get_defineProperty49 = global_Object49.defineProperty;
      const value49 = {enumerable: true, get: null};
      value49.get = make6242(scope);
      Reflect.apply(get_defineProperty49, global_Object49, [exports, "makeShareableCloneRecursive", value49]);
      const global_Object50 = H.globalValue("Object");
      const get_defineProperty50 = global_Object50.defineProperty;
      const value50 = {enumerable: true, get: null};
      value50.get = make6243(scope);
      Reflect.apply(get_defineProperty50, global_Object50, [exports, "registerCustomSerializable", value50]);
      const global_Object51 = H.globalValue("Object");
      const get_defineProperty51 = global_Object51.defineProperty;
      const value51 = {enumerable: true, get: null};
      value51.get = make6244(scope);
      Reflect.apply(get_defineProperty51, global_Object51, [exports, "removeSerializableMapping", value51]);
      const global_Object52 = H.globalValue("Object");
      const get_defineProperty52 = global_Object52.defineProperty;
      const value52 = {enumerable: true, get: null};
      value52.get = make6245(scope);
      Reflect.apply(get_defineProperty52, global_Object52, [exports, "runOnJS", value52]);
      const global_Object53 = H.globalValue("Object");
      const get_defineProperty53 = global_Object53.defineProperty;
      const value53 = {enumerable: true, get: null};
      value53.get = make6246(scope);
      Reflect.apply(get_defineProperty53, global_Object53, [exports, "runOnRNSync", value53]);
      const global_Object54 = H.globalValue("Object");
      const get_defineProperty54 = global_Object54.defineProperty;
      const value54 = {enumerable: true, get: null};
      value54.get = make6247(scope);
      Reflect.apply(get_defineProperty54, global_Object54, [exports, "runOnRuntime", value54]);
      const global_Object55 = H.globalValue("Object");
      const get_defineProperty55 = global_Object55.defineProperty;
      const value55 = {enumerable: true, get: null};
      value55.get = make6248(scope);
      Reflect.apply(get_defineProperty55, global_Object55, [exports, "runOnRuntimeAsync", value55]);
      const global_Object56 = H.globalValue("Object");
      const get_defineProperty56 = global_Object56.defineProperty;
      const value56 = {enumerable: true, get: null};
      value56.get = make6249(scope);
      Reflect.apply(get_defineProperty56, global_Object56, [exports, "runOnRuntimeAsyncWithId", value56]);
      const global_Object57 = H.globalValue("Object");
      const get_defineProperty57 = global_Object57.defineProperty;
      const value57 = {enumerable: true, get: null};
      value57.get = make6250(scope);
      Reflect.apply(get_defineProperty57, global_Object57, [exports, "runOnRuntimeSync", value57]);
      const global_Object58 = H.globalValue("Object");
      const get_defineProperty58 = global_Object58.defineProperty;
      const value58 = {enumerable: true, get: null};
      value58.get = make6251(scope);
      Reflect.apply(get_defineProperty58, global_Object58, [exports, "runOnRuntimeSyncWithId", value58]);
      const global_Object59 = H.globalValue("Object");
      const get_defineProperty59 = global_Object59.defineProperty;
      const value59 = {enumerable: true, get: null};
      value59.get = make6252(scope);
      Reflect.apply(get_defineProperty59, global_Object59, [exports, "runOnUI", value59]);
      const global_Object60 = H.globalValue("Object");
      const get_defineProperty60 = global_Object60.defineProperty;
      const value60 = {enumerable: true, get: null};
      value60.get = make6253(scope);
      Reflect.apply(get_defineProperty60, global_Object60, [exports, "runOnUIAsync", value60]);
      const global_Object61 = H.globalValue("Object");
      const get_defineProperty61 = global_Object61.defineProperty;
      const value61 = {enumerable: true, get: null};
      value61.get = make6254(scope);
      Reflect.apply(get_defineProperty61, global_Object61, [exports, "runOnUISync", value61]);
      const global_Object62 = H.globalValue("Object");
      const get_defineProperty62 = global_Object62.defineProperty;
      const value62 = {enumerable: true, get: null};
      value62.get = make6255(scope);
      Reflect.apply(get_defineProperty62, global_Object62, [exports, "scheduleOnRN", value62]);
      const global_Object63 = H.globalValue("Object");
      const get_defineProperty63 = global_Object63.defineProperty;
      const value63 = {enumerable: true, get: null};
      value63.get = make6256(scope);
      Reflect.apply(get_defineProperty63, global_Object63, [exports, "scheduleOnRuntime", value63]);
      const global_Object64 = H.globalValue("Object");
      const get_defineProperty64 = global_Object64.defineProperty;
      const value64 = {enumerable: true, get: null};
      value64.get = make6257(scope);
      Reflect.apply(get_defineProperty64, global_Object64, [exports, "scheduleOnRuntimeWithId", value64]);
      const global_Object65 = H.globalValue("Object");
      const get_defineProperty65 = global_Object65.defineProperty;
      const value65 = {enumerable: true, get: null};
      value65.get = make6258(scope);
      Reflect.apply(get_defineProperty65, global_Object65, [exports, "scheduleOnUI", value65]);
      const global_Object66 = H.globalValue("Object");
      const get_defineProperty66 = global_Object66.defineProperty;
      const value66 = {enumerable: true, get: null};
      value66.get = make6259(scope);
      Reflect.apply(get_defineProperty66, global_Object66, [exports, "serializableMappingCache", value66]);
      const global_Object67 = H.globalValue("Object");
      const get_defineProperty67 = global_Object67.defineProperty;
      const value67 = {enumerable: true, get: null};
      value67.get = make6260(scope);
      Reflect.apply(get_defineProperty67, global_Object67, [exports, "setDynamicFeatureFlag", value67]);
      const global_Object68 = H.globalValue("Object");
      const get_defineProperty68 = global_Object68.defineProperty;
      const value68 = {enumerable: true, get: null};
      value68.get = make6261(scope);
      Reflect.apply(get_defineProperty68, global_Object68, [exports, "setSerializableMapping", value68]);
      const global_Object69 = H.globalValue("Object");
      const get_defineProperty69 = global_Object69.defineProperty;
      const value69 = {enumerable: true, get: null};
      value69.get = make6262(scope);
      Reflect.apply(get_defineProperty69, global_Object69, [exports, "shareableMappingCache", value69]);
      const global_Object70 = H.globalValue("Object");
      const get_defineProperty70 = global_Object70.defineProperty;
      const value70 = {enumerable: true, get: null};
      value70.get = make6263(scope);
      Reflect.apply(get_defineProperty70, global_Object70, [exports, "toggleSlowAnimationsOnUIRuntime", value70]);
      const global_globalThis = H.globalValue("globalThis");
      global_globalThis._WORKLETS_BUNDLE_MODE_ENABLED = false;
      const value71 = dependencies[15];
      const imported = metroRequire(value71);
      const get_init = imported.init;
      get_init();
      return void 0;
    }, env);
  }

  // F6195 · get
  function make6195(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.RuntimeKind;
    }, env);
  }

  // F6196 · get
  function make6196(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.UIRuntimeId;
    }, env);
  }

  // F6197 · get
  function make6197(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.WorkletsModule;
    }, env);
  }

  // F6198 · get
  function make6198(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.abortWorkletRuntime;
    }, env);
  }

  // F6199 · get
  function make6199(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.callMicrotasks;
    }, env);
  }

  // F6200 · get
  function make6200(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.createSerializable;
    }, env);
  }

  // F6201 · get
  function make6201(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.createSerializableArray;
    }, env);
  }

  // F6202 · get
  function make6202(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.createSerializableArrayBuffer;
    }, env);
  }

  // F6203 · get
  function make6203(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.createSerializableArrayBufferView;
    }, env);
  }

  // F6204 · get
  function make6204(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.createSerializableBigInt;
    }, env);
  }

  // F6205 · get
  function make6205(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.createSerializableBoolean;
    }, env);
  }

  // F6206 · get
  function make6206(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.createSerializableError;
    }, env);
  }

  // F6207 · get
  function make6207(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.createSerializableHostObject;
    }, env);
  }

  // F6208 · get
  function make6208(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.createSerializableMap;
    }, env);
  }

  // F6209 · get
  function make6209(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.createSerializableNull;
    }, env);
  }

  // F6210 · get
  function make6210(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.createSerializableNumber;
    }, env);
  }

  // F6211 · get
  function make6211(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.createSerializableObject;
    }, env);
  }

  // F6212 · get
  function make6212(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.createSerializableRegExp;
    }, env);
  }

  // F6213 · get
  function make6213(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.createSerializableRemoteFunction;
    }, env);
  }

  // F6214 · get
  function make6214(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.createSerializableSet;
    }, env);
  }

  // F6215 · get
  function make6215(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.createSerializableString;
    }, env);
  }

  // F6216 · get
  function make6216(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.createSerializableUndefined;
    }, env);
  }

  // F6217 · get
  function make6217(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.createSerializableWorklet;
    }, env);
  }

  // F6218 · get
  function make6218(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.createShareable;
    }, env);
  }

  // F6219 · get
  function make6219(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.createSynchronizable;
    }, env);
  }

  // F6220 · get
  function make6220(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.createWorkletRuntime;
    }, env);
  }

  // F6221 · get
  function make6221(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.executeOnUIRuntimeSync;
    }, env);
  }

  // F6222 · get
  function make6222(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.getCurrentThreadId;
    }, env);
  }

  // F6223 · get
  function make6223(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      return value4.getDynamicFeatureFlag;
    }, env);
  }

  // F6224 · get
  function make6224(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.getRuntimeKind;
    }, env);
  }

  // F6225 · get
  function make6225(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      return value4.getSerializableMapping;
    }, env);
  }

  // F6226 · get
  function make6226(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      return value4.getStaticFeatureFlag;
    }, env);
  }

  // F6227 · get
  function make6227(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.getUIRuntimeHolder;
    }, env);
  }

  // F6228 · get
  function make6228(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.getUISchedulerHolder;
    }, env);
  }

  // F6229 · get
  function make6229(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      return value4.hasSerializableMapping;
    }, env);
  }

  // F6230 · get
  function make6230(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      return value4.isBundleModeEnabled;
    }, env);
  }

  // F6231 · get
  function make6231(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.isRNRuntime;
    }, env);
  }

  // F6232 · get
  function make6232(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.isSerializableRef;
    }, env);
  }

  // F6233 · get
  function make6233(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      return value4.isShareable;
    }, env);
  }

  // F6234 · get
  function make6234(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.isShareableRef;
    }, env);
  }

  // F6235 · get
  function make6235(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      return value4.isSynchronizable;
    }, env);
  }

  // F6236 · get
  function make6236(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.isUIRuntime;
    }, env);
  }

  // F6237 · get
  function make6237(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.isWorkerRuntime;
    }, env);
  }

  // F6238 · get
  function make6238(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[13];
      const value4 = value(value3);
      return value4.isWorkletFunction;
    }, env);
  }

  // F6239 · get
  function make6239(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.isWorkletRuntime;
    }, env);
  }

  // F6240 · get
  function make6240(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.makeShareable;
    }, env);
  }

  // F6241 · get
  function make6241(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.makeShareableCloneOnUIRecursive;
    }, env);
  }

  // F6242 · get
  function make6242(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.makeShareableCloneRecursive;
    }, env);
  }

  // F6243 · get
  function make6243(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.registerCustomSerializable;
    }, env);
  }

  // F6244 · get
  function make6244(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      return value4.removeSerializableMapping;
    }, env);
  }

  // F6245 · get
  function make6245(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.runOnJS;
    }, env);
  }

  // F6246 · get
  function make6246(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.runOnRNSync;
    }, env);
  }

  // F6247 · get
  function make6247(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.runOnRuntime;
    }, env);
  }

  // F6248 · get
  function make6248(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.runOnRuntimeAsync;
    }, env);
  }

  // F6249 · get
  function make6249(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.runOnRuntimeAsyncWithId;
    }, env);
  }

  // F6250 · get
  function make6250(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.runOnRuntimeSync;
    }, env);
  }

  // F6251 · get
  function make6251(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.runOnRuntimeSyncWithId;
    }, env);
  }

  // F6252 · get
  function make6252(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.runOnUI;
    }, env);
  }

  // F6253 · get
  function make6253(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.runOnUIAsync;
    }, env);
  }

  // F6254 · get
  function make6254(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.runOnUISync;
    }, env);
  }

  // F6255 · get
  function make6255(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.scheduleOnRN;
    }, env);
  }

  // F6256 · get
  function make6256(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.scheduleOnRuntime;
    }, env);
  }

  // F6257 · get
  function make6257(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.scheduleOnRuntimeWithId;
    }, env);
  }

  // F6258 · get
  function make6258(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.scheduleOnUI;
    }, env);
  }

  // F6259 · get
  function make6259(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.serializableMappingCache;
    }, env);
  }

  // F6260 · get
  function make6260(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      return value4.setDynamicFeatureFlag;
    }, env);
  }

  // F6261 · get
  function make6261(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      return value4.setSerializableMapping;
    }, env);
  }

  // F6262 · get
  function make6262(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.shareableMappingCache;
    }, env);
  }

  // F6263 · get
  function make6263(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      return value4.toggleSlowAnimationsOnUIRuntime;
    }, env);
  }

  return make663(void 0);
};
