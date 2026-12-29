// Metro 190 · cancelHeadlessTask
module.exports = function(H) {
  // F191
  function make191(env) {
    return H.capture(function module190(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.cancelHeadlessTask = make4443(scope);
      exports.getAppKeys = make4431(scope);
      exports.getRegistry = make4435(scope);
      exports.getRunnable = make4434(scope);
      exports.getSectionKeys = make4432(scope);
      exports.getSections = make4433(scope);
      exports.registerCancellableHeadlessTask = make4441(scope);
      exports.registerComponent = make4428(scope);
      exports.registerConfig = make4427(scope);
      exports.registerHeadlessTask = make4440(scope);
      exports.registerRunnable = make4429(scope);
      exports.registerSection = make4430(scope);
      exports.runApplication = make4437(scope);
      exports.setComponentProviderInstrumentationHook = make4436(scope);
      exports.setRootViewStyleProvider = make4426(scope);
      exports.setSurfaceProps = make4438(scope);
      exports.setWrapperComponentProvider = make4425(scope);
      exports.startHeadlessTask = make4442(scope);
      exports.unmountApplicationComponentAtRootTag = make4439(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value10;
      const value11 = {};
      scope[5] = value11;
      const value12 = {};
      scope[6] = value12;
      const global_Map = H.globalValue("Map");
      const value13 = Reflect.construct(global_Map, []);
      const value14 = H.isObject(value13) ? value13 : void 0;
      scope[7] = value14;
      const global_Map2 = H.globalValue("Map");
      const value15 = Reflect.construct(global_Map2, []);
      const value16 = H.isObject(value15) ? value15 : void 0;
      scope[8] = value16;
      scope[9] = make4444(void 0);
      return void 0;
    }, env);
  }

  // F4425 · setWrapperComponentProvider
  function make4425(env) {
    return H.capture(function setWrapperComponentProvider(arg1) {
      env[10] = arg1;
      return void 0;
    }, env);
  }

  // F4426 · setRootViewStyleProvider
  function make4426(env) {
    return H.capture(function setRootViewStyleProvider(arg1) {
      env[11] = arg1;
      return void 0;
    }, env);
  }

  // F4427 · registerConfig
  function make4427(env) {
    return H.capture(function registerConfig(arg1) {
      const get_forEach = arg1.forEach;
      const value = make19521(env);
      Reflect.apply(get_forEach, arg1, [value]);
      return void 0;
    }, env);
  }

  // F4428 · registerComponent
  function make4428(env) {
    return H.capture(function registerComponent(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4;
      r3 = env;
      r4 = H.scope(env);
      r1 = arg1;
      r4[0] = r1;
      r2 = arg2;
      r4[1] = r2;
      r2 = r3[5];
      r4 = make19522(r4);
      r2[r1] = r4;
      r0 = true;
      r4 = arg3;
      if (!(!(r4 === r0))) {
        r3 = r3[6];
        r2 = r2[r1];
        r3[r1] = r2;
      }
      return r1;
    }, env);
  }

  // F4429 · registerRunnable
  function make4429(env) {
    return H.capture(function registerRunnable(arg1, arg2) {
      const value = env[5];
      value[arg1] = arg2;
      return arg1;
    }, env);
  }

  // F4430 · registerSection
  function make4430(env) {
    return H.capture(function registerSection(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[5];
      const value2 = make19522(scope);
      value[arg1] = value2;
      const value3 = env[6];
      const value4 = value[arg1];
      value3[arg1] = value4;
      return void 0;
    }, env);
  }

  // F4431 · getAppKeys
  function make4431(env) {
    return H.capture(function getAppKeys() {
      const global_Object = H.globalValue("Object");
      const get_keys = global_Object.keys;
      const value = env[5];
      return Reflect.apply(get_keys, global_Object, [value]);
    }, env);
  }

  // F4432 · getSectionKeys
  function make4432(env) {
    return H.capture(function getSectionKeys() {
      const global_Object = H.globalValue("Object");
      const get_keys = global_Object.keys;
      const value = env[6];
      return Reflect.apply(get_keys, global_Object, [value]);
    }, env);
  }

  // F4433 · getSections
  function make4433(env) {
    return H.capture(function getSections() {
      const value = {};
      const value2 = env[6];
      H.spread(value, value2);
      return value;
    }, env);
  }

  // F4434 · getRunnable
  function make4434(env) {
    return H.capture(function getRunnable(arg1) {
      const value = env[5];
      return value[arg1];
    }, env);
  }

  // F4435 · getRegistry
  function make4435(env) {
    return H.capture(function getRegistry() {
      const value = {sections: null, runnables: null};
      const global_Object = H.globalValue("Object");
      const get_keys = global_Object.keys;
      const value2 = env[6];
      const value3 = Reflect.apply(get_keys, global_Object, [value2]);
      value.sections = value3;
      const value4 = {};
      const value5 = env[5];
      H.spread(value4, value5);
      value.runnables = value4;
      return value;
    }, env);
  }

  // F4436 · setComponentProviderInstrumentationHook
  function make4436(env) {
    return H.capture(function setComponentProviderInstrumentationHook(arg1) {
      env[9] = arg1;
      return void 0;
    }, env);
  }

  // F4437 · runApplication
  function make4437(env) {
    return H.capture(function runApplication(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = arg1;
      r1 = "LogBox";
      if (!(r2 === r1)) {
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r5 = r1.concat;
        r4 = "";
        r3 = "\"";
        r1 = "Running \"";
        r1 = Reflect.apply(r5, r1, [r2, r3, r4]);
      }
      r1 = env;
      r4 = arg2;
      r5 = arg3;
      r3 = r1[4];
      r8 = r3.default;
      r3 = r1[5];
      r7 = r3[r2];
      r6 = globalThis;
      r6 = H.globalValue("HermesInternal");
      r10 = r6.concat;
      r9 = "\" has not been registered. This can happen if:\n";
      r6 = "\"";
      r9 = Reflect.apply(r10, r6, [r2, r9]);
      r6 = "* Metro (the local dev server) is run from the wrong folder. ";
      r9 = r9 + r6;
      r0 = void 0;
      r6 = "Check if Metro is running, stop it and restart it in the current project.\n* A module failed to load due to an error and `AppRegistry.registerComponent` wasn't called.";
      r6 = r9 + r6;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r2 = r3[r2];
      r6 = r1[0];
      r1 = r1[1];
      r1 = r1[5];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = r1.coerceDisplayMode;
      r1 = Reflect.apply(r1, r0, [r5]);
      r1 = Reflect.apply(r2, r3, [r4, r1]);
      return r0;
    }, env);
  }

  // F4438 · setSurfaceProps
  function make4438(env) {
    return H.capture(function setSurfaceProps(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = arg1;
      r4 = arg2;
      r1 = "LogBox";
      if (!(r2 === r1)) {
        r1 = "Updating props for Surface \"";
        r5 = r1 + r2;
        r1 = globalThis;
        r3 = H.globalValue("JSON");
        r1 = r3.stringify;
        r3 = Reflect.apply(r1, r3, [r4]);
        r1 = "\" with ";
        r1 = r5 + r1;
        r1 = r1 + r3;
      }
      r1 = env;
      r5 = arg3;
      r3 = r1[4];
      r8 = r3.default;
      r3 = r1[5];
      r7 = r3[r2];
      r6 = globalThis;
      r6 = H.globalValue("HermesInternal");
      r10 = r6.concat;
      r9 = "\" has not been registered. This can happen if:\n";
      r6 = "\"";
      r9 = Reflect.apply(r10, r6, [r2, r9]);
      r6 = "* Metro (the local dev server) is run from the wrong folder. ";
      r9 = r9 + r6;
      r0 = void 0;
      r6 = "Check if Metro is running, stop it and restart it in the current project.\n* A module failed to load due to an error and `AppRegistry.registerComponent` wasn't called.";
      r6 = r9 + r6;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r2 = r3[r2];
      r6 = r1[0];
      r1 = r1[1];
      r1 = r1[5];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = r1.coerceDisplayMode;
      r1 = Reflect.apply(r1, r0, [r5]);
      r1 = Reflect.apply(r2, r3, [r4, r1]);
      return r0;
    }, env);
  }

  // F4439 · unmountApplicationComponentAtRootTag
  function make4439(env) {
    return H.capture(function unmountApplicationComponentAtRootTag(arg1) {
      return void 0;
    }, env);
  }

  // F4440 · registerHeadlessTask
  function make4440(env) {
    return H.capture(function registerHeadlessTask(arg1, arg2) {
      const value = env[7];
      const get_has = value.has;
      Reflect.apply(get_has, value, [arg1]);
      const get_set = value.set;
      Reflect.apply(get_set, value, [arg1, arg2]);
      const value2 = env[8];
      const get_set2 = value2.set;
      const value3 = make19523(void 0);
      Reflect.apply(get_set2, value2, [arg1, value3]);
      return void 0;
    }, env);
  }

  // F4441 · registerCancellableHeadlessTask
  function make4441(env) {
    return H.capture(function registerCancellableHeadlessTask(arg1, arg2, arg3) {
      const value = env[7];
      const get_has = value.has;
      Reflect.apply(get_has, value, [arg1]);
      const get_set = value.set;
      Reflect.apply(get_set, value, [arg1, arg2]);
      const value2 = env[8];
      const get_set2 = value2.set;
      Reflect.apply(get_set2, value2, [arg1, arg3]);
      return void 0;
    }, env);
  }

  // F4442 · startHeadlessTask
  function make4442(env) {
    return H.capture(function startHeadlessTask(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = H.scope(env);
      r5 = arg1;
      r1[0] = r5;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[6];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.default;
      r1[1] = r4;
      r6 = r2[7];
      r3 = r6.get;
      r2 = arg2;
      r2 = Reflect.apply(r3, r6, [r2]);
      if (!(r2)) {
        if (r4) {
          r3 = r4.notifyTaskFinished;
          r3 = Reflect.apply(r3, r4, [r5]);
        }
        return r0;
      }
      r3 = arg3;
      r2 = Reflect.apply(r2, r0, []);
      r4 = Reflect.apply(r2, r0, [r3]);
      r3 = r4.then;
      r2 = make19524(r1);
      r3 = Reflect.apply(r3, r4, [r2]);
      r2 = r3.catch;
      r1 = make19525(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F4443 · cancelHeadlessTask
  function make4443(env) {
    return H.capture(function cancelHeadlessTask(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg2;
      r1 = env;
      r2 = r1[8];
      r1 = r2.get;
      r1 = Reflect.apply(r1, r2, [r6]);
      if (!(r1)) {
        r2 = globalThis;
        r4 = H.globalValue("Error");
        r2 = H.globalValue("HermesInternal");
        r5 = r2.concat;
        r3 = "'";
        r2 = "No task canceller registered for key '";
        r8 = Reflect.apply(r5, r2, [r6, r3]);
        r3 = void 0;
        r9 = r3;
        r2 = Reflect.construct(r4, [r8]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F4444 · componentProviderInstrumentationHook
  function make4444(env) {
    return H.capture(function componentProviderInstrumentationHook(arg1) {
      return arg1();
    }, env);
  }

  // F19521
  function make19521(env) {
    return H.capture(function fn19521(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = arg1;
            r4 = r3.run;
            if (r4) { block = 119; continue; }
            r4 = r2[4];
            r6 = r4.default;
            r4 = r3.component;
            r0 = null;
            r1 = r4 != r0;
            r5 = r3.appKey;
            r4 = "AppRegistry.registerConfig(...): Every config is expected to set either `run` or `component`, but `%s` has neither.";
            r0 = void 0;
            r4 = Reflect.apply(r6, r0, [r1, r4, r5]);
            r6 = r3.appKey;
            r4 = r3.component;
            r5 = r3.section;
            r7 = H.scope(env);
            r7[0] = r6;
            r7[1] = r4;
            r4 = r2[5];
            r7 = make19522(r7);
            r4[r6] = r7;
            r0 = true;
            if (!(r5 === r0)) { block = 139; continue; }
            r5 = r2[6];
            r4 = r4[r6];
            r5[r6] = r4;
            block = 139; continue;
          case 119:
            r4 = r3.appKey;
            r3 = r3.run;
            r2 = r2[5];
            r2[r4] = r3;
          case 139:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F19522
  function make19522(env) {
    return H.capture(function fn19522(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r7 = arg1;
      r4 = env.p;
      r3 = r4[0];
      r2 = r4[1];
      r2 = r2[4];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.default;
      r2 = {RootComponent: null, initialProps: null, rootTag: null, WrapperComponent: null, rootViewStyle: null, isLogBox: null, debugName: null, displayMode: null};
      r9 = r4[9];
      r8 = r5[1];
      r6 = r4[2];
      r6 = r6.default;
      r6 = Reflect.apply(r9, r0, [r8, r6]);
      r2.RootComponent = r6;
      r6 = r7.initialProps;
      r2.initialProps = r6;
      r6 = r7.rootTag;
      r2.rootTag = r6;
      r9 = r4[10];
      r6 = r9;
      if (r6) {
        r8 = r5[0];
        r6 = Reflect.apply(r9, r0, [r7, r8]);
      }
      r2.WrapperComponent = r6;
      r4 = r4[11];
      r6 = r4;
      if (r6) {
        r6 = Reflect.apply(r4, r0, [r7]);
      }
      r4 = arg2;
      r2.rootViewStyle = r6;
      r5 = r5[0];
      r6 = "LogBox";
      r1 = r5 === r6;
      r2.isLogBox = r1;
      r2.debugName = r5;
      r2.displayMode = r4;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F19523
  function make19523(env) {
    return H.capture(function fn19523() {
      return make30486(void 0);
    }, env);
  }

  // F19524
  function make19524(env) {
    return H.capture(function fn19524() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[1];
      if (r3) {
        r2 = r3.notifyTaskFinished;
        r1 = r1[0];
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19525
  function make19525(env) {
    return H.capture(function fn19525(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[1];
      if (r4) {
        r3 = arg1;
        r2 = env.p;
        r2 = r2[3];
        r2 = r2.default;
        r0 = r3 instanceof r2;
        if (r0) {
          r3 = r4.notifyTaskRetry;
          r2 = r1[0];
          r3 = Reflect.apply(r3, r4, [r2]);
          r2 = r3.then;
          r1 = make30487(r1);
          r1 = Reflect.apply(r2, r3, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30486
  function make30486(env) {
    return H.capture(function fn30486() {
      return void 0;
    }, env);
  }

  // F30487
  function make30487(env) {
    return H.capture(function fn30487(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      if (!(r1)) {
        r1 = env;
        r3 = r1[1];
        r2 = r3.notifyTaskFinished;
        r1 = r1[0];
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make191(void 0);
};
