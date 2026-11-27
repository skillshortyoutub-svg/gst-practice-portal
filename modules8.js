/* v17: missing official-structure GST screens (practice only, dummy data) */
function m8vlb(){const c=cashBal(),cr=credBal(),lb=zero();get('liab',[]).forEach(e=>H.forEach(h=>lb[h]+=(e.type==='Cr'?-1:1)*Math.abs(e[h]||0)));
const ch=h=>MIN.reduce((a,m)=>a+(c[h+'_'+m]||0),0);
$('ch_vlb_out').innerHTML=`<h4>Ledger Balance (as on ${today()})</h4><table><tr><th></th>${H.map(h=>`<th>${HN[h]}</th>`).join('')}</tr>
<tr><td>Electronic Cash Ledger</td>${H.map(h=>`<td class="n">${f(ch(h))}</td>`).join('')}</tr>
<tr><td>Electronic Credit Ledger</td>${H.map(h=>`<td class="n">${f(cr[h]||0)}</td>`).join('')}</tr>
<tr><td>Electronic Liability Register (return related)</td>${H.map(h=>`<td class="n">${f(Math.max(0,lb[h]||0))}</td>`).join('')}</tr></table>`}

V['Payment towards Demand']=()=>{if(typeof seed13b==='function')seed13b();const L=get('liab2',[]),ids=[...new Set(L.filter(e=>e.type!=='Cr').map(e=>e.ref))];
const b=r=>{const x=typeof liab2Bal==='function'?liab2Bal(r):m7z5();return H.reduce((s,h)=>s+MIN.reduce((t,k)=>t+(x[h][k]||0),0),0)};
return card('Payment towards Demand',`<div class="note">Practice: outstanding demands from Electronic Liability Register Part-II are paid here (or from Part-II using PAY (DRC-03)).</div>
<table><tr><th>Demand ID</th><th>Outstanding (₹)</th><th></th></tr>${ids.map(r=>`<tr><td>${esc(r)}</td><td class="n">${f(Math.max(0,b(r)))}</td><td>${b(r)>0?`<button class="btn s" onclick="window._q7=window._q7||{};window._q7.lpart=2;show('Electronic Liability Register')">PAY (DRC-03)</button>`:'-'}</td></tr>`).join('')||'<tr><td colspan="3">No outstanding demand</td></tr>'}</table>
<p><a href="#" onclick="show('Create Demand (DRC-07) - Officer Simulation');return false">Create a practice demand (officer simulation)</a></p>`,'payments')};

V['Transition Forms']=()=>card('Transition Forms (TRAN-1 / TRAN-2)',`<div class="note">On the real portal, TRAN-1 and TRAN-2 were used once to carry forward pre-GST CENVAT / VAT credit. The filing window has closed. This practice screen only lets you view a dummy carry-forward record.</div>
<table><tr><th>Form</th><th>Period</th><th>Status</th><th>Credit claimed (₹)</th></tr>
<tr><td>TRAN-1</td><td>July 2017</td><td>Filed (sample)</td><td class="n">${f(get('tran1',{igst:0,cgst:25000,sgst:25000,cess:0}).cgst+get('tran1',{cgst:25000,sgst:25000}).sgst)}</td></tr>
<tr><td>TRAN-2</td><td>July–December 2017</td><td>Not filed (window closed)</td><td>—</td></tr></table>`,'gstr3b');

V['Tax liabilities and ITC comparison']=()=>{const ps=[...new Set(rets().filter(r=>r.type==='GSTR-3B'&&r.status==='Filed').map(r=>r.period))].sort().slice(-6);
const row=p=>{const r=filed('GSTR-3B',p),d=r&&r.data||{},out=(d.t31a&&(d.t31a.igst+d.t31a.cgst+d.t31a.sgst))||0,itc=(d.t4a&&H.reduce((a,h)=>a+(d.t4a[h]||0),0))||0,b=get('2b_'+p,null),itc2=b&&b.itc?H.reduce((a,h)=>a+(b.itc[h]||0),0):0;return [periodLabel(p),f(out),f(itc),f(itc2),f(itc-itc2)]};
return card('Tax liabilities and ITC comparison',`<div class="note">Compares tax in filed GSTR-3B with ITC auto-drafted in GSTR-2B for recent periods (practice data).</div>
<table><tr><th>Period</th><th>3B outward tax (₹)</th><th>ITC claimed in 3B (₹)</th><th>ITC in GSTR-2B (₹)</th><th>Difference (₹)</th></tr>${ps.map(p=>`<tr>${row(p).map((c,i)=>`<td${i?' class="n"':''}>${c}</td>`).join('')}</tr>`).join('')||'<tr><td colspan="5">No filed GSTR-3B yet</td></tr>'}</table>`,'gstr3b')};

V['Opt-in for Quarterly Return']=()=>{const cur=U.filing||'Monthly',l=get('qrmp',[]);
return card('Opt-in for Quarterly Return (QRMP)',`<div class="note">Practice: a regular taxpayer with AATO up to ₹5 crore may opt into the Quarterly Return Monthly Payment (QRMP) scheme. This does not change any real GSTIN.</div>
<p>Current filing preference: <b>${esc(cur)}</b></p>
<div class="row"><div><label>Financial Year</label><select id="qr_fy"><option>2025-26</option><option selected>2026-27</option></select></div>
<div><label>From quarter</label><select id="qr_q"><option>Q1 (Apr–Jun)</option><option>Q2 (Jul–Sep)</option><option>Q3 (Oct–Dec)</option><option>Q4 (Jan–Mar)</option></select></div></div>
<p class="err" id="qr_e"></p>
<button class="btn s" id="qr_go" onclick="m8qrmp()">SUBMIT OPT-IN</button>
${l.length?tblYes(l):''}`,'gstr3b')};
function tblYes(l){return `<h4>Requests</h4><table><tr><th>ARN</th><th>FY</th><th>From</th><th>Date</th><th>Status</th></tr>${l.map(x=>`<tr><td>${x.arn}</td><td>${x.fy}</td><td>${esc(x.q)}</td><td>${x.d}</td><td>${x.st}</td></tr>`).join('')}</table>`}
function m8qrmp(){if(COMP)return $('qr_e').textContent='Composition taxpayers already file quarterly (CMP-08)';
if((U.turn||0)>5e7)return $('qr_e').textContent='Practice rule: opt-in is for AATO up to ₹5 crore';
const l=get('qrmp',[]),arn=(typeof arnOf==='function'?arnOf('AA'):'AA'+rnd(10));
l.unshift({arn,fy:$('qr_fy').value,q:$('qr_q').value,d:today(),st:'Accepted (practice)'});put('qrmp',l);
U.filing='Quarterly';const us=DB.get('users',[]);const u=us.find(x=>x.gstin===G);if(u){u.filing='Quarterly';DB.set('users',us)}
addApp({kind:'ret',type:'QRMP Opt-in',arn,date:today(),status:'Accepted (practice)'});show('Opt-in for Quarterly Return')}

V['Return Compliance']=()=>{const fy=fyOf(S.p),ms=(typeof fyMonths==='function'?fyMonths(fy):dMonths(12));
const typ=COMP?['CMP-08']:['GSTR-1','GSTR-3B'];
return card('Return Compliance',`<div class="note">Filing status for FY ${fy} (practice). Late or missing returns are highlighted.</div>
<table><tr><th>Period</th>${typ.map(t=>`<th>${t}</th>`).join('')}</tr>${ms.map(p=>`<tr><td>${periodLabel(p)}</td>${typ.map(t=>{const r=filed(t,p)||(t==='GSTR-1'&&filed('IFF',p));const due=p<today().slice(0,7);return `<td>${r?'<span class="st Filed">Filed</span>':(COMP&&t==='CMP-08'&&!isQEnd(p)?'N/A':due?'<span class="st NotFiled">Not filed</span>':'Due later')}</td>`}).join('')}</tr>`).join('')}</table>`,'gstr3b')};

V['Application for Deferred Payment / Payment in Instalments']=()=>{const l=get('inst',[]);
return card('Application for Deferred Payment / Payment in Instalments',`<div class="note">Practice form (similar to an instalment request against a demand). No real demand is deferred.</div>
<div class="row"><div><label class="req">Demand ID / Reference</label><input id="in_ref"></div>
<div><label class="req">Amount (₹)</label><input id="in_amt" type="number"></div>
<div><label class="req">Number of instalments</label><select id="in_n">${[3,6,12,24].map(n=>`<option>${n}</option>`).join('')}</select></div>
<div><label>Reason</label><input id="in_r"></div></div>
<p class="err" id="in_e"></p><button class="btn s" id="in_go" onclick="m8inst()">SUBMIT</button>
${l.length?`<h4>Filed applications</h4><table><tr><th>ARN</th><th>Reference</th><th>Amount</th><th>Instalments</th><th>Status</th></tr>${l.map(x=>`<tr><td>${x.arn}</td><td>${esc(x.ref)}</td><td class="n">${f(x.amt)}</td><td>${x.n}</td><td>${x.st}</td></tr>`).join('')}</table>`:''}`,'payments')};
function m8inst(){const ref=$('in_ref').value.trim(),amt=+$('in_amt').value,n=+$('in_n').value,e=[];
if(!ref)e.push('Enter demand ID');if(!(amt>0))e.push('Enter amount');if(e.length)return $('in_e').innerHTML=e.join('<br>');
const arn=(typeof arnOf==='function'?arnOf('AA'):'AA'+rnd(10)),d=today(),l=get('inst',[]),each=n2(amt/n);
const cal=[];for(let i=0;i<n;i++){const dt=new Date(d);dt.setMonth(dt.getMonth()+i+1);cal.push({i:i+1,due:dt.toISOString().slice(0,10),amt:each,st:'Pending'})}
l.unshift({arn,ref,amt,n,r:$('in_r').value,d,st:'Pending for processing',cal});put('inst',l);
addApp({kind:'pay',type:'Instalment request',arn,date:d,status:'Pending for processing'});show('Application for Deferred Payment / Payment in Instalments')}

V['Instalment Calendar']=()=>{const l=get('inst',[]),rows=l.flatMap(x=>(x.cal||[]).map(c=>[x.arn,x.ref,c.i,c.due,f(c.amt),c.st]));
return card('Instalment Calendar',(rows.length?`<table><tr><th>ARN</th><th>Demand</th><th>#</th><th>Due date</th><th>Amount (₹)</th><th>Status</th></tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`:'<p>No instalment schedule. File an application first.</p>')+`<p><button class="btn" onclick="show('Application for Deferred Payment / Payment in Instalments')">NEW APPLICATION</button></p>`,'payments')};

V['Register / Update DSC']=()=>{const d=get('dsc',null);
return card('Register / Update DSC',`<div class="note">Practice only: no USB token and no real certificate are used. On the real portal a Class 3 DSC is registered with a signer utility.</div>
${d?`<table><tr><th>Signatory</th><td>${esc(d.cn)}</td></tr><tr><th>Serial (practice)</th><td>${esc(d.serial)}</td></tr><tr><th>Class</th><td>${esc(d.cls)}</td></tr><tr><th>Valid until</th><td>${esc(d.valid)}</td></tr><tr><th>Registered on</th><td>${d.on}</td></tr></table>
<button class="btn" id="dsc_upd" onclick="put('dsc',null);show('Register / Update DSC')">REMOVE AND REGISTER AGAIN</button>`:
`<p>No DSC is registered for <b>${esc((U.as&&U.as.name)||U.legal)}</b>.</p>
<button class="btn s" id="dsc_go" onclick="put('dsc',{cn:((U.as&&U.as.name)||U.legal).toUpperCase(),serial:'PRAC'+rnd(8),cls:'Class 3',valid:'31/03/'+(new Date().getFullYear()+2),on:today()});show('Register / Update DSC')">REGISTER PRACTICE DSC</button>`}`,'services')};

V['Search Office Addresses']=()=>{const OFF=[{st:'27',name:'Commissionerate of State Tax, Pune',addr:'Practice Office, Demo Estate, Pune',pin:'411001',ph:'0000-000-001'},{st:'29',name:'Commissionerate of State Tax, Bengaluru',addr:'Practice Office, Demo Layout, Bengaluru',pin:'560001',ph:'0000-000-002'},{st:'19',name:'Commissionerate of State Tax, Kolkata',addr:'Practice Office, Demo Street, Kolkata',pin:'700001',ph:'0000-000-003'},{st:'07',name:'Commissionerate of State Tax, Delhi',addr:'Practice Office, Demo Circle, Delhi',pin:'110001',ph:'0000-000-004'},{st:'24',name:'Commissionerate of State Tax, Ahmedabad',addr:'Practice Office, Demo Road, Ahmedabad',pin:'380001',ph:'0000-000-005'}];
return card('Search Office Addresses',`<div class="row"><div><label>State</label><select id="of_s"><option value="">All</option>${Object.keys(STATES).map(k=>`<option value="${k}">${k} - ${STATES[k]}</option>`).join('')}</select></div><button class="btn s" id="of_go" onclick="m8off()">SEARCH</button></div><div id="of_out"></div>`,'services')};
function m8off(){const st=$('of_s').value;const OFF=[{st:'27',name:'Commissionerate of State Tax, Pune',addr:'Practice Office, Demo Estate, Pune',pin:'411001',ph:'0000-000-001'},{st:'29',name:'Commissionerate of State Tax, Bengaluru',addr:'Practice Office, Demo Layout, Bengaluru',pin:'560001',ph:'0000-000-002'},{st:'19',name:'Commissionerate of State Tax, Kolkata',addr:'Practice Office, Demo Street, Kolkata',pin:'700001',ph:'0000-000-003'},{st:'07',name:'Commissionerate of State Tax, Delhi',addr:'Practice Office, Demo Circle, Delhi',pin:'110001',ph:'0000-000-004'},{st:'24',name:'Commissionerate of State Tax, Ahmedabad',addr:'Practice Office, Demo Road, Ahmedabad',pin:'380001',ph:'0000-000-005'}];
const l=OFF.filter(x=>!st||x.st===st);
$('of_out').innerHTML=l.length?`<table><tr><th>State</th><th>Office (practice)</th><th>Address</th><th>PIN</th><th>Helpdesk</th></tr>${l.map(x=>`<tr><td>${STATES[x.st]}</td><td>${esc(x.name)}</td><td>${esc(x.addr)}</td><td>${x.pin}</td><td>${x.ph}</td></tr>`).join('')}</table>`:'<p>No practice office listed for this state.</p>'}

V['Generate User Id for Advance Ruling']=()=>{const l=get('ara_uid',[]);
return card('Generate User Id for Advance Ruling',`<div class="note">Practice: issues a dummy user id so you can see the flow for an advance-ruling application. It has no legal effect.</div>
<div class="row"><div><label class="req">Applicant name</label><input id="ar_n" value="${esc(U.legal)}"></div>
<div><label class="req">Email</label><input id="ar_e" value="${esc(U.email||'')}"></div>
<div><label class="req">Mobile</label><input id="ar_m" value="${esc(U.mob||'')}"></div></div>
<p class="err" id="ar_err"></p><button class="btn s" id="ar_go" onclick="m8ara()">GENERATE</button>
${l.length?`<h4>Issued user ids</h4><table><tr><th>User Id</th><th>Name</th><th>Date</th></tr>${l.map(x=>`<tr><td>${x.id}</td><td>${esc(x.n)}</td><td>${x.d}</td></tr>`).join('')}</table>`:''}`,'services')};
function m8ara(){const n=$('ar_n').value.trim(),e=$('ar_e').value.trim();if(!n||!e)return $('ar_err').textContent='Name and email are required';
const id='ARA'+rnd(8),l=get('ara_uid',[]);l.unshift({id,n,e,d:today()});put('ara_uid',l);window._lastARA=id;show('Generate User Id for Advance Ruling')}

V['View My Submitted LUTs']=()=>{const l=get('lut',[]);
return card('View My Submitted LUTs',l.length?`<table><tr><th>FY</th><th>ARN / Ref</th><th>Date</th><th>Status</th></tr>${l.map(x=>`<tr><td>${x.fy||x.period||'-'}</td><td>${x.arn||x.ref||'-'}</td><td>${x.d||x.date||'-'}</td><td>${esc(x.st||x.status||'Filed')}</td></tr>`).join('')}</table>`:'<p>No LUT has been furnished yet.</p><button class="btn s" onclick="show(\'Furnish Letter of Undertaking (LUT)\')">FURNISH LUT</button>','services')};

V['ITC-02 Pending for action']=()=>{const l=get('itc02p',get('itc02',[])).filter(x=>/pending|await/i.test(x.st||x.status||'Pending'));
if(!get('itc02p',null)&&!l.length){put('itc02p',[{from:'29AAJCD7704N1Z2',n:'Sample Logistics (Demo)',amt:18000,d:today(),st:'Pending for action',ref:'ITC02'+rnd(6)}])}
const p=get('itc02p',[]);
return card('ITC-02 — Pending for action',`<div class="note">ITC-02 is used when ITC is transferred on sale / merger / demerger of a business. Accept or reject a practice request below.</div>
<table><tr><th>Ref</th><th>From GSTIN</th><th>Name</th><th>Amount (₹)</th><th>Date</th><th>Status</th><th></th></tr>${p.map((x,i)=>`<tr><td>${x.ref}</td><td>${x.from}</td><td>${esc(x.n)}</td><td class="n">${f(x.amt)}</td><td>${x.d}</td><td>${x.st}</td><td>${/Pending/.test(x.st)?`<button class="btn s" onclick="m8i2(${i},1)">ACCEPT</button> <button class="btn" onclick="m8i2(${i},0)">REJECT</button>`:'-'}</td></tr>`).join('')}</table>`,'services')};
function m8i2(i,ok){const l=get('itc02p',[]);l[i].st=ok?'Accepted':'Rejected';put('itc02p',l);if(ok)addCred('ITC-02 transfer (practice)',{igst:0,cgst:l[i].amt/2,sgst:l[i].amt/2,cess:0});show('ITC-02 Pending for action')}

V['Cause List']=()=>{const rows=[{d:today(),bench:'Practice Bench A (dummy)',no:'CL/'+rnd(4),party:U.legal,mat:'Practice hearing — not a real listing'}];
return card('Cause List',`<div class="note">Dummy cause list for training. No real tribunal or court listing is shown.</div>
<table><tr><th>Date</th><th>Bench</th><th>List no.</th><th>Party</th><th>Matter</th></tr>${rows.map(x=>`<tr><td>${x.d}</td><td>${esc(x.bench)}</td><td>${x.no}</td><td>${esc(x.party)}</td><td>${esc(x.mat)}</td></tr>`).join('')}</table>`,'services')};

V['Track status of invoice data to be shared with ICEGATE']=()=>card('Track status of invoice data to be shared with ICEGATE',`<div class="note">Practice lookup only. No data is sent to ICEGATE.</div>
<div class="row"><div><label>IRN / Invoice no.</label><input id="ic_q" placeholder="IRN or invoice number"></div><button class="btn s" id="ic_go" onclick="m8ice()">TRACK</button></div>
<div id="ic_out"></div>`,'services');
function m8ice(){const q=$('ic_q').value.trim(),inv=get('einv',[]).find(x=>(x.irn&&x.irn===q)||x.dno===q||x.no===q);
$('ic_out').innerHTML=q?(inv?`<table><tr><th>Document</th><td>${esc(inv.dno||inv.no||q)}</td></tr><tr><th>IRN</th><td>${esc(inv.irn||'-')}</td></tr><tr><th>Status (practice)</th><td>Not pushed to ICEGATE — this is a practice record</td></tr></table>`:'<p class="err">No e-invoice found for this number in this browser</p>'):'<p class="err">Enter an IRN or invoice number</p>'}

V['Application for Extension of Registration Period']=()=>{const l=get('extreg',[]);
return card('Application for Extension of Registration Period (Casual / Non-Resident)',`<div class="note">For casual or non-resident taxable persons whose registration is for a limited period. Demo accounts are regular taxpayers; you can still walk through the form with dummy dates.</div>
<div class="row"><div><label class="req">Current valid up to</label><input type="date" id="ex_from"></div>
<div><label class="req">Requested valid up to</label><input type="date" id="ex_to"></div>
<div><label>Reason</label><input id="ex_r"></div></div>
<p class="err" id="ex_e"></p><button class="btn s" id="ex_go" onclick="m8extreg()">SUBMIT</button>
${l.length?`<table><tr><th>ARN</th><th>From</th><th>To</th><th>Status</th></tr>${l.map(x=>`<tr><td>${x.arn}</td><td>${x.fr}</td><td>${x.to}</td><td>${x.st}</td></tr>`).join('')}</table>`:''}`,'services')};
function m8extreg(){const a=$('ex_from').value,b=$('ex_to').value;if(!a||!b||b<=a)return $('ex_e').textContent='Enter a valid date range (To must be after current valid-upto)';
const arn=(typeof arnOf==='function'?arnOf('AA'):'AA'+rnd(10)),l=get('extreg',[]);l.unshift({arn,fr:a,to:b,r:$('ex_r').value,d:today(),st:'Filed — pending (practice)'});put('extreg',l);
addApp({kind:'reg',type:'Extension of registration period',arn,date:today(),status:'Pending for processing'});show('Application for Extension of Registration Period')}

/* relocate practice cards below turnover so the official ledger block stays first after the calendar */
(function(){const _d=V.Dashboard;V.Dashboard=()=>{let h=_d();
const take=name=>{const start=h.indexOf('<div class="card"><h3>'+name);if(start<0)return '';let depth=0,i=start;while(i<h.length){const j=h.indexOf('<div',i),k=h.indexOf('</div>',i);if(k<0)break;if(j>=0&&j<k){depth++;i=j+4}else{depth--;i=k+6;if(!depth){const blk=h.slice(start,i);h=h.slice(0,start)+h.slice(i);return blk}}}return ''};
const demo=take('Demo taxpayer'),pend=take('Pending actions'),act=take('Action required');
const t=h.indexOf('id="turnBox"');
if(t>=0){const end=(typeof m7closeDiv==='function'?m7closeDiv(h,t-15<0?t:h.lastIndexOf('<div',t)):t);const at=end>t?end:h.length;h=h.slice(0,at)+demo+pend+act+h.slice(at)}
else h+=demo+pend+act;
return h}})();
(function(){const h=decodeURIComponent((location.hash||'').slice(1))||'Dashboard';if(typeof show==='function')try{show(h)}catch(e){}})();
