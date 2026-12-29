// Metro 2591 · stopOutboundKey
module.exports = function(H) {
  // F2592
  function make2592(env) {
    return H.capture(function module2591(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.STOP_SECTION_COLLAPSED = void 0;
      exports.sourceStopSummaryText = void 0;
      exports.stopOutboundKey = make17559(void 0);
      exports.stopOutboundLabel = make17560(scope);
      exports.stopSummaryHasContent = make17561(void 0);
      exports.stopSummaryLabelKey = make17558(void 0);
      exports.STOP_SECTION_COLLAPSED = 3;
      const fn_sourceStopSummaryText = make17562(scope);
      scope[2] = fn_sourceStopSummaryText;
      exports.sourceStopSummaryText = fn_sourceStopSummaryText;
      return void 0;
    }, env);
  }

  // F17558 · stopSummaryLabelKey
  function make17558(env) {
    return H.capture(function stopSummaryLabelKey(arg1) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "chat.stopSummary.", [arg1]);
    }, env);
  }

  // F17559 · stopOutboundKey
  function make17559(env) {
    return H.capture(function stopOutboundKey() {
      return "chat.stopSummary.outbound";
    }, env);
  }

  // F17560 · stopOutboundLabel
  function make17560(env) {
    return H.capture(function stopOutboundLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r1 = env;
        r3 = r1[2];
      }
      r1 = arg1;
      r2 = {count: null};
      r2.count = r1;
      r1 = "chat.stopSummary.outbound";
      r1 = Reflect.apply(r3, r0, [r1, r2]);
      return r1;
    }, env);
  }

  // F17561 · stopSummaryHasContent
  function make17561(env) {
    return H.capture(function stopSummaryHasContent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = arg1;
      if (!(r4)) {
        r1 = false;
        return r1;
      }
      r5 = r4.did;
      r5 = r5.length;
      r0 = 0;
      r1 = r5 > r0;
      if (!(r1)) {
        r6 = r4.saw;
        r2 = null;
        r3 = r6 == r2;
        r5 = void 0;
        if (!(r3)) {
          r5 = r6.length;
        }
        if (!(!(r5 == r2))) {
          r5 = 0;
        }
        r1 = r5 > r0;
      }
      if (!(r1)) {
        r6 = r4.unfinished;
        r2 = null;
        r3 = r6 == r2;
        r5 = void 0;
        if (!(r3)) {
          r5 = r6.length;
        }
        if (!(!(r5 == r2))) {
          r5 = 0;
        }
        r1 = r5 > r0;
      }
      if (!(r1)) {
        r5 = r4.outboundCount;
        r1 = typeof r5 === "number";
      }
      if (!(r1)) {
        r4 = r4.closing;
        r1 = typeof r4 === "string";
      }
      return r1;
    }, env);
  }

  // F17562 · sourceStopSummaryText
  function make17562(env) {
    return H.capture(function sourceStopSummaryText(arg1, arg2) {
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

  return make2592(void 0);
};
