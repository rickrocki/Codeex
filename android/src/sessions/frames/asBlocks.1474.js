// Metro 1474 · asBlocks
module.exports = function(H) {
  // F1475
  function make1475(env) {
    return H.capture(function module1474(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = make10529(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.asBlocks = make10526(void 0);
      exports.extractImages = make10530(scope);
      exports.extractText = make10528(void 0);
      exports.extractUnavailableImages = make10531(scope);
      exports.parseChatBlocks = make10527(void 0);
      return void 0;
    }, env);
  }

  // F10526 · asBlocks
  function make10526(env) {
    return H.capture(function asBlocks(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Array");
      r1 = r2.isArray;
      r1 = Reflect.apply(r1, r2, [r0]);
      if (!(r1)) {
        r0 = [];
      }
      return r0;
    }, env);
  }

  // F10527 · parseChatBlocks
  function make10527(env) {
    return H.capture(function parseChatBlocks(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r13 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r0 = [];
              r12 = arg1;
              r2 = H.begin(r12);
              r11 = 0;
              r10 = globalThis;
              r9 = null;
              r8 = "stopped";
              r7 = "error";
              r6 = "ok";
              r5 = "running";
              r4 = "tool-call";
              r3 = "reasoning";
              r1 = "text";
            case 54:
              handler = -1;
              r17 = r12;
              step = H.next(r2); if (step) { r17 = step.value; } else { r2 = r17 = void 0; };
              r18 = r2;
              if (r18 === r13) { block = 695; continue; }
              handler = 688;
              r16 = r17;
              if (!r17) { block = 683; continue; }
              r17 = r16;
              r17 = r17.type;
              if (!(typeof r17 === "string")) { block = 683; continue; }
              r17 = r16;
              r17 = r17.type;
              if (!(r17 === r1)) { block = 138; continue; }
              r17 = r16;
              r17 = r17.text;
              if (!(typeof r17 === "string")) { block = 138; continue; }
              r17 = r16;
              r17 = r17.text;
              if (r17) { block = 646; continue; }
            case 138:
              handler = 688;
              r17 = r16;
              r17 = r17.type;
              if (!(r17 === r3)) { block = 180; continue; }
              r17 = r16;
              r17 = r17.text;
              if (!(typeof r17 === "string")) { block = 180; continue; }
              r17 = r16;
              r17 = r17.text;
              if (r17) { block = 612; continue; }
            case 180:
              handler = 688;
              r17 = r16;
              r17 = r17.type;
              if (!(r17 === r4)) { block = 678; continue; }
              r17 = r16;
              r17 = r17.arguments;
              if (typeof r17 === "string") { block = 257; continue; }
              r17 = r16;
              r17 = r17.arguments;
              r18 = r17 != r9;
              r17 = void 0;
              if (!r18) { block = 255; continue; }
              r20 = H.globalValue("JSON");
              r19 = r20.stringify;
              r18 = r16;
              r18 = r18.arguments;
              r17 = Reflect.apply(r19, r20, [r18]);
            case 255:
              handler = 688;
              block = 266; continue;
            case 257:
              handler = 688;
              r18 = r16;
              r17 = r18.arguments;
            case 266:
              handler = 688;
              r15 = r17;
              r17 = r16;
              r17 = r17.state;
              if (r17 === r5) { block = 319; continue; }
              r17 = r16;
              r17 = r17.state;
              if (r17 === r6) { block = 319; continue; }
              r17 = r16;
              r17 = r17.state;
              if (r17 === r7) { block = 319; continue; }
              r17 = r16;
              r18 = r17.state;
              r17 = void 0;
              if (!(r18 === r8)) { block = 327; continue; }
            case 319:
              handler = 688;
              r18 = r16;
              r17 = r18.state;
            case 327:
              handler = 688;
              r14 = r17;
              r18 = r0.push;
              r17 = r16;
              r17 = r17.id;
              r17 = r17 != r9;
              r19 = void 0;
              if (!r17) { block = 371; continue; }
              r20 = H.globalValue("String");
              r17 = r16;
              r17 = r17.id;
              r19 = Reflect.apply(r20, r13, [r17]);
            case 371:
              handler = 688;
              r17 = {type: "tool-call", callId: null, name: null, argsRaw: null};
              r17.callId = r19;
              r19 = r16;
              r20 = r19.name;
              r19 = void 0;
              if (!(typeof r20 === "string")) { block = 411; continue; }
              r20 = r16;
              r19 = r20.name;
            case 411:
              handler = 688;
              r17.name = r19;
              r19 = r15;
              r17.argsRaw = r19;
              r19 = r14;
              if (r19) { block = 432; continue; }
              r19 = {};
              block = 448; continue;
            case 432:
              handler = 688;
              r20 = {state: null};
              r21 = r14;
              r20.state = r21;
              r19 = r20;
            case 448:
              handler = 688;
              r23 = r17;
              r22 = r19;
              r19 = H.spread(r23, r22);
              r19 = r16;
              r19 = r19.output;
              if (!(typeof r19 === "string")) { block = 487; continue; }
              r19 = r16;
              r19 = r19.output;
              if (r19) { block = 491; continue; }
            case 487:
              handler = 688;
              r19 = {};
              block = 513; continue;
            case 491:
              handler = 688;
              r20 = {output: null};
              r21 = r16;
              r21 = r21.output;
              r20.output = r21;
              r19 = r20;
            case 513:
              handler = 688;
              r23 = r17;
              r22 = r19;
              r19 = H.spread(r23, r22);
              r21 = H.globalValue("Array");
              r20 = r21.isArray;
              r19 = r16;
              r19 = r19.images;
              r19 = Reflect.apply(r20, r21, [r19]);
              if (!r19) { block = 569; continue; }
              r19 = r16;
              r19 = r19.images;
              r19 = r19.length;
              if (r19 > r11) { block = 573; continue; }
            case 569:
              handler = 688;
              r19 = {};
              block = 595; continue;
            case 573:
              handler = 688;
              r20 = {images: null};
              r21 = r16;
              r21 = r21.images;
              r20.images = r21;
              r19 = r20;
            case 595:
              handler = 688;
              r23 = r17;
              r22 = r19;
              r19 = H.spread(r23, r22);
              r17 = Reflect.apply(r18, r0, [r17]);
              block = 678; continue;
            case 612:
              handler = 688;
              r18 = r0.push;
              r17 = {type: "reasoning", text: null};
              r19 = r16;
              r19 = r19.text;
              r17.text = r19;
              r17 = Reflect.apply(r18, r0, [r17]);
              block = 678; continue;
            case 646:
              handler = 688;
              r18 = r0.push;
              r17 = {type: "text", text: null};
              r19 = r16;
              r19 = r19.text;
              r17.text = r19;
              r17 = Reflect.apply(r18, r0, [r17]);
            case 678:
              handler = 688;
              block = 54; continue;
            case 683:
              handler = 688;
              block = 54; continue;
            case 688:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 695:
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

  // F10528 · extractText
  function make10528(env) {
    return H.capture(function extractText(arg1) {
      const get_filter = arg1.filter;
      const value = make22682(void 0);
      const value2 = Reflect.apply(get_filter, arg1, [value]);
      const get_map = value2.map;
      const value3 = make22683(void 0);
      const value4 = Reflect.apply(get_map, value2, [value3]);
      const get_join = value4.join;
      return Reflect.apply(get_join, value4, ["\n"]);
    }, env);
  }

  // F10529 · imageMetaOf
  function make10529(env) {
    return H.capture(function imageMetaOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r4 = r5.attachment;
            r2 = null;
            r8 = null;
            if (!r4) { block = 38; continue; }
            r4 = r5.attachment;
            r8 = null;
            if (!(typeof r4 === "object")) { block = 38; continue; }
            r8 = r5.attachment;
          case 38:
            r4 = r5.mediaType;
            if (!(typeof r4 === "string")) { block = 59; continue; }
            r4 = r5.mediaType;
            if (r4) { block = 92; continue; }
          case 59:
            r7 = "";
            r6 = r7;
            if (!r8) { block = 90; continue; }
            r4 = r8.mediaType;
            r6 = r7;
            if (!(typeof r4 === "string")) { block = 90; continue; }
            r6 = r8.mediaType;
          case 90:
            block = 97; continue;
          case 92:
            r6 = r5.mediaType;
          case 97:
            if (r6) { block = 102; continue; }
            return r2;
          case 102:
            r4 = r5.name;
            if (!(typeof r4 === "string")) { block = 123; continue; }
            r4 = r5.name;
            if (r4) { block = 150; continue; }
          case 123:
            r9 = void 0;
            if (!r8) { block = 148; continue; }
            r4 = r8.name;
            r9 = void 0;
            if (!(typeof r4 === "string")) { block = 148; continue; }
            r9 = r8.name;
          case 148:
            block = 155; continue;
          case 150:
            r9 = r5.name;
          case 155:
            r4 = {mediaType: null};
            r4.mediaType = r6;
            if (r9) { block = 172; continue; }
            r6 = {};
            block = 185; continue;
          case 172:
            r7 = {name: null};
            r7.name = r9;
            r6 = r7;
          case 185:
            r14 = r4;
            r13 = r6;
            r6 = H.spread(r14, r13);
            r6 = r5.width;
            r1 = void 0;
            r7 = void 0;
            if (!(typeof r6 === "number")) { block = 249; continue; }
            r9 = globalThis;
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r9 = Reflect.apply(r9, r10, [r6]);
            r7 = void 0;
            if (!r9) { block = 249; continue; }
            r0 = 0;
            r3 = r6 > r0;
            r7 = void 0;
            if (!r3) { block = 249; continue; }
            r7 = r6;
          case 249:
            if (!(r7 == r2)) { block = 316; continue; }
            r6 = void 0;
            if (!r8) { block = 313; continue; }
            r10 = r8.width;
            r9 = void 0;
            if (!(typeof r10 === "number")) { block = 310; continue; }
            r11 = globalThis;
            r12 = H.globalValue("Number");
            r11 = r12.isFinite;
            r11 = Reflect.apply(r11, r12, [r10]);
            r9 = void 0;
            if (!r11) { block = 310; continue; }
            r0 = 0;
            r3 = r10 > r0;
            r9 = void 0;
            if (!r3) { block = 310; continue; }
            r9 = r10;
          case 310:
            r6 = r9;
          case 313:
            r7 = r6;
          case 316:
            r5 = r5.height;
            r6 = void 0;
            if (!(typeof r5 === "number")) { block = 368; continue; }
            r9 = globalThis;
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r9 = Reflect.apply(r9, r10, [r5]);
            r6 = void 0;
            if (!r9) { block = 368; continue; }
            r0 = 0;
            r3 = r5 > r0;
            r6 = void 0;
            if (!r3) { block = 368; continue; }
            r6 = r5;
          case 368:
            if (!(r6 == r2)) { block = 435; continue; }
            r5 = void 0;
            if (!r8) { block = 432; continue; }
            r9 = r8.height;
            r8 = void 0;
            if (!(typeof r9 === "number")) { block = 429; continue; }
            r10 = globalThis;
            r11 = H.globalValue("Number");
            r10 = r11.isFinite;
            r10 = Reflect.apply(r10, r11, [r9]);
            r8 = void 0;
            if (!r10) { block = 429; continue; }
            r0 = 0;
            r2 = r9 > r0;
            r8 = void 0;
            if (!r2) { block = 429; continue; }
            r8 = r9;
          case 429:
            r5 = r8;
          case 432:
            r6 = r5;
          case 435:
            if (r7 === r1) { block = 459; continue; }
            if (r6 === r1) { block = 459; continue; }
            r5 = {width: null, height: null};
            r5.width = r7;
            r5.height = r6;
            block = 461; continue;
          case 459:
            r5 = {};
          case 461:
            r14 = r4;
            r13 = r5;
            r5 = H.spread(r14, r13);
            return r4;
        }
      }
    }, env);
  }

  // F10530 · extractImages
  function make10530(env) {
    return H.capture(function extractImages(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r7 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r0 = [];
              r6 = arg1;
              r2 = H.begin(r6);
              r5 = "";
              r3 = true;
              r1 = "image";
            case 33:
              handler = -1;
              r13 = r6;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r7) { block = 316; continue; }
              handler = 309;
              r11 = r13;
              r13 = r13.type;
              if (!(r13 === r1)) { block = 304; continue; }
              r13 = r11;
              r13 = r13.dataUnavailable;
              if (r13 === r3) { block = 299; continue; }
              r14 = r12[0];
              r13 = r11;
              r13 = Reflect.apply(r14, r7, [r13]);
              r10 = r13;
              if (r13) { block = 101; continue; }
              block = 33; continue;
            case 101:
              handler = 309;
              r13 = r11;
              r13 = r13.data;
              if (!(typeof r13 === "string")) { block = 131; continue; }
              r13 = r11;
              r13 = r13.data;
              if (r13) { block = 258; continue; }
            case 131:
              handler = 309;
              r13 = r11;
              r13 = r13.attachment;
              r14 = null;
              if (!r13) { block = 173; continue; }
              r13 = r11;
              r13 = r13.attachment;
              r14 = null;
              if (!(typeof r13 === "object")) { block = 173; continue; }
              r13 = r11;
              r14 = r13.attachment;
            case 173:
              handler = 309;
              r9 = r14;
              r13 = r5;
              if (!r14) { block = 211; continue; }
              r14 = r9;
              r14 = r14.attachmentId;
              r13 = r5;
              if (!(typeof r14 === "string")) { block = 211; continue; }
              r14 = r9;
              r13 = r14.attachmentId;
            case 211:
              handler = 309;
              r8 = r13;
              if (r13) { block = 222; continue; }
              block = 33; continue;
            case 222:
              handler = 309;
              r14 = r0.push;
              r13 = {};
              r16 = r10;
              r17 = r13;
              r15 = H.spread(r17, r16);
              r15 = r8;
              H.own(r13, "attachmentId", r15);
              r13 = Reflect.apply(r14, r0, [r13]);
              block = 33; continue;
            case 258:
              handler = 309;
              r14 = r0.push;
              r13 = {};
              r16 = r10;
              r17 = r13;
              r15 = H.spread(r17, r16);
              r15 = r11;
              r15 = r15.data;
              H.own(r13, "data", r15);
              r13 = Reflect.apply(r14, r0, [r13]);
              block = 33; continue;
            case 299:
              handler = 309;
              block = 33; continue;
            case 304:
              handler = 309;
              block = 33; continue;
            case 309:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 316:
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

  // F10531 · extractUnavailableImages
  function make10531(env) {
    return H.capture(function extractUnavailableImages(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r7 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r0 = [];
              r6 = arg1;
              r2 = H.begin(r6);
              r5 = null;
              r4 = "";
              r3 = true;
              r1 = "image";
            case 35:
              handler = -1;
              r13 = r6;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r7) { block = 322; continue; }
              handler = 315;
              r11 = r13;
              r13 = r13.type;
              if (!(r13 === r1)) { block = 310; continue; }
              r13 = r11;
              r13 = r13.dataUnavailable;
              if (!(r13 === r3)) { block = 310; continue; }
              r13 = r11;
              r13 = r13.attachment;
              r14 = null;
              if (!r13) { block = 125; continue; }
              r13 = r11;
              r13 = r13.attachment;
              r14 = null;
              if (!(typeof r13 === "object")) { block = 125; continue; }
              r13 = r11;
              r14 = r13.attachment;
            case 125:
              handler = 315;
              r10 = r14;
              r13 = r4;
              if (!r14) { block = 163; continue; }
              r14 = r10;
              r14 = r14.attachmentId;
              r13 = r4;
              if (!(typeof r14 === "string")) { block = 163; continue; }
              r14 = r10;
              r13 = r14.attachmentId;
            case 163:
              handler = 315;
              r9 = r13;
              if (r13) { block = 174; continue; }
              block = 35; continue;
            case 174:
              handler = 315;
              r14 = r12[0];
              r13 = r11;
              r15 = Reflect.apply(r14, r7, [r13]);
              r8 = r15;
              r14 = r0.push;
              r13 = {attachmentId: null};
              r16 = r9;
              r13.attachmentId = r16;
              if (r15) { block = 214; continue; }
              r15 = {};
              block = 235; continue;
            case 214:
              handler = 315;
              r16 = {mediaType: null};
              r17 = r8;
              r17 = r17.mediaType;
              r16.mediaType = r17;
              r15 = r16;
            case 235:
              handler = 315;
              r19 = r13;
              r18 = r15;
              r15 = H.spread(r19, r18);
              r16 = r8;
              r17 = r16 == r5;
              r15 = void 0;
              if (r17) { block = 262; continue; }
              r15 = r16.name;
            case 262:
              handler = 315;
              if (r15) { block = 269; continue; }
              r15 = {};
              block = 290; continue;
            case 269:
              handler = 315;
              r16 = {name: null};
              r17 = r8;
              r17 = r17.name;
              r16.name = r17;
              r15 = r16;
            case 290:
              handler = 315;
              r19 = r13;
              r18 = r15;
              r15 = H.spread(r19, r18);
              r13 = Reflect.apply(r14, r0, [r13]);
              block = 35; continue;
            case 310:
              handler = 315;
              block = 35; continue;
            case 315:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 322:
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

  // F22682
  function make22682(env) {
    return H.capture(function fn22682(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.type;
      r3 = "text";
      r0 = r4 === r3;
      if (r0) {
        r2 = r2.text;
        r0 = typeof r2 === "string";
      }
      return r0;
    }, env);
  }

  // F22683
  function make22683(env) {
    return H.capture(function fn22683(arg1) {
      return arg1.text;
    }, env);
  }

  return make1475(void 0);
};
