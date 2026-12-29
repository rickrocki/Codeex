// Metro 2348 · COLLAPSED_SESSION_LIMIT
module.exports = function(H) {
  // F2349
  function make2349(env) {
    return H.capture(function module2348(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make16339(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "COLLAPSED_SESSION_LIMIT", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make16340(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "DS", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make16341(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "DrawerFolderClosedIcon", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make16342(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "DrawerFolderOpenIcon", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make16343(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "DrawerSessionRow", value6]);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make16344(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "DrawerWorkspaceGroup", value7]);
      const global_Object8 = H.globalValue("Object");
      const get_defineProperty8 = global_Object8.defineProperty;
      const value8 = {enumerable: true, get: null};
      value8.get = make16345(scope);
      Reflect.apply(get_defineProperty8, global_Object8, [exports, "StatusSlot", value8]);
      const global_Object9 = H.globalValue("Object");
      const get_defineProperty9 = global_Object9.defineProperty;
      const value9 = {enumerable: true, get: null};
      value9.get = make16346(scope);
      Reflect.apply(get_defineProperty9, global_Object9, [exports, "drawerPaletteFor", value9]);
      const global_Object10 = H.globalValue("Object");
      const get_defineProperty10 = global_Object10.defineProperty;
      const value10 = {enumerable: true, get: null};
      value10.get = make16347(scope);
      Reflect.apply(get_defineProperty10, global_Object10, [exports, "relativeTimeLabel", value10]);
      const global_Object11 = H.globalValue("Object");
      const get_defineProperty11 = global_Object11.defineProperty;
      const value11 = {enumerable: true, get: null};
      value11.get = make16348(scope);
      Reflect.apply(get_defineProperty11, global_Object11, [exports, "rowActionBtn", value11]);
      const global_Object12 = H.globalValue("Object");
      const get_defineProperty12 = global_Object12.defineProperty;
      const value12 = {enumerable: true, get: null};
      value12.get = make16349(scope);
      Reflect.apply(get_defineProperty12, global_Object12, [exports, "statusSlotRendererFor", value12]);
      const global_Object13 = H.globalValue("Object");
      const get_defineProperty13 = global_Object13.defineProperty;
      const value13 = {enumerable: true, get: null};
      value13.get = make16350(scope);
      Reflect.apply(get_defineProperty13, global_Object13, [exports, "timeLabelRendererFor", value13]);
      return void 0;
    }, env);
  }

  // F16339 · get
  function make16339(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.COLLAPSED_SESSION_LIMIT;
    }, env);
  }

  // F16340 · get
  function make16340(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.DS;
    }, env);
  }

  // F16341 · get
  function make16341(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.DrawerFolderClosedIcon;
    }, env);
  }

  // F16342 · get
  function make16342(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.DrawerFolderOpenIcon;
    }, env);
  }

  // F16343 · get
  function make16343(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.DrawerSessionRow;
    }, env);
  }

  // F16344 · get
  function make16344(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.DrawerWorkspaceGroup;
    }, env);
  }

  // F16345 · get
  function make16345(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.StatusSlot;
    }, env);
  }

  // F16346 · get
  function make16346(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.drawerPaletteFor;
    }, env);
  }

  // F16347 · get
  function make16347(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.relativeTimeLabel;
    }, env);
  }

  // F16348 · get
  function make16348(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.rowActionBtn;
    }, env);
  }

  // F16349 · get
  function make16349(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.statusSlotRendererFor;
    }, env);
  }

  // F16350 · get
  function make16350(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.timeLabelRendererFor;
    }, env);
  }

  return make2349(void 0);
};
