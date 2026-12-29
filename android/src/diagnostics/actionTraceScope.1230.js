// Metro 1230 · actionTraceScope
module.exports = function(H) {
  // F1231
  function make1231(env) {
    return H.capture(function module1230(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ACTION_TRACE_TARGETS = void 0;
      exports.ACTION_TRACE_TARGET_LABELS = void 0;
      exports.actionTraceScope = make9447(void 0);
      const value2 = ["left", "center", "right"];
      exports.ACTION_TRACE_TARGETS = value2;
      const value3 = {left: "左侧栏", center: "中间内容区", right: "右侧栏"};
      exports.ACTION_TRACE_TARGET_LABELS = value3;
      return void 0;
    }, env);
  }

  // F9447 · actionTraceScope
  function make9447(env) {
    return H.capture(function actionTraceScope(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = "";
      }
      r5 = arg1;
      r3 = r5.replace;
      r2 = "";
      r1 = new RegExp("^(batch|slow|phase):", "");
      r3 = Reflect.apply(r3, r5, [r1, r2]);
      r2 = new RegExp("^drawer:(phone|tablet):(left|right):", "");
      r1 = r2.test;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (!(r1)) {
        r1 = "drawer:content-live";
        if (!(r3 === r1)) {
          r1 = "drawer:content-commit";
          if (!(r3 === r1)) {
            r2 = r3.startsWith;
            r1 = "render:left-drawer";
            r1 = Reflect.apply(r2, r3, [r1]);
            if (!(r1)) {
              r2 = r3.startsWith;
              r1 = "input:open-chat";
              r1 = Reflect.apply(r2, r3, [r1]);
              if (!(r1)) {
                r2 = r3.startsWith;
                r1 = "devices:";
                r1 = Reflect.apply(r2, r3, [r1]);
                if (!(r1)) {
                  r2 = r3.startsWith;
                  r1 = "render:right-";
                  r1 = Reflect.apply(r2, r3, [r1]);
                  if (!(r1)) {
                    r2 = r3.startsWith;
                    r1 = "input:right-";
                    r1 = Reflect.apply(r2, r3, [r1]);
                    if (!(r1)) {
                      r2 = r3.startsWith;
                      r1 = "input:drawer-button";
                      r1 = Reflect.apply(r2, r3, [r1]);
                      if (!(r1)) {
                        r2 = r3.startsWith;
                        r1 = "input:tablet-drawer-button";
                        r1 = Reflect.apply(r2, r3, [r1]);
                        if (!(r1)) {
                          r2 = r3.startsWith;
                          r1 = "drawer:";
                          r1 = Reflect.apply(r2, r3, [r1]);
                          if (!(r1)) {
                            r2 = new RegExp("^(render:(chat|home|stream-text)|chat:|session:|history:|stream:|interaction:|keyboard:|media:|composer:|native:(media|keyboard|composer):)", "");
                            r1 = r2.test;
                            r1 = Reflect.apply(r1, r2, [r3]);
                            if (!(r1)) {
                              r1 = "scene:chat";
                              if (!(r3 === r1)) {
                                r0 = null;
                                return r0;
                              }
                            }
                            r1 = "center";
                            return r1;
                          }
                          r1 = "drawers";
                          return r1;
                        }
                      }
                      r1 = "left";
                      return r1;
                    }
                  }
                  r1 = "right";
                  return r1;
                }
              }
            }
            r1 = "left";
            return r1;
          }
        }
        r1 = "left";
        r2 = "right";
        if (!(!(r4 === r2))) {
          r1 = r2;
        }
        return r1;
      }
      r2 = r3.split;
      r1 = ":";
      r1 = Reflect.apply(r2, r3, [r1]);
      r1 = r1[2];
      return r1;
    }, env);
  }

  return make1231(void 0);
};
