<script lang="ts">
  import { onMount } from 'svelte'
  let { id }: { id: string } = $props()
  const cycle = id === 'pomodoro'
  const key = 'coya-'+id
  let minutes = $state(cycle ? 25 : 5)
  let remaining = $state(0)
  let end = $state(0)
  let phase = $state(0)
  let audio = $state('')
  let name = $state('')
  const duration = () => cycle ? phase%2 ? phase%8===7 ? 15 : 5 : 25 : minutes
  function save(){
    localStorage.setItem(key,JSON.stringify({minutes,remaining,end,phase}))
  }
  function reset(){
    end=phase=0
    remaining=duration()*60
    save()
  }
  function tick(){
    if(!end) return
    remaining=Math.max(0,Math.ceil((end-Date.now())/1000))
    if(!remaining){
      if(cycle){
        while(end<=Date.now()){
          phase++
          end+=duration()*60000
        }
        remaining=Math.ceil((end-Date.now())/1000)
      } else end=0
      save()
    }
  }
  function toggle(){
    if(end){ tick(); end=0 }
    else {
      if(!remaining) remaining=duration()*60
      end=Date.now()+remaining*1000
    }
    save()
  }
  onMount(()=>{
    if(id==='music')return ()=>URL.revokeObjectURL(audio)
    const state=JSON.parse(localStorage.getItem(key)||'null')
    if(state) ({minutes,remaining,end,phase}=state)
    else reset()
    tick()
    const interval=setInterval(tick,250)
    return ()=>clearInterval(interval)
  })
</script>

{#if id==='music'}
  <label>选择本机音频 <input type="file" accept="audio/*" onchange={e=>{
    const file=e.currentTarget.files?.[0]
    if(file){URL.revokeObjectURL(audio); audio=URL.createObjectURL(file); name=file.name}
  }}/></label>
  {#if audio}<p>{name}</p><audio controls src={audio}></audio>{/if}
{:else}
  {#if cycle}
    <p>第 {Math.floor(phase/2)+1} 轮 · {phase%2?'休息':'专注'}</p>
  {:else}
    <label>分钟 <input type="number" min="1" max="1440" disabled={!!end} bind:value={minutes} onchange={()=>{minutes=Math.max(1,Math.min(1440,minutes||1));reset()}}/></label>
    {#each [1,5,10,30] as n}<button onclick={()=>{minutes=n;reset()}}>{n} 分钟</button>{/each}
  {/if}
  <output>{String(Math.floor(remaining/60)).padStart(2,'0')}:{String(remaining%60).padStart(2,'0')}</output>
  <progress max={duration()*60} value={remaining}></progress>
  <button onclick={toggle}>{end?'暂停':'开始'}</button>
  <button onclick={reset}>重置</button>
{/if}
<style>
  output{display:block;font:500 3.5rem monospace;margin:1rem 0}
  button,input{padding:.55rem 1rem;border:1px solid currentColor;border-radius:2rem;max-width:100%;margin:.25rem;cursor:pointer}
  progress,audio{display:block;width:100%;margin:1rem 0}
</style>
