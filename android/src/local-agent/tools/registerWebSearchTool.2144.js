// Metro 2144 · registerWebSearchTool
module.exports = function(H) {
  // F2145
  function make2145(env) {
    return H.capture(function module2144(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make15086(void 0);
      scope[8] = make15087(scope);
      scope[9] = make15088(scope);
      scope[10] = make15089(scope);
      scope[11] = make15090(scope);
      scope[12] = make15091(scope);
      scope[13] = make15092(scope);
      scope[14] = make15093(scope);
      scope[15] = make15094(scope);
      scope[16] = make15095(scope);
      scope[17] = make15096(scope);
      scope[18] = make15097(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.registerWebSearchTool = make15098(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 5;
      scope[4] = 8;
      scope[5] = 400;
      scope[6] = 3600;
      return void 0;
    }, env);
  }

  // F15086 · result
  function make15086(env) {
    return H.capture(function result(arg1, arg2, arg3) {
      const value = {toolCallId: "", ok: null, summary: null};
      value.ok = arg1;
      value.summary = arg2;
      H.spread(value, arg3);
      return value;
    }, env);
  }

  // F15087 · postJson
  function make15087(env) {
    return H.capture(function postJson(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F15088 · _postJson
  function make15088(env) {
    return H.capture(function _postJson() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25673(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F15089 · searchDeepSeek
  function make15089(env) {
    return H.capture(function searchDeepSeek(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F15090 · _searchDeepSeek
  function make15090(env) {
    return H.capture(function _searchDeepSeek() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25674(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F15091 · searchBocha
  function make15091(env) {
    return H.capture(function searchBocha(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F15092 · _searchBocha
  function make15092(env) {
    return H.capture(function _searchBocha() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25675(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F15093 · searchTavily
  function make15093(env) {
    return H.capture(function searchTavily(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[15];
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

  // F15094 · _searchTavily
  function make15094(env) {
    return H.capture(function _searchTavily() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25676(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[15] = r2;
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

  // F15095 · search
  function make15095(env) {
    return H.capture(function search(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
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

  // F15096 · _search
  function make15096(env) {
    return H.capture(function _search() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25677(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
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

  // F15097 · formatResults
  function make15097(env) {
    return H.capture(function formatResults(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r18 = env;
            r17 = arg3;
            r8 = {query: null};
            r6 = arg2;
            r8.query = r6;
            r7 = "localAgentChat.tool.webSearch.resultsHeader";
            r5 = void 0;
            r6 = arg1;
            r7 = Reflect.apply(r6, r5, [r7, r8]);
            r6 = [];
            r16 = r7.length;
            r8 = r17.length;
            r2 = 0;
            r5 = r2 < r8;
            r4 = 2;
            r3 = 1;
            r15 = globalThis;
            r14 = "\n";
            r13 = ". ";
            r12 = "";
            r11 = "…";
            r10 = "）";
            r9 = "（";
            r0 = 0;
            if (!r5) { block = 316; continue; }
          case 102:
            r8 = r17[r0];
            r23 = r8.title;
            r1 = r0;
            r19 = r16;
            if (r23) { block = 125; continue; }
            r23 = r8.url;
          case 125:
            r20 = r8.date;
            r22 = r12;
            if (!r20) { block = 160; continue; }
            r21 = r8.date;
            r20 = H.globalValue("HermesInternal");
            r20 = r20.concat;
            r22 = Reflect.apply(r20, r9, [r21, r10]);
          case 160:
            r21 = r8.url;
            r24 = r8.snippet;
            r5 = r18[5];
            r8 = r24.length;
            r20 = r24;
            if (!(r8 > r5)) { block = 215; continue; }
            r8 = r24.slice;
            r24 = Reflect.apply(r8, r24, [r2, r5]);
            r8 = H.globalValue("HermesInternal");
            r8 = r8.concat;
            r20 = Reflect.apply(r8, r12, [r24, r11]);
          case 215:
            r1 = r1 + r3;
            r8 = H.globalValue("HermesInternal");
            r8 = r8.concat;
            r33 = r12;
            r32 = r1;
            r31 = r13;
            r30 = r23;
            r29 = r22;
            r28 = r14;
            r27 = r21;
            r26 = r14;
            r25 = r20;
            r8 = Reflect.apply(r8, r33, [r32, r31, r30, r29, r28, r27, r26, r25]);
            r20 = r8.length;
            r20 = r19 + r20;
            r5 = r18[6];
            if (r20 > r5) { block = 316; continue; }
            r20 = r6.push;
            r20 = Reflect.apply(r20, r6, [r8]);
            r8 = r8.length;
            r8 = r8 + r4;
            r16 = r19 + r8;
            r8 = r17.length;
            r0 = r1;
            if (r0 < r8) { block = 102; continue; }
          case 316:
            r8 = [];
            r8[0] = r7;
            r32 = r8;
            r31 = r6;
            r30 = r3;
            r3 = H.append(r32, r31, r30);
            r7 = r8.join;
            r6 = "\n\n";
            r6 = Reflect.apply(r7, r8, [r6]);
            return r6;
        }
      }
    }, env);
  }

  // F15098 · registerWebSearchTool
  function make15098(env) {
    return H.capture(function registerWebSearchTool(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_registerTool = value4.registerTool;
      const scope = H.scope(env);
      scope[0] = arg1;
      const value5 = {name: "web_search", description: null, parameters: null, execute: null};
      const value6 = arg1("localAgentChat.tool.webSearch.desc");
      value5.description = value6;
      const value7 = {type: "object", properties: null, required: null, additionalProperties: false};
      const value8 = {query: null, count: null};
      const value9 = {type: "string", description: null};
      const value10 = arg1("localAgentChat.tool.param.searchQuery");
      value9.description = value10;
      value8.query = value9;
      const value11 = {type: "integer", description: null};
      const value12 = arg1("localAgentChat.tool.param.searchCount");
      value11.description = value12;
      value8.count = value11;
      value7.properties = value8;
      const value13 = ["query"];
      value7.required = value13;
      value5.parameters = value7;
      const scope2 = H.scope(scope);
      scope2[0] = void 0;
      const value14 = env[2];
      const get_default = value14.default;
      const value15 = make33316(scope2);
      const value16 = get_default(value15);
      scope2[0] = value16;
      value5.execute = make33317(scope2);
      get_registerTool(value5);
      return void 0;
    }, env);
  }

  // F25673
  function make25673(env) {
    return H.capture(function fn25673(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make33311(scope));
    }, env);
  }

  // F25674
  function make25674(env) {
    return H.capture(function fn25674(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make33312(scope));
    }, env);
  }

  // F25675
  function make25675(env) {
    return H.capture(function fn25675(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make33313(scope));
    }, env);
  }

  // F25676
  function make25676(env) {
    return H.capture(function fn25676(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make33314(scope));
    }, env);
  }

  // F25677
  function make25677(env) {
    return H.capture(function fn25677(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = 0;
      return H.generator(make33315(scope));
    }, env);
  }

  // F33311 · ?anon_0_
  function make33311(env) {
    return H.capture(function fn33311(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 454; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 417; continue; }
              handler = 406;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r5 = r1[4];
              r5[0] = r0;
              r5 = r5[0];
              r7 = r5.ok;
              r5 = r1[4];
              if (r7) { block = 153; continue; }
              r7 = globalThis;
              r9 = H.globalValue("Error");
              r8 = r5[0];
              r10 = r8.status;
              r7 = H.globalValue("HermesInternal");
              r8 = r7.concat;
              r7 = "http-";
              r19 = Reflect.apply(r8, r7, [r10]);
              r8 = void 0;
              r20 = r8;
              r7 = Reflect.construct(r9, [r19]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 153:
              handler = 406;
              r7 = r5[0];
              r5 = r7.json;
              r7 = Reflect.apply(r5, r7, []);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 186:
              handler = 406;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 406;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 214:
              handler = 406;
              r5 = 1;
              if (r3 === r5) { block = 397; continue; }
              if (r3 === r4) { block = 378; continue; }
              r7 = H.scope(null);
              r1[4] = r7;
              r10 = r1[0];
              r17 = r1[1];
              r14 = r1[2];
              r11 = r1[3];
              r9 = void 0;
              r7[0] = r9;
              r12 = globalThis;
              r8 = H.globalValue("fetch");
              r7 = {method: "POST", headers: null, body: null, signal: null};
              r13 = {"content-type": "application/json", accept: "application/json", authorization: null};
              r15 = H.globalValue("HermesInternal");
              r16 = r15.concat;
              r15 = "Bearer ";
              r15 = Reflect.apply(r16, r15, [r17]);
              r13.authorization = r15;
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r12 = Reflect.apply(r12, r13, [r14]);
              r7.body = r12;
              r7.signal = r11;
              r7 = Reflect.apply(r8, r9, [r10, r7]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 378:
              handler = 406;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 397:
              handler = 406;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 406:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 417:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 452; continue; }
              if (r3 === r4) { block = 440; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 440:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 452:
              handler = -1;
              throw r0;
            case 454:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F33312 · ?anon_0_
  function make33312(env) {
    return H.capture(function fn33312(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 456; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 419; continue; }
              handler = 408;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 226; continue; }
              r5 = 1;
              if (r3 === r5) { block = 217; continue; }
              if (r3 === r4) { block = 198; continue; }
              r5 = r1[4];
              r5[0] = r0;
              r7 = globalThis;
              r8 = H.globalValue("Array");
              r7 = r8.isArray;
              r5 = r5[0];
              r5 = r5.results;
              r5 = Reflect.apply(r7, r8, [r5]);
              if (r5) { block = 121; continue; }
              r7 = [];
              block = 135; continue;
            case 121:
              handler = 408;
              r5 = r1[4];
              r5 = r5[0];
              r7 = r5.results;
            case 135:
              handler = 408;
              r5 = r1[4];
              r5[1] = r7;
              r9 = r5[1];
              r8 = r9.map;
              r5 = void 0;
              r7 = make37192(r5);
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = r8.filter;
              r5 = make37193(r5);
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 198:
              handler = 408;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 217:
              handler = 408;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 226:
              handler = 408;
              r5 = 1;
              if (r3 === r5) { block = 399; continue; }
              if (r3 === r4) { block = 380; continue; }
              r8 = H.scope(null);
              r1[4] = r8;
              r7 = r1[0];
              r14 = r1[1];
              r13 = r1[2];
              r17 = r1[3];
              r11 = void 0;
              r8[0] = r11;
              r8[1] = r11;
              r8 = env.p;
              r10 = r8[8];
              r16 = r7.baseUrl;
              r8 = globalThis;
              r8 = H.globalValue("HermesInternal");
              r15 = r8.concat;
              r9 = "/v1/tools/search";
              r8 = "";
              r20 = Reflect.apply(r15, r8, [r16, r9]);
              r19 = r7.apiKey;
              r7 = {query: null, count: null, need_content: false};
              r7.query = r14;
              r7.count = r13;
              r21 = void 0;
              r18 = r7;
              r7 = Reflect.apply(r10, r21, [r20, r19, r18, r17]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 380:
              handler = 408;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 399:
              handler = 408;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 408:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 419:
              handler = -1;
              r5 = 1;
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
              r1[6] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33313 · ?anon_0_
  function make33313(env) {
    return H.capture(function fn33313(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 587; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 550; continue; }
              handler = 539;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 349; continue; }
              r5 = 1;
              if (r3 === r5) { block = 340; continue; }
              if (r3 === r4) { block = 321; continue; }
              r5 = r1[4];
              r5[0] = r0;
              r5 = r5[0];
              r5 = r5.data;
              if (!r5) { block = 117; continue; }
              r5 = r1[4];
              r5 = r5[0];
              r5 = r5.data;
              if (typeof r5 === "object") { block = 127; continue; }
            case 117:
              handler = 539;
              r5 = r1[4];
              r7 = r5[0];
              block = 140; continue;
            case 127:
              handler = 539;
              r5 = r1[4];
              r5 = r5[0];
              r7 = r5.data;
            case 140:
              handler = 539;
              r5 = r1[4];
              r5[1] = r7;
              r5 = r5[1];
              r5 = r5.webPages;
              if (!r5) { block = 183; continue; }
              r5 = r1[4];
              r5 = r5[1];
              r5 = r5.webPages;
              if (typeof r5 === "object") { block = 187; continue; }
            case 183:
              handler = 539;
              r7 = {};
              block = 201; continue;
            case 187:
              handler = 539;
              r5 = r1[4];
              r5 = r5[1];
              r7 = r5.webPages;
            case 201:
              handler = 539;
              r5 = r1[4];
              r5[2] = r7;
              r7 = globalThis;
              r8 = H.globalValue("Array");
              r7 = r8.isArray;
              r5 = r5[2];
              r5 = r5.value;
              r5 = Reflect.apply(r7, r8, [r5]);
              if (r5) { block = 245; continue; }
              r7 = [];
              block = 258; continue;
            case 245:
              handler = 539;
              r5 = r1[4];
              r5 = r5[2];
              r7 = r5.value;
            case 258:
              handler = 539;
              r5 = r1[4];
              r5[3] = r7;
              r9 = r5[3];
              r8 = r9.map;
              r5 = void 0;
              r7 = make37194(r5);
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = r8.filter;
              r5 = make37195(r5);
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 321:
              handler = 539;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 340:
              handler = 539;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 349:
              handler = 539;
              r5 = 1;
              if (r3 === r5) { block = 530; continue; }
              if (r3 === r4) { block = 511; continue; }
              r8 = H.scope(null);
              r1[4] = r8;
              r7 = r1[0];
              r14 = r1[1];
              r13 = r1[2];
              r17 = r1[3];
              r11 = void 0;
              r8[0] = r11;
              r8[1] = r11;
              r8[2] = r11;
              r8[3] = r11;
              r8 = env.p;
              r10 = r8[8];
              r16 = r7.baseUrl;
              r8 = globalThis;
              r8 = H.globalValue("HermesInternal");
              r15 = r8.concat;
              r9 = "/v1/web-search";
              r8 = "";
              r20 = Reflect.apply(r15, r8, [r16, r9]);
              r19 = r7.apiKey;
              r7 = {query: null, count: null, summary: true, freshness: "noLimit"};
              r7.query = r14;
              r7.count = r13;
              r21 = void 0;
              r18 = r7;
              r7 = Reflect.apply(r10, r21, [r20, r19, r18, r17]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 511:
              handler = 539;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 530:
              handler = 539;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 539:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 550:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 585; continue; }
              if (r3 === r4) { block = 573; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 573:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 585:
              handler = -1;
              throw r0;
            case 587:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33314 · ?anon_0_
  function make33314(env) {
    return H.capture(function fn33314(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 456; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 419; continue; }
              handler = 408;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 226; continue; }
              r5 = 1;
              if (r3 === r5) { block = 217; continue; }
              if (r3 === r4) { block = 198; continue; }
              r5 = r1[4];
              r5[0] = r0;
              r7 = globalThis;
              r8 = H.globalValue("Array");
              r7 = r8.isArray;
              r5 = r5[0];
              r5 = r5.results;
              r5 = Reflect.apply(r7, r8, [r5]);
              if (r5) { block = 121; continue; }
              r7 = [];
              block = 135; continue;
            case 121:
              handler = 408;
              r5 = r1[4];
              r5 = r5[0];
              r7 = r5.results;
            case 135:
              handler = 408;
              r5 = r1[4];
              r5[1] = r7;
              r9 = r5[1];
              r8 = r9.map;
              r5 = void 0;
              r7 = make37196(r5);
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = r8.filter;
              r5 = make37197(r5);
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 198:
              handler = 408;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 217:
              handler = 408;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 226:
              handler = 408;
              r5 = 1;
              if (r3 === r5) { block = 399; continue; }
              if (r3 === r4) { block = 380; continue; }
              r8 = H.scope(null);
              r1[4] = r8;
              r7 = r1[0];
              r14 = r1[1];
              r13 = r1[2];
              r17 = r1[3];
              r11 = void 0;
              r8[0] = r11;
              r8[1] = r11;
              r8 = env.p;
              r10 = r8[8];
              r16 = r7.baseUrl;
              r8 = globalThis;
              r8 = H.globalValue("HermesInternal");
              r15 = r8.concat;
              r9 = "/search";
              r8 = "";
              r20 = Reflect.apply(r15, r8, [r16, r9]);
              r19 = r7.apiKey;
              r7 = {query: null, max_results: null, search_depth: "basic", include_answer: false};
              r7.query = r14;
              r7.max_results = r13;
              r21 = void 0;
              r18 = r7;
              r7 = Reflect.apply(r10, r21, [r20, r19, r18, r17]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 380:
              handler = 408;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 399:
              handler = 408;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 408:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 419:
              handler = -1;
              r5 = 1;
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
              r1[6] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33315 · ?anon_0_
  function make33315(env) {
    return H.capture(function fn33315(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 309; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 272; continue; }
              handler = 261;
              r2 = r4;
              r1[4] = r4;
              r5 = 1;
              if (r3 === r5) { block = 252; continue; }
              if (r3 === r4) { block = 233; continue; }
              r5 = env.p;
              r11 = r1[0];
              r10 = r1[1];
              r9 = r1[2];
              r8 = r1[3];
              r12 = r11.provider;
              r7 = "deepseek";
              if (r12 === r7) { block = 192; continue; }
              r12 = r11.provider;
              r7 = "bocha";
              if (r12 === r7) { block = 151; continue; }
              r12 = r5[14];
              r17 = void 0;
              r16 = r11;
              r15 = r10;
              r14 = r9;
              r13 = r8;
              r12 = Reflect.apply(r12, r17, [r16, r15, r14, r13]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r12;
              return r7;
            case 151:
              handler = 261;
              r12 = r5[12];
              r17 = void 0;
              r16 = r11;
              r15 = r10;
              r14 = r9;
              r13 = r8;
              r12 = Reflect.apply(r12, r17, [r16, r15, r14, r13]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r12;
              return r7;
            case 192:
              handler = 261;
              r7 = r5[10];
              r17 = void 0;
              r16 = r11;
              r15 = r10;
              r14 = r9;
              r13 = r8;
              r7 = Reflect.apply(r7, r17, [r16, r15, r14, r13]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 233:
              handler = 261;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 252:
              handler = 261;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 261:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 272:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 307; continue; }
              if (r3 === r4) { block = 295; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 295:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 307:
              handler = -1;
              throw r0;
            case 309:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F33316
  function make33316(env) {
    return H.capture(function fn33316(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make37198(scope));
    }, env);
  }

  // F33317 · execute
  function make33317(env) {
    return H.capture(function execute(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F37192
  function make37192(env) {
    return H.capture(function fn37192(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 14; continue; }
            if (typeof r2 === "object") { block = 16; continue; }
          case 14:
            r2 = {};
          case 16:
            r6 = r2.title;
            r3 = "";
            r1 = r3;
            if (!(typeof r6 === "string")) { block = 74; continue; }
            r5 = r6.replace;
            r4 = " ";
            r0 = new RegExp("\\s+", "g");
            r4 = Reflect.apply(r5, r6, [r0, r4]);
            r0 = r4.trim;
            r1 = Reflect.apply(r0, r4, []);
          case 74:
            r0 = {title: null, url: null, snippet: null};
            r0.title = r1;
            r7 = r2.url;
            r1 = r3;
            if (!(typeof r7 === "string")) { block = 142; continue; }
            r6 = r7.replace;
            r5 = " ";
            r4 = new RegExp("\\s+", "g");
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r4 = r5.trim;
            r1 = Reflect.apply(r4, r5, []);
          case 142:
            r0.url = r1;
            r7 = r2.summary;
            r1 = r3;
            if (!(typeof r7 === "string")) { block = 200; continue; }
            r6 = r7.replace;
            r5 = " ";
            r4 = new RegExp("\\s+", "g");
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r4 = r5.trim;
            r1 = Reflect.apply(r4, r5, []);
          case 200:
            if (r1) { block = 261; continue; }
            r8 = r2.snippet;
            r4 = r3;
            if (!(typeof r8 === "string")) { block = 258; continue; }
            r7 = r8.replace;
            r6 = " ";
            r5 = new RegExp("\\s+", "g");
            r6 = Reflect.apply(r7, r8, [r5, r6]);
            r5 = r6.trim;
            r4 = Reflect.apply(r5, r6, []);
          case 258:
            r1 = r4;
          case 261:
            r0.snippet = r1;
            r7 = r2.date;
            r1 = r3;
            if (!(typeof r7 === "string")) { block = 320; continue; }
            r6 = r7.replace;
            r5 = " ";
            r4 = new RegExp("\\s+", "g");
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r4 = r5.trim;
            r1 = Reflect.apply(r4, r5, []);
          case 320:
            if (r1) { block = 327; continue; }
            r1 = {};
            block = 392; continue;
          case 327:
            r6 = r2.date;
            if (!(typeof r6 === "string")) { block = 379; continue; }
            r5 = r6.replace;
            r4 = " ";
            r2 = new RegExp("\\s+", "g");
            r4 = Reflect.apply(r5, r6, [r2, r4]);
            r2 = r4.trim;
            r3 = Reflect.apply(r2, r4, []);
          case 379:
            r2 = {date: null};
            r2.date = r3;
            r1 = r2;
          case 392:
            r10 = r0;
            r9 = r1;
            r1 = H.spread(r10, r9);
            return r0;
        }
      }
    }, env);
  }

  // F37193
  function make37193(env) {
    return H.capture(function fn37193(arg1) {
      return arg1.url;
    }, env);
  }

  // F37194
  function make37194(env) {
    return H.capture(function fn37194(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 14; continue; }
            if (typeof r2 === "object") { block = 16; continue; }
          case 14:
            r2 = {};
          case 16:
            r6 = r2.name;
            r3 = "";
            r1 = r3;
            if (!(typeof r6 === "string")) { block = 74; continue; }
            r5 = r6.replace;
            r4 = " ";
            r0 = new RegExp("\\s+", "g");
            r4 = Reflect.apply(r5, r6, [r0, r4]);
            r0 = r4.trim;
            r1 = Reflect.apply(r0, r4, []);
          case 74:
            if (r1) { block = 134; continue; }
            r7 = r2.title;
            r0 = r3;
            if (!(typeof r7 === "string")) { block = 131; continue; }
            r6 = r7.replace;
            r5 = " ";
            r4 = new RegExp("\\s+", "g");
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r4 = r5.trim;
            r0 = Reflect.apply(r4, r5, []);
          case 131:
            r1 = r0;
          case 134:
            r0 = {title: null, url: null, snippet: null};
            r0.title = r1;
            r7 = r2.url;
            r1 = r3;
            if (!(typeof r7 === "string")) { block = 202; continue; }
            r6 = r7.replace;
            r5 = " ";
            r4 = new RegExp("\\s+", "g");
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r4 = r5.trim;
            r1 = Reflect.apply(r4, r5, []);
          case 202:
            r0.url = r1;
            r7 = r2.summary;
            r1 = r3;
            if (!(typeof r7 === "string")) { block = 260; continue; }
            r6 = r7.replace;
            r5 = " ";
            r4 = new RegExp("\\s+", "g");
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r4 = r5.trim;
            r1 = Reflect.apply(r4, r5, []);
          case 260:
            if (r1) { block = 321; continue; }
            r8 = r2.snippet;
            r4 = r3;
            if (!(typeof r8 === "string")) { block = 318; continue; }
            r7 = r8.replace;
            r6 = " ";
            r5 = new RegExp("\\s+", "g");
            r6 = Reflect.apply(r7, r8, [r5, r6]);
            r5 = r6.trim;
            r4 = Reflect.apply(r5, r6, []);
          case 318:
            r1 = r4;
          case 321:
            r0.snippet = r1;
            r7 = r2.datePublished;
            r1 = r3;
            if (!(typeof r7 === "string")) { block = 380; continue; }
            r6 = r7.replace;
            r5 = " ";
            r4 = new RegExp("\\s+", "g");
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r4 = r5.trim;
            r1 = Reflect.apply(r4, r5, []);
          case 380:
            if (r1) { block = 387; continue; }
            r1 = {};
            block = 452; continue;
          case 387:
            r6 = r2.datePublished;
            if (!(typeof r6 === "string")) { block = 439; continue; }
            r5 = r6.replace;
            r4 = " ";
            r2 = new RegExp("\\s+", "g");
            r4 = Reflect.apply(r5, r6, [r2, r4]);
            r2 = r4.trim;
            r3 = Reflect.apply(r2, r4, []);
          case 439:
            r2 = {date: null};
            r2.date = r3;
            r1 = r2;
          case 452:
            r10 = r0;
            r9 = r1;
            r1 = H.spread(r10, r9);
            return r0;
        }
      }
    }, env);
  }

  // F37195
  function make37195(env) {
    return H.capture(function fn37195(arg1) {
      return arg1.url;
    }, env);
  }

  // F37196
  function make37196(env) {
    return H.capture(function fn37196(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 14; continue; }
            if (typeof r2 === "object") { block = 16; continue; }
          case 14:
            r2 = {};
          case 16:
            r6 = r2.title;
            r3 = "";
            r1 = r3;
            if (!(typeof r6 === "string")) { block = 74; continue; }
            r5 = r6.replace;
            r4 = " ";
            r0 = new RegExp("\\s+", "g");
            r4 = Reflect.apply(r5, r6, [r0, r4]);
            r0 = r4.trim;
            r1 = Reflect.apply(r0, r4, []);
          case 74:
            r0 = {title: null, url: null, snippet: null};
            r0.title = r1;
            r7 = r2.url;
            r1 = r3;
            if (!(typeof r7 === "string")) { block = 142; continue; }
            r6 = r7.replace;
            r5 = " ";
            r4 = new RegExp("\\s+", "g");
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r4 = r5.trim;
            r1 = Reflect.apply(r4, r5, []);
          case 142:
            r0.url = r1;
            r7 = r2.content;
            r1 = r3;
            if (!(typeof r7 === "string")) { block = 200; continue; }
            r6 = r7.replace;
            r5 = " ";
            r4 = new RegExp("\\s+", "g");
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r4 = r5.trim;
            r1 = Reflect.apply(r4, r5, []);
          case 200:
            r0.snippet = r1;
            r7 = r2.published_date;
            r1 = r3;
            if (!(typeof r7 === "string")) { block = 259; continue; }
            r6 = r7.replace;
            r5 = " ";
            r4 = new RegExp("\\s+", "g");
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r4 = r5.trim;
            r1 = Reflect.apply(r4, r5, []);
          case 259:
            if (r1) { block = 266; continue; }
            r1 = {};
            block = 331; continue;
          case 266:
            r6 = r2.published_date;
            if (!(typeof r6 === "string")) { block = 318; continue; }
            r5 = r6.replace;
            r4 = " ";
            r2 = new RegExp("\\s+", "g");
            r4 = Reflect.apply(r5, r6, [r2, r4]);
            r2 = r4.trim;
            r3 = Reflect.apply(r2, r4, []);
          case 318:
            r2 = {date: null};
            r2.date = r3;
            r1 = r2;
          case 331:
            r9 = r0;
            r8 = r1;
            r1 = H.spread(r9, r8);
            return r0;
        }
      }
    }, env);
  }

  // F37197
  function make37197(env) {
    return H.capture(function fn37197(arg1) {
      return arg1.url;
    }, env);
  }

  // F37198 · ?anon_0_
  function make37198(env) {
    return H.capture(function fn37198(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var step;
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
              if (r0 === r4) { block = 1278; continue; }
              r0 = arg2;
              r3 = arg1;
              r21 = r2;
              r7 = 3;
              r5 = 1;
              r20 = 0;
              r19 = "localAgentChat.tool.webSearch.noService";
              r18 = void 0;
              r17 = false;
              r16 = "localAgentChat.tool.webSearch.empty";
              r15 = true;
              r14 = "localAgentChat.tool.webSearch.failed";
              r13 = globalThis;
              r12 = "search-failed";
              r11 = "localAgentChat.tool.webSearch.noQuery";
              r10 = env.p;
              r9 = "";
              r8 = "localAgentChat.tool.webSearch.found";
              if (r21 === r7) { block = 1244; continue; }
            case 85:
              handler = 1196;
              r2 = r4;
              r1[9] = r4;
              r21 = r1[8];
              if (r20 === r21) { block = 488; continue; }
              if (r5 === r21) { block = 468; continue; }
              if (r4 === r21) { block = 356; continue; }
              if (r3 === r5) { block = 347; continue; }
              if (r3 === r4) { block = 317; continue; }
              r21 = r1[4];
              r21[6] = r0;
              r21 = r21[6];
              r21 = r21.length;
              if (r21 === r20) { block = 300; continue; }
              r25 = r1[4];
              r21 = r1[5];
              r26 = r21.p.p;
              r23 = r26[7];
              r24 = r21.p;
              r22 = r24[0];
              r21 = {count: null};
              r27 = r25[6];
              r27 = r27.length;
              r21.count = r27;
              r22 = Reflect.apply(r22, r18, [r8, r21]);
              r21 = {content: null, data: null};
              r28 = r26[18];
              r27 = r24[0];
              r26 = r25[1];
              r24 = r25[6];
              r24 = Reflect.apply(r28, r18, [r27, r26, r24]);
              r21.content = r24;
              r24 = {query: null, results: null};
              r26 = r25[1];
              r24.query = r26;
              r25 = r25[6];
              r24.results = r25;
              r21.data = r24;
              r22 = Reflect.apply(r23, r18, [r15, r22, r21]);
              r1[7] = r20;
              r21 = r1[2];
              H.close(r21, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 300:
              handler = 1196;
              r21 = r1[4];
              r21[4] = r15;
              r1[7] = r20;
              block = 824; continue;
            case 317:
              handler = 1196;
              r1[7] = r20;
              r21 = r1[2];
              H.close(r21, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 347:
              handler = 1196;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 356:
              handler = 1196;
              r21 = r1[4];
              r22 = r1[6];
              r6 = r22;
              r1[7] = r5;
              r21[8] = r22;
              r22 = r21[8];
              r21 = H.globalValue("Error");
              r21 = r22 instanceof r21;
              r22 = r12;
              if (!r21) { block = 451; continue; }
              r21 = r1[4];
              r24 = new RegExp("^http-\\d+$", "");
              r23 = r24.test;
              r21 = r21[8];
              r21 = r21.message;
              r21 = Reflect.apply(r23, r24, [r21]);
              r22 = r12;
              if (!r21) { block = 451; continue; }
              r21 = r1[4];
              r21 = r21[8];
              r22 = r21.message;
            case 451:
              handler = 1196;
              r21 = r1[4];
              r21[3] = r22;
              r1[7] = r20;
              block = 824; continue;
            case 468:
              handler = 1196;
              r21 = r1[6];
              r6 = r21;
              r1[7] = r20;
              r22 = r1[2];
              H.close(r22, true);
              throw r21;
            case 488:
              handler = 1196;
              if (r3 === r5) { block = 1187; continue; }
              if (r3 === r4) { block = 1168; continue; }
              r1[5] = r10;
              r23 = H.scope(null);
              r1[4] = r23;
              r24 = r1[0];
              r21 = r1[1];
              r23[0] = r21;
              r23[1] = r18;
              r23[2] = r18;
              r23[3] = r18;
              r23[4] = r18;
              r23[5] = r18;
              r23[6] = r18;
              r23[7] = r18;
              r21 = r24.query;
              r22 = r9;
              if (!(typeof r21 === "string")) { block = 588; continue; }
              r25 = r24.query;
              r21 = r25.trim;
              r22 = Reflect.apply(r21, r25, []);
            case 588:
              handler = 1196;
              r23[1] = r22;
              r21 = r10.p.p;
              if (r22) { block = 652; continue; }
              r26 = r21[7];
              r22 = r10.p;
              r22 = r22[0];
              r25 = Reflect.apply(r22, r18, [r11]);
              r22 = {errorCode: "bad-arguments"};
              r25 = Reflect.apply(r26, r18, [r17, r25, r22]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r25;
              return r22;
            case 652:
              handler = 1196;
              r25 = r21[0];
              r22 = r21[1];
              r22 = r22[2];
              r22 = Reflect.apply(r25, r18, [r22]);
              r22 = r22.resolveSearchCandidates;
              r22 = Reflect.apply(r22, r18, []);
              r25 = r22.length;
              if (r25 === r20) { block = 1115; continue; }
              r25 = r24.count;
              if (!(typeof r25 === "number")) { block = 728; continue; }
              r27 = H.globalValue("Number");
              r26 = r27.isFinite;
              r25 = r24.count;
              r25 = Reflect.apply(r26, r27, [r25]);
              if (r25) { block = 734; continue; }
            case 728:
              handler = 1196;
              r29 = r21[3];
              block = 756; continue;
            case 734:
              handler = 1196;
              r26 = H.globalValue("Math");
              r25 = r26.trunc;
              r24 = r24.count;
              r29 = Reflect.apply(r25, r26, [r24]);
            case 756:
              handler = 1196;
              r27 = H.globalValue("Math");
              r26 = r27.min;
              r25 = r21[4];
              r28 = H.globalValue("Math");
              r24 = r28.max;
              r24 = Reflect.apply(r24, r28, [r5, r29]);
              r24 = Reflect.apply(r26, r27, [r25, r24]);
              r23[2] = r24;
              r23[3] = r12;
              r23[4] = r17;
              r1[3] = r22;
              r23 = r22;
              r22 = H.begin(r23);
              r1[3] = r23;
              r1[2] = r22;
            case 824:
              handler = 1196;
              r23 = r1[3];
              r22 = r1[2];
              step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
              r1[2] = r22;
              if (r22 === r18) { block = 922; continue; }
              r22 = r1[4];
              r22[5] = r23;
              r23 = r1[5];
              r1[7] = r4;
              r23 = r23.p.p;
              r26 = r23[16];
              r33 = r22[5];
              r32 = r22[1];
              r31 = r22[2];
              r22 = r22[0];
              r30 = r22.signal;
              r34 = void 0;
              r23 = Reflect.apply(r26, r34, [r33, r32, r31, r30]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 922:
              handler = 1196;
              r26 = r1[4];
              r24 = r26[4];
              r22 = r1[5];
              r23 = r22.p;
              if (r24) { block = 1009; continue; }
              r24 = r22.p.p;
              r27 = r24[7];
              r25 = r23[0];
              r24 = {code: null};
              r28 = r26[3];
              r24.code = r28;
              r25 = Reflect.apply(r25, r18, [r14, r24]);
              r24 = {errorCode: "search-failed"};
              r25 = Reflect.apply(r27, r18, [r17, r25, r24]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r25;
              return r24;
            case 1009:
              handler = 1196;
              r24 = r23[0];
              r23 = {query: null};
              r25 = r26[1];
              r23.query = r25;
              r23 = Reflect.apply(r24, r18, [r16, r23]);
              r26[7] = r23;
              r22 = r22.p.p;
              r24 = r22[7];
              r23 = r26[7];
              r22 = {content: null, data: null};
              r25 = r26[7];
              r22.content = r25;
              r25 = {query: null, results: null};
              r26 = r26[1];
              r25.query = r26;
              r26 = [];
              r25.results = r26;
              r22.data = r25;
              r23 = Reflect.apply(r24, r18, [r15, r23, r22]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 1115:
              handler = 1196;
              r23 = r21[7];
              r21 = r10.p;
              r21 = r21[0];
              r22 = Reflect.apply(r21, r18, [r19]);
              r21 = {errorCode: "no-search-service"};
              r22 = Reflect.apply(r23, r18, [r17, r22, r21]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 1168:
              handler = 1196;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1187:
              handler = 1196;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1196:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[6] = r21;
              r21 = r1[7];
              if (r20 === r21) { block = 1235; continue; }
              if (r5 === r21) { block = 1226; continue; }
              r1[8] = r4;
              block = 85; continue;
            case 1226:
              handler = -1;
              r1[8] = r5;
              block = 85; continue;
            case 1235:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1244:
              handler = -1;
              if (r3 === r5) { block = 1276; continue; }
              if (r3 === r4) { block = 1264; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1264:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1276:
              handler = -1;
              throw r0;
            case 1278:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r33 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r33);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2145(void 0);
};
