// Metro 891 · prepareUIRegistry
module.exports = function(H) {
  // F892
  function make892(env) {
    return H.capture(function module891(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r3 = H.scope(env);
      r4 = global;
      r3[0] = r4;
      r4 = exports;
      r5 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r7, r8, [r4, r6, r5]);
      r1 = void 0;
      r4.prepareUIRegistry = r1;
      r7 = [];
      r5 = {code: "(function prepareUIRegistry_Pnpm_FrameCallbackRegistryUINativeTs1(){const frameCallbackRegistry={frameCallbackRegistry:new Map(),activeFrameCallbacks:new Set(),previousFrameTimestamp:null,nextCallId:0,runCallbacks:function(callId){var _this=this;const loop=function(timestamp){if(callId!==_this.nextCallId){return;}if(_this.previousFrameTimestamp===null){_this.previousFrameTimestamp=timestamp;}const delta=timestamp-_this.previousFrameTimestamp;_this.activeFrameCallbacks.forEach(function(callbackId){const callbackDetails=_this.frameCallbackRegistry.get(callbackId);const{startTime:startTime}=callbackDetails;if(startTime===null){callbackDetails.startTime=timestamp;callbackDetails.callback({timestamp:timestamp,timeSincePreviousFrame:null,timeSinceFirstFrame:0});}else{callbackDetails.callback({timestamp:timestamp,timeSincePreviousFrame:delta,timeSinceFirstFrame:timestamp-startTime});}});if(_this.activeFrameCallbacks.size>0){_this.previousFrameTimestamp=timestamp;requestAnimationFrame(loop);}else{_this.previousFrameTimestamp=null;}};if(this.activeFrameCallbacks.size===1&&callId===this.nextCallId){requestAnimationFrame(loop);}},registerFrameCallback:function(callback,callbackId){this.frameCallbackRegistry.set(callbackId,{callback:callback,startTime:null});},unregisterFrameCallback:function(callbackId){this.manageStateFrameCallback(callbackId,false);this.frameCallbackRegistry.delete(callbackId);},manageStateFrameCallback:function(callbackId,state){if(callbackId===-1){return;}if(state){if(!this.activeFrameCallbacks.has(callbackId)){this.activeFrameCallbacks.add(callbackId);this.runCallbacks(this.nextCallId);}}else{const callback=this.frameCallbackRegistry.get(callbackId);callback.startTime=null;this.activeFrameCallbacks.delete(callbackId);if(this.activeFrameCallbacks.size===0){this.nextCallId+=1;}}}};global._frameCallbackRegistry=frameCallbackRegistry;})"};
      r7[0] = r5;
      r5 = r7;
      r6 = H.begin(r5);
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r7;
      }
      if (!(r2)) {
        H.close(r6, false);
      }
      r3 = make20958(r3);
      r0 = 14909971936303.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.prepareUIRegistry = r3;
      return r1;
    }, env);
  }

  // F20958 · prepareUIRegistry
  function make20958(env) {
    return H.capture(function prepareUIRegistry() {
      "use strict";
      const value = {frameCallbackRegistry: null, activeFrameCallbacks: null, previousFrameTimestamp: null, nextCallId: 0, runCallbacks: null, registerFrameCallback: null, unregisterFrameCallback: null, manageStateFrameCallback: null};
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value.frameCallbackRegistry = value3;
      const global_Set = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      value.activeFrameCallbacks = value5;
      value.runCallbacks = make31043(void 0);
      value.registerFrameCallback = make31044(void 0);
      value.unregisterFrameCallback = make31045(void 0);
      value.manageStateFrameCallback = make31046(void 0);
      const value6 = env[0];
      value6._frameCallbackRegistry = value;
      return void 0;
    }, env);
  }

  // F31043 · runCallbacks
  function make31043(env) {
    return H.capture(function runCallbacks(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = this;
      r5 = H.scope(env);
      r5[2] = r2;
      r4 = arg1;
      r5[1] = r4;
      r3 = make36207(r5);
      r5[0] = r3;
      r5 = r2.activeFrameCallbacks;
      r5 = r5.size;
      r0 = 1;
      if (!(!(r5 === r0))) {
        r2 = r2.nextCallId;
        if (!(!(r4 === r2))) {
          r2 = globalThis;
          r2 = H.globalValue("requestAnimationFrame");
          r1 = void 0;
          r2 = Reflect.apply(r2, r1, [r3]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F31044 · registerFrameCallback
  function make31044(env) {
    return H.capture(function registerFrameCallback(arg1, arg2) {
      "use strict";
      const get_frameCallbackRegistry = this.frameCallbackRegistry;
      const get_set = get_frameCallbackRegistry.set;
      const value = {callback: null, startTime: null};
      value.callback = arg1;
      Reflect.apply(get_set, get_frameCallbackRegistry, [arg2, value]);
      return void 0;
    }, env);
  }

  // F31045 · unregisterFrameCallback
  function make31045(env) {
    return H.capture(function unregisterFrameCallback(arg1) {
      "use strict";
      const get_manageStateFrameCallback = this.manageStateFrameCallback;
      Reflect.apply(get_manageStateFrameCallback, this, [arg1, false]);
      const get_frameCallbackRegistry = this.frameCallbackRegistry;
      const get_delete = get_frameCallbackRegistry.delete;
      Reflect.apply(get_delete, get_frameCallbackRegistry, [arg1]);
      return void 0;
    }, env);
  }

  // F31046 · manageStateFrameCallback
  function make31046(env) {
    return H.capture(function manageStateFrameCallback(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r0 = -1;
            if (r5 === r0) { block = 159; continue; }
            r4 = this;
            r2 = arg2;
            if (r2) { block = 103; continue; }
            r3 = r4.frameCallbackRegistry;
            r2 = r3.get;
            r2 = Reflect.apply(r2, r3, [r5]);
            r1 = null;
            r2.startTime = r1;
            r3 = r4.activeFrameCallbacks;
            r2 = r3.delete;
            r2 = Reflect.apply(r2, r3, [r5]);
            r2 = r4.activeFrameCallbacks;
            r2 = r2.size;
            r0 = 0;
            if (!(r2 === r0)) { block = 155; continue; }
            r2 = r4.nextCallId;
            r0 = 1;
            r2 = r2 + r0;
            r4.nextCallId = r2;
            block = 155; continue;
          case 103:
            r3 = r4.activeFrameCallbacks;
            r2 = r3.has;
            r2 = Reflect.apply(r2, r3, [r5]);
            if (r2) { block = 155; continue; }
            r3 = r4.activeFrameCallbacks;
            r2 = r3.add;
            r2 = Reflect.apply(r2, r3, [r5]);
            r3 = r4.runCallbacks;
            r2 = r4.nextCallId;
            r2 = Reflect.apply(r3, r4, [r2]);
          case 155:
            r1 = void 0;
            return r1;
          case 159:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F36207 · loop
  function make36207(env) {
    return H.capture(function loop(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r5 = H.scope(env);
      r4 = arg1;
      r5[0] = r4;
      r7 = r2[1];
      r3 = r2[2];
      r6 = r3.nextCallId;
      if (!(!(r7 === r6))) {
        r6 = r3.previousFrameTimestamp;
        r1 = null;
        if (!(!(r6 === r1))) {
          r3.previousFrameTimestamp = r4;
        }
        r6 = r3.previousFrameTimestamp;
        r6 = r4 - r6;
        r5[1] = r6;
        r7 = r3.activeFrameCallbacks;
        r6 = r7.forEach;
        r5 = make38175(r5);
        r5 = Reflect.apply(r6, r7, [r5]);
        r5 = r3.activeFrameCallbacks;
        r5 = r5.size;
        r0 = 0;
        if (!(r5 > r0)) {
          r3.previousFrameTimestamp = r1;
        } else {
          r3.previousFrameTimestamp = r4;
          r3 = globalThis;
          r3 = H.globalValue("requestAnimationFrame");
          r2 = r2[0];
          r1 = void 0;
          r2 = Reflect.apply(r3, r1, [r2]);
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F38175
  function make38175(env) {
    return H.capture(function fn38175(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = env.p;
      r2 = r2[2];
      r4 = r2.frameCallbackRegistry;
      r3 = r4.get;
      r2 = arg1;
      r3 = Reflect.apply(r3, r4, [r2]);
      r6 = r3.startTime;
      r0 = null;
      if (!(r6 === r0)) {
        r4 = r3.callback;
        r2 = {timestamp: null, timeSincePreviousFrame: null, timeSinceFirstFrame: null};
        r5 = r1[0];
        r2.timestamp = r5;
        r7 = r1[1];
        r2.timeSincePreviousFrame = r7;
        r5 = r5 - r6;
        r2.timeSinceFirstFrame = r5;
        r2 = Reflect.apply(r4, r3, [r2]);
      } else {
        r4 = r1[0];
        r3.startTime = r4;
        r2 = r3.callback;
        r1 = {timestamp: null, timeSincePreviousFrame: null, timeSinceFirstFrame: 0};
        r1.timestamp = r4;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make892(void 0);
};
