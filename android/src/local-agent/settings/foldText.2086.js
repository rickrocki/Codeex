// Metro 2086 · foldText
module.exports = function(H) {
  // F2087
  function make2087(env) {
    return H.capture(function module2086(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_foldText = make14656(void 0);
      scope[2] = fn_foldText;
      const fn_tokensOf = make14657(void 0);
      scope[3] = fn_tokensOf;
      const fn_vendorOfText = make14658(scope);
      scope[5] = fn_vendorOfText;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.foldText = fn_foldText;
      exports.identifyVendor = make14659(scope);
      exports.tokensOf = fn_tokensOf;
      exports.vendorLogoOf = make14660(scope);
      exports.vendorOfText = fn_vendorOfText;
      const value2 = {terms: null};
      const value3 = ["deepseek", "深度求索", "深度探索"];
      value2.terms = value3;
      const value4 = ["deepseek"];
      value4[1] = value2;
      const value5 = [];
      value5[0] = value4;
      const value6 = {terms: null};
      const value7 = ["claude", "anthropic", "sonnet", "opus", "haiku"];
      value6.terms = value7;
      const value8 = ["anthropic"];
      value8[1] = value6;
      value5[1] = value8;
      const value9 = {terms: null, tokens: null};
      const value10 = ["openai", "chatgpt", "gpt", "codex", "davinci"];
      value9.terms = value10;
      const value11 = ["o1", "o3", "o4"];
      value9.tokens = value11;
      const value12 = ["openai"];
      value12[1] = value9;
      value5[2] = value12;
      const value13 = {terms: null};
      const value14 = ["gemini", "gemma", "google", "vertex", "bard"];
      value13.terms = value14;
      const value15 = ["google"];
      value15[1] = value13;
      value5[3] = value15;
      const value16 = {terms: null};
      const value17 = ["qwen", "qwq", "tongyi", "alibaba", "通义", "千问", "阿里"];
      value16.terms = value17;
      const value18 = ["alibaba"];
      value18[1] = value16;
      value5[4] = value18;
      const value19 = {terms: null};
      const value20 = ["kimi", "moonshot", "月之暗面"];
      value19.terms = value20;
      const value21 = ["moonshot"];
      value21[1] = value19;
      value5[5] = value21;
      const value22 = {terms: null};
      const value23 = ["glm", "chatglm", "zhipu", "智谱", "清言"];
      value22.terms = value23;
      const value24 = ["zhipu"];
      value24[1] = value22;
      value5[6] = value24;
      const value25 = {terms: null};
      const value26 = ["llama"];
      value25.terms = value26;
      const value27 = ["meta"];
      value27[1] = value25;
      value5[7] = value27;
      const value28 = {terms: null};
      const value29 = ["mistral", "mixtral", "codestral", "devstral", "magistral"];
      value28.terms = value29;
      const value30 = ["mistral"];
      value30[1] = value28;
      value5[8] = value30;
      const value31 = {terms: null};
      const value32 = ["grok", "xai"];
      value31.terms = value32;
      const value33 = ["xai"];
      value33[1] = value31;
      value5[9] = value33;
      const value34 = {terms: null};
      const value35 = ["cohere", "commandr"];
      value34.terms = value35;
      const value36 = ["cohere"];
      value36[1] = value34;
      value5[10] = value36;
      const value37 = {terms: null};
      const value38 = ["doubao", "bytedance", "豆包", "火山"];
      value37.terms = value38;
      const value39 = ["bytedance"];
      value39[1] = value37;
      value5[11] = value39;
      const value40 = {terms: null};
      const value41 = ["ernie", "wenxin", "baidu", "文心", "百度"];
      value40.terms = value41;
      const value42 = ["baidu"];
      value42[1] = value40;
      value5[12] = value42;
      const value43 = {terms: null};
      const value44 = ["hunyuan", "tencent", "混元", "腾讯"];
      value43.terms = value44;
      const value45 = ["tencent"];
      value45[1] = value43;
      value5[13] = value45;
      const value46 = {terms: null};
      const value47 = ["minimax", "abab", "海螺"];
      value46.terms = value47;
      const value48 = ["minimax"];
      value48[1] = value46;
      value5[14] = value48;
      const value49 = {terms: null};
      const value50 = ["nemotron", "nvidia", "英伟达"];
      value49.terms = value50;
      const value51 = ["nvidia"];
      value51[1] = value49;
      value5[15] = value51;
      const value52 = {terms: null, tokens: null};
      const value53 = ["microsoft", "azure"];
      value52.terms = value53;
      const value54 = ["phi", "phi3", "phi4", "phi35"];
      value52.tokens = value54;
      const value55 = ["microsoft"];
      value55[1] = value52;
      value5[16] = value55;
      const value56 = {terms: null};
      const value57 = ["openrouter"];
      value56.terms = value57;
      const value58 = ["openrouter"];
      value58[1] = value56;
      value5[17] = value58;
      const value59 = {terms: null};
      const value60 = ["siliconflow", "siliconcloud", "硅基流动"];
      value59.terms = value60;
      const value61 = ["siliconflow"];
      value61[1] = value59;
      value5[18] = value61;
      const value62 = {terms: null};
      const value63 = ["groq"];
      value62.terms = value63;
      const value64 = ["groq"];
      value64[1] = value62;
      value5[19] = value64;
      const value65 = {terms: null};
      const value66 = ["together"];
      value65.terms = value66;
      const value67 = ["together"];
      value67[1] = value65;
      value5[20] = value67;
      const value68 = {terms: null};
      const value69 = ["fireworks"];
      value68.terms = value69;
      const value70 = ["fireworks"];
      value70[1] = value68;
      value5[21] = value70;
      const value71 = {terms: null};
      const value72 = ["cerebras"];
      value71.terms = value72;
      const value73 = ["cerebras"];
      value73[1] = value71;
      value5[22] = value73;
      scope[4] = value5;
      return void 0;
    }, env);
  }

  // F14656 · foldText
  function make14656(env) {
    return H.capture(function foldText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r4 = "";
      r0 = r4;
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.toLowerCase;
        r3 = Reflect.apply(r1, r2, []);
        r2 = r3.replace;
        r1 = new RegExp(H.text[35], "gu");
        r0 = Reflect.apply(r2, r3, [r1, r4]);
      }
      return r0;
    }, env);
  }

  // F14657 · tokensOf
  function make14657(env) {
    return H.capture(function tokensOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      if (!(typeof r2 === "string")) {
        r0 = [];
      } else {
        r1 = r2.toLowerCase;
        r3 = Reflect.apply(r1, r2, []);
        r2 = r3.split;
        r1 = new RegExp(H.text[35], "u");
        r3 = Reflect.apply(r2, r3, [r1]);
        r2 = r3.filter;
        r1 = globalThis;
        r1 = H.globalValue("Boolean");
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F14658 · vendorOfText
  function make14658(env) {
    return H.capture(function vendorOfText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r4 = H.scope(null);
              r6 = arg1;
              r3 = void 0;
              r2 = void 0;
              r9 = void 0;
              r0 = void 0;
              r5 = void 0;
              r7 = r1[2];
              r7 = Reflect.apply(r7, r3, [r6]);
              r4[0] = r7;
              if (r7) { block = 44; continue; }
              r7 = "";
              return r7;
            case 44:
              handler = -1;
              r10 = r1[4];
              r8 = r10;
              r7 = H.begin(r8);
            case 54:
              handler = -1;
              r10 = r8;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r10 = r7;
              if (r10 === r3) { block = 197; continue; }
              handler = 190;
              r13 = r11;
              r10 = H.begin(r13);
              r11 = r13;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              r11 = r11 === r3;
              r12 = void 0;
              if (r11) { block = 99; continue; }
              r12 = r14;
            case 99:
              handler = 190;
              r2 = r12;
              r12 = void 0;
              if (r11) { block = 132; continue; }
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r13 = r10;
              r13 = r13 === r3;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 132; continue; }
              r12 = r14;
              r11 = r13;
            case 132:
              handler = 190;
              r9 = r12;
              if (r11) { block = 141; continue; }
              H.close(r10, false);
            case 141:
              handler = 190;
              r10 = r9;
              r10 = r10.terms;
              if (!r10) { block = 180; continue; }
              r10 = r9;
              r12 = r10.terms;
              r11 = r12.some;
              r10 = make25399(r4);
              r10 = Reflect.apply(r11, r12, [r10]);
              if (r10) { block = 182; continue; }
            case 180:
              handler = 190;
              block = 54; continue;
            case 182:
              handler = -1;
              r8 = r7;
              H.close(r8, false);
              return r2;
            case 190:
              handler = -1;
              r2 = caught;
              H.close(r7, true);
              throw r2;
            case 197:
              handler = -1;
              r2 = r1[3];
              r2 = Reflect.apply(r2, r3, [r6]);
              r4[1] = r2;
              r6 = r2.length;
              r2 = 0;
              if (!(r6 > r2)) { block = 377; continue; }
              r6 = r1[4];
              r2 = r6;
              r1 = H.begin(r2);
            case 234:
              handler = -1;
              r6 = r2;
              step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
              r6 = r1;
              if (r6 === r3) { block = 377; continue; }
              handler = 370;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r3;
              r8 = void 0;
              if (r7) { block = 279; continue; }
              r8 = r10;
            case 279:
              handler = 370;
              r0 = r8;
              r8 = void 0;
              if (r7) { block = 312; continue; }
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              r9 = r9 === r3;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 312; continue; }
              r8 = r10;
              r7 = r9;
            case 312:
              handler = 370;
              r5 = r8;
              if (r7) { block = 321; continue; }
              H.close(r6, false);
            case 321:
              handler = 370;
              r6 = r5;
              r6 = r6.tokens;
              if (!r6) { block = 360; continue; }
              r6 = r5;
              r8 = r6.tokens;
              r7 = r8.some;
              r6 = make25400(r4);
              r6 = Reflect.apply(r7, r8, [r6]);
              if (r6) { block = 362; continue; }
            case 360:
              handler = 370;
              block = 234; continue;
            case 362:
              handler = -1;
              r2 = r1;
              H.close(r2, false);
              return r0;
            case 370:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 377:
              handler = -1;
              r0 = "";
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

  // F14659 · identifyVendor
  function make14659(env) {
    return H.capture(function identifyVendor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r1 = arg1;
              r3 = void 0;
              r0 = void 0;
              if (!r1) { block = 121; continue; }
              if (!(typeof r1 === "object")) { block = 121; continue; }
              r2 = r1.modelName;
              r5 = [];
              r5[0] = r2;
              r2 = r1.model;
              r5[1] = r2;
              r2 = r1.providerName;
              r5[2] = r2;
              r1 = r1.provider;
              r5[3] = r1;
              r2 = r5;
              r1 = H.begin(r2);
            case 69:
              handler = -1;
              r5 = r2;
              step = H.next(r1); if (step) { r6 = step.value; } else { r1 = r6 = void 0; };
              r5 = r1;
              if (r5 === r3) { block = 115; continue; }
              handler = 108;
              r5 = r4[5];
              r5 = Reflect.apply(r5, r3, [r6]);
              r0 = r5;
              if (r5) { block = 100; continue; }
              block = 69; continue;
            case 100:
              handler = -1;
              r2 = r1;
              H.close(r2, false);
              return r0;
            case 108:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 115:
              handler = -1;
              r0 = "";
              return r0;
            case 121:
              handler = -1;
              r0 = "";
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

  // F14660 · vendorLogoOf
  function make14660(env) {
    return H.capture(function vendorLogoOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.VENDOR_LOGOS;
      r1 = arg1;
      r3 = r2[r1];
      r1 = null;
      if (r3) {
        r2 = {name: null, icon: null};
        r4 = r3.name;
        r2.name = r4;
        r3 = r3.icon;
        r2.icon = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F25399
  function make25399(env) {
    return H.capture(function fn25399(arg1) {
      const value = env[0];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  // F25400
  function make25400(env) {
    return H.capture(function fn25400(arg1) {
      const value = env[1];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  return make2087(void 0);
};
