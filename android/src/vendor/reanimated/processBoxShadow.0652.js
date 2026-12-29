// Metro 652 · processBoxShadow
module.exports = function(H) {
  // F653
  function make653(env) {
    return H.capture(function module652(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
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
      r5.processBoxShadow = r2;
      r7 = [];
      r4 = {code: "(function notArrayObject_Pnpm_shadowsTs1(value){return\"Box shadow value must be a string or an array of shadow objects (e.g. [{ offsetX, offsetY, color }]). Received: \"+JSON.stringify(value)+\".\";})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r7 = r4;
      r1 = r7 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r6;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r7 = metroRequire;
      r4 = dependencies;
      r8 = {notArrayObject: null};
      r6 = make20405(r2);
      r0 = 4255840267491.0;
      r6.__workletHash = r0;
      r6.__initData = r9;
      r8.notArrayObject = r6;
      r6 = [];
      r9 = {code: "(function pnpm_shadowsTs2(value,context){let[parseBoxShadowString,ERROR_MESSAGES,processColor]=this.__closure;if(value==='none'){return[];}const parsedShadow=typeof value==='string'?parseBoxShadowString(value):value;if(!Array.isArray(parsedShadow)){throw new Error(\"[Reanimated] \"+ERROR_MESSAGES.notArrayObject(parsedShadow));}return parsedShadow.map(function(shadow){const{color='#000',offsetX=0,offsetY=0,spreadDistance=0,blurRadius=0,...rest}=shadow;return{...rest,blurRadius:parseFloat(blurRadius),color:processColor(color,context),offsetX:parseFloat(offsetX),offsetY:parseFloat(offsetY),spreadDistance:parseFloat(spreadDistance)};});})"};
      r6[0] = r9;
      r9 = r4[0];
      r9 = Reflect.apply(r7, r2, [r9]);
      r9 = r9.parseBoxShadowString;
      r6[1] = r9;
      r6[2] = r8;
      r4 = r4[1];
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.processColor;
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
      r4 = make20406(r4);
      r7 = [];
      r7[0] = r10;
      r7[1] = r9;
      r7[2] = r8;
      r4.__closure = r7;
      r0 = 14199958443518.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.processBoxShadow = r4;
      return r2;
    }, env);
  }

  // F20405 · notArrayObject
  function make20405(env) {
    return H.capture(function notArrayObject(arg1) {
      "use strict";
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = Reflect.apply(get_stringify, global_JSON, [arg1]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Box shadow value must be a string or an array of shadow objects (e.g. [{ offsetX, offsetY, color }]). Received: ", [value, "."]);
    }, env);
  }

  // F20406 · pnpm_shadowsTs2
  function make20406(env) {
    return H.capture(function pnpm_shadowsTs2(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = H.scope(env);
      r5 = arg1;
      r2 = arg2;
      r1[0] = r2;
      r2 = "none";
      if (!(r5 === r2)) {
        r4 = env;
        r3 = r5;
        if (!(!(typeof r3 === "string"))) {
          r2 = r4[0];
          r0 = void 0;
          r3 = Reflect.apply(r2, r0, [r5]);
        }
        r2 = globalThis;
        r6 = H.globalValue("Array");
        r5 = r6.isArray;
        r5 = Reflect.apply(r5, r6, [r3]);
        if (!(r5)) {
          r5 = H.globalValue("Error");
          r6 = r4[1];
          r4 = r6.notArrayObject;
          r6 = Reflect.apply(r4, r6, [r3]);
          r2 = H.globalValue("HermesInternal");
          r4 = r2.concat;
          r2 = "[Reanimated] ";
          r7 = Reflect.apply(r4, r2, [r6]);
          r4 = void 0;
          r8 = r4;
          r2 = Reflect.construct(r5, [r7]);
          r2 = H.isObject(r2) ? r2 : r4;
          throw r2;
        }
        r2 = r3.map;
        r1 = make30852(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      r1 = [];
      return r1;
    }, env);
  }

  // F30852
  function make30852(env) {
    return H.capture(function fn30852(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r9 = arg1;
      r10 = r9.color;
      r1 = void 0;
      if (!(!(r10 === r1))) {
        r10 = "#000";
      }
      r8 = r9.offsetX;
      if (!(!(r8 === r1))) {
        r8 = 0;
      }
      r7 = r9.offsetY;
      if (!(!(r7 === r1))) {
        r7 = 0;
      }
      r5 = r9.spreadDistance;
      if (!(!(r5 === r1))) {
        r5 = 0;
      }
      r11 = r9.blurRadius;
      if (!(!(r11 === r1))) {
        r11 = 0;
      }
      r6 = env;
      r14 = {};
      r2 = null;
      r12 = Object.setPrototypeOf({color: 0, offsetX: 0, offsetY: 0, spreadDistance: 0, blurRadius: 0}, r2);
      r13 = r9;
      r13 = H.spread(r14, r13, r12);
      r3 = {};
      r14 = r3;
      r4 = H.spread(r14, r13);
      r4 = globalThis;
      r9 = H.globalValue("parseFloat");
      r9 = Reflect.apply(r9, r1, [r11]);
      H.own(r3, "blurRadius", r9);
      r9 = env.p;
      r9 = r9[2];
      r6 = r6[0];
      r6 = Reflect.apply(r9, r1, [r10, r6]);
      H.own(r3, "color", r6);
      r6 = H.globalValue("parseFloat");
      r6 = Reflect.apply(r6, r1, [r8]);
      H.own(r3, "offsetX", r6);
      r6 = H.globalValue("parseFloat");
      r6 = Reflect.apply(r6, r1, [r7]);
      H.own(r3, "offsetY", r6);
      r4 = H.globalValue("parseFloat");
      r4 = Reflect.apply(r4, r1, [r5]);
      H.own(r3, "spreadDistance", r4);
      return r3;
    }, env);
  }

  return make653(void 0);
};
