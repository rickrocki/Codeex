// Metro 69 · setUpDOM
module.exports = function(H) {
  // F70
  function make70(env) {
    return H.capture(function module69(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make3718(scope);
      scope[2] = false;
      return void 0;
    }, env);
  }

  // F3718 · setUpDOM
  function make3718(env) {
    return H.capture(function setUpDOM() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r0 = r1[2];
      if (!(r0)) {
        r0 = true;
        r1[2] = r0;
        r3 = r1[0];
        r2 = r1[1];
        r4 = r2[0];
        r0 = void 0;
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "DOMException";
        r4 = make19344(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "structuredClone";
        r4 = make19345(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "DOMRect";
        r4 = make19346(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "DOMRectReadOnly";
        r4 = make19347(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "DOMRectList";
        r4 = make19348(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "HTMLCollection";
        r4 = make19349(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "NodeList";
        r4 = make19350(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "Node";
        r4 = make19351(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "Document";
        r4 = make19352(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "CharacterData";
        r4 = make19353(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "Text";
        r4 = make19354(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "Element";
        r4 = make19355(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "HTMLElement";
        r4 = make19356(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "Event";
        r4 = make19357(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "EventTarget";
        r4 = make19358(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r2 = r2[0];
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.polyfillGlobal;
        r2 = "CustomEvent";
        r1 = make19359(r1);
        r1 = Reflect.apply(r3, r0, [r2, r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19344
  function make19344(env) {
    return H.capture(function fn19344() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F19345
  function make19345(env) {
    return H.capture(function fn19345() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F19346
  function make19346(env) {
    return H.capture(function fn19346() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F19347
  function make19347(env) {
    return H.capture(function fn19347() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F19348
  function make19348(env) {
    return H.capture(function fn19348() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.DOMRectList_public;
    }, env);
  }

  // F19349
  function make19349(env) {
    return H.capture(function fn19349() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.HTMLCollection_public;
    }, env);
  }

  // F19350
  function make19350(env) {
    return H.capture(function fn19350() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.NodeList_public;
    }, env);
  }

  // F19351
  function make19351(env) {
    return H.capture(function fn19351() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      return value4.ReadOnlyNode_public;
    }, env);
  }

  // F19352
  function make19352(env) {
    return H.capture(function fn19352() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      return value4.ReactNativeDocument_public;
    }, env);
  }

  // F19353
  function make19353(env) {
    return H.capture(function fn19353() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      return value4.ReadOnlyCharacterData_public;
    }, env);
  }

  // F19354
  function make19354(env) {
    return H.capture(function fn19354() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      return value4.ReadOnlyText_public;
    }, env);
  }

  // F19355
  function make19355(env) {
    return H.capture(function fn19355() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      return value4.ReadOnlyElement_public;
    }, env);
  }

  // F19356
  function make19356(env) {
    return H.capture(function fn19356() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[13];
      const value4 = value(value3);
      return value4.ReactNativeElement_public;
    }, env);
  }

  // F19357
  function make19357(env) {
    return H.capture(function fn19357() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F19358
  function make19358(env) {
    return H.capture(function fn19358() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[15];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F19359
  function make19359(env) {
    return H.capture(function fn19359() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[16];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  return make70(void 0);
};
