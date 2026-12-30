import { useEffect, useState } from 'react';
import { formatSupabaseError, getSupabaseBrowserClient } from '../../services/supabaseClient.js';

export default function ArticleWorkflowActions({ article, onEdit, onCloneToDraft, onChanged }) {
  const [capability,setCapability] = useState({ writes_enabled:false,test_mode_enabled:false,can_write:false,can_approve:false });
  const [message,setMessage] = useState('');
  const [busy,setBusy] = useState(false);
  useEffect(()=>{ getSupabaseBrowserClient().rpc('content_article_capabilities').then(({data})=>data&&setCapability(data)); },[]);
  if (article.source !== 'supabase') {
    const canClone = capability.writes_enabled && capability.test_mode_enabled && capability.can_write;
    return <div className="article-workflow-actions">
      <p className="article-workflow-note">Artikel ini bersumber dari repository Portal Live. Salin ke draft Supabase untuk uji edit, ubah teks, atau unggah foto sampul.</p>
      {onCloneToDraft && (
        <button
          type="button"
          className="fin-btn fin-btn-primary"
          disabled={!canClone}
          onClick={() => onCloneToDraft(article)}
        >
          Salin ke Draft Supabase &amp; Edit
        </button>
      )}
      {(!capability.writes_enabled||!capability.test_mode_enabled)&&<p className="article-workflow-note">Mode aman aktif: salin draft terbuka setelah kill switch artikel uji diaktifkan.</p>}
    </div>;
  }
  async function act(action) {
    if (!capability.writes_enabled || !capability.test_mode_enabled || busy) return;
    setBusy(true); setMessage('Memproses...');
    const {error}=await getSupabaseBrowserClient().rpc('command_content_article',{p_action:action,p_idempotency_key:crypto.randomUUID(),p_article_id:article.id,p_expected_version:article.version,p_reason:null});
    if(error){setMessage(`Aksi gagal: ${formatSupabaseError(error)}`);setBusy(false);return;}
    await onChanged();
  }
  return <div className="article-workflow-actions">
    {capability.can_write&&['Draft','Ditolak'].includes(article.status)&&<button className="fin-btn" onClick={onEdit}>Edit Draft</button>}
    {capability.can_write&&['Draft','Ditolak','Dalam peninjauan'].includes(article.status)&&<button className="fin-btn fin-btn-primary" disabled={!capability.writes_enabled||!capability.test_mode_enabled||busy} onClick={()=>act('approve')}>Publikasikan</button>}
    {article.environment==='test'&&article.status==='Siap publik'&&<a href="/app/pengaturan#production-release-title" className="fin-btn fin-btn-primary" style={{ textDecoration: 'none', color: '#ffffff' }}>Lanjut Rilis ke Website →</a>}
    {capability.can_write&&article.status!=='Arsip'&&<button className="fin-btn article-danger-button" disabled={!capability.writes_enabled||!capability.test_mode_enabled||busy} onClick={()=>act('archive')}>Arsipkan</button>}
    {capability.can_write&&article.status==='Arsip'&&<button className="fin-btn" disabled={!capability.writes_enabled||!capability.test_mode_enabled||busy} onClick={()=>act('restore')}>Pulihkan ke Draft</button>}
    {message&&<p role="status">{message}</p>}
    {(!capability.writes_enabled||!capability.test_mode_enabled)&&<p className="article-workflow-note">Mode aman aktif: semua perubahan terkunci.</p>}
  </div>;
}
