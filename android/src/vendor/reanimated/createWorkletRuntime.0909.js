// Metro 909 · createWorkletRuntime
module.exports = function(H) {
  // F910
  function make910(env) {
    return H.capture(function module909(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createWorkletRuntime = void 0;
      exports.executeOnUIRuntimeSync = void 0;
      exports.isWorkletFunction = void 0;
      exports.makeShareableCloneRecursive = void 0;
      exports.runOnJS = void 0;
      exports.runOnRuntime = void 0;
      exports.runOnUI = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_createSerializable = imported.createSerializable;
      exports.makeShareableCloneRecursive = get_createSerializable;
      const value3 = dependencies[0];
      const imported2 = metroRequire(value3);
      const get_createWorkletRuntime = imported2.createWorkletRuntime;
      exports.createWorkletRuntime = get_createWorkletRuntime;
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_executeOnUIRuntimeSync = imported3.executeOnUIRuntimeSync;
      exports.executeOnUIRuntimeSync = get_executeOnUIRuntimeSync;
      const value5 = dependencies[0];
      const imported4 = metroRequire(value5);
      const get_runOnJS = imported4.runOnJS;
      exports.runOnJS = get_runOnJS;
      const value6 = dependencies[0];
      const imported5 = metroRequire(value6);
      const get_runOnUI = imported5.runOnUI;
      exports.runOnUI = get_runOnUI;
      const value7 = dependencies[0];
      const imported6 = metroRequire(value7);
      const get_runOnRuntime = imported6.runOnRuntime;
      exports.runOnRuntime = get_runOnRuntime;
      const value8 = dependencies[0];
      const imported7 = metroRequire(value8);
      const get_isWorkletFunction = imported7.isWorkletFunction;
      exports.isWorkletFunction = get_isWorkletFunction;
      return void 0;
    }, env);
  }

  return make910(void 0);
};
