// Metro 2369 · drawerPaletteFor
module.exports = function(H) {
  // F2370
  function make2370(env) {
    return H.capture(function module2369(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DS = void 0;
      exports.drawerPaletteFor = make16416(scope);
      const value2 = {sidebarFill: null, labelPrimary: null, labelSecondary: null, labelTertiary: null, labelCaption: null, borderL2: null, success: null, error: null, buttonElevated: null, hover: null, ongoing: "#5686fe"};
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_colors = imported.colors;
      const get_sidebarBackground = get_colors.sidebarBackground;
      value2.sidebarFill = get_sidebarBackground;
      const value4 = dependencies[1];
      const imported2 = metroRequire(value4);
      const get_ds = imported2.ds;
      const get_labelPrimary = get_ds.labelPrimary;
      value2.labelPrimary = get_labelPrimary;
      const value5 = dependencies[1];
      const imported3 = metroRequire(value5);
      const get_ds2 = imported3.ds;
      const get_labelSecondary = get_ds2.labelSecondary;
      value2.labelSecondary = get_labelSecondary;
      const value6 = dependencies[1];
      const imported4 = metroRequire(value6);
      const get_ds3 = imported4.ds;
      const get_labelTertiary = get_ds3.labelTertiary;
      value2.labelTertiary = get_labelTertiary;
      const value7 = dependencies[1];
      const imported5 = metroRequire(value7);
      const get_ds4 = imported5.ds;
      const get_caption = get_ds4.caption;
      value2.labelCaption = get_caption;
      const value8 = dependencies[1];
      const imported6 = metroRequire(value8);
      const get_ds5 = imported6.ds;
      const get_borderL2 = get_ds5.borderL2;
      value2.borderL2 = get_borderL2;
      const value9 = dependencies[1];
      const imported7 = metroRequire(value9);
      const get_ds6 = imported7.ds;
      const get_success = get_ds6.success;
      value2.success = get_success;
      const value10 = dependencies[1];
      const imported8 = metroRequire(value10);
      const get_ds7 = imported8.ds;
      const get_error = get_ds7.error;
      value2.error = get_error;
      const value11 = dependencies[0];
      const imported9 = metroRequire(value11);
      const get_colors2 = imported9.colors;
      const get_surface = get_colors2.surface;
      value2.buttonElevated = get_surface;
      const value12 = dependencies[0];
      const imported10 = metroRequire(value12);
      const get_colors3 = imported10.colors;
      const get_border = get_colors3.border;
      value2.hover = get_border;
      exports.DS = value2;
      scope[0] = value2;
      const global_WeakMap = H.globalValue("WeakMap");
      const value13 = Reflect.construct(global_WeakMap, []);
      const value14 = H.isObject(value13) ? value13 : void 0;
      scope[1] = value14;
      return void 0;
    }, env);
  }

  // F16416 · drawerPaletteFor
  function make16416(env) {
    return H.capture(function drawerPaletteFor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r5 = arg2;
      r6 = r2[1];
      r1 = r6.get;
      r1 = Reflect.apply(r1, r6, [r5]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = {};
      }
      r4 = arg1;
      r3 = r6.set;
      r3 = Reflect.apply(r3, r6, [r5, r1]);
      r3 = "light";
      r0 = r4 === r3;
      r3 = r1;
      if (!(r0)) {
        r1 = r3.dark;
      } else {
        r1 = r3.light;
      }
      if (!(r1)) {
        r4 = {tertiary: null, secondary: null, primary: null, caption: null, hover: null, elevated: null, border: null, foreground: null, projectOpen: null, projectClosed: null};
        if (!(r0)) {
          r2 = r2[0];
          r6 = r2.labelTertiary;
          r4.tertiary = r6;
          r6 = r2.labelSecondary;
          r4.secondary = r6;
          r6 = r2.labelPrimary;
          r4.primary = r6;
          r6 = r2.labelCaption;
          r4.caption = r6;
          r6 = r2.hover;
          r4.hover = r6;
          r6 = r2.buttonElevated;
          r4.elevated = r6;
          r6 = r2.borderL2;
          r4.border = r6;
          r6 = r5.white;
          r4.foreground = r6;
          r6 = r2.labelSecondary;
          r4.projectOpen = r6;
          r2 = r2.labelTertiary;
          r4.projectClosed = r2;
          r2 = r4;
        } else {
          r6 = r5.textMuted;
          r4.tertiary = r6;
          r6 = r5.textSecondary;
          r4.secondary = r6;
          r6 = r5.text;
          r4.primary = r6;
          r6 = r5.placeholder;
          r4.caption = r6;
          r6 = r5.surface;
          r4.hover = r6;
          r6 = r5.badgeBg;
          r4.elevated = r6;
          r6 = r5.border;
          r4.border = r6;
          r6 = r5.badgeText;
          r4.foreground = r6;
          r6 = r5.textSecondary;
          r4.projectOpen = r6;
          r5 = r5.textMuted;
          r4.projectClosed = r5;
          r2 = r4;
        }
        if (!(r0)) {
          r3.dark = r2;
        } else {
          r3.light = r2;
        }
        return r2;
      }
      return r1;
    }, env);
  }

  return make2370(void 0);
};
