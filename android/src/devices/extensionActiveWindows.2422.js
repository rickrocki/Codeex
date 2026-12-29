// Metro 2422 · extensionActiveWindows
module.exports = function(H) {
  // F2423
  function make2423(env) {
    return H.capture(function module2422(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[11] = make16716(scope);
      scope[12] = make16717(scope);
      const fn_extensionActiveWindows = make16719(scope);
      scope[13] = fn_extensionActiveWindows;
      const fn_extensionWindowCapable = make16721(scope);
      scope[14] = fn_extensionWindowCapable;
      scope[17] = make16724(scope);
      scope[19] = make16725(scope);
      scope[20] = make16727(scope);
      scope[21] = make16728(scope);
      scope[22] = make16733(scope);
      scope[23] = make16735(scope);
      scope[24] = make16736(scope);
      scope[25] = make16738(scope);
      const fn_readExtensionWindowBrand = make16739(scope);
      scope[26] = fn_readExtensionWindowBrand;
      scope[27] = make16740(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EXTENSION_INTENT_EVENT = void 0;
      exports.EXTENSION_TASK_REMOVED_EVENT = void 0;
      exports.closeExtensionWindow = make16729(scope);
      exports.extensionActiveWindows = fn_extensionActiveWindows;
      exports.extensionApiForDevice = make16723(scope);
      exports.extensionRequestOfLaunch = make16732(scope);
      exports.extensionWindowActive = make16718(scope);
      exports.extensionWindowCapable = fn_extensionWindowCapable;
      exports.minimizeExtensionWindow = make16730(scope);
      exports.noteExtensionWindowClosed = make16731(scope);
      exports.openExtensionWindow = make16726(scope);
      exports.readExtensionWindowBrand = fn_readExtensionWindowBrand;
      exports.readExtensionWindowPreference = make16737(scope);
      exports.rememberExtensionApis = make16722(scope);
      exports.subscribeExtensionIntent = make16734(scope);
      exports.subscribeExtensionWindow = make16720(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const get_NativeModules = imported3.NativeModules;
      const get_DSHExtension = get_NativeModules.DSHExtension;
      scope[5] = get_DSHExtension;
      exports.EXTENSION_TASK_REMOVED_EVENT = "dsh.extension.taskRemoved";
      exports.EXTENSION_INTENT_EVENT = "dsh.extension.intent";
      scope[6] = "dsh.extension.intent";
      const global_Map = H.globalValue("Map");
      const value9 = Reflect.construct(global_Map, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[7] = value10;
      scope[8] = "__legacy__";
      scope[9] = null;
      const global_Set = H.globalValue("Set");
      const value11 = Reflect.construct(global_Set, []);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[10] = value12;
      const global_Map2 = H.globalValue("Map");
      const value13 = Reflect.construct(global_Map2, []);
      const value14 = H.isObject(value13) ? value13 : void 0;
      scope[15] = value14;
      scope[16] = null;
      scope[18] = 0;
      const get_DeviceEventEmitter = imported3.DeviceEventEmitter;
      const get_addListener = get_DeviceEventEmitter.addListener;
      const value15 = make16741(scope);
      Reflect.apply(get_addListener, get_DeviceEventEmitter, ["dsh.extension.taskRemoved", value15]);
      scope[28] = make16742(void 0);
      return void 0;
    }, env);
  }

  // F16716 · notify
  function make16716(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = r3[10];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 47; continue; }
              handler = 40;
              r4 = r3[9];
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 15; continue;
            case 40:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 47:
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

  // F16717 · publish
  function make16717(env) {
    return H.capture(function publish(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = arg1;
            r8 = arg2;
            r1 = null;
            if (!(r5 === r1)) { block = 147; continue; }
            r2 = void 0;
            if (r8 === r2) { block = 127; continue; }
            r10 = r4[7];
            r7 = r10.delete;
            if (r8 === r2) { block = 48; continue; }
            r9 = "";
            r6 = r8;
            if (!(r8 === r9)) { block = 52; continue; }
          case 48:
            r6 = r4[8];
          case 52:
            r6 = Reflect.apply(r7, r10, [r6]);
            r6 = globalThis;
            r9 = H.globalValue("Array");
            r7 = r9.from;
            r6 = r10.values;
            r6 = Reflect.apply(r6, r10, []);
            r7 = Reflect.apply(r7, r9, [r6]);
            r9 = r7.length;
            r0 = 0;
            r6 = null;
            if (r9 === r0) { block = 113; continue; }
            r9 = r7.length;
            r0 = 1;
            r0 = r9 - r0;
            r6 = r7[r0];
          case 113:
            r4[9] = r6;
            r6 = r4[11];
            r3 = Reflect.apply(r6, r2, []);
            return r2;
          case 127:
            r7 = r4[7];
            r6 = r7.clear;
            r6 = Reflect.apply(r6, r7, []);
            r4[9] = r1;
            block = 193; continue;
          case 147:
            if (!(r8 == r1)) { block = 156; continue; }
            r8 = r5.instanceId;
          case 156:
            r1 = void 0;
            if (r8 === r1) { block = 170; continue; }
            r6 = "";
            if (!(r8 === r6)) { block = 174; continue; }
          case 170:
            r8 = r4[8];
          case 174:
            r7 = r4[7];
            r6 = r7.set;
            r6 = Reflect.apply(r6, r7, [r8, r5]);
            r4[9] = r5;
          case 193:
            r4 = r4[11];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, []);
            return r1;
        }
      }
    }, env);
  }

  // F16718 · extensionWindowActive
  function make16718(env) {
    return H.capture(function extensionWindowActive() {
      return env[9];
    }, env);
  }

  // F16719 · extensionActiveWindows
  function make16719(env) {
    return H.capture(function extensionActiveWindows() {
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value = env[7];
      const get_values = value.values;
      const value2 = Reflect.apply(get_values, value, []);
      return Reflect.apply(get_from, global_Array, [value2]);
    }, env);
  }

  // F16720 · subscribeExtensionWindow
  function make16720(env) {
    return H.capture(function subscribeExtensionWindow(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[10];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27248(scope);
    }, env);
  }

  // F16721 · extensionWindowCapable
  function make16721(env) {
    return H.capture(function extensionWindowCapable() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_standaloneCapable = value4.standaloneCapable;
      return get_standaloneCapable();
    }, env);
  }

  // F16722 · rememberExtensionApis
  function make16722(env) {
    return H.capture(function rememberExtensionApis(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = void 0;
              r5 = void 0;
              r4 = void 0;
              r3 = r2[15];
              r1 = r3.clear;
              r1 = Reflect.apply(r1, r3, []);
              r1 = arg1;
              r3 = H.begin(r1);
            case 29:
              handler = -1;
              r6 = r1;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r6 = r3;
              if (r6 === r0) { block = 143; continue; }
              handler = 136;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r0;
              r8 = void 0;
              if (r7) { block = 71; continue; }
              r8 = r10;
            case 71:
              handler = 136;
              r5 = r8;
              r8 = void 0;
              if (r7) { block = 104; continue; }
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              r9 = r9 === r0;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 104; continue; }
              r8 = r10;
              r7 = r9;
            case 104:
              handler = 136;
              r4 = r8;
              if (r7) { block = 113; continue; }
              H.close(r6, false);
            case 113:
              handler = 136;
              r9 = r2[15];
              r8 = r9.set;
              r7 = r5;
              r6 = r4;
              r6 = Reflect.apply(r8, r9, [r7, r6]);
              block = 29; continue;
            case 136:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 143:
              handler = -1;
              r1 = arg2;
              r2[16] = r1;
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

  // F16723 · extensionApiForDevice
  function make16723(env) {
    return H.capture(function extensionApiForDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = arg1;
            r1 = void 0;
            if (r4 === r1) { block = 26; continue; }
            r1 = null;
            if (r4 === r1) { block = 26; continue; }
            r3 = "";
            if (!(r4 === r3)) { block = 67; continue; }
          case 26:
            r5 = r2[16];
            r0 = null;
            r3 = null;
            if (r5 === r3) { block = 65; continue; }
            r7 = r2[15];
            r6 = r7.get;
            r5 = r2[16];
            r5 = Reflect.apply(r6, r7, [r5]);
            if (!(r5 == r0)) { block = 62; continue; }
            r5 = null;
          case 62:
            r3 = r5;
          case 65:
            return r3;
          case 67:
            r3 = r2[15];
            r2 = r3.get;
            r2 = Reflect.apply(r2, r3, [r4]);
            if (!(r2 == r1)) { block = 87; continue; }
            r2 = null;
          case 87:
            return r2;
        }
      }
    }, env);
  }

  // F16724 · deviceIdForLaunch
  function make16724(env) {
    return H.capture(function deviceIdForLaunch(arg1) {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = void 0;
            if (r1 === r2) { block = 17; continue; }
            r3 = "";
            if (!(r1 === r3)) { block = 37; continue; }
          case 17:
            r3 = env;
            r3 = r3[16];
            r0 = null;
            r2 = void 0;
            if (r3 === r0) { block = 35; continue; }
            r2 = r3;
          case 35:
            return r2;
          case 37:
            return r1;
        }
      }
    }, env);
  }

  // F16725 · newExtensionInstanceId
  function make16725(env) {
    return H.capture(function newExtensionInstanceId() {
      const value = env[18];
      const value2 = value + 1;
      env[18] = value2;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value3 = Reflect.apply(get_now, global_Date, []);
      const get_toString = value3.toString;
      const value4 = Reflect.apply(get_toString, value3, [36]);
      const value5 = env[18];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "dsh-ext-", [value4, "-", value5]);
    }, env);
  }

  // F16726 · openExtensionWindow
  function make16726(env) {
    return H.capture(function openExtensionWindow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[20];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F16727 · _openExtensionWindow
  function make16727(env) {
    return H.capture(function _openExtensionWindow() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27249(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[20] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F16728 · closeState
  function make16728(env) {
    return H.capture(function closeState(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r2 = void 0;
            if (r5 === r2) { block = 112; continue; }
            r7 = r3[7];
            r4 = r7.delete;
            if (r5 === r2) { block = 33; continue; }
            r6 = "";
            if (!(r5 === r6)) { block = 37; continue; }
          case 33:
            r5 = r3[8];
          case 37:
            r4 = Reflect.apply(r4, r7, [r5]);
            r4 = globalThis;
            r6 = H.globalValue("Array");
            r5 = r6.from;
            r4 = r7.values;
            r4 = Reflect.apply(r4, r7, []);
            r5 = Reflect.apply(r5, r6, [r4]);
            r6 = r5.length;
            r0 = 0;
            r4 = null;
            if (r6 === r0) { block = 98; continue; }
            r6 = r5.length;
            r0 = 1;
            r0 = r6 - r0;
            r4 = r5[r0];
          case 98:
            r3[9] = r4;
            r4 = r3[11];
            r1 = Reflect.apply(r4, r2, []);
            block = 123; continue;
          case 112:
            r3 = r3[12];
            r1 = null;
            r1 = Reflect.apply(r3, r2, [r1]);
          case 123:
            return r2;
        }
      }
    }, env);
  }

  // F16729 · closeExtensionWindow
  function make16729(env) {
    return H.capture(function closeExtensionWindow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = r1[21];
              r0 = void 0;
              r2 = arg1;
              r2 = Reflect.apply(r3, r0, [r2]);
              handler = 43;
              r2 = r1[5];
              r3 = null;
              if (r2 == r3) { block = 41; continue; }
              r1 = r2.close;
              if (r1 == r3) { block = 41; continue; }
              r1 = Reflect.apply(r1, r2, []);
            case 41:
              handler = 43;
              block = 45; continue;
            case 43:
              handler = -1;
              r1 = caught;
            case 45:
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

  // F16730 · minimizeExtensionWindow
  function make16730(env) {
    return H.capture(function minimizeExtensionWindow() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 29;
              r0 = env;
              r1 = r0[5];
              r2 = null;
              if (r1 == r2) { block = 27; continue; }
              r0 = r1.minimize;
              if (r0 == r2) { block = 27; continue; }
              r0 = Reflect.apply(r0, r1, []);
            case 27:
              handler = 29;
              block = 31; continue;
            case 29:
              handler = -1;
              r0 = caught;
            case 31:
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

  // F16731 · noteExtensionWindowClosed
  function make16731(env) {
    return H.capture(function noteExtensionWindowClosed(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r2 = void 0;
            if (r5 === r2) { block = 112; continue; }
            r7 = r3[7];
            r4 = r7.delete;
            if (r5 === r2) { block = 33; continue; }
            r6 = "";
            if (!(r5 === r6)) { block = 37; continue; }
          case 33:
            r5 = r3[8];
          case 37:
            r4 = Reflect.apply(r4, r7, [r5]);
            r4 = globalThis;
            r6 = H.globalValue("Array");
            r5 = r6.from;
            r4 = r7.values;
            r4 = Reflect.apply(r4, r7, []);
            r5 = Reflect.apply(r5, r6, [r4]);
            r6 = r5.length;
            r0 = 0;
            r4 = null;
            if (r6 === r0) { block = 98; continue; }
            r6 = r5.length;
            r0 = 1;
            r0 = r6 - r0;
            r4 = r5[r0];
          case 98:
            r3[9] = r4;
            r4 = r3[11];
            r1 = Reflect.apply(r4, r2, []);
            block = 123; continue;
          case 112:
            r3 = r3[12];
            r1 = null;
            r1 = Reflect.apply(r3, r2, [r1]);
          case 123:
            return r2;
        }
      }
    }, env);
  }

  // F16732 · extensionRequestOfLaunch
  function make16732(env) {
    return H.capture(function extensionRequestOfLaunch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[5];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.parseWindowPayload;
      r2 = arg1;
      r3 = Reflect.apply(r3, r0, [r2]);
      r1 = null;
      if (!(r3 === r1)) {
        r2 = {slug: null, versionName: null, title: null};
        r4 = r3.slug;
        r2.slug = r4;
        r4 = r3.versionName;
        r2.versionName = r4;
        r4 = r3.title;
        r2.title = r4;
        r4 = r3.sessionId;
        if (!(r4 === r0)) {
          r4 = r3.sessionId;
          r2.sessionId = r4;
        }
        r4 = r3.cardId;
        if (!(r4 === r0)) {
          r4 = r3.cardId;
          r2.cardId = r4;
        }
        r4 = r3.deviceId;
        if (!(r4 === r0)) {
          r4 = r3.deviceId;
          r2.deviceId = r4;
        }
        r4 = r3.detail;
        if (!(r4 === r0)) {
          r3 = r3.detail;
          r2.detail = r3;
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F16733 · payloadFromEvent
  function make16733(env) {
    return H.capture(function payloadFromEvent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = arg1;
              r3 = r0[28];
              r2 = void 0;
              r3 = Reflect.apply(r3, r2, [r1]);
              r4 = r1;
              if (!r3) { block = 46; continue; }
              r3 = r1.payload;
              r4 = r1;
              if (!(typeof r3 === "string")) { block = 46; continue; }
              r4 = r1.payload;
            case 46:
              handler = -1;
              if (typeof r4 === "string") { block = 84; continue; }
              r3 = r0[0];
              r1 = r0[1];
              r1 = r1[5];
              r1 = Reflect.apply(r3, r2, [r1]);
              r1 = r1.parseWindowPayload;
              r1 = Reflect.apply(r1, r2, [r4]);
              return r1;
            case 84:
              handler = 132;
              r1 = r0[0];
              r0 = r0[1];
              r0 = r0[5];
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r0.parseWindowPayload;
              r0 = globalThis;
              r3 = H.globalValue("JSON");
              r0 = r3.parse;
              r0 = Reflect.apply(r0, r3, [r4]);
              r0 = Reflect.apply(r1, r2, [r0]);
              handler = -1;
              return r0;
            case 132:
              handler = -1;
              r0 = caught;
              r0 = null;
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

  // F16734 · subscribeExtensionIntent
  function make16734(env) {
    return H.capture(function subscribeExtensionIntent(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[3];
      const get_DeviceEventEmitter = value.DeviceEventEmitter;
      const get_addListener = get_DeviceEventEmitter.addListener;
      const value2 = env[6];
      const fn_onIntent = make27250(scope);
      const value3 = Reflect.apply(get_addListener, get_DeviceEventEmitter, [value2, fn_onIntent]);
      scope[2] = value3;
      return make27251(scope);
    }, env);
  }

  // F16735 · readWindowMeta
  function make16735(env) {
    return H.capture(function readWindowMeta(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[24];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F16736 · _readWindowMeta
  function make16736(env) {
    return H.capture(function _readWindowMeta() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27252(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[24] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F16737 · readExtensionWindowPreference
  function make16737(env) {
    return H.capture(function readExtensionWindowPreference(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[25];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F16738 · _readExtensionWindowPreference
  function make16738(env) {
    return H.capture(function _readExtensionWindowPreference() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27253(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[25] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F16739 · readExtensionWindowBrand
  function make16739(env) {
    return H.capture(function readExtensionWindowBrand(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[27];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F16740 · _readExtensionWindowBrand
  function make16740(env) {
    return H.capture(function _readExtensionWindowBrand() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27254(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[27] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F16741
  function make16741(env) {
    return H.capture(function fn16741(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = r3[28];
            if (typeof r4 === "function") { block = 25; continue; }
            r8 = "Trying to call a non-function";
            r4 = H.invalid(r8);
          case 25:
            r4 = arg1;
            r1 = typeof r4 === "object";
            if (!(typeof r4 === "object")) { block = 47; continue; }
            r2 = null;
            r1 = r4 !== r2;
          case 47:
            if (!r1) { block = 71; continue; }
            r5 = globalThis;
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r5 = Reflect.apply(r5, r6, [r4]);
            r1 = !r5;
          case 71:
            r2 = void 0;
            r5 = void 0;
            if (!r1) { block = 109; continue; }
            r6 = r4.instanceId;
            r4 = void 0;
            if (!(typeof r6 === "string")) { block = 106; continue; }
            r7 = "";
            r4 = void 0;
            if (r6 === r7) { block = 106; continue; }
            r4 = r6;
          case 106:
            r5 = r4;
          case 109:
            if (r5) { block = 125; continue; }
            r4 = r3[12];
            r1 = null;
            r1 = Reflect.apply(r4, r2, [r1]);
            block = 223; continue;
          case 125:
            r7 = r3[7];
            r4 = r7.delete;
            if (r5 === r2) { block = 146; continue; }
            r6 = "";
            if (!(r5 === r6)) { block = 150; continue; }
          case 146:
            r5 = r3[8];
          case 150:
            r4 = Reflect.apply(r4, r7, [r5]);
            r4 = globalThis;
            r6 = H.globalValue("Array");
            r5 = r6.from;
            r4 = r7.values;
            r4 = Reflect.apply(r4, r7, []);
            r5 = Reflect.apply(r5, r6, [r4]);
            r6 = r5.length;
            r0 = 0;
            r4 = null;
            if (r6 === r0) { block = 211; continue; }
            r6 = r5.length;
            r0 = 1;
            r0 = r6 - r0;
            r4 = r5[r0];
          case 211:
            r3[9] = r4;
            r3 = r3[11];
            r1 = Reflect.apply(r3, r2, []);
          case 223:
            return r2;
        }
      }
    }, env);
  }

  // F16742 · isRecord
  function make16742(env) {
    return H.capture(function isRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = typeof r4 === "object";
      if (!(!(typeof r4 === "object"))) {
        r1 = null;
        r0 = r4 !== r1;
      }
      if (r0) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F27248
  function make27248(env) {
    return H.capture(function fn27248() {
      const get_p = env.p;
      const value = get_p[10];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F27249
  function make27249(env) {
    return H.capture(function fn27249(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make34162(scope));
    }, env);
  }

  // F27250 · onIntent
  function make27250(env) {
    return H.capture(function onIntent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env.p;
            r3 = r4[28];
            if (typeof r3 === "function") { block = 25; continue; }
            r11 = "Trying to call a non-function";
            r3 = H.invalid(r11);
          case 25:
            r7 = arg1;
            r0 = typeof r7 === "object";
            if (!(typeof r7 === "object")) { block = 47; continue; }
            r1 = null;
            r0 = r7 !== r1;
          case 47:
            if (!r0) { block = 71; continue; }
            r3 = globalThis;
            r5 = H.globalValue("Array");
            r3 = r5.isArray;
            r3 = Reflect.apply(r3, r5, [r7]);
            r0 = !r3;
          case 71:
            r1 = void 0;
            r6 = void 0;
            if (!r0) { block = 109; continue; }
            r5 = r7.instanceId;
            r3 = void 0;
            if (!(typeof r5 === "string")) { block = 106; continue; }
            r8 = "";
            r3 = void 0;
            if (r5 === r8) { block = 106; continue; }
            r3 = r5;
          case 106:
            r6 = r3;
          case 109:
            r3 = env;
            if (r6 === r1) { block = 127; continue; }
            r5 = r3[0];
            if (!(r6 === r5)) { block = 380; continue; }
          case 127:
            r5 = r4[22];
            r5 = Reflect.apply(r5, r1, [r7]);
            r0 = null;
            if (r5 === r0) { block = 378; continue; }
            r8 = r5.instanceId;
            if (!(r8 == r0)) { block = 157; continue; }
            r8 = r6;
          case 157:
            r7 = r4[12];
            r6 = {slug: null, versionName: null, instanceId: null};
            r9 = r5.slug;
            r6.slug = r9;
            r9 = r5.versionName;
            r6.versionName = r9;
            r6.instanceId = r8;
            r2 = Reflect.apply(r7, r1, [r6, r8]);
            r6 = r4[0];
            r4 = r4[1];
            r4 = r4[5];
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.parseWindowPayload;
            r6 = Reflect.apply(r4, r1, [r5]);
            r4 = null;
            if (r6 === r4) { block = 363; continue; }
            r5 = {slug: null, versionName: null, title: null};
            r7 = r6.slug;
            r5.slug = r7;
            r7 = r6.versionName;
            r5.versionName = r7;
            r7 = r6.title;
            r5.title = r7;
            r7 = r6.sessionId;
            if (r7 === r1) { block = 295; continue; }
            r7 = r6.sessionId;
            r5.sessionId = r7;
          case 295:
            r7 = r6.cardId;
            if (r7 === r1) { block = 317; continue; }
            r7 = r6.cardId;
            r5.cardId = r7;
          case 317:
            r7 = r6.deviceId;
            if (r7 === r1) { block = 337; continue; }
            r7 = r6.deviceId;
            r5.deviceId = r7;
          case 337:
            r7 = r6.detail;
            r4 = r5;
            if (r7 === r1) { block = 363; continue; }
            r6 = r6.detail;
            r5.detail = r6;
            r4 = r5;
          case 363:
            if (r4 === r0) { block = 376; continue; }
            r3 = r3[1];
            r3 = Reflect.apply(r3, r1, [r4]);
          case 376:
            return r1;
          case 378:
            return r1;
          case 380:
            return r1;
        }
      }
    }, env);
  }

  // F27251
  function make27251(env) {
    return H.capture(function fn27251() {
      const value = env[2];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  // F27252
  function make27252(env) {
    return H.capture(function fn27252(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make34163(scope));
    }, env);
  }

  // F27253
  function make27253(env) {
    return H.capture(function fn27253(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make34164(scope));
    }, env);
  }

  // F27254
  function make27254(env) {
    return H.capture(function fn27254(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make34165(scope));
    }, env);
  }

  // F34162 · ?anon_0_
  function make34162(env) {
    return H.capture(function fn34162(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 844; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r14 = 0;
              r13 = void 0;
              r5 = 1;
              r12 = null;
              r11 = env.p;
              r10 = "app";
              r9 = globalThis;
              r8 = false;
              if (r6 === r7) { block = 810; continue; }
            case 59:
              handler = 782;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r14 === r6) { block = 527; continue; }
              if (r5 === r6) { block = 293; continue; }
              if (r4 === r6) { block = 262; continue; }
              if (r3 === r5) { block = 253; continue; }
              if (r3 === r4) { block = 230; continue; }
              r6 = r1[1];
              r6[6] = r0;
              r15 = r6[6];
              if (r15 === r8) { block = 203; continue; }
              r15 = r1[2];
              r17 = r15[12];
              r16 = {slug: null, versionName: null, instanceId: null};
              r15 = r6[5];
              r15 = r15.slug;
              r16.slug = r15;
              r15 = r6[5];
              r15 = r15.versionName;
              r16.versionName = r15;
              r15 = r6[3];
              r16.instanceId = r15;
              r15 = r6[3];
              r15 = Reflect.apply(r17, r13, [r16, r15]);
              r1[3] = r14;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: true, done: true};
              return r15;
            case 203:
              handler = 782;
              r15 = r6[2];
              r1[3] = r14;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r15;
              return r6;
            case 230:
              handler = 782;
              r1[3] = r14;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 253:
              handler = 782;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 262:
              handler = 782;
              r6 = r1[1];
              r1[3] = r14;
              r15 = r6[2];
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r15;
              return r6;
            case 293:
              handler = 782;
              if (r3 === r5) { block = 518; continue; }
              if (r3 === r4) { block = 499; continue; }
              r15 = r1[1];
              r17 = r1[2];
              r15[4] = r0;
              r16 = r17[0];
              r6 = r17[1];
              r6 = r6[5];
              r6 = Reflect.apply(r16, r13, [r6]);
              r16 = r6.payloadOfRequest;
              r6 = {};
              r19 = r15[0];
              r20 = r6;
              r18 = H.spread(r20, r19);
              r18 = r17[17];
              r17 = r15[0];
              r17 = r17.deviceId;
              r17 = Reflect.apply(r18, r13, [r17]);
              H.own(r6, "deviceId", r17);
              r17 = r15[3];
              H.own(r6, "instanceId", r17);
              r17 = r15[4];
              r17 = r17.name;
              H.own(r6, "windowName", r17);
              r17 = r15[4];
              r17 = r17.logo;
              H.own(r6, "windowLogo", r17);
              H.own(r6, "openedFrom", r10);
              r6 = Reflect.apply(r16, r13, [r6]);
              r15[5] = r6;
              r6 = r1[1];
              r1[3] = r5;
              r15 = r6[1];
              r17 = H.globalValue("JSON");
              r16 = r17.stringify;
              r6 = r6[5];
              r6 = Reflect.apply(r16, r17, [r6]);
              r15 = Reflect.apply(r15, r13, [r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 499:
              handler = 782;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 518:
              handler = 782;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 527:
              handler = 782;
              if (r3 === r5) { block = 773; continue; }
              if (r3 === r4) { block = 754; continue; }
              r1[2] = r11;
              r16 = H.scope(null);
              r1[1] = r16;
              r6 = r1[0];
              r16[0] = r6;
              r16[1] = r13;
              r16[2] = r13;
              r16[3] = r13;
              r16[4] = r13;
              r16[5] = r13;
              r16[6] = r13;
              r15 = r11[14];
              r15 = Reflect.apply(r15, r13, []);
              if (r15) { block = 617; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: false, done: true};
              return r15;
            case 617:
              handler = 782;
              r17 = r11[5];
              r18 = r17 == r12;
              r15 = void 0;
              if (r18) { block = 636; continue; }
              r15 = r17.open;
            case 636:
              handler = 782;
              r16[1] = r15;
              if (!(typeof r15 === "function")) { block = 735; continue; }
              r15 = r11[13];
              r18 = Reflect.apply(r15, r13, []);
              r17 = r18.some;
              r15 = make37467(r16);
              r15 = Reflect.apply(r17, r18, [r15]);
              r16[2] = r15;
              r15 = r11[19];
              r15 = Reflect.apply(r15, r13, []);
              r16[3] = r15;
              r16 = r11[26];
              r15 = r6.slug;
              r6 = r6.versionName;
              r15 = Reflect.apply(r16, r13, [r15, r6]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 735:
              handler = 782;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 754:
              handler = 782;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 773:
              handler = 782;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 782:
              handler = -1;
              r6 = caught;
              r15 = r1[3];
              if (r14 === r15) { block = 801; continue; }
              r1[4] = r4;
              block = 59; continue;
            case 801:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 810:
              handler = -1;
              if (r3 === r5) { block = 842; continue; }
              if (r3 === r4) { block = 830; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 830:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 842:
              handler = -1;
              throw r0;
            case 844:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34163 · ?anon_0_
  function make34163(env) {
    return H.capture(function fn34163(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 949; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = "manifest.json";
              r5 = 1;
              r12 = globalThis;
              r11 = "utf8";
              r10 = "file://";
              r9 = null;
              r8 = 4;
              if (r6 === r7) { block = 915; continue; }
            case 74:
              handler = 887;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r16 === r6) { block = 724; continue; }
              if (r5 === r6) { block = 511; continue; }
              if (r4 === r6) { block = 480; continue; }
              if (r7 === r6) { block = 156; continue; }
              if (r3 === r5) { block = 147; continue; }
              r17 = r0;
              if (!(r3 === r4)) { block = 411; continue; }
              r1[5] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 147:
              handler = 887;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 156:
              handler = 887;
              if (r3 === r5) { block = 471; continue; }
              if (r3 === r4) { block = 448; continue; }
              r6 = r1[3];
              r18 = r1[4];
              r6[5] = r0;
              r21 = H.globalValue("JSON");
              r20 = r21.parse;
              r19 = r6[5];
              r19 = Reflect.apply(r20, r21, [r19]);
              r6[6] = r19;
              r20 = r18[0];
              r19 = r18[1];
              r19 = r19[5];
              r19 = Reflect.apply(r20, r14, [r19]);
              r20 = r19.windowLogoOfManifest;
              r19 = r6[6];
              r19 = Reflect.apply(r20, r14, [r19]);
              r6[7] = r19;
              r19 = {};
              r1[2] = r19;
              r21 = r18[0];
              r20 = r18[1];
              r20 = r20[5];
              r20 = Reflect.apply(r21, r14, [r20]);
              r21 = r20.windowOfManifest;
              r20 = r6[6];
              r20 = Reflect.apply(r21, r14, [r20]);
              H.own(r19, "wantsWindow", r20);
              r20 = r18[0];
              r18 = r18[1];
              r18 = r18[5];
              r18 = Reflect.apply(r20, r14, [r18]);
              r20 = r18.windowNameOfManifest;
              r18 = r6[6];
              r18 = Reflect.apply(r20, r14, [r18]);
              H.own(r19, "name", r18);
              r6 = r6[7];
              r17 = null;
              if (r6 === r17) { block = 411; continue; }
              r6 = r1[3];
              r18 = r1[4];
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[6];
              r18 = Reflect.apply(r19, r14, [r18]);
              r20 = r18.extensionAssetPath;
              r19 = r6[0];
              r18 = r6[1];
              r6 = r6[7];
              r18 = Reflect.apply(r20, r14, [r19, r18, r6]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r18;
              return r6;
            case 411:
              handler = 887;
              r6 = r1[2];
              H.own(r6, "logo", r17);
              r1[5] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = r1[2];
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 448:
              handler = 887;
              r1[5] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 471:
              handler = 887;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 480:
              handler = 887;
              r6 = r1[3];
              r1[5] = r16;
              r17 = r6[2];
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 511:
              handler = 887;
              if (r3 === r5) { block = 715; continue; }
              if (r3 === r4) { block = 696; continue; }
              r6 = r1[3];
              r6[3] = r0;
              r17 = r6[3];
              if (r17 === r9) { block = 673; continue; }
              r1[5] = r5;
              r18 = r6[3];
              r17 = r18.startsWith;
              r17 = Reflect.apply(r17, r18, [r10]);
              r18 = r1[3];
              r20 = r18[3];
              if (r17) { block = 578; continue; }
              r19 = r20;
              block = 593; continue;
            case 578:
              handler = 887;
              r18 = r20.slice;
              r17 = r10.length;
              r19 = Reflect.apply(r18, r20, [r17]);
            case 593:
              handler = 887;
              r17 = r1[3];
              r18 = r1[4];
              r17[4] = r19;
              r18 = r18[4];
              r18 = r18.default;
              r19 = r18.fs;
              r18 = r19.readFile;
              r20 = H.globalValue("decodeURIComponent");
              r17 = r17[4];
              r17 = Reflect.apply(r20, r14, [r17]);
              r18 = Reflect.apply(r18, r19, [r17, r11]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 673:
              handler = 887;
              r17 = r6[2];
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 696:
              handler = 887;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 715:
              handler = 887;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 724:
              handler = 887;
              if (r3 === r5) { block = 878; continue; }
              if (r3 === r4) { block = 859; continue; }
              r1[4] = r15;
              r19 = H.scope(null);
              r1[3] = r19;
              r18 = r1[0];
              r19[0] = r18;
              r17 = r1[1];
              r19[1] = r17;
              r19[3] = r14;
              r19[4] = r14;
              r19[5] = r14;
              r19[6] = r14;
              r19[7] = r14;
              r6 = {wantsWindow: false, name: null, logo: null};
              r19[2] = r6;
              r19 = r15[0];
              r6 = r15[1];
              r6 = r6[6];
              r6 = Reflect.apply(r19, r14, [r6]);
              r6 = r6.extensionAssetPath;
              r17 = Reflect.apply(r6, r14, [r18, r17, r13]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 859:
              handler = 887;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 878:
              handler = 887;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 887:
              handler = -1;
              r6 = caught;
              r17 = r1[5];
              if (r16 === r17) { block = 906; continue; }
              r1[6] = r4;
              block = 74; continue;
            case 906:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 915:
              handler = -1;
              if (r3 === r5) { block = 947; continue; }
              if (r3 === r4) { block = 935; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 935:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 947:
              handler = -1;
              throw r0;
            case 949:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34164 · ?anon_0_
  function make34164(env) {
    return H.capture(function fn34164(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 257; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 220; continue; }
              handler = 209;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 120; continue; }
              r5 = 1;
              if (r3 === r5) { block = 111; continue; }
              if (r3 === r4) { block = 92; continue; }
              r7 = r0.wantsWindow;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 92:
              handler = 209;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 111:
              handler = 209;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 120:
              handler = 209;
              r5 = 1;
              if (r3 === r5) { block = 200; continue; }
              if (r3 === r4) { block = 181; continue; }
              r10 = r1[0];
              r9 = r1[1];
              r7 = env.p;
              r8 = r7[23];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, [r10, r9]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 181:
              handler = 209;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 200:
              handler = 209;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 209:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 220:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 255; continue; }
              if (r3 === r4) { block = 243; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 243:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 255:
              handler = -1;
              throw r0;
            case 257:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34165 · ?anon_0_
  function make34165(env) {
    return H.capture(function fn34165(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 306; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 269; continue; }
              handler = 258;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 155; continue; }
              r5 = 1;
              if (r3 === r5) { block = 146; continue; }
              if (r3 === r4) { block = 127; continue; }
              r5 = r1[2];
              r5[0] = r0;
              r7 = {name: null, logo: null};
              r8 = r5[0];
              r8 = r8.name;
              r7.name = r8;
              r5 = r5[0];
              r5 = r5.logo;
              r7.logo = r5;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 127:
              handler = 258;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 146:
              handler = 258;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 155:
              handler = 258;
              r5 = 1;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 230; continue; }
              r7 = H.scope(null);
              r1[2] = r7;
              r10 = r1[0];
              r9 = r1[1];
              r8 = void 0;
              r7[0] = r8;
              r7 = env.p;
              r7 = r7[23];
              r7 = Reflect.apply(r7, r8, [r10, r9]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 230:
              handler = 258;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 249:
              handler = 258;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 258:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 269:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 304; continue; }
              if (r3 === r4) { block = 292; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 292:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 304:
              handler = -1;
              throw r0;
            case 306:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37467
  function make37467(env) {
    return H.capture(function fn37467(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r5 = r3.slug;
      r2 = env;
      r2 = r2[0];
      r4 = r2.slug;
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.versionName;
        r2 = r2.versionName;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  return make2423(void 0);
};
