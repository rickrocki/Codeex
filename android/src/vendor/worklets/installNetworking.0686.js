// Metro 686 · installNetworking
module.exports = function(H) {
  // F687
  function make687(env) {
    return H.capture(function module686(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.installNetworking = make6379(scope);
      scope[2] = false;
      return void 0;
    }, env);
  }

  // F6379 · installNetworking
  function make6379(env) {
    return H.capture(function installNetworking() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = globalThis;
      r2 = H.globalValue("globalThis");
      r2 = r2.__workletsNetworking;
      r0 = void 0;
      if (!(r2 === r0)) {
        r2 = env;
        r1 = r2[2];
        if (!(r1)) {
          r1 = true;
          r2[2] = r1;
          r4 = H.globalValue("globalThis");
          r3 = r4.XMLHttpRequest;
          r1 = null;
          if (!(!(r3 == r1))) {
            r5 = r2[0];
            r3 = r2[1];
            r3 = r3[0];
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.XMLHttpRequest;
            r4.XMLHttpRequest = r3;
          }
          r3 = r4.Blob;
          if (!(!(r3 == r1))) {
            r5 = r2[0];
            r3 = r2[1];
            r3 = r3[1];
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.Blob;
            r4.Blob = r3;
          }
          r3 = r4.FileReader;
          if (!(!(r3 == r1))) {
            r5 = r2[0];
            r3 = r2[1];
            r3 = r3[2];
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.FileReader;
            r4.FileReader = r3;
          }
          r3 = r4.FormData;
          if (!(!(r3 == r1))) {
            r5 = r2[0];
            r3 = r2[1];
            r3 = r3[3];
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.FormData;
            r4.FormData = r3;
          }
          r3 = r4.DOMException;
          if (!(!(r3 == r1))) {
            r5 = r2[0];
            r3 = r2[1];
            r3 = r3[4];
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.DOMException;
            r4.DOMException = r3;
          }
          r3 = r4.AbortController;
          if (!(!(r3 == r1))) {
            r5 = r2[0];
            r3 = r2[1];
            r3 = r3[5];
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.AbortController;
            r4.AbortController = r3;
          }
          r3 = r4.AbortSignal;
          if (!(!(r3 == r1))) {
            r5 = r2[0];
            r3 = r2[1];
            r3 = r3[5];
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.AbortSignal;
            r4.AbortSignal = r3;
          }
          r3 = r4.WebSocket;
          if (!(!(r3 == r1))) {
            r5 = r2[0];
            r3 = r2[1];
            r3 = r3[6];
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.WebSocket;
            r4.WebSocket = r3;
          }
          r3 = r2[0];
          r2 = r2[1];
          r2 = r2[7];
          r2 = Reflect.apply(r3, r0, [r2]);
          return r0;
        }
      }
      return r0;
    }, env);
  }

  return make687(void 0);
};
