// Metro 148 · getConstants
module.exports = function(H) {
  // F149
  function make149(env) {
    return H.capture(function module148(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = H.scope(env);
      r7 = metroRequire;
      r3 = exports;
      r2 = dependencies;
      r4 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r8, r9, [r3, r6, r4]);
      r0 = void 0;
      r3.default = r0;
      r4 = r2[0];
      r6 = Reflect.apply(r7, r0, [r4]);
      r4 = r6.default;
      r2 = r2[1];
      r2 = Reflect.apply(r7, r0, [r2]);
      r6 = Reflect.apply(r4, r6, [r2]);
      r4 = r6.get;
      r2 = "BlobModule";
      r4 = Reflect.apply(r4, r6, [r2]);
      r5[0] = r4;
      r2 = null;
      r5[1] = r2;
      r1 = r4 != r2;
      if (r1) {
        r4 = {getConstants: null, addNetworkingHandler: null, addWebSocketHandler: null, removeWebSocketHandler: null, sendOverSocket: null, createFromParts: null, release: null};
        r6 = make4238(r5);
        r4.getConstants = r6;
        r6 = make4239(r5);
        r4.addNetworkingHandler = r6;
        r6 = make4240(r5);
        r4.addWebSocketHandler = r6;
        r6 = make4241(r5);
        r4.removeWebSocketHandler = r6;
        r6 = make4242(r5);
        r4.sendOverSocket = r6;
        r6 = make4243(r5);
        r4.createFromParts = r6;
        r5 = make4244(r5);
        r4.release = r5;
        r2 = r4;
      }
      r3.default = r2;
      return r0;
    }, env);
  }

  // F4238 · getConstants
  function make4238(env) {
    return H.capture(function getConstants() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[1];
      r0 = null;
      if (!(!(r2 == r0))) {
        r3 = r1[0];
        r2 = r3.getConstants;
        r2 = Reflect.apply(r2, r3, []);
        r1[1] = r2;
      }
      r1 = r1[1];
      return r1;
    }, env);
  }

  // F4239 · addNetworkingHandler
  function make4239(env) {
    return H.capture(function addNetworkingHandler() {
      const value = env[0];
      const get_addNetworkingHandler = value.addNetworkingHandler;
      Reflect.apply(get_addNetworkingHandler, value, []);
      return void 0;
    }, env);
  }

  // F4240 · addWebSocketHandler
  function make4240(env) {
    return H.capture(function addWebSocketHandler(arg1) {
      const value = env[0];
      const get_addWebSocketHandler = value.addWebSocketHandler;
      Reflect.apply(get_addWebSocketHandler, value, [arg1]);
      return void 0;
    }, env);
  }

  // F4241 · removeWebSocketHandler
  function make4241(env) {
    return H.capture(function removeWebSocketHandler(arg1) {
      const value = env[0];
      const get_removeWebSocketHandler = value.removeWebSocketHandler;
      Reflect.apply(get_removeWebSocketHandler, value, [arg1]);
      return void 0;
    }, env);
  }

  // F4242 · sendOverSocket
  function make4242(env) {
    return H.capture(function sendOverSocket(arg1, arg2) {
      const value = env[0];
      const get_sendOverSocket = value.sendOverSocket;
      Reflect.apply(get_sendOverSocket, value, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F4243 · createFromParts
  function make4243(env) {
    return H.capture(function createFromParts(arg1, arg2) {
      const value = env[0];
      const get_createFromParts = value.createFromParts;
      Reflect.apply(get_createFromParts, value, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F4244 · release
  function make4244(env) {
    return H.capture(function release(arg1) {
      const value = env[0];
      const get_release = value.release;
      Reflect.apply(get_release, value, [arg1]);
      return void 0;
    }, env);
  }

  return make149(void 0);
};
