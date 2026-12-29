// Metro 207 · IntersectionObserver
module.exports = function(H) {
  // F208
  function make208(env) {
    return H.capture(function module207(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = H.scope(env);
      r3 = metroRequire;
      r4 = exports;
      r1 = dependencies;
      r0 = void 0;
      r2 = make4459(r0);
      r5[2] = r2;
      r2 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r7, r8, [r4, r6, r2]);
      r4.default = r0;
      r2 = r1[0];
      r7 = Reflect.apply(r3, r0, [r2]);
      r6 = r7.default;
      r2 = r1[1];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = Reflect.apply(r6, r7, [r2]);
      r5[0] = r2;
      r2 = r1[2];
      r7 = Reflect.apply(r3, r0, [r2]);
      r6 = r7.default;
      r2 = r1[3];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = Reflect.apply(r6, r7, [r2]);
      r5[1] = r2;
      r2 = make4460(r5); r6 = r2.prototype;
      r7 = r6;
      r8 = "root";
      r6 = make4461(r0);
      H.accessors(r7, r8, r6, r0, false);
      r8 = "rootMargin";
      r6 = make4462(r0);
      H.accessors(r7, r8, r6, r0, false);
      r8 = "thresholds";
      r6 = make4463(r0);
      H.accessors(r7, r8, r6, r0, false);
      r8 = "rnRootThresholds";
      r6 = make4464(r0);
      H.accessors(r7, r8, r6, r0, false);
      r8 = "delay";
      r6 = make4465(r0);
      H.accessors(r7, r8, r6, r0, false);
      r8 = "scrollMargin";
      r6 = make4466(r0);
      H.accessors(r7, r8, r6, r0, false);
      r8 = "trackVisibility";
      r6 = make4467(r0);
      H.accessors(r7, r8, r6, r0, false);
      r8 = "observe";
      r6 = make4468(r5);
      H.own(r7, r8, r6, false);
      r8 = "unobserve";
      r6 = make4469(r5);
      H.own(r7, r8, r6, false);
      r8 = "disconnect";
      r6 = make4470(r0);
      H.own(r7, r8, r6, false);
      r6 = "_getOrCreateIntersectionObserverId";
      r5 = make4471(r5);
      H.own(r7, r6, r5, false);
      r6 = "__getObserverID";
      r5 = make4472(r0);
      H.own(r7, r6, r5, false);
      r4.default = r2;
      r1 = r1[4];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.setPlatformObject;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F4459 · normalizeRootMargin
  function make4459(env) {
    return H.capture(function normalizeRootMargin(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r5 = void 0;
              r6 = void 0;
              r0 = null;
              if (r2 == r0) { block = 483; continue; }
              r0 = "";
              if (r2 === r0) { block = 483; continue; }
              if (!(typeof r2 === "string")) { block = 452; continue; }
              r1 = r2.trim;
              r2 = Reflect.apply(r1, r2, []);
              if (r2 === r0) { block = 444; continue; }
              r1 = r2.split;
              r0 = new RegExp("\\s+", "");
              r1 = Reflect.apply(r1, r2, [r0]);
              r0 = r1.length;
              r3 = 4;
              if (r0 > r3) { block = 413; continue; }
              r4 = new RegExp("^-?\\d+(\\.\\d+)?(px|%)$", "");
              r0 = r1;
              r2 = H.begin(r0);
            case 110:
              handler = -1;
              r7 = r0;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r5) { block = 206; continue; }
              handler = 199;
              r6 = r8;
              r7 = r4.test;
              r7 = Reflect.apply(r7, r4, [r8]);
              if (r7) { block = 197; continue; }
              r7 = globalThis;
              r9 = H.globalValue("SyntaxError");
              r11 = r6;
              r7 = H.globalValue("HermesInternal");
              r10 = r7.concat;
              r8 = "' is not a valid length. Only 'px' and '%' units are allowed.";
              r7 = "Failed to construct 'IntersectionObserver': Failed to parse rootMargin: '";
              r13 = Reflect.apply(r10, r7, [r11, r8]);
              r8 = void 0;
              r14 = r8;
              r7 = Reflect.construct(r9, [r13]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 197:
              handler = 199;
              block = 110; continue;
            case 199:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 206:
              handler = -1;
              r0 = r1.length;
              r2 = 1;
              if (r2 === r0) { block = 358; continue; }
              r2 = 2;
              if (r2 === r0) { block = 317; continue; }
              r2 = 3;
              if (r2 === r0) { block = 276; continue; }
              r2 = r1;
              if (r3 === r0) { block = 397; continue; }
              r0 = globalThis;
              r4 = H.globalValue("SyntaxError");
              r3 = void 0;
              r13 = "Failed to construct 'IntersectionObserver': Failed to parse rootMargin.";
              r14 = r3;
              r0 = Reflect.construct(r4, [r13]);
              r0 = H.isObject(r0) ? r0 : r3;
              throw r0;
            case 276:
              handler = -1;
              r3 = r1[0];
              r0 = [];
              r0[0] = r3;
              r3 = r1[1];
              r0[1] = r3;
              r3 = r1[2];
              r0[2] = r3;
              r3 = r1[1];
              r0[3] = r3;
              r2 = r0;
              block = 397; continue;
            case 317:
              handler = -1;
              r3 = r1[0];
              r0 = [];
              r0[0] = r3;
              r3 = r1[1];
              r0[1] = r3;
              r3 = r1[0];
              r0[2] = r3;
              r3 = r1[1];
              r0[3] = r3;
              r2 = r0;
              block = 397; continue;
            case 358:
              handler = -1;
              r3 = r1[0];
              r0 = [];
              r0[0] = r3;
              r3 = r1[0];
              r0[1] = r3;
              r3 = r1[0];
              r0[2] = r3;
              r1 = r1[0];
              r0[3] = r1;
              r2 = r0;
            case 397:
              handler = -1;
              r1 = r2.join;
              r0 = " ";
              r0 = Reflect.apply(r1, r2, [r0]);
              return r0;
            case 413:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("SyntaxError");
              r1 = void 0;
              r13 = "Failed to construct 'IntersectionObserver': Failed to parse rootMargin: Too many values (expected 1-4).";
              r14 = r1;
              r0 = Reflect.construct(r2, [r13]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
            case 444:
              handler = -1;
              r0 = "0px 0px 0px 0px";
              return r0;
            case 452:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("TypeError");
              r1 = void 0;
              r13 = "Failed to construct 'IntersectionObserver': Failed to read the 'rootMargin' property from 'IntersectionObserverInit': The provided value is not of type 'string'.";
              r14 = r1;
              r0 = Reflect.construct(r2, [r13]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
            case 483:
              handler = -1;
              r0 = "0px 0px 0px 0px";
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

  // F4460 · IntersectionObserver
  function make4460(env) {
    return H.capture(function IntersectionObserver(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = new.target;
            r5 = r5.prototype;
            r6 = Object.setPrototypeOf({_observationTargets: null}, r5);
            r5 = globalThis;
            r7 = H.globalValue("Set");
            r8 = void 0;
            r19 = r8;
            r7 = Reflect.construct(r7, []);
            r7 = H.isObject(r7) ? r7 : r8;
            r6._observationTargets = r7;
            r8 = arg1;
            r1 = null;
            if (r8 == r1) { block = 984; continue; }
            if (!(typeof r8 === "function")) { block = 955; continue; }
            r9 = arg2;
            r3 = r9 == r1;
            r2 = void 0;
            r10 = void 0;
            if (r3) { block = 85; continue; }
            r10 = r9.root;
          case 85:
            r7 = env;
            if (r10 == r1) { block = 152; continue; }
            r3 = r9 == r1;
            r11 = void 0;
            if (r3) { block = 107; continue; }
            r11 = r9.root;
          case 107:
            r10 = r7[0];
            r10 = r10.default;
            r3 = r11 instanceof r10;
            if (r3) { block = 152; continue; }
            r12 = H.globalValue("TypeError");
            r11 = void 0;
            r18 = "Failed to construct 'IntersectionObserver': Failed to read the 'root' property from 'IntersectionObserverInit': The provided value is not of type '(null or ReactNativeElement)";
            r19 = r11;
            r10 = Reflect.construct(r12, [r18]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 152:
            if (r9 == r1) { block = 170; continue; }
            r10 = "delay";
            r3 = r10 in r9;
            if (r3) { block = 926; continue; }
          case 170:
            if (r9 == r1) { block = 188; continue; }
            r10 = "scrollMargin";
            r3 = r10 in r9;
            if (r3) { block = 897; continue; }
          case 188:
            if (r9 == r1) { block = 206; continue; }
            r10 = "trackVisibility";
            r3 = r10 in r9;
            if (r3) { block = 868; continue; }
          case 206:
            r6._callback = r8;
            r3 = r9 == r1;
            r10 = void 0;
            if (r3) { block = 229; continue; }
            r10 = r9.rnRootThreshold;
          case 229:
            r11 = H.globalValue("Array");
            r8 = r11.isArray;
            r8 = Reflect.apply(r8, r11, [r10]);
            r12 = r10;
            if (r8) { block = 421; continue; }
            r3 = r12 == r1;
            r11 = null;
            if (r3) { block = 399; continue; }
            r8 = H.globalValue("Number");
            r8 = Reflect.apply(r8, r2, [r12]);
            r13 = H.globalValue("Number");
            r10 = r13.isFinite;
            r10 = Reflect.apply(r10, r13, [r8]);
            if (r10) { block = 354; continue; }
            r14 = H.globalValue("TypeError");
            r10 = H.globalValue("HermesInternal");
            r16 = r10.concat;
            r15 = "' property from 'IntersectionObserverInit': The provided double value is non-finite.";
            r13 = "rnRootThreshold";
            r10 = "Failed to read the '";
            r18 = Reflect.apply(r16, r10, [r13, r15]);
            r13 = void 0;
            r19 = r13;
            r10 = Reflect.construct(r14, [r18]);
            r10 = H.isObject(r10) ? r10 : r13;
            throw r10;
          case 354:
            r0 = 0;
            if (r8 < r0) { block = 370; continue; }
            r0 = 1;
            r11 = r8;
            if (!(r11 > r0)) { block = 399; continue; }
          case 370:
            r13 = H.globalValue("RangeError");
            r10 = void 0;
            r18 = "Failed to construct 'IntersectionObserver': Threshold values must be numbers between 0 and 1";
            r19 = r10;
            r8 = Reflect.construct(r13, [r18]);
            r8 = H.isObject(r8) ? r8 : r10;
            throw r8;
          case 399:
            r3 = r11 == r1;
            r8 = null;
            if (r3) { block = 419; continue; }
            r10 = [];
            r10[0] = r11;
            r8 = r10;
          case 419:
            block = 485; continue;
          case 421:
            r11 = r12.map;
            r10 = make19535(r2);
            r12 = Reflect.apply(r11, r12, [r10]);
            r11 = r12.filter;
            r10 = make19536(r2);
            r12 = Reflect.apply(r11, r12, [r10]);
            r11 = r12.sort;
            r10 = make19537(r2);
            r11 = Reflect.apply(r11, r12, [r10]);
            r12 = r11.length;
            r0 = 0;
            r10 = null;
            if (r12 === r0) { block = 482; continue; }
            r10 = r11;
          case 482:
            r8 = r10;
          case 485:
            r6._rootThresholds = r8;
            r3 = r9 == r1;
            r10 = void 0;
            if (r3) { block = 508; continue; }
            r10 = r9.threshold;
          case 508:
            r8 = r6._rootThresholds;
            r3 = r8 != r1;
            r11 = H.globalValue("Array");
            r8 = r11.isArray;
            r8 = Reflect.apply(r8, r11, [r10]);
            r12 = r10;
            if (r8) { block = 726; continue; }
            r4 = r12 == r1;
            r10 = null;
            if (r4) { block = 688; continue; }
            r8 = H.globalValue("Number");
            r8 = Reflect.apply(r8, r2, [r12]);
            r13 = H.globalValue("Number");
            r11 = r13.isFinite;
            r11 = Reflect.apply(r11, r13, [r8]);
            if (r11) { block = 643; continue; }
            r14 = H.globalValue("TypeError");
            r11 = H.globalValue("HermesInternal");
            r16 = r11.concat;
            r15 = "' property from 'IntersectionObserverInit': The provided double value is non-finite.";
            r13 = "threshold";
            r11 = "Failed to read the '";
            r18 = Reflect.apply(r16, r11, [r13, r15]);
            r13 = void 0;
            r19 = r13;
            r11 = Reflect.construct(r14, [r18]);
            r11 = H.isObject(r11) ? r11 : r13;
            throw r11;
          case 643:
            r0 = 0;
            if (r8 < r0) { block = 659; continue; }
            r0 = 1;
            r10 = r8;
            if (!(r10 > r0)) { block = 688; continue; }
          case 659:
            r13 = H.globalValue("RangeError");
            r11 = void 0;
            r18 = "Failed to construct 'IntersectionObserver': Threshold values must be numbers between 0 and 1";
            r19 = r11;
            r8 = Reflect.construct(r13, [r18]);
            r8 = H.isObject(r8) ? r8 : r11;
            throw r8;
          case 688:
            if (r10 == r1) { block = 702; continue; }
            r8 = [];
            r8[0] = r10;
            block = 803; continue;
          case 702:
            if (r3) { block = 717; continue; }
            r10 = [0];
            block = 721; continue;
          case 717:
            r10 = [];
          case 721:
            r8 = r10;
            block = 803; continue;
          case 726:
            r10 = r12.length;
            r0 = 0;
            if (r10 > r0) { block = 758; continue; }
            if (r3) { block = 752; continue; }
            r8 = [0];
            block = 803; continue;
          case 752:
            r8 = [];
            block = 803; continue;
          case 758:
            r11 = r12.map;
            r10 = make19532(r2);
            r12 = Reflect.apply(r11, r12, [r10]);
            r11 = r12.map;
            r10 = make19533(r2);
            r12 = Reflect.apply(r11, r12, [r10]);
            r11 = r12.sort;
            r10 = make19534(r2);
            r8 = Reflect.apply(r11, r12, [r10]);
          case 803:
            r6._thresholds = r8;
            r3 = r9 == r1;
            r8 = void 0;
            if (r3) { block = 824; continue; }
            r8 = r9.root;
          case 824:
            if (!(r8 == r1)) { block = 830; continue; }
            r8 = null;
          case 830:
            r6._root = r8;
            r8 = r7[2];
            r1 = r9 == r1;
            r7 = void 0;
            if (r1) { block = 855; continue; }
            r7 = r9.rootMargin;
          case 855:
            r7 = Reflect.apply(r8, r2, [r7]);
            r6._rootMargin = r7;
            return r6;
          case 868:
            r8 = H.globalValue("Error");
            r7 = void 0;
            r18 = "Failed to construct 'IntersectionObserver': The 'trackVisibility' option is not supported.";
            r19 = r7;
            r6 = Reflect.construct(r8, [r18]);
            r6 = H.isObject(r6) ? r6 : r7;
            throw r6;
          case 897:
            r8 = H.globalValue("Error");
            r7 = void 0;
            r18 = "Failed to construct 'IntersectionObserver': The 'scrollMargin' option is not supported.";
            r19 = r7;
            r6 = Reflect.construct(r8, [r18]);
            r6 = H.isObject(r6) ? r6 : r7;
            throw r6;
          case 926:
            r8 = H.globalValue("Error");
            r7 = void 0;
            r18 = "Failed to construct 'IntersectionObserver': The 'delay' option is not supported.";
            r19 = r7;
            r6 = Reflect.construct(r8, [r18]);
            r6 = H.isObject(r6) ? r6 : r7;
            throw r6;
          case 955:
            r8 = H.globalValue("TypeError");
            r7 = void 0;
            r18 = "Failed to construct 'IntersectionObserver': parameter 1 is not of type 'Function'.";
            r19 = r7;
            r6 = Reflect.construct(r8, [r18]);
            r6 = H.isObject(r6) ? r6 : r7;
            throw r6;
          case 984:
            r7 = H.globalValue("TypeError");
            r6 = void 0;
            r18 = "Failed to construct 'IntersectionObserver': 1 argument required, but only 0 present.";
            r19 = r6;
            r5 = Reflect.construct(r7, [r18]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
        }
      }
    }, env);
  }

  // F4461 · get root
  function make4461(env) {
    return H.capture(function fn4461() {
      "use strict";
      return this._root;
    }, env);
  }

  // F4462 · get rootMargin
  function make4462(env) {
    return H.capture(function fn4462() {
      "use strict";
      return this._rootMargin;
    }, env);
  }

  // F4463 · get thresholds
  function make4463(env) {
    return H.capture(function fn4463() {
      "use strict";
      return this._thresholds;
    }, env);
  }

  // F4464 · get rnRootThresholds
  function make4464(env) {
    return H.capture(function fn4464() {
      "use strict";
      return this._rootThresholds;
    }, env);
  }

  // F4465 · get delay
  function make4465(env) {
    return H.capture(function fn4465() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["Failed to read the 'delay' property from 'IntersectionObserver': This property is not supported."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F4466 · get scrollMargin
  function make4466(env) {
    return H.capture(function fn4466() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["Failed to read the 'scrollMargin' property from 'IntersectionObserver': This property is not supported."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F4467 · get trackVisibility
  function make4467(env) {
    return H.capture(function fn4467() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["Failed to read the 'trackVisibility' property from 'IntersectionObserver': This property is not supported."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F4468 · observe
  function make4468(env) {
    return H.capture(function observe(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = env;
        r1 = r2[0];
        r1 = r1.default;
        r0 = r3 instanceof r1;
        if (!(r0)) {
          r1 = globalThis;
          r5 = H.globalValue("TypeError");
          r4 = void 0;
          r7 = "Failed to execute 'observe' on 'IntersectionObserver': parameter 1 is not of type 'ReactNativeElement'.";
          r8 = r4;
          r1 = Reflect.construct(r5, [r7]);
          r1 = H.isObject(r1) ? r1 : r4;
          throw r1;
        }
        r1 = this;
        r5 = r1._observationTargets;
        r4 = r5.has;
        r4 = Reflect.apply(r4, r5, [r3]);
        if (!(r4)) {
          r5 = r2[1];
          r4 = r5.observe;
          r2 = {intersectionObserverId: null, root: null, target: null};
          r6 = r1._getOrCreateIntersectionObserverId;
          r6 = Reflect.apply(r6, r1, []);
          r2.intersectionObserverId = r6;
          r6 = r1._root;
          r2.root = r6;
          r2.target = r3;
          r2 = Reflect.apply(r4, r5, [r2]);
          if (r2) {
            r2 = r1._observationTargets;
            r1 = r2.add;
            r1 = Reflect.apply(r1, r2, [r3]);
          }
          r0 = void 0;
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r1 = globalThis;
      r3 = H.globalValue("TypeError");
      r2 = void 0;
      r7 = "Failed to execute 'observe' on 'IntersectionObserver': parameter 1 is null or undefined.";
      r8 = r2;
      r1 = Reflect.construct(r3, [r7]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F4469 · unobserve
  function make4469(env) {
    return H.capture(function unobserve(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r7 = arg1;
      r2 = r3[0];
      r2 = r2.default;
      r1 = r7 instanceof r2;
      if (!(r1)) {
        r2 = globalThis;
        r5 = H.globalValue("TypeError");
        r4 = void 0;
        r9 = "Failed to execute 'unobserve' on 'IntersectionObserver': parameter 1 is not of type 'ReactNativeElement'.";
        r10 = r4;
        r2 = Reflect.construct(r5, [r9]);
        r2 = H.isObject(r2) ? r2 : r4;
        throw r2;
      }
      r2 = this;
      r5 = r2._observationTargets;
      r4 = r5.has;
      r4 = Reflect.apply(r4, r5, [r7]);
      if (!(r4)) {
        r1 = void 0;
        return r1;
      }
      r5 = r2._intersectionObserverId;
      r1 = null;
      if (!(r5 == r1)) {
        r4 = r3[1];
        r3 = r4.unobserve;
        r3 = Reflect.apply(r3, r4, [r5, r7]);
        r6 = r2._observationTargets;
        r3 = r6.delete;
        r3 = Reflect.apply(r3, r6, [r7]);
        r3 = r2._observationTargets;
        r3 = r3.size;
        r0 = 0;
        if (!(!(r3 === r0))) {
          r3 = r4.unregisterObserver;
          r3 = Reflect.apply(r3, r4, [r5]);
          r2._intersectionObserverId = r1;
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4470 · disconnect
  function make4470(env) {
    return H.capture(function disconnect() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = this;
              r1 = r3._observationTargets;
              r0 = r1.keys;
              r0 = Reflect.apply(r0, r1, []);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 26:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 60; continue; }
              handler = 53;
              r4 = r3.unobserve;
              r4 = Reflect.apply(r4, r3, [r5]);
              block = 26; continue;
            case 53:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 60:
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

  // F4471 · _getOrCreateIntersectionObserverId
  function make4471(env) {
    return H.capture(function _getOrCreateIntersectionObserverId() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = this;
      r1 = r3._intersectionObserverId;
      r0 = null;
      if (!(!(r1 == r0))) {
        r2 = env;
        r5 = r2[1];
        r4 = r5.registerObserver;
        r2 = r3._callback;
        r2 = Reflect.apply(r4, r5, [r3, r2]);
        r3._intersectionObserverId = r2;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F4472 · __getObserverID
  function make4472(env) {
    return H.capture(function __getObserverID() {
      "use strict";
      return this._intersectionObserverId;
    }, env);
  }

  // F19532
  function make19532(env) {
    return H.capture(function fn19532(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r2 = null;
            r1 = r5 == r2;
            if (r1) { block = 152; continue; }
            r3 = globalThis;
            r4 = H.globalValue("Number");
            r1 = void 0;
            r4 = Reflect.apply(r4, r1, [r5]);
            r6 = H.globalValue("Number");
            r5 = r6.isFinite;
            r5 = Reflect.apply(r5, r6, [r4]);
            if (r5) { block = 107; continue; }
            r7 = H.globalValue("TypeError");
            r5 = H.globalValue("HermesInternal");
            r9 = r5.concat;
            r8 = "' property from 'IntersectionObserverInit': The provided double value is non-finite.";
            r6 = "threshold";
            r5 = "Failed to read the '";
            r11 = Reflect.apply(r9, r5, [r6, r8]);
            r6 = void 0;
            r12 = r6;
            r5 = Reflect.construct(r7, [r11]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 107:
            r0 = 0;
            if (r4 < r0) { block = 123; continue; }
            r0 = 1;
            r2 = r4;
            if (!(r2 > r0)) { block = 152; continue; }
          case 123:
            r5 = H.globalValue("RangeError");
            r4 = void 0;
            r11 = "Failed to construct 'IntersectionObserver': Threshold values must be numbers between 0 and 1";
            r12 = r4;
            r3 = Reflect.construct(r5, [r11]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
          case 152:
            return r2;
        }
      }
    }, env);
  }

  // F19533
  function make19533(env) {
    return H.capture(function fn19533(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = 0;
      }
      return r2;
    }, env);
  }

  // F19534
  function make19534(env) {
    return H.capture(function fn19534(arg1, arg2) {
      return arg1 - arg2;
    }, env);
  }

  // F19535
  function make19535(env) {
    return H.capture(function fn19535(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r2 = null;
            r1 = r5 == r2;
            if (r1) { block = 152; continue; }
            r3 = globalThis;
            r4 = H.globalValue("Number");
            r1 = void 0;
            r4 = Reflect.apply(r4, r1, [r5]);
            r6 = H.globalValue("Number");
            r5 = r6.isFinite;
            r5 = Reflect.apply(r5, r6, [r4]);
            if (r5) { block = 107; continue; }
            r7 = H.globalValue("TypeError");
            r5 = H.globalValue("HermesInternal");
            r9 = r5.concat;
            r8 = "' property from 'IntersectionObserverInit': The provided double value is non-finite.";
            r6 = "rnRootThreshold";
            r5 = "Failed to read the '";
            r11 = Reflect.apply(r9, r5, [r6, r8]);
            r6 = void 0;
            r12 = r6;
            r5 = Reflect.construct(r7, [r11]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 107:
            r0 = 0;
            if (r4 < r0) { block = 123; continue; }
            r0 = 1;
            r2 = r4;
            if (!(r2 > r0)) { block = 152; continue; }
          case 123:
            r5 = H.globalValue("RangeError");
            r4 = void 0;
            r11 = "Failed to construct 'IntersectionObserver': Threshold values must be numbers between 0 and 1";
            r12 = r4;
            r3 = Reflect.construct(r5, [r11]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
          case 152:
            return r2;
        }
      }
    }, env);
  }

  // F19536
  function make19536(env) {
    return H.capture(function fn19536(arg1) {
      return arg1 != null;
    }, env);
  }

  // F19537
  function make19537(env) {
    return H.capture(function fn19537(arg1, arg2) {
      return arg1 - arg2;
    }, env);
  }

  return make208(void 0);
};
