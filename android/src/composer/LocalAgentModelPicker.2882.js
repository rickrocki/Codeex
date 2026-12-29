// Metro 2882 · LocalAgentModelPicker
module.exports = function(H) {
  // F2883
  function make2883(env) {
    return H.capture(function module2882(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make18630(void 0);
      scope[11] = make18631(void 0);
      scope[12] = make18632(void 0);
      scope[13] = make18633(void 0);
      scope[14] = make18634(void 0);
      scope[15] = make18635(void 0);
      scope[16] = make18636(void 0);
      scope[17] = make18637(scope);
      scope[18] = make18638(void 0);
      scope[19] = make18639(void 0);
      scope[20] = make18640(scope);
      scope[21] = make18641(scope);
      scope[22] = make18642(void 0);
      scope[23] = make18643(scope);
      scope[24] = make18644(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18629(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      scope[5] = "local-agent:favorites";
      scope[6] = "local-agent:recent";
      scope[7] = make18645(void 0);
      scope[8] = make18646(void 0);
      const value9 = ["minimal", "low", "medium", "high"];
      scope[9] = value9;
      return void 0;
    }, env);
  }

  // F18629 · LocalAgentModelPicker
  function make18629(env) {
    return H.capture(function LocalAgentModelPicker(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
      r0 = null;
      return r0;
    }, env);
  }

  // F18630 · _temp13
  function make18630(env) {
    return H.capture(function _temp13() {
      return void 0;
    }, env);
  }

  // F18631 · _temp12
  function make18631(env) {
    return H.capture(function _temp12(arg1) {
      return arg1.tag;
    }, env);
  }

  // F18632 · _temp11
  function make18632(env) {
    return H.capture(function _temp11() {
      return void 0;
    }, env);
  }

  // F18633 · _temp10
  function make18633(env) {
    return H.capture(function _temp10(arg1) {
      const value = {id: null, name: null};
      value.id = arg1;
      value.name = arg1;
      return value;
    }, env);
  }

  // F18634 · _temp1
  function make18634(env) {
    return H.capture(function _temp1(arg1) {
      const value = {key: null, effort: null, label: null};
      value.key = arg1;
      value.effort = arg1;
      value.label = arg1;
      return value;
    }, env);
  }

  // F18635 · _temp0
  function make18635(env) {
    return H.capture(function _temp0(arg1) {
      const value = {id: null, name: null};
      value.id = arg1;
      value.name = arg1;
      return value;
    }, env);
  }

  // F18636 · _temp9
  function make18636(env) {
    return H.capture(function _temp9(arg1) {
      const get_models = arg1.models;
      const get_length = get_models.length;
      return get_length > 0;
    }, env);
  }

  // F18637 · _temp8
  function make18637(env) {
    return H.capture(function _temp8(arg1) {
      const value = {};
      H.spread(value, arg1);
      const get_models = arg1.models;
      const get_filter = get_models.filter;
      const value2 = env[18];
      const value3 = Reflect.apply(get_filter, get_models, [value2]);
      H.own(value, "models", value3);
      return value;
    }, env);
  }

  // F18638 · _temp7
  function make18638(env) {
    return H.capture(function _temp7(arg1) {
      const get_trim = arg1.trim;
      const value = Reflect.apply(get_trim, arg1, []);
      return value !== "";
    }, env);
  }

  // F18639 · _temp6
  function make18639(env) {
    return H.capture(function _temp6(arg1) {
      const get_baseUrl = arg1.baseUrl;
      const get_trim = get_baseUrl.trim;
      const value = Reflect.apply(get_trim, get_baseUrl, []);
      return value !== "";
    }, env);
  }

  // F18640 · _temp5
  function make18640(env) {
    return H.capture(function _temp5(arg1) {
    }, env);
  }

  // F18641 · _temp4
  function make18641(env) {
    return H.capture(function _temp4(arg1) {
      const value = env[9];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  // F18642 · _temp3
  function make18642(env) {
    return H.capture(function _temp3(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F18643 · _temp2
  function make18643(env) {
    return H.capture(function _temp2() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_ensurePublicModelMeta = value4.ensurePublicModelMeta;
      return get_ensurePublicModelMeta();
    }, env);
  }

  // F18644 · _temp
  function make18644(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_ensureLocalAgentConfigLoaded = value4.ensureLocalAgentConfigLoaded;
      get_ensureLocalAgentConfigLoaded();
      return void 0;
    }, env);
  }

  // F18645 · quickEntryId
  function make18645(env) {
    return H.capture(function quickEntryId(arg1) {
    }, env);
  }

  // F18646 · rowKey
  function make18646(env) {
    return H.capture(function rowKey(arg1, arg2) {
    }, env);
  }

  // F29439 · t2
  function make29439(env) {
    return H.capture(function t2() {
      const scope = H.scope(env);
      scope[0] = true;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_hydrateModelMeta = value4.hydrateModelMeta;
      const value5 = get_hydrateModelMeta();
      const get_then = value5.then;
      const value6 = get_p[23];
      const value7 = Reflect.apply(get_then, value5, [value6]);
      const get_then2 = value7.then;
      const value8 = make35291(scope);
      Reflect.apply(get_then2, value7, [value8]);
      return make35292(scope);
    }, env);
  }

  // F29440 · t4
  function make29440(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[1];
      if (!(r2)) {
        r2 = r1[6];
        r1 = "root";
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29441 · entryOf
  function make29441(env) {
    return H.capture(function entryOf(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r6 = env;
      r7 = arg1;
      r10 = arg2;
      r8 = env.p;
      r11 = r8[0];
      r4 = r8[1];
      r5 = r4[7];
      r1 = void 0;
      r5 = Reflect.apply(r11, r1, [r5]);
      r5 = r5.modelDisplayNameFor;
      r5 = Reflect.apply(r5, r1, [r7, r10]);
      r9 = r4[12];
      r9 = Reflect.apply(r11, r1, [r9]);
      r12 = r9.identifyVendor;
      r9 = {modelName: null, model: null, providerName: null, provider: null};
      r13 = r4[7];
      r13 = Reflect.apply(r11, r1, [r13]);
      r13 = r13.stripModelGroup;
      r13 = Reflect.apply(r13, r1, [r10]);
      r9.modelName = r13;
      r9.model = r10;
      r13 = r7.name;
      r9.providerName = r13;
      r13 = r7.id;
      r9.provider = r13;
      r9 = Reflect.apply(r12, r1, [r9]);
      if (r9) {
        r12 = r4[12];
        r12 = Reflect.apply(r11, r1, [r12]);
        r12 = r12.vendorLogoOf;
        r13 = Reflect.apply(r12, r1, [r9]);
        if (r13) {
          r12 = r6[11];
          r12[r9] = r13;
        }
      }
      r12 = r4[7];
      r12 = Reflect.apply(r11, r1, [r12]);
      r12 = r12.duplicateGroupTag;
      r7 = r7.models;
      r7 = Reflect.apply(r12, r1, [r10, r7]);
      r6 = r6[8];
      if (!(typeof r6 === "function")) {
        r15 = "Trying to call a non-function";
        r6 = H.invalid(r15);
      }
      r6 = r4[13];
      r6 = Reflect.apply(r11, r1, [r6]);
      r6 = r6.lookupSpec;
      r4 = r4[11];
      r4 = Reflect.apply(r11, r1, [r4]);
      r4 = r4.cachedModelMeta;
      r11 = Reflect.apply(r4, r1, []);
      r2 = null;
      r3 = r11 == r2;
      r4 = void 0;
      if (!(r3)) {
        r4 = r11.items;
      }
      r4 = Reflect.apply(r6, r1, [r4, r10]);
      r2 = r4 == r2;
      r6 = void 0;
      if (!(r2)) {
        r6 = r4.reasoning;
      }
      if (!(r6)) {
        r10 = [];
      } else {
        r11 = r4.reasoning;
        r6 = r11.filter;
        r4 = r8[21];
        r10 = Reflect.apply(r6, r11, [r4]);
      }
      r6 = arg3;
      r4 = {id: null, name: null};
      r4.id = r6;
      r4.name = r5;
      if (!(r9)) {
        r5 = {};
      } else {
        r6 = {vendor: null};
        r6.vendor = r9;
        r5 = r6;
      }
      r15 = r4;
      r14 = r5;
      r5 = H.spread(r15, r14);
      if (!(r7)) {
        r5 = {};
      } else {
        r6 = {tag: null};
        r6.tag = r7;
        r5 = r6;
      }
      r15 = r4;
      r14 = r5;
      r5 = H.spread(r15, r14);
      r5 = r10.length;
      r0 = 0;
      if (!(r5 > r0)) {
        r5 = {};
      } else {
        r6 = {reasoning: null};
        r7 = {efforts: null};
        r9 = r10.map;
        r8 = r8[15];
        r8 = Reflect.apply(r9, r10, [r8]);
        r7.efforts = r8;
        r6.reasoning = r7;
        r5 = r6;
      }
      r15 = r4;
      r14 = r5;
      r5 = H.spread(r15, r14);
      return r4;
    }, env);
  }

  // F29442 · quickGroup
  function make29442(env) {
    return H.capture(function quickGroup(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = H.scope(env);
              r4 = arg1;
              r0[0] = r4;
              r1 = [];
              r0[1] = r1;
              r5 = make35293(r0);
              r3 = arg3;
              r2 = H.begin(r3);
              r0 = void 0;
            case 31:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r0) { block = 64; continue; }
              handler = 57;
              r6 = Reflect.apply(r5, r0, [r6]);
              if (r6) { block = 55; continue; }
              block = 31; continue;
            case 55:
              handler = 57;
              block = 31; continue;
            case 57:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 64:
              handler = -1;
              r2 = r1.length;
              r0 = 0;
              if (r2 > r0) { block = 81; continue; }
              r0 = [];
              block = 117; continue;
            case 81:
              handler = -1;
              r3 = arg2;
              r2 = {id: null, name: null, models: null};
              r2.id = r4;
              r2.name = r3;
              r2.models = r1;
              r1 = [];
              r1[0] = r2;
              r0 = r1;
            case 117:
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

  // F29443
  function make29443(env) {
    return H.capture(function fn29443(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r0 = {id: null, name: null, models: null};
      r3 = r2.id;
      r0.id = r3;
      r3 = r2.name;
      if (!(r3)) {
        r3 = r2.baseUrl;
      }
      r0.name = r3;
      r3 = r2.models;
      r2 = r3.map;
      r1 = make35294(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      r0.models = r1;
      return r0;
    }, env);
  }

  // F29444 · t11
  function make29444(env) {
    return H.capture(function t11(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r3 = env;
      r7 = r3[13];
      r6 = r7.get;
      r4 = env.p;
      r5 = r4[8];
      if (!(typeof r5 === "function")) {
        r14 = "Trying to call a non-function";
        r5 = H.invalid(r14);
      }
      r11 = arg1;
      r10 = arg2;
      r5 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r9 = r5.concat;
      r8 = "\u0000";
      r5 = "";
      r5 = Reflect.apply(r9, r5, [r11, r8, r10]);
      r6 = Reflect.apply(r6, r7, [r5]);
      r0 = void 0;
      if (!(r6)) {
        return r0;
      }
      r5 = r3[5];
      r7 = r5.reasoningEffort;
      r8 = void 0;
      if (r7) {
        r7 = r3[8];
        r10 = r6.model;
        if (!(typeof r7 === "function")) {
          r14 = "Trying to call a non-function";
          r7 = H.invalid(r14);
        }
        r11 = r4[0];
        r7 = r4[1];
        r9 = r7[13];
        r9 = Reflect.apply(r11, r0, [r9]);
        r9 = r9.lookupSpec;
        r7 = r7[11];
        r7 = Reflect.apply(r11, r0, [r7]);
        r7 = r7.cachedModelMeta;
        r11 = Reflect.apply(r7, r0, []);
        r1 = null;
        r2 = r11 == r1;
        r7 = void 0;
        if (!(r2)) {
          r7 = r11.items;
        }
        r7 = Reflect.apply(r9, r0, [r7, r10]);
        r1 = r7 == r1;
        r9 = void 0;
        if (!(r1)) {
          r9 = r7.reasoning;
        }
        if (!(r9)) {
          r10 = [];
        } else {
          r11 = r7.reasoning;
          r9 = r11.filter;
          r7 = r4[21];
          r10 = Reflect.apply(r9, r11, [r7]);
        }
        r9 = r10.includes;
        r7 = r5.reasoningEffort;
        r7 = Reflect.apply(r9, r10, [r7]);
        r8 = void 0;
        if (r7) {
          r8 = r5.reasoningEffort;
        }
      }
      r10 = {};
      r14 = r10;
      r13 = r6;
      r5 = H.spread(r14, r13);
      if (!(r8)) {
        r5 = {};
      } else {
        r7 = {reasoningEffort: null};
        r7.reasoningEffort = r8;
        r5 = r7;
      }
      r14 = r10;
      r13 = r5;
      r5 = H.spread(r14, r13);
      r7 = r4[0];
      r5 = r4[1];
      r8 = r5[10];
      r8 = Reflect.apply(r7, r0, [r8]);
      r9 = r8.setLocalChatSelection;
      r8 = r3[0];
      r8 = Reflect.apply(r9, r0, [r10, r8]);
      r5 = r5[8];
      r5 = Reflect.apply(r7, r0, [r5]);
      r5 = r5.rememberRecentModel;
      r6 = Reflect.apply(r5, r0, [r6]);
      r5 = r6.catch;
      r4 = r4[12];
      r4 = Reflect.apply(r5, r6, [r4]);
      r3 = r3[2];
      r3 = Reflect.apply(r3, r0, []);
      return r0;
    }, env);
  }

  // F29445 · t12
  function make29445(env) {
    return H.capture(function t12(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r4 = r1[4];
      r0 = void 0;
      if (!(r4)) {
        return r0;
      }
      r6 = arg1;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[10];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.setLocalChatSelection;
      r2 = {channelId: null, model: null};
      r5 = r4.channel;
      r5 = r5.id;
      r2.channelId = r5;
      r4 = r4.model;
      r2.model = r4;
      if (!(r6)) {
        r4 = {};
      } else {
        r5 = {reasoningEffort: null};
        r5.reasoningEffort = r6;
        r4 = r5;
      }
      r8 = r2;
      r7 = r4;
      r4 = H.spread(r8, r7);
      r1 = r1[0];
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r0;
    }, env);
  }

  // F29446
  function make29446(env) {
    return H.capture(function fn29446(arg1) {
      const get_effort = arg1.effort;
      const value = env[5];
      const get_reasoningEffort = value.reasoningEffort;
      return get_effort === get_reasoningEffort;
    }, env);
  }

  // F29447
  function make29447(env) {
    return H.capture(function fn29447() {
      const value = env[3];
      value();
      return void 0;
    }, env);
  }

  // F35291
  function make35291(env) {
    return H.capture(function fn35291() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[0];
      if (r0) {
        r1 = env.p;
        r2 = r1[7];
        r1 = env.p.p;
        r1 = r1[22];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35292
  function make35292(env) {
    return H.capture(function fn35292() {
      env[0] = false;
      return void 0;
    }, env);
  }

  // F35293 · _loop
  function make35293(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = H.scope(null);
      r2 = arg1;
      r3[0] = r2;
      r5 = env.p;
      r6 = r5[9];
      r4 = r6.find;
      r3 = make37890(r3);
      r7 = Reflect.apply(r4, r6, [r3]);
      if (!(r7)) {
        r0 = 1;
        return r0;
      }
      r8 = env.p.p;
      r3 = r8[7];
      if (!(typeof r3 === "function")) {
        r15 = "Trying to call a non-function";
        r3 = H.invalid(r15);
      }
      r3 = env;
      r11 = r2.channelId;
      r10 = r2.model;
      r4 = globalThis;
      r6 = H.globalValue("HermesInternal");
      r9 = r6.concat;
      r6 = "/";
      r12 = "";
      r6 = Reflect.apply(r9, r12, [r11, r6, r10]);
      r10 = r5[10];
      r9 = r10.set;
      r8 = r8[8];
      r11 = r3[0];
      if (!(typeof r8 === "function")) {
        r15 = "Trying to call a non-function";
        r8 = H.invalid(r15);
      }
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r4 = "\u0000";
      r8 = Reflect.apply(r8, r12, [r11, r4, r6]);
      r4 = {channelId: null, model: null};
      r11 = r2.channelId;
      r4.channelId = r11;
      r11 = r2.model;
      r4.model = r11;
      r4 = Reflect.apply(r9, r10, [r8, r4]);
      r4 = r3[1];
      r3 = r4.push;
      r5 = r5[12];
      r2 = r2.model;
      r1 = void 0;
      r2 = Reflect.apply(r5, r1, [r7, r2, r6]);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r1;
    }, env);
  }

  // F35294
  function make35294(env) {
    return H.capture(function fn35294(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = env.p;
      r7 = r1[10];
      r6 = r7.set;
      r2 = env.p.p;
      r2 = r2[8];
      r3 = env;
      r3 = r3[0];
      r9 = r3.id;
      if (!(typeof r2 === "function")) {
        r12 = "Trying to call a non-function";
        r2 = H.invalid(r12);
      }
      r2 = arg1;
      r4 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r5 = "\u0000";
      r4 = "";
      r5 = Reflect.apply(r8, r4, [r9, r5, r2]);
      r4 = {channelId: null, model: null};
      r8 = r3.id;
      r4.channelId = r8;
      r4.model = r2;
      r4 = Reflect.apply(r6, r7, [r5, r4]);
      r1 = r1[12];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r3, r2, r2]);
      return r1;
    }, env);
  }

  // F37890
  function make37890(env) {
    return H.capture(function fn37890(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r3 = r2.id;
      r0 = env;
      r1 = r0[0];
      r0 = r1.channelId;
      r0 = r3 === r0;
      if (r0) {
        r3 = r2.models;
        r2 = r3.includes;
        r1 = r1.model;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  return make2883(void 0);
};
