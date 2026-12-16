<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
const canvas = ref()
let observer, frame
// Draw a surface back to front. Each solid row masks the lines hidden by the next ridge.
function paint() {
  const el = canvas.value
  if (!el) return
  const scale = Math.min(3, Math.max(1.5, window.devicePixelRatio * el.clientWidth / 740))
  el.width = Math.round(740*scale)
  el.height = Math.round(570*scale)
  const ctx = el.getContext('2d')
  ctx.scale(scale,scale)
  const ink = '#a8c9dc', paper = '#0b0e13'
  function line(a,b,color,width=1) {
    ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b)
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
  }
  for (let x=48;x<731;x+=52) line([x,22],[x,546],'#303a47',.65)
  for (let y=46;y<540;y+=52) line([14,y],[736,y],'#303a47',.65)
  for (const x of [100,360,672]) for(const y of [46,254,514]){
    line([x-5,y],[x+5,y],'#7e92a8');line([x,y-5],[x,y+5],'#7e92a8')
  }
  ctx.save()
  const halo=ctx.createRadialGradient(458,211,120,458,211,265)
  halo.addColorStop(0,'#ff6b283d');halo.addColorStop(1,'#ff6b2800')
  ctx.fillStyle=halo;ctx.fillRect(190,0,540,480)
  ctx.beginPath();ctx.arc(458,211,145,0,2*Math.PI);ctx.clip()
  let fill=ctx.createLinearGradient(0,56,0,355)
  fill.addColorStop(0,'#ff633a');fill.addColorStop(.46,'#ff8547');fill.addColorStop(1,'#ffc887')
  ctx.fillStyle=fill;ctx.fillRect(310,60,296,300)
  let seed=743
  function rand(){seed=seed*16807%2147483647;return seed/2147483647}
  for(let n=0;n<70000;n++){
    ctx.fillStyle=n%2?'#791d0717':'#fff9d531'
    ctx.fillRect(311+rand()*293,64+rand()*292,rand()*1.5,rand()*1.25)
  }
  ctx.restore()
  const g = x=>Math.exp(-x*x)
  function point(x,t){
    const h = 228*g((x-407+132*t)/117)*g((t-.33)/.305)
      + 107*g((x-179-74*t)/91)*g((t-.59)/.30)
      + 135*g((x-610+116*t)/89)*g((t-.73)/.32)
      + 51*g((x-541)/66)*g((t-.31)/.21)
      + 20*Math.sin(x*.019+t*5)*Math.sin(t*3.14)
    return [x,283+226*t+Math.sin(x*.012+t*4)*22 - h]
  }
  const cols=84, depth=54
  let prev
  for(let k=0;k<=depth;k++){
    const t=k/depth
    const row=Array.from({length:cols+1},(_,j)=>point(-130+j*12.2+147*t,t))
    ctx.beginPath();row.forEach(([x,y])=>ctx.lineTo(x,y))
    ctx.lineTo(960,600);ctx.lineTo(-160,600);ctx.closePath()
    ctx.fillStyle=paper;ctx.fill()
    ctx.beginPath();row.forEach(([x,y])=>ctx.lineTo(x,y))
    const mesh='rgba(164,204,228,'+(.87-.55*t)+')'
    ctx.lineWidth=1.05;ctx.strokeStyle=mesh;ctx.stroke()
    if(prev)row.forEach((p,j)=>line(prev[j],p,mesh,.85))
    prev=row
  }
  for(const [x,t] of [[191,.59],[354,.31],[539,.72]]){
    const p=point(x,t)
    ctx.setLineDash([3,4]);line(p,[x,p[1]-60],ink,.9);ctx.setLineDash([])
    ctx.beginPath();ctx.arc(...p,5,0,Math.PI*2)
    ctx.fillStyle='#ff5123';ctx.fill();ctx.lineWidth=1.4;ctx.strokeStyle=paper;ctx.stroke()
    line([x-4,p[1]-60],[x+4,p[1]-60],ink);line([x,p[1]-64],[x,p[1]-56],ink)
  }
}
onMounted(()=>{
  let width
  observer=new ResizeObserver(([entry])=>{
    if (width === entry.contentRect.width) return
    width=entry.contentRect.width
    cancelAnimationFrame(frame)
    frame=requestAnimationFrame(paint)
  })
  observer.observe(canvas.value)
})
onUnmounted(()=>{observer?.disconnect();cancelAnimationFrame(frame)})
</script>
<template>
  <div class="terrain" aria-hidden="true">
    <canvas width="740" height="570" ref="canvas"></canvas>
    <div class="coordinate">31.52° N &nbsp; 74.36° E</div>
  </div>
</template>
