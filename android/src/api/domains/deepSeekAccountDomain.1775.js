// Metro 1775 · deepSeekAccountDomain
module.exports = function(H) {
  // F1776
  function make1776(env) {
    return H.capture(function module1775(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make12229(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.deepSeekAccountDomain = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {deepSeekAccount: null};
      value5.deepSeekAccount = make12230(scope);
      exports.deepSeekAccountDomain = value5;
      return void 0;
    }, env);
  }

  // F12229 · ianaTimeZone
  function make12229(env) {
    return H.capture(function ianaTimeZone() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 41;
              r0 = globalThis;
              r1 = H.globalValue("Intl");
              r0 = r1.DateTimeFormat;
              r1 = Reflect.apply(r0, r1, []);
              r0 = r1.resolvedOptions;
              r0 = Reflect.apply(r0, r1, []);
              r0 = r0.timeZone;
              if (r0) { block = 39; continue; }
              r0 = void 0;
            case 39:
              handler = -1;
              return r0;
            case 41:
              handler = -1;
              r0 = caught;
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

  // F12230 · deepSeekAccount
  function make12230(env) {
    return H.capture(function deepSeekAccount() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make23631(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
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

  // F23631
  function make23631(env) {
    return H.capture(function fn23631() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make32235(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F32235 · ?anon_0_
  function make32235(env) {
    return H.capture(function fn32235() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 911; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 874; continue; }
              handler = 863;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r11 = 0;
              if (r11 === r7) { block = 744; continue; }
              r5 = 1;
              if (r5 === r7) { block = 151; continue; }
              if (r3 === r5) { block = 142; continue; }
              if (r3 === r4) { block = 123; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[5] = r0;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[5];
              r8 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 123:
              handler = 863;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 142:
              handler = 863;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 151:
              handler = 863;
              if (r3 === r5) { block = 735; continue; }
              if (r3 === r4) { block = 716; continue; }
              r7 = r1[1];
              r7 = r7[0];
              r8 = r7.locale;
              r9 = "zh-CN";
              r7 = r9;
              if (!(typeof r8 === "string")) { block = 262; continue; }
              r8 = r1[1];
              r8 = r8[0];
              r10 = r8.locale;
              r8 = r10.trim;
              r8 = Reflect.apply(r8, r10, []);
              r7 = r9;
              if (!r8) { block = 262; continue; }
              r8 = r1[1];
              r8 = r8[0];
              r9 = r8.locale;
              r8 = r9.trim;
              r10 = Reflect.apply(r8, r9, []);
              r9 = r10.slice;
              r8 = 64;
              r7 = Reflect.apply(r9, r10, [r11, r8]);
            case 262:
              handler = 863;
              r8 = r1[1];
              r8[1] = r7;
              r7 = globalThis;
              r10 = H.globalValue("Number");
              r9 = r10.isInteger;
              r8 = r8[0];
              r8 = r8.timezoneOffsetSeconds;
              r8 = Reflect.apply(r9, r10, [r8]);
              if (r8) { block = 360; continue; }
              r10 = H.globalValue("String");
              r8 = H.globalValue("Date");
              r9 = void 0;
              r22 = r9;
              r8 = Reflect.construct(r8, []);
              r9 = H.isObject(r8) ? r8 : r9;
              r8 = r9.getTimezoneOffset;
              r8 = Reflect.apply(r8, r9, []);
              r9 = -r8;
              r8 = 60;
              r9 = r9 * r8;
              r8 = void 0;
              r10 = Reflect.apply(r10, r8, [r9]);
              block = 387; continue;
            case 360:
              handler = 863;
              r8 = r1[1];
              r11 = H.globalValue("String");
              r8 = r8[0];
              r9 = r8.timezoneOffsetSeconds;
              r8 = void 0;
              r10 = Reflect.apply(r11, r8, [r9]);
            case 387:
              handler = 863;
              r8 = r1[1];
              r9 = r1[2];
              r8[2] = r10;
              r12 = H.globalValue("URLSearchParams");
              r10 = {version: null, locale: null, timezoneOffsetSeconds: null};
              r9 = r9.p;
              r13 = r9[0];
              r11 = r9[1];
              r11 = r11[2];
              r16 = void 0;
              r11 = Reflect.apply(r13, r16, [r11]);
              r11 = r11.APP_VERSION;
              r10.version = r11;
              r11 = r8[1];
              r10.locale = r11;
              r11 = r8[2];
              r10.timezoneOffsetSeconds = r11;
              r11 = void 0;
              r22 = r11;
              r21 = r10;
              r10 = Reflect.construct(r12, [r21]);
              r10 = H.isObject(r10) ? r10 : r11;
              r8[3] = r10;
              r9 = r9[3];
              r9 = Reflect.apply(r9, r16, []);
              r8[4] = r9;
              r8 = r8[4];
              if (!r8) { block = 534; continue; }
              r8 = r1[1];
              r11 = r8[3];
              r10 = r11.set;
              r9 = r8[4];
              r8 = "timezone";
              r8 = Reflect.apply(r10, r11, [r8, r9]);
            case 534:
              handler = 863;
              r13 = r1[1];
              r11 = r1[2];
              r10 = r11[0];
              r9 = r10.request;
              r12 = r11[0];
              r8 = r12.base;
              r14 = r11.p;
              r17 = r14[0];
              r15 = r14[1];
              r15 = r15[3];
              r15 = Reflect.apply(r17, r16, [r15]);
              r17 = r15.API_BASE;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r16, [r14]);
              r14 = r14.PATH;
              r20 = r14.deepSeekAccount;
              r14 = r13[3];
              r13 = r14.toString;
              r18 = Reflect.apply(r13, r14, []);
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r19 = "?";
              r22 = "";
              r21 = r17;
              r7 = Reflect.apply(r14, r22, [r21, r20, r19, r18]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[0];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 716:
              handler = 863;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 735:
              handler = 863;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 744:
              handler = 863;
              r5 = 1;
              if (r3 === r5) { block = 854; continue; }
              if (r3 === r4) { block = 835; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = void 0;
              r8[0] = r7;
              r9 = r1[0];
              if (!(r9 === r7)) { block = 788; continue; }
              r9 = {};
            case 788:
              handler = 863;
              r8[0] = r9;
              r8[1] = r7;
              r8[2] = r7;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 835:
              handler = 863;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 854:
              handler = 863;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 863:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 874:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 909; continue; }
              if (r3 === r4) { block = 897; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 897:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 909:
              handler = -1;
              throw r0;
            case 911:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1776(void 0);
};
