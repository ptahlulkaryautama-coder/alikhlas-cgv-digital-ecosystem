import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { FINANCE_CATEGORY_CATALOG,findFinanceCategory } from '../../data/financeCategoryCatalog.js';
import { formatSupabaseError, getSupabaseBrowserClient } from '../../services/supabaseClient.js';

function createEmptyEntry(){
  const now=new Date();
  const year=now.getFullYear();
  const month=String(now.getMonth()+1).padStart(2,'0');
  const day=String(now.getDate()).padStart(2,'0');
  return {period:`${year}-${month}-01`,transactionDate:`${year}-${month}-${day}`,direction:'income',category:'',subcategory:'',fundPurpose:'',studentCode:'',description:'',paymentMethod:'',amount:'',reference:'',note:''};
}
const STATUS={draft:'Draft',under_review:'Menunggu pemeriksaan',approved:'Disetujui',rejected:'Ditolak',published:'Dipublikasikan',archived:'Arsip'};
const rupiah=new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0});

export default function FinanceManualEntryPanel({scope}){
  const {user}=useAuth();
  const [form,setForm]=useState(()=>createEmptyEntry()); const [editing,setEditing]=useState(null);
  const [entries,setEntries]=useState([]); const [cap,setCap]=useState({writes_enabled:false,test_mode_enabled:false,can_prepare:false,can_approve:false,can_publish:false});
  const [reason,setReason]=useState({}); const [message,setMessage]=useState(''); const [busy,setBusy]=useState(false);
  const [itemMessage,setItemMessage]=useState({id:null,text:'',error:false});
  const categories=FINANCE_CATEGORY_CATALOG[scope]?.[form.direction]??[];
  const selectedCategory=findFinanceCategory(scope,form.direction,form.category);
  const enabled=cap.writes_enabled&&cap.test_mode_enabled;
  const load=useCallback(async()=>{const client=getSupabaseBrowserClient();const [e,c]=await Promise.all([client.from('finance_manual_entries').select('id,scope,period,transaction_date,direction,category,subcategory,fund_purpose,student_code,public_description,payment_method,amount,external_reference,internal_note,workflow_status,rejection_reason,version,created_by,reviewed_by,updated_at').eq('scope',scope).order('updated_at',{ascending:false}).limit(30),client.rpc('finance_manual_capabilities',{p_scope:scope})]);if(e.error||c.error){setMessage('Form input manual belum dapat dimuat.');return;}setEntries(e.data??[]);setCap(c.data??cap);},[scope]);
  useEffect(()=>{void load();},[load]);
  useEffect(()=>{const first=categories[0];if(first&&!categories.some((item)=>item.category===form.category))setForm((current)=>({...current,category:first.category,fundPurpose:first.defaultFundPurpose||current.fundPurpose}));},[categories,form.category]);
  const errors=useMemo(()=>{const next={};if(!form.period||!form.transactionDate||form.transactionDate.slice(0,7)!==form.period.slice(0,7))next.date='Tanggal harus berada dalam periode yang dipilih.';if(!form.subcategory.trim())next.subcategory='Subkategori wajib diisi.';if(!form.fundPurpose.trim())next.fundPurpose='Dana/tujuan wajib diisi.';if(form.description.trim().length<3)next.description='Uraian minimal 3 karakter.';if(!Number(form.amount)||Number(form.amount)<=0)next.amount='Nominal harus lebih dari nol.';if(selectedCategory?.studentCodeRequired&&!form.studentCode.trim())next.studentCode='Kode santri opaque wajib diisi.';return next;},[form,selectedCategory]);
  const update=(key,value)=>setForm((current)=>({...current,[key]:value}));
  const payload={scope,period:form.period,transaction_date:form.transactionDate,direction:form.direction,category:form.category,subcategory:form.subcategory,fund_purpose:form.fundPurpose,student_code:form.studentCode,public_description:form.description,payment_method:form.paymentMethod,amount:Number(form.amount),external_reference:form.reference,internal_note:form.note};
  async function save(event){event.preventDefault();if(!enabled||!cap.can_prepare||Object.keys(errors).length)return;setBusy(true);const {error}=await getSupabaseBrowserClient().rpc('command_finance_manual_entry',{p_action:editing?'update':'create',p_idempotency_key:crypto.randomUUID(),p_entry_id:editing?.id??null,p_expected_version:editing?.version??null,p_payload:payload});setMessage(error?`Draft gagal disimpan: ${formatSupabaseError(error)}`:'Draft transaksi manual berhasil disimpan.');if(!error){setEditing(null);setForm(createEmptyEntry());await load();}setBusy(false);}
  async function act(entry,action){if(!enabled||busy)return;const why=reason[entry.id]?.trim()||null;if(action==='reject'&&(!why||why.length<5)){setItemMessage({id:entry.id,text:'Alasan penolakan minimal 5 karakter.',error:true});return;}setBusy(true);setItemMessage({id:entry.id,text:'Memproses perubahan status…',error:false});const {error}=await getSupabaseBrowserClient().rpc('command_finance_manual_entry',{p_action:action,p_idempotency_key:crypto.randomUUID(),p_entry_id:entry.id,p_expected_version:entry.version,p_reason:why});if(error){setItemMessage({id:entry.id,text:`Aksi gagal: ${formatSupabaseError(error)}`,error:true});setBusy(false);return;}setItemMessage({id:entry.id,text:action==='publish'?'Transaksi berhasil dipublikasikan ke ledger.':'Status transaksi manual berhasil diperbarui.',error:false});await load();if(action==='publish')window.dispatchEvent(new CustomEvent('finance-ledger-updated',{detail:{scope}}));setBusy(false);}
  async function publishNow(entry){if(!enabled||busy)return;setBusy(true);setItemMessage({id:entry.id,text:'Memvalidasi dan mempublikasikan ke ledger…',error:false});let version=entry.version;const actions=entry.workflow_status==='approved'?['publish']:entry.workflow_status==='under_review'?['approve','publish']:['submit_review','approve','publish'];for(const action of actions){const{data,error}=await getSupabaseBrowserClient().rpc('command_finance_manual_entry',{p_action:action,p_idempotency_key:crypto.randomUUID(),p_entry_id:entry.id,p_expected_version:version,p_reason:null});if(error){setItemMessage({id:entry.id,text:`Publikasi gagal: ${formatSupabaseError(error)}`,error:true});setBusy(false);return;}version=data.version;}setItemMessage({id:entry.id,text:'Transaksi berhasil dipublikasikan ke ledger.',error:false});await load();window.dispatchEvent(new CustomEvent('finance-ledger-updated',{detail:{scope}}));setBusy(false);}
  function edit(entry){setEditing(entry);setForm({period:entry.period,transactionDate:entry.transaction_date,direction:entry.direction,category:entry.category,subcategory:entry.subcategory,fundPurpose:entry.fund_purpose,studentCode:entry.student_code??'',description:entry.public_description,paymentMethod:entry.payment_method??'',amount:String(entry.amount),reference:entry.external_reference??'',note:entry.internal_note??''});}
  return <section className="fin-manual-card" aria-labelledby={`finance-manual-${scope}`}>
    <div className="fin-import-heading"><div><div className="db-sec-eyebrow">INPUT TRANSAKSI SATUAN</div><h2 id={`finance-manual-${scope}`}>Catat Keuangan Manual {scope==='tpq'?'TPQ':'DKM'}</h2><p>Untuk transaksi satuan. Simpan draft dulu, lalu validasi dan publikasikan ke ledger.</p></div><span className={`fin-pill ${enabled?'fin-pill-green':'fin-pill-red'}`}>{enabled?'Mode uji aktif':'Terkunci aman'}</span></div>
    <div className="fin-operator-steps" aria-label={`Alur input manual ${scope}`}>
      <span><strong>1</strong> Isi transaksi</span>
      <span><strong>2</strong> Simpan draft</span>
      <span><strong>3</strong> Validasi</span>
      <span><strong>4</strong> Publikasikan ke ledger</span>
    </div>
    {!enabled&&<p className="fin-import-footnote" role="status">Input transaksi manual masih dikunci aman di server Supabase (flag <code>finance_manual_writes_enabled</code> &amp; <code>finance_manual_test_mode_enabled</code>). Super Admin dapat mengaktifkannya melalui SQL Editor Supabase menggunakan script <code>supabase/rehearsal/finance_manual_trial_enable.sql</code>.</p>}
    {scope==='tpq'&&<p className="fin-import-footnote">Privasi TPQ: gunakan kode santri opaque bila wajib. Jangan tulis nama anak, wali, nilai, atau data pribadi di uraian publik.</p>}
    {message&&<p className="fin-import-message" role="status">{message}</p>}
    <form className="fin-manual-form" onSubmit={save}>
      <label>Periode bulan<input type="month" value={form.period.slice(0,7)} disabled={!enabled} onChange={(e)=>update('period',`${e.target.value}-01`)}/></label>
      <label>Tanggal transaksi<input type="date" value={form.transactionDate} disabled={!enabled} onChange={(e)=>update('transactionDate',e.target.value)}/><small>{errors.date}</small></label>
      <label>Jenis<select value={form.direction} disabled={!enabled} onChange={(e)=>update('direction',e.target.value)}><option value="income">Pemasukan</option><option value="expense">Pengeluaran</option></select></label>
      <label>Kategori<select value={form.category} disabled={!enabled} onChange={(e)=>{const item=findFinanceCategory(scope,form.direction,e.target.value);setForm((current)=>({...current,category:e.target.value,fundPurpose:item?.defaultFundPurpose||current.fundPurpose}));}}>{categories.map((item)=><option key={item.category}>{item.category}</option>)}</select></label>
      <label>Subkategori<input value={form.subcategory} disabled={!enabled} maxLength="100" onChange={(e)=>update('subcategory',e.target.value)}/><small>{errors.subcategory}</small></label>
      <label>Dana / tujuan<input value={form.fundPurpose} disabled={!enabled} maxLength="100" onChange={(e)=>update('fundPurpose',e.target.value)}/><small>{errors.fundPurpose}</small></label>
      {scope==='tpq'&&<label>Kode santri opaque {selectedCategory?.studentCodeRequired?'*':'(opsional)'}<input value={form.studentCode} disabled={!enabled} maxLength="50" onChange={(e)=>update('studentCode',e.target.value)}/><small>{errors.studentCode}</small></label>}
      <label className="fin-manual-wide">Uraian publik<input value={form.description} disabled={!enabled} maxLength="240" onChange={(e)=>update('description',e.target.value)}/><small>{errors.description}</small></label>
      <label>Nominal (Rp)<input type="number" min="1" max="1000000000" value={form.amount} disabled={!enabled} onChange={(e)=>update('amount',e.target.value)}/><small>{errors.amount}</small></label>
      <label>Metode pembayaran<input value={form.paymentMethod} disabled={!enabled} maxLength="60" onChange={(e)=>update('paymentMethod',e.target.value)}/></label>
      <label>Referensi unik (opsional)<input value={form.reference} disabled={!enabled} maxLength="120" onChange={(e)=>update('reference',e.target.value)}/></label>
      <label>Catatan internal (opsional)<input value={form.note} disabled={!enabled} maxLength="500" onChange={(e)=>update('note',e.target.value)}/></label>
      <div className="fin-manual-actions"><button type="button" className="fin-btn" onClick={()=>{setEditing(null);setForm(createEmptyEntry());}}>Bersihkan</button><button className="fin-btn fin-btn-primary" type="submit" disabled={!enabled||!cap.can_prepare||busy||Object.keys(errors).length>0}>{busy?'Memproses...':editing?'Simpan perubahan':'Simpan draft'}</button></div>
    </form>
    <div className="fin-manual-list">{entries.length===0?<div className="fin-empty-state"><strong>Belum ada transaksi manual.</strong><span>Isi form di atas untuk transaksi satuan. Untuk banyak transaksi sekaligus, gunakan import Excel.</span></div>:entries.map((entry)=><article key={entry.id} className="fin-manual-item"><div><span className="fin-manual-date">{entry.transaction_date}</span><strong>{entry.category} · {entry.public_description}</strong><span>{entry.direction==='income'?'Pemasukan':'Pengeluaran'} · {rupiah.format(entry.amount)}</span></div><span className={`fin-pill fin-status-${entry.workflow_status}`}>{STATUS[entry.workflow_status]}</span><div className="fin-manual-item-actions">
      {cap.can_prepare&&entry.created_by===user?.id&&['draft','rejected','under_review','approved'].includes(entry.workflow_status)&&<><button className="fin-btn" onClick={()=>edit(entry)} disabled={!['draft','rejected'].includes(entry.workflow_status)}>Edit</button><button className="fin-btn fin-btn-primary" disabled={!enabled||busy} onClick={()=>publishNow(entry)}>Validasi &amp; publikasikan</button>{['draft','rejected'].includes(entry.workflow_status)&&<button className="fin-btn" disabled={!enabled||busy} onClick={()=>act(entry,'archive')}>Arsipkan</button>}</>}
      {cap.can_prepare&&entry.created_by===user?.id&&entry.workflow_status==='archived'&&<button className="fin-btn" disabled={!enabled||busy} onClick={()=>act(entry,'restore')}>Pulihkan</button>}
    </div>{itemMessage.id===entry.id&&<p className={`fin-manual-inline-message ${itemMessage.error?'is-error':'is-success'}`} role="status">{itemMessage.text}</p>}{entry.rejection_reason&&<p className="fin-rejection-reason">Alasan: {entry.rejection_reason}</p>}</article>)}</div>
  </section>;
}
