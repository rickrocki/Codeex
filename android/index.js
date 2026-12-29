// Entry sequence recovered from the production Metro bundle.
const H = require('./runtime/hermes.js');
H.pilot = require('./src/pilot');
H.build = require('./src/build-info.json');
H.text = require('./src/texts.js');
require('./src/bootstrap.js')(H).call(globalThis);
require('./src/register.js')(H);
H.renderRoot = props => require('./App.jsx')(props);
globalThis.__r(66);
globalThis.__r(0);
