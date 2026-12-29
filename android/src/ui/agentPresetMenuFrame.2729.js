// Metro 2729 · agentPresetMenuFrame
module.exports = function(H) {
  // F2730
  function make2730(env) {
    return H.capture(function module2729(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MENU_MAX_HEIGHT = void 0;
      exports.agentPresetMenuFrame = make18130(scope);
      scope[0] = 280;
      scope[1] = 6;
      scope[2] = 8;
      exports.MENU_MAX_HEIGHT = 380;
      scope[3] = 380;
      return void 0;
    }, env);
  }

  // F18130 · agentPresetMenuFrame
  function make18130(env) {
    return H.capture(function agentPresetMenuFrame(arg1, arg2) {
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const value = env[0];
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const get_width = arg2.width;
      const value2 = get_width - 16;
      const value3 = Reflect.apply(get_max, global_Math2, [0, value2]);
      const value4 = Reflect.apply(get_min, global_Math, [value, value3]);
      const global_Math3 = H.globalValue("Math");
      const get_max2 = global_Math3.max;
      const value5 = env[2];
      const global_Math4 = H.globalValue("Math");
      const get_min2 = global_Math4.min;
      const get_x = arg1.x;
      const get_x2 = arg2.x;
      const value6 = get_x - get_x2;
      const get_width2 = arg2.width;
      const value7 = get_width2 - value4;
      const value8 = value7 - value5;
      const value9 = Reflect.apply(get_min2, global_Math4, [value6, value8]);
      const value10 = Reflect.apply(get_max2, global_Math3, [value5, value9]);
      const global_Math5 = H.globalValue("Math");
      const get_min3 = global_Math5.min;
      const get_height = arg2.height;
      const value11 = get_height - value5;
      const get_y = arg1.y;
      const get_y2 = arg2.y;
      const value12 = get_y - get_y2;
      const value13 = env[1];
      const value14 = value12 - value13;
      const value15 = Reflect.apply(get_min3, global_Math5, [value11, value14]);
      const value16 = {left: null, bottom: null, width: null, maxHeight: null};
      value16.left = value10;
      const get_height2 = arg2.height;
      const value17 = get_height2 - value15;
      value16.bottom = value17;
      value16.width = value4;
      const global_Math6 = H.globalValue("Math");
      const get_max3 = global_Math6.max;
      const global_Math7 = H.globalValue("Math");
      const get_min4 = global_Math7.min;
      const value18 = value15 - value5;
      const value19 = env[3];
      const value20 = Reflect.apply(get_min4, global_Math7, [value18, value19]);
      const value21 = Reflect.apply(get_max3, global_Math6, [0, value20]);
      value16.maxHeight = value21;
      return value16;
    }, env);
  }

  return make2730(void 0);
};
