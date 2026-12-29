// Metro 2826 · modelOptionRowsText
module.exports = function(H) {
  // F2827
  function make2827(env) {
    return H.capture(function module2826(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.modelOptionRowsText = make18439(scope);
      exports.reasoningEffortLabel = make18438(scope);
      scope[2] = make18440(scope);
      const value2 = {none: "none", minimal: "minimal", light: "light", low: "low", medium: "medium", high: "high", on: "on", extra_high: "extraHigh", xhigh: "xhigh", max: "max", ultra: "ultra", off: "off", "无": "none", "极低": "minimal", "轻量": "light", "低": "low", "中": "medium", "高": "high", "开启": "on", "开": "on", "打开": "on", "很高": "extraHigh", "超高": "xhigh", "最高": "max", "极限": "ultra", "关闭": "off", "关闭思考": "off", "关": "off"};
      scope[3] = value2;
      const value3 = {speed: null, verbosity: null};
      const value4 = ["standard", "fast", "ultrafast"];
      value3.speed = value4;
      const value5 = ["default", "low", "medium", "high"];
      value3.verbosity = value5;
      scope[4] = value3;
      return void 0;
    }, env);
  }

  // F18438 · reasoningEffortLabel
  function make18438(env) {
    return H.capture(function reasoningEffortLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r1 = arg1;
      r2 = r1.trim;
      r4 = Reflect.apply(r2, r1, []);
      r2 = r4.toLowerCase;
      r6 = Reflect.apply(r2, r4, []);
      r5 = r6.replace;
      r4 = "_";
      r2 = new RegExp("[\\s-]+", "g");
      r5 = Reflect.apply(r5, r6, [r2, r4]);
      r2 = globalThis;
      r4 = H.globalValue("Object");
      r4 = r4.prototype;
      r6 = r4.hasOwnProperty;
      r7 = r6.call;
      r4 = r3[3];
      if (!(r7 === Function.prototype.call)) {
        r7 = Reflect.apply(r7, r6, [r4, r5]);
      } else {
        r7 = Reflect.apply(r6, r4, [r5]);
      }
      r0 = void 0;
      r6 = void 0;
      if (r7) {
        r6 = r4[r5];
      }
      if (r6) {
        r4 = r3[0];
        r3 = r3[1];
        r5 = r3[0];
        r5 = Reflect.apply(r4, r0, [r5]);
        r5 = r5.translate;
        r3 = r3[1];
        r3 = Reflect.apply(r4, r0, [r3]);
        r4 = r3.MESSAGES;
        r2 = H.globalValue("HermesInternal");
        r3 = r2.concat;
        r2 = "models.effort.";
        r3 = Reflect.apply(r3, r2, [r6]);
        r2 = "en";
        r1 = Reflect.apply(r5, r0, [r4, r2, r3]);
      }
      return r1;
    }, env);
  }

  // F18439 · modelOptionRowsText
  function make18439(env) {
    return H.capture(function modelOptionRowsText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = H.scope(env);
      r3 = arg1;
      r1[0] = r2;
      r2 = r3.map;
      r1 = make29228(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F18440 · sourceModelText
  function make18440(env) {
    return H.capture(function sourceModelText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F29228
  function make29228(env) {
    return H.capture(function fn29228(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r4 = globalThis;
      r1 = H.globalValue("Object");
      r1 = r1.prototype;
      r7 = r1.hasOwnProperty;
      r5 = r7.call;
      r1 = env.p;
      r6 = r1[4];
      r1 = r3.id;
      if (!(r5 === Function.prototype.call)) {
        r5 = Reflect.apply(r5, r7, [r6, r1]);
      } else {
        r5 = Reflect.apply(r7, r6, [r1]);
      }
      r0 = void 0;
      r1 = void 0;
      if (r5) {
        r5 = r3.id;
        r1 = r6[r5];
      }
      r2[1] = r1;
      if (!(r1)) {
        return r3;
      }
      r5 = env;
      r1 = {};
      r10 = r1;
      r9 = r3;
      r6 = H.spread(r10, r9);
      r5 = r5[0];
      r8 = r3.id;
      r4 = H.globalValue("HermesInternal");
      r7 = r4.concat;
      r6 = ".title";
      r4 = "models.option.";
      r4 = Reflect.apply(r7, r4, [r8, r6]);
      r4 = Reflect.apply(r5, r0, [r4]);
      H.own(r1, "title", r4);
      r4 = r3.choices;
      r3 = r4.map;
      r2 = make35187(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      H.own(r1, "choices", r2);
      return r1;
    }, env);
  }

  // F35187
  function make35187(env) {
    return H.capture(function fn35187(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = env;
      r2 = arg1;
      r5 = r1[1];
      r4 = r5.includes;
      r3 = r2.id;
      r3 = Reflect.apply(r4, r5, [r3]);
      if (!(r3)) {
        return r2;
      }
      r1 = r1[0];
      r7 = r1.id;
      r6 = r2.id;
      r4 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r3 = ".";
      r1 = "models.option.";
      r8 = Reflect.apply(r5, r1, [r7, r3, r6]);
      r1 = {};
      r11 = r1;
      r10 = r2;
      r3 = H.spread(r11, r10);
      r3 = env.p;
      r5 = r3[0];
      r3 = H.globalValue("HermesInternal");
      r6 = r3.concat;
      r3 = ".name";
      r7 = "";
      r3 = Reflect.apply(r6, r7, [r8, r3]);
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      H.own(r1, "name", r3);
      r2 = r2.description;
      if (!(r2)) {
        r2 = {};
      } else {
        r3 = {description: null};
        r4 = H.globalValue("HermesInternal");
        r6 = r4.concat;
        r4 = ".description";
        r4 = Reflect.apply(r6, r7, [r8, r4]);
        r4 = Reflect.apply(r5, r0, [r4]);
        r3.description = r4;
        r2 = r3;
      }
      r11 = r1;
      r10 = r2;
      r2 = H.spread(r11, r10);
      return r1;
    }, env);
  }

  return make2827(void 0);
};
