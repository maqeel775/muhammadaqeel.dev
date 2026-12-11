<script setup>
import { featured } from '../data.js'

const d = featured.dashboard
const b = featured.bot
const step = 400 / (b.curve.length - 1)
const line = b.curve.map((y, i) => `${(i * step).toFixed(0)},${y}`).join(' ')
const area = `M${line.replace(/ /g, ' L')} L400,110 0,110Z`
</script>

<template>
  <section id="work" class="band">
    <div class="wrap">
      <h2>Selected work</h2>
      <p class="intro">Things I've built, tested or led, from exchange infrastructure to the tools a BD team runs on every day.</p>

      <div class="feat">
        <div class="copy">
          <span class="tag">{{ d.tag }}</span>
          <h3>{{ d.title }}</h3>
          <p>{{ d.text }}</p>
          <ul><li v-for="p in d.points" :key="p">{{ p }}</li></ul>
        </div>
        <div>
          <div class="win" aria-hidden="true">
            <div class="win-bar"><i></i><i></i><i></i><span>BD Workspace</span></div>
            <div class="win-body">
              <ul class="side">
                <li v-for="(m, i) in d.modules" :key="m" :class="{ on: i === 0 }">{{ m }}</li>
              </ul>
              <div class="mainp">
                <div class="chips"><span v-for="x in d.exchanges" :key="x">{{ x }}</span></div>
                <div class="kpis">
                  <div v-for="k in d.kpis" :key="k.label"><small>{{ k.label }}</small><i :style="{ width: k.width + '%' }"></i></div>
                </div>
                <div class="bars"><i v-for="(v, i) in d.bars" :key="i" :style="{ height: v + '%' }"></i></div>
                <div class="skel"><i style="width:92%"></i><i style="width:76%"></i><i style="width:84%"></i></div>
              </div>
            </div>
          </div>
          <p class="note">{{ d.note }}</p>
        </div>
      </div>

      <div class="feat flip">
        <div class="copy">
          <span class="tag plain">{{ b.tag }}</span>
          <h3>{{ b.title }}</h3>
          <p>{{ b.text }}</p>
          <ul><li v-for="p in b.points" :key="p">{{ p }}</li></ul>
          <a class="lnk" :href="b.link.href" rel="noopener">{{ b.link.label }}</a>
        </div>
        <div>
          <div class="win bot" aria-hidden="true">
            <div class="win-bar"><i></i><i></i><i></i><span>bot.sm7x.com</span></div>
            <div class="win-body">
              <div class="field"><span>Exchange API key</span><b>••••••••••••</b></div>
              <div class="run">Bot running<span class="sw"></span></div>
              <svg class="spark" viewBox="0 0 400 110" preserveAspectRatio="none">
                <line class="gr" x1="0" y1="36" x2="400" y2="36" />
                <line class="gr" x1="0" y1="72" x2="400" y2="72" />
                <path class="ar" :d="area" />
                <polyline class="ln" :points="line" />
              </svg>
              <div class="trades">
                <div v-for="(t, i) in b.trades" :key="i"><em>{{ t.side }}</em><i :style="{ width: t.width + '%' }"></i><i></i></div>
              </div>
            </div>
          </div>
          <p class="note">{{ b.note }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style>
.feat{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:56px;align-items:center;margin-top:64px}
.feat.flip{grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr)}
.feat.flip .copy{order:2}
.tag{display:inline-block;font-size:13px;font-weight:600;padding:4px 12px;border-radius:999px;background:var(--accent);color:#fff}
.tag.plain{background:var(--card);color:var(--ink);border:1px solid var(--line)}
.feat h3{font-size:clamp(26px,2.6vw,34px);line-height:1.1;margin:14px 0 12px}
.feat p{margin:0 0 14px;color:var(--soft)}
.copy ul{margin:0 0 18px;padding:0;list-style:none}
.copy li{padding:8px 0 8px 26px;position:relative;border-top:1px solid var(--line)}
.copy li::before{content:"";position:absolute;left:4px;top:17px;width:8px;height:8px;background:var(--accent);transform:rotate(45deg)}
.feat .lnk{font-weight:600}
.win{background:var(--card);border:1.5px solid var(--ink);border-radius:16px;overflow:hidden;box-shadow:12px 12px 0 var(--ink)}
.win-bar{display:flex;align-items:center;gap:7px;padding:12px 16px;border-bottom:1.5px solid var(--ink);font-size:13px;font-weight:600}
.win-bar i{width:10px;height:10px;border-radius:50%;border:1.5px solid var(--ink)}
.win-bar i:first-child{background:var(--accent);border-color:var(--accent)}
.win-bar span{margin-left:10px;color:var(--soft)}
.win-body{display:grid;grid-template-columns:132px minmax(0,1fr);min-height:330px}
.side{margin:0;padding:14px 10px;list-style:none;border-right:1px solid var(--line);font-size:13px;color:var(--soft)}
.side li{padding:7px 10px;border-radius:8px}
.side li.on{background:var(--ink);color:var(--bg);font-weight:600}
.mainp{padding:16px;display:grid;gap:14px;align-content:start}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chips span{font-size:12px;font-weight:600;padding:4px 10px;border-radius:999px;border:1px solid var(--line)}
.chips span:first-child{background:var(--accent);border-color:var(--accent);color:#fff}
.kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.kpis div{border:1px solid var(--line);border-radius:10px;padding:10px}
.kpis small{display:block;font-size:11.5px;color:var(--soft);margin-bottom:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kpis i{display:block;height:8px;border-radius:4px;background:var(--ink);opacity:.85}
.bars{display:flex;align-items:flex-end;gap:6px;height:110px;padding-top:6px;border-bottom:1px solid var(--line)}
.bars i{flex:1;border-radius:4px 4px 0 0;background:var(--c-right)}
.bars i:nth-child(3n){background:var(--accent)}
.skel{display:grid;gap:7px}.skel i{height:9px;border-radius:5px;background:var(--line)}
.feat .note{font-size:13px;color:var(--soft);margin:30px 0 0 4px}
.bot .win-body{grid-template-columns:1fr;padding:18px;gap:14px;align-content:start}
.field{border:1px solid var(--line);border-radius:10px;padding:10px 12px;font-size:13px;display:flex;justify-content:space-between;gap:10px}
.field span{color:var(--soft)}.field b{letter-spacing:.1em}
.run{display:flex;align-items:center;justify-content:space-between;font-size:14px;font-weight:600}
.sw{width:46px;height:26px;border-radius:999px;background:var(--accent);position:relative}
.sw::after{content:"";position:absolute;right:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff}
.spark{width:100%;height:110px;display:block}
.spark .ln{fill:none;stroke:var(--accent);stroke-width:3;stroke-linejoin:round}
.spark .ar{fill:color-mix(in srgb,var(--accent) 14%,transparent)}
.spark .gr{stroke:var(--line);stroke-width:1}
.trades{display:grid;gap:7px}
.trades div{display:grid;grid-template-columns:54px 1fr 40px;gap:10px;align-items:center;font-size:12px;font-weight:600}
.trades em{font-style:normal;text-align:center;border-radius:6px;padding:2px 0;border:1px solid var(--line)}
.trades i{height:8px;border-radius:4px;background:var(--line)}
@media (max-width:900px){.feat,.feat.flip{grid-template-columns:1fr;gap:28px}.feat.flip .copy{order:0}}
@media (max-width:520px){.kpis div{padding:9px 8px}.kpis small{font-size:11px}.win-body{grid-template-columns:1fr}.side{display:none}.win{box-shadow:8px 8px 0 var(--ink)}}
</style>
