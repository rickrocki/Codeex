// Metro 156 · FormData
module.exports = function(H) {
  // F157
  function make157(env) {
    return H.capture(function module156(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = exports;
      r1 = globalThis;
      r5 = H.globalValue("Object");
      r4 = r5.defineProperty;
      r3 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r4, r5, [r2, r3, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = make4272(r0); r3 = r1.prototype;
      r5 = r3;
      r4 = "append";
      r3 = make4273(r0);
      H.own(r5, r4, r3, false);
      r4 = "getAll";
      r3 = make4274(r0);
      H.own(r5, r4, r3, false);
      r4 = "getParts";
      r3 = make4275(r0);
      H.own(r5, r4, r3, false);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4272 · FormData
  function make4272(env) {
    return H.capture(function FormData() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      const value2 = [];
      value._parts = value2;
      return value;
    }, env);
  }

  // F4273 · append
  function make4273(env) {
    return H.capture(function append(arg1, arg2) {
      "use strict";
      const get__parts = this._parts;
      const get_push = get__parts.push;
      const value = [];
      value[0] = arg1;
      value[1] = arg2;
      Reflect.apply(get_push, get__parts, [value]);
      return void 0;
    }, env);
  }

  // F4274 · getAll
  function make4274(env) {
    return H.capture(function getAll(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const get__parts = this._parts;
      const get_filter = get__parts.filter;
      const value = make19464(scope);
      const value2 = Reflect.apply(get_filter, get__parts, [value]);
      const get_map = value2.map;
      const value3 = make19465(void 0);
      return Reflect.apply(get_map, value2, [value3]);
    }, env);
  }

  // F4275 · getParts
  function make4275(env) {
    return H.capture(function getParts() {
      "use strict";
      const get__parts = this._parts;
      const get_map = get__parts.map;
      const value = make19466(void 0);
      return Reflect.apply(get_map, get__parts, [value]);
    }, env);
  }

  // F19464
  function make19464(env) {
    return H.capture(function fn19464(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, step;
      r2 = arg1;
      r1 = H.begin(r2);
      step = H.next(r1); if (step) { r3 = step.value; } else { r1 = r3 = void 0; };
      r4 = r1;
      r2 = void 0;
      r0 = r4 === r2;
      if (!(r0)) {
        r2 = r3;
      }
      if (!(r0)) {
        H.close(r1, false);
      }
      r1 = env;
      r1 = r1[0];
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F19465
  function make19465(env) {
    return H.capture(function fn19465(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, step, caught;
      r3 = arg1;
      r1 = H.begin(r3);
      r0 = r3;
      step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
      r0 = r1;
      r5 = void 0;
      r2 = r0 === r5;
      r0 = void 0;
      if (!(r2)) {
        step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
        r3 = r1;
        r3 = r3 === r5;
        r0 = void 0;
        r2 = r3;
        if (!(r3)) {
          r0 = r4;
          r2 = r3;
        }
      }
      if (!(r2)) {
        r2 = r1;
        H.close(r2, false);
      }
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  // F19466
  function make19466(env) {
    return H.capture(function fn19466(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r5 = arg1;
      r3 = H.begin(r5);
      r4 = r5;
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r4 = r3;
      r1 = void 0;
      r0 = r4 === r1;
      r4 = void 0;
      if (!(r0)) {
        r4 = r6;
      }
      r7 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r6 = r3;
        r2 = r6 === r1;
        r7 = void 0;
        r0 = r2;
        if (!(r2)) {
          r7 = r5;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = "form-data; name=\"";
      r3 = r3 + r4;
      r5 = {"content-disposition": null};
      r10 = "\"";
      r3 = r3 + r10;
      r5["content-disposition"] = r3;
      if (!(!(typeof r7 === "object"))) {
        r3 = globalThis;
        r8 = H.globalValue("Array");
        r6 = r8.isArray;
        r6 = Reflect.apply(r6, r8, [r7]);
        if (!(r6)) {
          if (r7) {
            r6 = r7.name;
            if (!(!(typeof r6 === "string"))) {
              r6 = r5["content-disposition"];
              r13 = r7.name;
              r9 = H.globalValue("encodeURIComponent");
              r12 = r13.replace;
              r11 = "_";
              r8 = new RegExp("\\/", "g");
              r8 = Reflect.apply(r12, r13, [r8, r11]);
              r9 = Reflect.apply(r9, r1, [r8]);
              r3 = H.globalValue("HermesInternal");
              r8 = r3.concat;
              r3 = "; filename=\"";
              r3 = Reflect.apply(r8, r3, [r9, r10]);
              r3 = r6 + r3;
              r5["content-disposition"] = r3;
            }
            r3 = r7.type;
            if (!(!(typeof r3 === "string"))) {
              r3 = r7.type;
              r5["content-type"] = r3;
            }
            r3 = {};
            r15 = r3;
            r14 = r7;
            r6 = H.spread(r15, r14);
            H.own(r3, "headers", r5);
            H.own(r3, "fieldName", r4);
            return r3;
          }
        }
      }
      r3 = {string: null, headers: null, fieldName: null};
      r6 = globalThis;
      r6 = H.globalValue("String");
      r6 = Reflect.apply(r6, r1, [r7]);
      r3.string = r6;
      r3.headers = r5;
      r3.fieldName = r4;
      return r3;
    }, env);
  }

  return make157(void 0);
};
