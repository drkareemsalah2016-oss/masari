import {PLAN_VERSION,DEFAULT_WEEKS,DAY_NAMES,DAY_ORDER,DEFAULT_SCHEDULE,COURSES,editableCatalog,normaliseOrder,DEFAULT_COURSE_ORDER,RECOMMENDED_COURSE_ORDER,progressScope,validSchedule,studyDays,weeklyHours,taskKey,noteKey,buildPlan,scoreWeek,planStats,nextWeek,dayAssignments,monthSections} from './planner.js';
import {todayISO,validDate,dateLabel,dateDay,datedAssignments,allTasks,postpone,undoPostpone} from './schedule.js';
import {SyncClient} from './sync.js';
import {copyText,isAndroidApp} from './platform.js';

const $=selector=>document.querySelector(selector);
const number=value=>new Intl.NumberFormat('ar-SA',{maximumFractionDigits:1}).format(value);
const escapeHTML=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const hoursLabel=value=>value===1?'ساعة واحدة':value===2?'ساعتان':number(value)+(Number.isInteger(value)&&value>=3&&value<=10?' ساعات':' ساعة');
const weeksLabel=value=>value===1?'أسبوع واحد':value===2?'أسبوعان':number(value)+(value>=3&&value<=10?' أسابيع':' أسبوعًا');
const unitsLabel=(value,sessions=false)=>value===1?(sessions?'جلسة واحدة':'درس واحد'):value===2?(sessions?'جلستان':'درسان'):number(value)+(value>=3&&value<=10?(sessions?' جلسات':' دروس'):(sessions?' جلسة':' درسًا'));
const sectionsLabel=value=>value===1?'قسم واحد':value===2?'قسمان':number(value)+(value>=3&&value<=10?' أقسام':' قسمًا');
const courseCountLabel=value=>value===1?'دورة واحدة':value===2?'دورتان':number(value)+(value>=3&&value<=10?' دورات':' دورة');
const proposalCountLabel=value=>value===1?'تطبيق مقترح':value===2?'تطبيقان مقترحان':number(value)+' تطبيقات مقترحة';
const paths={
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18m-13 4h2m4 0h2"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 book:'<path d="M12 5C8 2 4 3 3 4v15c3-2 6-1 9 1m0-15c4-3 8-2 9-1v15c-3-2-6-1-9 1zm0 0v15"/>',
 route:'<path d="M6 5h9a4 4 0 0 1 0 8H9a4 4 0 0 0 0 8h8"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="21" r="2"/>',
 settings:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="3" fill="currentColor" stroke="none"/><circle cx="16" cy="17" r="3" fill="currentColor" stroke="none"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6l4 2"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 chart:'<path d="M4 19h16M7 15v-4m5 4V5m5 10V8"/>',
 code:'<path d="m8 6-5 6 5 6m8-12 5 6-5 6m-3-14-2 16"/>',
 map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zm6-2v16m6-14v16"/>',
 water:'<path d="M12 3c-3 4-7 8-7 12a7 7 0 0 0 14 0c0-4-4-8-7-12Z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
 network:'<rect x="9" y="3" width="6" height="5" rx="1"/><path d="M12 8v5M5 13h14M5 13v3m14-3v3m-7-3v3"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="9" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/>',
 layers:'<path d="m12 3 10 6-10 6L2 9Zm-9 11 9 5 9-5M3 18l9 5 9-5"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/>',
 flag:'<path d="M5 21V3m0 1c5-4 9 4 14 0v10c-5 4-9-4-14 0"/>',
 note:'<path d="M13 3H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-7"/><path d="m10 14 1-4L19 2l3 3-8 8Z"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
 chevron:'<path d="m6 9 6 6 6-6"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'
};
paths.cloud='<path d="M6 18a4 4 0 0 1-1-8 7 7 0 0 1 13-2 5 5 0 0 1 0 10H6Z"/><path d="m9 13 3 3 4-5"/>';paths.trash='<path d="M3 6h18M9 6V3h6v3m-10 0 1 15h12l1-15M10 10v7m4-7v7"/>';
const icon=name=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.book}</svg>`;
const STORAGE_KEY='masari56v1';
let syncClient=null,syncStatus={connected:false,phase:'disconnected',pending:0},toastUndo=null,orderDraft=[],draggedCourse=null,installPrompt=null;
function readState(){
 let saved={};try{saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}')||{}}catch{}
 if(typeof saved!=='object'||Array.isArray(saved))saved={};
 return completeState(saved);
}
function completeState(saved={}){return {...saved,tasks:saved.tasks&&typeof saved.tasks==='object'?saved.tasks:{},notes:saved.notes&&typeof saved.notes==='object'?saved.notes:{},extra:Array.isArray(saved.extra)?saved.extra:[],courseEdits:saved.courseEdits&&typeof saved.courseEdits==='object'?saved.courseEdits:{},hiddenCourseIds:Array.isArray(saved.hiddenCourseIds)?saved.hiddenCourseIds:[],dateOverrides:saved.dateOverrides&&typeof saved.dateOverrides==='object'?saved.dateOverrides:{},startDate:validDate(saved.startDate)?saved.startDate:todayISO(),parallelPython:saved.parallelPython!==false}}
let state=readState();
if(state.planVersion!==PLAN_VERSION){state.durationWeeks=DEFAULT_WEEKS;state.planVersion=PLAN_VERSION}
let schedule=validSchedule(state.schedule)?state.schedule.slice():DEFAULT_SCHEDULE.slice();
state.schedule=schedule.slice();
let plan=buildPlan(state.durationWeeks,state.extra,state),selectedWeek=nextWeek(state,plan,schedule),view='week',search='',toastTimer;
function save(notify=true){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));if(notify)syncClient?.record(state);return true}catch{showToast('تعذر حفظ التقدم في هذا المتصفح. تحقق من مساحة التخزين.');return false}}
save();
function showToast(message,undo=null){const element=$('#toast'),parent=document.activeElement?.closest('dialog')||Array.from(document.querySelectorAll('dialog[open]')).at(-1)||document.body;if(element.parentNode!==parent)parent.appendChild(element);toastUndo=undo;element.innerHTML='<span>'+escapeHTML(message)+'</span>'+(undo?'<button data-action="undo">تراجع</button>':'');element.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>element.classList.remove('visible'),undo?7000:3200)}
function courseIcon(name){return `<span class="course-icon ${name}">${icon(name)}</span>`}
function folderHTML(course){return course.path?`<details class="folder"><summary>${escapeHTML(course.pathLabel||'مسار الدورة على جهازك')}</summary><div class="path-box"><code>${escapeHTML(course.path)}</code><button type="button" data-copy="${escapeHTML(course.path)}">نسخ</button></div></details>`:''}
function topicsHTML(course){return course.topics?.length?`<details class="course-topics"><summary>محاور الدورة</summary><ul>${course.topics.map(topic=>`<li>${escapeHTML(topic)}</li>`).join('')}</ul></details>`:''}
function navHTML(){const entries=[['week','calendar','هذا الأسبوع'],['courses','book','كل الدورات'],['timeline','route',plan.baseWeeks===26?'مسار ٦ أشهر':'خطة الدراسة']];return entries.map(([id,name,title])=>`<button type="button" class="nav-button ${view===id?'active':''}" data-view="${id}" ${view===id?'aria-current="page"':''}>${icon(name)}<span>${title}</span></button>`).join('')}
function phaseName(week){return [...new Set((plan.weeks[week]||[]).map(item=>item.category))].join(' + ')}
function renderHero(stats){
 const upcoming=nextWeek(state,plan,schedule),completed=stats.total>0&&stats.completed===stats.total;
 const ring=289.03,offset=ring*(1-stats.percent/100);
 $('#hero').innerHTML=`<svg class="hero-topography" viewBox="0 0 650 300" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><g stroke="#b5d8ff" stroke-width="1"><path d="M-20 290C65 205 95 295 159 209S258 82 354 139 493 72 581 97 718-14 710-30"/><path d="M-20 265C65 180 95 270 159 184S258 57 354 114 493 47 581 72 718-39 710-55"/><path d="M-20 240C65 155 95 245 159 159S258 32 354 89 493 22 581 47 718-64 710-80"/><path d="M-20 215C65 130 95 220 159 134S258 7 354 64 493-3 581 22 718-89 710-105"/><path d="M-20 190C65 105 95 195 159 109S258-18 354 39 493-28 581-3"/><path d="M-20 315C65 230 95 320 159 234S258 107 354 164 493 97 581 122 718 11 710-5"/><path d="M-20 340C65 255 95 345 159 259S258 132 354 189 493 122 581 147 718 36 710 20"/><path d="M-20 365C65 280 95 370 159 284S258 157 354 214 493 147 581 172 718 61 710 45"/><path d="M-20 390C65 305 95 395 159 309S258 182 354 239 493 172 581 197 718 86 710 70"/></g></svg><div class="hero-copy"><span class="hero-kicker">${icon('target')} ${plan.baseWeeks===26?'خطة ٦ أشهر · ٢٦ أسبوعًا':'مسارك الشخصي · '+number(plan.baseWeeks)+' أسبوعًا'}</span><h2>خطتك من Python<br>إلى نمذجة السيول</h2><p>أهلًا عبد الكريم، كل أسبوع يقرّبك من تطبيق جديد في عملك. ابدأ من حيث توقفت.</p><div class="hero-actions"><button class="button lime" ${plan.totalWeeks?'data-week="'+upcoming+'"':'data-action="add"'}>${icon(!plan.totalWeeks?'plus':completed?'check':'calendar')}${!plan.totalWeeks?'أضف أول دورة':completed?'اكتملت الخطة':'متابعة الأسبوع '+number(upcoming)}</button><span class="hero-next">المحطة الحالية<br>${escapeHTML(phaseName(upcoming))}</span></div></div><div class="hero-visual"><div class="progress-orbit" role="progressbar" aria-label="إنجاز المسار" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${stats.percent}"><svg viewBox="0 0 110 110"><circle class="orbit-track" cx="55" cy="55" r="46"/><circle class="orbit-fill" cx="55" cy="55" r="46" stroke-dasharray="${ring}" stroke-dashoffset="${offset}"/></svg><div class="orbit-label"><strong>${number(stats.percent)}٪</strong><span>إنجاز المسار</span></div></div></div><span class="hero-small-note">البرمجة · GIS · الهيدرولوجيا</span>`;
}
function renderStats(stats){
 const courseCount=plan.courses.filter(course=>!course.proposed).length,proposedCount=plan.courses.filter(course=>course.proposed).length,endDate=allTasks(state,plan,schedule).at(-1)?.date;
 const data=[['calendar','مدة المسار',number(plan.totalWeeks)+' أسبوعًا',endDate?'حتى '+dateLabel(endDate,true):'أضف دورات إلى خطتك'],['book','الدورات',number(courseCount),proposedCount===2?'وتطبيقان مقترحان للتدريب':proposedCount?number(proposedCount)+' تطبيق مقترح':'دورتا Python معًا في البداية'],['clock','وقت الدراسة',number(stats.hours)+' ساعة','خلال الأسبوع · قابل للتعديل'],['chart','إنجازك حتى الآن',number(stats.percent)+'٪',number(stats.completed)+' يوم دراسة مكتمل']];
 $('#stats').innerHTML=data.map(([name,label,value,detail])=>`<article class="stat-card"><span class="stat-icon">${icon(name)}</span><div><span class="stat-label">${label}</span><strong class="stat-value">${value}</strong><span class="stat-detail">${detail}</span></div></article>`).join('');
}
function dayAction(item,index){
 if(item.hours>=3)return item.items.every(i=>i.isProject)?'وقت ممتد للتنفيذ، واختبار النتائج وتوثيقها.':'مذاكرة مكثفة، ثم تطبيق ما تعلمته على بيانات مشروعك.';
 if(item.items.every(i=>i.isProject))return ['حدد الهدف وجهّز بياناتك.','نفّذ جزءًا واضحًا من التطبيق.','اختبر المدخلات والنتائج.','قارن النتائج وسجّل ملاحظاتك.','وثّق الخطوات واحفظ عملك.','راجع التطبيق وحسّن النتائج.','احفظ نسخة نهائية قابلة للمراجعة.'][index];
 return ['ابدأ بالدروس المحددة وسجّل أهم الأفكار.','أكمل المشاهدة وجرّب المثال بنفسك.','طبّق ما تعلمته على بيانات من عملك.','أكمل الدروس وسجّل ما يحتاج مراجعة.','نفّذ تمرينًا دون الرجوع للشرح.','راجع النتيجة واحفظ نسخة من عملك.','راجع ملاحظاتك وطبّق مثالًا جديدًا.'][index];
}
function renderWeek(stats){
 if(!plan.totalWeeks){$('#view').innerHTML='<section class="empty-state"><h2>ابدأ بإضافة دوراتك</h2><p>يمكنك أيضًا استعادة دورة من إدارة الدورات.</p><button class="button primary" data-action="add">إضافة دورة</button><button class="button secondary" data-action="manage">إدارة الدورات</button></section>';return}
 const score=scoreWeek(state,plan,selectedWeek,schedule),items=plan.weeks[selectedWeek]||[],assignments=datedAssignments(state,plan,selectedWeek,schedule),notes=state.notes[noteKey(plan.baseWeeks,selectedWeek,progressScope(plan,selectedWeek))]||'',today=todayISO();
 const chips=plan.weeks.slice(1).map((_,i)=>{const week=i+1,done=scoreWeek(state,plan,week,schedule)===stats.days;return `<button class="week-chip ${week===selectedWeek?'active':''} ${done?'complete':''}" data-week="${week}" aria-label="الأسبوع ${number(week)}${done?'، مكتمل':''}" ${week===selectedWeek?'aria-current="step"':''}>${number(week)}</button>`}).join('');
 const focus=items.map(item=>`<article class="focus-card">${courseIcon(item.icon)}<div class="focus-content"><span class="eyebrow">${item.proposed?'تطبيق مقترح للأسبوع':item.isProject?'تطبيق هذا الأسبوع':'محتوى هذا الأسبوع'}</span><h3><bdi>${escapeHTML(item.title)}</bdi></h3><div class="lesson-range"><bdi>${escapeHTML(item.range)}</bdi></div>${folderHTML(item)}</div></article>`).join('');
 const days=assignments.map((item,index)=>`<article class="day-card ${item.hours>=3?'intensive':''} ${item.done?'done':''}"><label class="day-top"><span class="day-title">${DAY_NAMES[item.dateDay]}</span><input type="checkbox" class="day-check" data-task-day="${item.day}" ${item.done?'checked':''} aria-label="إكمال يوم ${DAY_NAMES[item.dateDay]} في الأسبوع ${number(selectedWeek)}"></label><div class="day-date">${dateLabel(item.date,true)} ${item.date===today?'<span class="pill">اليوم</span>':item.deferred?'<span class="pill">مؤجل</span>':''}</div><span class="day-hours"><span>${icon('clock')}${hoursLabel(item.hours)}</span>${item.hours>=3?'<span class="pill amber">مكثّف</span>':''}</span><h3>${item.items.map(i=>`<bdi>${escapeHTML(i.title)}</bdi>`).join(' + ')}</h3><p>${dayAction(item,index)}</p>${!item.done?`<button class="day-defer" data-defer-day="${item.day}">${item.date<=today?'تأجيل للغد':'تأجيل يوم'}</button>`:''}</article>`).join('');
 const rest=DAY_ORDER.filter(day=>schedule[day]===0).map(day=>DAY_NAMES[day]),period=assignments.length?dateLabel(assignments[0].date,true)+' – '+dateLabel(assignments.at(-1).date,true):'';
 $('#view').innerHTML=`<div class="section-heading" id="weekHeader"><div><h2>الأسبوع ${number(selectedWeek)} <span class="subtle">من ${number(plan.totalWeeks)}</span></h2><p>${escapeHTML(phaseName(selectedWeek))} · ${period}</p></div><div class="week-controls"><button class="button secondary" data-action="previous" ${selectedWeek===1?'disabled':''}>السابق</button><button class="button secondary" data-action="next" ${selectedWeek===plan.totalWeeks?'disabled':''}>التالي</button><button class="button secondary" data-action="defer-week">تأجيل الأسبوع</button></div></div><div class="week-navigation"><div class="week-scroll" id="weekScroll" aria-label="اختيار الأسبوع">${chips}</div></div><div class="weekly-focus">${focus}</div><div class="section-heading"><div><h2>خطواتك لهذا الأسبوع</h2><p>أنجز مهمة اليوم، أو أجّلها عند انشغالك.</p></div><span class="pill">${number(score)} من ${number(stats.days)} أيام</span></div><div class="day-grid">${days}</div><div class="bottom-grid"><section class="panel"><h3 class="panel-title">${icon('note')}ملاحظات الأسبوع</h3><textarea id="weeklyNotes" class="notes-field" aria-label="ملاحظات الأسبوع" placeholder="ما الذي تعلمته؟ ما الذي تريد تجربته في مشروعك؟">${escapeHTML(notes)}</textarea><div class="notes-meta"><span>كل فكرة تستحق أن تحتفظ بها</span><span id="noteStatus">يُحفظ تلقائيًا</span></div></section><aside class="panel"><h3 class="panel-title">${icon('target')}أسبوعك في لمحة</h3><div class="week-summary"><div class="summary-line"><span>وقت المذاكرة</span><strong>${hoursLabel(stats.hours)}</strong></div><div class="summary-line"><span>أيام الدراسة</span><strong>${number(stats.days)} أيام</strong></div><div class="summary-line"><span>أيام الراحة</span><strong>${rest.length?rest.join('، '):'حسب اختيارك'}</strong></div></div><button class="button ghost" data-action="settings">${icon('settings')}تعديل الأيام والساعات</button></aside></div>`;
 const chip=$('.week-chip.active'),scroll=$('#weekScroll');if(chip&&scroll)scroll.scrollLeft+=chip.getBoundingClientRect().left-scroll.getBoundingClientRect().left-scroll.clientWidth/2+chip.clientWidth/2;
}
function courseCard(course){
 const count=course.modules?.length||course.sessions?.length||course.count||0,end=course.start+course.duration-1;
 return `<article class="course-card"><div class="course-card-top">${courseIcon(course.icon)}<span class="pill">${course.proposed?'تطبيق مقترح':escapeHTML(course.category)}</span></div><h3><bdi>${escapeHTML(course.title)}</bdi></h3><p>${escapeHTML(course.description||'دورة مضافة إلى مسارك.')}</p>${topicsHTML(course)}<div class="course-meta"><span>${icon('book')}${course.unitKind==='section'?sectionsLabel(count):count?unitsLabel(count,!!course.sessions||course.unitKind==='session'):'تطبيق عملي'}</span><span>${icon('calendar')}${weeksLabel(course.duration)}</span></div>${folderHTML(course)}<div class="course-actions"><button class="button secondary" data-week="${course.start}">الأسبوع ${number(course.start)}${end!==course.start?' – '+number(end):''}</button><div><button class="button ghost" data-edit-course="${course.id}">تعديل</button><button class="button ghost danger" data-delete-course="${course.id}">حذف</button></div></div></article>`;
}
function renderCourseGrid(){
 const term=search.trim().toLocaleLowerCase(),courses=plan.courses.filter(course=>(course.title+' '+course.category).toLocaleLowerCase().includes(term));
 const actual=courses.filter(course=>!course.proposed),proposed=courses.filter(course=>course.proposed);
 $('#courseGrid').innerHTML=actual.length?actual.map(courseCard).join(''):proposed.length?'':'<p class="empty-state">لا توجد دورة بهذا الاسم. جرّب كلمة أخرى.</p>';
 $('#proposedGrid').innerHTML=proposed.map(courseCard).join('');$('#proposedSection').hidden=!proposed.length;
 $('#courseCount').textContent=courseCountLabel(actual.length)+(proposed.length?' · '+proposalCountLabel(proposed.length):'');
}
function renderCourses(){
 $('#view').innerHTML=`<div class="section-heading"><div><h2>كل ما ستتعلمه، في مكان واحد</h2><p>عدّل دوراتك أو أضفها أو احذفها، ثم اختر ترتيبها.</p></div><button class="button secondary" data-action="manage">إدارة وترتيب الدورات</button></div><div class="course-toolbar"><label class="search-field">${icon('search')}<input id="courseSearch" type="search" aria-label="البحث في الدورات" placeholder="ابحث عن دورة أو مجال…" value="${escapeHTML(search)}"></label><span id="courseCount" class="pill"></span></div><div class="course-grid" id="courseGrid"></div><section id="proposedSection" class="proposed-section"><div class="section-heading"><div><h2>تطبيقات مقترحة</h2><p>بندان للتطبيق بعد الدورات الأساسية.</p></div></div><div id="proposedGrid" class="course-grid"></div></section><p class="info-note">${icon('info')}<span>جلسات Python GIS رقم ١١ و٢٠ و٢١ غير ظاهرة في القائمة الأصلية. الجلسات ١٧ و١٨ و١٩ و٢٢ داخل ملفات RAR؛ راجع النسخ المكررة قبل المشاهدة.</span></p>`;
 renderCourseGrid();
}
function renderTimeline(stats){
 const sections=monthSections(plan);
 const content=sections.map(section=>{
  const weeks=Array.from({length:section.end-section.start+1},(_,i)=>section.start+i),done=weeks.reduce((sum,week)=>sum+scoreWeek(state,plan,week,schedule),0),percent=Math.round(done/(weeks.length*stats.days)*100);
  const categories=[...new Set(weeks.flatMap(week=>(plan.weeks[week]||[]).map(item=>item.category)))].join(' · ');
  const rows=weeks.map(week=>`<button class="timeline-week" data-week="${week}"><span class="timeline-week-label">الأسبوع ${number(week)}</span><span><span class="timeline-week-title">${plan.weeks[week].map(item=>`<bdi>${escapeHTML(item.title)}</bdi>`).join(' + ')}</span><small>${plan.weeks[week].map(item=>`<bdi>${escapeHTML(item.range)}</bdi>`).join(' · ')}</small></span><span class="timeline-score">${number(scoreWeek(state,plan,week,schedule))}/${number(stats.days)}</span></button>`).join('');
  return `<details class="month-card" ${selectedWeek>=section.start&&selectedWeek<=section.end?'open':''}><summary><span class="month-icon">${icon('calendar')}</span><div class="month-title"><h3>${section.title}</h3><p>الأسابيع ${number(section.start)} – ${number(section.end)} · ${escapeHTML(categories)}</p></div><span class="pill">${number(percent)}٪ مكتمل</span><span class="month-toggle">${icon('chevron')}</span></summary><div class="timeline-weeks">${rows}</div></details>`;
 }).join('');
 $('#view').innerHTML=`<div class="section-heading"><div><h2>${plan.baseWeeks===26?'ستة أشهر، ومسار واضح':'مسارك من البداية إلى المشروع'}</h2><p>ابدأ بالأساسيات، ثم طبّقها على أعمال GIS والهيدرولوجيا.</p></div><button class="button secondary" data-action="settings">${icon('settings')}تعديل المدة</button></div><div class="timeline-list">${content}</div>`;
}
function render(){
 const stats=planStats(state,plan,schedule),titles={week:'جدولك الأسبوعي',courses:'الدورات والتطبيقات',timeline:'خطة الدراسة'};
 $('#pageTitle').textContent=titles[view];$('#desktopNav').innerHTML=navHTML();$('#mobileNav').innerHTML=navHTML();
 $('#sidebarDuration').textContent=plan.baseWeeks===26?'خطة من ٦ أشهر · ٢٦ أسبوعًا':number(plan.baseWeeks)+' أسبوعًا حسب وقتك';
 $('#sidebarPercent').textContent=number(stats.percent)+'٪';$('#sidebarBar').style.width=stats.percent+'%';
 renderHero(stats);renderStats(stats);
 if(view==='week')renderWeek(stats);else if(view==='courses')renderCourses();else renderTimeline(stats);
}
function goToWeek(week){selectedWeek=Math.max(1,Math.min(plan.totalWeeks,Number(week)));view='week';render()}
function formSchedule(){const data=new FormData($('#settingsForm'));return DAY_NAMES.map((_,day)=>Number(data.get('day'+day)))}
function updateSummary(){
 const values=formSchedule(),duration=Number($('#durationWeeks').value),extra=plan.totalWeeks-plan.baseWeeks,days=values.filter(h=>h>0).length;
 $('#scheduleSummary').textContent=values.every(Number.isFinite)?'إجمالي الأسبوع: '+hoursLabel(weeklyHours(values))+(Number.isInteger(duration)&&duration>0?' · '+number((duration+extra)*days)+' يوم دراسة خلال '+number(duration+extra)+' أسبوعًا':''):'';
}
function openSettings(){
 $('#durationWeeks').value=plan.baseWeeks;$('#planStartDate').value=state.startDate;
 $('#scheduleFields').innerHTML=DAY_ORDER.map(day=>`<label class="schedule-day"><span>${DAY_NAMES[day]}</span><input aria-label="ساعات ${DAY_NAMES[day]}" name="day${day}" type="number" min="0" max="24" step="0.5" inputmode="decimal" required value="${schedule[day]}"></label>`).join('');
 $('#settingsError').textContent='';updateSummary();$('#settingsDialog').showModal();
}
$('#settingsButton').innerHTML=icon('settings')+'<span>إعدادات الدراسة</span>';
$('#settingsButton').setAttribute('aria-label','إعدادات الدراسة');
$('#addButton').innerHTML=icon('plus')+'<span>إضافة دورة</span>';
$('#addButton').setAttribute('aria-label','إضافة دورة');
document.addEventListener('click',async event=>{
 const close=event.target.closest('[data-close]');if(close){document.getElementById(close.dataset.close).close();return}
 const copy=event.target.closest('[data-copy]');if(copy){try{await copyText(copy.dataset.copy);showToast('تم نسخ مسار الدورة')}catch{showToast('يمكنك تحديد المسار المعروض ونسخه')}return}
 const target=event.target.closest('[data-week]');if(target){goToWeek(target.dataset.week);return}
 const navigation=event.target.closest('[data-view]');if(navigation){event.preventDefault();view=navigation.dataset.view;render();return}
 const action=event.target.closest('[data-action]')?.dataset.action;
 if(action==='settings')openSettings();
 else if(action==='add')openCourse();
 else if(action==='previous')goToWeek(selectedWeek-1);
 else if(action==='next')goToWeek(selectedWeek+1);
});
document.addEventListener('change',event=>{
 if(event.target.matches('[data-task-day]')){const day=Number(event.target.dataset.taskDay);state.tasks[taskKey(plan.baseWeeks,selectedWeek,day,progressScope(plan,selectedWeek))]=event.target.checked;save();render();document.querySelector(`[data-task-day="${day}"]`)?.focus({preventScroll:true})}
});
document.addEventListener('input',event=>{
 if(event.target.id==='weeklyNotes'){state.notes[noteKey(plan.baseWeeks,selectedWeek,progressScope(plan,selectedWeek))]=event.target.value;const saved=save();$('#noteStatus').textContent=saved?'تم الحفظ':'تعذر الحفظ'}
 if(event.target.id==='courseSearch'){search=event.target.value;renderCourseGrid()}
});
$('#settingsForm').addEventListener('input',()=>{$('#settingsError').textContent='';updateSummary()});
$('#settingsForm').addEventListener('submit',event=>{
 event.preventDefault();const values=formSchedule(),duration=Number($('#durationWeeks').value);
 if(!Number.isInteger(duration)||duration<1||duration>156){$('#settingsError').textContent='اختر مدة من أسبوع واحد إلى ١٥٦ أسبوعًا.';return}
 if(!validSchedule(values)){$('#settingsError').textContent='اختر يوم دراسة واحدًا على الأقل، وبحد أقصى ٢٤ ساعة لليوم.';return}
 if(!validDate($('#planStartDate').value)){$('#settingsError').textContent='حدد تاريخ بداية صحيحًا.';return}state.startDate=$('#planStartDate').value;const changed=duration!==plan.baseWeeks;schedule=values;state.schedule=values.slice();state.durationWeeks=duration;plan=buildPlan(duration,state.extra,state);selectedWeek=changed?nextWeek(state,plan,schedule):Math.min(selectedWeek,plan.totalWeeks);save();$('#settingsDialog').close();render();showToast('تم تحديث خطتك');$('#settingsButton').focus();
});
function rebuild(){schedule=validSchedule(state.schedule)?state.schedule.slice():DEFAULT_SCHEDULE.slice();plan=buildPlan(state.durationWeeks,state.extra,state);selectedWeek=plan.totalWeeks?Math.max(1,Math.min(selectedWeek||1,plan.totalWeeks)):0}
function refreshView(){rebuild();render();if($('#orderDialog').open)renderOrderList()}
function openCourse(id=null){
 const form=$('#addForm');form.reset();const course=id?editableCatalog(state.extra,state).find(c=>c.id===id):null;
 $('#courseFormTitle').textContent=course?'تعديل الدورة':'إضافة دورة';form.elements.courseId.value=course?.id||'';
 for(const name of ['title','category','path','description'])form.elements[name].value=course?.[name]||'';
 form.elements.count.value=course?.sessions?.length||course?.modules?.length||course?.count||0;form.elements.duration.value=course?.duration||2;form.elements.unitKind.value=course?.unitKind||((course?.sessions)?'session':'lesson');form.elements.extension.checked=course?!!course.extension:true;form.elements.proposed.checked=!!course?.proposed;form.elements.topics.value=(course?.topics||[]).join('\n');form.elements.modules.value=(course?.modules||[]).join('\n');form.elements.sessions.value=(course?.sessions||[]).join(', ');$('#courseError').textContent='';$('#addDialog').showModal();
}
function hideCourse(id){const course=editableCatalog(state.extra,state).find(c=>c.id===id);if(!course)return;state.hiddenCourseIds=[...new Set([...state.hiddenCourseIds,id])];save();refreshView();showToast('حُذفت «'+course.title+'» من المسار.',()=>{state.hiddenCourseIds=state.hiddenCourseIds.filter(key=>key!==id);save();refreshView();showToast('أُعيدت الدورة إلى المسار')})}
function restoreCourse(id){state.hiddenCourseIds=state.hiddenCourseIds.filter(key=>key!==id);save();refreshView();showToast('أُعيدت الدورة إلى المسار')}
function openOrder(){const catalog=editableCatalog(state.extra,state);orderDraft=normaliseOrder(state.courseOrder,catalog.map(c=>c.id));$('#parallelPython').checked=state.parallelPython!==false;$('#orderReason').textContent='حرّك الدورة بالأزرار أو اسحبها. تُعاد موازنة الأسابيع حسب ترتيبك.';renderOrderList();$('#orderDialog').showModal()}
function renderOrderList(){
 const catalog=editableCatalog(state.extra,{...state,courseOrder:orderDraft}),visible=catalog.filter(c=>!c.deleted),deleted=catalog.filter(c=>c.deleted);orderDraft=normaliseOrder(orderDraft,catalog.map(c=>c.id));let previousGroup=null;
 $('#orderList').innerHTML=visible.map((course,index)=>{const same=visible.filter(c=>c.extension===course.extension),position=same.findIndex(c=>c.id===course.id),heading=previousGroup!==course.extension?`<div class="order-group-label">${course.extension?'بعد نهاية الخطة الأساسية':'داخل الخطة الأساسية'}</div>`:'';previousGroup=course.extension;return `${heading}<div class="order-row" draggable="true" data-order-id="${course.id}"><span class="order-rank">${number(index+1)}</span><div class="order-name"><strong><bdi>${escapeHTML(course.title)}</bdi></strong><small>${weeksLabel(course.duration)}${course.proposed?' · تطبيق مقترح':''}</small></div><div class="order-controls"><button type="button" data-move-course="${course.id}" data-direction="-1" ${position===0?'disabled':''} aria-label="تحريك ${escapeHTML(course.title)} لأعلى">أعلى</button><button type="button" data-move-course="${course.id}" data-direction="1" ${position===same.length-1?'disabled':''} aria-label="تحريك ${escapeHTML(course.title)} لأسفل">أسفل</button><button class="mini-icon" data-edit-course="${course.id}" aria-label="تعديل ${escapeHTML(course.title)}">${icon('note')}</button><button class="mini-icon danger" data-delete-course="${course.id}" aria-label="حذف ${escapeHTML(course.title)}">${icon('trash')}</button></div></div>`}).join('')||'<p class="form-help">أضف دورة أو استعد إحدى الدورات المحذوفة.</p>';
 $('#deletedCourses').hidden=!deleted.length;$('#deletedList').innerHTML=deleted.map(course=>`<div class="deleted-row"><span>${escapeHTML(course.title)}</span><button class="button ghost" data-restore-course="${course.id}">استعادة</button></div>`).join('');
}
function moveCourse(id,direction){const visible=editableCatalog(state.extra,{...state,courseOrder:orderDraft}).filter(c=>!c.deleted),course=visible.find(c=>c.id===id);if(!course)return;const group=visible.filter(c=>c.extension===course.extension),position=group.findIndex(c=>c.id===id),target=group[position+direction];if(!target)return;const a=orderDraft.indexOf(id),b=orderDraft.indexOf(target.id);[orderDraft[a],orderDraft[b]]=[orderDraft[b],orderDraft[a]];renderOrderList()}
function saveOrder(){state.courseOrder=orderDraft.slice();state.parallelPython=$('#parallelPython').checked;save();rebuild();selectedWeek=nextWeek(state,plan,schedule);$('#orderDialog').close();render();showToast('حُفظ ترتيب الدورات وتوزيع الأسابيع')}
function recommendOrder(){const catalog=editableCatalog(state.extra,state);orderDraft=normaliseOrder(RECOMMENDED_COURSE_ORDER,catalog.map(c=>c.id));$('#parallelPython').checked=true;$('#orderReason').textContent='أقترح Python ثم ArcPy، وإنجي سوفت B4 ثم HY لتدرّج الدراسة والتطبيق، وبعدهما HEC-RAS وStormCAD، ثم شبكات المياه والصرف والرسومات، وJavaScript لاحقًا. يمكنك تغيير الاقتراح.';renderOrderList()}
function applyPostpone(days,day=null){const changes=postpone(state,plan,schedule,{week:selectedWeek,day,days});if(!changes.length){showToast('لا توجد مهام غير منجزة لتأجيلها');return}save();render();showToast('أُجّلت المهام غير المنجزة وتحركت المواعيد التالية.',()=>{undoPostpone(state,changes);save();render();showToast('أُلغي التأجيل')})}
function renderSyncDialog(){
 if(!$('#syncDialog').open)return;const previous=$('#joinLink')?.value||'',phaseText={disconnected:'لم تُفعّل المزامنة بعد',syncing:'جار حفظ التغييرات ومزامنتها…',connected:'أجهزتك مرتبطة ومحدثة',offline:'غير متصل — تغييراتك محفوظة وستُرسل عند الاتصال',error:'بانتظار إعادة المزامنة'};
 $('#syncContent').innerHTML=(isAndroidApp()&&!syncStatus.connected?'<p class="form-help">لربط التطبيق بخطتك، انسخ رابط الهاتف من المزامنة على الكمبيوتر والصقه في خانة الربط هنا.</p>':'')+`<div class="sync-state ${syncStatus.phase}">${icon('cloud')}<div><strong>${phaseText[syncStatus.phase]||phaseText.disconnected}</strong><p>${syncStatus.message?escapeHTML(syncStatus.message):syncStatus.pending?number(syncStatus.pending)+' تحديث بانتظار الإرسال':syncStatus.lastSync?'آخر مزامنة '+new Intl.DateTimeFormat('ar-SA',{hour:'numeric',minute:'2-digit'}).format(new Date(syncStatus.lastSync)):'اربط الجهازين ليظهر إنجازك وإعداداتك عليهما.'}</p></div></div>`+(syncStatus.connected?`<p class="form-help">انسخ رابط الهاتف وافتحه على Android. تعمل المزامنة خلال ثوانٍ عند فتح الموقع على الجهازين والاتصال بالإنترنت.</p><div class="sync-actions"><button class="button primary" data-action="copy-sync">نسخ رابط الهاتف</button><button class="button secondary" data-action="refresh-sync">مزامنة الآن</button><button class="button ghost" data-action="disconnect-sync">فصل هذا الجهاز</button></div>`:`<button class="button primary wide-button" data-action="create-sync" ${syncStatus.phase==='syncing'?'disabled':''}>إنشاء رابط للهاتف من تقدم هذا الجهاز</button><div class="form-divider"></div><label class="field">لديك رابط من جهازك الآخر؟<input id="joinLink" type="url" placeholder="الصق رابط الربط الخاص هنا" value="${escapeHTML(previous)}" autocomplete="off"></label><button class="button secondary join-button" data-action="join-sync">ربط هذا الجهاز</button>`)+(syncClient?.hasBackup()?'<button class="button ghost backup-button" data-action="restore-local">استعادة بيانات هذا الجهاز قبل الربط</button>':'');
}
function updateSyncStatus(status){syncStatus=status;const label=status.phase==='connected'?'متصل':status.phase==='syncing'?'جار المزامنة':status.phase==='offline'?'غير متصل':'المزامنة';$('#syncButton').innerHTML=icon('cloud')+'<span>'+label+'</span>';$('#syncButton').classList.toggle('sync-connected',status.phase==='connected');$('#storageStatus').textContent=status.connected?(status.phase==='connected'?'تقدمك وإعداداتك متزامنة بين أجهزتك':'تغييراتك محفوظة على الجهاز وبانتظار المزامنة'):'يُحفظ تقدمك وإعداداتك على هذا الجهاز — فعّل المزامنة لربط أجهزتك';renderSyncDialog()}
function applyRemoteState(value){const active=document.activeElement,id=active?.id,start=active?.selectionStart,end=active?.selectionEnd;state=completeState(value);rebuild();save(false);render();if($('#orderDialog').open)renderOrderList();if(['weeklyNotes','courseSearch'].includes(id)){const input=document.getElementById(id);if(input){input.focus({preventScroll:true});if(typeof start==='number')input.setSelectionRange(start,end)}}}
$('#manageButton').innerHTML=icon('layers')+'<span>إدارة الدورات</span>';$('#syncButton').innerHTML=icon('cloud')+'<span>المزامنة</span>';
$('#addForm').addEventListener('submit',event=>{
 event.preventDefault();const data=new FormData(event.target),id=String(data.get('courseId')||''),title=String(data.get('title')||'').trim(),count=Number(data.get('count')),duration=Number(data.get('duration')),lines=name=>String(data.get(name)||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean).slice(0,100),toLatin=value=>value.replace(/[٠-٩]/g,char=>'٠١٢٣٤٥٦٧٨٩'.indexOf(char));
 const sessions=toLatin(String(data.get('sessions')||'')).split(/[,،;\s]+/).filter(Boolean).map(Number),modules=lines('modules');
 if(!title||!Number.isInteger(count)||count<0||count>999||!Number.isInteger(duration)||duration<1||duration>52||sessions.some(n=>!Number.isInteger(n)||n<1||n>9999)){$('#courseError').textContent='راجع اسم الدورة وعدد الدروس ومدة الدراسة وأرقام الجلسات.';return}
 const values={title,count:modules.length||sessions.length||count,duration,unitKind:String(data.get('unitKind')),category:String(data.get('category')||'دورات إضافية').trim(),path:String(data.get('path')||'').trim(),description:String(data.get('description')||'').trim(),topics:lines('topics'),modules:modules.length?modules:null,sessions:sessions.length?[...new Set(sessions)]:null,proposed:data.has('proposed'),extension:data.has('extension')};
 const courseId=id||'extra-'+crypto.randomUUID();if(id)state.courseEdits[id]=values;else state.extra.push({id:courseId,...values});save();$('#addDialog').close();refreshView();if(!id){const added=plan.courses.find(c=>c.id===courseId);if(added)goToWeek(added.start)}showToast(id?'حُفظ تعديل الدورة':'أُضيفت الدورة إلى مسارك');
});
$('#deferForm').addEventListener('submit',event=>{event.preventDefault();const days=Number($('#deferDays').value);if(!Number.isInteger(days)||days<1||days>365)return;$('#deferDialog').close();applyPostpone(days)});
document.addEventListener('click',async event=>{
 const edit=event.target.closest('[data-edit-course]');if(edit){openCourse(edit.dataset.editCourse);return}
 const remove=event.target.closest('[data-delete-course]');if(remove){hideCourse(remove.dataset.deleteCourse);return}
 const restore=event.target.closest('[data-restore-course]');if(restore){restoreCourse(restore.dataset.restoreCourse);return}
 const move=event.target.closest('[data-move-course]');if(move){moveCourse(move.dataset.moveCourse,Number(move.dataset.direction));return}
 const defer=event.target.closest('[data-defer-day]');if(defer){applyPostpone(1,Number(defer.dataset.deferDay));return}
 const preset=event.target.closest('[data-defer-days]');if(preset){$('#deferDays').value=preset.dataset.deferDays;return}
 const action=event.target.closest('[data-action]')?.dataset.action;
 if(action==='manage')openOrder();else if(action==='recommend')recommendOrder();else if(action==='save-order')saveOrder();else if(action==='undo'){const undo=toastUndo;toastUndo=null;undo?.()}
 else if(action==='defer-week'){$('#deferDays').value=7;$('#deferDialog').showModal()}
 else if(action==='sync'){$('#syncDialog').showModal();renderSyncDialog()}
 else if(['create-sync','join-sync','copy-sync','refresh-sync','disconnect-sync','restore-local'].includes(action)){
  try{if(action==='create-sync'){await syncClient.create();showToast('رابط الهاتف جاهز. اضغط نسخ رابط الهاتف')}
  else if(action==='join-sync'){await syncClient.join($('#joinLink').value);showToast('ارتبط هذا الجهاز بخطتك')}
  else if(action==='copy-sync'){await copyText(syncClient.shareLink());showToast('نُسخ رابط الهاتف الخاص')}
  else if(action==='refresh-sync'){await syncClient.refresh();if(syncClient.phase==='connected')showToast('خُطتك محدثة')}
  else if(action==='disconnect-sync'){syncClient.disconnect();showToast('فُصل هذا الجهاز؛ بياناته الحالية محفوظة')}
  else if(action==='restore-local'){if(syncClient.restoreBackup())showToast('استُعيدت بيانات هذا الجهاز قبل الربط')}
  renderSyncDialog();}catch(error){showToast(error.message)}
 }else if(action==='install'){if(installPrompt){await installPrompt.prompt();await installPrompt.userChoice;installPrompt=null}else showToast('في Chrome افتح القائمة ثم اختر تثبيت التطبيق أو إضافة إلى الشاشة الرئيسية.')}
});
document.addEventListener('dragstart',event=>{const row=event.target.closest('[data-order-id]');if(row){draggedCourse=row.dataset.orderId;event.dataTransfer.setData('text/plain',draggedCourse);row.classList.add('dragging')}});
document.addEventListener('dragover',event=>{if(event.target.closest('[data-order-id]'))event.preventDefault()});
document.addEventListener('drop',event=>{const row=event.target.closest('[data-order-id]');if(!row||!draggedCourse)return;event.preventDefault();const catalog=editableCatalog(state.extra,state),source=catalog.find(c=>c.id===draggedCourse),target=catalog.find(c=>c.id===row.dataset.orderId);if(source&&target&&source.extension===target.extension){const from=orderDraft.indexOf(source.id),to=orderDraft.indexOf(target.id);orderDraft.splice(from,1);orderDraft.splice(to,0,source.id);renderOrderList()}else showToast('لتغيير مكان الدورة داخل الخطة أو بعدها، استخدم تعديل الدورة.');draggedCourse=null});
document.addEventListener('dragend',()=>{draggedCourse=null;document.querySelectorAll('.dragging').forEach(row=>row.classList.remove('dragging'))});
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event});
if(isAndroidApp())document.querySelector('.install-panel').hidden=true;
render();
// المزامنة تحتاج خادم /api/sync، وهو غير موجود على الاستضافات الثابتة مثل GitHub Pages
const SYNC_AVAILABLE=location.hostname.endsWith('.chatgpt.site');
if(SYNC_AVAILABLE){syncClient=new SyncClient({getState:()=>state,onRemote:applyRemoteState,onStatus:updateSyncStatus});syncClient.start()}else $('#syncButton').style.display='none';
const pairing=SYNC_AVAILABLE&&new URLSearchParams(location.hash.slice(1)).get('sync');if(pairing){history.replaceState(null,'',location.pathname+location.search);syncClient.join(pairing).then(()=>showToast('ارتبط هذا الجهاز بخطتك')).catch(error=>showToast(error.message))}
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
