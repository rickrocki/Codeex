// Metro 146 · BlobManager
module.exports = function(H) {
  // F147
  function make147(env) {
    return H.capture(function module146(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = global;
      scope[1] = metroRequire;
      scope[2] = dependencies;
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
      scope[3] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[4] = value7;
      scope[5] = void 0;
      const fn_BlobManager = make4229(void 0);
      const fn_createFromParts = make4230(scope);
      H.own(fn_BlobManager, "createFromParts", fn_createFromParts, false);
      const fn_createFromOptions = make4231(scope);
      H.own(fn_BlobManager, "createFromOptions", fn_createFromOptions, false);
      const fn_release = make4232(scope);
      H.own(fn_BlobManager, "release", fn_release, false);
      const fn_addNetworkingHandler = make4233(scope);
      H.own(fn_BlobManager, "addNetworkingHandler", fn_addNetworkingHandler, false);
      const fn_addWebSocketHandler = make4234(scope);
      H.own(fn_BlobManager, "addWebSocketHandler", fn_addWebSocketHandler, false);
      const fn_removeWebSocketHandler = make4235(scope);
      H.own(fn_BlobManager, "removeWebSocketHandler", fn_removeWebSocketHandler, false);
      const fn_sendOverSocket = make4236(scope);
      H.own(fn_BlobManager, "sendOverSocket", fn_sendOverSocket, false);
      scope[5] = fn_BlobManager;
      const get_default3 = value4.default;
      const value8 = !get_default3;
      const value9 = !value8;
      H.own(fn_BlobManager, "isAvailable", value9);
      exports.default = fn_BlobManager;
      return void 0;
    }, env);
  }

  // F4229 · BlobManager
  function make4229(env) {
    return H.capture(function BlobManager() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      return H.objectOf(get_prototype);
    }, env);
  }

  // F4230 · createFromParts
  function make4230(env) {
    return H.capture(function createFromParts(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r8 = arg1;
      r6 = arg2;
      r3 = r2[4];
      r7 = r3.default;
      r3 = r2[3];
      r5 = r3.default;
      r4 = "NativeBlobModule is available.";
      r1 = void 0;
      r4 = Reflect.apply(r7, r1, [r5, r4]);
      r9 = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx";
      r7 = r9.replace;
      r5 = make19458(r1);
      r4 = new RegExp("[xy]", "g");
      r7 = Reflect.apply(r7, r9, [r4, r5]);
      r5 = r8.map;
      r4 = make19459(r2);
      r8 = Reflect.apply(r5, r8, [r4]);
      r5 = r8.reduce;
      r0 = 0;
      r4 = make19460(r2);
      r5 = Reflect.apply(r5, r8, [r4, r0]);
      r4 = r3.default;
      r3 = r4.createFromParts;
      r3 = Reflect.apply(r3, r4, [r8, r7]);
      r4 = r2[5];
      r3 = r4.createFromOptions;
      r2 = {blobId: null, offset: 0, size: null, type: null, lastModified: null};
      r2.blobId = r7;
      r2.size = r5;
      r5 = "";
      if (r6) {
        r5 = r6.type;
      }
      r2.type = r5;
      if (!(r6)) {
        r5 = globalThis;
        r7 = H.globalValue("Date");
        r5 = r7.now;
        r5 = Reflect.apply(r5, r7, []);
      } else {
        r5 = r6.lastModified;
      }
      r2.lastModified = r5;
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F4231 · createFromOptions
  function make4231(env) {
    return H.capture(function createFromOptions(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r7 = env;
      r8 = arg1;
      r6 = r7[1];
      r1 = r7[2];
      r2 = r1[4];
      r0 = void 0;
      r4 = Reflect.apply(r6, r0, [r2]);
      r3 = r4.register;
      r2 = r8.blobId;
      r2 = Reflect.apply(r3, r4, [r2]);
      r2 = globalThis;
      r4 = H.globalValue("Object");
      r3 = r4.assign;
      r5 = H.globalValue("Object");
      r2 = r5.create;
      r1 = r1[3];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = r1.default;
      r1 = r1.prototype;
      r2 = Reflect.apply(r2, r5, [r1]);
      r1 = r8.__collector;
      r6 = null;
      r5 = r8;
      if (!(!(r1 == r6))) {
        r1 = {};
        r11 = r1;
        r10 = r8;
        r9 = H.spread(r11, r10);
        r9 = r8.blobId;
        r8 = r7[0];
        r7 = r8.__blobCollectorProvider;
        r0 = r7 == r6;
        r6 = null;
        if (!(r0)) {
          r7 = r8.__blobCollectorProvider;
          r6 = Reflect.apply(r7, r8, [r9]);
        }
        H.own(r1, "__collector", r6);
        r5 = r1;
      }
      r1 = {data: null};
      r1.data = r5;
      r1 = Reflect.apply(r3, r4, [r2, r1]);
      return r1;
    }, env);
  }

  // F4232 · release
  function make4232(env) {
    return H.capture(function release(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = arg1;
      r1 = r2[4];
      r6 = r1.default;
      r1 = r2[3];
      r5 = r1.default;
      r4 = "NativeBlobModule is available.";
      r0 = void 0;
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      r4 = r2[1];
      r2 = r2[2];
      r5 = r2[4];
      r6 = Reflect.apply(r4, r0, [r5]);
      r5 = r6.unregister;
      r5 = Reflect.apply(r5, r6, [r3]);
      r2 = r2[4];
      r4 = Reflect.apply(r4, r0, [r2]);
      r2 = r4.has;
      r2 = Reflect.apply(r2, r4, [r3]);
      if (!(r2)) {
        r2 = r1.default;
        r1 = r2.release;
        r1 = Reflect.apply(r1, r2, [r3]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F4233 · addNetworkingHandler
  function make4233(env) {
    return H.capture(function addNetworkingHandler() {
      "use strict";
      const value = env[4];
      const get_default = value.default;
      const value2 = env[3];
      const get_default2 = value2.default;
      get_default(get_default2, "NativeBlobModule is available.");
      const get_default3 = value2.default;
      const get_addNetworkingHandler = get_default3.addNetworkingHandler;
      Reflect.apply(get_addNetworkingHandler, get_default3, []);
      return void 0;
    }, env);
  }

  // F4234 · addWebSocketHandler
  function make4234(env) {
    return H.capture(function addWebSocketHandler(arg1) {
      "use strict";
      const value = env[4];
      const get_default = value.default;
      const value2 = env[3];
      const get_default2 = value2.default;
      get_default(get_default2, "NativeBlobModule is available.");
      const get_default3 = value2.default;
      const get_addWebSocketHandler = get_default3.addWebSocketHandler;
      Reflect.apply(get_addWebSocketHandler, get_default3, [arg1]);
      return void 0;
    }, env);
  }

  // F4235 · removeWebSocketHandler
  function make4235(env) {
    return H.capture(function removeWebSocketHandler(arg1) {
      "use strict";
      const value = env[4];
      const get_default = value.default;
      const value2 = env[3];
      const get_default2 = value2.default;
      get_default(get_default2, "NativeBlobModule is available.");
      const get_default3 = value2.default;
      const get_removeWebSocketHandler = get_default3.removeWebSocketHandler;
      Reflect.apply(get_removeWebSocketHandler, get_default3, [arg1]);
      return void 0;
    }, env);
  }

  // F4236 · sendOverSocket
  function make4236(env) {
    return H.capture(function sendOverSocket(arg1, arg2) {
      "use strict";
      const value = env[4];
      const get_default = value.default;
      const value2 = env[3];
      const get_default2 = value2.default;
      get_default(get_default2, "NativeBlobModule is available.");
      const get_default3 = value2.default;
      const get_sendOverSocket = get_default3.sendOverSocket;
      const get_data = arg1.data;
      Reflect.apply(get_sendOverSocket, get_default3, [get_data, arg2]);
      return void 0;
    }, env);
  }

  // F19458
  function make19458(env) {
    return H.capture(function fn19458(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.random;
      r5 = Reflect.apply(r5, r6, []);
      r3 = 16;
      r0 = r5 * r3;
      r2 = r0 | 0;
      r6 = "x";
      r5 = arg1;
      r0 = r2;
      if (!(r5 == r6)) {
        r4 = 8;
        r1 = 3;
        r1 = r2 & r1;
        r0 = r1 | r4;
      }
      r5 = r0.toString;
      r5 = Reflect.apply(r5, r0, [r3]);
      return r5;
    }, env);
  }

  // F19459
  function make19459(env) {
    return H.capture(function fn19459(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r2 = globalThis;
      r3 = H.globalValue("ArrayBuffer");
      r0 = r4 instanceof r3;
      if (!(r0)) {
        r5 = H.globalValue("ArrayBuffer");
        r3 = r5.isView;
        r3 = Reflect.apply(r3, r5, [r4]);
        if (!(r3)) {
          r3 = env;
          r5 = r3[1];
          r3 = r3[2];
          r3 = r3[3];
          r0 = void 0;
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.default;
          r1 = r4 instanceof r3;
          if (!(r1)) {
            r3 = {data: null, type: "string"};
            r5 = H.globalValue("String");
            r5 = Reflect.apply(r5, r0, [r4]);
            r3.data = r5;
            return r3;
          }
          r3 = {data: null, type: "blob"};
          r4 = r4.data;
          r3.data = r4;
          return r3;
        }
      }
      r4 = H.globalValue("Error");
      r3 = void 0;
      r6 = "Creating blobs from 'ArrayBuffer' and 'ArrayBufferView' are not supported";
      r7 = r3;
      r2 = Reflect.construct(r4, [r6]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F19460
  function make19460(env) {
    return H.capture(function fn19460(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = arg2;
      r4 = r1.type;
      r3 = "string";
      if (!(r4 === r3)) {
        r3 = r1.data;
        r3 = r3.size;
        r3 = r2 + r3;
        return r3;
      }
      r3 = env;
      r4 = r3[0];
      r3 = r4.unescape;
      r5 = globalThis;
      r5 = H.globalValue("encodeURI");
      r1 = r1.data;
      r0 = void 0;
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r3, r4, [r1]);
      r1 = r1.length;
      r1 = r2 + r1;
      return r1;
    }, env);
  }

  return make147(void 0);
};
