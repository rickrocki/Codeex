// Metro 1742 · mirrorEnvelopeOf
module.exports = function(H) {
  // F1743
  function make1743(env) {
    return H.capture(function module1742(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.mirrorEnvelopeOf = make11997(void 0);
      exports.openMirrorList = make11998(scope);
      return void 0;
    }, env);
  }

  // F11997 · mirrorEnvelopeOf
  function make11997(env) {
    return H.capture(function mirrorEnvelopeOf(arg1) {
      var r0, r1;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = arg1;
            if (!r0) { block = 104; continue; }
            if (!(typeof r0 === "object")) { block = 104; continue; }
            r1 = r0.env;
            if (!(typeof r1 === "string")) { block = 37; continue; }
            r1 = r0.env;
            if (r1) { block = 96; continue; }
          case 37:
            r1 = r0.items;
            if (!r1) { block = 77; continue; }
            r1 = r0.items;
            if (!(typeof r1 === "object")) { block = 77; continue; }
            r1 = r0.items;
            r1 = r1.env;
            if (typeof r1 === "string") { block = 83; continue; }
          case 77:
            r1 = "";
            return r1;
          case 83:
            r1 = r0.items;
            r1 = r1.env;
            return r1;
          case 96:
            r0 = r0.env;
            return r0;
          case 104:
            r0 = "";
            return r0;
        }
      }
    }, env);
  }

  // F11998 · openMirrorList
  function make11998(env) {
    return H.capture(function openMirrorList(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r5 = void 0;
              r2 = void 0;
              if (!r6) { block = 22; continue; }
              r4 = arg3;
              if (!r4) { block = 22; continue; }
              r3 = arg4;
              if (r3) { block = 26; continue; }
            case 22:
              handler = -1;
              r0 = null;
              return r0;
            case 26:
              handler = 204;
              r0 = env;
              r10 = arg2;
              r7 = r0[0];
              r0 = r0[1];
              r0 = r0[0];
              r0 = Reflect.apply(r7, r5, [r0]);
              r0 = r0.openHistoryBlob;
              r12 = void 0;
              r11 = r6;
              r9 = r4;
              r8 = r3;
              r2 = Reflect.apply(r0, r12, [r11, r10, r9, r8]);
              handler = -1;
              r0 = globalThis;
              r4 = H.globalValue("Array");
              r3 = r4.isArray;
              r1 = r2;
              r3 = Reflect.apply(r3, r4, [r1]);
              r1 = r2;
              if (r3) { block = 192; continue; }
              if (!r1) { block = 135; continue; }
              r3 = r2;
              if (!(typeof r3 === "object")) { block = 135; continue; }
              r4 = H.globalValue("Array");
              r3 = r4.isArray;
              r0 = r2.items;
              r0 = Reflect.apply(r3, r4, [r0]);
              if (r0) { block = 139; continue; }
            case 135:
              handler = -1;
              r0 = null;
              return r0;
            case 139:
              handler = -1;
              r0 = {items: null};
              r3 = r2.items;
              r0.items = r3;
              r3 = r2.hasMore;
              r2 = true;
              if (r3 === r2) { block = 170; continue; }
              r2 = {};
              block = 180; continue;
            case 170:
              handler = -1;
              r2 = {hasMore: true};
            case 180:
              handler = -1;
              r11 = r0;
              r10 = r2;
              r2 = H.spread(r11, r10);
              return r0;
            case 192:
              handler = -1;
              r0 = {items: null};
              r0.items = r1;
              return r0;
            case 204:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1743(void 0);
};
