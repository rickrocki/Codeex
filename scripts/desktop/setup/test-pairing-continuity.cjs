'use strict';
// Synthetic data only. Never print or put the generated device credential on a command line.
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const { randomBytes } = require('node:crypto');
const sandbox = fs.realpathSync(process.argv[3]);
const home = path.join(sandbox,'Codeex'), data = path.join(home,'data');
const read = file => JSON.parse(fs.readFileSync(file,'utf8'));
const check = condition => { if (!condition) throw Error('Pilot fixture invariant failed'); };
async function main() {
  check(sandbox.toLowerCase().startsWith((fs.realpathSync(os.tmpdir())+path.sep).toLowerCase()));
  check(fs.realpathSync(process.env.CODEX_HOME)===path.join(sandbox,'isolated user'));
  check(fs.realpathSync(data)===data);
  const receipt = read(path.join(home,'installed.json'));
  check(/^service-\d{8}-\d{6}-\d{3}$/.test(receipt.service));
  const root = path.join(home,receipt.service);
  check(fs.realpathSync(root)===root);
  process.env.DSH_HOME=data;
  process.env.DEVICE_CREDENTIALS_FILE=path.join(data,'relay-device-credentials.json');
  process.chdir(root);
  const records = require(path.join(root,'dsh-mobile-credentials/lib/credentials.js'));
  const config = path.join(data,'relay.json');
  const settings = read(config);
  const marker=path.join(sandbox,'test-pairing.json');
  const permissions=['view','files.read','approve'];
  const relayUrls=['http://127.0.0.1:1','http://127.0.0.1:2'];
  if(process.argv[2]==='seed'){
    check(['Pilot-Windows-v3.14','Pilot-Windows-v2.7','Pilot-Windows-v3.0','Pilot-Windows-v3.1','Pilot-Windows-v3.2','Pilot-Windows-v3.3','Pilot-Windows-v3.4','Pilot-Windows-v3.5','Pilot-Windows-v3.6','Pilot-Windows-v3.7','Pilot-Windows-v3.8','Pilot-Windows-v3.9','Pilot-Windows-v3.10','Pilot-Windows-v2.11'].includes(receipt.package) && !fs.existsSync(marker));
    check(!settings.relayUrls.length && records.listDevices(settings.instanceId).length===0);
    Object.assign(settings,{relayUrl:relayUrls[0],relayUrls,registerSecret:randomBytes(24).toString('hex'),
      enabled:false,lanEnabled:false,lanDiscoveryEnabled:false});
    fs.writeFileSync(config,JSON.stringify(settings)+'\n');
    const deviceKey=randomBytes(32).toString('base64'),keyId=randomBytes(8).toString('hex');
    const issued=records.issue(settings.instanceId,{deviceId:'pilot-test-android',name:'Synthetic phone'},'',undefined,{permissions,keyId,deviceKey});
    check(issued.credential && records.find(issued.credential,settings.instanceId));
    fs.writeFileSync(marker,JSON.stringify({credential:issued.credential,keyId,deviceKey,previous:receipt.package}),{flag:'wx',mode:0o600});
    return;
  }
  check(process.argv[2]==='verify' && receipt.package==='Pilot-Windows-v3.15');
  const prior=read(marker), current=records.find(prior.credential,settings.instanceId);
  check(current && current.keyId===prior.keyId && current.deviceKey===prior.deviceKey);
  check(current.deviceId==='pilot-test-android' && JSON.stringify(current.permissions)===JSON.stringify(permissions));
  check(settings.relayUrl===relayUrls[0] && JSON.stringify(settings.relayUrls)===JSON.stringify(relayUrls));
  const endpoint=read(path.join(data,'host.json'));
  const res=await fetch('http://127.0.0.1:'+endpoint.port+'/codeex/panel',{
    headers:{'x-codeex-control':endpoint.key},redirect:'error',signal:AbortSignal.timeout(5000)});
  check(res.ok);
  const panel=await res.json();
  check(panel.devices.length===1 && panel.devices[0].id===current.deviceId && panel.devices[0].tier==='approve');
  check(JSON.stringify(panel.relayUrls)===JSON.stringify(relayUrls));
  fs.unlinkSync(marker);
  console.log(prior.previous+' credential, encryption key, device permissions and both relay addresses verified by v3.15');
}
main().catch(()=>{console.error('Pilot synthetic pairing continuity check failed');process.exitCode=1;});
