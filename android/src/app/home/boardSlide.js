// The two surfaces meet at the same pixel, including during a reversal.
// As with the drawer, the UI runtime receives the serialized worklet.
function slideStyle(progress, width, page) {
  function translate() {
    return {transform: [{translateX: (page - progress.value) * width}]};
  }
  translate.__closure = [progress, width, page];
  translate.__workletHash = 8741059321461;
  translate.__initData = {code: "(function translate(){const [progress,width,page]=this.__closure;return {transform:[{translateX:(page-progress.value)*width}]};})"};
  return translate;
}

function useBoardSlide(React, animated, {width, active, slots, atHome, onOpenChat}) {
  // Only the exact surface retained by useChatHandover can be swiped back.
  // A matching session ID on a different device is not a return target.
  const origin = React.useRef(null);
  const chat = atHome && slots.includes(origin.current) ? origin.current : null;
  const preview = !!active?.sessionId;
  const enabled = preview || !!chat;
  const progress = animated.useSharedValue(0);
  const target = animated.useSharedValue(0);
  const boardStyle = animated.useAnimatedStyle(slideStyle(progress, width, 1));
  const chatStyle = animated.useAnimatedStyle(slideStyle(progress, width, 0));
  const gesture = React.useMemo(() => ({progress, target, width: enabled ? width : 0}),
    [progress, target, width, enabled]);
  React.useLayoutEffect(() => {
    if (!chat) origin.current = null;
    // A tap on a row or a device change can bypass the swipe gesture.
    // Don't interrupt an already running spring to the correct page.
    const page = chat ? 1 : 0;
    if (!enabled || target.value !== page) {
      target.value = page;
      progress.value = page;
    }
  }, [enabled, chat, active?.sessionId, active?.deviceId, origin, target, progress]);
  return {
    gesture, chat, preview, enabled, boardStyle, chatStyle,
    open: preview ? show => {
      origin.current = active;
      show();
    } : undefined,
    back: chat ? () => {
      if (origin.current !== chat) return;
      origin.current = null;
      onOpenChat(chat.sessionId, chat.title, chat.deviceId);
    } : undefined,
  };
}

module.exports = {codeexUseBoardSlide: useBoardSlide};
