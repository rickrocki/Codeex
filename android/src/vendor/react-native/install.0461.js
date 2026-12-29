// Metro 461 · install
module.exports = function(H) {
  // F462
  function make462(env) {
    return H.capture(function module461(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[2];
      const imported4 = metroRequire(value5);
      Reflect.apply(get_default2, imported3, [imported4]);
      const value6 = dependencies[0];
      const imported5 = metroRequire(value6);
      const get_default3 = imported5.default;
      const value7 = dependencies[3];
      const imported6 = metroRequire(value7);
      Reflect.apply(get_default3, imported5, [imported6]);
      const value8 = dependencies[4];
      const imported7 = metroRequire(value8);
      const get_default4 = imported7.default;
      const value9 = dependencies[5];
      const imported8 = metroRequire(value9);
      Reflect.apply(get_default4, imported7, [imported8]);
      const value10 = {install: null, uninstall: null, isInstalled: null, ignoreLogs: null, ignoreAllLogs: null, clearAllLogs: null, addLog: null, addConsoleLog: null, addException: null};
      value10.install = make5489(void 0);
      value10.uninstall = make5490(void 0);
      value10.isInstalled = make5491(void 0);
      value10.ignoreLogs = make5492(void 0);
      value10.ignoreAllLogs = make5493(void 0);
      value10.clearAllLogs = make5494(void 0);
      value10.addLog = make5495(void 0);
      value10.addConsoleLog = make5496(void 0);
      value10.addException = make5497(void 0);
      exports.default = value10;
      return void 0;
    }, env);
  }

  // F5489 · install
  function make5489(env) {
    return H.capture(function install() {
      return void 0;
    }, env);
  }

  // F5490 · uninstall
  function make5490(env) {
    return H.capture(function uninstall() {
      return void 0;
    }, env);
  }

  // F5491 · isInstalled
  function make5491(env) {
    return H.capture(function isInstalled() {
      return false;
    }, env);
  }

  // F5492 · ignoreLogs
  function make5492(env) {
    return H.capture(function ignoreLogs(arg1) {
      return void 0;
    }, env);
  }

  // F5493 · ignoreAllLogs
  function make5493(env) {
    return H.capture(function ignoreAllLogs(arg1) {
      return void 0;
    }, env);
  }

  // F5494 · clearAllLogs
  function make5494(env) {
    return H.capture(function clearAllLogs() {
      return void 0;
    }, env);
  }

  // F5495 · addLog
  function make5495(env) {
    return H.capture(function addLog(arg1) {
      return void 0;
    }, env);
  }

  // F5496 · addConsoleLog
  function make5496(env) {
    return H.capture(function addConsoleLog(arg1) {
      H.rest(arguments, 1);
      return void 0;
    }, env);
  }

  // F5497 · addException
  function make5497(env) {
    return H.capture(function addException(arg1) {
      return void 0;
    }, env);
  }

  return make462(void 0);
};
