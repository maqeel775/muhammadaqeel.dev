<script setup>
import { computed, ref } from 'vue'
import { reports, seriesFor, combine, metricsFor, display } from '../reports'
import Icon from './Icon.vue'
const props=defineProps({type:String,preview:Boolean})
const type=props.type
const config=reports[type], cargo=type==='logistics'
const group=ref(''), metric=ref(config.start), period=ref(-1)
const rows=computed(()=>seriesFor(type,group.value))
const summary=items=>metricsFor(type,period.value<0?combine(items):items[period.value])
const totals=computed(()=>summary(rows.value))
const series=computed(()=>rows.value.map(row=>metricsFor(type,row)))
const colors=cargo?['#48d8bb','#749cfe','#e3b777','#a88adb']:['#ed9468','#63cbd7','#9980ff','#648afa']
const breakdown=computed(()=>{
  const list=config.groups.map((name,i)=>({name,color:colors[i],values:summary(seriesFor(type,name))}))
  return list.sort((a,b)=>b.values[0]-a.values[0])
})
const volume=computed(()=>breakdown.value.reduce((sum,x)=>sum+x.values[0],0))
const donut=computed(()=>{
  let angle=0
  return 'conic-gradient('+breakdown.value.map(r=>{
    const start=angle
    angle+=360*r.values[0]/volume.value
    return r.color+' '+start+'deg '+angle+'deg'
  }).join(',')+')'
})
const label=computed(()=>period.value<0?config.period:(cargo?'':'Week of ')+config.labels[period.value]+(cargo?' 2014':' 2016'))
const values=computed(()=>series.value.map(r=>r[metric.value]))
const percent=computed(()=>metric.value===1||(!cargo && metric.value===2))
const limit=computed(()=>{
  const max=Math.max(...values.value)
  if(!max) return percent.value?1:4
  const step=10**Math.floor(Math.log10(max))
  return Math.ceil(max/step*2)/2*step
})
const x=i=>22+i*40
const y=v=>146-130*v/limit.value
// Split lines across missing observations. A zero-volume month has no on-time rate.
const paths=computed(()=>{
  const parts=[]
  values.value.forEach((v,i)=>{
    if(v===null) return
    if(!i||values.value[i-1]===null) parts.push({start:x(i),line:'M'})
    const part=parts.at(-1)
    part.line+=x(i)+' '+y(v)+' '
    part.end=x(i)
  })
  return parts
})
function select(i){ period.value=period.value===i?-1:i }
function format(i,v){return display(type,i,v)}
const maxima=computed(()=>config.metrics.map((_,i)=>Math.max(...series.value.map(r=>r[i]))||1))
const id=type+(props.preview?'-card':'-detail')
</script>

<template>
  <div class="report" :class="[type,{preview}]">
    <div class="screen">
      <div class="rtitle">
        <strong><Icon name="chart"/>{{config.title}}</strong>
        <span v-if="preview">{{config.period}}</span>
        <select v-else v-model="group" :aria-label="config.group">
          <option value="">{{config.all}}</option>
          <option v-for="g in config.groups" :key="g">{{g}}</option>
        </select>
      </div>
      <div class="kpis">
        <component :is="preview?'div':'button'" v-for="(name,i) in config.metrics" :key="name"
          :aria-pressed="metric===i" @click="metric=i">
          {{name}}
          <b>{{format(i,totals[i])}}</b>
          <svg viewBox="0 0 94 30" aria-hidden="true">
            <rect v-for="(v,j) in series" :key="j" :x="8*j" :y="29-27*v[i]/maxima[i]" width="5" :height="27*v[i]/maxima[i]" rx="1"/>
          </svg>
        </component>
      </div>
      <div class="charts">
        <div class="trend">
          <div class="panel-title"><b>{{config.metrics[metric]}}</b><span>{{config.interval}}</span></div>
          <div class="plot">
            <div class="scale"><span v-for="n in [1,.75,.5,.25,0]" :key="n">{{+(n*limit).toFixed(2)}}{{percent?'%':''}}</span></div>
            <svg viewBox="0 0 484 160" preserveAspectRatio="none" role="img" :aria-label="values.map((v,i)=>config.labels[i]+' '+format(metric,v)).join(', ')">
              <defs><linearGradient :id="id" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".36"/><stop offset="1" stop-color="currentColor" stop-opacity=".015"/></linearGradient></defs>
              <path d="M0 16h484M0 48.5h484M0 81h484M0 113.5h484M0 146h484" stroke="#323b49" stroke-dasharray="4 4"/>
              <template v-if="cargo">
                <g v-for="path in paths" :key="path.start">
                  <path :d="path.line+'L'+path.end+' 146H'+path.start+'Z'" :fill="'url(#'+id+')'"/>
                  <path :d="path.line" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
                </g>
                <circle v-for="(v,i) in values" :key="i" :cx="x(i)" :cy="y(v)" :r="v===null?0:period===i?7:4" fill="currentColor" stroke="#101720" stroke-width="1.7"/>
              </template>
              <template v-else>
                <rect v-for="(v,i) in values" :key="i" :x="x(i)-12" :y="y(v)" width="24" :height="146-y(v)" rx="3" :opacity="period===-1||i===period?1:.48" fill="currentColor"/>
              </template>
            </svg>
            <div class="weeks">
              <component :is="preview?'span':'button'" v-for="(v,i) in values" :key="i" :aria-label="config.labels[i]+' '+format(metric,v)" :aria-pressed="period===i" @click="select(i)"><span>{{cargo?config.labels[i]:config.labels[i].split(' ')[0]}}<small v-if="!cargo && i%4===0">{{config.labels[i].split(' ')[1]}}</small></span></component>
            </div>
          </div>
        </div>
        <div class="distribution">
          <div class="panel-title"><b>{{cargo?'Mode split':'By priority'}}</b><span>All</span></div>
          <div class="ring" :style="{background:donut}"><div><b>{{format(0,volume)}}</b>{{config.unit}}</div></div>
          <div class="key"><div v-for="r in breakdown" :key="r.name"><i :style="{background:r.color}"/>{{r.name}} <b>{{(100*r.values[0]/volume).toFixed(1)}}%</b></div></div>
        </div>
      </div>
      <template v-if="!preview">
        <div class="rnote" aria-live="polite">{{label}} · {{group||config.all}} <button v-if="period!==-1||group" @click="period=-1;group=''">Reset</button></div>
        <table>
          <thead><tr><th>{{config.group}}</th><th v-for="m in config.metrics" :key="m">{{m}}</th></tr></thead>
          <tbody><tr v-for="r in breakdown" :key="r.name" :class="{selected:r.name===group}">
            <td><button :aria-pressed="group===r.name" @click="group=group===r.name?'':r.name"><i :style="{background:r.color}"/>{{r.name}}</button></td>
            <td v-for="(v,i) in r.values" :key="i">{{format(i,v)}}</td>
          </tr></tbody>
        </table>
      </template>
      <div v-else class="credit">{{cargo?'USAID / SCMS':'UCI / Incident management'}} <span>{{cargo?'Monthly':'Weekly'}} report</span></div>
    </div>
    <p v-if="!preview" class="source">{{config.note}}<br>
      <a :href="config.url" target="_blank" rel="noopener">{{config.source}} ↗</a>
      <template v-if="!cargo"> · Amaral, Fantinato &amp; Peres (2018) · Aggregated under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></template>
    </p>
  </div>
</template>

<style scoped>
.report{--accent:#43d5b1;--panel:#151d26;container-type:inline-size;color:#f3f7fd}
.helpdesk{--accent:#aa93ff;--panel:#1c1d2c}
.screen{background:#0b1017;border:1px solid #ffffff1b;border-radius:1.5cqw;padding:3cqw;font:500 1.75cqw/1.35 Inter,Arial,sans-serif;font-variant-numeric:tabular-nums}
.preview{width:87%}
.preview .screen{box-shadow:0 10px 32px #0007}
.rtitle,.rtitle strong,.panel-title,.key>div,.rnote,.credit{display:flex;align-items:center;justify-content:space-between}
.rtitle{font-size:1em;gap:1em;color:#afbbcc}
.rtitle strong{font:600 1.45em var(--display);letter-spacing:-.03em;gap:.48em;color:#fff}
.rtitle .icon{width:1.2em;height:1.2em;padding:.15em;border-radius:.2em;background:var(--accent);color:#101824}
select,.rtitle span{background:var(--panel);color:#dbe6f5;font:inherit;border:1px solid #ffffff1c;padding:.42em .7em;border-radius:.4em}
.kpis,.charts{display:grid;gap:1.6cqw;margin-top:2cqw}
.kpis{grid-template-columns:repeat(3,1fr)}
.kpis>*,.trend,.distribution{background:var(--panel);border:1px solid #ffffff0d;padding:1.6cqw 1.9cqw;border-radius:1cqw}
.kpis>*{font-size:.95em;color:#b9c6d4;position:relative;text-align:left}
.kpis>[aria-pressed=true],.kpis button:hover{border-color:var(--accent)}
.kpis b{display:block;font-size:1.85em;color:white;letter-spacing:-.05em;margin-top:.22em;line-height:1.18}
.kpis svg{width:36%;right:7%;bottom:21%;position:absolute;fill:var(--accent)}
.kpis>*:nth-child(2) svg{fill:#6da9ff}
.kpis>*:last-child svg{fill:#f4a56b}
.charts{grid-template-columns:2.15fr 1fr}
.panel-title{font-size:1.04em}
.panel-title span,.credit{color:#a8b2c4;font-size:.85em}
.plot{display:grid;grid-template-columns:10% 90%;position:relative;margin-top:1.5cqw}
.scale{display:flex;flex-direction:column;justify-content:space-between;color:#aab5c6;font-size:.8em;padding-block:1.4cqw 1.1cqw}
.plot svg{width:100%;height:23cqw;color:var(--accent)}
.weeks{display:flex;position:absolute;left:10%;inset-block:0 -2.7cqw;right:0;color:#b6c2d1}
.weeks>*{width:8.333%;display:flex;align-items:end;justify-content:center;font-size:.77em;border-radius:.4em}
.weeks span{position:relative}
.weeks small{display:block;position:absolute;top:100%;font-size:1em;left:50%;transform:translateX(-50%)}
.helpdesk .weeks{bottom:-1.7cqw}
.weeks button:hover,.weeks button[aria-pressed=true]{background:#ffffff14;color:white}
.ring{width:12cqw;aspect-ratio:1;display:grid;place-items:center;border-radius:50%;margin:1.55cqw auto}
.ring div{background:var(--panel);border-radius:50%;width:76%;aspect-ratio:1;display:flex;flex-direction:column;justify-content:center;align-items:center;font-size:.74em;color:#b2bfd1}
.ring b{font-size:1.61em;letter-spacing:-.04em;color:white}
.key>div{font-size:.88em;gap:.6em;line-height:1.73;color:#c9d4e2}
.key b{margin-left:auto;font-weight:550}
i{display:inline-block;width:.63em;height:.63em;border-radius:50%}
.credit{margin-top:1.8cqw;font-size:.86em}
.rnote{margin:20px 0 12px;gap:8px}
.rnote button,td button:hover,.source a{color:var(--accent);text-decoration:underline;text-underline-offset:3px}
table{border-collapse:collapse;width:100%;text-align:right;font-size:1em}
td,th{padding:.7em .3em;border-top:1px solid #ffffff17}
th{font-weight:500;color:#b9c6d4;font-size:.94em}
td:first-child,th:first-child{text-align:left}
td button i{margin-right:.55em}
.selected{background:#ffffff0a}
.source{font-size:13px;line-height:1.65;color:var(--muted);margin:16px 0}
@container (max-width:650px){
  .report:not(.preview) .screen{font-size:clamp(11px,2.6cqw,14px);border-radius:10px}
  .report:not(.preview) .charts{grid-template-columns:100%;gap:10px}
  .report:not(.preview) .trend{padding:12px 8px 30px}
  .report:not(.preview) .plot svg{height:38cqw}
  .report:not(.preview) .scale{padding-block:2cqw}
  .report:not(.preview) .weeks{bottom:-16px}
  .report:not(.preview) .distribution{display:grid;grid-template-columns:35% 65%;align-items:center;padding:10px}
  .report:not(.preview) .panel-title{grid-column:1/-1}
  .report:not(.preview) .ring{width:22cqw}
  .report:not(.preview) .kpis svg{display:none}
  .report:not(.preview) .kpis b{font-size:1.55em}
  .report:not(.preview) .rtitle strong{font-size:1.24em}
  .report:not(.preview) .kpis>*{padding-block:10px}
  .report:not(.preview) table{font-size:.95em}
  .report:not(.preview) .key>div{font-size:1em}
}
</style>
