// Metro 2304 · buildHar
module.exports = function(H) {
  // F2305
  function make2305(env) {
    return H.capture(function module2304(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = make16178(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.buildHar = make16179(scope);
      exports.harJson = make16180(scope);
      return void 0;
    }, env);
  }

  // F16178 · queryOf
  function make16178(env) {
    return H.capture(function queryOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r8 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r1 = r3.indexOf;
              r0 = "?";
              r1 = Reflect.apply(r1, r3, [r0]);
              r7 = 0;
              if (r1 < r7) { block = 297; continue; }
              r0 = [];
              r2 = r3.slice;
              r6 = 1;
              r1 = r1 + r6;
              r3 = Reflect.apply(r2, r3, [r1]);
              r2 = r3.split;
              r1 = "&";
              r1 = Reflect.apply(r2, r3, [r1]);
              r5 = r1;
              r2 = H.begin(r5);
              r4 = globalThis;
              r3 = "";
              r1 = "=";
            case 91:
              handler = -1;
              r13 = r5;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r8) { block = 295; continue; }
              handler = 288;
              r12 = r13;
              if (r13) { block = 116; continue; }
              block = 91; continue;
            case 116:
              handler = 288;
              r14 = r12;
              r13 = r14.indexOf;
              r13 = Reflect.apply(r13, r14, [r1]);
              r11 = r13;
              if (r13 < r7) { block = 155; continue; }
              r15 = r12;
              r14 = r15.slice;
              r13 = r11;
              r13 = Reflect.apply(r14, r15, [r7, r13]);
              block = 158; continue;
            case 155:
              handler = 288;
              r13 = r12;
            case 158:
              handler = 288;
              r10 = r13;
              r13 = r11;
              r14 = r13 < r7;
              r13 = r3;
              if (r14) { block = 194; continue; }
              r16 = r12;
              r15 = r16.slice;
              r14 = r11;
              r14 = r14 + r6;
              r13 = Reflect.apply(r15, r16, [r14]);
            case 194:
              handler = 288;
              r9 = r13;
              handler = 251;
              r14 = r0.push;
              r13 = {name: null, value: null};
              r16 = H.globalValue("decodeURIComponent");
              r15 = r10;
              r15 = Reflect.apply(r16, r8, [r15]);
              r13.name = r15;
              r16 = H.globalValue("decodeURIComponent");
              r15 = r9;
              r15 = Reflect.apply(r16, r8, [r15]);
              r13.value = r15;
              r13 = Reflect.apply(r14, r0, [r13]);
              block = 283; continue;
            case 251:
              handler = 288;
              r13 = caught;
              r14 = r0.push;
              r13 = {name: null, value: null};
              r15 = r10;
              r13.name = r15;
              r15 = r9;
              r13.value = r15;
              r13 = Reflect.apply(r14, r0, [r13]);
            case 283:
              handler = 288;
              block = 91; continue;
            case 288:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 295:
              handler = -1;
              return r0;
            case 297:
              handler = -1;
              r0 = [];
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

  // F16179 · buildHar
  function make16179(env) {
    return H.capture(function buildHar(arg1, arg2) {
      const global_Date = H.globalValue("Date");
      const value = Reflect.construct(global_Date, []);
      const value2 = H.isObject(value) ? value : void 0;
      const get_toISOString = value2.toISOString;
      const value3 = Reflect.apply(get_toISOString, value2, []);
      const get_map = arg1.map;
      const value4 = make26613(env);
      const value5 = Reflect.apply(get_map, arg1, [value4]);
      const value6 = {log: null};
      const value7 = {version: "1.2", creator: null, pages: null, entries: null};
      const value8 = {name: "DSH Mobile DevTools", version: "1"};
      value7.creator = value8;
      const value9 = {startedDateTime: null, id: "page_1", title: null};
      value9.startedDateTime = value3;
      value9.title = arg2;
      const value10 = [];
      value10[0] = value9;
      value7.pages = value10;
      value7.entries = value5;
      value6.log = value7;
      return value6;
    }, env);
  }

  // F16180 · harJson
  function make16180(env) {
    return H.capture(function harJson(arg1, arg2) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const global_Date = H.globalValue("Date");
      const value = Reflect.construct(global_Date, []);
      const value2 = H.isObject(value) ? value : void 0;
      const get_toISOString = value2.toISOString;
      const value3 = Reflect.apply(get_toISOString, value2, []);
      const get_map = arg1.map;
      const value4 = make26613(env);
      const value5 = Reflect.apply(get_map, arg1, [value4]);
      const value6 = {log: null};
      const value7 = {version: "1.2", creator: null, pages: null, entries: null};
      const value8 = {name: "DSH Mobile DevTools", version: "1"};
      value7.creator = value8;
      const value9 = {startedDateTime: null, id: "page_1", title: null};
      value9.startedDateTime = value3;
      value9.title = arg2;
      const value10 = [];
      value10[0] = value9;
      value7.pages = value10;
      value7.entries = value5;
      value6.log = value7;
      return Reflect.apply(get_stringify, global_JSON, [value6, null, 2]);
    }, env);
  }

  // F26612
  function make26612(env) {
    return H.capture(function fn26612(arg1) {
      const value = {name: null, value: null};
      value.name = arg1;
      const global_String = H.globalValue("String");
      const value2 = env[0];
      const value3 = value2[arg1];
      const value4 = global_String(value3);
      value.value = value4;
      return value;
    }, env);
  }

  // F26613
  function make26613(env) {
    return H.capture(function fn26613(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r6 = arg1;
      r4 = r6.responseHeaders;
      r2 = null;
      r3 = r4 == r2;
      r1 = void 0;
      r7 = void 0;
      if (!(r3)) {
        r7 = r4["content-type"];
      }
      if (!(!(r7 == r2))) {
        r7 = "";
      }
      r5 = r7.split;
      r4 = ";";
      r4 = Reflect.apply(r5, r7, [r4]);
      r5 = r4[0];
      r4 = r5.trim;
      r9 = Reflect.apply(r4, r5, []);
      r4 = {startedDateTime: null, time: null, request: null, response: null, cache: null, timings: null};
      r7 = globalThis;
      r10 = H.globalValue("Date");
      r15 = r6.time;
      r8 = void 0;
      r16 = r8;
      r5 = Reflect.construct(r10, [r15]);
      r8 = H.isObject(r5) ? r5 : r8;
      r5 = r8.toISOString;
      r5 = Reflect.apply(r5, r8, []);
      r4.startedDateTime = r5;
      r10 = H.globalValue("Math");
      r8 = r10.max;
      r5 = r6.duration;
      r0 = 0;
      r5 = Reflect.apply(r8, r10, [r0, r5]);
      r4.time = r5;
      r5 = {method: null, url: null, httpVersion: "HTTP/1.1", headers: null, queryString: null, cookies: null, headersSize: -1, bodySize: null};
      r8 = r6.method;
      r5.method = r8;
      r8 = r6.url;
      r5.url = r8;
      r13 = r6.requestHeaders;
      r10 = H.scope(null);
      r10[0] = r13;
      r12 = H.globalValue("Object");
      r11 = r12.keys;
      if (!(!(r13 == r2))) {
        r13 = {};
      }
      r8 = env;
      r12 = Reflect.apply(r11, r12, [r13]);
      r11 = r12.map;
      r10 = make26612(r10);
      r10 = Reflect.apply(r11, r12, [r10]);
      r5.headers = r10;
      r10 = r8[0];
      r8 = r6.url;
      r8 = Reflect.apply(r10, r1, [r8]);
      r5.queryString = r8;
      r8 = [];
      r5.cookies = r8;
      r10 = r6.requestBody;
      r8 = 0;
      if (r10) {
        r10 = r6.requestBody;
        r8 = r10.length;
      }
      r5.bodySize = r8;
      r8 = r6.requestBody;
      if (!(r8)) {
        r8 = {};
      } else {
        r10 = {postData: null};
        r11 = {mimeType: "text/plain", text: null};
        r12 = r6.requestBody;
        r11.text = r12;
        r10.postData = r11;
        r8 = r10;
      }
      r15 = r5;
      r14 = r8;
      r8 = H.spread(r15, r14);
      r4.request = r5;
      r5 = {status: null, statusText: null, httpVersion: "HTTP/1.1", headers: null, cookies: null, content: null, redirectURL: "", headersSize: -1, bodySize: null};
      r8 = r6.status;
      r5.status = r8;
      r8 = r6.error;
      if (!(r8)) {
        r10 = r6.ok;
        r8 = "Error";
        if (r10) {
          r8 = "OK";
        }
      } else {
        r8 = r6.error;
      }
      r5.statusText = r8;
      r12 = r6.responseHeaders;
      r8 = H.scope(null);
      r8[0] = r12;
      r11 = H.globalValue("Object");
      r10 = r11.keys;
      if (!(!(r12 == r2))) {
        r12 = {};
      }
      r11 = Reflect.apply(r10, r11, [r12]);
      r10 = r11.map;
      r8 = make26612(r8);
      r8 = Reflect.apply(r10, r11, [r8]);
      r5.headers = r8;
      r8 = [];
      r5.cookies = r8;
      r8 = {size: null, mimeType: null, text: null};
      r10 = r6.size;
      r8.size = r10;
      r8.mimeType = r9;
      r9 = r6.responseBody;
      r8.text = r9;
      r5.content = r8;
      r8 = r6.size;
      r5.bodySize = r8;
      r4.response = r5;
      r5 = {};
      r4.cache = r5;
      r5 = {send: 0, wait: null, receive: 0};
      r8 = H.globalValue("Math");
      r7 = r8.max;
      r6 = r6.duration;
      r6 = Reflect.apply(r7, r8, [r0, r6]);
      r5.wait = r6;
      r4.timings = r5;
      return r4;
    }, env);
  }

  return make2305(void 0);
};
