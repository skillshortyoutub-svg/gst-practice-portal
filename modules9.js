/* v18 student features — practice only, dummy data. Safe to load on GST dashboard, tasks.html and e-Way Bill pages. */
function hintLang(){return localStorage.getItem('gpp_hint_lang')||'en'}
function setHintLang(l){localStorage.setItem('gpp_hint_lang',l==='hi'?'hi':'en');document.documentElement.lang=hintLang()==='hi'?'hi':'en';const lab=document.getElementById('hintLangLab');if(lab)lab.textContent=hintLang()==='hi'?'Hindi':'English';document.querySelectorAll('.hintbox').forEach(el=>{const k=el.getAttribute('data-hint');if(k)el.outerHTML=hintBox(k)});if(typeof applyI18n==='function')applyI18n()}
function toggleHintLang(){setHintLang(hintLang()==='hi'?'en':'hi')}
const HINTS={
'GSTR-1':{en:['Open Returns Dashboard, pick the tax period, then Prepare Online.','Add or check B2B (table 4A) and B2C invoices. Tax is auto-computed from place of supply.','Complete Table 12 (HSN) — B2B and B2C have separate tabs. Table 13 (documents issued) is mandatory before filing.','Save, preview, tick the declaration, and file with EVC, e-sign or DSC (all are practice simulations).'],
hi:['रिटर्न डैशबोर्ड खोलें, कर अवधि चुनें, फिर Prepare Online करें।','B2B (तालिका 4A) और B2C इनवॉइस जोड़ें या जाँचें। कर, सप्लाई के स्थान से अपने-आप लगता है।','तालिका 12 (HSN) पूरी करें — B2B और B2C अलग टैब हैं। फाइल करने से पहले तालिका 13 आवश्यक है।','सेव करें, प्रीव्यू देखें, घोषणा पर टिक करें, और EVC / ई-साइन / DSC (सभी अभ्यास) से फाइल करें।']},
'GSTR-3B':{en:['Table 3.1 is auto-drafted from GSTR-1 / IFF for this period. Check any red-flag differences before you edit.','Claim ITC in Table 4 using GSTR-2B as the source. RCM, if any, is in 3.1(d) and the ITC side of Table 4.','Interest (18% p.a. on tax paid in cash) and late fee, if the return is late, appear in Table 5.1 / 6.1.','Create a challan for any cash shortfall, offset liability from cash and credit ledgers, then file.'],
hi:['तालिका 3.1 इस अवधि के GSTR-1 / IFF से अपने-आप भरती है। बदलने से पहले लाल अंतर जाँचें।','तालिका 4 में ITC, GSTR-2B के आधार पर दावा करें। RCM हो तो 3.1(d) और तालिका 4 में दिखेगा।','देरी पर ब्याज (नकद कर पर 18% वार्षिक) और विलंब शुल्क तालिका 5.1 / 6.1 में आता है।','कमी के लिए चालान बनाएँ, कैश और क्रेडिट लेजर से समायोजन करें, फिर फाइल करें।']},
'Create Challan':{en:['Monthly filers use “Any other payment”. QRMP taxpayers in M1/M2 of a quarter can use “Monthly payment for quarterly return”.','VIEW LEDGER BALANCE shows cash, credit and outstanding liability before you decide the amount.','Enter amounts under each major head (IGST, CGST, SGST, Cess) and minor head (tax, interest, late fee, etc.).','Choose a practice payment mode. OTC / NEFT stay “Awaiting Bank Clearance” and corporate net banking stays “Awaiting Bank Confirmation” until you simulate bank confirmation.'],
hi:['मासिक फाइलर “Any other payment” चुनें। तिमाही (QRMP) करदाता तिमाही के पहले दो महीनों में “Monthly payment for quarterly return” चुन सकते हैं।','राशि तय करने से पहले VIEW LEDGER BALANCE से कैश, क्रेडिट और बकाया देखें।','प्रत्येक प्रमुख शीर्ष (IGST, CGST, SGST, Cess) और उप-शीर्ष (कर, ब्याज, विलंब शुल्क) में राशि भरें।','अभ्यास भुगतान मोड चुनें। OTC / NEFT “Awaiting Bank Clearance” और कॉर्पोरेट नेट बैंकिंग “Awaiting Bank Confirmation” में रहते हैं, जब तक बैंक पुष्टि सिमुलेट न करें।']},
'Generate New':{en:['Part A: document type, number and date, from/to GSTIN, places, pincodes and the approximate distance.','Add at least one item with HSN, taxable value and tax rate. Distance is used to compute validity (usually 1 day per 200 km, ending 23:59:59 IST).','Part B (vehicle / transporter) can be filled now or updated later. A transporter ID can be assigned if you will not add a vehicle yet.','Submit to get a 12-digit practice e-way bill number and a QR marked PRACTICE ONLY — it is not valid for real transport.'],
hi:['भाग A: दस्तावेज़ का प्रकार, संख्या और तारीख, From/To GSTIN, स्थान, पिनकोड और अनुमानित दूरी।','कम से कम एक आइटम HSN, करयोग्य मूल्य और दर के साथ जोड़ें। वैधता दूरी से बनती है (आमतौर पर 200 किमी पर 1 दिन, IST 23:59:59 तक)।','भाग B (वाहन / ट्रांसपोर्टर) अभी या बाद में भर सकते हैं। वाहन न हो तो ट्रांसपोर्टर ID लगा सकते हैं।','सबमिट करने पर 12 अंकों का अभ्यास e-way bill और PRACTICE ONLY QR मिलता है — असली परिवहन के लिए मान्य नहीं है।']}
};
HINTS['IFF']=HINTS['GSTR-1'];HINTS['Reason For Challan']=HINTS['Create Challan'];HINTS['EWB for Gold']=HINTS['Generate New'];
function hintBox(key){const h=HINTS[key];if(!h)return '';const lang=hintLang(),steps=h[lang]||h.en;
return `<div class="hintbox open" data-hint="${esc(key)}" id="hint_${key.replace(/\s+/g,'_')}"><div class="hintbar"><b>Help / Explain — ${esc(key)}</b><button type="button" id="hint_lang" onclick="toggleHintLang()">${lang==='hi'?'English':'Hindi'}</button><button type="button" id="hint_tog" onclick="this.closest('.hintbox').classList.toggle('open')">${lang==='hi'?'छिपाएँ / दिखाएँ':'Hide / show'}</button></div><ol>${steps.map(s=>`<li>${s}</li>`).join('')}</ol></div>`}
function m9hintKey(k){if(!k)return '';if(HINTS[k])return k;if(/GSTR-1|IFF/i.test(k))return 'GSTR-1';if(/GSTR-3B/.test(k))return 'GSTR-3B';if(/Challan/.test(k))return 'Create Challan';if(k==='Generate New'||k==='EWB for Gold')return k==='EWB for Gold'?'EWB for Gold':'Generate New';return ''}
function m9afterShow(k){const key=m9hintKey(k);const host=document.getElementById('main')||document.getElementById('mn');if(!host)return;
if(key && !host.querySelector('.hintbox'))host.insertAdjacentHTML('afterbegin',hintBox(key))
if(/GSTR-2B|Invoice Management System|IMS/.test(k||''))sessionStorage.setItem('gpp_task_2b','1')}

/* ----- progress export / import / reset ----- */
function m9exportKeys(){const o={v:18,exportedAt:new Date().toISOString(),store:{}};
for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&(k.startsWith('gpp_')||k==='gpp_hint_lang'))o.store[k]=localStorage.getItem(k)}
o.hintLang=hintLang();return o}
function m9exportProgress(){const o=m9exportKeys(),blob=new Blob([JSON.stringify(o,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='gst-practice-progress.json';a.click();window._lastExport=o;return o}
function m9importProgress(file){const r=new FileReader();r.onload=()=>{let o;try{o=JSON.parse(r.result)}catch(e){alert('That file is not valid JSON.');return}
if(!o||!o.store||typeof o.store!=='object'){alert('This is not a GST Practice Portal progress file.');return}
if(!confirm('Import this practice progress? It will replace matching data stored in this browser.'))return;
Object.keys(o.store).forEach(k=>{if(k.startsWith('gpp_'))localStorage.setItem(k,o.store[k])});if(o.hintLang)setHintLang(o.hintLang);alert('Progress imported. The page will reload.');location.reload()};r.readAsText(file)}
function m9resetSoft(){if(typeof resetDemo==='function'){resetDemo(1);alert('Demo taxpayers have been reset.');location.reload()}else if(confirm('Clear practice data in this browser?')){Object.keys(localStorage).forEach(k=>{if(k.startsWith('gpp_'))localStorage.removeItem(k)});location.reload()}}

/* ----- assignments + score ----- */
function m9period(){if(typeof S!=='undefined'&&S&&S.p)return S.p;if(typeof dMonths==='function')return dMonths(1)[0];const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-1);return d.toISOString().slice(0,7)}
function m9G(){return (typeof G==='string'&&G)?G:sessionStorage.getItem('gpp_session')||sessionStorage.getItem('ewb_session')||''}
function m9rets(){if(typeof rets==='function')return rets();const g=m9G();return g&&typeof DB!=='undefined'?DB.get(g+'_returns',[]):[]}
function m9isFiled(type,per){if(typeof filed==='function')return !!filed(type,per);return m9rets().some(r=>r.type===type&&String(r.period).slice(0,7)===per&&/Filed/i.test(r.status||''))}
function m9ch(){if(typeof get==='function')return get('ch',[]);const g=m9G();return g&&typeof DB!=='undefined'?DB.get(g+'_ch',[]):[]}
function m9ewb(){if(typeof get==='function')return get('ewb',[]);const g=m9G();return g&&typeof DB!=='undefined'?DB.get(g+'_ewb',[]):[]}
function m9user(){return (typeof U==='object'&&U)?U:(m9G()&&typeof userBy==='function'?userBy(m9G()):null)}
function m9assignments(){const per=m9period(),u=m9user(),comp=u&&(u.b&&u.b.comp==='Yes'||u.comp==='Yes');
const a=[
{id:'gstr1',title:'File GSTR-1 / IFF for '+per,ok:()=>m9isFiled('GSTR-1',per)||m9isFiled('IFF',per),skip:!!comp,go:'Returns Dashboard'},
{id:'gstr3b',title:'File GSTR-3B for '+per,ok:()=>m9isFiled('GSTR-3B',per),skip:!!comp,go:'Returns Dashboard'},
{id:'cmp08',title:'File CMP-08 for the current quarter',ok:()=>m9rets().some(r=>/CMP-08/.test(r.type)&&/Filed/i.test(r.status||'')),skip:!comp,go:'Returns Dashboard'},
{id:'challan',title:'Create a challan and mark it Paid (or confirm the bank)',ok:()=>m9ch().some(c=>/Paid|PAID/i.test(c.st||c.status||'')),go:'Create Challan'},
{id:'ewb',title:'Generate at least one e-way bill',ok:()=>m9ewb().length>0,go:'e-Way Bill'},
{id:'gstr2b',title:'Review GSTR-2B or the Invoice Management System',ok:()=>!!sessionStorage.getItem('gpp_task_2b'),skip:!!comp,go:'GSTR-2B'},
{id:'notice',title:'Open View Notices and Orders (and reply if one is open)',ok:()=>{const n=(typeof get==='function'?get('notices',[]):[]);return sessionStorage.getItem('gpp_task_notice')||n.some(x=>/Replied|Closed/i.test(x.status||''))},go:'View Notices and Orders'}
];return a.filter(x=>!x.skip)}
function m9score(){const a=m9assignments(),pass=a.filter(x=>{try{return !!x.ok()}catch(e){return false}});return {a,pass:pass.length,total:a.length,pct:a.length?Math.round(pass.length*100/a.length):0}}
function m9scorePanel(){if(!m9G())return `<div class="note">Log in with a demo taxpayer to auto-check these assignments and see your score.</div>`;
const s=m9score();
return `<div class="asg-score"><div class="mark" id="asg_pct">${s.pct}%</div><div style="flex:1"><div class="bar"><i style="width:${s.pct}%"></i></div><p>${s.pass} of ${s.total} practice checks passed</p></div><button class="btn s" id="asg_re" type="button" onclick="typeof show==='function'?show('Practice Tasks'):location.reload()">Re-check</button></div>
<ul class="asg" id="asg_list">${s.a.map(x=>`<li><span class="${x.ok()?'ok':'no'}">${x.ok()?'PASS':'TO DO'}</span> — ${esc(x.title)}${x.go&&typeof show==='function'?` <a href="#" onclick="show('${x.go}');return false">Open</a>`:''}</li>`).join('')}</ul>`}

const CASES=[
{id:'late3b',name:'Late GSTR-3B with interest',login:'monthly',blurb:'A Maharashtra monthly filer with GSTR-3B still pending and interest / late-fee practice.'},
{id:'qrmp',name:'QRMP / IFF month',login:'qrmp',blurb:'A Gujarat QRMP firm: IFF in M1/M2, quarterly GSTR-1 and GSTR-3B, PMT-06.'},
{id:'comp',name:'Composition CMP-08',login:'comp',blurb:'A composition dealer who files CMP-08 each quarter and GSTR-4 annually.'},
{id:'large',name:'Large regular + e-invoice',login:'large',blurb:'A Karnataka company above the e-invoice threshold, with TDS/TCS and annual return practice.'},
{id:'wb',name:'West Bengal inter-State supplies',login:'wb',blurb:'A West Bengal taxpayer (GSTIN starts with 19) for inter-State tax and e-way bills.'},
{id:'trans',name:'Transporter e-Way Bill desk',login:'trans',blurb:'Log in to the e-Way Bill system as demo_trans and update Part B on assigned bills.'}
];
function m9loadCase(id){const c=CASES.find(x=>x.id===id);if(!c)return;
if(!confirm('Open the “'+c.name+'” case? You will be signed in as the '+c.login+' demo taxpayer (password Demo@1234).'))return;
if(c.login==='trans'){if(typeof seedPracticeTransporter==='function')seedPracticeTransporter();const tid=(typeof DB!=='undefined'&&(DB.get('ewb_transin',[]).find(x=>x.user==='demo_trans')||{})).tid;if(tid){sessionStorage.setItem('ewb_session',tid);sessionStorage.setItem('ewb_role','transporter');sessionStorage.removeItem('ewb_officer');location.href=(location.pathname.indexOf('/ewb/')>=0?'':'ewb/')+'main.html';return}location.href='ewb/index.html';return}
if(typeof demoLogin==='function')demoLogin(c.login);else location.href='login.html'}
function m9casesPanel(){return `<div class="casegrid">${CASES.map(c=>`<div class="casecard"><h4>${esc(c.name)}</h4><p>${esc(c.blurb)}</p><button class="btn s" type="button" id="case_${c.id}" onclick="m9loadCase('${c.id}')">Load case</button></div>`).join('')}</div>`}
function m9toolsRow(){return `<p><button class="btn s" type="button" id="prg_ex" onclick="m9exportProgress()">Export progress (JSON)</button>
<label class="btn s" style="display:inline-block;margin-left:8px">Import progress<input type="file" id="prg_im" accept="application/json,.json" style="display:none" onchange="if(this.files[0])m9importProgress(this.files[0])"></label>
<button class="btn" type="button" id="prg_rs" onclick="m9resetSoft()">Reset demo data</button></p>`}

/* ----- printable / PDF of filed returns ----- */
function m9returnLines(r){const u=m9user()||{};const lines=[
'GST PRACTICE PORTAL — FILED RETURN (PRACTICE / TRAINING ONLY)',
'This is not an official GST acknowledgement. Dummy data only.',
'GSTIN: '+(u.gstin||m9G()||'-'),
'Legal name: '+(u.legal||'-'),
'Return type: '+(r.type||'-'),
'Financial year: '+(r.fy||'-'),
'Tax period: '+(r.period||'-'),
'Date of filing: '+(r.date||'-'),
'ARN: '+(r.arn||'-'),
'Mode: '+(r.mode||'EVC'),
'Status: '+(r.status||'Filed'),
'',
'Figures below are a practice summary, not a statutory copy of the return.',
];
const d=r.data||{};
if(d.out||d.liab||d.cash){lines.push('— Summary —')}
if(d.out)lines.push('Outward supplies (practice): '+JSON.stringify(d.out));
if(d.cash)lines.push('Cash paid (practice): '+JSON.stringify(d.cash));
lines.push('','Generated: '+new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})+' IST');
return lines}
function m9pdfBlob(title,lines){const esc=s=>String(s).replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');
let cmd='BT\n0.85 0.15 0.15 rg /F1 36 Tf 1 0 0 1 70 420 Tm 45 Tz (PRACTICE / TRAINING ONLY) Tj\n0 g 100 Tz\n/F1 14 Tf 1 0 0 1 50 800 Tm ('+esc(title)+') Tj\n/F1 9 Tf\n';
let y=780;lines.forEach(l=>{y-=12;cmd+='1 0 0 1 50 '+y+' Tm ('+esc(String(l).slice(0,110))+') Tj\n'});cmd+='ET\n';
const o5='5 0 obj<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>endobj\n';
const o4='4 0 obj<< /Length '+cmd.length+' >>stream\n'+cmd+'endstream\nendobj\n';
const o3='3 0 obj<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>endobj\n';
const o2='2 0 obj<< /Type /Pages /Kids [3 0 R] /Count 1 >>endobj\n';
const o1='1 0 obj<< /Type /Catalog /Pages 2 0 R >>endobj\n';
let out='%PDF-1.4\n',offs=[];
[o1,o2,o3,o4,o5].forEach(p=>{offs.push(out.length);out+=p});
let xr='xref\n0 6\n0000000000 65535 f \n';offs.forEach(o=>{xr+=String(o).padStart(10,'0')+' 00000 n \n'});
out+=xr+'trailer<< /Size 6 /Root 1 0 R >>\nstartxref\n'+out.length+'\n%%EOF';
return new Blob([out],{type:'application/pdf'})}
function m9downloadPdf(r){const lines=m9returnLines(r),blob=m9pdfBlob('Filed return (practice)',lines),a=document.createElement('a');
a.href=URL.createObjectURL(blob);a.download=(r.type||'return').replace(/\s+/g,'_')+'_'+(r.period||'')+'_practice.pdf';a.click();window._lastPDF={name:a.download,size:blob.size,lines};return blob}
function m9printReturn(type,period){const r=m9rets().find(x=>x.type===type&&String(x.period)===String(period));if(!r){alert('That return was not found.');return}
const lines=m9returnLines(r);
const w=window.open('','_blank');if(!w){m9downloadPdf(r);return}
w.document.write(`<!doctype html><html><head><title>Practice return ${esc(r.type)} ${esc(r.period)}</title><style>body{font-family:Verdana,Arial,sans-serif;padding:32px;color:#111}h1{font-size:18px}.wm{position:fixed;top:36%;left:6%;font-size:56px;color:#c0392b;opacity:.12;transform:rotate(-28deg);font-weight:700;pointer-events:none}pre{white-space:pre-wrap;font-size:12px;line-height:1.5}</style></head><body>
<div class="wm">PRACTICE / TRAINING ONLY</div>
<h1>GST Practice Portal — filed return</h1>
<p><button onclick="window.print()">Print / Save as PDF</button> <button onclick="opener&&opener.m9downloadPdf(opener.m9rets().find(x=>x.type==='${String(type).replace(/'/g,"\\'")}'&&String(x.period)==='${String(period).replace(/'/g,"\\'")}'))">Download PDF</button></p>
<pre>${esc(lines.join('\n'))}</pre></body></html>`);w.document.close();window._lastPrint={type,period}}

/* ----- GST view hooks ----- */
function m9patchFiled(){if(typeof V!=='object')return;
V['Practice Tasks']=()=>card('Practice Tasks & Case Studies',`<p>These checks look at the data in <b>this browser</b> for the taxpayer you are signed in as. They are for learning, not official compliance.</p>`+m9scorePanel()+`<h4>Case studies (one click)</h4>`+m9casesPanel()+`<h4>Save or move your practice</h4>`+m9toolsRow()+`<p><a href="tasks.html">Open the longer step-by-step task list</a> · <a href="help.html">Practice help</a></p>`,'user')}
function m9injectPrintCol(){const t=document.getElementById('vfT');if(!t||t.dataset.m9==='1')return;t.dataset.m9='1';
const hr=t.querySelector('tr');if(hr&&!/Print/.test(hr.textContent))hr.insertAdjacentHTML('beforeend','<th>Print / PDF</th>');
[...t.querySelectorAll('tr')].slice(1).forEach(tr=>{if(tr.cells.length<6)return;const type=tr.cells[0].textContent.trim(),per=tr.cells[2].textContent.trim();
const period=typeof periodLabel==='function'?(m9rets().find(r=>r.type===type&&(periodLabel(r.period)===per||String(r.period)===per))||{}).period||per:per;
tr.insertAdjacentHTML('beforeend',`<td><button class="btn sm" type="button" onclick="m9printReturn('${type.replace(/'/g,"\\'")}','${String(period).replace(/'/g,"\\'")}')">Print</button> <button class="btn sm s" type="button" onclick="(function(){const r=m9rets().find(x=>x.type==='${type.replace(/'/g,"\\'")}'&&(String(x.period)==='${String(period).replace(/'/g,"\\'")}'||(typeof periodLabel==='function'&&periodLabel(x.period)==='${per.replace(/'/g,"\\'")}')) );if(r)m9downloadPdf(r)})()">PDF</button></td>`)})}
const _m9after=m9afterShow;
m9afterShow=function(k){_m9after(k);if(k==='View e-Filed Returns')try{m9injectPrintCol()}catch(e){}if(k==='View Notices and Orders')sessionStorage.setItem('gpp_task_notice','1')}

if(typeof V==='object')m9patchFiled();
if(typeof show==='function'){const _show=show;window.show=function(k){const r=_show.apply(this,arguments);try{m9afterShow(k)}catch(e){}return r}}
if(typeof X==='object'&&X['Generate New']){const _gn=X['Generate New'];X['Generate New']=()=>hintBox('Generate New')+_gn();if(X['EWB for Gold']){const _g=X['EWB for Gold'];X['EWB for Gold']=()=>hintBox('EWB for Gold')+_g()}}
document.documentElement.lang=hintLang()==='hi'?'hi':'en';
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{const lab=document.getElementById('hintLangLab');if(lab)lab.textContent=hintLang()==='hi'?'Hindi':'English'});
else{const lab=document.getElementById('hintLangLab');if(lab)lab.textContent=hintLang()==='hi'?'Hindi':'English'}
(function(){const k=decodeURIComponent((location.hash||'').slice(1));if(k&&typeof m9afterShow==='function')try{m9afterShow(k)}catch(e){}})();
