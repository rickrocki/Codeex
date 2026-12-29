// Metro 2377 · gitBranchNameError
module.exports = function(H) {
  // F2378
  function make2378(env) {
    return H.capture(function module2377(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.gitBranchNameError = make16495(scope);
      exports.gitChangeGroups = make16493(void 0);
      exports.gitChangeList = make16494(void 0);
      return void 0;
    }, env);
  }

  // F16493 · gitChangeGroups
  function make16493(env) {
    return H.capture(function gitChangeGroups(arg1) {
      const value = {staged: null, unstaged: null, untracked: null};
      const get_filter = arg1.filter;
      const value2 = make27040(void 0);
      const value3 = Reflect.apply(get_filter, arg1, [value2]);
      value.staged = value3;
      const get_filter2 = arg1.filter;
      const value4 = make27041(void 0);
      const value5 = Reflect.apply(get_filter2, arg1, [value4]);
      value.unstaged = value5;
      const get_filter3 = arg1.filter;
      const value6 = make27042(void 0);
      const value7 = Reflect.apply(get_filter3, arg1, [value6]);
      value.untracked = value7;
      return value;
    }, env);
  }

  // F16494 · gitChangeList
  function make16494(env) {
    return H.capture(function gitChangeList(arg1) {
      const get_filter = arg1.filter;
      const value = make27040(void 0);
      const value2 = Reflect.apply(get_filter, arg1, [value]);
      const get_filter2 = arg1.filter;
      const value3 = make27041(void 0);
      const value4 = Reflect.apply(get_filter2, arg1, [value3]);
      const get_filter3 = arg1.filter;
      const value5 = make27042(void 0);
      const value6 = Reflect.apply(get_filter3, arg1, [value5]);
      const value7 = [];
      const value8 = H.append(value7, value2, 0);
      const value9 = H.append(value7, value4, value8);
      H.append(value7, value6, value9);
      return value7;
    }, env);
  }

  // F16495 · gitBranchNameError
  function make16495(env) {
    return H.capture(function gitBranchNameError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r2 = env;
        r3 = make27043(r2);
      }
      r2 = H.scope(env);
      r5 = arg1;
      r2[0] = r0;
      r4 = r5.trim;
      r5 = Reflect.apply(r4, r5, []);
      r2[0] = r5;
      if (!(r5)) {
        r1 = null;
        return r1;
      }
      r6 = new RegExp("\\s", "");
      r4 = r6.test;
      r4 = Reflect.apply(r4, r6, [r5]);
      if (!(r4)) {
        r6 = ["~", "^", ":", "?", "*", "[", "]", "\\"];
        r4 = r6.some;
        r2 = make27044(r2);
        r2 = Reflect.apply(r4, r6, [r2]);
        if (!(r2)) {
          r4 = r5.includes;
          r2 = "..";
          r2 = Reflect.apply(r4, r5, [r2]);
          if (!(r2)) {
            r4 = r5.includes;
            r2 = "@{";
            r2 = Reflect.apply(r4, r5, [r2]);
            if (!(r2)) {
              r4 = r5.startsWith;
              r2 = "-";
              r2 = Reflect.apply(r4, r5, [r2]);
              if (!(r2)) {
                r2 = r5.startsWith;
                r4 = "/";
                r2 = Reflect.apply(r2, r5, [r4]);
                if (!(r2)) {
                  r2 = r5.endsWith;
                  r2 = Reflect.apply(r2, r5, [r4]);
                  if (!(r2)) {
                    r4 = r5.endsWith;
                    r2 = ".";
                    r2 = Reflect.apply(r4, r5, [r2]);
                    if (!(r2)) {
                      r4 = r5.endsWith;
                      r2 = ".lock";
                      r2 = Reflect.apply(r4, r5, [r2]);
                      if (!(r2)) {
                        r1 = null;
                        return r1;
                      }
                    }
                    r2 = "git.branchName.ending";
                    r2 = Reflect.apply(r3, r0, [r2]);
                    return r2;
                  }
                }
                r2 = "git.branchName.slash";
                r2 = Reflect.apply(r3, r0, [r2]);
                return r2;
              }
              r2 = "git.branchName.leadingDash";
              r2 = Reflect.apply(r3, r0, [r2]);
              return r2;
            }
            r2 = "git.branchName.reflog";
            r2 = Reflect.apply(r3, r0, [r2]);
            return r2;
          }
          r2 = "git.branchName.dots";
          r2 = Reflect.apply(r3, r0, [r2]);
          return r2;
        }
        r2 = "git.branchName.symbols";
        r2 = Reflect.apply(r3, r0, [r2]);
        return r2;
      }
      r2 = "git.branchName.space";
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F27040
  function make27040(env) {
    return H.capture(function fn27040(arg1) {
      const get_stage = arg1.stage;
      return get_stage === "staged";
    }, env);
  }

  // F27041
  function make27041(env) {
    return H.capture(function fn27041(arg1) {
      const get_stage = arg1.stage;
      return get_stage === "unstaged";
    }, env);
  }

  // F27042
  function make27042(env) {
    return H.capture(function fn27042(arg1) {
      const get_stage = arg1.stage;
      return get_stage === "untracked";
    }, env);
  }

  // F27043 · text
  function make27043(env) {
    return H.capture(function text(arg1, arg2) {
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

  // F27044
  function make27044(env) {
    return H.capture(function fn27044(arg1) {
      const value = env[0];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  return make2378(void 0);
};
