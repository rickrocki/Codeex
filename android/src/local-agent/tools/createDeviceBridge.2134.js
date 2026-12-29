// Metro 2134 · createDeviceBridge
module.exports = function(H) {
  // F2135
  function make2135(env) {
    return H.capture(function module2134(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = exports;
      scope[2] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const value2 = {createDeviceBridge: true, resumeRun: true, getDeviceApis: true, setDeviceApis: true, getDeviceName: true, setDeviceNames: true};
      scope[3] = value2;
      exports.createDeviceBridge = make15000(scope);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make15001(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "getDeviceApis", value3]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make15002(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "getDeviceName", value4]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make15003(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "resumeRun", value5]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make15004(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "setDeviceApis", value6]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make15005(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "setDeviceNames", value7]);
      const global_Object7 = H.globalValue("Object");
      const get_keys = global_Object7.keys;
      const value8 = dependencies[2];
      const imported = metroRequire(value8);
      const value9 = Reflect.apply(get_keys, global_Object7, [imported]);
      const get_forEach = value9.forEach;
      const value10 = make15006(scope);
      Reflect.apply(get_forEach, value9, [value10]);
      return void 0;
    }, env);
  }

  // F15000 · createDeviceBridge
  function make15000(env) {
    return H.capture(function createDeviceBridge() {
      const value = {listDevices: null, dispatch: null, status: null, stop: null, onTaskSettled: null};
      const value2 = env[0];
      const value3 = env[2];
      const value4 = value3[3];
      const value5 = value2(value4);
      const get_listDevices = value5.listDevices;
      value.listDevices = get_listDevices;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_dispatch = value7.dispatch;
      value.dispatch = get_dispatch;
      const value8 = value3[1];
      const value9 = value2(value8);
      const get_status = value9.status;
      value.status = get_status;
      const value10 = value3[1];
      const value11 = value2(value10);
      const get_stop = value11.stop;
      value.stop = get_stop;
      const value12 = value3[1];
      const value13 = value2(value12);
      const get_onTaskSettled = value13.onTaskSettled;
      value.onTaskSettled = get_onTaskSettled;
      return value;
    }, env);
  }

  // F15001 · get
  function make15001(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.getDeviceApis;
    }, env);
  }

  // F15002 · get
  function make15002(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.getDeviceName;
    }, env);
  }

  // F15003 · get
  function make15003(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.resumeRun;
    }, env);
  }

  // F15004 · get
  function make15004(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.setDeviceApis;
    }, env);
  }

  // F15005 · get
  function make15005(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.setDeviceNames;
    }, env);
  }

  // F15006
  function make15006(env) {
    return H.capture(function fn15006(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 168; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 168; continue; }
            r3 = env;
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r4 = r4.prototype;
            r8 = r4.hasOwnProperty;
            r4 = r8.call;
            r5 = r3[3];
            if (r4 === Function.prototype.call) { block = 75; continue; }
            r4 = Reflect.apply(r4, r8, [r5, r6]);
            block = 80; continue;
          case 75:
            r4 = Reflect.apply(r8, r5, [r6]);
          case 80:
            if (r4) { block = 164; continue; }
            r5 = r3[1];
            r0 = r6 in r5;
            if (!r0) { block = 125; continue; }
            r4 = r5[r6];
            r8 = r3[0];
            r3 = r3[2];
            r3 = r3[2];
            r0 = void 0;
            r3 = Reflect.apply(r8, r0, [r3]);
            r3 = r3[r6];
            if (r4 === r3) { block = 162; continue; }
          case 125:
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make25626(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 162:
            return r0;
          case 164:
            r0 = void 0;
            return r0;
          case 168:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F25626 · get
  function make25626(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[2];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  return make2135(void 0);
};
