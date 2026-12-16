<script setup>
import { computed, ref } from 'vue'
import { reports, seriesFor } from '../reports'
const props = defineProps({ type: String, preview: Boolean })
const config=reports[props.type]
const metric=ref(props.type==='helpdesk'?2:0), week=ref(11), group=ref('')
const data = computed(()=> seriesFor(props.type,group.value))
const current = computed(()=>config.metrics[metric.value])
const values = computed(()=>data.value.map(row=>row.values[metric.value]))
const low = computed(()=>props.type==="helpdesk"?0:Math.floor(Math.min(current.value.target,...values.value))-1)
const high = computed(()=>props.type==="helpdesk" && metric.value!==2 ? 100:Math.ceil(Math.max(current.value.target,...values.value))+1)
const y = n=> 126 - 115*(n-low.value)/(high.value-low.value)
const line = computed(()=>values.value.map((v,i)=>i*50+','+y(v)).join(' '))
const format=(n,m=metric.value)=>n.toFixed(1)+(config.metrics[m].hours?' h':'%')
const ranking = computed(()=>config.groups.map(name=>{
  const row=seriesFor(props.type,name)[week.value]
  return {name,volume:row.volume,n:row.values[metric.value]}
}).sort((a,b)=>(a.n-b.n)*(current.value.lower?1:-1)))
const meets = computed(()=>current.value.lower
  ? values.value[week.value]<=current.value.target
  : values.value[week.value]>=current.value.target)
const change = computed(()=> values.value[week.value]-values.value[week.value-1])
</script>
<template>
  <div class="report" :class="[type,{preview}]">
    <div class="rtitle">
      <strong><i></i>{{config.title}}</strong>
      <span>Sample data</span>
    </div>
    <div v-if="!preview" class="selects">
      <label>{{config.group}}
        <select v-model="group">
          <option value="">All {{config.group.toLowerCase()}}s</option>
          <option v-for="name in config.groups" :key="name">{{name}}</option>
        </select>
      </label>
      <label>Week
        <select v-model="week"><option v-for="w in 12" :key="w" :value="w-1">Week {{w}}</option></select>
      </label>
    </div>
    <div class="kpis">
      <component v-for="(k,i) in config.metrics" :key="k.label" :is="preview?'div':'button'" :aria-pressed="metric===i" @click="metric=i">
        {{k.label}}<b>{{format(data[week].values[i],i)}}</b>
      </component>
    </div>
    <div class="chart-head"><strong>{{current.label}}</strong><span>Target {{current.target}}{{current.hours?' h':'%'}}</span></div>
    <svg viewBox="-10 0 570 140" class="plot" role="img" :aria-label="current.label+' by week, '+values.map(v=>format(v)).join(', ')">
      <defs><linearGradient :id="type+preview" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".25"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
      <path d="M0 10h550m-550 40h550m-550 40h550m-550 40h550" stroke="#e6e7e8"/>
      <path v-if="type==='logistics'" :d="'M0 134 L'+line+' L550 134Z'" :fill="'url(#'+type+preview+')'"/>

      <g v-if="type==='logistics'">
      <polyline :points="line" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>
      <circle v-for="(v,i) in values" :key="i" :cx="50*i" :cy="y(v)" :r="week===i?7:4" fill="currentColor" stroke="white" stroke-width="2"/>
      </g>
      <g v-else>
        <rect v-for="(v,i) in values" :key="i" :x="i*50-9" :y="y(v)" :width="18" :height="134-y(v)" fill="currentColor" :opacity="week===i?1:.55" rx="3"/>
      </g>
      <path :d="'M0 '+y(current.target)+'h550'" stroke="#545a60" stroke-dasharray="6,5" stroke-width="1.5"/>
    </svg>
    <div class="weeks">
      <component v-for="(v,i) in values" :key="i" :is="preview?'span':'button'" :aria-label="'Week '+(i+1)+' '+format(v)" :aria-pressed="week===i" @click="week=i">{{i+1}}</component>
    </div>
    <template v-if="!preview">
      <p class="rnote" aria-live="polite">Week {{week+1}} · {{data[week].volume.toLocaleString('en-US')}} {{config.unit}} · {{current.label}} {{format(values[week])}}<template v-if="week"> ({{change>0?'+':''}}{{change.toFixed(1)}} {{current.hours?'h':'pp'}} vs. last week)</template></p>
      <p class="result">{{meets?'Target met':'Target missed'}}<template v-if="values[week]!==current.target"> · {{Math.abs(values[week]-current.target).toFixed(1)}} {{current.hours?'hours':'percentage points'}} {{values[week]>=current.target?'above':'below'}} target</template></p>
      <p class="formula">{{current.formula}}. {{current.hours?'':'Changes shown in percentage points (pp).'}}</p>
      <table>
        <caption>All {{config.group.toLowerCase()}}s · Week {{week+1}}</caption>
        <thead><tr><th>{{config.group}}</th><th>{{config.unit}}</th><th>{{current.label}}</th></tr></thead>
        <tbody><tr v-for="(r,i) in ranking" :key="r.name" :class="{highlight:r.name===group}">
          <td><button @click="group=group===r.name?'':r.name">{{i+1}}. {{r.name}}</button></td><td>{{r.volume}}</td><td>{{format(r.n)}}</td>
        </tr></tbody>
      </table>
    </template>
  </div>
</template>
<style scoped>
.report{--signal:#087664;--tint:#e7f5ee;background:white;color:#232a30;border-radius:14px;padding:4%;font-size:14px;border:1px solid #15222714}
.helpdesk{--signal:#6244bd;--tint:#efebfa}
.rtitle,.rtitle strong,.chart-head,.selects,.weeks{display:flex;align-items:center;justify-content:space-between}
.rtitle strong{gap:.6em;font-size:1.4em;letter-spacing:-.04em}
.rtitle i{width:.33em;height:1em;background:var(--signal);box-shadow:.25em 0 var(--tint)}
.rtitle span{font:600 .8em var(--mono);text-transform:uppercase;color:var(--signal)}
.selects{gap:.8em;margin-top:22px}
label{font-size:13px;flex:1}
label:first-child{flex:1.6}
select{width:100%;border:1px solid var(--line);border-radius:6px;background:white;display:block;padding:8px 4px;margin-top:5px;color:inherit;font:inherit}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:2%;margin:5% 0}
.kpis>*{font-size:.94em;text-align:left;background:#f6f7f8;border-radius:7px;padding:7% 6%;line-height:1.4;font-weight:500}
.kpis>[aria-pressed=true],.weeks>[aria-pressed=true],.highlight{color:var(--signal);background:var(--tint)}
.kpis b{display:block;font-size:2em;letter-spacing:-.05em;font-weight:600;margin-top:.1em}
button:hover{color:var(--signal);text-decoration:underline}
.chart-head{font-size:.95em}
.chart-head span,.formula{color:#626772}
.chart-head span:before{content:"";display:inline-block;width:1.4em;border-top:1px dashed;vertical-align:middle;margin-right:.45em}
.plot{color:var(--signal);width:100%;display:block;margin-top:2%}
.weeks{margin:0 -2.6%;text-align:center}
.weeks>*{width:7.5%;font-size:.9em;border-radius:4px;padding:.5em 0}
.rnote{font-weight:600;margin-top:16px}
.result{font-size:.95em;margin-top:6px}.formula{font-size:.9em;margin:.4em 0 1.7em}
table{width:100%;font-size:.95em;border-collapse:collapse;text-align:right;font-variant-numeric:tabular-nums}
caption,th:first-child,td:first-child{text-align:left}
caption{font-weight:650;margin-bottom:8px}
td,th{padding:4px;border-top:1px solid #eaeaea}
td button,th{padding-block:8px}
th{text-transform:capitalize;color:#5d6670;font-weight:500}
.preview{border-radius:1.7cqw;font-size:2.48cqw;width:83%;padding:4.5%;position:absolute;top:11%;box-shadow:0 8px 24px #0001}
@media(max-width:540px){.report:not(.preview){font-size:12px;padding:12px}.kpis b{font-size:1.65em}.kpis>*{font-size:.86em}.rtitle strong{font-size:1.18em}.rtitle span{font-size:.72em}.weeks button{padding-block:10px}.preview .kpis b{font-size:2em}}
</style>
