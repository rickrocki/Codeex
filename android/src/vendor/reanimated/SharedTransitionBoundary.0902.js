// Metro 902 · SharedTransitionBoundary
module.exports = function(H) {
  // F903
  function make903(env) {
    return H.capture(function module902(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SharedTransitionBoundary = make7391(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const get_default = imported2.default;
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported2, [imported3]);
      scope[0] = value5;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      scope[1] = imported4;
      const get_StyleSheet = imported.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value7 = {contents: null};
      const value8 = {overflow: "visible", display: "contents"};
      value7.contents = value8;
      const value9 = Reflect.apply(get_create, get_StyleSheet, [value7]);
      scope[2] = value9;
      return void 0;
    }, env);
  }

  // F7391 · SharedTransitionBoundary
  function make7391(env) {
    return H.capture(function SharedTransitionBoundary(arg1) {
      "use strict";
      const get_isActive = arg1.isActive;
      const get_children = arg1.children;
      const value = env[1];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const get_default = value2.default;
      const value3 = {style: null, isActive: null, pointerEvents: "box-none", children: null};
      const value4 = env[2];
      const get_contents = value4.contents;
      value3.style = get_contents;
      value3.isActive = get_isActive;
      value3.children = get_children;
      return get_jsx(get_default, value3);
    }, env);
  }

  return make903(void 0);
};
