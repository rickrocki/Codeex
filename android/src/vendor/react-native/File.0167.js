// Metro 167 · File
module.exports = function(H) {
  // F168
  function make168(env) {
    return H.capture(function module167(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r6 = metroRequire;
      r3[0] = r6;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r5 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r2, r5, r4]);
      r0 = void 0;
      r2.default = r0;
      r4 = r1[0];
      r5 = Reflect.apply(r6, r0, [r4]);
      r4 = r5.default;
      r1 = r1[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r4, r5, [r1]);
      r1 = r1.default;
      r1 = H.derived(make4305(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "name";
      r4 = make4306(r3);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "lastModified";
      r4 = make4307(r0);
      H.accessors(r6, r5, r4, r0, false);
      r3[2] = r1;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4305 · File
  function make4305(env) {
    return H.capture(function File(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r8 = arg1;
      r5 = arg2;
      r6 = r3[0];
      r4 = r3[1];
      r4 = r4[2];
      r2 = void 0;
      r6 = Reflect.apply(r6, r2, [r4]);
      r1 = null;
      r0 = r8 != r1;
      if (r0) {
        r0 = r5 != r1;
      }
      r7 = arg3;
      r4 = "Failed to construct `File`: Must pass both `parts` and `name` arguments.";
      r4 = Reflect.apply(r6, r2, [r0, r4]);
      r6 = new.target;
      r3 = r3[2];
      r3 = H.proto(r3);
      r4 = void 0;
      r11 = r4;
      r10 = r8;
      r9 = r7;
      r3 = Reflect.construct(r3, [r10, r9], r6);
      r3 = H.isObject(r3) ? r3 : r4;
      r4 = H.EMPTY;
      if (r4 !== H.EMPTY) H.invalid('Repeated super call');
      r4 = r3.data;
      r4.name = r5;
      return r3;
    }, env);
  }

  // F4306 · get name
  function make4306(env) {
    return H.capture(function fn4306() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_data = this.data;
      const get_name = get_data.name;
      const value5 = get_name != null;
      value4(value5, "Files must have a name set.");
      const get_data2 = this.data;
      return get_data2.name;
    }, env);
  }

  // F4307 · get lastModified
  function make4307(env) {
    return H.capture(function fn4307() {
      "use strict";
      var r0, r1;
      r1 = this;
      r1 = r1.data;
      r1 = r1.lastModified;
      if (!(r1)) {
        r1 = 0;
      }
      return r1;
    }, env);
  }

  return make168(void 0);
};
