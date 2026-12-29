// Metro 1088 · MENU_PRESENCE
module.exports = function(H) {
  // F1089
  function make1089(env) {
    return H.capture(function module1088(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MENU_PRESENCE = void 0;
      exports.SPRING = void 0;
      const value2 = {page: null, panel: null, sheet: null, grow: null, control: null, swift: null, agentDrawer: null, dragLift: null, dragRipple: null, dragSettle: null, foldOpen: null, foldClose: null};
      const value3 = {damping: 22, stiffness: 260, mass: 0.8, overshootClamping: true};
      value2.page = value3;
      const value4 = {damping: 22, stiffness: 300, mass: 0.85, overshootClamping: true};
      value2.panel = value4;
      const value5 = {damping: 20, stiffness: 180, mass: 0.9, overshootClamping: true};
      value2.sheet = value5;
      const value6 = {damping: 30, stiffness: 170, mass: 0.95, overshootClamping: true};
      value2.grow = value6;
      const value7 = {damping: 17, stiffness: 420, mass: 0.7};
      value2.control = value7;
      const value8 = {damping: 30, stiffness: 700, mass: 0.7, overshootClamping: true};
      value2.swift = value8;
      const value9 = {duration: 300, dampingRatio: 1, overshootClamping: true};
      value2.agentDrawer = value9;
      const value10 = {damping: 15, stiffness: 520, mass: 0.7};
      value2.dragLift = value10;
      const value11 = {damping: 16, stiffness: 460, mass: 0.7};
      value2.dragRipple = value11;
      const value12 = {damping: 22, stiffness: 320, mass: 0.8, overshootClamping: true};
      value2.dragSettle = value12;
      const value13 = {duration: 240, dampingRatio: 1, overshootClamping: true};
      value2.foldOpen = value13;
      const value14 = {duration: 210, dampingRatio: 1, overshootClamping: true};
      value2.foldClose = value14;
      exports.SPRING = value2;
      const value15 = {fromY: -4, fromScale: 0.96, preset: "panel"};
      exports.MENU_PRESENCE = value15;
      return void 0;
    }, env);
  }

  return make1089(void 0);
};
