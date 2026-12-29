// Metro 700 · flushEarlyLogs
module.exports = function(H) {
  // F701
  function make701(env) {
    return H.capture(function module700(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[12] = make6498(scope);
      scope[13] = make6499(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      Reflect.apply(get_default3, imported5, [imported6]);
      const value10 = dependencies[0];
      const imported7 = metroRequire(value10);
      const get_default4 = imported7.default;
      const value11 = dependencies[4];
      const imported8 = metroRequire(value11);
      Reflect.apply(get_default4, imported7, [imported8]);
      const value12 = [];
      scope[4] = value12;
      scope[5] = null;
      scope[6] = null;
      scope[7] = null;
      scope[8] = null;
      scope[9] = false;
      const value13 = [];
      scope[10] = value13;
      const value14 = {enable: null, disable: null, registerBundle: null, log: null, setup: null};
      value14.enable = make6500(scope);
      value14.disable = make6501(scope);
      value14.registerBundle = make6502(scope);
      value14.log = make6503(scope);
      value14.setup = make6504(scope);
      scope[11] = value14;
      exports.default = value14;
      return void 0;
    }, env);
  }

  // F6498 · flushEarlyLogs
  function make6498(env) {
    return H.capture(function flushEarlyLogs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              handler = 40;
              r4 = r2[10];
              r1 = r4;
              r3 = r4.forEach;
              r0 = make20530(r2);
              r0 = Reflect.apply(r3, r4, [r0]);
              handler = -1;
              r3 = r1;
              r0 = 0;
              r3.length = r0;
              r0 = void 0;
              return r0;
            case 40:
              handler = -1;
              r0 = caught;
              r2 = r2[10];
              r1 = r2;
              r1 = 0;
              r2.length = r1;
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

  // F6499 · showCompileError
  function make6499(env) {
    return H.capture(function showCompileError() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[8];
      r0 = null;
      if (!(r3 === r0)) {
        r4 = r2[0];
        r3 = r2[1];
        r3 = r3[10];
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
        r4 = r3.default;
        r3 = r4;
        if (r3) {
          r3 = r4.dismissRedbox;
        }
        if (r3) {
          r3 = r4.dismissRedbox;
          r3 = Reflect.apply(r3, r4, []);
        }
        r6 = r2[8];
        r2[8] = r0;
        r2 = globalThis;
        r2 = H.globalValue("Error");
        r3 = void 0;
        r7 = r3;
        r2 = Reflect.construct(r2, [r6]);
        r2 = H.isObject(r2) ? r2 : r3;
        r0 = true;
        r2.preventSymbolication = r0;
        throw r2;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F6500 · enable
  function make6500(env) {
    return H.capture(function enable() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[6];
              r1 = null;
              if (!(r2 === r1)) { block = 201; continue; }
              r3 = r0[0];
              r2 = r0[1];
              r4 = r2[5];
              r1 = void 0;
              r6 = Reflect.apply(r3, r1, [r4]);
              r5 = r0[5];
              r4 = "Expected HMRClient.setup() call at startup.";
              r4 = Reflect.apply(r6, r1, [r5, r4]);
              r2 = r2[6];
              r2 = Reflect.apply(r3, r1, [r2]);
              r3 = r2.default;
              r5 = r0[5];
              r4 = r5.send;
              r2 = globalThis;
              r7 = H.globalValue("JSON");
              r6 = r7.stringify;
              r2 = {type: "log-opt-in"};
              r2 = Reflect.apply(r6, r7, [r2]);
              r2 = Reflect.apply(r4, r5, [r2]);
              r4 = r0[5];
              r2 = r4.hasPendingUpdates;
              r2 = Reflect.apply(r2, r4, []);
              if (!r2) { block = 147; continue; }
              r6 = r3.showMessage;
              r5 = "refresh";
              r4 = "Refreshing...";
              r4 = Reflect.apply(r6, r3, [r4, r5]);
            case 147:
              handler = 184;
              r5 = r0[5];
              r4 = r5.enable;
              r4 = Reflect.apply(r4, r5, []);
              handler = -1;
              if (!r2) { block = 174; continue; }
              r4 = r3.hide;
              r4 = Reflect.apply(r4, r3, []);
            case 174:
              handler = -1;
              r4 = r0[13];
              r4 = Reflect.apply(r4, r1, []);
              return r1;
            case 184:
              handler = -1;
              r1 = caught;
              if (!r2) { block = 199; continue; }
              r2 = r3.hide;
              r2 = Reflect.apply(r2, r3, []);
            case 199:
              handler = -1;
              throw r1;
            case 201:
              handler = -1;
              r1 = globalThis;
              r2 = H.globalValue("Error");
              r9 = r0[6];
              r1 = void 0;
              r10 = r1;
              r0 = Reflect.construct(r2, [r9]);
              r0 = H.isObject(r0) ? r0 : r1;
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

  // F6501 · disable
  function make6501(env) {
    return H.capture(function disable() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const value5 = env[5];
      value4(value5, "Expected HMRClient.setup() call at startup.");
      const value6 = env[5];
      const get_disable = value6.disable;
      Reflect.apply(get_disable, value6, []);
      return void 0;
    }, env);
  }

  // F6502 · registerBundle
  function make6502(env) {
    return H.capture(function registerBundle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r6 = r8[0];
            r5 = r8[1];
            r7 = r5[5];
            r2 = void 0;
            r9 = Reflect.apply(r6, r2, [r7]);
            r7 = r8[7];
            r3 = null;
            r1 = r7 != r3;
            if (!r1) { block = 43; continue; }
            r7 = r8[5];
            r1 = r7 != r3;
          case 43:
            r10 = arg1;
            r7 = "Expected HMRClient.setup() call at startup.";
            r7 = Reflect.apply(r9, r2, [r1, r7]);
            r9 = r10.startsWith;
            r7 = r8[7];
            r7 = Reflect.apply(r9, r10, [r7]);
            if (r7) { block = 77; continue; }
            return r2;
          case 77:
            r7 = r8[4];
            r9 = r7.push;
            r9 = Reflect.apply(r9, r7, [r10]);
            r10 = r8[5];
            r8 = r8[6];
            if (!(r8 == r3)) { block = 165; continue; }
            r8 = r7.length;
            r0 = 0;
            if (!(r8 > r0)) { block = 196; continue; }
            r9 = r10.send;
            r8 = globalThis;
            r12 = H.globalValue("JSON");
            r11 = r12.stringify;
            r8 = {type: "register-entrypoints", entryPoints: null};
            r8.entryPoints = r7;
            r8 = Reflect.apply(r11, r12, [r8]);
            r8 = Reflect.apply(r9, r10, [r8]);
            r7.length = r0;
            block = 196; continue;
          case 165:
            r5 = r5[9];
            r5 = Reflect.apply(r6, r2, [r5]);
            r7 = r5.default;
            r6 = r7.reload;
            r5 = "Bundle Splitting – Metro disconnected";
            r5 = Reflect.apply(r6, r7, [r5]);
          case 196:
            return r2;
        }
      }
    }, env);
  }

  // F6503 · log
  function make6503(env) {
    return H.capture(function log(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r6 = arg1;
              r7 = arg2;
              r0 = r5[5];
              if (r0) { block = 68; continue; }
              r1 = r5[10];
              r2 = r1.push;
              r0 = [];
              r0[0] = r6;
              r0[1] = r7;
              r0 = Reflect.apply(r2, r1, [r0]);
              r2 = r1.length;
              r0 = 100;
              if (!(r2 > r0)) { block = 64; continue; }
              r0 = r1.shift;
              r0 = Reflect.apply(r0, r1, []);
            case 64:
              handler = -1;
              r0 = void 0;
              return r0;
            case 68:
              handler = 136;
              r2 = r5[5];
              r1 = r2.send;
              r0 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.stringify;
              r0 = {type: "log", level: null, data: null};
              r0.level = r6;
              r6 = r7.map;
              r5 = make20531(r5);
              r5 = Reflect.apply(r6, r7, [r5]);
              r0.data = r5;
              r0 = Reflect.apply(r3, r4, [r0]);
              r0 = Reflect.apply(r1, r2, [r0]);
              block = 138; continue;
            case 136:
              handler = -1;
              r0 = caught;
            case 138:
              handler = -1;
              r0 = void 0;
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

  // F6504 · setup
  function make6504(env) {
    return H.capture(function setup(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = H.scope(env);
            r13 = arg3;
            r9[0] = r13;
            r12 = arg4;
            r9[1] = r12;
            r20 = arguments[5];
            r1 = void 0;
            if (!(r20 === r1)) { block = 32; continue; }
            r20 = "http";
          case 32:
            r3 = env;
            r19 = arg1;
            r18 = arg2;
            r9[2] = r1;
            r9[3] = r1;
            r9[4] = r1;
            r9[5] = r1;
            r5 = r3[0];
            r4 = r3[1];
            r6 = r4[5];
            r7 = Reflect.apply(r5, r1, [r6]);
            r6 = "Missing required parameter `platform`";
            r6 = Reflect.apply(r7, r1, [r19, r6]);
            r6 = r4[5];
            r7 = Reflect.apply(r5, r1, [r6]);
            r6 = "Missing required parameter `bundleEntry`";
            r6 = Reflect.apply(r7, r1, [r18, r6]);
            r6 = r4[5];
            r7 = Reflect.apply(r5, r1, [r6]);
            r6 = "Missing required parameter `host`";
            r6 = Reflect.apply(r7, r1, [r13, r6]);
            r6 = r4[5];
            r7 = Reflect.apply(r5, r1, [r6]);
            r6 = r3[5];
            r2 = !r6;
            r6 = "Cannot initialize hmrClient twice";
            r6 = Reflect.apply(r7, r1, [r2, r6]);
            r6 = r3[2];
            r7 = r6.default;
            r7 = Reflect.apply(r7, r1, []);
            r7 = r7.bundleLoadedFromServer;
            if (r7) { block = 180; continue; }
            return r1;
          case 180:
            r7 = r4[6];
            r7 = Reflect.apply(r5, r1, [r7]);
            r7 = r7.default;
            r9[2] = r7;
            r2 = null;
            r8 = r13;
            if (r12 === r2) { block = 242; continue; }
            r11 = "";
            r8 = r13;
            if (r12 === r11) { block = 242; continue; }
            r7 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r10 = r7.concat;
            r7 = ":";
            r8 = Reflect.apply(r10, r11, [r13, r7, r12]);
          case 242:
            r7 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r10 = r10.concat;
            r17 = "://";
            r16 = "";
            r10 = Reflect.apply(r10, r16, [r20, r17, r8]);
            r11 = r4[8];
            r13 = Reflect.apply(r5, r1, [r11]);
            r11 = H.globalValue("HermesInternal");
            r12 = r11.concat;
            r11 = "/hot";
            r27 = Reflect.apply(r12, r16, [r10, r11]);
            r12 = void 0;
            r28 = r12;
            r11 = Reflect.construct(r13, [r27]);
            r12 = H.isObject(r11) ? r11 : r12;
            r9[3] = r12;
            r3[7] = r10;
            r3[5] = r12;
            r6 = r6.default;
            r6 = Reflect.apply(r6, r1, []);
            r11 = r6.fullBundleUrl;
            r6 = r3[4];
            r10 = r6.push;
            r15 = r8;
            if (!(r11 == r2)) { block = 407; continue; }
            r8 = H.globalValue("HermesInternal");
            r14 = r8.concat;
            r22 = "&platform=";
            r24 = "/hot?bundleEntry=";
            r28 = r16;
            r27 = r20;
            r26 = r17;
            r25 = r15;
            r23 = r18;
            r21 = r19;
            r11 = Reflect.apply(r14, r28, [r27, r26, r25, r24, r23, r22, r21]);
          case 407:
            r8 = arg5;
            r10 = Reflect.apply(r10, r6, [r11]);
            r13 = r12.on;
            r11 = "connection-error";
            r10 = make20532(r9);
            r10 = Reflect.apply(r13, r12, [r11, r10]);
            r0 = 0;
            r9[4] = r0;
            r9[5] = r2;
            r13 = r12.on;
            r11 = "update-start";
            r10 = make20533(r9);
            r10 = Reflect.apply(r13, r12, [r11, r10]);
            r13 = r12.on;
            r11 = "update";
            r10 = make20534(r9);
            r10 = Reflect.apply(r13, r12, [r11, r10]);
            r13 = r12.on;
            r11 = "update-done";
            r10 = make20535(r9);
            r10 = Reflect.apply(r13, r12, [r11, r10]);
            r11 = r12.on;
            r10 = "error";
            r9 = make20536(r9);
            r9 = Reflect.apply(r11, r12, [r10, r9]);
            r11 = r12.on;
            r10 = "close";
            r9 = make20537(r3);
            r9 = Reflect.apply(r11, r12, [r10, r9]);
            r9 = r3[11];
            if (r8) { block = 576; continue; }
            r8 = r9.disable;
            r8 = Reflect.apply(r8, r9, []);
            block = 586; continue;
          case 576:
            r8 = r9.enable;
            r8 = Reflect.apply(r8, r9, []);
          case 586:
            r9 = r3[5];
            r8 = r3[6];
            if (!(r8 == r2)) { block = 656; continue; }
            r8 = r6.length;
            if (!(r8 > r0)) { block = 687; continue; }
            r8 = r9.send;
            r11 = H.globalValue("JSON");
            r10 = r11.stringify;
            r7 = {type: "register-entrypoints", entryPoints: null};
            r7.entryPoints = r6;
            r7 = Reflect.apply(r10, r11, [r7]);
            r7 = Reflect.apply(r8, r9, [r7]);
            r6.length = r0;
            block = 687; continue;
          case 656:
            r4 = r4[9];
            r4 = Reflect.apply(r5, r1, [r4]);
            r6 = r4.default;
            r5 = r6.reload;
            r4 = "Bundle Splitting – Metro disconnected";
            r4 = Reflect.apply(r5, r6, [r4]);
          case 687:
            r4 = r3[12];
            r3 = r3[5];
            r2 = Reflect.apply(r4, r1, [r3]);
            return r1;
        }
      }
    }, env);
  }

  // F20530
  function make20530(env) {
    return H.capture(function fn20530(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      r4 = arg1;
      r3 = H.begin(r4);
      r5 = r4;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r6 = r3;
      r1 = void 0;
      r0 = r6 === r1;
      r6 = void 0;
      if (!(r0)) {
        r6 = r5;
      }
      r5 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r5 = void 0;
        r0 = r2;
        if (!(r2)) {
          r5 = r4;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = env;
      r4 = r3[11];
      r3 = r4.log;
      r3 = Reflect.apply(r3, r4, [r6, r5]);
      return r1;
    }, env);
  }

  // F20531
  function make20531(env) {
    return H.capture(function fn20531(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r1 = r5;
      if (!(typeof r1 === "string")) {
        r2 = env;
        r7 = r2[0];
        r6 = r2[1];
        r2 = r6[7];
        r0 = void 0;
        r4 = Reflect.apply(r7, r0, [r2]);
        r3 = r4.format;
        r2 = {escapeString: true, highlight: true, maxDepth: 3, min: true, plugins: null};
        r6 = r6[7];
        r6 = Reflect.apply(r7, r0, [r6]);
        r6 = r6.plugins;
        r7 = r6.ReactElement;
        r6 = [];
        r6[0] = r7;
        r2.plugins = r6;
        r1 = Reflect.apply(r3, r4, [r5, r2]);
      }
      return r1;
    }, env);
  }

  // F20532
  function make20532(env) {
    return H.capture(function fn20532(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = env;
      r13 = r2[0];
      r11 = r2[1];
      r2 = arg1;
      r9 = r2.message;
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r10 = "\n\nError: ";
      r12 = ":";
      r14 = "\n\nURL: ";
      r3 = Reflect.apply(r5, r14, [r13, r12, r11, r10, r9]);
      r2 = "Cannot connect to Metro.\n\nTry the following to fix the issue:\n- Ensure that Metro is running and available on the same network\n- Ensure that your device/emulator is connected to your machine and has USB debugging enabled - run 'adb devices' to see a list of connected devices\n- If you're on a physical device connected to the same machine, run 'adb reverse tcp:8081 tcp:8081' to forward requests from your device\n- If your device is on the same Wi-Fi network, set 'Debug server host & port for device' in 'Dev settings' to your machine's IP address and the port of the local dev server - e.g. 10.0.1.1:8081";
      r5 = r2 + r3;
      r2 = env.p;
      r4 = r2[0];
      r3 = r2[1];
      r6 = r3[5];
      r0 = void 0;
      r8 = Reflect.apply(r4, r0, [r6]);
      r7 = r2[5];
      r6 = "Expected HMRClient.setup() call at startup.";
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r6 = r2[6];
      r1 = null;
      if (!(!(r6 === r1))) {
        r2[6] = r5;
        r3 = r3[6];
        r3 = Reflect.apply(r4, r0, [r3]);
        r6 = r3.default;
        r3 = r6.hide;
        r3 = Reflect.apply(r3, r6, []);
        r4 = r2[5];
        r3 = r4.isEnabled;
        r3 = Reflect.apply(r3, r4, []);
        if (r3) {
          r1 = r2[9];
          if (r1) {
            r5 = r6.showMessage;
            r4 = "error";
            r3 = "Fast Refresh disconnected. Reload app to reconnect.";
            r2 = {dismissButton: true};
            r2 = Reflect.apply(r5, r6, [r3, r4, r2]);
          }
        }
      }
      return r0;
    }, env);
  }

  // F20533
  function make20533(env) {
    return H.capture(function fn20533(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = arg1;
      r3 = r3.isInitialUpdate;
      r1 = r2[4];
      r0 = H.inc(r1);
      r2[4] = r0;
      r4 = env.p;
      r1 = null;
      r4[8] = r1;
      r1 = true;
      r4[9] = r1;
      r5 = r2[3];
      r4 = r5.isEnabled;
      r4 = Reflect.apply(r4, r5, []);
      if (r4) {
        if (!(r3)) {
          r5 = r2[2];
          r4 = r5.showMessage;
          r3 = "refresh";
          r2 = "Refreshing...";
          r2 = Reflect.apply(r4, r5, [r2, r3]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F20534
  function make20534(env) {
    return H.capture(function fn20534(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r1 = r1.isInitialUpdate;
      r2 = env;
      r3 = r2[3];
      r2 = r3.isEnabled;
      r2 = Reflect.apply(r2, r3, []);
      if (r2) {
        if (!(r1)) {
          r1 = env.p;
          r3 = r1[0];
          r2 = r1[1];
          r2 = r2[10];
          r0 = void 0;
          r2 = Reflect.apply(r3, r0, [r2]);
          r3 = r2.default;
          r2 = r3;
          if (r2) {
            r2 = r3.dismissRedbox;
          }
          if (r2) {
            r2 = r3.dismissRedbox;
            r2 = Reflect.apply(r2, r3, []);
          }
          r1 = r1[3];
          r2 = r1.default;
          r1 = r2.clearAllLogs;
          r1 = Reflect.apply(r1, r2, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F20535
  function make20535(env) {
    return H.capture(function fn20535(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r2 = r5[4];
      r0 = H.dec(r2);
      r5[4] = r0;
      r1 = 0;
      if (!(!(r0 === r1))) {
        r6 = arg1;
        r7 = r5[2];
        r4 = r7.hide;
        r4 = Reflect.apply(r4, r7, []);
        r2 = null;
        r3 = r6 == r2;
        r4 = void 0;
        if (!(r3)) {
          r4 = r6.changeId;
        }
        if (!(r4 == r2)) {
          r6 = r5[5];
          if (!(r4 === r6)) {
            r5[5] = r4;
            r4 = globalThis;
            r8 = H.globalValue("performance");
            r7 = r8.mark;
            r6 = {detail: null};
            r5 = {devtools: null};
            r9 = {dataType: "marker", color: "primary", tooltipText: "Fast Refresh ⚛"};
            r5.devtools = r9;
            r6.detail = r5;
            r5 = "Fast Refresh - Update done";
            r5 = Reflect.apply(r7, r8, [r5, r6]);
            r5 = H.globalValue("globalThis");
            r5 = r5.__notifyFastRefreshComplete;
            if (!(!(typeof r5 === "function"))) {
              r5 = H.globalValue("globalThis");
              r4 = r5.__notifyFastRefreshComplete;
              r4 = Reflect.apply(r4, r5, []);
            }
          }
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F20536
  function make20536(env) {
    return H.capture(function fn20536(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = arg1;
            r5 = r3.type;
            r4 = "GraphNotFoundError";
            if (r5 === r4) { block = 375; continue; }
            r5 = r3.type;
            r4 = "RevisionNotFoundError";
            if (r5 === r4) { block = 208; continue; }
            r8 = r3.type;
            r7 = r3.message;
            r3 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r6 = r4.concat;
            r5 = " ";
            r4 = "";
            r5 = Reflect.apply(r6, r4, [r8, r5, r7]);
            r4 = env.p;
            r4[8] = r5;
            r6 = r2[3];
            r5 = r6.isEnabled;
            r5 = Reflect.apply(r5, r6, []);
            if (!r5) { block = 528; continue; }
            r5 = r4[8];
            r0 = null;
            if (r5 === r0) { block = 528; continue; }
            r6 = r4[0];
            r5 = r4[1];
            r5 = r5[10];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r5.default;
            r5 = r6;
            if (!r5) { block = 156; continue; }
            r5 = r6.dismissRedbox;
          case 156:
            if (!r5) { block = 169; continue; }
            r5 = r6.dismissRedbox;
            r5 = Reflect.apply(r5, r6, []);
          case 169:
            r11 = r4[8];
            r4[8] = r0;
            r3 = H.globalValue("Error");
            r4 = void 0;
            r12 = r4;
            r3 = Reflect.construct(r3, [r11]);
            r3 = H.isObject(r3) ? r3 : r4;
            r0 = true;
            r3.preventSymbolication = r0;
            throw r3;
          case 208:
            r4 = r2[3];
            r3 = r4.close;
            r3 = Reflect.apply(r3, r4, []);
            r3 = env.p;
            r5 = r3[0];
            r4 = r3[1];
            r6 = r4[5];
            r0 = void 0;
            r8 = Reflect.apply(r5, r0, [r6]);
            r7 = r3[5];
            r6 = "Expected HMRClient.setup() call at startup.";
            r6 = Reflect.apply(r8, r0, [r7, r6]);
            r6 = r3[6];
            r1 = null;
            if (!(r6 === r1)) { block = 528; continue; }
            r6 = "Metro and the client are out of sync. Reload to reconnect.";
            r3[6] = r6;
            r4 = r4[6];
            r4 = Reflect.apply(r5, r0, [r4]);
            r7 = r4.default;
            r4 = r7.hide;
            r4 = Reflect.apply(r4, r7, []);
            r5 = r3[5];
            r4 = r5.isEnabled;
            r4 = Reflect.apply(r4, r5, []);
            if (!r4) { block = 528; continue; }
            r0 = r3[9];
            if (!r0) { block = 528; continue; }
            r6 = r7.showMessage;
            r5 = "error";
            r4 = "Fast Refresh disconnected. Reload app to reconnect.";
            r3 = {dismissButton: true};
            r3 = Reflect.apply(r6, r7, [r4, r5, r3]);
            block = 528; continue;
          case 375:
            r3 = r2[3];
            r2 = r3.close;
            r2 = Reflect.apply(r2, r3, []);
            r2 = env.p;
            r4 = r2[0];
            r3 = r2[1];
            r5 = r3[5];
            r0 = void 0;
            r7 = Reflect.apply(r4, r0, [r5]);
            r6 = r2[5];
            r5 = "Expected HMRClient.setup() call at startup.";
            r5 = Reflect.apply(r7, r0, [r6, r5]);
            r5 = r2[6];
            r1 = null;
            if (!(r5 === r1)) { block = 528; continue; }
            r5 = "Metro has restarted since the last edit. Reload to reconnect.";
            r2[6] = r5;
            r3 = r3[6];
            r3 = Reflect.apply(r4, r0, [r3]);
            r6 = r3.default;
            r3 = r6.hide;
            r3 = Reflect.apply(r3, r6, []);
            r4 = r2[5];
            r3 = r4.isEnabled;
            r3 = Reflect.apply(r3, r4, []);
            if (!r3) { block = 528; continue; }
            r0 = r2[9];
            if (!r0) { block = 528; continue; }
            r5 = r6.showMessage;
            r4 = "error";
            r3 = "Fast Refresh disconnected. Reload app to reconnect.";
            r2 = {dismissButton: true};
            r2 = Reflect.apply(r5, r6, [r3, r4, r2]);
          case 528:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F20537
  function make20537(env) {
    return H.capture(function fn20537(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = arg1;
      r2 = null;
      r1 = r4 == r2;
      if (!(r1)) {
        r5 = r4.code;
        r0 = 1000;
        r1 = r5 === r0;
      }
      if (!(r1)) {
        r5 = r4.code;
        r0 = 1005;
        r1 = r5 === r0;
      }
      if (!(r1)) {
        r5 = r4.code;
        r1 = r5 == r2;
      }
      r8 = "Disconnected from Metro.";
      if (!(r1)) {
        r14 = r4.code;
        r12 = r4.reason;
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r7 = r4.concat;
        r11 = "\").";
        r13 = ": \"";
        r15 = "Disconnected from Metro (";
        r8 = Reflect.apply(r7, r15, [r14, r13, r12, r11]);
      }
      r4 = env;
      r5 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r7 = r5.concat;
      r6 = "\n\nTo reconnect:\n- Ensure that Metro is running and available on the same network\n- Reload this app (will trigger further help if Metro cannot be connected to)\n      ";
      r5 = "";
      r7 = Reflect.apply(r7, r5, [r8, r6]);
      r6 = r4[0];
      r5 = r4[1];
      r8 = r5[5];
      r1 = void 0;
      r10 = Reflect.apply(r6, r1, [r8]);
      r9 = r4[5];
      r8 = "Expected HMRClient.setup() call at startup.";
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r8 = r4[6];
      if (!(!(r8 === r2))) {
        r4[6] = r7;
        r5 = r5[6];
        r5 = Reflect.apply(r6, r1, [r5]);
        r8 = r5.default;
        r5 = r8.hide;
        r5 = Reflect.apply(r5, r8, []);
        r6 = r4[5];
        r5 = r6.isEnabled;
        r5 = Reflect.apply(r5, r6, []);
        if (r5) {
          r2 = r4[9];
          if (r2) {
            r7 = r8.showMessage;
            r6 = "error";
            r5 = "Fast Refresh disconnected. Reload app to reconnect.";
            r4 = {dismissButton: true};
            r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
          }
        }
      }
      return r1;
    }, env);
  }

  return make701(void 0);
};
