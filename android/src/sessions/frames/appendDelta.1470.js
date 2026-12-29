// Metro 1470 · appendDelta
module.exports = function(H) {
  // F1471
  function make1471(env) {
    return H.capture(function module1470(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make10480(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "appendDelta", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make10481(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "appendReasoningDelta", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make10482(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "applyStructuralEvent", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make10483(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "applyToolResultPatches", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make10484(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "decideLiveFrame", value6]);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make10485(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "draftsToText", value7]);
      const global_Object8 = H.globalValue("Object");
      const get_defineProperty8 = global_Object8.defineProperty;
      const value8 = {enumerable: true, get: null};
      value8.get = make10486(scope);
      Reflect.apply(get_defineProperty8, global_Object8, [exports, "drainBufferedFrames", value8]);
      const global_Object9 = H.globalValue("Object");
      const get_defineProperty9 = global_Object9.defineProperty;
      const value9 = {enumerable: true, get: null};
      value9.get = make10487(scope);
      Reflect.apply(get_defineProperty9, global_Object9, [exports, "frameDedupKeys", value9]);
      const global_Object10 = H.globalValue("Object");
      const get_defineProperty10 = global_Object10.defineProperty;
      const value10 = {enumerable: true, get: null};
      value10.get = make10488(scope);
      Reflect.apply(get_defineProperty10, global_Object10, [exports, "isWholeValueFrame", value10]);
      const global_Object11 = H.globalValue("Object");
      const get_defineProperty11 = global_Object11.defineProperty;
      const value11 = {enumerable: true, get: null};
      value11.get = make10489(scope);
      Reflect.apply(get_defineProperty11, global_Object11, [exports, "markFrameSeen", value11]);
      const global_Object12 = H.globalValue("Object");
      const get_defineProperty12 = global_Object12.defineProperty;
      const value12 = {enumerable: true, get: null};
      value12.get = make10490(scope);
      Reflect.apply(get_defineProperty12, global_Object12, [exports, "markToolBlockFinished", value12]);
      const global_Object13 = H.globalValue("Object");
      const get_defineProperty13 = global_Object13.defineProperty;
      const value13 = {enumerable: true, get: null};
      value13.get = make10491(scope);
      Reflect.apply(get_defineProperty13, global_Object13, [exports, "mergeAuthoritativeHistory", value13]);
      const global_Object14 = H.globalValue("Object");
      const get_defineProperty14 = global_Object14.defineProperty;
      const value14 = {enumerable: true, get: null};
      value14.get = make10492(scope);
      Reflect.apply(get_defineProperty14, global_Object14, [exports, "messageFromEvent", value14]);
      const global_Object15 = H.globalValue("Object");
      const get_defineProperty15 = global_Object15.defineProperty;
      const value15 = {enumerable: true, get: null};
      value15.get = make10493(scope);
      Reflect.apply(get_defineProperty15, global_Object15, [exports, "messageWatermark", value15]);
      const global_Object16 = H.globalValue("Object");
      const get_defineProperty16 = global_Object16.defineProperty;
      const value16 = {enumerable: true, get: null};
      value16.get = make10494(scope);
      Reflect.apply(get_defineProperty16, global_Object16, [exports, "normalizeStructuralItem", value16]);
      const global_Object17 = H.globalValue("Object");
      const get_defineProperty17 = global_Object17.defineProperty;
      const value17 = {enumerable: true, get: null};
      value17.get = make10495(scope);
      Reflect.apply(get_defineProperty17, global_Object17, [exports, "parseChatBlocks", value17]);
      const global_Object18 = H.globalValue("Object");
      const get_defineProperty18 = global_Object18.defineProperty;
      const value18 = {enumerable: true, get: null};
      value18.get = make10496(scope);
      Reflect.apply(get_defineProperty18, global_Object18, [exports, "patchToolResultState", value18]);
      const global_Object19 = H.globalValue("Object");
      const get_defineProperty19 = global_Object19.defineProperty;
      const value19 = {enumerable: true, get: null};
      value19.get = make10497(scope);
      Reflect.apply(get_defineProperty19, global_Object19, [exports, "shouldApplyLiveFrame", value19]);
      const global_Object20 = H.globalValue("Object");
      const get_defineProperty20 = global_Object20.defineProperty;
      const value20 = {enumerable: true, get: null};
      value20.get = make10498(scope);
      Reflect.apply(get_defineProperty20, global_Object20, [exports, "structuralItemFromEvent", value20]);
      const global_Object21 = H.globalValue("Object");
      const get_defineProperty21 = global_Object21.defineProperty;
      const value21 = {enumerable: true, get: null};
      value21.get = make10499(scope);
      Reflect.apply(get_defineProperty21, global_Object21, [exports, "toolCallFromDelta", value21]);
      const global_Object22 = H.globalValue("Object");
      const get_defineProperty22 = global_Object22.defineProperty;
      const value22 = {enumerable: true, get: null};
      value22.get = make10500(scope);
      Reflect.apply(get_defineProperty22, global_Object22, [exports, "toolResultStateFromEvent", value22]);
      const global_Object23 = H.globalValue("Object");
      const get_defineProperty23 = global_Object23.defineProperty;
      const value23 = {enumerable: true, get: null};
      value23.get = make10501(scope);
      Reflect.apply(get_defineProperty23, global_Object23, [exports, "upsertCompactionCheckpoint", value23]);
      const global_Object24 = H.globalValue("Object");
      const get_defineProperty24 = global_Object24.defineProperty;
      const value24 = {enumerable: true, get: null};
      value24.get = make10502(scope);
      Reflect.apply(get_defineProperty24, global_Object24, [exports, "upsertMessages", value24]);
      const global_Object25 = H.globalValue("Object");
      const get_defineProperty25 = global_Object25.defineProperty;
      const value25 = {enumerable: true, get: null};
      value25.get = make10503(scope);
      Reflect.apply(get_defineProperty25, global_Object25, [exports, "userMessageOrigin", value25]);
      const global_Object26 = H.globalValue("Object");
      const get_defineProperty26 = global_Object26.defineProperty;
      const value26 = {enumerable: true, get: null};
      value26.get = make10504(scope);
      Reflect.apply(get_defineProperty26, global_Object26, [exports, "wakeMessageFromEvent", value26]);
      return void 0;
    }, env);
  }

  // F10480 · get
  function make10480(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.appendDelta;
    }, env);
  }

  // F10481 · get
  function make10481(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.appendReasoningDelta;
    }, env);
  }

  // F10482 · get
  function make10482(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.applyStructuralEvent;
    }, env);
  }

  // F10483 · get
  function make10483(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.applyToolResultPatches;
    }, env);
  }

  // F10484 · get
  function make10484(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.decideLiveFrame;
    }, env);
  }

  // F10485 · get
  function make10485(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.draftsToText;
    }, env);
  }

  // F10486 · get
  function make10486(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.drainBufferedFrames;
    }, env);
  }

  // F10487 · get
  function make10487(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.frameDedupKeys;
    }, env);
  }

  // F10488 · get
  function make10488(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.isWholeValueFrame;
    }, env);
  }

  // F10489 · get
  function make10489(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.markFrameSeen;
    }, env);
  }

  // F10490 · get
  function make10490(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.markToolBlockFinished;
    }, env);
  }

  // F10491 · get
  function make10491(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.mergeAuthoritativeHistory;
    }, env);
  }

  // F10492 · get
  function make10492(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.messageFromEvent;
    }, env);
  }

  // F10493 · get
  function make10493(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.messageWatermark;
    }, env);
  }

  // F10494 · get
  function make10494(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.normalizeStructuralItem;
    }, env);
  }

  // F10495 · get
  function make10495(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.parseChatBlocks;
    }, env);
  }

  // F10496 · get
  function make10496(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.patchToolResultState;
    }, env);
  }

  // F10497 · get
  function make10497(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.shouldApplyLiveFrame;
    }, env);
  }

  // F10498 · get
  function make10498(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.structuralItemFromEvent;
    }, env);
  }

  // F10499 · get
  function make10499(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.toolCallFromDelta;
    }, env);
  }

  // F10500 · get
  function make10500(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.toolResultStateFromEvent;
    }, env);
  }

  // F10501 · get
  function make10501(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.upsertCompactionCheckpoint;
    }, env);
  }

  // F10502 · get
  function make10502(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.upsertMessages;
    }, env);
  }

  // F10503 · get
  function make10503(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.userMessageOrigin;
    }, env);
  }

  // F10504 · get
  function make10504(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.wakeMessageFromEvent;
    }, env);
  }

  return make1471(void 0);
};
