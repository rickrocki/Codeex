// Metro 2398 · sideSlotInsets
module.exports = function(H) {
  // F2399
  function make2399(env) {
    return H.capture(function module2398(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SAME_SCREEN_TOLERANCE = void 0;
      exports.sideSlotInsets = make16591(scope);
      exports.stickyInsets = make16592(scope);
      exports.SAME_SCREEN_TOLERANCE = 4;
      scope[2] = 4;
      return void 0;
    }, env);
  }

  // F16591 · sideSlotInsets
  function make16591(env) {
    return H.capture(function sideSlotInsets(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r3 = arg3;
              r10 = arguments[3];
              r7 = void 0;
              if (!(r10 === r7)) { block = 17; continue; }
              r10 = false;
            case 17:
              handler = -1;
              r25 = arg1;
              r1 = arg2;
              r6 = void 0;
              r5 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r0 = {};
              r26 = r0;
              r2 = H.spread(r26, r25);
              r6 = false;
              r5 = false;
              r14 = r1;
              r12 = H.begin(r14);
              r2 = globalThis;
              r11 = 2;
              r1 = 0;
            case 63:
              handler = -1;
              r20 = r14;
              step = H.next(r12); if (step) { r20 = step.value; } else { r12 = r20 = void 0; };
              r21 = r12;
              if (r21 === r7) { block = 623; continue; }
              handler = 616;
              r19 = r20;
              r20 = r20.width;
              if (!(r20 > r1)) { block = 104; continue; }
              r20 = r19;
              r20 = r20.height;
              if (r20 > r1) { block = 106; continue; }
            case 104:
              handler = 616;
              block = 63; continue;
            case 106:
              handler = 616;
              r20 = r19;
              r21 = r20.x;
              r22 = r3.width;
              r23 = r4[0];
              r9 = r23;
              r20 = r4[1];
              r8 = r20;
              r20 = r20[0];
              r20 = Reflect.apply(r23, r7, [r20]);
              r20 = r20.EDGE_TOLERANCE;
              r20 = r22 - r20;
              if (r21 >= r20) { block = 611; continue; }
              r20 = r19;
              r21 = r20.y;
              r22 = r3.height;
              r23 = r9;
              r20 = r8;
              r20 = r20[0];
              r20 = Reflect.apply(r23, r7, [r20]);
              r20 = r20.EDGE_TOLERANCE;
              r20 = r22 - r20;
              if (r21 >= r20) { block = 611; continue; }
              r20 = r19;
              r22 = r20.x;
              r21 = r20.width;
              r21 = r22 + r21;
              r18 = r21;
              r23 = r20.y;
              r22 = r20.height;
              r17 = r23 + r22;
              r24 = r20.x;
              r23 = r9;
              r20 = r8;
              r22 = r20[0];
              r22 = Reflect.apply(r23, r7, [r22]);
              r22 = r22.EDGE_TOLERANCE;
              r16 = r24 <= r22;
              r22 = r3.width;
              r20 = r20[0];
              r20 = Reflect.apply(r23, r7, [r20]);
              r20 = r20.EDGE_TOLERANCE;
              r20 = r22 - r20;
              r20 = r21 >= r20;
              r15 = r20;
              if (!r20) { block = 381; continue; }
              r20 = r16;
              if (r20) { block = 381; continue; }
              r20 = r19;
              r21 = r20.y;
              r22 = r9;
              r20 = r8;
              r20 = r20[0];
              r20 = Reflect.apply(r22, r7, [r20]);
              r20 = r20.EDGE_TOLERANCE;
              if (!(r21 <= r20)) { block = 381; continue; }
              r20 = r19;
              r21 = r20.width;
              r20 = r20.height;
              if (!(r21 > r20)) { block = 381; continue; }
              r20 = r19;
              r21 = r20.height;
              r20 = r3.height;
              r20 = r20 / r11;
              if (!(r21 < r20)) { block = 381; continue; }
              r5 = true;
            case 381:
              handler = 616;
              r20 = r16;
              if (!r20) { block = 426; continue; }
              r20 = r15;
              if (r20) { block = 426; continue; }
              r23 = H.globalValue("Math");
              r22 = r23.max;
              r21 = r0.left;
              r20 = r18;
              r20 = Reflect.apply(r22, r23, [r21, r20]);
              r0.left = r20;
              r6 = true;
            case 426:
              handler = 616;
              r20 = r15;
              if (!r20) { block = 491; continue; }
              r20 = r16;
              if (r20) { block = 491; continue; }
              r20 = r5;
              if (r20) { block = 491; continue; }
              r23 = H.globalValue("Math");
              r22 = r23.max;
              r21 = r0.right;
              r24 = r3.width;
              r20 = r19;
              r20 = r20.x;
              r20 = r24 - r20;
              r20 = Reflect.apply(r22, r23, [r21, r20]);
              r0.right = r20;
              r6 = true;
            case 491:
              handler = 616;
              r21 = r17;
              r22 = r3.height;
              r23 = r9;
              r20 = r8;
              r20 = r20[0];
              r20 = Reflect.apply(r23, r7, [r20]);
              r20 = r20.EDGE_TOLERANCE;
              r20 = r22 - r20;
              if (!(r21 >= r20)) { block = 606; continue; }
              r20 = r19;
              r21 = r20.y;
              r22 = r9;
              r20 = r8;
              r20 = r20[0];
              r20 = Reflect.apply(r22, r7, [r20]);
              r20 = r20.EDGE_TOLERANCE;
              if (!(r21 > r20)) { block = 606; continue; }
              r23 = H.globalValue("Math");
              r22 = r23.max;
              r21 = r0.bottom;
              r24 = r3.height;
              r20 = r19;
              r20 = r20.y;
              r20 = r24 - r20;
              r20 = Reflect.apply(r22, r23, [r21, r20]);
              r0.bottom = r20;
            case 606:
              handler = 616;
              block = 63; continue;
            case 611:
              handler = 616;
              block = 63; continue;
            case 616:
              handler = -1;
              r11 = caught;
              H.close(r12, true);
              throw r11;
            case 623:
              handler = -1;
              if (!r10) { block = 741; continue; }
              if (r6) { block = 741; continue; }
              if (r5) { block = 741; continue; }
              r5 = r0.top;
              r6 = r4[0];
              r9 = r6;
              r4 = r4[1];
              r8 = r4;
              r4 = r4[0];
              r4 = Reflect.apply(r6, r7, [r4]);
              r4 = r4.SIDE_SLOT_TOP_LIMIT;
              if (!(r5 > r4)) { block = 741; continue; }
              r4 = r0.left;
              if (!(r4 === r1)) { block = 741; continue; }
              r4 = r0.right;
              if (!(r4 === r1)) { block = 741; continue; }
              r4 = r3.height;
              r3 = r3.width;
              if (!(r4 >= r3)) { block = 741; continue; }
              r5 = H.globalValue("Math");
              r4 = r5.max;
              r3 = r0.right;
              r2 = r0.top;
              r2 = Reflect.apply(r4, r5, [r3, r2]);
              r0.right = r2;
              r0.top = r1;
            case 741:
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

  // F16592 · stickyInsets
  function make16592(env) {
    return H.capture(function stickyInsets(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = H.scope(env);
      r7 = arg3;
      r4[0] = r7;
      r9 = arguments[4];
      r0 = void 0;
      if (!(!(r9 === r0))) {
        r9 = [];
      }
      r5 = env;
      r2 = arg1;
      r0 = null;
      r0 = r2 !== r0;
      if (r0) {
        r3 = globalThis;
        r8 = H.globalValue("Math");
        r6 = r8.abs;
        r3 = r2.frame;
        r10 = r3.width;
        r3 = r7.width;
        r3 = r10 - r3;
        r3 = Reflect.apply(r6, r8, [r3]);
        r1 = r5[2];
        r0 = r3 < r1;
      }
      if (r0) {
        r3 = globalThis;
        r8 = H.globalValue("Math");
        r6 = r8.abs;
        r3 = r2.frame;
        r10 = r3.height;
        r3 = r7.height;
        r3 = r10 - r3;
        r3 = Reflect.apply(r6, r8, [r3]);
        r1 = r5[2];
        r0 = r3 < r1;
      }
      r6 = arg2;
      r5 = arg4;
      r8 = r6.left;
      r3 = r5.left;
      r1 = r8 > r3;
      r10 = 0;
      if (r1) {
        r10 = r6.left;
      }
      r3 = {left: null, right: null};
      r3.left = r10;
      r11 = r6.right;
      r10 = r5.right;
      r1 = r11 > r10;
      r8 = 0;
      if (r1) {
        r8 = r6.right;
      }
      r3.right = r8;
      r8 = r9.some;
      r4 = make27153(r4);
      r8 = Reflect.apply(r8, r9, [r4]);
      if (r0) {
        r4 = globalThis;
        r12 = H.globalValue("Math");
        r11 = r12.max;
        r10 = r3.left;
        r9 = r2.sideInsets;
        r9 = r9.left;
        r9 = Reflect.apply(r11, r12, [r10, r9]);
        r3.left = r9;
        if (!(r8)) {
          r10 = H.globalValue("Math");
          r9 = r10.max;
          r8 = r3.right;
          r4 = r2.sideInsets;
          r4 = r4.right;
          r4 = Reflect.apply(r9, r10, [r8, r4]);
          r3.right = r4;
        }
      }
      if (!(r0)) {
        r4 = {width: null, height: null};
        r8 = r7.width;
        r4.width = r8;
        r7 = r7.height;
        r4.height = r7;
      } else {
        r4 = r2.frame;
      }
      r2 = {frame: null, insets: null, sideInsets: null};
      r2.frame = r4;
      r4 = {};
      r14 = r4;
      r13 = r6;
      r6 = H.spread(r14, r13);
      r6 = globalThis;
      r10 = H.globalValue("Math");
      r9 = r10.max;
      r8 = r5.left;
      r7 = r3.left;
      r7 = Reflect.apply(r9, r10, [r8, r7]);
      H.own(r4, "left", r7);
      r8 = H.globalValue("Math");
      r7 = r8.max;
      r6 = r5.right;
      r5 = r3.right;
      r5 = Reflect.apply(r7, r8, [r6, r5]);
      H.own(r4, "right", r5);
      r2.insets = r4;
      r2.sideInsets = r3;
      return r2;
    }, env);
  }

  // F27153
  function make27153(env) {
    return H.capture(function fn27153(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r4 = r3.width;
      r0 = 0;
      r1 = r4 > r0;
      if (r1) {
        r4 = r3.height;
        r1 = r4 > r0;
      }
      r4 = env;
      if (r1) {
        r6 = r3.x;
        r5 = r3.width;
        r6 = r6 + r5;
        r5 = r4[0];
        r7 = r5.width;
        r5 = env.p;
        r8 = r5[0];
        r5 = r5[1];
        r5 = r5[0];
        r2 = void 0;
        r5 = Reflect.apply(r8, r2, [r5]);
        r5 = r5.EDGE_TOLERANCE;
        r5 = r7 - r5;
        r1 = r6 >= r5;
      }
      if (r1) {
        r6 = r3.y;
        r5 = env.p;
        r7 = r5[0];
        r5 = r5[1];
        r5 = r5[0];
        r2 = void 0;
        r5 = Reflect.apply(r7, r2, [r5]);
        r5 = r5.EDGE_TOLERANCE;
        r1 = r6 <= r5;
      }
      if (r1) {
        r6 = r3.width;
        r5 = r3.height;
        r1 = r6 > r5;
      }
      if (r1) {
        r3 = r3.height;
        r4 = r4[0];
        r4 = r4.height;
        r0 = 2;
        r0 = r4 / r0;
        r1 = r3 < r0;
      }
      return r1;
    }, env);
  }

  return make2399(void 0);
};
