// Metro 1306 · ModuleNotFoundError
module.exports = function(H) {
  // F1307
  function make1307(env) {
    return H.capture(function module1306(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ModuleNotFoundError = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      scope[1] = "\n* ";
      const global_Error = H.globalValue("Error");
      const value3 = H.derived(make9957(scope), global_Error);
      scope[2] = value3;
      exports.ModuleNotFoundError = value3;
      return void 0;
    }, env);
  }

  // F9957 · ModuleNotFoundError
  function make9957(env) {
    return H.capture(function ModuleNotFoundError(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r4 = r3[0];
      r4 = r4.NativeModules;
      r5 = r4.NativeUnimoduleProxy;
      r0 = null;
      r2 = r5 == r0;
      r4 = void 0;
      if (!(r2)) {
        r5 = r5.modulesConstants;
        r2 = r5 == r0;
        r4 = void 0;
        if (!(r2)) {
          r4 = r5.ExponentConstants;
        }
      }
      r0 = r4 != r0;
      r5 = "react-native";
      if (r0) {
        r4 = r4.appOwnership;
        r5 = "expo";
        if (!(!(r4 === r5))) {
          r5 = "expo-go";
        }
      }
      r4 = "expo-go";
      if (!(r5 === r4)) {
        r6 = [];
        r7 = r6.push;
        r4 = "Make sure react-native-nitro-modules/NitroModules is correctly autolinked (run `npx react-native config` to verify)";
        r4 = Reflect.apply(r7, r6, [r4]);
        r7 = r6.push;
        r4 = "Make sure you enabled the new architecture (TurboModules) and CodeGen properly generated the \"NativeNitroModules\"/NitroModules specs. See https://github.com/reactwg/react-native-new-architecture/blob/main/docs/enable-apps.md";
        r4 = Reflect.apply(r7, r6, [r4]);
        r7 = r6.push;
        r4 = "Make sure you are using react-native 0.75.0 or higher.";
        r4 = Reflect.apply(r7, r6, [r4]);
        r7 = r6.push;
        r4 = "Make sure you rebuilt the app.";
        r4 = Reflect.apply(r7, r6, [r4]);
        r4 = "expo";
        if (!(!(r5 === r4))) {
          r5 = r6.push;
          r4 = "Make sure you ran `expo prebuild`.";
          r4 = Reflect.apply(r5, r6, [r4]);
        }
        r5 = arg1;
        r7 = r6.push;
        r4 = "Make sure gradle is synced.";
        r4 = Reflect.apply(r7, r6, [r4]);
        r7 = r3[1];
        r4 = r6.join;
        r6 = Reflect.apply(r4, r6, [r7]);
        r4 = "Failed to get NitroModules: The native \"NitroModules\" Turbo/Native-Module could not be found.";
        r4 = r4 + r7;
        r10 = r4 + r6;
        r7 = new.target;
        r4 = r3[2];
        r6 = H.proto(r4);
        r4 = {cause: null};
        r4.cause = r5;
        r5 = void 0;
        r11 = r5;
        r9 = r4;
        r4 = Reflect.construct(r6, [r10, r9], r7);
        r6 = H.EMPTY;
        if (r6 !== H.EMPTY) H.invalid('Repeated super call');
        r4 = H.isObject(r4) ? r4 : r5;
        return r4;
      }
      r6 = new.target;
      r3 = r3[2];
      r5 = H.proto(r3);
      r4 = void 0;
      r10 = "NitroModules are not supported in Expo Go! Use EAS (`expo prebuild`) or eject to a bare workflow instead.";
      r11 = r4;
      r3 = Reflect.construct(r5, [r10], r6);
      r5 = H.EMPTY;
      if (r5 !== H.EMPTY) H.invalid('Repeated super call');
      r3 = H.isObject(r3) ? r3 : r4;
      return r3;
    }, env);
  }

  return make1307(void 0);
};
