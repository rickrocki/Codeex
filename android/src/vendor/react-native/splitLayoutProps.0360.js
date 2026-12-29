// Metro 360 · splitLayoutProps
module.exports = function(H) {
  // F361
  function make361(env) {
    return H.capture(function module360(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make5286(void 0);
      return void 0;
    }, env);
  }

  // F5286 · splitLayoutProps
  function make5286(env) {
    return H.capture(function splitLayoutProps(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = arg1;
              r6 = void 0;
              r8 = void 0;
              r2 = null;
              r0 = r7 != r2;
              r1 = null;
              if (!r0) { block = 120; continue; }
              r5 = {};
              r4 = {};
              r0 = globalThis;
              r3 = H.globalValue("Object");
              r0 = r3.keys;
              r9 = Reflect.apply(r0, r3, [r7]);
              r0 = r9;
              r3 = H.begin(r0);
            case 46:
              handler = -1;
              r9 = r0;
              step = H.next(r3); if (step) { r9 = step.value; } else { r3 = r9 = void 0; };
              r10 = r3;
              r1 = r4;
              r2 = r5;
              if (r10 === r6) { block = 120; continue; }
              handler = 113;
              r8 = r9;
              switch (r9) {
                case "margin": block = 87; break;
                case "marginHorizontal": block = 87; break;
                case "marginVertical": block = 87; break;
                case "marginBottom": block = 87; break;
                case "marginTop": block = 87; break;
                case "marginLeft": block = 87; break;
                case "marginRight": block = 87; break;
                case "flex": block = 87; break;
                case "flexGrow": block = 87; break;
                case "flexShrink": block = 87; break;
                case "flexBasis": block = 87; break;
                case "alignSelf": block = 87; break;
                case "height": block = 87; break;
                case "minHeight": block = 87; break;
                case "maxHeight": block = 87; break;
                case "width": block = 87; break;
                case "minWidth": block = 87; break;
                case "maxWidth": block = 87; break;
                case "position": block = 87; break;
                case "left": block = 87; break;
                case "right": block = 87; break;
                case "bottom": block = 87; break;
                case "top": block = 87; break;
                case "transform": block = 87; break;
                case "transformOrigin": block = 87; break;
                case "rowGap": block = 87; break;
                case "columnGap": block = 87; break;
                case "gap": block = 87; break;
                default: block = 100;
              }
              continue;
            case 87:
              handler = 113;
              r10 = r8;
              r9 = r7[r10];
              r5[r10] = r9;
              block = 111; continue;
            case 100:
              handler = 113;
              r10 = r8;
              r9 = r7[r10];
              r4[r10] = r9;
            case 111:
              handler = 113;
              block = 46; continue;
            case 113:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 120:
              handler = -1;
              r0 = {outer: null, inner: null};
              r0.outer = r2;
              r0.inner = r1;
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

  return make361(void 0);
};
