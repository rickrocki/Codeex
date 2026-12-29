// Metro 86 · getCurrentProps
module.exports = function(H) {
  // F87
  function make87(env) {
    return H.capture(function module86(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getCurrentProps = make3876(scope);
      exports.getInstanceHandle = make3869(scope);
      exports.getNativeElementReference = make3875(scope);
      exports.getNativeNodeReference = make3874(scope);
      exports.getNativeTextReference = make3877(scope);
      exports.getOwnerDocument = make3871(scope);
      exports.getPublicInstanceFromInstanceHandle = make3873(scope);
      exports.setInstanceHandle = make3870(scope);
      exports.setOwnerDocument = make3872(scope);
      const global_Symbol = H.globalValue("Symbol");
      const value2 = global_Symbol("internalInstanceHandle");
      scope[4] = value2;
      const global_Symbol2 = H.globalValue("Symbol");
      const value3 = global_Symbol2("ownerDocument");
      scope[5] = value3;
      return void 0;
    }, env);
  }

  // F3869 · getInstanceHandle
  function make3869(env) {
    return H.capture(function getInstanceHandle(arg1) {
      const value = env[4];
      return arg1[value];
    }, env);
  }

  // F3870 · setInstanceHandle
  function make3870(env) {
    return H.capture(function setInstanceHandle(arg1, arg2) {
      const value = env[4];
      arg1[value] = arg2;
      return void 0;
    }, env);
  }

  // F3871 · getOwnerDocument
  function make3871(env) {
    return H.capture(function getOwnerDocument(arg1) {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[5];
      r1 = arg1;
      r1 = r1[r2];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F3872 · setOwnerDocument
  function make3872(env) {
    return H.capture(function setOwnerDocument(arg1, arg2) {
      const value = env[5];
      arg1[value] = arg2;
      return void 0;
    }, env);
  }

  // F3873 · getPublicInstanceFromInstanceHandle
  function make3873(env) {
    return H.capture(function getPublicInstanceFromInstanceHandle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[3];
      r1 = null;
      if (!(!(r2 == r1))) {
        r4 = r3[0];
        r2 = r3[1];
        r2 = r2[0];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.getPublicInstanceFromInternalInstanceHandle;
        r3[3] = r2;
      }
      r4 = arg1;
      r2 = r3[3];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r4]);
      if (!(!(r2 == r1))) {
        r5 = r3[0];
        r3 = r3[1];
        r6 = r3[1];
        r6 = Reflect.apply(r5, r0, [r6]);
        r6 = r6.isReactNativeDocumentInstanceHandle;
        r6 = Reflect.apply(r6, r0, [r4]);
        if (!(r6)) {
          r6 = r3[2];
          r6 = Reflect.apply(r5, r0, [r6]);
          r6 = r6.isReactNativeDocumentElementInstanceHandle;
          r6 = Reflect.apply(r6, r0, [r4]);
          if (!(r6)) {
            return r0;
          }
          r6 = r3[2];
          r6 = Reflect.apply(r5, r0, [r6]);
          r6 = r6.getPublicInstanceFromReactNativeDocumentElementInstanceHandle;
          r6 = Reflect.apply(r6, r0, [r4]);
          return r6;
        }
        r3 = r3[1];
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.getPublicInstanceFromReactNativeDocumentInstanceHandle;
        r3 = Reflect.apply(r3, r0, [r4]);
        return r3;
      }
      return r2;
    }, env);
  }

  // F3874 · getNativeNodeReference
  function make3874(env) {
    return H.capture(function getNativeNodeReference(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[4];
      r2 = arg1;
      r4 = r2[r4];
      r2 = r3[2];
      r1 = null;
      if (!(!(r2 == r1))) {
        r5 = r3[0];
        r2 = r3[1];
        r2 = r2[0];
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r2]);
        r2 = r2.getNodeFromInternalInstanceHandle;
        r3[2] = r2;
      }
      r2 = r3[2];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r4]);
      if (!(!(r2 == r1))) {
        r5 = r3[0];
        r3 = r3[1];
        r6 = r3[1];
        r6 = Reflect.apply(r5, r0, [r6]);
        r6 = r6.isReactNativeDocumentInstanceHandle;
        r6 = Reflect.apply(r6, r0, [r4]);
        if (!(r6)) {
          r6 = r3[2];
          r6 = Reflect.apply(r5, r0, [r6]);
          r6 = r6.isReactNativeDocumentElementInstanceHandle;
          r6 = Reflect.apply(r6, r0, [r4]);
          if (!(r6)) {
            return r0;
          }
          r6 = r3[2];
          r6 = Reflect.apply(r5, r0, [r6]);
          r6 = r6.getNativeElementReferenceFromReactNativeDocumentElementInstanceHandle;
          r6 = Reflect.apply(r6, r0, [r4]);
          return r6;
        }
        r3 = r3[1];
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.getNativeNodeReferenceFromReactNativeDocumentInstanceHandle;
        r3 = Reflect.apply(r3, r0, [r4]);
        return r3;
      }
      return r2;
    }, env);
  }

  // F3875 · getNativeElementReference
  function make3875(env) {
    return H.capture(function getNativeElementReference(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r3 = r5[4];
      r2 = arg1;
      r3 = r2[r3];
      r4 = r5[0];
      r2 = r5[1];
      r6 = r2[2];
      r0 = void 0;
      r6 = Reflect.apply(r4, r0, [r6]);
      r6 = r6.isReactNativeDocumentElementInstanceHandle;
      r6 = Reflect.apply(r6, r0, [r3]);
      if (!(r6)) {
        r6 = r5[2];
        r1 = null;
        if (!(!(r6 == r1))) {
          r6 = r2[0];
          r6 = Reflect.apply(r4, r0, [r6]);
          r6 = r6.getNodeFromInternalInstanceHandle;
          r5[2] = r6;
        }
        r5 = r5[2];
        r5 = Reflect.apply(r5, r0, [r3]);
        return r5;
      }
      r2 = r2[2];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.getNativeElementReferenceFromReactNativeDocumentElementInstanceHandle;
      r2 = Reflect.apply(r2, r0, [r3]);
      return r2;
    }, env);
  }

  // F3876 · getCurrentProps
  function make3876(env) {
    return H.capture(function getCurrentProps(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = env;
      r4 = r3[4];
      r3 = arg1;
      r4 = r3[r4];
      r1 = null;
      r2 = r4 == r1;
      r3 = void 0;
      if (!(r2)) {
        r4 = r4.stateNode;
        r2 = r4 == r1;
        r3 = void 0;
        if (!(r2)) {
          r4 = r4.canonical;
          r2 = r4 == r1;
          r3 = void 0;
          if (!(r2)) {
            r3 = r4.currentProps;
          }
        }
      }
      if (!(!(r3 == r1))) {
        r3 = {};
      }
      return r3;
    }, env);
  }

  // F3877 · getNativeTextReference
  function make3877(env) {
    return H.capture(function getNativeTextReference(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[4];
      r2 = arg1;
      r2 = r2[r3];
      r3 = r1[2];
      r0 = null;
      if (!(!(r3 == r0))) {
        r4 = r1[0];
        r3 = r1[1];
        r3 = r3[0];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.getNodeFromInternalInstanceHandle;
        r1[2] = r3;
      }
      r1 = r1[2];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r1;
    }, env);
  }

  return make87(void 0);
};
