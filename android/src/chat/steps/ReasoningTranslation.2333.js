// Metro 2333 · ReasoningTranslation
module.exports = function(H) {
  // F2334
  function make2334(env) {
    return H.capture(function module2333(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = H.scope(env);
      r7 = metroRequire;
      r3 = exports;
      r2 = dependencies;
      r5 = make16277(r4);
      r4[2] = r5;
      r6 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r9, r10, [r3, r8, r6]);
      r1 = void 0;
      r3.REASONING_TRANSLATION_MAX_LENGTH = r1;
      r3.ReasoningTranslation = r1;
      r3.splitReasoningText = r5;
      r5 = r2[0];
      r6 = Reflect.apply(r7, r1, [r5]);
      r5 = r6.default;
      r2 = r2[1];
      r2 = Reflect.apply(r7, r1, [r2]);
      r2 = Reflect.apply(r5, r6, [r2]);
      r4[0] = r2;
      r0 = 4000;
      r3.REASONING_TRANSLATION_MAX_LENGTH = r0;
      r4[1] = r0;
      r2 = make16278(r1); r5 = r2.prototype;
      r6 = r5;
      r7 = "update";
      r5 = make16279(r4);
      H.own(r6, r7, r5, false);
      r7 = "retry";
      r5 = make16280(r1);
      H.own(r6, r7, r5, false);
      r7 = "dispose";
      r5 = make16281(r1);
      H.own(r6, r7, r5, false);
      r7 = "next";
      r5 = make16282(r1);
      H.own(r6, r7, r5, false);
      r7 = "emit";
      r5 = make16283(r1);
      H.own(r6, r7, r5, false);
      r5 = "drain";
      r4 = make16284(r4);
      H.own(r6, r5, r4, false);
      r3.ReasoningTranslation = r2;
      return r1;
    }, env);
  }

  // F16277 · splitReasoningText
  function make16277(env) {
    return H.capture(function splitReasoningText(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_split = arg1.split;
      const value = new RegExp("((?:\\r?\\n)[\\t ]*(?:\\r?\\n)(?:[\\t ]*(?:\\r?\\n))*)", "");
      const value2 = Reflect.apply(get_split, arg1, [value]);
      scope[1] = value2;
      const value3 = [];
      scope[2] = value3;
      scope[3] = make26792(scope);
      const get_forEach = value2.forEach;
      const value4 = make26793(scope);
      Reflect.apply(get_forEach, value2, [value4]);
      return value3;
    }, env);
  }

  // F16278 · ReasoningTranslation
  function make16278(env) {
    return H.capture(function ReasoningTranslation(arg1, arg2, arg3) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({text: "", segments: null, translated: null, controller: null, activeText: null, failed: false, disposed: false}, get_prototype);
      const value2 = [];
      value.segments = value2;
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      value.translated = value4;
      value.targetLanguage = arg1;
      value.translate = arg2;
      value.publish = arg3;
      return value;
    }, env);
  }

  // F16279 · update
  function make16279(env) {
    return H.capture(function update(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = this;
              r0 = void 0;
              r4 = void 0;
              r1 = r2.disposed;
              if (r1) { block = 261; continue; }
              r1 = env;
              r5 = arg1;
              r3 = arg2;
              r2.text = r5;
              r1 = r1[2];
              r1 = Reflect.apply(r1, r0, [r5, r3]);
              r2.segments = r1;
              r1 = globalThis;
              r5 = H.globalValue("Set");
              r6 = r2.segments;
              r3 = r6.filter;
              r1 = make26794(r0);
              r6 = Reflect.apply(r3, r6, [r1]);
              r3 = r6.map;
              r1 = make26795(r0);
              r10 = Reflect.apply(r3, r6, [r1]);
              r3 = void 0;
              r11 = r3;
              r1 = Reflect.construct(r5, [r10]);
              r5 = H.isObject(r1) ? r1 : r3;
              r3 = r2.translated;
              r1 = r3.keys;
              r6 = Reflect.apply(r1, r3, []);
              r1 = r6;
              r3 = H.begin(r1);
            case 130:
              handler = -1;
              r6 = r1;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r6 = r3;
              if (r6 === r0) { block = 188; continue; }
              handler = 181;
              r4 = r7;
              r6 = r5.has;
              r6 = Reflect.apply(r6, r5, [r7]);
              if (r6) { block = 179; continue; }
              r8 = r2.translated;
              r7 = r8.delete;
              r6 = r4;
              r6 = Reflect.apply(r7, r8, [r6]);
            case 179:
              handler = 181;
              block = 130; continue;
            case 181:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 188:
              handler = -1;
              r3 = r2.activeText;
              r1 = null;
              if (r3 === r1) { block = 239; continue; }
              r4 = r5.has;
              r3 = r2.activeText;
              r3 = Reflect.apply(r4, r5, [r3]);
              if (r3) { block = 239; continue; }
              r3 = r2.controller;
              if (r3 == r1) { block = 239; continue; }
              r1 = r3.abort;
              r1 = Reflect.apply(r1, r3, []);
            case 239:
              handler = -1;
              r1 = r2.emit;
              r1 = Reflect.apply(r1, r2, []);
              r1 = r2.drain;
              r1 = Reflect.apply(r1, r2, []);
              return r0;
            case 261:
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

  // F16280 · retry
  function make16280(env) {
    return H.capture(function retry() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = this;
      r1 = r2.disposed;
      if (!(r1)) {
        r1 = r2.failed;
        if (r1) {
          r0 = false;
          r2.failed = r0;
          r1 = r2.emit;
          r1 = Reflect.apply(r1, r2, []);
          r1 = r2.drain;
          r1 = Reflect.apply(r1, r2, []);
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F16281 · dispose
  function make16281(env) {
    return H.capture(function dispose() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = this;
      r0 = true;
      r1.disposed = r0;
      r3 = r1.controller;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.abort;
        r2 = Reflect.apply(r2, r3, []);
      }
      r2 = r1.translated;
      r1 = r2.clear;
      r1 = Reflect.apply(r1, r2, []);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F16282 · next
  function make16282(env) {
    return H.capture(function next() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      const get_segments = this.segments;
      const get_find = get_segments.find;
      const value = make26796(scope);
      return Reflect.apply(get_find, get_segments, [value]);
    }, env);
  }

  // F16283 · emit
  function make16283(env) {
    return H.capture(function emit() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = this;
      r2 = H.scope(env);
      r2[0] = r4;
      r3 = r4.disposed;
      if (!(r3)) {
        r3 = r4.publish;
        r5 = r4.failed;
        if (!(r5)) {
          r6 = r4.segments;
          r5 = r6.map;
          r2 = make26797(r2);
          r6 = Reflect.apply(r5, r6, [r2]);
          r5 = r6.join;
          r2 = "";
          r5 = Reflect.apply(r5, r6, [r2]);
        } else {
          r5 = r4.text;
        }
        r2 = {text: null, pending: null, failed: null};
        r2.text = r5;
        r5 = r4.failed;
        r0 = !r5;
        if (!(r5)) {
          r5 = r4.next;
          r5 = Reflect.apply(r5, r4, []);
          r1 = void 0;
          r0 = r5 !== r1;
        }
        r2.pending = r0;
        r5 = r4.failed;
        r2.failed = r5;
        r2 = Reflect.apply(r3, r4, [r2]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F16284 · drain
  function make16284(env) {
    return H.capture(function drain() {
      "use strict";
      const scope = H.scope(null);
      scope[0] = this;
      const value = env[0];
      const get_default = value.default;
      const value2 = make26798(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F26792 · append
  function make26792(env) {
    return H.capture(function append(arg1, arg2) {
    }, env);
  }

  // F26793
  function make26793(env) {
    return H.capture(function fn26793(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r12 = arg1;
            r11 = arg2;
            r3 = 2;
            r3 = r11 % r3;
            r1 = 1;
            if (r3 === r1) { block = 332; continue; }
            r10 = r9[3];
            r13 = r9[0];
            r7 = !r13;
            if (!r13) { block = 57; continue; }
            r13 = r9[1];
            r13 = r13.length;
            r3 = r13 - r1;
            r7 = r11 < r3;
          case 57:
            if (typeof r10 === "function") { block = 75; continue; }
            r22 = "Trying to call a non-function";
            r10 = H.invalid(r22);
          case 75:
            r10 = H.scope(env);
            r10[0] = r7;
            r13 = [];
            r10[1] = r13;
            r11 = r12.length;
            r16 = env.p;
            r7 = r16[1];
            r2 = 0;
            r4 = 57343;
            r5 = 56320;
            r6 = 56319;
            r3 = 55296;
            r15 = r12;
            r14 = r15;
            if (!(r11 > r7)) { block = 305; continue; }
          case 141:
            r7 = r16[1];
            r11 = r15.slice;
            r0 = r7 + r1;
            r18 = Reflect.apply(r11, r15, [r2, r0]);
            r17 = r18.search;
            r11 = new RegExp("\\s+\\S*$", "");
            r17 = Reflect.apply(r17, r18, [r11]);
            r18 = r15;
            r11 = r7;
            if (!(r17 > r2)) { block = 198; continue; }
            r11 = r17;
          case 198:
            r17 = r18.charCodeAt;
            r0 = r11 - r1;
            r20 = Reflect.apply(r17, r18, [r0]);
            r17 = r18.charCodeAt;
            r19 = Reflect.apply(r17, r18, [r11]);
            r17 = r11;
            if (!(r20 >= r3)) { block = 256; continue; }
            r17 = r11;
            if (!(r20 <= r6)) { block = 256; continue; }
            r17 = r11;
            if (!(r19 >= r5)) { block = 256; continue; }
            r17 = r11;
            if (!(r19 <= r4)) { block = 256; continue; }
            r17 = r11 - r1;
          case 256:
            r19 = r13.push;
            r11 = r18.slice;
            r11 = Reflect.apply(r11, r18, [r2, r17]);
            r11 = Reflect.apply(r19, r13, [r11]);
            r11 = r18.slice;
            r17 = Reflect.apply(r11, r18, [r17]);
            r11 = r17.length;
            r15 = r17;
            r14 = r15;
            if (r11 > r7) { block = 141; continue; }
          case 305:
            r11 = r13.push;
            r11 = Reflect.apply(r11, r13, [r14]);
            r11 = r13.forEach;
            r10 = make33900(r10);
            r10 = Reflect.apply(r11, r13, [r10]);
            block = 360; continue;
          case 332:
            r11 = r9[2];
            r10 = r11.push;
            r9 = {text: null, translate: false};
            r9.text = r12;
            r9 = Reflect.apply(r10, r11, [r9]);
          case 360:
            r7 = void 0;
            return r7;
        }
      }
    }, env);
  }

  // F26794
  function make26794(env) {
    return H.capture(function fn26794(arg1) {
      "use strict";
      return arg1.translate;
    }, env);
  }

  // F26795
  function make26795(env) {
    return H.capture(function fn26795(arg1) {
      "use strict";
      return arg1.text;
    }, env);
  }

  // F26796
  function make26796(env) {
    return H.capture(function fn26796(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = r2.translate;
      if (r1) {
        r3 = env;
        r3 = r3[0];
        r4 = r3.translated;
        r3 = r4.has;
        r2 = r2.text;
        r2 = Reflect.apply(r3, r4, [r2]);
        r1 = !r2;
      }
      return r1;
    }, env);
  }

  // F26797
  function make26797(env) {
    return H.capture(function fn26797(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r1 = r3.translate;
      if (!(r1)) {
        r1 = r3.text;
      } else {
        r2 = env;
        r2 = r2[0];
        r5 = r2.translated;
        r4 = r5.get;
        r2 = r3.text;
        r2 = Reflect.apply(r4, r5, [r2]);
        r0 = null;
        if (!(!(r2 == r0))) {
          r2 = r3.text;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F26798
  function make26798(env) {
    return H.capture(function fn26798() {
      "use strict";
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33901(scope));
    }, env);
  }

  // F33900
  function make33900(env) {
    return H.capture(function fn33900(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r4 = r5.match;
      r3 = new RegExp("^(\\s*)([\\s\\S]*?)(\\s*)$", "");
      r6 = Reflect.apply(r4, r5, [r3]);
      r3 = r6[1];
      if (r3) {
        r3 = env.p;
        r5 = r3[2];
        r4 = r5.push;
        r3 = {text: null, translate: false};
        r7 = r6[1];
        r3.text = r7;
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r3 = r6[2];
      if (r3) {
        r8 = env;
        r3 = env.p;
        r5 = r3[2];
        r4 = r5.push;
        r3 = {text: null, translate: null};
        r7 = r6[2];
        r3.text = r7;
        r1 = r8[0];
        if (!(r1)) {
          r7 = arg2;
          r8 = r8[1];
          r8 = r8.length;
          r0 = 1;
          r0 = r8 - r0;
          r1 = r7 < r0;
        }
        r3.translate = r1;
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r3 = r6[3];
      if (r3) {
        r3 = env.p;
        r5 = r3[2];
        r4 = r5.push;
        r3 = {text: null, translate: false};
        r6 = r6[3];
        r3.text = r6;
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F33901 · ?anon_0_
  function make33901(env) {
    return H.capture(function fn33901() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 902; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = globalThis;
              r11 = env.p;
              r10 = void 0;
              r9 = null;
              r8 = true;
              if (r14 === r7) { block = 868; continue; }
            case 55:
              handler = 820;
              r2 = r4;
              r1[5] = r4;
              r14 = r1[4];
              if (r13 === r14) { block = 528; continue; }
              if (r5 === r14) { block = 446; continue; }
              if (r4 === r14) { block = 297; continue; }
              if (r3 === r5) { block = 288; continue; }
              if (r3 === r4) { block = 196; continue; }
              r15 = r1[0];
              r14 = r1[1];
              r15[2] = r0;
              r14 = r14[0];
              r14 = r14.disposed;
              if (r14) { block = 187; continue; }
              r14 = r1[0];
              r14 = r14[1];
              r14 = r14.signal;
              r14 = r14.aborted;
              if (r14) { block = 187; continue; }
              r14 = r1[0];
              r15 = r1[1];
              r15 = r15[0];
              r17 = r15.translated;
              r16 = r17.set;
              r15 = r14[0];
              r15 = r15.text;
              r14 = r14[2];
              r14 = Reflect.apply(r16, r17, [r15, r14]);
            case 187:
              handler = 820;
              r1[3] = r5;
              block = 354; continue;
            case 196:
              handler = 820;
              r1[3] = r13;
              r14 = r1[1];
              r15 = r14[0];
              r15.controller = r9;
              r15 = r14[0];
              r15.activeText = r9;
              r14 = r14[0];
              r14 = r14.disposed;
              if (r14) { block = 269; continue; }
              r14 = r1[1];
              r16 = r14[0];
              r15 = r16.emit;
              r15 = Reflect.apply(r15, r16, []);
              r15 = r14[0];
              r14 = r15.drain;
              r14 = Reflect.apply(r14, r15, []);
            case 269:
              handler = 820;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 288:
              handler = 820;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 297:
              handler = 820;
              r14 = r1[1];
              r1[3] = r5;
              r14 = r14[0];
              r14 = r14.disposed;
              if (r14) { block = 354; continue; }
              r14 = r1[0];
              r14 = r14[1];
              r14 = r14.signal;
              r14 = r14.aborted;
              if (r14) { block = 354; continue; }
              r14 = r1[1];
              r14 = r14[0];
              r14.failed = r8;
            case 354:
              handler = 820;
              r1[3] = r13;
              r14 = r1[1];
              r15 = r14[0];
              r15.controller = r9;
              r15 = r14[0];
              r15.activeText = r9;
              r14 = r14[0];
              r14 = r14.disposed;
              if (r14) { block = 427; continue; }
              r14 = r1[1];
              r16 = r14[0];
              r15 = r16.emit;
              r15 = Reflect.apply(r15, r16, []);
              r15 = r14[0];
              r14 = r15.drain;
              r14 = Reflect.apply(r14, r15, []);
            case 427:
              handler = 820;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 446:
              handler = 820;
              r15 = r1[1];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r13;
              r16 = r15[0];
              r16.controller = r9;
              r16 = r15[0];
              r16.activeText = r9;
              r15 = r15[0];
              r15 = r15.disposed;
              if (r15) { block = 526; continue; }
              r15 = r1[1];
              r17 = r15[0];
              r16 = r17.emit;
              r16 = Reflect.apply(r16, r17, []);
              r16 = r15[0];
              r15 = r16.drain;
              r15 = Reflect.apply(r15, r16, []);
            case 526:
              handler = 820;
              throw r14;
            case 528:
              handler = 820;
              if (r3 === r5) { block = 811; continue; }
              if (r3 === r4) { block = 792; continue; }
              r1[1] = r11;
              r16 = H.scope(null);
              r1[0] = r16;
              r16[0] = r10;
              r16[1] = r10;
              r16[2] = r10;
              r14 = r11[0];
              r14 = r14.disposed;
              if (r14) { block = 773; continue; }
              r14 = r11[0];
              r14 = r14.failed;
              if (r14) { block = 773; continue; }
              r14 = r11[0];
              r14 = r14.controller;
              if (r14) { block = 773; continue; }
              r15 = r11[0];
              r14 = r15.next;
              r15 = Reflect.apply(r14, r15, []);
              r16[0] = r15;
              if (r15) { block = 655; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 655:
              handler = 820;
              r14 = H.globalValue("AbortController");
              r17 = void 0;
              r22 = r17;
              r14 = Reflect.construct(r14, []);
              r14 = H.isObject(r14) ? r14 : r17;
              r16[1] = r14;
              r16 = r11[0];
              r16.controller = r14;
              r17 = r11[0];
              r16 = r15.text;
              r17.activeText = r16;
              r1[3] = r4;
              r18 = r11[0];
              r17 = r18.translate;
              r16 = r15.text;
              r15 = r11[0];
              r15 = r15.targetLanguage;
              r14 = r14.signal;
              r15 = Reflect.apply(r17, r18, [r16, r15, r14]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 773:
              handler = 820;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 792:
              handler = 820;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 811:
              handler = 820;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 820:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 859; continue; }
              if (r5 === r14) { block = 850; continue; }
              r1[4] = r4;
              block = 55; continue;
            case 850:
              handler = -1;
              r1[4] = r5;
              block = 55; continue;
            case 859:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 868:
              handler = -1;
              if (r3 === r5) { block = 900; continue; }
              if (r3 === r4) { block = 888; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 888:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 900:
              handler = -1;
              throw r0;
            case 902:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2334(void 0);
};
