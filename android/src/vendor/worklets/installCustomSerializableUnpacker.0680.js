// Metro 680 · installCustomSerializableUnpacker
module.exports = function(H) {
  // F681
  function make681(env) {
    return H.capture(function module680(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r4.installCustomSerializableUnpacker = r1;
      r6 = [];
      r3 = {code: "(function installCustomSerializableUnpacker_Pnpm_customSerializableUnpackerNativeTs1(){if(!globalThis.__customSerializationRegistry){globalThis.__customSerializationRegistry=[];}const registry=globalThis.__customSerializationRegistry;function customSerializableUnpacker(value,typeId){const data=registry[typeId];if(!data){throw new Error(\"[Worklets] No custom serializable registered for type ID \"+typeId+\".\");}return data.unpack(value);}globalThis.__customSerializableUnpacker=customSerializableUnpacker;})"};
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
      r3 = make20486(r1);
      r0 = 4367404668659.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.installCustomSerializableUnpacker = r3;
      return r1;
    }, env);
  }

  // F20486 · installCustomSerializableUnpacker
  function make20486(env) {
    return H.capture(function installCustomSerializableUnpacker() {
      "use strict";
      var r0, r1, r2, r3, r4;
      r1 = globalThis;
      r2 = H.globalValue("globalThis");
      r2 = r2.__customSerializationRegistry;
      if (!(r2)) {
        r3 = H.globalValue("globalThis");
        r2 = [];
        r3.__customSerializationRegistry = r2;
      }
      r4 = H.scope(env);
      r2 = make30883(r4);
      r3 = H.globalValue("globalThis");
      r3 = r3.__customSerializationRegistry;
      r4[0] = r3;
      r1 = H.globalValue("globalThis");
      r1.__customSerializableUnpacker = r2;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30883 · customSerializableUnpacker
  function make30883(env) {
    return H.capture(function customSerializableUnpacker(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg2;
      r0 = env;
      r0 = r0[0];
      r2 = r0[r5];
      if (!(r2)) {
        r0 = globalThis;
        r3 = H.globalValue("Error");
        r0 = H.globalValue("HermesInternal");
        r4 = r0.concat;
        r1 = ".";
        r0 = "[Worklets] No custom serializable registered for type ID ";
        r7 = Reflect.apply(r4, r0, [r5, r1]);
        r1 = void 0;
        r8 = r1;
        r0 = Reflect.construct(r3, [r7]);
        r0 = H.isObject(r0) ? r0 : r1;
        throw r0;
      }
      r1 = arg1;
      r0 = r2.unpack;
      r0 = Reflect.apply(r0, r2, [r1]);
      return r0;
    }, env);
  }

  return make681(void 0);
};
