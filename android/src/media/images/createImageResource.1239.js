// Metro 1239 · createImageResource
module.exports = function(H) {
  // F1240
  function make1240(env) {
    return H.capture(function module1239(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createImageResource = make9552(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F9552 · createImageResource
  function make9552(env) {
    return H.capture(function createImageResource(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_createImageIndex = value4.createImageIndex;
      const value5 = get_createImageIndex();
      scope[1] = value5;
      const global_Map = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[2] = value7;
      const global_Map2 = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map2, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[3] = value9;
      const global_Map3 = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map3, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[4] = value11;
      const value12 = {phase: "missing"};
      scope[5] = value12;
      scope[6] = make22037(scope);
      scope[7] = make22038(scope);
      scope[8] = make22039(scope);
      scope[9] = make22040(scope);
      const value13 = {key: null, peek: null, stateOf: null, revisionOf: null, subscribe: null, subscribeAll: null, retain: null, release: null, forget: null, forgetByUri: null, rearm: null, clear: null, clearAll: null, seed: null, ensure: null};
      const get_key = arg1.key;
      value13.key = get_key;
      value13.peek = make22041(scope);
      const get_stateOf = value5.stateOf;
      value13.stateOf = get_stateOf;
      const get_revisionOf = value5.revisionOf;
      value13.revisionOf = get_revisionOf;
      const get_subscribe = value5.subscribe;
      value13.subscribe = get_subscribe;
      const get_subscribeAll = value5.subscribeAll;
      value13.subscribeAll = get_subscribeAll;
      value13.retain = make22042(scope);
      value13.release = make22043(scope);
      value13.forget = make22044(scope);
      value13.forgetByUri = make22045(scope);
      value13.rearm = make22046(scope);
      value13.clear = make22047(scope);
      value13.clearAll = make22048(scope);
      value13.seed = make22049(scope);
      value13.ensure = make22050(scope);
      scope[10] = value13;
      return value13;
    }, env);
  }

  // F22037 · stopTimer
  function make22037(env) {
    return H.capture(function stopTimer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = env;
      r2 = r1[4];
      r1 = r2.get;
      r4 = Reflect.apply(r1, r2, [r3]);
      if (r4) {
        r1 = globalThis;
        r1 = H.globalValue("clearTimeout");
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r4]);
      }
      r1 = r2.delete;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22038 · detach
  function make22038(env) {
    return H.capture(function detach(arg1) {
    }, env);
  }

  // F22039 · join
  function make22039(env) {
    return H.capture(function join(arg1, arg2, arg3) {
    }, env);
  }

  // F22040 · publishReady
  function make22040(env) {
    return H.capture(function publishReady(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = H.scope(env);
              r5 = arg1;
              r1[0] = r5;
              r4 = arg2;
              r1[1] = r4;
              r9 = arg3;
              r2 = env.p;
              r7 = r2[0];
              r2 = r2[1];
              r3 = r2[4];
              r6 = void 0;
              r3 = Reflect.apply(r7, r6, [r3]);
              r3 = r3.markImageInUse;
              r3 = Reflect.apply(r3, r6, [r4]);
              r10 = r0[1];
              r8 = r10.set;
              r3 = r2[2];
              r3 = Reflect.apply(r7, r6, [r3]);
              r11 = r3.readyImageView;
              r3 = r0[0];
              r0 = r3.fallbackSize;
              r0 = Reflect.apply(r11, r6, [r4, r9, r0]);
              r0 = Reflect.apply(r8, r10, [r5, r0]);
              r8 = r2[2];
              r8 = Reflect.apply(r7, r6, [r8]);
              r8 = r8.validImageSize;
              r8 = Reflect.apply(r8, r6, [r9]);
              if (!r8) { block = 155; continue; }
              r11 = r3.rememberSize;
              r8 = null;
              if (r11 == r8) { block = 155; continue; }
              r10 = r9.width;
              r8 = r9.height;
              r8 = Reflect.apply(r11, r3, [r5, r10, r8]);
            case 155:
              handler = -1;
              r8 = r2[2];
              r8 = Reflect.apply(r7, r6, [r8]);
              r8 = r8.validImageSize;
              r8 = Reflect.apply(r8, r6, [r9]);
              if (r8) { block = 229; continue; }
              r2 = r2[5];
              r2 = Reflect.apply(r7, r6, [r2]);
              r2 = r2.isAnimatedImageUri;
              r2 = Reflect.apply(r2, r6, [r4]);
              if (r2) { block = 229; continue; }
              handler = 227;
              r2 = r3.measure;
              r6 = null;
              if (r2 == r6) { block = 225; continue; }
              r1 = make31449(r1);
              r1 = Reflect.apply(r2, r3, [r4, r5, r1]);
            case 225:
              handler = 227;
              block = 229; continue;
            case 227:
              handler = -1;
              r1 = caught;
            case 229:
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

  // F22041 · peek
  function make22041(env) {
    return H.capture(function peek(arg1, arg2) {
      const value = env[1];
      const get_peek = value.peek;
      const value2 = env[0];
      const get_key = value2.key;
      const value3 = Reflect.apply(get_key, value2, [arg1, arg2]);
      return Reflect.apply(get_peek, value, [value3]);
    }, env);
  }

  // F22042 · retain
  function make22042(env) {
    return H.capture(function retain(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r2 = env;
      r4 = r2[3];
      r3 = r4.set;
      r2 = r4.get;
      r2 = Reflect.apply(r2, r4, [r5]);
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = 0;
      }
      r0 = 1;
      r2 = r2 + r0;
      r2 = Reflect.apply(r3, r4, [r5, r2]);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F22043 · release
  function make22043(env) {
    return H.capture(function release(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r7 = arg1;
            r12 = r5[3];
            r6 = r12.get;
            r6 = Reflect.apply(r6, r12, [r7]);
            r4 = null;
            if (!(r6 == r4)) { block = 29; continue; }
            r6 = 1;
          case 29:
            r0 = 1;
            r1 = r6 - r0;
            r0 = 0;
            if (r0 < r1) { block = 54; continue; }
            r6 = r12.delete;
            r6 = Reflect.apply(r6, r12, [r7]);
            block = 65; continue;
          case 54:
            r6 = r12.set;
            r6 = Reflect.apply(r6, r12, [r7, r1]);
          case 65:
            r6 = r12.has;
            r6 = Reflect.apply(r6, r12, [r7]);
            if (r6) { block = 142; continue; }
            r6 = r5[6];
            if (typeof r6 === "function") { block = 100; continue; }
            r14 = "Trying to call a non-function";
            r6 = H.invalid(r14);
          case 100:
            r8 = r5[4];
            r6 = r8.get;
            r9 = Reflect.apply(r6, r8, [r7]);
            if (!r9) { block = 132; continue; }
            r6 = globalThis;
            r6 = H.globalValue("clearTimeout");
            r2 = void 0;
            r6 = Reflect.apply(r6, r2, [r9]);
          case 132:
            r6 = r8.delete;
            r6 = Reflect.apply(r6, r8, [r7]);
          case 142:
            r8 = arg2;
            r6 = r5[7];
            r3 = r8 == r4;
            r2 = void 0;
            r9 = void 0;
            if (r3) { block = 166; continue; }
            r9 = r8.keepStartedOnCancel;
          case 166:
            if (!(r9 == r4)) { block = 180; continue; }
            r8 = r5[0];
            r9 = r8.keepStartedOnRelease;
          case 180:
            if (typeof r6 === "function") { block = 198; continue; }
            r14 = "Trying to call a non-function";
            r6 = H.invalid(r14);
          case 198:
            if (!(r9 === r2)) { block = 218; continue; }
            r6 = r5[0];
            r6 = r6.keepStartedOnRelease;
            r3 = true;
            r9 = r6 === r3;
          case 218:
            r8 = r5[2];
            r6 = r8.get;
            r6 = Reflect.apply(r6, r8, [r7]);
            if (!r6) { block = 378; continue; }
            r10 = r6.detached;
            if (r10) { block = 378; continue; }
            r11 = r6.holders;
            r10 = r12.get;
            r10 = Reflect.apply(r10, r12, [r7]);
            if (!(r10 == r4)) { block = 272; continue; }
            r10 = 0;
          case 272:
            r10 = r11 + r10;
            if (r10 > r0) { block = 378; continue; }
            r10 = r6.started;
            if (!r10) { block = 292; continue; }
            if (r9) { block = 378; continue; }
          case 292:
            r4 = true;
            r6.detached = r4;
            r9 = env.p;
            r10 = r9[0];
            r9 = r9[1];
            r9 = r9[3];
            r9 = Reflect.apply(r10, r2, [r9]);
            r10 = r9.cancelFetchSlotWaiter;
            r9 = r6.waiter;
            r9 = Reflect.apply(r10, r2, [r9]);
            r9 = r6.abort;
            r6 = r9.abort;
            r6 = Reflect.apply(r6, r9, []);
            r6 = r8.delete;
            r6 = Reflect.apply(r6, r8, [r7]);
            r6 = r5[1];
            r5 = r6.forget;
            r5 = Reflect.apply(r5, r6, [r7]);
          case 378:
            return r2;
        }
      }
    }, env);
  }

  // F22044 · forget
  function make22044(env) {
    return H.capture(function forget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[6];
      if (!(typeof r2 === "function")) {
        r7 = "Trying to call a non-function";
        r2 = H.invalid(r7);
      }
      r3 = arg1;
      r4 = r1[4];
      r2 = r4.get;
      r5 = Reflect.apply(r2, r4, [r3]);
      if (r5) {
        r2 = globalThis;
        r2 = H.globalValue("clearTimeout");
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r5]);
      }
      r2 = r4.delete;
      r2 = Reflect.apply(r2, r4, [r3]);
      r4 = r1[2];
      r2 = r4.get;
      r2 = Reflect.apply(r2, r4, [r3]);
      if (r2) {
        r0 = true;
        r2.detached = r0;
        r5 = env.p;
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[3];
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r5]);
        r6 = r5.cancelFetchSlotWaiter;
        r5 = r2.waiter;
        r5 = Reflect.apply(r6, r0, [r5]);
        r5 = r2.abort;
        r2 = r5.abort;
        r2 = Reflect.apply(r2, r5, []);
        r2 = r4.delete;
        r2 = Reflect.apply(r2, r4, [r3]);
      }
      r2 = r1[1];
      r1 = r2.forget;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22045 · forgetByUri
  function make22045(env) {
    return H.capture(function forgetByUri(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r4 = arg1;
              r0 = void 0;
              r5 = void 0;
              r2 = r6[1];
              r1 = r2.keys;
              r1 = Reflect.apply(r1, r2, []);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = null;
            case 31:
              handler = -1;
              r7 = r3;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r7 = r2;
              if (r7 === r0) { block = 114; continue; }
              handler = 107;
              r5 = r9;
              r8 = r6[1];
              r7 = r8.stateOf;
              r8 = Reflect.apply(r7, r8, [r9]);
              r9 = r8 == r1;
              r7 = void 0;
              if (r9) { block = 83; continue; }
              r8 = r8.view;
              r7 = r8.uri;
            case 83:
              handler = 107;
              if (!(r7 === r4)) { block = 105; continue; }
              r9 = r6[10];
              r8 = r9.forget;
              r7 = r5;
              r7 = Reflect.apply(r8, r9, [r7]);
            case 105:
              handler = 107;
              block = 31; continue;
            case 107:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 114:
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

  // F22046 · rearm
  function make22046(env) {
    return H.capture(function rearm(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = arguments[1];
              r0 = void 0;
              if (!(r10 === r0)) { block = 11; continue; }
              r10 = false;
            case 11:
              handler = -1;
              r9 = env;
              r3 = arg1;
              r8 = void 0;
              r7 = void 0;
              if (r3) { block = 39; continue; }
              r2 = r9[1];
              r1 = r2.keys;
              r1 = Reflect.apply(r1, r2, []);
              block = 50; continue;
            case 39:
              handler = -1;
              r2 = [];
              r2[0] = r3;
              r1 = r2;
            case 50:
              handler = -1;
              r6 = r1;
              r2 = H.begin(r6);
              r5 = globalThis;
              r4 = env.p;
              r3 = "missing";
              r1 = null;
            case 67:
              handler = -1;
              r11 = r6;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r11 = r2;
              if (r11 === r0) { block = 249; continue; }
              handler = 242;
              r8 = r13;
              r12 = r9[1];
              r11 = r12.stateOf;
              r12 = Reflect.apply(r11, r12, [r13]);
              r7 = r12;
              r13 = r12 == r1;
              r11 = void 0;
              if (r13) { block = 125; continue; }
              r12 = r12.view;
              r11 = r12.phase;
            case 125:
              handler = 242;
              if (!(r11 === r3)) { block = 237; continue; }
              r11 = r7;
              r11 = r11.view;
              r11 = r11.retryAt;
              if (!(r11 === r0)) { block = 237; continue; }
              r11 = r7;
              r11 = r11.failedAt;
              if (r11 === r0) { block = 237; continue; }
              if (r10) { block = 219; continue; }
              r12 = H.globalValue("Date");
              r11 = r12.now;
              r12 = Reflect.apply(r11, r12, []);
              r11 = r7;
              r11 = r11.failedAt;
              r12 = r12 - r11;
              r13 = r4[0];
              r11 = r4[1];
              r11 = r11[2];
              r11 = Reflect.apply(r13, r0, [r11]);
              r11 = r11.IMAGE_REARM_DELAY_MS;
              if (!(r12 >= r11)) { block = 237; continue; }
            case 219:
              handler = 242;
              r13 = r9[10];
              r12 = r13.forget;
              r11 = r8;
              r11 = Reflect.apply(r12, r13, [r11]);
            case 237:
              handler = 242;
              block = 67; continue;
            case 242:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 249:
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

  // F22047 · clear
  function make22047(env) {
    return H.capture(function clear(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r3 = arg1;
              r0 = void 0;
              r4 = void 0;
              r1 = globalThis;
              r2 = H.globalValue("Set");
              r6 = r5[1];
              r1 = r6.keys;
              r10 = Reflect.apply(r1, r6, []);
              r1 = [];
              r9 = 0;
              r11 = r1;
              r9 = H.append(r11, r10, r9);
              r8 = r5[2];
              r6 = r8.keys;
              r10 = Reflect.apply(r6, r8, []);
              r11 = r1;
              r6 = H.append(r11, r10, r9);
              r7 = void 0;
              r12 = r7;
              r11 = r1;
              r6 = Reflect.construct(r2, [r11]);
              r1 = H.isObject(r6) ? r6 : r7;
              r2 = H.begin(r1);
            case 85:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 142; continue; }
              handler = 135;
              r4 = r7;
              r6 = r7.startsWith;
              r6 = Reflect.apply(r6, r7, [r3]);
              if (!r6) { block = 133; continue; }
              r8 = r5[10];
              r7 = r8.forget;
              r6 = r4;
              r6 = Reflect.apply(r7, r8, [r6]);
            case 133:
              handler = 135;
              block = 85; continue;
            case 135:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 142:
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

  // F22048 · clearAll
  function make22048(env) {
    return H.capture(function clearAll() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r2 = r3[10];
              r1 = r2.clear;
              r0 = "";
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r3[4];
              r0 = r1.keys;
              r0 = Reflect.apply(r0, r1, []);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 43:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 75; continue; }
              handler = 68;
              r4 = r3[6];
              r4 = Reflect.apply(r4, r0, [r5]);
              block = 43; continue;
            case 68:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 75:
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

  // F22049 · seed
  function make22049(env) {
    return H.capture(function seed(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r8 = arg1;
      r7 = arg2;
      r6 = r2[0];
      r3 = r6.key;
      r5 = Reflect.apply(r3, r6, [r8, r7]);
      r4 = r2[10];
      r3 = r4.forget;
      r3 = Reflect.apply(r3, r4, [r5]);
      r4 = r2[9];
      r2 = r6.size;
      r0 = null;
      r1 = r2 == r0;
      r0 = void 0;
      r3 = void 0;
      if (!(r1)) {
        r3 = Reflect.apply(r2, r6, [r8, r7]);
      }
      r2 = arg3;
      r2 = Reflect.apply(r4, r0, [r5, r2, r3]);
      return r0;
    }, env);
  }

  // F22050 · ensure
  function make22050(env) {
    return H.capture(function ensure(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.scope(env);
            r10 = arg1;
            r5[0] = r10;
            r9 = arg2;
            r5[1] = r9;
            r11 = arg3;
            r5[2] = r11;
            r8 = arguments[3];
            r1 = void 0;
            if (!(r8 === r1)) { block = 35; continue; }
            r8 = {};
          case 35:
            r4 = env;
            r5[3] = r8;
            r5[4] = r1;
            r5[5] = r1;
            r5[6] = r1;
            r7 = r4[0];
            r6 = r7.valid;
            r6 = Reflect.apply(r6, r7, [r10, r9, r11]);
            if (!r6) { block = 750; continue; }
            r11 = r8.signal;
            r2 = null;
            r3 = r11 == r2;
            r6 = void 0;
            if (r3) { block = 99; continue; }
            r6 = r11.aborted;
          case 99:
            if (r6) { block = 750; continue; }
            r6 = r7.key;
            r10 = Reflect.apply(r6, r7, [r10, r9]);
            r5[4] = r10;
            r13 = r4[2];
            r6 = r13.get;
            r7 = Reflect.apply(r6, r13, [r10]);
            if (!r7) { block = 304; continue; }
            r6 = r7.detached;
            if (r6) { block = 304; continue; }
            r6 = r4[8];
            if (typeof r6 === "function") { block = 174; continue; }
            r19 = "Trying to call a non-function";
            r6 = H.invalid(r19);
          case 174:
            r6 = H.scope(env);
            r6[0] = r10;
            r6[1] = r7;
            r6[2] = r8;
            r9 = r8.managed;
            if (r9) { block = 296; continue; }
            r9 = r8.signal;
            r6[3] = r9;
            r3 = r9 == r2;
            r11 = void 0;
            if (r3) { block = 222; continue; }
            r11 = r9.aborted;
          case 222:
            r9 = globalThis;
            if (r11) { block = 274; continue; }
            r11 = r7.holders;
            r0 = 1;
            r11 = r11 + r0;
            r7.holders = r11;
            r12 = H.globalValue("Promise");
            r11 = void 0;
            r19 = make31448(r6);
            r20 = r11;
            r6 = Reflect.construct(r12, [r19]);
            r6 = H.isObject(r6) ? r6 : r11;
            block = 302; continue;
          case 274:
            r12 = H.globalValue("Promise");
            r11 = r12.resolve;
            r9 = r4[5];
            r6 = Reflect.apply(r11, r12, [r9]);
            block = 302; continue;
          case 296:
            r6 = r7.promise;
          case 302:
            return r6;
          case 304:
            r14 = r4[1];
            r6 = r14.peek;
            r6 = Reflect.apply(r6, r14, [r10]);
            r11 = env.p;
            r9 = r11[0];
            r7 = r11[1];
            r7 = r7[2];
            r7 = Reflect.apply(r9, r1, [r7]);
            r7 = r7.canEnsureImage;
            r7 = Reflect.apply(r7, r1, [r6]);
            if (r7) { block = 373; continue; }
            r7 = globalThis;
            r9 = H.globalValue("Promise");
            r7 = r9.resolve;
            r7 = Reflect.apply(r7, r9, [r6]);
            return r7;
          case 373:
            r7 = r4[6];
            if (typeof r7 === "function") { block = 395; continue; }
            r19 = "Trying to call a non-function";
            r7 = H.invalid(r19);
          case 395:
            r9 = r4[4];
            r7 = r9.get;
            r12 = Reflect.apply(r7, r9, [r10]);
            if (!r12) { block = 425; continue; }
            r7 = globalThis;
            r7 = H.globalValue("clearTimeout");
            r7 = Reflect.apply(r7, r1, [r12]);
          case 425:
            r7 = r9.delete;
            r7 = Reflect.apply(r7, r9, [r10]);
            r3 = r6 == r2;
            r15 = void 0;
            if (r3) { block = 450; continue; }
            r15 = r6.attempts;
          case 450:
            if (!(r15 == r2)) { block = 456; continue; }
            r15 = 0;
          case 456:
            r5[5] = r15;
            r6 = {promise: null, waiter: null, abort: null, started: false, detached: false, holders: 0};
            r7 = globalThis;
            r16 = H.globalValue("Promise");
            r12 = r16.resolve;
            r9 = r4[5];
            r12 = Reflect.apply(r12, r16, [r9]);
            r6.promise = r12;
            r12 = {cancelled: false, resolve: null};
            r6.waiter = r12;
            r12 = H.globalValue("AbortController");
            r16 = void 0;
            r20 = r16;
            r12 = Reflect.construct(r12, []);
            r12 = H.isObject(r12) ? r12 : r16;
            r6.abort = r12;
            r5[6] = r6;
            r12 = r13.set;
            r12 = Reflect.apply(r12, r13, [r10, r6]);
            r13 = r14.set;
            r12 = {phase: "queued", attempts: null};
            r12.attempts = r15;
            r12 = Reflect.apply(r13, r14, [r10, r12]);
            r11 = r11[2];
            r11 = r11.default;
            r5 = make31450(r5);
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = Reflect.apply(r5, r1, []);
            r6.promise = r5;
            r5 = r4[8];
            if (typeof r5 === "function") { block = 626; continue; }
            r19 = "Trying to call a non-function";
            r5 = H.invalid(r19);
          case 626:
            r5 = H.scope(env);
            r5[0] = r10;
            r5[1] = r6;
            r5[2] = r8;
            r10 = r8.managed;
            if (r10) { block = 742; continue; }
            r10 = r8.signal;
            r5[3] = r10;
            r2 = r10 == r2;
            r8 = void 0;
            if (r2) { block = 674; continue; }
            r8 = r10.aborted;
          case 674:
            if (r8) { block = 724; continue; }
            r8 = r6.holders;
            r0 = 1;
            r8 = r8 + r0;
            r6.holders = r8;
            r10 = H.globalValue("Promise");
            r8 = void 0;
            r19 = make31448(r5);
            r20 = r8;
            r5 = Reflect.construct(r10, [r19]);
            r5 = H.isObject(r5) ? r5 : r8;
            block = 748; continue;
          case 724:
            r8 = H.globalValue("Promise");
            r7 = r8.resolve;
            r5 = Reflect.apply(r7, r8, [r9]);
            block = 748; continue;
          case 742:
            r5 = r6.promise;
          case 748:
            return r5;
          case 750:
            r5 = globalThis;
            r6 = H.globalValue("Promise");
            r5 = r6.resolve;
            r4 = r4[5];
            r4 = Reflect.apply(r5, r6, [r4]);
            return r4;
        }
      }
    }, env);
  }

  // F31448
  function make31448(env) {
    return H.capture(function fn31448(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r1 = H.scope(env);
      r3 = arg1;
      r1[0] = r3;
      r0 = false;
      r1[1] = r0;
      r7 = make36391(r1);
      r1[2] = r7;
      r6 = r2[3];
      r0 = null;
      if (!(r6 == r0)) {
        r5 = r6.addEventListener;
        r4 = "abort";
        r3 = {once: true};
        r3 = Reflect.apply(r5, r6, [r4, r7, r3]);
      }
      r4 = make36390(r1);
      r2 = r2[1];
      r3 = r2.promise;
      r2 = r3.then;
      r1 = make36392(r1);
      r1 = Reflect.apply(r2, r3, [r4, r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31449
  function make31449(env) {
    return H.capture(function fn31449(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r10 = arg1;
      r9 = arg2;
      r3 = env.p.p;
      r7 = r3[0];
      r3 = r3[1];
      r4 = r3[2];
      r0 = void 0;
      r4 = Reflect.apply(r7, r0, [r4]);
      r5 = r4.validImageSize;
      r4 = {width: null, height: null};
      r4.width = r10;
      r4.height = r9;
      r4 = Reflect.apply(r5, r0, [r4]);
      if (r4) {
        r8 = env;
        r4 = env.p;
        r6 = r4[1];
        r11 = r6.peek;
        r5 = r8[0];
        r12 = Reflect.apply(r11, r6, [r5]);
        r1 = null;
        r2 = r12 == r1;
        r11 = void 0;
        if (!(r2)) {
          r11 = r12.uri;
        }
        r8 = r8[1];
        if (!(!(r11 === r8))) {
          r11 = r4[0];
          r4 = r11.rememberSize;
          if (!(r4 == r1)) {
            r4 = Reflect.apply(r4, r11, [r5, r10, r9]);
          }
          r4 = r6.set;
          r3 = r3[2];
          r3 = Reflect.apply(r7, r0, [r3]);
          r7 = r3.readyImageView;
          r3 = {width: null, height: null};
          r3.width = r10;
          r3.height = r9;
          r3 = Reflect.apply(r7, r0, [r8, r3]);
          r3 = Reflect.apply(r4, r6, [r5, r3]);
          return r0;
        }
      }
      return r0;
    }, env);
  }

  // F31450
  function make31450(env) {
    return H.capture(function fn31450() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36393(scope));
    }, env);
  }

  // F36390 · finish
  function make36390(env) {
    return H.capture(function finish(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r2 = r3[1];
      if (!(r2)) {
        r2 = true;
        r3[1] = r2;
        r5 = env.p;
        r8 = r5[3];
        r2 = null;
        if (!(r8 == r2)) {
          r7 = r8.removeEventListener;
          r6 = r3[2];
          r4 = "abort";
          r4 = Reflect.apply(r7, r8, [r4, r6]);
        }
        r4 = arg1;
        r6 = r5[1];
        r5 = globalThis;
        r7 = H.globalValue("Math");
        r5 = r7.max;
        r8 = r6.holders;
        r0 = 1;
        r1 = r8 - r0;
        r0 = 0;
        r5 = Reflect.apply(r5, r7, [r0, r1]);
        r6.holders = r5;
        r3 = r3[0];
        r2 = void 0;
        r3 = Reflect.apply(r3, r2, [r4]);
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F36391 · onAbort
  function make36391(env) {
    return H.capture(function onAbort() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = env.p.p;
            r6 = r4[5];
            r2 = r5[1];
            if (r2) { block = 111; continue; }
            r2 = true;
            r5[1] = r2;
            r7 = env.p;
            r11 = r7[3];
            r2 = null;
            if (r11 == r2) { block = 56; continue; }
            r10 = r11.removeEventListener;
            r9 = r5[2];
            r8 = "abort";
            r8 = Reflect.apply(r10, r11, [r8, r9]);
          case 56:
            r8 = r7[1];
            r7 = globalThis;
            r9 = H.globalValue("Math");
            r7 = r9.max;
            r10 = r8.holders;
            r0 = 1;
            r1 = r10 - r0;
            r0 = 0;
            r7 = Reflect.apply(r7, r9, [r0, r1]);
            r8.holders = r7;
            r5 = r5[0];
            r2 = void 0;
            r5 = Reflect.apply(r5, r2, [r6]);
          case 111:
            r5 = r4[7];
            r7 = env.p;
            r6 = r7[0];
            r7 = r7[2];
            r8 = r7.keepStartedOnCancel;
            if (typeof r5 === "function") { block = 150; continue; }
            r13 = "Trying to call a non-function";
            r5 = H.invalid(r13);
          case 150:
            r2 = void 0;
            if (!(r8 === r2)) { block = 172; continue; }
            r5 = r4[0];
            r5 = r5.keepStartedOnRelease;
            r3 = true;
            r8 = r5 === r3;
          case 172:
            r7 = r4[2];
            r5 = r7.get;
            r5 = Reflect.apply(r5, r7, [r6]);
            if (!r5) { block = 341; continue; }
            r9 = r5.detached;
            if (r9) { block = 341; continue; }
            r10 = r5.holders;
            r11 = r4[3];
            r9 = r11.get;
            r9 = Reflect.apply(r9, r11, [r6]);
            r3 = null;
            if (!(r9 == r3)) { block = 232; continue; }
            r9 = 0;
          case 232:
            r9 = r10 + r9;
            r0 = 0;
            if (r9 > r0) { block = 341; continue; }
            r9 = r5.started;
            if (!r9) { block = 254; continue; }
            if (r8) { block = 341; continue; }
          case 254:
            r3 = true;
            r5.detached = r3;
            r8 = r4.p;
            r9 = r8[0];
            r8 = r8[1];
            r8 = r8[3];
            r8 = Reflect.apply(r9, r2, [r8]);
            r9 = r8.cancelFetchSlotWaiter;
            r8 = r5.waiter;
            r8 = Reflect.apply(r9, r2, [r8]);
            r8 = r5.abort;
            r5 = r8.abort;
            r5 = Reflect.apply(r5, r8, []);
            r5 = r7.delete;
            r5 = Reflect.apply(r5, r7, [r6]);
            r5 = r4[1];
            r4 = r5.forget;
            r4 = Reflect.apply(r4, r5, [r6]);
          case 341:
            return r2;
        }
      }
    }, env);
  }

  // F36392
  function make36392(env) {
    return H.capture(function fn36392() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r4 = env.p.p;
      r4 = r4[5];
      r2 = r3[1];
      if (!(r2)) {
        r2 = true;
        r3[1] = r2;
        r5 = env.p;
        r9 = r5[3];
        r2 = null;
        if (!(r9 == r2)) {
          r8 = r9.removeEventListener;
          r7 = r3[2];
          r6 = "abort";
          r6 = Reflect.apply(r8, r9, [r6, r7]);
        }
        r6 = r5[1];
        r5 = globalThis;
        r7 = H.globalValue("Math");
        r5 = r7.max;
        r8 = r6.holders;
        r0 = 1;
        r1 = r8 - r0;
        r0 = 0;
        r5 = Reflect.apply(r5, r7, [r0, r1]);
        r6.holders = r5;
        r3 = r3[0];
        r2 = void 0;
        r3 = Reflect.apply(r3, r2, [r4]);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F36393 · ?anon_0_
  function make36393(env) {
    return H.capture(function fn36393() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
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
              if (r0 === r4) { block = 2329; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = env.p;
              r15 = void 0;
              r14 = false;
              r13 = r16.p.p;
              r12 = globalThis;
              r11 = true;
              r10 = 4;
              r9 = null;
              r8 = "tooLarge";
              if (r18 === r7) { block = 2295; continue; }
            case 68:
              handler = 2247;
              r2 = r4;
              r1[5] = r4;
              r18 = r1[4];
              if (r17 === r18) { block = 2108; continue; }
              if (r5 === r18) { block = 1989; continue; }
              if (r4 === r18) { block = 1384; continue; }
              if (r7 === r18) { block = 809; continue; }
              if (r3 === r5) { block = 800; continue; }
              if (r3 === r4) { block = 671; continue; }
              r19 = r1[0];
              r18 = r1[1];
              r19[1] = r0;
              r18 = r18[6];
              r18 = r18.detached;
              if (r18) { block = 534; continue; }
              r18 = r1[0];
              r18 = r18[1];
              r18 = r8 in r18;
              if (r18) { block = 368; continue; }
              r19 = r1[0];
              r20 = r1[1];
              r18 = r20.p;
              r21 = r18[9];
              r20 = r20[4];
              r19 = r19[1];
              r19 = r19.uri;
              r25 = r18[0];
              r24 = r25.size;
              r22 = r24 == r9;
              r18 = void 0;
              if (r22) { block = 232; continue; }
              r22 = r1[1];
              r23 = r22[0];
              r22 = r22[1];
              r18 = Reflect.apply(r24, r25, [r23, r22]);
            case 232:
              handler = 2247;
              r19 = Reflect.apply(r21, r15, [r20, r19, r18]);
              r1[3] = r17;
              r18 = r1[0];
              r18 = r18[0];
              if (!r18) { block = 289; continue; }
              r18 = r1[1];
              r18 = r18.p.p;
              r20 = r18[0];
              r18 = r18[1];
              r18 = r18[3];
              r18 = Reflect.apply(r20, r15, [r18]);
              r18 = r18.releaseFetchSlot;
              r18 = Reflect.apply(r18, r15, []);
            case 289:
              handler = 2247;
              r18 = r1[1];
              r20 = r18.p;
              r22 = r20[2];
              r21 = r22.get;
              r20 = r18[4];
              r20 = Reflect.apply(r21, r22, [r20]);
              r18 = r18[6];
              if (!(r20 === r18)) { block = 349; continue; }
              r18 = r1[1];
              r20 = r18.p;
              r21 = r20[2];
              r20 = r21.delete;
              r18 = r18[4];
              r18 = Reflect.apply(r20, r21, [r18]);
            case 349:
              handler = 2247;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 368:
              handler = 2247;
              r18 = r1[1];
              r19 = r18.p;
              r21 = r19[1];
              r20 = r21.set;
              r19 = r18[4];
              r18 = {phase: "tooLarge"};
              r19 = Reflect.apply(r20, r21, [r19, r18]);
              r1[3] = r17;
              r18 = r1[0];
              r18 = r18[0];
              if (!r18) { block = 455; continue; }
              r18 = r1[1];
              r18 = r18.p.p;
              r20 = r18[0];
              r18 = r18[1];
              r18 = r18[3];
              r18 = Reflect.apply(r20, r15, [r18]);
              r18 = r18.releaseFetchSlot;
              r18 = Reflect.apply(r18, r15, []);
            case 455:
              handler = 2247;
              r18 = r1[1];
              r20 = r18.p;
              r22 = r20[2];
              r21 = r22.get;
              r20 = r18[4];
              r20 = Reflect.apply(r21, r22, [r20]);
              r18 = r18[6];
              if (!(r20 === r18)) { block = 515; continue; }
              r18 = r1[1];
              r20 = r18.p;
              r21 = r20[2];
              r20 = r21.delete;
              r18 = r18[4];
              r18 = Reflect.apply(r20, r21, [r18]);
            case 515:
              handler = 2247;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 534:
              handler = 2247;
              r18 = r1[1];
              r19 = r18.p;
              r19 = r19[5];
              r1[3] = r17;
              r20 = r1[0];
              r20 = r20[0];
              if (!r20) { block = 592; continue; }
              r18 = r18.p.p;
              r20 = r18[0];
              r18 = r18[1];
              r18 = r18[3];
              r18 = Reflect.apply(r20, r15, [r18]);
              r18 = r18.releaseFetchSlot;
              r18 = Reflect.apply(r18, r15, []);
            case 592:
              handler = 2247;
              r18 = r1[1];
              r20 = r18.p;
              r22 = r20[2];
              r21 = r22.get;
              r20 = r18[4];
              r20 = Reflect.apply(r21, r22, [r20]);
              r18 = r18[6];
              if (!(r20 === r18)) { block = 652; continue; }
              r18 = r1[1];
              r20 = r18.p;
              r21 = r20[2];
              r20 = r21.delete;
              r18 = r18[4];
              r18 = Reflect.apply(r20, r21, [r18]);
            case 652:
              handler = 2247;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 671:
              handler = 2247;
              r1[3] = r17;
              r18 = r1[0];
              r18 = r18[0];
              if (!r18) { block = 721; continue; }
              r18 = r1[1];
              r18 = r18.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[3];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.releaseFetchSlot;
              r18 = Reflect.apply(r18, r15, []);
            case 721:
              handler = 2247;
              r18 = r1[1];
              r19 = r18.p;
              r21 = r19[2];
              r20 = r21.get;
              r19 = r18[4];
              r19 = Reflect.apply(r20, r21, [r19]);
              r18 = r18[6];
              if (!(r19 === r18)) { block = 781; continue; }
              r18 = r1[1];
              r19 = r18.p;
              r20 = r19[2];
              r19 = r20.delete;
              r18 = r18[4];
              r18 = Reflect.apply(r19, r20, [r18]);
            case 781:
              handler = 2247;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 800:
              handler = 2247;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 809:
              handler = 2247;
              if (r3 === r5) { block = 1375; continue; }
              if (r3 === r4) { block = 1246; continue; }
              if (r0) { block = 966; continue; }
              r18 = r1[1];
              r19 = r18.p;
              r19 = r19[5];
              r1[3] = r17;
              r20 = r1[0];
              r20 = r20[0];
              if (!r20) { block = 887; continue; }
              r18 = r18.p.p;
              r20 = r18[0];
              r18 = r18[1];
              r18 = r18[3];
              r18 = Reflect.apply(r20, r15, [r18]);
              r18 = r18.releaseFetchSlot;
              r18 = Reflect.apply(r18, r15, []);
            case 887:
              handler = 2247;
              r18 = r1[1];
              r20 = r18.p;
              r22 = r20[2];
              r21 = r22.get;
              r20 = r18[4];
              r20 = Reflect.apply(r21, r22, [r20]);
              r18 = r18[6];
              if (!(r20 === r18)) { block = 947; continue; }
              r18 = r1[1];
              r20 = r18.p;
              r21 = r20[2];
              r20 = r21.delete;
              r18 = r18[4];
              r18 = Reflect.apply(r20, r21, [r18]);
            case 947:
              handler = 2247;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 966:
              handler = 2247;
              r19 = r1[0];
              r18 = r1[1];
              r19[0] = r11;
              r18 = r18[6];
              r20 = r18.detached;
              r18 = r1[1];
              r19 = r18.p;
              if (r20) { block = 1117; continue; }
              r20 = r18[6];
              r20.started = r11;
              r23 = r19[1];
              r22 = r23.set;
              r21 = r18[4];
              r20 = {phase: "fetching", attempts: null};
              r24 = r18[5];
              r20.attempts = r24;
              r20 = Reflect.apply(r22, r23, [r21, r20]);
              r25 = r19[0];
              r24 = r25.fetch;
              r30 = r18[0];
              r29 = r18[1];
              r28 = r18[2];
              r20 = r18[6];
              r20 = r20.abort;
              r27 = r20.signal;
              r31 = r25;
              r21 = Reflect.apply(r24, r31, [r30, r29, r28, r27]);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1117:
              handler = 2247;
              r19 = r19[5];
              r1[3] = r17;
              r20 = r1[0];
              r20 = r20[0];
              if (!r20) { block = 1167; continue; }
              r18 = r18.p.p;
              r20 = r18[0];
              r18 = r18[1];
              r18 = r18[3];
              r18 = Reflect.apply(r20, r15, [r18]);
              r18 = r18.releaseFetchSlot;
              r18 = Reflect.apply(r18, r15, []);
            case 1167:
              handler = 2247;
              r18 = r1[1];
              r20 = r18.p;
              r22 = r20[2];
              r21 = r22.get;
              r20 = r18[4];
              r20 = Reflect.apply(r21, r22, [r20]);
              r18 = r18[6];
              if (!(r20 === r18)) { block = 1227; continue; }
              r18 = r1[1];
              r20 = r18.p;
              r21 = r20[2];
              r20 = r21.delete;
              r18 = r18[4];
              r18 = Reflect.apply(r20, r21, [r18]);
            case 1227:
              handler = 2247;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 1246:
              handler = 2247;
              r1[3] = r17;
              r18 = r1[0];
              r18 = r18[0];
              if (!r18) { block = 1296; continue; }
              r18 = r1[1];
              r18 = r18.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[3];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.releaseFetchSlot;
              r18 = Reflect.apply(r18, r15, []);
            case 1296:
              handler = 2247;
              r18 = r1[1];
              r19 = r18.p;
              r21 = r19[2];
              r20 = r21.get;
              r19 = r18[4];
              r19 = Reflect.apply(r20, r21, [r19]);
              r18 = r18[6];
              if (!(r19 === r18)) { block = 1356; continue; }
              r18 = r1[1];
              r19 = r18.p;
              r20 = r19[2];
              r19 = r20.delete;
              r18 = r18[4];
              r18 = Reflect.apply(r19, r20, [r18]);
            case 1356:
              handler = 2247;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1375:
              handler = 2247;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1384:
              handler = 2247;
              r20 = r1[0];
              r18 = r1[1];
              r19 = r1[2];
              r6 = r19;
              r1[3] = r5;
              r20[4] = r19;
              r18 = r18[6];
              r18 = r18.detached;
              if (r18) { block = 1852; continue; }
              r19 = r1[0];
              r20 = r1[1];
              r22 = r20.p.p;
              r21 = r22[0];
              r18 = r22[1];
              r18 = r18[2];
              r18 = Reflect.apply(r21, r15, [r18]);
              r25 = r18.failedImageView;
              r18 = r20[5];
              r24 = r18 + r5;
              r21 = H.globalValue("Date");
              r18 = r21.now;
              r29 = Reflect.apply(r18, r21, []);
              r18 = r20[3];
              r21 = r18.autoRetry;
              r26 = r22[0];
              r22 = r22[1];
              r22 = r22[6];
              r22 = Reflect.apply(r26, r15, [r22]);
              r26 = r22.retryableDownloadError;
              r22 = r19[4];
              r27 = Reflect.apply(r26, r15, [r22]);
              r28 = r21 !== r14;
              r31 = void 0;
              r30 = r24;
              r21 = Reflect.apply(r25, r31, [r30, r29, r28, r27]);
              r19[2] = r21;
              r21 = r20.p;
              r23 = r21[1];
              r22 = r23.set;
              r21 = r20[4];
              r20 = r19[2];
              r24 = H.globalValue("Date");
              r19 = r24.now;
              r19 = Reflect.apply(r19, r24, []);
              r19 = Reflect.apply(r22, r23, [r21, r20, r19]);
              r18 = r18.autoRetry;
              if (!r18) { block = 1719; continue; }
              r18 = r1[0];
              r18 = r18[2];
              r18 = r18.retryAt;
              if (r18 === r15) { block = 1719; continue; }
              r18 = r1[0];
              r19 = r1[1];
              r22 = H.globalValue("setTimeout");
              r23 = H.globalValue("Math");
              r21 = r23.max;
              r20 = r18[2];
              r24 = r20.retryAt;
              r25 = H.globalValue("Date");
              r20 = r25.now;
              r20 = Reflect.apply(r20, r25, []);
              r20 = r24 - r20;
              r21 = Reflect.apply(r21, r23, [r17, r20]);
              r20 = r18.p;
              r20 = make38214(r20);
              r20 = Reflect.apply(r22, r15, [r20, r21]);
              r18[3] = r20;
              r20 = r19.p;
              r21 = r20[4];
              r20 = r21.set;
              r19 = r19[4];
              r18 = r18[3];
              r18 = Reflect.apply(r20, r21, [r19, r18]);
            case 1719:
              handler = 2247;
              r18 = r1[0];
              r19 = r18[2];
              r1[3] = r17;
              r18 = r18[0];
              if (!r18) { block = 1773; continue; }
              r18 = r1[1];
              r18 = r18.p.p;
              r20 = r18[0];
              r18 = r18[1];
              r18 = r18[3];
              r18 = Reflect.apply(r20, r15, [r18]);
              r18 = r18.releaseFetchSlot;
              r18 = Reflect.apply(r18, r15, []);
            case 1773:
              handler = 2247;
              r18 = r1[1];
              r20 = r18.p;
              r22 = r20[2];
              r21 = r22.get;
              r20 = r18[4];
              r20 = Reflect.apply(r21, r22, [r20]);
              r18 = r18[6];
              if (!(r20 === r18)) { block = 1833; continue; }
              r18 = r1[1];
              r20 = r18.p;
              r21 = r20[2];
              r20 = r21.delete;
              r18 = r18[4];
              r18 = Reflect.apply(r20, r21, [r18]);
            case 1833:
              handler = 2247;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 1852:
              handler = 2247;
              r18 = r1[1];
              r19 = r18.p;
              r19 = r19[5];
              r1[3] = r17;
              r20 = r1[0];
              r20 = r20[0];
              if (!r20) { block = 1910; continue; }
              r18 = r18.p.p;
              r20 = r18[0];
              r18 = r18[1];
              r18 = r18[3];
              r18 = Reflect.apply(r20, r15, [r18]);
              r18 = r18.releaseFetchSlot;
              r18 = Reflect.apply(r18, r15, []);
            case 1910:
              handler = 2247;
              r18 = r1[1];
              r20 = r18.p;
              r22 = r20[2];
              r21 = r22.get;
              r20 = r18[4];
              r20 = Reflect.apply(r21, r22, [r20]);
              r18 = r18[6];
              if (!(r20 === r18)) { block = 1970; continue; }
              r18 = r1[1];
              r20 = r18.p;
              r21 = r20[2];
              r20 = r21.delete;
              r18 = r18[4];
              r18 = Reflect.apply(r20, r21, [r18]);
            case 1970:
              handler = 2247;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 1989:
              handler = 2247;
              r19 = r1[0];
              r18 = r1[2];
              r6 = r18;
              r1[3] = r17;
              r19 = r19[0];
              if (!r19) { block = 2046; continue; }
              r19 = r1[1];
              r19 = r19.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[3];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.releaseFetchSlot;
              r19 = Reflect.apply(r19, r15, []);
            case 2046:
              handler = 2247;
              r19 = r1[1];
              r20 = r19.p;
              r22 = r20[2];
              r21 = r22.get;
              r20 = r19[4];
              r20 = Reflect.apply(r21, r22, [r20]);
              r19 = r19[6];
              if (!(r20 === r19)) { block = 2106; continue; }
              r19 = r1[1];
              r20 = r19.p;
              r21 = r20[2];
              r20 = r21.delete;
              r19 = r19[4];
              r19 = Reflect.apply(r20, r21, [r19]);
            case 2106:
              handler = 2247;
              throw r18;
            case 2108:
              handler = 2247;
              if (r3 === r5) { block = 2238; continue; }
              if (r3 === r4) { block = 2219; continue; }
              r1[1] = r16;
              r18 = H.scope(r16);
              r1[0] = r18;
              r18[1] = r15;
              r18[2] = r15;
              r18[3] = r15;
              r18[0] = r14;
              r1[3] = r4;
              r19 = r13[0];
              r18 = r13[1];
              r18 = r18[3];
              r18 = Reflect.apply(r19, r15, [r18]);
              r19 = r18.acquireFetchSlot;
              r18 = r16[6];
              r18 = r18.waiter;
              r19 = Reflect.apply(r19, r15, [r18]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 2219:
              handler = 2247;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 2238:
              handler = 2247;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 2247:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[2] = r18;
              r18 = r1[3];
              if (r17 === r18) { block = 2286; continue; }
              if (r5 === r18) { block = 2277; continue; }
              r1[4] = r4;
              block = 68; continue;
            case 2277:
              handler = -1;
              r1[4] = r5;
              block = 68; continue;
            case 2286:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 2295:
              handler = -1;
              if (r3 === r5) { block = 2327; continue; }
              if (r3 === r4) { block = 2315; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2315:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2327:
              handler = -1;
              throw r0;
            case 2329:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r30 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r30);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38214
  function make38214(env) {
    return H.capture(function fn38214() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[4];
      Reflect.apply(get_delete, value, [value2]);
      const value3 = get_p[10];
      const get_ensure = value3.ensure;
      const value4 = env[0];
      const value5 = env[1];
      const value6 = env[2];
      const value7 = env[3];
      Reflect.apply(get_ensure, value3, [value4, value5, value6, value7]);
      return void 0;
    }, env);
  }

  return make1240(void 0);
};
