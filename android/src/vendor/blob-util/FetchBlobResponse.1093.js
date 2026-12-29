// Metro 1093 · FetchBlobResponse
module.exports = function(H) {
  // F1094
  function make1094(env) {
    return H.capture(function module1093(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.FetchBlobResponse = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      Reflect.apply(get_default2, imported3, [imported4]);
      const value7 = dependencies[0];
      const imported5 = metroRequire(value7);
      const get_default3 = imported5.default;
      const value8 = dependencies[3];
      const imported6 = metroRequire(value8);
      const value9 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[3] = value9;
      exports.FetchBlobResponse = make8156(scope);
      return void 0;
    }, env);
  }

  // F8156 · FetchBlobResponse
  function make8156(env) {
    return H.capture(function FetchBlobResponse(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = H.scope(env);
      r3 = new.target;
      r3 = r3.prototype;
      r3 = H.objectOf(r3);
      r4[1] = r3;
      r7 = arg2;
      r4[0] = r7;
      r5 = arg3;
      r3.data = r5;
      r5 = arg1;
      r3.taskId = r5;
      r5 = r7.rnfbEncode;
      r3.type = r5;
      r3.respInfo = r7;
      r5 = make21243(r4);
      r3.info = r5;
      r5 = r7.status;
      r3.status = r5;
      r5 = r7.status;
      r0 = 200;
      r1 = r5 >= r0;
      if (r1) {
        r5 = r7.status;
        r0 = 299;
        r1 = r5 <= r0;
      }
      r3.ok = r1;
      r5 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.keys;
      r6 = r7.headers;
      if (!(r6)) {
        r6 = {};
      }
      r10 = Reflect.apply(r8, r9, [r6]);
      r9 = r10.reduce;
      r8 = {};
      r6 = make21244(r4);
      r6 = Reflect.apply(r9, r10, [r6, r8]);
      r3.headers = r6;
      r8 = H.globalValue("Array");
      r6 = r8.isArray;
      r5 = r7.redirects;
      r6 = Reflect.apply(r6, r8, [r5]);
      r5 = void 0;
      if (r6) {
        r6 = r7.redirects;
        r6 = r6.length;
        r0 = 0;
        r1 = r6 > r0;
        r5 = void 0;
        if (r1) {
          r6 = r7.redirects;
          r7 = r7.redirects;
          r7 = r7.length;
          r0 = 1;
          r0 = r7 - r0;
          r5 = r6[r0];
        }
      }
      r3.url = r5;
      r5 = make21245(r4);
      r3.array = r5;
      r5 = make21246(r4);
      r3.arrayBuffer = r5;
      r5 = make21247(r4);
      r3.text = r5;
      r5 = make21248(r4);
      r3.json = r5;
      r5 = make21249(r4);
      r3.base64 = r5;
      r5 = make21250(r4);
      r3.flush = r5;
      r5 = make21251(r4);
      r3.path = r5;
      r5 = make21252(r4);
      r3.session = r5;
      r5 = make21253(r4);
      r3.readStream = r5;
      r4 = make21254(r4);
      r3.readFile = r4;
      return r3;
    }, env);
  }

  // F21243
  function make21243(env) {
    return H.capture(function fn21243() {
      "use strict";
      const value = env[1];
      return value.respInfo;
    }, env);
  }

  // F21244
  function make21244(env) {
    return H.capture(function fn21244(arg1, arg2) {
      "use strict";
      const get_toLowerCase = arg2.toLowerCase;
      const value = Reflect.apply(get_toLowerCase, arg2, []);
      const value2 = env[0];
      const get_headers = value2.headers;
      const value3 = get_headers[arg2];
      arg1[value] = value3;
      return arg1;
    }, env);
  }

  // F21245
  function make21245(env) {
    return H.capture(function fn21245() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r1 = r1[1];
      r3 = r1.type;
      r2 = "base64";
      if (!(r2 === r3)) {
        r2 = "path";
        if (!(r2 === r3)) {
          r2 = globalThis;
          r4 = H.globalValue("Promise");
          r3 = r4.resolve;
          r2 = env.p;
          r5 = r2[0];
          r2 = r2[1];
          r2 = r2[5];
          r0 = void 0;
          r2 = Reflect.apply(r5, r0, [r2]);
          r5 = r2.bytesOfUtf8;
          r2 = r1.data;
          r2 = Reflect.apply(r5, r0, [r2]);
          r2 = Reflect.apply(r3, r4, [r2]);
          return r2;
        }
        r2 = env.p;
        r2 = r2[3];
        r5 = r2.default;
        r4 = r5.readFile;
        r3 = r1.data;
        r2 = "ascii";
        r2 = Reflect.apply(r4, r5, [r3, r2]);
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.resolve;
      r5 = env.p;
      r6 = r5[0];
      r4 = r5[1];
      r4 = r4[5];
      r0 = void 0;
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = r4.bytesOfBinaryString;
      r5 = r5[2];
      r6 = r5.default;
      r5 = r6.decode;
      r1 = r1.data;
      r1 = Reflect.apply(r5, r6, [r1]);
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F21246
  function make21246(env) {
    return H.capture(function fn21246() {
      "use strict";
      const value = env[1];
      const get_array = value.array;
      const value2 = Reflect.apply(get_array, value, []);
      const get_then = value2.then;
      const value3 = make31120(void 0);
      return Reflect.apply(get_then, value2, [value3]);
    }, env);
  }

  // F21247
  function make21247(env) {
    return H.capture(function fn21247() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = r2[1];
            r4 = r5.type;
            r2 = env.p;
            r8 = "base64";
            if (r8 === r4) { block = 163; continue; }
            r3 = "path";
            if (r3 === r4) { block = 120; continue; }
            r3 = globalThis;
            r6 = H.globalValue("Promise");
            r4 = r6.resolve;
            r3 = r5.data;
            if (!(typeof r3 === "string")) { block = 88; continue; }
            r7 = r5.data;
            r3 = r7.charCodeAt;
            r0 = 0;
            r3 = Reflect.apply(r3, r7, [r0]);
            r0 = 65279;
            if (r3 === r0) { block = 95; continue; }
          case 88:
            r3 = r5.data;
            block = 113; continue;
          case 95:
            r9 = r5.data;
            r7 = r9.slice;
            r0 = 1;
            r3 = Reflect.apply(r7, r9, [r0]);
          case 113:
            r3 = Reflect.apply(r4, r6, [r3]);
            return r3;
          case 120:
            r6 = make31121(r2);
            r3 = r2[3];
            r7 = r3.default;
            r4 = r7.readFile;
            r3 = r5.data;
            r4 = Reflect.apply(r4, r7, [r3, r8]);
            r3 = r4.then;
            r3 = Reflect.apply(r3, r4, [r6]);
            return r3;
          case 163:
            r3 = globalThis;
            r4 = H.globalValue("Promise");
            r3 = r4.resolve;
            r8 = r5.data;
            r7 = r2[0];
            r6 = r2[1];
            r5 = r6[5];
            r1 = void 0;
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.utf8OfBytes;
            r6 = r6[5];
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.bytesOfBinaryString;
            r2 = r2[2];
            r7 = r2.default;
            r2 = r7.decode;
            r2 = Reflect.apply(r2, r7, [r8]);
            r2 = Reflect.apply(r6, r1, [r2]);
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r2;
        }
      }
    }, env);
  }

  // F21248
  function make21248(env) {
    return H.capture(function fn21248() {
      "use strict";
      const value = env[1];
      const get_text = value.text;
      const value2 = Reflect.apply(get_text, value, []);
      const get_then = value2.then;
      const value3 = make31122(void 0);
      return Reflect.apply(get_then, value2, [value3]);
    }, env);
  }

  // F21249
  function make21249(env) {
    return H.capture(function fn21249() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = env;
      r1 = r1[1];
      r3 = r1.type;
      r5 = "base64";
      if (!(r5 === r3)) {
        r2 = "path";
        if (!(r2 === r3)) {
          r2 = globalThis;
          r4 = H.globalValue("Promise");
          r3 = r4.resolve;
          r2 = env.p;
          r6 = r2[2];
          r7 = r6.default;
          r6 = r7.encode;
          r9 = r2[0];
          r2 = r2[1];
          r8 = r2[5];
          r0 = void 0;
          r8 = Reflect.apply(r9, r0, [r8]);
          r8 = r8.binaryStringOfBytes;
          r2 = r2[5];
          r2 = Reflect.apply(r9, r0, [r2]);
          r9 = r2.bytesOfUtf8;
          r2 = r1.data;
          r2 = Reflect.apply(r9, r0, [r2]);
          r2 = Reflect.apply(r8, r0, [r2]);
          r2 = Reflect.apply(r6, r7, [r2]);
          r2 = Reflect.apply(r3, r4, [r2]);
          return r2;
        }
        r2 = env.p;
        r2 = r2[3];
        r4 = r2.default;
        r3 = r4.readFile;
        r2 = r1.data;
        r2 = Reflect.apply(r3, r4, [r2, r5]);
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.resolve;
      r1 = r1.data;
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F21250
  function make21250(env) {
    return H.capture(function fn21250() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = env;
      r0 = r0[1];
      r1 = r0.path;
      r2 = Reflect.apply(r1, r0, []);
      if (r2) {
        r1 = r0.type;
        r0 = "path";
        if (!(!(r1 === r0))) {
          r0 = env.p;
          r0 = r0[3];
          r1 = r0.default;
          r0 = r1.unlink;
          r0 = Reflect.apply(r0, r1, [r2]);
          return r0;
        }
      }
      r0 = globalThis;
      r1 = H.globalValue("Promise");
      r0 = r1.resolve;
      r0 = Reflect.apply(r0, r1, []);
      return r0;
    }, env);
  }

  // F21251
  function make21251(env) {
    return H.capture(function fn21251() {
      "use strict";
      var r0, r1, r2, r3;
      r1 = env;
      r1 = r1[1];
      r3 = r1.type;
      r2 = "path";
      if (!(r3 === r2)) {
        r0 = null;
        return r0;
      }
      r1 = r1.data;
      return r1;
    }, env);
  }

  // F21252
  function make21252(env) {
    return H.capture(function fn21252(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r1 = r1[1];
      r3 = r1.type;
      r2 = "path";
      if (!(!(r3 === r2))) {
        r4 = arg1;
        r2 = env.p;
        r2 = r2[3];
        r3 = r2.default;
        r2 = r3.session;
        r3 = Reflect.apply(r2, r3, [r4]);
        r2 = r3.add;
        r1 = r1.data;
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[4];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r3 = r1.addCode;
      r1 = globalThis;
      r2 = H.globalValue("Error");
      r1 = H.globalValue("HermesInternal");
      r6 = r1.concat;
      r5 = " needs a response written to a file (config({path}) or config({fileCache: true}))";
      r4 = "session()";
      r1 = "";
      r8 = Reflect.apply(r6, r1, [r4, r5]);
      r4 = void 0;
      r9 = r4;
      r1 = Reflect.construct(r2, [r8]);
      r2 = "EINVAL";
      r1 = H.isObject(r1) ? r1 : r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      throw r1;
    }, env);
  }

  // F21253
  function make21253(env) {
    return H.capture(function fn21253(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r1 = r1[1];
      r3 = r1.type;
      r2 = "path";
      if (!(!(r3 === r2))) {
        r4 = arg1;
        r2 = env.p;
        r2 = r2[3];
        r3 = r2.default;
        r2 = r3.readStream;
        r1 = r1.data;
        r1 = Reflect.apply(r2, r3, [r1, r4]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.reject;
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[4];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.addCode;
      r4 = H.globalValue("Error");
      r1 = H.globalValue("HermesInternal");
      r8 = r1.concat;
      r7 = " needs a response written to a file (config({path}) or config({fileCache: true}))";
      r6 = "readStream()";
      r1 = "";
      r10 = Reflect.apply(r8, r1, [r6, r7]);
      r6 = void 0;
      r11 = r6;
      r1 = Reflect.construct(r4, [r10]);
      r4 = "EINVAL";
      r1 = H.isObject(r1) ? r1 : r6;
      r1 = Reflect.apply(r5, r0, [r4, r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F21254
  function make21254(env) {
    return H.capture(function fn21254(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r1 = r1[1];
      r3 = r1.type;
      r2 = "path";
      if (!(!(r3 === r2))) {
        r4 = arg1;
        r2 = env.p;
        r2 = r2[3];
        r3 = r2.default;
        r2 = r3.readFile;
        r1 = r1.data;
        r1 = Reflect.apply(r2, r3, [r1, r4]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.reject;
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[4];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.addCode;
      r4 = H.globalValue("Error");
      r1 = H.globalValue("HermesInternal");
      r8 = r1.concat;
      r7 = " needs a response written to a file (config({path}) or config({fileCache: true}))";
      r6 = "readFile()";
      r1 = "";
      r10 = Reflect.apply(r8, r1, [r6, r7]);
      r6 = void 0;
      r11 = r6;
      r1 = Reflect.construct(r4, [r10]);
      r4 = "EINVAL";
      r1 = H.isObject(r1) ? r1 : r6;
      r1 = Reflect.apply(r5, r0, [r4, r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F31120
  function make31120(env) {
    return H.capture(function fn31120(arg1) {
      "use strict";
      const global_Uint8Array = H.globalValue("Uint8Array");
      const get_from = global_Uint8Array.from;
      const value = Reflect.apply(get_from, global_Uint8Array, [arg1]);
      return value.buffer;
    }, env);
  }

  // F31121 · decode
  function make31121(env) {
    return H.capture(function decode(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_utf8OfBytes = value4.utf8OfBytes;
      const value5 = value2[5];
      const value6 = value(value5);
      const get_bytesOfBinaryString = value6.bytesOfBinaryString;
      const value7 = env[2];
      const get_default = value7.default;
      const get_decode = get_default.decode;
      const value8 = Reflect.apply(get_decode, get_default, [arg1]);
      const value9 = get_bytesOfBinaryString(value8);
      return get_utf8OfBytes(value9);
    }, env);
  }

  // F31122
  function make31122(env) {
    return H.capture(function fn31122(arg1) {
      "use strict";
      const global_JSON = H.globalValue("JSON");
      const get_parse = global_JSON.parse;
      return Reflect.apply(get_parse, global_JSON, [arg1]);
    }, env);
  }

  return make1094(void 0);
};
