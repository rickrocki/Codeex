// Metro 2015 · labelWidth
module.exports = function(H) {
  // F2016
  function make2016(env) {
    return H.capture(function module2015(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_labelWidth = make14254(void 0);
      scope[5] = fn_labelWidth;
      scope[6] = make14255(scope);
      scope[7] = make14256(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.RULE_DIAGRAM_KINDS = void 0;
      exports.labelWidth = fn_labelWidth;
      exports.layoutRuleDiagram = make14257(scope);
      exports.supportsRuleLayout = make14253(scope);
      const global_Set = H.globalValue("Set");
      const value2 = ["tree", "org-chart", "layers", "pyramid", "quadrant", "venn", "timeline"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      exports.RULE_DIAGRAM_KINDS = value4;
      scope[0] = value4;
      scope[1] = 12;
      scope[2] = 44;
      scope[3] = 96;
      scope[4] = 180;
      return void 0;
    }, env);
  }

  // F14253 · supportsRuleLayout
  function make14253(env) {
    return H.capture(function supportsRuleLayout(arg1) {
      const value = env[0];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  // F14254 · labelWidth
  function make14254(env) {
    return H.capture(function labelWidth(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arguments[1];
              r4 = void 0;
              if (!(r5 === r4)) { block = 12; continue; }
              r5 = 12;
            case 12:
              handler = -1;
              r1 = arg1;
              r0 = 0;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 0.58;
            case 33:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r6 = r2;
              if (r6 === r4) { block = 97; continue; }
              handler = 90;
              r7 = r0;
              r8 = new RegExp("[\\u3000-\\u9fff\\uff00-\\uffef]", "");
              r6 = r8.test;
              r8 = Reflect.apply(r6, r8, [r9]);
              r6 = r5;
              if (r8) { block = 84; continue; }
              r6 = r5 * r1;
            case 84:
              handler = 90;
              r0 = r7 + r6;
              block = 33; continue;
            case 90:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 97:
              handler = -1;
              r1 = globalThis;
              r2 = H.globalValue("Math");
              r1 = r2.ceil;
              r1 = Reflect.apply(r1, r2, [r0]);
              r0 = 28;
              r0 = r1 + r0;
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

  // F14255 · boxWidthFor
  function make14255(env) {
    return H.capture(function boxWidthFor(arg1) {
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const value = env[4];
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const value2 = env[3];
      const value3 = env[5];
      const value4 = value3(arg1);
      const value5 = Reflect.apply(get_max, global_Math2, [value2, value4]);
      return Reflect.apply(get_min, global_Math, [value, value5]);
    }, env);
  }

  // F14256 · layoutTree
  function make14256(env) {
    return H.capture(function layoutTree(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = H.scope(env);
              r12 = arg1;
              r0 = void 0;
              r16 = void 0;
              r14 = void 0;
              r4 = void 0;
              r11 = void 0;
              r10 = void 0;
              r5 = globalThis;
              r6 = H.globalValue("Set");
              r2 = r12.map;
              r1 = make25019(r0);
              r23 = Reflect.apply(r2, r12, [r1]);
              r2 = void 0;
              r24 = r2;
              r1 = Reflect.construct(r6, [r23]);
              r6 = H.isObject(r1) ? r1 : r2;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r24 = r2;
              r1 = Reflect.construct(r1, []);
              r13 = H.isObject(r1) ? r1 : r2;
              r3[0] = r13;
              r1 = r12;
              r2 = H.begin(r1);
              r7 = 0;
            case 89:
              handler = -1;
              r8 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r0) { block = 128; continue; }
              handler = 121;
              r9 = r13.set;
              r8 = r8.id;
              r8 = Reflect.apply(r9, r13, [r8, r7]);
              block = 89; continue;
            case 121:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 128:
              handler = -1;
              r15 = arg2;
              r1 = r15;
              r2 = H.begin(r1);
              r8 = 1;
              r9 = null;
            case 142:
              handler = -1;
              r17 = r1;
              step = H.next(r2); if (step) { r17 = step.value; } else { r2 = r17 = void 0; };
              r18 = r2;
              if (r18 === r0) { block = 256; continue; }
              handler = 249;
              r16 = r17;
              r18 = r6.has;
              r17 = r17.from;
              r17 = Reflect.apply(r18, r6, [r17]);
              if (!r17) { block = 199; continue; }
              r18 = r6.has;
              r17 = r16;
              r17 = r17.to;
              r17 = Reflect.apply(r18, r6, [r17]);
              if (r17) { block = 201; continue; }
            case 199:
              handler = 249;
              block = 142; continue;
            case 201:
              handler = 249;
              r19 = r13.set;
              r17 = r16;
              r18 = r17.to;
              r20 = r13.get;
              r17 = r17.to;
              r17 = Reflect.apply(r20, r13, [r17]);
              if (!(r17 == r9)) { block = 237; continue; }
              r17 = 0;
            case 237:
              handler = 249;
              r17 = r17 + r8;
              r17 = Reflect.apply(r19, r13, [r18, r17]);
              block = 142; continue;
            case 249:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 256:
              handler = -1;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r24 = r2;
              r1 = Reflect.construct(r1, []);
              r13 = H.isObject(r1) ? r1 : r2;
              r1 = r15;
              r2 = H.begin(r1);
            case 283:
              handler = -1;
              r15 = r1;
              step = H.next(r2); if (step) { r15 = step.value; } else { r2 = r15 = void 0; };
              r16 = r2;
              if (r16 === r0) { block = 412; continue; }
              handler = 405;
              r14 = r15;
              r16 = r6.has;
              r15 = r15.from;
              r15 = Reflect.apply(r16, r6, [r15]);
              if (!r15) { block = 340; continue; }
              r16 = r6.has;
              r15 = r14;
              r15 = r15.to;
              r15 = Reflect.apply(r16, r6, [r15]);
              if (r15) { block = 342; continue; }
            case 340:
              handler = 405;
              block = 283; continue;
            case 342:
              handler = 405;
              r16 = r13.get;
              r15 = r14;
              r15 = r15.from;
              r17 = Reflect.apply(r16, r13, [r15]);
              if (!(r17 == r9)) { block = 368; continue; }
              r17 = [];
            case 368:
              handler = 405;
              r18 = r17.push;
              r15 = r14;
              r16 = r15.to;
              r16 = Reflect.apply(r18, r17, [r16]);
              r16 = r13.set;
              r15 = r15.from;
              r15 = Reflect.apply(r16, r13, [r15, r17]);
              block = 283; continue;
            case 405:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 412:
              handler = -1;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r24 = r2;
              r1 = Reflect.construct(r1, []);
              r14 = r12.filter;
              r6 = make25020(r3);
              r15 = Reflect.apply(r14, r12, [r6]);
              r14 = r15.map;
              r6 = make25021(r0);
              r14 = Reflect.apply(r14, r15, [r6]);
              r6 = r14.length;
              if (r6 > r7) { block = 494; continue; }
              r6 = r12.slice;
              r16 = Reflect.apply(r6, r12, [r7, r8]);
              r15 = r16.map;
              r6 = make25022(r0);
              r14 = Reflect.apply(r15, r16, [r6]);
            case 494:
              handler = -1;
              r6 = H.isObject(r1) ? r1 : r2;
              r2 = r14.map;
              r1 = make25023(r0);
              r2 = Reflect.apply(r2, r14, [r1]);
              r1 = r2.length;
              if (!(r1 > r7)) { block = 684; continue; }
            case 525:
              handler = -1;
              r1 = r2.shift;
              r15 = Reflect.apply(r1, r2, []);
              r14 = r6.get;
              r1 = r15.id;
              r14 = Reflect.apply(r14, r6, [r1]);
              if (r14 === r0) { block = 564; continue; }
              r1 = r15.depth;
              if (r14 <= r1) { block = 672; continue; }
            case 564:
              handler = -1;
              r16 = r6.set;
              r14 = r15.id;
              r1 = r15.depth;
              r1 = Reflect.apply(r16, r6, [r14, r1]);
              r14 = r13.get;
              r1 = r15.id;
              r16 = Reflect.apply(r14, r13, [r1]);
              if (!(r16 == r9)) { block = 609; continue; }
              r16 = [];
            case 609:
              handler = -1;
              r1 = r16;
              r14 = H.begin(r1);
            case 615:
              handler = -1;
              r16 = r1;
              step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
              r16 = r14;
              if (r16 === r0) { block = 672; continue; }
              handler = 665;
              r17 = r2.push;
              r16 = {id: null, depth: null};
              r16.id = r18;
              r18 = r15.depth;
              r18 = r18 + r8;
              r16.depth = r18;
              r16 = Reflect.apply(r17, r2, [r16]);
              block = 615; continue;
            case 665:
              handler = -1;
              r1 = caught;
              H.close(r14, true);
              throw r1;
            case 672:
              handler = -1;
              r1 = r2.length;
              if (r1 > r7) { block = 525; continue; }
            case 684:
              handler = -1;
              r1 = r12;
              r2 = H.begin(r1);
            case 690:
              handler = -1;
              r13 = r1;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r0) { block = 753; continue; }
              handler = 746;
              r4 = r13;
              r14 = r6.has;
              r13 = r13.id;
              r13 = Reflect.apply(r14, r6, [r13]);
              if (r13) { block = 744; continue; }
              r14 = r6.set;
              r13 = r4;
              r13 = r13.id;
              r13 = Reflect.apply(r14, r6, [r13, r8]);
            case 744:
              handler = 746;
              block = 690; continue;
            case 746:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 753:
              handler = -1;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r24 = r2;
              r1 = Reflect.construct(r1, []);
              r4 = H.isObject(r1) ? r1 : r2;
              r3[1] = r4;
              r1 = r12;
              r2 = H.begin(r1);
            case 784:
              handler = -1;
              r12 = r1;
              step = H.next(r2); if (step) { r12 = step.value; } else { r2 = r12 = void 0; };
              r13 = r2;
              if (r13 === r0) { block = 879; continue; }
              handler = 872;
              r11 = r12;
              r13 = r6.get;
              r12 = r12.id;
              r13 = Reflect.apply(r13, r6, [r12]);
              if (!(r13 == r9)) { block = 822; continue; }
              r13 = 0;
            case 822:
              handler = 872;
              r10 = r13;
              r12 = r4.get;
              r14 = Reflect.apply(r12, r4, [r13]);
              if (!(r14 == r9)) { block = 843; continue; }
              r14 = [];
            case 843:
              handler = 872;
              r13 = r14.push;
              r12 = r11;
              r12 = Reflect.apply(r13, r14, [r12]);
              r13 = r4.set;
              r12 = r10;
              r12 = Reflect.apply(r13, r4, [r12, r14]);
              block = 784; continue;
            case 872:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 879:
              handler = -1;
              r2 = env;
              r10 = arg3;
              r1 = r4.keys;
              r22 = Reflect.apply(r1, r4, []);
              r4 = [];
              r23 = r4;
              r21 = 0;
              r1 = H.append(r23, r22, r21);
              r1 = r4.sort;
              r0 = make25024(r0);
              r0 = Reflect.apply(r1, r4, [r0]);
              r6 = H.globalValue("Math");
              r4 = r6.max;
              r9 = r0.map;
              r1 = make25025(r3);
              r22 = Reflect.apply(r9, r0, [r1]);
              r1 = [];
              r23 = r1;
              r9 = H.append(r23, r22, r21);
              r23 = r4;
              r22 = r1;
              r21 = r6;
              r1 = Reflect.apply(r23, r21, r22);
              r9 = H.globalValue("Math");
              r6 = r9.max;
              r4 = 24;
              r1 = r1 + r4;
              r6 = Reflect.apply(r6, r9, [r10, r1]);
              r3[2] = r6;
              r1 = [];
              r3[3] = r1;
              r9 = r0.forEach;
              r3 = make25026(r3);
              r3 = Reflect.apply(r9, r0, [r3]);
              r3 = r0.length;
              r0 = {width: null, height: null, boxes: null, circles: null};
              r0.width = r6;
              r2 = r2[2];
              r2 = r3 * r2;
              r6 = H.globalValue("Math");
              r5 = r6.max;
              r3 = r3 - r8;
              r5 = Reflect.apply(r5, r6, [r7, r3]);
              r3 = 34;
              r3 = r5 * r3;
              r2 = r4 + r2;
              r2 = r2 + r3;
              r0.height = r2;
              r0.boxes = r1;
              r1 = [];
              r0.circles = r1;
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

  // F14257 · layoutRuleDiagram
  function make14257(env) {
    return H.capture(function layoutRuleDiagram(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r9 = arg2;
      r6 = r9.length;
      r3 = 0;
      if (!(r6 === r3)) {
        r6 = env;
        r10 = arg1;
        r8 = r6[0];
        r7 = r8.has;
        r7 = Reflect.apply(r7, r8, [r10]);
        if (r7) {
          r7 = arg4;
          r5 = r7 > r3;
          r8 = 320;
          if (r5) {
            r8 = r7;
          }
          r7 = "tree";
          if (!(r7 === r10)) {
            r7 = "org-chart";
            if (!(r7 === r10)) {
              r7 = "layers";
              if (!(r7 === r10)) {
                r7 = "pyramid";
                if (!(r7 === r10)) {
                  r7 = "quadrant";
                  if (!(r7 === r10)) {
                    r7 = "venn";
                    if (!(r7 === r10)) {
                      r7 = "timeline";
                      if (!(r7 === r10)) {
                        r5 = null;
                        return r5;
                      }
                      r7 = H.scope(env);
                      r10 = globalThis;
                      r13 = H.globalValue("Math");
                      r12 = r13.max;
                      r11 = r9.length;
                      r0 = 1;
                      r13 = Reflect.apply(r12, r13, [r0, r11]);
                      r14 = H.globalValue("Math");
                      r12 = r14.max;
                      r15 = H.globalValue("Math");
                      r11 = r15.min;
                      r0 = 24;
                      r1 = r8 - r0;
                      r2 = r1 / r13;
                      r1 = 160;
                      r11 = Reflect.apply(r11, r15, [r1, r2]);
                      r1 = 96;
                      r12 = Reflect.apply(r12, r14, [r1, r11]);
                      r7[0] = r12;
                      r11 = H.globalValue("Math");
                      r10 = r11.max;
                      r12 = r12 * r13;
                      r0 = r0 + r12;
                      r11 = Reflect.apply(r10, r11, [r8, r0]);
                      r10 = r9.map;
                      r7 = make25032(r7);
                      r10 = Reflect.apply(r10, r9, [r7]);
                      r7 = {width: null, height: 154, boxes: null, circles: null, axisY: 80};
                      r7.width = r11;
                      r7.boxes = r10;
                      r10 = [];
                      r7.circles = r10;
                      return r7;
                    }
                    r7 = H.scope(null);
                    r10 = globalThis;
                    r12 = H.globalValue("Math");
                    r11 = r12.max;
                    r0 = 240;
                    r13 = Reflect.apply(r11, r12, [r8, r0]);
                    r11 = H.globalValue("Math");
                    r10 = r11.min;
                    r0 = 24;
                    r2 = r13 - r0;
                    r1 = 96;
                    r0 = 3.1;
                    r0 = r2 / r0;
                    r12 = Reflect.apply(r10, r11, [r1, r0]);
                    r7[0] = r12;
                    r0 = 2;
                    r1 = r13 / r0;
                    r5 = r6[1];
                    r10 = r12 + r5;
                    r0 = 8;
                    r11 = r10 + r0;
                    r0 = 0.62;
                    r2 = r12 * r0;
                    r14 = {cx: null, cy: null};
                    r0 = r1 - r2;
                    r14.cx = r0;
                    r0 = 0.35;
                    r0 = r2 * r0;
                    r15 = r11 + r0;
                    r14.cy = r15;
                    r10 = [];
                    r10[0] = r14;
                    r14 = {cx: null, cy: null};
                    r4 = r1 + r2;
                    r14.cx = r4;
                    r14.cy = r15;
                    r10[1] = r14;
                    r14 = {cx: null, cy: null};
                    r14.cx = r1;
                    r1 = 0.6;
                    r1 = r2 * r1;
                    r1 = r11 - r1;
                    r14.cy = r1;
                    r10[2] = r14;
                    r7[1] = r10;
                    r10 = r9.slice;
                    r1 = 3;
                    r14 = Reflect.apply(r10, r9, [r3, r1]);
                    r10 = r14.map;
                    r7 = make25031(r7);
                    r10 = Reflect.apply(r10, r14, [r7]);
                    r7 = {width: null, height: null, boxes: null, circles: null};
                    r7.width = r13;
                    r11 = r11 + r12;
                    r11 = r11 + r0;
                    r11 = r11 + r5;
                    r7.height = r11;
                    r11 = [];
                    r7.boxes = r11;
                    r7.circles = r10;
                    return r7;
                  }
                  r7 = H.scope(env);
                  r10 = globalThis;
                  r11 = H.globalValue("Math");
                  r10 = r11.max;
                  r0 = 240;
                  r11 = Reflect.apply(r10, r11, [r8, r0]);
                  r0 = 24;
                  r2 = r11 - r0;
                  r1 = 2;
                  r0 = 8;
                  r0 = r2 - r0;
                  r0 = r0 / r1;
                  r7[0] = r0;
                  r0 = 60;
                  r7[1] = r0;
                  r10 = r9.slice;
                  r0 = 4;
                  r12 = Reflect.apply(r10, r9, [r3, r0]);
                  r10 = r12.map;
                  r7 = make25030(r7);
                  r10 = Reflect.apply(r10, r12, [r7]);
                  r7 = {width: null, height: 152, boxes: null, circles: null};
                  r7.width = r11;
                  r7.boxes = r10;
                  r10 = [];
                  r7.circles = r10;
                  return r7;
                }
                r7 = H.scope(env);
                r11 = globalThis;
                r12 = H.globalValue("Math");
                r10 = r12.max;
                r0 = 220;
                r12 = Reflect.apply(r10, r12, [r8, r0]);
                r7[0] = r12;
                r2 = 24;
                r0 = r12 - r2;
                r7[1] = r0;
                r13 = r9.length;
                r7[2] = r13;
                r10 = r9.map;
                r7 = make25029(r7);
                r10 = Reflect.apply(r10, r9, [r7]);
                r7 = {width: null, height: null, boxes: null, circles: null};
                r7.width = r12;
                r5 = r6[2];
                r0 = r13 * r5;
                r12 = H.globalValue("Math");
                r11 = r12.max;
                r1 = 1;
                r1 = r13 - r1;
                r11 = Reflect.apply(r11, r12, [r3, r1]);
                r1 = 6;
                r1 = r11 * r1;
                r0 = r2 + r0;
                r0 = r0 + r1;
                r7.height = r0;
                r7.boxes = r10;
                r10 = [];
                r7.circles = r10;
                return r7;
              }
              r7 = H.scope(env);
              r11 = globalThis;
              r13 = H.globalValue("Math");
              r12 = r13.max;
              r15 = H.globalValue("Math");
              r14 = r15.max;
              r16 = r9.map;
              r10 = make25027(r6);
              r18 = Reflect.apply(r16, r9, [r10]);
              r10 = [];
              r19 = r10;
              r17 = 0;
              r0 = H.append(r19, r18, r17);
              r19 = r14;
              r18 = r10;
              r17 = r15;
              r10 = Reflect.apply(r19, r17, r18);
              r2 = 24;
              r10 = r10 + r2;
              r12 = Reflect.apply(r12, r13, [r8, r10]);
              r7[0] = r12;
              r10 = r9.map;
              r7 = make25028(r7);
              r10 = Reflect.apply(r10, r9, [r7]);
              r7 = {width: null, height: null, boxes: null, circles: null};
              r7.width = r12;
              r12 = r9.length;
              r5 = r6[2];
              r0 = r12 * r5;
              r12 = H.globalValue("Math");
              r11 = r12.max;
              r13 = r9.length;
              r1 = 1;
              r1 = r13 - r1;
              r11 = Reflect.apply(r11, r12, [r3, r1]);
              r1 = 8;
              r1 = r11 * r1;
              r0 = r2 + r0;
              r0 = r0 + r1;
              r7.height = r0;
              r7.boxes = r10;
              r10 = [];
              r7.circles = r10;
              return r7;
            }
          }
          r7 = arg3;
          r6 = r6[7];
          r5 = void 0;
          r6 = Reflect.apply(r6, r5, [r9, r7, r8]);
          return r6;
        }
      }
      r5 = null;
      return r5;
    }, env);
  }

  // F25019
  function make25019(env) {
    return H.capture(function fn25019(arg1) {
      return arg1.id;
    }, env);
  }

  // F25020
  function make25020(env) {
    return H.capture(function fn25020(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r3 = r4.get;
      r2 = arg1;
      r2 = r2.id;
      r2 = Reflect.apply(r3, r4, [r2]);
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = 0;
      }
      r0 = 0;
      r1 = r2 === r0;
      return r1;
    }, env);
  }

  // F25021
  function make25021(env) {
    return H.capture(function fn25021(arg1) {
      return arg1.id;
    }, env);
  }

  // F25022
  function make25022(env) {
    return H.capture(function fn25022(arg1) {
      return arg1.id;
    }, env);
  }

  // F25023
  function make25023(env) {
    return H.capture(function fn25023(arg1) {
      const value = {id: null, depth: 0};
      value.id = arg1;
      return value;
    }, env);
  }

  // F25024
  function make25024(env) {
    return H.capture(function fn25024(arg1, arg2) {
      return arg1 - arg2;
    }, env);
  }

  // F25025
  function make25025(env) {
    return H.capture(function fn25025(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[1];
      r3 = r4.get;
      r2 = arg1;
      r4 = Reflect.apply(r3, r4, [r2]);
      r1 = null;
      if (!(!(r4 == r1))) {
        r4 = [];
      }
      r3 = r4.reduce;
      r0 = -12;
      r2 = env.p;
      r2 = make32976(r2);
      r2 = Reflect.apply(r3, r4, [r2, r0]);
      return r2;
    }, env);
  }

  // F25026
  function make25026(env) {
    return H.capture(function fn25026(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r0 = void 0;
              r6 = void 0;
              r3 = r7[1];
              r2 = r3.get;
              r1 = arg1;
              r1 = Reflect.apply(r2, r3, [r1]);
              r2 = null;
              if (!(r1 == r2)) { block = 34; continue; }
              r1 = [];
            case 34:
              handler = -1;
              r4 = arg2;
              r8 = r1.reduce;
              r5 = env.p;
              r3 = -12;
              r2 = make32977(r5);
              r3 = Reflect.apply(r8, r1, [r2, r3]);
              r2 = r7[2];
              r3 = r2 - r3;
              r2 = 2;
              r6 = r3 / r2;
              r3 = r5[1];
              r2 = 78;
              r2 = r4 * r2;
              r4 = r3 + r2;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 12;
            case 102:
              handler = -1;
              r8 = r3;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r0) { block = 203; continue; }
              handler = 196;
              r10 = r5[6];
              r8 = r9.label;
              r8 = Reflect.apply(r10, r0, [r8]);
              r12 = r7[3];
              r11 = r12.push;
              r10 = {id: null, x: null, y: null, w: null, h: null};
              r9 = r9.id;
              r10.id = r9;
              r9 = r6;
              r10.x = r9;
              r10.y = r4;
              r10.w = r8;
              r13 = r5[2];
              r10.h = r13;
              r10 = Reflect.apply(r11, r12, [r10]);
              r8 = r8 + r1;
              r6 = r9 + r8;
              block = 102; continue;
            case 196:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 203:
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

  // F25027
  function make25027(env) {
    return H.capture(function fn25027(arg1) {
      const get_label = arg1.label;
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const value = env[4];
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const value2 = env[3];
      const value3 = env[5];
      const value4 = value3(get_label);
      const value5 = Reflect.apply(get_max, global_Math2, [value2, value4]);
      return Reflect.apply(get_min, global_Math, [value, value5]);
    }, env);
  }

  // F25028
  function make25028(env) {
    return H.capture(function fn25028(arg1, arg2) {
      const value = {id: null, x: null, y: null, w: null, h: null};
      const get_id = arg1.id;
      value.id = get_id;
      const get_p = env.p;
      const value2 = get_p[1];
      value.x = value2;
      const value3 = arg2 * 52;
      const value4 = value2 + value3;
      value.y = value4;
      const value5 = env[0];
      const value6 = value5 - 24;
      value.w = value6;
      const value7 = get_p[2];
      value.h = value7;
      return value;
    }, env);
  }

  // F25029
  function make25029(env) {
    return H.capture(function fn25029(arg1, arg2) {
      const value = arg2 + 1;
      const value2 = env[2];
      const value3 = value / value2;
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_p = env.p;
      const value4 = get_p[3];
      const global_Math2 = H.globalValue("Math");
      const get_round = global_Math2.round;
      const value5 = env[1];
      const value6 = value5 * value3;
      const value7 = Reflect.apply(get_round, global_Math2, [value6]);
      const value8 = Reflect.apply(get_max, global_Math, [value4, value7]);
      const value9 = {id: null, x: null, y: null, w: null, h: null};
      const get_id = arg1.id;
      value9.id = get_id;
      const value10 = env[0];
      const value11 = value10 - value8;
      const value12 = value11 / 2;
      value9.x = value12;
      const value13 = get_p[1];
      const value14 = arg2 * 50;
      const value15 = value13 + value14;
      value9.y = value15;
      value9.w = value8;
      const value16 = get_p[2];
      value9.h = value16;
      return value9;
    }, env);
  }

  // F25030
  function make25030(env) {
    return H.capture(function fn25030(arg1, arg2) {
      const value = {id: null, x: null, y: null, w: null, h: null};
      const get_id = arg1.id;
      value.id = get_id;
      const get_p = env.p;
      const value2 = get_p[1];
      const value3 = arg2 % 2;
      const value4 = env[0];
      const value5 = value4 + 8;
      const value6 = value3 * value5;
      const value7 = value2 + value6;
      value.x = value7;
      const global_Math = H.globalValue("Math");
      const get_floor = global_Math.floor;
      const value8 = arg2 / 2;
      const value9 = Reflect.apply(get_floor, global_Math, [value8]);
      const value10 = value9 * 68;
      const value11 = value2 + value10;
      value.y = value11;
      value.w = value4;
      const value12 = env[1];
      value.h = value12;
      return value;
    }, env);
  }

  // F25031
  function make25031(env) {
    return H.capture(function fn25031(arg1, arg2) {
      const value = {id: null, cx: null, cy: null, r: null};
      const get_id = arg1.id;
      value.id = get_id;
      const value2 = env[1];
      const value3 = value2[arg2];
      const get_cx = value3.cx;
      value.cx = get_cx;
      const value4 = value2[arg2];
      const get_cy = value4.cy;
      value.cy = get_cy;
      const value5 = env[0];
      value.r = value5;
      return value;
    }, env);
  }

  // F25032
  function make25032(env) {
    return H.capture(function fn25032(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r10 = arg1;
      r11 = arg2;
      r8 = {id: null, x: null, y: null, w: null, h: null};
      r9 = r10.id;
      r8.id = r9;
      r9 = env.p;
      r5 = r9[1];
      r12 = env;
      r13 = r12[0];
      r12 = r11 * r13;
      r2 = r5 + r12;
      r12 = r10.label;
      r15 = globalThis;
      r16 = H.globalValue("Math");
      r14 = r16.min;
      r4 = r9[4];
      r19 = H.globalValue("Math");
      r18 = r19.max;
      r7 = r9[3];
      r17 = r9[5];
      r6 = void 0;
      r12 = Reflect.apply(r17, r6, [r12]);
      r12 = Reflect.apply(r18, r19, [r7, r12]);
      r12 = Reflect.apply(r14, r16, [r4, r12]);
      r12 = r13 - r12;
      r0 = 2;
      r1 = r12 / r0;
      r1 = r2 + r1;
      r8.x = r1;
      r1 = r11 % r0;
      r0 = 0;
      r3 = 98;
      if (!(!(r1 === r0))) {
        r3 = r5;
      }
      r8.y = r3;
      r12 = H.globalValue("Math");
      r11 = r12.min;
      r0 = 6;
      r0 = r13 - r0;
      r10 = r10.label;
      r14 = H.globalValue("Math");
      r13 = r14.min;
      r16 = H.globalValue("Math");
      r15 = r16.max;
      r10 = Reflect.apply(r17, r6, [r10]);
      r10 = Reflect.apply(r15, r16, [r7, r10]);
      r10 = Reflect.apply(r13, r14, [r4, r10]);
      r10 = Reflect.apply(r11, r12, [r0, r10]);
      r8.w = r10;
      r4 = r9[2];
      r8.h = r4;
      return r8;
    }, env);
  }

  // F32976
  function make32976(env) {
    return H.capture(function fn32976(arg1, arg2) {
      const get_label = arg2.label;
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const value = env[4];
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const value2 = env[3];
      const value3 = env[5];
      const value4 = value3(get_label);
      const value5 = Reflect.apply(get_max, global_Math2, [value2, value4]);
      const value6 = Reflect.apply(get_min, global_Math, [value, value5]);
      const value7 = arg1 + value6;
      return value7 + 12;
    }, env);
  }

  // F32977
  function make32977(env) {
    return H.capture(function fn32977(arg1, arg2) {
      const get_label = arg2.label;
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const value = env[4];
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const value2 = env[3];
      const value3 = env[5];
      const value4 = value3(get_label);
      const value5 = Reflect.apply(get_max, global_Math2, [value2, value4]);
      const value6 = Reflect.apply(get_min, global_Math, [value, value5]);
      const value7 = arg1 + value6;
      return value7 + 12;
    }, env);
  }

  return make2016(void 0);
};
