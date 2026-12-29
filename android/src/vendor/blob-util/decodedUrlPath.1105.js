// Metro 1105 · decodedUrlPath
module.exports = function(H) {
  // F1106
  function make1106(env) {
    return H.capture(function module1105(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_decodedUrlPath = make8237(void 0);
      scope[1] = fn_decodedUrlPath;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.decodedUrlPath = fn_decodedUrlPath;
      exports.pathOf = make8236(scope);
      const value2 = new RegExp("^file:\\/\\/(localhost)?", "i");
      scope[0] = value2;
      return void 0;
    }, env);
  }

  // F8236 · pathOf
  function make8236(env) {
    return H.capture(function pathOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      if (!(!(typeof r1 === "string"))) {
        r2 = env;
        r5 = r2[0];
        r3 = r5.test;
        r3 = Reflect.apply(r3, r5, [r1]);
        if (r3) {
          r3 = r2[1];
          r4 = r1.replace;
          r2 = "";
          r2 = Reflect.apply(r4, r1, [r5, r2]);
          r0 = void 0;
          r2 = Reflect.apply(r3, r0, [r2]);
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F8237 · decodedUrlPath
  function make8237(env) {
    return H.capture(function decodedUrlPath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r8 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r2 = [];
              r3 = r0.split;
              r1 = "/";
              r4 = Reflect.apply(r3, r0, [r1]);
              r7 = r4;
              r3 = H.begin(r7);
              r6 = "\\";
              r5 = "\u0000";
              r4 = globalThis;
            case 49:
              handler = -1;
              r12 = r7;
              step = H.next(r3); if (step) { r12 = step.value; } else { r3 = r12 = void 0; };
              r13 = r3;
              if (r13 === r8) { block = 204; continue; }
              handler = 197;
              r11 = r12;
              r10 = void 0;
              handler = 187;
              r13 = H.globalValue("decodeURIComponent");
              r12 = r11;
              r10 = Reflect.apply(r13, r8, [r12]);
              handler = 197;
              r13 = r10;
              r12 = r13.includes;
              r12 = Reflect.apply(r12, r13, [r1]);
              if (r12) { block = 114; continue; }
              r14 = r10;
              r13 = r14.includes;
              r12 = Reflect.apply(r13, r14, [r5]);
            case 114:
              handler = 197;
              if (r12) { block = 145; continue; }
              r14 = r10;
              r13 = r14.split;
              r15 = Reflect.apply(r13, r14, [r6]);
              r14 = r15.some;
              r13 = make21298(r8);
              r12 = Reflect.apply(r14, r15, [r13]);
            case 145:
              handler = 197;
              r9 = r12;
              r13 = r10;
              r12 = r11;
              if (r13 === r12) { block = 164; continue; }
              r12 = r9;
              if (r12) { block = 179; continue; }
            case 164:
              handler = 197;
              r13 = r2.push;
              r12 = r10;
              r12 = Reflect.apply(r13, r2, [r12]);
              block = 49; continue;
            case 179:
              handler = -1;
              r4 = r3;
              H.close(r4, false);
              return r0;
            case 187:
              handler = 197;
              r4 = caught;
              handler = -1;
              r4 = r3;
              H.close(r4, false);
              return r0;
            case 197:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 204:
              handler = -1;
              r0 = r2.join;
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

  // F21298
  function make21298(env) {
    return H.capture(function fn21298(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = ".";
      r0 = r3 === r2;
      if (!(r0)) {
        r2 = "..";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  return make1106(void 0);
};
