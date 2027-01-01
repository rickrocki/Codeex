<script>
  import App from './App.svelte'
  let engine='codex'
  const views={codex:{},deepseek:{}}
</script>
{#key engine}
  <App {engine} switchEngine={value=>engine=value} memory={views[engine]}/>
{/key}
