'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').replace(/[\u064B-\u0652\u0640]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase();
function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',3200);}

const VERSES=[
['لأنه هكذا أحب الله العالم حتى بذل ابنه الوحيد، لكي لا يهلك كل من يؤمن به، بل تكون له الحياة الأبدية.','يوحنا 3: 16'],
['الرب راعيّ فلا يعوزني شيء.','مزمور 23: 1'],
['أستطيع كل شيء في المسيح الذي يقوّيني.','فيلبي 4: 13'],
['لا تخف لأني معك. لا تتلفت لأني إلهك. قد أيّدتك وأعنتك وعضدتك بيمين برّي.','إشعياء 41: 10'],
['تعالوا إليّ يا جميع المتعبين والثقيلي الأحمال، وأنا أريحكم.','متى 11: 28'],
['ونحن نعلم أن كل الأشياء تعمل معاً للخير للذين يحبون الله.','رومية 8: 28'],
['ثقوا، أنا هو، لا تخافوا.','متى 14: 27'],
['سلاماً أترك لكم. سلامي أعطيكم. ليس كما يعطي العالم أعطيكم أنا. لا تضطرب قلوبكم ولا ترهب.','يوحنا 14: 27'],
['أنا هو نور العالم. من يتبعني فلا يمشي في الظلمة بل يكون له نور الحياة.','يوحنا 8: 12'],
['المحبة لا تسقط أبداً.','1 كورنثوس 13: 8'],
['افرحوا في الرب كل حين، وأقول أيضاً افرحوا.','فيلبي 4: 4'],
['ليكن كل شيء بلياقة وبحسب ترتيب.','1 كورنثوس 14: 40'],
['سراج لرجلي كلامك ونور لسبيلي.','مزمور 119: 105'],
['توكل على الرب بكل قلبك، وعلى فهمك لا تعتمد.','أمثال 3: 5'],
['الله لنا ملجأ وقوة، عوناً في الضيقات وُجد شديداً.','مزمور 46: 1'],
['إن كان الله معنا، فمن علينا؟','رومية 8: 31'],
['أنا هو الطريق والحق والحياة. ليس أحد يأتي إلى الآب إلا بي.','يوحنا 14: 6'],
['طوبى للودعاء، لأنهم يرثون الأرض.','متى 5: 5'],
['لأني عالم بالأفكار التي أنا مفتكر بها عنكم، يقول الرب، أفكار سلام لا شر، لأعطيكم آخرة ورجاء.','إرميا 29: 11'],
['اثبتوا فيّ وأنا فيكم. كما أن الغصن لا يقدر أن يأتي بثمر من ذاته إن لم يثبت في الكرمة، كذلك أنتم أيضاً إن لم تثبتوا فيّ.','يوحنا 15: 4'],
['لا تهتموا بشيء، بل في كل شيء بالصلاة والدعاء مع الشكر، لتُعلم طلباتكم لدى الله.','فيلبي 4: 6'],
['أما منتظرو الرب فيجددون قوة. يرفعون أجنحة كالنسور. يركضون ولا يتعبون. يمشون ولا يعيون.','إشعياء 40: 31'],
['أنتم نور العالم. لا يمكن أن تُخفى مدينة موضوعة على جبل.','متى 5: 14'],
['ذوقوا وانظروا ما أطيب الرب! طوبى للرجل المتوكل عليه.','مزمور 34: 8'],
['لأنه حيثما اجتمع اثنان أو ثلاثة باسمي فهناك أكون في وسطهم.','متى 18: 20'],
['أحبوا بعضكم بعضاً كما أحببتكم.','يوحنا 15: 12'],
['لأني أنا الرب إلهك الممسك بيمينك، القائل لك: لا تخف، أنا أعينك.','إشعياء 41: 13'],
['الرب نوري وخلاصي، ممن أخاف؟ الرب حصن حياتي، ممن أرتعب؟','مزمور 27: 1'],
['كونوا أقوياء في الرب وفي شدة قوته.','أفسس 6: 10'],
['لأنه هو سلامنا.','أفسس 2: 14'],
['طلبت إلى الرب فاستجاب لي، ومن كل مخاوفي أنقذني.','مزمور 34: 4'],
];
function dailyVerse(d=new Date()){const start=new Date(d.getFullYear(),0,0);const day=Math.floor((d-start)/864e5);return VERSES[day%VERSES.length];}
function ageOf(b){if(!b)return'';const t=new Date(),x=new Date(b);let a=t.getFullYear()-x.getFullYear();if(t<new Date(t.getFullYear(),x.getMonth(),x.getDate()))a--;return a>=0?a+' سنة':'';}

const MOCK=new URLSearchParams(location.search).has('mock');
let sb=null; if(!MOCK&&window.supabase) sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
const mockDB=()=>JSON.parse(localStorage.getItem('sec-mock')||'{"admin":null,"rows":{}}');
const mockSave=d=>localStorage.setItem('sec-mock',JSON.stringify(d));
async function rpc(fn,args){
  if(MOCK){
    const d=mockDB();
    if(fn==='sec_status')return{setup_done:!!d.admin,display_name:d.admin?.name||''};
    if(fn==='sec_setup'){if(d.admin)return{ok:false,error:'الحساب منشأ أصلاً'};if(args.p_code.length<6)return{ok:false,error:'الرمز قصير'};d.admin={name:args.p_name,code:args.p_code};mockSave(d);return{ok:true};}
    if(fn==='sec_login')return d.admin&&d.admin.code===args.p_code?{ok:true,display_name:d.admin.name}:{ok:false,error:'الرمز غير صحيح'};
    if(fn==='sec_change_code'){if(!d.admin||d.admin.code!==args.p_old)return{ok:false,error:'الرمز الحالي غير صحيح'};d.admin.code=args.p_new;mockSave(d);return{ok:true};}
    if(fn==='sec_change_name'){if(!d.admin||d.admin.code!==args.p_code)return{ok:false,error:'الرمز غير صحيح'};d.admin.name=args.p_name;mockSave(d);return{ok:true,display_name:args.p_name};}
    if(fn==='sec_crud'){
      if(!d.admin||d.admin.code!==args.p_code)return{ok:false,error:'غير مصرّح'};
      d.rows[args.p_table]=d.rows[args.p_table]||[];const rows=d.rows[args.p_table];
      if(args.p_action==='list')return{ok:true,rows:[...rows].reverse()};
      if(args.p_action==='insert'){const r={id:Date.now()+'-'+Math.random(),created_at:new Date().toISOString(),...args.p_payload};rows.push(r);mockSave(d);return{ok:true,row:r};}
      if(args.p_action==='update'){const r=rows.find(x=>x.id===args.p_id);if(r)Object.assign(r,args.p_payload);mockSave(d);return{ok:true,row:r};}
      if(args.p_action==='delete'){d.rows[args.p_table]=rows.filter(x=>x.id!==args.p_id);mockSave(d);return{ok:true};}
    }
  }
  const{data,error}=await sb.rpc(fn,args);
  if(error)throw new Error(error.message);
  return data;
}
let CODE=localStorage.getItem('sec-code')||'';
let NAME='';
let cache={};
async function list(t){const r=await rpc('sec_crud',{p_code:CODE,p_action:'list',p_table:t});if(!r.ok)throw new Error(r.error);cache[t]=r.rows;return r.rows;}
async function save(t,payload,id){const r=await rpc('sec_crud',{p_code:CODE,p_action:id?'update':'insert',p_table:t,p_payload:payload,p_id:id||null});if(!r.ok)throw new Error(r.error);return r.row;}
async function del(t,id){const r=await rpc('sec_crud',{p_code:CODE,p_action:'delete',p_table:t,p_id:id});if(!r.ok)throw new Error(r.error);}

const CATS=['أعضاء عاديون','أعضاء قياديون','خدام','أخوة معتمدون','حضور'];
const SECTIONS=[
 ['home','🏠','الرئيسية'],['members','👥','الأعضاء'],['services','✨','الخدمات'],
 ['minutes','📄','محاضر الجلسات'],['letters','✉️','الكتب والمراسلات'],
 ['events','📅','المناسبات والبرنامج'],['bible','📖','الكتاب المقدس'],
 ['prayers','🙏','طلبات الصلاة'],['notifs','🔔','الإشعارات'],['settings','⚙️','الإعدادات والتسليم'],
];
let view='home';
let navStack=[];
function shell(html){
  $('#lockBtn').style.display='block';
  const back=view!=='home'?`<div class="backbar"><button class="btn light backbtn" onclick="goBack()" aria-label="رجوع إلى الصفحة السابقة">→ رجوع</button></div>`:'';
  $('#app').innerHTML=back+html+`<nav class="bottom">${[['home','🏠 الرئيسية'],['members','👥 الأعضاء'],['services','✨ الخدمات'],['bible','📖 الكتاب'],['settings','⚙️ الإعدادات']].map(([v,l])=>`<button class="${view===v?'on':''}" onclick="go('${v}')">${l}</button>`).join('')}</nav>`;
}
window.go=v=>{
  if(v===view){render();window.scrollTo(0,0);return;}
  navStack.push(view);
  view=v;render();window.scrollTo(0,0);
};
window.goBack=()=>{
  view=navStack.pop()||'home';
  render();window.scrollTo(0,0);
};
$('#lockBtn').onclick=()=>{localStorage.removeItem('sec-code');CODE='';location.reload();};

async function render(){
  try{
    if(view==='home')return home();
    if(view==='members')return membersView();
    if(view==='services')return generic('sec_services','الخدمات',serviceFields,r=>`<h3>${esc(r.name)}</h3><div class="kv"><span class="tag">${esc(r.kind)}</span>${r.leader?`<br><b>المسؤول:</b> ${esc(r.leader)}`:''}${r.meeting_time?`<br><b>الموعد:</b> ${esc(r.meeting_time)}`:''}${r.description?`<br>${esc(r.description)}`:''}${r.members_note?`<br><b>الأعضاء:</b> ${esc(r.members_note)}`:''}</div>`);
    if(view==='minutes')return generic('sec_minutes','محاضر الجلسات',[
      ['title','عنوان المحضر','text',1],['meeting_date','تاريخ الجلسة','date'],['attendees','الحاضرون','textarea'],['decisions','القرارات','textarea'],['body','نص المحضر','textarea']],
      r=>`<h3>${esc(r.title)}</h3><div class="kv">${r.meeting_date?`<b>التاريخ:</b> ${esc(r.meeting_date)}<br>`:''}${r.attendees?`<b>الحاضرون:</b> ${esc(r.attendees)}<br>`:''}${r.decisions?`<b>القرارات:</b> ${esc(r.decisions)}<br>`:''}${r.body?esc(r.body):''}</div>`);
    if(view==='letters')return generic('sec_letters','الكتب والمراسلات',[
      ['number','رقم الكتاب','text'],['letter_date','التاريخ','date'],['direction','الاتجاه','select:صادر,وارد'],['entity','الجهة','text'],['subject','الموضوع','text',1],['body','نص الكتاب','textarea'],['notes','ملاحظات','textarea']],
      r=>`<h3>${esc(r.subject||'كتاب')}</h3><div class="kv">${r.number?`<b>رقم:</b> ${esc(r.number)} `:''}${r.letter_date?`<b>التاريخ:</b> ${esc(r.letter_date)}`:''}<br><b>الاتجاه:</b> ${esc(r.direction)}${r.entity?`<br><b>الجهة:</b> ${esc(r.entity)}`:''}${r.body?`<br>${esc(r.body)}`:''}${r.notes?`<br><b>ملاحظات:</b> ${esc(r.notes)}`:''}</div>`);
    if(view==='events')return eventsView();
    if(view==='bible')return bibleView();
    if(view==='prayers')return generic('sec_prayers','طلبات الصلاة',[
      ['name','الاسم','text'],['request','طلب الصلاة','textarea',1],['answered','استُجيب؟','select:false,true']],
      r=>`<h3>${esc(r.name||'طلب صلاة')} ${r.answered===true||r.answered==='true'?'✅':''}</h3><div class="kv">${esc(r.request)}</div>`,
      p=>{p.answered=(p.answered==='true');return p;});
    if(view==='notifs')return generic('sec_notifications','إشعارات المشرف',[
      ['title','العنوان','text',1],['body','النص','textarea']],
      r=>`<h3>${esc(r.title)}</h3><div class="kv">${esc(r.body||'')}</div><div class="muted">${esc((r.created_at||'').slice(0,10))}</div>`);
    if(view==='settings')return settingsView();
  }catch(e){shell(`<div class="card"><h2>حدث خطأ</h2><p>${esc(e.message)}</p><button class="btn" onclick="render()">حاول مرة ثانية</button></div>`);}
}
window.render=render;

async function home(){
  const[v]=[dailyVerse()];
  let counts={};
  for(const t of['sec_members','sec_events','sec_prayers','sec_notifications']){try{counts[t]=(await list(t)).length;}catch{counts[t]='—';}}
  shell(`
  <div class="hero"><div class="muted" style="color:#cdd6f5">الكنيسة المعمدانية الإنجيلية — حمص، باب السباع</div>
  <h2>أهلاً، ${esc(NAME||'أمين السر')}</h2><div>منصة تنظيم خدمة أمانة السر</div></div>
  <div class="hero" style="background:linear-gradient(135deg,#27356b,#3a4a8a)"><div class="muted" style="color:#cdd6f5">📖 آية اليوم</div>
  <div class="verse">«${esc(v[0])}»</div><div class="ref">${esc(v[1])} — ترجمة فاندايك</div>
  <div class="row" style="margin-top:10px"><button class="btn gold small" onclick="shareVerse()">مشاركة الآية</button>
  <button class="btn light small" onclick="enablePush()">🔔 تفعيل إشعارات الهاتف</button></div></div>
  <div class="grid">
    <div class="card"><h3>👥 الأعضاء</h3><p class="muted">الإجمالي: ${counts.sec_members} عضو</p></div>
    <div class="card"><h3>📅 المناسبات</h3><p class="muted">مسجلة: ${counts.sec_events}</p></div>
    <div class="card"><h3>🙏 طلبات الصلاة</h3><p class="muted">مسجلة: ${counts.sec_prayers}</p></div>
    <div class="card"><h3>🔔 الإشعارات</h3><p class="muted">مسجلة: ${counts.sec_notifications}</p></div>
  </div>
  <h2>الأقسام</h2><div class="menu">
  ${SECTIONS.slice(1).map(([v,i,l])=>`<button onclick="go('${v}')"><span>${i}</span>${l}</button>`).join('')}
  </div>`);
}
window.shareVerse=async()=>{const v=dailyVerse();const text=`«${v[0]}»\n${v[1]}`;
  if(navigator.share){try{await navigator.share({text});return;}catch{}}
  try{await navigator.clipboard.writeText(text);toast('نُسخت الآية، الصقها أين تشاء');}catch{toast(text);}};

const serviceFields=[['name','اسم الخدمة','text',1],['kind','النوع','select:خدمات رئيسية,خدمات مرافقة,أنواع الخدمات'],
 ['leader','المسؤول','text'],['meeting_time','الموعد','text'],['description','الوصف','textarea'],['members_note','الأعضاء المشاركون','textarea']];

function formHtml(fields,row={}){
  return fields.map(([k,label,type,req])=>{
    const val=row[k]??'';
    if(type==='textarea')return `<label>${label}${req?' *':''}</label><textarea id="f-${k}" rows="3">${esc(val)}</textarea>`;
    if(type.startsWith('select:'))return `<label>${label}</label><select id="f-${k}">${type.slice(7).split(',').map(o=>`<option ${String(val)===o?'selected':''} value="${esc(o)}">${o==='true'?'نعم':o==='false'?'لا':esc(o)}</option>`).join('')}</select>`;
    return `<label>${label}${req?' *':''}</label><input id="f-${k}" type="${type}" value="${esc(val)}">`;
  }).join('');
}
function readForm(fields){const p={};for(const[k]of fields){p[k]=$('#f-'+k).value.trim();}return p;}

async function generic(table,title,fields,card,transform){
  const rows=await list(table);
  shell(`<div class="row between"><h2>${title}</h2><button class="btn" onclick="editRow('${table}',null)">+ إضافة</button></div>
  <div id="form"></div>
  ${rows.length?rows.map(r=>`<div class="card">${card(r)}<div class="row" style="margin-top:10px">
    <button class="btn light small" onclick="editRow('${table}','${r.id}')">✏️ تعديل</button>
    <button class="btn danger small" onclick="deleteRow('${table}','${r.id}')">🗑 حذف</button></div></div>`).join('')
    :'<div class="card muted">لا توجد عناصر بعد. اضغط «إضافة» للبدء.</div>'}`);
  window._fields=fields;window._transform=transform;window._title=title;
}
window.editRow=(table,id)=>{
  const row=id?(cache[table]||[]).find(r=>r.id===id)||{}:{};
  $('#form').innerHTML=`<div class="card"><h3>${id?'تعديل':'إضافة'} — ${esc(window._title||'')}</h3>
  ${formHtml(window._fields,row)}
  <div class="row"><button class="btn gold" onclick="saveRow('${table}','${id||''}')">حفظ</button>
  <button class="btn light" onclick="document.getElementById('form').innerHTML=''">إلغاء</button></div></div>`;
  $('#form').scrollIntoView({behavior:'smooth'});
};
window.saveRow=async(table,id)=>{
  let p=readForm(window._fields);
  for(const[k,, ,req]of window._fields)if(req&&!p[k])return toast('املأ الحقول المطلوبة *');
  if(window._transform)p=window._transform(p);
  try{await save(table,p,id||null);toast('حُفظ ✅');render();}catch(e){toast('خطأ: '+e.message);}
};
window.deleteRow=async(table,id)=>{if(!confirm('حذف هذا العنصر نهائياً؟'))return;
  try{await del(table,id);toast('حُذف');render();}catch(e){toast('خطأ: '+e.message);}};

/* الأعضاء */
let memberCat='الكل',memberQ='';
async function membersView(){
  const rows=await list('sec_members');
  const services=await list('sec_services').catch(()=>[]);
  window._serviceNames=services.map(s=>s.name);
  const shown=rows.filter(r=>(memberCat==='الكل'||r.category===memberCat)&&norm(r.full_name).includes(norm(memberQ)));
  shell(`<div class="row between"><h2>أعضاء الكنيسة</h2><button class="btn" onclick="editMember(null)">+ إضافة عضو</button></div>
  <p class="muted">سجل أعضاء الكنيسة مصنّف حسب الفئة — الإجمالي: ${rows.length} عضو</p>
  <div>${['الكل',...CATS].map(c=>`<span class="chip ${memberCat===c?'on':''}" onclick="memberCat='${c}';render()">${c} ${c==='الكل'?rows.length:rows.filter(r=>r.category===c).length}</span>`).join('')}</div>
  <input placeholder="بحث بالاسم…" value="${esc(memberQ)}" oninput="memberQ=this.value;clearTimeout(window._t);window._t=setTimeout(render,400)">
  <div id="form"></div>
  ${shown.length?shown.map(r=>`<div class="card"><h3>${esc(r.full_name)}</h3>
    <div><span class="tag">${esc(r.category)}</span>${(r.services||[]).map(s=>`<span class="tag">${esc(s)}</span>`).join('')}</div>
    <div class="kv">
    ${r.phone?`<b>الهاتف:</b> ${esc(r.phone)}<br>`:''}${r.address?`<b>السكن:</b> ${esc(r.address)}<br>`:''}
    ${r.birth_date?`<b>الولادة:</b> ${esc(r.birth_date)} (${ageOf(r.birth_date)})<br>`:''}${r.age_note?`<b>العمر:</b> ${esc(r.age_note)}<br>`:''}
    ${r.marital_status?`<b>الحالة الاجتماعية:</b> ${esc(r.marital_status)}<br>`:''}${r.children?`<b>الأولاد:</b> ${esc(r.children)}<br>`:''}
    ${r.health?`<b>الحالة الصحية:</b> ${esc(r.health)}<br>`:''}${r.studies?`<b>الدراسات:</b> ${esc(r.studies)}<br>`:''}
    ${r.baptized?`<b>معمودية:</b> ${esc(r.baptized)} `:''}${r.evangelical?`<b>إنجيلي:</b> ${esc(r.evangelical)}<br>`:''}
    ${r.email?`<b>البريد:</b> ${esc(r.email)}<br>`:''}
    ${(Array.isArray(r.extra)?r.extra:[]).map(x=>`<b>${esc(x.label)}:</b> ${esc(x.value)}<br>`).join('')}
    ${r.notes?`<b>ملاحظات:</b> ${esc(r.notes)}`:''}</div>
    <div class="row" style="margin-top:10px"><button class="btn light small" onclick="editMember('${r.id}')">✏️ تعديل</button>
    <button class="btn danger small" onclick="deleteRow('sec_members','${r.id}')">🗑 حذف</button></div></div>`).join('')
    :'<div class="card muted">لا يوجد أعضاء في هذه الفئة بعد.</div>'}`);
}
window.memberCat=memberCat;Object.defineProperty(window,'memberCat',{get:()=>memberCat,set:v=>memberCat=v});
Object.defineProperty(window,'memberQ',{get:()=>memberQ,set:v=>memberQ=v});
const memberFields=[
 ['full_name','الاسم الكامل','text',1],['category','الفئة','select:'+CATS.join(',')],
 ['phone','الهاتف','tel'],['email','البريد الإلكتروني','email'],['address','مكان السكن','text'],
 ['birth_date','تاريخ الولادة','date'],['age_note','العمر (إن لم يُعرف التاريخ)','text'],
 ['marital_status','الحالة الاجتماعية','select:,أعزب/عزباء,متزوج/ة,أرمل/ة,مطلق/ة'],
 ['children','الأولاد (الأسماء والأعمار)','textarea'],['health','الحالة الصحية / أمراض','textarea'],
 ['studies','الدراسات','textarea'],['baptized','معتمد؟','select:,معتمد,غير معتمد'],
 ['evangelical','إنجيلي؟','select:,إنجيلي,غير إنجيلي'],['notes','ملاحظات','textarea']];
window.editMember=id=>{
  const r=id?(cache.sec_members||[]).find(x=>x.id===id)||{}:{};
  const extra=Array.isArray(r.extra)?r.extra:[];
  $('#form').innerHTML=`<div class="card"><h3>${id?'تعديل عضو':'إضافة عضو'}</h3>
  ${formHtml(memberFields,r)}
  <label>خدمات العضو</label><div>${(window._serviceNames||[]).map(s=>
    `<label class="check"><input type="checkbox" class="svc" value="${esc(s)}" ${(r.services||[]).includes(s)?'checked':''}> ${esc(s)}</label>`).join('')||'<span class="muted">لا خدمات مسجلة بعد</span>'}</div>
  <label style="margin-top:10px;display:block">حقول إضافية (أي معلومة تريدها)</label>
  <div id="extraRows">${extra.map(x=>extraRow(x.label,x.value)).join('')}</div>
  <button class="btn light small" onclick="document.getElementById('extraRows').insertAdjacentHTML('beforeend',extraRow('',''))">+ حقل إضافي</button>
  <div class="row" style="margin-top:12px"><button class="btn gold" onclick="saveMember('${id||''}')">حفظ العضو</button>
  <button class="btn light" onclick="document.getElementById('form').innerHTML=''">إلغاء</button></div></div>`;
  $('#form').scrollIntoView({behavior:'smooth'});
};
window.extraRow=(l,v)=>`<div class="row extra-row"><input placeholder="اسم الحقل" class="ex-l" value="${esc(l)}" style="flex:1"><input placeholder="القيمة" class="ex-v" value="${esc(v)}" style="flex:2"></div>`;
window.saveMember=async id=>{
  const p=readForm(memberFields);
  if(!p.full_name)return toast('اكتب اسم العضو');
  p.services=[...document.querySelectorAll('.svc:checked')].map(x=>x.value);
  p.extra=[...document.querySelectorAll('.extra-row')].map(r=>({label:r.querySelector('.ex-l').value.trim(),value:r.querySelector('.ex-v').value.trim()})).filter(x=>x.label||x.value);
  try{await save('sec_members',p,id||null);toast('حُفظ العضو ✅');render();}catch(e){toast('خطأ: '+e.message);}
};

/* المناسبات والبرنامج */
async function eventsView(){
  const ev=await list('sec_events'),sc=await list('sec_schedule');
  shell(`<h2>المناسبات القادمة</h2><div id="form"></div>
  <button class="btn" onclick="editGeneric('sec_events','مناسبة')">+ إضافة مناسبة</button>
  ${ev.length?ev.map(r=>`<div class="card"><h3>${esc(r.title)}</h3><div class="kv">${r.event_date?`<b>التاريخ:</b> ${esc(r.event_date)} `:''}${r.event_time?`<b>الوقت:</b> ${esc(r.event_time)}<br>`:''}${r.place?`<b>المكان:</b> ${esc(r.place)}<br>`:''}${esc(r.description||'')}</div>
    <div class="row"><button class="btn light small" onclick="editGeneric('sec_events','مناسبة','${r.id}')">✏️ تعديل</button>
    <button class="btn danger small" onclick="deleteRow('sec_events','${r.id}')">🗑 حذف</button></div></div>`).join(''):'<div class="card muted">لا توجد مناسبات قادمة.</div>'}
  <h2 style="margin-top:22px">برنامج الخدمة الأسبوعي</h2>
  <button class="btn" onclick="editGeneric('sec_schedule','اجتماع')">+ إضافة اجتماع</button>
  ${sc.length?sc.map(r=>`<div class="card"><h3>${esc(r.title)}</h3><div class="kv">${r.day?`<b>اليوم:</b> ${esc(r.day)} `:''}${r.meeting_time?`<b>الوقت:</b> ${esc(r.meeting_time)}<br>`:''}${r.service?`<b>الخدمة:</b> ${esc(r.service)}<br>`:''}${r.place?`<b>المكان:</b> ${esc(r.place)}<br>`:''}${esc(r.description||'')}</div>
    <div class="row"><button class="btn light small" onclick="editGeneric('sec_schedule','اجتماع','${r.id}')">✏️ تعديل</button>
    <button class="btn danger small" onclick="deleteRow('sec_schedule','${r.id}')">🗑 حذف</button></div></div>`).join(''):'<div class="card muted">لا اجتماعات مسجلة بعد.</div>'}`);
}
const genericFields={
 sec_events:[['title','العنوان','text',1],['event_date','التاريخ','date'],['event_time','الوقت','text'],['place','المكان','text'],['description','الوصف','textarea']],
 sec_schedule:[['title','اسم الاجتماع','text',1],['day','اليوم','select:الأحد,الاثنين,الثلاثاء,الأربعاء,الخميس,الجمعة,السبت'],['meeting_time','الوقت','text'],['service','الخدمة','text'],['place','المكان','text'],['description','الوصف','textarea']],
};
window.editGeneric=(table,label,id)=>{
  window._fields=genericFields[table];window._title=label;window._transform=null;
  editRow(table,id||null);
};

/* الكتاب المقدس */
async function bibleView(){
  const rows=await list('sec_studies');
  const v=dailyVerse();
  const sec=(cat,title)=>`<h2 style="margin-top:20px">${title}</h2>
    ${rows.filter(r=>r.category===cat).length?rows.filter(r=>r.category===cat).map(r=>`<div class="card"><h3>${esc(r.title)}</h3>
      <div class="muted">${esc(r.author||'')} ${esc(r.study_date||'')}</div><div class="kv" style="white-space:pre-wrap">${esc(r.body||'')}</div>
      <div class="row" style="margin-top:8px"><button class="btn light small" onclick="shareStudy('${r.id}')">مشاركة</button>
      <button class="btn light small" onclick="editStudy('${r.id}')">✏️ تعديل</button>
      <button class="btn danger small" onclick="deleteRow('sec_studies','${r.id}')">🗑 حذف</button></div></div>`).join('')
      :'<div class="card muted">لا عناصر بعد.</div>'}`;
  shell(`<div class="hero"><div class="muted" style="color:#cdd6f5">📖 آية اليوم</div>
    <div class="verse">«${esc(v[0])}»</div><div class="ref">${esc(v[1])} — ترجمة فاندايك</div>
    <div class="row" style="margin-top:10px"><button class="btn gold small" onclick="shareVerse()">مشاركة الآية</button></div></div>
  <div id="form"></div>
  <button class="btn" onclick="editStudy(null)">+ إضافة دراسة / خطة قراءة / آية</button>
  ${sec('دراسات','الدراسات')}${sec('خطة قراءة','خطة القراءة')}${sec('آيات','آيات محفوظة')}`);
}
window.editStudy=id=>{
  window._fields=[['title','العنوان / الشاهد','text',1],['category','التصنيف','select:دراسات,خطة قراءة,آيات'],
   ['author','الكاتب','text'],['study_date','التاريخ','date'],['body','النص الكامل','textarea']];
  window._title='دراسة';window._transform=null;editRow('sec_studies',id);
};
window.shareStudy=async id=>{const r=(cache.sec_studies||[]).find(x=>x.id===id);if(!r)return;
  const text=r.title+'\n'+(r.body||'');
  if(navigator.share){try{await navigator.share({title:r.title,text});return;}catch{}}
  try{await navigator.clipboard.writeText(text);toast('نُسخت الدراسة');}catch{toast('تعذّرت المشاركة');}};

/* الإعدادات والتسليم */
function settingsView(){
  shell(`<h2>الإعدادات والتسليم</h2>
  <div class="card"><h3>حساب أمين السر</h3><p class="kv">الاسم الحالي: <b>${esc(NAME)}</b><br>
  <span class="muted">الدخول بالرمز فقط، بلا بريد إلكتروني، حتى يسهل التسليم.</span></p>
  <label>تغيير اسم الحساب</label><input id="newName" value="${esc(NAME)}">
  <button class="btn" onclick="changeName()">حفظ الاسم</button></div>
  <div class="card"><h3>تغيير كلمة السر / الرمز</h3>
  <label>الرمز الحالي</label><input id="oldCode" type="password">
  <label>الرمز الجديد (6 على الأقل)</label><input id="newCode" type="password">
  <label>تأكيد الرمز الجديد</label><input id="newCode2" type="password">
  <button class="btn gold" onclick="changeCode()">تغيير الرمز</button></div>
  <div class="card"><h3>إشعارات الهاتف</h3><p class="muted">فعّلها مرة واحدة من متصفح Chrome على هاتفك لتصلك الإشعارات.</p>
  <button class="btn" onclick="enablePush()">🔔 تفعيل إشعارات الهاتف</button></div>
  <div class="card"><h3>تسليم التطبيق لأمين سر جديد</h3>
  <ol class="kv">
    <li>أعطِ الأمين الجديد <b>رابط التطبيق</b> و<b>رمز الدخول الحالي</b>.</li>
    <li>يدخل بالرمز، وينزّل التطبيق على شاشته الرئيسية من المتصفح.</li>
    <li>من هنا في «الإعدادات» يغيّر <b>اسم الحساب</b> إلى اسمه.</li>
    <li>ثم يغيّر <b>الرمز</b> إلى رمز جديد خاص به، فلا يعود رمزك صالحاً.</li>
    <li>أنت اضغط <b>قفل 🔒</b> في الأعلى لتسجيل خروجك من هاتفك.</li>
  </ol>
  <p class="muted">كل السجلات تبقى كما هي، والأمين الجديد يباشر عمله فوراً.</p></div>
  <div class="card"><button class="btn danger" onclick="document.getElementById('lockBtn').click()">تسجيل الخروج / قفل التطبيق</button></div>`);
}
window.changeName=async()=>{try{const r=await rpc('sec_change_name',{p_code:CODE,p_name:$('#newName').value.trim()});
  if(!r.ok)return toast(r.error);NAME=r.display_name;toast('حُفظ الاسم ✅');render();}catch(e){toast(e.message);}};
window.changeCode=async()=>{
  const o=$('#oldCode').value,n=$('#newCode').value,n2=$('#newCode2').value;
  if(n.length<6)return toast('الرمز الجديد قصير');
  if(n!==n2)return toast('الرمزان الجديدان غير متطابقين');
  try{const r=await rpc('sec_change_code',{p_old:o,p_new:n});
  if(!r.ok)return toast(r.error);CODE=n;localStorage.setItem('sec-code',n);toast('تغيّر الرمز ✅');}catch(e){toast(e.message);}};

window.enablePush=async()=>{
  try{
    if(!('serviceWorker'in navigator)||!('PushManager'in window))return toast('هذا المتصفح لا يدعم إشعارات الهاتف، افتح الرابط من Chrome');
    const perm=await Notification.requestPermission();
    if(perm!=='granted')return toast('لم يُسمح بالإشعارات');
    const reg=await navigator.serviceWorker.register('sw.js');
    await navigator.serviceWorker.ready;
    const sub=await reg.pushManager.subscribe({userVisibleOnly:true,
      applicationServerKey:Uint8Array.from(atob(VAPID_PUBLIC_KEY.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))});
    const j=sub.toJSON();
    try{await save('sec_push',{endpoint:j.endpoint,subscription:j});}catch(e){/* قد يكون مسجلاً */}
    await reg.showNotification('🔔 إشعارات أمانة السر مفعّلة',{body:'ستصلك إشعارات التطبيق على هذا الهاتف',icon:'icon.png'});
    toast('فُعّلت إشعارات الهاتف ✅');
  }catch(e){toast('تعذّر التفعيل: '+e.message);}
};

/* الدخول */
async function boot(){
  try{
    const st=await rpc('sec_status',{});
    if(!st.setup_done){
      $('#app').innerHTML=`<div class="card"><h2>إنشاء حساب أمين السر</h2>
      <p class="muted">أنشئ حسابك الآن، وبعدها يُغلق إنشاء الحسابات نهائياً.</p>
      <label>اسمك</label><input id="suName" placeholder="أمين السر">
      <label>اختر رمز دخول (6 أحرف أو أرقام على الأقل)</label><input id="suCode" type="password">
      <label>تأكيد الرمز</label><input id="suCode2" type="password">
      <button class="btn gold" style="width:100%" onclick="setup()">إنشاء الحساب والدخول</button>
      <p class="muted">احفظ رمزك جيداً؛ هو مفتاح التطبيق الوحيد، وبه تسلّمه لمن يأتي بعدك.</p></div>`;
      return;
    }
    if(CODE){
      const r=await rpc('sec_login',{p_code:CODE});
      if(r.ok){NAME=r.display_name;render();return;}
      localStorage.removeItem('sec-code');CODE='';
    }
    $('#app').innerHTML=`<div class="card"><h2>دخول أمين السر</h2>
    <p class="muted">أهلاً ${esc(st.display_name||'')} — أدخل رمزك للدخول.</p>
    <label>رمز الدخول</label><input id="liCode" type="password" onkeydown="if(event.key==='Enter')login()">
    <button class="btn gold" style="width:100%" onclick="login()">دخول</button></div>`;
  }catch(e){
    $('#app').innerHTML=`<div class="card"><h2>تعذّر الاتصال</h2><p>${esc(e.message)}</p>
    <p class="muted">تأكد من الإنترنت ثم حاول مرة ثانية.</p>
    <button class="btn" onclick="boot()">حاول مرة ثانية</button></div>`;
  }
}
window.boot=boot;
window.setup=async()=>{
  const name=$('#suName').value.trim(),c=$('#suCode').value,c2=$('#suCode2').value;
  if(c.length<6)return toast('الرمز قصير، 6 على الأقل');
  if(c!==c2)return toast('الرمزان غير متطابقين');
  try{const r=await rpc('sec_setup',{p_name:name,p_code:c});
  if(!r.ok)return toast(r.error);
  CODE=c;NAME=name||'أمين السر';localStorage.setItem('sec-code',c);toast('أُنشئ حسابك ✅');render();}
  catch(e){toast(e.message);}
};
window.login=async()=>{
  const c=$('#liCode').value;
  try{const r=await rpc('sec_login',{p_code:c});
  if(!r.ok)return toast(r.error);
  CODE=c;NAME=r.display_name;localStorage.setItem('sec-code',c);render();}
  catch(e){toast(e.message);}
};
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
boot();
