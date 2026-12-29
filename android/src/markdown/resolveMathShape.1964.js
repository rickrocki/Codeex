// Metro 1964 · resolveMathShape
module.exports = function(H) {
  // F1965
  function make1965(env) {
    return H.capture(function module1964(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_resolveMathShape = make13764(scope);
      scope[9] = fn_resolveMathShape;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.attachMathSender = make13763(scope);
      exports.mathKey = make13757(void 0);
      exports.mathQueueStats = make13766(scope);
      exports.mathWanted = make13761(scope);
      exports.peekMathShape = make13758(scope);
      exports.requestMathShape = make13762(scope);
      exports.resetMathQueue = make13765(scope);
      exports.resolveMathShape = fn_resolveMathShape;
      exports.subscribeMathImage = make13759(scope);
      exports.subscribeMathWanted = make13760(scope);
      scope[0] = 300;
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[1] = value3;
      const global_Map2 = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[2] = value5;
      const global_Map3 = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map3, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[3] = value7;
      const global_Set = H.globalValue("Set");
      const value8 = Reflect.construct(global_Set, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[4] = value9;
      const value10 = [];
      scope[5] = value10;
      scope[6] = null;
      scope[7] = 1;
      scope[8] = false;
      return void 0;
    }, env);
  }

  // F13757 · mathKey
  function make13757(env) {
    return H.capture(function mathKey(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = "i";
      r0 = arg2;
      if (r0) {
        r4 = "d";
      }
      r3 = arg1;
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = "|";
      r0 = "";
      r0 = Reflect.apply(r2, r0, [r4, r1, r3]);
      return r0;
    }, env);
  }

  // F13758 · peekMathShape
  function make13758(env) {
    return H.capture(function peekMathShape(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = env;
      r3 = r1[1];
      r1 = r3.get;
      r1 = Reflect.apply(r1, r3, [r4]);
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r2 = r3.delete;
      r2 = Reflect.apply(r2, r3, [r4]);
      r2 = r3.set;
      r2 = Reflect.apply(r2, r3, [r4, r1]);
      return r1;
    }, env);
  }

  // F13759 · subscribeMathImage
  function make13759(env) {
    return H.capture(function subscribeMathImage(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r0 = H.scope(env);
      r6 = arg1;
      r0[0] = r6;
      r3 = arg2;
      r0[1] = r3;
      r1 = env;
      r5 = r1[3];
      r1 = r5.get;
      r2 = Reflect.apply(r1, r5, [r6]);
      if (!(r2)) {
        r1 = globalThis;
        r1 = H.globalValue("Set");
        r4 = void 0;
        r9 = r4;
        r1 = Reflect.construct(r1, []);
        r1 = H.isObject(r1) ? r1 : r4;
        r4 = r5.set;
        r4 = Reflect.apply(r4, r5, [r6, r1]);
        r2 = r1;
      }
      r1 = r2.add;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = make24613(r0);
      return r0;
    }, env);
  }

  // F13760 · subscribeMathWanted
  function make13760(env) {
    return H.capture(function subscribeMathWanted(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[4];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make24614(scope);
    }, env);
  }

  // F13761 · mathWanted
  function make13761(env) {
    return H.capture(function mathWanted() {
      return env[8];
    }, env);
  }

  // F13762 · requestMathShape
  function make13762(env) {
    return H.capture(function requestMathShape(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = H.scope(null);
      r4 = arg1;
      r8 = arg2;
      r5[0] = r8;
      r3 = r4.trim;
      r9 = Reflect.apply(r3, r4, []);
      r5[1] = r9;
      if (!(r9)) {
        r2 = void 0;
        return r2;
      }
      r10 = "i";
      if (r8) {
        r10 = "d";
      }
      r4 = env;
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r7 = r3.concat;
      r6 = "|";
      r3 = "";
      r7 = Reflect.apply(r7, r3, [r10, r6, r9]);
      r11 = r4[1];
      r3 = r11.get;
      r6 = Reflect.apply(r3, r11, [r7]);
      r2 = void 0;
      r3 = void 0;
      if (r6) {
        r10 = r11.delete;
        r10 = Reflect.apply(r10, r11, [r7]);
        r10 = r11.set;
        r10 = Reflect.apply(r10, r11, [r7, r6]);
        r3 = r6;
      }
      if (!(r3)) {
        r10 = r4[5];
        r6 = r10.some;
        r5 = make24617(r5);
        r5 = Reflect.apply(r6, r10, [r5]);
        if (!(r5)) {
          r1 = r4[7];
          r0 = 1;
          r0 = r1 + r0;
          r4[7] = r0;
          r6 = r4[2];
          r5 = r6.set;
          r5 = Reflect.apply(r5, r6, [r1, r7]);
          r7 = r4[5];
          r6 = r7.push;
          r5 = {id: null, tex: null, display: null};
          r5.id = r1;
          r5.tex = r9;
          r5.display = r8;
          r5 = Reflect.apply(r6, r7, [r5]);
          r1 = r4[8];
          if (!(r1)) {
            r1 = true;
            r4[8] = r1;
            r7 = r4[4];
            r6 = r7.forEach;
            r5 = make24615(r2);
            r5 = Reflect.apply(r6, r7, [r5]);
          }
          r5 = r4[6];
          if (r5) {
            r6 = r4[5];
            r5 = [];
            r4[5] = r5;
            r5 = r6.forEach;
            r4 = make24616(r4);
            r4 = Reflect.apply(r5, r6, [r4]);
          }
        }
        return r2;
      }
      return r3;
    }, env);
  }

  // F13763 · attachMathSender
  function make13763(env) {
    return H.capture(function attachMathSender(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = arg1;
      r1[6] = r2;
      if (r2) {
        if (r2) {
          r3 = r1[5];
          r2 = [];
          r1[5] = r2;
          r2 = r3.forEach;
          r1 = make24616(r1);
          r1 = Reflect.apply(r2, r3, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F13764 · resolveMathShape
  function make13764(env) {
    return H.capture(function resolveMathShape(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r7 = arg1;
            r5 = r2[2];
            r3 = r5.get;
            r4 = Reflect.apply(r3, r5, [r7]);
            if (r4) { block = 27; continue; }
            r1 = void 0;
            return r1;
          case 27:
            r6 = arg2;
            r3 = r5.delete;
            r3 = Reflect.apply(r3, r5, [r7]);
            if (r6) { block = 81; continue; }
            r5 = r2[3];
            r3 = r5.get;
            r7 = Reflect.apply(r3, r5, [r4]);
            if (!r7) { block = 77; continue; }
            r5 = r7.forEach;
            r1 = void 0;
            r3 = make24612(r1);
            r3 = Reflect.apply(r5, r7, [r3]);
          case 77:
            r1 = void 0;
            return r1;
          case 81:
            r3 = r2[1];
            r5 = r3.delete;
            r5 = Reflect.apply(r5, r3, [r4]);
            r5 = r3.set;
            r5 = Reflect.apply(r5, r3, [r4, r6]);
            r3 = r3.size;
            r0 = r2[0];
            r1 = void 0;
            if (!(r3 > r0)) { block = 175; continue; }
          case 121:
            r3 = r2[1];
            r5 = r3.keys;
            r6 = Reflect.apply(r5, r3, []);
            r5 = r6.next;
            r5 = Reflect.apply(r5, r6, []);
            r6 = r5.value;
            if (r6 === r1) { block = 175; continue; }
            r5 = r3.delete;
            r5 = Reflect.apply(r5, r3, [r6]);
            r3 = r3.size;
            r0 = r2[0];
            if (r3 > r0) { block = 121; continue; }
          case 175:
            r3 = r2[3];
            r2 = r3.get;
            r4 = Reflect.apply(r2, r3, [r4]);
            if (!r4) { block = 207; continue; }
            r3 = r4.forEach;
            r2 = make24612(r1);
            r2 = Reflect.apply(r3, r4, [r2]);
          case 207:
            return r1;
        }
      }
    }, env);
  }

  // F13765 · resetMathQueue
  function make13765(env) {
    return H.capture(function resetMathQueue() {
      const value = env[1];
      const get_clear = value.clear;
      Reflect.apply(get_clear, value, []);
      const value2 = env[2];
      const get_clear2 = value2.clear;
      Reflect.apply(get_clear2, value2, []);
      const value3 = env[3];
      const get_clear3 = value3.clear;
      Reflect.apply(get_clear3, value3, []);
      const value4 = env[4];
      const get_clear4 = value4.clear;
      Reflect.apply(get_clear4, value4, []);
      const value5 = [];
      env[5] = value5;
      env[6] = null;
      env[7] = 1;
      env[8] = false;
      return void 0;
    }, env);
  }

  // F13766 · mathQueueStats
  function make13766(env) {
    return H.capture(function mathQueueStats() {
      const value = {cached: null, queued: null, waiting: null};
      const value2 = env[1];
      const get_size = value2.size;
      value.cached = get_size;
      const value3 = env[5];
      const get_length = value3.length;
      value.queued = get_length;
      const value4 = env[2];
      const get_size2 = value4.size;
      value.waiting = get_size2;
      return value;
    }, env);
  }

  // F24612
  function make24612(env) {
    return H.capture(function fn24612(arg1) {
      return arg1();
    }, env);
  }

  // F24613
  function make24613(env) {
    return H.capture(function fn24613() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r2 = env.p;
      r4 = r2[3];
      r2 = r4.get;
      r3 = r5[0];
      r2 = Reflect.apply(r2, r4, [r3]);
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r6 = r2.delete;
      r5 = r5[1];
      r5 = Reflect.apply(r6, r2, [r5]);
      r2 = r2.size;
      r0 = 0;
      if (!(!(r2 === r0))) {
        r2 = r4.delete;
        r2 = Reflect.apply(r2, r4, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F24614
  function make24614(env) {
    return H.capture(function fn24614() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[0];
      return Reflect.apply(get_delete, value, [value2]);
    }, env);
  }

  // F24615
  function make24615(env) {
    return H.capture(function fn24615(arg1) {
      return arg1();
    }, env);
  }

  // F24616
  function make24616(env) {
    return H.capture(function fn24616(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = arg1;
              handler = 25;
              r3 = r1[6];
              r2 = null;
              if (r3 == r2) { block = 23; continue; }
              r2 = void 0;
              r2 = Reflect.apply(r3, r2, [r0]);
            case 23:
              handler = 25;
              block = 46; continue;
            case 25:
              handler = -1;
              r2 = caught;
              r3 = r1[9];
              r2 = r0.id;
              r1 = null;
              r0 = void 0;
              r0 = Reflect.apply(r3, r0, [r2, r1]);
            case 46:
              handler = -1;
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

  // F24617
  function make24617(env) {
    return H.capture(function fn24617(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.tex;
      r4 = r2[1];
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.display;
        r2 = r2[0];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  return make1965(void 0);
};
