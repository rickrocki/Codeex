// Metro 2620 · filterModelGroupsByVisibility
module.exports = function(H) {
  // F2621
  function make2621(env) {
    return H.capture(function module2620(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make17660(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.filterModelGroupsByVisibility = make17658(void 0);
      exports.modelReleaseBadge = make17655(scope);
      exports.rankModelGroups = make17659(scope);
      exports.rememberedDefaultMissing = make17657(void 0);
      exports.sessionModelSelection = make17661(void 0);
      exports.visibleModelGroups = make17656(void 0);
      scope[0] = "1017";
      scope[1] = "DeepSeek-V4.1-Flash";
      return void 0;
    }, env);
  }

  // F17655 · modelReleaseBadge
  function make17655(env) {
    return H.capture(function modelReleaseBadge(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = arg1;
      if (!(typeof r3 === "string")) {
        r2 = r3.badge;
        r4 = "";
        r0 = r4;
        if (r2) {
          r2 = r3.badge;
          r2 = r2.text;
          r0 = r4;
          if (!(!(typeof r2 === "string"))) {
            r2 = r3.badge;
            r4 = r2.text;
            r2 = r4.trim;
            r0 = Reflect.apply(r2, r4, []);
          }
        }
        if (!(r0)) {
          r5 = r3.name;
          r4 = r1[1];
          r2 = void 0;
          if (!(!(r5 === r4))) {
            r2 = r1[0];
          }
          return r2;
        }
        return r0;
      }
      r2 = r1[1];
      r0 = void 0;
      if (!(!(r3 === r2))) {
        r0 = r1[0];
      }
      return r0;
    }, env);
  }

  // F17656 · visibleModelGroups
  function make17656(env) {
    return H.capture(function visibleModelGroups(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = arg2;
      r0 = void 0;
      r3 = H.pilot.codeexRoutable;
      r1 = Reflect.apply(r3, r0, [r1, r2]);
      return r1;
    }, env);
  }

  // F17657 · rememberedDefaultMissing
  function make17657(env) {
    return H.capture(function rememberedDefaultMissing(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r1 = null;
      r1 = r3 == r1;
      r4 = void 0;
      if (!(r1)) {
        r4 = r3.provider;
      }
      if (r4) {
        r4 = r3.model;
        if (r4) {
          r4 = arg2;
          r5 = r4.length;
          r0 = 0;
          if (!(r5 === r0)) {
            r6 = arg3;
            if (r6) {
              r5 = r6.includes;
              r3 = r3.provider;
              r3 = Reflect.apply(r5, r6, [r3]);
              if (!(r3)) {
                r1 = true;
                return r1;
              }
            }
            r3 = r4.some;
            r2 = make28133(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
            r1 = !r2;
            return r1;
          }
        }
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F17658 · filterModelGroupsByVisibility
  function make17658(env) {
    return H.capture(function filterModelGroupsByVisibility(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(env);
              r6 = arg1;
              r0 = arg2;
              r2 = globalThis;
              r5 = H.globalValue("Set");
              r8 = r0.disabledProviders;
              r4 = void 0;
              r9 = r4;
              r3 = Reflect.construct(r5, [r8]);
              r3 = H.isObject(r3) ? r3 : r4;
              r1[0] = r3;
              r4 = H.globalValue("Set");
              r7 = r0.disabledModels;
              r2 = r7.map;
              r5 = void 0;
              r0 = make28134(r5);
              r8 = Reflect.apply(r2, r7, [r0]);
              r2 = void 0;
              r9 = r2;
              r0 = Reflect.construct(r4, [r8]);
              r2 = H.isObject(r0) ? r0 : r2;
              r1[1] = r2;
              r4 = r6.some;
              r0 = make28135(r5);
              r0 = Reflect.apply(r4, r6, [r0]);
              r3 = r3.size;
              r4 = 0;
              if (!(r3 === r4)) { block = 130; continue; }
              r2 = r2.size;
              if (!(r2 === r4)) { block = 130; continue; }
              if (r0) { block = 130; continue; }
              return r6;
            case 130:
              handler = -1;
              r0 = [];
              r1[2] = r0;
              r3 = make28136(r1);
              r1 = r6;
              r2 = H.begin(r1);
            case 149:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r5) { block = 183; continue; }
              handler = 176;
              r6 = Reflect.apply(r3, r5, [r6]);
              if (r6 === r4) { block = 174; continue; }
              block = 149; continue;
            case 174:
              handler = 176;
              block = 149; continue;
            case 176:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 183:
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

  // F17659 · rankModelGroups
  function make17659(env) {
    return H.capture(function rankModelGroups(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r1 = arg1;
              r2 = arg2;
              r5 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = r2.trim;
              r2 = Reflect.apply(r0, r2, []);
              r0 = r2.toLowerCase;
              r4 = Reflect.apply(r0, r2, []);
              if (r4) { block = 38; continue; }
              return r1;
            case 38:
              handler = -1;
              r0 = [];
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 0;
            case 50:
              handler = -1;
              r9 = r3;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r10 = r2;
              if (r10 === r5) { block = 135; continue; }
              handler = 128;
              r7 = r9;
              r10 = r8[2];
              r9 = r9.models;
              r9 = Reflect.apply(r10, r5, [r9, r4]);
              r6 = r9;
              r9 = r9.length;
              if (!(r9 > r1)) { block = 126; continue; }
              r10 = r0.push;
              r9 = {};
              r12 = r7;
              r13 = r9;
              r11 = H.spread(r13, r12);
              r11 = r6;
              H.own(r9, "models", r11);
              r9 = Reflect.apply(r10, r0, [r9]);
            case 126:
              handler = 128;
              block = 50; continue;
            case 128:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 135:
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

  // F17660 · rankModelsByName
  function make17660(env) {
    return H.capture(function rankModelsByName(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const value = [];
      scope[1] = value;
      const get_forEach = arg1.forEach;
      const value2 = make28137(scope);
      Reflect.apply(get_forEach, arg1, [value2]);
      const get_sort = value.sort;
      const value3 = make28138(void 0);
      Reflect.apply(get_sort, value, [value3]);
      const get_map = value.map;
      const value4 = make28139(void 0);
      return Reflect.apply(get_map, value, [value4]);
    }, env);
  }

  // F17661 · sessionModelSelection
  function make17661(env) {
    return H.capture(function sessionModelSelection(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = arg1;
      r1 = typeof r4 === "object";
      if (!(!(typeof r4 === "object"))) {
        r0 = null;
        r1 = r4 !== r0;
      }
      if (r1) {
        r3 = globalThis;
        r5 = H.globalValue("Array");
        r3 = r5.isArray;
        r3 = Reflect.apply(r3, r5, [r4]);
        r1 = !r3;
      }
      if (!(r1)) {
        r1 = null;
        return r1;
      }
      r5 = r4.next;
      r0 = typeof r5 === "object";
      if (!(!(typeof r5 === "object"))) {
        r1 = null;
        r0 = r5 !== r1;
      }
      if (r0) {
        r3 = globalThis;
        r6 = H.globalValue("Array");
        r3 = r6.isArray;
        r3 = Reflect.apply(r3, r6, [r5]);
        r0 = !r3;
      }
      r1 = null;
      r3 = null;
      if (r0) {
        r8 = r5.provider;
        r6 = "";
        r7 = r6;
        if (!(!(typeof r8 === "string"))) {
          r7 = r5.provider;
        }
        r8 = r5.model;
        if (!(!(typeof r8 === "string"))) {
          r6 = r5.model;
        }
        r3 = null;
        if (r7) {
          r3 = null;
          if (r6) {
            r9 = r5.reasoningEffort;
            r8 = void 0;
            if (!(!(typeof r9 === "string"))) {
              r8 = r5.reasoningEffort;
            }
            r5 = {provider: null, model: null};
            r5.provider = r7;
            r5.model = r6;
            if (!(r8)) {
              r6 = {};
            } else {
              r7 = {reasoningEffort: null};
              r7.reasoningEffort = r8;
              r6 = r7;
            }
            r11 = r5;
            r10 = r6;
            r6 = H.spread(r11, r10);
            r3 = r5;
          }
        }
      }
      if (!(!(r3 == r1))) {
        r5 = r4.lastUsed;
        r0 = typeof r5 === "object";
        if (!(!(typeof r5 === "object"))) {
          r0 = r5 !== r1;
        }
        if (r0) {
          r4 = globalThis;
          r6 = H.globalValue("Array");
          r4 = r6.isArray;
          r4 = Reflect.apply(r4, r6, [r5]);
          r0 = !r4;
        }
        r4 = null;
        if (r0) {
          r8 = r5.provider;
          r6 = "";
          r7 = r6;
          if (!(!(typeof r8 === "string"))) {
            r7 = r5.provider;
          }
          r8 = r5.model;
          if (!(!(typeof r8 === "string"))) {
            r6 = r5.model;
          }
          r4 = null;
          if (r7) {
            r4 = null;
            if (r6) {
              r9 = r5.reasoningEffort;
              r8 = void 0;
              if (!(!(typeof r9 === "string"))) {
                r8 = r5.reasoningEffort;
              }
              r5 = {provider: null, model: null};
              r5.provider = r7;
              r5.model = r6;
              if (!(r8)) {
                r6 = {};
              } else {
                r7 = {reasoningEffort: null};
                r7.reasoningEffort = r8;
                r6 = r7;
              }
              r11 = r5;
              r10 = r6;
              r6 = H.spread(r11, r10);
              r4 = r5;
            }
          }
        }
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F28132
  function make28132(env) {
    return H.capture(function fn28132(arg1) {
      const value = env[0];
      const get_has = value.has;
      const get_id = arg1.id;
      return Reflect.apply(get_has, value, [get_id]);
    }, env);
  }

  // F28133
  function make28133(env) {
    return H.capture(function fn28133(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = arg1;
      r3 = r2.id;
      r0 = r1[0];
      r0 = r0.provider;
      r0 = r3 === r0;
      if (r0) {
        r3 = r2.models;
        r2 = r3.some;
        r1 = make34650(r1);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F28134
  function make28134(env) {
    return H.capture(function fn28134(arg1) {
      const get_provider = arg1.provider;
      const get_model = arg1.model;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_provider, "\u0000", get_model]);
    }, env);
  }

  // F28135
  function make28135(env) {
    return H.capture(function fn28135(arg1) {
      const get_models = arg1.models;
      const get_some = get_models.some;
      const value = make34651(void 0);
      return Reflect.apply(get_some, get_models, [value]);
    }, env);
  }

  // F28136 · _loop
  function make28136(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r3 = H.scope(env);
      r7 = arg1;
      r3[0] = r7;
      r6 = r2[0];
      r5 = r6.has;
      r4 = r7.id;
      r4 = Reflect.apply(r5, r6, [r4]);
      if (!(r4)) {
        r5 = r7.models;
        r4 = r5.filter;
        r3 = make34652(r3);
        r6 = Reflect.apply(r4, r5, [r3]);
        r3 = r6.length;
        r0 = 0;
        if (!(r3 === r0)) {
          r4 = r2[2];
          r3 = r4.push;
          r8 = r6.length;
          r2 = r7.models;
          r5 = r2.length;
          r2 = r7;
          if (!(r8 === r5)) {
            r5 = {};
            r10 = r5;
            r9 = r7;
            r7 = H.spread(r10, r9);
            H.own(r5, "models", r6);
            r2 = r5;
          }
          r2 = Reflect.apply(r3, r4, [r2]);
          r1 = void 0;
          return r1;
        }
        return r0;
      }
      r0 = 0;
      return r0;
    }, env);
  }

  // F28137
  function make28137(env) {
    return H.capture(function fn28137(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r26 = arg1;
            r25 = r26.name;
            if (r25) { block = 16; continue; }
            r25 = r26.id;
          case 16:
            r23 = env;
            r24 = r25.toLowerCase;
            r28 = Reflect.apply(r24, r25, []);
            r27 = r23[0];
            r24 = r28.length;
            r19 = 0;
            r20 = r19 < r24;
            r0 = -1;
            r15 = 0;
            r18 = r0;
            r14 = 0;
            if (!r20) { block = 238; continue; }
            r24 = r27.length;
            r20 = r19 < r24;
            r16 = 1;
            r9 = 0;
            r10 = 0;
            r12 = r0;
            r11 = r12;
            r6 = 0;
            r15 = 0;
            r18 = r11;
            r14 = 0;
            if (!r20) { block = 238; continue; }
          case 99:
            r25 = r28[r9];
            r24 = r27[r6];
            r8 = r9;
            r13 = r10;
            r7 = r12;
            r1 = r11;
            r17 = r6;
            r2 = r13;
            r5 = r7;
            r3 = r1;
            r0 = r17;
            if (!(r25 === r24)) { block = 180; continue; }
            r4 = r1;
            if (!(r1 < r19)) { block = 148; continue; }
            r4 = r8;
          case 148:
            r1 = r13;
            if (!(r19 <= r7)) { block = 167; continue; }
            r7 = r8 - r7;
            r7 = r7 - r16;
            r1 = r13 + r7;
          case 167:
            r0 = r17 + r16;
            r2 = r1;
            r5 = r8;
            r3 = r4;
          case 180:
            r8 = r8 + r16;
            r24 = r28.length;
            r15 = r2;
            r18 = r3;
            r14 = r0;
            if (!(r8 < r24)) { block = 238; continue; }
            r24 = r27.length;
            r9 = r8;
            r10 = r2;
            r12 = r5;
            r11 = r3;
            r6 = r0;
            r15 = r10;
            r18 = r11;
            r14 = r6;
            if (r14 < r24) { block = 99; continue; }
          case 238:
            r24 = r27.length;
            r22 = r14 < r24;
            r21 = null;
            r20 = null;
            if (r22) { block = 268; continue; }
            r14 = 1000;
            r14 = r18 * r14;
            r20 = r14 + r15;
          case 268:
            if (r20 === r21) { block = 337; continue; }
            r25 = r23[1];
            r24 = r25.push;
            r23 = {model: null, prefix: null, score: null, index: null};
            r23.model = r26;
            r26 = r28.startsWith;
            r26 = Reflect.apply(r26, r28, [r27]);
            r14 = 1;
            if (!r26) { block = 313; continue; }
            r14 = 0;
          case 313:
            r26 = arg2;
            r23.prefix = r14;
            r23.score = r20;
            r23.index = r26;
            r23 = Reflect.apply(r24, r25, [r23]);
            r20 = void 0;
            return r20;
          case 337:
            r20 = void 0;
            return r20;
        }
      }
    }, env);
  }

  // F28138
  function make28138(env) {
    return H.capture(function fn28138(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r1 = arg2;
      r3 = r2.prefix;
      r0 = r1.prefix;
      r0 = r3 - r0;
      if (!(r0)) {
        r4 = r2.score;
        r3 = r1.score;
        r0 = r4 - r3;
      }
      if (!(r0)) {
        r2 = r2.index;
        r1 = r1.index;
        r0 = r2 - r1;
      }
      return r0;
    }, env);
  }

  // F28139
  function make28139(env) {
    return H.capture(function fn28139(arg1) {
      return arg1.model;
    }, env);
  }

  // F34650
  function make34650(env) {
    return H.capture(function fn34650(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_model = value.model;
      return get_id === get_model;
    }, env);
  }

  // F34651
  function make34651(env) {
    return H.capture(function fn34651(arg1) {
      const get_hidden = arg1.hidden;
      return get_hidden === true;
    }, env);
  }

  // F34652
  function make34652(env) {
    return H.capture(function fn34652(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = arg1;
      r3 = r2.hidden;
      r0 = true;
      r0 = r3 !== r0;
      if (r0) {
        r5 = env;
        r3 = env.p;
        r4 = r3[1];
        r3 = r4.has;
        r5 = r5[0];
        r8 = r5.id;
        r7 = r2.id;
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r6 = r2.concat;
        r5 = "\u0000";
        r2 = "";
        r2 = Reflect.apply(r6, r2, [r8, r5, r7]);
        r2 = Reflect.apply(r3, r4, [r2]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  return make2621(void 0);
};
