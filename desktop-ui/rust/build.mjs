// node rust/build.mjs [absolute path to rustc]
// Install the wasm32-unknown-unknown standard library for the chosen rustc.
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
const compiler=process.argv[2] || process.env.RUSTC || 'rustc'
execFileSync(compiler,[
  '--edition=2021','--crate-type=cdylib','--target=wasm32-unknown-unknown',
  '-Copt-level=3','-Cpanic=abort','-Cstrip=symbols','-Clink-arg=-zstack-size=65536',
  'search_core.rs','-o','../src/search-core.wasm',
],{cwd:fileURLToPath(new URL('.',import.meta.url)),stdio:'inherit',windowsHide:true})
