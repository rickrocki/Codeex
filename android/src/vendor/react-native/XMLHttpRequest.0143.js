// Metro 143 · XMLHttpRequest
module.exports = function(H) {
  // F144
  function make144(env) {
    return H.capture(function module143(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const value = dependencies[0];
      const imported = metroRequire(value);
      const get_polyfillGlobal = imported.polyfillGlobal;
      const value2 = make4154(scope);
      Reflect.apply(get_polyfillGlobal, imported, ["XMLHttpRequest", value2]);
      const value3 = dependencies[0];
      const imported2 = metroRequire(value3);
      const get_polyfillGlobal2 = imported2.polyfillGlobal;
      const value4 = make4155(scope);
      Reflect.apply(get_polyfillGlobal2, imported2, ["FormData", value4]);
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_polyfillGlobal3 = imported3.polyfillGlobal;
      const value6 = make4156(scope);
      Reflect.apply(get_polyfillGlobal3, imported3, ["fetch", value6]);
      const value7 = dependencies[0];
      const imported4 = metroRequire(value7);
      const get_polyfillGlobal4 = imported4.polyfillGlobal;
      const value8 = make4157(scope);
      Reflect.apply(get_polyfillGlobal4, imported4, ["Headers", value8]);
      const value9 = dependencies[0];
      const imported5 = metroRequire(value9);
      const get_polyfillGlobal5 = imported5.polyfillGlobal;
      const value10 = make4158(scope);
      Reflect.apply(get_polyfillGlobal5, imported5, ["Request", value10]);
      const value11 = dependencies[0];
      const imported6 = metroRequire(value11);
      const get_polyfillGlobal6 = imported6.polyfillGlobal;
      const value12 = make4159(scope);
      Reflect.apply(get_polyfillGlobal6, imported6, ["Response", value12]);
      const value13 = dependencies[0];
      const imported7 = metroRequire(value13);
      const get_polyfillGlobal7 = imported7.polyfillGlobal;
      const value14 = make4160(scope);
      Reflect.apply(get_polyfillGlobal7, imported7, ["WebSocket", value14]);
      const value15 = dependencies[0];
      const imported8 = metroRequire(value15);
      const get_polyfillGlobal8 = imported8.polyfillGlobal;
      const value16 = make4161(scope);
      Reflect.apply(get_polyfillGlobal8, imported8, ["Blob", value16]);
      const value17 = dependencies[0];
      const imported9 = metroRequire(value17);
      const get_polyfillGlobal9 = imported9.polyfillGlobal;
      const value18 = make4162(scope);
      Reflect.apply(get_polyfillGlobal9, imported9, ["File", value18]);
      const value19 = dependencies[0];
      const imported10 = metroRequire(value19);
      const get_polyfillGlobal10 = imported10.polyfillGlobal;
      const value20 = make4163(scope);
      Reflect.apply(get_polyfillGlobal10, imported10, ["FileReader", value20]);
      const value21 = dependencies[0];
      const imported11 = metroRequire(value21);
      const get_polyfillGlobal11 = imported11.polyfillGlobal;
      const value22 = make4164(scope);
      Reflect.apply(get_polyfillGlobal11, imported11, ["URL", value22]);
      const value23 = dependencies[0];
      const imported12 = metroRequire(value23);
      const get_polyfillGlobal12 = imported12.polyfillGlobal;
      const value24 = make4165(scope);
      Reflect.apply(get_polyfillGlobal12, imported12, ["URLSearchParams", value24]);
      const value25 = dependencies[0];
      const imported13 = metroRequire(value25);
      const get_polyfillGlobal13 = imported13.polyfillGlobal;
      const value26 = make4166(scope);
      Reflect.apply(get_polyfillGlobal13, imported13, ["AbortController", value26]);
      const value27 = dependencies[0];
      const imported14 = metroRequire(value27);
      const get_polyfillGlobal14 = imported14.polyfillGlobal;
      const value28 = make4167(scope);
      Reflect.apply(get_polyfillGlobal14, imported14, ["AbortSignal", value28]);
      return void 0;
    }, env);
  }

  // F4154
  function make4154(env) {
    return H.capture(function fn4154() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4155
  function make4155(env) {
    return H.capture(function fn4155() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4156
  function make4156(env) {
    return H.capture(function fn4156() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.fetch;
    }, env);
  }

  // F4157
  function make4157(env) {
    return H.capture(function fn4157() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.Headers;
    }, env);
  }

  // F4158
  function make4158(env) {
    return H.capture(function fn4158() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.Request;
    }, env);
  }

  // F4159
  function make4159(env) {
    return H.capture(function fn4159() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.Response;
    }, env);
  }

  // F4160
  function make4160(env) {
    return H.capture(function fn4160() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4161
  function make4161(env) {
    return H.capture(function fn4161() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4162
  function make4162(env) {
    return H.capture(function fn4162() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4163
  function make4163(env) {
    return H.capture(function fn4163() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4164
  function make4164(env) {
    return H.capture(function fn4164() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      return value4.URL;
    }, env);
  }

  // F4165
  function make4165(env) {
    return H.capture(function fn4165() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      return value4.URLSearchParams;
    }, env);
  }

  // F4166
  function make4166(env) {
    return H.capture(function fn4166() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      return value4.AbortController;
    }, env);
  }

  // F4167
  function make4167(env) {
    return H.capture(function fn4167() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      return value4.AbortSignal_public;
    }, env);
  }

  return make144(void 0);
};
