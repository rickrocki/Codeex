// Metro 703 · wrapRegExp
module.exports = function(H) {
  // F704
  function make704(env) {
    return H.capture(function module703(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = moduleRecord;
      scope[2] = dependencies;
      const fn__wrapRegExp = make6524(scope);
      scope[3] = fn__wrapRegExp;
      moduleRecord.exports = fn__wrapRegExp;
      const get_exports = moduleRecord.exports;
      get_exports.__esModule = true;
      const get_exports2 = moduleRecord.exports;
      const get_exports3 = moduleRecord.exports;
      get_exports2.default = get_exports3;
      return void 0;
    }, env);
  }

  // F6524 · _wrapRegExp
  function make6524(env) {
    return H.capture(function _wrapRegExp() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r0 = void 0;
      r2 = void 0;
      r4 = H.thisArg(this);
      r3 = env;
      r5 = H.scope(env);
      r7 = make20548(r5);
      r5[2] = r7;
      r6 = r3[1];
      r8 = make20549(r5);
      r3[3] = r8;
      r6.exports = r8;
      r8 = r6.exports;
      r1 = true;
      r8.__esModule = r1;
      r8 = r6.exports;
      r6 = r6.exports;
      r8.default = r6;
      r6 = globalThis;
      r8 = H.globalValue("RegExp");
      r8 = r8.prototype;
      r5[0] = r8;
      r8 = H.globalValue("WeakMap");
      r9 = void 0;
      r12 = r9;
      r8 = Reflect.construct(r8, []);
      r8 = H.isObject(r8) ? r8 : r9;
      r5[1] = r8;
      r9 = r3[0];
      r8 = r3[2];
      r8 = r8[1];
      r9 = Reflect.apply(r9, r0, [r8]);
      r8 = H.globalValue("RegExp");
      r8 = Reflect.apply(r9, r0, [r7, r8]);
      r9 = r7.prototype;
      r8 = make20550(r5);
      r9.exec = r8;
      r7 = r7.prototype;
      r6 = H.globalValue("Symbol");
      r6 = r6.replace;
      r5 = make20551(r5);
      r7[r6] = r5;
      r3 = r3[3];
      r5 = r3.apply;
      if (!(r5 === Function.prototype.apply)) {
        r2 = arguments;
        r2 = Reflect.apply(r5, r3, [r4, r2]);
      } else {
        r11 = r3;
        r10 = r4;
        r2 = Reflect.apply(r11, r10, arguments);
      }
      return r2;
    }, env);
  }

  // F20548 · BabelRegExp
  function make20548(env) {
    return H.capture(function BabelRegExp(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r7 = arg1;
      r5 = arg3;
      r2 = globalThis;
      r3 = H.globalValue("RegExp");
      r0 = void 0;
      r2 = arg2;
      r3 = Reflect.apply(r3, r0, [r7, r2]);
      r4 = r1[1];
      r2 = r4.set;
      if (!(r5)) {
        r6 = r4.get;
        r5 = Reflect.apply(r6, r4, [r7]);
      }
      r2 = Reflect.apply(r2, r4, [r3, r5]);
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[2];
      r2 = r2[0];
      r2 = Reflect.apply(r4, r0, [r2]);
      r1 = r1[2];
      r1 = r1.prototype;
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r1;
    }, env);
  }

  // F20549 · _wrapRegExp
  function make20549(env) {
    return H.capture(function _wrapRegExp(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r8 = arg1;
      r6 = arg2;
      r1 = r3[2];
      r2 = r1.prototype;
      r4 = globalThis;
      r4 = H.globalValue("RegExp");
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r8, r0]);
      r5 = r3[1];
      r3 = r5.set;
      if (!(r6)) {
        r7 = r5.get;
        r6 = Reflect.apply(r7, r5, [r8]);
      }
      r2 = H.objectOf(r2);
      r3 = Reflect.apply(r3, r5, [r4, r6]);
      r3 = env.p;
      r5 = r3[0];
      r3 = r3[2];
      r3 = r3[0];
      r3 = Reflect.apply(r5, r0, [r3]);
      r1 = r1.prototype;
      r1 = Reflect.apply(r3, r0, [r4, r1]);
      r1 = H.isObject(r1) ? r1 : r2;
      return r1;
    }, env);
  }

  // F20550
  function make20550(env) {
    return H.capture(function fn20550(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r7 = H.thisArg(this);
      r3 = env;
      r4 = arg1;
      r1 = r3[0];
      r2 = r1.exec;
      r1 = r2.call;
      if (!(r1 === Function.prototype.call)) {
        r1 = Reflect.apply(r1, r2, [r7, r4]);
      } else {
        r1 = Reflect.apply(r2, r7, [r4]);
      }
      if (r1) {
        r2 = H.scope(null);
        r2[0] = r1;
        r6 = r3[1];
        r3 = r6.get;
        r8 = Reflect.apply(r3, r6, [r7]);
        r2[1] = r8;
        r4 = globalThis;
        r5 = H.globalValue("Object");
        r3 = r5.keys;
        r8 = Reflect.apply(r3, r5, [r8]);
        r5 = r8.reduce;
        r9 = H.globalValue("Object");
        r3 = r9.create;
        r0 = null;
        r3 = Reflect.apply(r3, r9, [r0]);
        r2 = make30896(r2);
        r2 = Reflect.apply(r5, r8, [r2, r3]);
        r1.groups = r2;
        r3 = r1.indices;
        if (r3) {
          r2 = H.scope(null);
          r2[0] = r3;
          r5 = r6.get;
          r7 = Reflect.apply(r5, r6, [r7]);
          r2[1] = r7;
          r6 = H.globalValue("Object");
          r5 = r6.keys;
          r6 = Reflect.apply(r5, r6, [r7]);
          r5 = r6.reduce;
          r7 = H.globalValue("Object");
          r4 = r7.create;
          r4 = Reflect.apply(r4, r7, [r0]);
          r2 = make30896(r2);
          r2 = Reflect.apply(r5, r6, [r2, r4]);
          r3.groups = r2;
        }
      }
      return r1;
    }, env);
  }

  // F20551
  function make20551(env) {
    return H.capture(function fn20551(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = H.thisArg(this);
      r0 = env;
      r1 = H.scope(env);
      r3 = arg1;
      r7 = arg2;
      r1[0] = r7;
      if (!(typeof r7 === "string")) {
        if (!(typeof r7 === "function")) {
          r5 = r0[0];
          r2 = globalThis;
          r2 = H.globalValue("Symbol");
          r2 = r2.replace;
          r5 = r5[r2];
          r2 = r5.call;
          if (!(r2 === Function.prototype.call)) {
            r2 = Reflect.apply(r2, r5, [r4, r3, r7]);
          } else {
            r2 = Reflect.apply(r5, r4, [r3, r7]);
          }
          return r2;
        }
        r1[2] = r4;
        r5 = r0[0];
        r2 = globalThis;
        r2 = H.globalValue("Symbol");
        r2 = r2.replace;
        r6 = r5[r2];
        r2 = r6.call;
        r5 = make30898(r1);
        if (!(r2 === Function.prototype.call)) {
          r2 = Reflect.apply(r2, r6, [r4, r3, r5]);
        } else {
          r2 = Reflect.apply(r6, r4, [r3, r5]);
        }
        return r2;
      }
      r5 = r0[1];
      r2 = r5.get;
      r2 = Reflect.apply(r2, r5, [r4]);
      r1[1] = r2;
      r2 = r0[0];
      r0 = globalThis;
      r0 = H.globalValue("Symbol");
      r0 = r0.replace;
      r2 = r2[r0];
      r0 = r2.call;
      r6 = r7.replace;
      r5 = make30897(r1);
      r1 = new RegExp("\\$<([^>]+)(>|$)", "g");
      r1 = Reflect.apply(r6, r7, [r1, r5]);
      if (!(r0 === Function.prototype.call)) {
        r0 = Reflect.apply(r0, r2, [r4, r3, r1]);
      } else {
        r0 = Reflect.apply(r2, r4, [r3, r1]);
      }
      return r0;
    }, env);
  }

  // F30896
  function make30896(env) {
    return H.capture(function fn30896(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r7 = arg1;
            r9 = arg2;
            r10 = r8[1];
            r10 = r10[r9];
            if (typeof r10 === "number") { block = 132; continue; }
            r11 = r8[0];
            r12 = r10[0];
            r13 = r11[r12];
            r6 = void 0;
            r2 = 0;
            r12 = r11;
            if (!(r6 === r13)) { block = 118; continue; }
            r13 = r10.length;
            r3 = 1;
            r5 = r3 < r13;
            r0 = 0;
            r2 = 0;
            r12 = r11;
            if (!r5) { block = 118; continue; }
          case 70:
            r1 = r0 + r3;
            r13 = r8[0];
            r11 = r10[r1];
            r11 = r13[r11];
            r2 = r1;
            r12 = r13;
            if (!(r6 === r11)) { block = 118; continue; }
            r11 = r10.length;
            r4 = r1 + r3;
            r0 = r1;
            r2 = r0;
            r12 = r13;
            if (r4 < r11) { block = 70; continue; }
          case 118:
            r11 = r10[r2];
            r11 = r12[r11];
            r7[r9] = r11;
            block = 144; continue;
          case 132:
            r8 = r8[0];
            r8 = r8[r10];
            r7[r9] = r8;
          case 144:
            return r7;
        }
      }
    }, env);
  }

  // F30897
  function make30897(env) {
    return H.capture(function fn30897(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = "";
      r1 = arg3;
      if (!(r0 === r1)) {
        r1 = env;
        r2 = arg2;
        r1 = r1[1];
        r3 = r1[r2];
        r1 = globalThis;
        r2 = H.globalValue("Array");
        r1 = r2.isArray;
        r1 = Reflect.apply(r1, r2, [r3]);
        if (!(r1)) {
          if (!(!(typeof r3 === "number"))) {
            r1 = "$";
            r0 = r1 + r3;
          }
        } else {
          r1 = r3.join;
          r2 = "$";
          r1 = Reflect.apply(r1, r3, [r2]);
          r0 = r2 + r1;
        }
        return r0;
      }
      r0 = arg1;
      return r0;
    }, env);
  }

  // F30898
  function make30898(env) {
    return H.capture(function fn30898() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = void 0;
      r4 = void 0;
      r2 = env;
      r3 = env.p.p;
      r5 = r3[0];
      r3 = r3[2];
      r3 = r3[2];
      r6 = Reflect.apply(r5, r1, [r3]);
      r5 = r6.default;
      r3 = r4;
      r3 = arguments.length;
      r0 = 1;
      r0 = r3 - r0;
      r3 = arguments[r0];
      r5 = Reflect.apply(r5, r6, [r3]);
      r3 = "object";
      if (!(!(r3 == r5))) {
        r4 = arguments;
        r3 = r4;
        r5 = r3;
      } else {
        r3 = [];
        r6 = r3.slice;
        r7 = r6.call;
        if (!(r7 === Function.prototype.call)) {
          r4 = arguments;
          r3 = r4;
          r3 = Reflect.apply(r7, r6, [r3]);
        } else {
          r4 = arguments;
          r3 = Reflect.apply(r6, r4, []);
        }
        r6 = r3.push;
        r9 = r2[2];
        r4 = H.scope(null);
        r4[0] = r3;
        r4[1] = r1;
        r7 = env.p;
        r8 = r7[1];
        r7 = r8.get;
        r10 = Reflect.apply(r7, r8, [r9]);
        r4[1] = r10;
        r7 = globalThis;
        r9 = H.globalValue("Object");
        r8 = r9.keys;
        r9 = Reflect.apply(r8, r9, [r10]);
        r8 = r9.reduce;
        r10 = H.globalValue("Object");
        r7 = r10.create;
        r1 = null;
        r7 = Reflect.apply(r7, r10, [r1]);
        r4 = make30896(r4);
        r4 = Reflect.apply(r8, r9, [r4, r7]);
        r4 = Reflect.apply(r6, r3, [r4]);
        r5 = r3;
      }
      r4 = H.thisArg(this);
      r3 = r2[0];
      r2 = r3.apply;
      r2 = Reflect.apply(r2, r3, [r4, r5]);
      return r2;
    }, env);
  }

  return make704(void 0);
};
