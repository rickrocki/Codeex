// Registered as DshApp. Screen is the original App export from Metro M494.
const React = require('react');
const {GestureHandlerRootView} = require('react-native-gesture-handler');

module.exports = function Root({Screen, style}) {
  return (
    <GestureHandlerRootView style={style}>
      <Screen />
    </GestureHandlerRootView>
  );
};
