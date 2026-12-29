// Metro 1843 · backgroundAudioEnabled
module.exports = function(H) {
  // F1844
  function make1844(env) {
    return H.capture(function module1843(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.backgroundAudioEnabled = make12830(scope);
      exports.backgroundAudioFor = make12832(scope);
      exports.captionTrackPayload = make12834(void 0);
      exports.resolveStartMs = make12833(void 0);
      exports.setBackgroundAudioEnabled = make12831(scope);
      scope[0] = true;
      return void 0;
    }, env);
  }

  // F12830 · backgroundAudioEnabled
  function make12830(env) {
    return H.capture(function backgroundAudioEnabled() {
      return env[0];
    }, env);
  }

  // F12831 · setBackgroundAudioEnabled
  function make12831(env) {
    return H.capture(function setBackgroundAudioEnabled(arg1) {
      env[0] = arg1;
      return void 0;
    }, env);
  }

  // F12832 · backgroundAudioFor
  function make12832(env) {
    return H.capture(function backgroundAudioFor(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = false;
      if (!(r1)) {
        r1 = env;
        r0 = r1[0];
      }
      return r0;
    }, env);
  }

  // F12833 · resolveStartMs
  function make12833(env) {
    return H.capture(function resolveStartMs(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r1 = void 0;
            if (r2 === r1) { block = 36; continue; }
            r3 = globalThis;
            r4 = H.globalValue("Number");
            r3 = r4.isFinite;
            r3 = Reflect.apply(r3, r4, [r2]);
            if (!r3) { block = 36; continue; }
            r0 = 0;
            if (r2 >= r0) { block = 74; continue; }
          case 36:
            r3 = arg2;
            if (r3 === r1) { block = 70; continue; }
            r4 = globalThis;
            r5 = H.globalValue("Number");
            r4 = r5.isFinite;
            r4 = Reflect.apply(r4, r5, [r3]);
            if (!r4) { block = 70; continue; }
            r0 = 0;
            if (r3 > r0) { block = 72; continue; }
          case 70:
            return r1;
          case 72:
            return r3;
          case 74:
            return r2;
        }
      }
    }, env);
  }

  // F12834 · captionTrackPayload
  function make12834(env) {
    return H.capture(function captionTrackPayload(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = void 0;
      if (!(r4 === r1)) {
        r2 = r4.length;
        r0 = 0;
        if (!(r2 === r0)) {
          r3 = r4.map;
          r2 = make24030(r1);
          r2 = Reflect.apply(r3, r4, [r2]);
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F24030
  function make24030(env) {
    return H.capture(function fn24030(arg1) {
      const value = {startMs: null, endMs: null, text: null};
      const get_startMs = arg1.startMs;
      value.startMs = get_startMs;
      const get_endMs = arg1.endMs;
      value.endMs = get_endMs;
      const get_text = arg1.text;
      value.text = get_text;
      return value;
    }, env);
  }

  return make1844(void 0);
};
