// Metro 1913 · parseSwipeWhen
module.exports = function(H) {
  // F1914
  function make1914(env) {
    return H.capture(function module1913(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = make13536(void 0);
      scope[1] = make13537(scope);
      const fn_parseSwipeWhen = make13538(void 0);
      scope[2] = fn_parseSwipeWhen;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.parseSwipeWhen = fn_parseSwipeWhen;
      exports.swipeForUrl = make13539(scope);
      exports.swipeWhenOfManifest = make13540(scope);
      return void 0;
    }, env);
  }

  // F13536 · pathOf
  function make13536(env) {
    return H.capture(function pathOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = r4.split;
      r2 = "#";
      r2 = Reflect.apply(r3, r4, [r2]);
      r4 = r2[0];
      r3 = r4.split;
      r2 = "?";
      r2 = Reflect.apply(r3, r4, [r2]);
      r5 = r2[0];
      r4 = r5.replace;
      r3 = "";
      r2 = new RegExp("^[a-zA-Z][\\w+.-]*:\\/\\/[^/]*", "");
      r2 = Reflect.apply(r4, r5, [r2, r3]);
      r5 = "/";
      r4 = r5;
      if (!(r2 === r3)) {
        r4 = r2;
      }
      r3 = r4.length;
      r0 = 1;
      r2 = r4;
      if (!(!(r3 > r0))) {
        r3 = r4.endsWith;
        r3 = Reflect.apply(r3, r4, [r5]);
        r2 = r4;
        if (r3) {
          r3 = r4.slice;
          r1 = -1;
          r0 = 0;
          r2 = Reflect.apply(r3, r4, [r0, r1]);
        }
      }
      return r2;
    }, env);
  }

  // F13537 · ruleToRegExp
  function make13537(env) {
    return H.capture(function ruleToRegExp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r0 = r1.trim;
              r2 = Reflect.apply(r0, r1, []);
              r3 = "";
              if (r2 === r3) { block = 158; continue; }
              r0 = env;
              r1 = r0[0];
              r0 = void 0;
              r2 = Reflect.apply(r1, r0, [r2]);
              r1 = r2.split;
              r4 = "/";
              r5 = Reflect.apply(r1, r2, [r4]);
              r2 = r5.filter;
              r1 = make24418(r0);
              r2 = Reflect.apply(r2, r5, [r1]);
              r1 = r2.map;
              r0 = make24419(r0);
              r1 = Reflect.apply(r1, r2, [r0]);
              r0 = r1.join;
              r1 = Reflect.apply(r0, r1, [r3]);
              handler = 152;
              r0 = globalThis;
              r2 = H.globalValue("RegExp");
              if (r1 === r3) { block = 106; continue; }
              r4 = r1;
            case 106:
              handler = 152;
              r0 = H.globalValue("HermesInternal");
              r3 = r0.concat;
              r1 = "/?$";
              r0 = "^";
              r7 = Reflect.apply(r3, r0, [r4, r1]);
              r1 = void 0;
              r8 = r1;
              r0 = Reflect.construct(r2, [r7]);
              handler = -1;
              r0 = H.isObject(r0) ? r0 : r1;
              return r0;
            case 152:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 158:
              handler = -1;
              r0 = null;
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

  // F13538 · parseSwipeWhen
  function make13538(env) {
    return H.capture(function parseSwipeWhen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r8 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r7 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r1]);
              r0 = [];
              if (r2) { block = 38; continue; }
              return r0;
            case 38:
              handler = -1;
              r6 = r1;
              r2 = H.begin(r6);
              r5 = "off";
              r4 = "on";
              r3 = "";
              r1 = null;
            case 58:
              handler = -1;
              r12 = r6;
              step = H.next(r2); if (step) { r12 = step.value; } else { r2 = r12 = void 0; };
              r13 = r2;
              if (r13 === r8) { block = 239; continue; }
              handler = 232;
              r11 = r12;
              if (!(typeof r12 === "object")) { block = 227; continue; }
              r12 = r11;
              if (r12 === r1) { block = 227; continue; }
              r14 = H.globalValue("Array");
              r13 = r14.isArray;
              r12 = r11;
              r12 = Reflect.apply(r13, r14, [r12]);
              if (r12) { block = 227; continue; }
              r13 = r11;
              r12 = r13.path;
              r10 = r12;
              r9 = r13.swipe;
              if (!(typeof r12 === "string")) { block = 222; continue; }
              r13 = r10;
              r12 = r13.trim;
              r12 = Reflect.apply(r12, r13, []);
              if (r12 === r3) { block = 222; continue; }
              r12 = r9;
              if (r12 === r4) { block = 173; continue; }
              r12 = r9;
              if (!(r12 === r5)) { block = 217; continue; }
            case 173:
              handler = 232;
              r13 = r0.push;
              r12 = {path: null, swipe: null};
              r15 = r10;
              r14 = r15.trim;
              r14 = Reflect.apply(r14, r15, []);
              r12.path = r14;
              r14 = r9;
              r12.swipe = r14;
              r12 = Reflect.apply(r13, r0, [r12]);
              block = 58; continue;
            case 217:
              handler = 232;
              block = 58; continue;
            case 222:
              handler = 232;
              block = 58; continue;
            case 227:
              handler = 232;
              block = 58; continue;
            case 232:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 239:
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

  // F13539 · swipeForUrl
  function make13539(env) {
    return H.capture(function swipeForUrl(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = arg3;
              r7 = void 0;
              r1 = void 0;
              r8 = void 0;
              r4 = r3.length;
              r2 = 0;
              if (r4 === r2) { block = 142; continue; }
              r4 = arg2;
              r2 = r4.trim;
              r5 = Reflect.apply(r2, r4, []);
              r2 = "";
              if (r5 === r2) { block = 142; continue; }
              r6 = env;
              r2 = r6[0];
              r5 = Reflect.apply(r2, r7, [r4]);
              r4 = r3;
              r2 = H.begin(r4);
              r3 = null;
            case 63:
              handler = -1;
              r9 = r4;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r10 = r2;
              if (r10 === r7) { block = 140; continue; }
              handler = 133;
              r1 = r9;
              r10 = r6[1];
              r9 = r9.path;
              r9 = Reflect.apply(r10, r7, [r9]);
              r8 = r9;
              if (r9 === r3) { block = 117; continue; }
              r10 = r8;
              r9 = r10.test;
              r9 = Reflect.apply(r9, r10, [r5]);
              if (r9) { block = 119; continue; }
            case 117:
              handler = 133;
              block = 63; continue;
            case 119:
              handler = 133;
              r1 = r1.swipe;
              handler = -1;
              r3 = r2;
              H.close(r3, false);
              return r1;
            case 133:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 140:
              handler = -1;
              return r0;
            case 142:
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

  // F13540 · swipeWhenOfManifest
  function make13540(env) {
    return H.capture(function swipeWhenOfManifest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      if (!(!(typeof r1 === "object"))) {
        r0 = null;
        if (!(r1 === r0)) {
          r2 = globalThis;
          r3 = H.globalValue("Array");
          r2 = r3.isArray;
          r2 = Reflect.apply(r2, r3, [r1]);
          if (!(r2)) {
            r2 = env;
            r2 = r2[2];
            r1 = r1.swipeWhen;
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          }
        }
      }
      r1 = [];
      return r1;
    }, env);
  }

  // F24418
  function make24418(env) {
    return H.capture(function fn24418(arg1) {
      return arg1 !== "";
    }, env);
  }

  // F24419
  function make24419(env) {
    return H.capture(function fn24419(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r0 = "**";
      if (!(r3 === r0)) {
        r0 = "*";
        if (!(r3 === r0)) {
          r2 = r3.replace;
          r1 = "\\$&";
          r0 = new RegExp("[.*+?^${}()|[\\]\\\\]", "g");
          r2 = Reflect.apply(r2, r3, [r0, r1]);
          r0 = globalThis;
          r0 = H.globalValue("HermesInternal");
          r1 = r0.concat;
          r0 = "/";
          r0 = Reflect.apply(r1, r0, [r2]);
          return r0;
        }
        r0 = "/[^/]+";
        return r0;
      }
      r0 = "(?:/[^/]+)*";
      return r0;
    }, env);
  }

  return make1914(void 0);
};
