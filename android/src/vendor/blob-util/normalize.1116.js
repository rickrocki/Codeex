// Metro 1116 · normalize
module.exports = function(H) {
  // F1117
  function make1117(env) {
    return H.capture(function module1116(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make8268(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = ["running", "paused", "completed", "failed"];
      scope[2] = value2;
      const value3 = {list: null, attach: null, forget: null};
      value3.list = make8269(scope);
      value3.attach = make8270(scope);
      value3.forget = make8271(scope);
      exports.default = value3;
      return void 0;
    }, env);
  }

  // F8268 · normalize
  function make8268(env) {
    return H.capture(function normalize(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r3 = {id: null, url: null, path: null, state: null, written: null, total: null};
      r6 = globalThis;
      r7 = H.globalValue("String");
      r4 = r5.id;
      r1 = void 0;
      r4 = Reflect.apply(r7, r1, [r4]);
      r3.id = r4;
      r7 = H.globalValue("String");
      r4 = r5.url;
      r2 = null;
      if (!(!(r4 == r2))) {
        r4 = "";
      }
      r4 = Reflect.apply(r7, r1, [r4]);
      r3.url = r4;
      r8 = H.globalValue("String");
      r7 = r5.path;
      if (!(!(r7 == r2))) {
        r7 = "";
      }
      r4 = env;
      r7 = Reflect.apply(r8, r1, [r7]);
      r3.path = r7;
      r8 = r4[2];
      r7 = r8.includes;
      r4 = r5.state;
      r8 = Reflect.apply(r7, r8, [r4]);
      r7 = "failed";
      r4 = r7;
      if (r8) {
        r4 = r5.state;
      }
      r3.state = r4;
      r8 = H.globalValue("Number");
      r4 = r5.written;
      if (!(!(r4 == r2))) {
        r4 = 0;
      }
      r4 = Reflect.apply(r8, r1, [r4]);
      r3.written = r4;
      r8 = H.globalValue("Number");
      r4 = r5.total;
      if (!(!(r4 == r2))) {
        r4 = -1;
      }
      r4 = Reflect.apply(r8, r1, [r4]);
      r3.total = r4;
      r4 = r3.state;
      if (!(!(r4 === r7))) {
        r8 = H.globalValue("String");
        r7 = r5.errorCode;
        if (!(r7)) {
          r7 = "EUNSPECIFIED";
        }
        r4 = {code: null, message: null};
        r7 = Reflect.apply(r8, r1, [r7]);
        r4.code = r7;
        r6 = H.globalValue("String");
        r5 = r5.errorMessage;
        if (!(r5)) {
          r5 = "The download failed";
        }
        r5 = Reflect.apply(r6, r1, [r5]);
        r4.message = r5;
        r3.error = r4;
      }
      return r3;
    }, env);
  }

  // F8269 · list
  function make8269(env) {
    return H.capture(function list() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_requireNativeModule = value4.requireNativeModule;
      const value5 = get_requireNativeModule();
      const get_listBackgroundTasks = value5.listBackgroundTasks;
      const value6 = Reflect.apply(get_listBackgroundTasks, value5, []);
      const get_then = value6.then;
      const value7 = make21323(env);
      return Reflect.apply(get_then, value6, [value7]);
    }, env);
  }

  // F8270 · attach
  function make8270(env) {
    return H.capture(function attach(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r2 = arg1;
      if (!(!(typeof r2 === "string"))) {
        r1 = "";
        if (!(r2 === r1)) {
          r3 = r4[0];
          r1 = r4[1];
          r1 = r1[2];
          r0 = void 0;
          r1 = Reflect.apply(r3, r0, [r1]);
          r1 = r1.attachBackground;
          r1 = Reflect.apply(r1, r0, [r2]);
          return r1;
        }
      }
      r1 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.reject;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[1];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.addCode;
      r4 = H.globalValue("TypeError");
      r6 = void 0;
      r8 = "Missing argument \"id\"";
      r9 = r6;
      r1 = Reflect.construct(r4, [r8]);
      r4 = "EINVAL";
      r1 = H.isObject(r1) ? r1 : r6;
      r1 = Reflect.apply(r5, r0, [r4, r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F8271 · forget
  function make8271(env) {
    return H.capture(function forget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = arg1;
      if (!(!(typeof r3 === "string"))) {
        r1 = "";
        if (!(r3 === r1)) {
          r2 = r4[0];
          r1 = r4[1];
          r1 = r1[0];
          r0 = void 0;
          r1 = Reflect.apply(r2, r0, [r1]);
          r1 = r1.requireNativeModule;
          r2 = Reflect.apply(r1, r0, []);
          r1 = r2.forgetBackgroundTask;
          r3 = Reflect.apply(r1, r2, [r3]);
          r2 = r3.then;
          r1 = make21324(r0);
          r1 = Reflect.apply(r2, r3, [r1]);
          return r1;
        }
      }
      r1 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.reject;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[1];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.addCode;
      r4 = H.globalValue("TypeError");
      r6 = void 0;
      r8 = "Missing argument \"id\"";
      r9 = r6;
      r1 = Reflect.construct(r4, [r8]);
      r4 = "EINVAL";
      r1 = H.isObject(r1) ? r1 : r6;
      r1 = Reflect.apply(r5, r0, [r4, r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F21323
  function make21323(env) {
    return H.capture(function fn21323(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = globalThis;
      r1 = H.globalValue("Array");
      r0 = r1.isArray;
      r0 = Reflect.apply(r0, r1, [r3]);
      if (!(r0)) {
        r0 = [];
      } else {
        r1 = env;
        r2 = r3.map;
        r1 = r1[3];
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F21324
  function make21324(env) {
    return H.capture(function fn21324() {
      return void 0;
    }, env);
  }

  return make1117(void 0);
};
