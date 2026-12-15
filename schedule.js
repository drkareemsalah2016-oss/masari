import {DAY_NAMES,dayAssignments,taskKey,progressScope} from './planner.js';
export function todayISO(){const parts=new Intl.DateTimeFormat('en',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()),get=type=>parts.find(p=>p.type===type).value;return `${get('year')}-${get('month')}-${get('day')}`}
export function validDate(value){return typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&!Number.isNaN(Date.parse(value+'T12:00:00Z'))&&new Date(value+'T12:00:00Z').toISOString().slice(0,10)===value}
export function addDays(value,days){const d=new Date(value+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+days);return d.toISOString().slice(0,10)}
export function dateDay(value){return (new Date(value+'T12:00:00Z').getUTCDay()+1)%7}
export function dateLabel(value,short=false){return new Intl.DateTimeFormat('ar-SA-u-ca-gregory',{day:'numeric',month:short?'short':'long',year:short?undefined:'numeric',timeZone:'Asia/Riyadh'}).format(new Date(value+'T12:00:00Z'))}
export function taskDate(state,plan,week,day){const key=taskKey(plan.baseWeeks,week,day,progressScope(plan,week)),override=state.dateOverrides?.[key];if(validDate(override))return override;const anchor=addDays(validDate(state.startDate)?state.startDate:todayISO(),(week-1)*7),offset=(day-dateDay(anchor)+7)%7;return addDays(anchor,offset)}
export function datedAssignments(state,plan,week,schedule){return dayAssignments(plan,week,schedule).map(item=>{const date=taskDate(state,plan,week,item.day),key=taskKey(plan.baseWeeks,week,item.day,progressScope(plan,week));return {...item,key,date,dateDay:dateDay(date),hours:schedule[dateDay(date)]||item.hours,deferred:!!state.dateOverrides?.[key],done:!!state.tasks[key]}}).sort((a,b)=>a.date.localeCompare(b.date))}
export function allTasks(state,plan,schedule){const result=[];for(let week=1;week<=plan.totalWeeks;week++)for(const item of datedAssignments(state,plan,week,schedule))result.push({...item,week});return result.sort((a,b)=>a.date.localeCompare(b.date)||a.week-b.week||a.day-b.day)}
export function postpone(state,plan,schedule,{week,day=null,days=1,today=todayISO()}){
 const pending=allTasks(state,plan,schedule).filter(item=>!item.done);let selected;
 if(day===null)selected=pending.filter(item=>item.week>=week);else{const index=pending.findIndex(item=>item.week===week&&item.day===day);selected=index<0?[]:pending.slice(index)}
 if(!selected.length)return [];
 const anchor=selected[0].date,base=anchor>today?anchor:today,target=addDays(base,Math.max(1,Math.min(365,Number(days)||1))),delta=Math.round((Date.parse(target)-Date.parse(anchor))/86400000),chosen=new Set(selected.map(item=>item.key)),blocked=new Set(pending.filter(item=>!chosen.has(item.key)).map(item=>item.date)),changes=[];
 state.dateOverrides??={};let previous='';
 for(const item of selected){let desired=addDays(item.date,delta);if(previous&&desired<=previous)desired=addDays(previous,1);for(let safety=0;safety<4000&&(schedule[dateDay(desired)]<=0||blocked.has(desired));safety++)desired=addDays(desired,1);if(desired!==item.date){changes.push({key:item.key,before:state.dateOverrides[item.key]??null,after:desired});state.dateOverrides[item.key]=desired}previous=desired}
 return changes;
}
export function undoPostpone(state,changes){for(const change of changes)if(state.dateOverrides?.[change.key]===change.after){if(change.before===null)delete state.dateOverrides[change.key];else state.dateOverrides[change.key]=change.before}}
