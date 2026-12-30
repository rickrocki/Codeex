const React = require('react');
const {Animated, StyleSheet, Text, View, Pressable, useWindowDimensions} = require('react-native');
const {useSafeAreaInsets} = globalThis.__r(594);
const {useReduceMotionPreference} = globalThis.__r(958);
const icons = globalThis.__r(960);
const {BoardLight, useBoardLight} = require('../app/home/BoardLight');

const groups = [
  ['devices', ['devices', 'plugins']],
  ['appearance', ['brand', 'language', 'forceLandscape', 'lockPortrait']],
  ['preferences', ['permissions', 'screenAlwaysOn', 'enterToSend', 'haptic',
    'restoreLastChat', 'followReplies', 'closeDrawerOnSession', 'drawerSwipe']],
  ['maintenance', ['update', 'cleanup']],
  ['subscription', ['subscription']],
];
const badges = {
  devices: [icons.IconCopyOutline16, '#157bf1'],
  plugins: [icons.IconSlidersOutline16, '#6558df'],
  brand: [icons.IconImageOutline16, '#b64fd9'],
  language: [icons.IconGlobeOutline18, '#0b99bb'],
  forceLandscape: [icons.IconSidebarShowOutline18, '#486ee2'],
  lockPortrait: [icons.IconSettingsOutline16, '#66768d'],
  permissions: [icons.IconBellOutline16, '#ea465b'],
  screenAlwaysOn: [icons.IconSunOutline16, '#f29213'],
  enterToSend: [icons.IconKeyboardOutline16, '#3281ed'],
  haptic: [icons.IconSlidersOutline16, '#8260dc'],
  restoreLastChat: [icons.IconClockOutline16, '#168ccc'],
  followReplies: [icons.IconNewChatOutline16, '#16a782'],
  closeDrawerOnSession: [icons.IconSidebarHideOutline18, '#4b6ccf'],
  drawerSwipe: [icons.IconSidebarShowOutline18, '#7763cc'],
  update: [icons.IconDownloadOutline16, '#107fe4'],
  cleanup: [icons.IconTrashOutline16, '#697b97'],
  subscription: [icons.IconCheckOutline16, '#138669'],
};

function Option({name, title, summary, config, open, colors, Toggle, dark, compact}) {
  const [Glyph, tint] = badges[name];
  const valueInline = name === 'language' && !compact;
  const content = <>
    <View style={[s.badge, {backgroundColor:tint}]}>
      <Glyph size={18} color="#ffffff" />
    </View>
    <View style={s.copy}>
      <Text style={[s.title, {color:colors.text}]}>{title}</Text>
      {!valueInline && !!summary && <Text style={[s.caption, {color:dark ? '#b7c8df' : '#50627d'}]}>{summary}</Text>}
    </View>
    {config ? <Toggle accessibilityLabel={title} value={config[0]} onValueChange={config[1]}/> : <>
      {valueInline && <Text style={[s.value, {color:colors.textSecondary}]}>{summary}</Text>}
      <icons.IconChevronRightOutline14 size={15} color={dark ? '#abbbd2' : '#798da6'}/>
    </>}
  </>;
  if (config) return <View style={s.row}>{content}</View>;
  return <Pressable accessibilityRole="button" accessibilityLabel={[title, summary].filter(Boolean).join('，')}
    onPress={open} style={({pressed}) => [s.row, pressed && s.pressed]}>{content}</Pressable>;
}

function SettingsMenu({t, colors, onBack, scroll, Toggle, pages, switches, deviceCount, language,
  permissionSummary, subscriptionSummary}) {
  const insets = useSafeAreaInsets();
  const {width, fontScale} = useWindowDimensions();
  const dark = colors.background === '#000000';
  const motion = useBoardLight(true);
  const reduce = useReduceMotionPreference();
  const [offset] = React.useState(() => new Animated.Value(0));
  const [titleHeight, setHeight] = React.useState(42);
  const label = t('settings.title');
  const summaries = {
    devices:t('settings.devices.summary', {count:deviceCount}),
    plugins:t('pluginUpdates.entrySummary'), language, permissions:permissionSummary,
    update:'Pilot 更新与新版本提醒', subscription:subscriptionSummary,
  };
  const onScroll = React.useMemo(() => Animated.event([{nativeEvent:{contentOffset:{y:offset}}}],
    {useNativeDriver:true, listener:scroll.onScroll}), [offset, scroll.onScroll]);
  const small = offset.interpolate({inputRange:[titleHeight * 0.48,titleHeight], outputRange:[0,1], extrapolate:'clamp'});
  const glass = dark ? s.night : s.day;
  return <View style={[s.page, {backgroundColor:colors.background, paddingTop:insets.top, paddingBottom:insets.bottom,
    paddingLeft:insets.left, paddingRight:insets.right}]}>
    <BoardLight motion={motion} dark={dark}/>
    <View style={s.nav}>
      <Pressable accessibilityRole="button" accessibilityLabel={t('common.back')} onPress={onBack}
        style={({pressed}) => [s.back, glass, pressed && s.pressed]}>
        <icons.IconArrowLeftOutline18 size={20} color={colors.text}/>
      </Pressable>
      <Animated.Text pointerEvents="none" accessible={false} numberOfLines={1}
        style={[s.small, {color:colors.text, opacity:small,
          transform:[{translateY:reduce ? 0 : small.interpolate({inputRange:[0,1],outputRange:[7,0]})}]}]}>
        {label}
      </Animated.Text>
    </View>
    <Animated.ScrollView style={s.flex} ref={scroll.ref} onScroll={onScroll} scrollEventThrottle={16}
      onScrollBeginDrag={scroll.onScrollBeginDrag} onContentSizeChange={scroll.onContentSizeChange}
      onLayout={scroll.onLayout} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled"
      contentContainerStyle={s.list}>
      <Text accessibilityRole="header" onLayout={e => setHeight(e.nativeEvent.layout.height)}
        style={[s.large, {color:colors.text}]}>{label}</Text>
      {groups.map(([section, keys]) => {
        const entries = keys.filter(key => pages[key] || switches[key]);
        if (!entries.length) return null;
        return <View key={section} style={s.group}>
          <Text accessibilityRole="header" style={[s.groupTitle, {color:dark ? '#d6e5ff' : '#324764'}]}>
            {t('settings.group.' + section)}
          </Text>
          <View style={[s.panel, glass]}>
            {entries.map((name, i) => <React.Fragment key={name}>
              {i > 0 && <View style={[s.divider, {backgroundColor:dark ? '#40506a' : '#cad8ea'}]}/>}
              <Option name={name} dark={dark} colors={colors} Toggle={Toggle}
                compact={width < 360 || fontScale > 1.15} config={switches[name]} open={pages[name]}
                title={t(name === 'plugins' ? 'pluginUpdates.entryTitle' : 'settings.' + name + '.title')}
                summary={summaries[name] ?? t('settings.' + name + '.summary')}/>
            </React.Fragment>)}
          </View>
        </View>;
      })}
    </Animated.ScrollView>
  </View>;
}
const s = StyleSheet.create({
  page:{flex:1}, flex:{flex:1},
  nav:{height:52, justifyContent:'center', paddingHorizontal:16},
  back:{width:44,height:44,borderRadius:22,alignItems:'center',justifyContent:'center'},
  small:{position:'absolute',left:68,right:68,textAlign:'center',fontSize:17,fontWeight:'600'},
  list:{width:'100%',maxWidth:660,alignSelf:'center',paddingHorizontal:16,paddingBottom:28},
  large:{fontSize:31,fontWeight:'700',lineHeight:42,marginTop:4,marginBottom:1,paddingLeft:5},
  group:{marginTop:16},
  groupTitle:{fontSize:15,fontWeight:'600',lineHeight:22,marginBottom:7,marginLeft:7},
  panel:{borderRadius:21,overflow:'hidden'},
  day:{backgroundColor:'rgba(255,255,255,0.67)', borderWidth:0.95, borderColor:'rgba(255,255,255,0.95)',
    boxShadow:'0px 4px 12px rgba(42,86,142,0.09)',
    experimental_backgroundImage:'linear-gradient(136deg, rgba(255,255,255,0.40) 0%, rgba(242,248,255,0.10) 66%, rgba(231,241,255,0.30) 100%)'},
  night:{backgroundColor:'rgba(26,38,60,0.75)', borderWidth:0.9, borderColor:'rgba(218,235,255,0.23)',
    boxShadow:'0px 4px 12px rgba(0,0,0,0.18)',
    experimental_backgroundImage:'linear-gradient(136deg, rgba(219,235,255,0.11) 0%, rgba(102,142,215,0.04) 90%)'},
  divider:{height:StyleSheet.hairlineWidth,marginLeft:58,marginRight:13},
  row:{flexDirection:'row',alignItems:'center',minHeight:57,paddingHorizontal:14,paddingVertical:11,gap:12},
  pressed:{backgroundColor:'rgba(96,151,225,0.19)'},
  badge:{width:32,height:32,borderRadius:9,alignItems:'center',justifyContent:'center',
    experimental_backgroundImage:'linear-gradient(160deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.00) 75%)'},
  copy:{flex:1,minWidth:0},
  title:{fontSize:16,lineHeight:22,fontWeight:'600'},
  caption:{fontSize:12.5,lineHeight:18,marginTop:2},
  value:{fontSize:14,maxWidth:'54%'},
});
module.exports = {menu:props => <SettingsMenu {...props}/>};

