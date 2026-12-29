// Metro 2935 · speakModule
module.exports = function(H) {
  // F2936
  function make2936(env) {
    return H.capture(function module2935(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_speakModule = make18862(scope);
      scope[2] = fn_speakModule;
      scope[3] = make18865(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.beginReadAloudSession = make18866(scope);
      exports.canReadAloud = make18863(scope);
      exports.endReadAloudSession = make18867(scope);
      exports.playReadAloudWav = make18864(scope);
      exports.speakModule = fn_speakModule;
      exports.stopReadAloud = make18868(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      scope[4] = 0;
      scope[5] = null;
      return void 0;
    }, env);
  }

  // F18862 · speakModule
  function make18862(env) {
    return H.capture(function speakModule() {
      var r0, r1, r2, r3;
      r2 = env;
      r2 = r2[1];
      r2 = r2.NativeModules;
      if (!(r2)) {
        r0 = null;
        return r0;
      }
      r3 = r2.DSHSpeak;
      if (!(r3)) {
        r0 = null;
        return r0;
      }
      r2 = r3.playWav;
      r0 = typeof r2 === "function";
      if (!(!(typeof r2 === "function"))) {
        r2 = r3.stop;
        r0 = typeof r2 === "function";
      }
      if (r0) {
        r2 = r3.isAvailable;
        r0 = typeof r2 === "function";
      }
      r2 = null;
      if (r0) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F18863 · canReadAloud
  function make18863(env) {
    return H.capture(function canReadAloud() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[2];
              r0 = void 0;
              r1 = Reflect.apply(r1, r0, []);
              if (r1) { block = 20; continue; }
              r0 = false;
              return r0;
            case 20:
              handler = 38;
              r0 = r1.isAvailable;
              r1 = Reflect.apply(r0, r1, []);
              handler = -1;
              r0 = true;
              r0 = r1 === r0;
              return r0;
            case 38:
              handler = -1;
              r0 = caught;
              r0 = false;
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

  // F18864 · playReadAloudWav
  function make18864(env) {
    return H.capture(function playReadAloudWav(arg1) {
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

  // F18865 · _playReadAloudWav
  function make18865(env) {
    return H.capture(function _playReadAloudWav() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29748(r4);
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

  // F18866 · beginReadAloudSession
  function make18866(env) {
    return H.capture(function beginReadAloudSession() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r3 = void 0;
              r1 = void 0;
              r0 = r2[4];
              r0 = H.inc(r0);
              r2[4] = r0;
              r2[5] = r0;
              handler = 68;
              r2 = r2[2];
              r2 = Reflect.apply(r2, r3, []);
              r1 = r2;
              if (!r2) { block = 66; continue; }
              r2 = r1;
              r2 = r2.beginSession;
              if (!(typeof r2 === "function")) { block = 66; continue; }
              r2 = r1;
              r1 = r2.beginSession;
              r1 = Reflect.apply(r1, r2, []);
            case 66:
              handler = 68;
              block = 70; continue;
            case 68:
              handler = -1;
              r1 = caught;
            case 70:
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

  // F18867 · endReadAloudSession
  function make18867(env) {
    return H.capture(function endReadAloudSession(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r5 = arg1;
              r0 = void 0;
              r1 = void 0;
              r3 = r5 !== r0;
              if (!r3) { block = 25; continue; }
              r4 = r2[5];
              if (!(r5 === r4)) { block = 84; continue; }
            case 25:
              handler = -1;
              if (!r3) { block = 34; continue; }
              r3 = null;
              r2[5] = r3;
            case 34:
              handler = 80;
              r2 = r2[2];
              r2 = Reflect.apply(r2, r0, []);
              r1 = r2;
              if (!r2) { block = 78; continue; }
              r2 = r1;
              r2 = r2.endSession;
              if (!(typeof r2 === "function")) { block = 78; continue; }
              r2 = r1;
              r1 = r2.endSession;
              r1 = Reflect.apply(r1, r2, []);
            case 78:
              handler = 80;
              block = 82; continue;
            case 80:
              handler = -1;
              r1 = caught;
            case 82:
              handler = -1;
              return r0;
            case 84:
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

  // F18868 · stopReadAloud
  function make18868(env) {
    return H.capture(function stopReadAloud(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = arg1;
              r0 = void 0;
              if (r3 === r0) { block = 20; continue; }
              r2 = r1[5];
              if (!(r3 === r2)) { block = 50; continue; }
            case 20:
              handler = 46;
              r1 = r1[2];
              r2 = Reflect.apply(r1, r0, []);
              r1 = null;
              if (r2 == r1) { block = 44; continue; }
              r1 = r2.stop;
              r1 = Reflect.apply(r1, r2, []);
            case 44:
              handler = 46;
              block = 48; continue;
            case 46:
              handler = -1;
              r1 = caught;
            case 48:
              handler = -1;
              return r0;
            case 50:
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

  // F29748
  function make29748(env) {
    return H.capture(function fn29748(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make35504(scope));
    }, env);
  }

  // F35504 · ?anon_0_
  function make35504(env) {
    return H.capture(function fn35504(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 290; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 253; continue; }
              handler = 242;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 242;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 242;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 242;
              r5 = 1;
              if (r3 === r5) { block = 233; continue; }
              if (r3 === r4) { block = 214; continue; }
              r9 = r1[0];
              r7 = env.p;
              r8 = r7[2];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, []);
              if (r8) { block = 176; continue; }
              r7 = globalThis;
              r11 = H.globalValue("Error");
              r10 = void 0;
              r12 = "read-aloud-native-missing";
              r13 = r10;
              r7 = Reflect.construct(r11, [r12]);
              r7 = H.isObject(r7) ? r7 : r10;
              throw r7;
            case 176:
              handler = 242;
              r7 = r8.playWav;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 214:
              handler = 242;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 233:
              handler = 242;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 242:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 253:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 288; continue; }
              if (r3 === r4) { block = 276; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 276:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 288:
              handler = -1;
              throw r0;
            case 290:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2936(void 0);
};
