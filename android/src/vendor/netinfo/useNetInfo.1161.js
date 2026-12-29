// Metro 1161 · useNetInfo
module.exports = function(H) {
  // F1162
  function make1162(env) {
    return H.capture(function module1161(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = exports;
      const fn_configure = make8889(scope);
      const fn_fetch = make8890(scope);
      const fn_refresh = make8891(scope);
      const fn_addEventListener = make8892(scope);
      const fn_useNetInfo = make8893(scope);
      const fn_useNetInfoInstance = make8894(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const value2 = {configure: true, fetch: true, refresh: true, addEventListener: true, useNetInfo: true, useNetInfoInstance: true};
      scope[1] = value2;
      exports.addEventListener = fn_addEventListener;
      exports.configure = fn_configure;
      exports.default = void 0;
      exports.fetch = fn_fetch;
      exports.refresh = fn_refresh;
      exports.useNetInfo = fn_useNetInfo;
      exports.useNetInfoInstance = fn_useNetInfoInstance;
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      scope[2] = imported;
      const value4 = dependencies[1];
      metroRequire(value4);
      const value5 = dependencies[2];
      const imported2 = metroRequire(value5);
      const get_default = imported2.default;
      const value6 = dependencies[3];
      const imported3 = metroRequire(value6);
      const value7 = Reflect.apply(get_default, imported2, [imported3]);
      scope[3] = value7;
      const value8 = dependencies[2];
      const imported4 = metroRequire(value8);
      const get_default2 = imported4.default;
      const value9 = dependencies[4];
      const imported5 = metroRequire(value9);
      Reflect.apply(get_default2, imported4, [imported5]);
      const value10 = dependencies[2];
      const imported6 = metroRequire(value10);
      const get_default3 = imported6.default;
      const value11 = dependencies[5];
      const imported7 = metroRequire(value11);
      const value12 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value12;
      const value13 = dependencies[6];
      const imported8 = metroRequire(value13);
      const get_default4 = imported8.default;
      const value14 = dependencies[7];
      const imported9 = metroRequire(value14);
      const value15 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[5] = value15;
      const global_Object2 = H.globalValue("Object");
      const get_keys = global_Object2.keys;
      const value16 = Reflect.apply(get_keys, global_Object2, [value15]);
      const get_forEach = value16.forEach;
      const value17 = make8895(scope);
      Reflect.apply(get_forEach, value16, [value17]);
      const get_default5 = value7.default;
      scope[6] = get_default5;
      scope[7] = null;
      scope[8] = make8896(scope);
      scope[9] = false;
      const value18 = [];
      scope[10] = value18;
      const value19 = {configure: null, fetch: null, refresh: null, addEventListener: null, useNetInfo: null, useNetInfoInstance: null};
      value19.configure = fn_configure;
      value19.fetch = fn_fetch;
      value19.refresh = fn_refresh;
      value19.addEventListener = fn_addEventListener;
      value19.useNetInfo = fn_useNetInfo;
      value19.useNetInfoInstance = fn_useNetInfoInstance;
      exports.default = value19;
      return void 0;
    }, env);
  }

  // F8889 · configure
  function make8889(env) {
    return H.capture(function configure(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = {};
      r3 = r2[3];
      r5 = r3.default;
      r6 = r1;
      r3 = H.spread(r6, r5);
      r5 = arg1;
      r6 = r1;
      r3 = H.spread(r6, r5);
      r2[6] = r1;
      r3 = r2[7];
      if (r3) {
        r1 = r3.tearDown;
        r1 = Reflect.apply(r1, r3, []);
        r1 = r2[8];
        if (!(typeof r1 === "function")) {
          r6 = "Trying to call a non-function";
          r1 = H.invalid(r6);
        }
        r1 = r2[4];
        r4 = r1.default;
        r6 = r2[6];
        r3 = void 0;
        r7 = r3;
        r1 = Reflect.construct(r4, [r6]);
        r1 = H.isObject(r1) ? r1 : r3;
        r2[7] = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F8890 · fetch
  function make8890(env) {
    return H.capture(function fetch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[7];
      if (!(r2)) {
        r0 = r1[8];
        if (!(typeof r0 === "function")) {
          r5 = "Trying to call a non-function";
          r0 = H.invalid(r5);
        }
        r0 = r1[4];
        r4 = r0.default;
        r5 = r1[6];
        r3 = void 0;
        r6 = r3;
        r0 = Reflect.construct(r4, [r5]);
        r0 = H.isObject(r0) ? r0 : r3;
        r1[7] = r0;
        r2 = r0;
      }
      r1 = arg1;
      r0 = r2.latest;
      r0 = Reflect.apply(r0, r2, [r1]);
      return r0;
    }, env);
  }

  // F8891 · refresh
  function make8891(env) {
    return H.capture(function refresh() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = r1[7];
      if (!(r3)) {
        r2 = r1[8];
        if (!(typeof r2 === "function")) {
          r6 = "Trying to call a non-function";
          r2 = H.invalid(r6);
        }
        r2 = r1[4];
        r5 = r2.default;
        r6 = r1[6];
        r4 = void 0;
        r7 = r4;
        r2 = Reflect.construct(r5, [r6]);
        r2 = H.isObject(r2) ? r2 : r4;
        r1[7] = r2;
        r3 = r2;
      }
      r0 = r1[9];
      if (!(r0)) {
        r0 = true;
        r1[9] = r0;
        r2 = r3._fetchCurrentState;
        r4 = Reflect.apply(r2, r3, []);
        r3 = r4.then;
        r2 = make21634(r1);
        r4 = Reflect.apply(r3, r4, [r2]);
        r3 = r4.finally;
        r2 = make21635(r1);
        r2 = Reflect.apply(r3, r4, [r2]);
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = void 0;
      r6 = make21633(r1);
      r7 = r2;
      r1 = Reflect.construct(r3, [r6]);
      r1 = H.isObject(r1) ? r1 : r2;
      return r1;
    }, env);
  }

  // F8892 · addEventListener
  function make8892(env) {
    return H.capture(function addEventListener(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r0 = H.scope(env);
      r3 = arg1;
      r0[0] = r3;
      r2 = r4[7];
      if (!(r2)) {
        r1 = r4[8];
        if (!(typeof r1 === "function")) {
          r7 = "Trying to call a non-function";
          r1 = H.invalid(r7);
        }
        r1 = r4[4];
        r6 = r1.default;
        r7 = r4[6];
        r5 = void 0;
        r8 = r5;
        r1 = Reflect.construct(r6, [r7]);
        r1 = H.isObject(r1) ? r1 : r5;
        r4[7] = r1;
        r2 = r1;
      }
      r1 = r2.add;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = make21636(r0);
      return r0;
    }, env);
  }

  // F8893 · useNetInfo
  function make8893(env) {
    return H.capture(function useNetInfo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      r6 = env;
      r4 = arg1;
      if (r4) {
        r3 = {};
        r5 = r6[3];
        r9 = r5.default;
        r10 = r3;
        r5 = H.spread(r10, r9);
        r10 = r3;
        r9 = r4;
        r4 = H.spread(r10, r9);
        r6[6] = r3;
        r4 = r6[7];
        if (r4) {
          r3 = r4.tearDown;
          r3 = Reflect.apply(r3, r4, []);
          r3 = r6[8];
          if (!(typeof r3 === "function")) {
            r10 = "Trying to call a non-function";
            r3 = H.invalid(r10);
          }
          r3 = r6[4];
          r5 = r3.default;
          r10 = r6[6];
          r4 = void 0;
          r11 = r4;
          r3 = Reflect.construct(r5, [r10]);
          r3 = H.isObject(r3) ? r3 : r4;
          r6[7] = r3;
        }
      }
      r5 = r6[2];
      r4 = r5.useState;
      r3 = {type: null, isConnected: null, isInternetReachable: null, details: null};
      r6 = r6[5];
      r6 = r6.NetInfoStateType;
      r6 = r6.unknown;
      r3.type = r6;
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3;
      r6 = H.begin(r4);
      r3 = r4;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r3 = r6;
      r0 = r3 === r1;
      r3 = void 0;
      if (!(r0)) {
        r3 = r7;
      }
      r7 = void 0;
      if (!(r0)) {
        step = H.next(r6); if (step) { r4 = step.value; } else { r6 = r4 = void 0; };
        r8 = r6;
        r2 = r8 === r1;
        r7 = void 0;
        r0 = r2;
        if (!(r2)) {
          r7 = r4;
          r0 = r2;
        }
      }
      r4 = H.scope(env);
      r4[0] = r7;
      if (!(r0)) {
        H.close(r6, false);
      }
      r6 = r5.useEffect;
      r5 = [];
      r4 = make21637(r4);
      r4 = Reflect.apply(r6, r1, [r4, r5]);
      return r3;
    }, env);
  }

  // F8894 · useNetInfoInstance
  function make8894(env) {
    return H.capture(function useNetInfoInstance() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r10 = arguments[0];
      r1 = void 0;
      if (!(!(r10 === r1))) {
        r10 = false;
      }
      r9 = env;
      r3 = H.scope(env);
      r3[0] = r10;
      r6 = arguments[1];
      r3[1] = r6;
      r3[2] = r1;
      r3[3] = r1;
      r3[4] = r1;
      r4 = r9[2];
      r5 = r4.useState;
      r7 = Reflect.apply(r5, r1, []);
      r11 = r7;
      r5 = H.begin(r11);
      r7 = r11;
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r7 = r5;
      r0 = r7 === r1;
      r7 = void 0;
      if (!(r0)) {
        r7 = r8;
      }
      r3[2] = r7;
      r8 = void 0;
      if (!(r0)) {
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r12 = r5;
        r2 = r12 === r1;
        r8 = void 0;
        r0 = r2;
        if (!(r2)) {
          r8 = r11;
          r0 = r2;
        }
      }
      r3[3] = r8;
      if (!(r0)) {
        H.close(r5, false);
      }
      r8 = r4.useState;
      r5 = {type: null, isConnected: null, isInternetReachable: null, details: null};
      r9 = r9[5];
      r9 = r9.NetInfoStateType;
      r9 = r9.unknown;
      r5.type = r9;
      r5 = Reflect.apply(r8, r1, [r5]);
      r11 = r5;
      r8 = H.begin(r11);
      r5 = r11;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r5 = r8;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r9;
      }
      r9 = void 0;
      if (!(r0)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r2 = r12 === r1;
        r9 = void 0;
        r0 = r2;
        if (!(r2)) {
          r9 = r11;
          r0 = r2;
        }
      }
      r3[4] = r9;
      if (!(r0)) {
        H.close(r8, false);
      }
      r9 = r4.useEffect;
      r8 = [];
      r8[0] = r10;
      r8[1] = r6;
      r6 = make21638(r3);
      r6 = Reflect.apply(r9, r1, [r6, r8]);
      r6 = r4.useCallback;
      r4 = [];
      r4[0] = r7;
      r3 = make21639(r3);
      r4 = Reflect.apply(r6, r1, [r3, r4]);
      r3 = {netInfo: null, refresh: null};
      r3.netInfo = r5;
      r3.refresh = r4;
      return r3;
    }, env);
  }

  // F8895
  function make8895(env) {
    return H.capture(function fn8895(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = H.scope(env);
            r5 = arg1;
            r6[0] = r5;
            r1 = "default";
            if (r5 === r1) { block = 155; continue; }
            r1 = "__esModule";
            if (r5 === r1) { block = 155; continue; }
            r2 = env;
            r1 = globalThis;
            r3 = H.globalValue("Object");
            r3 = r3.prototype;
            r7 = r3.hasOwnProperty;
            r3 = r7.call;
            r4 = r2[1];
            if (r3 === Function.prototype.call) { block = 75; continue; }
            r3 = Reflect.apply(r3, r7, [r4, r5]);
            block = 80; continue;
          case 75:
            r3 = Reflect.apply(r7, r4, [r5]);
          case 80:
            if (r3) { block = 151; continue; }
            r4 = r2[0];
            r0 = r5 in r4;
            if (!r0) { block = 110; continue; }
            r3 = r4[r5];
            r2 = r2[5];
            r2 = r2[r5];
            if (r3 === r2) { block = 147; continue; }
          case 110:
            r3 = H.globalValue("Object");
            r2 = r3.defineProperty;
            r1 = {enumerable: true, get: null};
            r6 = make21640(r6);
            r1.get = r6;
            r1 = Reflect.apply(r2, r3, [r4, r5, r1]);
            r0 = void 0;
            return r0;
          case 147:
            r0 = void 0;
            return r0;
          case 151:
            r0 = void 0;
            return r0;
          case 155:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F8896 · createState
  function make8896(env) {
    return H.capture(function createState() {
    }, env);
  }

  // F21633
  function make21633(env) {
    return H.capture(function fn21633(arg1) {
      const value = env[10];
      const get_push = value.push;
      Reflect.apply(get_push, value, [arg1]);
      return void 0;
    }, env);
  }

  // F21634
  function make21634(env) {
    return H.capture(function fn21634(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[10];
      const get_forEach = value.forEach;
      const value2 = make31223(scope);
      Reflect.apply(get_forEach, value, [value2]);
      const value3 = [];
      env[10] = value3;
      return arg1;
    }, env);
  }

  // F21635
  function make21635(env) {
    return H.capture(function fn21635() {
      env[9] = false;
      return void 0;
    }, env);
  }

  // F21636
  function make21636(env) {
    return H.capture(function fn21636() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r3 = r1[7];
      if (r3) {
        r1 = env;
        r2 = r3.remove;
        r1 = r1[0];
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21637
  function make21637(env) {
    return H.capture(function fn21637() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env.p;
      r0 = env;
      r4 = r0[0];
      r1 = H.scope(r2);
      r1[0] = r4;
      r3 = r2[7];
      if (!(r3)) {
        r0 = r2[8];
        if (!(typeof r0 === "function")) {
          r7 = "Trying to call a non-function";
          r0 = H.invalid(r7);
        }
        r0 = r2[4];
        r6 = r0.default;
        r7 = r2[6];
        r5 = void 0;
        r8 = r5;
        r0 = Reflect.construct(r6, [r7]);
        r0 = H.isObject(r0) ? r0 : r5;
        r2[7] = r0;
        r3 = r0;
      }
      r0 = H.scope(null);
      r2 = r3.add;
      r2 = Reflect.apply(r2, r3, [r4]);
      r1 = make21636(r1);
      r0[0] = r1;
      r0 = make31224(r0);
      return r0;
    }, env);
  }

  // F21638
  function make21638(env) {
    return H.capture(function fn21638() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = r2[0];
      if (!(r1)) {
        r4 = {};
        r1 = env.p;
        r3 = r1[3];
        r5 = r3.default;
        r6 = r4;
        r3 = H.spread(r6, r5);
        r5 = r2[1];
        r6 = r4;
        r3 = H.spread(r6, r5);
        r1 = r1[4];
        r1 = r1.default;
        r3 = void 0;
        r7 = r3;
        r6 = r4;
        r1 = Reflect.construct(r1, [r6]);
        r1 = H.isObject(r1) ? r1 : r3;
        r3 = r2[3];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r1]);
        r3 = r1.add;
        r2 = r2[4];
        r2 = Reflect.apply(r3, r1, [r2]);
        r1 = r1.tearDown;
        return r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21639
  function make21639(env) {
    return H.capture(function fn21639() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[2];
      if (r3) {
        r1 = env.p;
        r0 = r1[9];
        if (!(r0)) {
          r0 = true;
          r1[9] = r0;
          r2 = r3._fetchCurrentState;
          r3 = Reflect.apply(r2, r3, []);
          r2 = r3.finally;
          r1 = make31225(r1);
          r1 = Reflect.apply(r2, r3, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21640 · get
  function make21640(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[5];
      const value2 = env[0];
      return value[value2];
    }, env);
  }

  // F31223
  function make31223(env) {
    return H.capture(function fn31223(arg1) {
      const value = env[0];
      return arg1(value);
    }, env);
  }

  // F31224
  function make31224(env) {
    return H.capture(function fn31224() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      if (!(typeof r1 === "function")) {
        r4 = "Trying to call a non-function";
        r2 = H.invalid(r4);
      }
      r1 = H.enclosing(r1);
      r2 = r1.p;
      r3 = r2[7];
      if (r3) {
        r2 = r3.remove;
        r1 = r1[0];
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31225
  function make31225(env) {
    return H.capture(function fn31225() {
      env[9] = false;
      return void 0;
    }, env);
  }

  return make1162(void 0);
};
