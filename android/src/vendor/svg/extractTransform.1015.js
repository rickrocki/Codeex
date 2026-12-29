// Metro 1015 · extractTransform
module.exports = function(H) {
  // F1016
  function make1016(env) {
    return H.capture(function module1015(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make7888(scope);
      scope[3] = make7889(void 0);
      const fn_props2transform = make7890(scope);
      scope[4] = fn_props2transform;
      const fn_transformToMatrix = make7891(scope);
      scope[5] = fn_transformToMatrix;
      const fn_stringifyTransformArrayProps = make7894(scope);
      scope[7] = fn_stringifyTransformArrayProps;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make7892(scope);
      exports.extractTransformSvgView = make7893(scope);
      exports.props2transform = fn_props2transform;
      exports.stringifyTransformArrayProps = fn_stringifyTransformArrayProps;
      exports.transformToMatrix = fn_transformToMatrix;
      scope[6] = make7895(void 0);
      return void 0;
    }, env);
  }

  // F7888 · appendTransformProps
  function make7888(env) {
    return H.capture(function appendTransformProps(arg1) {
      const get_x = arg1.x;
      const get_y = arg1.y;
      const get_originX = arg1.originX;
      const get_originY = arg1.originY;
      const get_scaleX = arg1.scaleX;
      const get_scaleY = arg1.scaleY;
      const get_rotation = arg1.rotation;
      const get_skewX = arg1.skewX;
      const get_skewY = arg1.skewY;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_appendTransform = value4.appendTransform;
      const value5 = get_x + get_originX;
      const value6 = get_y + get_originY;
      get_appendTransform(value5, value6, get_scaleX, get_scaleY, get_rotation, get_skewX, get_skewY, get_originX, get_originY);
      return void 0;
    }, env);
  }

  // F7889 · universal2axis
  function make7889(env) {
    return H.capture(function universal2axis(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r4 = r7;
            r6 = r4;
            if (typeof r6 === "number") { block = 187; continue; }
            if (typeof r7 === "string") { block = 109; continue; }
            r3 = globalThis;
            r5 = H.globalValue("Array");
            r3 = r5.isArray;
            r3 = Reflect.apply(r3, r5, [r7]);
            r4 = void 0;
            r6 = void 0;
            if (!r3) { block = 187; continue; }
            r3 = r7.length;
            r0 = 2;
            if (r3 === r0) { block = 93; continue; }
            r3 = r7.length;
            r0 = 1;
            r4 = void 0;
            r6 = void 0;
            if (!(r3 === r0)) { block = 187; continue; }
            r3 = r7[0];
            r4 = +r3;
            r6 = r4;
            block = 187; continue;
          case 93:
            r3 = r7[0];
            r6 = +r3;
            r3 = r7[1];
            r4 = +r3;
            block = 187; continue;
          case 109:
            r5 = r7.split;
            r3 = new RegExp("\\s*,\\s*", "");
            r3 = Reflect.apply(r5, r7, [r3]);
            r5 = r3.length;
            r0 = 2;
            if (r5 === r0) { block = 173; continue; }
            r5 = r3.length;
            r4 = void 0;
            r0 = 1;
            r6 = void 0;
            if (!(r5 === r0)) { block = 187; continue; }
            r5 = r3[0];
            r4 = +r5;
            r6 = r4;
            block = 187; continue;
          case 173:
            r5 = r3[0];
            r6 = +r5;
            r3 = r3[1];
            r4 = +r3;
          case 187:
            r3 = arg2;
            r0 = +r3;
            r3 = globalThis;
            r5 = H.globalValue("isNaN");
            r2 = void 0;
            r5 = Reflect.apply(r5, r2, [r0]);
            if (r5) { block = 214; continue; }
            r6 = r0;
          case 214:
            r5 = arg3;
            r0 = +r5;
            r3 = H.globalValue("isNaN");
            r3 = Reflect.apply(r3, r2, [r0]);
            if (r3) { block = 237; continue; }
            r4 = r0;
          case 237:
            r5 = arg4;
            if (r6) { block = 246; continue; }
            r6 = r5;
          case 246:
            if (r6) { block = 251; continue; }
            r6 = 0;
          case 251:
            r3 = [];
            r3[0] = r6;
            if (r4) { block = 265; continue; }
            r4 = r5;
          case 265:
            if (r4) { block = 270; continue; }
            r4 = 0;
          case 270:
            r3[1] = r4;
            return r3;
        }
      }
    }, env);
  }

  // F7890 · props2transform
  function make7890(env) {
    return H.capture(function props2transform(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            if (r7) { block = 10; continue; }
            r4 = null;
            return r4;
          case 10:
            r5 = r7.rotation;
            r18 = r7.translate;
            r17 = r7.translateX;
            r6 = r7.translateY;
            r16 = r7.origin;
            r15 = r7.originX;
            r9 = r7.originY;
            r14 = r7.scale;
            r13 = r7.scaleX;
            r8 = r7.scaleY;
            r12 = r7.skew;
            r11 = r7.skewX;
            r10 = r7.skewY;
            r22 = r7.x;
            r20 = r7.y;
            r4 = null;
            if (!(r5 == r4)) { block = 163; continue; }
            if (!(r18 == r4)) { block = 163; continue; }
            if (!(r17 == r4)) { block = 163; continue; }
            if (!(r6 == r4)) { block = 163; continue; }
            if (!(r16 == r4)) { block = 163; continue; }
            if (!(r15 == r4)) { block = 163; continue; }
            if (!(r9 == r4)) { block = 163; continue; }
            if (!(r14 == r4)) { block = 163; continue; }
            if (!(r13 == r4)) { block = 163; continue; }
            if (!(r8 == r4)) { block = 163; continue; }
            if (!(r12 == r4)) { block = 163; continue; }
            if (!(r11 == r4)) { block = 163; continue; }
            if (!(r10 == r4)) { block = 163; continue; }
            if (!(r22 == r4)) { block = 163; continue; }
            if (r20 == r4) { block = 412; continue; }
          case 163:
            r19 = globalThis;
            r21 = H.globalValue("Array");
            r7 = r21.isArray;
            r7 = Reflect.apply(r7, r21, [r22]);
            if (r7) { block = 200; continue; }
            r21 = H.globalValue("Array");
            r7 = r21.isArray;
            r7 = Reflect.apply(r7, r21, [r20]);
          case 200:
            r7 = env;
            r7 = r7[3];
            if (r17) { block = 239; continue; }
            r23 = H.globalValue("Array");
            r21 = r23.isArray;
            r23 = Reflect.apply(r21, r23, [r22]);
            r21 = r22;
            if (!r23) { block = 236; continue; }
            r21 = r22[0];
          case 236:
            r17 = r21;
          case 239:
            if (r6) { block = 271; continue; }
            r21 = H.globalValue("Array");
            r19 = r21.isArray;
            r21 = Reflect.apply(r19, r21, [r20]);
            r19 = r20;
            if (!r21) { block = 268; continue; }
            r19 = r20[0];
          case 268:
            r6 = r19;
          case 271:
            r3 = void 0;
            r6 = Reflect.apply(r7, r3, [r18, r17, r6]);
            r9 = Reflect.apply(r7, r3, [r16, r15, r9]);
            r24 = 1;
            r28 = void 0;
            r27 = r14;
            r26 = r13;
            r25 = r8;
            r8 = Reflect.apply(r7, r28, [r27, r26, r25, r24]);
            r7 = Reflect.apply(r7, r3, [r12, r11, r10]);
            r3 = r5 == r4;
            r1 = 0;
            if (r3) { block = 332; continue; }
            r0 = +r5;
            if (r0) { block = 329; continue; }
            r0 = 0;
          case 329:
            r1 = r0;
          case 332:
            r5 = {rotation: null, originX: null, originY: null, scaleX: null, scaleY: null, skewX: null, skewY: null, x: null, y: null};
            r5.rotation = r1;
            r10 = r9[0];
            r5.originX = r10;
            r9 = r9[1];
            r5.originY = r9;
            r9 = r8[0];
            r5.scaleX = r9;
            r8 = r8[1];
            r5.scaleY = r8;
            r8 = r7[0];
            r5.skewX = r8;
            r7 = r7[1];
            r5.skewY = r7;
            r7 = r6[0];
            r5.x = r7;
            r6 = r6[1];
            r5.y = r6;
            return r5;
          case 412:
            return r4;
        }
      }
    }, env);
  }

  // F7891 · transformToMatrix
  function make7891(env) {
    return H.capture(function transformToMatrix(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r3 = arg2;
              if (r6) { block = 16; continue; }
              if (r3) { block = 16; continue; }
              r0 = null;
              return r0;
            case 16:
              handler = -1;
              r4 = env;
              r2 = r4[0];
              r0 = r4[1];
              r5 = r0[0];
              r1 = void 0;
              r5 = Reflect.apply(r2, r1, [r5]);
              r5 = r5.reset;
              r5 = Reflect.apply(r5, r1, []);
              if (!r6) { block = 60; continue; }
              r5 = r4[2];
              r5 = Reflect.apply(r5, r1, [r6]);
            case 60:
              handler = -1;
              if (!r3) { block = 332; continue; }
              r5 = globalThis;
              r6 = H.globalValue("Array");
              r5 = r6.isArray;
              r5 = Reflect.apply(r5, r6, [r3]);
              if (r5) { block = 200; continue; }
              if (typeof r3 === "string") { block = 124; continue; }
              r5 = r4[4];
              r6 = Reflect.apply(r5, r1, [r3]);
              if (!r6) { block = 332; continue; }
              r5 = r4[2];
              r5 = Reflect.apply(r5, r1, [r6]);
              block = 332; continue;
            case 124:
              handler = 193;
              r5 = r0[1];
              r5 = Reflect.apply(r2, r1, [r5]);
              r5 = r5.parse;
              r5 = Reflect.apply(r5, r1, [r3]);
              r6 = r0[0];
              r6 = Reflect.apply(r2, r1, [r6]);
              r11 = r6.append;
              r17 = r5[0];
              r16 = r5[3];
              r15 = r5[1];
              r14 = r5[4];
              r13 = r5[2];
              r12 = r5[5];
              r18 = void 0;
              r5 = Reflect.apply(r11, r18, [r17, r16, r15, r14, r13, r12]);
              block = 332; continue;
            case 193:
              handler = -1;
              r5 = caught;
              block = 332; continue;
            case 200:
              handler = -1;
              r5 = r3[0];
              if (typeof r5 === "number") { block = 287; continue; }
              r4 = r4[7];
              r5 = Reflect.apply(r4, r1, [r3]);
              r4 = r0[1];
              r4 = Reflect.apply(r2, r1, [r4]);
              r4 = r4.parse;
              r4 = Reflect.apply(r4, r1, [r5]);
              r5 = r0[0];
              r5 = Reflect.apply(r2, r1, [r5]);
              r10 = r5.append;
              r17 = r4[0];
              r16 = r4[3];
              r15 = r4[1];
              r14 = r4[4];
              r13 = r4[2];
              r12 = r4[5];
              r18 = void 0;
              r4 = Reflect.apply(r10, r18, [r17, r16, r15, r14, r13, r12]);
              block = 332; continue;
            case 287:
              handler = -1;
              r4 = r0[0];
              r4 = Reflect.apply(r2, r1, [r4]);
              r9 = r4.append;
              r17 = r3[0];
              r16 = r3[1];
              r15 = r3[2];
              r14 = r3[3];
              r13 = r3[4];
              r12 = r3[5];
              r18 = void 0;
              r3 = Reflect.apply(r9, r18, [r17, r16, r15, r14, r13, r12]);
            case 332:
              handler = -1;
              r0 = r0[0];
              r0 = Reflect.apply(r2, r1, [r0]);
              r0 = r0.toArray;
              r0 = Reflect.apply(r0, r1, []);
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

  // F7892 · extractTransform
  function make7892(env) {
    return H.capture(function extractTransform(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r1 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r0]);
              if (!r1) { block = 36; continue; }
              r1 = r0[0];
              if (typeof r1 === "number") { block = 198; continue; }
            case 36:
              handler = -1;
              r1 = env;
              if (typeof r0 === "string") { block = 86; continue; }
              r5 = r1[5];
              r2 = r1[4];
              r4 = void 0;
              r3 = Reflect.apply(r2, r4, [r0]);
              r2 = null;
              r6 = r0 == r2;
              r2 = void 0;
              if (r6) { block = 78; continue; }
              r2 = r0.transform;
            case 78:
              handler = -1;
              r2 = Reflect.apply(r5, r4, [r3, r2]);
              return r2;
            case 86:
              handler = 169;
              r4 = r1[0];
              r2 = r1[1];
              r2 = r2[1];
              r3 = void 0;
              r2 = Reflect.apply(r4, r3, [r2]);
              r2 = r2.parse;
              r3 = Reflect.apply(r2, r3, [r0]);
              r4 = r3[0];
              r2 = [];
              r2[0] = r4;
              r4 = r3[3];
              r2[1] = r4;
              r4 = r3[1];
              r2[2] = r4;
              r4 = r3[4];
              r2[3] = r4;
              r4 = r3[2];
              r2[4] = r4;
              r3 = r3[5];
              r2[5] = r3;
              handler = -1;
              return r2;
            case 169:
              handler = -1;
              r2 = caught;
              r3 = r1[0];
              r1 = r1[1];
              r2 = r1[0];
              r1 = void 0;
              r1 = Reflect.apply(r3, r1, [r2]);
              r1 = r1.identity;
              return r1;
            case 198:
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

  // F7893 · extractTransformSvgView
  function make7893(env) {
    return H.capture(function extractTransformSvgView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r2 = r1.transform;
      if (!(typeof r2 === "string")) {
        r2 = r1.transform;
        return r2;
      }
      r2 = env;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[2];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.parse;
      r1 = r1.transform;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F7894 · stringifyTransformArrayProps
  function make7894(env) {
    return H.capture(function stringifyTransformArrayProps(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      if (!(r2)) {
        r0 = "";
        return r0;
      }
      r0 = env;
      r1 = r2.map;
      r0 = make21078(r0);
      r2 = Reflect.apply(r1, r2, [r0]);
      r1 = r2.join;
      r0 = " ";
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F7895 · getAngleValueInDeg
  function make7895(env) {
    return H.capture(function getAngleValueInDeg(arg1) {
    }, env);
  }

  // F21078
  function make21078(env) {
    return H.capture(function fn21078(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = globalThis;
            r7 = H.globalValue("Object");
            r6 = r7.entries;
            r5 = arg1;
            r5 = Reflect.apply(r6, r7, [r5]);
            r7 = r5[0];
            r6 = r7;
            r5 = H.begin(r6);
            r7 = r6;
            step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
            r8 = r5;
            r1 = void 0;
            r2 = r8 === r1;
            r8 = void 0;
            if (r2) { block = 55; continue; }
            r8 = r7;
          case 55:
            r7 = void 0;
            if (r2) { block = 85; continue; }
            step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
            r9 = r5;
            r3 = r9 === r1;
            r7 = void 0;
            r2 = r3;
            if (r3) { block = 85; continue; }
            r7 = r6;
            r2 = r3;
          case 85:
            if (r2) { block = 91; continue; }
            H.close(r5, false);
          case 91:
            r5 = "translateX";
            if (r5 === r8) { block = 788; continue; }
            r5 = "translateY";
            if (r5 === r8) { block = 757; continue; }
            r5 = env;
            r6 = "rotate";
            if (r6 === r8) { block = 615; continue; }
            r6 = "scale";
            if (r6 === r8) { block = 584; continue; }
            r6 = "scaleX";
            if (r6 === r8) { block = 553; continue; }
            r6 = "scaleY";
            if (r6 === r8) { block = 522; continue; }
            r6 = "skewX";
            if (r6 === r8) { block = 380; continue; }
            r6 = "skewY";
            if (r6 === r8) { block = 238; continue; }
            r6 = "matrix";
            if (r6 === r8) { block = 193; continue; }
            r6 = "";
            return r6;
          case 193:
            r8 = r7.join;
            r6 = ", ";
            r10 = Reflect.apply(r8, r7, [r6]);
            r6 = H.globalValue("HermesInternal");
            r9 = r6.concat;
            r8 = ")";
            r6 = "matrix(";
            r6 = Reflect.apply(r9, r6, [r10, r8]);
            return r6;
          case 238:
            r6 = r5[6];
            if (typeof r6 === "function") { block = 260; continue; }
            r12 = "Trying to call a non-function";
            r6 = H.invalid(r12);
          case 260:
            r8 = r7.endsWith;
            r6 = "rad";
            r6 = Reflect.apply(r8, r7, [r6]);
            if (r6) { block = 315; continue; }
            r8 = r7.endsWith;
            r6 = "deg";
            r6 = Reflect.apply(r8, r7, [r6]);
            r10 = void 0;
            if (!r6) { block = 349; continue; }
            r6 = H.globalValue("parseFloat");
            r10 = Reflect.apply(r6, r1, [r7]);
            block = 349; continue;
          case 315:
            r6 = H.globalValue("parseFloat");
            r6 = Reflect.apply(r6, r1, [r7]);
            r8 = H.globalValue("Math");
            r8 = r8.PI;
            r0 = 180;
            r0 = r0 / r8;
            r10 = r6 * r0;
          case 349:
            r6 = H.globalValue("HermesInternal");
            r9 = r6.concat;
            r8 = ")";
            r6 = "skewY(";
            r6 = Reflect.apply(r9, r6, [r10, r8]);
            return r6;
          case 380:
            r6 = r5[6];
            if (typeof r6 === "function") { block = 402; continue; }
            r12 = "Trying to call a non-function";
            r6 = H.invalid(r12);
          case 402:
            r8 = r7.endsWith;
            r6 = "rad";
            r6 = Reflect.apply(r8, r7, [r6]);
            if (r6) { block = 457; continue; }
            r8 = r7.endsWith;
            r6 = "deg";
            r6 = Reflect.apply(r8, r7, [r6]);
            r10 = void 0;
            if (!r6) { block = 491; continue; }
            r6 = H.globalValue("parseFloat");
            r10 = Reflect.apply(r6, r1, [r7]);
            block = 491; continue;
          case 457:
            r6 = H.globalValue("parseFloat");
            r6 = Reflect.apply(r6, r1, [r7]);
            r8 = H.globalValue("Math");
            r8 = r8.PI;
            r0 = 180;
            r0 = r0 / r8;
            r10 = r6 * r0;
          case 491:
            r6 = H.globalValue("HermesInternal");
            r9 = r6.concat;
            r8 = ")";
            r6 = "skewX(";
            r6 = Reflect.apply(r9, r6, [r10, r8]);
            return r6;
          case 522:
            r6 = H.globalValue("HermesInternal");
            r9 = r6.concat;
            r8 = ")";
            r6 = "scale(1, ";
            r6 = Reflect.apply(r9, r6, [r7, r8]);
            return r6;
          case 553:
            r6 = H.globalValue("HermesInternal");
            r9 = r6.concat;
            r8 = ", 1)";
            r6 = "scale(";
            r6 = Reflect.apply(r9, r6, [r7, r8]);
            return r6;
          case 584:
            r6 = H.globalValue("HermesInternal");
            r9 = r6.concat;
            r8 = ")";
            r6 = "scale(";
            r6 = Reflect.apply(r9, r6, [r7, r8]);
            return r6;
          case 615:
            r5 = r5[6];
            if (typeof r5 === "function") { block = 637; continue; }
            r12 = "Trying to call a non-function";
            r5 = H.invalid(r12);
          case 637:
            r6 = r7.endsWith;
            r5 = "rad";
            r5 = Reflect.apply(r6, r7, [r5]);
            if (r5) { block = 692; continue; }
            r6 = r7.endsWith;
            r5 = "deg";
            r5 = Reflect.apply(r6, r7, [r5]);
            r9 = void 0;
            if (!r5) { block = 726; continue; }
            r5 = H.globalValue("parseFloat");
            r9 = Reflect.apply(r5, r1, [r7]);
            block = 726; continue;
          case 692:
            r5 = H.globalValue("parseFloat");
            r5 = Reflect.apply(r5, r1, [r7]);
            r6 = H.globalValue("Math");
            r6 = r6.PI;
            r0 = 180;
            r0 = r0 / r6;
            r9 = r5 * r0;
          case 726:
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r6 = ")";
            r5 = "rotate(";
            r5 = Reflect.apply(r8, r5, [r9, r6]);
            return r5;
          case 757:
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r6 = ")";
            r5 = "translate(0, ";
            r5 = Reflect.apply(r8, r5, [r7, r6]);
            return r5;
          case 788:
            r4 = H.globalValue("HermesInternal");
            r6 = r4.concat;
            r5 = ", 0)";
            r4 = "translate(";
            r4 = Reflect.apply(r6, r4, [r7, r5]);
            return r4;
        }
      }
    }, env);
  }

  return make1016(void 0);
};
