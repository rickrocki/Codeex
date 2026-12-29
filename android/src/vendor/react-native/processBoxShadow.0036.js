// Metro 36 · processBoxShadow
module.exports = function(H) {
  // F37
  function make37(env) {
    return H.capture(function module36(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[5] = make3254(scope);
      scope[6] = make3255(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make3253(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = new RegExp(",(?![^()]*\\))", "");
      scope[1] = value5;
      const value6 = new RegExp("\\s+(?![^(]*\\))", "");
      scope[2] = value6;
      const value7 = new RegExp("^([+-]?\\d*\\.?\\d+)(px)?$", "");
      scope[3] = value7;
      const value8 = new RegExp("\\n", "g");
      scope[4] = value8;
      return void 0;
    }, env);
  }

  // F3253 · processBoxShadow
  function make3253(env) {
    return H.capture(function processBoxShadow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r12 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r0 = [];
              r11 = null;
              if (r6 == r11) { block = 631; continue; }
              r10 = env;
              r1 = r6;
              if (!(typeof r1 === "string")) { block = 68; continue; }
              r3 = r10[5];
              r5 = r6.replace;
              r4 = r10[4];
              r2 = " ";
              r2 = Reflect.apply(r5, r6, [r4, r2]);
              r1 = Reflect.apply(r3, r12, [r2]);
            case 68:
              handler = -1;
              r9 = r1;
              r2 = H.begin(r9);
              r8 = 0;
              r7 = "inset";
              r6 = "color";
              r5 = "blurRadius";
              r4 = "spreadDistance";
              r3 = "offsetY";
              r1 = "offsetX";
            case 100:
              handler = -1;
              r17 = r9;
              step = H.next(r2); if (step) { r17 = step.value; } else { r2 = r17 = void 0; };
              r18 = r2;
              if (r18 === r12) { block = 629; continue; }
              handler = 622;
              r16 = r17;
              r15 = {offsetX: 0, offsetY: 0};
              r14 = void 0;
              r20 = r17;
              r21 = H.keys(r20); r19 = 0; r18 = r21 && r21.length;
              if (r21 === void 0) { block = 604; continue; }
            case 146:
              handler = 622;
              r17 = r21[r19++];
              if (r17 === void 0) { block = 604; continue; }
              r22 = r17;
              if (r1 === r22) { block = 522; continue; }
              if (r3 === r22) { block = 440; continue; }
              if (r4 === r22) { block = 358; continue; }
              if (r5 === r22) { block = 269; continue; }
              if (r6 === r22) { block = 214; continue; }
              if (!(r7 === r22)) { block = 146; continue; }
              r23 = r15;
              r22 = r16;
              r22 = r22.inset;
              r23.inset = r22;
              block = 146; continue;
            case 214:
              handler = 622;
              r22 = r10[0];
              r23 = r22.default;
              r22 = r16;
              r22 = r22.color;
              r22 = Reflect.apply(r23, r12, [r22]);
              r13 = r22;
              if (r22 == r11) { block = 257; continue; }
              r23 = r15;
              r22 = r13;
              r23.color = r22;
              block = 146; continue;
            case 257:
              handler = -1;
              r22 = [];
              r23 = r2;
              H.close(r23, false);
              return r22;
            case 269:
              handler = 622;
              r22 = r16;
              r22 = r22.blurRadius;
              if (typeof r22 === "string") { block = 297; continue; }
              r22 = r16;
              r22 = r22.blurRadius;
              block = 315; continue;
            case 297:
              handler = 622;
              r24 = r10[6];
              r23 = r16;
              r23 = r23.blurRadius;
              r22 = Reflect.apply(r24, r12, [r23]);
            case 315:
              handler = 622;
              r14 = r22;
              if (r22 == r11) { block = 346; continue; }
              r22 = r14;
              if (r22 < r8) { block = 346; continue; }
              r23 = r15;
              r22 = r14;
              r23.blurRadius = r22;
              block = 146; continue;
            case 346:
              handler = -1;
              r22 = [];
              r23 = r2;
              H.close(r23, false);
              return r22;
            case 358:
              handler = 622;
              r22 = r16;
              r22 = r22.spreadDistance;
              if (typeof r22 === "string") { block = 386; continue; }
              r22 = r16;
              r22 = r22.spreadDistance;
              block = 404; continue;
            case 386:
              handler = 622;
              r24 = r10[6];
              r23 = r16;
              r23 = r23.spreadDistance;
              r22 = Reflect.apply(r24, r12, [r23]);
            case 404:
              handler = 622;
              r14 = r22;
              if (r22 == r11) { block = 428; continue; }
              r23 = r15;
              r22 = r14;
              r23.spreadDistance = r22;
              block = 146; continue;
            case 428:
              handler = -1;
              r22 = [];
              r23 = r2;
              H.close(r23, false);
              return r22;
            case 440:
              handler = 622;
              r22 = r16;
              r22 = r22.offsetY;
              if (typeof r22 === "string") { block = 468; continue; }
              r22 = r16;
              r22 = r22.offsetY;
              block = 486; continue;
            case 468:
              handler = 622;
              r24 = r10[6];
              r23 = r16;
              r23 = r23.offsetY;
              r22 = Reflect.apply(r24, r12, [r23]);
            case 486:
              handler = 622;
              r14 = r22;
              if (r22 == r11) { block = 510; continue; }
              r23 = r15;
              r22 = r14;
              r23.offsetY = r22;
              block = 146; continue;
            case 510:
              handler = -1;
              r22 = [];
              r23 = r2;
              H.close(r23, false);
              return r22;
            case 522:
              handler = 622;
              r22 = r16;
              r22 = r22.offsetX;
              if (typeof r22 === "string") { block = 550; continue; }
              r22 = r16;
              r22 = r22.offsetX;
              block = 568; continue;
            case 550:
              handler = 622;
              r24 = r10[6];
              r23 = r16;
              r23 = r23.offsetX;
              r22 = Reflect.apply(r24, r12, [r23]);
            case 568:
              handler = 622;
              r14 = r22;
              if (r22 == r11) { block = 592; continue; }
              r23 = r15;
              r22 = r14;
              r23.offsetX = r22;
              block = 146; continue;
            case 592:
              handler = -1;
              r17 = [];
              r18 = r2;
              H.close(r18, false);
              return r17;
            case 604:
              handler = 622;
              r18 = r0.push;
              r17 = r15;
              r17 = Reflect.apply(r18, r0, [r17]);
              block = 100; continue;
            case 622:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 629:
              handler = -1;
              return r0;
            case 631:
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

  // F3254 · parseBoxShadowString
  function make3254(env) {
    return H.capture(function parseBoxShadowString(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r18 = env;
              r3 = arg1;
              r11 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r0 = [];
              r2 = r3.split;
              r1 = r18[1];
              r3 = Reflect.apply(r2, r3, [r1]);
              r2 = r3.map;
              r1 = make19271(r11);
              r3 = Reflect.apply(r2, r3, [r1]);
              r2 = r3.filter;
              r1 = make19272(r11);
              r1 = Reflect.apply(r2, r3, [r1]);
              r10 = r1;
              r2 = H.begin(r10);
              r9 = null;
              r7 = 0;
              r6 = true;
              r5 = 3;
              r4 = 2;
              r3 = 1;
              r1 = "inset";
            case 93:
              handler = -1;
              r19 = r10;
              step = H.next(r2); if (step) { r21 = step.value; } else { r2 = r21 = void 0; };
              r19 = r2;
              if (r19 === r11) { block = 562; continue; }
              handler = 555;
              r17 = {offsetX: 0, offsetY: 0};
              r16 = void 0;
              r15 = void 0;
              r14 = false;
              r13 = 0;
              r20 = r21.split;
              r19 = r18[2];
              r21 = Reflect.apply(r20, r21, [r19]);
              r19 = r21;
              r20 = H.begin(r19);
            case 148:
              handler = 555;
              r21 = r19;
              step = H.next(r20); if (step) { r22 = step.value; } else { r20 = r22 = void 0; };
              r21 = r20;
              if (r21 === r11) { block = 493; continue; }
              handler = 486;
              r12 = r22;
              r21 = r18[0];
              r21 = r21.default;
              r21 = Reflect.apply(r21, r11, [r22]);
              if (!(r21 == r9)) { block = 430; continue; }
              r21 = r12;
              if (r21 === r1) { block = 376; continue; }
              r21 = r13;
              if (r7 === r21) { block = 362; continue; }
              if (r3 === r21) { block = 327; continue; }
              if (r4 === r21) { block = 283; continue; }
              if (r5 === r21) { block = 239; continue; }
              handler = 555;
              r21 = r20;
              H.close(r21, false);
              handler = -1;
              r21 = [];
              r22 = r2;
              H.close(r22, false);
              return r21;
            case 239:
              handler = 486;
              r21 = r14;
              if (r21) { block = 265; continue; }
              r22 = r17;
              r21 = r12;
              r22.spreadDistance = r21;
              r21 = r13;
              r13 = H.inc(r21);
              block = 371; continue;
            case 265:
              handler = 555;
              r21 = r20;
              H.close(r21, false);
              handler = -1;
              r21 = [];
              r22 = r2;
              H.close(r22, false);
              return r21;
            case 283:
              handler = 486;
              r21 = r14;
              if (r21) { block = 309; continue; }
              r22 = r17;
              r21 = r12;
              r22.blurRadius = r21;
              r21 = r13;
              r13 = H.inc(r21);
              block = 371; continue;
            case 309:
              handler = 555;
              r21 = r20;
              H.close(r21, false);
              handler = -1;
              r21 = [];
              r22 = r2;
              H.close(r22, false);
              return r21;
            case 327:
              handler = 486;
              r21 = r14;
              if (r21) { block = 344; continue; }
              r15 = r12;
              r21 = r13;
              r13 = H.inc(r21);
              block = 371; continue;
            case 344:
              handler = 555;
              r21 = r20;
              H.close(r21, false);
              handler = -1;
              r21 = [];
              r22 = r2;
              H.close(r22, false);
              return r21;
            case 362:
              handler = 486;
              r16 = r12;
              r21 = r13;
              r13 = H.inc(r21);
            case 371:
              handler = 486;
              block = 148; continue;
            case 376:
              handler = 486;
              r21 = r17;
              r21 = r21.inset;
              if (!(r21 == r9)) { block = 412; continue; }
              r21 = r16;
              if (r21 == r9) { block = 398; continue; }
              r14 = true;
            case 398:
              handler = 486;
              r21 = r17;
              r21.inset = r6;
              block = 148; continue;
            case 412:
              handler = 555;
              r21 = r20;
              H.close(r21, false);
              handler = -1;
              r21 = [];
              r22 = r2;
              H.close(r22, false);
              return r21;
            case 430:
              handler = 486;
              r21 = r17;
              r21 = r21.color;
              if (!(r21 == r9)) { block = 468; continue; }
              r21 = r16;
              if (r21 == r9) { block = 451; continue; }
              r14 = true;
            case 451:
              handler = 486;
              r22 = r17;
              r21 = r12;
              r22.color = r21;
              block = 148; continue;
            case 468:
              handler = 555;
              r19 = r20;
              H.close(r19, false);
              handler = -1;
              r19 = [];
              r21 = r2;
              H.close(r21, false);
              return r19;
            case 486:
              handler = 555;
              r19 = caught;
              H.close(r20, true);
              throw r19;
            case 493:
              handler = 555;
              r19 = r16;
              if (r19 == r9) { block = 543; continue; }
              r19 = r15;
              if (r19 == r9) { block = 543; continue; }
              r20 = r17;
              r19 = r16;
              r20.offsetX = r19;
              r19 = r15;
              r20.offsetY = r19;
              r19 = r0.push;
              r19 = Reflect.apply(r19, r0, [r20]);
              block = 93; continue;
            case 543:
              handler = -1;
              r1 = [];
              r3 = r2;
              H.close(r3, false);
              return r1;
            case 555:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 562:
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

  // F3255 · parseLength
  function make3255(env) {
    return H.capture(function parseLength(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = r2[3];
            r3 = r4.exec;
            r2 = arg1;
            r3 = Reflect.apply(r3, r4, [r2]);
            if (r3) { block = 27; continue; }
            r1 = null;
            return r1;
          case 27:
            r2 = globalThis;
            r4 = H.globalValue("parseFloat");
            r2 = r3[1];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r3 = r3[2];
            r1 = null;
            if (!(r3 == r1)) { block = 62; continue; }
            r0 = 0;
            if (!(r2 === r0)) { block = 64; continue; }
          case 62:
            return r2;
          case 64:
            return r1;
        }
      }
    }, env);
  }

  // F19271
  function make19271(env) {
    return H.capture(function fn19271(arg1) {
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F19272
  function make19272(env) {
    return H.capture(function fn19272(arg1) {
      return arg1 !== "";
    }, env);
  }

  return make37(void 0);
};
