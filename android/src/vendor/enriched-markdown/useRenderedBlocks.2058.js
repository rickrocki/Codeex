// Metro 2058 · useRenderedBlocks
module.exports = function(H) {
  // F2059
  function make2059(env) {
    return H.capture(function module2058(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[1] = make14464(scope);
      const fn_renderBlock = make14465(scope);
      scope[2] = fn_renderBlock;
      scope[4] = make14467(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.hasRenderers = make14466(void 0);
      exports.renderBlock = fn_renderBlock;
      exports.useRenderedBlocks = make14468(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      const value3 = [];
      scope[3] = value3;
      return void 0;
    }, env);
  }

  // F14464 · isRenderableChild
  function make14464(env) {
    return H.capture(function isRenderableChild(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r0 = null;
      if (!(r4 == r0)) {
        if (!(typeof r4 === "boolean")) {
          r2 = env;
          r3 = globalThis;
          r5 = H.globalValue("Array");
          r3 = r5.isArray;
          r3 = Reflect.apply(r3, r5, [r4]);
          if (!(r3)) {
            r3 = r2[0];
            r5 = r3.isValidElement;
            r0 = void 0;
            r5 = Reflect.apply(r5, r0, [r4]);
            if (!(r5)) {
              r1 = false;
              return r1;
            }
            r5 = r4.type;
            r3 = r3.Fragment;
            r3 = r5 !== r3;
            if (!(r3)) {
              r6 = r2[1];
              r5 = r4.props;
              r5 = r5.children;
              r3 = Reflect.apply(r6, r0, [r5]);
            }
            return r3;
          }
          r3 = r4.every;
          r2 = r2[1];
          r2 = Reflect.apply(r3, r4, [r2]);
          return r2;
        }
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F14465 · renderBlock
  function make14465(env) {
    return H.capture(function renderBlock(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg2;
              r0 = void 0;
              r1 = void 0;
              r4 = r3.kind;
              r2 = arg1;
              r2 = r2[r4];
              if (!(typeof r2 === "function")) { block = 80; continue; }
              handler = 76;
              r1 = Reflect.apply(r2, r0, [r3]);
              handler = -1;
              r3 = r1;
              r2 = null;
              if (r3 == r2) { block = 74; continue; }
              r2 = r1;
              if (typeof r2 === "boolean") { block = 74; continue; }
              r2 = env;
              r3 = r2[1];
              r2 = r1;
              r2 = Reflect.apply(r3, r0, [r2]);
              if (r2) { block = 72; continue; }
              return r0;
            case 72:
              handler = -1;
              return r1;
            case 74:
              handler = -1;
              return r0;
            case 76:
              handler = -1;
              r1 = caught;
              return r0;
            case 80:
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

  // F14466 · hasRenderers
  function make14466(env) {
    return H.capture(function hasRenderers(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = arg1;
      r1 = null;
      r0 = r4 == r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4.image;
      }
      r0 = typeof r5 === "function";
      if (!(typeof r5 === "function")) {
        r2 = r4 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r4.video;
        }
        r0 = typeof r5 === "function";
      }
      if (!(r0)) {
        r2 = r4 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r4.link;
        }
        r0 = typeof r5 === "function";
      }
      if (!(r0)) {
        r1 = r4 == r1;
        r3 = void 0;
        if (!(r1)) {
          r3 = r4.code;
        }
        r0 = typeof r3 === "function";
      }
      return r0;
    }, env);
  }

  // F14467 · sameBlock
  function make14467(env) {
    return H.capture(function sameBlock(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = H.scope(env);
      r4 = arg1;
      r1[0] = r4;
      r5 = arg2;
      r1[1] = r5;
      r0 = globalThis;
      r3 = H.globalValue("Object");
      r2 = r3.keys;
      r3 = Reflect.apply(r2, r3, [r4]);
      r2 = r3.length;
      r4 = H.globalValue("Object");
      r0 = r4.keys;
      r0 = Reflect.apply(r0, r4, [r5]);
      r0 = r0.length;
      r0 = r2 === r0;
      if (r0) {
        r2 = r3.every;
        r1 = make25211(r1);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F14468 · useRenderedBlocks
  function make14468(env) {
    return H.capture(function useRenderedBlocks(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = H.scope(env);
      r12 = arg1;
      r4[0] = r12;
      r6 = arg2;
      r2 = null;
      r0 = r6 == r2;
      r1 = void 0;
      r5 = void 0;
      if (!(r0)) {
        r5 = r6.image;
      }
      r0 = typeof r5 === "function";
      if (!(typeof r5 === "function")) {
        r3 = r6 == r2;
        r5 = void 0;
        if (!(r3)) {
          r5 = r6.video;
        }
        r0 = typeof r5 === "function";
      }
      if (!(r0)) {
        r3 = r6 == r2;
        r5 = void 0;
        if (!(r3)) {
          r5 = r6.link;
        }
        r0 = typeof r5 === "function";
      }
      if (!(r0)) {
        r3 = r6 == r2;
        r5 = void 0;
        if (!(r3)) {
          r5 = r6.code;
        }
        r0 = typeof r5 === "function";
      }
      r4[1] = r0;
      r10 = void 0;
      if (r0) {
        r3 = r6 == r2;
        r5 = void 0;
        if (!(r3)) {
          r5 = r6.image;
        }
        r10 = r5;
      }
      r4[2] = r10;
      r9 = void 0;
      if (r0) {
        r3 = r6 == r2;
        r5 = void 0;
        if (!(r3)) {
          r5 = r6.video;
        }
        r9 = r5;
      }
      r4[3] = r9;
      r8 = void 0;
      if (r0) {
        r3 = r6 == r2;
        r5 = void 0;
        if (!(r3)) {
          r5 = r6.link;
        }
        r8 = r5;
      }
      r4[4] = r8;
      r7 = void 0;
      if (r0) {
        r2 = r6 == r2;
        r5 = void 0;
        if (!(r2)) {
          r5 = r6.code;
        }
        r7 = r5;
      }
      r5 = env;
      r4[5] = r7;
      r5 = r5[0];
      r13 = r5.useMemo;
      r11 = [];
      r11[0] = r10;
      r11[1] = r9;
      r11[2] = r8;
      r11[3] = r7;
      r6 = make25212(r1);
      r11 = Reflect.apply(r13, r1, [r6, r11]);
      r4[6] = r11;
      r6 = r5.useMemo;
      r5 = [];
      r5[0] = r12;
      r5[1] = r11;
      r5[2] = r0;
      r5[3] = r10;
      r5[4] = r9;
      r5[5] = r8;
      r5[6] = r7;
      r4 = make25213(r4);
      r4 = Reflect.apply(r6, r1, [r4, r5]);
      return r4;
    }, env);
  }

  // F25211
  function make25211(env) {
    return H.capture(function fn25211(arg1) {
      "use strict";
      const value = env[0];
      const value2 = value[arg1];
      const value3 = env[1];
      const value4 = value3[arg1];
      return value2 === value4;
    }, env);
  }

  // F25212
  function make25212(env) {
    return H.capture(function fn25212() {
      "use strict";
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      return H.isObject(value) ? value : void 0;
    }, env);
  }

  // F25213
  function make25213(env) {
    return H.capture(function fn25213() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r4 = void 0;
              r12 = void 0;
              r11 = void 0;
              r5 = void 0;
              r0 = r6[1];
              if (r0) { block = 27; continue; }
              r0 = env.p;
              r0 = r0[3];
              return r0;
            case 27:
              handler = -1;
              r0 = [];
              r1 = globalThis;
              r1 = H.globalValue("Set");
              r2 = void 0;
              r20 = r2;
              r1 = Reflect.construct(r1, []);
              r3 = H.isObject(r1) ? r1 : r2;
              r1 = r6[0];
              r10 = r1;
              r2 = H.begin(r10);
              r9 = null;
              r8 = env.p;
              r1 = 0;
            case 71:
              handler = -1;
              r13 = r10;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r4) { block = 292; continue; }
              handler = 285;
              r12 = r13;
              r15 = r6[6];
              r7 = r15;
              r14 = r15.get;
              r13 = r13.id;
              r13 = Reflect.apply(r14, r15, [r13]);
              r11 = r13;
              if (r13 == r9) { block = 145; continue; }
              r15 = r8[4];
              r13 = r11;
              r14 = r13.block;
              r13 = r12;
              r13 = Reflect.apply(r15, r1, [r14, r13]);
              if (r13) { block = 236; continue; }
            case 145:
              handler = 285;
              r16 = {block: null, element: null};
              r13 = r12;
              r16.block = r13;
              r15 = r8[2];
              r14 = {image: null, video: null, link: null, code: null};
              r17 = r6[2];
              r14.image = r17;
              r17 = r6[3];
              r14.video = r17;
              r17 = r6[4];
              r14.link = r17;
              r17 = r6[5];
              r14.code = r17;
              r14 = Reflect.apply(r15, r4, [r14, r13]);
              r16.element = r14;
              r11 = r16;
              r15 = r7;
              r14 = r15.set;
              r13 = r13.id;
              r13 = Reflect.apply(r14, r15, [r13, r16]);
            case 236:
              handler = 285;
              r14 = r3.add;
              r13 = r12;
              r13 = r13.id;
              r13 = Reflect.apply(r14, r3, [r13]);
              r13 = r11;
              r13 = r13.element;
              if (r13 == r9) { block = 280; continue; }
              r14 = r0.push;
              r13 = r11;
              r13 = Reflect.apply(r14, r0, [r13]);
            case 280:
              handler = 285;
              block = 71; continue;
            case 285:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 292:
              handler = -1;
              r2 = r6[6];
              r7 = r2;
              r1 = r2.keys;
              r8 = Reflect.apply(r1, r2, []);
              r1 = r8;
              r2 = H.begin(r1);
            case 314:
              handler = -1;
              r8 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r4) { block = 373; continue; }
              handler = 366;
              r5 = r9;
              r8 = r3.has;
              r8 = Reflect.apply(r8, r3, [r9]);
              if (r8) { block = 364; continue; }
              r10 = r6[6];
              r7 = r10;
              r9 = r10.delete;
              r8 = r5;
              r8 = Reflect.apply(r9, r10, [r8]);
            case 364:
              handler = 366;
              block = 314; continue;
            case 366:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 373:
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

  return make2059(void 0);
};
