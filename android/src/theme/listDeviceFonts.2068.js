// Metro 2068 · listDeviceFonts
module.exports = function(H) {
  // F2069
  function make2069(env) {
    return H.capture(function module2068(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make14492(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.listDeviceFonts = make14491(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      scope[2] = null;
      return void 0;
    }, env);
  }

  // F14491 · listDeviceFonts
  function make14491(env) {
    return H.capture(function listDeviceFonts() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[3];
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

  // F14492 · _listDeviceFonts
  function make14492(env) {
    return H.capture(function _listDeviceFonts() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make25242(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[3] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F25242
  function make25242(env) {
    return H.capture(function fn25242() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make33069(scope));
    }, env);
  }

  // F33069 · ?anon_0_
  function make33069(env) {
    return H.capture(function fn33069() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 640; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r6 === r7) { block = 606; continue; }
            case 51:
              handler = 578;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r11 === r6) { block = 366; continue; }
              if (r5 === r6) { block = 333; continue; }
              if (r3 === r5) { block = 324; continue; }
              if (r3 === r4) { block = 301; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r13 = H.globalValue("Array");
              r12 = r13.isArray;
              r6 = r6[0];
              r6 = Reflect.apply(r12, r13, [r6]);
              if (r6) { block = 154; continue; }
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {status: "unavailable"};
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 154:
              handler = 578;
              r12 = r1[0];
              r6 = r1[1];
              r15 = H.globalValue("Array");
              r14 = r15.from;
              r17 = H.globalValue("Set");
              r18 = r12[0];
              r16 = r18.filter;
              r13 = make37068(r9);
              r19 = Reflect.apply(r16, r18, [r13]);
              r16 = void 0;
              r20 = r16;
              r13 = Reflect.construct(r17, [r19]);
              r13 = H.isObject(r13) ? r13 : r16;
              r15 = Reflect.apply(r14, r15, [r13]);
              r14 = r15.sort;
              r13 = make37069(r9);
              r13 = Reflect.apply(r14, r15, [r13]);
              r12[1] = r13;
              r14 = r12[1];
              r13 = r14.map;
              r12 = make37070(r9);
              r12 = Reflect.apply(r13, r14, [r12]);
              r6[2] = r12;
              r12 = {status: "ok", fonts: null};
              r6 = r6[2];
              r12.fonts = r6;
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 301:
              handler = 578;
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 324:
              handler = 578;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 333:
              handler = 578;
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {status: "unavailable"};
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 366:
              handler = 578;
              if (r3 === r5) { block = 569; continue; }
              if (r3 === r4) { block = 550; continue; }
              r1[1] = r10;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r9;
              r6[1] = r9;
              r6 = r10[1];
              r6 = r6.NativeModules;
              r12 = r6.DSHFonts;
              if (!r12) { block = 521; continue; }
              r6 = r12.list;
              if (!(typeof r6 === "function")) { block = 521; continue; }
              r6 = r10[2];
              if (r6) { block = 484; continue; }
              r1[2] = r5;
              r6 = r12.list;
              r12 = Reflect.apply(r6, r12, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 484:
              handler = 578;
              r12 = {status: "ok", fonts: null};
              r6 = r10[2];
              r12.fonts = r6;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 521:
              handler = 578;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {status: "unavailable"};
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 550:
              handler = 578;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 569:
              handler = 578;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 578:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 597; continue; }
              r1[3] = r5;
              block = 51; continue;
            case 597:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 606:
              handler = -1;
              if (r3 === r5) { block = 638; continue; }
              if (r3 === r4) { block = 626; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 626:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 638:
              handler = -1;
              throw r0;
            case 640:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F37068
  function make37068(env) {
    return H.capture(function fn37068(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r4 = arg1;
      r1 = typeof r4 === "string";
      if (!(!(typeof r4 === "string"))) {
        r3 = r4.trim;
        r3 = Reflect.apply(r3, r4, []);
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F37069
  function make37069(env) {
    return H.capture(function fn37069(arg1, arg2) {
      const get_localeCompare = arg1.localeCompare;
      return Reflect.apply(get_localeCompare, arg1, [arg2, "zh-Hans"]);
    }, env);
  }

  // F37070
  function make37070(env) {
    return H.capture(function fn37070(arg1) {
      const value = {name: null};
      value.name = arg1;
      return value;
    }, env);
  }

  return make2069(void 0);
};
