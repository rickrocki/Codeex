// Metro 149 · Blob
module.exports = function(H) {
  // F150
  function make150(env) {
    return H.capture(function module149(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r1 = metroRequire;
      r3[0] = r1;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r1 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r5, r6, [r2, r4, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = make4245(r3); r4 = r1.prototype;
      r5 = r4;
      r6 = "data";
      r4 = make4246(r0);
      H.accessors(r5, r6, r0, r4, false);
      r4 = make4247(r0);
      H.accessors(r5, r6, r4, r0, false);
      r6 = "slice";
      r4 = make4248(r3);
      H.own(r5, r6, r4, false);
      r4 = "close";
      r3 = make4249(r3);
      H.own(r5, r4, r3, false);
      r4 = "size";
      r3 = make4250(r0);
      H.accessors(r5, r4, r3, r0, false);
      r4 = "type";
      r3 = make4251(r0);
      H.accessors(r5, r4, r3, r0, false);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4245 · Blob
  function make4245(env) {
    return H.capture(function Blob() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = new.target;
      r1 = r1.prototype;
      r5 = arguments[0];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = [];
      }
      r2 = env;
      r1 = H.objectOf(r1);
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r2 = Reflect.apply(r3, r0, [r2]);
      r4 = r2.default;
      r3 = r4.createFromParts;
      r2 = arguments[1];
      r2 = Reflect.apply(r3, r4, [r5, r2]);
      r2 = r2.data;
      r1.data = r2;
      return r1;
    }, env);
  }

  // F4246 · set data
  function make4246(env) {
    return H.capture(function fn4246(arg1) {
      "use strict";
      this._data = arg1;
      return void 0;
    }, env);
  }

  // F4247 · get data
  function make4247(env) {
    return H.capture(function fn4247() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = this;
      r1 = r0._data;
      if (!(r1)) {
        r1 = globalThis;
        r3 = H.globalValue("Error");
        r2 = void 0;
        r4 = "Blob has been closed and is no longer available";
        r5 = r2;
        r1 = Reflect.construct(r3, [r4]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      r0 = r0._data;
      return r0;
    }, env);
  }

  // F4248 · slice
  function make4248(env) {
    return H.capture(function slice() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r13 = arguments[0];
      r1 = void 0;
      if (!(!(r13 === r1))) {
        r13 = 0;
      }
      r6 = arguments[2];
      if (!(!(r6 === r1))) {
        r6 = "";
      }
      r5 = this;
      r2 = env;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r2 = Reflect.apply(r3, r1, [r2]);
      r4 = r2.default;
      r3 = r5.data;
      r2 = r3.offset;
      r3 = r3.size;
      r7 = r3;
      r8 = r2;
      if (!(!(typeof r13 === "number"))) {
        r0 = 0;
        r11 = r13;
        if (!(!(r11 < r0))) {
          r9 = globalThis;
          r12 = H.globalValue("Math");
          r10 = r12.max;
          r9 = r5.size;
          r9 = r9 + r13;
          r11 = Reflect.apply(r10, r12, [r9, r0]);
        }
        if (!(!(r11 > r3))) {
          r11 = r3;
        }
        r10 = arguments[1];
        r2 = r2 + r11;
        r7 = r3 - r11;
        r8 = r2;
        if (!(!(typeof r10 === "number"))) {
          r3 = r10;
          if (!(!(r3 < r0))) {
            r9 = r5.size;
            r3 = r9 + r10;
          }
          r9 = r5.size;
          if (!(!(r3 > r9))) {
            r3 = r5.size;
          }
          r9 = globalThis;
          r10 = H.globalValue("Math");
          r9 = r10.max;
          r3 = r3 - r11;
          r7 = Reflect.apply(r9, r10, [r3, r0]);
          r8 = r2;
        }
      }
      r3 = r4.createFromOptions;
      r2 = {blobId: null, offset: null, size: null, type: null, __collector: null};
      r9 = r5.data;
      r9 = r9.blobId;
      r2.blobId = r9;
      r2.offset = r8;
      r2.size = r7;
      r2.type = r6;
      r5 = r5.data;
      r5 = r5.__collector;
      r2.__collector = r5;
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F4249 · close
  function make4249(env) {
    return H.capture(function close() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_default = value4.default;
      const get_release = get_default.release;
      const get_data = this.data;
      const get_blobId = get_data.blobId;
      Reflect.apply(get_release, get_default, [get_blobId]);
      this.data = null;
      return void 0;
    }, env);
  }

  // F4250 · get size
  function make4250(env) {
    return H.capture(function fn4250() {
      "use strict";
      const get_data = this.data;
      return get_data.size;
    }, env);
  }

  // F4251 · get type
  function make4251(env) {
    return H.capture(function fn4251() {
      "use strict";
      var r0, r1;
      r0 = this;
      r0 = r0.data;
      r0 = r0.type;
      if (!(r0)) {
        r0 = "";
      }
      return r0;
    }, env);
  }

  return make150(void 0);
};
