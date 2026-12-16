<script setup>
import { computed, ref } from 'vue'
import contract from '../examples/Collection.sol?raw'
import test from '../examples/mint.spec.cjs?raw'
import Icon from './Icon.vue'
defineProps({expanded:Boolean})
const files=[
  {name:'Collection.sol', language:'Solidity', text:contract},
  {name:'mint.spec.cjs', language:'JavaScript', text:test}
]
const active=ref(0)
const keywords=['pragma','solidity','import','from','contract','is','constructor','function','public','external','onlyOwner','const','require','async','await']
const types=['address','uint256','ERC721','Ownable','Collection']
function color(word){
  if(word.startsWith('//'))return 'comment'
  if(word.startsWith('"'))return 'string'
  if(keywords.includes(word))return 'keyword'
  if(types.includes(word))return 'type'
  if(['mint','_safeMint','expect','totalSupply','ownerOf','describe','it'].includes(word))return 'func'
}
const lines=computed(()=>files[active.value].text.trimEnd().split('\n').map(
  line=>line.match(/\/\/.*|"[^"]*"|\w+|[^\w"]/g)||[]
))
</script>
<template>
  <div class="example" :class="{expanded}">
    <p v-if="expanded">Code walkthrough · Owner-only NFT minting with OpenZeppelin 5 and a Hardhat 2 test. This example illustrates the access control pattern using a standalone contract.</p>
    <div class="editor">
      <div class="filebar">
        <component :is="expanded?'button':'span'" v-for="(f,i) in files" :key="f.name" :aria-pressed="active===i" @click="active=i"><Icon :name="i?'qa':'blocks'"/>{{f.name}}</component>
      </div>
      <div class="source-code" :tabindex="expanded?0:undefined">
        <code v-for="(line,n) in lines" :key="n"><i aria-hidden="true">{{n+1}}</i><span v-for="(token,j) in line" :key="j" :class="color(token)">{{token}}</span></code>
      </div>
      <div class="statusbar"><span>contracts / {{files[active].name}}</span><span>UTF-8 &nbsp; {{files[active].language}}</span></div>
    </div>
  </div>
</template>
<style scoped>
.example{width:87%;color:#d0dbea}
.expanded{width:100%}
p{font-size:14px;color:var(--muted);margin-bottom:14px}
.editor{background:#10151e;box-shadow:0 10px 32px #0007;border-radius:.8em;overflow:hidden;font:1.59cqw/1.5 var(--mono);border:1px solid #ffffff18}
.expanded .editor{font-size:clamp(12px,1.4vw,14px)}
.filebar,.filebar>*,.statusbar{display:flex;align-items:center}
.filebar{background:#171d29;border-bottom:1px solid #ffffff0e}
.filebar>*{font:inherit;padding:.77em 1.25em;gap:.6em;color:#b5c2d2;border-top:2px solid transparent}
.filebar>[aria-pressed=true]{color:#fff;border-color:#aa91ff;background:#10151e}
.filebar .icon{width:1.15em;height:1.15em;color:#9e91ff}
.filebar :nth-child(2) .icon{color:#65dfbc}
.source-code{padding:.95em 0;overflow:auto}
code{display:block;white-space:pre;font:inherit}
i{color:#808ba1;display:inline-block;width:4.2em;text-align:right;padding-right:1.5em;font-style:normal;user-select:none}
.keyword{color:#ce9bff}.type{color:#6bd7f0}.comment{color:#8895aa}.func{color:#ffcb85}.string{color:#8ddab0}
.statusbar{font-size:.89em;background:#22293c;color:#bccce4;justify-content:space-between;padding:.5em 1.5em}
@media(max-width:700px){
  .expanded code{position:relative;white-space:pre-wrap;overflow-wrap:anywhere;padding:0 .8em 0 3.1em;min-height:1.5em}
  .expanded i{position:absolute;left:0;width:3em;padding-right:.8em}
  .expanded .statusbar{padding:.65em .8em;font-size:.78em}
  .expanded .filebar>*{padding:.9em .65em;font-size:.95em}
}
</style>
