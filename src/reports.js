// Fictional weekly counts for the interactive reconstructions. No client records.
// Aggregate numerators and denominators separately so rates are volume-weighted.
export const reports = {
  logistics: {
    title: 'Delivery overview', unit: 'shipments', group: 'Department',
    groups: ['North', 'South', 'East', 'West', 'Central', 'Coastal', 'Metro', 'Regional'],
    metrics: [
      { label: 'Delivery success', target: 95, formula: 'Delivered shipments / total shipments' },
      { label: 'Lead time', target: 36, hours: true, lower: true, formula: 'Total delivery hours / delivered shipments' },
      { label: 'Capacity used', target: 85, formula: 'Total shipments / available shipment capacity' }
    ]
  },
  helpdesk: {
    title: 'Helpdesk overview', unit: 'tickets', group: 'Agent',
    groups: ['Agent A', 'Agent B', 'Agent C', 'Agent D', 'Agent E', 'Agent F'],
    metrics: [
      { label: 'SLA met', target: 92, formula: 'Tickets resolved within SLA / resolved tickets' },
      { label: 'First contact', target: 80, formula: 'Tickets resolved on first contact / resolved tickets' },
      { label: 'Reopened', target: 5, lower: true, formula: 'Reopened tickets / resolved tickets' }
    ]
  }
}
const delivery = [90,93,92,96,94,91,93,95,94,98,95,97]
const support = [86,89,93,91,90,94,96,93,89,92,95,94]
export function seriesFor(report, group) {
  return delivery.map((success,w) => {
    let volume=0, delivered=0, hours=0, capacity=0, sla=0, first=0, reopened=0
    reports[report].groups.forEach((name,i)=>{
      if (group && name !== group) return
      const noise = Math.cos(w+i*1.7)*2 + (i-3)*.45
      const count = (report==='logistics'?780:115) + (w*73+i*47)%93
      const done = Math.round(count*Math.min(.999,(success+noise)/100))
      volume += count
      delivered += done
      capacity += Math.ceil(count/(.78+.08*Math.sin(w*.9)+i*.012))
      hours += Math.round(done*(35+(95-success)*1.4+Math.sin(w*3)-noise))
      sla += Math.round(count*(support[w]+noise)/100)
      first += Math.round(count*(78+5*Math.sin(w+1)+noise*2)/100)
      reopened += Math.round(count*(6+2*Math.cos(w*2)-noise*.6)/100)
    })
    const values = report==='logistics'
      ? [100*delivered/volume,hours/delivered,100*volume/capacity]
      : [100*sla/volume,100*first/volume,100*reopened/volume]
    return { volume, values: values.map(n=>Math.round(n*10)/10) }
  })
}
