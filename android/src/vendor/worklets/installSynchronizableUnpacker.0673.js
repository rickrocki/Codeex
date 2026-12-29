// Metro 673 · installSynchronizableUnpacker
module.exports = function(H) {
  // F674
  function make674(env) {
    return H.capture(function module673(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r3 = H.scope(env);
      r4 = metroRequire;
      r3[0] = r4;
      r4 = exports;
      r5 = dependencies;
      r3[1] = r5;
      r5 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r7, r8, [r4, r6, r5]);
      r1 = void 0;
      r4.installSynchronizableUnpacker = r1;
      r7 = [];
      r5 = {code: "(function installSynchronizableUnpacker_Pnpm_synchronizableUnpackerNativeTs1(){const serializer=globalThis.__RUNTIME_KIND===1||globalThis._WORKLETS_BUNDLE_MODE_ENABLED?require('./serializable').createSerializable:function(value){return globalThis.__serializer(value);};function synchronizableUnpacker(synchronizableRef,isFixed){const synchronizable=synchronizableRef;const proxy=globalThis.__workletsModuleProxy;synchronizable.__synchronizableRef=true;synchronizable.getDirty=function(){return proxy.synchronizableGetDirty(synchronizable);};synchronizable.getBlocking=function(){return proxy.synchronizableGetBlocking(synchronizable);};const setBlockingValue=function(newValue){proxy.synchronizableSetBlocking(synchronizable,isFixed?newValue:serializer(newValue));};synchronizable.setBlocking=function(valueOrFunction){if(typeof valueOrFunction==='function'){const func=valueOrFunction;synchronizable.lock();if(__DEV__){try{const prev=synchronizable.getBlocking();setBlockingValue(func(prev));}finally{synchronizable.unlock();}}else{const prev=synchronizable.getBlocking();setBlockingValue(func(prev));synchronizable.unlock();}}else{setBlockingValue(valueOrFunction);}};synchronizable.lock=function(){proxy.synchronizableLock(synchronizable);};synchronizable.unlock=function(){proxy.synchronizableUnlock(synchronizable);};if(isFixed){synchronizable.setDirty=function(value){proxy.synchronizableSetDirty(synchronizable,value);};}return synchronizable;}globalThis.__synchronizableUnpacker=synchronizableUnpacker;})"};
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
      r3 = make20474(r3);
      r0 = 12690540999576.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.installSynchronizableUnpacker = r3;
      return r1;
    }, env);
  }

  // F20474 · installSynchronizableUnpacker
  function make20474(env) {
    return H.capture(function installSynchronizableUnpacker() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = globalThis;
            r3 = H.globalValue("globalThis");
            r3 = r3.__RUNTIME_KIND;
            r0 = 1;
            if (r3 === r0) { block = 45; continue; }
            r3 = H.globalValue("globalThis");
            r3 = r3._WORKLETS_BUNDLE_MODE_ENABLED;
            if (r3) { block = 45; continue; }
            r1 = void 0;
            r5 = make30881(r1);
            block = 73; continue;
          case 45:
            r3 = env;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[0];
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
            r5 = r3.createSerializable;
          case 73:
            r4 = H.scope(null);
            r3 = make30880(r4);
            r4[0] = r5;
            r2 = H.globalValue("globalThis");
            r2.__synchronizableUnpacker = r3;
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F30880 · synchronizableUnpacker
  function make30880(env) {
    return H.capture(function synchronizableUnpacker(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r2 = H.scope(env);
      r1 = arg1;
      r3 = arg2;
      r2[0] = r3;
      r2[1] = r1;
      r4 = globalThis;
      r4 = H.globalValue("globalThis");
      r4 = r4.__workletsModuleProxy;
      r2[2] = r4;
      r0 = true;
      r1.__synchronizableRef = r0;
      r4 = make36050(r2);
      r1.getDirty = r4;
      r4 = make36051(r2);
      r1.getBlocking = r4;
      r4 = make36052(r2);
      r2[3] = r4;
      r4 = make36053(r2);
      r1.setBlocking = r4;
      r4 = make36054(r2);
      r1.lock = r4;
      r4 = make36055(r2);
      r1.unlock = r4;
      if (r3) {
        r2 = make36056(r2);
        r1.setDirty = r2;
      }
      return r1;
    }, env);
  }

  // F30881
  function make30881(env) {
    return H.capture(function fn30881(arg1) {
      "use strict";
      const global_globalThis = H.globalValue("globalThis");
      const get___serializer = global_globalThis.__serializer;
      return Reflect.apply(get___serializer, global_globalThis, [arg1]);
    }, env);
  }

  // F36050
  function make36050(env) {
    return H.capture(function fn36050() {
      "use strict";
      const value = env[2];
      const get_synchronizableGetDirty = value.synchronizableGetDirty;
      const value2 = env[1];
      return Reflect.apply(get_synchronizableGetDirty, value, [value2]);
    }, env);
  }

  // F36051
  function make36051(env) {
    return H.capture(function fn36051() {
      "use strict";
      const value = env[2];
      const get_synchronizableGetBlocking = value.synchronizableGetBlocking;
      const value2 = env[1];
      return Reflect.apply(get_synchronizableGetBlocking, value, [value2]);
    }, env);
  }

  // F36052 · setBlockingValue
  function make36052(env) {
    return H.capture(function setBlockingValue(arg1) {
      "use strict";
    }, env);
  }

  // F36053
  function make36053(env) {
    return H.capture(function fn36053(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r5 = arg1;
      if (!(typeof r5 === "function")) {
        r2 = r1[3];
        if (!(typeof r2 === "function")) {
          r9 = "Trying to call a non-function";
          r2 = H.invalid(r9);
        }
        r6 = r1[2];
        r4 = r6.synchronizableSetBlocking;
        r3 = r1[1];
        r7 = r1[0];
        r2 = r5;
        if (!(r7)) {
          r7 = env.p;
          r7 = r7[0];
          r0 = void 0;
          r2 = Reflect.apply(r7, r0, [r5]);
        }
        r2 = Reflect.apply(r4, r6, [r3, r2]);
      } else {
        r2 = r1[1];
        r3 = r2.lock;
        r3 = Reflect.apply(r3, r2, []);
        r3 = r2.getBlocking;
        r4 = Reflect.apply(r3, r2, []);
        r3 = r1[3];
        r0 = void 0;
        r6 = Reflect.apply(r5, r0, [r4]);
        if (!(typeof r3 === "function")) {
          r9 = "Trying to call a non-function";
          r3 = H.invalid(r9);
        }
        r4 = r1[2];
        r3 = r4.synchronizableSetBlocking;
        r5 = r1[0];
        r1 = r6;
        if (!(r5)) {
          r5 = env.p;
          r5 = r5[0];
          r1 = Reflect.apply(r5, r0, [r6]);
        }
        r1 = Reflect.apply(r3, r4, [r2, r1]);
        r1 = r2.unlock;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36054
  function make36054(env) {
    return H.capture(function fn36054() {
      "use strict";
      const value = env[2];
      const get_synchronizableLock = value.synchronizableLock;
      const value2 = env[1];
      Reflect.apply(get_synchronizableLock, value, [value2]);
      return void 0;
    }, env);
  }

  // F36055
  function make36055(env) {
    return H.capture(function fn36055() {
      "use strict";
      const value = env[2];
      const get_synchronizableUnlock = value.synchronizableUnlock;
      const value2 = env[1];
      Reflect.apply(get_synchronizableUnlock, value, [value2]);
      return void 0;
    }, env);
  }

  // F36056
  function make36056(env) {
    return H.capture(function fn36056(arg1) {
      "use strict";
      const value = env[2];
      const get_synchronizableSetDirty = value.synchronizableSetDirty;
      const value2 = env[1];
      Reflect.apply(get_synchronizableSetDirty, value, [value2, arg1]);
      return void 0;
    }, env);
  }

  return make674(void 0);
};
