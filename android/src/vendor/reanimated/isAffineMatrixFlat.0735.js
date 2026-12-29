// Metro 735 · isAffineMatrixFlat
module.exports = function(H) {
  // F736
  function make736(env) {
    return H.capture(function module735(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      r5 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r2 = void 0;
      r5.addMatrices = r2;
      r5.decomposeMatrix = r2;
      r5.decomposeMatrixIntoMatricesAndAngles = r2;
      r5.flatten = r2;
      r5.interpolateDecomposedMatrix = r2;
      r5.interpolateMatrix = r2;
      r5.isAffineMatrix = r2;
      r5.isAffineMatrixFlat = r2;
      r5.multiplyMatrices = r2;
      r5.prepareMatrixInterpolation = r2;
      r5.subtractMatrices = r2;
      r5.unflatten = r2;
      r7 = [];
      r4 = {code: "(function isAffineMatrixFlat_Pnpm_matrixUtilsTsx1(x){return Array.isArray(x)&&x.length===16&&x.every(function(element){return typeof element==='number'&&!isNaN(element);});})"};
      r7[0] = r4;
      r4 = r7;
      r6 = H.begin(r4);
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      if (!(r1)) {
        H.close(r6, false);
      }
      r8 = make20588(r2);
      r0 = 17071803885375.0;
      r8.__workletHash = r0;
      r8.__initData = r4;
      r5.isAffineMatrixFlat = r8;
      r7 = [];
      r4 = {code: "(function isAffineMatrix_Pnpm_matrixUtilsTsx2(x){return Array.isArray(x)&&x.length===4&&x.every(function(row){return Array.isArray(row)&&row.length===4&&row.every(function(element){return typeof element==='number'&&!isNaN(element);});});})"};
      r7[0] = r4;
      r4 = r7;
      r6 = H.begin(r4);
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      if (!(r1)) {
        H.close(r6, false);
      }
      r9 = make20589(r2);
      r0 = 2373922661048.0;
      r9.__workletHash = r0;
      r9.__initData = r4;
      r5.isAffineMatrix = r9;
      r7 = [];
      r4 = {code: "(function flatten_Pnpm_matrixUtilsTsx3(matrix){return matrix.flat();})"};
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
      r4 = make20590(r2);
      r0 = 1734334035009.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.flatten = r4;
      r10 = [];
      r6 = {code: "(function unflatten_Pnpm_matrixUtilsTsx4(m){return[[m[0],m[1],m[2],m[3]],[m[4],m[5],m[6],m[7]],[m[8],m[9],m[10],m[11]],[m[12],m[13],m[14],m[15]]];})"};
      r10[0] = r6;
      r6 = r10;
      r7 = H.begin(r6);
      step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r10;
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = make20591(r2);
      r0 = 10927668448618.0;
      r7.__workletHash = r0;
      r7.__initData = r6;
      r5.unflatten = r7;
      r6 = [];
      r10 = {code: "(function maybeFlattenMatrix_Pnpm_matrixUtilsTsx5(matrix){let[isAffineMatrix,flatten]=this.__closure;return isAffineMatrix(matrix)?flatten(matrix):matrix;})"};
      r6[0] = r10;
      r6[1] = r9;
      r6[2] = r4;
      r9 = H.scope(env);
      r9[0] = r2;
      r9[1] = r2;
      r13 = r6;
      r12 = H.begin(r13);
      r6 = r13;
      step = H.next(r12); if (step) { r10 = step.value; } else { r12 = r10 = void 0; };
      r6 = r12;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r10;
      }
      r11 = void 0;
      if (!(r1)) {
        r10 = r13;
        step = H.next(r12); if (step) { r10 = step.value; } else { r12 = r10 = void 0; };
        r14 = r12;
        r3 = r14 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r9[0] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r14 = r12;
        r3 = r14 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r13;
          r1 = r3;
        }
      }
      r9[1] = r10;
      if (!(r1)) {
        H.close(r12, false);
      }
      r13 = make20592(r9);
      r9 = [];
      r9[0] = r11;
      r9[1] = r10;
      r13.__closure = r9;
      r0 = 8438695427635.0;
      r13.__workletHash = r0;
      r13.__initData = r6;
      r10 = [];
      r6 = {code: "(function multiplyMatrices_Pnpm_matrixUtilsTsx6(a,b){return[[a[0][0]*b[0][0]+a[0][1]*b[1][0]+a[0][2]*b[2][0]+a[0][3]*b[3][0],a[0][0]*b[0][1]+a[0][1]*b[1][1]+a[0][2]*b[2][1]+a[0][3]*b[3][1],a[0][0]*b[0][2]+a[0][1]*b[1][2]+a[0][2]*b[2][2]+a[0][3]*b[3][2],a[0][0]*b[0][3]+a[0][1]*b[1][3]+a[0][2]*b[2][3]+a[0][3]*b[3][3]],[a[1][0]*b[0][0]+a[1][1]*b[1][0]+a[1][2]*b[2][0]+a[1][3]*b[3][0],a[1][0]*b[0][1]+a[1][1]*b[1][1]+a[1][2]*b[2][1]+a[1][3]*b[3][1],a[1][0]*b[0][2]+a[1][1]*b[1][2]+a[1][2]*b[2][2]+a[1][3]*b[3][2],a[1][0]*b[0][3]+a[1][1]*b[1][3]+a[1][2]*b[2][3]+a[1][3]*b[3][3]],[a[2][0]*b[0][0]+a[2][1]*b[1][0]+a[2][2]*b[2][0]+a[2][3]*b[3][0],a[2][0]*b[0][1]+a[2][1]*b[1][1]+a[2][2]*b[2][1]+a[2][3]*b[3][1],a[2][0]*b[0][2]+a[2][1]*b[1][2]+a[2][2]*b[2][2]+a[2][3]*b[3][2],a[2][0]*b[0][3]+a[2][1]*b[1][3]+a[2][2]*b[2][3]+a[2][3]*b[3][3]],[a[3][0]*b[0][0]+a[3][1]*b[1][0]+a[3][2]*b[2][0]+a[3][3]*b[3][0],a[3][0]*b[0][1]+a[3][1]*b[1][1]+a[3][2]*b[2][1]+a[3][3]*b[3][1],a[3][0]*b[0][2]+a[3][1]*b[1][2]+a[3][2]*b[2][2]+a[3][3]*b[3][2],a[3][0]*b[0][3]+a[3][1]*b[1][3]+a[3][2]*b[2][3]+a[3][3]*b[3][3]]];})"};
      r10[0] = r6;
      r6 = r10;
      r9 = H.begin(r6);
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r6 = r9;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r10;
      }
      if (!(r1)) {
        H.close(r9, false);
      }
      r9 = make20593(r2);
      r0 = 6730746262187.0;
      r9.__workletHash = r0;
      r9.__initData = r6;
      r5.multiplyMatrices = r9;
      r6 = [];
      r10 = {code: "(function subtractMatrices_Pnpm_matrixUtilsTsx7(maybeFlatA,maybeFlatB){let[isAffineMatrixFlat,maybeFlattenMatrix,unflatten]=this.__closure;const isFlatOnStart=isAffineMatrixFlat(maybeFlatA);const a=maybeFlattenMatrix(maybeFlatA);const b=maybeFlattenMatrix(maybeFlatB);const c=a.map(function(_,i){return a[i]-b[i];});return isFlatOnStart?c:unflatten(c);})"};
      r6[0] = r10;
      r6[1] = r8;
      r6[2] = r13;
      r6[3] = r7;
      r10 = H.scope(env);
      r10[0] = r2;
      r10[1] = r2;
      r10[2] = r2;
      r16 = r6;
      r11 = H.begin(r16);
      r6 = r16;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r6 = r11;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r12;
      }
      r15 = void 0;
      if (!(r1)) {
        r12 = r16;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r14 = r11;
        r3 = r14 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r12;
          r1 = r3;
        }
      }
      r10[0] = r15;
      r14 = void 0;
      if (!(r1)) {
        r12 = r16;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r17 = r11;
        r3 = r17 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r12;
          r1 = r3;
        }
      }
      r10[1] = r14;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r16 = step.value; } else { r11 = r16 = void 0; };
        r17 = r11;
        r3 = r17 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r16;
          r1 = r3;
        }
      }
      r10[2] = r12;
      if (!(r1)) {
        H.close(r11, false);
      }
      r10 = make20594(r10);
      r11 = [];
      r11[0] = r15;
      r11[1] = r14;
      r11[2] = r12;
      r10.__closure = r11;
      r0 = 10556552826861.0;
      r10.__workletHash = r0;
      r10.__initData = r6;
      r5.subtractMatrices = r10;
      r6 = [];
      r11 = {code: "(function addMatrices_Pnpm_matrixUtilsTsx8(maybeFlatA,maybeFlatB){let[isAffineMatrixFlat,maybeFlattenMatrix,unflatten]=this.__closure;const isFlatOnStart=isAffineMatrixFlat(maybeFlatA);const a=maybeFlattenMatrix(maybeFlatA);const b=maybeFlattenMatrix(maybeFlatB);const c=a.map(function(_,i){return a[i]+b[i];});return isFlatOnStart?c:unflatten(c);})"};
      r6[0] = r11;
      r6[1] = r8;
      r6[2] = r13;
      r6[3] = r7;
      r11 = H.scope(env);
      r11[0] = r2;
      r11[1] = r2;
      r11[2] = r2;
      r17 = r6;
      r15 = H.begin(r17);
      r6 = r17;
      step = H.next(r15); if (step) { r12 = step.value; } else { r15 = r12 = void 0; };
      r6 = r15;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r12;
      }
      r16 = void 0;
      if (!(r1)) {
        r12 = r17;
        step = H.next(r15); if (step) { r12 = step.value; } else { r15 = r12 = void 0; };
        r14 = r15;
        r3 = r14 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r12;
          r1 = r3;
        }
      }
      r11[0] = r16;
      r14 = void 0;
      if (!(r1)) {
        r12 = r17;
        step = H.next(r15); if (step) { r12 = step.value; } else { r15 = r12 = void 0; };
        r18 = r15;
        r3 = r18 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r12;
          r1 = r3;
        }
      }
      r11[1] = r14;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
        r18 = r15;
        r3 = r18 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r17;
          r1 = r3;
        }
      }
      r11[2] = r12;
      if (!(r1)) {
        H.close(r15, false);
      }
      r15 = make20595(r11);
      r11 = [];
      r11[0] = r16;
      r11[1] = r14;
      r11[2] = r12;
      r15.__closure = r11;
      r0 = 6692620800593.0;
      r15.__workletHash = r0;
      r15.__initData = r6;
      r5.addMatrices = r15;
      r6 = [];
      r11 = {code: "(function scaleMatrix_Pnpm_matrixUtilsTsx9(maybeFlatA,scalar){let[isAffineMatrixFlat,maybeFlattenMatrix,unflatten]=this.__closure;const isFlatOnStart=isAffineMatrixFlat(maybeFlatA);const a=maybeFlattenMatrix(maybeFlatA);const b=a.map(function(x){return x*scalar;});return isFlatOnStart?b:unflatten(b);})"};
      r6[0] = r11;
      r6[1] = r8;
      r6[2] = r13;
      r6[3] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r16 = r6;
      r11 = H.begin(r16);
      r6 = r16;
      step = H.next(r11); if (step) { r8 = step.value; } else { r11 = r8 = void 0; };
      r6 = r11;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r14 = void 0;
      if (!(r1)) {
        r8 = r16;
        step = H.next(r11); if (step) { r8 = step.value; } else { r11 = r8 = void 0; };
        r12 = r11;
        r3 = r12 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r8;
          r1 = r3;
        }
      }
      r7[0] = r14;
      r12 = void 0;
      if (!(r1)) {
        r8 = r16;
        step = H.next(r11); if (step) { r8 = step.value; } else { r11 = r8 = void 0; };
        r17 = r11;
        r3 = r17 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r8;
          r1 = r3;
        }
      }
      r7[1] = r12;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r16 = step.value; } else { r11 = r16 = void 0; };
        r17 = r11;
        r3 = r17 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r16;
          r1 = r3;
        }
      }
      r7[2] = r8;
      if (!(r1)) {
        H.close(r11, false);
      }
      r11 = make20596(r7);
      r7 = [];
      r7[0] = r14;
      r7[1] = r12;
      r7[2] = r8;
      r11.__closure = r7;
      r0 = 16741898956404.0;
      r11.__workletHash = r0;
      r11.__initData = r6;
      r8 = [];
      r6 = {code: "(function getRotationMatrix_Pnpm_matrixUtilsTsx10(angle,axis='z'){const cos=Math.cos(angle);const sin=Math.sin(angle);switch(axis){case'z':return[[cos,sin,0,0],[-sin,cos,0,0],[0,0,1,0],[0,0,0,1]];case'y':return[[cos,0,-sin,0],[0,1,0,0],[sin,0,cos,0],[0,0,0,1]];case'x':return[[1,0,0,0],[0,cos,sin,0],[0,-sin,cos,0],[0,0,0,1]];}})"};
      r8[0] = r6;
      r6 = r8;
      r7 = H.begin(r6);
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r8 = make20597(r2);
      r0 = 12656811347575.0;
      r8.__workletHash = r0;
      r8.__initData = r6;
      r12 = [];
      r6 = {code: "(function norm3d_Pnpm_matrixUtilsTsx11(x,y,z){return Math.sqrt(x*x+y*y+z*z);})"};
      r12[0] = r6;
      r6 = r12;
      r7 = H.begin(r6);
      step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r12;
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r14 = make20598(r2);
      r0 = 1937689488481.0;
      r14.__workletHash = r0;
      r14.__initData = r6;
      r6 = [];
      r7 = {code: "(function transposeMatrix_Pnpm_matrixUtilsTsx12(matrix){let[flatten]=this.__closure;const m=flatten(matrix);return[[m[0],m[4],m[8],m[12]],[m[1],m[5],m[9],m[13]],[m[2],m[6],m[10],m[14]],[m[3],m[7],m[11],m[15]]];})"};
      r6[0] = r7;
      r6[1] = r4;
      r7 = H.scope(env);
      r7[0] = r2;
      r17 = r6;
      r12 = H.begin(r17);
      r6 = r17;
      step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
      r6 = r12;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r16;
      }
      r16 = void 0;
      if (!(r1)) {
        step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
        r18 = r12;
        r3 = r18 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r17;
          r1 = r3;
        }
      }
      r7[0] = r16;
      if (!(r1)) {
        H.close(r12, false);
      }
      r7 = make20599(r7);
      r12 = [];
      r12[0] = r16;
      r7.__closure = r12;
      r0 = 17065680609896.0;
      r7.__workletHash = r0;
      r7.__initData = r6;
      r6 = [];
      r12 = {code: "(function assertVectorsHaveEqualLengths_Pnpm_matrixUtilsTsx13(a,b){let[__DEV__]=this.__closure;if(__DEV__&&a.length!==b.length){throw new Error(\"[Reanimated] Cannot calculate inner product of two vectors of different lengths. Length of \"+a.toString()+\" is \"+a.length+\" and length of \"+b.toString()+\" is \"+b.length+\".\");}})"};
      r6[0] = r12;
      r1 = false;
      r6[1] = r1;
      r12 = H.scope(env);
      r12[0] = r2;
      r18 = r6;
      r16 = H.begin(r18);
      r6 = r18;
      step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
      r6 = r16;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r17;
      }
      r17 = void 0;
      if (!(r1)) {
        step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
        r19 = r16;
        r3 = r19 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r18;
          r1 = r3;
        }
      }
      r12[0] = r17;
      if (!(r1)) {
        H.close(r16, false);
      }
      r16 = make20600(r12);
      r12 = [];
      r12[0] = r17;
      r16.__closure = r12;
      r0 = 4121485237480.0;
      r16.__workletHash = r0;
      r16.__initData = r6;
      r6 = [];
      r12 = {code: "(function innerProduct_Pnpm_matrixUtilsTsx14(a,b){let[assertVectorsHaveEqualLengths]=this.__closure;assertVectorsHaveEqualLengths(a,b);return a.reduce(function(acc,_,i){return acc+a[i]*b[i];},0);})"};
      r6[0] = r12;
      r6[1] = r16;
      r12 = H.scope(env);
      r12[0] = r2;
      r19 = r6;
      r17 = H.begin(r19);
      r6 = r19;
      step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
      r6 = r17;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r18;
      }
      r18 = void 0;
      if (!(r1)) {
        step = H.next(r17); if (step) { r19 = step.value; } else { r17 = r19 = void 0; };
        r20 = r17;
        r3 = r20 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r19;
          r1 = r3;
        }
      }
      r12[0] = r18;
      if (!(r1)) {
        H.close(r17, false);
      }
      r12 = make20601(r12);
      r17 = [];
      r17[0] = r18;
      r12.__closure = r17;
      r0 = 6402058169246.0;
      r12.__workletHash = r0;
      r12.__initData = r6;
      r6 = [];
      r17 = {code: "(function projection_Pnpm_matrixUtilsTsx15(u,a){let[assertVectorsHaveEqualLengths,innerProduct]=this.__closure;assertVectorsHaveEqualLengths(u,a);const s=innerProduct(u,a)/innerProduct(u,u);return u.map(function(e){return e*s;});})"};
      r6[0] = r17;
      r6[1] = r16;
      r6[2] = r12;
      r17 = H.scope(env);
      r17[0] = r2;
      r17[1] = r2;
      r21 = r6;
      r18 = H.begin(r21);
      r6 = r21;
      step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
      r6 = r18;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r19;
      }
      r20 = void 0;
      if (!(r1)) {
        r19 = r21;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r22 = r18;
        r3 = r22 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r19;
          r1 = r3;
        }
      }
      r17[0] = r20;
      r19 = void 0;
      if (!(r1)) {
        step = H.next(r18); if (step) { r21 = step.value; } else { r18 = r21 = void 0; };
        r22 = r18;
        r3 = r22 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r21;
          r1 = r3;
        }
      }
      r17[1] = r19;
      if (!(r1)) {
        H.close(r18, false);
      }
      r17 = make20602(r17);
      r18 = [];
      r18[0] = r20;
      r18[1] = r19;
      r17.__closure = r18;
      r0 = 8489801458972.0;
      r17.__workletHash = r0;
      r17.__initData = r6;
      r6 = [];
      r18 = {code: "(function subtractVectors_Pnpm_matrixUtilsTsx16(a,b){let[assertVectorsHaveEqualLengths]=this.__closure;assertVectorsHaveEqualLengths(a,b);return a.map(function(_,i){return a[i]-b[i];});})"};
      r6[0] = r18;
      r6[1] = r16;
      r16 = H.scope(env);
      r16[0] = r2;
      r20 = r6;
      r18 = H.begin(r20);
      r6 = r20;
      step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
      r6 = r18;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r19;
      }
      r19 = void 0;
      if (!(r1)) {
        step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
        r21 = r18;
        r3 = r21 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r20;
          r1 = r3;
        }
      }
      r16[0] = r19;
      if (!(r1)) {
        H.close(r18, false);
      }
      r18 = make20603(r16);
      r16 = [];
      r16[0] = r19;
      r18.__closure = r16;
      r0 = 1663683837815.0;
      r18.__workletHash = r0;
      r18.__initData = r6;
      r19 = [];
      r6 = {code: "(function scaleVector_Pnpm_matrixUtilsTsx17(u,a){return u.map(function(e){return e*a;});})"};
      r19[0] = r6;
      r6 = r19;
      r16 = H.begin(r6);
      step = H.next(r16); if (step) { r19 = step.value; } else { r16 = r19 = void 0; };
      r6 = r16;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r19;
      }
      if (!(r1)) {
        H.close(r16, false);
      }
      r16 = make20604(r2);
      r0 = 6105665414148.0;
      r16.__workletHash = r0;
      r16.__initData = r6;
      r6 = [];
      r19 = {code: "(function gramSchmidtAlgorithm_Pnpm_matrixUtilsTsx18(matrix){let[subtractVectors,projection,scaleVector,innerProduct,transposeMatrix]=this.__closure;const[a0,a1,a2,a3]=matrix;const u0=a0;const u1=subtractVectors(a1,projection(u0,a1));const u2=subtractVectors(subtractVectors(a2,projection(u0,a2)),projection(u1,a2));const u3=subtractVectors(subtractVectors(subtractVectors(a3,projection(u0,a3)),projection(u1,a3)),projection(u2,a3));const[e0,e1,e2,e3]=[u0,u1,u2,u3].map(function(u){return scaleVector(u,1/Math.sqrt(innerProduct(u,u)));});const rotationMatrix=[[e0[0],e1[0],e2[0],e3[0]],[e0[1],e1[1],e2[1],e3[1]],[e0[2],e1[2],e2[2],e3[2]],[e0[3],e1[3],e2[3],e3[3]]];const skewMatrix=[[innerProduct(e0,a0),innerProduct(e0,a1),innerProduct(e0,a2),innerProduct(e0,a3)],[0,innerProduct(e1,a1),innerProduct(e1,a2),innerProduct(e1,a3)],[0,0,innerProduct(e2,a2),innerProduct(e2,a3)],[0,0,0,innerProduct(e3,a3)]];return{rotationMatrix:transposeMatrix(rotationMatrix),skewMatrix:transposeMatrix(skewMatrix)};})"};
      r6[0] = r19;
      r6[1] = r18;
      r6[2] = r17;
      r6[3] = r16;
      r6[4] = r12;
      r6[5] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r7[3] = r2;
      r7[4] = r2;
      r21 = r6;
      r16 = H.begin(r21);
      r6 = r21;
      step = H.next(r16); if (step) { r12 = step.value; } else { r16 = r12 = void 0; };
      r6 = r16;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r12;
      }
      r20 = void 0;
      if (!(r1)) {
        r12 = r21;
        step = H.next(r16); if (step) { r12 = step.value; } else { r16 = r12 = void 0; };
        r17 = r16;
        r3 = r17 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r12;
          r1 = r3;
        }
      }
      r7[0] = r20;
      r19 = void 0;
      if (!(r1)) {
        r12 = r21;
        step = H.next(r16); if (step) { r12 = step.value; } else { r16 = r12 = void 0; };
        r17 = r16;
        r3 = r17 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r12;
          r1 = r3;
        }
      }
      r7[1] = r19;
      r18 = void 0;
      if (!(r1)) {
        r12 = r21;
        step = H.next(r16); if (step) { r12 = step.value; } else { r16 = r12 = void 0; };
        r17 = r16;
        r3 = r17 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r12;
          r1 = r3;
        }
      }
      r7[2] = r18;
      r17 = void 0;
      if (!(r1)) {
        r12 = r21;
        step = H.next(r16); if (step) { r12 = step.value; } else { r16 = r12 = void 0; };
        r22 = r16;
        r3 = r22 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r12;
          r1 = r3;
        }
      }
      r7[3] = r17;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r16); if (step) { r21 = step.value; } else { r16 = r21 = void 0; };
        r22 = r16;
        r3 = r22 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r21;
          r1 = r3;
        }
      }
      r7[4] = r12;
      if (!(r1)) {
        H.close(r16, false);
      }
      r16 = make20605(r7);
      r7 = [];
      r7[0] = r20;
      r7[1] = r19;
      r7[2] = r18;
      r7[3] = r17;
      r7[4] = r12;
      r16.__closure = r7;
      r0 = 2858953883362.0;
      r16.__workletHash = r0;
      r16.__initData = r6;
      r12 = [];
      r6 = {code: "(function determinant3x3_Pnpm_matrixUtilsTsx19(m){return m[0]*(m[5]*m[10]-m[6]*m[9])-m[1]*(m[4]*m[10]-m[6]*m[8])+m[2]*(m[4]*m[9]-m[5]*m[8]);})"};
      r12[0] = r6;
      r6 = r12;
      r7 = H.begin(r6);
      step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r12;
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r12 = make20606(r2);
      r0 = 7781158600340.0;
      r12.__workletHash = r0;
      r12.__initData = r6;
      r7 = [];
      r6 = {code: "(function extractPerspective_Pnpm_matrixUtilsTsx20(m){let[determinant3x3]=this.__closure;if(m[3]===0&&m[7]===0&&m[11]===0){return undefined;}const determinant=determinant3x3(m);const x=(m[3]*(m[5]*m[10]-m[6]*m[9])+m[7]*(m[2]*m[9]-m[1]*m[10])+m[11]*(m[1]*m[6]-m[2]*m[5]))/determinant;const y=(m[3]*(m[6]*m[8]-m[4]*m[10])+m[7]*(m[0]*m[10]-m[2]*m[8])+m[11]*(m[2]*m[4]-m[0]*m[6]))/determinant;const z=(m[3]*(m[4]*m[9]-m[5]*m[8])+m[7]*(m[1]*m[8]-m[0]*m[9])+m[11]*(m[0]*m[5]-m[1]*m[4]))/determinant;return[x,y,z,1-m[12]*x-m[13]*y-m[14]*z];})"};
      r7[0] = r6;
      r7[1] = r12;
      r6 = H.scope(env);
      r6[0] = r2;
      r19 = r7;
      r17 = H.begin(r19);
      r7 = r19;
      step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
      r7 = r17;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r18;
      }
      r18 = void 0;
      if (!(r1)) {
        step = H.next(r17); if (step) { r19 = step.value; } else { r17 = r19 = void 0; };
        r20 = r17;
        r3 = r20 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r19;
          r1 = r3;
        }
      }
      r6[0] = r18;
      if (!(r1)) {
        H.close(r17, false);
      }
      r6 = make20607(r6);
      r17 = [];
      r17[0] = r18;
      r6.__closure = r17;
      r0 = 6222259910762.0;
      r6.__workletHash = r0;
      r6.__initData = r7;
      r7 = [];
      r17 = {code: "(function decomposeMatrix_Pnpm_matrixUtilsTsx21(unknownTypeMatrix){let[maybeFlattenMatrix,norm3d,determinant3x3,gramSchmidtAlgorithm,extractPerspective]=this.__closure;const input=maybeFlattenMatrix(unknownTypeMatrix);if(input[15]===0){throw new Error('[Reanimated] Invalid transform matrix.');}const matrix=input.map(function(value){return value/input[15];});const translationMatrix=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[matrix[12],matrix[13],matrix[14],1]];const scales=[matrix[15]*norm3d(matrix[0],matrix[4],matrix[8]),matrix[15]*norm3d(matrix[1],matrix[5],matrix[9]),matrix[15]*norm3d(matrix[2],matrix[6],matrix[10])];if(determinant3x3(matrix)<0){const diagonal=[matrix[0],matrix[5],matrix[10]].map(function(value,axis){return value/scales[axis];});const axis=diagonal.indexOf(Math.min(...diagonal));scales[axis]=-scales[axis];}const[sx,sy,sz]=scales;const scaleMatrix=[[sx,0,0,0],[0,sy,0,0],[0,0,sz,0],[0,0,0,1]];const rotationAndSkewMatrix=[[matrix[0]/sx,matrix[1]/sx,matrix[2]/sx,0],[matrix[4]/sy,matrix[5]/sy,matrix[6]/sy,0],[matrix[8]/sz,matrix[9]/sz,matrix[10]/sz,0],[0,0,0,1]];const{rotationMatrix:rotationMatrix,skewMatrix:skewMatrix}=gramSchmidtAlgorithm(rotationAndSkewMatrix);return{translationMatrix:translationMatrix,scaleMatrix:scaleMatrix,rotationMatrix:rotationMatrix,skewMatrix:skewMatrix,perspective:extractPerspective(matrix)};})"};
      r7[0] = r17;
      r7[1] = r13;
      r7[2] = r14;
      r7[3] = r12;
      r7[4] = r16;
      r7[5] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r6[1] = r2;
      r6[2] = r2;
      r6[3] = r2;
      r6[4] = r2;
      r22 = r7;
      r16 = H.begin(r22);
      r7 = r22;
      step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
      r7 = r16;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r17;
      }
      r21 = void 0;
      if (!(r1)) {
        r17 = r22;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r17;
          r1 = r3;
        }
      }
      r6[0] = r21;
      r20 = void 0;
      if (!(r1)) {
        r17 = r22;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r17;
          r1 = r3;
        }
      }
      r6[1] = r20;
      r19 = void 0;
      if (!(r1)) {
        r17 = r22;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r17;
          r1 = r3;
        }
      }
      r6[2] = r19;
      r18 = void 0;
      if (!(r1)) {
        r17 = r22;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r23 = r16;
        r3 = r23 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r17;
          r1 = r3;
        }
      }
      r6[3] = r18;
      r17 = void 0;
      if (!(r1)) {
        step = H.next(r16); if (step) { r22 = step.value; } else { r16 = r22 = void 0; };
        r23 = r16;
        r3 = r23 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r22;
          r1 = r3;
        }
      }
      r6[4] = r17;
      if (!(r1)) {
        H.close(r16, false);
      }
      r6 = make20608(r6);
      r16 = [];
      r16[0] = r21;
      r16[1] = r20;
      r16[2] = r19;
      r16[3] = r18;
      r16[4] = r17;
      r6.__closure = r16;
      r0 = 4864553810894.0;
      r6.__workletHash = r0;
      r6.__initData = r7;
      r5.decomposeMatrix = r6;
      r7 = [];
      r16 = {code: "(function decomposeMatrixIntoMatricesAndAngles_Pnpm_matrixUtilsTsx22(matrix){let[decomposeMatrix]=this.__closure;const{scaleMatrix:scaleMatrix,rotationMatrix:rotationMatrix,translationMatrix:translationMatrix,skewMatrix:skewMatrix,perspective:perspective}=decomposeMatrix(matrix);const sinRy=-rotationMatrix[0][2];const ry=Math.asin(sinRy);let rx;let rz;if(sinRy===1||sinRy===-1){rz=0;rx=Math.atan2(-rotationMatrix[2][1],rotationMatrix[1][1]);}else{rz=Math.atan2(rotationMatrix[0][1],rotationMatrix[0][0]);rx=Math.atan2(rotationMatrix[1][2],rotationMatrix[2][2]);}return{scaleMatrix:scaleMatrix,rotationMatrix:rotationMatrix,translationMatrix:translationMatrix,skewMatrix:skewMatrix,perspective:perspective,rx:rx||0,ry:ry||0,rz:rz||0};})"};
      r7[0] = r16;
      r7[1] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r18 = r7;
      r16 = H.begin(r18);
      r7 = r18;
      step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
      r7 = r16;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r17;
      }
      r17 = void 0;
      if (!(r1)) {
        step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
        r19 = r16;
        r3 = r19 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r18;
          r1 = r3;
        }
      }
      r6[0] = r17;
      if (!(r1)) {
        H.close(r16, false);
      }
      r6 = make20609(r6);
      r16 = [];
      r16[0] = r17;
      r6.__closure = r16;
      r0 = 7099497303707.0;
      r6.__workletHash = r0;
      r6.__initData = r7;
      r5.decomposeMatrixIntoMatricesAndAngles = r6;
      r7 = [];
      r16 = {code: "(function applyProgressToMatrix_Pnpm_matrixUtilsTsx23(progress,a,b){let[addMatrices,scaleMatrix,subtractMatrices]=this.__closure;return addMatrices(a,scaleMatrix(subtractMatrices(b,a),progress));})"};
      r7[0] = r16;
      r7[1] = r15;
      r7[2] = r11;
      r7[3] = r10;
      r10 = H.scope(env);
      r10[0] = r2;
      r10[1] = r2;
      r10[2] = r2;
      r18 = r7;
      r11 = H.begin(r18);
      r7 = r18;
      step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
      r7 = r11;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r15;
      }
      r17 = void 0;
      if (!(r1)) {
        r15 = r18;
        step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
        r16 = r11;
        r3 = r16 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r15;
          r1 = r3;
        }
      }
      r10[0] = r17;
      r16 = void 0;
      if (!(r1)) {
        r15 = r18;
        step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
        r19 = r11;
        r3 = r19 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r15;
          r1 = r3;
        }
      }
      r10[1] = r16;
      r15 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r18 = step.value; } else { r11 = r18 = void 0; };
        r19 = r11;
        r3 = r19 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r18;
          r1 = r3;
        }
      }
      r10[2] = r15;
      if (!(r1)) {
        H.close(r11, false);
      }
      r10 = make20610(r10);
      r11 = [];
      r11[0] = r17;
      r11[1] = r16;
      r11[2] = r15;
      r10.__closure = r11;
      r0 = 14296226004482.0;
      r10.__workletHash = r0;
      r10.__initData = r7;
      r15 = [];
      r7 = {code: "(function applyProgressToNumber_Pnpm_matrixUtilsTsx24(progress,a,b){return a+progress*(b-a);})"};
      r15[0] = r7;
      r11 = r15;
      r7 = H.begin(r11);
      step = H.next(r7); if (step) { r15 = step.value; } else { r7 = r15 = void 0; };
      r11 = r7;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r15;
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = make20611(r2);
      r0 = 3003035204025.0;
      r7.__workletHash = r0;
      r7.__initData = r11;
      r11 = [];
      r15 = {code: "(function canDecomposeMatrix_Pnpm_matrixUtilsTsx25(matrix){let[norm3d,determinant3x3]=this.__closure;const scale=norm3d(matrix[0],matrix[1],matrix[2])*norm3d(matrix[4],matrix[5],matrix[6])*norm3d(matrix[8],matrix[9],matrix[10]);const determinant=determinant3x3(matrix)/scale;return matrix[15]!==0&&Number.isFinite(determinant)&&Math.abs(determinant)>8*Number.EPSILON;})"};
      r11[0] = r15;
      r11[1] = r14;
      r11[2] = r12;
      r12 = H.scope(env);
      r12[0] = r2;
      r12[1] = r2;
      r17 = r11;
      r14 = H.begin(r17);
      r11 = r17;
      step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
      r11 = r14;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r15;
      }
      r16 = void 0;
      if (!(r1)) {
        r15 = r17;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r18 = r14;
        r3 = r18 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r15;
          r1 = r3;
        }
      }
      r12[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        step = H.next(r14); if (step) { r17 = step.value; } else { r14 = r17 = void 0; };
        r18 = r14;
        r3 = r18 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r17;
          r1 = r3;
        }
      }
      r12[1] = r15;
      if (!(r1)) {
        H.close(r14, false);
      }
      r12 = make20612(r12);
      r14 = [];
      r14[0] = r16;
      r14[1] = r15;
      r12.__closure = r14;
      r0 = 3733922484861.0;
      r12.__workletHash = r0;
      r12.__initData = r11;
      r11 = [];
      r14 = {code: "(function prepareMatrixInterpolation_Pnpm_matrixUtilsTsx26(from,to){let[maybeFlattenMatrix,canDecomposeMatrix,decomposeMatrixIntoMatricesAndAngles]=this.__closure;const start=[...maybeFlattenMatrix(from)];const stop=[...maybeFlattenMatrix(to)];if(!canDecomposeMatrix(start)||!canDecomposeMatrix(stop)){return{start:start,stop:stop};}return{start:start,stop:stop,decomposed:[decomposeMatrixIntoMatricesAndAngles(start),decomposeMatrixIntoMatricesAndAngles(stop)]};})"};
      r11[0] = r14;
      r11[1] = r13;
      r11[2] = r12;
      r11[3] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r6[1] = r2;
      r6[2] = r2;
      r16 = r11;
      r12 = H.begin(r16);
      r11 = r16;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r11 = r12;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r13;
      }
      r15 = void 0;
      if (!(r1)) {
        r13 = r16;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r14 = r12;
        r3 = r14 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r13;
          r1 = r3;
        }
      }
      r6[0] = r15;
      r14 = void 0;
      if (!(r1)) {
        r13 = r16;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r17 = r12;
        r3 = r17 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r13;
          r1 = r3;
        }
      }
      r6[1] = r14;
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
        r17 = r12;
        r3 = r17 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r16;
          r1 = r3;
        }
      }
      r6[2] = r13;
      if (!(r1)) {
        H.close(r12, false);
      }
      r6 = make20613(r6);
      r12 = [];
      r12[0] = r15;
      r12[1] = r14;
      r12[2] = r13;
      r6.__closure = r12;
      r0 = 10686569618200.0;
      r6.__workletHash = r0;
      r6.__initData = r11;
      r5.prepareMatrixInterpolation = r6;
      r6 = [];
      r11 = {code: "(function interpolateDecomposedMatrix_Pnpm_matrixUtilsTsx27(progress,start,stop){let[applyProgressToMatrix,multiplyMatrices,getRotationMatrix,applyProgressToNumber,flatten]=this.__closure;const translation=applyProgressToMatrix(progress,start.translationMatrix,stop.translationMatrix);const scale=applyProgressToMatrix(progress,start.scaleMatrix,stop.scaleMatrix);const skew=applyProgressToMatrix(progress,start.skewMatrix,stop.skewMatrix);const rotation=multiplyMatrices(getRotationMatrix(applyProgressToNumber(progress,start.rx,stop.rx),'x'),multiplyMatrices(getRotationMatrix(applyProgressToNumber(progress,start.ry,stop.ry),'y'),getRotationMatrix(applyProgressToNumber(progress,start.rz,stop.rz),'z')));const matrix=multiplyMatrices(multiplyMatrices(scale,multiplyMatrices(skew,rotation)),translation);if(start.perspective||stop.perspective){var _start$perspective,_stop$perspective;const from=(_start$perspective=start.perspective)!==null&&_start$perspective!==void 0?_start$perspective:[0,0,0,1];const to=(_stop$perspective=stop.perspective)!==null&&_stop$perspective!==void 0?_stop$perspective:[0,0,0,1];const perspective=from.map(function(value,i){return applyProgressToNumber(progress,value,to[i]);});for(const row of matrix){row[3]=row[0]*perspective[0]+row[1]*perspective[1]+row[2]*perspective[2]+row[3]*perspective[3];}}return flatten(matrix);})"};
      r6[0] = r11;
      r6[1] = r10;
      r6[2] = r9;
      r6[3] = r8;
      r6[4] = r7;
      r6[5] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r14 = r6;
      r8 = H.begin(r14);
      r6 = r14;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r6 = r8;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r9;
      }
      r13 = void 0;
      if (!(r1)) {
        r9 = r14;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r9;
          r1 = r3;
        }
      }
      r4[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        r9 = r14;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r9;
          r1 = r3;
        }
      }
      r4[1] = r12;
      r11 = void 0;
      if (!(r1)) {
        r9 = r14;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r9;
          r1 = r3;
        }
      }
      r4[2] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r14;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r15 = r8;
        r3 = r15 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[3] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r14 = step.value; } else { r8 = r14 = void 0; };
        r15 = r8;
        r3 = r15 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r14;
          r1 = r3;
        }
      }
      r4[4] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make20614(r4);
      r8 = [];
      r8[0] = r13;
      r8[1] = r12;
      r8[2] = r11;
      r8[3] = r10;
      r8[4] = r9;
      r4.__closure = r8;
      r0 = 17560015188744.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.interpolateDecomposedMatrix = r4;
      r6 = [];
      r8 = {code: "(function interpolateMatrix_Pnpm_matrixUtilsTsx28(progress,interpolation){let[applyProgressToNumber,interpolateDecomposedMatrix]=this.__closure;const{start:start,stop:stop,decomposed:decomposed}=interpolation;if(progress===0){return start;}if(progress===1){return stop;}if(!decomposed){return start.map(function(value,i){return applyProgressToNumber(progress,value,stop[i]);});}return interpolateDecomposedMatrix(progress,decomposed[0],decomposed[1]);})"};
      r6[0] = r8;
      r6[1] = r7;
      r6[2] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r10 = r6;
      r7 = H.begin(r10);
      r6 = r10;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r9 = void 0;
      if (!(r1)) {
        r8 = r10;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r11 = r7;
        r3 = r11 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[0] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r11 = r7;
        r3 = r11 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r10;
          r1 = r3;
        }
      }
      r4[1] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20615(r4);
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      r4.__closure = r7;
      r0 = 5526711094826.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.interpolateMatrix = r4;
      return r2;
    }, env);
  }

  // F20588 · isAffineMatrixFlat
  function make20588(env) {
    return H.capture(function isAffineMatrixFlat(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r2 = globalThis;
      r3 = H.globalValue("Array");
      r2 = r3.isArray;
      r2 = Reflect.apply(r2, r3, [r5]);
      if (r2) {
        r3 = r5.length;
        r0 = 16;
        r2 = r3 === r0;
      }
      if (r2) {
        r4 = r5.every;
        r1 = void 0;
        r3 = make30930(r1);
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      return r2;
    }, env);
  }

  // F20589 · isAffineMatrix
  function make20589(env) {
    return H.capture(function isAffineMatrix(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r2 = globalThis;
      r3 = H.globalValue("Array");
      r2 = r3.isArray;
      r2 = Reflect.apply(r2, r3, [r5]);
      if (r2) {
        r3 = r5.length;
        r0 = 4;
        r2 = r3 === r0;
      }
      if (r2) {
        r4 = r5.every;
        r1 = void 0;
        r3 = make30931(r1);
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      return r2;
    }, env);
  }

  // F20590 · flatten
  function make20590(env) {
    return H.capture(function flatten(arg1) {
      "use strict";
      const get_flat = arg1.flat;
      return Reflect.apply(get_flat, arg1, []);
    }, env);
  }

  // F20591 · unflatten
  function make20591(env) {
    return H.capture(function unflatten(arg1) {
      "use strict";
      const value = arg1[0];
      const value2 = [];
      value2[0] = value;
      const value3 = arg1[1];
      value2[1] = value3;
      const value4 = arg1[2];
      value2[2] = value4;
      const value5 = arg1[3];
      value2[3] = value5;
      const value6 = [];
      value6[0] = value2;
      const value7 = arg1[4];
      const value8 = [];
      value8[0] = value7;
      const value9 = arg1[5];
      value8[1] = value9;
      const value10 = arg1[6];
      value8[2] = value10;
      const value11 = arg1[7];
      value8[3] = value11;
      value6[1] = value8;
      const value12 = arg1[8];
      const value13 = [];
      value13[0] = value12;
      const value14 = arg1[9];
      value13[1] = value14;
      const value15 = arg1[10];
      value13[2] = value15;
      const value16 = arg1[11];
      value13[3] = value16;
      value6[2] = value13;
      const value17 = arg1[12];
      const value18 = [];
      value18[0] = value17;
      const value19 = arg1[13];
      value18[1] = value19;
      const value20 = arg1[14];
      value18[2] = value20;
      const value21 = arg1[15];
      value18[3] = value21;
      value6[3] = value18;
      return value6;
    }, env);
  }

  // F20592 · maybeFlattenMatrix
  function make20592(env) {
    return H.capture(function maybeFlattenMatrix(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arg1;
      r1 = r2[0];
      r0 = void 0;
      r4 = Reflect.apply(r1, r0, [r3]);
      r1 = r3;
      if (r4) {
        r2 = r2[1];
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F20593 · multiplyMatrices
  function make20593(env) {
    return H.capture(function multiplyMatrices(arg1, arg2) {
      "use strict";
      const value = arg1[0];
      const value2 = value[0];
      const value3 = arg2[0];
      const value4 = value3[0];
      const value5 = value2 * value4;
      const value6 = arg1[0];
      const value7 = value6[1];
      const value8 = arg2[1];
      const value9 = value8[0];
      const value10 = value7 * value9;
      const value11 = value5 + value10;
      const value12 = arg1[0];
      const value13 = value12[2];
      const value14 = arg2[2];
      const value15 = value14[0];
      const value16 = value13 * value15;
      const value17 = value11 + value16;
      const value18 = arg1[0];
      const value19 = value18[3];
      const value20 = arg2[3];
      const value21 = value20[0];
      const value22 = value19 * value21;
      const value23 = value17 + value22;
      const value24 = [];
      value24[0] = value23;
      const value25 = arg1[0];
      const value26 = value25[0];
      const value27 = arg2[0];
      const value28 = value27[1];
      const value29 = value26 * value28;
      const value30 = arg1[0];
      const value31 = value30[1];
      const value32 = arg2[1];
      const value33 = value32[1];
      const value34 = value31 * value33;
      const value35 = value29 + value34;
      const value36 = arg1[0];
      const value37 = value36[2];
      const value38 = arg2[2];
      const value39 = value38[1];
      const value40 = value37 * value39;
      const value41 = value35 + value40;
      const value42 = arg1[0];
      const value43 = value42[3];
      const value44 = arg2[3];
      const value45 = value44[1];
      const value46 = value43 * value45;
      const value47 = value41 + value46;
      value24[1] = value47;
      const value48 = arg1[0];
      const value49 = value48[0];
      const value50 = arg2[0];
      const value51 = value50[2];
      const value52 = value49 * value51;
      const value53 = arg1[0];
      const value54 = value53[1];
      const value55 = arg2[1];
      const value56 = value55[2];
      const value57 = value54 * value56;
      const value58 = value52 + value57;
      const value59 = arg1[0];
      const value60 = value59[2];
      const value61 = arg2[2];
      const value62 = value61[2];
      const value63 = value60 * value62;
      const value64 = value58 + value63;
      const value65 = arg1[0];
      const value66 = value65[3];
      const value67 = arg2[3];
      const value68 = value67[2];
      const value69 = value66 * value68;
      const value70 = value64 + value69;
      value24[2] = value70;
      const value71 = arg1[0];
      const value72 = value71[0];
      const value73 = arg2[0];
      const value74 = value73[3];
      const value75 = value72 * value74;
      const value76 = arg1[0];
      const value77 = value76[1];
      const value78 = arg2[1];
      const value79 = value78[3];
      const value80 = value77 * value79;
      const value81 = value75 + value80;
      const value82 = arg1[0];
      const value83 = value82[2];
      const value84 = arg2[2];
      const value85 = value84[3];
      const value86 = value83 * value85;
      const value87 = value81 + value86;
      const value88 = arg1[0];
      const value89 = value88[3];
      const value90 = arg2[3];
      const value91 = value90[3];
      const value92 = value89 * value91;
      const value93 = value87 + value92;
      value24[3] = value93;
      const value94 = [];
      value94[0] = value24;
      const value95 = arg1[1];
      const value96 = value95[0];
      const value97 = arg2[0];
      const value98 = value97[0];
      const value99 = value96 * value98;
      const value100 = arg1[1];
      const value101 = value100[1];
      const value102 = arg2[1];
      const value103 = value102[0];
      const value104 = value101 * value103;
      const value105 = value99 + value104;
      const value106 = arg1[1];
      const value107 = value106[2];
      const value108 = arg2[2];
      const value109 = value108[0];
      const value110 = value107 * value109;
      const value111 = value105 + value110;
      const value112 = arg1[1];
      const value113 = value112[3];
      const value114 = arg2[3];
      const value115 = value114[0];
      const value116 = value113 * value115;
      const value117 = value111 + value116;
      const value118 = [];
      value118[0] = value117;
      const value119 = arg1[1];
      const value120 = value119[0];
      const value121 = arg2[0];
      const value122 = value121[1];
      const value123 = value120 * value122;
      const value124 = arg1[1];
      const value125 = value124[1];
      const value126 = arg2[1];
      const value127 = value126[1];
      const value128 = value125 * value127;
      const value129 = value123 + value128;
      const value130 = arg1[1];
      const value131 = value130[2];
      const value132 = arg2[2];
      const value133 = value132[1];
      const value134 = value131 * value133;
      const value135 = value129 + value134;
      const value136 = arg1[1];
      const value137 = value136[3];
      const value138 = arg2[3];
      const value139 = value138[1];
      const value140 = value137 * value139;
      const value141 = value135 + value140;
      value118[1] = value141;
      const value142 = arg1[1];
      const value143 = value142[0];
      const value144 = arg2[0];
      const value145 = value144[2];
      const value146 = value143 * value145;
      const value147 = arg1[1];
      const value148 = value147[1];
      const value149 = arg2[1];
      const value150 = value149[2];
      const value151 = value148 * value150;
      const value152 = value146 + value151;
      const value153 = arg1[1];
      const value154 = value153[2];
      const value155 = arg2[2];
      const value156 = value155[2];
      const value157 = value154 * value156;
      const value158 = value152 + value157;
      const value159 = arg1[1];
      const value160 = value159[3];
      const value161 = arg2[3];
      const value162 = value161[2];
      const value163 = value160 * value162;
      const value164 = value158 + value163;
      value118[2] = value164;
      const value165 = arg1[1];
      const value166 = value165[0];
      const value167 = arg2[0];
      const value168 = value167[3];
      const value169 = value166 * value168;
      const value170 = arg1[1];
      const value171 = value170[1];
      const value172 = arg2[1];
      const value173 = value172[3];
      const value174 = value171 * value173;
      const value175 = value169 + value174;
      const value176 = arg1[1];
      const value177 = value176[2];
      const value178 = arg2[2];
      const value179 = value178[3];
      const value180 = value177 * value179;
      const value181 = value175 + value180;
      const value182 = arg1[1];
      const value183 = value182[3];
      const value184 = arg2[3];
      const value185 = value184[3];
      const value186 = value183 * value185;
      const value187 = value181 + value186;
      value118[3] = value187;
      value94[1] = value118;
      const value188 = arg1[2];
      const value189 = value188[0];
      const value190 = arg2[0];
      const value191 = value190[0];
      const value192 = value189 * value191;
      const value193 = arg1[2];
      const value194 = value193[1];
      const value195 = arg2[1];
      const value196 = value195[0];
      const value197 = value194 * value196;
      const value198 = value192 + value197;
      const value199 = arg1[2];
      const value200 = value199[2];
      const value201 = arg2[2];
      const value202 = value201[0];
      const value203 = value200 * value202;
      const value204 = value198 + value203;
      const value205 = arg1[2];
      const value206 = value205[3];
      const value207 = arg2[3];
      const value208 = value207[0];
      const value209 = value206 * value208;
      const value210 = value204 + value209;
      const value211 = [];
      value211[0] = value210;
      const value212 = arg1[2];
      const value213 = value212[0];
      const value214 = arg2[0];
      const value215 = value214[1];
      const value216 = value213 * value215;
      const value217 = arg1[2];
      const value218 = value217[1];
      const value219 = arg2[1];
      const value220 = value219[1];
      const value221 = value218 * value220;
      const value222 = value216 + value221;
      const value223 = arg1[2];
      const value224 = value223[2];
      const value225 = arg2[2];
      const value226 = value225[1];
      const value227 = value224 * value226;
      const value228 = value222 + value227;
      const value229 = arg1[2];
      const value230 = value229[3];
      const value231 = arg2[3];
      const value232 = value231[1];
      const value233 = value230 * value232;
      const value234 = value228 + value233;
      value211[1] = value234;
      const value235 = arg1[2];
      const value236 = value235[0];
      const value237 = arg2[0];
      const value238 = value237[2];
      const value239 = value236 * value238;
      const value240 = arg1[2];
      const value241 = value240[1];
      const value242 = arg2[1];
      const value243 = value242[2];
      const value244 = value241 * value243;
      const value245 = value239 + value244;
      const value246 = arg1[2];
      const value247 = value246[2];
      const value248 = arg2[2];
      const value249 = value248[2];
      const value250 = value247 * value249;
      const value251 = value245 + value250;
      const value252 = arg1[2];
      const value253 = value252[3];
      const value254 = arg2[3];
      const value255 = value254[2];
      const value256 = value253 * value255;
      const value257 = value251 + value256;
      value211[2] = value257;
      const value258 = arg1[2];
      const value259 = value258[0];
      const value260 = arg2[0];
      const value261 = value260[3];
      const value262 = value259 * value261;
      const value263 = arg1[2];
      const value264 = value263[1];
      const value265 = arg2[1];
      const value266 = value265[3];
      const value267 = value264 * value266;
      const value268 = value262 + value267;
      const value269 = arg1[2];
      const value270 = value269[2];
      const value271 = arg2[2];
      const value272 = value271[3];
      const value273 = value270 * value272;
      const value274 = value268 + value273;
      const value275 = arg1[2];
      const value276 = value275[3];
      const value277 = arg2[3];
      const value278 = value277[3];
      const value279 = value276 * value278;
      const value280 = value274 + value279;
      value211[3] = value280;
      value94[2] = value211;
      const value281 = arg1[3];
      const value282 = value281[0];
      const value283 = arg2[0];
      const value284 = value283[0];
      const value285 = value282 * value284;
      const value286 = arg1[3];
      const value287 = value286[1];
      const value288 = arg2[1];
      const value289 = value288[0];
      const value290 = value287 * value289;
      const value291 = value285 + value290;
      const value292 = arg1[3];
      const value293 = value292[2];
      const value294 = arg2[2];
      const value295 = value294[0];
      const value296 = value293 * value295;
      const value297 = value291 + value296;
      const value298 = arg1[3];
      const value299 = value298[3];
      const value300 = arg2[3];
      const value301 = value300[0];
      const value302 = value299 * value301;
      const value303 = value297 + value302;
      const value304 = [];
      value304[0] = value303;
      const value305 = arg1[3];
      const value306 = value305[0];
      const value307 = arg2[0];
      const value308 = value307[1];
      const value309 = value306 * value308;
      const value310 = arg1[3];
      const value311 = value310[1];
      const value312 = arg2[1];
      const value313 = value312[1];
      const value314 = value311 * value313;
      const value315 = value309 + value314;
      const value316 = arg1[3];
      const value317 = value316[2];
      const value318 = arg2[2];
      const value319 = value318[1];
      const value320 = value317 * value319;
      const value321 = value315 + value320;
      const value322 = arg1[3];
      const value323 = value322[3];
      const value324 = arg2[3];
      const value325 = value324[1];
      const value326 = value323 * value325;
      const value327 = value321 + value326;
      value304[1] = value327;
      const value328 = arg1[3];
      const value329 = value328[0];
      const value330 = arg2[0];
      const value331 = value330[2];
      const value332 = value329 * value331;
      const value333 = arg1[3];
      const value334 = value333[1];
      const value335 = arg2[1];
      const value336 = value335[2];
      const value337 = value334 * value336;
      const value338 = value332 + value337;
      const value339 = arg1[3];
      const value340 = value339[2];
      const value341 = arg2[2];
      const value342 = value341[2];
      const value343 = value340 * value342;
      const value344 = value338 + value343;
      const value345 = arg1[3];
      const value346 = value345[3];
      const value347 = arg2[3];
      const value348 = value347[2];
      const value349 = value346 * value348;
      const value350 = value344 + value349;
      value304[2] = value350;
      const value351 = arg1[3];
      const value352 = value351[0];
      const value353 = arg2[0];
      const value354 = value353[3];
      const value355 = value352 * value354;
      const value356 = arg1[3];
      const value357 = value356[1];
      const value358 = arg2[1];
      const value359 = value358[3];
      const value360 = value357 * value359;
      const value361 = value355 + value360;
      const value362 = arg1[3];
      const value363 = value362[2];
      const value364 = arg2[2];
      const value365 = value364[3];
      const value366 = value363 * value365;
      const value367 = value361 + value366;
      const value368 = arg1[3];
      const value369 = value368[3];
      const value370 = arg2[3];
      const value371 = value370[3];
      const value372 = value369 * value371;
      const value373 = value367 + value372;
      value304[3] = value373;
      value94[3] = value304;
      return value94;
    }, env);
  }

  // F20594 · subtractMatrices
  function make20594(env) {
    return H.capture(function subtractMatrices(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = H.scope(null);
      r3 = arg1;
      r4 = r2[0];
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r3]);
      r6 = r2[1];
      r5 = Reflect.apply(r6, r0, [r3]);
      r1[0] = r5;
      r3 = arg2;
      r3 = Reflect.apply(r6, r0, [r3]);
      r1[1] = r3;
      r3 = r5.map;
      r1 = make30932(r1);
      r3 = Reflect.apply(r3, r5, [r1]);
      r1 = r3;
      if (!(r4)) {
        r2 = r2[2];
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F20595 · addMatrices
  function make20595(env) {
    return H.capture(function addMatrices(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = H.scope(null);
      r3 = arg1;
      r4 = r2[0];
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r3]);
      r6 = r2[1];
      r5 = Reflect.apply(r6, r0, [r3]);
      r1[0] = r5;
      r3 = arg2;
      r3 = Reflect.apply(r6, r0, [r3]);
      r1[1] = r3;
      r3 = r5.map;
      r1 = make30933(r1);
      r3 = Reflect.apply(r3, r5, [r1]);
      r1 = r3;
      if (!(r4)) {
        r2 = r2[2];
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F20596 · scaleMatrix
  function make20596(env) {
    return H.capture(function scaleMatrix(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = H.scope(null);
      r5 = arg1;
      r3 = arg2;
      r1[0] = r3;
      r3 = r2[0];
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r5]);
      r3 = r2[1];
      r5 = Reflect.apply(r3, r0, [r5]);
      r3 = r5.map;
      r1 = make30934(r1);
      r3 = Reflect.apply(r3, r5, [r1]);
      r1 = r3;
      if (!(r4)) {
        r2 = r2[2];
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F20597 · getRotationMatrix
  function make20597(env) {
    return H.capture(function getRotationMatrix(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arguments[1];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r5 = "z";
      }
      r6 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("Math");
      r3 = r4.cos;
      r4 = Reflect.apply(r3, r4, [r6]);
      r3 = H.globalValue("Math");
      r2 = r3.sin;
      r3 = Reflect.apply(r2, r3, [r6]);
      r2 = "z";
      if (!(r2 === r5)) {
        r2 = "y";
        if (!(r2 === r5)) {
          r2 = "x";
          if (!(r2 === r5)) {
            return r1;
          }
          r2 = [];
          r5 = [1, 0, 0, 0];
          r2[0] = r5;
          r5 = [0];
          r5[1] = r4;
          r5[2] = r3;
          r0 = 0;
          r5[3] = r0;
          r2[1] = r5;
          r6 = -r3;
          r5 = [0];
          r5[1] = r6;
          r5[2] = r4;
          r5[3] = r0;
          r2[2] = r5;
          r5 = [0, 0, 0, 1];
          r2[3] = r5;
          return r2;
        }
        r5 = [];
        r5[0] = r4;
        r0 = 0;
        r5[1] = r0;
        r2 = -r3;
        r5[2] = r2;
        r5[3] = r0;
        r2 = [];
        r2[0] = r5;
        r5 = [0, 1, 0, 0];
        r2[1] = r5;
        r5 = [];
        r5[0] = r3;
        r5[1] = r0;
        r5[2] = r4;
        r5[3] = r0;
        r2[2] = r5;
        r5 = [0, 0, 0, 1];
        r2[3] = r5;
        return r2;
      }
      r5 = [];
      r5[0] = r4;
      r5[1] = r3;
      r0 = 0;
      r5[2] = r0;
      r5[3] = r0;
      r2 = [];
      r2[0] = r5;
      r5 = -r3;
      r3 = [];
      r3[0] = r5;
      r3[1] = r4;
      r3[2] = r0;
      r3[3] = r0;
      r2[1] = r3;
      r3 = [0, 0, 1, 0];
      r2[2] = r3;
      r3 = [0, 0, 0, 1];
      r2[3] = r3;
      return r2;
    }, env);
  }

  // F20598 · norm3d
  function make20598(env) {
    return H.capture(function norm3d(arg1, arg2, arg3) {
      "use strict";
      const global_Math = H.globalValue("Math");
      const get_sqrt = global_Math.sqrt;
      const value = arg1 * arg1;
      const value2 = arg2 * arg2;
      const value3 = value + value2;
      const value4 = arg3 * arg3;
      const value5 = value3 + value4;
      return Reflect.apply(get_sqrt, global_Math, [value5]);
    }, env);
  }

  // F20599 · transposeMatrix
  function make20599(env) {
    return H.capture(function transposeMatrix(arg1) {
      "use strict";
      const value = env[0];
      const value2 = value(arg1);
      const value3 = value2[0];
      const value4 = [];
      value4[0] = value3;
      const value5 = value2[4];
      value4[1] = value5;
      const value6 = value2[8];
      value4[2] = value6;
      const value7 = value2[12];
      value4[3] = value7;
      const value8 = [];
      value8[0] = value4;
      const value9 = value2[1];
      const value10 = [];
      value10[0] = value9;
      const value11 = value2[5];
      value10[1] = value11;
      const value12 = value2[9];
      value10[2] = value12;
      const value13 = value2[13];
      value10[3] = value13;
      value8[1] = value10;
      const value14 = value2[2];
      const value15 = [];
      value15[0] = value14;
      const value16 = value2[6];
      value15[1] = value16;
      const value17 = value2[10];
      value15[2] = value17;
      const value18 = value2[14];
      value15[3] = value18;
      value8[2] = value15;
      const value19 = value2[3];
      const value20 = [];
      value20[0] = value19;
      const value21 = value2[7];
      value20[1] = value21;
      const value22 = value2[11];
      value20[2] = value22;
      const value23 = value2[15];
      value20[3] = value23;
      value8[3] = value20;
      return value8;
    }, env);
  }

  // F20600 · assertVectorsHaveEqualLengths
  function make20600(env) {
    return H.capture(function assertVectorsHaveEqualLengths(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r1 = r1[0];
            if (!r1) { block = 30; continue; }
            r4 = arg1;
            r2 = arg2;
            r3 = r4.length;
            r1 = r2.length;
            if (!(r3 === r1)) { block = 34; continue; }
          case 30:
            r0 = void 0;
            return r0;
          case 34:
            r1 = globalThis;
            r3 = H.globalValue("Error");
            r5 = r4.toString;
            r18 = Reflect.apply(r5, r4, []);
            r16 = r4.length;
            r4 = r2.toString;
            r14 = Reflect.apply(r4, r2, []);
            r12 = r2.length;
            r1 = H.globalValue("HermesInternal");
            r6 = r1.concat;
            r11 = ".";
            r4 = " is ";
            r15 = " and length of ";
            r19 = "[Reanimated] Cannot calculate inner product of two vectors of different lengths. Length of ";
            r17 = r4;
            r13 = r4;
            r18 = Reflect.apply(r6, r19, [r18, r17, r16, r15, r14, r13, r12, r11]);
            r2 = void 0;
            r19 = r2;
            r1 = Reflect.construct(r3, [r18]);
            r1 = H.isObject(r1) ? r1 : r2;
            throw r1;
        }
      }
    }, env);
  }

  // F20601 · innerProduct
  function make20601(env) {
    return H.capture(function innerProduct(arg1, arg2) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[0];
      value(arg1, arg2);
      const get_reduce = arg1.reduce;
      const value2 = make30935(scope);
      return Reflect.apply(get_reduce, arg1, [value2, 0]);
    }, env);
  }

  // F20602 · projection
  function make20602(env) {
    return H.capture(function projection(arg1, arg2) {
      "use strict";
      const scope = H.scope(null);
      const value = env[0];
      value(arg1, arg2);
      const value2 = env[1];
      const value3 = value2(arg1, arg2);
      const value4 = value2(arg1, arg1);
      const value5 = value3 / value4;
      scope[0] = value5;
      const get_map = arg1.map;
      const value6 = make30936(scope);
      return Reflect.apply(get_map, arg1, [value6]);
    }, env);
  }

  // F20603 · subtractVectors
  function make20603(env) {
    return H.capture(function subtractVectors(arg1, arg2) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[0];
      value(arg1, arg2);
      const get_map = arg1.map;
      const value2 = make30937(scope);
      return Reflect.apply(get_map, arg1, [value2]);
    }, env);
  }

  // F20604 · scaleVector
  function make20604(env) {
    return H.capture(function scaleVector(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_map = arg1.map;
      const value = make30938(scope);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F20605 · gramSchmidtAlgorithm
  function make20605(env) {
    return H.capture(function gramSchmidtAlgorithm(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r4 = arg1;
      r3 = H.begin(r4);
      r5 = r4;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r6 = r3;
      r1 = void 0;
      r0 = r6 === r1;
      r13 = void 0;
      if (!(r0)) {
        r13 = r5;
      }
      r11 = void 0;
      if (!(r0)) {
        r5 = r4;
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r6 = r3;
        r2 = r6 === r1;
        r11 = void 0;
        r0 = r2;
        if (!(r2)) {
          r11 = r5;
          r0 = r2;
        }
      }
      r9 = void 0;
      if (!(r0)) {
        r5 = r4;
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r6 = r3;
        r2 = r6 === r1;
        r9 = void 0;
        r0 = r2;
        if (!(r2)) {
          r9 = r5;
          r0 = r2;
        }
      }
      r8 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
        r5 = r3;
        r2 = r5 === r1;
        r8 = void 0;
        r0 = r2;
        if (!(r2)) {
          r8 = r4;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r4 = env;
      r10 = r4[0];
      r3 = r4[1];
      r5 = Reflect.apply(r3, r1, [r13, r11]);
      r7 = Reflect.apply(r10, r1, [r11, r5]);
      r5 = Reflect.apply(r3, r1, [r13, r9]);
      r6 = Reflect.apply(r10, r1, [r9, r5]);
      r5 = Reflect.apply(r3, r1, [r7, r9]);
      r5 = Reflect.apply(r10, r1, [r6, r5]);
      r6 = Reflect.apply(r3, r1, [r13, r8]);
      r12 = Reflect.apply(r10, r1, [r8, r6]);
      r6 = Reflect.apply(r3, r1, [r7, r8]);
      r6 = Reflect.apply(r10, r1, [r12, r6]);
      r3 = Reflect.apply(r3, r1, [r5, r8]);
      r3 = Reflect.apply(r10, r1, [r6, r3]);
      r6 = [];
      r6[0] = r13;
      r6[1] = r7;
      r6[2] = r5;
      r6[3] = r3;
      r5 = r6.map;
      r3 = make30939(r4);
      r5 = Reflect.apply(r5, r6, [r3]);
      r6 = r5;
      r3 = H.begin(r6);
      r5 = r6;
      step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
      r5 = r3;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r7;
      }
      r12 = void 0;
      if (!(r0)) {
        r7 = r6;
        step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
        r10 = r3;
        r2 = r10 === r1;
        r12 = void 0;
        r0 = r2;
        if (!(r2)) {
          r12 = r7;
          r0 = r2;
        }
      }
      r10 = void 0;
      if (!(r0)) {
        r7 = r6;
        step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
        r14 = r3;
        r2 = r14 === r1;
        r10 = void 0;
        r0 = r2;
        if (!(r2)) {
          r10 = r7;
          r0 = r2;
        }
      }
      r7 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
        r14 = r3;
        r2 = r14 === r1;
        r7 = void 0;
        r0 = r2;
        if (!(r2)) {
          r7 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r6 = r5[0];
      r3 = [];
      r3[0] = r6;
      r6 = r12[0];
      r3[1] = r6;
      r6 = r10[0];
      r3[2] = r6;
      r6 = r7[0];
      r3[3] = r6;
      r6 = [];
      r6[0] = r3;
      r14 = r5[1];
      r3 = [];
      r3[0] = r14;
      r14 = r12[1];
      r3[1] = r14;
      r14 = r10[1];
      r3[2] = r14;
      r14 = r7[1];
      r3[3] = r14;
      r6[1] = r3;
      r14 = r5[2];
      r3 = [];
      r3[0] = r14;
      r14 = r12[2];
      r3[1] = r14;
      r14 = r10[2];
      r3[2] = r14;
      r14 = r7[2];
      r3[3] = r14;
      r6[2] = r3;
      r14 = r5[3];
      r3 = [];
      r3[0] = r14;
      r14 = r12[3];
      r3[1] = r14;
      r14 = r10[3];
      r3[2] = r14;
      r14 = r7[3];
      r3[3] = r14;
      r6[3] = r3;
      r3 = r4[3];
      r14 = Reflect.apply(r3, r1, [r5, r13]);
      r13 = [];
      r13[0] = r14;
      r14 = Reflect.apply(r3, r1, [r5, r11]);
      r13[1] = r14;
      r14 = Reflect.apply(r3, r1, [r5, r9]);
      r13[2] = r14;
      r5 = Reflect.apply(r3, r1, [r5, r8]);
      r13[3] = r5;
      r5 = [];
      r5[0] = r13;
      r13 = Reflect.apply(r3, r1, [r12, r11]);
      r11 = [0];
      r11[1] = r13;
      r13 = Reflect.apply(r3, r1, [r12, r9]);
      r11[2] = r13;
      r12 = Reflect.apply(r3, r1, [r12, r8]);
      r11[3] = r12;
      r5[1] = r11;
      r11 = Reflect.apply(r3, r1, [r10, r9]);
      r9 = [0, 0];
      r9[2] = r11;
      r10 = Reflect.apply(r3, r1, [r10, r8]);
      r9[3] = r10;
      r5[2] = r9;
      r7 = Reflect.apply(r3, r1, [r7, r8]);
      r3 = [0, 0, 0];
      r3[3] = r7;
      r5[3] = r3;
      r3 = {rotationMatrix: null, skewMatrix: null};
      r4 = r4[4];
      r6 = Reflect.apply(r4, r1, [r6]);
      r3.rotationMatrix = r6;
      r4 = Reflect.apply(r4, r1, [r5]);
      r3.skewMatrix = r4;
      return r3;
    }, env);
  }

  // F20606 · determinant3x3
  function make20606(env) {
    return H.capture(function determinant3x3(arg1) {
      "use strict";
      const value = arg1[0];
      const value2 = arg1[5];
      const value3 = arg1[10];
      const value4 = value2 * value3;
      const value5 = arg1[6];
      const value6 = arg1[9];
      const value7 = value5 * value6;
      const value8 = value4 - value7;
      const value9 = value * value8;
      const value10 = arg1[1];
      const value11 = arg1[4];
      const value12 = arg1[10];
      const value13 = value11 * value12;
      const value14 = arg1[6];
      const value15 = arg1[8];
      const value16 = value14 * value15;
      const value17 = value13 - value16;
      const value18 = value10 * value17;
      const value19 = value9 - value18;
      const value20 = arg1[2];
      const value21 = arg1[4];
      const value22 = arg1[9];
      const value23 = value21 * value22;
      const value24 = arg1[5];
      const value25 = arg1[8];
      const value26 = value24 * value25;
      const value27 = value23 - value26;
      const value28 = value20 * value27;
      return value19 + value28;
    }, env);
  }

  // F20607 · extractPerspective
  function make20607(env) {
    return H.capture(function extractPerspective(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = r3[3];
            r0 = 0;
            if (!(r2 === r0)) { block = 32; continue; }
            r2 = r3[7];
            if (!(r2 === r0)) { block = 32; continue; }
            r2 = r3[11];
            if (r2 === r0) { block = 467; continue; }
          case 32:
            r2 = env;
            r2 = r2[0];
            r1 = void 0;
            r4 = Reflect.apply(r2, r1, [r3]);
            r5 = r3[3];
            r6 = r3[5];
            r2 = r3[10];
            r6 = r6 * r2;
            r7 = r3[6];
            r2 = r3[9];
            r2 = r7 * r2;
            r2 = r6 - r2;
            r5 = r5 * r2;
            r6 = r3[7];
            r7 = r3[2];
            r2 = r3[9];
            r7 = r7 * r2;
            r8 = r3[1];
            r2 = r3[10];
            r2 = r8 * r2;
            r2 = r7 - r2;
            r2 = r6 * r2;
            r5 = r5 + r2;
            r6 = r3[11];
            r7 = r3[1];
            r2 = r3[6];
            r7 = r7 * r2;
            r8 = r3[2];
            r2 = r3[5];
            r2 = r8 * r2;
            r2 = r7 - r2;
            r2 = r6 * r2;
            r2 = r5 + r2;
            r7 = r2 / r4;
            r5 = r3[3];
            r6 = r3[6];
            r2 = r3[8];
            r6 = r6 * r2;
            r8 = r3[4];
            r2 = r3[10];
            r2 = r8 * r2;
            r2 = r6 - r2;
            r5 = r5 * r2;
            r6 = r3[7];
            r8 = r3[0];
            r2 = r3[10];
            r8 = r8 * r2;
            r9 = r3[2];
            r2 = r3[8];
            r2 = r9 * r2;
            r2 = r8 - r2;
            r2 = r6 * r2;
            r5 = r5 + r2;
            r6 = r3[11];
            r8 = r3[2];
            r2 = r3[4];
            r8 = r8 * r2;
            r9 = r3[0];
            r2 = r3[6];
            r2 = r9 * r2;
            r2 = r8 - r2;
            r2 = r6 * r2;
            r2 = r5 + r2;
            r6 = r2 / r4;
            r5 = r3[3];
            r8 = r3[4];
            r2 = r3[9];
            r8 = r8 * r2;
            r9 = r3[5];
            r2 = r3[8];
            r2 = r9 * r2;
            r2 = r8 - r2;
            r5 = r5 * r2;
            r8 = r3[7];
            r9 = r3[1];
            r2 = r3[8];
            r9 = r9 * r2;
            r10 = r3[0];
            r2 = r3[9];
            r2 = r10 * r2;
            r2 = r9 - r2;
            r2 = r8 * r2;
            r5 = r5 + r2;
            r8 = r3[11];
            r9 = r3[0];
            r2 = r3[5];
            r9 = r9 * r2;
            r10 = r3[1];
            r2 = r3[4];
            r2 = r10 * r2;
            r2 = r9 - r2;
            r2 = r8 * r2;
            r2 = r5 + r2;
            r4 = r2 / r4;
            r2 = [];
            r2[0] = r7;
            r2[1] = r6;
            r2[2] = r4;
            r5 = r3[12];
            r5 = r5 * r7;
            r0 = 1;
            r0 = r0 - r5;
            r5 = r3[13];
            r5 = r5 * r6;
            r0 = r0 - r5;
            r3 = r3[14];
            r3 = r3 * r4;
            r0 = r0 - r3;
            r2[3] = r0;
            return r2;
          case 467:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F20608 · decomposeMatrix
  function make20608(env) {
    return H.capture(function decomposeMatrix(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r6 = env;
      r5 = H.scope(null);
      r8 = r6[0];
      r3 = void 0;
      r7 = arg1;
      r9 = Reflect.apply(r8, r3, [r7]);
      r5[0] = r9;
      r7 = r9[15];
      r1 = 0;
      if (!(r7 === r1)) {
        r8 = r9.map;
        r7 = make30940(r5);
        r7 = Reflect.apply(r8, r9, [r7]);
        r11 = [];
        r8 = [1, 0, 0, 0];
        r11[0] = r8;
        r8 = [0, 1, 0, 0];
        r11[1] = r8;
        r8 = [0, 0, 1, 0];
        r11[2] = r8;
        r9 = r7[12];
        r8 = [];
        r8[0] = r9;
        r9 = r7[13];
        r8[1] = r9;
        r9 = r7[14];
        r8[2] = r9;
        r0 = 1;
        r8[3] = r0;
        r11[3] = r8;
        r9 = r7[15];
        r14 = r6[1];
        r12 = r7[0];
        r10 = r7[4];
        r8 = r7[8];
        r8 = Reflect.apply(r14, r3, [r12, r10, r8]);
        r8 = r9 * r8;
        r9 = [];
        r9[0] = r8;
        r10 = r7[15];
        r13 = r7[1];
        r12 = r7[5];
        r8 = r7[9];
        r8 = Reflect.apply(r14, r3, [r13, r12, r8]);
        r8 = r10 * r8;
        r9[1] = r8;
        r10 = r7[15];
        r13 = r7[2];
        r12 = r7[6];
        r8 = r7[10];
        r8 = Reflect.apply(r14, r3, [r13, r12, r8]);
        r8 = r10 * r8;
        r9[2] = r8;
        r5[1] = r9;
        r8 = r6[2];
        r8 = Reflect.apply(r8, r3, [r7]);
        if (!(!(r8 < r1))) {
          r8 = r7[0];
          r10 = [];
          r10[0] = r8;
          r8 = r7[5];
          r10[1] = r8;
          r8 = r7[10];
          r10[2] = r8;
          r8 = r10.map;
          r5 = make30941(r5);
          r10 = Reflect.apply(r8, r10, [r5]);
          r8 = r10.indexOf;
          r5 = globalThis;
          r13 = H.globalValue("Math");
          r12 = r13.min;
          r5 = [];
          r17 = r5;
          r16 = r10;
          r15 = 0;
          r0 = H.append(r17, r16, r15);
          r17 = r12;
          r16 = r5;
          r15 = r13;
          r5 = Reflect.apply(r17, r15, r16);
          r8 = Reflect.apply(r8, r10, [r5]);
          r5 = r9[r8];
          r5 = -r5;
          r9[r8] = r5;
        }
        r8 = r9;
        r5 = H.begin(r8);
        r9 = r8;
        step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
        r9 = r5;
        r2 = r9 === r3;
        r9 = void 0;
        if (!(r2)) {
          r9 = r10;
        }
        r13 = void 0;
        if (!(r2)) {
          r10 = r8;
          step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
          r12 = r5;
          r4 = r12 === r3;
          r13 = void 0;
          r2 = r4;
          if (!(r4)) {
            r13 = r10;
            r2 = r4;
          }
        }
        r12 = void 0;
        if (!(r2)) {
          step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
          r10 = r5;
          r4 = r10 === r3;
          r12 = void 0;
          r2 = r4;
          if (!(r4)) {
            r12 = r8;
            r2 = r4;
          }
        }
        if (!(r2)) {
          H.close(r5, false);
        }
        r5 = [];
        r5[0] = r9;
        r5[1] = r1;
        r5[2] = r1;
        r5[3] = r1;
        r10 = [];
        r10[0] = r5;
        r5 = [0];
        r5[1] = r13;
        r5[2] = r1;
        r5[3] = r1;
        r10[1] = r5;
        r5 = [0, 0];
        r5[2] = r12;
        r5[3] = r1;
        r10[2] = r5;
        r5 = [0, 0, 0, 1];
        r10[3] = r5;
        r5 = r7[0];
        r8 = r5 / r9;
        r5 = [];
        r5[0] = r8;
        r8 = r7[1];
        r8 = r8 / r9;
        r5[1] = r8;
        r8 = r7[2];
        r8 = r8 / r9;
        r5[2] = r8;
        r5[3] = r1;
        r8 = [];
        r8[0] = r5;
        r5 = r7[4];
        r9 = r5 / r13;
        r5 = [];
        r5[0] = r9;
        r9 = r7[5];
        r9 = r9 / r13;
        r5[1] = r9;
        r9 = r7[6];
        r9 = r9 / r13;
        r5[2] = r9;
        r5[3] = r1;
        r8[1] = r5;
        r5 = r7[8];
        r9 = r5 / r12;
        r5 = [];
        r5[0] = r9;
        r9 = r7[9];
        r9 = r9 / r12;
        r5[1] = r9;
        r9 = r7[10];
        r9 = r9 / r12;
        r5[2] = r9;
        r5[3] = r1;
        r8[2] = r5;
        r5 = [0, 0, 0, 1];
        r8[3] = r5;
        r5 = r6[3];
        r5 = Reflect.apply(r5, r3, [r8]);
        r9 = r5.rotationMatrix;
        r8 = r5.skewMatrix;
        r5 = {translationMatrix: null, scaleMatrix: null, rotationMatrix: null, skewMatrix: null, perspective: null};
        r5.translationMatrix = r11;
        r5.scaleMatrix = r10;
        r5.rotationMatrix = r9;
        r5.skewMatrix = r8;
        r6 = r6[4];
        r6 = Reflect.apply(r6, r3, [r7]);
        r5.perspective = r6;
        return r5;
      }
      r5 = globalThis;
      r7 = H.globalValue("Error");
      r6 = void 0;
      r17 = "[Reanimated] Invalid transform matrix.";
      r18 = r6;
      r5 = Reflect.construct(r7, [r17]);
      r5 = H.isObject(r5) ? r5 : r6;
      throw r5;
    }, env);
  }

  // F20609 · decomposeMatrixIntoMatricesAndAngles
  function make20609(env) {
    return H.capture(function decomposeMatrixIntoMatricesAndAngles(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[0];
            r1 = void 0;
            r2 = arg1;
            r2 = Reflect.apply(r3, r1, [r2]);
            r10 = r2.scaleMatrix;
            r9 = r2.rotationMatrix;
            r8 = r2.translationMatrix;
            r7 = r2.skewMatrix;
            r6 = r2.perspective;
            r2 = r9[0];
            r2 = r2[2];
            r3 = -r2;
            r2 = globalThis;
            r5 = H.globalValue("Math");
            r4 = r5.asin;
            r4 = Reflect.apply(r4, r5, [r3]);
            r0 = 1;
            if (r3 === r0) { block = 164; continue; }
            r0 = -1;
            if (r3 === r0) { block = 164; continue; }
            r12 = H.globalValue("Math");
            r11 = r12.atan2;
            r3 = r9[0];
            r5 = r3[1];
            r3 = r9[0];
            r3 = r3[0];
            r3 = Reflect.apply(r11, r12, [r5, r3]);
            r13 = H.globalValue("Math");
            r12 = r13.atan2;
            r5 = r9[1];
            r11 = r5[2];
            r5 = r9[2];
            r5 = r5[2];
            r5 = Reflect.apply(r12, r13, [r11, r5]);
            block = 203; continue;
          case 164:
            r13 = H.globalValue("Math");
            r12 = r13.atan2;
            r2 = r9[2];
            r2 = r2[1];
            r11 = -r2;
            r2 = r9[1];
            r2 = r2[1];
            r5 = Reflect.apply(r12, r13, [r11, r2]);
            r3 = 0;
          case 203:
            r2 = {scaleMatrix: null, rotationMatrix: null, translationMatrix: null, skewMatrix: null, perspective: null, rx: null, ry: null, rz: null};
            r2.scaleMatrix = r10;
            r2.rotationMatrix = r9;
            r2.translationMatrix = r8;
            r2.skewMatrix = r7;
            r2.perspective = r6;
            if (r5) { block = 234; continue; }
            r5 = 0;
          case 234:
            r2.rx = r5;
            if (r4) { block = 243; continue; }
            r4 = 0;
          case 243:
            r2.ry = r4;
            if (r3) { block = 252; continue; }
            r3 = 0;
          case 252:
            r2.rz = r3;
            return r2;
        }
      }
    }, env);
  }

  // F20610 · applyProgressToMatrix
  function make20610(env) {
    return H.capture(function applyProgressToMatrix(arg1, arg2, arg3) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = env[2];
      const value4 = value3(arg3, arg2);
      const value5 = value2(value4, arg1);
      return value(arg2, value5);
    }, env);
  }

  // F20611 · applyProgressToNumber
  function make20611(env) {
    return H.capture(function applyProgressToNumber(arg1, arg2, arg3) {
      "use strict";
      const value = arg3 - arg2;
      const value2 = arg1 * value;
      return arg2 + value2;
    }, env);
  }

  // F20612 · canDecomposeMatrix
  function make20612(env) {
    return H.capture(function canDecomposeMatrix(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r2 = arg1;
      r8 = r3[0];
      r6 = r2[0];
      r5 = r2[1];
      r4 = r2[2];
      r1 = void 0;
      r5 = Reflect.apply(r8, r1, [r6, r5, r4]);
      r7 = r2[4];
      r6 = r2[5];
      r4 = r2[6];
      r4 = Reflect.apply(r8, r1, [r7, r6, r4]);
      r5 = r5 * r4;
      r7 = r2[8];
      r6 = r2[9];
      r4 = r2[10];
      r4 = Reflect.apply(r8, r1, [r7, r6, r4]);
      r4 = r5 * r4;
      r3 = r3[1];
      r3 = Reflect.apply(r3, r1, [r2]);
      r6 = r3 / r4;
      r2 = r2[15];
      r0 = 0;
      r2 = r2 !== r0;
      if (r2) {
        r3 = globalThis;
        r4 = H.globalValue("Number");
        r3 = r4.isFinite;
        r2 = Reflect.apply(r3, r4, [r6]);
      }
      if (r2) {
        r4 = globalThis;
        r5 = H.globalValue("Math");
        r3 = r5.abs;
        r3 = Reflect.apply(r3, r5, [r6]);
        r4 = H.globalValue("Number");
        r4 = r4.EPSILON;
        r0 = 8;
        r0 = r0 * r4;
        r2 = r3 > r0;
      }
      return r2;
    }, env);
  }

  // F20613 · prepareMatrixInterpolation
  function make20613(env) {
    return H.capture(function prepareMatrixInterpolation(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r6 = r5[0];
            r2 = void 0;
            r3 = arg1;
            r9 = Reflect.apply(r6, r2, [r3]);
            r4 = [];
            r10 = r4;
            r8 = 0;
            r1 = H.append(r10, r9, r8);
            r3 = arg2;
            r9 = Reflect.apply(r6, r2, [r3]);
            r6 = [];
            r10 = r6;
            r0 = H.append(r10, r9, r8);
            r3 = r5[1];
            r7 = Reflect.apply(r3, r2, [r4]);
            if (!r7) { block = 69; continue; }
            r3 = Reflect.apply(r3, r2, [r6]);
            if (r3) { block = 85; continue; }
          case 69:
            r3 = {start: null, stop: null};
            r3.start = r4;
            r3.stop = r6;
            return r3;
          case 85:
            r3 = {start: null, stop: null, decomposed: null};
            r3.start = r4;
            r3.stop = r6;
            r5 = r5[2];
            r7 = Reflect.apply(r5, r2, [r4]);
            r4 = [];
            r4[0] = r7;
            r5 = Reflect.apply(r5, r2, [r6]);
            r4[1] = r5;
            r3.decomposed = r4;
            return r3;
        }
      }
    }, env);
  }

  // F20614 · interpolateDecomposedMatrix
  function make20614(env) {
    return H.capture(function interpolateDecomposedMatrix(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = H.scope(env);
              r15 = arg1;
              r3[0] = r15;
              r5 = arg2;
              r4 = arg3;
              r9 = r0[0];
              r6 = r5.translationMatrix;
              r1 = r4.translationMatrix;
              r2 = void 0;
              r7 = Reflect.apply(r9, r2, [r15, r6, r1]);
              r6 = r5.scaleMatrix;
              r1 = r4.scaleMatrix;
              r8 = Reflect.apply(r9, r2, [r15, r6, r1]);
              r6 = r5.skewMatrix;
              r1 = r4.skewMatrix;
              r9 = Reflect.apply(r9, r2, [r15, r6, r1]);
              r6 = r0[1];
              r13 = r0[2];
              r14 = r0[3];
              r10 = r5.rx;
              r1 = r4.rx;
              r10 = Reflect.apply(r14, r2, [r15, r10, r1]);
              r1 = "x";
              r10 = Reflect.apply(r13, r2, [r10, r1]);
              r11 = r5.ry;
              r1 = r4.ry;
              r11 = Reflect.apply(r14, r2, [r15, r11, r1]);
              r1 = "y";
              r11 = Reflect.apply(r13, r2, [r11, r1]);
              r12 = r5.rz;
              r1 = r4.rz;
              r12 = Reflect.apply(r14, r2, [r15, r12, r1]);
              r1 = "z";
              r1 = Reflect.apply(r13, r2, [r12, r1]);
              r1 = Reflect.apply(r6, r2, [r11, r1]);
              r1 = Reflect.apply(r6, r2, [r10, r1]);
              r1 = Reflect.apply(r6, r2, [r9, r1]);
              r1 = Reflect.apply(r6, r2, [r8, r1]);
              r1 = Reflect.apply(r6, r2, [r1, r7]);
              r6 = r5.perspective;
              if (r6) { block = 232; continue; }
              r6 = r4.perspective;
              if (!r6) { block = 389; continue; }
            case 232:
              handler = -1;
              r5 = r5.perspective;
              r6 = null;
              if (!(r5 == r6)) { block = 254; continue; }
              r5 = [0, 0, 0, 1];
            case 254:
              handler = -1;
              r4 = r4.perspective;
              if (!(r4 == r6)) { block = 274; continue; }
              r4 = [0, 0, 0, 1];
            case 274:
              handler = -1;
              r3[1] = r4;
              r4 = r5.map;
              r3 = make30942(r3);
              r6 = Reflect.apply(r4, r5, [r3]);
              r5 = r1;
              r4 = H.begin(r5);
              r3 = 3;
            case 302:
              handler = -1;
              r7 = r5;
              step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
              r7 = r4;
              if (r7 === r2) { block = 389; continue; }
              handler = 382;
              r9 = r8[0];
              r7 = r6[0];
              r9 = r9 * r7;
              r10 = r8[1];
              r7 = r6[1];
              r7 = r10 * r7;
              r9 = r9 + r7;
              r10 = r8[2];
              r7 = r6[2];
              r7 = r10 * r7;
              r9 = r9 + r7;
              r10 = r8[3];
              r7 = r6[3];
              r7 = r10 * r7;
              r7 = r9 + r7;
              r8[r3] = r7;
              block = 302; continue;
            case 382:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 389:
              handler = -1;
              r0 = r0[4];
              r0 = Reflect.apply(r0, r2, [r1]);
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

  // F20615 · interpolateMatrix
  function make20615(env) {
    return H.capture(function interpolateMatrix(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = H.scope(env);
      r7 = arg1;
      r5[0] = r7;
      r4 = arg2;
      r2 = r4.start;
      r3 = r4.stop;
      r5[1] = r3;
      r4 = r4.decomposed;
      r0 = 0;
      if (!(r7 === r0)) {
        r0 = 1;
        if (!(r7 === r0)) {
          if (!(r4)) {
            r6 = r2.map;
            r5 = make30943(r5);
            r5 = Reflect.apply(r6, r2, [r5]);
            return r5;
          }
          r5 = env;
          r6 = r5[1];
          r5 = r4[0];
          r4 = r4[1];
          r1 = void 0;
          r4 = Reflect.apply(r6, r1, [r7, r5, r4]);
          return r4;
        }
        return r3;
      }
      return r2;
    }, env);
  }

  // F30930
  function make30930(env) {
    return H.capture(function fn30930(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = typeof r3 === "number";
      if (!(!(typeof r3 === "number"))) {
        r2 = globalThis;
        r2 = H.globalValue("isNaN");
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r3]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F30931
  function make30931(env) {
    return H.capture(function fn30931(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r2 = globalThis;
      r3 = H.globalValue("Array");
      r2 = r3.isArray;
      r2 = Reflect.apply(r2, r3, [r5]);
      if (r2) {
        r3 = r5.length;
        r0 = 4;
        r2 = r3 === r0;
      }
      if (r2) {
        r4 = r5.every;
        r1 = void 0;
        r3 = make36072(r1);
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      return r2;
    }, env);
  }

  // F30932
  function make30932(env) {
    return H.capture(function fn30932(arg1, arg2) {
      "use strict";
      const value = env[0];
      const value2 = value[arg2];
      const value3 = env[1];
      const value4 = value3[arg2];
      return value2 - value4;
    }, env);
  }

  // F30933
  function make30933(env) {
    return H.capture(function fn30933(arg1, arg2) {
      "use strict";
      const value = env[0];
      const value2 = value[arg2];
      const value3 = env[1];
      const value4 = value3[arg2];
      return value2 + value4;
    }, env);
  }

  // F30934
  function make30934(env) {
    return H.capture(function fn30934(arg1) {
      "use strict";
      const value = env[0];
      return arg1 * value;
    }, env);
  }

  // F30935
  function make30935(env) {
    return H.capture(function fn30935(arg1, arg2, arg3) {
      "use strict";
      const value = env[0];
      const value2 = value[arg3];
      const value3 = env[1];
      const value4 = value3[arg3];
      const value5 = value2 * value4;
      return arg1 + value5;
    }, env);
  }

  // F30936
  function make30936(env) {
    return H.capture(function fn30936(arg1) {
      "use strict";
      const value = env[0];
      return arg1 * value;
    }, env);
  }

  // F30937
  function make30937(env) {
    return H.capture(function fn30937(arg1, arg2) {
      "use strict";
      const value = env[0];
      const value2 = value[arg2];
      const value3 = env[1];
      const value4 = value3[arg2];
      return value2 - value4;
    }, env);
  }

  // F30938
  function make30938(env) {
    return H.capture(function fn30938(arg1) {
      "use strict";
      const value = env[0];
      return arg1 * value;
    }, env);
  }

  // F30939
  function make30939(env) {
    return H.capture(function fn30939(arg1) {
      "use strict";
      const value = env[2];
      const global_Math = H.globalValue("Math");
      const get_sqrt = global_Math.sqrt;
      const value2 = env[3];
      const value3 = value2(arg1, arg1);
      const value4 = Reflect.apply(get_sqrt, global_Math, [value3]);
      const value5 = 1 / value4;
      return value(arg1, value5);
    }, env);
  }

  // F30940
  function make30940(env) {
    return H.capture(function fn30940(arg1) {
      "use strict";
      const value = env[0];
      const value2 = value[15];
      return arg1 / value2;
    }, env);
  }

  // F30941
  function make30941(env) {
    return H.capture(function fn30941(arg1, arg2) {
      "use strict";
      const value = env[1];
      const value2 = value[arg2];
      return arg1 / value2;
    }, env);
  }

  // F30942
  function make30942(env) {
    return H.capture(function fn30942(arg1, arg2) {
      "use strict";
      const get_p = env.p;
      const value = get_p[3];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[arg2];
      return value(value2, arg1, value4);
    }, env);
  }

  // F30943
  function make30943(env) {
    return H.capture(function fn30943(arg1, arg2) {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[arg2];
      return value(value2, arg1, value4);
    }, env);
  }

  // F36072
  function make36072(env) {
    return H.capture(function fn36072(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = typeof r3 === "number";
      if (!(!(typeof r3 === "number"))) {
        r2 = globalThis;
        r2 = H.globalValue("isNaN");
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r3]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  return make736(void 0);
};
