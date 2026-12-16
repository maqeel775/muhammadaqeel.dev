import { test } from 'node:test'
import assert from 'node:assert/strict'
import { projects } from '../src/data.js'
import { reports, seriesFor } from '../src/reports.js'

test('case study links are unique and both reports are available', () => {
  assert.equal(new Set(projects.map(project => project.id)).size, projects.length)
  for (const id of Object.keys(reports)) {
    assert.ok(projects.find(project => project.id === id && project.report === id))
  }
})

for (const [id, report] of Object.entries(reports)) {
  test(id + ' weekly totals reconcile across the groups', () => {
    const totals = seriesFor(id)
    const groups = report.groups.map(group => seriesFor(id, group))
    assert.equal(totals.length, 12)
    for (const [week, total] of totals.entries()) {
      assert.equal(total.volume, groups.reduce((sum, rows) => sum + rows[week].volume, 0))
      for (const row of [total, ...groups.map(rows => rows[week])]) {
        assert.equal(row.values.length, report.metrics.length)
        for (const [index, n] of row.values.entries()) {
          assert.ok(Number.isFinite(n) && n >= 0)
          if (!report.metrics[index].hours) assert.ok(n <= 100)
        }
      }
    }
  })
}
