const React = require('react');
const {Animated, Easing, StyleSheet, Text, View} = require('react-native');
const {useSafeAreaInsets} = globalThis.__r(594);
const {useReduceMotionPreference} = globalThis.__r(958);

const Zoom = React.createContext(null);

// Lives outside the home/chat switch. Navigation can replace the list while
// the card is expanding without destroying its animation.
function ZoomHost({children,activeChat}) {
  const layer = React.useRef(null);
  const show = React.useCallback((node, details, open) => {
    if (layer.current) layer.current(node, details, open);
    else open();
  }, []);
  return <Zoom.Provider value={show}>
    {children}
    <ZoomLayer handle={layer} activeChat={activeChat}/>
  </Zoom.Provider>;
}

function ZoomLayer({handle,activeChat}) {
  const bounds = React.useRef();
  const active = React.useRef(null);
  const [item, setItem] = React.useState(null);
  const reduce = useReduceMotionPreference();
  const insets = useSafeAreaInsets();
  React.useLayoutEffect(() => {
    handle.current = (node, details, open) => {
      if (active.current) return;
      if (reduce || !node || !bounds.current) return open();
      const ticket = {open};
      active.current = ticket;
      const skip = () => {
        if (active.current !== ticket) return;
        clearTimeout(ticket.timer);
        active.current = null;
        open();
      };
      // A recycled list cell may disappear before native measurement returns.
      ticket.timer = setTimeout(skip, 165);
      node.measureInWindow((x, y, width, height) => {
        if (active.current !== ticket) return;
        if (!(width > 0 && height > 0 && bounds.current)) return skip();
        bounds.current.measureInWindow((left, top, w, h) => {
          if (active.current !== ticket) return;
          if (!(w > 0 && h > 0)) return skip();
          clearTimeout(ticket.timer);
          setItem({x:x-left, y:y-top, width, height, w, h, ...details, ticket});
        });
      });
    };
    return () => { handle.current = null; };
  }, [handle, reduce]);
  React.useEffect(() => () => {
    clearTimeout(active.current?.timer);
    active.current = null;
  }, []);
  const finish = React.useCallback(() => { active.current = null; setItem(null); }, []);
  const ready = !!item && activeChat?.sessionId === item.sessionId &&
    (!item.deviceId || !activeChat.deviceId || item.deviceId === activeChat.deviceId);
  return <View collapsable={false} ref={bounds} style={styles.host} pointerEvents={item ? 'auto' : 'none'}
    importantForAccessibility="no-hide-descendants">
    {item && <Expansion ready={ready} item={item} inset={insets.top} finish={finish}/>}
  </View>;
}

function Expansion({item, inset, finish, ready}) {
  const {x,y,width,height,w,h,title,detail,colors,ticket} = item;
  const [progress] = React.useState(() => new Animated.Value(0));
  const [opacity] = React.useState(() => new Animated.Value(1));
  const [expanded, setExpanded] = React.useState(false);
  React.useLayoutEffect(() => {
    const grow = Animated.timing(progress, {toValue:1, duration:260,
      easing:Easing.bezier(0.27,0.68,0.25,1), useNativeDriver:true, isInteraction:false});
    function enterChat() {
      const open = ticket.open;
      ticket.open = null;
      open?.();
    }
    const route = setTimeout(enterChat, 125);
    grow.start(({finished}) => {
      if (!finished) return;
      enterChat();
      setExpanded(true);
    });
    return () => { clearTimeout(route); grow.stop(); };
  }, [progress,ticket]);
  React.useEffect(() => {
    if (!expanded) return;
    // Wait for the selected session to commit. A refused navigation must
    // still return control to the board.
    const leave = Animated.timing(opacity, {toValue:0, duration:140,
      easing:Easing.inOut(Easing.quad), useNativeDriver:true, isInteraction:false});
    const reveal = () => leave.start(({finished}) => { if (finished) finish(); });
    const frame = ready ? requestAnimationFrame(reveal) : null;
    const fallback = ready ? null : setTimeout(reveal, 1000);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      clearTimeout(fallback);
      leave.stop();
    };
  }, [expanded,ready,opacity,finish]);
  const from = start => progress.interpolate({inputRange:[0,1],outputRange:[start,0]});
  const scale = start => progress.interpolate({inputRange:[0,1],outputRange:[start,1]});
  const content = progress.interpolate({inputRange:[0,0.65,0.96],outputRange:[1,1,0],extrapolate:'clamp'});
  const veil = progress.interpolate({inputRange:[0,0.74,1],outputRange:[0,1,1],extrapolate:'clamp'});
  return <Animated.View style={[StyleSheet.absoluteFill,{opacity}]}>
    <Animated.View style={[StyleSheet.absoluteFill,{backgroundColor:colors.background,opacity:veil}]}/>
    <Animated.View style={[styles.surface,{
      backgroundColor:colors.background, opacity:progress.interpolate({inputRange:[0,0.8,1],outputRange:[1,1,0]}),
      borderColor:colors.accent,
      transform:[{translateX:from(x+(width-w)/2)},{translateY:from(y+(height-h)/2)},
        {scaleX:scale(width/w)},{scaleY:scale(height/h)}],
    }]}/>
    <Animated.View style={[styles.icon, {opacity:content, left:x+16,
      transform:[{translateY:progress.interpolate({inputRange:[0,1],outputRange:[y+height/2-9,inset+19]})}]}]}>
      {item.wave}
    </Animated.View>
    <Animated.View style={[styles.label, {width:Math.max(1,width-128),left:x+54,
      transform:[{translateY:progress.interpolate({inputRange:[0,1],outputRange:[y+height/2-22,inset+6]})}]}]}>
      <Text numberOfLines={1} style={[styles.title,{color:colors.text}]}>{title}</Text>
      {!!detail && <Animated.Text numberOfLines={1} style={[styles.detail,{color:colors.textSecondary,opacity:from(1)}]}>{detail}</Animated.Text>}
    </Animated.View>
  </Animated.View>;
}

const styles = StyleSheet.create({
  host:{...StyleSheet.absoluteFill,zIndex:10,overflow:'hidden'},
  surface:{...StyleSheet.absoluteFill,borderRadius:22,borderWidth:1.1,
    experimental_backgroundImage:'linear-gradient(140deg, rgba(115,201,255,0.23) 0%, rgba(192,176,255,0.14) 55%, rgba(255,176,209,0.17) 100%)'},
  icon:{position:'absolute',top:0,height:18,flexDirection:'row',alignItems:'center',gap:2},
  label:{position:'absolute',top:0,height:44,justifyContent:'center'},
  title:{fontSize:15,fontWeight:'600',lineHeight:20},
  detail:{fontSize:12.5,lineHeight:18,marginTop:2},
});
module.exports = {host:(child, activeChat) => <ZoomHost activeChat={activeChat}>{child}</ZoomHost>, useBoardZoom:() => React.useContext(Zoom)};

