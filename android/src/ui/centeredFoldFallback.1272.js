// Metro 1272 · centeredFoldFallback
module.exports = function(H) {
  // F1273
  function make1273(env) {
    return H.capture(function module1272(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r6 = H.scope(env);
      r7 = metroRequire;
      r6[0] = r7;
      r7 = exports;
      r8 = dependencies;
      r6[1] = r8;
      r8 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r8 = {value: true};
      r8 = Reflect.apply(r10, r11, [r7, r9, r8]);
      r4 = void 0;
      r7.EDGE_TOLERANCE = r4;
      r7.HERO_COMPOSER_HEIGHT_FALLBACK = r4;
      r7.HERO_HEADER_HEIGHT_FALLBACK = r4;
      r7.MODEL_PICKER_BOTTOM_INSET = r4;
      r7.PERMISSION_ICON_SEAT_WIDTH = r4;
      r7.SIDE_SLOT_TOP_LIMIT = r4;
      r7.avoidCrease = r4;
      r7.avoidFold = r4;
      r8 = make9786(r4);
      r7.centeredFoldFallback = r8;
      r8 = make9789(r6);
      r7.composerCardWidth = r8;
      r8 = make9791(r6);
      r7.homeDrawerPanelWidth = r8;
      r8 = make9784(r6);
      r7.isTabletLayout = r8;
      r8 = make9787(r6);
      r7.modelChipMaxWidth = r8;
      r8 = make9792(r6);
      r7.modelPickerOverlayFrame = r8;
      r8 = make9793(r6);
      r7.modelPickerScrollMaxHeight = r8;
      r8 = make9790(r6);
      r7.modelPickerWidth = r8;
      r8 = make9788(r6);
      r7.permissionIconFits = r8;
      r8 = make9785(r6);
      r7.sidebarWidthFor = r8;
      r7.splitPointFor = r4;
      r8 = make9783(r6);
      r7.windowWidthClass = r8;
      r1 = 600;
      r6[2] = r1;
      r1 = 840;
      r6[3] = r1;
      r1 = 180;
      r7.HERO_COMPOSER_HEIGHT_FALLBACK = r1;
      r2 = 42;
      r7.HERO_HEADER_HEIGHT_FALLBACK = r2;
      r1 = 240;
      r6[4] = r1;
      r1 = 320;
      r6[5] = r1;
      r0 = 0.34;
      r6[6] = r0;
      r0 = 1;
      r7.EDGE_TOLERANCE = r0;
      r0 = 70;
      r7.SIDE_SLOT_TOP_LIMIT = r0;
      r10 = [];
      r8 = {code: "(function avoidCrease_layoutTs1(position,windowWidth,gap){const keepOut=gap===undefined?24:gap;if(!(windowWidth>0)||!(keepOut>0))return position;const center=windowWidth/2;if(Math.abs(position-center)>=keepOut)return position;return position<=center?center-keepOut:center+keepOut;})"};
      r10[0] = r8;
      r9 = r10;
      r8 = H.begin(r9);
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r9 = r8;
      r3 = r9 === r4;
      r9 = void 0;
      if (!(r3)) {
        r9 = r10;
      }
      if (!(r3)) {
        H.close(r8, false);
      }
      r8 = make22186(r4);
      r0 = 14434652556406.0;
      r8.__workletHash = r0;
      r8.__initData = r9;
      r7.avoidCrease = r8;
      r9 = [];
      r10 = {code: "(function avoidFold_layoutTs2(position,windowWidth,foldLeft,foldRight,gap){let[avoidCrease]=this.__closure;const keepOut=gap===undefined?24:gap;if(foldRight>foldLeft){const center=(foldLeft+foldRight)/2;const half=(foldRight-foldLeft)/2+keepOut;if(Math.abs(position-center)>=half)return position;return position<=center?center-half:center+half;}return avoidCrease(position,windowWidth,keepOut);})"};
      r9[0] = r10;
      r9[1] = r8;
      r8 = H.scope(env);
      r8[0] = r4;
      r12 = r9;
      r10 = H.begin(r12);
      r9 = r12;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r3 = r9 === r4;
      r9 = void 0;
      if (!(r3)) {
        r9 = r11;
      }
      r11 = void 0;
      if (!(r3)) {
        step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
        r13 = r10;
        r5 = r13 === r4;
        r11 = void 0;
        r3 = r5;
        if (!(r5)) {
          r11 = r12;
          r3 = r5;
        }
      }
      r8[0] = r11;
      if (!(r3)) {
        H.close(r10, false);
      }
      r8 = make22187(r8);
      r10 = [];
      r10[0] = r11;
      r8.__closure = r10;
      r0 = 12817030113683.0;
      r8.__workletHash = r0;
      r8.__initData = r9;
      r7.avoidFold = r8;
      r10 = [];
      r8 = {code: "(function splitPointFor_layoutTs3(requested,min,max,windowWidth,fold){const lo=Math.min(min,max);const hi=Math.max(min,max);const from=Number.isFinite(requested)?requested:lo;const point=from<lo?lo:from>hi?hi:from;if(fold===null||!Number.isFinite(fold.left)||!Number.isFinite(fold.right))return point;const left=Math.min(fold.left,fold.right);const right=Math.max(fold.left,fold.right);if(!(windowWidth>0)||right<0||left>windowWidth)return point;const center=(left+right)/2;const keepOut=(right-left)/2+24;if(Math.abs(point-center)>=keepOut)return point;const lowStop=center-keepOut;const highStop=center+keepOut;const target=point<=center?lowStop:highStop;const shifted=target<lo?lo:target>hi?hi:target;if(shifted<left||shifted>right)return shifted;const lowOk=lowStop>=lo&&lowStop<=hi;const highOk=highStop>=lo&&highStop<=hi;const lowCandidate=lowOk?lowStop:lo<left?lo:null;const highCandidate=highOk?highStop:hi>right?hi:null;if(lowCandidate!==null&&highCandidate!==null){return Math.abs(from-lowCandidate)<=Math.abs(from-highCandidate)?lowCandidate:highCandidate;}if(lowCandidate!==null)return lowCandidate;if(highCandidate!==null)return highCandidate;return point;})"};
      r10[0] = r8;
      r9 = r10;
      r8 = H.begin(r9);
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r9 = r8;
      r3 = r9 === r4;
      r9 = void 0;
      if (!(r3)) {
        r9 = r10;
      }
      if (!(r3)) {
        H.close(r8, false);
      }
      r8 = make22188(r4);
      r0 = 9775930804672.0;
      r8.__workletHash = r0;
      r8.__initData = r9;
      r7.splitPointFor = r8;
      r0 = 56;
      r6[7] = r0;
      r0 = 120;
      r6[8] = r0;
      r0 = 380;
      r6[9] = r0;
      r0 = 220;
      r6[10] = r0;
      r0 = 28;
      r7.PERMISSION_ICON_SEAT_WIDTH = r0;
      r6[11] = r0;
      r6[12] = r2;
      r2 = 280;
      r6[13] = r2;
      r2 = 420;
      r6[14] = r2;
      r2 = 0.8;
      r6[15] = r2;
      r6[16] = r1;
      r1 = 118;
      r7.MODEL_PICKER_BOTTOM_INSET = r1;
      r6[17] = r1;
      r1 = 360;
      r6[18] = r1;
      r1 = 12;
      r6[19] = r1;
      r1 = 8;
      r6[20] = r1;
      return r4;
    }, env);
  }

  // F9783 · windowWidthClass
  function make9783(env) {
    return H.capture(function windowWidthClass(arg1) {
      var r0, r1, r2, r3;
      r2 = env;
      r1 = arg1;
      r0 = r2[2];
      if (!(r1 >= r0)) {
        r3 = "compact";
        return r3;
      }
      r0 = r2[3];
      if (!(r1 >= r0)) {
        r1 = "medium";
        return r1;
      }
      r1 = "expanded";
      return r1;
    }, env);
  }

  // F9784 · isTabletLayout
  function make9784(env) {
    return H.capture(function isTabletLayout(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r4 = env;
      r3 = arg1;
      r0 = r4[2];
      r0 = r3 >= r0;
      r2 = "compact";
      r1 = r2;
      if (r0) {
        r0 = r4[3];
        r0 = r3 >= r0;
        r1 = "medium";
        if (r0) {
          r1 = "expanded";
        }
      }
      r0 = r1 !== r2;
      return r0;
    }, env);
  }

  // F9785 · sidebarWidthFor
  function make9785(env) {
    return H.capture(function sidebarWidthFor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r4 = arg1;
            r0 = 0;
            if (r4 > r0) { block = 18; continue; }
            r1 = r8[5];
            return r1;
          case 18:
            r5 = arg2;
            if (!r5) { block = 74; continue; }
            r3 = globalThis;
            r9 = H.globalValue("Number");
            r7 = r9.isFinite;
            r6 = r5.left;
            r6 = Reflect.apply(r7, r9, [r6]);
            if (!r6) { block = 74; continue; }
            r9 = H.globalValue("Number");
            r7 = r9.isFinite;
            r6 = r5.right;
            r6 = Reflect.apply(r7, r9, [r6]);
            if (r6) { block = 144; continue; }
          case 74:
            r6 = globalThis;
            r9 = H.globalValue("Math");
            r7 = r9.round;
            r1 = r8[6];
            r0 = r4 * r1;
            r11 = Reflect.apply(r7, r9, [r0]);
            r9 = H.globalValue("Math");
            r7 = r9.min;
            r1 = r8[5];
            r10 = H.globalValue("Math");
            r6 = r10.max;
            r2 = r8[4];
            r6 = Reflect.apply(r6, r10, [r2, r11]);
            r6 = Reflect.apply(r7, r9, [r1, r6]);
            return r6;
          case 144:
            r9 = H.globalValue("Math");
            r7 = r9.max;
            r6 = r5.left;
            r5 = r5.right;
            r7 = Reflect.apply(r7, r9, [r6, r5]);
            r0 = 3;
            r0 = r4 / r0;
            r0 = r4 - r0;
            r5 = H.globalValue("Math");
            r4 = r5.min;
            r6 = H.globalValue("Math");
            r3 = r6.max;
            r1 = r8[4];
            r3 = Reflect.apply(r3, r6, [r7, r1]);
            r3 = Reflect.apply(r4, r5, [r3, r0]);
            return r3;
        }
      }
    }, env);
  }

  // F9786 · centeredFoldFallback
  function make9786(env) {
    return H.capture(function centeredFoldFallback(arg1) {
      var r0, r1, r2, r3, r4;
      r4 = arg1;
      r0 = 0;
      if (!(r4 > r0)) {
        r2 = null;
        return r2;
      }
      r3 = {left: null, right: null};
      r0 = 2;
      r1 = r4 / r0;
      r3.left = r1;
      r0 = r4 / r0;
      r3.right = r0;
      return r3;
    }, env);
  }

  // F9787 · modelChipMaxWidth
  function make9787(env) {
    return H.capture(function modelChipMaxWidth(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r9 = env;
      r3 = arg1;
      r0 = 0;
      if (!(r3 > r0)) {
        r1 = r9[10];
        return r1;
      }
      r1 = r9[7];
      r0 = r3 - r1;
      r3 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.round;
      r7 = H.globalValue("Math");
      r6 = r7.min;
      r1 = r9[9];
      r8 = H.globalValue("Math");
      r3 = r8.max;
      r2 = r9[8];
      r3 = Reflect.apply(r3, r8, [r2, r0]);
      r3 = Reflect.apply(r6, r7, [r1, r3]);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F9788 · permissionIconFits
  function make9788(env) {
    return H.capture(function permissionIconFits(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r0 = 0;
            if (!(r6 > r0)) { block = 22; continue; }
            r4 = arg2;
            r2 = null;
            if (r4 == r2) { block = 22; continue; }
            if (r4 > r0) { block = 26; continue; }
          case 22:
            r2 = false;
            return r2;
          case 26:
            r5 = env;
            r2 = r5[7];
            r0 = r6 - r2;
            r3 = r5[12];
            r2 = r5[11];
            r1 = 8;
            r0 = r0 - r3;
            r0 = r0 - r2;
            r0 = r0 - r1;
            r2 = r4 <= r0;
            return r2;
        }
      }
    }, env);
  }

  // F9789 · composerCardWidth
  function make9789(env) {
    return H.capture(function composerCardWidth(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r8 = arg1;
      r1 = 0;
      if (!(r8 > r1)) {
        r5 = r3[0];
        r4 = r3[1];
        r4 = r4[0];
        r2 = void 0;
        r4 = Reflect.apply(r5, r2, [r4]);
        r4 = r4.ds;
        r4 = r4.composerMaxWidth;
        return r4;
      }
      r6 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.max;
      r7 = H.globalValue("Math");
      r6 = r7.min;
      r0 = 24;
      r0 = r8 - r0;
      r8 = r3[0];
      r3 = r3[1];
      r3 = r3[0];
      r2 = void 0;
      r3 = Reflect.apply(r8, r2, [r3]);
      r3 = r3.ds;
      r3 = r3.composerMaxWidth;
      r3 = Reflect.apply(r6, r7, [r0, r3]);
      r3 = Reflect.apply(r4, r5, [r1, r3]);
      return r3;
    }, env);
  }

  // F9790 · modelPickerWidth
  function make9790(env) {
    return H.capture(function modelPickerWidth(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r10 = env;
      r9 = arg1;
      r0 = 0;
      if (!(r9 > r0)) {
        r1 = r10[13];
        return r1;
      }
      r3 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.round;
      r7 = H.globalValue("Math");
      r6 = r7.min;
      r1 = r10[14];
      r8 = H.globalValue("Math");
      r3 = r8.max;
      r2 = r10[13];
      r0 = 0.4;
      r0 = r9 * r0;
      r3 = Reflect.apply(r3, r8, [r2, r0]);
      r3 = Reflect.apply(r6, r7, [r1, r3]);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F9791 · homeDrawerPanelWidth
  function make9791(env) {
    return H.capture(function homeDrawerPanelWidth(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r5 = arg1;
      r0 = 0;
      if (!(r5 > r0)) {
        r1 = r4[16];
        return r1;
      }
      r2 = globalThis;
      r3 = H.globalValue("Math");
      r2 = r3.min;
      r1 = r4[15];
      r0 = r5 * r1;
      r1 = r4[16];
      r2 = Reflect.apply(r2, r3, [r0, r1]);
      return r2;
    }, env);
  }

  // F9792 · modelPickerOverlayFrame
  function make9792(env) {
    return H.capture(function modelPickerOverlayFrame(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = env;
      r10 = arguments[3];
      r2 = void 0;
      if (!(!(r10 === r2))) {
        r10 = r4[17];
      }
      r8 = arguments[4];
      if (!(!(r8 === r2))) {
        r8 = r4[19];
      }
      r12 = arguments[5];
      if (!(!(r12 === r2))) {
        r12 = r4[18];
      }
      r13 = arg1;
      r9 = arg3;
      r1 = 0;
      r6 = r9;
      if (!(!(r13 > r1))) {
        r4 = globalThis;
        r7 = H.globalValue("Math");
        r5 = r7.min;
        r11 = H.globalValue("Math");
        r4 = r11.max;
        r0 = 2;
        r0 = r8 * r0;
        r0 = r13 - r0;
        r4 = Reflect.apply(r4, r11, [r1, r0]);
        r6 = Reflect.apply(r5, r7, [r9, r4]);
      }
      r5 = arg2;
      r4 = globalThis;
      r9 = H.globalValue("Math");
      r7 = r9.max;
      r7 = Reflect.apply(r7, r9, [r1, r10]);
      if (!(r5 > r1)) {
        r9 = {right: null, bottom: null, width: null, maxHeight: null};
        r9.right = r8;
        r9.bottom = r7;
        r9.width = r6;
        r9.maxHeight = r12;
        return r9;
      }
      r5 = r5 - r7;
      r11 = r5 - r8;
      r9 = H.globalValue("Math");
      r5 = r9.max;
      r10 = H.globalValue("Math");
      r4 = r10.min;
      r4 = Reflect.apply(r4, r10, [r12, r11]);
      r1 = 120;
      r5 = Reflect.apply(r5, r9, [r1, r4]);
      r4 = {right: null, bottom: null, width: null, maxHeight: null};
      r4.right = r8;
      r4.bottom = r7;
      r4.width = r6;
      r4.maxHeight = r5;
      return r4;
    }, env);
  }

  // F9793 · modelPickerScrollMaxHeight
  function make9793(env) {
    return H.capture(function modelPickerScrollMaxHeight(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = globalThis;
      r5 = H.globalValue("Math");
      r3 = r5.max;
      r6 = env;
      r2 = r6[20];
      r6 = arg1;
      r0 = r6 - r2;
      r1 = 0;
      r6 = Reflect.apply(r3, r5, [r1, r0]);
      r5 = arg2;
      r3 = r6;
      if (r5) {
        r5 = H.globalValue("Math");
        r4 = r5.max;
        r0 = 34;
        r0 = r6 - r0;
        r3 = Reflect.apply(r4, r5, [r1, r0]);
      }
      return r3;
    }, env);
  }

  // F22186 · avoidCrease
  function make22186(env) {
    return H.capture(function avoidCrease(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg3;
            r5 = 24;
            r2 = void 0;
            if (r3 === r2) { block = 15; continue; }
            r5 = r3;
          case 15:
            r3 = arg1;
            r4 = arg2;
            r0 = 0;
            if (!(r4 > r0)) { block = 31; continue; }
            if (r5 > r0) { block = 33; continue; }
          case 31:
            return r3;
          case 33:
            r0 = 2;
            r0 = r4 / r0;
            r4 = globalThis;
            r6 = H.globalValue("Math");
            r4 = r6.abs;
            r1 = r3 - r0;
            r4 = Reflect.apply(r4, r6, [r1]);
            if (r4 >= r5) { block = 82; continue; }
            if (r3 <= r0) { block = 76; continue; }
            r4 = r0 + r5;
            block = 80; continue;
          case 76:
            r4 = r0 - r5;
          case 80:
            return r4;
          case 82:
            return r3;
        }
      }
    }, env);
  }

  // F22187 · avoidFold
  function make22187(env) {
    return H.capture(function avoidFold(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = arg5;
      r4 = 24;
      r2 = void 0;
      if (!(r3 === r2)) {
        r4 = r3;
      }
      r3 = arg1;
      r6 = arg3;
      r5 = arg4;
      if (!(r5 > r6)) {
        r7 = env;
        r8 = arg2;
        r7 = r7[0];
        r7 = Reflect.apply(r7, r2, [r3, r8, r4]);
        return r7;
      }
      r7 = r6 + r5;
      r0 = 2;
      r1 = r7 / r0;
      r5 = r5 - r6;
      r0 = r5 / r0;
      r5 = r0 + r4;
      r4 = globalThis;
      r6 = H.globalValue("Math");
      r4 = r6.abs;
      r0 = r3 - r1;
      r4 = Reflect.apply(r4, r6, [r0]);
      if (!(r4 >= r5)) {
        if (!(r3 <= r1)) {
          r4 = r1 + r5;
        } else {
          r4 = r1 - r5;
        }
        return r4;
      }
      return r3;
    }, env);
  }

  // F22188 · splitPointFor
  function make22188(env) {
    return H.capture(function splitPointFor(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r11 = arg2;
            r10 = arg3;
            r13 = globalThis;
            r9 = H.globalValue("Math");
            r8 = r9.min;
            r16 = Reflect.apply(r8, r9, [r11, r10]);
            r9 = H.globalValue("Math");
            r8 = r9.max;
            r14 = Reflect.apply(r8, r9, [r11, r10]);
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r8 = Reflect.apply(r8, r9, [r7]);
            r11 = r16;
            if (!r8) { block = 70; continue; }
            r11 = r7;
          case 70:
            r7 = r16;
            if (r11 < r16) { block = 90; continue; }
            r8 = r11;
            if (!(r8 > r14)) { block = 87; continue; }
            r8 = r14;
          case 87:
            r7 = r8;
          case 90:
            r9 = arg5;
            r5 = null;
            if (r9 === r5) { block = 475; continue; }
            r12 = H.globalValue("Number");
            r10 = r12.isFinite;
            r8 = r9.left;
            r8 = Reflect.apply(r10, r12, [r8]);
            if (!r8) { block = 475; continue; }
            r12 = H.globalValue("Number");
            r10 = r12.isFinite;
            r8 = r9.right;
            r8 = Reflect.apply(r10, r12, [r8]);
            if (!r8) { block = 475; continue; }
            r8 = arg4;
            r17 = H.globalValue("Math");
            r15 = r17.min;
            r12 = r9.left;
            r10 = r9.right;
            r15 = Reflect.apply(r15, r17, [r12, r10]);
            r17 = H.globalValue("Math");
            r12 = r17.max;
            r10 = r9.left;
            r9 = r9.right;
            r12 = Reflect.apply(r12, r17, [r10, r9]);
            r1 = 0;
            if (!(r8 > r1)) { block = 473; continue; }
            if (r12 < r1) { block = 473; continue; }
            if (r15 > r8) { block = 473; continue; }
            r8 = r15 + r12;
            r0 = 2;
            r1 = r8 / r0;
            r8 = r12 - r15;
            r2 = r8 / r0;
            r0 = 24;
            r0 = r2 + r0;
            r9 = H.globalValue("Math");
            r8 = r9.abs;
            r2 = r7 - r1;
            r8 = Reflect.apply(r8, r9, [r2]);
            if (r8 >= r0) { block = 471; continue; }
            r10 = r1 - r0;
            r9 = r1 + r0;
            r17 = r9;
            if (!(r7 <= r1)) { block = 307; continue; }
            r17 = r10;
          case 307:
            r8 = r16;
            if (r17 < r16) { block = 324; continue; }
            if (!(r17 > r14)) { block = 321; continue; }
            r17 = r14;
          case 321:
            r8 = r17;
          case 324:
            if (r8 < r15) { block = 469; continue; }
            if (r8 > r12) { block = 469; continue; }
            r4 = r10 >= r16;
            if (!r4) { block = 349; continue; }
            r4 = r10 <= r14;
          case 349:
            r3 = r9 >= r16;
            if (!r3) { block = 360; continue; }
            r3 = r9 <= r14;
          case 360:
            if (r4) { block = 378; continue; }
            r4 = r16 < r15;
            r15 = null;
            if (!r4) { block = 375; continue; }
            r15 = r16;
          case 375:
            r10 = r15;
          case 378:
            if (r3) { block = 396; continue; }
            r3 = r14 > r12;
            r12 = null;
            if (!r3) { block = 393; continue; }
            r12 = r14;
          case 393:
            r9 = r12;
          case 396:
            r3 = r10 !== r5;
            if (!r3) { block = 407; continue; }
            if (!(r9 === r5)) { block = 420; continue; }
          case 407:
            if (r3) { block = 418; continue; }
            if (!(r9 === r5)) { block = 416; continue; }
            return r7;
          case 416:
            return r9;
          case 418:
            return r10;
          case 420:
            r15 = H.globalValue("Math");
            r14 = r15.abs;
            r12 = r11 - r10;
            r12 = Reflect.apply(r14, r15, [r12]);
            r14 = H.globalValue("Math");
            r13 = r14.abs;
            r11 = r11 - r9;
            r11 = Reflect.apply(r13, r14, [r11]);
            if (!(r12 <= r11)) { block = 467; continue; }
            r9 = r10;
          case 467:
            return r9;
          case 469:
            return r8;
          case 471:
            return r7;
          case 473:
            return r7;
          case 475:
            return r7;
        }
      }
    }, env);
  }

  return make1273(void 0);
};
