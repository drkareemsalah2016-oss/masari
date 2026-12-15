const arDigits=value=>String(value).replace(/\d/g,digit=>'٠١٢٣٤٥٦٧٨٩'[digit]);
export const PLAN_VERSION = 'six-month-no-pro-v1';
export const DEFAULT_WEEKS = 26;
export const DAY_NAMES = ['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];
export const DAY_ORDER = [1,2,3,4,5,6,0];
export const DEFAULT_SCHEDULE = [4,1,1,1,1,1,4];
export const PROJECT_STAGES = ['تحديد البيانات والمخرجات','تنفيذ النموذج واختباره','توثيق النتائج'];
export const COURSES = [
 {
  "id": "python",
  "title": "Python العامة · الزيرو",
  "category": "البرمجة وGIS",
  "icon": "code",
  "start": 1,
  "duration": 7,
  "count": 152,
  "path": "F:\\كريم\\دوات\\برمجة\\Mastering_Python_Videos",
  "description": "أساسيات البرمجة، مع تطبيق المفاهيم وكتابة الأمثلة بنفسك."
 },
 {
  "id": "python-gis",
  "title": "Python GIS · ArcPy",
  "category": "البرمجة وGIS",
  "icon": "map",
  "start": 1,
  "duration": 7,
  "sessions": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   12,
   13,
   14,
   15,
   16,
   17,
   18,
   19,
   22
  ],
  "path": "F:\\كريم\\دوات\\Python\\الفديوهات",
  "description": "معالجة البيانات المكانية وأتمتة خطوات عملك باستخدام ArcPy."
 },
 {
  "id": "hydrology-b7",
  "title": "دبلومة الدراسات الهيدرولوجية والهيدروليكية (HY)",
  "category": "الهيدرولوجيا",
  "icon": "water",
  "start": 8,
  "duration": 5,
  "count": 17,
  "path": "F:\\كريم\\م محمد خليفة\\HY",
  "description": "دراسة متكاملة تشمل الأمطار والأحواض ونمذجة السيول ومنشآت الحماية، مع إعداد التقارير والرسومات.",
  "topics": [
   "تحليل الأمطار (Rainfall Analysis)",
   "استخراج المجاري وأحواض التصريف",
   "تقدير ونمذجة التصريف",
   "نمذجة السيول ثنائية الأبعاد (2D)",
   "تصميم منشآت الحماية من السيول",
   "شبكات تصريف مياه الأمطار",
   "إعداد التقرير الهيدرولوجي",
   "إعداد الرسومات الهيدرولوجية والهيدروليكية"
  ]
 },
 {
  "id": "hydrology-engisoft",
  "title": "هيدرولوجي إنجي سوفت — Hydrology Diploma B4",
  "category": "الهيدرولوجيا",
  "icon": "water",
  "start": 13,
  "duration": 3,
  "count": 15,
  "path": "F:\\كريم\\م محمد خليفة\\دورة هيدرولوجي انجي سوفت",
  "description": "دبلومة إنجي سوفت من دراسات المناخ والمورفولوجيا وحسابات الجريان إلى النمذجة والتصميم ومستندات الطرح.",
  "unitKind": "session",
  "topics": [
   "الدراسة المناخية (Meteorological Study)",
   "الدراسة المورفولوجية (Morphological Study)",
   "حسابات الجريان السطحي (Runoff Calculations)",
   "نمذجة المياه السطحية (Surface Water Modelling)",
   "تصريف مياه الأمطار (Storm Drainage)",
   "منهجية التصميم (Design Methodology)",
   "إعداد مستندات الطرح (Preparing Tender Documents)"
  ]
 },
 {
  "id": "hec-ras",
  "title": "HEC-RAS 2D",
  "category": "الهيدرولوجيا",
  "icon": "water",
  "start": 16,
  "duration": 2,
  "count": 6,
  "path": "F:\\كريم\\م محمد خليفة\\HEC-RAS\\HEC-RAS\\Udemy - Revolutionize 2D Flood Simulation Dive into HEC-RAS 2D 2024-10",
  "description": "ستة أقسام عن محاكاة الفيضانات 2D، وربط 1D و2D، وخشونة Manning، وانهيار السدود، والتدفقات الطينية والحطامية.",
  "unitKind": "section",
  "modules": [
   "محاكاة فيضان مجرى نهر (2D)",
   "ربط نموذجَي 1D و2D",
   "إعداد خريطة خشونة Manning",
   "نمذجة انهيار السدود (2D Dam Break)",
   "محاكاة التدفقات الطينية والحطامية",
   "محاكاة الفيضان باستخدام الأمطار"
  ],
  "topics": [
   "محاكاة فيضان مجرى نهر (2D)",
   "ربط نموذجَي 1D و2D",
   "إعداد خريطة خشونة Manning",
   "نمذجة انهيار السدود (2D Dam Break)",
   "محاكاة التدفقات الطينية والحطامية",
   "محاكاة الفيضان باستخدام الأمطار"
  ]
 },
 {
  "id": "stormcad",
  "title": "StormCAD",
  "category": "شبكات البنية التحتية",
  "icon": "network",
  "start": 18,
  "duration": 1,
  "count": 4,
  "path": "F:\\كريم\\م محمد خليفة\\StormCad",
  "description": "تطبيق تصميم شبكات تصريف مياه الأمطار ومراجعة النموذج."
 },
 {
  "id": "watergems",
  "title": "WaterGEMS",
  "category": "شبكات البنية التحتية",
  "icon": "network",
  "start": 19,
  "duration": 2,
  "count": 10,
  "path": "F:\\كريم\\م محمد خليفة\\تصميم شبكات",
  "description": "فهم نموذج شبكة المياه وإعداد المدخلات وتحليل المخرجات."
 },
 {
  "id": "sewergems",
  "title": "SewerGEMS",
  "category": "شبكات البنية التحتية",
  "icon": "network",
  "start": 21,
  "duration": 1,
  "count": 5,
  "path": "F:\\كريم\\م محمد خليفة\\سيورجمس",
  "description": "تطبيقات شبكات الصرف وفحص الاتصال ونتائج التحليل."
 },
 {
  "id": "shop-drawing",
  "title": "Shop Drawing",
  "category": "شبكات البنية التحتية",
  "icon": "layers",
  "start": 22,
  "duration": 1,
  "count": 3,
  "path": "F:\\كريم\\م محمد خليفة\\شوب دروين",
  "description": "تحويل نتائج الدراسة إلى مخرجات ورسومات واضحة قابلة للمراجعة."
 },
 {
  "id": "javascript",
  "title": "JavaScript",
  "category": "البرمجة المتقدمة",
  "icon": "code",
  "start": 23,
  "duration": 2,
  "count": 65,
  "path": "F:\\كريم\\دوات\\برمجة",
  "description": "أساسيات JavaScript لبناء واجهات وأدوات تفاعلية."
 },
 {
  "id": "gee",
  "title": "Google Earth Engine",
  "category": "البرمجة المتقدمة",
  "icon": "globe",
  "start": 25,
  "duration": 1,
  "count": 0,
  "description": "تطبيق ما تعلمته على تحليل بيانات مكانية داخل Earth Engine.",
  "proposed": true
 },
 {
  "id": "capstone",
  "title": "المشروع النهائي",
  "category": "البرمجة المتقدمة",
  "icon": "flag",
  "start": 26,
  "duration": 1,
  "count": 0,
  "description": "مشروع يجمع البرمجة وGIS والهيدرولوجيا، مع توثيق ونتائج قابلة للمراجعة.",
  "proposed": true
 }
];

// Retained only to preserve completion on weeks whose content did not change.
const LEGACY_CATALOG_V1 = [{"id":"python","start":1,"duration":6,"count":152},{"id":"python-gis","start":1,"duration":6,"sessions":[1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,17,18,19,22]},{"id":"arcpy-project","start":7,"duration":1,"count":0},{"id":"hydrology-b7","start":8,"duration":4,"count":17},{"id":"hydrology-engisoft","start":12,"duration":2,"count":15},{"id":"hydrology-folder","start":14,"duration":2,"count":54},{"id":"hec-ras","start":16,"duration":1,"count":5},{"id":"flood-project","start":17,"duration":1,"count":0},{"id":"stormcad","start":18,"duration":1,"count":4},{"id":"watergems","start":19,"duration":2,"count":10},{"id":"sewergems","start":21,"duration":1,"count":5},{"id":"shop-drawing","start":22,"duration":1,"count":3},{"id":"javascript","start":23,"duration":2,"count":65},{"id":"gee","start":25,"duration":1,"count":0},{"id":"capstone","start":26,"duration":1,"count":0}];

export const DEFAULT_COURSE_ORDER=COURSES.map(c=>c.id);
export const RECOMMENDED_COURSE_ORDER=['python','python-gis','hydrology-engisoft','hydrology-b7','hec-ras','stormcad','watergems','sewergems','shop-drawing','javascript','gee','capstone'];
export function validSchedule(value){return Array.isArray(value)&&value.length===7&&value.every(h=>Number.isFinite(h)&&h>=0&&h<=24&&Number.isInteger(h*2))&&value.some(h=>h>0)}
export function studyDays(schedule){return DAY_ORDER.filter(day=>schedule[day]>0)}
export function weeklyHours(schedule){return schedule.reduce((sum,h)=>sum+h,0)}
export function normaliseOrder(order,ids=DEFAULT_COURSE_ORDER){const allowed=new Set(ids),seen=new Set(),result=[];for(const id of [...(Array.isArray(order)?order:[]),...ids])if(allowed.has(id)&&!seen.has(id)){seen.add(id);result.push(id)}return result}
export function editableCatalog(extras=[],options={}){
 const extra=extras.filter(c=>c&&String(c.title||'').trim()).map((c,i)=>({...c,id:c.id||'extra-'+i,category:c.category||'دورات إضافية',icon:c.icon||'book',extension:true,description:c.description||'دورة أضفتها إلى مسارك.'}));
 const edits=options.courseEdits||{},hidden=new Set(options.hiddenCourseIds||[]);
 const catalog=[...COURSES,...extra].map(original=>{
  const change=edits[original.id]||{},course={...original};
  for(const key of ['title','category','icon','path','description','duration','count','topics','modules','sessions','proposed','extension','unitKind'])if(Object.hasOwn(change,key))course[key]=change[key];
  course.title=String(course.title||original.title).trim().slice(0,100);course.duration=Number.isInteger(Number(course.duration))&&Number(course.duration)>=1&&Number(course.duration)<=52?Number(course.duration):1;
  course.count=Number.isInteger(Number(course.count))&&Number(course.count)>=0&&Number(course.count)<=999?Number(course.count):0;
  for(const key of ['topics','modules']){if(Array.isArray(course[key]))course[key]=course[key].map(String).map(x=>x.trim()).filter(Boolean).slice(0,100);if(!course[key]?.length)delete course[key]}
  if(Array.isArray(course.sessions)){course.sessions=[...new Set(course.sessions.map(Number).filter(n=>Number.isInteger(n)&&n>=1&&n<=9999))];if(!course.sessions.length)delete course.sessions}
  if(course.modules)course.count=course.modules.length;else if(course.sessions)course.count=course.sessions.length;
  course.proposed=!!course.proposed;course.extension=!!course.extension;course.deleted=hidden.has(course.id);return course;
 });
 const order=normaliseOrder(options.courseOrder,catalog.map(c=>c.id)),rank=new Map(order.map((id,i)=>[id,i]));
 return catalog.sort((a,b)=>Number(a.extension)-Number(b.extension)||rank.get(a.id)-rank.get(b.id));
}
function groupsFor(catalog,parallel){const groups=[];for(let i=0;i<catalog.length;i++){const course=catalog[i],next=catalog[i+1];if(parallel&&next&&new Set([course.id,next.id]).size===2&&['python','python-gis'].includes(course.id)&&['python','python-gis'].includes(next.id)){groups.push([course,next]);i++}else groups.push([course])}return groups}
function basisFor(catalog,parallel){const core=catalog.filter(c=>!c.deleted&&!c.extension),extra=catalog.filter(c=>!c.deleted&&c.extension);return JSON.stringify([groupsFor(core,parallel).map(group=>group.map(c=>[c.id,c.duration,c.count,c.sessions||null,c.modules||null])),extra.map(c=>[c.id,c.duration,c.count,c.sessions||null,c.modules||null])])}
function hash(value){let result=14695981039346656037n;for(const char of value){result^=BigInt(char.codePointAt(0));result=BigInt.asUintN(64,result*1099511628211n)}return result.toString(36)}
function weeklyWork(course,index,duration){
 const all=course.modules?course.modules.map((_,i)=>i+1):course.sessions||Array.from({length:course.count||0},(_,i)=>i+1),first=Math.floor(index*all.length/duration),end=Math.floor((index+1)*all.length/duration),units=all.slice(first,end);let range;
 if(all.length)range=!units.length?'مراجعة وتطبيق':course.modules?units.map(unit=>course.modules[unit-1]).join('؛ '):course.sessions?(units.length>1?'الجلسات ':'الجلسة ')+units.map(arDigits).join('، '):(course.unitKind==='session'?'الجلسات ':'الدروس ')+arDigits(units[0])+(units.length>1?' – '+arDigits(units.at(-1)):'');
 else{const from=Math.floor(index*3/duration),to=Math.max(from+1,Math.floor((index+1)*3/duration));range=PROJECT_STAGES.slice(from,to).join('؛ ')}
 return {courseId:course.id,title:course.title,category:course.category,icon:course.icon,path:course.path,pathLabel:course.pathLabel,range,units,moduleTitles:course.modules?units.map(unit=>course.modules[unit-1]):null,isProject:!all.length,proposed:!!course.proposed};
}
export function buildPlan(duration=DEFAULT_WEEKS,extras=[],options={}){
 const parsed=Number(duration),baseWeeks=Number.isInteger(parsed)&&parsed>=1&&parsed<=156?parsed:DEFAULT_WEEKS,catalog=editableCatalog(extras,options),parallel=options.parallelPython!==false,core=catalog.filter(c=>!c.deleted&&!c.extension),extensions=catalog.filter(c=>!c.deleted&&c.extension),groups=groupsFor(core,parallel),weight=groups.reduce((sum,g)=>sum+Math.max(...g.map(c=>c.duration)),0),courses=[];
 let accumulated=0;
 for(const group of groups){const groupWeight=Math.max(...group.map(c=>c.duration));for(const c of group){const start=Math.floor(accumulated*baseWeeks/weight)+1,end=Math.max(start,Math.floor((accumulated+c.duration)*baseWeeks/weight));courses.push({...c,start,duration:end-start+1})}accumulated+=groupWeight}
 const scheduledBaseWeeks=core.length?baseWeeks:0;let next=scheduledBaseWeeks+1;
 for(const course of extensions){courses.push({...course,start:next});next+=course.duration}
 const totalWeeks=next-1,weeks=Array.from({length:totalWeeks+1},()=>[]);
 for(const course of courses)for(let j=0;j<course.duration;j++)weeks[course.start+j].push(weeklyWork(course,j,course.duration));
 const coreBasis=basisFor(catalog.filter(c=>!c.extension),parallel),baseline=basisFor(editableCatalog([]),true),layoutKey=coreBasis===baseline?'':'layout-'+hash(coreBasis),extraWeekScopes={};
 const defaultExtensions=editableCatalog(extras).filter(c=>c.extension),defaultWeeks=new Map();let originalNext=baseWeeks+1;
 for(const c of defaultExtensions){for(let j=0;j<c.duration;j++)defaultWeeks.set(originalNext+j,[weeklyWork(c,j,c.duration)]);originalNext+=c.duration}
 const signature=items=>JSON.stringify(items.map(i=>[i.courseId,i.units,i.moduleTitles,i.isProject]));
 for(let w=scheduledBaseWeeks+1;w<=totalWeeks;w++){const value=signature(weeks[w]);extraWeekScopes[w]=value===signature(defaultWeeks.get(w)||[])?'':'extra-'+hash(value)}
 return {baseWeeks,scheduledBaseWeeks,totalWeeks,courses,weeks,layoutKey,extraWeekScopes};
}
function legacyPlan(duration){const weeks=Array.from({length:duration+1},()=>[]);for(const c of LEGACY_CATALOG_V1){const start=Math.floor((c.start-1)*duration/26)+1,end=Math.max(start,Math.floor((c.start+c.duration-1)*duration/26));for(let j=0;j<=end-start;j++)weeks[start+j].push(weeklyWork(c,j,end-start+1))}return weeks}
const changedWeekCache=new Map();
function changedWeeks(duration){if(!changedWeekCache.has(duration)){const before=legacyPlan(duration),after=buildPlan(duration),changed=new Set(),signature=items=>JSON.stringify(items.map(i=>[i.courseId,i.units,i.moduleTitles,i.isProject]));for(let w=1;w<=duration;w++)if(signature(before[w])!==signature(after.weeks[w]))changed.add(w);changedWeekCache.set(duration,changed)}return changedWeekCache.get(duration)}
export function taskKey(duration,week,day,layoutKey=''){const scope=layoutKey?PLAN_VERSION+':'+layoutKey:changedWeeks(duration).has(week)?PLAN_VERSION+':catalog-v2':PLAN_VERSION;return `${scope}:${duration}:${week}:${day}`}
export function noteKey(duration,week,layoutKey=''){return `${PLAN_VERSION}${layoutKey?':'+layoutKey:''}:${duration}:${week}`}
export function progressScope(plan,week){return week>(plan.scheduledBaseWeeks??plan.baseWeeks)?plan.extraWeekScopes?.[week]||'':plan.layoutKey}
export function scoreWeek(state,plan,week,schedule){return studyDays(schedule).reduce((sum,day)=>sum+Number(!!state.tasks[taskKey(plan.baseWeeks,week,day,progressScope(plan,week))]),0)}
export function planStats(state,plan,schedule){const days=studyDays(schedule).length,total=days*plan.totalWeeks;let completed=0;for(let w=1;w<=plan.totalWeeks;w++)completed+=scoreWeek(state,plan,w,schedule);return {days,total,completed,percent:total?Math.round(completed/total*100):0,hours:weeklyHours(schedule)}}
export function nextWeek(state,plan,schedule){for(let w=1;w<=plan.totalWeeks;w++)if(scoreWeek(state,plan,w,schedule)<studyDays(schedule).length)return w;return plan.totalWeeks}
export function dayAssignments(plan,week,schedule){const days=studyDays(schedule),items=plan.weeks[week]||[];if(!items.length||!days.length)return [];return days.map((day,index)=>({day,hours:schedule[day],items:schedule[day]>=3?items:items.length>days.length?items.filter((_,i)=>i%days.length===index):[items[Math.min(items.length-1,Math.floor(index*items.length/days.length))]]}))}
export function monthSections(plan){const titles=['الشهر الأول','الشهر الثاني','الشهر الثالث','الشهر الرابع','الشهر الخامس','الشهر السادس'],end=plan.scheduledBaseWeeks??plan.baseWeeks,bounds=end===26?[0,4,8,13,17,22,26]:Array.from({length:7},(_,i)=>Math.floor(i*end/6)),result=[];for(let i=0;i<6;i++)if(bounds[i+1]>bounds[i])result.push({title:end===26?titles[i]:'المرحلة '+(i+1),start:bounds[i]+1,end:bounds[i+1]});if(plan.totalWeeks>end)result.push({title:'دوراتك الإضافية',start:end+1,end:plan.totalWeeks});return result}
