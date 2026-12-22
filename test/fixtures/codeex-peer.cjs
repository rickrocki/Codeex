'use strict';
// Test-only second transport instance. Only a local in-process relay is used.
const {EventEmitter} = require('node:events');
const {isAbsolute} = require('node:path');
class Empty extends EventEmitter {
  async call() { return {data:[]}; }
  dispose() {}
}
(async () => {
  const url = new URL(process.argv[2]);
  if (!process.send || url.hostname!=='127.0.0.1' || url.protocol!=='http:' ||
      !isAbsolute(process.env.CODEEX_HOME) || process.env.CODEEX_HOME!==process.env.CODEX_HOME) {
    throw new Error('Invalid fixture');
  }
  const host = await import('../../desktop/host.mjs');
  host.initialize({lan:false,discovery:false,port:51928,relay:{relayUrls:[url.origin]}});
  const app = await host.start({allowTest:true,engine:{client:new Empty(),home:process.env.CODEEX_HOME}});
  async function stop() { await app.close(); process.exit(0); }
  process.once('disconnect',stop);
  process.on('message',message=>{if (message==='stop') stop();});
})().catch(()=>process.exit(1));
