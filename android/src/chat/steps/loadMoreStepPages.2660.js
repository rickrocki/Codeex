// Metro 2660 · loadMoreStepPages
module.exports = function(H) {
  // F2661
  function make2661(env) {
    return H.capture(function module2660(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make17826(void 0);
      scope[9] = make17827(scope);
      scope[10] = make17828(scope);
      scope[11] = make17829(scope);
      scope[12] = make17830(scope);
      scope[13] = make17831(void 0);
      scope[14] = make17832(scope);
      const fn_loadMoreStepPages = make17837(scope);
      scope[15] = fn_loadMoreStepPages;
      scope[16] = make17838(scope);
      scope[17] = make17840(scope);
      scope[18] = make17842(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ensureStepPages = make17836(scope);
      exports.forgetStepPagesExcept = make17844(scope);
      exports.invalidateStepPages = make17841(scope);
      exports.loadMoreStepPages = fn_loadMoreStepPages;
      exports.resetStepPagesSession = make17843(scope);
      exports.retryStepPages = make17839(scope);
      exports.stepPagesSnapshot = make17835(scope);
      exports.stepStoreKey = make17833(void 0);
      exports.subscribeStepPages = make17834(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {steps: null, hasMore: false, count: 0, bytes: 0, loading: false};
      const value6 = [];
      value5.steps = value6;
      scope[3] = value5;
      const global_Map = H.globalValue("Map");
      const value7 = Reflect.construct(global_Map, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[5] = value8;
      const global_Map2 = H.globalValue("Map");
      const value9 = Reflect.construct(global_Map2, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[6] = value10;
      const global_Map3 = H.globalValue("Map");
      const value11 = Reflect.construct(global_Map3, []);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[7] = value12;
      const global_Map4 = H.globalValue("Map");
      const value13 = Reflect.construct(global_Map4, []);
      const value14 = H.isObject(value13) ? value13 : void 0;
      scope[8] = value14;
      return void 0;
    }, env);
  }

  // F17826 · freshState
  function make17826(env) {
    return H.capture(function freshState() {
      const value = {steps: null, hasMore: true, count: 0, bytes: 0, loading: false};
      const value2 = [];
      value.steps = value2;
      return value;
    }, env);
  }

  // F17827 · notify
  function make17827(env) {
    return H.capture(function notify(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[6];
              r1 = r2.get;
              r0 = arg1;
              r2 = Reflect.apply(r1, r2, [r0]);
              if (r2) { block = 27; continue; }
              r0 = void 0;
              return r0;
            case 27:
              handler = -1;
              r0 = [];
              r5 = 0;
              r7 = r0;
              r6 = r2;
              r1 = H.append(r7, r6, r5);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 51:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 78; continue; }
              handler = 71;
              r3 = Reflect.apply(r3, r0, []);
              block = 51; continue;
            case 71:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 78:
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

  // F17828 · peek
  function make17828(env) {
    return H.capture(function peek(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r1 = env;
      r2 = r1[5];
      r1 = r2.get;
      r4 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      if (!(r4 === r0)) {
        r1 = r2.delete;
        r1 = Reflect.apply(r1, r2, [r3]);
        r1 = r2.set;
        r1 = Reflect.apply(r1, r2, [r3, r4]);
      }
      r1 = r2.get;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F17829 · commit
  function make17829(env) {
    return H.capture(function commit(arg1, arg2) {
      const value = env[5];
      const get_delete = value.delete;
      Reflect.apply(get_delete, value, [arg1]);
      const get_set = value.set;
      Reflect.apply(get_set, value, [arg1, arg2]);
      const value2 = env[9];
      value2(arg1);
      return void 0;
    }, env);
  }

  // F17830 · discard
  function make17830(env) {
    return H.capture(function discard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r5 = arg1;
      r4 = r2[5];
      r3 = r4.delete;
      r3 = Reflect.apply(r3, r4, [r5]);
      r6 = r2[8];
      r3 = r6.get;
      r3 = Reflect.apply(r3, r6, [r5]);
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      r0 = 1;
      r4 = r3 + r0;
      r3 = r6.set;
      r3 = Reflect.apply(r3, r6, [r5, r4]);
      r4 = r2[7];
      r2 = r4.get;
      r2 = Reflect.apply(r2, r4, [r5]);
      r3 = r4.delete;
      r3 = Reflect.apply(r3, r4, [r5]);
      if (!(r2 == r1)) {
        r3 = r2.controller;
        r2 = r3.abort;
        r2 = Reflect.apply(r2, r3, []);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F17831 · follow
  function make17831(env) {
    return H.capture(function follow(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_readers = arg2.readers;
      const value = get_readers + 1;
      arg2.readers = value;
      const global_Promise = H.globalValue("Promise");
      const value2 = make28275(scope);
      const value3 = Reflect.construct(global_Promise, [value2]);
      return H.isObject(value3) ? value3 : void 0;
    }, env);
  }

  // F17832 · startLoad
  function make17832(env) {
    return H.capture(function startLoad(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r7 = H.scope(env);
      r5 = arg1;
      r7[0] = r5;
      r3 = arg2;
      r7[1] = r3;
      r6 = arg4;
      r7[2] = r6;
      r8 = r4[8];
      r3 = r8.get;
      r3 = Reflect.apply(r3, r8, [r5]);
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      r0 = 1;
      r9 = r3 + r0;
      r3 = r8.set;
      r3 = Reflect.apply(r3, r8, [r5, r9]);
      r8 = globalThis;
      r3 = H.globalValue("AbortController");
      r10 = void 0;
      r15 = r10;
      r3 = Reflect.construct(r3, []);
      r10 = H.isObject(r3) ? r3 : r10;
      r7[3] = r10;
      r3 = {controller: null, promise: null, generation: null, readers: 0};
      r3.controller = r10;
      r11 = H.globalValue("Promise");
      r10 = r11.resolve;
      r10 = Reflect.apply(r10, r11, []);
      r3.promise = r10;
      r3.generation = r9;
      r7[4] = r3;
      r10 = r4[7];
      r9 = r10.set;
      r9 = Reflect.apply(r9, r10, [r5, r3]);
      r9 = r6.cursor;
      r7[5] = r9;
      r9 = r6.steps;
      r9 = r9.length;
      r11 = 0;
      r1 = r9 > r11;
      if (r1) {
        r10 = r6.bytes;
        r9 = r6.steps;
        r9 = r9.length;
        r11 = r10 / r9;
      }
      r10 = arg3;
      r12 = r4[0];
      r9 = r4[1];
      r9 = r9[2];
      r1 = void 0;
      r9 = Reflect.apply(r12, r1, [r9]);
      r9 = r9.nextStepPageLimit;
      r9 = Reflect.apply(r9, r1, [r11, r10]);
      r7[6] = r9;
      r9 = H.globalValue("Promise");
      r8 = r9.resolve;
      r10 = Reflect.apply(r8, r9, []);
      r9 = r10.then;
      r8 = make28276(r7);
      r11 = Reflect.apply(r9, r10, [r8]);
      r10 = r11.then;
      r9 = make28278(r7);
      r8 = make28277(r7);
      r9 = Reflect.apply(r10, r11, [r8, r9]);
      r8 = r9.finally;
      r7 = make28279(r7);
      r7 = Reflect.apply(r8, r9, [r7]);
      r3.promise = r7;
      r8 = {};
      r14 = r8;
      r13 = r6;
      r6 = H.spread(r14, r13);
      r2 = true;
      H.own(r8, "loading", r2);
      H.own(r8, "error", r1);
      r7 = r4[5];
      r6 = r7.delete;
      r6 = Reflect.apply(r6, r7, [r5]);
      r6 = r7.set;
      r6 = Reflect.apply(r6, r7, [r5, r8]);
      r4 = r4[9];
      r1 = Reflect.apply(r4, r1, [r5]);
      return r3;
    }, env);
  }

  // F17833 · stepStoreKey
  function make17833(env) {
    return H.capture(function stepStoreKey(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arg4;
      r2 = globalThis;
      r4 = H.globalValue("JSON");
      r3 = r4.stringify;
      r2 = [];
      r5 = arg1;
      r2[0] = r5;
      r5 = arg2;
      r2[1] = r5;
      r5 = arg3;
      r2[2] = r5;
      r0 = null;
      r1 = r6 == r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r6.parentSessionId;
      }
      if (!(!(r7 == r0))) {
        r7 = "";
      }
      r2[3] = r7;
      r1 = r6 == r0;
      r5 = void 0;
      if (!(r1)) {
        r5 = r6.mode;
      }
      if (!(!(r5 == r0))) {
        r5 = "";
      }
      r2[4] = r5;
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F17834 · subscribeStepPages
  function make17834(env) {
    return H.capture(function subscribeStepPages(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = H.scope(env);
      r7 = arg1;
      r1[0] = r7;
      r4 = arg2;
      r1[1] = r4;
      if (!(r7)) {
        r0 = void 0;
        r2 = make28280(r0);
        return r2;
      }
      r2 = env;
      r6 = r2[6];
      r2 = r6.get;
      r3 = Reflect.apply(r2, r6, [r7]);
      if (!(r3)) {
        r2 = globalThis;
        r2 = H.globalValue("Set");
        r5 = void 0;
        r10 = r5;
        r2 = Reflect.construct(r2, []);
        r2 = H.isObject(r2) ? r2 : r5;
        r5 = r6.set;
        r5 = Reflect.apply(r5, r6, [r7, r2]);
        r3 = r2;
      }
      r2 = r3.add;
      r2 = Reflect.apply(r2, r3, [r4]);
      r1 = make28281(r1);
      return r1;
    }, env);
  }

  // F17835 · stepPagesSnapshot
  function make17835(env) {
    return H.capture(function stepPagesSnapshot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = arg1;
      r3 = r2[5];
      r1 = r3.get;
      r5 = Reflect.apply(r1, r3, [r4]);
      r0 = void 0;
      if (!(r5 === r0)) {
        r1 = r3.delete;
        r1 = Reflect.apply(r1, r3, [r4]);
        r1 = r3.set;
        r1 = Reflect.apply(r1, r3, [r4, r5]);
      }
      r1 = r3.get;
      r1 = Reflect.apply(r1, r3, [r4]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[3];
      }
      return r1;
    }, env);
  }

  // F17836 · ensureStepPages
  function make17836(env) {
    return H.capture(function ensureStepPages(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r5 = arg1;
      r4 = r2[5];
      r3 = r4.has;
      r3 = Reflect.apply(r3, r4, [r5]);
      if (!(r3)) {
        r7 = arg2;
        r6 = {};
        r8 = r6;
        r3 = H.spread(r8, r7);
        r0 = false;
        H.own(r6, "loading", r0);
        r3 = r4.delete;
        r3 = Reflect.apply(r3, r4, [r5]);
        r3 = r4.set;
        r3 = Reflect.apply(r3, r4, [r5, r6]);
        r2 = r2[9];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r5]);
        return r0;
      }
      r2 = r4.get;
      r3 = Reflect.apply(r2, r4, [r5]);
      r0 = void 0;
      if (!(r3 === r0)) {
        r2 = r4.delete;
        r2 = Reflect.apply(r2, r4, [r5]);
        r2 = r4.set;
        r2 = Reflect.apply(r2, r4, [r5, r3]);
      }
      return r0;
    }, env);
  }

  // F17837 · loadMoreStepPages
  function make17837(env) {
    return H.capture(function loadMoreStepPages(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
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

  // F17838 · _loadMoreStepPages
  function make17838(env) {
    return H.capture(function _loadMoreStepPages() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28282(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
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

  // F17839 · retryStepPages
  function make17839(env) {
    return H.capture(function retryStepPages(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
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

  // F17840 · _retryStepPages
  function make17840(env) {
    return H.capture(function _retryStepPages() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28283(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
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

  // F17841 · invalidateStepPages
  function make17841(env) {
    return H.capture(function invalidateStepPages(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r4 = arg1;
      r6 = r3[5];
      r5 = r6.delete;
      r5 = Reflect.apply(r5, r6, [r4]);
      r7 = r3[8];
      r5 = r7.get;
      r5 = Reflect.apply(r5, r7, [r4]);
      r1 = null;
      if (!(!(r5 == r1))) {
        r5 = 0;
      }
      r0 = 1;
      r6 = r5 + r0;
      r5 = r7.set;
      r5 = Reflect.apply(r5, r7, [r4, r6]);
      r7 = r3[7];
      r5 = r7.get;
      r5 = Reflect.apply(r5, r7, [r4]);
      r6 = r7.delete;
      r6 = Reflect.apply(r6, r7, [r4]);
      if (!(r5 == r1)) {
        r6 = r5.controller;
        r5 = r6.abort;
        r5 = Reflect.apply(r5, r6, []);
      }
      r3 = r3[9];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r4]);
      return r1;
    }, env);
  }

  // F17842 · keySession
  function make17842(env) {
    return H.capture(function keySession(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              handler = 70;
              r4 = arg1;
              r1 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r3 = Reflect.apply(r2, r3, [r4]);
              r0 = r3;
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r3]);
              if (!r1) { block = 60; continue; }
              r1 = r0;
              r1 = r1[1];
              if (typeof r1 === "string") { block = 64; continue; }
            case 60:
              handler = -1;
              r1 = null;
              return r1;
            case 64:
              handler = 70;
              r0 = r0[1];
              handler = -1;
              return r0;
            case 70:
              handler = -1;
              r0 = caught;
              r0 = null;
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

  // F17843 · resetStepPagesSession
  function make17843(env) {
    return H.capture(function resetStepPagesSession(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r5 = arg1;
              r0 = void 0;
              r6 = void 0;
              r1 = globalThis;
              r1 = H.globalValue("Set");
              r2 = void 0;
              r12 = r2;
              r1 = Reflect.construct(r1, []);
              r4 = H.isObject(r1) ? r1 : r2;
              r1 = r3[5];
              r7 = [];
              r7[0] = r1;
              r1 = r3[7];
              r7[1] = r1;
              r1 = r3[6];
              r7[2] = r1;
              r1 = r7;
              r2 = H.begin(r1);
            case 67:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r0) { block = 157; continue; }
              handler = 150;
              r7 = r8.keys;
              r9 = Reflect.apply(r7, r8, []);
              r7 = r9;
              r8 = H.begin(r7);
            case 96:
              handler = 150;
              r9 = r7;
              step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
              r9 = r8;
              if (r9 === r0) { block = 148; continue; }
              handler = 141;
              r6 = r10;
              r9 = r3[18];
              r9 = Reflect.apply(r9, r0, [r10]);
              if (!(r9 === r5)) { block = 139; continue; }
              r10 = r4.add;
              r9 = r6;
              r9 = Reflect.apply(r10, r4, [r9]);
            case 139:
              handler = 141;
              block = 96; continue;
            case 141:
              handler = 150;
              r7 = caught;
              H.close(r8, true);
              throw r7;
            case 148:
              handler = 150;
              block = 67; continue;
            case 150:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 157:
              handler = -1;
              r1 = r4;
              r2 = H.begin(r1);
            case 163:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 204; continue; }
              handler = 197;
              r4 = r3[12];
              r4 = Reflect.apply(r4, r0, [r5]);
              r4 = r3[9];
              r4 = Reflect.apply(r4, r0, [r5]);
              block = 163; continue;
            case 197:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 204:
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

  // F17844 · forgetStepPagesExcept
  function make17844(env) {
    return H.capture(function forgetStepPagesExcept() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arguments[0];
            r3 = void 0;
            if (!(r9 === r3)) { block = 12; continue; }
            r9 = 8;
          case 12:
            r6 = env;
            r4 = globalThis;
            r7 = H.globalValue("Math");
            r5 = r7.max;
            r8 = H.globalValue("Math");
            r4 = r8.floor;
            r4 = Reflect.apply(r4, r8, [r9]);
            r0 = 0;
            r5 = Reflect.apply(r5, r7, [r0, r4]);
            r4 = r6[5];
            r4 = r4.size;
            r1 = 1;
            r2 = null;
            if (!(r4 > r5)) { block = 209; continue; }
          case 73:
            r4 = r6[5];
            r7 = r4.keys;
            r8 = Reflect.apply(r7, r4, []);
            r7 = r8.next;
            r7 = Reflect.apply(r7, r8, []);
            r8 = r7.done;
            if (r8) { block = 209; continue; }
            r10 = r7.value;
            r7 = r4.delete;
            r7 = Reflect.apply(r7, r4, [r10]);
            r9 = r6[8];
            r7 = r9.get;
            r7 = Reflect.apply(r7, r9, [r10]);
            if (!(r7 == r2)) { block = 138; continue; }
            r7 = 0;
          case 138:
            r8 = r7 + r1;
            r7 = r9.set;
            r7 = Reflect.apply(r7, r9, [r10, r8]);
            r9 = r6[7];
            r7 = r9.get;
            r7 = Reflect.apply(r7, r9, [r10]);
            r8 = r9.delete;
            r8 = Reflect.apply(r8, r9, [r10]);
            if (r7 == r2) { block = 197; continue; }
            r8 = r7.controller;
            r7 = r8.abort;
            r7 = Reflect.apply(r7, r8, []);
          case 197:
            r4 = r4.size;
            if (r4 > r5) { block = 73; continue; }
          case 209:
            return r3;
        }
      }
    }, env);
  }

  // F28275
  function make28275(env) {
    return H.capture(function fn28275(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const fn_finish = make34737(scope);
      const value = env[0];
      const get_promise = value.promise;
      const get_then = get_promise.then;
      Reflect.apply(get_then, get_promise, [fn_finish, fn_finish]);
      return void 0;
    }, env);
  }

  // F28276
  function make28276(env) {
    return H.capture(function fn28276() {
      const value = env[1];
      const value2 = env[3];
      const get_signal = value2.signal;
      const value3 = env[5];
      const value4 = env[6];
      return value(get_signal, value3, value4);
    }, env);
  }

  // F28277
  function make28277(env) {
    return H.capture(function fn28277(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = env;
      r3 = env.p;
      r4 = r5[0];
      r6 = r5[4];
      r8 = r3[7];
      r7 = r8.get;
      r7 = Reflect.apply(r7, r8, [r4]);
      r1 = r7 === r6;
      if (r1) {
        r8 = r3[8];
        r7 = r8.get;
        r7 = Reflect.apply(r7, r8, [r4]);
        r6 = r6.generation;
        r1 = r7 === r6;
      }
      r2 = void 0;
      if (!(r1)) {
        return r2;
      }
      r7 = r3[5];
      r6 = r7.get;
      r8 = Reflect.apply(r6, r7, [r4]);
      if (!(r8 === r2)) {
        r6 = r7.delete;
        r6 = Reflect.apply(r6, r7, [r4]);
        r6 = r7.set;
        r6 = Reflect.apply(r6, r7, [r4, r8]);
      }
      r6 = r7.get;
      r6 = Reflect.apply(r6, r7, [r4]);
      r1 = null;
      if (!(!(r6 == r1))) {
        r6 = r5[2];
      }
      r5 = arg1;
      r11 = r3[0];
      r10 = r3[1];
      r8 = r10[2];
      r8 = Reflect.apply(r11, r2, [r8]);
      r12 = r8.mergeStepPages;
      r9 = r6.steps;
      r8 = r5.steps;
      r9 = Reflect.apply(r12, r2, [r9, r8]);
      r8 = r5.nextCursor;
      if (!(!(r8 == r1))) {
        r12 = r9.length;
        r0 = 0;
        if (!(r12 > r0)) {
          r6 = r6.cursor;
        } else {
          r10 = r10[2];
          r10 = Reflect.apply(r11, r2, [r10]);
          r11 = r10.stepCursorOf;
          r10 = r9[0];
          r6 = Reflect.apply(r11, r2, [r10]);
        }
        r8 = r6;
      }
      r6 = {steps: null, cursor: null, hasMore: null, count: null, bytes: null, loading: false, error: void 0};
      r6.steps = r9;
      r6.cursor = r8;
      r8 = r5.hasMore;
      r6.hasMore = r8;
      r8 = r5.count;
      r6.count = r8;
      r5 = r5.bytes;
      r6.bytes = r5;
      r5 = r7.delete;
      r5 = Reflect.apply(r5, r7, [r4]);
      r5 = r7.set;
      r5 = Reflect.apply(r5, r7, [r4, r6]);
      r3 = r3[9];
      r1 = Reflect.apply(r3, r2, [r4]);
      return r2;
    }, env);
  }

  // F28278
  function make28278(env) {
    return H.capture(function fn28278(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = env;
      r3 = env.p;
      r4 = r5[0];
      r6 = r5[4];
      r8 = r3[7];
      r7 = r8.get;
      r7 = Reflect.apply(r7, r8, [r4]);
      r0 = r7 === r6;
      if (r0) {
        r8 = r3[8];
        r7 = r8.get;
        r7 = Reflect.apply(r7, r8, [r4]);
        r6 = r6.generation;
        r0 = r7 === r6;
      }
      r1 = void 0;
      if (!(r0)) {
        return r1;
      }
      r7 = r3[5];
      r6 = r7.get;
      r8 = Reflect.apply(r6, r7, [r4]);
      if (!(r8 === r1)) {
        r6 = r7.delete;
        r6 = Reflect.apply(r6, r7, [r4]);
        r6 = r7.set;
        r6 = Reflect.apply(r6, r7, [r4, r8]);
      }
      r6 = r7.get;
      r8 = Reflect.apply(r6, r7, [r4]);
      r0 = null;
      if (!(!(r8 == r0))) {
        r8 = r5[2];
      }
      r9 = arg1;
      r0 = !r9;
      r0 = !r0;
      if (r0) {
        r0 = typeof r9 === "object";
      }
      if (r0) {
        r6 = r9.name;
        r5 = "AbortError";
        r0 = r6 === r5;
      }
      r5 = "";
      if (!(r0)) {
        r6 = globalThis;
        r10 = H.globalValue("Error");
        r0 = r9 instanceof r10;
        if (!(r0)) {
          r6 = H.globalValue("String");
          r6 = Reflect.apply(r6, r1, [r9]);
        } else {
          r6 = r9.message;
        }
        r5 = r6;
      }
      r6 = {};
      r12 = r6;
      r11 = r8;
      r8 = H.spread(r12, r11);
      r0 = false;
      H.own(r6, "loading", r0);
      if (!(r5)) {
        r5 = void 0;
      }
      H.own(r6, "error", r5);
      r5 = r7.delete;
      r5 = Reflect.apply(r5, r7, [r4]);
      r5 = r7.set;
      r5 = Reflect.apply(r5, r7, [r4, r6]);
      r3 = r3[9];
      r0 = Reflect.apply(r3, r1, [r4]);
      return r1;
    }, env);
  }

  // F28279
  function make28279(env) {
    return H.capture(function fn28279() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = env.p;
      r3 = r2[7];
      r4 = r3.get;
      r2 = r1[0];
      r4 = Reflect.apply(r4, r3, [r2]);
      r1 = r1[4];
      if (!(!(r4 === r1))) {
        r1 = r3.delete;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28280
  function make28280(env) {
    return H.capture(function fn28280() {
      return void 0;
    }, env);
  }

  // F28281
  function make28281(env) {
    return H.capture(function fn28281() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r2 = env.p;
      r4 = r2[6];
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

  // F28282
  function make28282(env) {
    return H.capture(function fn28282(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      return H.generator(make34738(scope));
    }, env);
  }

  // F28283
  function make28283(env) {
    return H.capture(function fn28283(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = 0;
      return H.generator(make34739(scope));
    }, env);
  }

  // F34737 · finish
  function make34737(env) {
    return H.capture(function finish() {
      const get_p = env.p;
      const value = get_p[0];
      const get_readers = value.readers;
      const value2 = get_readers - 1;
      value.readers = value2;
      const value3 = env[0];
      value3();
      return void 0;
    }, env);
  }

  // F34738 · ?anon_0_
  function make34738(env) {
    return H.capture(function fn34738(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 318; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 281; continue; }
              handler = 270;
              r2 = r4;
              r1[4] = r4;
              r5 = 1;
              if (r3 === r5) { block = 261; continue; }
              if (r3 === r4) { block = 242; continue; }
              r5 = env.p;
              r9 = r1[0];
              r14 = r1[1];
              r13 = r1[2];
              r8 = r5[7];
              r7 = r8.get;
              r8 = Reflect.apply(r7, r8, [r9]);
              if (r8) { block = 211; continue; }
              r7 = r5[10];
              r11 = void 0;
              r10 = Reflect.apply(r7, r11, [r9]);
              r1[3] = r10;
              r7 = null;
              if (!(r10 == r7)) { block = 128; continue; }
              r7 = r5[4];
              r7 = Reflect.apply(r7, r11, []);
              r1[3] = r7;
            case 128:
              handler = 270;
              r12 = r1[3];
              r7 = r12.hasMore;
              if (r7) { block = 160; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 160:
              handler = 270;
              r10 = r5[13];
              r7 = r5[14];
              r19 = void 0;
              r18 = r9;
              r17 = r14;
              r16 = r13;
              r15 = r12;
              r7 = Reflect.apply(r7, r19, [r18, r17, r16, r15]);
              r10 = Reflect.apply(r10, r11, [r9, r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r10;
              return r7;
            case 211:
              handler = 270;
              r7 = r5[13];
              r5 = void 0;
              r7 = Reflect.apply(r7, r5, [r9, r8]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 242:
              handler = 270;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 261:
              handler = 270;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 270:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 281:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 316; continue; }
              if (r3 === r4) { block = 304; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 304:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 316:
              handler = -1;
              throw r0;
            case 318:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F34739 · ?anon_0_
  function make34739(env) {
    return H.capture(function fn34739(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 239; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 202; continue; }
              handler = 191;
              r2 = r4;
              r1[3] = r4;
              r5 = 1;
              if (r3 === r5) { block = 182; continue; }
              if (r3 === r4) { block = 163; continue; }
              r5 = env.p;
              r10 = r1[0];
              r9 = r1[1];
              r8 = r1[2];
              r11 = r5[10];
              r7 = void 0;
              r13 = Reflect.apply(r11, r7, [r10]);
              r11 = null;
              r12 = r13 == r11;
              r11 = void 0;
              if (r12) { block = 102; continue; }
              r11 = r13.error;
            case 102:
              handler = 191;
              if (!r11) { block = 133; continue; }
              r12 = r5[11];
              r11 = {};
              r16 = r11;
              r15 = r13;
              r13 = H.spread(r16, r15);
              H.own(r11, "error", r7);
              r11 = Reflect.apply(r12, r7, [r10, r11]);
            case 133:
              handler = 191;
              r5 = r5[15];
              r7 = Reflect.apply(r5, r7, [r10, r9, r8]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 163:
              handler = 191;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 182:
              handler = 191;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 191:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 202:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 237; continue; }
              if (r3 === r4) { block = 225; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 225:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 237:
              handler = -1;
              throw r0;
            case 239:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  return make2661(void 0);
};
