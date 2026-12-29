// Metro 672 · installValueUnpacker
module.exports = function(H) {
  // F673
  function make673(env) {
    return H.capture(function module672(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r4.installValueUnpacker = r1;
      r6 = [];
      r3 = {code: "(function installValueUnpacker_Pnpm_valueUnpackerNativeTs1(){const workletsCache=new Map();function valueUnpacker(objectToUnpack){const workletHash=objectToUnpack.__workletHash;if(workletHash!==undefined){let workletFun=workletsCache.get(workletHash);if(workletFun===undefined){const initData=objectToUnpack.__initData;if(initData.bytecode!==undefined){workletFun=globalThis.evalBytecode(initData.bytecode);}else if(globalThis.evalWithSourceMap&&initData.sourceMap){workletFun=globalThis.evalWithSourceMap(initData.code,initData.location,initData.sourceMap);}else if(globalThis.evalWithSourceUrl){workletFun=globalThis.evalWithSourceUrl(initData.code,\"worklet_\"+workletHash);}else{workletFun=eval(initData.code);}workletsCache.set(workletHash,workletFun);}const functionInstance=workletFun.bind(objectToUnpack);objectToUnpack._recur=functionInstance;return functionInstance;}else{throw new Error(\"[Worklets] Data type not recognized by value unpacker: \\\"\"+globalThis._toString(objectToUnpack)+\"\\\".\");}}globalThis.__valueUnpacker=valueUnpacker;})"};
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
      r3 = make20473(r1);
      r0 = 7767060643491.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.installValueUnpacker = r3;
      return r1;
    }, env);
  }

  // F20473 · installValueUnpacker
  function make20473(env) {
    return H.capture(function installValueUnpacker() {
      "use strict";
      const scope = H.scope(env);
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[0] = value2;
      const global_globalThis = H.globalValue("globalThis");
      global_globalThis.__valueUnpacker = make30879(scope);
      return void 0;
    }, env);
  }

  // F30879 · valueUnpacker
  function make30879(env) {
    return H.capture(function valueUnpacker(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r6 = r2.__workletHash;
            r0 = void 0;
            if (!(r6 === r0)) { block = 85; continue; }
            r1 = globalThis;
            r4 = H.globalValue("Error");
            r5 = H.globalValue("globalThis");
            r3 = r5._toString;
            r7 = Reflect.apply(r3, r5, [r2]);
            r1 = H.globalValue("HermesInternal");
            r5 = r1.concat;
            r3 = "\".";
            r1 = "[Worklets] Data type not recognized by value unpacker: \"";
            r15 = Reflect.apply(r5, r1, [r7, r3]);
            r3 = void 0;
            r16 = r3;
            r1 = Reflect.construct(r4, [r15]);
            r1 = H.isObject(r1) ? r1 : r3;
            throw r1;
          case 85:
            r1 = env;
            r5 = r1[0];
            r1 = r5.get;
            r3 = Reflect.apply(r1, r5, [r6]);
            if (!(r3 === r0)) { block = 325; continue; }
            r4 = r2.__initData;
            r1 = r4.bytecode;
            if (!(r1 === r0)) { block = 284; continue; }
            r7 = globalThis;
            r1 = H.globalValue("globalThis");
            r1 = r1.evalWithSourceMap;
            if (!r1) { block = 153; continue; }
            r1 = r4.sourceMap;
            if (r1) { block = 246; continue; }
          case 153:
            r1 = H.globalValue("globalThis");
            r1 = r1.evalWithSourceUrl;
            if (r1) { block = 199; continue; }
            r1 = H.globalValue("eval");
            r8 = r4.code;
            r9 = globalThis.eval;
            if (r1 === r9) { block = 193; continue; }
            r1 = Reflect.apply(r1, r0, [r8]);
            block = 197; continue;
          case 193:
            r1 = (0, globalThis.eval)(r8);
          case 197:
            block = 311; continue;
          case 199:
            r11 = H.globalValue("globalThis");
            r10 = r11.evalWithSourceUrl;
            r9 = r4.code;
            r8 = H.globalValue("HermesInternal");
            r12 = r8.concat;
            r8 = "worklet_";
            r8 = Reflect.apply(r12, r8, [r6]);
            r1 = Reflect.apply(r10, r11, [r9, r8]);
            block = 311; continue;
          case 246:
            r11 = H.globalValue("globalThis");
            r10 = r11.evalWithSourceMap;
            r9 = r4.code;
            r8 = r4.location;
            r7 = r4.sourceMap;
            r1 = Reflect.apply(r10, r11, [r9, r8, r7]);
            block = 311; continue;
          case 284:
            r7 = globalThis;
            r8 = H.globalValue("globalThis");
            r7 = r8.evalBytecode;
            r4 = r4.bytecode;
            r1 = Reflect.apply(r7, r8, [r4]);
          case 311:
            r4 = r5.set;
            r4 = Reflect.apply(r4, r5, [r6, r1]);
            r3 = r1;
          case 325:
            r1 = r3.bind;
            r1 = Reflect.apply(r1, r3, [r2]);
            r2._recur = r1;
            return r1;
        }
      }
    }, env);
  }

  return make673(void 0);
};
