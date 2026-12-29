// Metro 2604 · extensionCardOverrides
module.exports = function(H) {
  // F2605
  function make2605(env) {
    return H.capture(function module2604(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[4] = make17595(scope);
      const fn_extensionCardOverrides = make17597(scope);
      scope[5] = fn_extensionCardOverrides;
      const fn_replaceExtensionCards = make17599(scope);
      scope[7] = fn_replaceExtensionCards;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.applyCardOverride = make17598(void 0);
      exports.extensionCardOverrides = fn_extensionCardOverrides;
      exports.noteCardOverride = make17600(scope);
      exports.refreshExtensionCards = make17601(scope);
      exports.replaceExtensionCards = fn_replaceExtensionCards;
      exports.resetExtensionCardsForTest = make17602(scope);
      exports.subscribeExtensionCards = make17596(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[1] = value6;
      const global_Set = H.globalValue("Set");
      const value7 = Reflect.construct(global_Set, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[2] = value8;
      const global_Map2 = H.globalValue("Map");
      const value9 = Reflect.construct(global_Map2, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[3] = value10;
      const global_Map3 = H.globalValue("Map");
      const value11 = Reflect.construct(global_Map3, []);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[6] = value12;
      return void 0;
    }, env);
  }

  // F17595 · publish
  function make17595(env) {
    return H.capture(function publish() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[2];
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

  // F17596 · subscribeExtensionCards
  function make17596(env) {
    return H.capture(function subscribeExtensionCards(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make28020(scope);
    }, env);
  }

  // F17597 · extensionCardOverrides
  function make17597(env) {
    return H.capture(function extensionCardOverrides(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = arg1;
      if (!(r4)) {
        r1 = r2[6];
        return r1;
      }
      r3 = r2[1];
      r1 = r3.get;
      r1 = Reflect.apply(r1, r3, [r4]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[6];
      }
      return r1;
    }, env);
  }

  // F17598 · applyCardOverride
  function make17598(env) {
    return H.capture(function applyCardOverride(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r3 = r1.kind;
            r2 = "extension";
            if (!(r3 === r2)) { block = 158; continue; }
            r4 = arg2;
            r3 = r4.get;
            r2 = r1.id;
            r2 = Reflect.apply(r3, r4, [r2]);
            if (r2) { block = 42; continue; }
            return r1;
          case 42:
            r3 = r2.title;
            r5 = "";
            if (!(r3 === r5)) { block = 62; continue; }
            r3 = r1.title;
            block = 67; continue;
          case 62:
            r3 = r2.title;
          case 67:
            r4 = r2.detail;
            if (!(r4 === r5)) { block = 83; continue; }
            r4 = r1.detail;
            block = 88; continue;
          case 83:
            r4 = r2.detail;
          case 88:
            r2 = r1.title;
            if (!(r3 === r2)) { block = 106; continue; }
            r2 = r1.detail;
            if (r4 === r2) { block = 156; continue; }
          case 106:
            r2 = {};
            r7 = r2;
            r6 = r1;
            r5 = H.spread(r7, r6);
            H.own(r2, "title", r3);
            r0 = void 0;
            if (r4 === r0) { block = 142; continue; }
            r3 = {detail: null};
            r3.detail = r4;
            block = 144; continue;
          case 142:
            r3 = {};
          case 144:
            r7 = r2;
            r6 = r3;
            r3 = H.spread(r7, r6);
            return r2;
          case 156:
            return r1;
          case 158:
            return r1;
        }
      }
    }, env);
  }

  // F17599 · replaceExtensionCards
  function make17599(env) {
    return H.capture(function replaceExtensionCards(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = H.scope(null);
              r5 = arg1;
              r0 = void 0;
              r10 = void 0;
              r9 = void 0;
              r3 = r1[5];
              r3 = Reflect.apply(r3, r0, [r5]);
              r2[0] = r3;
              r4 = globalThis;
              r4 = H.globalValue("Map");
              r6 = void 0;
              r19 = r6;
              r4 = Reflect.construct(r4, []);
              r4 = H.isObject(r4) ? r4 : r6;
              r8 = arg2;
              r7 = H.begin(r8);
              r6 = null;
            case 62:
              handler = -1;
              r11 = r8;
              step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
              r11 = r7;
              if (r11 === r0) { block = 208; continue; }
              handler = 201;
              r10 = r12;
              r13 = r3.get;
              r11 = r12.cardId;
              r11 = Reflect.apply(r13, r3, [r11]);
              r9 = r11;
              r13 = r4.set;
              r12 = r12.cardId;
              r15 = r11 == r6;
              r14 = void 0;
              if (r15) { block = 126; continue; }
              r14 = r11.title;
            case 126:
              handler = 201;
              r11 = r10;
              r11 = r11.title;
              if (!(r14 === r11)) { block = 158; continue; }
              r11 = r9;
              r14 = r11.detail;
              r11 = r10;
              r11 = r11.detail;
              if (r14 === r11) { block = 187; continue; }
            case 158:
              handler = 201;
              r11 = {title: null, detail: null};
              r14 = r10;
              r15 = r14.title;
              r11.title = r15;
              r14 = r14.detail;
              r11.detail = r14;
              block = 190; continue;
            case 187:
              handler = 201;
              r11 = r9;
            case 190:
              handler = 201;
              r11 = Reflect.apply(r13, r4, [r12, r11]);
              block = 62; continue;
            case 201:
              handler = -1;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 208:
              handler = -1;
              r6 = r3.size;
              r3 = r4.size;
              if (!(r6 === r3)) { block = 257; continue; }
              r6 = [];
              r16 = 0;
              r18 = r6;
              r17 = r4;
              r3 = H.append(r18, r17, r16);
              r3 = r6.every;
              r2 = make28021(r2);
              r2 = Reflect.apply(r3, r6, [r2]);
              if (r2) { block = 282; continue; }
            case 257:
              handler = -1;
              r3 = r1[1];
              r2 = r3.set;
              r2 = Reflect.apply(r2, r3, [r5, r4]);
              r1 = r1[4];
              r1 = Reflect.apply(r1, r0, []);
              return r0;
            case 282:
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

  // F17600 · noteCardOverride
  function make17600(env) {
    return H.capture(function noteCardOverride(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r6 = arg1;
            if (r6) { block = 15; continue; }
            r4 = r2[6];
            block = 42; continue;
          case 15:
            r5 = r2[1];
            r3 = r5.get;
            r3 = Reflect.apply(r3, r5, [r6]);
            r0 = null;
            if (!(r3 == r0)) { block = 39; continue; }
            r3 = r2[6];
          case 39:
            r4 = r3;
          case 42:
            r7 = arg2;
            r3 = r4.get;
            r3 = Reflect.apply(r3, r4, [r7]);
            r0 = null;
            r5 = r4;
            if (!(r3 == r0)) { block = 74; continue; }
            r3 = {title: "", detail: ""};
          case 74:
            r4 = arg3;
            r8 = r4.title;
            r0 = void 0;
            if (r8 === r0) { block = 101; continue; }
            r9 = r4.title;
            r8 = "";
            if (!(r9 === r8)) { block = 108; continue; }
          case 101:
            r9 = r3.title;
            block = 113; continue;
          case 108:
            r9 = r4.title;
          case 113:
            r8 = r4.detail;
            if (r8 === r0) { block = 135; continue; }
            r10 = r4.detail;
            r8 = "";
            if (!(r10 === r8)) { block = 142; continue; }
          case 135:
            r8 = r3.detail;
            block = 147; continue;
          case 142:
            r8 = r4.detail;
          case 147:
            r4 = r3.title;
            if (!(r4 === r9)) { block = 165; continue; }
            r3 = r3.detail;
            if (r3 === r8) { block = 241; continue; }
          case 165:
            r3 = globalThis;
            r3 = H.globalValue("Map");
            r4 = void 0;
            r13 = r4;
            r12 = r5;
            r3 = Reflect.construct(r3, [r12]);
            r5 = H.isObject(r3) ? r3 : r4;
            r4 = r5.set;
            r3 = {title: null, detail: null};
            r3.title = r9;
            r3.detail = r8;
            r3 = Reflect.apply(r4, r5, [r7, r3]);
            r4 = r2[1];
            r3 = r4.set;
            r3 = Reflect.apply(r3, r4, [r6, r5]);
            r2 = r2[4];
            r1 = Reflect.apply(r2, r0, []);
            return r0;
          case 241:
            return r0;
        }
      }
    }, env);
  }

  // F17601 · refreshExtensionCards
  function make17601(env) {
    return H.capture(function refreshExtensionCards(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = H.scope(env);
      r5 = arg1;
      r2[0] = r5;
      r1 = arg2;
      r2[1] = r1;
      if (!(r5)) {
        r1 = globalThis;
        r3 = H.globalValue("Promise");
        r1 = r3.resolve;
        r1 = Reflect.apply(r1, r3, []);
        return r1;
      }
      r3 = env;
      r4 = r3[3];
      r1 = r4.get;
      r1 = Reflect.apply(r1, r4, [r5]);
      if (!(r1)) {
        r3 = r3[0];
        r3 = r3.default;
        r0 = void 0;
        r2 = make28022(r2);
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = Reflect.apply(r2, r0, []);
        r3 = r4.set;
        r3 = Reflect.apply(r3, r4, [r5, r2]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F17602 · resetExtensionCardsForTest
  function make17602(env) {
    return H.capture(function resetExtensionCardsForTest() {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      const value2 = H.isObject(value) ? value : void 0;
      env[1] = value2;
      const value3 = env[3];
      const get_clear = value3.clear;
      Reflect.apply(get_clear, value3, []);
      const value4 = env[2];
      const get_clear2 = value4.clear;
      Reflect.apply(get_clear2, value4, []);
      return void 0;
    }, env);
  }

  // F28020
  function make28020(env) {
    return H.capture(function fn28020() {
      const get_p = env.p;
      const value = get_p[2];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F28021
  function make28021(env) {
    return H.capture(function fn28021(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      r5 = arg1;
      r3 = H.begin(r5);
      r4 = r5;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r6 = r3;
      r1 = void 0;
      r0 = r6 === r1;
      r6 = void 0;
      if (!(r0)) {
        r6 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r5;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = env;
      r5 = r3[0];
      r3 = r5.get;
      r3 = Reflect.apply(r3, r5, [r6]);
      r0 = r3 === r4;
      return r0;
    }, env);
  }

  // F28022
  function make28022(env) {
    return H.capture(function fn28022() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make34609(scope));
    }, env);
  }

  // F34609 · ?anon_0_
  function make34609(env) {
    return H.capture(function fn34609() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 456; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r11 === r7) { block = 422; continue; }
            case 49:
              handler = 374;
              r2 = r4;
              r1[5] = r4;
              r11 = r1[4];
              if (r10 === r11) { block = 276; continue; }
              if (r5 === r11) { block = 237; continue; }
              if (r4 === r11) { block = 184; continue; }
              if (r3 === r5) { block = 175; continue; }
              if (r3 === r4) { block = 126; continue; }
              r11 = r1[0];
              r12 = r1[1];
              r11[0] = r0;
              r13 = r12.p;
              r13 = r13[7];
              r12 = r12[0];
              r11 = r11[0];
              r11 = Reflect.apply(r13, r8, [r12, r11]);
              r1[3] = r5;
              block = 188; continue;
            case 126:
              handler = 374;
              r1[3] = r10;
              r11 = r1[1];
              r12 = r11.p;
              r13 = r12[3];
              r12 = r13.delete;
              r11 = r11[0];
              r11 = Reflect.apply(r12, r13, [r11]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 175:
              handler = 374;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 184:
              handler = 374;
              r1[3] = r5;
            case 188:
              handler = 374;
              r1[3] = r10;
              r11 = r1[1];
              r12 = r11.p;
              r13 = r12[3];
              r12 = r13.delete;
              r11 = r11[0];
              r11 = Reflect.apply(r12, r13, [r11]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 237:
              handler = 374;
              r12 = r1[1];
              r11 = r1[2];
              r6 = r11;
              r1[3] = r10;
              r13 = r12.p;
              r14 = r13[3];
              r13 = r14.delete;
              r12 = r12[0];
              r12 = Reflect.apply(r13, r14, [r12]);
              throw r11;
            case 276:
              handler = 374;
              if (r3 === r5) { block = 365; continue; }
              if (r3 === r4) { block = 346; continue; }
              r1[1] = r9;
              r11 = H.scope(null);
              r1[0] = r11;
              r11[0] = r8;
              r1[3] = r4;
              r12 = r9[1];
              r11 = r9[0];
              r12 = Reflect.apply(r12, r8, [r11]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 346:
              handler = 374;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 365:
              handler = 374;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 374:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[2] = r11;
              r11 = r1[3];
              if (r10 === r11) { block = 413; continue; }
              if (r5 === r11) { block = 404; continue; }
              r1[4] = r4;
              block = 49; continue;
            case 404:
              handler = -1;
              r1[4] = r5;
              block = 49; continue;
            case 413:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 422:
              handler = -1;
              if (r3 === r5) { block = 454; continue; }
              if (r3 === r4) { block = 442; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 442:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 454:
              handler = -1;
              throw r0;
            case 456:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  return make2605(void 0);
};
