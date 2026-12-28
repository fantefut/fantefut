// app/kadronu-dene/page.tsx
"use client";

import { useState, useEffect } from 'react';
import { Navbar, Header, Footer, BAŞLIK_FONTU, ICERIK_FONTU } from '../utils';
import ScrollToTop from '../ScrollToTop';
import Link from 'next/link';
import { players } from "@/data/players";

export default function KadronuDenePage() {
  const [isMounted, setIsMounted] = useState(false);
  const [myTeam, setMyTeam] = useState<any[]>([]);

  useEffect(() => {
    setIsMounted(true);
    if (typeof window !== 'undefined') {
      const savedTeam = window.localStorage.getItem('fantezi_kadrom');
      if (savedTeam) {
        try {
          setMyTeam(JSON.parse(savedTeam));
        } catch (e) {
          console.error("Kadro yükleme hatası", e);
        }
      }
    }
  }, []);

  const TOPLAM_BUTCE = 100;
  const harcananTutar = myTeam.reduce((toplam, player) => toplam + (Number(player.price) || 0), 0);
  const budget = Number((TOPLAM_BUTCE - harcananTutar).toFixed(1));

  useEffect(() => {
    if (isMounted && typeof window !== 'undefined') {
      window.localStorage.setItem('fantezi_kadrom', JSON.stringify(myTeam));
      window.localStorage.setItem('fantezi_butcem', budget.toString());
    }
  }, [myTeam, budget, isMounted]);

  const [seciliTakim, setSeciliTakim] = useState<string>("Tümü");
  const [seciliPozisyon, setSeciliPozisyon] = useState<string>("Tümü");

  const TAKIMLAR = ["Tümü", "Alanyaspor", "Amed SF", "Başakşehir", "Beşiktaş", "Çorum FK", "Erzurumspor FK", "Eyüpspor", "Fenerbahçe", "Galatasaray", "Gaziantep FK", "Gençlerbirliği", "Göztepe", "Kasımpaşa", "Kocaelispor", "Konyaspor", "Rizespor", "Samsunspor", "Trabzonspor"];
  const POZISYONLAR = ["Tümü", "KL", "DF", "OS", "FV"];

  const POZISYON_LIMITLERI: { [key: string]: number } = { "KL": 2, "DF": 5, "OS": 5, "FV": 3 };
  const MAKS_TAKIM_OYUNCUSU = 3;

  const normalizePosition = (pos: string): string => {
    if (!pos) return "FV";
    const p = pos.trim().toUpperCase();
    if (p === "KL" || p === "KALECİ" || p === "GK") return "KL";
    if (p === "DF" || p === "DEFANS" || p === "DEF") return "DF";
    if (p === "OS" || p === "ORTA SAHA" || p === "MID") return "OS";
    if (p === "FV" || p === "FORVET" || p === "FOR" || p === "ATT") return "FV";
    return "FV";
  };

  const pozisyonAdiniYaz = (pos: string) => {
    const normalized = normalizePosition(pos);
    if (normalized === "KL") return "Kaleci";
    if (normalized === "DF") return "Defans";
    if (normalized === "OS") return "Orta Saha";
    if (normalized === "FV") return "Forvet";
    return pos;
  };

  const filtrelenmisVeSiraliPlayers = (players || [])
    .map(p => ({ ...p, normalizedPos: normalizePosition(p.position) }))
    .filter(p => {
      const takimKriteri = seciliTakim === "Tümü" || p.team === seciliTakim;
      const pozisyonKriteri = seciliPozisyon === "Tümü" || p.normalizedPos === seciliPozisyon;
      return takimKriteri && pozisyonKriteri;
    })
    .sort((a, b) => Number(b.price) - Number(a.price));

  const addPlayer = (player: any) => {
    const targetPos = normalizePosition(player.position);
    const updatedPlayer = { ...player, position: targetPos };

    if (myTeam.find((p) => p.id === updatedPlayer.id)) {
      alert("Bu oyuncu zaten kadronuzda var!");
      return;
    }

    if (myTeam.length >= 15) {
      alert("Kadronuz maksimum sınır olan 15 kişiye ulaştı!");
      return;
    }

    const ayniPozisyondakiOyuncular = myTeam.filter((p) => p.position === targetPos).length;
    if (ayniPozisyondakiOyuncular >= POZISYON_LIMITLERI[targetPos]) {
      alert(`${pozisyonAdiniYaz(targetPos)} pozisyonu için limit doldu! (Maks: ${POZISYON_LIMITLERI[targetPos]})`);
      return;
    }

    const ayniTakimdakiOyuncular = myTeam.filter((p) => p.team === updatedPlayer.team).length;
    if (ayniTakimdakiOyuncular >= MAKS_TAKIM_OYUNCUSU) {
      alert(`Bir takımdan en fazla ${MAKS_TAKIM_OYUNCUSU} oyuncu seçebilirsiniz! ${updatedPlayer.team} limiti doldu.`);
      return;
    }

    if (budget < Number(updatedPlayer.price)) {
      alert("Yetersiz bütçe!");
      return;
    }

    setMyTeam([...myTeam, updatedPlayer]);
  };

  const removePlayer = (player: any) => {
    setMyTeam(myTeam.filter((p) => p.id !== player.id));
  };

  const getPlayersByPosition = (pos: string) => {
    return myTeam.filter((p) => p.position === pos);
  };

  return (
    <div style={{ padding: '10px', backgroundColor: '#ffffff', minHeight: '100vh', fontFamily: ICERIK_FONTU }}>
      <Header altBaslik="" />

      <div className="w-full mx-auto max-w-[650px] lg:max-w-[1024px]" style={{ fontFamily: ICERIK_FONTU }}>
        <Navbar aktifSayfa="kadro" />

        {/* BAŞLIK BLOKU */}
        <div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '16px' }}>
          <h1 style={{ fontSize: '1.0rem', color: '#1e293b', fontWeight: 'bold', fontFamily: BAŞLIK_FONTU, margin: 0, letterSpacing: '0.5px' }}>
            Fantezi Lig Kadro Simülatörü
          </h1>
        </div>

        {/* NOT KUTUSU */}
        <div style={{
          padding: '12px 14px',
          backgroundColor: '#f0fdf4',
          borderRadius: '8px',
          border: '1px solid #bbf7d0',
          marginBottom: '20px',
          fontSize: '14px',
          lineHeight: '1.5',
          color: '#166534',
          fontFamily: ICERIK_FONTU,
          width: '100%'
        }}>
          100 milyon bütçenizi kullanarak 15 kişilik kendi kadronuzu oluşturabilirsiniz. Takım ve pozisyon filtreleriyle futbolcuları inceleyebilir, oyuncuları kadronuza ekleyip çıkarabilir ve farklı kadro kombinasyonlarını deneyebilirsiniz. Sakat, cezalı ve kadro dışı oyuncuları kontrol etmek için <Link href="/" style={{ color: '#166534', fontWeight: 'bold', textDecoration: 'underline' }}>ana sayfadaki eksik listesini</Link> inceleyebilirsiniz. Sayfa değiştirseniz de kadronuz kaybolmaz. Takım seçiminde yatay, oyuncu seçiminde dikey kaydırma yapabilirsiniz. Yeşil saha içindeki pozisyonlara tıklayarak da ilgili oyuncu listesini açabilirsiniz. <strong>17. hafta için FanteFut'un erken değerlendirmelerine göre öne çıkan 5 takım: Galatasaray, Fenerbahçe, Samsunspor, Trabzonspor ve Rizespor.</strong> Bol şanslar. Son güncelleme: 23.12.2026 23:02
        </div>

        {/* FİLTRELEME ALANI */}
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px', marginBottom: '24px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
          {/* Takım Filtre Satırı */}
          <div style={{ marginBottom: '14px' }}>
            <span style={{ fontSize: '11px', fontWeight: '800', color: '#132444', display: 'block', marginBottom: '8px', letterSpacing: '0.5px' }}>TAKIM SEÇİMİ</span>
            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '6px', whiteSpace: 'nowrap', scrollbarWidth: 'thin' }}>
              {TAKIMLAR.map((takim) => (
                <button
                  key={takim}
                  onClick={() => setSeciliTakim(takim)}
                  style={{
                    padding: '6px 14px', borderRadius: '30px', fontSize: '11px', fontWeight: '700', border: '1px solid #e2e8f0', cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    backgroundColor: seciliTakim === takim ? '#1e3a8a' : '#f8fafc',
                    color: seciliTakim === takim ? '#ffffff' : '#475569'
                  }}
                >
                  {takim}
                </button>
              ))}
            </div>
          </div>

          {/* Pozisyon Filtre Satırı */}
          <div>
            <span style={{ fontSize: '11px', fontWeight: '800', color: '#132444', display: 'block', marginBottom: '8px', letterSpacing: '0' }}>
              POZİSYON SEÇİMİ
            </span>
            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
              {POZISYONLAR.map((poz) => (
                <button
                  key={poz}
                  onClick={() => setSeciliPozisyon(poz)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '20px',
                    fontSize: '11px',
                    fontWeight: '700',
                    border: '1px solid #e2e8f0',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    backgroundColor: seciliPozisyon === poz ? '#1e3a8a' : '#f8fafc',
                    color: seciliPozisyon === poz ? '#ffffff' : '#475569'
                  }}
                >
                  {poz}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ANA PANEL: YAN YANA %70 - %30 DÜZEN */}
        <div style={{ display: 'flex', flexDirection: 'row', gap: '12px', marginBottom: '24px', alignItems: 'stretch' }}>

          {/* SOL TARAF: YEŞİL FUTBOL SAHASI (%70) */}
          <div
            style={{
              width: '75%',
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {/* ÜST BAŞLIK ALANI */}
            <div style={{ backgroundColor: '#0b1a30', color: '#ffffff', padding: '12px 16px', fontWeight: 'bold', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '2px' }}>
              <span style={{ fontSize: '14px' }}>Kadro 2-5-5-3</span>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginTop: '2px' }}>
                <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#38bdf8' }}>Kalan Bütçe: {budget}M</span>

                {/* Tümünü Kaldır Butonu */}
                <button
                  onClick={() => {
                    if (window.confirm("Tüm kadroyu temizlemek istediğinize emin misiniz?")) {
                      setMyTeam([]);
                    }
                  }}
                  style={{
                    backgroundColor: '#ef4444',
                    color: '#ffffff',
                    border: 'none',
                    fontSize: '10px',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  Tümünü Kaldır
                </button>
              </div>
            </div>

            
{/* YEŞİL SAHA ALANI (380px SABİT BOYUT) */}
<div style={{
  background: 'linear-gradient(to bottom, #15803d, #166534)',
  padding: '16px 8px',
  display: 'flex',
  flexDirection: 'column-reverse',
  overflowY: 'hidden',
  gap: '12px',
  position: 'relative',
  height: '380px',
  justifyContent: 'space-between',
  flexGrow: 1
}}>

  {/* FUTBOL SAHASI ÇİZGİLERİ */}
  <div style={{
    position: 'absolute',
    inset: '1px 1px',
    pointerEvents: 'none',
    zIndex: 0
  }}>
    {/* Saha sınırları */}
    <div style={{
      position: 'absolute',
      inset: '0',
      border: '1px solid rgba(255,255,255,0.65)'
    }} />

    {/* ÜST: KALE */}
    <div style={{
      position: 'absolute',
      top: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '24%',
      height: '3px',
      background: 'rgba(255,255,255,0.8)'
    }} />

    {/* ÜST: CEZA SAHASI */}
    <div style={{
      position: 'absolute',
      top: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '68%',
      height: '25%',
      border: '1px solid rgba(255,255,255,0.65)',
      borderTop: 'none',
      boxSizing: 'border-box'
    }} />

    {/* ÜST: KALE ALANI */}
    <div style={{
      position: 'absolute',
      top: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '34%',
      height: '10%',
      border: '1px solid rgba(255,255,255,0.65)',
      borderTop: 'none',
      boxSizing: 'border-box'
    }} />

    {/* PENALTI NOKTASI */}
    <div style={{
      position: 'absolute',
      top: '19%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '4px',
      height: '4px',
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.8)'
    }} />

    {/* PENALTI YAYI */}
    <div style={{
      position: 'absolute',
      top: '25%',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '22%',
      height: '11%',
      border: '1px solid rgba(255,255,255,0.65)',
      borderTop: 'none',
      borderRadius: '0 0 50% 50%',
      boxSizing: 'border-box'
    }} />

    {/* ALT: SANTRA ÇİZGİSİ */}
    <div style={{
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '100%',
      height: '1px',
      background: 'rgba(255,255,255,0.65)'
    }} />

    {/* ALT: SANTRA NOKTASI */}
    <div style={{
      position: 'absolute',
      bottom: 0,
      left: '50%',
      transform: 'translate(-50%, 50%)',
      width: '4px',
      height: '4px',
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.8)'
    }} />

    {/* ALT: YARIM ORTA YUVARLAK */}
    <div style={{
      position: 'absolute',
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '32%',
      height: '16%',
      border: '1px solid rgba(255,255,255,0.65)',
      borderBottom: 'none',
      borderRadius: '50% 50% 0 0',
      boxSizing: 'border-box'
    }} />
  </div>

  {/* 1. Satır: Forvet Satırı (FV) */}
  <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', gap: '6px', width: '100%', position: 'relative', zIndex: 1 }}>
    {getPlayersByPosition("FV").map((p) => (
      <div key={p.id} style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', flex: '1', maxWidth: '60px' }}>
        <div style={{ backgroundColor: 'rgba(20, 83, 45, 0.9)', color: '#ffffff', fontSize: '9px', fontWeight: 'bold', padding: '4px 2px', border: '1px solid rgba(187, 247, 208, 0.65)', borderRadius: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%', boxSizing: 'border-box' }}>{p.name}</div>
        <div style={{ color: '#fef08a', fontSize: '9px', fontWeight: 'bold', margin: '1px 0' }}>{p.price}M</div>
        <button onClick={() => removePlayer(p)} aria-label={`${p.name} oyuncusunu kaldır`} title="Oyuncuyu kaldır" style={{ backgroundColor: '#dc2626', color: '#ffffff', border: 'none', width: '19px', height: '19px', borderRadius: '50%', fontSize: '13px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', lineHeight: 1, padding: 0 }}>×</button>
      </div>
    ))}
    {Array.from({ length: 3 - getPlayersByPosition("FV").length }).map((_, i) => (
      <div key={i} onClick={() => setSeciliPozisyon("FV")} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255, 255, 255, 0.6)', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer', border: '1px dashed rgba(255, 255, 255, 0.4)', borderRadius: '4px', flex: '1', maxWidth: '60px', height: '55px' }}>
        <span>FV</span>
      </div>
    ))}
  </div>

  {/* 2. Satır: Orta Saha Satırı (OS) */}
  <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', gap: '6px', width: '100%', position: 'relative', zIndex: 1 }}>
    {getPlayersByPosition("OS").map((p) => (
      <div key={p.id} style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', flex: '1', maxWidth: '60px' }}>
        <div style={{ backgroundColor: 'rgba(20, 83, 45, 0.9)', color: '#ffffff', fontSize: '9px', fontWeight: 'bold', padding: '4px 2px', border: '1px solid rgba(187, 247, 208, 0.65)', borderRadius: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%', boxSizing: 'border-box' }}>{p.name}</div>
        <div style={{ color: '#fef08a', fontSize: '9px', fontWeight: 'bold', margin: '1px 0' }}>{p.price}M</div>
        <button onClick={() => removePlayer(p)} aria-label={`${p.name} oyuncusunu kaldır`} title="Oyuncuyu kaldır" style={{ backgroundColor: '#dc2626', color: '#ffffff', border: 'none', width: '19px', height: '19px', borderRadius: '50%', fontSize: '13px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', lineHeight: 1, padding: 0 }}>×</button>
      </div>
    ))}
    {Array.from({ length: 5 - getPlayersByPosition("OS").length }).map((_, i) => (
      <div key={i} onClick={() => setSeciliPozisyon("OS")} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255, 255, 255, 0.6)', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer', border: '1px dashed rgba(255, 255, 255, 0.3)', borderRadius: '4px', flex: '1', maxWidth: '60px', height: '55px' }}>
        <span>OS</span>
      </div>
    ))}
  </div>

  {/* 3. Satır: Defans Satırı (DF) */}
  <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', gap: '6px', width: '100%', position: 'relative', zIndex: 1 }}>
    {getPlayersByPosition("DF").map((p) => (
      <div key={p.id} style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', flex: '1', maxWidth: '60px' }}>
        <div style={{ backgroundColor: 'rgba(20, 83, 45, 0.9)', color: '#ffffff', fontSize: '9px', fontWeight: 'bold', padding: '4px 2px', border: '1px solid rgba(187, 247, 208, 0.65)', borderRadius: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%', boxSizing: 'border-box' }}>{p.name}</div>
        <div style={{ color: '#fef08a', fontSize: '9px', fontWeight: 'bold', margin: '1px 0' }}>{p.price}M</div>
        <button onClick={() => removePlayer(p)} aria-label={`${p.name} oyuncusunu kaldır`} title="Oyuncuyu kaldır" style={{ backgroundColor: '#dc2626', color: '#ffffff', border: 'none', width: '19px', height: '19px', borderRadius: '50%', fontSize: '13px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', lineHeight: 1, padding: 0 }}>×</button>
      </div>
    ))}
    {Array.from({ length: 5 - getPlayersByPosition("DF").length }).map((_, i) => (
      <div key={i} onClick={() => setSeciliPozisyon("DF")} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255, 255, 255, 0.6)', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer', border: '1px dashed rgba(255, 255, 255, 0.3)', borderRadius: '4px', flex: '1', maxWidth: '60px', height: '55px' }}>
        <span>DF</span>
      </div>
    ))}
  </div>

  {/* 4. Satır: Kaleci Satırı (KL) */}
  <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', gap: '6px', width: '100%', position: 'relative', zIndex: 1 }}>
    {getPlayersByPosition("KL").map((p) => (
      <div key={p.id} style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', flex: '1', maxWidth: '60px' }}>
        <div style={{ backgroundColor: 'rgba(20, 83, 45, 0.9)', color: '#ffffff', fontSize: '9px', fontWeight: 'bold', padding: '4px 2px', border: '1px solid rgba(187, 247, 208, 0.65)', borderRadius: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%', boxSizing: 'border-box' }}>{p.name}</div>
        <div style={{ color: '#fef08a', fontSize: '9px', fontWeight: 'bold', margin: '1px 0' }}>{p.price}M</div>
        <button onClick={() => removePlayer(p)} aria-label={`${p.name} oyuncusunu kaldır`} title="Oyuncuyu kaldır" style={{ backgroundColor: '#dc2626', color: '#ffffff', border: 'none', width: '19px', height: '19px', borderRadius: '50%', fontSize: '13px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', lineHeight: 1, padding: 0 }}>×</button>
      </div>
    ))}
    {Array.from({ length: 2 - getPlayersByPosition("KL").length }).map((_, i) => (
      <div key={i} onClick={() => setSeciliPozisyon("KL")} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255, 255, 255, 0.6)', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer', border: '1px dashed rgba(255, 255, 255, 0.3)', borderRadius: '4px', flex: '1', maxWidth: '60px', height: '55px' }}>
        <span>KL</span>
      </div>
    ))}
  </div>
</div>
</div>

          {/* SAĞ TARAF: DARALTILMIŞ OYUNCU HAVUZU (%30) */}
          <div
            style={{
              width: '25%',
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {/* SAĞ BAŞLIK ALANI */}
            <div style={{ backgroundColor: '#f8fafc', padding: '12px 10px', fontWeight: 'bold', color: '#132444', borderBottom: '2px solid #e2e8f0', fontSize: '13px' }}>
              Oyuncu Seçimi
            </div>

            {/* YÜKSEKLİK SOL KUTUYLA EŞİTLENDİ (380px) */}
            <div style={{ height: '380px', overflowY: 'auto', flexGrow: 1 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '11px', backgroundColor: '#ffffff' }}>
                <tbody>
                  {filtrelenmisVeSiraliPlayers.map((player) => {
                    const isAdded = myTeam.find((p) => p.id === player.id);
                    return (
                      <tr key={player.id} style={{ borderBottom: '1px solid #f1f5f9', backgroundColor: isAdded ? '#f8fafc' : '#ffffff', transition: 'all 0.2s ease' }}>
                        <td style={{ padding: '8px 6px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <div style={{ fontWeight: '700', color: '#1e293b', fontSize: '12px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {player.name}
                          </div>

                          <div style={{ fontSize: '10px', color: '#64748b', display: 'flex', flexDirection: 'column', gap: '1px' }}>
                            <span>{player.team} - <span style={{ color: '#b45309', fontWeight: '700' }}>{player.position}</span></span>
                            <span style={{ color: '#166534', fontWeight: '800', fontSize: '10px', marginTop: '1px' }}>{player.price}M</span>
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'flex-start', width: '100%' }}>
                            <button
                              onClick={() => addPlayer(player)}
                              disabled={isAdded}
                              style={{
                                backgroundColor: isAdded ? '#e2e8f0' : '#1e3a8a',
                                color: isAdded ? '#94a3b8' : '#ffffff',
                                border: 'none',
                                padding: '4px 0px',
                                borderRadius: '4px',
                                fontSize: '10px',
                                fontWeight: 'bold',
                                cursor: isAdded ? 'not-allowed' : 'pointer',
                                width: '50%',
                                textAlign: 'center',
                                transition: 'all 0.2s ease',
                                marginTop: '2px'
                              }}
                            >
                              {isAdded ? "Eklendi" : "Ekle"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* FF-VİA VE BLOG YÖNLENDİRME */}
        <div style={{
          padding: '16px',
          backgroundColor: '#f8fafc',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
          marginBottom: '20px',
          fontFamily: ICERIK_FONTU
        }}>
          <h3 style={{ fontSize: '15px', color: '#132444', fontWeight: 'bold', margin: '0 0 8px 0' }}>
            FF-VİA'nın Hafta Öncesi xG ve xA Tahminleri
          </h3>
          <p style={{ fontSize: '14px', color: '#475569', margin: '0 0 14px 0', lineHeight: '1.6' }}>
            (Kupa maçlarından sonra 17. hafta için eklenecektir.) FF-VİA (FanteFut Veri ve İstatistik Analiz Sistemi) kapsamında, futbolcuların önümüzdeki hafta karşılaşmalarında gol ve asist üretme potansiyellerine yönelik beklenen gol (xG) ve beklenen asist (xA) tahminleri paylaşılacaktır. Haftanın öne çıkan oyuncularını bu bölümden inceleyebilir, 30 oyuncunun tamamına ulaşmak için blog yazımızdaki tahmin listesine göz atabilirsiniz. Bu değerler istatistiksel tahminlerdir; oyuncuların kesin olarak gol veya asist yapacağını göstermez.
          </p>

          <p style={{ fontSize: '14px', color: '#475569', margin: '0 0 12px 0', lineHeight: '1.6' }}>
            <strong>17. hafta fikstürü:</strong> GFK-GS, ÇRS-GB, ÇRM-KNY, FB-AMD, ALY-BFK, GÖZ-BJK, ERZ-TS, KS-KSP, EYP-SAM.
          </p>

          <p style={{ fontSize: '13px', color: '#64748b', margin: '0 0 12px 0', lineHeight: '1.6' }}>
            <strong>Takım kısaltmaları:</strong> ALY: Alanyaspor, AMD: Amed SF, BFK: Başakşehir, BJK: Beşiktaş, ÇRM: Çorum FK, ÇRS: Rizespor, EYP: Eyüpspor, ERZ: Erzurumspor FK, FB: Fenerbahçe, GB: Gençlerbirliği, GFK: Gaziantep FK, GS: Galatasaray, GÖZ: Göztepe, KNY: Konyaspor, KS: Kocaelispor, KSP: Kasımpaşa, SAM: Samsunspor, TS: Trabzonspor.
          </p>

          {/* BLOG VE FİKSTÜR YÖNLENDİRMELERİ */}
          <div style={{
            padding: '10px 14px',
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            border: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '10px'
          }}>
            <span style={{ fontSize: '14px', color: '#334155', fontWeight: 500 }}>
              Haftalık oyuncu tahminlerini ve karşılaşmaları inceleyin.
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <Link
                href="/blog"
                style={{
                  padding: '6px 14px',
                  backgroundColor: '#fffbeb',
                  color: '#b45309',
                  border: '1px solid #f59e0b',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontWeight: 600,
                  whiteSpace: 'nowrap'
                }}
              >
                Tahminlerin Tümü
              </Link>
              <Link
                href="/fikstur-ilk-yari"
                style={{
                  padding: '6px 14px',
                  backgroundColor: '#eff6ff',
                  color: '#1e3a8a',
                  border: '1px solid #bfdbfe',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontWeight: 600,
                  whiteSpace: 'nowrap'
                }}
              >
                Fikstür
              </Link>
            </div>
          </div>
        </div>

        {/* FF-VİA TANITIMI */}
        <div style={{
          padding: '14px 16px',
          backgroundColor: '#f0fdf4',
          borderRadius: '10px',
          border: '1px solid #bbf7d0',
          marginBottom: '20px',
          fontSize: '14px',
          lineHeight: '1.6',
          color: '#166534',
          fontFamily: ICERIK_FONTU
        }}>
          <strong style={{ display: 'block', fontSize: '15px', marginBottom: '6px' }}>
            FF-VİA ile Veri ve İstatistik Analizi
          </strong>
          <p style={{ margin: '0 0 10px 0' }}>
            FanteFut Veri ve İstatistik Analiz Sistemi (FF-VİA), futbolcuların performanslarını ve haftalık istatistiklerini değerlendirmeye yönelik analiz çalışmalarını kapsar. Kadro oluştururken oyuncu tercihlerinizi bu değerlendirmelerle birlikte ele alabilirsiniz.
          </p>
          <Link
            href="/site-hakkinda"
            style={{
              color: '#166534',
              fontWeight: 'bold',
              textDecoration: 'underline'
            }}
          >
            FF-VİA analiz yöntemi ve veri kaynakları hakkında bilgi alın →
          </Link>
        </div>

        {/* REHBER VE SEO METNİ BLOKU */}
        <div style={{
          padding: '16px',
          backgroundColor: '#f8fafc',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
          marginBottom: '24px',
          fontSize: '14px',
          lineHeight: '1.6',
          color: '#475569',
          fontFamily: ICERIK_FONTU
        }}>
          <h3 style={{ fontSize: '15px', color: '#132444', fontWeight: 'bold', margin: '0 0 8px 0' }}>
            Kadro Kurma ve Bütçe Planlaması
          </h3>
          <p style={{ margin: 0 }}>
            Simülatörde 100 milyon bütçeyle 2 kaleci, 5 defans, 5 orta saha ve 3 forvetten oluşan 15 kişilik kadronuzu oluşturabilirsiniz. Aynı takımdan en fazla 3 oyuncu seçme kuralını dikkate alarak farklı kombinasyonlar deneyebilirsiniz. Bütçenizi ilk 11 ve yedek oyuncular arasında dengeli dağıtmak, oyuncu fiyatlarını ve haftalık fikstür avantajlarını birlikte değerlendirmek kadro planlamanıza yardımcı olur.
          </p>
        </div>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}