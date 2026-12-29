// Metro 2416 · composerDraftStore
module.exports = function(H) {
  // F2417
  function make2417(env) {
    return H.capture(function module2416(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make16692(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.applyLateDraft = make16697(scope);
      exports.draftKeyOf = make16691(void 0);
      exports.draftTextOf = make16693(scope);
      exports.initializeDraft = make16694(scope);
      exports.subscribeDraft = make16698(scope);
      exports.updateDraft = make16696(scope);
      exports.writeDraft = make16695(scope);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      const global_Map2 = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[1] = value5;
      scope[2] = "";
      return void 0;
    }, env);
  }

  // F16691 · draftKeyOf
  function make16691(env) {
    return H.capture(function draftKeyOf(arg1, arg2) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, ":", arg2]);
    }, env);
  }

  // F16692 · notify
  function make16692(env) {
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
              r2 = r0[1];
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

  // F16693 · draftTextOf
  function make16693(env) {
    return H.capture(function draftTextOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r5 = r3[0];
      r4 = r5.get;
      r2 = arg1;
      r4 = Reflect.apply(r4, r5, [r2]);
      r0 = null;
      r1 = r4 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r4.text;
      }
      if (!(!(r2 == r0))) {
        r2 = r3[2];
      }
      return r2;
    }, env);
  }

  // F16694 · initializeDraft
  function make16694(env) {
    return H.capture(function initializeDraft(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      if (r4) {
        r5 = arg2;
        if (r5) {
          r1 = env;
          r3 = r1[0];
          r1 = r3.has;
          r1 = Reflect.apply(r1, r3, [r4]);
          if (!(r1)) {
            r2 = r3.set;
            r1 = {text: null, touched: false, filled: null};
            r1.text = r5;
            r1.filled = r5;
            r1 = Reflect.apply(r2, r3, [r4, r1]);
            r0 = void 0;
            return r0;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F16695 · writeDraft
  function make16695(env) {
    return H.capture(function writeDraft(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      if (!(r4)) {
        r0 = void 0;
        return r0;
      }
      r3 = env;
      r7 = r3[0];
      r2 = r7.get;
      r2 = Reflect.apply(r2, r7, [r4]);
      if (!(r2)) {
        r5 = {text: "", touched: false, filled: null};
        r6 = r7.set;
        r6 = Reflect.apply(r6, r7, [r4, r5]);
        r2 = r5;
      }
      r5 = arg2;
      r6 = r2.text;
      if (!(r6 === r5)) {
        r2.text = r5;
        r0 = true;
        r2.touched = r0;
        r3 = r3[3];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r4]);
        return r0;
      }
      r0 = true;
      r2.touched = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F16696 · updateDraft
  function make16696(env) {
    return H.capture(function updateDraft(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r2 = env;
      r7 = r2[0];
      r4 = r7.get;
      r5 = Reflect.apply(r4, r7, [r3]);
      if (!(r5)) {
        r4 = {text: "", touched: false, filled: null};
        r6 = r7.set;
        r6 = Reflect.apply(r6, r7, [r3, r4]);
        r5 = r4;
      }
      r6 = arg2;
      r4 = r5.text;
      r0 = void 0;
      r4 = Reflect.apply(r6, r0, [r4]);
      r1 = true;
      r5.touched = r1;
      r6 = r5.text;
      if (!(r4 === r6)) {
        r5.text = r4;
        r2 = r2[3];
        r1 = Reflect.apply(r2, r0, [r3]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F16697 · applyLateDraft
  function make16697(env) {
    return H.capture(function applyLateDraft(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            if (!r3) { block = 12; continue; }
            r5 = arg2;
            if (r5) { block = 16; continue; }
          case 12:
            r0 = void 0;
            return r0;
          case 16:
            r2 = env;
            r8 = r2[0];
            r4 = r8.get;
            r4 = Reflect.apply(r4, r8, [r3]);
            if (r4) { block = 60; continue; }
            r6 = {text: "", touched: false, filled: null};
            r7 = r8.set;
            r7 = Reflect.apply(r7, r8, [r3, r6]);
            r4 = r6;
          case 60:
            r6 = r4.touched;
            if (r6) { block = 118; continue; }
            r6 = r4.filled;
            if (r6 === r5) { block = 114; continue; }
            r4.filled = r5;
            r6 = r4.text;
            r0 = void 0;
            if (r6) { block = 112; continue; }
            r4.text = r5;
            r2 = r2[3];
            r1 = Reflect.apply(r2, r0, [r3]);
            return r0;
          case 112:
            return r0;
          case 114:
            r0 = void 0;
            return r0;
          case 118:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F16698 · subscribeDraft
  function make16698(env) {
    return H.capture(function subscribeDraft(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = H.scope(env);
      r7 = arg1;
      r1[0] = r7;
      r4 = arg2;
      r1[1] = r4;
      if (!(r7)) {
        r0 = void 0;
        r2 = make27220(r0);
        return r2;
      }
      r2 = env;
      r6 = r2[1];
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
      r1 = make27221(r1);
      return r1;
    }, env);
  }

  // F27220
  function make27220(env) {
    return H.capture(function fn27220() {
      return void 0;
    }, env);
  }

  // F27221
  function make27221(env) {
    return H.capture(function fn27221() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r2 = env.p;
      r4 = r2[1];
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

  return make2417(void 0);
};
