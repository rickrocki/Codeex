// Metro 502 · AsyncStorageImpl
module.exports = function(H) {
  // F503
  function make503(env) {
    return H.capture(function module502(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = H.scope(env);
      r3 = metroRequire;
      r2[0] = r3;
      r5 = exports;
      r1 = dependencies;
      r2[1] = r1;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r4 = make5657(r2);
      r5.createAsyncStorage = r4;
      r4 = make5658(r2);
      r5.getLegacyStorage = r4;
      r4 = r1[0];
      r0 = void 0;
      r6 = Reflect.apply(r3, r0, [r4]);
      r5 = r6.default;
      r4 = r1[1];
      r4 = Reflect.apply(r3, r0, [r4]);
      r4 = Reflect.apply(r5, r6, [r4]);
      r2[2] = r4;
      r4 = r1[0];
      r6 = Reflect.apply(r3, r0, [r4]);
      r5 = r6.default;
      r4 = r1[2];
      r4 = Reflect.apply(r3, r0, [r4]);
      r4 = Reflect.apply(r5, r6, [r4]);
      r2[3] = r4;
      r1 = r1[3];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = make5659(r2); r3 = r1.prototype;
      r4 = r3;
      r5 = "db";
      r3 = make5660(r2);
      H.accessors(r4, r5, r3, r0, false);
      r2[4] = r1;
      r1 = make5661(r2); r3 = r1.prototype;
      r4 = r3;
      r3 = make5662(r2);
      H.accessors(r4, r5, r3, r0, false);
      r12 = void 0;
      r3 = Reflect.construct(r1, []);
      H.own(r1, "instance", r3);
      r2[5] = r1;
      return r0;
    }, env);
  }

  // F5657 · createAsyncStorage
  function make5657(env) {
    return H.capture(function createAsyncStorage(arg1) {
      "use strict";
      const value = env[4];
      return Reflect.construct(value, [arg1]);
    }, env);
  }

  // F5658 · getLegacyStorage
  function make5658(env) {
    return H.capture(function getLegacyStorage() {
      "use strict";
      const value = env[5];
      return value.instance;
    }, env);
  }

  // F5659 · AsyncStorageImpl
  function make5659(env) {
    return H.capture(function AsyncStorageImpl(arg1) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      const scope = H.scope(env);
      scope[0] = value;
      const scope2 = H.scope(scope);
      scope2[0] = void 0;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make35996(scope2);
      const value4 = get_default(value3);
      scope2[0] = value4;
      const value5 = make35997(scope2);
      H.own(value, "getItem", value5);
      const scope3 = H.scope(env);
      scope3[0] = value;
      const scope4 = H.scope(scope3);
      scope4[0] = void 0;
      const get_default2 = value2.default;
      const value6 = make35998(scope4);
      const value7 = get_default2(value6);
      scope4[0] = value7;
      const value8 = make35999(scope4);
      H.own(value, "setItem", value8);
      const scope5 = H.scope(env);
      scope5[0] = value;
      const scope6 = H.scope(scope5);
      scope6[0] = void 0;
      const get_default3 = value2.default;
      const value9 = make36000(scope6);
      const value10 = get_default3(value9);
      scope6[0] = value10;
      const value11 = make36001(scope6);
      H.own(value, "removeItem", value11);
      const scope7 = H.scope(env);
      scope7[0] = value;
      const scope8 = H.scope(scope7);
      scope8[0] = void 0;
      const get_default4 = value2.default;
      const value12 = make36002(scope8);
      const value13 = get_default4(value12);
      scope8[0] = value13;
      const value14 = make36003(scope8);
      H.own(value, "getMany", value14);
      const scope9 = H.scope(env);
      scope9[0] = value;
      const scope10 = H.scope(scope9);
      scope10[0] = void 0;
      const get_default5 = value2.default;
      const value15 = make36004(scope10);
      const value16 = get_default5(value15);
      scope10[0] = value16;
      const value17 = make36005(scope10);
      H.own(value, "setMany", value17);
      const scope11 = H.scope(env);
      scope11[0] = value;
      const scope12 = H.scope(scope11);
      scope12[0] = void 0;
      const get_default6 = value2.default;
      const value18 = make36006(scope12);
      const value19 = get_default6(value18);
      scope12[0] = value19;
      const value20 = make36007(scope12);
      H.own(value, "removeMany", value20);
      const scope13 = H.scope(env);
      scope13[0] = value;
      const get_default7 = value2.default;
      const value21 = make30764(scope13);
      const value22 = get_default7(value21);
      H.own(value, "getAllKeys", value22);
      const scope14 = H.scope(env);
      scope14[0] = value;
      const get_default8 = value2.default;
      const value23 = make30765(scope14);
      const value24 = get_default8(value23);
      H.own(value, "clear", value24);
      value.dbName = arg1;
      return value;
    }, env);
  }

  // F5660 · get db
  function make5660(env) {
    return H.capture(function fn5660() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = r2[3];
      r1 = r1.default;
      if (!(r1)) {
        r3 = r2[0];
        r2 = r2[1];
        r4 = r2[4];
        r0 = void 0;
        r4 = Reflect.apply(r3, r0, [r4]);
        r5 = r4.AsyncStorageError;
        r4 = r5.jsError;
        r2 = r2[4];
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.AsyncStorageError;
        r2 = r2.Type;
        r3 = r2.NativeModuleError;
        r2 = "Native module is null, cannot create db";
        r2 = Reflect.apply(r4, r5, [r2, r3]);
        throw r2;
      }
      return r1;
    }, env);
  }

  // F5661 · LegacyAsyncStorageImpl
  function make5661(env) {
    return H.capture(function LegacyAsyncStorageImpl() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      const scope = H.scope(env);
      scope[0] = value;
      const scope2 = H.scope(scope);
      scope2[0] = void 0;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make36010(scope2);
      const value4 = get_default(value3);
      scope2[0] = value4;
      const value5 = make36011(scope2);
      H.own(value, "getItem", value5);
      const scope3 = H.scope(env);
      scope3[0] = value;
      const scope4 = H.scope(scope3);
      scope4[0] = void 0;
      const get_default2 = value2.default;
      const value6 = make36012(scope4);
      const value7 = get_default2(value6);
      scope4[0] = value7;
      const value8 = make36013(scope4);
      H.own(value, "setItem", value8);
      const scope5 = H.scope(env);
      scope5[0] = value;
      const scope6 = H.scope(scope5);
      scope6[0] = void 0;
      const get_default3 = value2.default;
      const value9 = make36014(scope6);
      const value10 = get_default3(value9);
      scope6[0] = value10;
      const value11 = make36015(scope6);
      H.own(value, "removeItem", value11);
      const scope7 = H.scope(env);
      scope7[0] = value;
      const scope8 = H.scope(scope7);
      scope8[0] = void 0;
      const get_default4 = value2.default;
      const value12 = make36016(scope8);
      const value13 = get_default4(value12);
      scope8[0] = value13;
      const value14 = make36017(scope8);
      H.own(value, "getMany", value14);
      const scope9 = H.scope(env);
      scope9[0] = value;
      const scope10 = H.scope(scope9);
      scope10[0] = void 0;
      const get_default5 = value2.default;
      const value15 = make36018(scope10);
      const value16 = get_default5(value15);
      scope10[0] = value16;
      const value17 = make36019(scope10);
      H.own(value, "setMany", value17);
      const scope11 = H.scope(env);
      scope11[0] = value;
      const scope12 = H.scope(scope11);
      scope12[0] = void 0;
      const get_default6 = value2.default;
      const value18 = make36020(scope12);
      const value19 = get_default6(value18);
      scope12[0] = value19;
      const value20 = make36021(scope12);
      H.own(value, "removeMany", value20);
      const scope13 = H.scope(env);
      scope13[0] = value;
      const get_default7 = value2.default;
      const value21 = make30766(scope13);
      const value22 = get_default7(value21);
      H.own(value, "getAllKeys", value22);
      const scope14 = H.scope(env);
      scope14[0] = value;
      const get_default8 = value2.default;
      const value23 = make30767(scope14);
      const value24 = get_default8(value23);
      H.own(value, "clear", value24);
      return value;
    }, env);
  }

  // F5662 · get db
  function make5662(env) {
    return H.capture(function fn5662() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = r2[3];
      r1 = r1.default;
      if (!(r1)) {
        r3 = r2[0];
        r2 = r2[1];
        r4 = r2[4];
        r0 = void 0;
        r4 = Reflect.apply(r3, r0, [r4]);
        r5 = r4.AsyncStorageError;
        r4 = r5.jsError;
        r2 = r2[4];
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.AsyncStorageError;
        r2 = r2.Type;
        r3 = r2.NativeModuleError;
        r2 = "Native module is null, cannot access legacy storage";
        r2 = Reflect.apply(r4, r5, [r2, r3]);
        throw r2;
      }
      return r1;
    }, env);
  }

  // F30764
  function make30764(env) {
    return H.capture(function fn30764() {
      "use strict";
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36008(scope));
    }, env);
  }

  // F30765
  function make30765(env) {
    return H.capture(function fn30765() {
      "use strict";
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36009(scope));
    }, env);
  }

  // F30766
  function make30766(env) {
    return H.capture(function fn30766() {
      "use strict";
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36022(scope));
    }, env);
  }

  // F30767
  function make30767(env) {
    return H.capture(function fn30767() {
      "use strict";
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36023(scope));
    }, env);
  }

  // F35996
  function make35996(env) {
    return H.capture(function fn35996(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make38107(scope));
    }, env);
  }

  // F35997
  function make35997(env) {
    return H.capture(function fn35997(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F35998
  function make35998(env) {
    return H.capture(function fn35998(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make38108(scope));
    }, env);
  }

  // F35999
  function make35999(env) {
    return H.capture(function fn35999(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F36000
  function make36000(env) {
    return H.capture(function fn36000(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make38109(scope));
    }, env);
  }

  // F36001
  function make36001(env) {
    return H.capture(function fn36001(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F36002
  function make36002(env) {
    return H.capture(function fn36002(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make38110(scope));
    }, env);
  }

  // F36003
  function make36003(env) {
    return H.capture(function fn36003(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F36004
  function make36004(env) {
    return H.capture(function fn36004(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make38111(scope));
    }, env);
  }

  // F36005
  function make36005(env) {
    return H.capture(function fn36005(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F36006
  function make36006(env) {
    return H.capture(function fn36006(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make38112(scope));
    }, env);
  }

  // F36007
  function make36007(env) {
    return H.capture(function fn36007(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F36008 · ?anon_0_
  function make36008(env) {
    return H.capture(function fn36008() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 380; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r11 === r7) { block = 346; continue; }
            case 49:
              handler = 311;
              r2 = r4;
              r1[5] = r4;
              r11 = r1[4];
              if (r10 === r11) { block = 201; continue; }
              if (r5 === r11) { block = 134; continue; }
              if (r3 === r5) { block = 125; continue; }
              if (r3 === r4) { block = 102; continue; }
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 102:
              handler = 311;
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 125:
              handler = 311;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 134:
              handler = 311;
              r11 = r1[0];
              r12 = r1[1];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r10;
              r11[0] = r13;
              r12 = r12.p;
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[4];
              r12 = Reflect.apply(r13, r8, [r12]);
              r13 = r12.AsyncStorageError;
              r12 = r13.nativeError;
              r11 = r11[0];
              r11 = Reflect.apply(r12, r13, [r11]);
              throw r11;
            case 201:
              handler = 311;
              if (r3 === r5) { block = 302; continue; }
              if (r3 === r4) { block = 283; continue; }
              r1[1] = r9;
              r11 = H.scope(null);
              r1[0] = r11;
              r1[3] = r5;
              r11 = r9[0];
              r13 = r11.db;
              r12 = r13.getKeys;
              r11 = r11.dbName;
              r12 = Reflect.apply(r12, r13, [r11]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 283:
              handler = 311;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 302:
              handler = 311;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 311:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[2] = r11;
              r11 = r1[3];
              if (r10 === r11) { block = 337; continue; }
              r1[4] = r5;
              block = 49; continue;
            case 337:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 346:
              handler = -1;
              if (r3 === r5) { block = 378; continue; }
              if (r3 === r4) { block = 366; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 366:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 378:
              handler = -1;
              throw r0;
            case 380:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36009 · ?anon_0_
  function make36009(env) {
    return H.capture(function fn36009() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 380; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r11 === r7) { block = 346; continue; }
            case 49:
              handler = 311;
              r2 = r4;
              r1[5] = r4;
              r11 = r1[4];
              if (r10 === r11) { block = 201; continue; }
              if (r5 === r11) { block = 134; continue; }
              if (r3 === r5) { block = 125; continue; }
              if (r3 === r4) { block = 102; continue; }
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 102:
              handler = 311;
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 125:
              handler = 311;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 134:
              handler = 311;
              r11 = r1[0];
              r12 = r1[1];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r10;
              r11[0] = r13;
              r12 = r12.p;
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[4];
              r12 = Reflect.apply(r13, r8, [r12]);
              r13 = r12.AsyncStorageError;
              r12 = r13.nativeError;
              r11 = r11[0];
              r11 = Reflect.apply(r12, r13, [r11]);
              throw r11;
            case 201:
              handler = 311;
              if (r3 === r5) { block = 302; continue; }
              if (r3 === r4) { block = 283; continue; }
              r1[1] = r9;
              r11 = H.scope(null);
              r1[0] = r11;
              r1[3] = r5;
              r11 = r9[0];
              r13 = r11.db;
              r12 = r13.clearStorage;
              r11 = r11.dbName;
              r12 = Reflect.apply(r12, r13, [r11]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 283:
              handler = 311;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 302:
              handler = 311;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 311:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[2] = r11;
              r11 = r1[3];
              if (r10 === r11) { block = 337; continue; }
              r1[4] = r5;
              block = 49; continue;
            case 337:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 346:
              handler = -1;
              if (r3 === r5) { block = 378; continue; }
              if (r3 === r4) { block = 366; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 366:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 378:
              handler = -1;
              throw r0;
            case 380:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36010
  function make36010(env) {
    return H.capture(function fn36010(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make38113(scope));
    }, env);
  }

  // F36011
  function make36011(env) {
    return H.capture(function fn36011(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F36012
  function make36012(env) {
    return H.capture(function fn36012(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make38114(scope));
    }, env);
  }

  // F36013
  function make36013(env) {
    return H.capture(function fn36013(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F36014
  function make36014(env) {
    return H.capture(function fn36014(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make38115(scope));
    }, env);
  }

  // F36015
  function make36015(env) {
    return H.capture(function fn36015(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F36016
  function make36016(env) {
    return H.capture(function fn36016(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make38116(scope));
    }, env);
  }

  // F36017
  function make36017(env) {
    return H.capture(function fn36017(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F36018
  function make36018(env) {
    return H.capture(function fn36018(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make38117(scope));
    }, env);
  }

  // F36019
  function make36019(env) {
    return H.capture(function fn36019(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F36020
  function make36020(env) {
    return H.capture(function fn36020(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make38118(scope));
    }, env);
  }

  // F36021
  function make36021(env) {
    return H.capture(function fn36021(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F36022 · ?anon_0_
  function make36022(env) {
    return H.capture(function fn36022() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 373; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r11 === r7) { block = 339; continue; }
            case 49:
              handler = 304;
              r2 = r4;
              r1[5] = r4;
              r11 = r1[4];
              if (r10 === r11) { block = 201; continue; }
              if (r5 === r11) { block = 134; continue; }
              if (r3 === r5) { block = 125; continue; }
              if (r3 === r4) { block = 102; continue; }
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 102:
              handler = 304;
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 125:
              handler = 304;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 134:
              handler = 304;
              r11 = r1[0];
              r12 = r1[1];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r10;
              r11[0] = r13;
              r12 = r12.p;
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[4];
              r12 = Reflect.apply(r13, r8, [r12]);
              r13 = r12.AsyncStorageError;
              r12 = r13.nativeError;
              r11 = r11[0];
              r11 = Reflect.apply(r12, r13, [r11]);
              throw r11;
            case 201:
              handler = 304;
              if (r3 === r5) { block = 295; continue; }
              if (r3 === r4) { block = 276; continue; }
              r1[1] = r9;
              r11 = H.scope(null);
              r1[0] = r11;
              r1[3] = r5;
              r11 = r9[0];
              r12 = r11.db;
              r11 = r12.legacy_getAllKeys;
              r12 = Reflect.apply(r11, r12, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 276:
              handler = 304;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 295:
              handler = 304;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 304:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[2] = r11;
              r11 = r1[3];
              if (r10 === r11) { block = 330; continue; }
              r1[4] = r5;
              block = 49; continue;
            case 330:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 339:
              handler = -1;
              if (r3 === r5) { block = 371; continue; }
              if (r3 === r4) { block = 359; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 359:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 371:
              handler = -1;
              throw r0;
            case 373:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36023 · ?anon_0_
  function make36023(env) {
    return H.capture(function fn36023() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 373; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r11 === r7) { block = 339; continue; }
            case 49:
              handler = 304;
              r2 = r4;
              r1[5] = r4;
              r11 = r1[4];
              if (r10 === r11) { block = 201; continue; }
              if (r5 === r11) { block = 134; continue; }
              if (r3 === r5) { block = 125; continue; }
              if (r3 === r4) { block = 102; continue; }
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 102:
              handler = 304;
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 125:
              handler = 304;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 134:
              handler = 304;
              r11 = r1[0];
              r12 = r1[1];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r10;
              r11[0] = r13;
              r12 = r12.p;
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[4];
              r12 = Reflect.apply(r13, r8, [r12]);
              r13 = r12.AsyncStorageError;
              r12 = r13.nativeError;
              r11 = r11[0];
              r11 = Reflect.apply(r12, r13, [r11]);
              throw r11;
            case 201:
              handler = 304;
              if (r3 === r5) { block = 295; continue; }
              if (r3 === r4) { block = 276; continue; }
              r1[1] = r9;
              r11 = H.scope(null);
              r1[0] = r11;
              r1[3] = r5;
              r11 = r9[0];
              r12 = r11.db;
              r11 = r12.legacy_clear;
              r12 = Reflect.apply(r11, r12, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 276:
              handler = 304;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 295:
              handler = 304;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 304:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[2] = r11;
              r11 = r1[3];
              if (r10 === r11) { block = 330; continue; }
              r1[4] = r5;
              block = 49; continue;
            case 330:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 339:
              handler = -1;
              if (r3 === r5) { block = 371; continue; }
              if (r3 === r4) { block = 359; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 359:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 371:
              handler = -1;
              throw r0;
            case 373:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38107 · ?anon_0_
  function make38107(env) {
    return H.capture(function fn38107(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 494; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = r11.p;
              r8 = null;
              if (r13 === r7) { block = 460; continue; }
            case 55:
              handler = 425;
              r2 = r4;
              r1[8] = r4;
              r13 = r1[7];
              if (r12 === r13) { block = 296; continue; }
              if (r5 === r13) { block = 229; continue; }
              if (r3 === r5) { block = 220; continue; }
              if (r3 === r4) { block = 197; continue; }
              r13 = r1[3];
              r13[0] = r0;
              r14 = r13[0];
              r15 = r14 == r8;
              r13 = void 0;
              if (r15) { block = 116; continue; }
              r13 = r14[0];
            case 116:
              handler = 425;
              r1[1] = r13;
              if (!(r13 == r8)) { block = 128; continue; }
              r1[1] = r8;
            case 128:
              handler = 425;
              r13 = r1[3];
              r14 = r1[1];
              r13[1] = r14;
              r14 = r13[1];
              r15 = r14 == r8;
              r13 = void 0;
              if (r15) { block = 158; continue; }
              r13 = r14.value;
            case 158:
              handler = 425;
              r1[2] = r13;
              if (!(r13 == r8)) { block = 170; continue; }
              r1[2] = r8;
            case 170:
              handler = 425;
              r14 = r1[2];
              r1[6] = r12;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 197:
              handler = 425;
              r1[6] = r12;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 220:
              handler = 425;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 229:
              handler = 425;
              r13 = r1[3];
              r14 = r1[4];
              r15 = r1[5];
              r6 = r15;
              r1[6] = r12;
              r13[2] = r15;
              r14 = r14.p.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r10, [r14]);
              r15 = r14.AsyncStorageError;
              r14 = r15.nativeError;
              r13 = r13[2];
              r13 = Reflect.apply(r14, r15, [r13]);
              throw r13;
            case 296:
              handler = 425;
              if (r3 === r5) { block = 416; continue; }
              if (r3 === r4) { block = 397; continue; }
              r1[4] = r11;
              r13 = H.scope(null);
              r1[3] = r13;
              r17 = r1[0];
              r13[0] = r10;
              r13[1] = r10;
              r1[6] = r5;
              r13 = r9[0];
              r16 = r13.db;
              r15 = r16.getValues;
              r14 = r13.dbName;
              r13 = [];
              r13[0] = r17;
              r14 = Reflect.apply(r15, r16, [r14, r13]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 397:
              handler = 425;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 416:
              handler = 425;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 425:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[5] = r13;
              r13 = r1[6];
              if (r12 === r13) { block = 451; continue; }
              r1[7] = r5;
              block = 55; continue;
            case 451:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 460:
              handler = -1;
              if (r3 === r5) { block = 492; continue; }
              if (r3 === r4) { block = 480; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 480:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 492:
              handler = -1;
              throw r0;
            case 494:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38108 · ?anon_0_
  function make38108(env) {
    return H.capture(function fn38108(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 416; continue; }
              r0 = arg2;
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = void 0;
              if (r12 === r7) { block = 382; continue; }
            case 53:
              handler = 347;
              r2 = r4;
              r1[7] = r4;
              r12 = r1[6];
              if (r11 === r12) { block = 205; continue; }
              if (r5 === r12) { block = 138; continue; }
              if (r3 === r5) { block = 129; continue; }
              if (r3 === r4) { block = 106; continue; }
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 106:
              handler = 347;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 129:
              handler = 347;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 138:
              handler = 347;
              r12 = r1[2];
              r13 = r1[3];
              r14 = r1[4];
              r6 = r14;
              r1[5] = r11;
              r12[0] = r14;
              r13 = r13.p.p;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[4];
              r13 = Reflect.apply(r14, r8, [r13]);
              r14 = r13.AsyncStorageError;
              r13 = r14.nativeError;
              r12 = r12[0];
              r12 = Reflect.apply(r13, r14, [r12]);
              throw r12;
            case 205:
              handler = 347;
              if (r3 === r5) { block = 338; continue; }
              if (r3 === r4) { block = 319; continue; }
              r1[3] = r10;
              r12 = H.scope(null);
              r1[2] = r12;
              r17 = r1[0];
              r12 = r1[1];
              r1[5] = r5;
              r13 = r9[0];
              r15 = r13.db;
              r14 = r15.setValues;
              r13 = r13.dbName;
              r16 = {key: null, value: null};
              r16.key = r17;
              r16.value = r12;
              r12 = [];
              r12[0] = r16;
              r13 = Reflect.apply(r14, r15, [r13, r12]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 319:
              handler = 347;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 338:
              handler = 347;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 347:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[4] = r12;
              r12 = r1[5];
              if (r11 === r12) { block = 373; continue; }
              r1[6] = r5;
              block = 53; continue;
            case 373:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 382:
              handler = -1;
              if (r3 === r5) { block = 414; continue; }
              if (r3 === r4) { block = 402; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 402:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 414:
              handler = -1;
              throw r0;
            case 416:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38109 · ?anon_0_
  function make38109(env) {
    return H.capture(function fn38109(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 395; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = void 0;
              if (r12 === r7) { block = 361; continue; }
            case 53:
              handler = 326;
              r2 = r4;
              r1[6] = r4;
              r12 = r1[5];
              if (r11 === r12) { block = 205; continue; }
              if (r5 === r12) { block = 138; continue; }
              if (r3 === r5) { block = 129; continue; }
              if (r3 === r4) { block = 106; continue; }
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 106:
              handler = 326;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 129:
              handler = 326;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 138:
              handler = 326;
              r12 = r1[1];
              r13 = r1[2];
              r14 = r1[3];
              r6 = r14;
              r1[4] = r11;
              r12[0] = r14;
              r13 = r13.p.p;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[4];
              r13 = Reflect.apply(r14, r8, [r13]);
              r14 = r13.AsyncStorageError;
              r13 = r14.nativeError;
              r12 = r12[0];
              r12 = Reflect.apply(r13, r14, [r12]);
              throw r12;
            case 205:
              handler = 326;
              if (r3 === r5) { block = 317; continue; }
              if (r3 === r4) { block = 298; continue; }
              r1[2] = r10;
              r12 = H.scope(null);
              r1[1] = r12;
              r16 = r1[0];
              r1[4] = r5;
              r12 = r9[0];
              r15 = r12.db;
              r14 = r15.removeValues;
              r13 = r12.dbName;
              r12 = [];
              r12[0] = r16;
              r13 = Reflect.apply(r14, r15, [r13, r12]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 298:
              handler = 326;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 317:
              handler = 326;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 326:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[3] = r12;
              r12 = r1[4];
              if (r11 === r12) { block = 352; continue; }
              r1[5] = r5;
              block = 53; continue;
            case 352:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 361:
              handler = -1;
              if (r3 === r5) { block = 393; continue; }
              if (r3 === r4) { block = 381; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 381:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 393:
              handler = -1;
              throw r0;
            case 395:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38110 · ?anon_0_
  function make38110(env) {
    return H.capture(function fn38110(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 402; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = void 0;
              if (r12 === r7) { block = 368; continue; }
            case 53:
              handler = 333;
              r2 = r4;
              r1[6] = r4;
              r12 = r1[5];
              if (r11 === r12) { block = 205; continue; }
              if (r5 === r12) { block = 138; continue; }
              if (r3 === r5) { block = 129; continue; }
              if (r3 === r4) { block = 106; continue; }
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 106:
              handler = 333;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 129:
              handler = 333;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 138:
              handler = 333;
              r12 = r1[1];
              r13 = r1[2];
              r14 = r1[3];
              r6 = r14;
              r1[4] = r11;
              r12[0] = r14;
              r13 = r13.p.p;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[4];
              r13 = Reflect.apply(r14, r8, [r13]);
              r14 = r13.AsyncStorageError;
              r13 = r14.nativeError;
              r12 = r12[0];
              r12 = Reflect.apply(r13, r14, [r12]);
              throw r12;
            case 205:
              handler = 333;
              if (r3 === r5) { block = 324; continue; }
              if (r3 === r4) { block = 305; continue; }
              r1[2] = r10;
              r12 = H.scope(null);
              r1[1] = r12;
              r15 = r1[0];
              r1[4] = r5;
              r12 = r9[0];
              r14 = r12.db;
              r13 = r14.getValues;
              r12 = r12.dbName;
              r14 = Reflect.apply(r13, r14, [r12, r15]);
              r13 = r14.then;
              r12 = make38827(r8);
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 305:
              handler = 333;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 324:
              handler = 333;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 333:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[3] = r12;
              r12 = r1[4];
              if (r11 === r12) { block = 359; continue; }
              r1[5] = r5;
              block = 53; continue;
            case 359:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 368:
              handler = -1;
              if (r3 === r5) { block = 400; continue; }
              if (r3 === r4) { block = 388; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 388:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 400:
              handler = -1;
              throw r0;
            case 402:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38111 · ?anon_0_
  function make38111(env) {
    return H.capture(function fn38111(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 423; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = r11.p;
              r9 = globalThis;
              r8 = void 0;
              if (r13 === r7) { block = 389; continue; }
            case 55:
              handler = 354;
              r2 = r4;
              r1[6] = r4;
              r13 = r1[5];
              if (r12 === r13) { block = 207; continue; }
              if (r5 === r13) { block = 140; continue; }
              if (r3 === r5) { block = 131; continue; }
              if (r3 === r4) { block = 108; continue; }
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 108:
              handler = 354;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 131:
              handler = 354;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 140:
              handler = 354;
              r13 = r1[1];
              r14 = r1[2];
              r15 = r1[3];
              r6 = r15;
              r1[4] = r12;
              r13[0] = r15;
              r14 = r14.p.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r8, [r14]);
              r15 = r14.AsyncStorageError;
              r14 = r15.nativeError;
              r13 = r13[0];
              r13 = Reflect.apply(r14, r15, [r13]);
              throw r13;
            case 207:
              handler = 354;
              if (r3 === r5) { block = 345; continue; }
              if (r3 === r4) { block = 326; continue; }
              r1[2] = r11;
              r13 = H.scope(null);
              r1[1] = r13;
              r18 = r1[0];
              r1[4] = r5;
              r13 = r10[0];
              r16 = r13.db;
              r15 = r16.setValues;
              r14 = r13.dbName;
              r17 = H.globalValue("Object");
              r13 = r17.entries;
              r18 = Reflect.apply(r13, r17, [r18]);
              r17 = r18.map;
              r13 = make38828(r8);
              r13 = Reflect.apply(r17, r18, [r13]);
              r14 = Reflect.apply(r15, r16, [r14, r13]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 326:
              handler = 354;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 345:
              handler = 354;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 354:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[3] = r13;
              r13 = r1[4];
              if (r12 === r13) { block = 380; continue; }
              r1[5] = r5;
              block = 55; continue;
            case 380:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 389:
              handler = -1;
              if (r3 === r5) { block = 421; continue; }
              if (r3 === r4) { block = 409; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 409:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 421:
              handler = -1;
              throw r0;
            case 423:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38112 · ?anon_0_
  function make38112(env) {
    return H.capture(function fn38112(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 387; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = void 0;
              if (r12 === r7) { block = 353; continue; }
            case 53:
              handler = 318;
              r2 = r4;
              r1[6] = r4;
              r12 = r1[5];
              if (r11 === r12) { block = 205; continue; }
              if (r5 === r12) { block = 138; continue; }
              if (r3 === r5) { block = 129; continue; }
              if (r3 === r4) { block = 106; continue; }
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 106:
              handler = 318;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 129:
              handler = 318;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 138:
              handler = 318;
              r12 = r1[1];
              r13 = r1[2];
              r14 = r1[3];
              r6 = r14;
              r1[4] = r11;
              r12[0] = r14;
              r13 = r13.p.p;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[4];
              r13 = Reflect.apply(r14, r8, [r13]);
              r14 = r13.AsyncStorageError;
              r13 = r14.nativeError;
              r12 = r12[0];
              r12 = Reflect.apply(r13, r14, [r12]);
              throw r12;
            case 205:
              handler = 318;
              if (r3 === r5) { block = 309; continue; }
              if (r3 === r4) { block = 290; continue; }
              r1[2] = r10;
              r12 = H.scope(null);
              r1[1] = r12;
              r15 = r1[0];
              r1[4] = r5;
              r12 = r9[0];
              r14 = r12.db;
              r13 = r14.removeValues;
              r12 = r12.dbName;
              r13 = Reflect.apply(r13, r14, [r12, r15]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 290:
              handler = 318;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 309:
              handler = 318;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 318:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[3] = r12;
              r12 = r1[4];
              if (r11 === r12) { block = 344; continue; }
              r1[5] = r5;
              block = 53; continue;
            case 344:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 353:
              handler = -1;
              if (r3 === r5) { block = 385; continue; }
              if (r3 === r4) { block = 373; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 373:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 385:
              handler = -1;
              throw r0;
            case 387:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38113 · ?anon_0_
  function make38113(env) {
    return H.capture(function fn38113(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 486; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = r11.p;
              r8 = null;
              if (r13 === r7) { block = 452; continue; }
            case 55:
              handler = 417;
              r2 = r4;
              r1[8] = r4;
              r13 = r1[7];
              if (r12 === r13) { block = 295; continue; }
              if (r5 === r13) { block = 228; continue; }
              if (r3 === r5) { block = 219; continue; }
              if (r3 === r4) { block = 196; continue; }
              r13 = r1[3];
              r13[0] = r0;
              r14 = r13[0];
              r15 = r14 == r8;
              r13 = void 0;
              if (r15) { block = 116; continue; }
              r13 = r14[0];
            case 116:
              handler = 417;
              r1[1] = r13;
              if (!(r13 == r8)) { block = 128; continue; }
              r1[1] = r8;
            case 128:
              handler = 417;
              r13 = r1[3];
              r14 = r1[1];
              r13[1] = r14;
              r14 = r13[1];
              r15 = r14 == r8;
              r13 = void 0;
              if (r15) { block = 157; continue; }
              r13 = r14[1];
            case 157:
              handler = 417;
              r1[2] = r13;
              if (!(r13 == r8)) { block = 169; continue; }
              r1[2] = r8;
            case 169:
              handler = 417;
              r14 = r1[2];
              r1[6] = r12;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 196:
              handler = 417;
              r1[6] = r12;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 219:
              handler = 417;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 228:
              handler = 417;
              r13 = r1[3];
              r14 = r1[4];
              r15 = r1[5];
              r6 = r15;
              r1[6] = r12;
              r13[2] = r15;
              r14 = r14.p.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r10, [r14]);
              r15 = r14.AsyncStorageError;
              r14 = r15.nativeError;
              r13 = r13[2];
              r13 = Reflect.apply(r14, r15, [r13]);
              throw r13;
            case 295:
              handler = 417;
              if (r3 === r5) { block = 408; continue; }
              if (r3 === r4) { block = 389; continue; }
              r1[4] = r11;
              r13 = H.scope(null);
              r1[3] = r13;
              r16 = r1[0];
              r13[0] = r10;
              r13[1] = r10;
              r1[6] = r5;
              r13 = r9[0];
              r15 = r13.db;
              r14 = r15.legacy_multiGet;
              r13 = [];
              r13[0] = r16;
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 389:
              handler = 417;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 408:
              handler = 417;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 417:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[5] = r13;
              r13 = r1[6];
              if (r12 === r13) { block = 443; continue; }
              r1[7] = r5;
              block = 55; continue;
            case 443:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 452:
              handler = -1;
              if (r3 === r5) { block = 484; continue; }
              if (r3 === r4) { block = 472; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 472:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 484:
              handler = -1;
              throw r0;
            case 486:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38114 · ?anon_0_
  function make38114(env) {
    return H.capture(function fn38114(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 404; continue; }
              r0 = arg2;
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = void 0;
              if (r12 === r7) { block = 370; continue; }
            case 53:
              handler = 335;
              r2 = r4;
              r1[7] = r4;
              r12 = r1[6];
              if (r11 === r12) { block = 205; continue; }
              if (r5 === r12) { block = 138; continue; }
              if (r3 === r5) { block = 129; continue; }
              if (r3 === r4) { block = 106; continue; }
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 106:
              handler = 335;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 129:
              handler = 335;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 138:
              handler = 335;
              r12 = r1[2];
              r13 = r1[3];
              r14 = r1[4];
              r6 = r14;
              r1[5] = r11;
              r12[0] = r14;
              r13 = r13.p.p;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[4];
              r13 = Reflect.apply(r14, r8, [r13]);
              r14 = r13.AsyncStorageError;
              r13 = r14.nativeError;
              r12 = r12[0];
              r12 = Reflect.apply(r13, r14, [r12]);
              throw r12;
            case 205:
              handler = 335;
              if (r3 === r5) { block = 326; continue; }
              if (r3 === r4) { block = 307; continue; }
              r1[3] = r10;
              r12 = H.scope(null);
              r1[2] = r12;
              r16 = r1[0];
              r12 = r1[1];
              r1[5] = r5;
              r13 = r9[0];
              r14 = r13.db;
              r13 = r14.legacy_multiSet;
              r15 = [];
              r15[0] = r16;
              r15[1] = r12;
              r12 = [];
              r12[0] = r15;
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 307:
              handler = 335;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 326:
              handler = 335;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 335:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[4] = r12;
              r12 = r1[5];
              if (r11 === r12) { block = 361; continue; }
              r1[6] = r5;
              block = 53; continue;
            case 361:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 370:
              handler = -1;
              if (r3 === r5) { block = 402; continue; }
              if (r3 === r4) { block = 390; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 390:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 402:
              handler = -1;
              throw r0;
            case 404:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38115 · ?anon_0_
  function make38115(env) {
    return H.capture(function fn38115(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 388; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = void 0;
              if (r12 === r7) { block = 354; continue; }
            case 53:
              handler = 319;
              r2 = r4;
              r1[6] = r4;
              r12 = r1[5];
              if (r11 === r12) { block = 205; continue; }
              if (r5 === r12) { block = 138; continue; }
              if (r3 === r5) { block = 129; continue; }
              if (r3 === r4) { block = 106; continue; }
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 106:
              handler = 319;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 129:
              handler = 319;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 138:
              handler = 319;
              r12 = r1[1];
              r13 = r1[2];
              r14 = r1[3];
              r6 = r14;
              r1[4] = r11;
              r12[0] = r14;
              r13 = r13.p.p;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[4];
              r13 = Reflect.apply(r14, r8, [r13]);
              r14 = r13.AsyncStorageError;
              r13 = r14.nativeError;
              r12 = r12[0];
              r12 = Reflect.apply(r13, r14, [r12]);
              throw r12;
            case 205:
              handler = 319;
              if (r3 === r5) { block = 310; continue; }
              if (r3 === r4) { block = 291; continue; }
              r1[2] = r10;
              r12 = H.scope(null);
              r1[1] = r12;
              r15 = r1[0];
              r1[4] = r5;
              r12 = r9[0];
              r14 = r12.db;
              r13 = r14.legacy_multiRemove;
              r12 = [];
              r12[0] = r15;
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 291:
              handler = 319;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 310:
              handler = 319;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 319:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[3] = r12;
              r12 = r1[4];
              if (r11 === r12) { block = 345; continue; }
              r1[5] = r5;
              block = 53; continue;
            case 345:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 354:
              handler = -1;
              if (r3 === r5) { block = 386; continue; }
              if (r3 === r4) { block = 374; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 374:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 386:
              handler = -1;
              throw r0;
            case 388:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38116 · ?anon_0_
  function make38116(env) {
    return H.capture(function fn38116(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 395; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = void 0;
              if (r12 === r7) { block = 361; continue; }
            case 53:
              handler = 326;
              r2 = r4;
              r1[6] = r4;
              r12 = r1[5];
              if (r11 === r12) { block = 205; continue; }
              if (r5 === r12) { block = 138; continue; }
              if (r3 === r5) { block = 129; continue; }
              if (r3 === r4) { block = 106; continue; }
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 106:
              handler = 326;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 129:
              handler = 326;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 138:
              handler = 326;
              r12 = r1[1];
              r13 = r1[2];
              r14 = r1[3];
              r6 = r14;
              r1[4] = r11;
              r12[0] = r14;
              r13 = r13.p.p;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[4];
              r13 = Reflect.apply(r14, r8, [r13]);
              r14 = r13.AsyncStorageError;
              r13 = r14.nativeError;
              r12 = r12[0];
              r12 = Reflect.apply(r13, r14, [r12]);
              throw r12;
            case 205:
              handler = 326;
              if (r3 === r5) { block = 317; continue; }
              if (r3 === r4) { block = 298; continue; }
              r1[2] = r10;
              r12 = H.scope(null);
              r1[1] = r12;
              r14 = r1[0];
              r1[4] = r5;
              r12 = r9[0];
              r13 = r12.db;
              r12 = r13.legacy_multiGet;
              r14 = Reflect.apply(r12, r13, [r14]);
              r13 = r14.then;
              r12 = make38829(r8);
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 298:
              handler = 326;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 317:
              handler = 326;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 326:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[3] = r12;
              r12 = r1[4];
              if (r11 === r12) { block = 352; continue; }
              r1[5] = r5;
              block = 53; continue;
            case 352:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 361:
              handler = -1;
              if (r3 === r5) { block = 393; continue; }
              if (r3 === r4) { block = 381; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 381:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 393:
              handler = -1;
              throw r0;
            case 395:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38117 · ?anon_0_
  function make38117(env) {
    return H.capture(function fn38117(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 398; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = r11.p;
              r9 = globalThis;
              r8 = void 0;
              if (r13 === r7) { block = 364; continue; }
            case 55:
              handler = 329;
              r2 = r4;
              r1[6] = r4;
              r13 = r1[5];
              if (r12 === r13) { block = 207; continue; }
              if (r5 === r13) { block = 140; continue; }
              if (r3 === r5) { block = 131; continue; }
              if (r3 === r4) { block = 108; continue; }
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 108:
              handler = 329;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 131:
              handler = 329;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 140:
              handler = 329;
              r13 = r1[1];
              r14 = r1[2];
              r15 = r1[3];
              r6 = r15;
              r1[4] = r12;
              r13[0] = r15;
              r14 = r14.p.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r8, [r14]);
              r15 = r14.AsyncStorageError;
              r14 = r15.nativeError;
              r13 = r13[0];
              r13 = Reflect.apply(r14, r15, [r13]);
              throw r13;
            case 207:
              handler = 329;
              if (r3 === r5) { block = 320; continue; }
              if (r3 === r4) { block = 301; continue; }
              r1[2] = r11;
              r13 = H.scope(null);
              r1[1] = r13;
              r17 = r1[0];
              r1[4] = r5;
              r13 = r10[0];
              r15 = r13.db;
              r14 = r15.legacy_multiSet;
              r16 = H.globalValue("Object");
              r13 = r16.entries;
              r13 = Reflect.apply(r13, r16, [r17]);
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 301:
              handler = 329;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 320:
              handler = 329;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 329:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[3] = r13;
              r13 = r1[4];
              if (r12 === r13) { block = 355; continue; }
              r1[5] = r5;
              block = 55; continue;
            case 355:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 364:
              handler = -1;
              if (r3 === r5) { block = 396; continue; }
              if (r3 === r4) { block = 384; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 384:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 396:
              handler = -1;
              throw r0;
            case 398:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38118 · ?anon_0_
  function make38118(env) {
    return H.capture(function fn38118(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 380; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = void 0;
              if (r12 === r7) { block = 346; continue; }
            case 53:
              handler = 311;
              r2 = r4;
              r1[6] = r4;
              r12 = r1[5];
              if (r11 === r12) { block = 205; continue; }
              if (r5 === r12) { block = 138; continue; }
              if (r3 === r5) { block = 129; continue; }
              if (r3 === r4) { block = 106; continue; }
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 106:
              handler = 311;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 129:
              handler = 311;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 138:
              handler = 311;
              r12 = r1[1];
              r13 = r1[2];
              r14 = r1[3];
              r6 = r14;
              r1[4] = r11;
              r12[0] = r14;
              r13 = r13.p.p;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[4];
              r13 = Reflect.apply(r14, r8, [r13]);
              r14 = r13.AsyncStorageError;
              r13 = r14.nativeError;
              r12 = r12[0];
              r12 = Reflect.apply(r13, r14, [r12]);
              throw r12;
            case 205:
              handler = 311;
              if (r3 === r5) { block = 302; continue; }
              if (r3 === r4) { block = 283; continue; }
              r1[2] = r10;
              r12 = H.scope(null);
              r1[1] = r12;
              r14 = r1[0];
              r1[4] = r5;
              r12 = r9[0];
              r13 = r12.db;
              r12 = r13.legacy_multiRemove;
              r13 = Reflect.apply(r12, r13, [r14]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 283:
              handler = 311;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 302:
              handler = 311;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 311:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[3] = r12;
              r12 = r1[4];
              if (r11 === r12) { block = 337; continue; }
              r1[5] = r5;
              block = 53; continue;
            case 337:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 346:
              handler = -1;
              if (r3 === r5) { block = 378; continue; }
              if (r3 === r4) { block = 366; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 366:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 378:
              handler = -1;
              throw r0;
            case 380:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38827
  function make38827(env) {
    return H.capture(function fn38827(arg1) {
      "use strict";
      const get_reduce = arg1.reduce;
      const value = {};
      const value2 = make39174(void 0);
      return Reflect.apply(get_reduce, arg1, [value2, value]);
    }, env);
  }

  // F38828
  function make38828(env) {
    return H.capture(function fn38828(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, step;
      r6 = arg1;
      r3 = H.begin(r6);
      r4 = r6;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r5 = r3;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = {key: null, value: null};
      r3.key = r5;
      r3.value = r4;
      return r3;
    }, env);
  }

  // F38829
  function make38829(env) {
    return H.capture(function fn38829(arg1) {
      "use strict";
      const get_reduce = arg1.reduce;
      const value = {};
      const value2 = make39175(void 0);
      return Reflect.apply(get_reduce, arg1, [value2, value]);
    }, env);
  }

  // F39174
  function make39174(env) {
    return H.capture(function fn39174(arg1, arg2) {
      "use strict";
      const get_key = arg2.key;
      const get_value = arg2.value;
      arg1[get_key] = get_value;
      return arg1;
    }, env);
  }

  // F39175
  function make39175(env) {
    return H.capture(function fn39175(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3;
      r1 = arg2;
      r3 = r1[0];
      r2 = r1[1];
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = null;
      }
      r1 = arg1;
      r1[r3] = r2;
      return r1;
    }, env);
  }

  return make503(void 0);
};
