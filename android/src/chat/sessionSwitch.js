// The active chat store also drives the app shell, streams and composer.
// Let the drawer rows and already mounted chat surfaces paint first.
function matches(chat, sessionId, deviceId) {
  return !!chat && chat.sessionId === sessionId && (chat.deviceId || '') === (deviceId || '');
}

function createSessionSwitch() {
  let pending = null;
  let frame = null;
  const listeners = new Set();
  function publish(value) {
    pending = value;
    for (const listener of listeners) listener();
  }
  function reset() {
    if (frame != null) cancelAnimationFrame(frame);
    frame = null;
    if (pending) publish(null);
  }
  return {
    reset,
    read: () => pending,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    select(target, open, ready) {
      if (frame != null) cancelAnimationFrame(frame);
      publish(target);
      const commit = () => {
        if (pending !== target) return;
        frame = null;
        try {
          open();
        } finally {
          // open updates the active-chat external store synchronously.
          // Clear the preview in the same batch, even on a refused open.
          if (pending === target) publish(null);
        }
      };
      frame = requestAnimationFrame(() => {
        if (pending !== target) return;
        frame = null;
        // Let the first read finish during drawer motion. The bounded ready
        // promise also resolves on failure or if the host cannot be reached.
        if (!ready) return commit();
        ready.then(items => {
          if (pending !== target) return;
          const rows = visibleTail(items);
          if (!rows.length) return commit();
          // Paint the selected conversation's actual cached text before the
          // heavier Markdown, gestures and composer mount. No user actions
          // are routed to a previous conversation during this frame.
          target = {...target,rows};
          publish(target);
          frame = requestAnimationFrame(commit);
        },commit);
      });
    },
  };
}

// Resolve React after the app has registered its runtime.
let context;
function sessionContext(React) {
  return context ||= React.createContext(null);
}

function useSessionSwitch(React, active) {
  const store = React.useMemo(createSessionSwitch, []);
  React.useLayoutEffect(() => () => require('./openHistory').cancel(store), [store]);
  React.useLayoutEffect(() => store.reset, [store, active?.deviceId, active?.sessionId]);
  return store;
}

function sessionProvider(React, store, child, activeChat) {
  return React.createElement(sessionContext(React).Provider, {value: store},
    require('../app/home/BoardZoom.jsx').host(child, activeChat));
}

const noop = () => () => {};
function useSelectedSession(React, selected, sessionId, deviceId) {
  const store = React.useContext(sessionContext(React));
  return React.useSyncExternalStore(store?.subscribe || noop, () => {
    const target = store?.read();
    return target ? matches(target, sessionId, deviceId) : selected;
  });
}

function useSessionTarget(React) {
  const store = React.useContext(sessionContext(React));
  return React.useSyncExternalStore(store?.subscribe || noop, store?.read || (() => null));
}

// Visibility still reaches the stream, timers and effects. Reuse the last
// committed children while hidden so those updates do not rebuild the UI.
function useVisibleTree(React, visible, tree) {
  const committed = React.useRef(tree);
  React.useLayoutEffect(() => {
    if (visible) committed.current = tree;
  }, [visible, tree]);
  return visible ? tree : committed.current;
}

function visibleTail(items) {
  if (!Array.isArray(items)) return [];
  const rows = [];
  for (let i=items.length-1; i>=0 && rows.length<3; i--) {
    const row = items[i];
    if (!row || row.pending || !['user','assistant'].includes(row.role) || typeof row.text !== 'string') continue;
    const text = row.text.trim();
    if (!text || /!\[|dsh-local-image:|data:image\//i.test(text)) continue;
    rows.unshift({user:row.role === 'user',text:text.slice(0,600)});
  }
  return rows;
}

function OpeningSession({React, ui, slots, bar}) {
  const target = useSessionTarget(React);
  if (!target || slots.some(chat => matches(chat, target.sessionId, target.deviceId))) return null;
  const {colors, inset, height} = bar;
  return React.createElement(ui.View, {
    style: {position: 'absolute', left: 0, top: 0, bottom: 0, right: 0, zIndex: 2,
      backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center'},
  }, React.createElement(ui.Text, {
    style: {position: 'absolute', top: inset, height, textAlignVertical: 'center',
      color: colors.text, fontWeight: '600', fontSize: 16, maxWidth: '70%'},
    numberOfLines: 1,
  }, target.title), target.rows?.length ? React.createElement(ui.View,{
    style:{position:'absolute',left:16,right:16,top:inset+height+8,bottom:138,overflow:'hidden',justifyContent:'flex-end'},
  },target.rows.map((row,i)=>React.createElement(ui.Text,{
    key:i, numberOfLines:row.user ? 3 : 7,
    style:{fontSize:15,lineHeight:23,color:colors.text,marginVertical:16,
      alignSelf:row.user?'flex-end':'stretch',maxWidth:row.user?'87%':'100%',
      borderRadius:16,padding:row.user?10:0,backgroundColor:row.user?colors.surface:'transparent'},
  },row.text))) : React.createElement(ui.ActivityIndicator,{color:colors.accent}));
}

module.exports = {
  codeexUseVisibleTree: useVisibleTree,
  codeexMatchSession: matches,
  codeexUseSessionSwitch: useSessionSwitch,
  codeexSessionProvider: sessionProvider,
  codeexSelectedSession: useSelectedSession,
  codeexSessionTarget: useSessionTarget,
  codeexOpeningSession: OpeningSession,
};
