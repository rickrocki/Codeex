import {defineConfig} from 'vite'
import {svelte} from '@sveltejs/vite-plugin-svelte'
export default defineConfig({base:'./',plugins:[svelte()],build:{target:'chrome115',assetsInlineLimit:(name)=>name.endsWith('.wasm')?false:undefined,sourcemap:false,license:{fileName:'ThirdParty.txt'}}})