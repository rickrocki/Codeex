// Metro 182 · logIfNoNativeHook
module.exports = function(H) {
  // F183
  function make183(env) {
    return H.capture(function module182(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = global;
      scope[1] = metroRequire;
      scope[2] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = {log: "log", info: "info", warn: "warn", error: "error", fatal: "error"};
      scope[3] = value2;
      scope[4] = null;
      const value3 = {logIfNoNativeHook: null, logToConsole: null, setWarningHandler: null};
      value3.logIfNoNativeHook = make4396(scope);
      value3.logToConsole = make4397(scope);
      value3.setWarningHandler = make4398(scope);
      scope[5] = value3;
      exports.default = value3;
      return void 0;
    }, env);
  }

  // F4396 · logIfNoNativeHook
  function make4396(env) {
    return H.capture(function logIfNoNativeHook(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r7 = arg1;
            r0 = 1;
            r10 = r0;
            r6 = H.rest(arguments, r10);
            r4 = r3[0];
            r4 = r4.nativeLoggingHook;
            if (typeof r4 === "undefined") { block = 79; continue; }
            r5 = r3[4];
            if (!r5) { block = 123; continue; }
            r4 = "warn";
            if (!(r7 === r4)) { block = 123; continue; }
            r4 = [];
            r8 = 0;
            r10 = r4;
            r9 = r6;
            r1 = H.append(r10, r9, r8);
            r8 = void 0;
            r10 = r5;
            r9 = r4;
            r4 = Reflect.apply(r10, r8, r9);
            block = 123; continue;
          case 79:
            r5 = r3[5];
            r4 = r5.logToConsole;
            r3 = [];
            r3[0] = r7;
            r10 = r3;
            r9 = r6;
            r8 = r0;
            r0 = H.append(r10, r9, r8);
            r10 = r4;
            r9 = r3;
            r8 = r5;
            r3 = Reflect.apply(r10, r8, r9);
          case 123:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F4397 · logToConsole
  function make4397(env) {
    return H.capture(function logToConsole(arg1) {
      "use strict";
      const value = H.rest(arguments, 1);
      const value2 = env[3];
      const value3 = value2[arg1];
      const value4 = env[1];
      const value5 = env[2];
      const value6 = value5[0];
      const value7 = value4(value6);
      const value8 = "Level \"" + arg1;
      const global_Object = H.globalValue("Object");
      const get_keys = global_Object.keys;
      const value9 = Reflect.apply(get_keys, global_Object, [value2]);
      const get_toString = value9.toString;
      const value10 = Reflect.apply(get_toString, value9, []);
      const value11 = value8 + "\" not one of ";
      const value12 = value11 + value10;
      value7(value3, value12);
      const global_console = H.globalValue("console");
      const value13 = global_console[value3];
      const value14 = [];
      H.append(value14, value, 0);
      Reflect.apply(value13, global_console, value14);
      return void 0;
    }, env);
  }

  // F4398 · setWarningHandler
  function make4398(env) {
    return H.capture(function setWarningHandler(arg1) {
      "use strict";
      env[4] = arg1;
      return void 0;
    }, env);
  }

  return make183(void 0);
};
