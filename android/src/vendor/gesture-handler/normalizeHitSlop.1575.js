// Metro 1575 · normalizeHitSlop
module.exports = function(H) {
  // F1576
  function make1576(env) {
    return H.capture(function module1575(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r5 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r2 = void 0;
      r5.HIT_SLOP_BOTTOM_IDX = r2;
      r5.HIT_SLOP_HEIGHT_IDX = r2;
      r5.HIT_SLOP_LEFT_IDX = r2;
      r5.HIT_SLOP_RIGHT_IDX = r2;
      r5.HIT_SLOP_TOP_IDX = r2;
      r5.HIT_SLOP_WIDTH_IDX = r2;
      r5.normalizeHitSlop = r2;
      r0 = 0;
      r5.HIT_SLOP_LEFT_IDX = r0;
      r0 = 1;
      r5.HIT_SLOP_TOP_IDX = r0;
      r0 = 2;
      r5.HIT_SLOP_RIGHT_IDX = r0;
      r0 = 3;
      r5.HIT_SLOP_BOTTOM_IDX = r0;
      r0 = 4;
      r5.HIT_SLOP_WIDTH_IDX = r0;
      r0 = 5;
      r5.HIT_SLOP_HEIGHT_IDX = r0;
      r7 = [];
      r4 = {code: "(function validateHitSlop_Pnpm_hitSlopTs1(hitSlop){const[left,top,right,bottom,width,height]=hitSlop;if(width!==null&&width<0){throw new Error(\"HitSlop error: 'width' cannot be negative\");}if(height!==null&&height<0){throw new Error(\"HitSlop error: 'height' cannot be negative\");}if(width!==null&&left!==null&&right!==null){throw new Error(\"HitSlop error: cannot have all of 'left', 'right' and 'width' defined\");}if(width!==null&&left===null&&right===null){throw new Error(\"HitSlop error: when 'width' is defined, either 'left' or 'right' has to be defined\");}if(height!==null&&top!==null&&bottom!==null){throw new Error(\"HitSlop error: cannot have all of 'top', 'bottom' and 'height' defined\");}if(height!==null&&top===null&&bottom===null){throw new Error(\"HitSlop error: when 'height' is defined, either 'top' or 'bottom' has to be defined\");}})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r6 = r4;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r7;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r7 = [null, null, null, null, null, null];
      r4 = make23130(r2);
      r0 = 2207097745734.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r6 = [];
      r8 = {code: "(function normalizeHitSlop_Pnpm_hitSlopTs2(hitSlop){let[CLEARED_HIT_SLOP,__DEV__,validateHitSlop]=this.__closure;var _ref,_slop$left,_ref2,_slop$top,_ref3,_slop$right,_ref4,_slop$bottom,_slop$width,_slop$height;if(hitSlop===undefined){return undefined;}if(hitSlop===null){return CLEARED_HIT_SLOP;}if(typeof hitSlop==='number'||Array.isArray(hitSlop)){return hitSlop;}const slop=hitSlop;const{horizontal:horizontal,vertical:vertical}=slop;const normalized=[(_ref=(_slop$left=slop.left)!==null&&_slop$left!==void 0?_slop$left:horizontal)!==null&&_ref!==void 0?_ref:null,(_ref2=(_slop$top=slop.top)!==null&&_slop$top!==void 0?_slop$top:vertical)!==null&&_ref2!==void 0?_ref2:null,(_ref3=(_slop$right=slop.right)!==null&&_slop$right!==void 0?_slop$right:horizontal)!==null&&_ref3!==void 0?_ref3:null,(_ref4=(_slop$bottom=slop.bottom)!==null&&_slop$bottom!==void 0?_slop$bottom:vertical)!==null&&_ref4!==void 0?_ref4:null,(_slop$width=slop.width)!==null&&_slop$width!==void 0?_slop$width:null,(_slop$height=slop.height)!==null&&_slop$height!==void 0?_slop$height:null];if(__DEV__){validateHitSlop(normalized);}return normalized;})"};
      r6[0] = r8;
      r6[1] = r7;
      r1 = false;
      r6[2] = r1;
      r6[3] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r11 = r6;
      r7 = H.begin(r11);
      r6 = r11;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r10 = void 0;
      if (!(r1)) {
        r8 = r11;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r8;
          r1 = r3;
        }
      }
      r4[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r11;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[1] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r11;
          r1 = r3;
        }
      }
      r4[2] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make23131(r4);
      r7 = [];
      r7[0] = r10;
      r7[1] = r9;
      r7[2] = r8;
      r4.__closure = r7;
      r0 = 776935566732.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.normalizeHitSlop = r4;
      return r2;
    }, env);
  }

  // F23130 · validateHitSlop
  function make23130(env) {
    return H.capture(function validateHitSlop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = arg1;
            r11 = H.begin(r12);
            r5 = r12;
            step = H.next(r11); if (step) { r5 = step.value; } else { r11 = r5 = void 0; };
            r6 = r11;
            r2 = void 0;
            r1 = r6 === r2;
            r8 = void 0;
            if (r1) { block = 30; continue; }
            r8 = r5;
          case 30:
            r6 = void 0;
            if (r1) { block = 63; continue; }
            r5 = r12;
            step = H.next(r11); if (step) { r5 = step.value; } else { r11 = r5 = void 0; };
            r7 = r11;
            r3 = r7 === r2;
            r6 = void 0;
            r1 = r3;
            if (r3) { block = 63; continue; }
            r6 = r5;
            r1 = r3;
          case 63:
            r7 = void 0;
            if (r1) { block = 96; continue; }
            r5 = r12;
            step = H.next(r11); if (step) { r5 = step.value; } else { r11 = r5 = void 0; };
            r9 = r11;
            r3 = r9 === r2;
            r7 = void 0;
            r1 = r3;
            if (r3) { block = 96; continue; }
            r7 = r5;
            r1 = r3;
          case 96:
            r5 = void 0;
            if (r1) { block = 129; continue; }
            r9 = r12;
            step = H.next(r11); if (step) { r9 = step.value; } else { r11 = r9 = void 0; };
            r10 = r11;
            r3 = r10 === r2;
            r5 = void 0;
            r1 = r3;
            if (r3) { block = 129; continue; }
            r5 = r9;
            r1 = r3;
          case 129:
            r10 = void 0;
            if (r1) { block = 162; continue; }
            r9 = r12;
            step = H.next(r11); if (step) { r9 = step.value; } else { r11 = r9 = void 0; };
            r13 = r11;
            r3 = r13 === r2;
            r10 = void 0;
            r1 = r3;
            if (r3) { block = 162; continue; }
            r10 = r9;
            r1 = r3;
          case 162:
            r9 = void 0;
            if (r1) { block = 192; continue; }
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r13 = r11;
            r3 = r13 === r2;
            r9 = void 0;
            r1 = r3;
            if (r3) { block = 192; continue; }
            r9 = r12;
            r1 = r3;
          case 192:
            if (r1) { block = 198; continue; }
            H.close(r11, false);
          case 198:
            r1 = null;
            r4 = r10 !== r1;
            if (!r4) { block = 216; continue; }
            r0 = 0;
            if (r10 < r0) { block = 436; continue; }
          case 216:
            r3 = r9 !== r1;
            if (!r3) { block = 232; continue; }
            r0 = 0;
            if (r9 < r0) { block = 405; continue; }
          case 232:
            if (!r4) { block = 246; continue; }
            if (r8 === r1) { block = 246; continue; }
            if (!(r7 === r1)) { block = 374; continue; }
          case 246:
            if (!r4) { block = 257; continue; }
            if (!(r8 === r1)) { block = 257; continue; }
            if (r7 === r1) { block = 343; continue; }
          case 257:
            if (!r3) { block = 268; continue; }
            if (r6 === r1) { block = 268; continue; }
            if (!(r5 === r1)) { block = 312; continue; }
          case 268:
            if (!r3) { block = 279; continue; }
            if (!(r6 === r1)) { block = 279; continue; }
            if (r5 === r1) { block = 281; continue; }
          case 279:
            return r2;
          case 281:
            r5 = globalThis;
            r7 = H.globalValue("Error");
            r6 = void 0;
            r14 = "HitSlop error: when 'height' is defined, either 'top' or 'bottom' has to be defined";
            r15 = r6;
            r5 = Reflect.construct(r7, [r14]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 312:
            r5 = globalThis;
            r7 = H.globalValue("Error");
            r6 = void 0;
            r14 = "HitSlop error: cannot have all of 'top', 'bottom' and 'height' defined";
            r15 = r6;
            r5 = Reflect.construct(r7, [r14]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 343:
            r5 = globalThis;
            r7 = H.globalValue("Error");
            r6 = void 0;
            r14 = "HitSlop error: when 'width' is defined, either 'left' or 'right' has to be defined";
            r15 = r6;
            r5 = Reflect.construct(r7, [r14]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 374:
            r5 = globalThis;
            r7 = H.globalValue("Error");
            r6 = void 0;
            r14 = "HitSlop error: cannot have all of 'left', 'right' and 'width' defined";
            r15 = r6;
            r5 = Reflect.construct(r7, [r14]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 405:
            r5 = globalThis;
            r7 = H.globalValue("Error");
            r6 = void 0;
            r14 = "HitSlop error: 'height' cannot be negative";
            r15 = r6;
            r5 = Reflect.construct(r7, [r14]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 436:
            r5 = globalThis;
            r7 = H.globalValue("Error");
            r6 = void 0;
            r14 = "HitSlop error: 'width' cannot be negative";
            r15 = r6;
            r5 = Reflect.construct(r7, [r14]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
        }
      }
    }, env);
  }

  // F23131 · normalizeHitSlop
  function make23131(env) {
    return H.capture(function normalizeHitSlop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r1 = void 0;
      if (!(r3 === r1)) {
        r2 = env;
        r0 = null;
        if (!(r3 === r0)) {
          if (!(typeof r3 === "number")) {
            r4 = globalThis;
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r4 = Reflect.apply(r4, r5, [r3]);
            if (!(r4)) {
              r7 = r3.horizontal;
              r6 = r3.vertical;
              r5 = r3.left;
              if (!(!(r5 == r0))) {
                r5 = r7;
              }
              if (!(!(r5 == r0))) {
                r5 = null;
              }
              r4 = [];
              r4[0] = r5;
              r5 = r3.top;
              if (!(!(r5 == r0))) {
                r5 = r6;
              }
              if (!(!(r5 == r0))) {
                r5 = null;
              }
              r4[1] = r5;
              r5 = r3.right;
              if (!(!(r5 == r0))) {
                r5 = r7;
              }
              if (!(!(r5 == r0))) {
                r5 = null;
              }
              r4[2] = r5;
              r5 = r3.bottom;
              if (!(!(r5 == r0))) {
                r5 = r6;
              }
              if (!(!(r5 == r0))) {
                r5 = null;
              }
              r4[3] = r5;
              r5 = r3.width;
              if (!(!(r5 == r0))) {
                r5 = null;
              }
              r4[4] = r5;
              r5 = r3.height;
              if (!(!(r5 == r0))) {
                r5 = null;
              }
              r4[5] = r5;
              r5 = r2[1];
              if (r5) {
                r5 = r2[2];
                r5 = Reflect.apply(r5, r1, [r4]);
              }
              return r4;
            }
          }
          return r3;
        }
        r2 = r2[0];
        return r2;
      }
      return r1;
    }, env);
  }

  return make1576(void 0);
};
