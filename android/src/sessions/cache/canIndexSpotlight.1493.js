// Metro 1493 · canIndexSpotlight
module.exports = function(H) {
  // F1494
  function make1494(env) {
    return H.capture(function module1493(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make10757(scope);
      scope[3] = make10760(scope);
      scope[4] = make10762(scope);
      scope[5] = make10764(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canIndexSpotlight = make10758(scope);
      exports.indexSessions = make10759(scope);
      exports.removeDeviceIndex = make10763(scope);
      exports.removeSessionIds = make10761(scope);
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
      return void 0;
    }, env);
  }

  // F10757 · nativeModule
  function make10757(env) {
    return H.capture(function nativeModule() {
      var r0, r1, r2, r3;
      r1 = env;
      r1 = r1[1];
      r1 = r1.NativeModules;
      r2 = r1.DSHSpotlight;
      r3 = r2;
      if (r2) {
        r1 = r2.index;
        r3 = typeof r1 === "function";
      }
      if (r3) {
        r1 = r2.removeIds;
        r3 = typeof r1 === "function";
      }
      if (r3) {
        r1 = r2.removeDevices;
        r3 = typeof r1 === "function";
      }
      r1 = null;
      if (r3) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F10758 · canIndexSpotlight
  function make10758(env) {
    return H.capture(function canIndexSpotlight() {
      var r0, r1, r2, r3;
      r1 = env;
      r1 = r1[1];
      r1 = r1.NativeModules;
      r2 = r1.DSHSpotlight;
      r3 = r2;
      if (r2) {
        r1 = r2.index;
        r3 = typeof r1 === "function";
      }
      if (r3) {
        r1 = r2.removeIds;
        r3 = typeof r1 === "function";
      }
      if (r3) {
        r1 = r2.removeDevices;
        r3 = typeof r1 === "function";
      }
      r0 = null;
      r1 = null;
      if (r3) {
        r1 = r2;
      }
      r0 = r1 !== r0;
      return r0;
    }, env);
  }

  // F10759 · indexSessions
  function make10759(env) {
    return H.capture(function indexSessions(arg1) {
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

  // F10760 · _indexSessions
  function make10760(env) {
    return H.capture(function _indexSessions() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22774(r4);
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

  // F10761 · removeSessionIds
  function make10761(env) {
    return H.capture(function removeSessionIds(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[4];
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

  // F10762 · _removeSessionIds
  function make10762(env) {
    return H.capture(function _removeSessionIds() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22775(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[4] = r2;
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

  // F10763 · removeDeviceIndex
  function make10763(env) {
    return H.capture(function removeDeviceIndex(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F10764 · _removeDeviceIndex
  function make10764(env) {
    return H.capture(function _removeDeviceIndex() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22776(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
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

  // F22774
  function make22774(env) {
    return H.capture(function fn22774(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make31782(scope));
    }, env);
  }

  // F22775
  function make22775(env) {
    return H.capture(function fn22775(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make31783(scope));
    }, env);
  }

  // F22776
  function make22776(env) {
    return H.capture(function fn22776(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make31784(scope));
    }, env);
  }

  // F31782 · ?anon_0_
  function make31782(env) {
    return H.capture(function fn31782(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 343; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = globalThis;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 309; continue; }
            case 51:
              handler = 281;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 139; continue; }
              if (r5 === r6) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (r3 === r4) { block = 84; continue; }
              r1[3] = r11;
              block = 120; continue;
            case 84:
              handler = 281;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 107:
              handler = 281;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 116:
              handler = 281;
              r1[3] = r11;
            case 120:
              handler = 281;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 139:
              handler = 281;
              if (r3 === r5) { block = 272; continue; }
              if (r3 === r4) { block = 253; continue; }
              r13 = r1[0];
              r6 = r9[2];
              r12 = Reflect.apply(r6, r8, []);
              if (!r12) { block = 234; continue; }
              r14 = H.globalValue("Array");
              r6 = r14.isArray;
              r6 = Reflect.apply(r6, r14, [r13]);
              if (!r6) { block = 234; continue; }
              r6 = r13.length;
              if (r6 === r11) { block = 234; continue; }
              r1[3] = r5;
              r6 = r12.index;
              r12 = Reflect.apply(r6, r12, [r13]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 234:
              handler = 281;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 253:
              handler = 281;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 272:
              handler = 281;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 281:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 300; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 300:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 309:
              handler = -1;
              if (r3 === r5) { block = 341; continue; }
              if (r3 === r4) { block = 329; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 329:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 341:
              handler = -1;
              throw r0;
            case 343:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F31783 · ?anon_0_
  function make31783(env) {
    return H.capture(function fn31783(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 344; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = globalThis;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 310; continue; }
            case 51:
              handler = 282;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 139; continue; }
              if (r5 === r6) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (r3 === r4) { block = 84; continue; }
              r1[3] = r11;
              block = 120; continue;
            case 84:
              handler = 282;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 107:
              handler = 282;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 116:
              handler = 282;
              r1[3] = r11;
            case 120:
              handler = 282;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 139:
              handler = 282;
              if (r3 === r5) { block = 273; continue; }
              if (r3 === r4) { block = 254; continue; }
              r13 = r1[0];
              r6 = r9[2];
              r12 = Reflect.apply(r6, r8, []);
              if (!r12) { block = 235; continue; }
              r14 = H.globalValue("Array");
              r6 = r14.isArray;
              r6 = Reflect.apply(r6, r14, [r13]);
              if (!r6) { block = 235; continue; }
              r6 = r13.length;
              if (r6 === r11) { block = 235; continue; }
              r1[3] = r5;
              r6 = r12.removeIds;
              r12 = Reflect.apply(r6, r12, [r13]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 235:
              handler = 282;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 254:
              handler = 282;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 273:
              handler = 282;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 282:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 301; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 301:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 310:
              handler = -1;
              if (r3 === r5) { block = 342; continue; }
              if (r3 === r4) { block = 330; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 330:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 342:
              handler = -1;
              throw r0;
            case 344:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F31784 · ?anon_0_
  function make31784(env) {
    return H.capture(function fn31784(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 344; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = globalThis;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 310; continue; }
            case 51:
              handler = 282;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 139; continue; }
              if (r5 === r6) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (r3 === r4) { block = 84; continue; }
              r1[3] = r11;
              block = 120; continue;
            case 84:
              handler = 282;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 107:
              handler = 282;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 116:
              handler = 282;
              r1[3] = r11;
            case 120:
              handler = 282;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 139:
              handler = 282;
              if (r3 === r5) { block = 273; continue; }
              if (r3 === r4) { block = 254; continue; }
              r13 = r1[0];
              r6 = r9[2];
              r12 = Reflect.apply(r6, r8, []);
              if (!r12) { block = 235; continue; }
              r14 = H.globalValue("Array");
              r6 = r14.isArray;
              r6 = Reflect.apply(r6, r14, [r13]);
              if (!r6) { block = 235; continue; }
              r6 = r13.length;
              if (r6 === r11) { block = 235; continue; }
              r1[3] = r5;
              r6 = r12.removeDevices;
              r12 = Reflect.apply(r6, r12, [r13]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 235:
              handler = 282;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 254:
              handler = 282;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 273:
              handler = 282;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 282:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 301; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 301:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 310:
              handler = -1;
              if (r3 === r5) { block = 342; continue; }
              if (r3 === r4) { block = 330; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 330:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 342:
              handler = -1;
              throw r0;
            case 344:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  return make1494(void 0);
};
