// Metro 41 · processTransformOrigin
module.exports = function(H) {
  // F42
  function make42(env) {
    return H.capture(function module41(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make3264(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = new RegExp("(top|bottom|left|right|center|-?\\d*\\.?\\d+(?:%|px)|0)", "gi");
      scope[1] = value5;
      scope[2] = 0;
      scope[3] = 1;
      scope[4] = 2;
      return void 0;
    }, env);
  }

  // F3264 · processTransformOrigin
  function make3264(env) {
    return H.capture(function processTransformOrigin(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r28 = arg1;
            r11 = r28;
            if (!(typeof r11 === "string")) { block = 476; continue; }
            r27 = env;
            r13 = r27[1];
            r1 = 0;
            r13.lastIndex = r1;
            r26 = ["50%", "50%", 0];
            r6 = r27[2];
            r12 = r13.exec;
            r12 = Reflect.apply(r12, r13, [r28]);
            r25 = "Transform-origin %s can only be used for x-position";
            r7 = void 0;
            r24 = "100%";
            r23 = "left";
            r22 = "50%";
            r21 = "Could not parse transform-origin: %s";
            r9 = false;
            r20 = "center";
            r19 = "right";
            r10 = null;
            r18 = "Transform-origin %s can only be used for y-position";
            r17 = "top";
            r16 = "Transform-origin value %s cannot be used for z-position";
            r15 = globalThis;
            r14 = "%";
            r13 = "bottom";
            r2 = 1;
            r11 = r26;
            if (!r12) { block = 476; continue; }
          case 131:
            r31 = r12[0];
            r29 = r31.toLowerCase;
            r30 = Reflect.apply(r29, r31, []);
            r5 = r6;
            r0 = r5 + r2;
            if (r23 === r30) { block = 410; continue; }
            if (r19 === r30) { block = 410; continue; }
            if (r17 === r30) { block = 262; continue; }
            if (r13 === r30) { block = 262; continue; }
            if (r20 === r30) { block = 226; continue; }
            r29 = r31.endsWith;
            r29 = Reflect.apply(r29, r31, [r14]);
            if (r29) { block = 214; continue; }
            r29 = H.globalValue("parseFloat");
            r29 = Reflect.apply(r29, r7, [r31]);
            r26[r5] = r29;
            r3 = r0;
            block = 450; continue;
          case 214:
            r26[r5] = r31;
            r3 = r0;
            block = 450; continue;
          case 226:
            r29 = r27[0];
            r29 = r29.default;
            r4 = r27[4];
            r4 = r5 !== r4;
            r29 = Reflect.apply(r29, r7, [r4, r16, r31]);
            r26[r5] = r22;
            r3 = r0;
            block = 450; continue;
          case 262:
            r29 = r27[0];
            r32 = r29.default;
            r4 = r27[4];
            r8 = r5 !== r4;
            r32 = Reflect.apply(r32, r7, [r8, r18, r31]);
            r8 = r27[3];
            r32 = r24;
            if (!(r30 === r17)) { block = 299; continue; }
            r32 = 0;
          case 299:
            r26[r8] = r32;
            r8 = r27[2];
            r3 = r0;
            if (!(r5 === r8)) { block = 450; continue; }
            r33 = r27[1];
            r32 = r33.exec;
            r32 = Reflect.apply(r32, r33, [r28]);
            r11 = r26;
            if (r32 == r10) { block = 476; continue; }
            r33 = r32[0];
            r32 = r33.toLowerCase;
            r32 = Reflect.apply(r32, r33, []);
            if (r23 === r32) { block = 401; continue; }
            if (r19 === r32) { block = 392; continue; }
            if (r20 === r32) { block = 383; continue; }
            r29 = r29.default;
            r29 = Reflect.apply(r29, r7, [r9, r21, r28]);
            r3 = r4;
            block = 450; continue;
          case 383:
            r26[r8] = r22;
            r3 = r4;
            block = 450; continue;
          case 392:
            r26[r8] = r24;
            r3 = r4;
            block = 450; continue;
          case 401:
            r26[r8] = r1;
            r3 = r4;
            block = 450; continue;
          case 410:
            r29 = r27[0];
            r29 = r29.default;
            r4 = r27[2];
            r5 = r5 === r4;
            r29 = Reflect.apply(r29, r7, [r5, r25, r31]);
            r29 = r24;
            if (!(r30 === r23)) { block = 443; continue; }
            r29 = 0;
          case 443:
            r26[r4] = r29;
            r3 = r0;
          case 450:
            r30 = r27[1];
            r29 = r30.exec;
            r12 = Reflect.apply(r29, r30, [r28]);
            r6 = r3;
            r11 = r26;
            if (r12) { block = 131; continue; }
          case 476:
            return r11;
        }
      }
    }, env);
  }

  return make42(void 0);
};
