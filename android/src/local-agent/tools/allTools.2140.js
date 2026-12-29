// Metro 2140 · allTools
module.exports = function(H) {
  // F2141
  function make2141(env) {
    return H.capture(function module2140(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.allTools = make15064(scope);
      exports.clearTools = make15065(scope);
      exports.getTool = make15063(scope);
      exports.registerTool = make15062(scope);
      exports.toolDefinitionsForModel = make15066(scope);
      exports.toolsPromptSection = make15067(scope);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[2] = value3;
      scope[3] = "web_search";
      return void 0;
    }, env);
  }

  // F15062 · registerTool
  function make15062(env) {
    return H.capture(function registerTool(arg1) {
      const value = env[2];
      const get_set = value.set;
      const get_name = arg1.name;
      Reflect.apply(get_set, value, [get_name, arg1]);
      return void 0;
    }, env);
  }

  // F15063 · getTool
  function make15063(env) {
    return H.capture(function getTool(arg1) {
      const value = env[2];
      const get_get = value.get;
      return Reflect.apply(get_get, value, [arg1]);
    }, env);
  }

  // F15064 · allTools
  function make15064(env) {
    return H.capture(function allTools() {
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value = env[2];
      const get_values = value.values;
      const value2 = Reflect.apply(get_values, value, []);
      return Reflect.apply(get_from, global_Array, [value2]);
    }, env);
  }

  // F15065 · clearTools
  function make15065(env) {
    return H.capture(function clearTools() {
      const value = env[2];
      const get_clear = value.clear;
      Reflect.apply(get_clear, value, []);
      return void 0;
    }, env);
  }

  // F15066 · toolDefinitionsForModel
  function make15066(env) {
    return H.capture(function toolDefinitionsForModel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arguments[0];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = true;
      }
      r3 = env;
      r2 = H.scope(env);
      r2[0] = r4;
      r4 = globalThis;
      r5 = H.globalValue("Array");
      r4 = r5.from;
      r6 = r3[2];
      r3 = r6.values;
      r3 = Reflect.apply(r3, r6, []);
      r4 = Reflect.apply(r4, r5, [r3]);
      r3 = r4.filter;
      r2 = make25664(r2);
      r4 = Reflect.apply(r3, r4, [r2]);
      r3 = r4.map;
      r2 = make25665(r0);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F15067 · toolsPromptSection
  function make15067(env) {
    return H.capture(function toolsPromptSection() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r4 = arguments[0];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r6 = r5[0];
        r3 = r5[1];
        r3 = r3[0];
        r3 = Reflect.apply(r6, r1, [r3]);
        r4 = r3.sourceLocalAgentText;
      }
      r6 = arguments[1];
      if (!(!(r6 === r1))) {
        r6 = true;
      }
      r3 = H.scope(env);
      r3[0] = r6;
      r6 = globalThis;
      r7 = H.globalValue("Array");
      r6 = r7.from;
      r8 = r5[2];
      r5 = r8.values;
      r5 = Reflect.apply(r5, r8, []);
      r6 = Reflect.apply(r6, r7, [r5]);
      r5 = r6.filter;
      r3 = make25664(r3);
      r6 = Reflect.apply(r5, r6, [r3]);
      r3 = r6.length;
      r0 = 0;
      if (!(r3 === r0)) {
        r5 = r6.map;
        r3 = make25666(r1);
        r10 = Reflect.apply(r5, r6, [r3]);
        r5 = "localAgentChat.prompt.toolsHeader";
        r6 = Reflect.apply(r4, r1, [r5]);
        r5 = [];
        r5[0] = r6;
        r9 = 1;
        r11 = r5;
        r0 = H.append(r11, r10, r9);
        r3 = "localAgentChat.prompt.toolsFooter";
        r3 = Reflect.apply(r4, r1, [r3]);
        H.own(r5, r0, r3, true);
        r4 = r5.join;
        r3 = "\n";
        r3 = Reflect.apply(r4, r5, [r3]);
        return r3;
      }
      r3 = "";
      return r3;
    }, env);
  }

  // F25664
  function make25664(env) {
    return H.capture(function fn25664(arg1) {
      var r0, r1, r2, r3;
      r1 = env;
      r1 = r1[0];
      if (!(r1)) {
        r2 = arg1;
        r3 = r2.name;
        r2 = env.p;
        r2 = r2[3];
        r1 = r3 !== r2;
      }
      return r1;
    }, env);
  }

  // F25665
  function make25665(env) {
    return H.capture(function fn25665(arg1) {
      const value = {type: "function", function: null};
      const value2 = {name: null, description: null, parameters: null};
      const get_name = arg1.name;
      value2.name = get_name;
      const get_description = arg1.description;
      value2.description = get_description;
      const get_parameters = arg1.parameters;
      value2.parameters = get_parameters;
      value.function = value2;
      return value;
    }, env);
  }

  // F25666
  function make25666(env) {
    return H.capture(function fn25666(arg1) {
      const get_name = arg1.name;
      const get_description = arg1.description;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "- ", [get_name, "：", get_description]);
    }, env);
  }

  return make2141(void 0);
};
