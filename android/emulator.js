// Explicit opt-in for Google's x86_64 emulator. Its ARM translation layer
// cannot run the CPU probe in the native Go tunnels after pairing.
const runtime = require('./runtime/hermes');
runtime.testX86 = true;
require('./index');
