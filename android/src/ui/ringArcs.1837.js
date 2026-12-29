// Metro 1837 · ringArcs
module.exports = function(H) {
  // F1838
  function make1838(env) {
    return H.capture(function module1837(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      r8 = exports;
      r7 = globalThis;
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = "__esModule";
      r9 = {value: true};
      r9 = Reflect.apply(r11, r12, [r8, r10, r9]);
      r5 = void 0;
      r8.RING_CIRCUMFERENCE = r5;
      r8.RING_DOT = r5;
      r8.RING_GAP = r5;
      r8.RING_RADIUS = r5;
      r8.RING_SIZE = r5;
      r8.RING_STROKE = r5;
      r8.ringArcs = r5;
      r0 = 78;
      r8.RING_SIZE = r0;
      r3 = 12;
      r8.RING_STROKE = r3;
      r1 = 33;
      r8.RING_RADIUS = r1;
      r7 = H.globalValue("Math");
      r7 = r7.PI;
      r0 = 2;
      r0 = r0 * r7;
      r2 = r0 * r1;
      r8.RING_CIRCUMFERENCE = r2;
      r1 = 9;
      r8.RING_GAP = r1;
      r0 = 0.5;
      r8.RING_DOT = r0;
      r9 = [];
      r7 = {code: "(function ringArcs_statsRingTs1(values,total,geometry){let[RING_CIRCUMFERENCE,RING_STROKE,RING_GAP,RING_DOT,RING_DOT_MIN]=this.__closure;var _geometry$circumferen,_geometry$stroke,_geometry$gap;const circumference=(_geometry$circumferen=geometry===null||geometry===void 0?void 0:geometry.circumference)!==null&&_geometry$circumferen!==void 0?_geometry$circumferen:RING_CIRCUMFERENCE;const stroke=(_geometry$stroke=geometry===null||geometry===void 0?void 0:geometry.stroke)!==null&&_geometry$stroke!==void 0?_geometry$stroke:RING_STROKE;const gapUnit=(_geometry$gap=geometry===null||geometry===void 0?void 0:geometry.gap)!==null&&_geometry$gap!==void 0?_geometry$gap:RING_GAP;const arcs=[];let cursor=0;for(const value of values){const span=total>0?Math.max(0,Number.isFinite(value)?value:0)/total*circumference:0;if(!(span>0)){arcs.push({length:0,offset:0,strokeWidth:0,visible:false});continue;}const gap=Math.min(gapUnit/2,span*0.3);const fit=span-gap*2;if(fit>stroke){arcs.push({length:fit-stroke,offset:-(cursor+gap+stroke/2),strokeWidth:stroke,visible:true});}else{const dot=Math.min(stroke,span-RING_DOT);arcs.push({length:RING_DOT,offset:-(cursor+span/2-RING_DOT/2),strokeWidth:Math.max(0,dot),visible:dot>=RING_DOT_MIN});}cursor+=span;}return arcs;})"};
      r9[0] = r7;
      r9[1] = r2;
      r9[2] = r3;
      r9[3] = r1;
      r9[4] = r0;
      r0 = 1;
      r9[5] = r0;
      r7 = H.scope(env);
      r7[0] = r5;
      r7[1] = r5;
      r7[2] = r5;
      r7[3] = r5;
      r7[4] = r5;
      r16 = r9;
      r10 = H.begin(r16);
      r9 = r16;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r4 = r9 === r5;
      r9 = void 0;
      if (!(r4)) {
        r9 = r11;
      }
      r15 = void 0;
      if (!(r4)) {
        r11 = r16;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r6 = r12 === r5;
        r15 = void 0;
        r4 = r6;
        if (!(r6)) {
          r15 = r11;
          r4 = r6;
        }
      }
      r7[0] = r15;
      r14 = void 0;
      if (!(r4)) {
        r11 = r16;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r6 = r12 === r5;
        r14 = void 0;
        r4 = r6;
        if (!(r6)) {
          r14 = r11;
          r4 = r6;
        }
      }
      r7[1] = r14;
      r13 = void 0;
      if (!(r4)) {
        r11 = r16;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r6 = r12 === r5;
        r13 = void 0;
        r4 = r6;
        if (!(r6)) {
          r13 = r11;
          r4 = r6;
        }
      }
      r7[2] = r13;
      r12 = void 0;
      if (!(r4)) {
        r11 = r16;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r17 = r10;
        r6 = r17 === r5;
        r12 = void 0;
        r4 = r6;
        if (!(r6)) {
          r12 = r11;
          r4 = r6;
        }
      }
      r7[3] = r12;
      r11 = void 0;
      if (!(r4)) {
        step = H.next(r10); if (step) { r16 = step.value; } else { r10 = r16 = void 0; };
        r17 = r10;
        r6 = r17 === r5;
        r11 = void 0;
        r4 = r6;
        if (!(r6)) {
          r11 = r16;
          r4 = r6;
        }
      }
      r7[4] = r11;
      if (!(r4)) {
        H.close(r10, false);
      }
      r7 = make23980(r7);
      r10 = [];
      r10[0] = r15;
      r10[1] = r14;
      r10[2] = r13;
      r10[3] = r12;
      r10[4] = r11;
      r7.__closure = r10;
      r0 = 6611784880666.0;
      r7.__workletHash = r0;
      r7.__initData = r9;
      r8.ringArcs = r7;
      return r5;
    }, env);
  }

  // F23980 · ringArcs
  function make23980(env) {
    return H.capture(function ringArcs(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = arg2;
              r1 = arg3;
              r11 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r0 = null;
              r2 = r1 == r0;
              r10 = void 0;
              if (r2) { block = 35; continue; }
              r10 = r1.circumference;
            case 35:
              handler = -1;
              r9 = env;
              if (!(r10 == r0)) { block = 46; continue; }
              r10 = r9[0];
            case 46:
              handler = -1;
              r2 = r1 == r0;
              r8 = void 0;
              if (r2) { block = 60; continue; }
              r8 = r1.stroke;
            case 60:
              handler = -1;
              if (!(r8 == r0)) { block = 68; continue; }
              r8 = r9[1];
            case 68:
              handler = -1;
              r2 = r1 == r0;
              r7 = void 0;
              if (r2) { block = 82; continue; }
              r7 = r1.gap;
            case 82:
              handler = -1;
              if (!(r7 == r0)) { block = 90; continue; }
              r7 = r9[2];
            case 90:
              handler = -1;
              r1 = arg1;
              r0 = [];
              r6 = 0;
              r17 = 0;
              r5 = r1;
              r2 = H.begin(r5);
              r4 = 2;
              r3 = globalThis;
              r1 = 0.3;
            case 122:
              handler = -1;
              r18 = r5;
              step = H.next(r2); if (step) { r18 = step.value; } else { r2 = r18 = void 0; };
              r19 = r2;
              if (r19 === r11) { block = 473; continue; }
              handler = 466;
              r16 = r18;
              r19 = r12 > r6;
              r18 = 0;
              if (!r19) { block = 203; continue; }
              r21 = H.globalValue("Math");
              r20 = r21.max;
              r23 = H.globalValue("Number");
              r22 = r23.isFinite;
              r19 = r16;
              r22 = Reflect.apply(r22, r23, [r19]);
              r19 = 0;
              if (!r22) { block = 189; continue; }
              r19 = r16;
            case 189:
              handler = 466;
              r19 = Reflect.apply(r20, r21, [r6, r19]);
              r19 = r19 / r12;
              r18 = r19 * r10;
            case 203:
              handler = 466;
              r15 = r18;
              if (r18 > r6) { block = 232; continue; }
              r19 = r0.push;
              r18 = {length: 0, offset: 0, strokeWidth: 0, visible: false};
              r18 = Reflect.apply(r19, r0, [r18]);
              block = 122; continue;
            case 232:
              handler = 466;
              r22 = H.globalValue("Math");
              r21 = r22.min;
              r20 = r7 / r4;
              r19 = r15;
              r18 = r19 * r1;
              r18 = Reflect.apply(r21, r22, [r20, r18]);
              r14 = r18;
              r18 = r18 * r4;
              r18 = r19 - r18;
              r13 = r18;
              if (r18 > r8) { block = 391; continue; }
              r21 = H.globalValue("Math");
              r19 = r21.min;
              r20 = r15;
              r22 = r9[3];
              r18 = r20 - r22;
              r21 = Reflect.apply(r19, r21, [r8, r18]);
              r19 = r0.push;
              r18 = {length: null, offset: null, strokeWidth: null, visible: null};
              r18.length = r22;
              r23 = r17;
              r20 = r20 / r4;
              r22 = r22 / r4;
              r20 = r23 + r20;
              r20 = r20 - r22;
              r20 = -r20;
              r18.offset = r20;
              r22 = H.globalValue("Math");
              r20 = r22.max;
              r20 = Reflect.apply(r20, r22, [r6, r21]);
              r18.strokeWidth = r20;
              r20 = r9[4];
              r20 = r21 >= r20;
              r18.visible = r20;
              r18 = Reflect.apply(r19, r0, [r18]);
              block = 451; continue;
            case 391:
              handler = 466;
              r19 = r0.push;
              r18 = {length: null, offset: null, strokeWidth: null, visible: true};
              r20 = r13;
              r20 = r20 - r8;
              r18.length = r20;
              r21 = r17;
              r20 = r14;
              r21 = r21 + r20;
              r20 = r8 / r4;
              r20 = r21 + r20;
              r20 = -r20;
              r18.offset = r20;
              r18.strokeWidth = r8;
              r18 = Reflect.apply(r19, r0, [r18]);
            case 451:
              handler = 466;
              r19 = r17;
              r18 = r15;
              r17 = r19 + r18;
              block = 122; continue;
            case 466:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 473:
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

  return make1838(void 0);
};
