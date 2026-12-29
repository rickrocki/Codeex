// Metro 1112 · escapeForm
module.exports = function(H) {
  // F1113
  function make1113(env) {
    return H.capture(function module1112(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make8256(scope);
      scope[7] = make8257(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.escapeForm = make8253(void 0);
      exports.escapeFormValue = make8251(void 0);
      exports.invalidAppendExt = make8254(void 0);
      exports.invalidFormField = make8252(scope);
      exports.invalidHeader = make8250(scope);
      exports.nativeOptions = make8255(void 0);
      exports.prepareBody = make8258(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = "ReactNativeBlobUtil-file://";
      scope[4] = "ReactNativeBlobUtil-content://";
      const value5 = new RegExp("[\\r\\n\\0]", "");
      scope[5] = value5;
      return void 0;
    }, env);
  }

  // F8250 · invalidHeader
  function make8250(env) {
    return H.capture(function invalidHeader(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r5 = arg1;
              r4 = void 0;
              r2 = void 0;
              r0 = globalThis;
              r7 = H.globalValue("Object");
              r3 = r7.keys;
              r1 = r5;
              if (r1) { block = 31; continue; }
              r1 = {};
            case 31:
              handler = -1;
              r7 = Reflect.apply(r3, r7, [r1]);
              r3 = r7;
              r1 = H.begin(r3);
            case 42:
              handler = -1;
              r7 = r3;
              step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
              r8 = r1;
              if (r8 === r4) { block = 261; continue; }
              handler = 254;
              r2 = r7;
              r7 = r5[r7];
              if (!(typeof r7 === "string")) { block = 185; continue; }
              r9 = r6[5];
              r8 = r9.test;
              r7 = r2;
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 116; continue; }
              r8 = r9.test;
              r7 = r2;
              r7 = r5[r7];
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 116; continue; }
              block = 42; continue;
            case 116:
              handler = 254;
              r6 = r2;
              r5 = r6.replace;
              r4 = " ";
              r3 = new RegExp("[\\r\\n\\0]", "g");
              r6 = Reflect.apply(r5, r6, [r3, r4]);
              r3 = H.globalValue("HermesInternal");
              r5 = r3.concat;
              r4 = "\" contains a line break or NUL";
              r3 = "Header \"";
              r3 = Reflect.apply(r5, r3, [r6, r4]);
              handler = -1;
              r4 = r1;
              H.close(r4, false);
              return r3;
            case 185:
              handler = 254;
              r5 = r2;
              r4 = r5.replace;
              r3 = " ";
              r2 = new RegExp("[\\r\\n\\0]", "g");
              r4 = Reflect.apply(r4, r5, [r2, r3]);
              r0 = H.globalValue("HermesInternal");
              r3 = r0.concat;
              r2 = "\" must be a string";
              r0 = "Header \"";
              r0 = Reflect.apply(r3, r0, [r4, r2]);
              handler = -1;
              r2 = r1;
              H.close(r2, false);
              return r0;
            case 254:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 261:
              handler = -1;
              r0 = null;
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

  // F8251 · escapeFormValue
  function make8251(env) {
    return H.capture(function escapeFormValue(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r0 = r4;
      if (!(!(typeof r0 === "string"))) {
        r3 = r4.replace;
        r2 = "%22";
        r1 = new RegExp("\"", "g");
        r4 = Reflect.apply(r3, r4, [r1, r2]);
        r3 = r4.replace;
        r2 = "%0D";
        r1 = new RegExp("\\r", "g");
        r4 = Reflect.apply(r3, r4, [r1, r2]);
        r3 = r4.replace;
        r2 = "%0A";
        r1 = new RegExp("\\n", "g");
        r0 = Reflect.apply(r3, r4, [r1, r2]);
      }
      return r0;
    }, env);
  }

  // F8252 · invalidFormField
  function make8252(env) {
    return H.capture(function invalidFormField(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r4 = void 0;
              r2 = void 0;
              r0 = arg1;
              r1 = H.begin(r0);
            case 13:
              handler = -1;
              r5 = r0;
              step = H.next(r1); if (step) { r5 = step.value; } else { r1 = r5 = void 0; };
              r6 = r1;
              if (r6 === r4) { block = 138; continue; }
              handler = 131;
              r2 = r5;
              if (!r5) { block = 74; continue; }
              r5 = r2;
              r5 = r5.type;
              if (!(typeof r5 === "string")) { block = 74; continue; }
              r7 = r3[5];
              r6 = r7.test;
              r5 = r2;
              r5 = r5.type;
              r5 = Reflect.apply(r6, r7, [r5]);
              if (r5) { block = 76; continue; }
            case 74:
              handler = 131;
              block = 13; continue;
            case 76:
              handler = 131;
              r0 = globalThis;
              r3 = H.globalValue("String");
              r2 = r2.name;
              r4 = Reflect.apply(r3, r4, [r2]);
              r0 = H.globalValue("HermesInternal");
              r3 = r0.concat;
              r2 = "\" contains a line break or NUL";
              r0 = "The type of form field \"";
              r0 = Reflect.apply(r3, r0, [r4, r2]);
              handler = -1;
              r2 = r1;
              H.close(r2, false);
              return r0;
            case 131:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 138:
              handler = -1;
              r0 = null;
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

  // F8253 · escapeForm
  function make8253(env) {
    return H.capture(function escapeForm(arg1) {
      const get_map = arg1.map;
      const value = make21315(void 0);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F8254 · invalidAppendExt
  function make8254(env) {
    return H.capture(function invalidAppendExt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r3 = r1.appendExt;
      r0 = void 0;
      if (!(r3 === r0)) {
        r0 = null;
        if (!(r3 === r0)) {
          r1 = "";
          if (!(r3 === r1)) {
            if (!(!(typeof r3 === "string"))) {
              r2 = new RegExp("[/\\\\:\\u0000-\\u001f]", "");
              r1 = r2.test;
              r1 = Reflect.apply(r1, r2, [r3]);
              if (!(r1)) {
                return r0;
              }
            }
            r1 = "appendExt must be a file extension, without path separators";
            return r1;
          }
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F8255 · nativeOptions
  function make8255(env) {
    return H.capture(function nativeOptions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = globalThis;
      r4 = H.globalValue("Array");
      r3 = r4.isArray;
      r1 = r2.pinnedHosts;
      r1 = Reflect.apply(r3, r4, [r1]);
      if (!(r1)) {
        return r2;
      }
      r1 = {};
      r6 = r1;
      r5 = r2;
      r3 = H.spread(r6, r5);
      r4 = r2.pinnedHosts;
      r3 = r4.map;
      r0 = void 0;
      r2 = make21316(r0);
      r2 = Reflect.apply(r3, r4, [r2]);
      H.own(r1, "pinnedHosts", r2);
      return r1;
    }, env);
  }

  // F8256 · explicitBody
  function make8256(env) {
    return H.capture(function explicitBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r1 = null;
            if (r5 == r1) { block = 688; continue; }
            if (!(typeof r5 === "object")) { block = 688; continue; }
            r3 = globalThis;
            r4 = H.globalValue("Array");
            r2 = r4.isArray;
            r2 = Reflect.apply(r2, r4, [r5]);
            if (r2) { block = 688; continue; }
            r6 = env;
            r2 = H.globalValue("ArrayBuffer");
            r0 = r5 instanceof r2;
            if (r0) { block = 534; continue; }
            r4 = H.globalValue("ArrayBuffer");
            r2 = r4.isView;
            r2 = Reflect.apply(r2, r4, [r5]);
            if (r2) { block = 534; continue; }
            r2 = r5.text;
            if (typeof r2 === "string") { block = 513; continue; }
            r2 = r5.base64;
            if (typeof r2 === "string") { block = 491; continue; }
            r2 = r5.file;
            if (typeof r2 === "string") { block = 129; continue; }
            return r1;
          case 129:
            r9 = r5.file;
            r2 = r9.startsWith;
            r8 = r6[3];
            r2 = Reflect.apply(r2, r9, [r8]);
            if (r2) { block = 342; continue; }
            r4 = r9.startsWith;
            r2 = r6[4];
            r4 = Reflect.apply(r4, r9, [r2]);
            if (r4) { block = 342; continue; }
            r7 = r9.startsWith;
            r4 = "content://";
            r4 = Reflect.apply(r7, r9, [r4]);
            if (r4) { block = 333; continue; }
            r10 = r8 + r9;
            r4 = r10.startsWith;
            r4 = Reflect.apply(r4, r10, [r8]);
            r13 = null;
            if (!r4) { block = 231; continue; }
            r7 = r10.slice;
            r4 = r8.length;
            r13 = Reflect.apply(r7, r10, [r4]);
          case 231:
            r4 = r10;
            if (r13 == r1) { block = 331; continue; }
            r11 = new RegExp("^file:\\/\\/", "i");
            r7 = r11.test;
            r7 = Reflect.apply(r7, r11, [r13]);
            r4 = r10;
            if (!r7) { block = 331; continue; }
            r10 = r6[0];
            r7 = r6[1];
            r7 = r7[2];
            r0 = void 0;
            r7 = Reflect.apply(r10, r0, [r7]);
            r10 = r7.decodedUrlPath;
            r12 = r13.replace;
            r11 = "";
            r7 = new RegExp("^file:\\/\\/(localhost)?", "i");
            r7 = Reflect.apply(r12, r13, [r7, r11]);
            r7 = Reflect.apply(r10, r0, [r7]);
            r4 = r8 + r7;
          case 331:
            block = 337; continue;
          case 333:
            r4 = r2 + r9;
          case 337:
            block = 475; continue;
          case 342:
            r2 = r9.startsWith;
            r2 = Reflect.apply(r2, r9, [r8]);
            r12 = null;
            if (!r2) { block = 372; continue; }
            r7 = r9.slice;
            r2 = r8.length;
            r12 = Reflect.apply(r7, r9, [r2]);
          case 372:
            r2 = r9;
            if (r12 == r1) { block = 472; continue; }
            r10 = new RegExp("^file:\\/\\/", "i");
            r7 = r10.test;
            r7 = Reflect.apply(r7, r10, [r12]);
            r2 = r9;
            if (!r7) { block = 472; continue; }
            r9 = r6[0];
            r7 = r6[1];
            r7 = r7[2];
            r0 = void 0;
            r7 = Reflect.apply(r9, r0, [r7]);
            r9 = r7.decodedUrlPath;
            r11 = r12.replace;
            r10 = "";
            r7 = new RegExp("^file:\\/\\/(localhost)?", "i");
            r7 = Reflect.apply(r11, r12, [r7, r10]);
            r7 = Reflect.apply(r9, r0, [r7]);
            r2 = r8 + r7;
          case 472:
            r4 = r2;
          case 475:
            r2 = {kind: "file", data: null};
            r2.data = r4;
            return r2;
          case 491:
            r2 = {kind: "base64", data: null};
            r4 = r5.base64;
            r2.data = r4;
            return r2;
          case 513:
            r2 = {kind: "text", data: null};
            r4 = r5.text;
            r2.data = r4;
            return r2;
          case 534:
            r2 = H.globalValue("ArrayBuffer");
            r0 = r5 instanceof r2;
            r2 = H.globalValue("Uint8Array");
            if (r0) { block = 588; continue; }
            r16 = r5.buffer;
            r15 = r5.byteOffset;
            r14 = r5.byteLength;
            r7 = void 0;
            r17 = r7;
            r4 = Reflect.construct(r2, [r16, r15, r14]);
            r8 = H.isObject(r4) ? r4 : r7;
            block = 606; continue;
          case 588:
            r4 = void 0;
            r17 = r4;
            r16 = r5;
            r2 = Reflect.construct(r2, [r16]);
            r8 = H.isObject(r2) ? r2 : r4;
          case 606:
            r2 = {kind: "base64", data: null};
            r4 = r6[2];
            r5 = r4.default;
            r4 = r5.encode;
            r7 = r6[0];
            r6 = r6[1];
            r6 = r6[3];
            r0 = void 0;
            r6 = Reflect.apply(r7, r0, [r6]);
            r6 = r6.binaryStringOfBytes;
            r7 = H.globalValue("Array");
            r3 = r7.from;
            r3 = Reflect.apply(r3, r7, [r8]);
            r3 = Reflect.apply(r6, r0, [r3]);
            r3 = Reflect.apply(r4, r5, [r3]);
            r2.data = r3;
            return r2;
          case 688:
            return r1;
        }
      }
    }, env);
  }

  // F8257 · formField
  function make8257(env) {
    return H.capture(function formField(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r1 = null;
            if (r3 == r1) { block = 432; continue; }
            if (!(typeof r3 === "object")) { block = 432; continue; }
            r9 = env;
            r5 = r9[6];
            r4 = r3.data;
            r0 = void 0;
            r6 = Reflect.apply(r5, r0, [r4]);
            if (r6) { block = 325; continue; }
            r4 = r3.data;
            if (!(typeof r4 === "string")) { block = 323; continue; }
            r5 = r3.data;
            r4 = r5.startsWith;
            r10 = r9[3];
            r5 = Reflect.apply(r4, r5, [r10]);
            if (r5) { block = 99; continue; }
            r8 = r3.data;
            r7 = r8.startsWith;
            r4 = r9[4];
            r5 = Reflect.apply(r7, r8, [r4]);
          case 99:
            r4 = r3.filename;
            r2 = r4 == r1;
            r7 = "text";
            if (r2) { block = 130; continue; }
            r4 = "base64";
            if (!r5) { block = 127; continue; }
            r4 = "file";
          case 127:
            r7 = r4;
          case 130:
            r4 = "file";
            if (r7 === r4) { block = 161; continue; }
            r4 = {};
            r16 = r4;
            r15 = r3;
            r5 = H.spread(r16, r15);
            H.own(r4, "kind", r7);
            block = 321; continue;
          case 161:
            r5 = {};
            r16 = r5;
            r15 = r3;
            r8 = H.spread(r16, r15);
            r12 = r3.data;
            r8 = r12.startsWith;
            r8 = Reflect.apply(r8, r12, [r10]);
            r14 = null;
            if (!r8) { block = 208; continue; }
            r11 = r12.slice;
            r8 = r10.length;
            r14 = Reflect.apply(r11, r12, [r8]);
          case 208:
            r8 = r12;
            if (r14 == r1) { block = 306; continue; }
            r13 = new RegExp("^file:\\/\\/", "i");
            r11 = r13.test;
            r11 = Reflect.apply(r11, r13, [r14]);
            r8 = r12;
            if (!r11) { block = 306; continue; }
            r11 = r9[0];
            r9 = r9[1];
            r9 = r9[2];
            r9 = Reflect.apply(r11, r0, [r9]);
            r11 = r9.decodedUrlPath;
            r13 = r14.replace;
            r12 = "";
            r9 = new RegExp("^file:\\/\\/(localhost)?", "i");
            r9 = Reflect.apply(r13, r14, [r9, r12]);
            r9 = Reflect.apply(r11, r0, [r9]);
            r8 = r10 + r9;
          case 306:
            H.own(r5, "data", r8);
            H.own(r5, "kind", r7);
            r4 = r5;
          case 321:
            return r4;
          case 323:
            return r3;
          case 325:
            r4 = r3.filename;
            if (!(r4 == r1)) { block = 348; continue; }
            r5 = r6.kind;
            r4 = "file";
            if (r5 === r4) { block = 356; continue; }
          case 348:
            r5 = r3.filename;
            block = 390; continue;
          case 356:
            r9 = r6.data;
            r8 = r9.replace;
            r7 = "";
            r4 = new RegExp("^.*[/\\\\]", "");
            r5 = Reflect.apply(r8, r9, [r4, r7]);
          case 390:
            r4 = {};
            r16 = r4;
            r15 = r3;
            r7 = H.spread(r16, r15);
            r7 = r6.data;
            H.own(r4, "data", r7);
            r6 = r6.kind;
            H.own(r4, "kind", r6);
            H.own(r4, "filename", r5);
            return r4;
          case 432:
            return r3;
        }
      }
    }, env);
  }

  // F8258 · prepareBody
  function make8258(env) {
    return H.capture(function prepareBody(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg2;
            r8 = arg3;
            r2 = {body: null, bodyType: void 0, headers: null, error: null};
            r2.body = r8;
            r2.headers = r3;
            r1 = null;
            if (r8 == r1) { block = 780; continue; }
            r14 = "";
            if (r8 === r14) { block = 780; continue; }
            r6 = arg1;
            r9 = new RegExp("^(GET|HEAD)$", "i");
            r7 = r9.test;
            r4 = globalThis;
            r5 = H.globalValue("String");
            r0 = void 0;
            r5 = Reflect.apply(r5, r0, [r6]);
            r5 = Reflect.apply(r7, r9, [r5]);
            if (r5) { block = 710; continue; }
            r5 = env;
            r9 = H.globalValue("Array");
            r7 = r9.isArray;
            r7 = Reflect.apply(r7, r9, [r8]);
            if (r7) { block = 676; continue; }
            r7 = r5[6];
            r11 = Reflect.apply(r7, r0, [r8]);
            if (r11) { block = 469; continue; }
            if (typeof r8 === "string") { block = 166; continue; }
            r7 = {};
            r19 = r7;
            r18 = r2;
            r9 = H.spread(r19, r18);
            r9 = "Unsupported body: pass a string, {text}, {base64}, {file}, bytes or a multipart array";
            H.own(r7, "error", r9);
            return r7;
          case 166:
            r7 = null;
            if (!r3) { block = 210; continue; }
            r10 = H.globalValue("Object");
            r9 = r10.keys;
            r12 = Reflect.apply(r9, r10, [r3]);
            r10 = r12.find;
            r9 = make21317(r0);
            r9 = Reflect.apply(r10, r12, [r9]);
            if (r9) { block = 207; continue; }
            r9 = null;
          case 207:
            r7 = r9;
          case 210:
            r12 = r14;
            if (!r7) { block = 231; continue; }
            r9 = H.globalValue("String");
            r7 = r3[r7];
            r12 = Reflect.apply(r9, r0, [r7]);
          case 231:
            r7 = r8.startsWith;
            r13 = r5[3];
            r10 = Reflect.apply(r7, r8, [r13]);
            r7 = "file";
            r9 = r7;
            if (r10) { block = 330; continue; }
            r15 = r8.startsWith;
            r10 = r5[4];
            r10 = Reflect.apply(r15, r8, [r10]);
            r9 = r7;
            if (r10) { block = 330; continue; }
            r10 = r12.toLowerCase;
            r15 = Reflect.apply(r10, r12, []);
            r12 = r15.includes;
            r10 = ";base64";
            r10 = Reflect.apply(r12, r15, [r10]);
            if (r10) { block = 326; continue; }
            r12 = r15.startsWith;
            r10 = "application/octet";
            r10 = Reflect.apply(r12, r15, [r10]);
            r9 = "text";
            if (!r10) { block = 330; continue; }
          case 326:
            r9 = "base64";
          case 330:
            r10 = r8;
            if (!(r9 === r7)) { block = 467; continue; }
            r7 = r8.startsWith;
            r7 = Reflect.apply(r7, r8, [r13]);
            r17 = null;
            if (!r7) { block = 370; continue; }
            r12 = r8.slice;
            r7 = r13.length;
            r17 = Reflect.apply(r12, r8, [r7]);
          case 370:
            r7 = r8;
            if (r17 == r1) { block = 464; continue; }
            r15 = new RegExp("^file:\\/\\/", "i");
            r12 = r15.test;
            r12 = Reflect.apply(r12, r15, [r17]);
            r7 = r8;
            if (!r12) { block = 464; continue; }
            r15 = r5[0];
            r12 = r5[1];
            r12 = r12[2];
            r12 = Reflect.apply(r15, r0, [r12]);
            r15 = r12.decodedUrlPath;
            r16 = r17.replace;
            r12 = new RegExp("^file:\\/\\/(localhost)?", "i");
            r12 = Reflect.apply(r16, r17, [r12, r14]);
            r12 = Reflect.apply(r15, r0, [r12]);
            r7 = r13 + r12;
          case 464:
            r10 = r7;
          case 467:
            block = 479; continue;
          case 469:
            r9 = r11.kind;
            r10 = r11.data;
          case 479:
            r7 = {};
            r19 = r7;
            r18 = r3;
            r3 = H.spread(r19, r18);
            r11 = H.globalValue("Object");
            r3 = r11.keys;
            r12 = Reflect.apply(r3, r11, [r7]);
            r11 = r12.find;
            r3 = make21317(r0);
            r11 = Reflect.apply(r11, r12, [r3]);
            if (r11) { block = 527; continue; }
            r11 = null;
          case 527:
            if (r11) { block = 558; continue; }
            r3 = "application/octet-stream";
            r12 = "text";
            if (!(r9 === r12)) { block = 550; continue; }
            r3 = "text/plain;charset=UTF-8";
          case 550:
            r7["Content-Type"] = r3;
            block = 652; continue;
          case 558:
            r3 = "base64";
            if (!(r9 === r3)) { block = 652; continue; }
            r13 = new RegExp(";base64", "i");
            r12 = r13.test;
            r15 = H.globalValue("String");
            r3 = r7[r11];
            r3 = Reflect.apply(r15, r0, [r3]);
            r3 = Reflect.apply(r12, r13, [r3]);
            if (!r3) { block = 652; continue; }
            r12 = H.globalValue("String");
            r3 = r7[r11];
            r13 = Reflect.apply(r12, r0, [r3]);
            r12 = r13.replace;
            r3 = new RegExp(";base64", "ig");
            r3 = Reflect.apply(r12, r13, [r3, r14]);
            r7[r11] = r3;
          case 652:
            r3 = {body: null, bodyType: null, headers: null, error: null};
            r3.body = r10;
            r3.bodyType = r9;
            r3.headers = r7;
            return r3;
          case 676:
            r3 = {};
            r19 = r3;
            r18 = r2;
            r7 = H.spread(r19, r18);
            r7 = r8.map;
            r5 = r5[7];
            r5 = Reflect.apply(r7, r8, [r5]);
            H.own(r3, "body", r5);
            return r3;
          case 710:
            r3 = {};
            r19 = r3;
            r18 = r2;
            r5 = H.spread(r19, r18);
            r5 = H.globalValue("String");
            r6 = Reflect.apply(r5, r0, [r6]);
            r5 = r6.toUpperCase;
            r7 = Reflect.apply(r5, r6, []);
            r4 = H.globalValue("HermesInternal");
            r6 = r4.concat;
            r5 = " request cannot have a body";
            r4 = "A ";
            r4 = Reflect.apply(r6, r4, [r7, r5]);
            H.own(r3, "error", r4);
            return r3;
          case 780:
            return r2;
        }
      }
    }, env);
  }

  // F21315
  function make21315(env) {
    return H.capture(function fn21315(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r0 = r2;
      if (r2) {
        r0 = r2;
        if (!(!(typeof r0 === "object"))) {
          r1 = {};
          r9 = r1;
          r8 = r2;
          r3 = H.spread(r9, r8);
          r7 = r2.name;
          r3 = r7;
          if (!(!(typeof r3 === "string"))) {
            r6 = r7.replace;
            r5 = "%22";
            r4 = new RegExp("\"", "g");
            r7 = Reflect.apply(r6, r7, [r4, r5]);
            r6 = r7.replace;
            r5 = "%0D";
            r4 = new RegExp("\\r", "g");
            r7 = Reflect.apply(r6, r7, [r4, r5]);
            r6 = r7.replace;
            r5 = "%0A";
            r4 = new RegExp("\\n", "g");
            r3 = Reflect.apply(r6, r7, [r4, r5]);
          }
          H.own(r1, "name", r3);
          r6 = r2.filename;
          r2 = r6;
          if (!(!(typeof r2 === "string"))) {
            r5 = r6.replace;
            r4 = "%22";
            r3 = new RegExp("\"", "g");
            r6 = Reflect.apply(r5, r6, [r3, r4]);
            r5 = r6.replace;
            r4 = "%0D";
            r3 = new RegExp("\\r", "g");
            r6 = Reflect.apply(r5, r6, [r3, r4]);
            r5 = r6.replace;
            r4 = "%0A";
            r3 = new RegExp("\\n", "g");
            r2 = Reflect.apply(r5, r6, [r3, r4]);
          }
          H.own(r1, "filename", r2);
          r0 = r1;
        }
      }
      return r0;
    }, env);
  }

  // F21316
  function make21316(env) {
    return H.capture(function fn21316(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = arg1;
      r0 = r2;
      if (!(!(typeof r0 === "string"))) {
        r1 = r2.toLowerCase;
        r0 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  // F21317
  function make21317(env) {
    return H.capture(function fn21317(arg1) {
      const get_toLowerCase = arg1.toLowerCase;
      const value = Reflect.apply(get_toLowerCase, arg1, []);
      return value === "content-type";
    }, env);
  }

  return make1113(void 0);
};
