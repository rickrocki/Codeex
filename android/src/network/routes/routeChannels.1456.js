module.exports = () => function routeChannels(global, load, importDefault, importAll, module, exports) {
  exports.ROUTE_CHANNELS = [
    {channel: 'lan', backoffThreshold: 2, budget: 'lan'},
    {channel: 'relay', backoffThreshold: 2, budget: 'lan'},
  ];
};
