'use strict';

// Do not probe ad hoc service properties on a Cordis context. The standalone
// service and its private desktop view share a driver; native hosts do not.
const providers = new WeakMap();
function attach(context, provider, driver) {
  if (!providers.has(context)) providers.set(context,new Map());
  const registry=providers.get(context);
  registry.set(provider, driver);
  return () => { if (registry.get(provider)===driver) registry.delete(provider); };
}
function get(context,provider) { return providers.get(context)?.get(provider); }
const harnessOf = context => get(context,'deepseek');
module.exports={attach,get,harnessOf};
