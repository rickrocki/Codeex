// Metro 2010 · normalizeEntity
module.exports = function(H) {
  // F2011
  function make2011(env) {
    return H.capture(function module2010(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make14201(scope);
      scope[6] = make14202(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ENTITY_MAX_ACTIONS = void 0;
      exports.ENTITY_MAX_METADATA = void 0;
      exports.ENTITY_NAME_FALLBACK = void 0;
      exports.normalizeEntity = make14203(scope);
      exports.ENTITY_MAX_METADATA = 8;
      scope[2] = 8;
      exports.ENTITY_MAX_ACTIONS = 3;
      scope[3] = 3;
      exports.ENTITY_NAME_FALLBACK = "？";
      scope[4] = "？";
      return void 0;
    }, env);
  }

  // F14201 · metadataOf
  function make14201(env) {
    return H.capture(function metadataOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r5 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = [];
              r2 = r10[0];
              r12 = r2;
              r1 = r10[1];
              r11 = r1;
              r1 = r1[0];
              r1 = Reflect.apply(r2, r5, [r1]);
              r2 = r1.asArray;
              r1 = arg1;
              r1 = Reflect.apply(r2, r5, [r1]);
              r4 = r1;
              r2 = H.begin(r4);
              r3 = "";
              r1 = null;
            case 66:
              handler = -1;
              r13 = r4;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r5) { block = 382; continue; }
              handler = 375;
              r9 = r13;
              r14 = r0.length;
              r13 = r10[2];
              if (r14 >= r13) { block = 367; continue; }
              r13 = r9;
              if (!r13) { block = 362; continue; }
              r13 = r9;
              if (!(typeof r13 === "object")) { block = 362; continue; }
              r13 = r9;
              r8 = r13;
              r15 = r10[0];
              r12 = r15;
              r14 = r10[1];
              r11 = r14;
              r14 = r14[0];
              r14 = Reflect.apply(r15, r5, [r14]);
              r14 = r14.asString;
              r13 = r13.label;
              r14 = Reflect.apply(r14, r5, [r13]);
              if (!(r14 == r1)) { block = 203; continue; }
              r15 = r12;
              r13 = r11;
              r13 = r13[0];
              r13 = Reflect.apply(r15, r5, [r13]);
              r15 = r13.asString;
              r13 = r8;
              r13 = r13.key;
              r14 = Reflect.apply(r15, r5, [r13]);
            case 203:
              handler = 375;
              if (!(r14 == r1)) { block = 210; continue; }
              r14 = r3;
            case 210:
              handler = 375;
              r13 = r14.trim;
              r13 = Reflect.apply(r13, r14, []);
              r7 = r13;
              if (r13) { block = 230; continue; }
              block = 66; continue;
            case 230:
              handler = 375;
              r14 = r12;
              r13 = r11;
              r13 = r13[0];
              r13 = Reflect.apply(r14, r5, [r13]);
              r14 = r13.asString;
              r13 = r8;
              r13 = r13.value;
              r14 = Reflect.apply(r14, r5, [r13]);
              if (!(r14 == r1)) { block = 300; continue; }
              r15 = r12;
              r13 = r11;
              r13 = r13[0];
              r13 = Reflect.apply(r15, r5, [r13]);
              r15 = r13.asString;
              r13 = r8;
              r13 = r13.text;
              r14 = Reflect.apply(r15, r5, [r13]);
            case 300:
              handler = 375;
              if (!(r14 == r1)) { block = 307; continue; }
              r14 = r3;
            case 307:
              handler = 375;
              r13 = r14.trim;
              r13 = Reflect.apply(r13, r14, []);
              r6 = r13;
              if (r13) { block = 327; continue; }
              block = 66; continue;
            case 327:
              handler = 375;
              r14 = r0.push;
              r13 = {label: null, value: null};
              r15 = r7;
              r13.label = r15;
              r15 = r6;
              r13.value = r15;
              r13 = Reflect.apply(r14, r0, [r13]);
              block = 66; continue;
            case 362:
              handler = 375;
              block = 66; continue;
            case 367:
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              block = 382; continue;
            case 375:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 382:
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

  // F14202 · actionsOf
  function make14202(env) {
    return H.capture(function actionsOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = env;
              r5 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = [];
              r2 = r11[0];
              r13 = r2;
              r1 = r11[1];
              r12 = r1;
              r1 = r1[0];
              r1 = Reflect.apply(r2, r5, [r1]);
              r2 = r1.asArray;
              r1 = arg1;
              r1 = Reflect.apply(r2, r5, [r1]);
              r4 = r1;
              r2 = H.begin(r4);
              r3 = "";
              r1 = null;
            case 68:
              handler = -1;
              r14 = r4;
              step = H.next(r2); if (step) { r14 = step.value; } else { r2 = r14 = void 0; };
              r15 = r2;
              if (r15 === r5) { block = 430; continue; }
              handler = 423;
              r10 = r14;
              r15 = r0.length;
              r14 = r11[3];
              if (r15 >= r14) { block = 415; continue; }
              r14 = r10;
              if (!r14) { block = 410; continue; }
              r14 = r10;
              if (!(typeof r14 === "object")) { block = 410; continue; }
              r14 = r10;
              r9 = r14;
              r16 = r11[0];
              r13 = r16;
              r15 = r11[1];
              r12 = r15;
              r15 = r15[0];
              r15 = Reflect.apply(r16, r5, [r15]);
              r15 = r15.asString;
              r14 = r14.label;
              r15 = Reflect.apply(r15, r5, [r14]);
              if (!(r15 == r1)) { block = 205; continue; }
              r16 = r13;
              r14 = r12;
              r14 = r14[0];
              r14 = Reflect.apply(r16, r5, [r14]);
              r16 = r14.asString;
              r14 = r9;
              r14 = r14.text;
              r15 = Reflect.apply(r16, r5, [r14]);
            case 205:
              handler = 423;
              if (!(r15 == r1)) { block = 212; continue; }
              r15 = r3;
            case 212:
              handler = 423;
              r14 = r15.trim;
              r14 = Reflect.apply(r14, r15, []);
              r8 = r14;
              if (r14) { block = 232; continue; }
              block = 68; continue;
            case 232:
              handler = 423;
              r15 = r13;
              r14 = r12;
              r14 = r14[0];
              r14 = Reflect.apply(r15, r5, [r14]);
              r15 = r14.asString;
              r14 = r9;
              r14 = r14.action;
              r15 = Reflect.apply(r15, r5, [r14]);
              if (!(r15 == r1)) { block = 272; continue; }
              r15 = r3;
            case 272:
              handler = 423;
              r14 = r15.trim;
              r7 = Reflect.apply(r14, r15, []);
              r15 = r13;
              r14 = r12;
              r14 = r14[0];
              r14 = Reflect.apply(r15, r5, [r14]);
              r15 = r14.asString;
              r14 = r9;
              r14 = r14.tone;
              r15 = Reflect.apply(r15, r5, [r14]);
              if (!(r15 == r1)) { block = 321; continue; }
              r15 = r3;
            case 321:
              handler = 423;
              r14 = r15.trim;
              r15 = Reflect.apply(r14, r15, []);
              r14 = r15.toLowerCase;
              r16 = Reflect.apply(r14, r15, []);
              r6 = r16;
              r15 = r0.push;
              r14 = {label: null, action: null};
              r17 = r8;
              r14.label = r17;
              r17 = r7;
              r14.action = r17;
              if (r16) { block = 374; continue; }
              r16 = {};
              block = 390; continue;
            case 374:
              handler = 423;
              r17 = {tone: null};
              r18 = r6;
              r17.tone = r18;
              r16 = r17;
            case 390:
              handler = 423;
              r20 = r14;
              r19 = r16;
              r16 = H.spread(r20, r19);
              r14 = Reflect.apply(r15, r0, [r14]);
              block = 68; continue;
            case 410:
              handler = 423;
              block = 68; continue;
            case 415:
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              block = 430; continue;
            case 423:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 430:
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

  // F14203 · normalizeEntity
  function make14203(env) {
    return H.capture(function normalizeEntity(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (!r5) { block = 14; continue; }
            if (typeof r5 === "object") { block = 16; continue; }
          case 14:
            r5 = {};
          case 16:
            r4 = env;
            r7 = r4[0];
            r6 = r4[1];
            r2 = r6[0];
            r0 = void 0;
            r2 = Reflect.apply(r7, r0, [r2]);
            r3 = r2.asString;
            r2 = r5.name;
            r3 = Reflect.apply(r3, r0, [r2]);
            r1 = null;
            if (!(r3 == r1)) { block = 83; continue; }
            r2 = r6[0];
            r2 = Reflect.apply(r7, r0, [r2]);
            r8 = r2.asString;
            r2 = r5.title;
            r3 = Reflect.apply(r8, r0, [r2]);
          case 83:
            if (!(r3 == r1)) { block = 91; continue; }
            r3 = "";
          case 91:
            r2 = r3.trim;
            r11 = Reflect.apply(r2, r3, []);
            if (r11) { block = 107; continue; }
            r11 = r4[4];
          case 107:
            r2 = r6[0];
            r2 = Reflect.apply(r7, r0, [r2]);
            r3 = r2.asString;
            r2 = r5.image;
            r3 = Reflect.apply(r3, r0, [r2]);
            if (!(r3 == r1)) { block = 161; continue; }
            r2 = r6[0];
            r2 = Reflect.apply(r7, r0, [r2]);
            r8 = r2.asString;
            r2 = r5.src;
            r3 = Reflect.apply(r8, r0, [r2]);
          case 161:
            if (!(r3 == r1)) { block = 169; continue; }
            r3 = "";
          case 169:
            r2 = r3.trim;
            r9 = Reflect.apply(r2, r3, []);
            r2 = {name: null, initial: null, image: null, imageAlt: null, description: null, metadata: null, actions: null, href: null, sourceLabel: null};
            r2.name = r11;
            r3 = globalThis;
            r10 = H.globalValue("Array");
            r8 = r10.from;
            r3 = r11.trim;
            r3 = Reflect.apply(r3, r11, []);
            r3 = Reflect.apply(r8, r10, [r3]);
            r3 = r3[0];
            if (!(r3 == r1)) { block = 231; continue; }
            r3 = r4[4];
          case 231:
            r2.initial = r3;
            r3 = "";
            r8 = r3;
            if (!r9) { block = 274; continue; }
            r10 = r6[1];
            r10 = Reflect.apply(r7, r0, [r10]);
            r10 = r10.isRenderableImageUrl;
            r10 = Reflect.apply(r10, r0, [r9]);
            r8 = r3;
            if (!r10) { block = 274; continue; }
            r8 = r9;
          case 274:
            r2.image = r8;
            r8 = r6[0];
            r8 = Reflect.apply(r7, r0, [r8]);
            r9 = r8.asString;
            r8 = r5.imageAlt;
            r9 = Reflect.apply(r9, r0, [r8]);
            if (!(r9 == r1)) { block = 310; continue; }
            r9 = r3;
          case 310:
            r8 = r9.trim;
            r8 = Reflect.apply(r8, r9, []);
            r2.imageAlt = r8;
            r8 = r6[0];
            r8 = Reflect.apply(r7, r0, [r8]);
            r9 = r8.asString;
            r8 = r5.description;
            r8 = Reflect.apply(r9, r0, [r8]);
            if (!(r8 == r1)) { block = 354; continue; }
            r8 = r3;
          case 354:
            r2.description = r8;
            r9 = r4[5];
            r8 = r5.metadata;
            r8 = Reflect.apply(r9, r0, [r8]);
            r2.metadata = r8;
            r8 = r4[6];
            r4 = r5.actions;
            r4 = Reflect.apply(r8, r0, [r4]);
            r2.actions = r4;
            r4 = r6[0];
            r4 = Reflect.apply(r7, r0, [r4]);
            r8 = r4.asString;
            r4 = r5.href;
            r8 = Reflect.apply(r8, r0, [r4]);
            if (!(r8 == r1)) { block = 449; continue; }
            r4 = r6[0];
            r4 = Reflect.apply(r7, r0, [r4]);
            r9 = r4.asString;
            r4 = r5.url;
            r8 = Reflect.apply(r9, r0, [r4]);
          case 449:
            if (!(r8 == r1)) { block = 456; continue; }
            r8 = r3;
          case 456:
            r4 = r8.trim;
            r8 = Reflect.apply(r4, r8, []);
            r4 = r3;
            if (!r8) { block = 531; continue; }
            r10 = new RegExp("^https?:\\/\\/", "i");
            r9 = r10.test;
            r9 = Reflect.apply(r9, r10, [r8]);
            if (r9) { block = 528; continue; }
            r10 = new RegExp("^mailto:", "i");
            r9 = r10.test;
            r9 = Reflect.apply(r9, r10, [r8]);
            r4 = r3;
            if (!r9) { block = 531; continue; }
          case 528:
            r4 = r8;
          case 531:
            r2.href = r4;
            r4 = r6[0];
            r4 = Reflect.apply(r7, r0, [r4]);
            r8 = r4.asString;
            r4 = r5.sourceLabel;
            r4 = Reflect.apply(r8, r0, [r4]);
            if (!(r4 == r1)) { block = 588; continue; }
            r6 = r6[0];
            r6 = Reflect.apply(r7, r0, [r6]);
            r6 = r6.asString;
            r5 = r5.source;
            r4 = Reflect.apply(r6, r0, [r5]);
          case 588:
            if (!(r4 == r1)) { block = 595; continue; }
            r4 = r3;
          case 595:
            r3 = r4.trim;
            r3 = Reflect.apply(r3, r4, []);
            r2.sourceLabel = r3;
            return r2;
        }
      }
    }, env);
  }

  return make2011(void 0);
};
