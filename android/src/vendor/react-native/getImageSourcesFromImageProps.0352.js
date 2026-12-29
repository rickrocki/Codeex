// Metro 352 · getImageSourcesFromImageProps
module.exports = function(H) {
  // F353
  function make353(env) {
    return H.capture(function module352(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getImageSourcesFromImageProps = make5261(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      return void 0;
    }, env);
  }

  // F5261 · getImageSourcesFromImageProps
  function make5261(env) {
    return H.capture(function getImageSourcesFromImageProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.scope(null);
            r6 = arg1;
            r3 = env;
            r3 = r3[0];
            r4 = r3.default;
            r3 = r6.source;
            r1 = void 0;
            r4 = Reflect.apply(r4, r1, [r3]);
            r11 = r6.crossOrigin;
            r3 = r6.referrerPolicy;
            r9 = r6.src;
            r12 = r6.srcSet;
            r8 = r6.width;
            r5[0] = r8;
            r7 = r6.height;
            r5[1] = r7;
            r10 = {};
            r5[2] = r10;
            r6 = "use-credentials";
            if (!(r11 === r6)) { block = 103; continue; }
            r6 = "true";
            r10["Access-Control-Allow-Credentials"] = r6;
          case 103:
            r2 = null;
            if (r3 == r2) { block = 117; continue; }
            r10["Referrer-Policy"] = r3;
          case 117:
            if (!(r12 == r2)) { block = 303; continue; }
            if (!(r9 == r2)) { block = 261; continue; }
            r3 = r4;
            if (r4 == r2) { block = 436; continue; }
            r6 = r4.uri;
            r3 = r4;
            if (!r6) { block = 436; continue; }
            r6 = globalThis;
            r11 = H.globalValue("Object");
            r6 = r11.keys;
            r6 = Reflect.apply(r6, r11, [r10]);
            r6 = r6.length;
            r0 = 0;
            r3 = r4;
            if (!(r6 > r0)) { block = 436; continue; }
            r13 = r4.headers;
            r6 = {};
            r16 = r6;
            r15 = r4;
            r4 = H.spread(r16, r15);
            r4 = r10;
            if (r13 == r2) { block = 239; continue; }
            r11 = {};
            r16 = r11;
            r15 = r10;
            r14 = H.spread(r16, r15);
            r16 = r11;
            r15 = r13;
            r13 = H.spread(r16, r15);
            r4 = r11;
          case 239:
            H.own(r6, "headers", r4);
            r4 = [];
            r4[0] = r6;
            r3 = r4;
            block = 436; continue;
          case 261:
            r6 = {uri: null, headers: null, width: null, height: null};
            r6.uri = r9;
            r6.headers = r10;
            r6.width = r8;
            r6.height = r7;
            r4 = [];
            r4[0] = r6;
            r3 = r4;
            block = 436; continue;
          case 303:
            r4 = [];
            r5[3] = r4;
            r11 = r12.split;
            r6 = ",";
            r12 = Reflect.apply(r11, r12, [r6]);
            r11 = r12.map;
            r6 = make19775(r1);
            r12 = Reflect.apply(r11, r12, [r6]);
            r11 = r12.filter;
            r6 = globalThis;
            r6 = H.globalValue("Boolean");
            r12 = Reflect.apply(r11, r12, [r6]);
            r1 = true;
            r5[4] = r1;
            r11 = r12.forEach;
            r6 = make19776(r5);
            r6 = Reflect.apply(r11, r12, [r6]);
            r1 = r5[4];
            if (!r1) { block = 428; continue; }
            if (r9 == r2) { block = 428; continue; }
            r6 = r4.push;
            r5 = {headers: null, scale: 1, uri: null, width: null, height: null};
            r5.headers = r10;
            r5.uri = r9;
            r5.width = r8;
            r5.height = r7;
            r5 = Reflect.apply(r6, r4, [r5]);
          case 428:
            r5 = r4.length;
            r3 = r4;
          case 436:
            return r3;
        }
      }
    }, env);
  }

  // F19775
  function make19775(env) {
    return H.capture(function fn19775(arg1) {
      "use strict";
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F19776
  function make19776(env) {
    return H.capture(function fn19776(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r1 = r2.split;
              r0 = new RegExp("\\s+", "");
              r0 = Reflect.apply(r1, r2, [r0]);
              r4 = r0;
              r1 = H.begin(r4);
              r0 = void 0;
              r3 = void 0;
              r2 = r4;
              step = H.next(r1); if (step) { r5 = step.value; } else { r1 = r5 = void 0; };
              r2 = r1;
              r2 = r2 === r0;
              if (r2) { block = 57; continue; }
              r3 = r5;
            case 57:
              handler = -1;
              r5 = r3;
              r3 = void 0;
              if (r2) { block = 88; continue; }
              step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
              r4 = r1;
              r4 = r4 === r0;
              r6 = r4;
              if (r6) { block = 101; continue; }
              r3 = r7;
              r2 = r4;
            case 88:
              handler = -1;
              r4 = r3;
              r6 = r2;
              r2 = r6;
              if (!(r4 === r0)) { block = 125; continue; }
            case 101:
              handler = 112;
              r3 = "1x";
              r2 = r6;
              block = 125; continue;
            case 112:
              handler = -1;
              r4 = caught;
              if (r6) { block = 123; continue; }
              r6 = r1;
              H.close(r6, true);
            case 123:
              handler = -1;
              throw r4;
            case 125:
              handler = -1;
              r7 = r3;
              if (r2) { block = 134; continue; }
              H.close(r1, false);
            case 134:
              handler = -1;
              r2 = r7.endsWith;
              r1 = "x";
              r1 = Reflect.apply(r2, r7, [r1]);
              if (!r1) { block = 277; continue; }
              r1 = globalThis;
              r3 = H.globalValue("parseFloat");
              r6 = r7.slice;
              r4 = -1;
              r2 = 0;
              r2 = Reflect.apply(r6, r7, [r2, r4]);
              r6 = Reflect.apply(r3, r0, [r2]);
              r1 = H.globalValue("isNaN");
              r1 = Reflect.apply(r1, r0, [r6]);
              if (r1) { block = 277; continue; }
              r4 = env;
              r2 = 1;
              r1 = false;
              if (r6 === r2) { block = 217; continue; }
              r1 = r4[4];
            case 217:
              handler = -1;
              r4[4] = r1;
              r3 = r4[3];
              r2 = r3.push;
              r1 = {headers: null, scale: null, uri: null, width: null, height: null};
              r7 = r4[2];
              r1.headers = r7;
              r1.scale = r6;
              r1.uri = r5;
              r5 = r4[0];
              r1.width = r5;
              r4 = r4[1];
              r1.height = r4;
              r1 = Reflect.apply(r2, r3, [r1]);
            case 277:
              handler = -1;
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

  return make353(void 0);
};
