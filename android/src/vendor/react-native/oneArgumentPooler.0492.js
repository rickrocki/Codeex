// Metro 492 · oneArgumentPooler
module.exports = function(H) {
  // F493
  function make493(env) {
    return H.capture(function module492(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const fn_oneArgumentPooler = make5601(void 0);
      scope[1] = make5605(scope);
      scope[2] = 10;
      scope[3] = fn_oneArgumentPooler;
      const value5 = {addPoolingTo: null, oneArgumentPooler: null, twoArgumentPooler: null, threeArgumentPooler: null, fourArgumentPooler: null};
      value5.addPoolingTo = make5606(scope);
      value5.oneArgumentPooler = fn_oneArgumentPooler;
      value5.twoArgumentPooler = make5602(void 0);
      value5.threeArgumentPooler = make5603(void 0);
      value5.fourArgumentPooler = make5604(void 0);
      exports.default = value5;
      return void 0;
    }, env);
  }

  // F5601 · oneArgumentPooler
  function make5601(env) {
    return H.capture(function oneArgumentPooler(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r1 = arg1;
      r0 = r2.instancePool;
      r0 = r0.length;
      if (!(r0)) {
        r3 = void 0;
        r6 = r3;
        r5 = r1;
        r0 = Reflect.construct(r2, [r5]);
        r0 = H.isObject(r0) ? r0 : r3;
        return r0;
      }
      r3 = r2.instancePool;
      r0 = r3.pop;
      r0 = Reflect.apply(r0, r3, []);
      r3 = r2.call;
      if (!(r3 === Function.prototype.call)) {
        r3 = Reflect.apply(r3, r2, [r0, r1]);
      } else {
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      return r0;
    }, env);
  }

  // F5602 · twoArgumentPooler
  function make5602(env) {
    return H.capture(function twoArgumentPooler(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = this;
      r2 = arg1;
      r1 = arg2;
      r0 = r3.instancePool;
      r0 = r0.length;
      if (!(r0)) {
        r4 = void 0;
        r8 = r4;
        r7 = r2;
        r6 = r1;
        r0 = Reflect.construct(r3, [r7, r6]);
        r0 = H.isObject(r0) ? r0 : r4;
        return r0;
      }
      r4 = r3.instancePool;
      r0 = r4.pop;
      r0 = Reflect.apply(r0, r4, []);
      r4 = r3.call;
      if (!(r4 === Function.prototype.call)) {
        r4 = Reflect.apply(r4, r3, [r0, r2, r1]);
      } else {
        r1 = Reflect.apply(r3, r0, [r2, r1]);
      }
      return r0;
    }, env);
  }

  // F5603 · threeArgumentPooler
  function make5603(env) {
    return H.capture(function threeArgumentPooler(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = this;
      r3 = arg1;
      r2 = arg2;
      r1 = arg3;
      r0 = r4.instancePool;
      r0 = r0.length;
      if (!(r0)) {
        r5 = void 0;
        r10 = r5;
        r9 = r3;
        r8 = r2;
        r7 = r1;
        r0 = Reflect.construct(r4, [r9, r8, r7]);
        r0 = H.isObject(r0) ? r0 : r5;
        return r0;
      }
      r5 = r4.instancePool;
      r0 = r5.pop;
      r0 = Reflect.apply(r0, r5, []);
      r5 = r4.call;
      if (!(r5 === Function.prototype.call)) {
        r10 = r4;
        r9 = r0;
        r8 = r3;
        r7 = r2;
        r6 = r1;
        r5 = Reflect.apply(r5, r10, [r9, r8, r7, r6]);
      } else {
        r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      }
      return r0;
    }, env);
  }

  // F5604 · fourArgumentPooler
  function make5604(env) {
    return H.capture(function fourArgumentPooler(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = this;
      r4 = arg1;
      r3 = arg2;
      r2 = arg3;
      r1 = arg4;
      r0 = r5.instancePool;
      r0 = r0.length;
      if (!(r0)) {
        r6 = void 0;
        r12 = r6;
        r11 = r4;
        r10 = r3;
        r9 = r2;
        r8 = r1;
        r0 = Reflect.construct(r5, [r11, r10, r9, r8]);
        r0 = H.isObject(r0) ? r0 : r6;
        return r0;
      }
      r6 = r5.instancePool;
      r0 = r6.pop;
      r0 = Reflect.apply(r0, r6, []);
      r6 = r5.call;
      if (!(r6 === Function.prototype.call)) {
        r12 = r5;
        r11 = r0;
        r10 = r4;
        r9 = r3;
        r8 = r2;
        r7 = r1;
        r6 = Reflect.apply(r6, r12, [r11, r10, r9, r8, r7]);
      } else {
        r12 = r0;
        r11 = r4;
        r10 = r3;
        r9 = r2;
        r8 = r1;
        r1 = Reflect.apply(r5, r12, [r11, r10, r9, r8]);
      }
      return r0;
    }, env);
  }

  // F5605 · standardReleaser
  function make5605(env) {
    return H.capture(function standardReleaser(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = this;
      r4 = arg1;
      r3 = env;
      r3 = r3[0];
      r5 = r3.default;
      r0 = r4 instanceof r2;
      r3 = "Trying to release an instance into a pool of a different type.";
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r0, r3]);
      r3 = r4.destructor;
      r3 = Reflect.apply(r3, r4, []);
      r3 = r2.instancePool;
      r5 = r3.length;
      r3 = r2.poolSize;
      if (!(!(r5 < r3))) {
        r3 = r2.instancePool;
        r2 = r3.push;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      return r1;
    }, env);
  }

  // F5606 · addPoolingTo
  function make5606(env) {
    return H.capture(function addPoolingTo(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r2 = env;
      r1 = arg1;
      r3 = arg2;
      r4 = [];
      r1.instancePool = r4;
      if (!(r3)) {
        r3 = r2[3];
      }
      r1.getPooled = r3;
      r3 = r1.poolSize;
      if (!(r3)) {
        r0 = r2[2];
        r1.poolSize = r0;
      }
      r2 = r2[1];
      r1.release = r2;
      return r1;
    }, env);
  }

  return make493(void 0);
};
