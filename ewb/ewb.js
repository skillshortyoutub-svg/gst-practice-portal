/* e-Way Bill Practice System – PRACTICE ONLY, dummy data. Shares localStorage with GST Practice Portal (gpp_<GSTIN>_ewb / _cewb). */
const OFF=sessionStorage.getItem('ewb_officer')==='1';
let G=sessionStorage.getItem('ewb_session');
let U=G&&userBy(G);
const TR=(!U&&G)?(DB.get('ewb_transin',[]).find(x=>x.tid===G||x.user===G)):null;
if(TR){G=TR.tid;U={legal:TR.name,state:TR.st||'27',gstin:TR.tid,ppob:{city:'',pin:''},demo:false}}
const ROLE=OFF?'officer':(TR?'transporter':'taxpayer');
if(!U&&!OFF)location.href='index.html';
const gk=(k,d)=>DB.get(G+'_'+k,d),pk=(k,v)=>DB.set(G+'_'+k,v);
const EL=()=>ROLE==='transporter'?assignedToMe():gk('ewb',[]),ES=l=>pk('ewb',l);
function assignedToMe(){const out=[];Object.keys(localStorage).forEach(k=>{const m=k.match(/^gpp_([A-Z0-9]{15})_ewb$/);if(!m)return;JSON.parse(localStorage.getItem(k)||'[]').forEach(w=>{if(w.tid===G)out.push({...w,_owner:m[1]})})});return out.sort((a,b)=>b.t.localeCompare(a.t))}
function collectIn(){const by={};(JSON.parse(localStorage.getItem('gpp_'+G+'_ewbin')||'[]')||[]).forEach(w=>by[w.no]=w);
Object.keys(localStorage).forEach(k=>{const m=k.match(/^gpp_([A-Z0-9]{15})_ewb$/);if(!m||m[1]===G)return;JSON.parse(localStorage.getItem(k)||'[]').forEach(w=>{if(w.toG===G)by[w.no]=Object.assign({fromG:m[1],fromName:(userBy(m[1])||{}).legal||w.fromName||''},w,by[w.no]||{})})});
const l=Object.values(by);localStorage.setItem('gpp_'+G+'_ewbin',JSON.stringify(l));return l}
const Ein=()=>collectIn();
const NOW=()=>new Date().toISOString(),DT=t=>t?new Date(t).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kolkata'})+' IST':'-';
const VRE=/^([A-Z]{2}[0-9]{1,2}[A-Z]{0,3}[0-9]{4}|TR[A-Z0-9]{7,13}|BP[A-Z0-9]{7,13})$/;
const EWBNO=()=>'1'+String(Math.floor(Math.random()*1e11)).padStart(11,'0'),CEWBNO=()=>String(Math.floor(1e9+Math.random()*9e9));
function vUpto(t,dist,odc){/* ends 23:59:59 IST */const d=new Date(new Date(t).getTime()+198e5),n=Math.max(1,Math.ceil(dist/(odc?20:200)));return new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()+n,18,29,59)).toISOString()}
const v=id=>($(id)?$(id).value.trim():''),N=x=>(+x||0);
const box=(t,h)=>`<div class="pt">${t}</div><div class="bx">${h}</div>`;
const fld=(l,id,o={})=>`<div><label class="${o.r?'req':''}">${l}</label>${o.sel?`<select id="${id}">${o.sel.map(x=>`<option${x===o.val?' selected':''}>${x}</option>`).join('')}</select>`:`<input id="${id}" value="${esc(o.val||'')}" ${o.type?`type="${o.type}"`:''} ${o.list?`list="${o.list}"`:''} placeholder="${o.ph||''}">`}</div>`;
const tbl=(h,rows)=>`<table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.length?rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join(''):`<tr><td colspan="${h.length}">No records found</td></tr>`}</table>`;
const stOf=w=>w.st!=='Active'?w.st:(w.vu&&Date.now()>new Date(w.vu)?'Expired':(!w.veh||!w.veh.length?'Part-B Pending':'Active'));
const find=no=>EL().find(x=>x.no===no);
function save(w){if(ROLE==='transporter'&&w._owner){const key='gpp_'+w._owner+'_ewb';const l=JSON.parse(localStorage.getItem(key)||'[]');const i=l.findIndex(x=>x.no===w.no);if(i>=0){l[i]=w;localStorage.setItem(key,JSON.stringify(l))}return}
const l=gk('ewb',[]),i=l.findIndex(x=>x.no===w.no);if(i<0)l.unshift(w);else l[i]=w;ES(l);
if(w.toG&&w.toG!=='URP'&&w.toG!==G){const k='gpp_'+w.toG+'_ewbin';const t=JSON.parse(localStorage.getItem(k)||'[]');const rec=Object.assign({},w,{fromG:G,fromName:(U&&U.legal)||''});const j=t.findIndex(x=>x.no===w.no);if(j<0)t.unshift(rec);else t[j]=rec;localStorage.setItem(k,JSON.stringify(t))}}

function msg(id,t,ok){$(id).innerHTML=`<span class="${ok?'ok':'err'}">${t}</span>`}
function csv(name,h,rows){const s=[h,...rows].map(r=>r.map(c=>'"'+String(c??'').replace(/<[^>]+>/g,'').replace(/"/g,'""')+'"').join(',')).join('\n');window._lastCSV={name,s};const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'text/csv'}));a.download=name+'.csv';a.click()}
/* masters (seeded) */
function M(k){let m=gk('ewbm_'+k,null);if(m)return m;const oth=(typeof SAMPLE!=='undefined'?SAMPLE:[]).filter(s=>s.status==='Active').slice(0,6);
m=k==='clients'?oth.map(s=>({gstin:s.gstin,name:s.legal||s.trade||'Demo Client',state:s.gstin.slice(0,2),pin:'',place:''})):k==='products'?[{name:'Mobile handsets',hsn:'8517',unit:'NOS',rate:18},{name:'Tea (packed)',hsn:'0902',unit:'KGS',rate:5},{name:'Corrugated boxes',hsn:'4819',unit:'NOS',rate:12}]:[{tid:mkTID('27','AAACD1234R'),name:'Demo Roadways'},{tid:mkTID('29','AAACS5678Q'),name:'Sample Logistics'}];pk('ewbm_'+k,m);return m}
function mkTID(st,pan){const b=st+pan+'1Z';return b+gstinChecksum(b)}
function seedIn(){collectIn();if(gk('ewbin_seeded',null))return;const s=(typeof SAMPLE!=='undefined'?SAMPLE:[]).find(x=>x.status==='Active'&&x.gstin!==G)||{gstin:'27AAAAA0000A1Z5',legal:'Demo Supplier'};
const mk=(h,dn)=>{const t=new Date(Date.now()-h*36e5).toISOString(),tv=50000;return {no:EWBNO(),t,fromG:s.gstin,fromName:s.legal||'Demo Supplier',toG:G,dtype:'Tax Invoice',dno:dn,dd:t.slice(0,10),pn:'Corrugated boxes',hsn:'4819',tv,tot:tv*1.12,st:'Active',vu:vUpto(t,300),veh:[{v:'MH14XY4321',t}]}};
const cur=collectIn();if(!cur.some(w=>w.dno==='SUP/IN/11')){cur.unshift(mk(100,'SUP/IN/07'));cur.unshift(mk(10,'SUP/IN/11'));localStorage.setItem('gpp_'+G+'_ewbin',JSON.stringify(cur))}pk('ewbin_seeded',1)}

/* menu */
const MENU=OFF?[['Officer',['Officer Verification (Simulation)','Enrolment for Transporters','Detention Form (EWB-04)']]]:
ROLE==='transporter'?[
['Home',['Dashboard']],
['e-Waybill',['Update Vehicle No (Part-B)','Multi-Vehicle Movement','Extend Validity','Print EWB']],
['Reports',['Assigned to me for Transport','Part-B Pending / Expiring','My EWB Reports']],
['Registration',['Enrolment for Transporters','Update as Transporter / Tax Payer']],
['Others',['Change Password','Back to GST Practice Portal','Logout']]
]:[
['Home',['Dashboard']],
['e-Waybill',['Generate New','Generate Bulk','Update Vehicle No (Part-B)','Update Vehicle Bulk','Multi-Vehicle Movement','Extend Validity','Change Transporter','Update EWB Transporter Bulk','Cancel EWB','Print EWB','EWB for Gold']],
['Consolidated EWB',['Generate Consolidated EWB','Re-generate Consolidated EWB','Print Consolidated EWB']],
['Reject',['Reject EWB']],
['Reports',['My EWB Reports','Outward Supplies','Inward Supplies','CEWB Generated by Me','Cancelled / Rejected EWBs','Assigned to me for Transport','Part-B Pending / Expiring','EWB about to Expire','Monthwise download EWBs','EWBs Generated by Others','Rejected EWBs by Others','Doc No. Info','Datewise Activities','Verification Report','Consolidated EWB Report']],
['Masters',['Products','Clients','Suppliers','Transporters','Masters Bulk Upload']],
['User Management',['Create Sub-User','Update Sub-User','Freeze Sub-User','Change Password']],
['Registration',['Enrolment for Transporters','Register for SMS','Register for Mobile App','Register for GSP','Register for API','Common Enrolment','Update as Transporter / Tax Payer','Update my GSTIN from CP']],
['Grievance',['Detention Form (EWB-04)']],
['2Factor Authentication',['2 Factor Authentication']],
['Officer',['Officer Verification (Simulation)']],
['Others',['Back to GST Practice Portal','Logout']]];
const X={};
function show(k){if(k==='Logout'){sessionStorage.removeItem('ewb_session');sessionStorage.removeItem('ewb_officer');location.href='index.html';return}
if(k==='Back to GST Practice Portal'){if(G)sessionStorage.setItem('gpp_session',G);location.href=G?'../dashboard.html':'../index.html';return}
if(!X[k])k=OFF?'Officer Verification (Simulation)':'Dashboard';history.replaceState(null,'','#'+k);
const openG=MENU.find(([g,it])=>it.includes(k));
$('side').innerHTML=MENU.map(([g,it])=>`<div class="g${openG&&openG[0]===g?' open':''}" onclick="this.classList.toggle('open')">${g}<i>${openG&&openG[0]===g?'▾':'▸'}</i></div><div class="sub">`+it.map(i=>`<a href="#" class="${i===k?'on':''}" onclick="event.stopPropagation();show('${i}');return false">${i}</a>`).join('')+'</div>').join('');
$('mn').innerHTML=X[k]();
const wr=$('whoRight');if(wr)wr.innerHTML=OFF?'<a href="index.html">Login</a>':`<a href="#" onclick="show('Logout');return false" title="Logout">Logout</a>`;
const mb=$('modbar');if(mb)mb.innerHTML=OFF?`<span>Officer simulation</span><span class="mid">Practice mode — not an official check</span><a href="index.html" title="Home">⌂</a>`:`<a href="#" onclick="show('Dashboard');return false" title="Home">⌂</a><span class="mid" id="userlog">GSTIN : ${G||'-'} - Name : ${esc((U&&U.legal)||'')} - User : ${ROLE==='transporter'?'Transporter':'Tax Payer'}</span><a href="#" title="Help" onclick="alert('Practice help: this is a training simulator. No real e-way bill is generated.');return false">?</a>`;
window.scrollTo(0,0)}
/* ---------- Dashboard ---------- */
X['Dashboard']=()=>{seedIn();const l=EL(),cut=Date.now()-7*864e5,w7=w=>new Date(w.t)>=cut;
const t1=l.filter(w7).length,t2=l.filter(w=>w7(w)&&w.st==='Cancelled').length;
const inn=Ein(),t3=inn.filter(w=>w7(w)&&w.st==='Rejected').length,t4=inn.filter(w7).length;
const t5=0,t6=l.filter(w=>stOf(w)==='Part-B Pending').length;
const exp=l.filter(w=>stOf(w)==='Active'&&w.vu&&(new Date(w.vu)-Date.now())<8*36e5);
const tiles=[['c1','EWBs generated by me',t1,'My EWB Reports'],['c2','EWBs cancelled by me',t2,'Cancelled / Rejected EWBs'],['c3','EWBs rejected by me',t3,'Cancelled / Rejected EWBs'],['c4','EWBs Gen. by other party on my GSTIN',t4,'EWBs Generated by Others'],['c5','My EWBs rejected by other party',t5,'Cancelled / Rejected EWBs'],['c6','EWB pending for Part-B updation',t6,'Part-B Pending / Expiring']];
return `<h2 class="dbt">Dash Board for Last 7 Days</h2>
<div id="ewbTiles">${tiles.map(([c,lab,n,v])=>`<div class="et ${c}" role="button" onclick="show('${v}')">${esc(lab)}<b>${n}</b></div>`).join('')}</div>
${exp.length?`<p class="err">${exp.length} e-way bill(s) expiring within 8 hours – extend validity if goods are still in transit.</p>`:''}
<div class="upd"><h3>Latest Updates <span>Practice notes</span></h3>
<ol><li><b>Validity:</b> 1 day for every 200 km (20 km for over-dimensional cargo), ending at 23:59:59 IST.</li>
<li><b>Cancel</b> only within 24 hours of generation, and only if an officer has not verified the bill in this simulator.</li>
<li><b>Reject</b> an incoming bill within 72 hours if the goods were not received.</li>
<li>Part-B may be left blank at generation only when a Transporter ID is entered. Validity starts when the vehicle is updated.</li>
<li>All numbers, QR codes and printouts from this system are marked PRACTICE and are not valid for transport.</li></ol></div>
`+box('Recent e-Way Bills',tbl(['EWB No','Date','Doc','To GSTIN','Value','Valid Upto','Status'],l.slice(0,10).map(w=>[w.no,DT(w.t),esc(w.dtype+' '+w.dno),w.toG,f(w.tot),DT(w.vu),stOf(w)])))};
X['Generate New']=()=>{const c=M('clients'),p=M('products'),t=M('transporters');ITEMS=1;
return `<datalist id="dlc">${c.map(x=>`<option value="${x.gstin}">${esc(x.name)}</option>`).join('')}<option value="URP">Unregistered</option></datalist><datalist id="dlp">${p.map(x=>`<option value="${esc(x.name)}">`).join('')}</datalist><datalist id="dlt">${t.map(x=>`<option value="${x.tid}">${esc(x.name)}</option>`).join('')}</datalist>`+
box('e-Way Bill Entry (EWB-01) – Part A',`<div class="fg">${fld('Transaction Type','g_tt',{sel:['Outward','Inward'],r:1})}${fld('Sub Type','g_sub',{sel:['Supply','Export','Job Work','SKD/CKD/Lots','Recipient Not Known','For Own Use','Exhibition or Fairs','Line Sales','Others'],r:1})}${fld('Document Type','g_dt',{sel:['Tax Invoice','Bill of Supply','Delivery Challan','Bill of Entry','Others'],r:1})}${fld('Document No.','g_dno',{r:1,ph:'INV/001'})}${fld('Document Date','g_dd',{type:'date',val:today(),r:1})}${fld('Transaction','g_txn',{sel:['Regular','Bill To - Ship To','Bill From - Dispatch From','Combination of 2 and 3']})}</div>
<h4>Bill From</h4><div class="fg">${fld('GSTIN','g_fg',{val:G})}${fld('Name','g_fn',{val:U.legal})}${fld('Place','g_fpl',{val:(U.ppob&&U.ppob.city)||'',r:1})}${fld('Pincode','g_fp',{val:(U.ppob&&U.ppob.pin)||'',r:1})}${fld('State','g_fs',{val:STATES[U.state]||U.state})}</div>
<h4>Bill To</h4><div class="fg">${fld('GSTIN (or URP)','g_tg',{list:'dlc',r:1})}${fld('Name','g_tn')}${fld('Place','g_tpl',{r:1})}${fld('Pincode','g_tp',{r:1})}${fld('State','g_ts',{sel:Object.keys(STATES).map(k=>k+'-'+STATES[k]),r:1})}</div>
<h4>Item Details</h4><table id="g_it"><tr><th>Product Name</th><th>HSN</th><th>Qty</th><th>Unit</th><th>Taxable Value</th><th>Rate %</th></tr>${itemRow(0)}</table><button class="bt b" onclick="addItem()">+ Add Item</button>
<p class="note">Tax (IGST for inter-state, CGST+SGST for intra-state) is computed automatically.</p>`)+
box('Transporter Details & Part B',`<div class="fg">${fld('Transporter ID','g_tid',{list:'dlt',ph:'GSTIN/TRANSIN'})}${fld('Transporter Name','g_tnm')}${fld('Approximate Distance (km)','g_dist',{r:1})}${fld('Mode','g_mode',{sel:['Road','Rail','Air','Ship']})}${fld('Vehicle Type','g_vt',{sel:['Regular','Over Dimensional Cargo']})}${fld('Vehicle No.','g_vn',{ph:'MH12AB1234'})}${fld("Transporter Doc No.",'g_tdn')}${fld('Transporter Doc Date','g_tdd',{type:'date'})}</div>
<p class="note">Part B may be left blank only if a Transporter ID is entered (vehicle can be updated later).</p><p id="g_e"></p><button class="bt" id="g_go" onclick="xGen()">Submit</button>`)};
function itemRow(i){return `<tr><td><input id="i_pn${i}" list="dlp" onchange="pfill(${i})"></td><td><input id="i_hsn${i}"></td><td><input id="i_q${i}" value="1"></td><td><select id="i_u${i}">${['NOS','KGS','BOX','LTR','MTR','PCS'].map(x=>`<option>${x}</option>`).join('')}</select></td><td><input id="i_tv${i}"></td><td><select id="i_r${i}">${[0,0.25,3,5,12,18,28].map(x=>`<option${x===18?' selected':''}>${x}</option>`).join('')}</select></td></tr>`}
function addItem(){$('g_it').insertAdjacentHTML('beforeend',itemRow(ITEMS++))}
function pfill(i){const p=M('products').find(x=>x.name===v('i_pn'+i));if(p){$('i_hsn'+i).value=p.hsn;$('i_u'+i).value=p.unit;$('i_r'+i).value=String(p.rate)}}
function buildEWB(o){/* o: plain object; returns {e:[],w} */const e=[],st=String(o.toState||'').slice(0,2);
if(!/^[A-Za-z0-9\/-]{1,16}$/.test(o.dno||''))e.push('Document No. must be 1-16 characters (letters, digits, / and -)');
if(!o.dd||o.dd>today())e.push('Document date cannot be a future date');else if((new Date(today())-new Date(o.dd))/864e5>180)e.push('Document date older than 180 days not allowed');
if(o.toG!=='URP'&&!validGSTIN(o.toG||''))e.push('Bill To GSTIN is invalid (enter URP for unregistered)');if(o.toG===G&&o.sub==='Supply')e.push('Supplier and recipient GSTIN cannot be the same for Supply');
if(!/^[1-9]\d{5}$/.test(o.fromPin||''))e.push('Invalid From Pincode');if(!/^[1-9]\d{5}$/.test(o.toPin||''))e.push('Invalid To Pincode');if(!STATES[st])e.push('Select To State');
if(o.toG&&o.toG!=='URP'&&STATES[st]&&o.toG.slice(0,2)!==st&&o.sub!=='Export')e.push('To State does not match the state code of Bill To GSTIN');
const dist=N(o.dist);if(!(dist>=1&&dist<=4000))e.push('Distance must be between 1 and 4000 km');
if(o.fromPin&&o.fromPin===o.toPin&&dist>100)e.push('Same PIN: distance cannot exceed 100 km');
{const ad=typeof pinDistance==='function'?pinDistance(o.fromPin,o.toPin):null;if(ad&&dist>Math.floor(ad*1.1))e.push('Distance exceeds auto-calculated '+ad+' km + 10% (max '+Math.floor(ad*1.1)+' km)')}
const it=(o.items||[]).filter(x=>x.pn||x.tv);if(!it.length)e.push('Enter at least one item');
it.forEach((x,i)=>{if(!x.pn)e.push('Item '+(i+1)+': product name');if(!/^\d{4,8}$/.test(x.hsn||''))e.push('Item '+(i+1)+': HSN must be 4-8 digits');if(!(N(x.qty)>0))e.push('Item '+(i+1)+': quantity');if(!(N(x.tv)>0))e.push('Item '+(i+1)+': taxable value')});
if(o.tid&&!GSTIN_RE.test(o.tid))e.push('Transporter ID must be a valid 15-character GSTIN/TRANSIN');
const mode=o.mode||'Road';if(mode==='Road'&&o.vn&&!VRE.test(o.vn))e.push('Invalid Vehicle No. format (e.g. MH12AB1234)');if(mode!=='Road'&&o.vn)e.push('Vehicle No. applies only to Road mode');
if(mode!=='Road'&&!o.tdn&&!o.tid)e.push('Transport Doc No. is required for Rail/Air/Ship');
if(!o.vn&&!o.tdn&&!o.tid)e.push('Enter Part B (Vehicle/Transport Doc No.) or a Transporter ID');
if(EL().some(w=>w.dno===o.dno&&w.st==='Active'&&(w.dtype||'Tax Invoice')===(o.dtype||'Tax Invoice')))e.push('An active e-way bill already exists for this document number');
if(e.length)return {e};
const inter=st!==U.state,tax={igst:0,cgst:0,sgst:0,cess:0};let tv=0;it.forEach(x=>{const a=N(x.tv),t=a*N(x.rate)/100;tv+=a;if(inter)tax.igst+=t;else{tax.cgst+=t/2;tax.sgst+=t/2}});
const t=NOW(),odc=/Over/.test(o.vt||''),hasB=!!(o.vn||o.tdn);
const w={no:EWBNO(),t,irn:'',tt:o.tt||'Outward',sub:o.sub||'Supply',dtype:o.dtype||'Tax Invoice',dno:o.dno,dd:o.dd,txn:o.txn||'Regular',toG:o.toG,toName:o.toName||'',toState:st,fromPin:o.fromPin,toPin:o.toPin,fromPlace:o.fromPlace||'',toPlace:o.toPlace||'',
pn:it[0].pn,hsn:it[0].hsn,qty:it.reduce((a,x)=>a+N(x.qty),0),unit:it[0].unit||'NOS',tv,rate:N(it[0].rate),tax,tot:tv+tax.igst+tax.cgst+tax.sgst,items:it.map(x=>({pn:x.pn,hsn:x.hsn,qty:N(x.qty),unit:x.unit||'NOS',tv:N(x.tv),rate:N(x.rate)})),
tid:o.tid||'',tn:o.tn||'',dist,odc,mode,veh:hasB?[{v:o.vn||'',doc:o.tdn||'',docDt:o.tdd||'',mode,t,reason:'First Time',from:o.fromPlace||''}]:[],vu:hasB?vUpto(t,dist,odc):null,st:'Active',ext:[],src:'EWB practice portal'};
return {e:[],w}}
function xGen(){const items=[];for(let i=0;i<ITEMS;i++)items.push({pn:v('i_pn'+i),hsn:v('i_hsn'+i),qty:v('i_q'+i),unit:v('i_u'+i),tv:v('i_tv'+i),rate:v('i_r'+i)});
const r=buildEWB({tt:v('g_tt'),sub:v('g_sub'),dtype:v('g_dt'),dno:v('g_dno'),dd:v('g_dd'),txn:v('g_txn'),toG:v('g_tg').toUpperCase(),toName:v('g_tn'),toState:v('g_ts'),fromPin:v('g_fp'),toPin:v('g_tp'),fromPlace:v('g_fpl'),toPlace:v('g_tpl'),items,tid:v('g_tid').toUpperCase(),tn:v('g_tnm'),dist:v('g_dist'),mode:v('g_mode'),vt:v('g_vt'),vn:v('g_vn').toUpperCase().replace(/\s/g,''),tdn:v('g_tdn'),tdd:v('g_tdd')});
if(r.e.length){$('g_e').innerHTML='<span class="err">'+r.e.join('<br>')+'</span>';return}save(r.w);window._lastEWB=r.w.no;$('mn').innerHTML=box('e-Way Bill Generated',`<p class="ok" id="g_ok">E-Way Bill No. ${r.w.no} generated on ${DT(r.w.t)}</p><p>Valid upto: ${r.w.vu?DT(r.w.vu):'Part-B pending (validity starts when vehicle is entered)'}</p><button class="bt" onclick="PR='${r.w.no}';show('Print EWB')">Print</button><button class="bt b" onclick="show('Generate New')">Generate another</button>`)}
/* ---------- picker for actions ---------- */
let CUR=null;
function pick(title,id,body){return box(title,`<div class="fg">${fld('e-Way Bill No.','pk_no',{val:CUR||'',r:1})}</div><button class="bt b" id="pk_go" onclick="CUR=v('pk_no');show('${id}')">Go</button>`)+(CUR?(()=>{const w=find(CUR);return w?summary(w)+body(w):'<p class="err" id="pk_e">E-way bill not found for this GSTIN</p>'})():'')}
function summary(w){return box('EWB '+w.no,`<table><tr><th>Doc</th><td>${esc(w.dtype+' '+w.dno+' dt. '+w.dd)}</td><th>Generated</th><td>${DT(w.t)}</td></tr><tr><th>To</th><td>${w.toG} ${esc(w.toName||'')}</td><th>Value</th><td>₹${f(w.tot)}</td></tr><tr><th>Transporter</th><td>${w.tid||'-'} ${esc(w.tn||'')}</td><th>Distance</th><td>${w.dist} km</td></tr><tr><th>Vehicle</th><td>${(w.veh||[]).map(x=>x.v||x.doc).filter(Boolean).slice(-1)[0]||'-'}</td><th>Valid upto</th><td>${DT(w.vu)}</td></tr><tr><th>Status</th><td colspan="3"><b>${stOf(w)}</b>${w.ver&&w.ver.length?' · Verified by officer ('+w.ver.length+')':''}</td></tr></table>`)}
/* Part B */
X['Update Vehicle No (Part-B)']=()=>pick('Update Part-B / Vehicle Number','Update Vehicle No (Part-B)',w=>{const first=!w.veh.length;return box('Part-B',`<div class="fg">${fld('Reason','b_r',{sel:first?['First Time']:['Due to Break Down','Due to Transhipment','Others'],r:1})}${fld('Remarks','b_rm')}${fld('Mode','b_m',{sel:['Road','Rail','Air','Ship']})}${fld('Vehicle No.','b_v',{ph:'MH12AB1234'})}${fld('Transport Doc No.','b_d')}${fld('Transport Doc Date','b_dd',{type:'date'})}${fld('From Place','b_f',{r:1})}${fld('From State','b_s',{sel:Object.values(STATES)})}</div><p id="b_e"></p><button class="bt" id="b_go" onclick="xPartB()">Submit</button>`)+box('Vehicle history',tbl(['Time','Mode','Vehicle/Doc','From','Reason'],w.veh.map(x=>[DT(x.t),x.mode||'Road',(x.v||'')+(x.doc?' '+x.doc:''),esc(x.from||''),x.reason]))) });
function xPartB(){const w=find(CUR),s=stOf(w),e=[];if(w.st!=='Active')e.push('E-way bill is '+w.st);if(s==='Expired')e.push('E-way bill has expired – extend validity first');
const m=v('b_m'),vn=v('b_v').toUpperCase().replace(/\s/g,''),dn=v('b_d');if(m==='Road'&&!VRE.test(vn))e.push('Valid Vehicle No. required for Road');if(m!=='Road'&&!dn)e.push('Transport Doc No. required');if(!v('b_f'))e.push('From Place');if(v('b_r')==='Others'&&!v('b_rm'))e.push('Remarks required for Others');
if(e.length)return msg('b_e',e.join('<br>'));const first=!w.veh.length,t=NOW();w.veh.push({v:m==='Road'?vn:'',doc:dn,docDt:v('b_dd'),mode:m,t,reason:v('b_r'),rem:v('b_rm'),from:v('b_f'),fromSt:v('b_s')});const rs=v('b_r');if(first)w.vu=vUpto(t,w.dist,w.odc);save(w);show('Update Vehicle No (Part-B)');msg('b_e','Part-B updated'+(first?'; validity now up to '+DT(w.vu):(rs==='Due to Transhipment'?' (transhipment recorded); validity unchanged':'; validity unchanged')),1)}
/* Multi-vehicle */
X['Multi-Vehicle Movement']=()=>pick('Multi-Vehicle Movement','Multi-Vehicle Movement',w=>{const g=w.mv||[];return box('Initiate multi-vehicle movement',`<div class="fg">${fld('From Place','mv_f',{r:1})}${fld('To Place','mv_t',{r:1})}${fld('Reason','mv_r',{sel:['Due to Break Down','Due to Transhipment','Others'],r:1})}${fld('Total Quantity','mv_q',{val:String(w.qty),r:1})}${fld('Unit','mv_u',{val:w.unit||'NOS'})}</div><p id="mv_e"></p><button class="bt" id="mv_go" onclick="xMV()">Initiate</button>`)+
g.map((x,i)=>box(`Group ${i+1}: ${esc(x.from)} → ${esc(x.to)} · ${x.qty} ${x.unit} (${x.veh.reduce((a,y)=>a+y.qty,0)} assigned)`,tbl(['Vehicle','Doc','Qty','Time'],x.veh.map(y=>[y.v,y.doc||'',y.qty,DT(y.t)]))+`<div class="fg">${fld('Vehicle No.','mva_v'+i)}${fld('Transport Doc No.','mva_d'+i)}${fld('Quantity','mva_q'+i)}</div><p id="mva_e${i}"></p><button class="bt b" id="mva_go${i}" onclick="xMVA(${i})">Add Vehicle</button>`)).join('')});
function xMV(){const w=find(CUR),q=N(v('mv_q')),e=[];if(stOf(w)!=='Active')e.push('Multi-vehicle allowed only for an active EWB with Part-B');if(!v('mv_f')||!v('mv_t'))e.push('From and To place');if(!(q>0&&q<=w.qty))e.push('Total quantity must be 1 to '+w.qty);if(e.length)return msg('mv_e',e.join('<br>'));
w.mv=w.mv||[];w.mv.push({from:v('mv_f'),to:v('mv_t'),reason:v('mv_r'),qty:q,unit:v('mv_u'),t:NOW(),veh:[]});save(w);show('Multi-Vehicle Movement')}
function xMVA(i){const w=find(CUR),g=w.mv[i],vn=v('mva_v'+i).toUpperCase().replace(/\s/g,''),q=N(v('mva_q'+i)),used=g.veh.reduce((a,y)=>a+y.qty,0),e=[];if(!VRE.test(vn))e.push('Valid Vehicle No.');if(!(q>0))e.push('Quantity');if(used+q>g.qty)e.push('Total quantity of vehicles cannot exceed '+g.qty+' (remaining '+(g.qty-used)+')');if(e.length)return msg('mva_e'+i,e.join('<br>'));
const t=NOW();g.veh.push({v:vn,doc:v('mva_d'+i),qty:q,t});w.veh.push({v:vn,mode:'Road',t,reason:'Multi-Vehicle: '+g.reason,from:g.from});save(w);show('Multi-Vehicle Movement')}
/* change transporter */
X['Change Transporter']=()=>pick('Update Transporter','Change Transporter',w=>box('New Transporter',`<div class="fg">${fld('Transporter ID','ct_id',{list:'dlt2',r:1})}${fld('Transporter Name','ct_n')}</div><datalist id="dlt2">${M('transporters').map(x=>`<option value="${x.tid}">${esc(x.name)}</option>`).join('')}</datalist><p id="ct_e"></p><button class="bt" id="ct_go" onclick="xCT()">Update</button>`+(w.trh&&w.trh.length?tbl(['Time','From','To'],w.trh.map(x=>[DT(x.t),x.old||'-',x.tid])):'')));
function xCT(){const w=find(CUR),id=v('ct_id').toUpperCase(),e=[];if(w.st!=='Active'||stOf(w)==='Expired')e.push('Only an active, unexpired EWB can be assigned');if(!GSTIN_RE.test(id))e.push('Valid 15-character Transporter ID (GSTIN/TRANSIN)');if(id===w.tid)e.push('Same as current transporter');if(e.length)return msg('ct_e',e.join('<br>'));
const m=M('transporters').find(x=>x.tid===id);w.trh=w.trh||[];w.trh.push({t:NOW(),old:w.tid,tid:id});w.tid=id;w.tn=v('ct_n')||(m&&m.name)||'';save(w);show('Change Transporter');msg('ct_e','Transporter updated to '+id,1)}
/* extend */
X['Extend Validity']=()=>pick('Extend Validity','Extend Validity',w=>box('Extension',`<p class="note">Allowed only from 8 hours before to 8 hours after expiry.</p><div class="fg">${fld('Reason','x_r',{sel:['Natural Calamity','Law and Order Situation','Transhipment','Accident','Others'],r:1})}${fld('Remarks','x_rm',{r:1})}${fld('Consignment is','x_c',{sel:['In Movement','In Transit']})}${fld('Current Place','x_p',{r:1})}${fld('Current Pincode','x_pin',{r:1})}${fld('Remaining Distance (km)','x_km',{r:1})}${fld('Vehicle No.','x_v')}</div><p id="x_e"></p><button class="bt" id="x_go" onclick="xExt()">Submit</button>`+tbl(['Time','Reason','km','New validity'],(w.ext||[]).map(x=>[DT(x.t),x.reason,x.km,DT(x.vu)]))));
function xExt(){const w=find(CUR),e=[];if(w.st!=='Active')e.push('EWB is '+w.st);if(!w.vu)e.push('Enter Part-B first');else{const d=(new Date(w.vu)-Date.now())/36e5;if(d>8||d<-8)e.push('Validity can be extended only within 8 hours before or after expiry (now '+d.toFixed(1)+' h from expiry)')}
const km=N(v('x_km'));if(!(km>0&&km<=w.dist))e.push('Remaining distance must be 1 to '+w.dist+' km');if(!v('x_rm'))e.push('Remarks');if(!v('x_p'))e.push('Current place');if(!/^[1-9]\d{5}$/.test(v('x_pin')))e.push('Current pincode');const vn=v('x_v').toUpperCase();if(v('x_c')==='In Movement'&&!VRE.test(vn))e.push('Vehicle No. required when In Movement');if(e.length)return msg('x_e',e.join('<br>'));
const vu=vUpto(NOW(),km,w.odc);w.ext=w.ext||[];w.ext.push({t:NOW(),reason:v('x_r'),rem:v('x_rm'),km,vu,place:v('x_p'),cons:v('x_c')});w.vu=vu;if(vn)w.veh.push({v:vn,mode:'Road',t:NOW(),reason:'Extension',from:v('x_p')});save(w);show('Extend Validity');msg('x_e','Validity extended up to '+DT(vu),1)}
/* cancel */
X['Cancel EWB']=()=>pick('Cancel e-Way Bill','Cancel EWB',w=>box('Cancel',`<p class="note">Allowed within 24 hours of generation and only if not verified in transit.</p><div class="fg">${fld('Reason','c_r',{sel:['Duplicate','Order Cancelled','Data Entry mistake','Others'],r:1})}${fld('Remarks','c_rm',{r:1})}</div><p id="c_e"></p><button class="bt" id="c_go" onclick="xCan()">Cancel EWB</button>`));
function xCan(){const w=find(CUR),e=[];if(w.st!=='Active')e.push('EWB is already '+w.st);if(Date.now()-new Date(w.t)>24*36e5)e.push('E-way bill can be cancelled only within 24 hours of generation');if(w.ver&&w.ver.length)e.push('Verified e-way bill cannot be cancelled');if(gk('cewb',[]).some(c=>c.ewbs.includes(w.no)&&c.st!=='Cancelled'))e.push('Note: EWB is part of a consolidated EWB');if(!v('c_rm'))e.push('Remarks');if(e.filter(x=>!/^Note/.test(x)).length)return msg('c_e',e.join('<br>'));
w.st='Cancelled';w.ct=NOW();w.reason=v('c_r');w.rem=v('c_rm');save(w);show('Cancel EWB');msg('c_e','E-way bill '+w.no+' cancelled',1)}
/* reject */
X['Reject EWB']=()=>{seedIn();const l=Ein();return box('Reject e-Way Bills generated by others on your GSTIN',`<p class="note">You may reject within 72 hours of generation (practice rule), if the goods were not received.</p>`+tbl(['','EWB No','Generated','Supplier','Doc','Value','Status'],l.map(w=>[w.st==='Active'?`<input type="checkbox" class="rj" value="${w.no}" style="width:auto">`:'',w.no,DT(w.t),w.fromG+' '+esc(w.fromName),esc(w.dno),f(w.tot),w.st]))+`<p id="rj_e"></p><button class="bt" id="rj_go" onclick="xRej()">Reject Selected</button>`)};
function xRej(){const sel=[...document.querySelectorAll('.rj:checked')].map(x=>x.value),l=Ein(),e=[],okk=[];if(!sel.length)return msg('rj_e','Select at least one EWB');
sel.forEach(n=>{const w=l.find(x=>x.no===n);if(Date.now()-new Date(w.t)>72*36e5)e.push(n+': rejection window of 72 hours has passed');else{w.st='Rejected';w.rt=NOW();okk.push(n)}});pk('ewbin',l);show('Reject EWB');$('rj_e').innerHTML=(okk.length?`<span class="ok">Rejected: ${okk.join(', ')}</span><br>`:'')+(e.length?`<span class="err">${e.join('<br>')}</span>`:'')}
/* print */
let PR='';
X['Print EWB']=()=>box('Print e-Way Bill',`<div class="fg">${fld('e-Way Bill No.','pr_no',{val:PR})}${fld('Format','pr_f',{sel:['Summary','Detailed']})}</div><button class="bt b" id="pr_go" onclick="PR=v('pr_no');xPrint(v('pr_f'))">Go</button><div id="pr_out"></div>`);
function qrImg(t){try{const q=qrcode(0,'M');q.addData(t);q.make();return q.createSvgTag(3,4)}catch(e){return ''}}
function itf(d){const P=['nnwwn','wnnnw','nwnnw','wwnnn','nnwnw','wnwnn','nwwnn','nnnww','wnnwn','nwnwn'];if(d.length%2)d='0'+d;let s='nnnn';for(let i=0;i<d.length;i+=2){const a=P[d[i]],b=P[d[i+1]];for(let k=0;k<5;k++)s+=a[k]+b[k]}s+='wnn';let x=10,r='';[...s].forEach((c,i)=>{const w=c==='w'?5:2;if(i%2===0)r+=`<rect x="${x}" y="0" width="${w}" height="50"/>`;x+=w});return `<svg class="bc" width="${x+10}" height="66" viewBox="0 0 ${x+10} 66">${r}<text x="${(x+10)/2}" y="63" font-size="11" text-anchor="middle">${d} · PRACTICE</text></svg>`}
function xPrint(fm,no){no=no||PR;const w=find(no);if(!w){$('pr_out').innerHTML='<p class="err">E-way bill not found</p>';return}
const q=qrImg(`PRACTICE ONLY|EWB:${w.no}|GSTIN:${G}|DT:${w.t.slice(0,10)}|NOT VALID`),lv=(w.veh||[]).slice(-1)[0]||{};
let h=`<div class="prn" id="prn"><div class="wm">PRACTICE</div><div style="display:flex;justify-content:space-between"><b>e-Way Bill (Practice Copy)</b><span>${q}</span></div><h2>${fm} e-Way Bill</h2><p class="err" style="text-align:center">PRACTICE DOCUMENT – NOT VALID FOR TRANSPORT</p>
<table><tr><th>E-Way Bill No</th><td>${w.no}</td><th>Generated Date</th><td>${DT(w.t)}</td></tr><tr><th>Generated By</th><td>${G}</td><th>Valid Upto</th><td>${DT(w.vu)}</td></tr><tr><th>Mode</th><td>${w.mode||'Road'}</td><th>Approx Distance</th><td>${w.dist} km</td></tr><tr><th>Type</th><td>${w.tt||'Outward'} - ${w.sub||'Supply'}</td><th>Document</th><td>${esc((w.dtype||'')+' - '+w.dno+' - '+w.dd)}</td></tr><tr><th>Transaction</th><td>${w.txn||'Regular'}</td><th>Status</th><td>${stOf(w)}</td></tr></table>`;
if(fm==='Detailed'){h+=`<h4>Part A</h4><table><tr><th>GSTIN of Supplier</th><td>${G} ${esc(U.legal)}</td></tr><tr><th>Place of Dispatch</th><td>${esc(w.fromPlace||'')} ${w.fromPin}</td></tr><tr><th>GSTIN of Recipient</th><td>${w.toG} ${esc(w.toName||'')}</td></tr><tr><th>Place of Delivery</th><td>${esc(w.toPlace||'')} ${w.toPin} (${STATES[w.toState]||w.toState||''})</td></tr><tr><th>Value of Goods</th><td>₹${f(w.tot)}</td></tr><tr><th>Transporter</th><td>${w.tid||'-'} ${esc(w.tn||'')}</td></tr></table>
<h4>Goods</h4>`+tbl(['Product','HSN','Qty','Taxable','Rate'],(w.items||[{pn:w.pn,hsn:w.hsn,qty:w.qty,unit:w.unit||'',tv:w.tv,rate:w.rate}]).map(x=>[esc(x.pn),x.hsn,x.qty+' '+(x.unit||''),f(x.tv),x.rate+'%']))+`<p>Tax: IGST ${f(w.tax.igst)} · CGST ${f(w.tax.cgst)} · SGST ${f(w.tax.sgst)}</p><h4>Part B</h4>`+tbl(['Mode','Vehicle / Trans Doc','From','Entered','Reason'],(w.veh||[]).map(x=>[x.mode||'Road',(x.v||'')+' '+(x.doc||''),esc(x.from||''),DT(x.t),x.reason]))}
else h+=`<p>Vehicle: <b>${lv.v||lv.doc||'Part-B not entered'}</b> · From ${w.fromPin} to ${w.toPin}</p>`;
h+=`<div style="text-align:center">${itf(w.no)}</div></div><button class="bt np" onclick="window.print()">Print</button>`;$('pr_out').innerHTML=h}
/* ---------- Consolidated ---------- */
X['Generate Consolidated EWB']=()=>{const l=EL().filter(w=>w.st==='Active'&&stOf(w)!=='Expired');return box('Generate Consolidated EWB',`<p class="note">Select two or more active e-way bills moving in one vehicle.</p>`+tbl(['','EWB No','Doc','To','Valid Upto'],l.map(w=>[`<input type="checkbox" class="cw" value="${w.no}" style="width:auto">`,w.no,esc(w.dno),w.toG,DT(w.vu)]))+`<div class="fg">${fld('Mode','cw_m',{sel:['Road','Rail','Air','Ship']})}${fld('Vehicle No.','cw_v',{r:1})}${fld('Trans Doc No.','cw_d')}${fld('From Place','cw_f',{r:1})}${fld('From State','cw_s',{sel:Object.values(STATES)})}</div><p id="cw_e"></p><button class="bt" id="cw_go" onclick="xCEWB()">Submit</button>`)};
function xCEWB(){const sel=[...document.querySelectorAll('.cw:checked')].map(x=>x.value),vn=v('cw_v').toUpperCase(),e=[];if(sel.length<2)e.push('Select at least two e-way bills');if(!VRE.test(vn))e.push('Valid Vehicle No.');if(!v('cw_f'))e.push('From Place');if(e.length)return msg('cw_e',e.join('<br>'));
const l=EL(),t=NOW();sel.forEach(n=>{const w=l.find(x=>x.no===n),first=!w.veh.length;w.veh.push({v:vn,mode:'Road',t,reason:'Consolidated EWB',from:v('cw_f')});if(first)w.vu=vUpto(t,w.dist,w.odc)});ES(l);
const c=gk('cewb',[]),no=CEWBNO();c.unshift({no,t,v:vn,from:v('cw_f'),ewbs:sel,hist:[]});pk('cewb',c);window._lastCEWB=no;show('Generate Consolidated EWB');msg('cw_e','Consolidated EWB '+no+' generated for '+sel.length+' e-way bills',1)}
X['Re-generate Consolidated EWB']=()=>{const c=gk('cewb',[]);return box('Re-generate Consolidated EWB (change vehicle)',`<div class="fg">${fld('Consolidated EWB No.','rg_no',{sel:c.map(x=>x.no)})}${fld('Reason','rg_r',{sel:['Due to Break Down','Due to Transhipment','Others']})}${fld('New Vehicle No.','rg_v',{r:1})}${fld('From Place','rg_f',{r:1})}</div><p id="rg_e"></p><button class="bt" id="rg_go" onclick="xRegen()">Re-generate</button>`)+box('Consolidated EWBs',tbl(['CEWB No','Date','Vehicle','EWBs','History'],c.map(x=>[x.no,DT(x.t),x.v,x.ewbs.join(', '),(x.hist||[]).map(h=>h.old+'→'+h.v).join('; ')])))};
function xRegen(){const c=gk('cewb',[]),x=c.find(y=>y.no===v('rg_no')),vn=v('rg_v').toUpperCase(),e=[];if(!x)e.push('Select a consolidated EWB');if(!VRE.test(vn))e.push('Valid Vehicle No.');if(!v('rg_f'))e.push('From Place');if(e.length)return msg('rg_e',e.join('<br>'));
const l=EL(),t=NOW(),act=x.ewbs.filter(n=>{const w=l.find(y=>y.no===n);return w&&stOf(w)==='Active'});act.forEach(n=>{l.find(y=>y.no===n).veh.push({v:vn,mode:'Road',t,reason:v('rg_r'),from:v('rg_f')})});ES(l);
x.hist=x.hist||[];x.hist.push({t,old:x.v,v:vn,reason:v('rg_r')});x.v=vn;x.ewbs=act;x.no2=CEWBNO();pk('cewb',c);show('Re-generate Consolidated EWB');msg('rg_e','Consolidated EWB re-generated with vehicle '+vn+' for '+act.length+' active e-way bills',1)}
X['Print Consolidated EWB']=()=>{const c=gk('cewb',[]);return box('Print Consolidated EWB',`<div class="fg">${fld('Consolidated EWB No.','pc_no',{sel:c.map(x=>x.no)})}</div><button class="bt b" id="pc_go" onclick="xPC()">Go</button><div id="pc_out"></div>`)};
function xPC(){const x=gk('cewb',[]).find(y=>y.no===v('pc_no'));if(!x)return;const l=EL();$('pc_out').innerHTML=`<div class="prn" id="prn"><div class="wm">PRACTICE</div><div style="display:flex;justify-content:space-between"><b>Consolidated e-Way Bill (Practice Copy)</b>${qrImg('PRACTICE ONLY|CEWB:'+x.no+'|'+G)}</div><p class="err">PRACTICE DOCUMENT – NOT VALID</p><p>CEWB No: <b>${x.no}</b> · Date ${DT(x.t)} · Vehicle <b>${x.v}</b> · From ${esc(x.from)}</p>`+tbl(['EWB No','Doc','Value','Valid Upto'],x.ewbs.map(n=>{const w=l.find(y=>y.no===n)||{};return [n,esc(w.dno||''),f(w.tot||0),DT(w.vu)]}))+`<div style="text-align:center">${itf(x.no)}</div></div><button class="bt np" onclick="window.print()">Print</button>`}
/* ---------- Reports ---------- */
let RF={f:'',t:'',s:'All'};
function rep(title,id,rows,h){const fl=`<div class="fg np">${fld('From date','rp_f',{type:'date',val:RF.f})}${fld('To date','rp_t',{type:'date',val:RF.t})}${fld('Status','rp_s',{sel:['All','Active','Part-B Pending','Expired','Cancelled','Rejected'],val:RF.s})}</div><button class="bt b" id="rp_go" onclick="RF={f:v('rp_f'),t:v('rp_t'),s:v('rp_s')};show('${id}')">Go</button>`;
const r=rows.filter(x=>(!RF.f||x._d>=RF.f)&&(!RF.t||x._d<=RF.t)&&(RF.s==='All'||x._s===RF.s)).map(x=>x.r);window._rep={h,r,id};return box(title,fl+`<p>${r.length} record(s) <button class="bt" id="rp_csv" onclick="csv(_rep.id.replace(/\\W+/g,'_'),_rep.h,_rep.r)">Download CSV</button></p>`+tbl(h,r))}
const ER=w=>({_d:w.t.slice(0,10),_s:stOf(w),r:[w.no,DT(w.t),esc(w.dtype+' '+w.dno),w.dd,w.toG,w.hsn,f(w.tot),w.tid||'',((w.veh||[]).slice(-1)[0]||{}).v||'',DT(w.vu),stOf(w)]});
const EH=['EWB No','Generated','Doc','Doc Date','To GSTIN','HSN','Value','Transporter','Vehicle','Valid Upto','Status'];
X['My EWB Reports']=()=>rep('EWBs generated by me','My EWB Reports',EL().map(ER),EH);
X['EWBs Generated by Others']=()=>{seedIn();return rep('EWBs generated by others on my GSTIN','EWBs Generated by Others',Ein().map(w=>({_d:w.t.slice(0,10),_s:w.st,r:[w.no,DT(w.t),w.fromG,esc(w.fromName),esc(w.dno),f(w.tot),w.st]})),['EWB No','Generated','Supplier GSTIN','Supplier','Doc','Value','Status'])};
X['Cancelled / Rejected EWBs']=()=>rep('Cancelled / Rejected EWBs','Cancelled / Rejected EWBs',[...EL().filter(w=>w.st==='Cancelled').map(w=>({_d:w.t.slice(0,10),_s:'Cancelled',r:[w.no,'Cancelled',DT(w.ct),w.reason||'',esc(w.rem||'')]})),...Ein().filter(w=>w.st==='Rejected').map(w=>({_d:w.t.slice(0,10),_s:'Rejected',r:[w.no,'Rejected (by me)',DT(w.rt),'','']}))],['EWB No','Action','Time','Reason','Remarks']);
X['Part-B Pending / Expiring']=()=>rep('Part-B pending and expiring EWBs','Part-B Pending / Expiring',EL().filter(w=>stOf(w)==='Part-B Pending'||(stOf(w)==='Active'&&new Date(w.vu)-Date.now()<24*36e5)||stOf(w)==='Expired').map(ER),EH);
X['Consolidated EWB Report']=()=>rep('Consolidated EWBs','Consolidated EWB Report',gk('cewb',[]).map(x=>({_d:x.t.slice(0,10),_s:'Active',r:[x.no,DT(x.t),x.v,esc(x.from||''),x.ewbs.length,x.ewbs.join(' ')]})),['CEWB No','Date','Vehicle','From','Count','EWBs']);
X['Verification Report']=()=>rep('Officer verification of my EWBs (simulation)','Verification Report',EL().filter(w=>w.ver&&w.ver.length).flatMap(w=>w.ver.map(x=>({_d:x.t.slice(0,10),_s:'All',r:[w.no,DT(x.t),esc(x.place),x.veh,x.res,esc(x.off)]}))),['EWB No','Verified at','Place','Vehicle','Result','Officer']);
/* ---------- Bulk JSON ---------- */
const BULK_SAMPLE=()=>JSON.stringify({version:'1.0.0621',billLists:[{supplyType:'O',subSupplyType:'1',docType:'INV',docNo:'BLK/'+Math.floor(Math.random()*900+100),docDate:today().split('-').reverse().join('/'),fromGstin:G,fromGstin:G,fromTrdName:(U&&U.legal)||'',fromPincode:560001,fromPlace:'Bengaluru',fromStateCode:+(U&&U.state||29),actFromStateCode:+(U&&U.state||29),dispatchFromGstin:G,dispatchFromPincode:560001,toGstin:(M('clients')[0]||{}).gstin||'URP',toTrdName:(M('clients')[0]||{}).name||'',toPincode:411001,toPlace:'Pune',toStateCode:+((M('clients')[0]||{}).state||27),actToStateCode:+((M('clients')[0]||{}).state||27),transDistance:'840',transporterId:'',transDocNo:'',transDocDate:'',vehicleNo:'KA01AB1234',transMode:'1',vehicleType:'R',transactionType:1,otherValue:0,cessValue:0,itemList:[{productName:'Mobile handsets',productDesc:'Smartphones (practice)',hsnCode:8517,quantity:10,qtyUnit:'NOS',cgstRate:0,sgstRate:0,igstRate:18,cessRate:0,taxableAmount:50000}]},{docNo:'BAD DOC !!',docDate:'01/01/2099',toGstin:'123',fromPincode:1,toPincode:2,transDistance:'0',itemList:[]}]},null,1);
X['Generate Bulk']=()=>box('Generate Bulk e-Way Bills (JSON upload)',`<p class="note">Upload a JSON file in the bulk format (billLists[]) or paste it below. Each bill is validated with the same rules as EWB-01.</p><input type="file" id="bk_file" accept=".json" onchange="const r=new FileReader();r.onload=()=>$('bk_j').value=r.result;r.readAsText(this.files[0])"><textarea id="bk_j" rows="12"></textarea><button class="bt g" id="bk_s" onclick="$('bk_j').value=BULK_SAMPLE()">Load sample JSON</button><button class="bt" id="bk_go" onclick="xBulk()">Upload & Generate</button><div id="bk_out"></div>`);
function xBulk(){let j;try{j=JSON.parse(v('bk_j'))}catch(e){$('bk_out').innerHTML='<p class="err">Invalid JSON: '+esc(e.message)+'</p>';return}const L=j.billLists||(Array.isArray(j)?j:null);if(!L)return $('bk_out').innerHTML='<p class="err">JSON must contain billLists[]</p>';
const MODE={1:'Road',2:'Rail',3:'Air',4:'Ship'},dd=s=>{const m=String(s||'').match(/^(\d{2})\/(\d{2})\/(\d{4})$/);return m?`${m[3]}-${m[2]}-${m[1]}`:''};
const rows=L.map((b,i)=>{const r=buildEWB({tt:b.supplyType==='I'?'Inward':'Outward',sub:'Supply',dtype:{INV:'Tax Invoice',BIL:'Bill of Supply',CHL:'Delivery Challan',BOE:'Bill of Entry'}[b.docType]||'Tax Invoice',dno:b.docNo,dd:dd(b.docDate),toG:String(b.toGstin||'').toUpperCase(),toState:String(b.toStateCode||'').padStart(2,'0'),fromPin:String(b.fromPincode||''),toPin:String(b.toPincode||''),fromPlace:b.fromPlace,toPlace:b.toPlace,dist:b.transDistance,tid:b.transporterId||'',vn:(b.vehicleNo||'').toUpperCase(),mode:MODE[b.transMode]||'Road',tdn:b.transDocNo||'',tdd:(b.transDocDate||'').split('/').reverse().join('-'),vt:b.vehicleType==='O'?'Over Dimensional Cargo':'Regular',txn:{1:'Regular',2:'Bill To - Ship To',3:'Bill From - Dispatch From',4:'Combination of 2 and 3'}[b.transactionType]||'Regular',items:(b.itemList||[]).map(x=>({pn:x.productName||x.productDesc,hsn:String(x.hsnCode||''),qty:x.quantity,unit:x.qtyUnit,tv:x.taxableAmount,rate:x.igstRate||(N(x.cgstRate)+N(x.sgstRate)),cess:x.cessRate}))});
if(!r.e.length)save(r.w);return [i+1,esc(b.docNo||''),r.e.length?'<span class="err">Failed</span>':'<span class="ok">Generated</span>',r.w?r.w.no:'',esc(r.e.join('; '))]});
$('bk_out').innerHTML=tbl(['#','Doc No','Result','EWB No','Errors'],rows)}
/* ---------- Masters ---------- */
const MD={Products:['products',[['name','Product Name'],['hsn','HSN'],['unit','Unit'],['rate','Tax Rate']]],Clients:['clients',[['gstin','GSTIN'],['name','Name'],['state','State Code'],['place','Place'],['pin','Pincode']]],Transporters:['transporters',[['tid','Transporter ID'],['name','Name']]]};
Object.keys(MD).forEach(k=>{X[k]=()=>{const [key,fs]=MD[k],m=M(key);return box(k+' Master',`<div class="fg">${fs.map(([a,b])=>fld(b,'m_'+a,{r:1})).join('')}</div><p id="m_e"></p><button class="bt" id="m_go" onclick="xMAdd('${k}')">Add</button>`)+box(k+' list',tbl([...fs.map(x=>x[1]),''],m.map((r,i)=>[...fs.map(([a])=>esc(String(r[a]??''))),`<a href="#" onclick="xMDel('${k}',${i});return false">Delete</a>`])))}});
function xMAdd(k){const [key,fs]=MD[k],r={},e=[];fs.forEach(([a,b])=>{r[a]=v('m_'+a);if(!r[a]&&a!=='pin'&&a!=='place')e.push(b)});
if(k==='Products'&&!/^\d{4,8}$/.test(r.hsn))e.push('HSN must be 4-8 digits');if(k==='Clients'&&r.gstin&&!validGSTIN(r.gstin.toUpperCase()))e.push('Invalid GSTIN');if(k==='Transporters'&&!GSTIN_RE.test(r.tid.toUpperCase()))e.push('Invalid Transporter ID');if(e.length)return msg('m_e','Check: '+e.join(', '));
if(r.gstin)r.gstin=r.gstin.toUpperCase();if(r.tid)r.tid=r.tid.toUpperCase();if(r.rate)r.rate=+r.rate;const m=M(key);m.push(r);pk('ewbm_'+key,m);show(k);msg('m_e','Added',1)}
function xMDel(k,i){const key=MD[k][0],m=M(key);m.splice(i,1);pk('ewbm_'+key,m);show(k)}
/* ---------- Transporter enrolment (EWB-ENR-01) ---------- */
X['Enrolment for Transporters']=()=>{const l=DB.get('ewb_transin',[]);return box('Enrolment for Transporters (practice)',`<p class="note">For transporters not registered under GST. A practice TRANSIN (15 characters) is issued.</p><div class="fg">${fld('State','en_s',{sel:Object.keys(STATES).map(k=>k+'-'+STATES[k]),r:1})}${fld('Type of Enterprise','en_t',{sel:['Proprietorship','Partnership','Company','Others']})}${fld('PAN','en_pan',{r:1})}${fld('Legal Name','en_n',{r:1})}${fld('Address','en_a',{r:1})}${fld('Mobile','en_m',{r:1})}${fld('Email','en_e',{r:1})}${fld('Username','en_u',{r:1})}${fld('Password','en_p',{r:1,type:'password'})}</div><p class="note">Password must meet the same rules as the main portal (or use Demo@1234).</p><p id="en_err"></p><button class="bt" id="en_go" onclick="xEnr()">Submit</button>`)+box('Enrolled transporters (this browser)',tbl(['TRANSIN','Name','State','Date'],l.map(x=>[x.tid,esc(x.name),x.st,DT(x.t)])))};
function xEnr(){const pan=v('en_pan').toUpperCase(),st=v('en_s').slice(0,2),e=[],l=DB.get('ewb_transin',[]);if(!PAN_RE.test(pan))e.push('Invalid PAN');if(!v('en_n'))e.push('Legal name');if(!v('en_a'))e.push('Address');if(!/^[6-9]\d{9}$/.test(v('en_m')))e.push('10-digit mobile');if(!/^\S+@\S+\.\S+$/.test(v('en_e')))e.push('Valid email');if(!/^[A-Za-z][\w.-]{7,14}$/.test(v('en_u')))e.push('Username 8-15 chars starting with a letter');const pw=v('en_p')||'Demo@1234';if(typeof PASS_RE!=='undefined'&&!PASS_RE.test(pw))e.push('Password does not meet the rules (try Demo@1234)');
const tid=mkTID(st,pan);if(l.some(x=>x.tid===tid))e.push('Already enrolled: '+tid);if(e.length)return msg('en_err',e.join('<br>'));l.push({tid,name:v('en_n'),st,t:NOW(),user:v('en_u'),pass:pw,addr:v('en_a'),mob:v('en_m'),email:v('en_e')});DB.set('ewb_transin',l);if(G){const m=M('transporters');m.push({tid,name:v('en_n')});pk('ewbm_transporters',m)}window._lastTID=tid;show('Enrolment for Transporters');msg('en_err','Enrolment successful. TRANSIN: '+tid,1)}
/* ---------- Officer verification simulation ---------- */
function allEWB(no){for(const k of Object.keys(localStorage)){const m=k.match(/^gpp_(\w{15})_ewb$/);if(m){const l=JSON.parse(localStorage.getItem(k)||'[]'),w=l.find(x=>x.no===no);if(w)return {g:m[1],l,w,k}}}return null}
let OV='';
X['Officer Verification (Simulation)']=()=>{let h=box('Verify e-Way Bill (Officer simulation)',`<p class="note">Simulates a roadside check. Enter an EWB number generated in this browser.</p><div class="fg">${fld('e-Way Bill No.','ov_no',{val:OV,r:1})}</div><button class="bt b" id="ov_go" onclick="OV=v('ov_no');show('Officer Verification (Simulation)')">Verify</button>`);
if(OV){const r=allEWB(OV);if(!r)h+='<p class="err" id="ov_r">No e-way bill found with this number</p>';else{const w=r.w,s=stOf(w),lv=(w.veh||[]).slice(-1)[0]||{};
h+=box('Result',`<p id="ov_r" class="${s==='Active'?'ok':'err'}">EWB ${w.no} · Status: ${s==='Active'?'VALID':s.toUpperCase()} · Generated by ${r.g} · Valid upto ${DT(w.vu)}</p><p>Doc ${esc(w.dno)} · Value ₹${f(w.tot)} · Vehicle on record: <b>${lv.v||'-'}</b></p>
<div class="fg">${fld('Place of verification','ov_p',{r:1})}${fld('Vehicle No. found','ov_v',{val:lv.v||''})}${fld('Officer name','ov_o',{val:'Practice Officer'})}${fld('Result','ov_res',{sel:['Cleared - documents in order','Discrepancy - MOV-02 (detention) simulated','Discrepancy - minor (note)']})}</div><p id="ov_e"></p><button class="bt" id="ov_save" onclick="xVer()">Record Verification</button>`+tbl(['Time','Place','Vehicle','Result','Officer'],(w.ver||[]).map(x=>[DT(x.t),esc(x.place),x.veh,x.res,esc(x.off)])))}}return h};
function xVer(){const r=allEWB(OV);if(!v('ov_p'))return msg('ov_e','Enter place of verification');let res=v('ov_res');const vf=v('ov_v').toUpperCase(),lv=(r.w.veh||[]).slice(-1)[0]||{};if(lv.v&&vf&&vf!==lv.v)res+=' (vehicle mismatch: '+vf+' vs '+lv.v+')';if(stOf(r.w)!=='Active')res+=' [EWB '+stOf(r.w)+']';
r.w.ver=r.w.ver||[];r.w.ver.push({t:NOW(),place:v('ov_p'),veh:vf,res,off:v('ov_o')});localStorage.setItem(r.k,JSON.stringify(r.l));const log=DB.get('ewb_verlog',[]);log.unshift({no:OV,g:r.g,t:NOW(),res});DB.set('ewb_verlog',log);show('Officer Verification (Simulation)');msg('ov_e','Verification recorded',1)}
/* v17 official-structure screens (practice only) */
function transDash(){const l=EL(),cut=Date.now()-7*864e5;return `<h2 class="dbt">Transporter Dashboard (Last 7 Days)</h2>
<div id="ewbTiles">${[['c1','Assigned to me',l.filter(w=>new Date(w.t)>=cut).length,'Assigned to me for Transport'],['c6','Pending Part-B',l.filter(w=>stOf(w)==='Part-B Pending').length,'Part-B Pending / Expiring']].map(([c,lab,n,v])=>`<div class="et ${c}" onclick="show('${v}')">${esc(lab)}<b>${n}</b></div>`).join('')}</div>
`+box('e-Way bills assigned to this TRANSIN',tbl(['EWB No','Generated by','Doc','To','Vehicle','Valid Upto','Status'],l.slice(0,15).map(w=>[w.no,w._owner||'-',esc(w.dno),w.toG,((w.veh||[]).slice(-1)[0]||{}).v||'-',DT(w.vu),stOf(w)])))}

X['Update Vehicle Bulk']=()=>box('Update Vehicle — Bulk (Part-B)',`<p class="note">Paste JSON: an array of {ewbNo, vehicleNo, fromPlace, reason}. Each row uses the same Part-B rules as a single update.</p>
<textarea id="vb_j" rows="10">[]</textarea>
<button class="bt g" id="vb_s" onclick="$('vb_j').value=JSON.stringify([{ewbNo:(EL()[0]||{}).no||'',vehicleNo:'MH12AB9999',fromPlace:'Pune',reason:'Due to Break Down'}],null,2)">Load sample</button>
<button class="bt" id="vb_go" onclick="xVehBulk()">Upload</button><div id="vb_out"></div>`);
function xVehBulk(){let L;try{L=JSON.parse(v('vb_j'))}catch(e){return $('vb_out').innerHTML='<p class="err">Invalid JSON</p>'}
if(!Array.isArray(L))return $('vb_out').innerHTML='<p class="err">JSON must be an array</p>';
const rows=L.map((b,i)=>{const w=find(String(b.ewbNo||''));if(!w)return [i+1,esc(b.ewbNo),'Failed','e-way bill not found'];
const vn=String(b.vehicleNo||'').toUpperCase().replace(/\s/g,'');if(!VRE.test(vn))return [i+1,w.no,'Failed','Invalid vehicle no.'];if(w.st!=='Active')return [i+1,w.no,'Failed','EWB is '+w.st];
const first=!w.veh.length,t=NOW();w.veh.push({v:vn,mode:'Road',t,reason:b.reason||'Due to Break Down',from:b.fromPlace||''});if(first)w.vu=vUpto(t,w.dist,w.odc);save(w);return [i+1,w.no,'Updated','']});
$('vb_out').innerHTML=tbl(['#','EWB No','Result','Error'],rows)}

X['Update EWB Transporter Bulk']=()=>box('Update EWB Transporter — Bulk',`<p class="note">Paste JSON: [{ewbNo, transporterId, transporterName}].</p>
<textarea id="tb_j" rows="8">[]</textarea>
<button class="bt" id="tb_go" onclick="xTidBulk()">Upload</button><div id="tb_out"></div>`);
function xTidBulk(){let L;try{L=JSON.parse(v('tb_j'))}catch(e){return $('tb_out').innerHTML='<p class="err">Invalid JSON</p>'}
if(!Array.isArray(L))return $('tb_out').innerHTML='<p class="err">JSON must be an array</p>';
$('tb_out').innerHTML=tbl(['#','EWB No','Result','Error'],L.map((b,i)=>{const w=find(String(b.ewbNo||''));if(!w)return [i+1,esc(b.ewbNo),'Failed','Not found'];
const id=String(b.transporterId||'').toUpperCase();if(!GSTIN_RE.test(id))return [i+1,w.no,'Failed','Invalid Transporter ID'];
w.trh=w.trh||[];w.trh.push({t:NOW(),old:w.tid,tid:id});w.tid=id;w.tn=b.transporterName||w.tn;save(w);return [i+1,w.no,'Updated','']}))}

X['EWB for Gold']=()=>{window._gold=1;const h=X['Generate New']();window._gold=0;
return box('e-Way Bill for Gold (practice)',`<p class="note">On the real system, e-way bills for gold are enabled only after a government notification. This practice form uses jewellery HSN (7108 / 7113) and the same validations as EWB-01.</p>`)+h};
(function(){const _g=xGen;xGen=function(){if(document.querySelector('#g_go')&& /Gold/.test(document.querySelector('.pt')?document.querySelector('.pt').textContent:'')){const hsn=[...document.querySelectorAll('[id^=i_hsn]')].map(x=>x.value).filter(Boolean);if(hsn.length&&!hsn.every(x=>/^71(08|13)/.test(x))){const el=$('g_e');if(el)el.innerHTML='<span class="err">Gold e-way bill: HSN should start with 7108 or 7113 (practice rule)</span>';return}}return _g()}})();

function repWrap(title,id,rows,h){return (typeof rep==='function'?rep(title,id,rows,h):box(title,tbl(h,rows.map(x=>x.r||x))))}
X['Outward Supplies']=()=>rep('Outward supplies (generated by me)','Outward Supplies',EL().filter(w=>(w.tt||'Outward')!=='Inward').map(ER),EH);
X['Inward Supplies']=()=>rep('Inward supplies','Inward Supplies',EL().filter(w=>w.tt==='Inward').map(ER),EH);
X['CEWB Generated by Me']=X['Consolidated EWB Report'];
X['Assigned to me for Transport']=()=>rep('e-Way bills assigned to me for transport','Assigned to me for Transport',(ROLE==='transporter'?EL():EL().filter(w=>w.tid)).map(w=>({_d:w.t.slice(0,10),_s:stOf(w),r:[w.no,DT(w.t),w.tid||'',((w.veh||[]).slice(-1)[0]||{}).v||'',DT(w.vu),stOf(w)]})),['EWB No','Generated','Transporter','Vehicle','Valid Upto','Status']);
X['EWB about to Expire']=()=>rep('e-Way bills about to expire (within 24 hours)','EWB about to Expire',EL().filter(w=>stOf(w)==='Active'&&w.vu&&(new Date(w.vu)-Date.now())<24*36e5).map(ER),EH);
X['Monthwise download EWBs']=()=>{const ym=today().slice(0,7),l=EL().filter(w=>w.t.slice(0,7)===ym);window._rep={h:EH,r:l.map(w=>ER(w).r),id:'Monthwise'};return box('Monthwise download',`<div class="fg">${fld('Month','mw_m',{type:'month',val:ym})}</div><button class="bt b" id="mw_go" onclick="RF={f:v('mw_m')+'-01',t:v('mw_m')+'-31',s:'All'};show('My EWB Reports')">Go</button><p>${l.length} record(s) this month <button class="bt" id="mw_csv" onclick="csv('ewb_'+today().slice(0,7),EH,EL().filter(w=>w.t.slice(0,7)===v('mw_m')||!v('mw_m')).map(w=>ER(w).r))">Download CSV</button></p>`+tbl(EH,l.map(w=>ER(w).r)))};
X['Rejected EWBs by Others']=()=>rep('My e-way bills rejected by the other party','Rejected EWBs by Others',EL().filter(w=>w.st==='Rejected').map(ER),EH);
X['Doc No. Info']=()=>box('Document number enquiry',`<div class="fg">${fld('Document No.','dn_q',{r:1})}</div><button class="bt b" id="dn_go" onclick="xDocInfo()">Search</button><div id="dn_out"></div>`);
function xDocInfo(){const q=v('dn_q'),l=EL().filter(w=>w.dno===q);$('dn_out').innerHTML=l.length?tbl(EH,l.map(w=>ER(w).r)):'<p class="err">No e-way bill for this document number</p>'}
X['Datewise Activities']=()=>{const l=EL().flatMap(w=>[{d:w.t,w,a:'Generated'},...(w.veh||[]).map(v=>({d:v.t,w,a:'Part-B '+ (v.reason||'')})),...(w.ext||[]).map(v=>({d:v.t,w,a:'Extended'})),...(w.st==='Cancelled'?[{d:w.ct,w,a:'Cancelled'}]:[])]).sort((a,b)=>String(b.d).localeCompare(String(a.d)));
return box('Datewise activities',tbl(['Time','EWB No','Activity','Status'],l.slice(0,50).map(x=>[DT(x.d),x.w.no,esc(x.a),stOf(x.w)])))};

X['Suppliers']=()=>{if(!gk('ewbm_suppliers',null))pk('ewbm_suppliers',(typeof SAMPLE!=='undefined'?SAMPLE:[]).filter(s=>s.status==='Active').slice(0,5).map(s=>({gstin:s.gstin,name:s.legal||s.trade,state:(s.gstin||'').slice(0,2)})));
MD.Suppliers=['suppliers',[['gstin','GSTIN'],['name','Name'],['state','State Code']]];
const [key,fs]=MD.Suppliers,m=M(key);return box('Suppliers Master',`<div class="fg">${fs.map(([a,b])=>fld(b,'m_'+a,{r:1})).join('')}</div><p id="m_e"></p><button class="bt" id="m_go" onclick="xMAdd('Suppliers')">Add</button>`)+box('Suppliers list',tbl([...fs.map(x=>x[1]),''],m.map((r,i)=>[...fs.map(([a])=>esc(String(r[a]??''))),`<a href="#" onclick="xMDel('Suppliers',${i});return false">Delete</a>`])))};
X['Masters Bulk Upload']=()=>box('Masters — Bulk Upload',`<p class="note">JSON: {products:[{name,hsn,unit,rate}], clients:[{gstin,name,state}], transporters:[{tid,name}]}</p>
<textarea id="mb_j" rows="10"></textarea><button class="bt" id="mb_go" onclick="xMBulk()">Upload</button><div id="mb_out"></div>`);
function xMBulk(){let j;try{j=JSON.parse(v('mb_j'))}catch(e){return $('mb_out').innerHTML='<p class="err">Invalid JSON</p>'}
const n={};['products','clients','transporters'].forEach(k=>{if(!Array.isArray(j[k]))return;const m=M(k);j[k].forEach(r=>m.push(r));pk('ewbm_'+k,m);n[k]=j[k].length});
$('mb_out').innerHTML='<p class="ok">Added: '+JSON.stringify(n)+'</p>'}

function subL(){return gk('ewb_sub',[])}
X['Create Sub-User']=()=>box('Create Sub-User',`<p class="note">Practice sub-users can log in to this e-Way Bill system with the username below. They are stored only in this browser.</p>
<div class="fg">${fld('Username','su_u',{r:1})}${fld('Password','su_p',{type:'password',r:1})}${fld('Name','su_n',{r:1})}${fld('Role','su_r',{sel:['Preparer (generate / update)','Viewer (reports only)']})}</div>
<p id="su_e"></p><button class="bt" id="su_go" onclick="xSubC()">Create</button>`+box('Existing sub-users',tbl(['Username','Name','Role','Status'],subL().map(x=>[x.user,esc(x.name),x.role,x.frozen?'Frozen':'Active']))));
function xSubC(){const u=v('su_u'),p=v('su_p'),e=[];if(!/^[A-Za-z][\w.-]{7,14}$/.test(u))e.push('Username 8-15 chars starting with a letter');if(typeof PASS_RE!=='undefined'&&!PASS_RE.test(p))e.push('Password does not meet the rules');if(subL().some(x=>x.user===u)||DB.get('users',[]).some(x=>x.user===u))e.push('Username already exists');if(!v('su_n'))e.push('Name');if(e.length)return msg('su_e',e.join('<br>'));
const l=subL();l.push({user:u,pass:p,name:v('su_n'),role:v('su_r'),frozen:false,gstin:G,t:NOW()});pk('ewb_sub',l);
const g=DB.get('ewb_subusers',[]);g.push({user:u,pass:p,gstin:G,frozen:false,name:v('su_n')});DB.set('ewb_subusers',g);
show('Create Sub-User');msg('su_e','Sub-user '+u+' created',1)}
X['Update Sub-User']=()=>box('Update Sub-User',`<div class="fg">${fld('Username','us_u',{sel:subL().map(x=>x.user)})}${fld('New name','us_n')}${fld('New password (optional)','us_p',{type:'password'})}</div><p id="us_e"></p><button class="bt" id="us_go" onclick="xSubU()">Update</button>`);
function xSubU(){const l=subL(),x=l.find(s=>s.user===v('us_u'));if(!x)return msg('us_e','Select a sub-user');if(v('us_n'))x.name=v('us_n');if(v('us_p')){if(typeof PASS_RE!=='undefined'&&!PASS_RE.test(v('us_p')))return msg('us_e','Password does not meet the rules');x.pass=v('us_p')}pk('ewb_sub',l);const g=DB.get('ewb_subusers',[]),y=g.find(s=>s.user===x.user&&s.gstin===G);if(y){y.pass=x.pass;y.name=x.name;DB.set('ewb_subusers',g)}msg('us_e','Updated',1)}
X['Freeze Sub-User']=()=>box('Freeze / Unfreeze Sub-User',tbl(['Username','Name','Status',''],subL().map((x,i)=>[x.user,esc(x.name),x.frozen?'Frozen':'Active',`<button class="bt" id="fz_${i}" onclick="xSubF(${i})">${x.frozen?'Unfreeze':'Freeze'}</button>`])));
function xSubF(i){const l=subL();l[i].frozen=!l[i].frozen;pk('ewb_sub',l);const g=DB.get('ewb_subusers',[]),y=g.find(s=>s.user===l[i].user&&s.gstin===G);if(y){y.frozen=l[i].frozen;DB.set('ewb_subusers',g)}show('Freeze Sub-User')}
X['Change Password']=()=>box('Change Password',`<div class="fg">${fld('Current password','pw_o',{type:'password',r:1})}${fld('New password','pw_n',{type:'password',r:1})}${fld('Re-enter new password','pw_n2',{type:'password',r:1})}</div><p id="pw_e"></p><button class="bt" id="pw_go" onclick="xPw()">Submit</button>`);
function xPw(){const n=v('pw_n'),e=[];if(n!==v('pw_n2'))e.push('Passwords do not match');if(typeof PASS_RE!=='undefined'&&!PASS_RE.test(n))e.push('New password does not meet the rules');
if(ROLE==='transporter'){const l=DB.get('ewb_transin',[]),t=l.find(x=>x.tid===G);if(!t||t.pass!==v('pw_o'))e.push('Current password is not correct');if(e.length)return msg('pw_e',e.join('<br>'));t.pass=n;DB.set('ewb_transin',l)}
else{const us=DB.get('users',[]),u=us.find(x=>x.gstin===G);if(!u||u.pass!==v('pw_o'))e.push('Current password is not correct');if(e.length)return msg('pw_e',e.join('<br>'));u.pass=n;DB.set('users',us)}
msg('pw_e','Password changed (this browser only)',1)}

function regBox(title,note,fields,key){const l=gk(key,[]);return box(title,`<p class="note">${note}</p><div class="fg">${fields}</div><p id="rg_e"></p><button class="bt" id="rg_go" onclick="xReg('${key}')">Register</button>`)+box('Registrations',tbl(['Id','Detail','Date'],l.map(x=>[x.id,esc(x.d),DT(x.t)])))}
X['Register for SMS']=()=>regBox('Registration for SMS','Practice: register a mobile number to receive e-way bill alerts (no real SMS is sent).',fld('Mobile','rg_m',{r:1,ph:'10-digit'}),'ewb_sms');
X['Register for Mobile App']=()=>regBox('Registration for Mobile App','Practice: register this GSTIN for a dummy mobile-app login.',fld('Device nickname','rg_m',{r:1}),'ewb_app');
X['Register for GSP']=()=>regBox('Registration for GST Suvidha Provider (GSP)','Practice: issues a dummy GSP client id. Not a real NIC credential.',fld('GSP name','rg_m',{r:1}),'ewb_gsp');
X['Register for API']=()=>regBox('Registration for API','Practice: issues a dummy API key marked PRACTICE. It cannot access any live government API.',fld('Application name','rg_m',{r:1}),'ewb_api');
function xReg(key){const d=v('rg_m');if(!d)return msg('rg_e','Enter the required detail');if(key==='ewb_sms'&&!/^[6-9]\d{9}$/.test(d))return msg('rg_e','Enter a 10-digit mobile');
const l=gk(key,[]),id=(key==='ewb_api'||key==='ewb_gsp')?('PRAC-'+Math.random().toString(36).slice(2,10).toUpperCase()):d;
l.unshift({id,d,t:NOW()});pk(key,l);window._lastReg=id;show(({ewb_sms:'Register for SMS',ewb_app:'Register for Mobile App',ewb_gsp:'Register for GSP',ewb_api:'Register for API'})[key]);msg('rg_e','Registered. Id: '+id,1)}

X['Common Enrolment']=()=>{const l=gk('ewb_common',[]);return box('Common Enrolment (multi-state transporter)',`<p class="note">Practice: a regular taxpayer with GSTINs in more than one State can enrol a common transporter id. This id is dummy.</p>
<div class="fg">${fld('States (comma-separated codes)','ce_s',{val:U.state,r:1})}${fld('Trade name','ce_n',{val:U.legal,r:1})}</div>
<p id="ce_e"></p><button class="bt" id="ce_go" onclick="xCommon()">Enrol</button>`+box('Common ids',tbl(['Common ID','States','Date'],l.map(x=>[x.id,esc(x.s),DT(x.t)]))))};
function xCommon(){const s=v('ce_s');if(!s)return msg('ce_e','Enter at least one state code');const l=gk('ewb_common',[]),id=mkTID((s.slice(0,2)||'27'),((U.pan)||'AAAAA0000A'));
if(l.some(x=>x.id===id))return msg('ce_e','Already enrolled: '+id);l.push({id,s,t:NOW(),name:v('ce_n')});pk('ewb_common',l);window._lastCID=id;show('Common Enrolment');msg('ce_e','Common enrolment id: '+id,1)}

X['Update as Transporter / Tax Payer']=()=>box('Update as Transporter / Tax Payer',`<p class="note">Practice: mark this GSTIN as also acting as a transporter, so others can assign e-way bills to it.</p>
<p>Current GSTIN: <b>${G}</b></p>
<button class="bt" id="ut_go" onclick="(function(){const m=M('transporters');if(!m.some(t=>t.tid===G)){m.push({tid:G,name:U.legal});pk('ewbm_transporters',m)}pk('ewb_as_trans',1);msg('ut_e','This GSTIN is now listed as a transporter in Masters',1)})()">Enable transporter role</button>
<p id="ut_e">${gk('ewb_as_trans',null)?'<span class="ok">Transporter role is enabled</span>':''}</p>`);

X['Update my GSTIN from CP']=()=>box('Update my GSTIN from Common Portal (practice)',`<p class="note">Refreshes legal name, address and state from the GST Practice Portal profile stored in this browser. Nothing is fetched from any government system.</p>
<table><tr><th>GSTIN</th><td>${G}</td></tr><tr><th>Legal name</th><td>${esc(U.legal)}</td></tr><tr><th>State</th><td>${STATES[U.state]||U.state}</td></tr></table>
<button class="bt" id="cp_go" onclick="(function(){const u=userBy(G);if(!u)return msg('cp_e','No profile found');U=u;msg('cp_e','Profile refreshed from this browser',1)})()">Refresh</button><p id="cp_e"></p>`);

X['Detention Form (EWB-04)']=()=>box('Detention / inspection report (practice EWB-04)',`<p class="note">Simulates a detention memo recorded during officer verification. Not a legal form.</p>
<div class="fg">${fld('e-Way Bill No.','dt_no',{r:1})}${fld('Place','dt_p',{r:1})}${fld('Reason','dt_r',{sel:['Vehicle mismatch','Goods mismatch','Expired EWB','Documents not produced','Others']})}${fld('Remarks','dt_rm')}</div>
<p id="dt_e"></p><button class="bt" id="dt_go" onclick="xDet()">Submit</button>`+box('Recorded memos',tbl(['Time','EWB','Place','Reason'],(DB.get('ewb_det',[])).filter(x=>x.g===G||OFF).map(x=>[DT(x.t),x.no,esc(x.p),esc(x.r)]))));
function xDet(){if(!v('dt_no')||!v('dt_p'))return msg('dt_e','EWB number and place are required');const l=DB.get('ewb_det',[]);l.unshift({t:NOW(),no:v('dt_no'),p:v('dt_p'),r:v('dt_r'),rm:v('dt_rm'),g:G});DB.set('ewb_det',l);show('Detention Form (EWB-04)');msg('dt_e','Memo recorded (practice)',1)}

X['2 Factor Authentication']=()=>{const on=!!gk('ewb_2fa',null)&&gk('ewb_2fa').on;
return box('2 Factor Authentication (practice)',`<p class="note">When enabled, login to this e-Way Bill system also asks for a 6-digit practice OTP (shown on screen, like EVC). No SMS is sent.</p>
<p>Status: <b id="tfa_st">${on?'Enabled':'Disabled'}</b></p>
<button class="bt" id="tfa_go" onclick="xTfa()">${on?'Disable':'Enable'} 2FA</button>
<p id="tfa_e"></p>`)};
function xTfa(){const cur=gk('ewb_2fa',{on:false});cur.on=!cur.on;pk('ewb_2fa',cur);show('2 Factor Authentication');msg('tfa_e','2FA is now '+(cur.on?'enabled':'disabled'),1)}

if(ROLE==='transporter'){const _d0=X['Dashboard'];X['Dashboard']=()=>transDash()}
show(decodeURIComponent(location.hash.slice(1)));
