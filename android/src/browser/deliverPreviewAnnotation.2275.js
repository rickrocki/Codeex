// Metro 2275 · deliverPreviewAnnotation
module.exports = function(H) {
  // F2276
  function make2276(env) {
    return H.capture(function module2275(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make15985(void 0);
      scope[4] = make15987(scope);
      scope[10] = make15996(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PREVIEW_RECENTS_MAX = void 0;
      exports.PREVIEW_VIEWPORTS = void 0;
      exports.deliverPreviewAnnotation = make15991(scope);
      exports.hasPreviewAnnotationSink = make15990(scope);
      exports.isPreviewFullscreen = make15992(scope);
      exports.loadPreviewRecents = make15995(scope);
      exports.loadPreviewViewport = make15986(scope);
      exports.registerPreviewAnnotationSink = make15989(scope);
      exports.savePreviewRecents = make15997(scope);
      exports.savePreviewViewport = make15988(scope);
      exports.setPreviewFullscreen = make15994(scope);
      exports.subscribePreviewFullscreen = make15993(scope);
      exports.viewportWidthOf = make15984(void 0);
      exports.withoutPreviewRecent = make15998(void 0);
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
      const value8 = ["phone", "tablet", "desktop"];
      exports.PREVIEW_VIEWPORTS = value8;
      scope[2] = "dsh.mobile.preview.viewport.v1";
      scope[5] = null;
      scope[6] = false;
      const global_Set = H.globalValue("Set");
      const value9 = Reflect.construct(global_Set, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[7] = value10;
      exports.PREVIEW_RECENTS_MAX = 6;
      scope[8] = 6;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value11 = Reflect.apply(get_concat, "", ["dsh.mobile.preview.viewport.v1", ".recents"]);
      scope[9] = value11;
      return void 0;
    }, env);
  }

  // F15984 · viewportWidthOf
  function make15984(env) {
    return H.capture(function viewportWidthOf(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = "tablet";
      if (!(r2 === r3)) {
        r2 = "desktop";
        if (!(r2 === r3)) {
          r1 = null;
          return r1;
        }
        r0 = 1440;
        return r0;
      }
      r0 = 820;
      return r0;
    }, env);
  }

  // F15985 · isViewport
  function make15985(env) {
    return H.capture(function isViewport(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = "phone";
      r0 = r3 === r2;
      if (!(r0)) {
        r2 = "tablet";
        r0 = r3 === r2;
      }
      if (!(r0)) {
        r2 = "desktop";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F15986 · loadPreviewViewport
  function make15986(env) {
    return H.capture(function loadPreviewViewport() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[4];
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

  // F15987 · _loadPreviewViewport
  function make15987(env) {
    return H.capture(function _loadPreviewViewport() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26443(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[4] = r2;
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

  // F15988 · savePreviewViewport
  function make15988(env) {
    return H.capture(function savePreviewViewport(arg1) {
      const value = env[1];
      const get_default = value.default;
      const get_setItem = get_default.setItem;
      const value2 = env[2];
      const value3 = Reflect.apply(get_setItem, get_default, [value2, arg1]);
      const get_catch = value3.catch;
      const value4 = make26444(void 0);
      Reflect.apply(get_catch, value3, [value4]);
      return void 0;
    }, env);
  }

  // F15989 · registerPreviewAnnotationSink
  function make15989(env) {
    return H.capture(function registerPreviewAnnotationSink(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      env[5] = arg1;
      return make26445(scope);
    }, env);
  }

  // F15990 · hasPreviewAnnotationSink
  function make15990(env) {
    return H.capture(function hasPreviewAnnotationSink() {
      const value = env[5];
      return value != null;
    }, env);
  }

  // F15991 · deliverPreviewAnnotation
  function make15991(env) {
    return H.capture(function deliverPreviewAnnotation(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[5];
      r0 = null;
      if (!(r2 == r0)) {
        r2 = arg1;
        r1 = r1[5];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
        r0 = true;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F15992 · isPreviewFullscreen
  function make15992(env) {
    return H.capture(function isPreviewFullscreen() {
      return env[6];
    }, env);
  }

  // F15993 · subscribePreviewFullscreen
  function make15993(env) {
    return H.capture(function subscribePreviewFullscreen(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[7];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make26446(scope);
    }, env);
  }

  // F15994 · setPreviewFullscreen
  function make15994(env) {
    return H.capture(function setPreviewFullscreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = arg1;
              r1 = r0[6];
              if (r3 === r1) { block = 60; continue; }
              r0[6] = r3;
              r0 = r0[7];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 30:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 58; continue; }
              handler = 51;
              r4 = Reflect.apply(r4, r0, [r3]);
              block = 30; continue;
            case 51:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 58:
              handler = -1;
              return r0;
            case 60:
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

  // F15995 · loadPreviewRecents
  function make15995(env) {
    return H.capture(function loadPreviewRecents() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F15996 · _loadPreviewRecents
  function make15996(env) {
    return H.capture(function _loadPreviewRecents() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26447(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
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

  // F15997 · savePreviewRecents
  function make15997(env) {
    return H.capture(function savePreviewRecents(arg1) {
      const value = env[1];
      const get_default = value.default;
      const get_setItem = get_default.setItem;
      const value2 = env[9];
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const get_slice = arg1.slice;
      const value3 = env[8];
      const value4 = Reflect.apply(get_slice, arg1, [0, value3]);
      const value5 = Reflect.apply(get_stringify, global_JSON, [value4]);
      const value6 = Reflect.apply(get_setItem, get_default, [value2, value5]);
      const get_catch = value6.catch;
      const value7 = make26448(void 0);
      Reflect.apply(get_catch, value6, [value7]);
      return void 0;
    }, env);
  }

  // F15998 · withoutPreviewRecent
  function make15998(env) {
    return H.capture(function withoutPreviewRecent(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_filter = arg1.filter;
      const value = make26449(scope);
      return Reflect.apply(get_filter, arg1, [value]);
    }, env);
  }

  // F26443
  function make26443(env) {
    return H.capture(function fn26443() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make33747(scope));
    }, env);
  }

  // F26444
  function make26444(env) {
    return H.capture(function fn26444() {
      return void 0;
    }, env);
  }

  // F26445
  function make26445(env) {
    return H.capture(function fn26445() {
      var r0, r1, r2, r3;
      r1 = env.p;
      r3 = r1[5];
      r2 = env;
      r2 = r2[0];
      if (!(!(r3 === r2))) {
        r0 = null;
        r1[5] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26446
  function make26446(env) {
    return H.capture(function fn26446() {
      const get_p = env.p;
      const value = get_p[7];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F26447
  function make26447(env) {
    return H.capture(function fn26447() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make33748(scope));
    }, env);
  }

  // F26448
  function make26448(env) {
    return H.capture(function fn26448() {
      return void 0;
    }, env);
  }

  // F26449
  function make26449(env) {
    return H.capture(function fn26449(arg1) {
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  // F33747 · ?anon_0_
  function make33747(env) {
    return H.capture(function fn33747() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 373; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = "phone";
              if (r6 === r7) { block = 339; continue; }
            case 55:
              handler = 311;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r11 === r6) { block = 202; continue; }
              if (r5 === r6) { block = 179; continue; }
              if (r3 === r5) { block = 170; continue; }
              if (r3 === r4) { block = 147; continue; }
              r6 = r1[0];
              r12 = r1[1];
              r6[0] = r0;
              r12 = r12[3];
              r6 = r6[0];
              r6 = Reflect.apply(r12, r9, [r6]);
              r12 = r8;
              if (!r6) { block = 124; continue; }
              r6 = r1[0];
              r12 = r6[0];
            case 124:
              handler = 311;
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 147:
              handler = 311;
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 170:
              handler = 311;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 179:
              handler = 311;
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: "phone", done: true};
              return r6;
            case 202:
              handler = 311;
              if (r3 === r5) { block = 302; continue; }
              if (r3 === r4) { block = 283; continue; }
              r1[1] = r10;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r9;
              r1[2] = r5;
              r6 = r10[1];
              r13 = r6.default;
              r12 = r13.getItem;
              r6 = r10[2];
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 283:
              handler = 311;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 302:
              handler = 311;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 311:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 330; continue; }
              r1[3] = r5;
              block = 55; continue;
            case 330:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 339:
              handler = -1;
              if (r3 === r5) { block = 371; continue; }
              if (r3 === r4) { block = 359; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 359:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 371:
              handler = -1;
              throw r0;
            case 373:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33748 · ?anon_0_
  function make33748(env) {
    return H.capture(function fn33748() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 484; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = globalThis;
              if (r6 === r7) { block = 450; continue; }
            case 51:
              handler = 422;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r12 === r6) { block = 309; continue; }
              if (r5 === r6) { block = 282; continue; }
              if (r3 === r5) { block = 273; continue; }
              if (r3 === r4) { block = 250; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r14 = r6[0];
              r13 = null;
              if (!r14) { block = 127; continue; }
              r15 = H.globalValue("JSON");
              r14 = r15.parse;
              r6 = r6[0];
              r13 = Reflect.apply(r14, r15, [r6]);
            case 127:
              handler = 422;
              r6 = r1[0];
              r6[1] = r13;
              r14 = H.globalValue("Array");
              r13 = r14.isArray;
              r6 = r6[1];
              r6 = Reflect.apply(r13, r14, [r6]);
              if (r6) { block = 185; continue; }
              r1[2] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = [];
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 185:
              handler = 422;
              r13 = r1[0];
              r6 = r1[1];
              r15 = r13[1];
              r14 = r15.filter;
              r13 = make37329(r10);
              r14 = Reflect.apply(r14, r15, [r13]);
              r13 = r14.slice;
              r6 = r6[8];
              r13 = Reflect.apply(r13, r14, [r12, r6]);
              r1[2] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 250:
              handler = 422;
              r1[2] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 273:
              handler = 422;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 282:
              handler = 422;
              r1[2] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = [];
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 309:
              handler = 422;
              if (r3 === r5) { block = 413; continue; }
              if (r3 === r4) { block = 394; continue; }
              r1[1] = r11;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r10;
              r6[1] = r10;
              r1[2] = r5;
              r6 = r11[1];
              r14 = r6.default;
              r13 = r14.getItem;
              r6 = r11[9];
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 394:
              handler = 422;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 413:
              handler = 422;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 422:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 441; continue; }
              r1[3] = r5;
              block = 51; continue;
            case 441:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 450:
              handler = -1;
              if (r3 === r5) { block = 482; continue; }
              if (r3 === r4) { block = 470; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 470:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 482:
              handler = -1;
              throw r0;
            case 484:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37329
  function make37329(env) {
    return H.capture(function fn37329(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  return make2276(void 0);
};
