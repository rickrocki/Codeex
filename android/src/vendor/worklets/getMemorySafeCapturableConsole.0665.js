// Metro 665 · getMemorySafeCapturableConsole
module.exports = function(H) {
  // F666
  function make666(env) {
    return H.capture(function module665(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r5 = H.scope(env);
      r8 = metroRequire;
      r5[0] = r8;
      r6 = exports;
      r4 = dependencies;
      r5[1] = r4;
      r7 = globalThis;
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = "__esModule";
      r9 = {value: true};
      r9 = Reflect.apply(r11, r12, [r6, r10, r9]);
      r9 = make6274(r5);
      r6.getMemorySafeCapturableConsole = r9;
      r9 = make6275(r5);
      r6.init = r9;
      r2 = void 0;
      r6.setupConsole = r2;
      r6.setupConsoleForwarding = r2;
      r6.setupSerializer = r2;
      r9 = H.globalValue("globalThis");
      r9 = r9.__RUNTIME_KIND;
      if (!(!(r9 === r2))) {
        r9 = H.globalValue("globalThis");
        r7 = r4[0];
        r7 = Reflect.apply(r8, r2, [r7]);
        r7 = r7.RuntimeKind;
        r7 = r7.ReactNative;
        r9.__RUNTIME_KIND = r7;
      }
      r9 = [];
      r7 = {code: "(function setupConsole_Pnpm_initializersNativeTs1(boundCapturableConsole){let[scheduleOnRN]=this.__closure;globalThis.console={assert:function(...args){return scheduleOnRN(boundCapturableConsole.assert,...args);},debug:function(...args){return scheduleOnRN(boundCapturableConsole.debug,...args);},log:function(...args){return scheduleOnRN(boundCapturableConsole.log,...args);},warn:function(...args){return scheduleOnRN(boundCapturableConsole.warn,...args);},error:function(...args){return scheduleOnRN(boundCapturableConsole.error,...args);},info:function(...args){return scheduleOnRN(boundCapturableConsole.info,...args);}};})"};
      r9[0] = r7;
      r7 = r4[1];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.scheduleOnRN;
      r9[1] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r12 = r9;
      r10 = H.begin(r12);
      r9 = r12;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
        r13 = r10;
        r3 = r13 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r12;
          r1 = r3;
        }
      }
      r7[0] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r7 = make20462(r7);
      r10 = [];
      r10[0] = r11;
      r7.__closure = r10;
      r0 = 11579803583940.0;
      r7.__workletHash = r0;
      r7.__initData = r9;
      r6.setupConsole = r7;
      r5[3] = r7;
      r9 = [];
      r7 = {code: "(function setupConsoleForwarding_Pnpm_initializersNativeTs2(boundCapturableConsole){let[scheduleOnRN]=this.__closure;globalThis.nativeLoggingHook=function(message,level){switch(level){case 0:scheduleOnRN(boundCapturableConsole.debug,message);break;case 1:scheduleOnRN(boundCapturableConsole.log,message);break;case 2:scheduleOnRN(boundCapturableConsole.warn,message);break;case 3:scheduleOnRN(boundCapturableConsole.error,message);break;default:scheduleOnRN(boundCapturableConsole.log,message);}};})"};
      r9[0] = r7;
      r7 = r4[1];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.scheduleOnRN;
      r9[1] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r12 = r9;
      r10 = H.begin(r12);
      r9 = r12;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
        r13 = r10;
        r3 = r13 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r12;
          r1 = r3;
        }
      }
      r7[0] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r7 = make20463(r7);
      r10 = [];
      r10[0] = r11;
      r7.__closure = r10;
      r0 = 3153483615840.0;
      r7.__workletHash = r0;
      r7.__initData = r9;
      r6.setupConsoleForwarding = r7;
      r5[4] = r7;
      r7 = [];
      r9 = {code: "(function setupSerializer_Pnpm_initializersNativeTs3(){let[makeShareableCloneOnUIRecursive]=this.__closure;globalThis.__serializer=makeShareableCloneOnUIRecursive;})"};
      r7[0] = r9;
      r4 = r4[2];
      r4 = Reflect.apply(r8, r2, [r4]);
      r4 = r4.makeShareableCloneOnUIRecursive;
      r7[1] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r10 = r7;
      r8 = H.begin(r10);
      r7 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r3 = r11 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r10;
          r1 = r3;
        }
      }
      r4[0] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make20464(r4);
      r8 = [];
      r8[0] = r9;
      r4.__closure = r8;
      r0 = 7733519674106.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r6.setupSerializer = r4;
      r5[5] = r4;
      r1 = false;
      r5[6] = r1;
      r4 = {code: "(function pnpm_initializersNativeTs5(){let[setupConsole,runtimeBoundCapturableConsole,__DEV__,setupConsoleForwarding,installLazyBundleRegistrar,lazyBundleRegistrar,setupQueueMicrotask,setupRequestAnimationFrame,setupSetTimeout,setupSetImmediate,setupSetInterval,setupSerializer]=this.__closure;if(!globalThis._WORKLETS_BUNDLE_MODE_ENABLED){setupConsole(runtimeBoundCapturableConsole);}else if(__DEV__){setupConsoleForwarding(runtimeBoundCapturableConsole);installLazyBundleRegistrar(lazyBundleRegistrar);}setupQueueMicrotask();setupRequestAnimationFrame();setupSetTimeout();setupSetImmediate();setupSetInterval();setupSerializer();})"};
      r5[7] = r4;
      return r2;
    }, env);
  }

  // F6274 · getMemorySafeCapturableConsole
  function make6274(env) {
    return H.capture(function getMemorySafeCapturableConsole() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r1 = r3[2];
      if (!(r1)) {
        r2 = globalThis;
        r5 = H.globalValue("Object");
        r4 = r5.fromEntries;
        r7 = H.globalValue("Object");
        r6 = r7.entries;
        r2 = H.globalValue("console");
        r7 = Reflect.apply(r6, r7, [r2]);
        r6 = r7.map;
        r0 = void 0;
        r2 = make20461(r0);
        r2 = Reflect.apply(r6, r7, [r2]);
        r2 = Reflect.apply(r4, r5, [r2]);
        r3[2] = r2;
        return r2;
      }
      return r1;
    }, env);
  }

  // F6275 · init
  function make6275(env) {
    return H.capture(function init() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      r11 = env;
      r2 = r11[6];
      if (!(r2)) {
        r2 = true;
        r11[6] = r2;
        r6 = globalThis;
        r4 = H.globalValue("globalThis");
        r4 = r4._WORKLETS_BUNDLE_MODE_ENABLED;
        if (!(r4)) {
          r8 = r11[0];
          r7 = r11[1];
          r4 = r7[4];
          r2 = void 0;
          r4 = Reflect.apply(r8, r2, [r4]);
          r4 = r4.installValueUnpacker;
          r4 = Reflect.apply(r4, r2, []);
          r4 = r7;
          r5 = r8;
          r7 = r4;
          r8 = r5;
        } else {
          r13 = H.globalValue("globalThis");
          r9 = r11[0];
          r10 = r11[1];
          r12 = r10[3];
          r2 = void 0;
          r12 = Reflect.apply(r9, r2, [r12]);
          r12 = r12.bundleValueUnpacker;
          r13.__valueUnpacker = r12;
          r4 = r10;
          r5 = r9;
          r7 = r4;
          r8 = r5;
        }
        r9 = r7[5];
        r2 = void 0;
        r9 = Reflect.apply(r8, r2, [r9]);
        r9 = r9.installSynchronizableUnpacker;
        r9 = Reflect.apply(r9, r2, []);
        r9 = r7[6];
        r9 = Reflect.apply(r8, r2, [r9]);
        r9 = r9.installCustomSerializableUnpacker;
        r9 = Reflect.apply(r9, r2, []);
        r9 = r7[7];
        r9 = Reflect.apply(r8, r2, [r9]);
        r9 = r9.installShareableHostUnpacker;
        r9 = Reflect.apply(r9, r2, []);
        r9 = r7[8];
        r9 = Reflect.apply(r8, r2, [r9]);
        r9 = r9.installShareableGuestUnpacker;
        r9 = Reflect.apply(r9, r2, []);
        r7 = r7[9];
        r7 = Reflect.apply(r8, r2, [r7]);
        r7 = r7.installRemoteFunctionUnpacker;
        r7 = Reflect.apply(r7, r2, []);
        r7 = H.globalValue("globalThis");
        r8 = r7.__RUNTIME_KIND;
        r7 = r4[0];
        r7 = Reflect.apply(r5, r2, [r7]);
        r7 = r7.RuntimeKind;
        r7 = r7.ReactNative;
        if (!(!(r8 === r7))) {
          r7 = r4[10];
          r7 = Reflect.apply(r5, r2, [r7]);
          r7 = r7.registerReportFatalRemoteError;
          r7 = Reflect.apply(r7, r2, []);
          r7 = r11[5];
          if (!(typeof r7 === "function")) {
            r25 = "Trying to call a non-function";
            r8 = H.invalid(r25);
          }
          r9 = H.globalValue("globalThis");
          r8 = H.enclosing(r7);
          r8 = r8[0];
          r9.__serializer = r8;
          r8 = r4[12];
          r8 = Reflect.apply(r5, r2, [r8]);
          r8 = r8.WorkletsModule;
          if (!(r8)) {
            r10 = H.globalValue("Error");
            r9 = void 0;
            r25 = "[Worklets] Worklets are trying to initialize the UI runtime without a valid WorkletsModule";
            r26 = r9;
            r8 = Reflect.construct(r10, [r25]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
          }
          r8 = H.globalValue("globalThis");
          r8 = r8._WORKLETS_BUNDLE_MODE_ENABLED;
          r12 = null;
          if (!(r8)) {
            r8 = r11[2];
            if (!(r8)) {
              r13 = H.globalValue("Object");
              r10 = r13.fromEntries;
              r15 = H.globalValue("Object");
              r14 = r15.entries;
              r9 = H.globalValue("console");
              r15 = Reflect.apply(r14, r15, [r9]);
              r14 = r15.map;
              r9 = make20461(r2);
              r9 = Reflect.apply(r14, r15, [r9]);
              r9 = Reflect.apply(r10, r13, [r9]);
              r11[2] = r9;
              r8 = r9;
            }
            r12 = r8;
          }
          r8 = r4[13];
          r8 = Reflect.apply(r5, r2, [r8]);
          r8 = r8.makeLazyBundleRegistrar;
          r10 = Reflect.apply(r8, r2, []);
          r8 = r4[1];
          r8 = Reflect.apply(r5, r2, [r8]);
          r8 = r8.runOnUISync;
          r13 = r11[7];
          r9 = [];
          r9[0] = r13;
          r13 = r11[3];
          r9[1] = r13;
          r9[2] = r12;
          r1 = false;
          r9[3] = r1;
          r11 = r11[4];
          r9[4] = r11;
          r11 = r4[13];
          r11 = Reflect.apply(r5, r2, [r11]);
          r11 = r11.installLazyBundleRegistrar;
          r9[5] = r11;
          r9[6] = r10;
          r10 = r4[14];
          r10 = Reflect.apply(r5, r2, [r10]);
          r10 = r10.setupQueueMicrotask;
          r9[7] = r10;
          r10 = r4[15];
          r10 = Reflect.apply(r5, r2, [r10]);
          r10 = r10.setupRequestAnimationFrame;
          r9[8] = r10;
          r10 = r4[16];
          r10 = Reflect.apply(r5, r2, [r10]);
          r10 = r10.setupSetTimeout;
          r9[9] = r10;
          r10 = r4[17];
          r10 = Reflect.apply(r5, r2, [r10]);
          r10 = r10.setupSetImmediate;
          r9[10] = r10;
          r10 = r4[18];
          r10 = Reflect.apply(r5, r2, [r10]);
          r10 = r10.setupSetInterval;
          r9[11] = r10;
          r9[12] = r7;
          r7 = H.scope(null);
          r7[0] = r2;
          r7[1] = r2;
          r7[2] = r2;
          r7[3] = r2;
          r7[4] = r2;
          r7[5] = r2;
          r7[6] = r2;
          r7[7] = r2;
          r7[8] = r2;
          r7[9] = r2;
          r7[10] = r2;
          r7[11] = r2;
          r23 = r9;
          r10 = H.begin(r23);
          r9 = r23;
          step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
          r9 = r10;
          r1 = r9 === r2;
          r9 = void 0;
          if (!(r1)) {
            r9 = r11;
          }
          r22 = void 0;
          if (!(r1)) {
            r11 = r23;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r12 = r10;
            r3 = r12 === r2;
            r22 = void 0;
            r1 = r3;
            if (!(r3)) {
              r22 = r11;
              r1 = r3;
            }
          }
          r7[0] = r22;
          r21 = void 0;
          if (!(r1)) {
            r11 = r23;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r12 = r10;
            r3 = r12 === r2;
            r21 = void 0;
            r1 = r3;
            if (!(r3)) {
              r21 = r11;
              r1 = r3;
            }
          }
          r7[1] = r21;
          r20 = void 0;
          if (!(r1)) {
            r11 = r23;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r12 = r10;
            r3 = r12 === r2;
            r20 = void 0;
            r1 = r3;
            if (!(r3)) {
              r20 = r11;
              r1 = r3;
            }
          }
          r7[2] = r20;
          r19 = void 0;
          if (!(r1)) {
            r11 = r23;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r12 = r10;
            r3 = r12 === r2;
            r19 = void 0;
            r1 = r3;
            if (!(r3)) {
              r19 = r11;
              r1 = r3;
            }
          }
          r7[3] = r19;
          r18 = void 0;
          if (!(r1)) {
            r11 = r23;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r12 = r10;
            r3 = r12 === r2;
            r18 = void 0;
            r1 = r3;
            if (!(r3)) {
              r18 = r11;
              r1 = r3;
            }
          }
          r7[4] = r18;
          r17 = void 0;
          if (!(r1)) {
            r11 = r23;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r12 = r10;
            r3 = r12 === r2;
            r17 = void 0;
            r1 = r3;
            if (!(r3)) {
              r17 = r11;
              r1 = r3;
            }
          }
          r7[5] = r17;
          r16 = void 0;
          if (!(r1)) {
            r11 = r23;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r12 = r10;
            r3 = r12 === r2;
            r16 = void 0;
            r1 = r3;
            if (!(r3)) {
              r16 = r11;
              r1 = r3;
            }
          }
          r7[6] = r16;
          r15 = void 0;
          if (!(r1)) {
            r11 = r23;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r12 = r10;
            r3 = r12 === r2;
            r15 = void 0;
            r1 = r3;
            if (!(r3)) {
              r15 = r11;
              r1 = r3;
            }
          }
          r7[7] = r15;
          r14 = void 0;
          if (!(r1)) {
            r11 = r23;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r12 = r10;
            r3 = r12 === r2;
            r14 = void 0;
            r1 = r3;
            if (!(r3)) {
              r14 = r11;
              r1 = r3;
            }
          }
          r7[8] = r14;
          r13 = void 0;
          if (!(r1)) {
            r11 = r23;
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
          r7[9] = r13;
          r12 = void 0;
          if (!(r1)) {
            r11 = r23;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r24 = r10;
            r3 = r24 === r2;
            r12 = void 0;
            r1 = r3;
            if (!(r3)) {
              r12 = r11;
              r1 = r3;
            }
          }
          r7[10] = r12;
          r11 = void 0;
          if (!(r1)) {
            step = H.next(r10); if (step) { r23 = step.value; } else { r10 = r23 = void 0; };
            r24 = r10;
            r3 = r24 === r2;
            r11 = void 0;
            r1 = r3;
            if (!(r3)) {
              r11 = r23;
              r1 = r3;
            }
          }
          r7[11] = r11;
          if (!(r1)) {
            H.close(r10, false);
          }
          r7 = make30867(r7);
          r10 = [];
          r10[0] = r22;
          r10[1] = r21;
          r10[2] = r20;
          r10[3] = r19;
          r10[4] = r18;
          r10[5] = r17;
          r10[6] = r16;
          r10[7] = r15;
          r10[8] = r14;
          r10[9] = r13;
          r10[10] = r12;
          r10[11] = r11;
          r7.__closure = r10;
          r0 = 13776257127077.0;
          r7.__workletHash = r0;
          r7.__initData = r9;
          r7 = Reflect.apply(r8, r2, [r7]);
        } else {
          r6 = H.globalValue("globalThis");
          r6 = r6._WORKLETS_BUNDLE_MODE_ENABLED;
          if (r6) {
            r4 = r4[11];
            r4 = Reflect.apply(r5, r2, [r4]);
            r4 = r4.installNetworking;
            r4 = Reflect.apply(r4, r2, []);
          }
        }
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F20461
  function make20461(env) {
    return H.capture(function fn20461(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r4 = arg1;
      r6 = H.begin(r4);
      r3 = r4;
      step = H.next(r6); if (step) { r3 = step.value; } else { r6 = r3 = void 0; };
      r5 = r6;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r3;
      }
      r3 = void 0;
      if (!(r0)) {
        step = H.next(r6); if (step) { r4 = step.value; } else { r6 = r4 = void 0; };
        r7 = r6;
        r2 = r7 === r1;
        r3 = void 0;
        r0 = r2;
        if (!(r2)) {
          r3 = r4;
          r0 = r2;
        }
      }
      r4 = H.scope(env);
      r4[0] = r3;
      if (!(r0)) {
        H.close(r6, false);
      }
      r4 = make30866(r4);
      r6 = r3.name;
      if (r6) {
        r6 = globalThis;
        r8 = H.globalValue("Object");
        r7 = r8.defineProperty;
        r6 = {value: null, writable: false};
        r3 = r3.name;
        r6.value = r3;
        r3 = "name";
        r3 = Reflect.apply(r7, r8, [r4, r3, r6]);
      }
      r3 = [];
      r3[0] = r5;
      r3[1] = r4;
      return r3;
    }, env);
  }

  // F20462 · setupConsole
  function make20462(env) {
    return H.capture(function setupConsole(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_globalThis = H.globalValue("globalThis");
      const value = {assert: null, debug: null, log: null, warn: null, error: null, info: null};
      value.assert = make30868(scope);
      value.debug = make30869(scope);
      value.log = make30870(scope);
      value.warn = make30871(scope);
      value.error = make30872(scope);
      value.info = make30873(scope);
      global_globalThis.console = value;
      return void 0;
    }, env);
  }

  // F20463 · setupConsoleForwarding
  function make20463(env) {
    return H.capture(function setupConsoleForwarding(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_globalThis = H.globalValue("globalThis");
      global_globalThis.nativeLoggingHook = make30874(scope);
      return void 0;
    }, env);
  }

  // F20464 · setupSerializer
  function make20464(env) {
    return H.capture(function setupSerializer() {
      "use strict";
      const global_globalThis = H.globalValue("globalThis");
      const value = env[0];
      global_globalThis.__serializer = value;
      return void 0;
    }, env);
  }

  // F30866 · methodWrapper
  function make30866(env) {
    return H.capture(function methodWrapper() {
      "use strict";
      const value = H.rest(arguments, 0);
      const value2 = env[0];
      const value3 = [];
      H.append(value3, value, 0);
      return Reflect.apply(value2, void 0, value3);
    }, env);
  }

  // F30867 · pnpm_initializersNativeTs5
  function make30867(env) {
    return H.capture(function pnpm_initializersNativeTs5() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = globalThis;
      r2 = H.globalValue("globalThis");
      r2 = r2._WORKLETS_BUNDLE_MODE_ENABLED;
      if (!(r2)) {
        r3 = r1[0];
        r2 = r1[1];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      } else {
        r2 = r1[2];
        if (r2) {
          r3 = r1[3];
          r2 = r1[1];
          r0 = void 0;
          r2 = Reflect.apply(r3, r0, [r2]);
          r3 = r1[4];
          r2 = r1[5];
          r2 = Reflect.apply(r3, r0, [r2]);
        }
      }
      r2 = r1[6];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      r2 = r1[7];
      r2 = Reflect.apply(r2, r0, []);
      r2 = r1[8];
      r2 = Reflect.apply(r2, r0, []);
      r2 = r1[9];
      r2 = Reflect.apply(r2, r0, []);
      r2 = r1[10];
      r2 = Reflect.apply(r2, r0, []);
      r1 = r1[11];
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F30868 · assert
  function make30868(env) {
    return H.capture(function assert() {
      "use strict";
      const value = H.rest(arguments, 0);
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = env[0];
      const get_assert = value3.assert;
      const value4 = [];
      value4[0] = get_assert;
      H.append(value4, value, 1);
      return Reflect.apply(value2, void 0, value4);
    }, env);
  }

  // F30869 · debug
  function make30869(env) {
    return H.capture(function debug() {
      "use strict";
      const value = H.rest(arguments, 0);
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = env[0];
      const get_debug = value3.debug;
      const value4 = [];
      value4[0] = get_debug;
      H.append(value4, value, 1);
      return Reflect.apply(value2, void 0, value4);
    }, env);
  }

  // F30870 · log
  function make30870(env) {
    return H.capture(function log() {
      "use strict";
      const value = H.rest(arguments, 0);
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = env[0];
      const get_log = value3.log;
      const value4 = [];
      value4[0] = get_log;
      H.append(value4, value, 1);
      return Reflect.apply(value2, void 0, value4);
    }, env);
  }

  // F30871 · warn
  function make30871(env) {
    return H.capture(function warn() {
      "use strict";
      const value = H.rest(arguments, 0);
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = env[0];
      const get_warn = value3.warn;
      const value4 = [];
      value4[0] = get_warn;
      H.append(value4, value, 1);
      return Reflect.apply(value2, void 0, value4);
    }, env);
  }

  // F30872 · error
  function make30872(env) {
    return H.capture(function error() {
      "use strict";
      const value = H.rest(arguments, 0);
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = env[0];
      const get_error = value3.error;
      const value4 = [];
      value4[0] = get_error;
      H.append(value4, value, 1);
      return Reflect.apply(value2, void 0, value4);
    }, env);
  }

  // F30873 · info
  function make30873(env) {
    return H.capture(function info() {
      "use strict";
      const value = H.rest(arguments, 0);
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = env[0];
      const get_info = value3.info;
      const value4 = [];
      value4[0] = get_info;
      H.append(value4, value, 1);
      return Reflect.apply(value2, void 0, value4);
    }, env);
  }

  // F30874
  function make30874(env) {
    return H.capture(function fn30874(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = arg1;
            r3 = arg2;
            r0 = 0;
            if (r0 === r3) { block = 146; continue; }
            r0 = 1;
            if (r0 === r3) { block = 119; continue; }
            r0 = 2;
            if (r0 === r3) { block = 92; continue; }
            r0 = 3;
            if (r0 === r3) { block = 66; continue; }
            r3 = env.p;
            r5 = r3[0];
            r3 = r2[0];
            r3 = r3.log;
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3, r4]);
            block = 171; continue;
          case 66:
            r3 = env.p;
            r5 = r3[0];
            r3 = r2[0];
            r3 = r3.error;
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3, r4]);
            block = 171; continue;
          case 92:
            r3 = env.p;
            r5 = r3[0];
            r3 = r2[0];
            r3 = r3.warn;
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3, r4]);
            block = 171; continue;
          case 119:
            r3 = env.p;
            r5 = r3[0];
            r3 = r2[0];
            r3 = r3.log;
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3, r4]);
            block = 171; continue;
          case 146:
            r3 = env.p;
            r3 = r3[0];
            r2 = r2[0];
            r2 = r2.debug;
            r1 = void 0;
            r2 = Reflect.apply(r3, r1, [r2, r4]);
          case 171:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  return make666(void 0);
};
