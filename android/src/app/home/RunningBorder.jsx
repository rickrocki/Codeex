const React = require('react');
const {StyleSheet, View} = require('react-native');
const {BoardLight} = require('./BoardLight');

const radius = 14;

function RunningBorder({motion, dark, children}) {
  return <View style={styles.shell}>
    <BoardLight edge="rose" radius={radius} motion={motion} dark={dark}/>
    <View style={[styles.face,{backgroundColor:dark ? '#17263c' : '#edf5ff'}]}>
      <View pointerEvents="none" style={styles.tint}><BoardLight motion={motion} dark={dark}/></View>
      {children}
    </View>
  </View>;
}
const styles = StyleSheet.create({
  shell:{overflow:'hidden',borderRadius:radius,padding:2},
  face:{overflow:'hidden',borderRadius:radius-2,paddingHorizontal:11,flexDirection:'row',alignItems:'center'},
  tint:{...StyleSheet.absoluteFill,opacity:0.28},
});
module.exports = RunningBorder;
