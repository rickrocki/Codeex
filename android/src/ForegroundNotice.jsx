const React = require('react');
const {Animated, AppState, Easing, Pressable, StyleSheet, Text, View} = require('react-native');

module.exports = function ForegroundNotice({value}) {
  const [source, open, chats, colors, safeArea, reduce, createQueue] = value;
  const insets = safeArea.useSafeAreaInsets();
  const chat = chats.useActiveChat();
  const controller = React.useRef(null);
  const [next, show] = React.useState(null);
  const [display, setDisplay] = React.useState(null);
  const [progress] = React.useState(() => new Animated.Value(0));
  React.useEffect(() => {
    const queue = createQueue(source, AppState, chats, show);
    controller.current = queue;
    return () => { controller.current = null; queue[2](); };
  }, [source, chats, createQueue]);
  React.useLayoutEffect(() => { controller.current?.[0](); }, [chat]);

  // A replacement retires the old card first. Expired items cannot be opened.
  React.useLayoutEffect(() => {
    if (!display && !next) return;
    if (reduce || AppState.currentState !== 'active') {
      progress.setValue(next ? 1 : 0);
      setDisplay(next);
      return;
    }
    if (!display) { setDisplay(next); return; }
    const entering = next === display;
    const animation = Animated.timing(progress, {
      toValue: entering ? 1 : 0, duration:entering ? 330 : 170,
      easing:entering ? Easing.out(Easing.cubic) : Easing.inOut(Easing.quad),
      useNativeDriver:true, isInteraction:false,
    });
    animation.start(({finished}) => { if (finished && !entering) setDisplay(next); });
    return () => animation.stop();
  }, [next, display, reduce, progress]);

  return (
    <View testID="pilot.notices" collapsable={false} pointerEvents="box-none"
      style={[styles.layer, {top:insets.top + 7}]}>
      {display && <NoticeCard {...{next, display, progress, colors, open, controller}} />}
    </View>
  );
};

function NoticeCard({next, display, progress, colors, open, controller}) {
  const ask = display.type === 'question';
  const dark = colors.background === '#000000';
  const status = ask ? '等你回答' : '任务已完成';
  const accent = ask ? (dark ? '#91c8ff' : '#0059c7') : (dark ? '#61dca5' : '#087a52');
  const badge = ask ? (dark ? '#204163' : '#daedff') : (dark ? '#133c30' : '#d9f8e7');
  const dismiss = () => controller.current?.[1](display);
  const enter = () => {
    if (dismiss()) open(display.sessionId, display.title, display.deviceId);
  };
  return (
      <Animated.View pointerEvents={next === display ? 'auto' : 'none'} style={[styles.shadow, {
        opacity:progress,
        transform:[
          {translateY:progress.interpolate({inputRange:[0,1], outputRange:[-22,0]})},
          {scale:progress.interpolate({inputRange:[0,0.82,1], outputRange:[0.954,1.004,1]})},
        ],
      }]}>
        <View style={[styles.card, {borderColor:colors.menuBorder}]}>
          <View key={display.sequence} testID="pilot.notice" collapsable={false}
            pointerEvents="none" style={StyleSheet.absoluteFill} />
          <View pointerEvents="none" style={[StyleSheet.absoluteFill, dark ? styles.dark : styles.light]}/>
          <Pressable accessibilityRole="button" accessibilityLiveRegion="polite"
            accessibilityLabel={status + '，' + display.title + '，打开会话'} onPress={enter}
            style={({pressed}) => [styles.body, pressed && styles.pressed]}>
            <View style={[styles.badge, {backgroundColor:badge}]}>
              <Text style={[styles.glyph, {color:accent}]}>{ask ? '?' : '✓'}</Text>
            </View>
            <View style={styles.content}>
              <Text style={[styles.status, {color:accent}]}>{status}</Text>
              <Text numberOfLines={1} style={[styles.title, {color:colors.text}]}>{display.title}</Text>
            </View>
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="关闭提示" onPress={dismiss}
            style={({pressed}) => [styles.dismiss, pressed && styles.pressed]}>
            <View style={[styles.close, {backgroundColor:dark ? 'rgba(255,255,255,0.11)' : 'rgba(65,99,140,0.08)'}]}>
              <Text maxFontSizeMultiplier={1.1} style={[styles.cross, {color:colors.textSecondary}]}>×</Text>
            </View>
          </Pressable>
        </View>
      </Animated.View>
  );
}

const styles = StyleSheet.create({
  layer:{position:'absolute', left:12, right:12, alignItems:'center', zIndex:1000},
  shadow:{width:'100%', maxWidth:440, borderRadius:23, boxShadow:'1px 6px 16px rgba(23,53,97,0.18)'},
  card:{flexDirection:'row', alignItems:'center', borderRadius:23, borderWidth:0.9, overflow:'hidden'},
  light:{backgroundColor:'rgba(238,247,255,0.48)',
    experimental_backgroundImage:'linear-gradient(135deg, rgba(255,255,255,0.75) 0%, rgba(251,252,255,0.30) 52%, rgba(212,230,255,0.35) 100%)'},
  dark:{backgroundColor:'rgba(20,30,46,0.79)',
    experimental_backgroundImage:'linear-gradient(135deg, rgba(223,235,255,0.17) 0%, rgba(83,118,180,0.04) 62%, rgba(100,131,210,0.19) 100%)'},
  body:{flex:1, flexDirection:'row', alignItems:'center', paddingVertical:12, paddingLeft:14},
  pressed:{opacity:0.65},
  badge:{width:38, height:38, borderRadius:19, alignItems:'center', justifyContent:'center', borderWidth:1, borderColor:'rgba(255,255,255,0.54)'},
  glyph:{fontSize:22, fontWeight:'700', lineHeight:27},
  content:{flex:1, minWidth:0, marginLeft:12},
  status:{fontSize:13, fontWeight:'600', lineHeight:18},
  title:{fontSize:15.5, fontWeight:'600', lineHeight:21, marginTop:2},
  dismiss:{width:50, minHeight:52, alignItems:'center', justifyContent:'center'},
  close:{height:25, width:25, borderRadius:13, alignItems:'center', justifyContent:'center'},
  cross:{fontSize:19, lineHeight:22, includeFontPadding:false},
});
