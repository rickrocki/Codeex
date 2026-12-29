// Metro 656 · unprocessObjectFit
module.exports = function(H) {
  // F657
  function make657(env) {
    return H.capture(function module656(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r7 = H.scope(env);
      r5 = exports;
      r4 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r8, r9, [r5, r6, r4]);
      r2 = void 0;
      r5.ERROR_MESSAGES = r2;
      r5.processObjectFit = r2;
      r4 = make6187(r7);
      r5.unprocessObjectFit = r4;
      r8 = [];
      r4 = {code: "(function unsupportedObjectFit_Pnpm_imageTs1(value){return\"Unsupported objectFit: \"+value+\". Expected one of: contain, cover, fill, scale-down, none.\";})"};
      r8[0] = r4;
      r6 = r8;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r8 = r4;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r6;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = {unsupportedObjectFit: null};
      r6 = make20422(r2);
      r0 = 7968852404332.0;
      r6.__workletHash = r0;
      r6.__initData = r8;
      r4.unsupportedObjectFit = r6;
      r5.ERROR_MESSAGES = r4;
      r6 = {contain: "contain", cover: "cover", stretch: "fill", center: void 0, none: "none", repeat: void 0};
      r7[0] = r6;
      r6 = [];
      r7 = {code: "(function pnpm_imageTs2(value){let[OBJECT_FIT_TO_RESIZE_MODE,ERROR_MESSAGES]=this.__closure;if(!Object.prototype.hasOwnProperty.call(OBJECT_FIT_TO_RESIZE_MODE,value)){throw new Error(\"[Reanimated] \"+ERROR_MESSAGES.unsupportedObjectFit(value));}return{resizeMode:OBJECT_FIT_TO_RESIZE_MODE[value]};})"};
      r6[0] = r7;
      r7 = {contain: "contain", cover: "cover", fill: "stretch", "scale-down": "contain", none: "none"};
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
      r4 = make20423(r4);
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      r4.__closure = r7;
      r0 = 13935225632602.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.processObjectFit = r4;
      return r2;
    }, env);
  }

  // F6187 · unprocessObjectFit
  function make6187(env) {
    return H.capture(function unprocessObjectFit(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = "resizeMode";
      r0 = r1 in r2;
      if (r0) {
        r1 = env;
        r3 = r1[0];
        r1 = r2.resizeMode;
        r1 = r3[r1];
        r2.objectFit = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F20422 · unsupportedObjectFit
  function make20422(env) {
    return H.capture(function unsupportedObjectFit(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Unsupported objectFit: ", [arg1, ". Expected one of: contain, cover, fill, scale-down, none."]);
    }, env);
  }

  // F20423 · pnpm_imageTs2
  function make20423(env) {
    return H.capture(function pnpm_imageTs2(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = arg1;
      r0 = globalThis;
      r1 = H.globalValue("Object");
      r1 = r1.prototype;
      r5 = r1.hasOwnProperty;
      r4 = r5.call;
      r1 = r3[0];
      if (!(r4 === Function.prototype.call)) {
        r4 = Reflect.apply(r4, r5, [r1, r2]);
      } else {
        r4 = Reflect.apply(r5, r1, [r2]);
      }
      if (!(r4)) {
        r4 = H.globalValue("Error");
        r5 = r3[1];
        r3 = r5.unsupportedObjectFit;
        r5 = Reflect.apply(r3, r5, [r2]);
        r0 = H.globalValue("HermesInternal");
        r3 = r0.concat;
        r0 = "[Reanimated] ";
        r7 = Reflect.apply(r3, r0, [r5]);
        r3 = void 0;
        r8 = r3;
        r0 = Reflect.construct(r4, [r7]);
        r0 = H.isObject(r0) ? r0 : r3;
        throw r0;
      }
      r0 = {resizeMode: null};
      r1 = r1[r2];
      r0.resizeMode = r1;
      return r0;
    }, env);
  }

  return make657(void 0);
};
