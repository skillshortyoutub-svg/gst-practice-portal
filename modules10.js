function m10v(id){const e=$(id);return e?(e.value||'').trim():''}
/* v19: trainer packs, GSTR-1A, profile/password, late fee, unknown-hash note. Practice only. */
if(typeof V==='object'){V['View Profile']=function(){return V['My Profile']()};
V['Change Password']=()=>card('Change Password',`<div class="note">This changes the password stored in <b>this browser only</b>. Demo accounts can be restored with Reset demo data. Password: 8–15 characters with upper, lower, number and a symbol (for example Demo@1234).</div>
<div class="row"><div><label class="req">Current password</label><input type="password" id="cp_old"></div>
<div><label class="req">New password</label><input type="password" id="cp_new"></div>
<div><label class="req">Re-enter new password</label><input type="password" id="cp_new2"></div></div>
<p id="cp_e"></p><button class="btn s" id="cp_go" type="button" onclick="m10changepw()">SUBMIT</button>`,'user');}
function m10changepw(){const o=m10v('cp_old'),n=m10v('cp_new'),n2=m10v('cp_new2'),e=[];
if(!U||U.pass!==o)e.push('Current password is not correct');
if(n!==n2)e.push('New passwords do not match');
if(typeof PASS_RE!=='undefined'&&!PASS_RE.test(n))e.push('New password does not meet the rules (try Demo@1234)');
if(e.length)return $('cp_e').innerHTML='<span class="err">'+e.join('<br>')+'</span>';
U.pass=n;const us=DB.get('users',[]),u=us.find(x=>x.gstin===G);if(u){u.pass=n;DB.set('users',us)}
$('cp_e').innerHTML='<span class="ok">Password changed (this browser only).</span>'}

/* GSTR-1 late fee (Notification 19/2021-CT practice rule) */
function lateFee1(p,nil){if(typeof lateFee!=='function'||typeof dueDate!=='function')return {days:0,cgst:0,sgst:0};
const due=new Date(dueDate('GSTR-1',p)),days=Math.max(0,Math.floor((new Date(today())-due)/864e5));
const per=nil?10:25,cap=typeof lfCap==='function'?lfCap(nil):1000;
return {days,cgst:Math.min(days*per,cap),sgst:Math.min(days*per,cap)}}
if(typeof file1==='function'){const _file1=file1;file1=function(){const {type,p}=R1,was=typeof filed==='function'&&!!filed(type,p),r=_file1.apply(this,arguments);if(!was&&(type==='GSTR-1'||type==='GSTR-1A')&&typeof filed==='function'&&filed(type,p)){const nil=!docsFor(type,p).length;window._lastLate1=lateFee1(p,nil)}return r}}
if(typeof view1==='function'){const _view1=view1;view1=function(){let h=_view1.apply(this,arguments);try{const {type,p}=R1||{};if(type==='GSTR-1'||type==='GSTR-1A'){const nil=!docsFor(type,p).length,lf=lateFee1(p,nil);if(lf.days>0)h=h.replace('</p>',`</p><div class="note" id="lf1_note">This ${type} is ${lf.days} day(s) past the due date. Practice late fee (19/2021-CT): <b>₹${lf.cgst} CGST + ₹${lf.sgst} SGST</b> (₹${nil?10:25}/day per Act, capped).</div>`)} }catch(e){}return h}}

/* 5.1 delay days independent of the nil rate */
if(typeof sysInt==='function'&&typeof lateFee==='function'){const _sysInt=sysInt;sysInt=function(d){const o=_sysInt(d);return o}}

/* GSTR-1A practice flow */
if(typeof docsFor==='function'){const _docsFor=docsFor;docsFor=function(type,p){const l=_docsFor(type,p);if(type==='GSTR-1'||type==='IFF')return l.filter(x=>x.src!=='GSTR-1A');if(type==='GSTR-1A')return (typeof docs==='function'?docs():[]).filter(x=>x.per===p&&x.src==='GSTR-1A');return l}}
if(typeof sys3b==='function'){const _sys3b=sys3b;sys3b=function(p){const s=_sys3b(p);try{const extra=(typeof docs==='function'?docs():[]).filter(x=>x.per===p&&x.src==='GSTR-1A'&&!x.cancelled);if(extra.length&&s){const add=typeof sumDocs==='function'?sumDocs(extra):null;if(add){H.forEach(h=>s.a[h]=(s.a[h]||0)+(add[h]||0));s.a.val=(s.a.val||0)+(add.val||0);s.src1a=extra.length}}}catch(e){}return s}}

function open1A(){R1={type:'GSTR-1A',p:S.p};if(typeof view1==='function'&&typeof filed==='function'&&filed('GSTR-1',S.p)){$('main').innerHTML=m10gstr1a();if(typeof m9afterShow==='function')m9afterShow('GSTR-1A');return}
$('main').innerHTML=m10gstr1a()}
function m10gstr1a(){const p=S.p,is1=typeof filed==='function'&&filed('GSTR-1',p),is3=typeof filed==='function'&&filed('GSTR-3B',p),isA=typeof filed==='function'&&filed('GSTR-1A',p);
const rows=(typeof docsFor==='function'?docsFor('GSTR-1A',p):[]);
if(!is1)return card('GSTR-1A (practice)',`<div class="note">GSTR-1A is used to add or amend outward supplies <b>after GSTR-1 is filed</b> and <b>before GSTR-3B</b> for the same period. File GSTR-1 first.</div><button class="btn s" onclick="show('Returns Dashboard')">Back to Returns Dashboard</button>`);
if(is3)return card('GSTR-1A (practice)',`<div class="note">GSTR-3B for ${periodLabel(p)} is already filed, so GSTR-1A is not available for this period (practice rule).</div>`+(isA?'<p>A GSTR-1A was filed earlier for this period.</p>':'')+`<button class="btn s" onclick="show('Returns Dashboard')">Back</button>`);
return card('FORM GSTR-1A — Additions / amendments to GSTR-1 (practice)',`<div class="note">Practice: use this form to add B2B invoices or credit notes that were missed in the filed GSTR-1. These rows flow into the GSTR-3B auto-draft. This is not an official GSTN upload.</div>
<div class="row"><div><label>Document type</label><select id="a1_tbl"><option value="4A">4A — B2B invoice</option><option value="9B">9B — Credit / Debit note (registered)</option></select></div>
<div><label class="req">Document No.</label><input id="a1_no"></div>
<div><label class="req">Date</label><input id="a1_dt" type="date" value="${today()}"></div>
<div><label class="req">Recipient GSTIN</label><input id="a1_g" placeholder="15-character GSTIN"></div>
<div><label class="req">Taxable value (₹)</label><input id="a1_v" type="number" min="0" value="0"></div>
<div><label>Rate %</label><select id="a1_r"><option>0</option><option>5</option><option selected>18</option><option>40</option></select></div></div>
<p id="a1_e"></p>
<button class="btn" id="a1_add" type="button" onclick="m10add1a()">ADD RECORD</button>
<h4>Records in this GSTR-1A</h4>
${rows.length?`<table><tr><th>Type</th><th>Doc</th><th>Recipient</th><th>Value</th><th>Tax</th></tr>${rows.map(d=>`<tr><td>${d.tbl}</td><td>${esc(d.no)}</td><td>${esc(d.gstin||d.to||'')}</td><td>${f(d.val)}</td><td>${f((d.igst||0)+(d.cgst||0)+(d.sgst||0))}</td></tr>`).join('')}</table>`:'<p class="empty-hint" id="a1_empty">No GSTR-1A records yet. Add at least one invoice, or file a NIL GSTR-1A.</p>'}
${isA?'<p class="ok">GSTR-1A already filed for this period.</p>':`<label><input type="checkbox" id="a1_decl"> I declare that the information is true (practice).</label><br>
<button class="btn s" id="a1_file" type="button" onclick="m10file1a()">FILE GSTR-1A WITH EVC</button>`}
<button class="btn" onclick="show('Returns Dashboard')">BACK</button>`,'gstr1')}
function m10add1a(){const no=m10v('a1_no'),g=m10v('a1_g').toUpperCase(),val=+m10v('a1_v')||0,rate=+m10v('a1_r')||0,e=[];
if(!no)e.push('Document number is required');if(!GSTIN_RE.test(g))e.push('Enter a valid recipient GSTIN');if(val<=0)e.push('Enter a taxable value');
if(e.length)return $('a1_e').innerHTML='<span class="err">'+e.join('<br>')+'</span>';
const inter=g.slice(0,2)!==U.state,tax=val*rate/100,rec={id:'1A'+Date.now(),tbl:m10v('a1_tbl'),no,date:m10v('a1_dt'),gstin:g,to:g,per:S.p,src:'GSTR-1A',val,rate,igst:inter?tax:0,cgst:inter?0:tax/2,sgst:inter?0:tax/2,cess:0,pos:g.slice(0,2)};
const l=(typeof docs==='function'?docs():[]);l.push(rec);put('docs',l);window._last1A=rec.no;open1A()}
function m10file1a(){if(!$('a1_decl')||!$('a1_decl').checked)return alert('Select the declaration checkbox');
if(typeof evc==='function'&&!evc('GSTR-1A'))return;
const p=S.p,s=typeof sumDocs==='function'?sumDocs(docsFor('GSTR-1A',p)):{},arn=(typeof addRet==='function'?addRet('GSTR-1A',p,{sum:s}):'AA'+p);
const lf=lateFee1(p,!docsFor('GSTR-1A',p).length);
alert('GSTR-1A for '+(typeof periodLabel==='function'?periodLabel(p):p)+' has been filed (practice). ARN '+arn+(lf.days?' Late fee (practice): ₹'+lf.cgst+' + ₹'+lf.sgst+'.':''));
open1A()}
if(typeof V==='object')V['GSTR-1A']=()=>m10gstr1a();

if(typeof V==='object'&&V['Returns Dashboard']){const _rd=V['Returns Dashboard'];V['Returns Dashboard']=function(){let h=_rd();try{const p=S.p,is1=filed('GSTR-1',p),is3=filed('GSTR-3B',p),isA=filed('GSTR-1A',p),comp=typeof COMP!=='undefined'&&COMP;
if(!comp&&is1&&h.indexOf('id="btn_gstr1a"')<0){const st=isA?'Filed':is3?'Closed (3B filed)':'Available';
const t='<div class="tile" id="t_gstr1a"><h4>GSTR-1A — Additions / amendments to GSTR-1</h4><p>Due Date: <b>With GSTR-3B</b><br>Status: <span class="st">'+st+'</span></p><button class="btn s" id="btn_gstr1a" onclick="open1A()">'+(isA?'VIEW':'PREPARE ONLINE')+'</button></div>';
const last=h.lastIndexOf('class="tile"');if(last>=0){const btn=h.indexOf('</button>',last),end=h.indexOf('</div>',btn);if(end>0)h=h.slice(0,end+6)+t+h.slice(end+6)}else h+=t}
}catch(e){}return h}}

/* unknown hash note */
(function(){if(typeof show!=='function'||typeof V!=='object')return;
const _show=show;window.show=function(k){const known=!k||!!V[k]||k==='Logout'||k==='Dashboard';
const r=_show.apply(this,arguments);
if(!known&&k&&$('main')&&!document.getElementById('m10miss')){
  const L=((typeof GPP_I18N!=='undefined'&&typeof currentLang==='function'&&GPP_I18N[currentLang()])||{}).notfound||'This practice screen was not found. Showing the dashboard instead.';
  $('main').insertAdjacentHTML('afterbegin',`<div class="note" id="m10miss">${L} (<code>${esc(k)}</code>)</div>`)}
return r}})();

/* trainer pack on Practice Tasks */
function m10pack(){try{const q=new URLSearchParams(location.search);const raw=q.get('pack')||(location.hash.match(/pack=([^&]+)/)||[])[1]||sessionStorage.getItem('gpp_trainer_pack');if(!raw)return null;
let o;if(raw.trim().startsWith('{'))o=JSON.parse(raw);else{const s=raw.replace(/-/g,'+').replace(/_/g,'/');o=JSON.parse(decodeURIComponent(escape(atob(s))))}
if(o&&o.v&&Array.isArray(o.checks)){sessionStorage.setItem('gpp_trainer_pack',typeof raw==='string'&&!raw.trim().startsWith('{')?raw:btoa(unescape(encodeURIComponent(JSON.stringify(o)))));return o}}catch(e){return null}return null}
function m10scorePack(pack,ctx){const results=(pack.checks||[]).map(ch=>{let ok=false,skip=false;
try{if(ch.id&&typeof m9assignments==='function'){const a=m9assignments().find(x=>x.id===ch.id);if(a)ok=!!a.ok()}
if(ch.filed){const [type,per]=ch.filed,p=per||((ctx&&ctx.period)||(typeof m9period==='function'?m9period():''));ok=typeof m9isFiled==='function'?!!m9isFiled(type,p):ok}
if(ch.minEwb){ok=(typeof m9ewb==='function'?m9ewb():[]).length>=ch.minEwb}
if(ch.custom)ok=!!ch.done}catch(e){ok=false}
return {title:ch.title||ch.id||'Check',ok,id:ch.id}})
const total=results.length,pass=results.filter(x=>x.ok).length;return {results,total,pass,pct:total?Math.round(pass*100/total):0,title:pack.title||'Trainer assignment'}}
if(typeof V==='object'&&V['Practice Tasks']){const _pt=V['Practice Tasks'];V['Practice Tasks']=function(){let h=_pt();const pack=m10pack();
if(pack){const s=m10scorePack(pack,{});h=h.replace('<p>These checks',`<div class="card" id="trainer_pack" style="border:2px solid #1fb8ae"><h3>Trainer assignment: ${esc(s.title)}</h3><p>${esc(pack.note||'')}</p><div class="asg-score"><div class="mark">${s.pct}%</div><div>${s.pass} of ${s.total} required checks</div></div><ul class="asg">${s.results.map(r=>`<li><span class="${r.ok?'ok':'no'}">${r.ok?'PASS':'TO DO'}</span> — ${esc(r.title)}</li>`).join('')}</ul><p><a href="trainer.html">Open trainer tools</a></p></div><p>These checks`)}
h=h.replace('</p>','</p><p><a class="btn s" href="trainer.html" id="tr_link">Trainer: create or mark an assignment</a></p>');
return h}}

/* empty-state helper used by a few lists — cheap CSS already added */
