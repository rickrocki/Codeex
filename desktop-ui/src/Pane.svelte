<script>
  import {onMount} from 'svelte'
  import Chat from './Chat.svelte'
  export let row, group, refresh, notify, focused, closeTab
  export let position, level, moving, stacked, activate, begin, context
  let card, visible=true

  onMount(()=>{
    const io = new IntersectionObserver(entries=>{
      visible=entries.at(-1).isIntersecting
    },{root:card.parentElement,rootMargin:'32px'})
    io.observe(card)
    return ()=>io.disconnect()
  })
</script>

<section class={['pane',{focused,moving,stacked}]} id={'card-'+row.id} role="group" aria-label={row.title}
  style={position} style:z-index={level} bind:this={card}
  onpointerdown={e=>begin(e,row.id)} onfocusin={()=>activate(row.id)} oncontextmenu={e=>context(e,row.id)}>
  <span class="rim" aria-hidden="true"></span>
  <Chat {row} {group} {refresh} {notify} {focused} {visible} {closeTab}/>
  {#each ['n','e','s','w','nw','ne','se','sw'] as side}
    <span class={['board-grip',side,{corner:side.length===2}]}
      data-grip={side.length===2?side:'move'} aria-hidden="true"></span>
  {/each}
</section>
