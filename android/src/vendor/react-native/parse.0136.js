// Metro 136 · parse
module.exports = function(H) {
  // F137
  function make137(env) {
    return H.capture(function module136(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      scope[0] = "<unknown>";
      const value2 = new RegExp("^\\s*at (.*?) ?\\(((?:file|https?|blob|chrome-extension|native|eval|webpack|rsc|<anonymous>|\\/|[a-z]:\\\\|\\\\\\\\).*?)(?::(\\d+))?(?::(\\d+))?\\)?\\s*$", "i");
      scope[1] = value2;
      const value3 = new RegExp("\\((\\S*)(?::(\\d+))(?::(\\d+))\\)", "");
      scope[2] = value3;
      const value4 = new RegExp("^\\s*at (?:((?:\\[object object\\])?.+) )?\\(?((?:file|ms-appx|https?|webpack|rsc|blob):.*?):(\\d+)(?::(\\d+))?\\)?\\s*$", "i");
      scope[3] = value4;
      const value5 = new RegExp("^\\s*(.*?)(?:\\((.*?)\\))?(?:^|@)((?:file|https?|blob|chrome|webpack|rsc|resource|\\[native).*?|[^@]*bundle)(?::(\\d+))?(?::(\\d+))?\\s*$", "i");
      scope[4] = value5;
      const value6 = new RegExp("(\\S+) line (\\d+)(?: > eval line \\d+)* > eval", "i");
      scope[5] = value6;
      const value7 = new RegExp("^\\s*(?:([^@]*)(?:\\((.*?)\\))?@)?(\\S.*?):(\\d+)(?::(\\d+))?\\s*$", "i");
      scope[6] = value7;
      const value8 = new RegExp("^\\s*at (?:((?:\\[object object\\])?[^\\\\/]+(?: \\[as \\S+\\])?) )?\\(?(.*?):(\\d+)(?::(\\d+))?\\)?\\s*$", "i");
      scope[7] = value8;
      exports.parse = make4142(scope);
      return void 0;
    }, env);
  }

  // F4142 · parse
  function make4142(env) {
    return H.capture(function parse(arg1) {
      "use strict";
      const get_split = arg1.split;
      const value = Reflect.apply(get_split, arg1, ["\n"]);
      const get_reduce = value.reduce;
      const value2 = [];
      const value3 = make19412(env);
      return Reflect.apply(get_reduce, value, [value3, value2]);
    }, env);
  }

  // F19412
  function make19412(env) {
    return H.capture(function fn19412(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r8 = env;
      r6 = arg2;
      r4 = r8[1];
      r3 = r4.exec;
      r4 = Reflect.apply(r3, r4, [r6]);
      r2 = null;
      r5 = null;
      if (r4) {
        r7 = r4[2];
        if (r7) {
          r10 = r4[2];
          r9 = r10.indexOf;
          r3 = "native";
          r3 = Reflect.apply(r9, r10, [r3]);
          r0 = 0;
          r7 = r3 === r0;
        }
        r9 = r4[2];
        if (r9) {
          r11 = r4[2];
          r10 = r11.indexOf;
          r3 = "eval";
          r3 = Reflect.apply(r10, r11, [r3]);
          r0 = 0;
          r9 = r3 === r0;
        }
        r11 = r8[2];
        r10 = r11.exec;
        r3 = r4[2];
        r3 = Reflect.apply(r10, r11, [r3]);
        if (r9) {
          if (!(r3 == r2)) {
            r9 = r3[1];
            r0 = 2;
            r4[r0] = r9;
            r9 = r3[2];
            r0 = 3;
            r4[r0] = r9;
            r3 = r3[3];
            r0 = 4;
            r4[r0] = r3;
          }
        }
        r9 = null;
        if (!(r7)) {
          r9 = r4[2];
        }
        r3 = {file: null, methodName: null, arguments: null, lineNumber: null, column: null};
        r3.file = r9;
        r9 = r4[1];
        if (!(r9)) {
          r9 = r8[0];
        }
        r3.methodName = r9;
        if (!(r7)) {
          r7 = [];
        } else {
          r10 = r4[2];
          r9 = [];
          r9[0] = r10;
          r7 = r9;
        }
        r3.arguments = r7;
        r7 = r4[3];
        r1 = null;
        if (r7) {
          r7 = r4[3];
          r1 = +r7;
        }
        r3.lineNumber = r1;
        r7 = r4[4];
        r1 = null;
        if (r7) {
          r4 = r4[4];
          r1 = +r4;
        }
        r3.column = r1;
        r5 = r3;
      }
      if (!(r5)) {
        r4 = r8[3];
        r3 = r4.exec;
        r7 = Reflect.apply(r3, r4, [r6]);
        r3 = null;
        if (r7) {
          r4 = {file: null, methodName: null, arguments: null, lineNumber: null, column: null};
          r9 = r7[2];
          r4.file = r9;
          r9 = r7[1];
          if (!(r9)) {
            r9 = r8[0];
          }
          r4.methodName = r9;
          r9 = [];
          r4.arguments = r9;
          r9 = r7[3];
          r0 = +r9;
          r4.lineNumber = r0;
          r9 = r7[4];
          r1 = null;
          if (r9) {
            r7 = r7[4];
            r1 = +r7;
          }
          r4.column = r1;
          r3 = r4;
        }
        r5 = r3;
      }
      if (!(r5)) {
        r4 = r8[4];
        r3 = r4.exec;
        r7 = Reflect.apply(r3, r4, [r6]);
        r3 = null;
        if (r7) {
          r9 = r7[3];
          if (r9) {
            r11 = r7[3];
            r10 = r11.indexOf;
            r4 = " > eval";
            r4 = Reflect.apply(r10, r11, [r4]);
            r0 = -1;
            r9 = r4 > r0;
          }
          r11 = r8[5];
          r10 = r11.exec;
          r4 = r7[3];
          r4 = Reflect.apply(r10, r11, [r4]);
          if (r9) {
            if (!(r4 == r2)) {
              r9 = r4[1];
              r0 = 3;
              r7[r0] = r9;
              r4 = r4[2];
              r0 = 4;
              r7[r0] = r4;
              r0 = 5;
              r7[r0] = r2;
            }
          }
          r4 = {file: null, methodName: null, arguments: null, lineNumber: null, column: null};
          r9 = r7[3];
          r4.file = r9;
          r9 = r7[1];
          if (!(r9)) {
            r9 = r8[0];
          }
          r4.methodName = r9;
          r9 = r7[2];
          if (!(r9)) {
            r9 = [];
          } else {
            r12 = r7[2];
            r11 = r12.split;
            r10 = ",";
            r9 = Reflect.apply(r11, r12, [r10]);
          }
          r4.arguments = r9;
          r9 = r7[4];
          r1 = null;
          if (r9) {
            r9 = r7[4];
            r1 = +r9;
          }
          r4.lineNumber = r1;
          r9 = r7[5];
          r1 = null;
          if (r9) {
            r7 = r7[5];
            r1 = +r7;
          }
          r4.column = r1;
          r3 = r4;
        }
        r5 = r3;
      }
      if (!(r5)) {
        r4 = r8[7];
        r3 = r4.exec;
        r7 = Reflect.apply(r3, r4, [r6]);
        r3 = null;
        if (r7) {
          r4 = {file: null, methodName: null, arguments: null, lineNumber: null, column: null};
          r9 = r7[2];
          r4.file = r9;
          r9 = r7[1];
          if (!(r9)) {
            r9 = r8[0];
          }
          r4.methodName = r9;
          r9 = [];
          r4.arguments = r9;
          r9 = r7[3];
          r0 = +r9;
          r4.lineNumber = r0;
          r9 = r7[4];
          r1 = null;
          if (r9) {
            r7 = r7[4];
            r1 = +r7;
          }
          r4.column = r1;
          r3 = r4;
        }
        r5 = r3;
      }
      if (!(r5)) {
        r4 = r8[6];
        r3 = r4.exec;
        r6 = Reflect.apply(r3, r4, [r6]);
        r3 = null;
        if (r6) {
          r4 = {file: null, methodName: null, arguments: null, lineNumber: null, column: null};
          r7 = r6[3];
          r4.file = r7;
          r7 = r6[1];
          if (!(r7)) {
            r7 = r8[0];
          }
          r4.methodName = r7;
          r7 = [];
          r4.arguments = r7;
          r7 = r6[4];
          r0 = +r7;
          r4.lineNumber = r0;
          r7 = r6[5];
          r2 = null;
          if (r7) {
            r6 = r6[5];
            r2 = +r6;
          }
          r4.column = r2;
          r3 = r4;
        }
        r5 = r3;
      }
      r3 = arg1;
      if (r5) {
        r4 = r3.push;
        r4 = Reflect.apply(r4, r3, [r5]);
      }
      return r3;
    }, env);
  }

  return make137(void 0);
};
