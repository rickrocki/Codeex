// Metro 2088 · findLocalAgentProvider
module.exports = function(H) {
  // F2089
  function make2089(env) {
    return H.capture(function module2088(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LOCAL_AGENT_PROVIDERS = void 0;
      exports.findLocalAgentProvider = make14661(scope);
      const value2 = {id: "deepseek", name: "DeepSeek", nameZh: "深度求索", region: "cn", endpoints: null};
      const value3 = [];
      const value4 = {protocol: "openai", labelKey: "endpointDefault", baseUrl: "https://api.deepseek.com"};
      value3[0] = value4;
      const value5 = {protocol: "anthropic", labelKey: "endpointDefault", baseUrl: "https://api.deepseek.com/anthropic"};
      value3[1] = value5;
      value2.endpoints = value3;
      const value6 = [];
      value6[0] = value2;
      const value7 = {id: "modelgo", name: "ModelGo", region: "cn", endpoints: null};
      const value8 = [];
      const value9 = {protocol: "openai", labelKey: "endpointCn", baseUrl: "https://api.modelgo.com/v1"};
      value8[0] = value9;
      value7.endpoints = value8;
      value6[1] = value7;
      const value10 = {id: "infistar", name: "InfiStar", nameZh: "无限星河 AI", region: "cn", endpoints: null};
      const value11 = [];
      const value12 = {protocol: "openai", labelKey: "endpointCn", baseUrl: "https://infistar.cc/v1"};
      value11[0] = value12;
      const value13 = {protocol: "openai", labelKey: "endpointGlobal", baseUrl: "https://infistar.ai/v1"};
      value11[1] = value13;
      value10.endpoints = value11;
      value6[2] = value10;
      const value14 = {id: "qwen", name: "Qwen (Alibaba Model Studio)", nameZh: "通义千问", region: "cn", endpoints: null};
      const value15 = [];
      const value16 = {protocol: "openai", labelKey: "endpointCn", baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1"};
      value15[0] = value16;
      const value17 = {protocol: "openai", labelKey: "endpointGlobal", baseUrl: "https://dashscope-intl.aliyuncs.com/compatible-mode/v1"};
      value15[1] = value17;
      const value18 = {protocol: "openai", labelKey: "endpointUs", baseUrl: "https://dashscope-us.aliyuncs.com/compatible-mode/v1"};
      value15[2] = value18;
      const value19 = {protocol: "openai", labelKey: "endpointHk", baseUrl: "https://cn-hongkong.dashscope.aliyuncs.com/compatible-mode/v1"};
      value15[3] = value19;
      value14.endpoints = value15;
      value6[3] = value14;
      const value20 = {id: "glm", name: "Zhipu GLM", nameZh: "智谱", region: "cn", endpoints: null};
      const value21 = [];
      const value22 = {protocol: "openai", labelKey: "endpointCn", baseUrl: "https://open.bigmodel.cn/api/paas/v4"};
      value21[0] = value22;
      const value23 = {protocol: "openai", labelKey: "endpointGlobal", baseUrl: "https://api.z.ai/api/paas/v4"};
      value21[1] = value23;
      const value24 = {protocol: "anthropic", labelKey: "endpointCn", baseUrl: "https://open.bigmodel.cn/api/anthropic"};
      value21[2] = value24;
      const value25 = {protocol: "responses", labelKey: "endpointCn", baseUrl: "https://open.bigmodel.cn/api/v1"};
      value21[3] = value25;
      value20.endpoints = value21;
      value6[4] = value20;
      const value26 = {id: "kimi", name: "Kimi (Moonshot AI)", nameZh: "月之暗面", region: "cn", endpoints: null};
      const value27 = [];
      const value28 = {protocol: "openai", labelKey: "endpointCn", baseUrl: "https://api.moonshot.cn/v1"};
      value27[0] = value28;
      const value29 = {protocol: "openai", labelKey: "endpointGlobal", baseUrl: "https://api.moonshot.ai/v1"};
      value27[1] = value29;
      const value30 = {protocol: "anthropic", labelKey: "endpointCn", baseUrl: "https://api.moonshot.cn/anthropic"};
      value27[2] = value30;
      value26.endpoints = value27;
      value6[5] = value26;
      const value31 = {id: "doubao", name: "Doubao (Volcengine Ark)", nameZh: "火山方舟", region: "cn", endpoints: null};
      const value32 = [];
      const value33 = {protocol: "openai", labelKey: "endpointDefault", baseUrl: "https://ark.cn-beijing.volces.com/api/v3"};
      value32[0] = value33;
      const value34 = {protocol: "responses", labelKey: "endpointDefault", baseUrl: "https://ark.cn-beijing.volces.com/api/v3"};
      value32[1] = value34;
      const value35 = {protocol: "anthropic", labelKey: "endpointDefault", baseUrl: "https://ark.cn-beijing.volces.com/api/compatible"};
      value32[2] = value35;
      value31.endpoints = value32;
      value6[6] = value31;
      const value36 = {id: "qianfan", name: "Ernie (Baidu Qianfan)", nameZh: "百度千帆", region: "cn", endpoints: null};
      const value37 = [];
      const value38 = {protocol: "openai", labelKey: "endpointDefault", baseUrl: "https://qianfan.baidubce.com/v2"};
      value37[0] = value38;
      value36.endpoints = value37;
      value6[7] = value36;
      const value39 = {id: "siliconflow", name: "SiliconFlow", nameZh: "硅基流动", region: "cn", endpoints: null};
      const value40 = [];
      const value41 = {protocol: "openai", labelKey: "endpointCn", baseUrl: "https://api.siliconflow.cn/v1"};
      value40[0] = value41;
      const value42 = {protocol: "openai", labelKey: "endpointGlobal", baseUrl: "https://api.siliconflow.com/v1"};
      value40[1] = value42;
      value39.endpoints = value40;
      value6[8] = value39;
      const value43 = {id: "minimax", name: "MiniMax", region: "cn", endpoints: null};
      const value44 = [];
      const value45 = {protocol: "openai", labelKey: "endpointCn", baseUrl: "https://api.minimax.cn/v1"};
      value44[0] = value45;
      const value46 = {protocol: "openai", labelKey: "endpointGlobal", baseUrl: "https://api.minimax.io/v1"};
      value44[1] = value46;
      value43.endpoints = value44;
      value6[9] = value43;
      const value47 = {id: "openai", name: "OpenAI", region: "global", endpoints: null};
      const value48 = [];
      const value49 = {protocol: "openai", labelKey: "endpointDefault", baseUrl: "https://api.openai.com/v1"};
      value48[0] = value49;
      const value50 = {protocol: "responses", labelKey: "endpointDefault", baseUrl: "https://api.openai.com/v1"};
      value48[1] = value50;
      value47.endpoints = value48;
      value6[10] = value47;
      const value51 = {id: "modelgo-global", name: "ModelGo", region: "global", endpoints: null};
      const value52 = [];
      const value53 = {protocol: "openai", labelKey: "endpointGlobal", baseUrl: "https://api.modelgo.ai/v1"};
      value52[0] = value53;
      value51.endpoints = value52;
      value6[11] = value51;
      const value54 = {id: "openrouter", name: "OpenRouter", region: "global", endpoints: null};
      const value55 = [];
      const value56 = {protocol: "openai", labelKey: "endpointDefault", baseUrl: "https://openrouter.ai/api/v1"};
      value55[0] = value56;
      value54.endpoints = value55;
      value6[12] = value54;
      const value57 = {id: "groq", name: "Groq", region: "global", endpoints: null};
      const value58 = [];
      const value59 = {protocol: "openai", labelKey: "endpointDefault", baseUrl: "https://api.groq.com/openai/v1"};
      value58[0] = value59;
      value57.endpoints = value58;
      value6[13] = value57;
      const value60 = {id: "gemini", name: "Google Gemini", region: "global", endpoints: null};
      const value61 = [];
      const value62 = {protocol: "openai", labelKey: "endpointDefault", baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai"};
      value61[0] = value62;
      const value63 = {protocol: "gemini", labelKey: "endpointDefault", baseUrl: "https://generativelanguage.googleapis.com/v1beta"};
      value61[1] = value63;
      value60.endpoints = value61;
      value6[14] = value60;
      const value64 = {id: "together", name: "Together AI", region: "global", endpoints: null};
      const value65 = [];
      const value66 = {protocol: "openai", labelKey: "endpointGlobal", baseUrl: "https://api.together.ai/v1"};
      value65[0] = value66;
      const value67 = {protocol: "openai", labelKey: "endpointUs", baseUrl: "https://us-api.together.ai/v1"};
      value65[1] = value67;
      value64.endpoints = value65;
      value6[15] = value64;
      const value68 = {id: "fireworks", name: "Fireworks AI", region: "global", endpoints: null};
      const value69 = [];
      const value70 = {protocol: "openai", labelKey: "endpointDefault", baseUrl: "https://api.fireworks.ai/inference/v1"};
      value69[0] = value70;
      value68.endpoints = value69;
      value6[16] = value68;
      const value71 = {id: "mistral", name: "Mistral AI", region: "global", endpoints: null};
      const value72 = [];
      const value73 = {protocol: "openai", labelKey: "endpointDefault", baseUrl: "https://api.mistral.ai/v1"};
      value72[0] = value73;
      value71.endpoints = value72;
      value6[17] = value71;
      const value74 = {id: "cerebras", name: "Cerebras", region: "global", endpoints: null};
      const value75 = [];
      const value76 = {protocol: "openai", labelKey: "endpointDefault", baseUrl: "https://api.cerebras.ai/v1"};
      value75[0] = value76;
      value74.endpoints = value75;
      value6[18] = value74;
      exports.LOCAL_AGENT_PROVIDERS = value6;
      scope[0] = value6;
      return void 0;
    }, env);
  }

  // F14661 · findLocalAgentProvider
  function make14661(env) {
    return H.capture(function findLocalAgentProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(null);
      r2 = arg1;
      r1[0] = r2;
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r2 = env;
      r3 = r2[0];
      r2 = r3.find;
      r1 = make25401(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F25401
  function make25401(env) {
    return H.capture(function fn25401(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  return make2089(void 0);
};
