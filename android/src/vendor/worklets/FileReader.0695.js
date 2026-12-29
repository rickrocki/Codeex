// Metro 695 · FileReader
module.exports = function(H) {
  // F696
  function make696(env) {
    return H.capture(function module695(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = H.scope(env);
      r4 = metroRequire;
      r6[0] = r4;
      r5 = exports;
      r4 = dependencies;
      r6[1] = r4;
      r3 = void 0;
      r4 = make6453(r3);
      r6[6] = r4;
      r4 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r8, r9, [r5, r7, r4]);
      r5.FileReader = r3;
      r0 = 0;
      r6[2] = r0;
      r1 = 1;
      r6[3] = r1;
      r2 = 2;
      r6[4] = r2;
      r4 = new RegExp(";\\s*charset\\s*=\\s*(\"([^\"]*)\"|([^;\\s]*))", "i");
      r6[5] = r4;
      r4 = make6454(r6); r7 = r4.prototype;
      r8 = r7;
      r9 = "readAsArrayBuffer";
      r7 = make6455(r6);
      H.own(r8, r9, r7, false);
      r9 = "readAsText";
      r7 = make6456(r6);
      H.own(r8, r9, r7, false);
      r7 = "read";
      r6 = make6457(r6);
      H.own(r8, r7, r6, false);
      H.own(r4, "EMPTY", r0);
      H.own(r4, "LOADING", r1);
      H.own(r4, "DONE", r2);
      r5.FileReader = r4;
      return r3;
    }, env);
  }

  // F6453 · invoke
  function make6453(env) {
    return H.capture(function invoke(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 17;
              r1 = arg1;
              r0 = null;
              if (r1 == r0) { block = 15; continue; }
              r0 = void 0;
              r0 = Reflect.apply(r1, r0, []);
            case 15:
              handler = 17;
              block = 19; continue;
            case 17:
              handler = -1;
              r0 = caught;
            case 19:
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

  // F6454 · FileReader
  function make6454(env) {
    return H.capture(function FileReader() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({EMPTY: null, LOADING: null, DONE: null, readyState: null, result: null, error: null, onload: null, onerror: null, onloadend: null}, get_prototype);
      const value2 = env[2];
      value.EMPTY = value2;
      const value3 = env[3];
      value.LOADING = value3;
      const value4 = env[4];
      value.DONE = value4;
      value.readyState = value2;
      return value;
    }, env);
  }

  // F6455 · readAsArrayBuffer
  function make6455(env) {
    return H.capture(function readAsArrayBuffer(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_read = this.read;
      const value = make20517(scope);
      Reflect.apply(get_read, this, [value]);
      return void 0;
    }, env);
  }

  // F6456 · readAsText
  function make6456(env) {
    return H.capture(function readAsText(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const get_read = this.read;
      const value = make20518(scope);
      Reflect.apply(get_read, this, [value]);
      return void 0;
    }, env);
  }

  // F6457 · read
  function make6457(env) {
    return H.capture(function read(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = this;
      r2 = H.scope(env);
      r2[1] = r3;
      r4 = arg1;
      r2[0] = r4;
      r4 = r3.readyState;
      r5 = env;
      r0 = r5[3];
      if (!(r4 === r0)) {
        r1 = null;
        r3.result = r1;
        r3.error = r1;
        r3.readyState = r0;
        r3 = globalThis;
        r3 = H.globalValue("setTimeout");
        r0 = void 0;
        r2 = make20519(r2);
        r2 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r6 = "[Worklets] Failed to execute 'read' on 'FileReader': the object is already loading.";
      r7 = r3;
      r2 = Reflect.construct(r4, [r6]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F20517
  function make20517(env) {
    return H.capture(function fn20517() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.toArrayBuffer;
      r2 = env;
      r4 = r2[0];
      r1 = null;
      r1 = r4 == r1;
      r2 = void 0;
      if (!(r1)) {
        r2 = r4.__getBytes;
      }
      if (!(!(typeof r2 === "function"))) {
        r2 = r4.__getBytes;
        r2 = Reflect.apply(r2, r4, []);
        r2 = Reflect.apply(r3, r0, [r2]);
        return r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r6 = "[Worklets] FileReader can only read a Blob created by the Worklets networking module.";
      r7 = r3;
      r2 = Reflect.construct(r4, [r6]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F20518
  function make20518(env) {
    return H.capture(function fn20518() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r3 = r4[0];
      r1 = null;
      r2 = r3 == r1;
      r0 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r5 = r3.__getBytes;
      }
      if (!(!(typeof r5 === "function"))) {
        r5 = r3.__getBytes;
        r7 = Reflect.apply(r5, r3, []);
        r6 = r4[1];
        if (!(!(r6 == r1))) {
          r5 = r3.type;
          r3 = env.p;
          r4 = r3[5];
          r3 = r4.exec;
          r4 = Reflect.apply(r3, r4, [r5]);
          r3 = void 0;
          if (!(r4 === r1)) {
            r5 = r4[2];
            if (!(!(r5 == r1))) {
              r5 = r4[3];
            }
            if (!(!(r5 == r1))) {
              r5 = "";
            }
            r8 = "";
            r4 = void 0;
            if (!(r5 === r8)) {
              r4 = r5;
            }
            r3 = r4;
          }
          r6 = r3;
        }
        r3 = globalThis;
        r3 = H.globalValue("globalThis");
        r5 = r3.__workletsNetworking;
        if (!(!(r5 === r0))) {
          r3 = env.p;
          r4 = r3[0];
          r3 = r3[1];
          r3 = r3[1];
          r3 = Reflect.apply(r4, r0, [r3]);
          r3 = r3.utf8Decode;
          r3 = Reflect.apply(r3, r0, [r7]);
          return r3;
        }
        r4 = r5.decodeText;
        r3 = env.p;
        r8 = r3[0];
        r3 = r3[1];
        r3 = r3[0];
        r3 = Reflect.apply(r8, r0, [r3]);
        r3 = r3.toArrayBuffer;
        r3 = Reflect.apply(r3, r0, [r7]);
        r3 = Reflect.apply(r4, r5, [r3, r6]);
        return r3;
      }
      r3 = globalThis;
      r5 = H.globalValue("Error");
      r4 = void 0;
      r10 = "[Worklets] FileReader can only read a Blob created by the Worklets networking module.";
      r11 = r4;
      r3 = Reflect.construct(r5, [r10]);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F20519
  function make20519(env) {
    return H.capture(function fn20519() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              handler = 30;
              r3 = r1[1];
              r0 = r3;
              r4 = r1[0];
              r2 = void 0;
              r2 = Reflect.apply(r4, r2, []);
              r3.result = r2;
              r3 = false;
              block = 47; continue;
            case 30:
              handler = -1;
              r2 = caught;
              r1 = r1[1];
              r0 = r1;
              r1.error = r2;
              r3 = true;
            case 47:
              handler = -1;
              r4 = r0;
              r1 = env.p;
              r2 = r1[4];
              r4.readyState = r2;
              r2 = r1[6];
              r1 = r0;
              if (r3) { block = 81; continue; }
              r3 = r1.onload;
              block = 87; continue;
            case 81:
              handler = -1;
              r3 = r1.onerror;
            case 87:
              handler = -1;
              r1 = 0;
              r3 = Reflect.apply(r2, r1, [r3]);
              r0 = r0.onloadend;
              r0 = Reflect.apply(r2, r1, [r0]);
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

  return make696(void 0);
};
