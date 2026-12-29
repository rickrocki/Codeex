// Metro 289 · addAnimatedEventToView
module.exports = function(H) {
  // F290
  function make290(env) {
    return H.capture(function module289(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = H.scope(env);
            r19 = metroRequire;
            r11 = exports;
            r14 = dependencies;
            r10 = globalThis;
            r17 = H.globalValue("Object");
            r16 = r17.defineProperty;
            r13 = "__esModule";
            r12 = {value: true};
            r12 = Reflect.apply(r16, r17, [r11, r13, r12]);
            r5 = void 0;
            r11.default = r5;
            r12 = r14[0];
            r16 = Reflect.apply(r19, r5, [r12]);
            r13 = r16.default;
            r12 = r14[1];
            r12 = Reflect.apply(r19, r5, [r12]);
            r12 = Reflect.apply(r13, r16, [r12]);
            r13 = r14[0];
            r17 = Reflect.apply(r19, r5, [r13]);
            r16 = r17.default;
            r13 = r14[2];
            r13 = Reflect.apply(r19, r5, [r13]);
            r13 = Reflect.apply(r16, r17, [r13]);
            r16 = r14[0];
            r18 = Reflect.apply(r19, r5, [r16]);
            r17 = r18.default;
            r16 = r14[3];
            r16 = Reflect.apply(r19, r5, [r16]);
            r16 = Reflect.apply(r17, r18, [r16]);
            r15[0] = r16;
            r16 = r14[0];
            r18 = Reflect.apply(r19, r5, [r16]);
            r17 = r18.default;
            r16 = r14[4];
            r16 = Reflect.apply(r19, r5, [r16]);
            r16 = Reflect.apply(r17, r18, [r16]);
            r15[1] = r16;
            r16 = r14[0];
            r18 = Reflect.apply(r19, r5, [r16]);
            r17 = r18.default;
            r16 = r14[5];
            r16 = Reflect.apply(r19, r5, [r16]);
            r16 = Reflect.apply(r17, r18, [r16]);
            r16 = r14[6];
            r18 = Reflect.apply(r19, r5, [r16]);
            r17 = r18.default;
            r16 = r14[7];
            r16 = Reflect.apply(r19, r5, [r16]);
            r16 = Reflect.apply(r17, r18, [r16]);
            r15[2] = r16;
            r17 = r14[0];
            r20 = Reflect.apply(r19, r5, [r17]);
            r18 = r20.default;
            r17 = r14[8];
            r17 = Reflect.apply(r19, r5, [r17]);
            r17 = Reflect.apply(r18, r20, [r17]);
            r15[3] = r17;
            r17 = r14[0];
            r18 = Reflect.apply(r19, r5, [r17]);
            r17 = r18.default;
            r14 = r14[9];
            r14 = Reflect.apply(r19, r5, [r14]);
            r14 = Reflect.apply(r17, r18, [r14]);
            r15[4] = r14;
            r12 = r12.default;
            r7 = null;
            if (!(r12 == r7)) { block = 314; continue; }
            r12 = r13.default;
          case 314:
            r15[5] = r12;
            r3 = 1;
            r15[6] = r3;
            r15[7] = r3;
            r10 = H.globalValue("Set");
            r13 = void 0;
            r24 = r13;
            r10 = Reflect.construct(r10, []);
            r10 = H.isObject(r10) ? r10 : r13;
            r15[9] = r10;
            r9 = false;
            r15[10] = r9;
            r10 = [];
            r15[11] = r10;
            r10 = [];
            r15[12] = r10;
            r6 = r12 == r7;
            r10 = void 0;
            if (r6) { block = 391; continue; }
            r10 = r12.queueAndExecuteBatchedOperations;
          case 391:
            r6 = r10 != r7;
            if (!r6) { block = 411; continue; }
            r10 = r16.cxxNativeAnimatedEnabled;
            r10 = Reflect.apply(r10, r16, []);
            r6 = !r10;
          case 411:
            r15[13] = r7;
            r10 = {};
            r15[14] = r10;
            r10 = {};
            r15[15] = r10;
            r15[16] = r7;
            r15[17] = r7;
            r10 = r16.cxxNativeAnimatedEnabled;
            r14 = Reflect.apply(r10, r16, []);
            r15[18] = r14;
            r13 = ["createAnimatedNode", "updateAnimatedNodeConfig", "getValue", "startListeningToAnimatedNodeValue", "stopListeningToAnimatedNodeValue", "connectAnimatedNodes", "disconnectAnimatedNodes", "startAnimatingNode", "stopAnimation", "setAnimatedNodeValue", "setAnimatedNodeOffset", "flattenAnimatedNodeOffset", "extractAnimatedNodeOffset", "connectAnimatedNodeToView", "disconnectAnimatedNodeFromView", "restoreDefaultValues", "dropAnimatedNode", "addAnimatedEventToView", "removeAnimatedEventFromView", "addListener", "removeListener"];
            r10 = r16.cxxNativeAnimatedEnabled;
            r10 = Reflect.apply(r10, r16, []);
            if (!r10) { block = 518; continue; }
            r10 = r16.useSharedAnimatedBackend;
            r10 = Reflect.apply(r10, r16, []);
            if (!r10) { block = 518; continue; }
            r8 = r12 == r7;
            r10 = void 0;
            if (r8) { block = 500; continue; }
            r10 = r12.connectAnimatedNodeToShadowNodeFamily;
          case 500:
            if (r10 == r7) { block = 518; continue; }
            r12 = r13.push;
            r10 = "connectAnimatedNodeToShadowNodeFamily";
            r10 = Reflect.apply(r12, r13, [r10]);
          case 518:
            r10 = {};
            r12 = r13.length;
            r2 = 0;
            r7 = r2 < r12;
            if (r6) { block = 578; continue; }
            r1 = 0;
            r0 = 0;
            if (!r7) { block = 624; continue; }
          case 541:
            r16 = H.scope(r15);
            r17 = r13[r1];
            r16[0] = r17;
            r16 = make30506(r16);
            r10[r17] = r16;
            r1 = r0 + r3;
            r0 = r1;
            if (r0 < r12) { block = 541; continue; }
            block = 624; continue;
          case 578:
            r0 = 0;
            r2 = 0;
            if (!r7) { block = 624; continue; }
          case 585:
            r16 = H.scope(r15);
            r17 = r13[r0];
            r1 = r0 + r3;
            r16[0] = r1;
            r16 = make30505(r16);
            r10[r17] = r16;
            r0 = r2 + r3;
            r2 = r0;
            if (r2 < r12) { block = 585; continue; }
          case 624:
            r15[19] = r10;
            r20 = {addAnimatedEventToView: null, connectAnimatedNodes: null, connectAnimatedNodeToShadowNodeFamily: null, connectAnimatedNodeToView: null, createAnimatedNode: null, disableQueue: null, disconnectAnimatedNodeFromView: null, disconnectAnimatedNodes: null, dropAnimatedNode: null, extractAnimatedNodeOffset: null, flattenAnimatedNodeOffset: null, flushQueue: null, getValue: null, removeAnimatedEventFromView: null, restoreDefaultValues: null, setAnimatedNodeOffset: null, setAnimatedNodeValue: null, setWaitingForIdentifier: null, startAnimatingNode: null, startListeningToAnimatedNodeValue: null, stopAnimation: null, stopListeningToAnimatedNodeValue: null, unsetWaitingForIdentifier: null, updateAnimatedNodeConfig: null};
            r10 = make4784(r15);
            r20.addAnimatedEventToView = r10;
            r10 = make4785(r15);
            r20.connectAnimatedNodes = r10;
            r10 = make4786(r15);
            r20.connectAnimatedNodeToShadowNodeFamily = r10;
            r10 = make4787(r15);
            r20.connectAnimatedNodeToView = r10;
            r10 = make4788(r15);
            r20.createAnimatedNode = r10;
            r10 = make4789(r15);
            r20.disableQueue = r10;
            r10 = make4790(r15);
            r20.disconnectAnimatedNodeFromView = r10;
            r10 = make4791(r15);
            r20.disconnectAnimatedNodes = r10;
            r10 = make4792(r15);
            r20.dropAnimatedNode = r10;
            r10 = make4793(r15);
            r20.extractAnimatedNodeOffset = r10;
            r10 = make4794(r15);
            r20.flattenAnimatedNodeOffset = r10;
            if (r6) { block = 747; continue; }
            r10 = make4796(r15);
            block = 752; continue;
          case 747:
            r10 = make4795(r15);
          case 752:
            r20.flushQueue = r10;
            if (r6) { block = 766; continue; }
            r10 = make4798(r15);
            block = 771; continue;
          case 766:
            r10 = make4797(r15);
          case 771:
            r20.getValue = r10;
            r10 = make4799(r15);
            r20.removeAnimatedEventFromView = r10;
            r10 = make4800(r15);
            r20.restoreDefaultValues = r10;
            r10 = make4801(r15);
            r20.setAnimatedNodeOffset = r10;
            r10 = make4802(r15);
            r20.setAnimatedNodeValue = r10;
            r10 = make4803(r15);
            r20.setWaitingForIdentifier = r10;
            if (r6) { block = 830; continue; }
            r10 = make4805(r15);
            block = 835; continue;
          case 830:
            r10 = make4804(r15);
          case 835:
            r17 = make4778(r15);
            r18 = make4779(r15);
            r19 = make4780(r15);
            r16 = make4781(r15);
            r13 = make4782(r15);
            r12 = make4783(r5);
            r20.startAnimatingNode = r10;
            r10 = make4806(r15);
            r20.startListeningToAnimatedNodeValue = r10;
            r10 = make4807(r15);
            r20.stopAnimation = r10;
            r10 = make4808(r15);
            r20.stopListeningToAnimatedNodeValue = r10;
            r10 = make4809(r15);
            r20.unsetWaitingForIdentifier = r10;
            r10 = make4810(r15);
            r20.updateAnimatedNodeConfig = r10;
            r15[20] = r20;
            r15[21] = r9;
            r10 = {API: null, assertNativeAnimatedModule: null, generateNewAnimationId: null, generateNewNodeTag: null, isNativeDriverForced: null};
            r10.API = r20;
            r10.assertNativeAnimatedModule = r19;
            r10.generateNewAnimationId = r18;
            r10.generateNewNodeTag = r17;
            r10.isNativeDriverForced = r16;
            r16 = "nativeEventEmitter";
            r15 = make4811(r15);
            H.accessors(r10, r16, r15, r5, true);
            H.own(r10, "shouldSignalBatch", r14);
            H.own(r10, "shouldUseNativeDriver", r13);
            H.own(r10, "transformDataType", r12);
            r11.default = r10;
            return r5;
        }
      }
    }, env);
  }

  // F4778 · generateNewNodeTag
  function make4778(env) {
    return H.capture(function generateNewNodeTag() {
      const value = env[6];
      const value2 = H.numeric(value);
      const value3 = H.inc(value2);
      env[6] = value3;
      return value2;
    }, env);
  }

  // F4779 · generateNewAnimationId
  function make4779(env) {
    return H.capture(function generateNewAnimationId() {
      const value = env[7];
      const value2 = H.numeric(value);
      const value3 = H.inc(value2);
      env[7] = value3;
      return value2;
    }, env);
  }

  // F4780 · assertNativeAnimatedModule
  function make4780(env) {
    return H.capture(function assertNativeAnimatedModule() {
      const value = env[3];
      const get_default = value.default;
      const value2 = env[5];
      get_default(value2, "Native animated module is not available");
      return void 0;
    }, env);
  }

  // F4781 · isNativeDriverForced
  function make4781(env) {
    return H.capture(function isNativeDriverForced() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r0 = env;
      r2 = r0[2];
      r0 = r2.animatedForceNativeDriver;
      r0 = Reflect.apply(r0, r2, []);
      if (r0) {
        r1 = r2.cxxNativeAnimatedEnabled;
        r0 = Reflect.apply(r1, r2, []);
      }
      if (r0) {
        r1 = r2.useSharedAnimatedBackend;
        r0 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  // F4782 · shouldUseNativeDriver
  function make4782(env) {
    return H.capture(function shouldUseNativeDriver(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r5 = r3[2];
      r2 = r5.animatedForceNativeDriver;
      r2 = Reflect.apply(r2, r5, []);
      if (r2) {
        r4 = r5.cxxNativeAnimatedEnabled;
        r2 = Reflect.apply(r4, r5, []);
      }
      if (r2) {
        r4 = r5.useSharedAnimatedBackend;
        r2 = Reflect.apply(r4, r5, []);
      }
      r4 = arg1;
      r5 = r4.useNativeDriver;
      r0 = null;
      r0 = r5 == r0;
      if (!(r2)) {
        r4 = r4.useNativeDriver;
        r0 = true;
        r2 = r4 === r0;
      }
      r0 = true;
      if (!(!(r2 === r0))) {
        r4 = r3[5];
        if (!(r4)) {
          r1 = r3[21];
          if (!(r1)) {
            r3[21] = r0;
          }
          r0 = false;
          return r0;
        }
      }
      return r2;
    }, env);
  }

  // F4783 · transformDataType
  function make4783(env) {
    return H.capture(function transformDataType(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      if (!(!(typeof r2 === "string"))) {
        r4 = r2.endsWith;
        r3 = "deg";
        r3 = Reflect.apply(r4, r2, [r3]);
        if (!(r3)) {
          r4 = r2.endsWith;
          r3 = "rad";
          r3 = Reflect.apply(r4, r2, [r3]);
          if (!(r3)) {
            return r2;
          }
          r3 = globalThis;
          r3 = H.globalValue("parseFloat");
          r1 = void 0;
          r3 = Reflect.apply(r3, r1, [r2]);
          if (!(r3)) {
            r3 = 0;
          }
          return r3;
        }
        r3 = globalThis;
        r4 = H.globalValue("parseFloat");
        r1 = void 0;
        r4 = Reflect.apply(r4, r1, [r2]);
        if (!(r4)) {
          r4 = 0;
        }
        r3 = H.globalValue("Math");
        r3 = r3.PI;
        r3 = r4 * r3;
        r0 = 180;
        r0 = r3 / r0;
        return r0;
      }
      return r2;
    }, env);
  }

  // F4784 · addAnimatedEventToView
  function make4784(env) {
    return H.capture(function addAnimatedEventToView(arg1, arg2, arg3) {
      const value = env[19];
      const get_addAnimatedEventToView = value.addAnimatedEventToView;
      Reflect.apply(get_addAnimatedEventToView, value, [arg1, arg2, arg3]);
      return void 0;
    }, env);
  }

  // F4785 · connectAnimatedNodes
  function make4785(env) {
    return H.capture(function connectAnimatedNodes(arg1, arg2) {
      const value = env[19];
      const get_connectAnimatedNodes = value.connectAnimatedNodes;
      Reflect.apply(get_connectAnimatedNodes, value, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F4786 · connectAnimatedNodeToShadowNodeFamily
  function make4786(env) {
    return H.capture(function connectAnimatedNodeToShadowNodeFamily(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r4 = r1[19];
      r3 = r4.connectAnimatedNodeToShadowNodeFamily;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = arg1;
        r1 = arg2;
        r1 = Reflect.apply(r3, r4, [r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4787 · connectAnimatedNodeToView
  function make4787(env) {
    return H.capture(function connectAnimatedNodeToView(arg1, arg2) {
      const value = env[19];
      const get_connectAnimatedNodeToView = value.connectAnimatedNodeToView;
      Reflect.apply(get_connectAnimatedNodeToView, value, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F4788 · createAnimatedNode
  function make4788(env) {
    return H.capture(function createAnimatedNode(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r4 = arg1;
      r3 = arg2;
      r2 = r3.disableBatchingForNativeCreate;
      if (!(r2)) {
        r5 = r1[19];
        r2 = r5.createAnimatedNode;
        r2 = Reflect.apply(r2, r5, [r4, r3]);
      } else {
        r2 = r1[5];
        r0 = null;
        if (!(r2 == r0)) {
          r1 = r2.createAnimatedNode;
          r1 = Reflect.apply(r1, r2, [r4, r3]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4789 · disableQueue
  function make4789(env) {
    return H.capture(function disableQueue() {
      const value = env[3];
      const get_default = value.default;
      const value2 = env[5];
      get_default(value2, "Native animated module is not available");
      const global_clearImmediate = H.globalValue("clearImmediate");
      const value3 = env[13];
      global_clearImmediate(value3);
      const global_setImmediate = H.globalValue("setImmediate");
      const value4 = env[20];
      const get_flushQueue = value4.flushQueue;
      const value5 = global_setImmediate(get_flushQueue);
      env[13] = value5;
      return void 0;
    }, env);
  }

  // F4790 · disconnectAnimatedNodeFromView
  function make4790(env) {
    return H.capture(function disconnectAnimatedNodeFromView(arg1, arg2) {
      const value = env[19];
      const get_disconnectAnimatedNodeFromView = value.disconnectAnimatedNodeFromView;
      Reflect.apply(get_disconnectAnimatedNodeFromView, value, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F4791 · disconnectAnimatedNodes
  function make4791(env) {
    return H.capture(function disconnectAnimatedNodes(arg1, arg2) {
      const value = env[19];
      const get_disconnectAnimatedNodes = value.disconnectAnimatedNodes;
      Reflect.apply(get_disconnectAnimatedNodes, value, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F4792 · dropAnimatedNode
  function make4792(env) {
    return H.capture(function dropAnimatedNode(arg1) {
      const value = env[19];
      const get_dropAnimatedNode = value.dropAnimatedNode;
      Reflect.apply(get_dropAnimatedNode, value, [arg1]);
      return void 0;
    }, env);
  }

  // F4793 · extractAnimatedNodeOffset
  function make4793(env) {
    return H.capture(function extractAnimatedNodeOffset(arg1) {
      const value = env[19];
      const get_extractAnimatedNodeOffset = value.extractAnimatedNodeOffset;
      Reflect.apply(get_extractAnimatedNodeOffset, value, [arg1]);
      return void 0;
    }, env);
  }

  // F4794 · flattenAnimatedNodeOffset
  function make4794(env) {
    return H.capture(function flattenAnimatedNodeOffset(arg1) {
      const value = env[19];
      const get_flattenAnimatedNodeOffset = value.flattenAnimatedNodeOffset;
      Reflect.apply(get_flattenAnimatedNodeOffset, value, [arg1]);
      return void 0;
    }, env);
  }

  // F4795
  function make4795(env) {
    return H.capture(function fn4795() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r3 = r6[3];
            r4 = r3.default;
            r5 = r6[5];
            r3 = "Native animated module is not available";
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r5, r3]);
            r2 = null;
            r6[13] = r2;
            r3 = r6[12];
            r4 = r3.length;
            r0 = 0;
            if (r4 === r0) { block = 160; continue; }
            r4 = r6[16];
            if (!r4) { block = 65; continue; }
            r4 = r6[17];
            if (r4) { block = 133; continue; }
          case 65:
            r4 = r6[1];
            r10 = r4.default;
            r9 = r10.addListener;
            r8 = "onNativeAnimatedModuleGetValue";
            r7 = make19623(r6);
            r7 = Reflect.apply(r9, r10, [r8, r7]);
            r6[16] = r7;
            r9 = r4.default;
            r8 = r9.addListener;
            r7 = "onNativeAnimatedModuleAnimationFinished";
            r4 = make19624(r6);
            r4 = Reflect.apply(r8, r9, [r7, r4]);
            r6[17] = r4;
          case 133:
            if (r5 == r2) { block = 152; continue; }
            r4 = r5.queueAndExecuteBatchedOperations;
            if (r4 == r2) { block = 152; continue; }
            r4 = Reflect.apply(r4, r5, [r3]);
          case 152:
            r3.length = r0;
            return r1;
          case 160:
            return r1;
        }
      }
    }, env);
  }

  // F4796
  function make4796(env) {
    return H.capture(function fn4796() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r8 = r7[3];
            r9 = r8.default;
            r10 = r7[5];
            r8 = "Native animated module is not available";
            r4 = void 0;
            r8 = Reflect.apply(r9, r4, [r10, r8]);
            r6 = null;
            r7[13] = r6;
            r8 = r7[11];
            r9 = r8.length;
            r2 = 0;
            if (r9 === r2) { block = 143; continue; }
            if (r10 == r6) { block = 71; continue; }
            r9 = r10.startOperationBatch;
            if (r9 == r6) { block = 71; continue; }
            r9 = Reflect.apply(r9, r10, []);
          case 71:
            r9 = r8.length;
            r5 = r2 < r9;
            r1 = 1;
            r0 = 0;
            if (!r5) { block = 111; continue; }
          case 88:
            r10 = r7[11];
            r11 = r10[r0];
            r11 = Reflect.apply(r11, r10, []);
            r0 = r0 + r1;
            r8 = r10;
            if (r0 < r9) { block = 88; continue; }
          case 111:
            r8.length = r2;
            r8 = r7[5];
            if (r8 == r6) { block = 141; continue; }
            r7 = r8.finishOperationBatch;
            if (r7 == r6) { block = 141; continue; }
            r7 = Reflect.apply(r7, r8, []);
          case 141:
            return r4;
          case 143:
            return r4;
        }
      }
    }, env);
  }

  // F4797
  function make4797(env) {
    return H.capture(function fn4797(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = arg1;
      r4 = arg2;
      if (r4) {
        r2 = r1[14];
        r2[r3] = r4;
      }
      r2 = r1[19];
      r1 = r2.getValue;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4798
  function make4798(env) {
    return H.capture(function fn4798(arg1, arg2) {
      const value = env[19];
      const get_getValue = value.getValue;
      Reflect.apply(get_getValue, value, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F4799 · removeAnimatedEventFromView
  function make4799(env) {
    return H.capture(function removeAnimatedEventFromView(arg1, arg2, arg3) {
      const value = env[19];
      const get_removeAnimatedEventFromView = value.removeAnimatedEventFromView;
      Reflect.apply(get_removeAnimatedEventFromView, value, [arg1, arg2, arg3]);
      return void 0;
    }, env);
  }

  // F4800 · restoreDefaultValues
  function make4800(env) {
    return H.capture(function restoreDefaultValues(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[19];
      r2 = r3.restoreDefaultValues;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4801 · setAnimatedNodeOffset
  function make4801(env) {
    return H.capture(function setAnimatedNodeOffset(arg1, arg2) {
      const value = env[19];
      const get_setAnimatedNodeOffset = value.setAnimatedNodeOffset;
      Reflect.apply(get_setAnimatedNodeOffset, value, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F4802 · setAnimatedNodeValue
  function make4802(env) {
    return H.capture(function setAnimatedNodeValue(arg1, arg2) {
      const value = env[19];
      const get_setAnimatedNodeValue = value.setAnimatedNodeValue;
      Reflect.apply(get_setAnimatedNodeValue, value, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F4803 · setWaitingForIdentifier
  function make4803(env) {
    return H.capture(function setWaitingForIdentifier(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[18];
      if (!(r2)) {
        r4 = arg1;
        r3 = r1[9];
        r2 = r3.add;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = true;
        r1[10] = r0;
        r2 = r1[13];
        if (r2) {
          r2 = globalThis;
          r2 = H.globalValue("clearImmediate");
          r1 = r1[13];
          r0 = void 0;
          r1 = Reflect.apply(r2, r0, [r1]);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4804
  function make4804(env) {
    return H.capture(function fn4804(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r5 = arg1;
      r3 = arg4;
      if (r3) {
        r2 = r1[15];
        r2[r5] = r3;
      }
      r4 = arg2;
      r3 = arg3;
      r2 = r1[19];
      r1 = r2.startAnimatingNode;
      r1 = Reflect.apply(r1, r2, [r5, r4, r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4805
  function make4805(env) {
    return H.capture(function fn4805(arg1, arg2, arg3, arg4) {
      const value = env[19];
      const get_startAnimatingNode = value.startAnimatingNode;
      Reflect.apply(get_startAnimatingNode, value, [arg1, arg2, arg3, arg4]);
      return void 0;
    }, env);
  }

  // F4806 · startListeningToAnimatedNodeValue
  function make4806(env) {
    return H.capture(function startListeningToAnimatedNodeValue(arg1) {
      const value = env[19];
      const get_startListeningToAnimatedNodeValue = value.startListeningToAnimatedNodeValue;
      Reflect.apply(get_startListeningToAnimatedNodeValue, value, [arg1]);
      return void 0;
    }, env);
  }

  // F4807 · stopAnimation
  function make4807(env) {
    return H.capture(function stopAnimation(arg1) {
      const value = env[19];
      const get_stopAnimation = value.stopAnimation;
      Reflect.apply(get_stopAnimation, value, [arg1]);
      return void 0;
    }, env);
  }

  // F4808 · stopListeningToAnimatedNodeValue
  function make4808(env) {
    return H.capture(function stopListeningToAnimatedNodeValue(arg1) {
      const value = env[19];
      const get_stopListeningToAnimatedNodeValue = value.stopListeningToAnimatedNodeValue;
      Reflect.apply(get_stopListeningToAnimatedNodeValue, value, [arg1]);
      return void 0;
    }, env);
  }

  // F4809 · unsetWaitingForIdentifier
  function make4809(env) {
    return H.capture(function unsetWaitingForIdentifier(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[18];
      if (!(r3)) {
        r5 = arg1;
        r3 = r2[9];
        r4 = r3.delete;
        r4 = Reflect.apply(r4, r3, [r5]);
        r3 = r3.size;
        r0 = 0;
        if (!(!(r3 === r0))) {
          r1 = false;
          r2[10] = r1;
          r3 = r2[20];
          r2 = r3.disableQueue;
          r2 = Reflect.apply(r2, r3, []);
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4810 · updateAnimatedNodeConfig
  function make4810(env) {
    return H.capture(function updateAnimatedNodeConfig(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r4 = r1[19];
      r3 = r4.updateAnimatedNodeConfig;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = arg1;
        r1 = arg2;
        r1 = Reflect.apply(r3, r4, [r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4811 · get nativeEventEmitter
  function make4811(env) {
    return H.capture(function fn4811() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = r3[8];
      if (!(r1)) {
        r2 = r3[0];
        r2 = r2.default;
        r4 = void 0;
        r5 = null;
        r6 = r4;
        r2 = Reflect.construct(r2, [r5]);
        r2 = H.isObject(r2) ? r2 : r4;
        r3[8] = r2;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F19623
  function make19623(env) {
    return H.capture(function fn19623(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r3 = r4.tag;
      r2 = env;
      r2 = r2[14];
      r5 = r2[r3];
      r0 = void 0;
      if (!(r5)) {
        return r0;
      }
      r4 = r4.value;
      r4 = Reflect.apply(r5, r0, [r4]);
      r1 = delete r2[r3];
      return r0;
    }, env);
  }

  // F19624
  function make19624(env) {
    return H.capture(function fn19624(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r2 = arg1;
              r0 = void 0;
              r5 = void 0;
              r4 = void 0;
              r3 = void 0;
              r1 = globalThis;
              r7 = H.globalValue("Array");
              r1 = r7.isArray;
              r1 = Reflect.apply(r1, r7, [r2]);
              r7 = r2;
              if (r1) { block = 49; continue; }
              r1 = [];
              r1[0] = r2;
              r7 = r1;
            case 49:
              handler = -1;
              r1 = r7;
              r2 = H.begin(r1);
            case 55:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r0) { block = 123; continue; }
              handler = 116;
              r5 = r7;
              r7 = r7.animationId;
              r4 = r7;
              r8 = r6[15];
              r7 = r8[r7];
              r3 = r7;
              if (!r7) { block = 114; continue; }
              r9 = r3;
              r7 = r5;
              r7 = Reflect.apply(r9, r0, [r7]);
              r7 = r4;
              r7 = delete r8[r7];
            case 114:
              handler = 116;
              block = 55; continue;
            case 116:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 123:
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

  // F30505
  function make30505(env) {
    return H.capture(function fn30505() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r9 = 0;
      r8 = H.rest(arguments, r9);
      r3 = env.p;
      r5 = r3[12];
      r4 = r5.push;
      r2 = env;
      r1 = r2[0];
      r2 = [];
      r2[0] = r1;
      r7 = 1;
      r9 = r2;
      r0 = H.append(r9, r8, r7);
      r9 = r4;
      r8 = r2;
      r7 = r5;
      r2 = Reflect.apply(r9, r7, r8);
      r2 = r3[18];
      if (r2) {
        r2 = globalThis;
        r5 = H.globalValue("clearImmediate");
        r4 = r3[13];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r4 = H.globalValue("setImmediate");
        r2 = r3[20];
        r2 = r2.flushQueue;
        r2 = Reflect.apply(r4, r1, [r2]);
        r3[13] = r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F30506
  function make30506(env) {
    return H.capture(function fn30506() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = H.scope(null);
            r0 = 0;
            r11 = 0;
            r8 = H.rest(arguments, r11);
            r3[0] = r8;
            r1 = void 0;
            r3[1] = r1;
            r4 = env.p;
            r5 = r4[4];
            r6 = r5.default;
            r5 = r4[5];
            r6 = Reflect.apply(r6, r1, [r5]);
            r5 = env;
            r5 = r5[0];
            r6 = r6[r5];
            r3[1] = r6;
            r2 = r4[10];
            if (r2) { block = 176; continue; }
            r7 = r4[11];
            r5 = r7.length;
            if (!(r5 === r0)) { block = 176; continue; }
            r5 = r4[18];
            if (r5) { block = 117; continue; }
            r5 = [];
            r11 = r5;
            r10 = r8;
            r9 = 0;
            r0 = H.append(r11, r10, r9);
            r11 = r6;
            r10 = r5;
            r9 = void 0;
            r5 = Reflect.apply(r11, r9, r10);
            block = 195; continue;
          case 117:
            r6 = r7.push;
            r5 = make35917(r3);
            r5 = Reflect.apply(r6, r7, [r5]);
            r5 = globalThis;
            r7 = H.globalValue("clearImmediate");
            r6 = r4[13];
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = H.globalValue("setImmediate");
            r5 = r4[20];
            r5 = r5.flushQueue;
            r5 = Reflect.apply(r6, r1, [r5]);
            r4[13] = r5;
            block = 195; continue;
          case 176:
            r5 = r4[11];
            r4 = r5.push;
            r3 = make35916(r3);
            r3 = Reflect.apply(r4, r5, [r3]);
          case 195:
            return r1;
        }
      }
    }, env);
  }

  // F35916
  function make35916(env) {
    return H.capture(function fn35916() {
      const value = env[1];
      const value2 = env[0];
      const value3 = [];
      H.append(value3, value2, 0);
      return Reflect.apply(value, void 0, value3);
    }, env);
  }

  // F35917
  function make35917(env) {
    return H.capture(function fn35917() {
      const value = env[1];
      const value2 = env[0];
      const value3 = [];
      H.append(value3, value2, 0);
      return Reflect.apply(value, void 0, value3);
    }, env);
  }

  return make290(void 0);
};
