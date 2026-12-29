// Metro 2628 · selectionDraft
module.exports = function(H) {
  // F2629
  function make2629(env) {
    return H.capture(function module2628(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.selectionDraft = make17715(void 0);
      return void 0;
    }, env);
  }

  // F17715 · selectionDraft
  function make17715(env) {
    return H.capture(function selectionDraft(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r8 = arguments[1];
      r1 = void 0;
      if (!(!(r8 === r1))) {
        r8 = "";
      }
      r2 = arg1;
      r6 = r2.text;
      r3 = r2.selection;
      if (r6) {
        r2 = globalThis;
        r7 = H.globalValue("Number");
        r5 = r7.isInteger;
        r4 = r3.start;
        r4 = Reflect.apply(r5, r7, [r4]);
        if (r4) {
          r7 = H.globalValue("Number");
          r5 = r7.isInteger;
          r4 = r3.end;
          r4 = Reflect.apply(r5, r7, [r4]);
          if (r4) {
            r4 = r3.start;
            r0 = 0;
            if (!(r4 < r0)) {
              r4 = r3.end;
              r3 = r3.start;
              if (!(r4 <= r3)) {
                r9 = arguments[2];
                r5 = r6.replace;
                r4 = make28163(r1);
                r3 = new RegExp("\\r\\n|\\r|\\n", "g");
                r5 = Reflect.apply(r5, r6, [r3, r4]);
                r3 = H.globalValue("HermesInternal");
                r4 = r3.concat;
                r3 = "> ";
                r7 = Reflect.apply(r4, r3, [r5]);
                r6 = "";
                r5 = r6;
                if (r9) {
                  r3 = H.globalValue("HermesInternal");
                  r4 = r3.concat;
                  r3 = "\n\n";
                  r5 = Reflect.apply(r4, r6, [r9, r3]);
                }
                r4 = r6;
                if (r8) {
                  r4 = "\n\n";
                }
                r2 = H.globalValue("HermesInternal");
                r3 = r2.concat;
                r10 = "\n\n";
                r15 = r6;
                r14 = r8;
                r13 = r4;
                r12 = r5;
                r11 = r7;
                r4 = Reflect.apply(r3, r15, [r14, r13, r12, r11, r10]);
                r2 = {text: null, selection: null};
                r2.text = r4;
                r3 = {start: null, end: null};
                r5 = r4.length;
                r3.start = r5;
                r4 = r4.length;
                r3.end = r4;
                r2.selection = r3;
                return r2;
              }
            }
          }
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F28163
  function make28163(env) {
    return H.capture(function fn28163(arg1) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, "> "]);
    }, env);
  }

  return make2629(void 0);
};
