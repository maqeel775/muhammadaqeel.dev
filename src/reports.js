import data from './metrics.json' with { type: 'json' }

const shortDates = ['7 Mar','14 Mar','21 Mar','28 Mar','4 Apr','11 Apr','18 Apr','25 Apr','2 May','9 May','16 May','23 May']
export const reports = {
  logistics: {
    title:'Shipment analytics', group:'Transport', unit:'shipments', all:'All modes',
    period:'Jan – Dec 2014', interval:'Scheduled month',
    labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    metrics:['Shipments','On time','Late deliveries'], start:1,
    groups:Object.keys(data.logistics),
    note:'One shipment per ASN/DN, grouped by scheduled month. On time means arrival on or before the scheduled date. Records with inconsistent dates or modes are excluded.',
    source:'USAID · SCMS Delivery History', url:'https://github.com/Tanzil-Ali-Rizvi/supply-chain-shipment-analyzer/tree/main/data/raw'
  },
  helpdesk: {
    title:'Incident analytics', group:'Priority', unit:'tickets', all:'All priorities',
    period:'7 Mar – 29 May 2016', interval:'Week opened', labels:shortDates,
    metrics:['Tickets','Reopened','Reassigned'], start:0,
    groups:Object.keys(data.helpdesk),
    note:'Each closed incident counts once, grouped by opening week and final priority. Reopened and reassigned rates count tickets with at least one such event.',
    source:'UCI · Incident Management Process Enriched Event Log', url:'https://doi.org/10.24432/C57S4H'
  }
}
export function combine(rows){
  return rows.reduce((a,row)=>a.map((v,i)=>v+row[i]),[0,0,0])
}
export function seriesFor(type, group=''){
  if(group) return data[type][group]
  return reports[type].labels.map((_,i)=>combine(Object.values(data[type]).map(rows=>rows[i])))
}
export function metricsFor(type, row){
  const [volume, count, extra]=row
  const rate = n=>volume?100*n/volume:null
  return [volume,rate(count),type==='logistics'?extra:rate(extra)]
}
export function display(type, i, value){
  if(value===null) return '—'
  return (i===1 || (type==='helpdesk' && i===2)) ? value.toFixed(1)+'%' : value.toLocaleString('en-US')
}
