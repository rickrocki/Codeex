// Metro 1491 · ensureDraftsLoaded
module.exports = function(H) {
  // F1492
  function make1492(env) {
    return H.capture(function module1491(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[11] = make10732(scope);
      scope[12] = make10733(scope);
      scope[13] = make10734(scope);
      scope[14] = make10735(scope);
      const fn_ensureDraftsLoaded = make10736(scope);
      scope[15] = fn_ensureDraftsLoaded;
      scope[16] = make10739(scope);
      scope[17] = make10740(scope);
      scope[18] = make10742(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DRAFT_TTL_MS = void 0;
      exports.MAX_DRAFTS = void 0;
      exports.clearDraftsForDevice = make10741(scope);
      exports.ensureDraftsLoaded = fn_ensureDraftsLoaded;
      exports.getDrafts = make10737(scope);
      exports.saveDraftText = make10743(scope);
      exports.subscribeDrafts = make10738(scope);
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
      scope[2] = "dsh.mobile.session-drafts.v1";
      exports.MAX_DRAFTS = 100;
      scope[3] = 100;
      const get_0 = 2592000000.0;
      exports.DRAFT_TTL_MS = get_0;
      scope[4] = get_0;
      scope[5] = 500;
      scope[6] = null;
      scope[7] = null;
      scope[8] = null;
      const value8 = [];
      scope[9] = value8;
      const global_Set = H.globalValue("Set");
      const value9 = Reflect.construct(global_Set, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[10] = value10;
      return void 0;
    }, env);
  }

  // F10732 · notify
  function make10732(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[10];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F10733 · prune
  function make10733(env) {
    return H.capture(function prune(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arguments[1];
      r1 = void 0;
      if (!(!(r2 === r1))) {
        r3 = globalThis;
        r4 = H.globalValue("Date");
        r3 = r4.now;
        r2 = Reflect.apply(r3, r4, []);
      }
      r5 = env;
      r3 = H.scope(env);
      r7 = arg1;
      r3[0] = r2;
      r2 = globalThis;
      r6 = H.globalValue("Object");
      r4 = r6.entries;
      r6 = Reflect.apply(r4, r6, [r7]);
      r4 = r6.filter;
      r3 = make22761(r3);
      r6 = Reflect.apply(r4, r6, [r3]);
      r4 = r6.sort;
      r3 = make22762(r1);
      r4 = Reflect.apply(r4, r6, [r3]);
      r3 = r4.slice;
      r1 = r5[3];
      r0 = 0;
      r4 = Reflect.apply(r3, r4, [r0, r1]);
      r3 = H.globalValue("Object");
      r2 = r3.fromEntries;
      r2 = Reflect.apply(r2, r3, [r4]);
      return r2;
    }, env);
  }

  // F10734 · load
  function make10734(env) {
    return H.capture(function load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[14];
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

  // F10735 · _load
  function make10735(env) {
    return H.capture(function _load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22763(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[14] = r2;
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

  // F10736 · ensureDraftsLoaded
  function make10736(env) {
    return H.capture(function ensureDraftsLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = r3[6];
      if (!(r1)) {
        r1 = r3[7];
        if (!(r1)) {
          r2 = r3[13];
          r0 = void 0;
          r5 = Reflect.apply(r2, r0, []);
          r4 = r5.finally;
          r2 = make22764(r3);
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

  // F10737 · getDrafts
  function make10737(env) {
    return H.capture(function getDrafts() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[6];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = {};
      }
      return r1;
    }, env);
  }

  // F10738 · subscribeDrafts
  function make10738(env) {
    return H.capture(function subscribeDrafts(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[10];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make22765(scope);
    }, env);
  }

  // F10739 · scheduleFlush
  function make10739(env) {
    return H.capture(function scheduleFlush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[8];
      if (r2) {
        r2 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r2 = r3[8];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
      }
      r2 = globalThis;
      r4 = H.globalValue("setTimeout");
      r1 = r3[5];
      r0 = void 0;
      r2 = make22766(r3);
      r2 = Reflect.apply(r4, r0, [r2, r1]);
      r3[8] = r2;
      return r0;
    }, env);
  }

  // F10740 · flushDrafts
  function make10740(env) {
    return H.capture(function flushDrafts() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r8 = r3[6];
      if (!(r8)) {
        r1 = void 0;
        return r1;
      }
      r5 = H.scope(env);
      r4 = globalThis;
      r7 = H.globalValue("Date");
      r6 = r7.now;
      r6 = Reflect.apply(r6, r7, []);
      r5[0] = r6;
      r7 = H.globalValue("Object");
      r6 = r7.entries;
      r7 = Reflect.apply(r6, r7, [r8]);
      r6 = r7.filter;
      r5 = make22761(r5);
      r7 = Reflect.apply(r6, r7, [r5]);
      r6 = r7.sort;
      r1 = void 0;
      r5 = make22762(r1);
      r6 = Reflect.apply(r6, r7, [r5]);
      r5 = r6.slice;
      r2 = r3[3];
      r0 = 0;
      r7 = Reflect.apply(r5, r6, [r0, r2]);
      r6 = H.globalValue("Object");
      r5 = r6.fromEntries;
      r5 = Reflect.apply(r5, r6, [r7]);
      r3[6] = r5;
      r6 = H.globalValue("JSON");
      r5 = r6.stringify;
      r4 = r3[6];
      r6 = Reflect.apply(r5, r6, [r4]);
      r4 = r3[1];
      r5 = r4.default;
      r4 = r5.setItem;
      r3 = r3[2];
      r5 = Reflect.apply(r4, r5, [r3, r6]);
      r4 = r5.catch;
      r3 = make22767(r1);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r1;
    }, env);
  }

  // F10741 · clearDraftsForDevice
  function make10741(env) {
    return H.capture(function clearDraftsForDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[18];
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

  // F10742 · _clearDraftsForDevice
  function make10742(env) {
    return H.capture(function _clearDraftsForDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22768(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[18] = r2;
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

  // F10743 · saveDraftText
  function make10743(env) {
    return H.capture(function saveDraftText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r6 = arg2;
            r2 = r3[6];
            if (r2) { block = 111; continue; }
            r7 = r3[9];
            r4 = r7.push;
            r2 = {key: null, text: null};
            r2.key = r5;
            r2.text = r6;
            r2 = Reflect.apply(r4, r7, [r2]);
            r2 = r3[6];
            if (r2) { block = 90; continue; }
            r2 = r3[7];
            if (r2) { block = 107; continue; }
            r2 = r3[13];
            r0 = void 0;
            r7 = Reflect.apply(r2, r0, []);
            r4 = r7.finally;
            r2 = make22764(r3);
            r2 = Reflect.apply(r4, r7, [r2]);
            r3[7] = r2;
            block = 107; continue;
          case 90:
            r2 = globalThis;
            r4 = H.globalValue("Promise");
            r2 = r4.resolve;
            r2 = Reflect.apply(r2, r4, []);
          case 107:
            r0 = void 0;
            return r0;
          case 111:
            r2 = r6.trim;
            r2 = Reflect.apply(r2, r6, []);
            r4 = r3[6];
            if (r2) { block = 134; continue; }
            r0 = delete r4[r5];
            block = 169; continue;
          case 134:
            r2 = {text: null, at: null};
            r2.text = r6;
            r6 = globalThis;
            r7 = H.globalValue("Date");
            r6 = r7.now;
            r6 = Reflect.apply(r6, r7, []);
            r2.at = r6;
            r4[r5] = r2;
          case 169:
            r2 = r3[8];
            if (!r2) { block = 195; continue; }
            r2 = globalThis;
            r4 = H.globalValue("clearTimeout");
            r2 = r3[8];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
          case 195:
            r2 = globalThis;
            r4 = H.globalValue("setTimeout");
            r1 = r3[5];
            r0 = void 0;
            r2 = make22766(r3);
            r2 = Reflect.apply(r4, r0, [r2, r1]);
            r3[8] = r2;
            return r0;
        }
      }
    }, env);
  }

  // F22761
  function make22761(env) {
    return H.capture(function fn22761(arg1) {
      var r0, r1, r2, r3, r4, r5, step, caught;
      r3 = arg1;
      r1 = H.begin(r3);
      r0 = r3;
      step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
      r0 = r1;
      r5 = void 0;
      r0 = r0 === r5;
      r2 = void 0;
      if (!(r0)) {
        step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
        r3 = r1;
        r3 = r3 === r5;
        r2 = void 0;
        r0 = r3;
        if (!(r3)) {
          r2 = r4;
          r0 = r3;
        }
      }
      if (!(r0)) {
        r0 = r1;
        H.close(r0, false);
      }
      r0 = r2;
      if (r0) {
        r3 = r2.text;
        r0 = typeof r3 === "string";
      }
      if (r0) {
        r3 = env;
        r3 = r3[0];
        r2 = r2.at;
        r3 = r3 - r2;
        r2 = env.p;
        r2 = r2[4];
        r0 = r3 < r2;
      }
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  // F22762
  function make22762(env) {
    return H.capture(function fn22762(arg1, arg2) {
      const value = arg2[1];
      const get_at = value.at;
      const value2 = arg1[1];
      const get_at2 = value2.at;
      return get_at - get_at2;
    }, env);
  }

  // F22763
  function make22763(env) {
    return H.capture(function fn22763() {
      const scope = H.scope(env);
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      return H.generator(make31778(scope));
    }, env);
  }

  // F22764
  function make22764(env) {
    return H.capture(function fn22764() {
      env[7] = null;
      return void 0;
    }, env);
  }

  // F22765
  function make22765(env) {
    return H.capture(function fn22765() {
      const get_p = env.p;
      const value = get_p[10];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F22766
  function make22766(env) {
    return H.capture(function fn22766() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r1 = null;
      r3[8] = r1;
      r8 = r3[6];
      if (r8) {
        r5 = H.scope(env);
        r4 = globalThis;
        r7 = H.globalValue("Date");
        r6 = r7.now;
        r6 = Reflect.apply(r6, r7, []);
        r5[0] = r6;
        r7 = H.globalValue("Object");
        r6 = r7.entries;
        r7 = Reflect.apply(r6, r7, [r8]);
        r6 = r7.filter;
        r5 = make22761(r5);
        r7 = Reflect.apply(r6, r7, [r5]);
        r6 = r7.sort;
        r1 = void 0;
        r5 = make22762(r1);
        r6 = Reflect.apply(r6, r7, [r5]);
        r5 = r6.slice;
        r2 = r3[3];
        r0 = 0;
        r7 = Reflect.apply(r5, r6, [r0, r2]);
        r6 = H.globalValue("Object");
        r5 = r6.fromEntries;
        r5 = Reflect.apply(r5, r6, [r7]);
        r3[6] = r5;
        r6 = H.globalValue("JSON");
        r5 = r6.stringify;
        r4 = r3[6];
        r6 = Reflect.apply(r5, r6, [r4]);
        r4 = r3[1];
        r5 = r4.default;
        r4 = r5.setItem;
        r3 = r3[2];
        r5 = Reflect.apply(r4, r5, [r3, r6]);
        r4 = r5.catch;
        r3 = make22767(r1);
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F22767
  function make22767(env) {
    return H.capture(function fn22767() {
      return void 0;
    }, env);
  }

  // F22768
  function make22768(env) {
    return H.capture(function fn22768(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make31779(scope));
    }, env);
  }

  // F31778 · ?anon_0_
  function make31778(env) {
    return H.capture(function fn31778() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1113; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 4;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = globalThis;
              if (r14 === r7) { block = 1079; continue; }
            case 54:
              handler = 1018;
              r2 = r4;
              r1[11] = r4;
              r14 = r1[10];
              if (r12 === r14) { block = 885; continue; }
              if (r5 === r14) { block = 632; continue; }
              if (r4 === r14) { block = 127; continue; }
              if (r7 === r14) { block = 107; continue; }
              r14 = r1[8];
              r6 = r14;
              r1[9] = r12;
              r15 = r1[0];
              H.close(r15, true);
              throw r14;
            case 107:
              handler = 1018;
              r14 = r1[8];
              r6 = r14;
              r1[9] = r5;
              r15 = r1[2];
              H.close(r15, true);
              throw r14;
            case 127:
              handler = 1018;
              if (r3 === r5) { block = 623; continue; }
              if (r3 === r4) { block = 600; continue; }
              r14 = r1[6];
              r14[0] = r0;
              r16 = r14[0];
              r15 = null;
              if (!r16) { block = 178; continue; }
              r17 = H.globalValue("JSON");
              r16 = r17.parse;
              r14 = r14[0];
              r15 = Reflect.apply(r16, r17, [r14]);
            case 178:
              handler = 1018;
              r14 = r1[6];
              r14[1] = r15;
              r15 = {};
              r14[2] = r15;
              r15 = r14[1];
              if (!r15) { block = 569; continue; }
              r15 = r14[1];
              if (!(typeof r15 === "object")) { block = 569; continue; }
              r16 = H.globalValue("Array");
              r15 = r16.isArray;
              r14 = r14[1];
              r14 = Reflect.apply(r15, r16, [r14]);
              if (r14) { block = 569; continue; }
              r14 = r1[6];
              r16 = H.globalValue("Object");
              r15 = r16.entries;
              r14 = r14[1];
              r14 = Reflect.apply(r15, r16, [r14]);
              r1[3] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[3] = r15;
              r1[2] = r14;
            case 282:
              handler = 1018;
              r15 = r1[3];
              r14 = r1[2];
              step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
              r1[2] = r14;
              if (r14 === r10) { block = 569; continue; }
              r1[9] = r4;
              r1[4] = r15;
              r14 = r15;
              r16 = H.begin(r14);
              r1[4] = r14;
              r1[5] = r10;
              r15 = r16;
              step = H.next(r15); if (step) { r14 = step.value; } else { r15 = r14 = void 0; };
              r18 = r15;
              r15 = r18 === r10;
              if (r15) { block = 348; continue; }
              r1[5] = r14;
            case 348:
              handler = 1018;
              r16 = r1[6];
              r14 = r1[5];
              r16[3] = r14;
              r1[5] = r10;
              r14 = r18;
              if (r15) { block = 404; continue; }
              r17 = r1[4];
              r16 = r18;
              step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
              r17 = r16 === r10;
              r15 = r17;
              r14 = r16;
              if (r17) { block = 404; continue; }
              r1[5] = r18;
              r15 = r17;
              r14 = r16;
            case 404:
              handler = 1018;
              r17 = r1[6];
              r16 = r1[5];
              r17[4] = r16;
              if (r15) { block = 422; continue; }
              H.close(r14, false);
            case 422:
              handler = 1018;
              r14 = r1[6];
              r15 = r14[4];
              if (!r15) { block = 560; continue; }
              r15 = r14[4];
              if (!(typeof r15 === "object")) { block = 560; continue; }
              r15 = r14[4];
              r14[5] = r15;
              r14 = r14[5];
              r14 = r14.text;
              if (!(typeof r14 === "string")) { block = 551; continue; }
              r14 = r1[6];
              r14 = r14[5];
              r14 = r14.at;
              if (!(typeof r14 === "number")) { block = 551; continue; }
              r17 = r1[6];
              r16 = r17[2];
              r15 = r17[3];
              r14 = {text: null, at: null};
              r18 = r17[5];
              r18 = r18.text;
              r14.text = r18;
              r17 = r17[5];
              r17 = r17.at;
              r14.at = r17;
              r16[r15] = r14;
              r1[9] = r5;
              block = 282; continue;
            case 551:
              handler = 1018;
              r1[9] = r5;
              block = 282; continue;
            case 560:
              handler = 1018;
              r1[9] = r5;
              block = 282; continue;
            case 569:
              handler = 1018;
              r14 = r1[6];
              r15 = r1[7];
              r16 = r15[12];
              r14 = r14[2];
              r14 = Reflect.apply(r16, r10, [r14]);
              r15[6] = r14;
              r1[9] = r12;
              block = 646; continue;
            case 600:
              handler = 1018;
              r1[9] = r12;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 623:
              handler = 1018;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 632:
              handler = 1018;
              r15 = r1[7];
              r1[9] = r12;
              r14 = {};
              r15[6] = r14;
            case 646:
              handler = 1018;
              r14 = r1[7];
              r15 = r14[9];
              r14 = r15.splice;
              r14 = Reflect.apply(r14, r15, [r12]);
              r1[1] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[1] = r15;
              r1[0] = r14;
            case 683:
              handler = 1018;
              r15 = r1[1];
              r14 = r1[0];
              step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
              r1[0] = r14;
              if (r14 === r10) { block = 812; continue; }
              r14 = r1[6];
              r1[9] = r7;
              r14[6] = r15;
              r14 = r14[6];
              r15 = r14.text;
              r14 = r15.trim;
              r14 = Reflect.apply(r14, r15, []);
              r17 = r1[6];
              r15 = r1[7];
              r16 = r15[6];
              r15 = r17[6];
              r15 = r15.key;
              if (r14) { block = 764; continue; }
              r14 = delete r16[r15];
              block = 806; continue;
            case 764:
              handler = 1018;
              r14 = {text: null, at: null};
              r17 = r17[6];
              r17 = r17.text;
              r14.text = r17;
              r18 = H.globalValue("Date");
              r17 = r18.now;
              r17 = Reflect.apply(r17, r18, []);
              r14.at = r17;
              r16[r15] = r14;
            case 806:
              handler = 1018;
              r1[9] = r12;
              block = 683; continue;
            case 812:
              handler = 1018;
              r14 = r1[7];
              r16 = r14[12];
              r15 = r14[6];
              r15 = Reflect.apply(r16, r10, [r15]);
              r14[6] = r15;
              r15 = r14[11];
              r15 = Reflect.apply(r15, r10, []);
              r14 = r14[9];
              r14 = r14.length;
              if (!(r14 === r12)) { block = 866; continue; }
              r14 = r1[7];
              r14 = r14[16];
              r14 = Reflect.apply(r14, r10, []);
            case 866:
              handler = 1018;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 885:
              handler = 1018;
              if (r3 === r5) { block = 1009; continue; }
              if (r3 === r4) { block = 990; continue; }
              r1[7] = r11;
              r14 = H.scope(null);
              r1[6] = r14;
              r14[0] = r10;
              r14[1] = r10;
              r14[2] = r10;
              r14[3] = r10;
              r14[4] = r10;
              r14[5] = r10;
              r14[6] = r10;
              r1[9] = r5;
              r14 = r11[1];
              r16 = r14.default;
              r15 = r16.getItem;
              r14 = r11[2];
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 990:
              handler = 1018;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 1009:
              handler = 1018;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1018:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[8] = r14;
              r14 = r1[9];
              if (r12 === r14) { block = 1070; continue; }
              if (r5 === r14) { block = 1061; continue; }
              if (r4 === r14) { block = 1052; continue; }
              r1[10] = r13;
              block = 54; continue;
            case 1052:
              handler = -1;
              r1[10] = r7;
              block = 54; continue;
            case 1061:
              handler = -1;
              r1[10] = r5;
              block = 54; continue;
            case 1070:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1079:
              handler = -1;
              if (r3 === r5) { block = 1111; continue; }
              if (r3 === r4) { block = 1099; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1099:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1111:
              handler = -1;
              throw r0;
            case 1113:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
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

  // F31779 · ?anon_0_
  function make31779(env) {
    return H.capture(function fn31779(arg1) {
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
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 635; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r16 = 0;
              r15 = void 0;
              r5 = 1;
              r14 = env.p;
              r13 = globalThis;
              r12 = null;
              r11 = true;
              r10 = ":";
              r9 = "";
              r8 = false;
              if (r17 === r7) { block = 601; continue; }
            case 65:
              handler = 566;
              r2 = r4;
              r1[9] = r4;
              r17 = r1[8];
              if (r16 === r17) { block = 423; continue; }
              if (r5 === r17) { block = 107; continue; }
              r17 = r1[6];
              r6 = r17;
              r1[7] = r16;
              r18 = r1[2];
              H.close(r18, true);
              throw r17;
            case 107:
              handler = 566;
              if (r3 === r5) { block = 414; continue; }
              if (r3 === r4) { block = 395; continue; }
              r18 = r1[4];
              r17 = r1[5];
              r20 = r18[0];
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r19 = Reflect.apply(r19, r9, [r20, r10]);
              r18[1] = r19;
              r18[2] = r8;
              r19 = H.globalValue("Object");
              r18 = r19.keys;
              r17 = r17[6];
              r1[1] = r17;
              if (!(r17 == r12)) { block = 187; continue; }
              r17 = {};
              r1[1] = r17;
            case 187:
              handler = 566;
              r17 = r1[1];
              r17 = Reflect.apply(r18, r19, [r17]);
              r1[3] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[3] = r18;
              r1[2] = r17;
            case 214:
              handler = 566;
              r18 = r1[3];
              r17 = r1[2];
              step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
              r1[2] = r17;
              if (r17 === r15) { block = 304; continue; }
              r17 = r1[4];
              r1[7] = r5;
              r17[3] = r18;
              r19 = r17[3];
              r18 = r19.startsWith;
              r17 = r17[1];
              r17 = Reflect.apply(r18, r19, [r17]);
              if (r17) { block = 273; continue; }
              r1[7] = r16;
              block = 214; continue;
            case 273:
              handler = 566;
              r17 = r1[4];
              r18 = r1[5];
              r19 = r18[6];
              r18 = r17[3];
              r18 = delete r19[r18];
              r17[2] = r11;
              r1[7] = r16;
              block = 214; continue;
            case 304:
              handler = 566;
              r17 = r1[4];
              r17 = r17[2];
              if (r17) { block = 334; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 334:
              handler = 566;
              r17 = r1[5];
              r18 = r17[8];
              if (!r18) { block = 364; continue; }
              r19 = H.globalValue("clearTimeout");
              r18 = r17[8];
              r18 = Reflect.apply(r19, r15, [r18]);
              r17[8] = r12;
            case 364:
              handler = 566;
              r17 = r1[5];
              r17 = r17[17];
              r17 = Reflect.apply(r17, r15, []);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 395:
              handler = 566;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 414:
              handler = 566;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 423:
              handler = 566;
              if (r3 === r5) { block = 557; continue; }
              if (r3 === r4) { block = 538; continue; }
              r1[5] = r14;
              r18 = H.scope(null);
              r1[4] = r18;
              r19 = r1[0];
              r18[0] = r15;
              r18[1] = r15;
              r18[2] = r15;
              r18[3] = r15;
              r17 = r19.trim;
              r17 = Reflect.apply(r17, r19, []);
              r18[0] = r17;
              if (r17) { block = 503; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 503:
              handler = 566;
              r17 = r14[15];
              r18 = Reflect.apply(r17, r15, []);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 538:
              handler = 566;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 557:
              handler = 566;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 566:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[6] = r17;
              r17 = r1[7];
              if (r16 === r17) { block = 592; continue; }
              r1[8] = r4;
              block = 65; continue;
            case 592:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 601:
              handler = -1;
              if (r3 === r5) { block = 633; continue; }
              if (r3 === r4) { block = 621; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 621:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 633:
              handler = -1;
              throw r0;
            case 635:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  return make1492(void 0);
};
