// Metro 1163 · eventEmitter
module.exports = function(H) {
  // F1164
  function make1164(env) {
    return H.capture(function module1163(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = H.scope(env);
      r8 = metroRequire;
      r3 = exports;
      r5 = dependencies;
      r2 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r9, r10, [r3, r7, r6]);
      r0 = void 0;
      r3.default = r0;
      r6 = r5[0];
      r6 = Reflect.apply(r8, r0, [r6]);
      r4[0] = r6;
      r6 = r5[1];
      r7 = Reflect.apply(r8, r0, [r6]);
      r6 = r7.default;
      r5 = r5[2];
      r5 = Reflect.apply(r8, r0, [r5]);
      r5 = Reflect.apply(r6, r7, [r5]);
      r4[1] = r5;
      r6 = r5.default;
      if (!(r6)) {
        r7 = H.globalValue("Error");
        r6 = void 0;
        r13 = "@react-native-community/netinfo: NativeModule.RNCNetInfo is null. To fix this issue try these steps:\n\n• Run `react-native link @react-native-community/netinfo` in the project root.\n• Rebuild and re-run the app.\n• If you are using CocoaPods on iOS, run `pod install` in the `ios` directory and then rebuild and re-run the app. You may also need to re-open Xcode to get the new pods.\n• Check that the library was linked correctly when you used the link command by running through the manual installation instructions in the README.\n* If you are getting this error while unit testing you need to mock the native module. Follow the guide in the README.\n\nIf none of these fix the issue, please open an issue on the Github repository: https://github.com/react-native-community/react-native-netinfo";
        r14 = r6;
        r2 = Reflect.construct(r7, [r13]);
        r2 = H.isObject(r2) ? r2 : r6;
        throw r2;
      }
      r1 = null;
      r4[2] = r1;
      r2 = {configure: null, addListener: null, removeListeners: null, getCurrentState: null};
      r6 = r5.default;
      r6 = r6.configure;
      r2.configure = r6;
      r6 = r5.default;
      r6 = r6.addListener;
      r2.addListener = r6;
      r6 = r5.default;
      r6 = r6.removeListeners;
      r2.removeListeners = r6;
      r5 = r5.default;
      r5 = r5.getCurrentState;
      r2.getCurrentState = r5;
      r5 = "eventEmitter";
      r4 = make8899(r4);
      H.accessors(r2, r5, r4, r0, true);
      r3.default = r2;
      return r0;
    }, env);
  }

  // F8899 · get eventEmitter
  function make8899(env) {
    return H.capture(function fn8899() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = r2[2];
      if (!(r0)) {
        r1 = r2[0];
        r4 = r1.NativeEventEmitter;
        r1 = r2[1];
        r5 = r1.default;
        r3 = void 0;
        r6 = r3;
        r1 = Reflect.construct(r4, [r5]);
        r1 = H.isObject(r1) ? r1 : r3;
        r2[2] = r1;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  return make1164(void 0);
};
