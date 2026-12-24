import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  DEF_KELAS,
  DEF_SANTRI,
  DEF_PENGAMPU,
  DEF_EVALUASI,
  DEF_RAPORT,
  DEF_KAS,
  DEF_AGENDA,
  DEF_ABSENSI,
  DEF_ABSENSI_PENGAMPU,
  DEF_EVAL_PENGAMPU,
  uid,
} from '../data/tpqAppStore.js';

const STORAGE_PREFIX = 'tpq_ops_v7_';

function getStorage(key, fallback) {
  try {
    const val = localStorage.getItem(STORAGE_PREFIX + key);
    return val ? JSON.parse(val) : fallback;
  } catch (e) {
    console.warn('Error reading from localStorage', key, e);
    return fallback;
  }
}

function setStorage(key, value) {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch (e) {
    console.warn('Error saving to localStorage', key, e);
  }
}

export default function useTpqAppStore() {
  const [kelas, setKelas] = useState(() => getStorage('kelas', DEF_KELAS));
  const [santri, setSantri] = useState(() => getStorage('santri', DEF_SANTRI));
  const [pengampu, setPengampu] = useState(() => getStorage('pengampu', DEF_PENGAMPU));
  const [evaluasi, setEvaluasi] = useState(() => getStorage('evaluasi', DEF_EVALUASI));
  const [raport, setRaport] = useState(() => getStorage('raport', DEF_RAPORT));
  const [kas, setKas] = useState(() => getStorage('kas', DEF_KAS));
  const [agenda, setAgenda] = useState(() => getStorage('agenda', DEF_AGENDA));
  const [absensi, setAbsensi] = useState(() => getStorage('absensi', DEF_ABSENSI));
  const [absensiPengampu, setAbsensiPengampu] = useState(() => getStorage('absensi_pengampu', DEF_ABSENSI_PENGAMPU));
  const [evalPengampu, setEvalPengampu] = useState(() => getStorage('eval_pengampu', DEF_EVAL_PENGAMPU));
  const [activeYear, setActiveYear] = useState(() => getStorage('active_year', '2026'));

  // Sync to storage whenever state changes
  useEffect(() => { setStorage('kelas', kelas); }, [kelas]);
  useEffect(() => { setStorage('santri', santri); }, [santri]);
  useEffect(() => { setStorage('pengampu', pengampu); }, [pengampu]);
  useEffect(() => { setStorage('evaluasi', evaluasi); }, [evaluasi]);
  useEffect(() => { setStorage('raport', raport); }, [raport]);
  useEffect(() => { setStorage('kas', kas); }, [kas]);
  useEffect(() => { setStorage('agenda', agenda); }, [agenda]);
  useEffect(() => { setStorage('absensi', absensi); }, [absensi]);
  useEffect(() => { setStorage('absensi_pengampu', absensiPengampu); }, [absensiPengampu]);
  useEffect(() => { setStorage('eval_pengampu', evalPengampu); }, [evalPengampu]);
  useEffect(() => { setStorage('active_year', activeYear); }, [activeYear]);

  // Actions for Santri
  const addSantri = useCallback((santriData) => {
    const newSantri = {
      id: uid(),
      tahun: activeYear,
      status: 'aktif',
      absen: false,
      photo: '',
      ...santriData,
    };
    setSantri((prev) => [newSantri, ...prev]);
    return newSantri;
  }, [activeYear]);

  const updateSantri = useCallback((id, updates) => {
    setSantri((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  }, []);

  const deleteSantri = useCallback((id) => {
    setSantri((prev) => prev.filter((s) => s.id !== id));
    setRaport((prev) => prev.filter((r) => r.santriId !== id));
    setEvaluasi((prev) => prev.filter((e) => e.santriId !== id));
  }, []);

  // Actions for Evaluasi
  const addEvaluasi = useCallback((evData) => {
    const newEv = {
      id: uid(),
      ts: Date.now(),
      tahun: activeYear,
      ...evData,
    };
    setEvaluasi((prev) => [...prev, newEv]);
    // update current level/star in santri record as well
    if (evData.santriId) {
      setSantri((prev) =>
        prev.map((s) => {
          if (s.id !== evData.santriId) return s;
          return {
            ...s,
            kurikulumId: evData.kurikulumId || s.kurikulumId,
            level: evData.level || s.level,
            s: evData.s || s.s,
            ket: evData.ket || s.ket,
          };
        })
      );
    }
    return newEv;
  }, [activeYear]);

  const deleteEvaluasi = useCallback((id) => {
    setEvaluasi((prev) => prev.filter((e) => e.id !== id));
  }, []);

  // Actions for Raport
  const saveRaport = useCallback((raportData) => {
    setRaport((prev) => {
      const idx = prev.findIndex(
        (r) =>
          r.santriId === raportData.santriId &&
          r.semester === raportData.semester &&
          r.tahun === raportData.tahun
      );
      let updated;
      if (idx >= 0) {
        updated = [...prev];
        updated[idx] = { ...updated[idx], ...raportData };
      } else {
        updated = [{ id: uid(), ...raportData }, ...prev];
      }
      // Recompute ranking for this class/semester/year
      const classEntries = updated.filter(
        (r) =>
          r.kelasId === raportData.kelasId &&
          r.semester === raportData.semester &&
          r.tahun === raportData.tahun
      );
      classEntries.sort((a, b) => (b.total || 0) - (a.total || 0));
      classEntries.forEach((r, rankIdx) => {
        r.peringkat = rankIdx + 1;
      });
      return [...updated];
    });
  }, []);

  // Actions for Absensi (toggle H -> S -> I -> A -> empty)
  const toggleAbsensiCell = useCallback((kelasId, tanggal, santriId) => {
    const cycle = ['H', 'S', 'I', 'A'];
    setAbsensi((prev) => {
      const existing = prev.find((a) => a.kelasId === kelasId && a.tanggal === tanggal);
      const cur = existing ? existing.status[santriId] || '' : '';
      const curIdx = cycle.indexOf(cur);
      const next = curIdx < 0 ? 'H' : curIdx + 1 >= cycle.length ? '' : cycle[curIdx + 1];

      if (!existing && next) {
        return [...prev, { id: uid(), kelasId, tanggal, status: { [santriId]: next } }];
      } else if (existing) {
        const nextStatus = { ...existing.status };
        if (next) {
          nextStatus[santriId] = next;
        } else {
          delete nextStatus[santriId];
        }
        return prev.map((a) => (a.id === existing.id ? { ...a, status: nextStatus } : a));
      }
      return prev;
    });
  }, []);

  // Actions for Absensi Pengampu
  const toggleAbsensiPengampuCell = useCallback((pengampuId, tanggal) => {
    const cycle = ['H', 'S', 'I', 'A'];
    setAbsensiPengampu((prev) => {
      const existing = prev.find((a) => a.pengampuId === pengampuId && a.tanggal === tanggal);
      const cur = existing ? existing.status || '' : '';
      const curIdx = cycle.indexOf(cur);
      const next = curIdx < 0 ? 'H' : curIdx + 1 >= cycle.length ? '' : cycle[curIdx + 1];

      if (!existing && next) {
        return [...prev, { id: uid(), pengampuId, tanggal, status: next, ts: Date.now() }];
      } else if (existing && next) {
        return prev.map((a) => (a.id === existing.id ? { ...a, status: next, ts: Date.now() } : a));
      } else if (existing && !next) {
        return prev.filter((a) => a.id !== existing.id);
      }
      return prev;
    });
  }, []);

  // Actions for Evaluasi Pengampu
  const saveEvalPengampu = useCallback((evalData) => {
    setEvalPengampu((prev) => {
      if (evalData.id) {
        return prev.map((e) => (e.id === evalData.id ? { ...e, ...evalData, ts: Date.now() } : e));
      }
      return [{ id: uid(), ts: Date.now(), ...evalData }, ...prev];
    });
  }, []);

  const deleteEvalPengampu = useCallback((id) => {
    setEvalPengampu((prev) => prev.filter((e) => e.id !== id));
  }, []);

  // Actions for Kas TPQ
  const saveKas = useCallback((kasData) => {
    setKas((prev) => {
      if (kasData.id) {
        return prev.map((k) => (k.id === kasData.id ? { ...k, ...kasData } : k));
      }
      return [{ id: uid(), ...kasData }, ...prev];
    });
  }, []);

  const deleteKas = useCallback((id) => {
    setKas((prev) => prev.filter((k) => k.id !== id));
  }, []);

  // Actions for Kelas
  const saveKelas = useCallback((kelasData) => {
    setKelas((prev) => {
      if (kelasData.id) {
        return prev.map((k) => (k.id === kelasData.id ? { ...k, ...kelasData } : k));
      }
      return [...prev, { id: uid(), ...kelasData }];
    });
  }, []);

  const deleteKelas = useCallback((id) => {
    setKelas((prev) => prev.filter((k) => k.id !== id));
  }, []);

  // Actions for Pengampu
  const savePengampu = useCallback((pengampuData) => {
    setPengampu((prev) => {
      if (pengampuData.id) {
        return prev.map((p) => (p.id === pengampuData.id ? { ...p, ...pengampuData } : p));
      }
      return [...prev, { id: uid(), ...pengampuData }];
    });
  }, []);

  const deletePengampu = useCallback((id) => {
    setPengampu((prev) => prev.filter((p) => p.id !== id));
  }, []);

  // Actions for Agenda
  const saveAgenda = useCallback((agendaData) => {
    setAgenda((prev) => {
      if (agendaData.id) {
        return prev.map((a) => (a.id === agendaData.id ? { ...a, ...agendaData } : a));
      }
      return [{ id: uid(), ...agendaData }, ...prev];
    });
  }, []);

  const deleteAgenda = useCallback((id) => {
    setAgenda((prev) => prev.filter((a) => a.id !== id));
  }, []);

  // Reset to Demo Data
  const resetToDemo = useCallback(() => {
    setKelas(DEF_KELAS);
    setSantri(DEF_SANTRI);
    setPengampu(DEF_PENGAMPU);
    setEvaluasi(DEF_EVALUASI);
    setRaport(DEF_RAPORT);
    setKas(DEF_KAS);
    setAgenda(DEF_AGENDA);
    setAbsensi(DEF_ABSENSI);
    setAbsensiPengampu(DEF_ABSENSI_PENGAMPU);
    setEvalPengampu(DEF_EVAL_PENGAMPU);
    setActiveYear('2026');
  }, []);

  // Export JSON Backup
  const exportBackup = useCallback(() => {
    const payload = {
      version: 7,
      exportedAt: new Date().toISOString(),
      activeYear,
      kelas,
      santri,
      pengampu,
      evaluasi,
      raport,
      kas,
      agenda,
      absensi,
      absensiPengampu,
      evalPengampu,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Backup_TPQ_Al_Mardhotillah_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [activeYear, kelas, santri, pengampu, evaluasi, raport, kas, agenda, absensi, absensiPengampu, evalPengampu]);

  // Import JSON Backup
  const importBackup = useCallback((jsonString) => {
    try {
      const data = JSON.parse(jsonString);
      if (data.kelas) setKelas(data.kelas);
      if (data.santri) setSantri(data.santri);
      if (data.pengampu) setPengampu(data.pengampu);
      if (data.evaluasi) setEvaluasi(data.evaluasi);
      if (data.raport) setRaport(data.raport);
      if (data.kas) setKas(data.kas);
      if (data.agenda) setAgenda(data.agenda);
      if (data.absensi) setAbsensi(data.absensi);
      if (data.absensiPengampu) setAbsensiPengampu(data.absensiPengampu);
      if (data.evalPengampu) setEvalPengampu(data.evalPengampu);
      if (data.activeYear) setActiveYear(data.activeYear);
      return true;
    } catch (e) {
      console.error('Failed to import backup', e);
      return false;
    }
  }, []);

  return {
    kelas,
    santri,
    pengampu,
    evaluasi,
    raport,
    kas,
    agenda,
    absensi,
    absensiPengampu,
    evalPengampu,
    activeYear,
    setActiveYear,
    addSantri,
    updateSantri,
    deleteSantri,
    addEvaluasi,
    deleteEvaluasi,
    saveRaport,
    toggleAbsensiCell,
    toggleAbsensiPengampuCell,
    saveEvalPengampu,
    deleteEvalPengampu,
    saveKas,
    deleteKas,
    saveKelas,
    deleteKelas,
    savePengampu,
    deletePengampu,
    saveAgenda,
    deleteAgenda,
    resetToDemo,
    exportBackup,
    importBackup,
  };
}
