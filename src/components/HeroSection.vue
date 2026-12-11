<script setup>
import { computed } from 'vue'
import { profile, chain } from '../data.js'

// Isometric geometry for the career chain. Each block is a cube:
// s = edge length, hw/hh = half width/height of the top face, h = side height.
const s = 100, hw = s * 0.866, hh = s / 2, h = 90
const centers = [[115, 300], [320, 210], [525, 120]]
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')

const blocks = computed(() => chain.map((b, i) => {
  const [cx, cy] = centers[i]
  return {
    ...b,
    delay: `${(i * 0.28).toFixed(2)}s`,
    top: pts([[cx, cy - hh], [cx + hw, cy], [cx, cy + hh], [cx - hw, cy]]),
    lid: pts([[cx, cy - hh * 0.55], [cx + hw * 0.55, cy], [cx, cy + hh * 0.55], [cx - hw * 0.55, cy]]),
    left: pts([[cx - hw, cy], [cx, cy + hh], [cx, cy + hh + h], [cx - hw, cy + h]]),
    right: pts([[cx, cy + hh], [cx + hw, cy], [cx + hw, cy + h], [cx, cy + hh + h]]),
    leftFace: `matrix(0.866 0.5 0 1 ${(cx - hw).toFixed(1)} ${cy})`,
    rightFace: `matrix(0.866 -0.5 0 1 ${cx} ${cy + hh})`
  }
}))

const links = computed(() => centers.slice(0, -1).map(([ax, ay], i) => {
  const [bx, by] = centers[i + 1]
  const x1 = ax + hw, y1 = ay + h / 2, x2 = bx - hw, y2 = by + h / 2
  const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI
  return `translate(${((x1 + x2) / 2).toFixed(1)} ${((y1 + y2) / 2).toFixed(1)}) rotate(${angle.toFixed(1)})`
}))

const last = centers[centers.length - 1]
const pulse = pts([[last[0], last[1] - hh], [last[0] + hw, last[1]], [last[0], last[1] + hh], [last[0] - hw, last[1]]])
const pill = `translate(${last[0] - 40} ${last[1] - hh - 46})`
const label = chain.map(b => `${b.year} ${b.company} ${b.role}`).join(', ')
</script>

<template>
  <section class="hero">
    <div class="wrap">
      <div>
        <span class="status"><i></i>Open to remote roles</span>
        <h1>I build and test the systems that move crypto.</h1>
        <p class="lede">
          I'm {{ profile.name }}, a blockchain developer and exchange QA engineer with <b>6+ years in crypto</b>.
          I write smart contracts, test exchanges end to end, design trading logic, and build the dashboards
          teams use to run the business.
        </p>
        <div class="cta">
          <a class="btn acc" href="#work">See my work</a>
          <a class="btn ghost" href="#contact">Get in touch</a>
        </div>
        <div class="who">
          <span>Based in <b>{{ profile.location }}</b></span>
          <span>Currently <b>{{ profile.role }}</b></span>
        </div>
      </div>
      <div>
        <svg class="chain" viewBox="0 20 640 440" role="img" :aria-label="`Career as a chain of blocks: ${label}`">
          <g v-for="b in blocks" :key="b.year" class="cube" :class="{ now: b.now }" :style="{ '--d': b.delay }">
            <polygon class="f-top" :points="b.top" />
            <polygon class="f-lid" :points="b.lid" />
            <polygon class="f-left" :points="b.left" />
            <polygon class="f-right" :points="b.right" />
            <g :transform="b.leftFace">
              <text class="t-yr" x="10" y="38">{{ b.year }}</text>
              <text class="t-co" x="11" y="60">{{ b.company }}</text>
            </g>
            <g :transform="b.rightFace">
              <text class="t-role" x="9" y="40">{{ b.role }}</text>
            </g>
          </g>
          <g v-for="(t, i) in links" :key="i" class="link" :transform="t">
            <rect x="-26" y="-7" width="30" height="14" rx="7" />
            <rect x="-4" y="-7" width="30" height="14" rx="7" />
          </g>
          <polygon class="pulse" :points="pulse" />
          <g class="pill" :transform="pill">
            <rect width="80" height="26" rx="13" />
            <circle cx="16" cy="13" r="4" />
            <text x="27" y="17.5">Now</text>
          </g>
        </svg>
      </div>
    </div>
  </section>
</template>

<style>
.hero{padding:clamp(48px,7vw,96px) 0 clamp(40px,5vw,72px)}
.hero .wrap{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:40px;align-items:center}
.status{display:inline-flex;align-items:center;gap:10px;background:var(--card);border:1px solid var(--line);border-radius:999px;padding:6px 14px 6px 10px;font-size:14px;font-weight:500;color:var(--soft)}
.status i{width:10px;height:10px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 25%,transparent)}
h1{font-size:clamp(40px,5.6vw,72px);line-height:1.02;margin:22px 0 0}
.lede{font-size:clamp(17px,1.6vw,20px);color:var(--soft);max-width:54ch;margin:22px 0 30px}
.lede b{color:var(--ink);font-weight:600}
.cta{display:flex;gap:12px;flex-wrap:wrap}
.who{margin-top:34px;display:flex;gap:12px 28px;flex-wrap:wrap;font-size:15px;color:var(--soft)}
.who b{color:var(--ink);font-weight:600}
.chain{width:108%;height:auto;overflow:visible;display:block}
.cube polygon{stroke:var(--c-stroke);stroke-width:1.6;stroke-linejoin:round}
.f-top{fill:var(--c-top)}.f-left{fill:var(--c-left)}.f-right{fill:var(--c-right)}
.f-lid{fill:none;stroke-dasharray:3 4;opacity:.5}
.cube.now .f-top{fill:#d6e0ff}.cube.now .f-left{fill:var(--accent)}.cube.now .f-right{fill:#1a3fd1}.cube.now polygon{stroke:#06222e}
.t-yr{font:700 30px "Space Grotesk";fill:var(--ink)}.t-co{font:600 13px Inter;fill:var(--ink)}.t-role{font:600 12px Inter;fill:var(--ink)}
.cube.now text{fill:#fff}
.link rect{fill:none;stroke:var(--accent);stroke-width:4}
.pill rect{fill:var(--ink)}.pill circle{fill:var(--accent)}.pill text{font:600 13px Inter;fill:var(--bg)}
.pulse{fill:none;stroke:var(--accent);stroke-width:2;transform-box:fill-box;transform-origin:center;opacity:0;animation:pulse 2.4s 1.3s ease-out 2}
.cube{opacity:0;animation:drop .6s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:var(--d)}
.link,.pill{opacity:0;animation:fade .4s .9s forwards}
@keyframes drop{from{opacity:0;transform:translateY(-28px)}to{opacity:1;transform:none}}
@keyframes fade{to{opacity:1}}
@keyframes pulse{0%{opacity:.9;transform:scale(1)}100%{opacity:0;transform:scale(1.5)}}
@media (prefers-reduced-motion:reduce){.cube,.link,.pill{opacity:1}}
@media (max-width:900px){.hero .wrap{grid-template-columns:1fr;gap:8px}.chain{width:100%;max-width:560px;margin:0 auto}}
</style>
