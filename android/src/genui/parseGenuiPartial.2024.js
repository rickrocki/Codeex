// Metro 2024 · parseGenuiPartial
module.exports = function(H) {
  // F2025
  function make2025(env) {
    return H.capture(function module2024(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make14341(void 0);
      scope[8] = make14342(scope);
      scope[9] = make14343(void 0);
      scope[10] = make14344(scope);
      scope[11] = make14345(scope);
      scope[12] = make14346(scope);
      scope[13] = make14347(scope);
      scope[14] = make14348(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.parseGenuiPartial = make14349(scope);
      exports.partialFenceText = make14350(void 0);
      scope[2] = 32;
      scope[3] = 32000;
      const global_Set = H.globalValue("Set");
      const value2 = ["title", "gap", "computed"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[4] = value4;
      const global_Set2 = H.globalValue("Set");
      const value5 = [" ", "\t", "\n", "\r"];
      const value6 = Reflect.construct(global_Set2, [value5]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[5] = value7;
      const value8 = new RegExp("(?:true|false|null|-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?)", "y");
      scope[6] = value8;
      return void 0;
    }, env);
  }

  // F14341 · isPlainObject
  function make14341(env) {
    return H.capture(function isPlainObject(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = typeof r4 === "object";
      if (!(!(typeof r4 === "object"))) {
        r1 = null;
        r0 = r4 !== r1;
      }
      if (r0) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F14342 · skipSpace
  function make14342(env) {
    return H.capture(function skipSpace(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r6 = arg2;
            r2 = r5.length;
            r1 = r6;
            if (!(r6 < r2)) { block = 94; continue; }
            r4 = env;
            r7 = r4[5];
            r3 = r7.has;
            r2 = r5[r6];
            r2 = Reflect.apply(r3, r7, [r2]);
            r0 = 1;
            r3 = r6;
            r1 = r3;
            if (!r2) { block = 94; continue; }
          case 51:
            r6 = r3 + r0;
            r2 = r5.length;
            r1 = r6;
            if (!(r6 < r2)) { block = 94; continue; }
            r8 = r4[5];
            r7 = r8.has;
            r2 = r5[r6];
            r2 = Reflect.apply(r7, r8, [r2]);
            r3 = r6;
            r1 = r3;
            if (r2) { block = 51; continue; }
          case 94:
            return r1;
        }
      }
    }, env);
  }

  // F14343 · scanString
  function make14343(env) {
    return H.capture(function scanString(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r0 = 1;
            r2 = arg2;
            r5 = r2 + r0;
            r2 = r6.length;
            r1 = 2;
            r4 = "\"";
            r3 = "\\";
            if (!(r5 < r2)) { block = 80; continue; }
          case 37:
            r7 = r6[r5];
            r2 = r5;
            if (r7 === r3) { block = 64; continue; }
            if (r7 === r4) { block = 58; continue; }
            r7 = r2 + r0;
            block = 68; continue;
          case 58:
            r8 = r2 + r0;
            return r8;
          case 64:
            r7 = r2 + r1;
          case 68:
            r2 = r6.length;
            r5 = r7;
            if (r5 < r2) { block = 37; continue; }
          case 80:
            r1 = -1;
            return r1;
        }
      }
    }, env);
  }

  // F14344 · scanValue
  function make14344(env) {
    return H.capture(function scanValue(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg1;
            r6 = arg2;
            r7 = r10.length;
            if (r6 >= r7) { block = 470; continue; }
            r8 = r10[r6];
            r9 = "\"";
            if (r8 === r9) { block = 382; continue; }
            r16 = "{";
            if (r8 === r16) { block = 98; continue; }
            r7 = "[";
            if (r8 === r7) { block = 98; continue; }
            r7 = env;
            r8 = r7[6];
            r8.lastIndex = r6;
            r7 = r8.exec;
            r8 = Reflect.apply(r7, r8, [r10]);
            r7 = -1;
            if (!r8) { block = 96; continue; }
            r8 = r8[0];
            r8 = r8.length;
            r7 = r6 + r8;
          case 96:
            return r7;
          case 98:
            r15 = [];
            r7 = r10.length;
            r5 = r6 < r7;
            r1 = -1;
            r4 = 0;
            r0 = 1;
            r2 = 2;
            r14 = "\\";
            r13 = "}";
            r12 = "]";
            r11 = "[";
            r8 = r6;
            r7 = r1;
            if (!r5) { block = 380; continue; }
          case 159:
            r20 = r10[r8];
            r18 = r8;
            if (r20 === r9) { block = 281; continue; }
            if (r20 === r16) { block = 265; continue; }
            if (r20 === r11) { block = 249; continue; }
            if (r20 === r13) { block = 195; continue; }
            if (r20 === r12) { block = 195; continue; }
            r17 = r18 + r0;
            block = 359; continue;
          case 195:
            r19 = r15.length;
            r3 = r19 - r0;
            r19 = r15[r3];
            r7 = r1;
            if (!(r19 === r20)) { block = 380; continue; }
            r19 = r15.pop;
            r19 = Reflect.apply(r19, r15, []);
            r17 = r18 + r0;
            r19 = r15.length;
            r7 = r17;
            if (r19 === r4) { block = 380; continue; }
            block = 359; continue;
          case 249:
            r19 = r15.push;
            r19 = Reflect.apply(r19, r15, [r12]);
            r17 = r18 + r0;
            block = 359; continue;
          case 265:
            r19 = r15.push;
            r19 = Reflect.apply(r19, r15, [r13]);
            r17 = r18 + r0;
            block = 359; continue;
          case 281:
            r19 = r18 + r0;
            r18 = r10.length;
            r5 = r19 < r18;
            r18 = r1;
            if (!r5) { block = 349; continue; }
          case 300:
            r20 = r10[r19];
            r21 = r19;
            if (r20 === r14) { block = 327; continue; }
            if (r20 === r9) { block = 321; continue; }
            r20 = r21 + r0;
            block = 331; continue;
          case 321:
            r18 = r21 + r0;
            block = 349; continue;
          case 327:
            r20 = r21 + r2;
          case 331:
            r21 = r10.length;
            r5 = r20 < r21;
            r19 = r20;
            r18 = r1;
            if (r5) { block = 300; continue; }
          case 349:
            r17 = r18;
            r7 = r1;
            if (r17 < r4) { block = 380; continue; }
          case 359:
            r18 = r10.length;
            r5 = r17 < r18;
            r8 = r17;
            r7 = r1;
            if (r5) { block = 159; continue; }
          case 380:
            return r7;
          case 382:
            r4 = 1;
            r8 = r6 + r4;
            r6 = r10.length;
            r5 = r8 < r6;
            r0 = -1;
            r2 = 2;
            r7 = "\\";
            r6 = r0;
            if (!r5) { block = 468; continue; }
          case 419:
            r11 = r10[r8];
            r12 = r8;
            if (r11 === r7) { block = 446; continue; }
            if (r11 === r9) { block = 440; continue; }
            r11 = r12 + r4;
            block = 450; continue;
          case 440:
            r6 = r12 + r4;
            block = 468; continue;
          case 446:
            r11 = r12 + r2;
          case 450:
            r12 = r10.length;
            r5 = r11 < r12;
            r8 = r11;
            r6 = r0;
            if (r5) { block = 419; continue; }
          case 468:
            return r6;
          case 470:
            r2 = -1;
            return r2;
        }
      }
    }, env);
  }

  // F14345 · scanMembers
  function make14345(env) {
    return H.capture(function scanMembers(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r14 = env;
              r13 = arg1;
              r12 = void 0;
              r4 = void 0;
              r1 = r14[8];
              r11 = 0;
              r0 = Reflect.apply(r1, r12, [r13, r11]);
              r3 = r13[r0];
              r2 = "{";
              if (!(r3 === r2)) { block = 477; continue; }
              r10 = 1;
              r0 = r0 + r10;
              r2 = Reflect.apply(r1, r12, [r13, r0]);
              r1 = [];
              r0 = r13[r2];
              r9 = "}";
              if (r0 === r9) { block = 465; continue; }
              r0 = r13.length;
              r8 = ",";
              r7 = ":";
              r6 = globalThis;
              r5 = "\"";
              if (!(r2 < r0)) { block = 328; continue; }
            case 101:
              handler = -1;
              r0 = r13[r2];
              r17 = r2;
              if (!(r0 === r5)) { block = 461; continue; }
              r0 = r14[9];
              r0 = Reflect.apply(r0, r12, [r13, r17]);
              if (r0 < r11) { block = 445; continue; }
              r4 = void 0;
              handler = 439;
              r16 = H.globalValue("JSON");
              r15 = r16.parse;
              r3 = r13.slice;
              r3 = Reflect.apply(r3, r13, [r17, r0]);
              r4 = Reflect.apply(r15, r16, [r3]);
              handler = -1;
              r15 = r14[8];
              r0 = Reflect.apply(r15, r12, [r13, r0]);
              r3 = r13[r0];
              if (!(r3 === r7)) { block = 435; continue; }
              r0 = r0 + r10;
              r3 = Reflect.apply(r15, r12, [r13, r0]);
              r0 = r13.length;
              if (r3 >= r0) { block = 391; continue; }
              r0 = r14[10];
              r0 = Reflect.apply(r0, r12, [r13, r3]);
              if (r0 < r11) { block = 344; continue; }
              r17 = r1.push;
              r16 = {key: null, valueStart: null, valueEnd: null};
              r18 = r4;
              r16.key = r18;
              r16.valueStart = r3;
              r16.valueEnd = r0;
              r16 = Reflect.apply(r17, r1, [r16]);
              r0 = Reflect.apply(r15, r12, [r13, r0]);
              r16 = r13[r0];
              if (r16 === r8) { block = 306; continue; }
              r16 = r13[r0];
              if (r16 === r9) { block = 294; continue; }
              r16 = {members: null, closed: false};
              r16.members = r1;
              return r16;
            case 294:
              handler = -1;
              r16 = {members: null, closed: true};
              r16.members = r1;
              return r16;
            case 306:
              handler = -1;
              r0 = r0 + r10;
              r2 = Reflect.apply(r15, r12, [r13, r0]);
              r0 = r13.length;
              if (r2 < r0) { block = 101; continue; }
            case 328:
              handler = -1;
              r0 = {members: null, closed: false};
              r0.members = r1;
              return r0;
            case 344:
              handler = -1;
              r2 = r1.push;
              r0 = {key: null, valueStart: null, valueEnd: -1};
              r5 = r4;
              r0.key = r5;
              r0.valueStart = r3;
              r0 = Reflect.apply(r2, r1, [r0]);
              r0 = {members: null, closed: false};
              r0.members = r1;
              return r0;
            case 391:
              handler = -1;
              r2 = r1.push;
              r0 = {key: null, valueStart: null, valueEnd: -1};
              r0.key = r4;
              r0.valueStart = r3;
              r0 = Reflect.apply(r2, r1, [r0]);
              r0 = {members: null, closed: false};
              r0.members = r1;
              return r0;
            case 435:
              handler = -1;
              r0 = null;
              return r0;
            case 439:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 445:
              handler = -1;
              r0 = {members: null, closed: false};
              r0.members = r1;
              return r0;
            case 461:
              handler = -1;
              r0 = null;
              return r0;
            case 465:
              handler = -1;
              r0 = {members: null, closed: true};
              r0.members = r1;
              return r0;
            case 477:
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

  // F14346 · collectItems
  function make14346(env) {
    return H.capture(function collectItems(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = arg1;
              r0 = arg2;
              r10 = void 0;
              r12 = void 0;
              r1 = [];
              r3 = r11[r0];
              r2 = "[";
              if (!(r3 === r2)) { block = 383; continue; }
              r9 = env;
              r8 = arg3;
              r2 = r9[8];
              r7 = 1;
              r0 = r0 + r7;
              r0 = Reflect.apply(r2, r10, [r11, r0]);
              r13 = r0 < r8;
              r6 = 0;
              r5 = ",";
              r4 = globalThis;
              r3 = "]";
              r2 = 0;
              if (!r13) { block = 305; continue; }
            case 80:
              handler = -1;
              r13 = r11[r0];
              r14 = r2;
              r18 = r0;
              if (r13 === r3) { block = 371; continue; }
              r13 = r9[10];
              r13 = Reflect.apply(r13, r10, [r11, r18]);
              if (r13 < r6) { block = 355; continue; }
              if (r13 > r8) { block = 355; continue; }
              r14 = r14 + r7;
              r15 = r9[2];
              if (r14 > r15) { block = 339; continue; }
              r12 = void 0;
              handler = 321;
              r17 = H.globalValue("JSON");
              r16 = r17.parse;
              r15 = r11.slice;
              r15 = Reflect.apply(r15, r11, [r18, r13]);
              r12 = Reflect.apply(r16, r17, [r15]);
              handler = -1;
              r16 = r9[7];
              r15 = r12;
              r15 = Reflect.apply(r16, r10, [r15]);
              if (!r15) { block = 231; continue; }
              r16 = r1.length;
              r17 = r9[0];
              r15 = r9[1];
              r15 = r15[0];
              r15 = Reflect.apply(r17, r10, [r15]);
              r15 = r15.GENUI_LIMITS;
              r15 = r15.maxItemsPerNode;
              if (!(r16 < r15)) { block = 231; continue; }
              r16 = r1.push;
              r15 = r12;
              r15 = Reflect.apply(r16, r1, [r15]);
            case 231:
              handler = -1;
              r15 = r9[8];
              r13 = Reflect.apply(r15, r10, [r11, r13]);
              r16 = r11[r13];
              if (r16 === r5) { block = 285; continue; }
              r16 = r11[r13];
              if (r16 === r3) { block = 273; continue; }
              r16 = {items: null, complete: false};
              r16.items = r1;
              return r16;
            case 273:
              handler = -1;
              r16 = {items: null, complete: true};
              r16.items = r1;
              return r16;
            case 285:
              handler = -1;
              r13 = r13 + r7;
              r0 = Reflect.apply(r15, r10, [r11, r13]);
              r2 = r14;
              if (r0 < r8) { block = 80; continue; }
            case 305:
              handler = -1;
              r0 = {items: null, complete: false};
              r0.items = r1;
              return r0;
            case 321:
              handler = -1;
              r0 = caught;
              r0 = {items: null, complete: false};
              r0.items = r1;
              return r0;
            case 339:
              handler = -1;
              r0 = {items: null, complete: false};
              r0.items = r1;
              return r0;
            case 355:
              handler = -1;
              r0 = {items: null, complete: false};
              r0.items = r1;
              return r0;
            case 371:
              handler = -1;
              r0 = {items: null, complete: true};
              r0.items = r1;
              return r0;
            case 383:
              handler = -1;
              r0 = {items: null, complete: false};
              r0.items = r1;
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

  // F14347 · closedItems
  function make14347(env) {
    return H.capture(function closedItems(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r3 = arg2;
              r2 = void 0;
              r6 = void 0;
              r1 = r4[r3];
              r0 = "[";
              if (!(r1 === r0)) { block = 138; continue; }
              r0 = env;
              r1 = arg3;
              r5 = r4.slice;
              r9 = Reflect.apply(r5, r4, [r3, r1]);
              r7 = r9.length;
              r5 = r0[3];
              if (!(r7 <= r5)) { block = 125; continue; }
              handler = 123;
              r5 = globalThis;
              r8 = H.globalValue("JSON");
              r7 = r8.parse;
              r8 = Reflect.apply(r7, r8, [r9]);
              r6 = r8;
              r7 = H.globalValue("Array");
              r5 = r7.isArray;
              r5 = Reflect.apply(r5, r7, [r8]);
              if (r5) { block = 94; continue; }
              block = 125; continue;
            case 94:
              handler = 123;
              r5 = {items: null, complete: true};
              r8 = r6;
              r7 = r8.filter;
              r6 = r0[7];
              r6 = Reflect.apply(r7, r8, [r6]);
              r5.items = r6;
              handler = -1;
              return r5;
            case 123:
              handler = -1;
              r5 = caught;
            case 125:
              handler = -1;
              r0 = r0[12];
              r0 = Reflect.apply(r0, r2, [r4, r3, r1]);
              return r0;
            case 138:
              handler = -1;
              r0 = {items: null, complete: false};
              r1 = [];
              r0.items = r1;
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

  // F14348 · parseRootMember
  function make14348(env) {
    return H.capture(function parseRootMember(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = arg2;
              r2 = r3.slice;
              r1 = r0.valueStart;
              r0 = r0.valueEnd;
              r2 = Reflect.apply(r2, r3, [r1, r0]);
              r1 = r2.length;
              r0 = env;
              r0 = r0[3];
              if (r1 > r0) { block = 71; continue; }
              handler = 65;
              r0 = globalThis;
              r1 = H.globalValue("JSON");
              r0 = r1.parse;
              r0 = Reflect.apply(r0, r1, [r2]);
              handler = -1;
              return r0;
            case 65:
              handler = -1;
              r0 = caught;
              r0 = void 0;
              return r0;
            case 71:
              handler = -1;
              r0 = void 0;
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

  // F14349 · parseGenuiPartial
  function make14349(env) {
    return H.capture(function parseGenuiPartial(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(env);
              r13 = arg1;
              r1[0] = r13;
              r3 = void 0;
              r9 = void 0;
              r7 = void 0;
              if (!(typeof r13 === "string")) { block = 458; continue; }
              r2 = r13.length;
              r0 = 2;
              if (r2 < r0) { block = 454; continue; }
              r10 = env;
              r2 = r13.length;
              r4 = r10[0];
              r0 = r10[1];
              r0 = r0[0];
              r0 = Reflect.apply(r4, r3, [r0]);
              r0 = r0.GENUI_LIMITS;
              r0 = r0.maxBytes;
              if (r2 > r0) { block = 454; continue; }
              r0 = r10[11];
              r4 = Reflect.apply(r0, r3, [r13]);
              r0 = null;
              if (r4 === r0) { block = 452; continue; }
              r2 = {};
              r8 = r4.members;
              r5 = r8;
              r6 = H.begin(r5);
              r8 = 0;
            case 117:
              handler = -1;
              r11 = r5;
              step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
              r12 = r6;
              if (r12 === r3) { block = 215; continue; }
              handler = 208;
              r9 = r11;
              r14 = r10[4];
              r12 = r14.has;
              r11 = r11.key;
              r11 = Reflect.apply(r12, r14, [r11]);
              if (!r11) { block = 206; continue; }
              r11 = r9;
              r11 = r11.valueEnd;
              if (r11 < r8) { block = 206; continue; }
              r12 = r10[14];
              r11 = r9;
              r11 = Reflect.apply(r12, r3, [r13, r11]);
              r7 = r11;
              if (r11 === r3) { block = 204; continue; }
              r11 = r9;
              r12 = r11.key;
              r11 = r7;
              r2[r12] = r11;
            case 204:
              handler = 208;
              block = 117; continue;
            case 206:
              handler = 208;
              block = 117; continue;
            case 208:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 215:
              handler = -1;
              r7 = r4.members;
              r6 = r7.find;
              r5 = make25100(r3);
              r5 = Reflect.apply(r6, r7, [r5]);
              if (r5 === r3) { block = 374; continue; }
              r11 = r4.closed;
              r9 = !r11;
              r6 = r5.valueEnd;
              if (r6 >= r8) { block = 293; continue; }
              r12 = r10[12];
              r7 = r5.valueStart;
              r6 = r13.length;
              r6 = Reflect.apply(r12, r3, [r13, r7, r6]);
              r7 = r6.items;
              r6 = true;
              block = 339; continue;
            case 293:
              handler = -1;
              r12 = r10[13];
              r10 = r5.valueStart;
              r5 = r5.valueEnd;
              r10 = Reflect.apply(r12, r3, [r13, r10, r5]);
              r5 = r10.items;
              if (!r11) { block = 333; continue; }
              r10 = r10.complete;
              r9 = !r10;
            case 333:
              handler = -1;
              r6 = r9;
              r7 = r5;
            case 339:
              handler = -1;
              r5 = r7.length;
              if (r5 === r8) { block = 372; continue; }
              r5 = {root: null, items: null, tail: null};
              r5.root = r2;
              r5.items = r7;
              r5.tail = r6;
              return r5;
            case 372:
              handler = -1;
              return r0;
            case 374:
              handler = -1;
              r4 = r4.closed;
              if (r4) { block = 385; continue; }
              return r0;
            case 385:
              handler = -1;
              r1 = make25101(r1);
              r3 = Reflect.apply(r1, r3, []);
              if (r3 === r0) { block = 450; continue; }
              r1 = r3.type;
              if (!(typeof r1 === "string")) { block = 450; continue; }
              r1 = "items";
              r1 = r1 in r3;
              if (r1) { block = 450; continue; }
              r1 = {root: null, items: null, tail: false};
              r1.root = r2;
              r2 = [];
              r2[0] = r3;
              r1.items = r2;
              return r1;
            case 450:
              handler = -1;
              return r0;
            case 452:
              handler = -1;
              return r0;
            case 454:
              handler = -1;
              r0 = null;
              return r0;
            case 458:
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

  // F14350 · partialFenceText
  function make14350(env) {
    return H.capture(function partialFenceText(arg1) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = {};
      const get_root = arg1.root;
      H.spread(value, get_root);
      const get_items = arg1.items;
      H.own(value, "items", get_items);
      return Reflect.apply(get_stringify, global_JSON, [value]);
    }, env);
  }

  // F25100
  function make25100(env) {
    return H.capture(function fn25100(arg1) {
      const get_key = arg1.key;
      return get_key === "items";
    }, env);
  }

  // F25101
  function make25101(env) {
    return H.capture(function fn25101() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r1 = void 0;
              handler = 54;
              r0 = env;
              r2 = globalThis;
              r4 = H.globalValue("JSON");
              r2 = r4.parse;
              r0 = r0[0];
              r2 = Reflect.apply(r2, r4, [r0]);
              r1 = r2;
              r0 = env.p;
              r0 = r0[7];
              r2 = Reflect.apply(r0, r3, [r2]);
              r0 = null;
              if (!r2) { block = 52; continue; }
              r0 = r1;
            case 52:
              handler = -1;
              return r0;
            case 54:
              handler = -1;
              r0 = caught;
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

  return make2025(void 0);
};
