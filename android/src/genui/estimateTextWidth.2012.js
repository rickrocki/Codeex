// Metro 2012 · estimateTextWidth
module.exports = function(H) {
  // F2013
  function make2013(env) {
    return H.capture(function module2012(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[1] = make14223(void 0);
      const fn_estimateTextWidth = make14224(scope);
      scope[2] = fn_estimateTextWidth;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEFAULT_LABEL_FONT_SIZE = void 0;
      exports.arrowPoints = make14227(void 0);
      exports.estimateTextWidth = fn_estimateTextWidth;
      exports.fitLabel = make14225(scope);
      exports.polylineMidpoint = make14226(void 0);
      exports.DEFAULT_LABEL_FONT_SIZE = 13;
      scope[0] = 13;
      return void 0;
    }, env);
  }

  // F14223 · isCjk
  function make14223(env) {
    return H.capture(function isCjk(arg1) {
      const value = new RegExp("[\\u3000-\\u303f\\u3400-\\u4dbf\\u4e00-\\u9fff\\uf900-\\ufaff\\uff00-\\uffef]", "");
      const get_test = value.test;
      return Reflect.apply(get_test, value, [arg1]);
    }, env);
  }

  // F14224 · estimateTextWidth
  function make14224(env) {
    return H.capture(function estimateTextWidth(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r1 = arguments[1];
              r9 = void 0;
              if (!(r1 === r9)) { block = 16; continue; }
              r1 = r10[0];
            case 16:
              handler = -1;
              r4 = arg1;
              r8 = void 0;
              r0 = 0;
              r2 = globalThis;
              r3 = H.globalValue("Array");
              r2 = r3.from;
              r2 = Reflect.apply(r2, r3, [r4]);
              r7 = r2;
              r3 = H.begin(r7);
              r6 = 1;
              r5 = 0.5;
              r4 = 0.55;
              r2 = " ";
            case 74:
              handler = -1;
              r11 = r7;
              step = H.next(r3); if (step) { r12 = step.value; } else { r3 = r12 = void 0; };
              r11 = r3;
              if (r11 === r9) { block = 144; continue; }
              handler = 137;
              r8 = r12;
              r11 = r10[1];
              r11 = Reflect.apply(r11, r9, [r12]);
              if (r11) { block = 128; continue; }
              r11 = r8;
              if (r11 === r2) { block = 119; continue; }
              r11 = r0;
              r0 = r11 + r4;
              block = 135; continue;
            case 119:
              handler = 137;
              r11 = r0;
              r0 = r11 + r5;
              block = 135; continue;
            case 128:
              handler = 137;
              r11 = r0;
              r0 = r11 + r6;
            case 135:
              handler = 137;
              block = 74; continue;
            case 137:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 144:
              handler = -1;
              r0 = r0 * r1;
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

  // F14225 · fitLabel
  function make14225(env) {
    return H.capture(function fitLabel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = env;
              r2 = arguments[2];
              r10 = void 0;
              if (!(r2 === r10)) { block = 16; continue; }
              r2 = r11[0];
            case 16:
              handler = -1;
              r0 = arg1;
              r8 = arg2;
              r3 = void 0;
              r9 = void 0;
              r1 = r11[2];
              r1 = Reflect.apply(r1, r10, [r0, r2]);
              r7 = r2;
              if (r1 <= r8) { block = 186; continue; }
              r2 = globalThis;
              r4 = H.globalValue("Array");
              r1 = r4.from;
              r4 = Reflect.apply(r1, r4, [r0]);
              r5 = "";
              r3 = r5;
              r1 = r4;
              r6 = H.begin(r1);
              r4 = "…";
            case 83:
              handler = -1;
              r12 = r1;
              step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
              r12 = r6;
              if (r12 === r10) { block = 158; continue; }
              handler = 151;
              r12 = r3;
              r14 = r12 + r13;
              r9 = r14;
              r13 = r11[2];
              r12 = H.globalValue("HermesInternal");
              r12 = r12.concat;
              r12 = Reflect.apply(r12, r5, [r14, r4]);
              r12 = Reflect.apply(r13, r10, [r12, r7]);
              if (r12 > r8) { block = 143; continue; }
              r3 = r9;
              block = 83; continue;
            case 143:
              handler = -1;
              r1 = r6;
              H.close(r1, false);
              block = 158; continue;
            case 151:
              handler = -1;
              r1 = caught;
              H.close(r6, true);
              throw r1;
            case 158:
              handler = -1;
              r6 = r3;
              r1 = r4;
              if (!r6) { block = 184; continue; }
              r2 = H.globalValue("HermesInternal");
              r2 = r2.concat;
              r1 = Reflect.apply(r2, r5, [r3, r4]);
            case 184:
              handler = -1;
              return r1;
            case 186:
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

  // F14226 · polylineMidpoint
  function make14226(env) {
    return H.capture(function polylineMidpoint(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r6 = r5.length;
            r12 = 0;
            if (r6 === r12) { block = 374; continue; }
            r6 = r5.length;
            r2 = 1;
            if (r6 === r2) { block = 368; continue; }
            r6 = r5.length;
            r4 = r2 < r6;
            r11 = globalThis;
            r1 = r2;
            r8 = 0;
            r6 = 0;
            if (!r4) { block = 139; continue; }
          case 53:
            r13 = H.globalValue("Math");
            r10 = r13.hypot;
            r7 = r5[r1];
            r9 = r7.x;
            r0 = r1 - r2;
            r7 = r5[r0];
            r7 = r7.x;
            r9 = r9 - r7;
            r7 = r5[r1];
            r14 = r7.y;
            r7 = r5[r0];
            r7 = r7.y;
            r7 = r14 - r7;
            r7 = Reflect.apply(r10, r13, [r9, r7]);
            r8 = r8 + r7;
            r1 = r1 + r2;
            r7 = r5.length;
            r6 = r8;
            if (r1 < r7) { block = 53; continue; }
          case 139:
            r1 = 0.001;
            if (r6 < r1) { block = 362; continue; }
            r1 = 2;
            r1 = r6 / r1;
            r6 = r5.length;
            r4 = r2 < r6;
            r0 = r2;
            r12 = 0;
            if (!r4) { block = 269; continue; }
          case 180:
            r3 = r0 - r2;
            r8 = r5[r3];
            r9 = r5[r0];
            r13 = H.globalValue("Math");
            r10 = r13.hypot;
            r7 = r9.x;
            r6 = r8.x;
            r7 = r7 - r6;
            r14 = r9.y;
            r6 = r8.y;
            r6 = r14 - r6;
            r6 = Reflect.apply(r10, r13, [r7, r6]);
            r10 = r12 + r6;
            r3 = r0;
            r7 = r12;
            if (r10 >= r1) { block = 284; continue; }
            r12 = r7 + r6;
            r0 = r3 + r2;
            r10 = r5.length;
            if (r0 < r10) { block = 180; continue; }
          case 269:
            r10 = r5.length;
            r2 = r10 - r2;
            r10 = r5[r2];
            return r10;
          case 284:
            r1 = r1 - r7;
            r1 = r1 / r6;
            r6 = {x: null, y: null};
            r7 = r8.x;
            r11 = r9.x;
            r10 = r8.x;
            r10 = r11 - r10;
            r2 = r10 * r1;
            r7 = r7 + r2;
            r6.x = r7;
            r7 = r8.y;
            r9 = r9.y;
            r8 = r8.y;
            r8 = r9 - r8;
            r1 = r8 * r1;
            r7 = r7 + r1;
            r6.y = r7;
            return r6;
          case 362:
            r6 = r5[0];
            return r6;
          case 368:
            r5 = r5[0];
            return r5;
          case 374:
            r4 = null;
            return r4;
        }
      }
    }, env);
  }

  // F14227 · arrowPoints
  function make14227(env) {
    return H.capture(function arrowPoints(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r10 = arguments[2];
      r2 = void 0;
      if (!(!(r10 === r2))) {
        r10 = 7;
      }
      r9 = arguments[3];
      if (!(!(r9 === r2))) {
        r9 = 4;
      }
      r4 = arg1;
      r8 = arg2;
      r3 = globalThis;
      r7 = H.globalValue("Math");
      r6 = r7.atan2;
      r11 = r8.y;
      r5 = r4.y;
      r5 = r11 - r5;
      r11 = r8.x;
      r4 = r4.x;
      r4 = r11 - r4;
      r4 = Reflect.apply(r6, r7, [r5, r4]);
      r6 = r8.x;
      r7 = H.globalValue("Math");
      r5 = r7.cos;
      r5 = Reflect.apply(r5, r7, [r4]);
      r5 = r5 * r10;
      r7 = r6 - r5;
      r6 = r8.y;
      r11 = H.globalValue("Math");
      r5 = r11.sin;
      r5 = Reflect.apply(r5, r11, [r4]);
      r5 = r5 * r10;
      r5 = r6 - r5;
      r11 = H.globalValue("Math");
      r10 = r11.cos;
      r6 = H.globalValue("Math");
      r6 = r6.PI;
      r0 = 2;
      r1 = r6 / r0;
      r6 = r4 + r1;
      r6 = Reflect.apply(r10, r11, [r6]);
      r6 = r6 * r9;
      r11 = H.globalValue("Math");
      r10 = r11.sin;
      r12 = H.globalValue("Math");
      r12 = r12.PI;
      r0 = r12 / r0;
      r4 = r4 + r0;
      r4 = Reflect.apply(r10, r11, [r4]);
      r4 = r4 * r9;
      r23 = r8.x;
      r21 = r8.y;
      r19 = r7 + r6;
      r17 = r5 + r4;
      r15 = r7 - r6;
      r13 = r5 - r4;
      r3 = H.globalValue("HermesInternal");
      r6 = r3.concat;
      r5 = ",";
      r4 = " ";
      r24 = "";
      r22 = r5;
      r20 = r4;
      r18 = r5;
      r16 = r4;
      r14 = r5;
      r3 = Reflect.apply(r6, r24, [r23, r22, r21, r20, r19, r18, r17, r16, r15, r14, r13]);
      return r3;
    }, env);
  }

  return make2013(void 0);
};
