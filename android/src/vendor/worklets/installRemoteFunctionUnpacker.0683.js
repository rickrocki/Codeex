// Metro 683 · installRemoteFunctionUnpacker
module.exports = function(H) {
  // F684
  function make684(env) {
    return H.capture(function module683(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      r4 = exports;
      r3 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r6, r7, [r4, r5, r3]);
      r1 = void 0;
      r4.installRemoteFunctionUnpacker = r1;
      r6 = [];
      r3 = {code: "(function installRemoteFunctionUnpacker_Pnpm_remoteFunctionUnpackerNativeTs1(){function remoteFunctionUnpacker(remoteFunctionName){remoteFunctionName=remoteFunctionName?remoteFunctionName:'anonymous';const fun=function installRemoteFunctionUnpacker_Pnpm_remoteFunctionUnpackerNativeTs1(){throw new Error(\"[Worklets] Tried to synchronously call a Remote Function. Called \\\"\"+remoteFunctionName+\"\\\" on the \"+globalThis.__RUNTIME_NAME+\" Runtime.\\nSee https://docs.swmansion.com/react-native-worklets/docs/guides/troubleshooting#tried-to-synchronously-call-a-remote-function for more details.\");};fun.__remoteFunction=true;return fun;}globalThis.__remoteFunctionUnpacker=remoteFunctionUnpacker;})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make20489(r1);
      r0 = 11832818407617.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.installRemoteFunctionUnpacker = r3;
      return r1;
    }, env);
  }

  // F20489 · installRemoteFunctionUnpacker
  function make20489(env) {
    return H.capture(function installRemoteFunctionUnpacker() {
      "use strict";
      const global_globalThis = H.globalValue("globalThis");
      global_globalThis.__remoteFunctionUnpacker = make30891(void 0);
      return void 0;
    }, env);
  }

  // F30891 · remoteFunctionUnpacker
  function make30891(env) {
    return H.capture(function remoteFunctionUnpacker(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r1 = H.scope(env);
      r3 = arg1;
      r1[0] = r3;
      r2 = "anonymous";
      if (r3) {
        r2 = r3;
      }
      r1[0] = r2;
      r1 = make36063(r1);
      r0 = true;
      r1.__remoteFunction = r0;
      return r1;
    }, env);
  }

  // F36063 · remoteFunctionGuard
  function make36063(env) {
    return H.capture(function remoteFunctionGuard() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = env[0];
      const global_globalThis = H.globalValue("globalThis");
      const get___RUNTIME_NAME = global_globalThis.__RUNTIME_NAME;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = Reflect.apply(get_concat, "[Worklets] Tried to synchronously call a Remote Function. Called \"", [value, "\" on the ", get___RUNTIME_NAME, " Runtime.\nSee https://docs.swmansion.com/react-native-worklets/docs/guides/troubleshooting#tried-to-synchronously-call-a-remote-function for more details."]);
      const value3 = Reflect.construct(global_Error, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      throw value4;
    }, env);
  }

  return make684(void 0);
};
