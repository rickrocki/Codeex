const React = require('react');
const {Animated, Keyboard, StyleSheet, View} = require('react-native');
const {Gesture, GestureDetector} = require('react-native-gesture-handler');
const {BoardLight, useBoardLight} = require('../app/home/BoardLight');
const {size, bounds, clamp, position, anchorFor} = require('./boardOrbPosition');
const {useReduceMotionPreference} = globalThis.__r(958);
const {useTheme} = globalThis.__r(1079);

const holdMs = 320;
// Keep the last dropped position between drawer mounts, only for this process.
let lastAnchor;

function BoardOrb({onBoard, onClose, scrollRef}) {
  const dark = useTheme().mode === 'dark';
  const reduce = useReduceMotionPreference();
  const motion = useBoardLight(true, size);
  const [box, setBox] = React.useState(null);
  const [offset] = React.useState(() => new Animated.ValueXY());
  const [appear] = React.useState(() => new Animated.Value(0));
  const [lift] = React.useState(() => new Animated.Value(0));
  const [read] = React.useState(() => new Animated.Value(1));
  const drag = React.useRef(null);
  const visit = React.useRef();
  visit.current = () => {
    Keyboard.dismiss();
    onClose();
    onBoard?.();
  };
  React.useLayoutEffect(() => {
    if (!box) return;
    drag.current = null;
    offset.setValue(position(box, lastAnchor));
    lift.setValue(0);
    if (reduce) { appear.setValue(1); return; }
    const animation = Animated.spring(appear, {
      toValue:1, delay:45, stiffness:300, damping:24, mass:0.78,
      useNativeDriver:true, isInteraction:false,
    });
    animation.start();
    return () => animation.stop();
  }, [box, offset, appear, lift, reduce]);

  React.useEffect(() => {
    let timer;
    function fade(toValue) {
      Animated.timing(read, {toValue, duration:reduce ? 0 : 160, useNativeDriver:true}).start();
    }
    scrollRef.current = moving => {
      clearTimeout(timer);
      if (moving) fade(0.17);
      // Momentum end can come after touch end.
      timer = setTimeout(() => fade(1), moving ? 1800 : 220);
    };
    return () => { clearTimeout(timer); scrollRef.current = null; };
  }, [read, reduce, scrollRef]);

  const gesture = React.useMemo(() => {
    const raise = value => {
      if (reduce) return;
      Animated.spring(lift, {
        toValue:value, stiffness:405, damping:25, mass:0.7, useNativeDriver:true, isInteraction:false,
      }).start();
    };
    // The gesture view translates and scales under the pointer. Compare window
    // coordinates so that this transform never feeds back into the next delta.
    function moveTo({absoluteX, absoluteY}) {
      const move = drag.current;
      if (!move || !Number.isFinite(absoluteX) || !Number.isFinite(absoluteY)) return;
      move.current = clamp(box, move.origin.x + absoluteX - move.x, move.origin.y + absoluteY - move.y);
      offset.setValue(move.current);
    }
    const pan = Gesture.Pan().activateAfterLongPress(holdMs).maxPointers(1).runOnJS(true)
      .onStart(({absoluteX, absoluteY}) => {
        const origin = position(box, lastAnchor);
        drag.current = {origin, current:origin, x:absoluteX, y:absoluteY};
        raise(1);
      })
      .onUpdate(moveTo)
      .onFinalize((event, success) => {
        const move = drag.current;
        if (!move) return;
        if (success) {
          moveTo(event);
          lastAnchor = anchorFor(box, move.current);
        } else offset.setValue(move.origin);
        drag.current = null;
        raise(0);
      });
    const tap = Gesture.Tap().maxDuration(holdMs).maxDistance(9).runOnJS(true)
      .onBegin(() => raise(-1))
      .onEnd((_, success) => { if (success) visit.current(); })
      .onFinalize(() => { if (!drag.current) raise(0); });
    return Gesture.Race(pan, tap);
  }, [box, lift, offset, reduce]);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none"
      onLayout={({nativeEvent:{layout}}) => setBox(bounds(layout.width, layout.height))}>
      {box && <GestureDetector gesture={gesture}>
        <Animated.View collapsable={false} accessible accessibilityRole="button" accessibilityLabel="看板"
          accessibilityHint="轻点回到会话看板，长按可在左侧栏内拖动"
          accessibilityActions={[{name:'activate'}]}
          onAccessibilityAction={event => { if (event.nativeEvent.actionName === 'activate') visit.current(); }}
          style={[styles.orb, {
            opacity:Animated.multiply(read, appear),
            transform:[...offset.getTranslateTransform(), {scale:Animated.multiply(
              appear.interpolate({inputRange:[0,1], outputRange:[0.72,1]}),
              lift.interpolate({inputRange:[-1,0,1], outputRange:[0.94,1,1.075]}))}],
          }]}>
          <View style={[styles.shell, dark ? styles.nightRim : styles.dayRim]} pointerEvents="none">
            <View style={styles.reflection}>
              <BoardLight motion={motion} dark={dark} edge radius={size/2} />
            </View>
            <View style={[styles.glass, dark ? styles.night : styles.day]}>
              <BoardSymbol dark={dark} />
            </View>
          </View>
        </Animated.View>
      </GestureDetector>}
    </View>
  );
}

// A compact two-column layout mark. All shapes use the same corner radius.
function BoardSymbol({dark}) {
  const ink = {backgroundColor:dark ? '#93caff' : '#0879ed'};
  return <View style={styles.symbol}>
    <View style={[styles.tile, ink]} />
    <View style={styles.column}>
      <View style={[styles.tile, ink, {opacity:0.92}]} />
      <View style={[styles.tile, ink, {opacity:0.54}]} />
    </View>
  </View>;
}

const styles = StyleSheet.create({
  orb:{position:'absolute', top:0, left:0, width:size, height:size, borderRadius:size/2,
    boxShadow:'0px 2px 3px rgba(20,47,81,0.08), 0px 6px 16px rgba(32,68,116,0.16)'},
  shell:{flex:1, borderRadius:size/2, overflow:'hidden', padding:1.25},
  dayRim:{backgroundColor:'rgba(255,255,255,0.64)'},
  nightRim:{backgroundColor:'rgba(41,59,87,0.58)'},
  reflection:{position:'absolute', top:0, bottom:0, left:0, right:0, opacity:0.52},
  glass:{flex:1, alignItems:'center', justifyContent:'center', borderRadius:size/2,
    borderWidth:0.6, overflow:'hidden'},
  day:{backgroundColor:'rgba(247,251,255,0.68)', borderColor:'rgba(255,255,255,0.86)',
    experimental_backgroundImage:'linear-gradient(150deg, rgba(255,255,255,0.90) 0%, rgba(255,255,255,0.28) 35%, rgba(190,219,250,0.19) 70%, rgba(255,255,255,0.66) 100%)'},
  night:{backgroundColor:'rgba(26,38,58,0.85)', borderColor:'rgba(255,255,255,0.22)',
    experimental_backgroundImage:'linear-gradient(150deg, rgba(229,245,255,0.24) 0%, rgba(126,159,197,0.04) 34%, rgba(32,49,95,0.14) 72%, rgba(211,223,255,0.15) 100%)'},
  symbol:{flexDirection:'row', gap:2, width:23, height:20},
  column:{flex:1, gap:2},
  tile:{flex:1, borderRadius:2.6},
});

function orb(props, scrollRef) {
  return <BoardOrb key="pilot-board"
    onBoard={props.onBoard} onClose={props.onClose} scrollRef={scrollRef} />;
}
module.exports = {orb};

