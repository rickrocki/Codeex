// Metro 486 · bindings-deepFreezeAndThrowOnMutationInDev
module.exports = function(H) {
  // F487
  function make487(env) {
    return H.capture(function module486(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = {BOM: "﻿", BULLET: "•", BULLET_SP: " • ", MIDDOT: "·", MIDDOT_SP: " · ", MIDDOT_KATAKANA: "・", MDASH: "—", MDASH_SP: " — ", NDASH: "–", NDASH_SP: " – ", NEWLINE: "\n", NBSP: " ", PIZZA: "🍕", TRIANGLE_LEFT: "◀", TRIANGLE_RIGHT: "▶"};
      const value4 = Reflect.apply(get_default, imported, [value3]);
      exports.default = value4;
      return void 0;
    }, env);
  }

  return make487(void 0);
};
