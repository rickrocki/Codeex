// Shared semantic colours for the React Native surfaces. Keep app-specific
// tokens (code blocks, diffs, error colours, etc.) owned by the host theme.
// The host replaces its palette on theme change. Memoize by identity so
// message lists don't receive a new object on every streaming update.
function codeexAppearance(original) {
  const slot = Symbol.for('app.codeex.appearance');
  const cache = globalThis[slot] || (globalThis[slot] = new WeakMap());
  const hit = cache.get(original);
  if (hit) return hit;
  const bg = original.background || original.sidebarBackground || '#FFFFFF';
  const dark = typeof bg === 'string' && bg.startsWith('#') && parseInt(bg.slice(1, 2), 16) < 8;
  const c = Object.assign({}, original);
  c.background = dark ? '#000000' : '#EDF4FD';
  c.sidebarBackground = dark ? '#111113' : '#E6F0FD';
  c.cardBg = dark ? '#1C1C1E' : '#FFFFFF';
  c.inputBg = c.cardBg;
  c.menuBg = dark ? 'rgba(38,40,47,0.80)' : 'rgba(250,252,255,0.80)';
  c.surface = dark ? '#2C2C2E' : '#E5EFFB';
  c.text = dark ? '#F5F5F7' : '#1C1C1E';
  c.textSecondary = dark ? '#C2C2C9' : '#56565D';
  c.textMuted = dark ? '#ADADB5' : '#686870';
  c.border = dark ? '#38383A' : '#DADAE0';
  c.menuBorder = dark ? 'rgba(255,255,255,0.24)' : 'rgba(255,255,255,0.92)';
  c.accent = dark ? '#54ACFF' : '#0064D2';
  c.deepDiving = c.accent;
  cache.set(original, c);
  cache.set(c, c);
  return c;
}

function codeexUserBubble(colors) {
  const style = {};
  style.backgroundColor = colors.background === '#000000' ? '#143455' : '#D8E9FF';
  style.borderRadius = 21;
  style.paddingHorizontal = 15;
  style.paddingVertical = 11;
  return style;
}

function codeexComposerStyle(base) {
  const style = {};
  style.borderRadius = 24;
  style.borderWidth = 1;
  style.elevation = 2;
  style.shadowColor = '#41414B';
  return [base, style];
}

// Only tagged transparent React Native dialogs opt into Android's backdrop.
function codeexGlassHost(props) {
  props.testID = 'codeex.frosted';
  return props;
}

// The drawer slides out from behind the chat. Use a non-interactive
// background for the blurred chat, separate from the list and its controls.
function codeexDrawerSurface(props, colors, ui) {
  const dark = colors.background === '#000000';
  const style = JSON.parse('{"flex":1,"marginHorizontal":6,"marginTop":6,"marginBottom":18,"borderRadius":24,"borderWidth":0.7,"overflow":"hidden"}');
  style.backgroundColor = dark ? 'rgba(35,39,50,0.62)' : 'rgba(245,250,255,0.68)';
  style.borderColor = colors.menuBorder;
  style.boxShadow = dark ? '4px 4px 12px rgba(0,0,0,0.33)' : '4px 4px 12px rgba(30,46,74,0.16)';
  const card = {};
  card.style = style;
  card.children = props.children;
  props.style = JSON.parse('{"flex":1}');
  const pane = JSON.parse('{"pointerEvents":"none","collapsable":false,"accessible":false,"style":{"position":"absolute","top":-64,"bottom":-42,"left":-16,"right":"-100%"}}');
  pane.testID = dark ? 'codeex.glass.dark' : 'codeex.glass.light';
  props.children = [ui[0](ui[1], pane), ui[0](ui[1], card)];
  return props;
}

function codeexDrawerPage(props, ui) {
  props.testID = 'codeex.drawer.page';
  // Fabric resets native effects when applying the final transform to the
  // animated parent. Give the effect its own unanimated drawing layer.
  const inner = JSON.parse('{"testID":"codeex.drawer.content","collapsable":false,"style":{"flex":1}}');
  inner.children = props.children;
  props.children = ui[0](ui[1], inner);
  return props;
}

function codeexMenuStyle(base) {
  const style = {};
  style.borderRadius = 22;
  style.elevation = 0;
  style.boxShadow = '0px 5px 16px rgba(22,35,60,0.20)';
  style.borderWidth = 1;
  style.overflow = 'hidden';
  return [base, style];
}

function codeexGroupStyle(base) {
  const style = {};
  style.borderRadius = 17;
  style.borderWidth = 0;
  style.overflow = 'hidden';
  return [base, style];
}

// Keep the whole 44dp row tappable. Draw the selected face inside it, so
// the menu and the long-press computer switcher share the same hit target.
function codeexSegmentTrack(base, colors) {
  const style = {};
  style.backgroundColor = colors.background === '#000000' ? 'rgba(10,17,31,0.34)' : 'rgba(103,128,166,0.16)';
  style.borderRadius = 13;
  style.flexDirection = 'row';
  style.alignItems = 'center';
  style.width = 164;
  style.flexShrink = 1;
  style.paddingHorizontal = 2;
  style.gap = 0;
  return [base, style];
}

function codeexSegmentButton() {
  const style = {};
  style.flex = 1;
  style.minHeight = 44;
  style.justifyContent = 'center';
  style.paddingHorizontal = 1;
  return style;
}

function codeexTab(selected, colors) {
  const style = {};
  style.fontWeight = selected ? '600' : '500';
  style.fontSize = 14;
  style.lineHeight = 20;
  style.textAlign = 'center';
  style.paddingVertical = 8;
  style.borderRadius = 10;
  const dark = colors.background === '#000000';
  style.backgroundColor = selected ? (dark ? 'rgba(110,126,151,0.65)' : 'rgba(255,255,255,0.78)') : 'transparent';
  style.borderWidth = 1;
  style.borderColor = selected ? (dark ? 'rgba(211,229,255,0.29)' : 'rgba(255,255,255,0.78)') : 'transparent';
  if (selected) {
    style.borderTopColor = dark ? 'rgba(235,245,255,0.62)' : '#FFFFFF';
    style.boxShadow = dark ? '1px 2px 4px rgba(0,0,0,0.38)' : '1px 2px 4px rgba(32,62,100,0.17)';
  }
  style.color = colors.text;
  return style;
}

function codeexDrawerInsets(base) {
  const style = {};
  style.paddingHorizontal = 7;
  return [base, style];
}

function codeexRowTitle(base, size) {
  const style = {};
  style.fontSize = size - 1;
  style.fontWeight = '600';
  return [base, style];
}

// Keep the modal mounted until the native exit animation finishes. An open
// request may precede the first measurement of its anchor by a render.
function codeexMenuMotion(react, ui, state) {
  const open = state[0];
  const ready = !!state[1];
  const animated = ui.Animated;
  const retained = react.useState(false);
  const reduce = react.useRef(false);
  const progress = react.useRef(null);
  if (!progress.current) progress.current = new animated.Value(0);
  const value = progress.current;
  react.useEffect(function codeexMenuAccessibility() {
    let active = true;
    function codeexSetMenuMotion(enabled) {
      if (active) reduce.current = !!enabled;
    }
    const access = ui.AccessibilityInfo;
    access.isReduceMotionEnabled().then(codeexSetMenuMotion, function codeexMotionUnavailable() {});
    const sub = access.addEventListener('reduceMotionChanged', codeexSetMenuMotion);
    return function codeexUnwatchMenuMotion() {
      active = false;
      sub.remove();
    };
  }, []);
  react.useLayoutEffect(function codeexAnimateMenu() {
    if (!ready || (!open && !retained[0])) return;
    if (open) retained[1](true);
    if (reduce.current) {
      value.setValue(open ? 1 : 0);
      if (!open) retained[1](false);
      return;
    }
    let active = true;
    const options = {};
    options.toValue = open ? 1 : 0;
    options.duration = open ? 330 : 220;
    options.easing = ui.Easing.inOut(ui.Easing.quad);
    options.useNativeDriver = true;
    options.isInteraction = false;
    const transition = animated.timing(value, options);
    transition.start(function codeexMenuComplete(result) {
      if (active && result.finished && !open) retained[1](false);
    });
    return function codeexStopMenuMotion() {
      active = false;
      transition.stop();
    };
  }, [open, ready]);
  const style = react.useMemo(function codeexMenuTransform() {
    const panel = JSON.parse('{"transformOrigin":"92% 0%"}');
    panel.opacity = value;
    const lift = {};
    const zoom = {};
    lift.translateY = value.interpolate(JSON.parse('{"inputRange":[0,1],"outputRange":[-10,0]}'));
    zoom.scale = value.interpolate(JSON.parse('{"inputRange":[0,1],"outputRange":[0.82,1]}'));
    panel.transform = [lift, zoom];
    return panel;
  }, [value]);
  const menu = {};
  menu.mounted = open || retained[0];
  menu.contentStyle = style;
  return menu;
}

function codeexMenuPanel(props) {
  props.testID = 'codeex.menu.panel';
  return props;
}

// The setup guide is a full-screen page. Blur only its decorative backdrop.
// Keep the safe-area header, four instructions and navigation fully sharp.
function codeexGuideCard(base, colors) {
  const dark = parseInt(colors.background.slice(1, 2), 16) < 8;
  const style = JSON.parse('{"borderWidth":0.9,"borderRadius":25,"overflow":"hidden","elevation":0}');
  style.backgroundColor = dark ? 'rgba(34,39,52,0.62)' : 'rgba(255,255,255,0.55)';
  style.borderColor = dark ? 'rgba(220,235,255,0.25)' : 'rgba(255,255,255,0.95)';
  style.boxShadow = dark ? '0px 8px 24px rgba(0,0,0,0.26)' : '0px 8px 24px rgba(30,52,98,0.13)';
  return [base, style];
}

function codeexGuide(props, colors, ui) {
  const dark = parseInt(colors.background.slice(1, 2), 16) < 8;
  const el = ui[0];
  const view = ui[1];
  const backdrop = JSON.parse('{"pointerEvents":"none","accessible":false,"collapsable":false,"style":{"position":"absolute","top":-85,"bottom":-85,"left":-84,"right":-84,"filter":[{"blur":40}]}}');
  const blue = JSON.parse('{"style":{"position":"absolute","width":270,"height":265,"top":91,"left":-4,"borderRadius":150}}');
  const ice = JSON.parse('{"style":{"position":"absolute","width":220,"height":260,"top":12,"right":-10,"borderRadius":135}}');
  const lilac = JSON.parse('{"style":{"position":"absolute","width":270,"height":250,"bottom":46,"right":4,"borderRadius":140}}');
  blue.style.backgroundColor = dark ? '#183963' : '#ADCFFF';
  ice.style.backgroundColor = dark ? '#13333B' : '#C2EEFA';
  lilac.style.backgroundColor = dark ? '#382F58' : '#CEC9FA';
  backdrop.children = [el(view, blue), el(view, ice), el(view, lilac)];
  props.children = [el(view, backdrop)].concat(props.children);
  return props;
}

// Exports for Metro and the local JavaScript tests.
if (typeof module !== "undefined") module.exports = {
  codeexAppearance,
  codeexUserBubble,
  codeexComposerStyle,
  codeexGlassHost,
  codeexDrawerSurface,
  codeexDrawerPage,
  codeexMenuStyle,
  codeexGroupStyle,
  codeexSegmentTrack,
  codeexSegmentButton,
  codeexTab,
  codeexDrawerInsets,
  codeexRowTitle,
  codeexMenuMotion,
  codeexMenuPanel,
  codeexGuideCard,
  codeexGuide
};
