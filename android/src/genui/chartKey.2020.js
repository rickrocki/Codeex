// Metro 2020 · chartKey
module.exports = function(H) {
  // F2021
  function make2021(env) {
    return H.capture(function module2020(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[12] = make14299(scope);
      const fn_chartKey = make14300(scope);
      scope[13] = fn_chartKey;
      scope[14] = make14306(scope);
      const fn_resolveChartImage = make14309(scope);
      scope[15] = fn_resolveChartImage;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CHART_TIMEOUT_MS = void 0;
      exports.attachChartSender = make14308(scope);
      exports.chartKey = fn_chartKey;
      exports.chartWanted = make14305(scope);
      exports.peekChartError = make14302(scope);
      exports.peekChartImage = make14301(scope);
      exports.requestChart = make14307(scope);
      exports.resolveChartImage = fn_resolveChartImage;
      exports.subscribeChartImage = make14303(scope);
      exports.subscribeChartWanted = make14304(scope);
      exports.CHART_TIMEOUT_MS = 8000;
      scope[0] = 8000;
      scope[1] = 40;
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[2] = value3;
      const global_Set = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[3] = value5;
      const global_Map2 = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map2, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[4] = value7;
      const global_Map3 = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map3, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[5] = value9;
      const global_Set2 = H.globalValue("Set");
      const value10 = Reflect.construct(global_Set2, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[6] = value11;
      const value12 = [];
      scope[7] = value12;
      scope[8] = null;
      scope[9] = null;
      scope[10] = 1;
      scope[11] = false;
      return void 0;
    }, env);
  }

  // F14299 · stableStringify
  function make14299(env) {
    return H.capture(function stableStringify(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r0 = null;
      if (!(r3 === r0)) {
        if (!(typeof r3 === "function")) {
          if (!(typeof r3 === "undefined")) {
            if (!(typeof r3 === "symbol")) {
              if (!(!(typeof r3 === "object"))) {
                r1 = globalThis;
                r4 = H.globalValue("Array");
                r2 = r4.isArray;
                r2 = Reflect.apply(r2, r4, [r3]);
                if (!(r2)) {
                  r2 = H.scope(env);
                  r2[0] = r3;
                  r5 = [];
                  r2[1] = r5;
                  r6 = H.globalValue("Object");
                  r4 = r6.keys;
                  r6 = Reflect.apply(r4, r6, [r3]);
                  r4 = r6.sort;
                  r6 = Reflect.apply(r4, r6, []);
                  r4 = r6.forEach;
                  r2 = make25069(r2);
                  r2 = Reflect.apply(r4, r6, [r2]);
                  r4 = r5.join;
                  r2 = ",";
                  r6 = Reflect.apply(r4, r5, [r2]);
                  r2 = H.globalValue("HermesInternal");
                  r5 = r2.concat;
                  r4 = "}";
                  r2 = "{";
                  r2 = Reflect.apply(r5, r2, [r6, r4]);
                  return r2;
                }
                r2 = env;
                r4 = r3.map;
                r2 = r2[12];
                r5 = Reflect.apply(r4, r3, [r2]);
                r4 = r5.join;
                r2 = ",";
                r5 = Reflect.apply(r4, r5, [r2]);
                r1 = H.globalValue("HermesInternal");
                r4 = r1.concat;
                r2 = "]";
                r1 = "[";
                r1 = Reflect.apply(r4, r1, [r5, r2]);
                return r1;
              }
              r1 = globalThis;
              r2 = H.globalValue("JSON");
              r1 = r2.stringify;
              r1 = Reflect.apply(r1, r2, [r3]);
              if (!(!(r1 == r0))) {
                r1 = "null";
              }
              return r1;
            }
          }
        }
        r1 = "null";
        return r1;
      }
      r1 = "null";
      return r1;
    }, env);
  }

  // F14300 · chartKey
  function make14300(env) {
    return H.capture(function chartKey(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r3 = arg3;
            r2 = globalThis;
            r7 = H.globalValue("Math");
            r5 = r7.max;
            r9 = H.globalValue("Math");
            r8 = r9.round;
            r4 = r3.width;
            r4 = Reflect.apply(r8, r9, [r4]);
            r0 = 1;
            r9 = Reflect.apply(r5, r7, [r0, r4]);
            r5 = H.globalValue("Math");
            r4 = r5.max;
            r8 = H.globalValue("Math");
            r7 = r8.round;
            r3 = r3.height;
            r3 = Reflect.apply(r7, r8, [r3]);
            r8 = Reflect.apply(r4, r5, [r0, r3]);
            r3 = H.scope(env);
            r1 = void 0;
            r3[0] = r1;
            r3[1] = r1;
            r4 = "null";
            r1 = null;
            r7 = r4;
            if (r6 === r1) { block = 363; continue; }
            r7 = r4;
            if (typeof r6 === "function") { block = 363; continue; }
            r7 = r4;
            if (typeof r6 === "undefined") { block = 363; continue; }
            r7 = r4;
            if (typeof r6 === "symbol") { block = 363; continue; }
            if (!(typeof r6 === "object")) { block = 337; continue; }
            r10 = H.globalValue("Array");
            r5 = r10.isArray;
            r5 = Reflect.apply(r5, r10, [r6]);
            if (r5) { block = 275; continue; }
            r3[0] = r6;
            r10 = [];
            r3[1] = r10;
            r11 = H.globalValue("Object");
            r5 = r11.keys;
            r11 = Reflect.apply(r5, r11, [r6]);
            r5 = r11.sort;
            r11 = Reflect.apply(r5, r11, []);
            r5 = r11.forEach;
            r3 = make25069(r3);
            r3 = Reflect.apply(r5, r11, [r3]);
            r5 = r10.join;
            r3 = ",";
            r11 = Reflect.apply(r5, r10, [r3]);
            r3 = H.globalValue("HermesInternal");
            r10 = r3.concat;
            r5 = "}";
            r3 = "{";
            r7 = Reflect.apply(r10, r3, [r11, r5]);
            block = 363; continue;
          case 275:
            r3 = env;
            r5 = r6.map;
            r3 = r3[12];
            r10 = Reflect.apply(r5, r6, [r3]);
            r5 = r10.join;
            r3 = ",";
            r11 = Reflect.apply(r5, r10, [r3]);
            r3 = H.globalValue("HermesInternal");
            r10 = r3.concat;
            r5 = "]";
            r3 = "[";
            r7 = Reflect.apply(r10, r3, [r11, r5]);
            block = 363; continue;
          case 337:
            r5 = H.globalValue("JSON");
            r3 = r5.stringify;
            r3 = Reflect.apply(r3, r5, [r6]);
            if (!(r3 == r1)) { block = 360; continue; }
            r3 = r4;
          case 360:
            r7 = r3;
          case 363:
            r18 = arg2;
            r2 = H.globalValue("HermesInternal");
            r5 = r2.concat;
            r4 = "|";
            r15 = "x";
            r19 = "";
            r17 = r4;
            r16 = r9;
            r14 = r8;
            r13 = r4;
            r12 = r7;
            r2 = Reflect.apply(r5, r19, [r18, r17, r16, r15, r14, r13, r12]);
            return r2;
        }
      }
    }, env);
  }

  // F14301 · peekChartImage
  function make14301(env) {
    return H.capture(function peekChartImage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = env;
      r3 = r1[2];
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

  // F14302 · peekChartError
  function make14302(env) {
    return H.capture(function peekChartError(arg1) {
      const value = env[3];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  // F14303 · subscribeChartImage
  function make14303(env) {
    return H.capture(function subscribeChartImage(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r0 = H.scope(env);
      r6 = arg1;
      r0[0] = r6;
      r3 = arg2;
      r0[1] = r3;
      r1 = env;
      r5 = r1[5];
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
      r0 = make25071(r0);
      return r0;
    }, env);
  }

  // F14304 · subscribeChartWanted
  function make14304(env) {
    return H.capture(function subscribeChartWanted(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[6];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make25072(scope);
    }, env);
  }

  // F14305 · chartWanted
  function make14305(env) {
    return H.capture(function chartWanted() {
      return env[11];
    }, env);
  }

  // F14306 · pump
  function make14306(env) {
    return H.capture(function pump() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = r2[8];
              if (!r0) { block = 199; continue; }
              r0 = r2[9];
              if (r0) { block = 199; continue; }
              r3 = H.scope(env);
              r1 = r2[7];
              r0 = r1.shift;
              r1 = Reflect.apply(r0, r1, []);
              r3[0] = r1;
              r0 = void 0;
              if (r1) { block = 51; continue; }
              return r0;
            case 51:
              handler = -1;
              r4 = globalThis;
              r5 = H.globalValue("setTimeout");
              r4 = r2[0];
              r3 = make25074(r3);
              r4 = Reflect.apply(r5, r0, [r3, r4]);
              r3 = {id: null, key: null, timer: null};
              r5 = r1.id;
              r3.id = r5;
              r5 = r1.key;
              r3.key = r5;
              r3.timer = r4;
              r2[9] = r3;
              handler = 178;
              r4 = r2[8];
              r3 = {id: null, option: null, width: null, height: null, theme: null};
              r5 = r1.id;
              r3.id = r5;
              r5 = r1.option;
              r3.option = r5;
              r5 = r1.width;
              r3.width = r5;
              r5 = r1.height;
              r3.height = r5;
              r5 = r1.theme;
              r3.theme = r5;
              r3 = Reflect.apply(r4, r0, [r3]);
              block = 197; continue;
            case 178:
              handler = -1;
              r3 = caught;
              r3 = r2[15];
              r2 = r1.id;
              r1 = null;
              r1 = Reflect.apply(r3, r0, [r2, r1]);
            case 197:
              handler = -1;
              return r0;
            case 199:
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

  // F14307 · requestChart
  function make14307(env) {
    return H.capture(function requestChart(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r10 = arg1;
      r1 = typeof r10 === "object";
      if (!(!(typeof r10 === "object"))) {
        r2 = null;
        r1 = r10 !== r2;
      }
      if (r1) {
        r3 = globalThis;
        r4 = H.globalValue("Array");
        r3 = r4.isArray;
        r3 = Reflect.apply(r3, r4, [r10]);
        r1 = !r3;
      }
      if (r1) {
        r11 = globalThis;
        r4 = H.globalValue("Object");
        r3 = r4.keys;
        r3 = Reflect.apply(r3, r4, [r10]);
        r3 = r3.length;
        r0 = 0;
        if (!(r3 === r0)) {
          r4 = env;
          r5 = H.scope(null);
          r8 = arg2;
          r3 = arg3;
          r9 = {width: null, height: null};
          r12 = H.globalValue("Math");
          r7 = r12.max;
          r14 = H.globalValue("Math");
          r13 = r14.round;
          r6 = r3.width;
          r6 = Reflect.apply(r13, r14, [r6]);
          r0 = 1;
          r6 = Reflect.apply(r7, r12, [r0, r6]);
          r9.width = r6;
          r7 = H.globalValue("Math");
          r6 = r7.max;
          r12 = H.globalValue("Math");
          r11 = r12.round;
          r3 = r3.height;
          r3 = Reflect.apply(r11, r12, [r3]);
          r3 = Reflect.apply(r6, r7, [r0, r3]);
          r9.height = r3;
          r6 = r4[13];
          r3 = r8.mode;
          r1 = void 0;
          r11 = Reflect.apply(r6, r1, [r10, r3, r9]);
          r5[0] = r11;
          r12 = r4[2];
          r3 = r12.get;
          r6 = Reflect.apply(r3, r12, [r11]);
          r3 = void 0;
          if (r6) {
            r7 = r12.delete;
            r7 = Reflect.apply(r7, r12, [r11]);
            r7 = r12.set;
            r7 = Reflect.apply(r7, r12, [r11, r6]);
            r3 = r6;
          }
          if (!(r3)) {
            r7 = r4[9];
            r2 = null;
            r2 = r7 == r2;
            r6 = void 0;
            if (!(r2)) {
              r6 = r7.key;
            }
            if (!(r6 === r11)) {
              r7 = r4[7];
              r6 = r7.some;
              r5 = make25075(r5);
              r5 = Reflect.apply(r6, r7, [r5]);
              if (!(r5)) {
                r2 = r4[10];
                r0 = r2 + r0;
                r4[10] = r0;
                r6 = r4[4];
                r5 = r6.set;
                r5 = Reflect.apply(r5, r6, [r2, r11]);
                r6 = r4[3];
                r5 = r6.delete;
                r5 = Reflect.apply(r5, r6, [r11]);
                r6 = r7.push;
                r5 = {id: null, key: null, option: null, width: null, height: null, theme: null};
                r5.id = r2;
                r5.key = r11;
                r5.option = r10;
                r10 = r9.width;
                r5.width = r10;
                r9 = r9.height;
                r5.height = r9;
                r5.theme = r8;
                r5 = Reflect.apply(r6, r7, [r5]);
                r2 = r4[11];
                if (!(r2)) {
                  r2 = true;
                  r4[11] = r2;
                  r7 = r4[6];
                  r6 = r7.forEach;
                  r5 = make25073(r1);
                  r5 = Reflect.apply(r6, r7, [r5]);
                }
                r4 = r4[14];
                r2 = Reflect.apply(r4, r1, []);
                return r1;
              }
              return r1;
            }
            return r1;
          }
          return r3;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F14308 · attachChartSender
  function make14308(env) {
    return H.capture(function attachChartSender(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r2[8] = r3;
      if (!(r3)) {
        r3 = r2[9];
        if (r3) {
          r4 = r3.id;
          r3 = r2[15];
          r1 = null;
          r0 = void 0;
          r0 = Reflect.apply(r3, r0, [r4, r1]);
        }
        r0 = void 0;
        return r0;
      }
      r2 = r2[14];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F14309 · resolveChartImage
  function make14309(env) {
    return H.capture(function resolveChartImage(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[9];
            if (!r3) { block = 277; continue; }
            r7 = arg1;
            r3 = r3.id;
            if (!(r3 === r7)) { block = 277; continue; }
            r3 = r2[9];
            if (!r3) { block = 60; continue; }
            r3 = globalThis;
            r4 = H.globalValue("clearTimeout");
            r3 = r2[9];
            r3 = r3.timer;
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
          case 60:
            r0 = null;
            r2[9] = r0;
            r4 = r2[4];
            r3 = r4.get;
            r5 = Reflect.apply(r3, r4, [r7]);
            if (r5) { block = 95; continue; }
            r3 = r2[14];
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, []);
            return r0;
          case 95:
            r6 = arg2;
            r3 = r4.delete;
            r3 = Reflect.apply(r3, r4, [r7]);
            r4 = r2[3];
            if (r6) { block = 127; continue; }
            r3 = r4.add;
            r3 = Reflect.apply(r3, r4, [r5]);
            block = 231; continue;
          case 127:
            r3 = r4.delete;
            r3 = Reflect.apply(r3, r4, [r5]);
            r3 = r2[2];
            r4 = r3.delete;
            r4 = Reflect.apply(r4, r3, [r5]);
            r4 = r3.set;
            r4 = Reflect.apply(r4, r3, [r5, r6]);
            r3 = r3.size;
            r0 = r2[1];
            r1 = void 0;
            if (!(r3 > r0)) { block = 231; continue; }
          case 177:
            r3 = r2[2];
            r4 = r3.keys;
            r6 = Reflect.apply(r4, r3, []);
            r4 = r6.next;
            r4 = Reflect.apply(r4, r6, []);
            r6 = r4.value;
            if (r6 === r1) { block = 231; continue; }
            r4 = r3.delete;
            r4 = Reflect.apply(r4, r3, [r6]);
            r3 = r3.size;
            r0 = r2[1];
            if (r3 > r0) { block = 177; continue; }
          case 231:
            r4 = r2[5];
            r3 = r4.get;
            r5 = Reflect.apply(r3, r4, [r5]);
            if (!r5) { block = 265; continue; }
            r4 = r5.forEach;
            r0 = void 0;
            r3 = make25070(r0);
            r3 = Reflect.apply(r4, r5, [r3]);
          case 265:
            r2 = r2[14];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, []);
            return r0;
          case 277:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F25069
  function make25069(env) {
    return H.capture(function fn25069(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r7 = arg1;
            r3 = r2[0];
            r10 = r3[r7];
            r1 = void 0;
            if (r10 === r1) { block = 377; continue; }
            if (typeof r10 === "function") { block = 377; continue; }
            if (typeof r10 === "symbol") { block = 377; continue; }
            r4 = r2[1];
            r3 = r4.push;
            r2 = globalThis;
            r6 = H.globalValue("JSON");
            r5 = r6.stringify;
            r8 = Reflect.apply(r5, r6, [r7]);
            r5 = env.p;
            r9 = H.scope(r5);
            r9[0] = r1;
            r9[1] = r1;
            r6 = "null";
            r0 = null;
            r7 = r6;
            if (r10 === r0) { block = 344; continue; }
            r7 = r6;
            if (typeof r10 === "function") { block = 344; continue; }
            r7 = r6;
            if (typeof r10 === "undefined") { block = 344; continue; }
            r7 = r6;
            if (typeof r10 === "symbol") { block = 344; continue; }
            if (!(typeof r10 === "object")) { block = 318; continue; }
            r12 = H.globalValue("Array");
            r11 = r12.isArray;
            r11 = Reflect.apply(r11, r12, [r10]);
            if (r11) { block = 259; continue; }
            r9[0] = r10;
            r12 = [];
            r9[1] = r12;
            r13 = H.globalValue("Object");
            r11 = r13.keys;
            r13 = Reflect.apply(r11, r13, [r10]);
            r11 = r13.sort;
            r13 = Reflect.apply(r11, r13, []);
            r11 = r13.forEach;
            r9 = make25069(r9);
            r9 = Reflect.apply(r11, r13, [r9]);
            r11 = r12.join;
            r9 = ",";
            r13 = Reflect.apply(r11, r12, [r9]);
            r9 = H.globalValue("HermesInternal");
            r12 = r9.concat;
            r11 = "}";
            r9 = "{";
            r7 = Reflect.apply(r12, r9, [r13, r11]);
            block = 344; continue;
          case 259:
            r9 = r10.map;
            r5 = r5[12];
            r11 = Reflect.apply(r9, r10, [r5]);
            r9 = r11.join;
            r5 = ",";
            r12 = Reflect.apply(r9, r11, [r5]);
            r5 = H.globalValue("HermesInternal");
            r11 = r5.concat;
            r9 = "]";
            r5 = "[";
            r7 = Reflect.apply(r11, r5, [r12, r9]);
            block = 344; continue;
          case 318:
            r9 = H.globalValue("JSON");
            r5 = r9.stringify;
            r5 = Reflect.apply(r5, r9, [r10]);
            if (!(r5 == r0)) { block = 341; continue; }
            r5 = r6;
          case 341:
            r7 = r5;
          case 344:
            r2 = H.globalValue("HermesInternal");
            r6 = r2.concat;
            r5 = ":";
            r2 = "";
            r2 = Reflect.apply(r6, r2, [r8, r5, r7]);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r1;
          case 377:
            return r1;
        }
      }
    }, env);
  }

  // F25070
  function make25070(env) {
    return H.capture(function fn25070(arg1) {
      return arg1();
    }, env);
  }

  // F25071
  function make25071(env) {
    return H.capture(function fn25071() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r2 = env.p;
      r4 = r2[5];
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

  // F25072
  function make25072(env) {
    return H.capture(function fn25072() {
      const get_p = env.p;
      const value = get_p[6];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F25073
  function make25073(env) {
    return H.capture(function fn25073(arg1) {
      return arg1();
    }, env);
  }

  // F25074
  function make25074(env) {
    return H.capture(function fn25074() {
      const get_p = env.p;
      const value = get_p[15];
      const value2 = env[0];
      const get_id = value2.id;
      value(get_id, null);
      return void 0;
    }, env);
  }

  // F25075
  function make25075(env) {
    return H.capture(function fn25075(arg1) {
      const get_key = arg1.key;
      const value = env[0];
      return get_key === value;
    }, env);
  }

  return make2021(void 0);
};
