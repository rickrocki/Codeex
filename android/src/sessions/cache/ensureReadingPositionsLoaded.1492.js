// Metro 1492 · ensureReadingPositionsLoaded
module.exports = function(H) {
  // F1493
  function make1493(env) {
    return H.capture(function module1492(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[13] = make10745(void 0);
      scope[14] = make10746(scope);
      scope[15] = make10747(scope);
      scope[16] = make10748(scope);
      scope[17] = make10749(scope);
      const fn_ensureReadingPositionsLoaded = make10750(scope);
      scope[18] = fn_ensureReadingPositionsLoaded;
      scope[19] = make10752(scope);
      scope[20] = make10753(scope);
      scope[21] = make10754(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearReadingPositionsForDevice = make10756(scope);
      exports.ensureReadingPositionsLoaded = fn_ensureReadingPositionsLoaded;
      exports.peekReadingSpot = make10751(scope);
      exports.readingSpotKey = make10744(void 0);
      exports.rememberReadingSpot = make10755(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      scope[2] = "dsh.mobile.reading-pos.v1";
      scope[3] = 512;
      scope[4] = 800;
      scope[5] = 2000;
      scope[6] = null;
      scope[7] = null;
      const global_Set = H.globalValue("Set");
      const value8 = Reflect.construct(global_Set, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[8] = value9;
      scope[9] = null;
      scope[10] = 0;
      scope[11] = 0;
      scope[12] = false;
      return void 0;
    }, env);
  }

  // F10744 · readingSpotKey
  function make10744(env) {
    return H.capture(function readingSpotKey(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg1;
      if (!(r5)) {
        r5 = "default";
      }
      r8 = arg2;
      r6 = arg3;
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = ":";
      r11 = "";
      r10 = r5;
      r9 = r1;
      r7 = r1;
      r0 = Reflect.apply(r2, r11, [r10, r9, r8, r7, r6]);
      return r0;
    }, env);
  }

  // F10745 · readSpot
  function make10745(env) {
    return H.capture(function readSpot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      if (r3) {
        if (!(!(typeof r3 === "object"))) {
          r2 = globalThis;
          r5 = H.globalValue("Array");
          r4 = r5.isArray;
          r4 = Reflect.apply(r4, r5, [r3]);
          if (!(r4)) {
            r4 = r3.block;
            r3 = r3.at;
            if (!(!(typeof r4 === "number"))) {
              r6 = H.globalValue("Number");
              r5 = r6.isFinite;
              r5 = Reflect.apply(r5, r6, [r4]);
              if (r5) {
                r0 = 0;
                if (!(r4 < r0)) {
                  if (!(!(typeof r3 === "number"))) {
                    r5 = H.globalValue("Number");
                    r2 = r5.isFinite;
                    r2 = Reflect.apply(r2, r5, [r3]);
                    if (r2) {
                      if (!(r3 <= r0)) {
                        r2 = {block: null, at: null};
                        r2.block = r4;
                        r2.at = r3;
                        return r2;
                      }
                    }
                  }
                  r1 = null;
                  return r1;
                }
              }
            }
            r1 = null;
            return r1;
          }
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F10746 · trim
  function make10746(env) {
    return H.capture(function trim(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(null);
              r0 = arg1;
              r1[0] = r0;
              r2 = globalThis;
              r3 = H.globalValue("Object");
              r2 = r3.keys;
              r4 = Reflect.apply(r2, r3, [r0]);
              r3 = r4.length;
              r2 = env;
              r2 = r2[3];
              if (r3 <= r2) { block = 122; continue; }
              r3 = r4.sort;
              r1 = make22769(r1);
              r1 = Reflect.apply(r3, r4, [r1]);
              r3 = r4.slice;
              r1 = r4.length;
              r2 = r1 - r2;
              r1 = 0;
              r1 = Reflect.apply(r3, r4, [r1, r2]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 92:
              handler = -1;
              r4 = r3;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r1) { block = 120; continue; }
              handler = 113;
              r4 = delete r0[r4];
              block = 92; continue;
            case 113:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 120:
              handler = -1;
              return r0;
            case 122:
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

  // F10747 · parse
  function make10747(env) {
    return H.capture(function parse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r8 = arg1;
              r2 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = void 0;
              r0 = {};
              if (!r8) { block = 214; continue; }
              if (!(typeof r8 === "object")) { block = 214; continue; }
              r3 = globalThis;
              r9 = H.globalValue("Array");
              r4 = r9.isArray;
              r4 = Reflect.apply(r4, r9, [r8]);
              if (r4) { block = 214; continue; }
              r4 = H.globalValue("Object");
              r3 = r4.entries;
              r8 = Reflect.apply(r3, r4, [r8]);
              r3 = r8;
              r4 = H.begin(r3);
            case 76:
              handler = -1;
              r8 = r3;
              step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
              r8 = r4;
              if (r8 === r2) { block = 203; continue; }
              handler = 196;
              r11 = r9;
              r8 = H.begin(r11);
              r9 = r11;
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r9 = r8;
              r9 = r9 === r2;
              r10 = void 0;
              if (r9) { block = 118; continue; }
              r10 = r12;
            case 118:
              handler = 196;
              r7 = r10;
              r10 = void 0;
              if (r9) { block = 151; continue; }
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r11 = r8;
              r11 = r11 === r2;
              r10 = void 0;
              r9 = r11;
              if (r11) { block = 151; continue; }
              r10 = r12;
              r9 = r11;
            case 151:
              handler = 196;
              r6 = r10;
              if (r9) { block = 160; continue; }
              H.close(r8, false);
            case 160:
              handler = 196;
              r9 = r1[13];
              r8 = r6;
              r8 = Reflect.apply(r9, r2, [r8]);
              r5 = r8;
              if (!r8) { block = 194; continue; }
              r8 = r7;
              if (!r8) { block = 194; continue; }
              r9 = r7;
              r8 = r5;
              r0[r9] = r8;
            case 194:
              handler = 196;
              block = 76; continue;
            case 196:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 203:
              handler = -1;
              r1 = r1[14];
              r1 = Reflect.apply(r1, r2, [r0]);
              return r0;
            case 214:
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

  // F10748 · load
  function make10748(env) {
    return H.capture(function load() {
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

  // F10749 · _load
  function make10749(env) {
    return H.capture(function _load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22770(r4);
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

  // F10750 · ensureReadingPositionsLoaded
  function make10750(env) {
    return H.capture(function ensureReadingPositionsLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = r3[6];
      if (!(r1)) {
        r1 = r3[7];
        if (!(r1)) {
          r2 = r3[16];
          r0 = void 0;
          r5 = Reflect.apply(r2, r0, []);
          r4 = r5.finally;
          r2 = make22771(r3);
          r2 = Reflect.apply(r4, r5, [r2]);
          r3[7] = r2;
          r1 = r2;
        }
        return r1;
      }
      r1 = globalThis;
      r2 = H.globalValue("Promise");
      r1 = r2.resolve;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F10751 · peekReadingSpot
  function make10751(env) {
    return H.capture(function peekReadingSpot(arg1) {
      var r0, r1, r2, r3;
      r0 = env;
      r2 = r0[6];
      r0 = null;
      if (!(r2)) {
        return r0;
      }
      r1 = arg1;
      r2 = r2[r1];
      r0 = null;
      if (r2) {
        r1 = {block: null, at: null};
        r3 = r2.block;
        r1.block = r3;
        r2 = r2.at;
        r1.at = r2;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F10752 · flush
  function make10752(env) {
    return H.capture(function flush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[20];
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

  // F10753 · _flush
  function make10753(env) {
    return H.capture(function _flush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22772(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[20] = r2;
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

  // F10754 · scheduleFlush
  function make10754(env) {
    return H.capture(function scheduleFlush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r5 = globalThis;
      r7 = H.globalValue("Date");
      r6 = r7.now;
      r6 = Reflect.apply(r6, r7, []);
      r4[11] = r6;
      r6 = r4[9];
      r3 = null;
      if (!(!(r6 === r3))) {
        r7 = H.globalValue("Date");
        r6 = r7.now;
        r7 = Reflect.apply(r6, r7, []);
        r6 = r4[11];
        r3 = r4[4];
        r6 = r6 + r3;
        r0 = r6 - r7;
        r6 = r4[10];
        r3 = r4[5];
        r6 = r6 + r3;
        r1 = r6 - r7;
        r7 = H.globalValue("setTimeout");
        r6 = H.globalValue("Math");
        r5 = r6.max;
        r2 = 50;
        r6 = Reflect.apply(r5, r6, [r2, r0, r1]);
        r3 = void 0;
        r5 = make22773(r4);
        r5 = Reflect.apply(r7, r3, [r5, r6]);
        r4[9] = r5;
        r4 = r5.unref;
        if (!(!(typeof r4 === "function"))) {
          r4 = r5.unref;
          r4 = Reflect.apply(r4, r5, []);
        }
        return r3;
      }
      r3 = void 0;
      return r3;
    }, env);
  }

  // F10755 · rememberReadingSpot
  function make10755(env) {
    return H.capture(function rememberReadingSpot(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arguments[2];
              r0 = void 0;
              if (!(r5 === r0)) { block = 26; continue; }
              r1 = globalThis;
              r2 = H.globalValue("Date");
              r1 = r2.now;
              r5 = Reflect.apply(r1, r2, []);
            case 26:
              handler = -1;
              r4 = arg1;
              r8 = void 0;
              if (r4) { block = 36; continue; }
              return r0;
            case 36:
              handler = -1;
              r10 = arg2;
              if (!(typeof r10 === "number")) { block = 293; continue; }
              r6 = globalThis;
              r2 = H.globalValue("Number");
              r1 = r2.isFinite;
              r1 = Reflect.apply(r1, r2, [r10]);
              if (!r1) { block = 293; continue; }
              r7 = 0;
              if (r10 < r7) { block = 293; continue; }
              r1 = env;
              r9 = r1[8];
              r2 = r9;
              r3 = H.begin(r2);
            case 93:
              handler = -1;
              r9 = r2;
              step = H.next(r3); if (step) { r11 = step.value; } else { r3 = r11 = void 0; };
              r9 = r3;
              if (r9 === r0) { block = 149; continue; }
              handler = 142;
              r8 = r11;
              r9 = r4.startsWith;
              r9 = Reflect.apply(r9, r4, [r11]);
              if (!r9) { block = 140; continue; }
              r12 = r1[8];
              r11 = r12.delete;
              r9 = r8;
              r9 = Reflect.apply(r11, r12, [r9]);
            case 140:
              handler = 142;
              block = 93; continue;
            case 142:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 149:
              handler = -1;
              r3 = r1[6];
              r2 = null;
              if (!(r3 == r2)) { block = 161; continue; }
              r3 = {};
            case 161:
              handler = -1;
              r2 = {};
              r14 = r2;
              r13 = r3;
              r3 = H.spread(r14, r13);
              r3 = r2[r4];
              if (!r3) { block = 190; continue; }
              r3 = r3.block;
              if (r3 === r10) { block = 291; continue; }
            case 190:
              handler = -1;
              r3 = {block: null, at: null};
              r9 = H.globalValue("Math");
              r8 = r9.round;
              r8 = Reflect.apply(r8, r9, [r10]);
              r3.block = r8;
              r9 = H.globalValue("Number");
              r8 = r9.isFinite;
              r8 = Reflect.apply(r8, r9, [r5]);
              if (!r8) { block = 239; continue; }
              if (r5 > r7) { block = 254; continue; }
            case 239:
              handler = -1;
              r7 = H.globalValue("Date");
              r6 = r7.now;
              r5 = Reflect.apply(r6, r7, []);
            case 254:
              handler = -1;
              r3.at = r5;
              r2[r4] = r3;
              r3 = r1[14];
              r3 = Reflect.apply(r3, r0, [r2]);
              r1[6] = r2;
              r2 = true;
              r1[12] = r2;
              r1 = r1[21];
              r1 = Reflect.apply(r1, r0, []);
              return r0;
            case 291:
              handler = -1;
              return r0;
            case 293:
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

  // F10756 · clearReadingPositionsForDevice
  function make10756(env) {
    return H.capture(function clearReadingPositionsForDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = arg1;
              r0 = void 0;
              r4 = void 0;
              r8 = void 0;
              if (r7) { block = 14; continue; }
              return r0;
            case 14:
              handler = -1;
              r1 = env;
              r2 = globalThis;
              r3 = H.globalValue("HermesInternal");
              r6 = r3.concat;
              r5 = ":";
              r3 = "";
              r7 = Reflect.apply(r6, r3, [r7, r5]);
              r5 = r1[8];
              r3 = r5.add;
              r3 = Reflect.apply(r3, r5, [r7]);
              r5 = r1[6];
              if (r5) { block = 75; continue; }
              r3 = r1[18];
              r3 = Reflect.apply(r3, r0, []);
              return r0;
            case 75:
              handler = -1;
              r4 = false;
              r3 = {};
              r12 = r3;
              r11 = r5;
              r5 = H.spread(r12, r11);
              r5 = H.globalValue("Object");
              r2 = r5.keys;
              r2 = Reflect.apply(r2, r5, [r3]);
              r5 = r2;
              r6 = H.begin(r5);
              r2 = true;
            case 113:
              handler = -1;
              r9 = r5;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              if (r9 === r0) { block = 164; continue; }
              handler = 157;
              r8 = r10;
              r9 = r10.startsWith;
              r9 = Reflect.apply(r9, r10, [r7]);
              if (r9) { block = 145; continue; }
              block = 113; continue;
            case 145:
              handler = 157;
              r9 = r8;
              r9 = delete r3[r9];
              r4 = true;
              block = 113; continue;
            case 157:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 164:
              handler = -1;
              if (r4) { block = 169; continue; }
              return r0;
            case 169:
              handler = -1;
              r1[6] = r3;
              r1[12] = r2;
              r1 = r1[21];
              r1 = Reflect.apply(r1, r0, []);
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

  // F22769
  function make22769(env) {
    return H.capture(function fn22769(arg1, arg2) {
      const value = env[0];
      const value2 = value[arg1];
      const get_at = value2.at;
      const value3 = value[arg2];
      const get_at2 = value3.at;
      return get_at - get_at2;
    }, env);
  }

  // F22770
  function make22770(env) {
    return H.capture(function fn22770() {
      const scope = H.scope(env);
      scope[13] = 0;
      scope[14] = 0;
      scope[12] = 0;
      return H.generator(make31780(scope));
    }, env);
  }

  // F22771
  function make22771(env) {
    return H.capture(function fn22771() {
      env[7] = null;
      return void 0;
    }, env);
  }

  // F22772
  function make22772(env) {
    return H.capture(function fn22772() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make31781(scope));
    }, env);
  }

  // F22773
  function make22773(env) {
    return H.capture(function fn22773() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r3 = null;
      r5[9] = r3;
      r6 = globalThis;
      r8 = H.globalValue("Date");
      r7 = r8.now;
      r8 = Reflect.apply(r7, r8, []);
      r7 = r5[11];
      r7 = r8 - r7;
      r3 = r5[4];
      if (!(r7 < r3)) {
        r7 = r5[19];
        r4 = void 0;
        r7 = Reflect.apply(r7, r4, []);
        return r4;
      }
      r8 = H.globalValue("Date");
      r7 = r8.now;
      r8 = Reflect.apply(r7, r8, []);
      r7 = r5[11];
      r7 = r7 + r3;
      r0 = r7 - r8;
      r7 = r5[10];
      r3 = r5[5];
      r7 = r7 + r3;
      r1 = r7 - r8;
      r8 = H.globalValue("setTimeout");
      r7 = H.globalValue("Math");
      r6 = r7.max;
      r2 = 50;
      r7 = Reflect.apply(r6, r7, [r2, r0, r1]);
      r3 = void 0;
      r6 = make22773(r5);
      r6 = Reflect.apply(r8, r3, [r6, r7]);
      r5[9] = r6;
      r5 = r6.unref;
      if (!(!(typeof r5 === "function"))) {
        r5 = r6.unref;
        r5 = Reflect.apply(r5, r6, []);
      }
      return r3;
    }, env);
  }

  // F31780 · ?anon_0_
  function make31780(env) {
    return H.capture(function fn31780() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[14];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1081; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 4;
              r14 = 5;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = true;
              r9 = globalThis;
              r8 = null;
              if (r16 === r7) { block = 1047; continue; }
            case 61:
              handler = 973;
              r2 = r4;
              r1[14] = r4;
              r16 = r1[13];
              if (r13 === r16) { block = 827; continue; }
              if (r5 === r16) { block = 262; continue; }
              if (r4 === r16) { block = 158; continue; }
              if (r7 === r16) { block = 138; continue; }
              if (r15 === r16) { block = 118; continue; }
              r16 = r1[11];
              r6 = r16;
              r1[12] = r7;
              r17 = r1[7];
              H.close(r17, true);
              throw r16;
            case 118:
              handler = 973;
              r16 = r1[11];
              r6 = r16;
              r1[12] = r13;
              r17 = r1[3];
              H.close(r17, true);
              throw r16;
            case 138:
              handler = 973;
              r16 = r1[11];
              r6 = r16;
              r1[12] = r13;
              r17 = r1[1];
              H.close(r17, true);
              throw r16;
            case 158:
              handler = 973;
              if (r3 === r5) { block = 253; continue; }
              if (r3 === r4) { block = 230; continue; }
              r17 = r1[9];
              r16 = r1[10];
              r17[1] = r0;
              r18 = r16[15];
              r19 = r17[1];
              r16 = null;
              if (!r19) { block = 211; continue; }
              r20 = H.globalValue("JSON");
              r19 = r20.parse;
              r17 = r17[1];
              r16 = Reflect.apply(r19, r20, [r17]);
            case 211:
              handler = 973;
              r17 = r1[9];
              r16 = Reflect.apply(r18, r11, [r16]);
              r17[0] = r16;
              r1[12] = r13;
              block = 276; continue;
            case 230:
              handler = 973;
              r1[12] = r13;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 253:
              handler = 973;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 262:
              handler = 973;
              r17 = r1[9];
              r1[12] = r13;
              r16 = {};
              r17[0] = r16;
            case 276:
              handler = 973;
              r16 = r1[10];
              r16 = r16[6];
              r1[0] = r16;
              if (!(r16 == r8)) { block = 298; continue; }
              r16 = {};
              r1[0] = r16;
            case 298:
              handler = 973;
              r16 = r1[9];
              r17 = r1[0];
              r16[2] = r17;
              r17 = {};
              r21 = r16[0];
              r22 = r17;
              r18 = H.spread(r22, r21);
              r16[3] = r17;
              r18 = H.globalValue("Object");
              r17 = r18.entries;
              r16 = r16[2];
              r16 = Reflect.apply(r17, r18, [r16]);
              r1[2] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[2] = r17;
              r1[1] = r16;
            case 365:
              handler = 973;
              r17 = r1[2];
              r16 = r1[1];
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r1[1] = r16;
              if (r16 === r11) { block = 587; continue; }
              r1[12] = r4;
              r1[5] = r17;
              r16 = r17;
              r18 = H.begin(r16);
              r1[5] = r16;
              r1[6] = r11;
              r17 = r18;
              step = H.next(r17); if (step) { r16 = step.value; } else { r17 = r16 = void 0; };
              r20 = r17;
              r17 = r20 === r11;
              if (r17) { block = 431; continue; }
              r1[6] = r16;
            case 431:
              handler = 973;
              r18 = r1[9];
              r16 = r1[6];
              r18[4] = r16;
              r1[6] = r11;
              r16 = r20;
              if (r17) { block = 487; continue; }
              r19 = r1[5];
              r18 = r20;
              step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
              r19 = r18 === r11;
              r17 = r19;
              r16 = r18;
              if (r19) { block = 487; continue; }
              r1[6] = r20;
              r17 = r19;
              r16 = r18;
            case 487:
              handler = 973;
              r19 = r1[9];
              r18 = r1[6];
              r19[5] = r18;
              if (r17) { block = 505; continue; }
              H.close(r16, false);
            case 505:
              handler = 973;
              r16 = r1[9];
              r18 = r16[3];
              r17 = r16[4];
              r17 = r18[r17];
              r16[6] = r17;
              r16 = r16[6];
              if (!r16) { block = 558; continue; }
              r16 = r1[9];
              r17 = r16[5];
              r17 = r17.at;
              r16 = r16[6];
              r16 = r16.at;
              if (!(r17 >= r16)) { block = 578; continue; }
            case 558:
              handler = 973;
              r16 = r1[9];
              r18 = r16[3];
              r17 = r16[4];
              r16 = r16[5];
              r18[r17] = r16;
            case 578:
              handler = 973;
              r1[12] = r13;
              block = 365; continue;
            case 587:
              handler = 973;
              r16 = r1[10];
              r16 = r16[8];
              r1[4] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[4] = r17;
              r1[3] = r16;
            case 613:
              handler = 973;
              r17 = r1[4];
              r16 = r1[3];
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r1[3] = r16;
              if (r16 === r11) { block = 771; continue; }
              r16 = r1[9];
              r1[12] = r7;
              r16[7] = r17;
              r18 = H.globalValue("Object");
              r17 = r18.keys;
              r16 = r16[3];
              r16 = Reflect.apply(r17, r18, [r16]);
              r1[8] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[8] = r17;
              r1[7] = r16;
            case 686:
              handler = 973;
              r17 = r1[8];
              r16 = r1[7];
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r1[7] = r16;
              if (r16 === r11) { block = 762; continue; }
              r16 = r1[9];
              r1[12] = r15;
              r16[8] = r17;
              r18 = r16[8];
              r17 = r18.startsWith;
              r16 = r16[7];
              r16 = Reflect.apply(r17, r18, [r16]);
              if (!r16) { block = 756; continue; }
              r16 = r1[9];
              r17 = r16[3];
              r16 = r16[8];
              r16 = delete r17[r16];
            case 756:
              handler = 973;
              r1[12] = r7;
              block = 686; continue;
            case 762:
              handler = 973;
              r1[12] = r13;
              block = 613; continue;
            case 771:
              handler = 973;
              r17 = r1[9];
              r16 = r1[10];
              r18 = r16[14];
              r17 = r17[3];
              r18 = Reflect.apply(r18, r11, [r17]);
              r16[6] = r17;
              r16[12] = r10;
              r16 = r16[21];
              r16 = Reflect.apply(r16, r11, []);
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 827:
              handler = 973;
              if (r3 === r5) { block = 964; continue; }
              if (r3 === r4) { block = 945; continue; }
              r1[10] = r12;
              r17 = H.scope(null);
              r1[9] = r17;
              r17[1] = r11;
              r17[2] = r11;
              r17[3] = r11;
              r17[4] = r11;
              r17[5] = r11;
              r17[6] = r11;
              r17[7] = r11;
              r17[8] = r11;
              r16 = {};
              r17[0] = r16;
              r1[12] = r5;
              r16 = r12[1];
              r18 = r16.default;
              r17 = r18.getItem;
              r16 = r12[2];
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[13] = r4;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 945:
              handler = 973;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 964:
              handler = 973;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 973:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[11] = r16;
              r16 = r1[12];
              if (r13 === r16) { block = 1038; continue; }
              if (r5 === r16) { block = 1029; continue; }
              if (r4 === r16) { block = 1020; continue; }
              if (r7 === r16) { block = 1011; continue; }
              r1[13] = r14;
              block = 61; continue;
            case 1011:
              handler = -1;
              r1[13] = r15;
              block = 61; continue;
            case 1020:
              handler = -1;
              r1[13] = r7;
              block = 61; continue;
            case 1029:
              handler = -1;
              r1[13] = r5;
              block = 61; continue;
            case 1038:
              handler = -1;
              r2 = r7;
              r1[14] = r7;
              throw r6;
            case 1047:
              handler = -1;
              if (r3 === r5) { block = 1079; continue; }
              if (r3 === r4) { block = 1067; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1067:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1079:
              handler = -1;
              throw r0;
            case 1081:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[14] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31781 · ?anon_0_
  function make31781(env) {
    return H.capture(function fn31781() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 389; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = false;
              r10 = globalThis;
              r9 = env.p;
              r8 = true;
              if (r6 === r7) { block = 355; continue; }
            case 53:
              handler = 327;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r12 === r6) { block = 149; continue; }
              if (r5 === r6) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (r3 === r4) { block = 86; continue; }
              r1[2] = r12;
              block = 130; continue;
            case 86:
              handler = 327;
              r1[2] = r12;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 109:
              handler = 327;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 118:
              handler = 327;
              r6 = r1[0];
              r1[2] = r12;
              r6[12] = r8;
            case 130:
              handler = 327;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 149:
              handler = 327;
              if (r3 === r5) { block = 318; continue; }
              if (r3 === r4) { block = 299; continue; }
              r1[0] = r9;
              r6 = r9[12];
              if (!r6) { block = 181; continue; }
              r6 = r9[6];
              if (r6) { block = 200; continue; }
            case 181:
              handler = 327;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 200:
              handler = 327;
              r9[12] = r11;
              r13 = H.globalValue("Date");
              r6 = r13.now;
              r6 = Reflect.apply(r6, r13, []);
              r9[10] = r6;
              r1[2] = r5;
              r6 = r9[1];
              r15 = r6.default;
              r14 = r15.setItem;
              r13 = r9[2];
              r17 = H.globalValue("JSON");
              r16 = r17.stringify;
              r6 = r9[6];
              r6 = Reflect.apply(r16, r17, [r6]);
              r13 = Reflect.apply(r14, r15, [r13, r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 299:
              handler = 327;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 318:
              handler = 327;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 327:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 346; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 346:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 355:
              handler = -1;
              if (r3 === r5) { block = 387; continue; }
              if (r3 === r4) { block = 375; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 375:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 387:
              handler = -1;
              throw r0;
            case 389:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  return make1493(void 0);
};
