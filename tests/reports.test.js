import { test } from 'node:test'
import assert from 'node:assert/strict'
import { projects } from '../src/data.js'
import { reports, seriesFor, metricsFor, combine, display } from '../src/reports.js'

test('case study links are unique and both reports are available', () => {
  assert.equal(new Set(projects.map(project => project.id)).size, projects.length)
  for (const id of Object.keys(reports)) {
    assert.ok(projects.find(project => project.id === id && project.report === id))
  }
})
test('2014 shipment counts reconcile, including transport modes with no observations',()=>{
  assert.deepEqual(combine(seriesFor('logistics')), [908,748,160])
  for(const mode of reports.logistics.groups){
    for(const [count,early,late] of seriesFor('logistics',mode)) assert.equal(count,early+late)
  }
  const missing=metricsFor('logistics',seriesFor('logistics','Ocean')[0])
  assert.deepEqual(missing,[0,null,0])
  assert.equal(display('logistics',1,missing[1]),'—')
})
test('weekly incidents and weighted rates agree with UCI totals for the selected dates',()=>{
  const totals=combine(seriesFor('helpdesk'))
  assert.deepEqual(totals,[22114,244,10105])
  const metrics=metricsFor('helpdesk',totals)
  assert.equal(display('helpdesk',1,metrics[1]),'1.1%')
  assert.equal(display('helpdesk',2,metrics[2]),'45.7%')
})
