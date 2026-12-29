// Metro 2678 · hasNativeScrollAnchor
module.exports = function(H) {
  // F2679
  function make2679(env) {
    return H.capture(function module2678(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[1] = make17913(scope);
      const fn_hasNativeScrollAnchor = make17914(scope);
      scope[2] = fn_hasNativeScrollAnchor;
      const fn_hasNativeReadingAnchor = make17916(scope);
      scope[3] = fn_hasNativeReadingAnchor;
      scope[7] = make17917(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.attachReadingAnchor = make17918(scope);
      exports.attachScrollAnchor = make17915(scope);
      exports.detachReadingAnchor = make17926(scope);
      exports.discardReadingDebt = make17923(scope);
      exports.forceAttachReadingAnchor = make17919(scope);
      exports.hasNativeReadingAnchor = fn_hasNativeReadingAnchor;
      exports.hasNativeScrollAnchor = fn_hasNativeScrollAnchor;
      exports.pauseNativeReadingAnchor = make17921(scope);
      exports.setNativeScrollAnchorEnabled = make17925(scope);
      exports.setReadingAnchoring = make17924(scope);
      exports.setReadingCoasting = make17922(scope);
      exports.setReadingFollow = make17920(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      scope[4] = null;
      scope[5] = false;
      scope[6] = true;
      return void 0;
    }, env);
  }

  // F17913 · anchorModule
  function make17913(env) {
    return H.capture(function anchorModule() {
      const value = env[0];
      const get_NativeModules = value.NativeModules;
      return get_NativeModules.DSHScrollAnchor;
    }, env);
  }

  // F17914 · hasNativeScrollAnchor
  function make17914(env) {
    return H.capture(function hasNativeScrollAnchor() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[0];
      r1 = r1.NativeModules;
      r2 = r1.DSHScrollAnchor;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.attach;
      }
      r0 = typeof r1 === "function";
      return r0;
    }, env);
  }

  // F17915 · attachScrollAnchor
  function make17915(env) {
    return H.capture(function attachScrollAnchor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = void 0;
              r0 = void 0;
              r3 = r1[2];
              r3 = Reflect.apply(r3, r2, []);
              if (r3) { block = 22; continue; }
              r3 = false;
              return r3;
            case 22:
              handler = -1;
              r4 = arg1;
              if (r4) { block = 32; continue; }
              r3 = false;
              return r3;
            case 32:
              handler = 85;
              r3 = r1[0];
              r3 = r3.findNodeHandle;
              r3 = Reflect.apply(r3, r2, [r4]);
              r0 = r3;
              if (!(typeof r3 === "number")) { block = 81; continue; }
              r1 = r1[1];
              r2 = Reflect.apply(r1, r2, []);
              r1 = r2.attach;
              r0 = Reflect.apply(r1, r2, [r0]);
              handler = -1;
              r0 = true;
              return r0;
            case 81:
              handler = -1;
              r0 = false;
              return r0;
            case 85:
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

  // F17916 · hasNativeReadingAnchor
  function make17916(env) {
    return H.capture(function hasNativeReadingAnchor() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[0];
      r1 = r1.NativeModules;
      r2 = r1.DSHScrollAnchor;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.attachReading;
      }
      r0 = typeof r1 === "function";
      return r0;
    }, env);
  }

  // F17917 · bindReadingAnchor
  function make17917(env) {
    return H.capture(function bindReadingAnchor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = r4[0];
            r3 = r5.NativeModules;
            r6 = r3.DSHScrollAnchor;
            r1 = null;
            r2 = r6 == r1;
            r0 = void 0;
            r3 = void 0;
            if (r2) { block = 37; continue; }
            r3 = r6.attachReading;
          case 37:
            if (!(typeof r3 === "function")) { block = 51; continue; }
            r6 = arg1;
            if (r6) { block = 53; continue; }
          case 51:
            return r1;
          case 53:
            r3 = r5.findNodeHandle;
            r3 = Reflect.apply(r3, r0, [r6]);
            if (!(typeof r3 === "number")) { block = 170; continue; }
            r6 = arg2;
            if (r6) { block = 86; continue; }
            r6 = r4[4];
            if (r6 === r3) { block = 168; continue; }
          case 86:
            r6 = r5.NativeModules;
            r7 = r6.DSHScrollAnchor;
            r6 = r7.attachReading;
            r6 = Reflect.apply(r6, r7, [r3]);
            r6 = r5.NativeModules;
            r8 = r6.DSHScrollAnchor;
            r7 = r8.setReadingPaused;
            r6 = r4[5];
            r6 = Reflect.apply(r7, r8, [r6]);
            r5 = r5.NativeModules;
            r7 = r5.DSHScrollAnchor;
            r6 = r7.setReadingFollow;
            if (r6 == r1) { block = 164; continue; }
            r5 = r4[6];
            r5 = Reflect.apply(r6, r7, [r5]);
          case 164:
            r4[4] = r3;
          case 168:
            return r3;
          case 170:
            return r1;
        }
      }
    }, env);
  }

  // F17918 · attachReadingAnchor
  function make17918(env) {
    return H.capture(function attachReadingAnchor(arg1) {
      const value = env[7];
      return value(arg1, false);
    }, env);
  }

  // F17919 · forceAttachReadingAnchor
  function make17919(env) {
    return H.capture(function forceAttachReadingAnchor(arg1) {
      const value = env[7];
      return value(arg1, true);
    }, env);
  }

  // F17920 · setReadingFollow
  function make17920(env) {
    return H.capture(function setReadingFollow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = arg1;
              r1[6] = r3;
              r2 = r1[3];
              r0 = void 0;
              r2 = Reflect.apply(r2, r0, []);
              if (r2) { block = 25; continue; }
              return r0;
            case 25:
              handler = 52;
              r1 = r1[1];
              r2 = Reflect.apply(r1, r0, []);
              r1 = r2.setReadingFollow;
              r4 = null;
              if (r1 == r4) { block = 50; continue; }
              r1 = Reflect.apply(r1, r2, [r3]);
            case 50:
              handler = 52;
              block = 54; continue;
            case 52:
              handler = -1;
              r1 = caught;
            case 54:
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

  // F17921 · pauseNativeReadingAnchor
  function make17921(env) {
    return H.capture(function pauseNativeReadingAnchor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = arg1;
      r2[5] = r4;
      r2 = r2[0];
      r3 = r2.NativeModules;
      r5 = r3.DSHScrollAnchor;
      r0 = null;
      r1 = r5 == r0;
      r0 = void 0;
      r3 = void 0;
      if (!(r1)) {
        r3 = r5.attachReading;
      }
      if (!(!(typeof r3 === "function"))) {
        r2 = r2.NativeModules;
        r3 = r2.DSHScrollAnchor;
        r2 = r3.setReadingPaused;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      return r0;
    }, env);
  }

  // F17922 · setReadingCoasting
  function make17922(env) {
    return H.capture(function setReadingCoasting(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = r1[3];
              r0 = void 0;
              r2 = Reflect.apply(r2, r0, []);
              if (r2) { block = 18; continue; }
              return r0;
            case 18:
              handler = 48;
              r1 = r1[1];
              r3 = Reflect.apply(r1, r0, []);
              r2 = r3.setReadingCoasting;
              r1 = null;
              if (r2 == r1) { block = 46; continue; }
              r1 = arg1;
              r1 = Reflect.apply(r2, r3, [r1]);
            case 46:
              handler = 48;
              block = 50; continue;
            case 48:
              handler = -1;
              r1 = caught;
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

  // F17923 · discardReadingDebt
  function make17923(env) {
    return H.capture(function discardReadingDebt() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = r1[3];
              r0 = void 0;
              r2 = Reflect.apply(r2, r0, []);
              if (r2) { block = 18; continue; }
              return r0;
            case 18:
              handler = 44;
              r1 = r1[1];
              r2 = Reflect.apply(r1, r0, []);
              r1 = r2.discardReadingDebt;
              r3 = null;
              if (r1 == r3) { block = 42; continue; }
              r1 = Reflect.apply(r1, r2, []);
            case 42:
              handler = 44;
              block = 46; continue;
            case 44:
              handler = -1;
              r1 = caught;
            case 46:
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

  // F17924 · setReadingAnchoring
  function make17924(env) {
    return H.capture(function setReadingAnchoring(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = r1[3];
              r0 = void 0;
              r2 = Reflect.apply(r2, r0, []);
              if (r2) { block = 18; continue; }
              return r0;
            case 18:
              handler = 48;
              r1 = r1[1];
              r3 = Reflect.apply(r1, r0, []);
              r2 = r3.setReadingAnchoring;
              r1 = null;
              if (r2 == r1) { block = 46; continue; }
              r1 = arg1;
              r1 = Reflect.apply(r2, r3, [r1]);
            case 46:
              handler = 48;
              block = 50; continue;
            case 48:
              handler = -1;
              r1 = caught;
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

  // F17925 · setNativeScrollAnchorEnabled
  function make17925(env) {
    return H.capture(function setNativeScrollAnchorEnabled(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = r1[2];
              r0 = void 0;
              r2 = Reflect.apply(r2, r0, []);
              if (r2) { block = 18; continue; }
              return r0;
            case 18:
              handler = 42;
              r3 = arg1;
              r1 = r1[1];
              r2 = Reflect.apply(r1, r0, []);
              r1 = r2.setEnabled;
              r1 = Reflect.apply(r1, r2, [r3]);
              block = 44; continue;
            case 42:
              handler = -1;
              r1 = caught;
            case 44:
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

  // F17926 · detachReadingAnchor
  function make17926(env) {
    return H.capture(function detachReadingAnchor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = void 0;
              r2 = void 0;
              r4 = null;
              if (r3 === r4) { block = 116; continue; }
              r1 = env;
              r5 = r1[4];
              if (!(r5 === r3)) { block = 28; continue; }
              r1[4] = r4;
            case 28:
              handler = -1;
              r4 = r1[2];
              r4 = Reflect.apply(r4, r0, []);
              if (r4) { block = 41; continue; }
              return r0;
            case 41:
              handler = 112;
              r1 = r1[1];
              r4 = Reflect.apply(r1, r0, []);
              r4 = r4.detachReading;
              r2 = r4;
              if (typeof r4 === "function") { block = 84; continue; }
              r5 = Reflect.apply(r1, r0, []);
              r4 = r5.detach;
              r4 = Reflect.apply(r4, r5, []);
              block = 110; continue;
            case 84:
              handler = 112;
              r4 = r2.call;
              r1 = Reflect.apply(r1, r0, []);
              if (r4 === Function.prototype.call) { block = 105; continue; }
              r4 = Reflect.apply(r4, r2, [r1, r3]);
              block = 110; continue;
            case 105:
              handler = 112;
              r1 = Reflect.apply(r2, r1, [r3]);
            case 110:
              handler = 112;
              block = 114; continue;
            case 112:
              handler = -1;
              r1 = caught;
            case 114:
              handler = -1;
              return r0;
            case 116:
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

  return make2679(void 0);
};
