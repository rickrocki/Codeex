// Metro 2602 · blockImageUri
module.exports = function(H) {
  // F2603
  function make2603(env) {
    return H.capture(function module2602(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make17588(scope);
      scope[3] = make17589(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.blockImageUri = make17587(void 0);
      exports.indexOfPageImage = make17591(void 0);
      exports.pageImageEntries = make17590(scope);
      scope[4] = make17592(scope);
      return void 0;
    }, env);
  }

  // F17587 · blockImageUri
  function make17587(env) {
    return H.capture(function blockImageUri(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = arg1;
      r1 = r0.data;
      if (!(!(typeof r1 === "string"))) {
        r1 = r0.data;
        if (r1) {
          r4 = r0.mediaType;
          r3 = r0.data;
          r0 = globalThis;
          r0 = H.globalValue("HermesInternal");
          r2 = r0.concat;
          r1 = ";base64,";
          r0 = "data:";
          r0 = Reflect.apply(r2, r0, [r4, r1, r3]);
          return r0;
        }
      }
      r0 = "";
      return r0;
    }, env);
  }

  // F17588 · imageUriOf
  function make17588(env) {
    return H.capture(function imageUriOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r2 = arg1;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[0];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.displayImageUri;
      r3 = r2.uri;
      r3 = Reflect.apply(r4, r0, [r3]);
      if (!(r3)) {
        r5 = r2.attachmentId;
        r4 = void 0;
        if (r5) {
          r6 = arg2;
          r1 = null;
          r1 = r6 == r1;
          r5 = void 0;
          if (!(r1)) {
            r5 = Reflect.apply(r6, r0, [r2]);
          }
          r4 = r5;
        }
        if (!(r4)) {
          r5 = r2.data;
          r7 = "";
          r6 = r7;
          if (!(!(typeof r5 === "string"))) {
            r5 = r2.data;
            r6 = r7;
            if (r5) {
              r9 = r2.mediaType;
              r8 = r2.data;
              r2 = globalThis;
              r2 = H.globalValue("HermesInternal");
              r7 = r2.concat;
              r5 = ";base64,";
              r2 = "data:";
              r6 = Reflect.apply(r7, r2, [r9, r5, r8]);
            }
          }
          r2 = void 0;
          if (r6) {
            r5 = {uri: null};
            r5.uri = r6;
            r2 = r5;
          }
          return r2;
        }
        r2 = {uri: null, local: true};
        r2.uri = r4;
        return r2;
      }
      r2 = {uri: null, local: true};
      r2.uri = r3;
      return r2;
    }, env);
  }

  // F17589 · messageImageEntries
  function make17589(env) {
    return H.capture(function messageImageEntries(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = H.scope(env);
              r1 = arg1;
              r2[0] = r1;
              r11 = arg2;
              r2[1] = r11;
              r10 = arg3;
              r2[2] = r10;
              r9 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r0 = [];
              r2[3] = r0;
              r4 = r1.images;
              r8 = null;
              if (!(r4 == r8)) { block = 56; continue; }
              r4 = [];
            case 56:
              handler = -1;
              r7 = env;
              r3 = r4.forEach;
              r2 = make28012(r2);
              r2 = Reflect.apply(r3, r4, [r2]);
              r2 = r1.blocks;
              if (!r2) { block = 100; continue; }
              r2 = r1.blocks;
              r3 = r2.length;
              r2 = 0;
              if (r3 > r2) { block = 209; continue; }
            case 100:
              handler = -1;
              r2 = r1.text;
              if (!r2) { block = 518; continue; }
              r3 = r7[0];
              r2 = r7[1];
              r2 = r2[1];
              r2 = Reflect.apply(r3, r9, [r2]);
              r3 = r2.collectMarkdownImageUrls;
              r2 = r1.text;
              r2 = Reflect.apply(r3, r9, [r2]);
              r4 = r2;
              r3 = H.begin(r4);
              r2 = "chat.image.body";
            case 154:
              handler = -1;
              r5 = r4;
              step = H.next(r3); if (step) { r15 = step.value; } else { r3 = r15 = void 0; };
              r5 = r3;
              if (r5 === r9) { block = 518; continue; }
              handler = 202;
              r6 = r0.push;
              r5 = {uri: null, label: null};
              r5.uri = r15;
              r15 = Reflect.apply(r10, r9, [r2]);
              r5.label = r15;
              r5 = Reflect.apply(r6, r0, [r5]);
              block = 154; continue;
            case 202:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 209:
              handler = -1;
              r1 = r1.blocks;
              r6 = r1;
              r2 = H.begin(r6);
              r5 = "chat.image.body";
              r4 = "chat.image.toolOutput";
              r3 = "tool-call";
              r1 = "text";
            case 239:
              handler = -1;
              r15 = r6;
              step = H.next(r2); if (step) { r15 = step.value; } else { r2 = r15 = void 0; };
              r16 = r2;
              if (r16 === r9) { block = 518; continue; }
              handler = 511;
              r14 = r15;
              r15 = r15.type;
              if (!(r15 === r1)) { block = 282; continue; }
              r15 = r14;
              r15 = r15.text;
              if (r15) { block = 412; continue; }
            case 282:
              handler = 511;
              r15 = r14;
              r15 = r15.type;
              if (!(r15 === r3)) { block = 506; continue; }
              r15 = r14;
              r17 = r15.images;
              if (!(r17 == r8)) { block = 314; continue; }
              r17 = [];
            case 314:
              handler = 511;
              r15 = r17;
              r16 = H.begin(r15);
            case 320:
              handler = 511;
              r17 = r15;
              step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
              r17 = r16;
              if (r17 === r9) { block = 506; continue; }
              handler = 405;
              r13 = r18;
              r17 = r7[2];
              r17 = Reflect.apply(r17, r9, [r18, r11]);
              r12 = r17;
              if (r17) { block = 358; continue; }
              block = 320; continue;
            case 358:
              handler = 405;
              r18 = r0.push;
              r17 = {};
              r21 = r12;
              r22 = r17;
              r19 = H.spread(r22, r21);
              r19 = r13;
              r19 = r19.name;
              if (!(r19 == r8)) { block = 392; continue; }
              r19 = Reflect.apply(r10, r9, [r4]);
            case 392:
              handler = 405;
              H.own(r17, "label", r19);
              r17 = Reflect.apply(r18, r0, [r17]);
              block = 320; continue;
            case 405:
              handler = 511;
              r15 = caught;
              H.close(r16, true);
              throw r15;
            case 412:
              handler = 511;
              r16 = r7[0];
              r15 = r7[1];
              r15 = r15[1];
              r15 = Reflect.apply(r16, r9, [r15]);
              r16 = r15.collectMarkdownImageUrls;
              r15 = r14;
              r15 = r15.text;
              r17 = Reflect.apply(r16, r9, [r15]);
              r15 = r17;
              r16 = H.begin(r15);
            case 454:
              handler = 511;
              r17 = r15;
              step = H.next(r16); if (step) { r19 = step.value; } else { r16 = r19 = void 0; };
              r17 = r16;
              if (r17 === r9) { block = 506; continue; }
              handler = 499;
              r18 = r0.push;
              r17 = {uri: null, label: null};
              r17.uri = r19;
              r19 = Reflect.apply(r10, r9, [r5]);
              r17.label = r19;
              r17 = Reflect.apply(r18, r0, [r17]);
              block = 454; continue;
            case 499:
              handler = 511;
              r15 = caught;
              H.close(r16, true);
              throw r15;
            case 506:
              handler = 511;
              block = 239; continue;
            case 511:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 518:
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

  // F17590 · pageImageEntries
  function make17590(env) {
    return H.capture(function pageImageEntries(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r7 = arg2;
              r6 = arguments[2];
              r5 = void 0;
              if (!(r6 === r5)) { block = 19; continue; }
              r6 = r8[4];
            case 19:
              handler = -1;
              r1 = H.scope(env);
              r9 = arg1;
              r1[1] = r5;
              r4 = void 0;
              r0 = [];
              r1[0] = r0;
              r2 = globalThis;
              r2 = H.globalValue("Set");
              r3 = void 0;
              r16 = r3;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r3;
              r1[1] = r2;
              r3 = make28013(r1);
              r1 = r9;
              r2 = H.begin(r1);
            case 77:
              handler = -1;
              r9 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r10 = r2;
              if (r10 === r5) { block = 159; continue; }
              handler = 152;
              r9 = r9.item;
              r4 = r9;
              if (!r9) { block = 150; continue; }
              r10 = r8[3];
              r9 = r4;
              r11 = Reflect.apply(r10, r5, [r9, r7, r6]);
              r9 = r11;
              r10 = H.begin(r9);
            case 122:
              handler = 152;
              r11 = r9;
              step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
              r12 = r10;
              if (r12 === r5) { block = 150; continue; }
              handler = 143;
              r11 = Reflect.apply(r3, r5, [r11]);
              block = 122; continue;
            case 143:
              handler = 152;
              r9 = caught;
              H.close(r10, true);
              throw r9;
            case 150:
              handler = 152;
              block = 77; continue;
            case 152:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 159:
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

  // F17591 · indexOfPageImage
  function make17591(env) {
    return H.capture(function indexOfPageImage(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_findIndex = arg1.findIndex;
      const value = make28014(scope);
      return Reflect.apply(get_findIndex, arg1, [value]);
    }, env);
  }

  // F17592 · sourceImageText
  function make17592(env) {
    return H.capture(function sourceImageText(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[3];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[4];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1);
    }, env);
  }

  // F28012
  function make28012(env) {
    return H.capture(function fn28012(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r6 = arg1;
            r2 = env.p;
            r7 = r5[1];
            r3 = r2[0];
            r2 = r2[1];
            r2 = r2[0];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r3 = r2.displayImageUri;
            r2 = r6.uri;
            r3 = Reflect.apply(r3, r0, [r2]);
            if (r3) { block = 195; continue; }
            r2 = r6.attachmentId;
            r4 = void 0;
            if (!r2) { block = 84; continue; }
            r1 = null;
            r1 = r7 == r1;
            r2 = void 0;
            if (r1) { block = 81; continue; }
            r2 = Reflect.apply(r7, r0, [r6]);
          case 81:
            r4 = r2;
          case 84:
            if (r4) { block = 180; continue; }
            r2 = r6.data;
            r7 = "";
            r8 = r7;
            if (!(typeof r2 === "string")) { block = 160; continue; }
            r2 = r6.data;
            r8 = r7;
            if (!r2) { block = 160; continue; }
            r11 = r6.mediaType;
            r10 = r6.data;
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r9 = r2.concat;
            r7 = ";base64,";
            r2 = "data:";
            r8 = Reflect.apply(r9, r2, [r11, r7, r10]);
          case 160:
            r7 = void 0;
            if (!r8) { block = 178; continue; }
            r2 = {uri: null};
            r2.uri = r8;
            r7 = r2;
          case 178:
            block = 208; continue;
          case 180:
            r2 = {uri: null, local: true};
            r2.uri = r4;
            r7 = r2;
            block = 208; continue;
          case 195:
            r2 = {uri: null, local: true};
            r2.uri = r3;
            r7 = r2;
          case 208:
            if (r7) { block = 213; continue; }
            return r0;
          case 213:
            r4 = r5[3];
            r3 = r4.push;
            r2 = {};
            r14 = r2;
            r13 = r7;
            r7 = H.spread(r14, r13);
            r6 = r6.name;
            r1 = null;
            if (!(r6 == r1)) { block = 258; continue; }
            r8 = r5[2];
            r7 = "chat.image.entry";
            r6 = Reflect.apply(r8, r0, [r7]);
          case 258:
            r8 = arg2;
            H.own(r2, "label", r6);
            r7 = r5[0];
            r6 = r7.imageSources;
            r1 = r6 == r1;
            r5 = void 0;
            if (r1) { block = 290; continue; }
            r5 = r6[r8];
          case 290:
            if (r5) { block = 297; continue; }
            r5 = {};
            block = 320; continue;
          case 297:
            r6 = {source: null};
            r7 = r7.imageSources;
            r7 = r7[r8];
            r6.source = r7;
            r5 = r6;
          case 320:
            r14 = r2;
            r13 = r5;
            r5 = H.spread(r14, r13);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r0;
        }
      }
    }, env);
  }

  // F28013 · push
  function make28013(env) {
    return H.capture(function push(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r1 = r3.uri;
      if (r1) {
        r1 = env;
        r5 = r1[1];
        r4 = r5.has;
        r2 = r3.uri;
        r2 = Reflect.apply(r4, r5, [r2]);
        if (!(r2)) {
          r2 = r3.local;
          if (!(r2)) {
            r2 = env.p;
            r4 = r2[0];
            r2 = r2[1];
            r2 = r2[1];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r4 = r2.isRenderableImageUrl;
            r2 = r3.uri;
            r2 = Reflect.apply(r4, r0, [r2]);
            if (!(r2)) {
              return r0;
            }
          }
          r4 = r5.add;
          r2 = r3.uri;
          r2 = Reflect.apply(r4, r5, [r2]);
          r2 = r1[0];
          r1 = r2.push;
          r1 = Reflect.apply(r1, r2, [r3]);
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28014
  function make28014(env) {
    return H.capture(function fn28014(arg1) {
      const get_uri = arg1.uri;
      const value = env[0];
      return get_uri === value;
    }, env);
  }

  return make2603(void 0);
};
