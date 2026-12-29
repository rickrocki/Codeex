// Metro 722 · setupSetImmediate
module.exports = function(H) {
  // F723
  function make723(env) {
    return H.capture(function module722(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r4.setupSetImmediate = r1;
      r6 = [];
      r3 = {code: "(function setupSetImmediate_Pnpm_setImmediatePolyfillTs1(){const setImmediatePolyfill=function(callback,...args){return setTimeout(callback,0,...args);};const clearImmediatePolyfill=function(immediateHandle){clearTimeout(immediateHandle);};globalThis.setImmediate=setImmediatePolyfill;globalThis.clearImmediate=clearImmediatePolyfill;})"};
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
      r3 = make20578(r1);
      r0 = 14340714576738.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.setupSetImmediate = r3;
      return r1;
    }, env);
  }

  // F20578 · setupSetImmediate
  function make20578(env) {
    return H.capture(function setupSetImmediate() {
      "use strict";
      const global_globalThis = H.globalValue("globalThis");
      global_globalThis.setImmediate = make30915(void 0);
      const global_globalThis2 = H.globalValue("globalThis");
      global_globalThis2.clearImmediate = make30916(void 0);
      return void 0;
    }, env);
  }

  // F30915 · setImmediatePolyfill
  function make30915(env) {
    return H.capture(function setImmediatePolyfill(arg1) {
      "use strict";
      const value = H.rest(arguments, 1);
      const global_setTimeout = H.globalValue("setTimeout");
      const value2 = [];
      value2[0] = arg1;
      value2[1] = 0;
      H.append(value2, value, 2);
      return Reflect.apply(global_setTimeout, void 0, value2);
    }, env);
  }

  // F30916 · clearImmediatePolyfill
  function make30916(env) {
    return H.capture(function clearImmediatePolyfill(arg1) {
      "use strict";
      const global_clearTimeout = H.globalValue("clearTimeout");
      global_clearTimeout(arg1);
      return void 0;
    }, env);
  }

  return make723(void 0);
};
