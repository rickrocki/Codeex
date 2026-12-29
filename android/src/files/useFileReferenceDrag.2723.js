// Metro 2723 · useFileReferenceDrag
module.exports = function(H) {
  // F2724
  function make2724(env) {
    return H.capture(function module2723(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useFileReferenceDrag = make18115(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18115 · useFileReferenceDrag
  function make18115(env) {
    return H.capture(function useFileReferenceDrag(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = env;
      r9 = arg1;
      r7 = arg2;
      r4 = "";
      r3 = r4;
      if (r9) {
        r3 = r4;
        if (r7) {
          r6 = r5[0];
          r2 = r5[1];
          r2 = r2[1];
          r0 = void 0;
          r2 = Reflect.apply(r6, r0, [r2]);
          r2 = r2.isDragDropSupported;
          r2 = Reflect.apply(r2, r0, []);
          r3 = r4;
          if (r2) {
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r8 = r2.concat;
            r6 = ":";
            r2 = "directory:";
            r3 = Reflect.apply(r8, r2, [r9, r6, r7]);
          }
        }
      }
      r2 = H.scope(env);
      r2[0] = r3;
      r6 = r5[2];
      r5 = r6.useRef;
      r0 = void 0;
      r5 = Reflect.apply(r5, r0, [r7]);
      r2[1] = r5;
      r5.current = r7;
      r5 = r6.useRef;
      r1 = null;
      r5 = Reflect.apply(r5, r0, [r1]);
      r2[2] = r5;
      r8 = r6.useCallback;
      r7 = [];
      r7[0] = r3;
      r5 = make28677(r2);
      r5 = Reflect.apply(r8, r0, [r5, r7]);
      r9 = r6.useEffect;
      r8 = [];
      r8[0] = r3;
      r7 = make28678(r2);
      r7 = Reflect.apply(r9, r0, [r7, r8]);
      r7 = r6.useEffect;
      r6 = [];
      r2 = make28679(r2);
      r2 = Reflect.apply(r7, r0, [r2, r6]);
      r2 = {sourceRef: null, nativeDrag: null};
      r2.sourceRef = r5;
      r0 = r3 !== r4;
      r2.nativeDrag = r0;
      return r2;
    }, env);
  }

  // F28677
  function make28677(env) {
    return H.capture(function fn28677(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = r3[2];
      r1 = r2.current;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r5 = arg1;
      r1 = null;
      if (r5) {
        r4 = r3[0];
        r1 = null;
        if (r4) {
          r3 = env.p;
          r6 = r3[0];
          r3 = r3[1];
          r3 = r3[1];
          r0 = void 0;
          r3 = Reflect.apply(r6, r0, [r3]);
          r3 = r3.attachDragSource;
          r1 = Reflect.apply(r3, r0, [r5, r4]);
        }
      }
      r2.current = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28678
  function make28678(env) {
    return H.capture(function fn28678() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = r1[0];
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[1];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.registerDragPayload;
      r1 = make34940(r1);
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r1;
    }, env);
  }

  // F28679
  function make28679(env) {
    return H.capture(function fn28679() {
      return make34941(env);
    }, env);
  }

  // F34940
  function make34940(env) {
    return H.capture(function fn34940() {
      var r0, r1;
      r1 = env;
      r1 = r1[1];
      r1 = r1.current;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = void 0;
      }
      return r1;
    }, env);
  }

  // F34941
  function make34941(env) {
    return H.capture(function fn34941() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[2];
      r1 = r2.current;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2724(void 0);
};
