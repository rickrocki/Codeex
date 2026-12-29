// Metro 1233 · sessionLogExportStages
module.exports = function(H) {
  // F1234
  function make1234(env) {
    return H.capture(function module1233(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SESSION_LOG_EXPORT_STAGE_MS = void 0;
      exports.sessionLogExportStages = make9468(scope);
      scope[2] = make9469(scope);
      exports.SESSION_LOG_EXPORT_STAGE_MS = 520;
      return void 0;
    }, env);
  }

  // F9468 · sessionLogExportStages
  function make9468(env) {
    return H.capture(function sessionLogExportStages(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r1 = env;
        r4 = r1[2];
      }
      r3 = arg1;
      r2 = {percent: 6, text: null, line: null};
      r1 = "svc.export.requesting";
      r1 = Reflect.apply(r4, r0, [r1]);
      r2.text = r1;
      r1 = "svc.export.requested";
      r1 = Reflect.apply(r4, r0, [r1]);
      r2.line = r1;
      r1 = [];
      r1[0] = r2;
      r2 = {percent: 28, text: null, line: null};
      r5 = "svc.export.packing";
      r5 = Reflect.apply(r4, r0, [r5]);
      r2.text = r5;
      r5 = "svc.export.packingLine";
      r5 = Reflect.apply(r4, r0, [r5]);
      r2.line = r5;
      r1[1] = r2;
      r2 = {percent: 54, text: null, line: null};
      r5 = "svc.export.writing";
      r5 = Reflect.apply(r4, r0, [r5]);
      r2.text = r5;
      r5 = {name: null};
      r5.name = r3;
      r3 = "svc.export.written";
      r3 = Reflect.apply(r4, r0, [r3, r5]);
      r2.line = r3;
      r1[2] = r2;
      r2 = {percent: 78, text: null, line: null};
      r3 = "svc.export.sending";
      r3 = Reflect.apply(r4, r0, [r3]);
      r2.text = r3;
      r3 = "svc.export.sendingLine";
      r3 = Reflect.apply(r4, r0, [r3]);
      r2.line = r3;
      r1[3] = r2;
      r2 = {percent: 100, text: null, line: null};
      r3 = "svc.export.ready";
      r3 = Reflect.apply(r4, r0, [r3]);
      r2.text = r3;
      r3 = "svc.export.readyLine";
      r3 = Reflect.apply(r4, r0, [r3]);
      r2.line = r3;
      r1[4] = r2;
      return r1;
    }, env);
  }

  // F9469 · sourceExportText
  function make9469(env) {
    return H.capture(function sourceExportText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  return make1234(void 0);
};
