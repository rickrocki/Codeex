// Metro 1092 · session
module.exports = function(H) {
  // F1093
  function make1093(env) {
    return H.capture(function module1092(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make8145(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "CanceledFetchError", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make8146(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "FetchBlobResponse", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make8147(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "URIUtil", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make8148(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "background", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make8149(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "base64", value6]);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make8150(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "config", value7]);
      exports.default = void 0;
      const global_Object8 = H.globalValue("Object");
      const get_defineProperty8 = global_Object8.defineProperty;
      const value8 = {enumerable: true, get: null};
      value8.get = make8151(scope);
      Reflect.apply(get_defineProperty8, global_Object8, [exports, "fetch", value8]);
      const global_Object9 = H.globalValue("Object");
      const get_defineProperty9 = global_Object9.defineProperty;
      const value9 = {enumerable: true, get: null};
      value9.get = make8152(scope);
      Reflect.apply(get_defineProperty9, global_Object9, [exports, "fs", value9]);
      const global_Object10 = H.globalValue("Object");
      const get_defineProperty10 = global_Object10.defineProperty;
      const value10 = {enumerable: true, get: null};
      value10.get = make8153(scope);
      Reflect.apply(get_defineProperty10, global_Object10, [exports, "getUUID", value10]);
      const global_Object11 = H.globalValue("Object");
      const get_defineProperty11 = global_Object11.defineProperty;
      const value11 = {enumerable: true, get: null};
      value11.get = make8154(scope);
      Reflect.apply(get_defineProperty11, global_Object11, [exports, "media", value11]);
      const global_Object12 = H.globalValue("Object");
      const get_defineProperty12 = global_Object12.defineProperty;
      const value12 = {enumerable: true, get: null};
      value12.get = make8155(scope);
      Reflect.apply(get_defineProperty12, global_Object12, [exports, "open", value12]);
      exports.session = void 0;
      exports.wrap = void 0;
      const value13 = dependencies[3];
      const imported = metroRequire(value13);
      const get_default = imported.default;
      const value14 = dependencies[4];
      const imported2 = metroRequire(value14);
      const value15 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value15;
      const value16 = dependencies[3];
      const imported3 = metroRequire(value16);
      const get_default2 = imported3.default;
      const value17 = dependencies[5];
      const imported4 = metroRequire(value17);
      const value18 = Reflect.apply(get_default2, imported3, [imported4]);
      const value19 = dependencies[3];
      const imported5 = metroRequire(value19);
      const get_default3 = imported5.default;
      const value20 = dependencies[6];
      const imported6 = metroRequire(value20);
      const value21 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[3] = value21;
      const value22 = dependencies[3];
      const imported7 = metroRequire(value22);
      const get_default4 = imported7.default;
      const value23 = dependencies[7];
      const imported8 = metroRequire(value23);
      const value24 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[4] = value24;
      const value25 = dependencies[3];
      const imported9 = metroRequire(value25);
      const get_default5 = imported9.default;
      const value26 = dependencies[8];
      const imported10 = metroRequire(value26);
      const value27 = Reflect.apply(get_default5, imported9, [imported10]);
      scope[5] = value27;
      const value28 = dependencies[3];
      const imported11 = metroRequire(value28);
      const get_default6 = imported11.default;
      const value29 = dependencies[9];
      const imported12 = metroRequire(value29);
      const value30 = Reflect.apply(get_default6, imported11, [imported12]);
      const value31 = dependencies[3];
      const imported13 = metroRequire(value31);
      const get_default7 = imported13.default;
      const value32 = dependencies[10];
      const imported14 = metroRequire(value32);
      const value33 = Reflect.apply(get_default7, imported13, [imported14]);
      scope[6] = value33;
      const value34 = dependencies[3];
      const imported15 = metroRequire(value34);
      const get_default8 = imported15.default;
      const value35 = dependencies[11];
      const imported16 = metroRequire(value35);
      const value36 = Reflect.apply(get_default8, imported15, [imported16]);
      const value37 = dependencies[3];
      const imported17 = metroRequire(value37);
      const get_default9 = imported17.default;
      const value38 = dependencies[12];
      const imported18 = metroRequire(value38);
      const value39 = Reflect.apply(get_default9, imported17, [imported18]);
      scope[7] = value39;
      const value40 = dependencies[3];
      const imported19 = metroRequire(value40);
      const get_default10 = imported19.default;
      const value41 = dependencies[13];
      const imported20 = metroRequire(value41);
      const value42 = Reflect.apply(get_default10, imported19, [imported20]);
      scope[8] = value42;
      const get_default11 = value27.default;
      const get_session = get_default11.session;
      exports.session = get_session;
      const get_default12 = value42.default;
      const get_wrap = get_default12.wrap;
      exports.wrap = get_wrap;
      const value43 = {fetch: null, config: null, session: null, fs: null, open: null, media: null, background: null, wrap: null, base64: null, CanceledFetchError: null, android: null, ios: null, MediaCollection: null};
      const value44 = dependencies[1];
      const imported21 = metroRequire(value44);
      const get_fetch = imported21.fetch;
      value43.fetch = get_fetch;
      const value45 = dependencies[1];
      const imported22 = metroRequire(value45);
      const get_config = imported22.config;
      value43.config = get_config;
      value43.session = get_session;
      const get_default13 = value27.default;
      value43.fs = get_default13;
      const get_default14 = value39.default;
      value43.open = get_default14;
      const get_default15 = value33.default;
      value43.media = get_default15;
      const get_default16 = value21.default;
      value43.background = get_default16;
      value43.wrap = get_wrap;
      const get_default17 = value15.default;
      value43.base64 = get_default17;
      const get_default18 = value24.default;
      value43.CanceledFetchError = get_default18;
      const get_default19 = value18.default;
      value43.android = get_default19;
      const get_default20 = value30.default;
      value43.ios = get_default20;
      const get_default21 = value36.default;
      value43.MediaCollection = get_default21;
      exports.default = value43;
      return void 0;
    }, env);
  }

  // F8145 · get
  function make8145(env) {
    return H.capture(function get() {
      const value = env[4];
      return value.default;
    }, env);
  }

  // F8146 · get
  function make8146(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.FetchBlobResponse;
    }, env);
  }

  // F8147 · get
  function make8147(env) {
    return H.capture(function get() {
      const value = env[8];
      return value.default;
    }, env);
  }

  // F8148 · get
  function make8148(env) {
    return H.capture(function get() {
      const value = env[3];
      return value.default;
    }, env);
  }

  // F8149 · get
  function make8149(env) {
    return H.capture(function get() {
      const value = env[2];
      return value.default;
    }, env);
  }

  // F8150 · get
  function make8150(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.config;
    }, env);
  }

  // F8151 · get
  function make8151(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.fetch;
    }, env);
  }

  // F8152 · get
  function make8152(env) {
    return H.capture(function get() {
      const value = env[5];
      return value.default;
    }, env);
  }

  // F8153 · get
  function make8153(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.getUUID;
    }, env);
  }

  // F8154 · get
  function make8154(env) {
    return H.capture(function get() {
      const value = env[6];
      return value.default;
    }, env);
  }

  // F8155 · get
  function make8155(env) {
    return H.capture(function get() {
      const value = env[7];
      return value.default;
    }, env);
  }

  return make1093(void 0);
};
