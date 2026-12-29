// Metro 1543 · cleanStaleNotificationChannels
module.exports = function(H) {
  // F1544
  function make1544(env) {
    return H.capture(function module1543(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make11197(void 0);
      scope[6] = make11198(scope);
      scope[7] = make11200(scope);
      scope[8] = make11202(scope);
      scope[9] = make11204(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.cleanStaleNotificationChannels = make11203(scope);
      exports.getPermissionSnapshot = make11199(scope);
      exports.openPermissionSettings = make11201(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      scope[4] = make11205(scope);
      return void 0;
    }, env);
  }

  // F11197 · asBoolean
  function make11197(env) {
    return H.capture(function asBoolean(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = void 0;
      if (!(!(typeof r1 === "boolean"))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F11198 · parseChannels
  function make11198(env) {
    return H.capture(function parseChannels(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r1 = arg1;
              r7 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r1]);
              r0 = [];
              if (r2) { block = 43; continue; }
              return r0;
            case 43:
              handler = -1;
              r6 = r1;
              r2 = H.begin(r6);
              r5 = true;
              r4 = -1000;
              r3 = -1;
              r1 = "";
            case 67:
              handler = -1;
              r13 = r6;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r7) { block = 398; continue; }
              handler = 391;
              r11 = r13;
              if (!r13) { block = 386; continue; }
              r13 = r11;
              if (!(typeof r13 === "object")) { block = 386; continue; }
              r13 = r11;
              r10 = r13;
              r13 = r13.id;
              if (!(typeof r13 === "string")) { block = 381; continue; }
              r13 = r10;
              r13 = r13.id;
              if (!r13) { block = 381; continue; }
              r14 = r12[5];
              r15 = r10;
              r13 = r15.hasSound;
              r9 = Reflect.apply(r14, r7, [r13]);
              r13 = r15.vibrates;
              r8 = Reflect.apply(r14, r7, [r13]);
              r14 = r0.push;
              r13 = {id: null, name: null, importance: null, lockscreenVisibility: null};
              r16 = r15.id;
              r13.id = r16;
              r16 = r15.name;
              r15 = r1;
              if (!(typeof r16 === "string")) { block = 214; continue; }
              r16 = r10;
              r15 = r16.name;
            case 214:
              handler = 391;
              r13.name = r15;
              r15 = r10;
              r16 = r15.importance;
              r15 = r3;
              if (!(typeof r16 === "number")) { block = 247; continue; }
              r16 = r10;
              r15 = r16.importance;
            case 247:
              handler = 391;
              r13.importance = r15;
              r15 = r10;
              r16 = r15.lockscreenVisibility;
              r15 = r4;
              if (!(typeof r16 === "number")) { block = 280; continue; }
              r16 = r10;
              r15 = r16.lockscreenVisibility;
            case 280:
              handler = 391;
              r13.lockscreenVisibility = r15;
              r15 = r9;
              if (r15 === r7) { block = 306; continue; }
              r15 = {hasSound: null};
              r16 = r9;
              r15.hasSound = r16;
              block = 308; continue;
            case 306:
              handler = 391;
              r15 = {};
            case 308:
              handler = 391;
              r18 = r13;
              r17 = r15;
              r15 = H.spread(r18, r17);
              r15 = r8;
              if (r15 === r7) { block = 340; continue; }
              r15 = {vibrates: null};
              r16 = r8;
              r15.vibrates = r16;
              block = 342; continue;
            case 340:
              handler = 391;
              r15 = {};
            case 342:
              handler = 391;
              r18 = r13;
              r17 = r15;
              r15 = H.spread(r18, r17);
              r15 = r10;
              r15 = r15.stale;
              r15 = r15 === r5;
              H.own(r13, "stale", r15);
              r13 = Reflect.apply(r14, r0, [r13]);
              block = 67; continue;
            case 381:
              handler = 391;
              block = 67; continue;
            case 386:
              handler = 391;
              block = 67; continue;
            case 391:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 398:
              handler = -1;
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

  // F11199 · getPermissionSnapshot
  function make11199(env) {
    return H.capture(function getPermissionSnapshot() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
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

  // F11200 · _getPermissionSnapshot
  function make11200(env) {
    return H.capture(function _getPermissionSnapshot() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23001(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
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

  // F11201 · openPermissionSettings
  function make11201(env) {
    return H.capture(function openPermissionSettings(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F11202 · _openPermissionSettings
  function make11202(env) {
    return H.capture(function _openPermissionSettings() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23002(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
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

  // F11203 · cleanStaleNotificationChannels
  function make11203(env) {
    return H.capture(function cleanStaleNotificationChannels() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F11204 · _cleanStaleNotificationChannels
  function make11204(env) {
    return H.capture(function _cleanStaleNotificationChannels() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23003(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F11205 · native
  function make11205(env) {
    return H.capture(function native() {
      var r0, r1;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r1 = r1.DSHKeepAlive;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = void 0;
      }
      return r1;
    }, env);
  }

  // F23001
  function make23001(env) {
    return H.capture(function fn23001() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make31912(scope));
    }, env);
  }

  // F23002
  function make23002(env) {
    return H.capture(function fn23002(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      const value2 = H.generator(make31913(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23003
  function make23003(env) {
    return H.capture(function fn23003() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make31914(scope));
    }, env);
  }

  // F31912 · ?anon_0_
  function make31912(env) {
    return H.capture(function fn31912() {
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
              if (r0 === r4) { block = 761; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = void 0;
              r12 = env.p;
              r11 = null;
              r10 = "granted";
              r9 = globalThis;
              r8 = false;
              if (r6 === r7) { block = 727; continue; }
            case 59:
              handler = 699;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r14 === r6) { block = 506; continue; }
              if (r5 === r6) { block = 500; continue; }
              if (r4 === r6) { block = 407; continue; }
              if (r3 === r5) { block = 398; continue; }
              if (r3 === r4) { block = 375; continue; }
              r6 = r1[0];
              r16 = r1[1];
              r6[0] = r0;
              r18 = H.globalValue("JSON");
              r17 = r18.parse;
              r15 = r6[0];
              r15 = Reflect.apply(r17, r18, [r15]);
              r6[1] = r15;
              r15 = {platform: "android", native: true, notificationsEnabled: null, channels: null, ignoringBatteryOptimizations: null, backgroundRestricted: null, promotedSupported: null, promotedAllowed: null, sdkInt: null, manufacturer: null};
              r17 = r6[1];
              r17 = r17.notificationsEnabled;
              r17 = r17 !== r8;
              r15.notificationsEnabled = r17;
              r18 = r16[6];
              r17 = r6[1];
              r17 = r17.channels;
              r17 = Reflect.apply(r18, r13, [r17]);
              r15.channels = r17;
              r17 = r16[5];
              r16 = r6[1];
              r16 = r16.ignoringBatteryOptimizations;
              r16 = Reflect.apply(r17, r13, [r16]);
              r15.ignoringBatteryOptimizations = r16;
              r16 = r6[1];
              r16 = r16.backgroundRestricted;
              r16 = Reflect.apply(r17, r13, [r16]);
              r15.backgroundRestricted = r16;
              r16 = r6[1];
              r16 = r16.promotedSupported;
              r16 = Reflect.apply(r17, r13, [r16]);
              r15.promotedSupported = r16;
              r16 = r6[1];
              r16 = r16.promotedAllowed;
              r16 = Reflect.apply(r17, r13, [r16]);
              r15.promotedAllowed = r16;
              r6 = r6[1];
              r6 = r6.sdkInt;
              r16 = void 0;
              if (!(typeof r6 === "number")) { block = 306; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r16 = r6.sdkInt;
            case 306:
              handler = 699;
              r6 = r1[0];
              r15.sdkInt = r16;
              r6 = r6[1];
              r16 = r6.manufacturer;
              r6 = void 0;
              if (!(typeof r16 === "string")) { block = 348; continue; }
              r16 = r1[0];
              r16 = r16[1];
              r6 = r16.manufacturer;
            case 348:
              handler = 699;
              r15.manufacturer = r6;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r15;
              return r6;
            case 375:
              handler = 699;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 398:
              handler = 699;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 407:
              handler = 699;
              if (r3 === r5) { block = 491; continue; }
              if (r3 === r4) { block = 472; continue; }
              r6 = r1[0];
              r6[2] = r0;
              r15 = {platform: "android", native: false, notificationsEnabled: null, channels: null};
              r6 = r6[2];
              r6 = r6 === r10;
              r15.notificationsEnabled = r6;
              r6 = [];
              r15.channels = r6;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r15;
              return r6;
            case 472:
              handler = 699;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 491:
              handler = 699;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 500:
              handler = 699;
              r1[2] = r14;
              block = 572; continue;
            case 506:
              handler = 699;
              if (r3 === r5) { block = 690; continue; }
              if (r3 === r4) { block = 671; continue; }
              r1[1] = r12;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r13;
              r6[1] = r13;
              r6[2] = r13;
              r6 = r12[4];
              r15 = Reflect.apply(r6, r13, []);
              r16 = r15 == r11;
              r6 = void 0;
              if (r16) { block = 569; continue; }
              r6 = r15.getPermissionSnapshot;
            case 569:
              handler = 699;
              if (r6) { block = 630; continue; }
            case 572:
              handler = 699;
              r6 = r1[1];
              r16 = r6[0];
              r6 = r6[1];
              r6 = r6[3];
              r6 = Reflect.apply(r16, r13, [r6]);
              r6 = r6.getNotificationPermissionState;
              r16 = Reflect.apply(r6, r13, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 630:
              handler = 699;
              r1[2] = r5;
              r6 = r15.getPermissionSnapshot;
              r15 = Reflect.apply(r6, r15, []);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 671:
              handler = 699;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 690:
              handler = 699;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 699:
              handler = -1;
              r6 = caught;
              r15 = r1[2];
              if (r14 === r15) { block = 718; continue; }
              r1[3] = r5;
              block = 59; continue;
            case 718:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 727:
              handler = -1;
              if (r3 === r5) { block = 759; continue; }
              if (r3 === r4) { block = 747; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 747:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 759:
              handler = -1;
              throw r0;
            case 761:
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

  // F31913 · ?anon_0_
  function make31913(env) {
    return H.capture(function fn31913(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 627; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = void 0;
              r12 = "";
              r11 = env.p;
              r10 = 4;
              r9 = 5;
              r8 = null;
              if (r6 === r7) { block = 593; continue; }
            case 61:
              handler = 552;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r14 === r6) { block = 448; continue; }
              if (r5 === r6) { block = 250; continue; }
              if (r4 === r6) { block = 244; continue; }
              if (r7 === r6) { block = 221; continue; }
              if (r10 === r6) { block = 150; continue; }
              if (r3 === r5) { block = 141; continue; }
              if (r3 === r4) { block = 118; continue; }
              r1[4] = r14;
              block = 225; continue;
            case 118:
              handler = 552;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 141:
              handler = 552;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 150:
              handler = 552;
              if (r3 === r5) { block = 212; continue; }
              if (r3 === r4) { block = 189; continue; }
              r1[4] = r14;
              if (r0) { block = 170; continue; }
              block = 306; continue;
            case 170:
              handler = 552;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 189:
              handler = 552;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 212:
              handler = 552;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 221:
              handler = 552;
              r1[4] = r14;
            case 225:
              handler = 552;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 244:
              handler = 552;
              r1[4] = r14;
              block = 306; continue;
            case 250:
              handler = 552;
              if (r3 === r5) { block = 439; continue; }
              if (r3 === r4) { block = 420; continue; }
              r6 = r1[2];
              r15 = r1[3];
              r15 = r15[4];
              r15 = Reflect.apply(r15, r13, []);
              r6[2] = r15;
              r15 = r6[2];
              r16 = r15 == r8;
              r6 = void 0;
              if (r16) { block = 303; continue; }
              r6 = r15.openPermissionSettings;
            case 303:
              handler = 552;
              if (r6) { block = 361; continue; }
            case 306:
              handler = 552;
              r6 = r1[3];
              r1[4] = r4;
              r6 = r6[3];
              r15 = r6.Linking;
              r6 = r15.openSettings;
              r15 = Reflect.apply(r6, r15, []);
              r1[5] = r9;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 361:
              handler = 552;
              r6 = r1[2];
              r1[4] = r5;
              r17 = r6[2];
              r16 = r17.openPermissionSettings;
              r15 = r6[0];
              r6 = r6[1];
              r15 = Reflect.apply(r16, r17, [r15, r6]);
              r1[5] = r10;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 420:
              handler = 552;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 439:
              handler = 552;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 448:
              handler = 552;
              if (r3 === r5) { block = 543; continue; }
              if (r3 === r4) { block = 524; continue; }
              r1[3] = r11;
              r6 = H.scope(null);
              r1[2] = r6;
              r6[1] = r13;
              r15 = r1[0];
              r6[0] = r15;
              r15 = r1[1];
              if (!(r15 === r13)) { block = 493; continue; }
              r15 = r12;
            case 493:
              handler = 552;
              r6[1] = r15;
              r6[2] = r13;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 524:
              handler = 552;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 543:
              handler = 552;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 552:
              handler = -1;
              r6 = caught;
              r15 = r1[4];
              if (r14 === r15) { block = 584; continue; }
              if (r5 === r15) { block = 575; continue; }
              r1[5] = r7;
              block = 61; continue;
            case 575:
              handler = -1;
              r1[5] = r4;
              block = 61; continue;
            case 584:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 593:
              handler = -1;
              if (r3 === r5) { block = 625; continue; }
              if (r3 === r4) { block = 613; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 613:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 625:
              handler = -1;
              throw r0;
            case 627:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F31914 · ?anon_0_
  function make31914(env) {
    return H.capture(function fn31914() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 403; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = null;
              if (r6 === r7) { block = 369; continue; }
            case 51:
              handler = 341;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r11 === r6) { block = 202; continue; }
              if (r5 === r6) { block = 179; continue; }
              if (r3 === r5) { block = 170; continue; }
              if (r3 === r4) { block = 147; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r13 = r6[0];
              r12 = 0;
              if (!(typeof r13 === "number")) { block = 124; continue; }
              r6 = r6[0];
              r6 = r6 > r11;
              r12 = 0;
              if (!r6) { block = 124; continue; }
              r6 = r1[0];
              r12 = r6[0];
            case 124:
              handler = 341;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 147:
              handler = 341;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 170:
              handler = 341;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 179:
              handler = 341;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: 0, done: true};
              return r6;
            case 202:
              handler = 341;
              if (r3 === r5) { block = 332; continue; }
              if (r3 === r4) { block = 313; continue; }
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r10;
              r6 = r9[4];
              r12 = Reflect.apply(r6, r10, []);
              r13 = r12 == r8;
              r6 = void 0;
              if (r13) { block = 250; continue; }
              r6 = r12.cleanStaleNotificationChannels;
            case 250:
              handler = 341;
              if (r6) { block = 272; continue; }
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: 0, done: true};
              return r6;
            case 272:
              handler = 341;
              r1[2] = r5;
              r6 = r12.cleanStaleNotificationChannels;
              r12 = Reflect.apply(r6, r12, []);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 313:
              handler = 341;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 332:
              handler = 341;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 341:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 360; continue; }
              r1[1] = r5;
              block = 51; continue;
            case 360:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 369:
              handler = -1;
              if (r3 === r5) { block = 401; continue; }
              if (r3 === r4) { block = 389; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 389:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 401:
              handler = -1;
              throw r0;
            case 403:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  return make1544(void 0);
};
