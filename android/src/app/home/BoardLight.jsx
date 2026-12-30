const React = require('react');
const {Animated, AppState, Easing, StyleSheet, View, useWindowDimensions} = require('react-native');

const {useReduceMotionPreference} = globalThis.__r(958);

// One native animation clock drives the canvas, glass and specular edges.
// Each gradient is wider than its mask, so neither edge ever scrolls into view.
function useBoardLight(enabled, fixedWidth) {
  const [phase] = React.useState(() => new Animated.Value(0));
  const window = useWindowDimensions();
  const width = fixedWidth || window.width;
  const reduce = useReduceMotionPreference();
  React.useEffect(() => {
    if (!enabled) return;
    phase.setValue(0);
    let active = AppState.currentState === 'active', animation;
    function sync() {
      if (!active || reduce) {
        if (animation) animation.stop();
        animation = null;
        phase.setValue(0);
      } else if (!animation) {
        animation = Animated.loop(Animated.timing(phase, {
          toValue: 1, duration: fixedWidth ? 30000 : 25000, easing: Easing.linear, useNativeDriver: true, isInteraction: false,
        }));
        animation.start();
      }
    }
    const focus = AppState.addEventListener('change', state => { active = state === 'active'; sync(); });
    sync();
    return () => { focus.remove(); animation?.stop(); };
  }, [enabled, phase, reduce, fixedWidth]);
  return React.useMemo(() => {
    const steps = Array.from({length: 33}, (_, i) => i / 32);
    const translateX = phase.interpolate({
      inputRange: steps, outputRange: steps.map(t => -width * 0.45 * (1 - Math.cos(t * 2 * Math.PI))),
    });
    return {width: width * 2, transform: [{translateX}]};
  }, [phase, width]);
}

function BoardLight({motion, dark, edge = false, radius = 18}) {
  const spectrum = edge === 'rose'
    ? 'linear-gradient(105deg, #fff8fc 0%, #ffaccb 14%, #ffe8f2 29%, #fffafd 42%, #ffaccb 56%, #fff4fa 70%, #ffb9d3 84%, #fff8fc 100%)'
    : edge
    ? 'linear-gradient(105deg, #dafaff 0%, #72eeff 13%, #fafcff 29%, #d6b9ff 42%, #ffaccb 56%, #f9fbff 68%, #75dcff 81%, #dcd4ff 100%)'
    : 'linear-gradient(110deg, #c0f5ff 0%, #9cd3ff 14%, #c5ceff 34%, #ffc9e1 50%, #cfbfff 64%, #91e9ff 82%, #d9e5ff 100%)';
  return (
    <View pointerEvents="none" style={edge ? [styles.edge, {borderRadius:radius}] : styles.sky}>
      <Animated.View renderToHardwareTextureAndroid style={[styles.light, motion, {experimental_backgroundImage: spectrum,
        opacity: edge ? (dark ? 0.72 : 1) : (dark ? 0.27 : 0.85)}]} />
      {!edge && <View style={[StyleSheet.absoluteFill, {experimental_backgroundImage: dark
        ? 'linear-gradient(180deg, rgba(0,0,0,0.06) 0%, #000000 100%)'
        : 'linear-gradient(180deg, rgba(237,244,253,0.02) 0%, #edf4fd 100%)'}]} />}
    </View>
  );
}
const styles = StyleSheet.create({
  sky: {position:'absolute', left:0, right:0, top:0, height:'85%', overflow:'hidden'},
  edge: {position:'absolute', left:0, right:0, top:0, bottom:0, overflow:'hidden'},
  light: {position:'absolute', top:0, bottom:0, left:0},
});
module.exports = {useBoardLight, BoardLight};
