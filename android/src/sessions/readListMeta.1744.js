// Metro 1744 · readListMeta
module.exports = function(H) {
  // F1745
  function make1745(env) {
    return H.capture(function module1744(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.readListMeta = make12004(void 0);
      return void 0;
    }, env);
  }

  // F12004 · readListMeta
  function make12004(env) {
    return H.capture(function readListMeta(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (!r5) { block = 14; continue; }
            if (typeof r5 === "object") { block = 16; continue; }
          case 14:
            r5 = {};
          case 16:
            r3 = r5.generatedAt;
            r4 = 0;
            if (!(typeof r3 === "number")) { block = 67; continue; }
            r3 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r3 = r5.generatedAt;
            r3 = Reflect.apply(r6, r7, [r3]);
            r4 = 0;
            if (!r3) { block = 67; continue; }
            r4 = r5.generatedAt;
          case 67:
            r3 = r5.servedAt;
            r6 = 0;
            if (!(typeof r3 === "number")) { block = 118; continue; }
            r3 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r3 = r5.servedAt;
            r3 = Reflect.apply(r7, r8, [r3]);
            r6 = 0;
            if (!r3) { block = 118; continue; }
            r6 = r5.servedAt;
          case 118:
            r3 = {generatedAt: null, revision: null, emptyConfirmed: null, unchanged: null, derived: null, stale: null, servedAt: null, servedBy: null};
            r3.generatedAt = r4;
            r8 = r5.revision;
            r4 = "";
            r7 = r4;
            if (!(typeof r8 === "string")) { block = 155; continue; }
            r7 = r5.revision;
          case 155:
            r3.revision = r7;
            r7 = r5.emptyConfirmed;
            r1 = true;
            r2 = r7 === r1;
            r3.emptyConfirmed = r2;
            r7 = r5.unchanged;
            r2 = r7 === r1;
            r3.unchanged = r2;
            r7 = r5.derived;
            r2 = r7 === r1;
            r3.derived = r2;
            r7 = r5.stale;
            r1 = r7 === r1;
            r3.stale = r1;
            r3.servedAt = r6;
            r6 = r5.servedBy;
            if (!(typeof r6 === "string")) { block = 241; continue; }
            r4 = r5.servedBy;
          case 241:
            r3.servedBy = r4;
            return r3;
        }
      }
    }, env);
  }

  return make1745(void 0);
};
