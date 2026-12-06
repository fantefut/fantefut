'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Navbar, Header, Footer, BAŞLIK_FONTU, ICERIK_FONTU } from '../utils';
import ScrollToTop from '../ScrollToTop';


// 📊 GÜNCELLENMİŞ EN SON VERİ HAVUZU (Beşiktaş 6-2 Samsunspor & Gençlerbirliği 0-0 Eyüpspor Eklendi)
const PUAN_DATA = [
  { sira: 1, takim: "Galatasaray", o: 14, g: 11, b: 2, m: 1, ag: 33, yg: 19, av: 14, p: 35 },
  { sira: 2, takim: "Trabzonspor", o: 13, g: 10, b: 1, m: 2, ag: 28, yg: 8, av: 20, p: 31 },
  { sira: 3, takim: "Beşiktaş", o: 14, g: 9, b: 2, m: 3, ag: 34, yg: 17, av: 17, p: 29 }, // 🟢 3 puan aldı, averajı +17 oldu ve 3. sıraya yükseldi.
  { sira: 4, takim: "Amed SF", o: 14, g: 8, b: 3, m: 3, ag: 31, yg: 19, av: 12, p: 27 },
  { sira: 5, takim: "Fenerbahçe", o: 14, g: 7, b: 3, m: 4, ag: 36, yg: 14, av: 22, p: 24 },
  { sira: 6, takim: "Başakşehir", o: 14, g: 7, b: 3, m: 4, ag: 30, yg: 22, av: 8, p: 24 },
  { sira: 7, takim: "Kocaelispor", o: 14, g: 7, b: 3, m: 4, ag: 18, yg: 13, av: 5, p: 24 },
  { sira: 8, takim: "Kasımpaşa", o: 13, g: 6, b: 5, m: 2, ag: 21, yg: 15, av: 6, p: 23 },
  { sira: 9, takim: "Rizespor", o: 14, g: 6, b: 2, m: 6, ag: 20, yg: 21, av: -1, p: 20 },
  { sira: 10, takim: "Göztepe", o: 13, g: 5, b: 3, m: 5, ag: 23, yg: 20, av: 3, p: 18 },
  { sira: 11, takim: "Çorum FK", o: 13, g: 5, b: 1, m: 7, ag: 23, yg: 26, av: -3, p: 16 },
  { sira: 12, takim: "Gençlerbirliği", o: 14, g: 4, b: 3, m: 7, ag: 14, yg: 24, av: -10, p: 15 }, // 🟡 1 puan aldı, averajı -10 olarak kaldı ve 12. sıraya yükseldi.
  { sira: 13, takim: "Erzurumspor FK", o: 14, g: 4, b: 3, m: 7, ag: 12, yg: 23, av: -11, p: 15 },
  { sira: 14, takim: "Konyaspor", o: 14, g: 4, b: 2, m: 8, ag: 12, yg: 19, av: -7, p: 14 },
  { sira: 15, takim: "Alanyaspor", o: 14, g: 3, b: 4, m: 7, ag: 12, yg: 23, av: -11, p: 13 },
  { sira: 16, takim: "Samsunspor", o: 14, g: 3, b: 1, m: 10, ag: 17, yg: 35, av: -18, p: 10 }, // 🔴 0 puan aldı, averajı -18'e geriledi.
  { sira: 17, takim: "Gaziantep FK", o: 14, g: 2, b: 2, m: 10, ag: 10, yg: 24, av: -14, p: 8 },
  { sira: 18, takim: "Eyüpspor", o: 14, g: 1, b: 1, m: 12, ag: 4, yg: 36, av: -32, p: 4 } // 🟡 1 puan aldı, averajı -32 olarak kaldı.
];




export default function PuanDurumuSayfasi() {
  const [puanVerileri] = useState(PUAN_DATA);

  const getSatirStili = (s) => {
    if (s === 1) return { backgroundColor: '#e0e7ff', color: '#010056' }; // 🌌 Şampiyonlar Ligi (Grup) - Maç Gecesi Mavisi Tonları
    if (s === 2) return { backgroundColor: '#e0f2fe', color: '#0369a1' }; // 💎 Şampiyonlar Ligi (Eleme) - Açık Gökyüzü Mavisi Tonları
    if (s === 3) return { backgroundColor: '#ffedd5', color: '#c2410c' }; // 🍊 Avrupa Ligi - UEFA Amber / Turuncu Tonları
    if (s === 4) return { backgroundColor: '#f0fdf4', color: '#166534' }; // 🟢 Konferans Ligi - UEFA Yeşil Tonları
    if (s >= 16) return { backgroundColor: '#fee2e2', color: '#991b1b' }; // 🔴 Küme Düşme Hattı (Dokunulmadı)
    return { backgroundColor: '#ffffff', color: '#334155' };
  };

  return (
    <div style={{ padding: '10px', backgroundColor: '#ffffff', minHeight: '100vh', fontFamily: ICERIK_FONTU }}>
      <Header altBaslik="" />
      <div className="w-full mx-auto max-w-[650px] lg:max-w-[1024px]" style={{ fontFamily: ICERIK_FONTU }}>
        <Navbar aktifSayfa="puan" />

        {/* 🎯 SEO & ADSENSE DOSTU ORTAK H1 ANA BAŞLIK */}
        <div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '16px' }}>
          <h1 style={{ fontSize: '1.0rem', color: '#1e293b', fontWeight: 'bold', fontFamily: BAŞLIK_FONTU, margin: 0 }}>
            Süper Lig Puan Durumu
          </h1>
        </div>

        {/* GÖRSEL TUTARLILIK İÇİN EKLENEN STANDART YEŞİL KUTU */}
        <div style={{
          padding: '12px 14px',
          backgroundColor: '#f0fdf4',
          borderRadius: '8px',
          border: '1px solid #bbf7d0',
          marginBottom: '20px',
          fontSize: '13px',
          lineHeight: '1.5',
          color: '#166534',
          fontFamily: ICERIK_FONTU,
          width: '100%'
        }}>
          Süper Lig güncel puan durumunu, takımların galibiyet, beraberlik, mağlubiyet, attığı ve yediği gol sayılarını inceleyin. Şampiyonluk yarışı, Avrupa kupaları sıralaması ve küme düşme hattını takip ederek fantezi lig kadronuz için takım değerlendirmeleri yapın. <strong>Son güncelleme: 06.12.2026 18:14</strong>
        </div>
{/* 📱 GÜNCEL PUAN CETVELİ TABLOSU */}
        <div style={{ width: '100%', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#ffffff', textAlign: 'center', fontSize: '12px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8fafc', color: '#64748b', borderBottom: '2px solid #e2e8f0', fontSize: '11px' }}>
                <th style={{ padding: '10px 4px', width: '30px' }}>#</th>
                <th style={{ padding: '10px 6px', textAlign: 'left' }}>Takım</th>
                <th style={{ padding: '10px 4px', width: '35px' }}>O</th>
                <th style={{ padding: '10px 4px', width: '35px' }}>G</th>
                <th style={{ padding: '10px 4px', width: '35px' }}>B</th>
                <th style={{ padding: '10px 4px', width: '35px' }}>M</th>
                <th style={{ padding: '10px 4px', width: '40px', fontWeight: 'bold' }}>AG</th>
                <th style={{ padding: '10px 4px', width: '40px', fontWeight: 'bold' }}>YG</th>
                <th style={{ padding: '10px 4px', width: '40px', fontWeight: 'bold' }}>AV</th>
                <th style={{ padding: '10px 6px', fontWeight: 'bold', color: '#132444', width: '45px' }}>P</th>
              </tr>
            </thead>
            <tbody>
              {puanVerileri.map((v) => {
                const st = getSatirStili(v.sira);
                const puanRengi = v.sira <= 4 || v.sira >= 16 ? st.color : '#132444'; // Yeni renklerin kendi metin rengiyle uyumlu olması için güncellendi

                return (
                  <tr key={v.sira} style={{ borderBottom: '1px solid #f1f5f9', backgroundColor: st.backgroundColor, color: st.color }}>
                    <td style={{ padding: '10px 4px', fontWeight: '500' }}>{v.sira}</td>
                    <td style={{ padding: '10px 6px', textAlign: 'left', fontWeight: '700', whiteSpace: 'nowrap' }}>{v.takim}</td>
                    <td style={{ padding: '10px 4px' }}>{v.o}</td>
                    <td style={{ padding: '10px 4px' }}>{v.g}</td>
                    <td style={{ padding: '10px 4px' }}>{v.b}</td>
                    <td style={{ padding: '10px 4px' }}>{v.m}</td>
                    <td style={{ padding: '10px 4px' }}>{v.ag}</td>
                    <td style={{ padding: '10px 4px' }}>{v.yg}</td>
                    <td style={{ padding: '10px 4px' }}>{v.av > 0 ? `+${v.av}` : v.av}</td>
                    <td style={{ padding: '10px 6px', fontWeight: '800', fontSize: '13.5px', color: puanRengi }}>{v.p}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
{/* ℹ Notlar & Kısaltmalar */}
        <div style={{ width: '100%', margin: '15px auto 0 auto', padding: '12px', backgroundColor: '#f8fafc', borderRadius: '6px', border: '1px solid #e2e8f0', fontSize: '11px', color: '#64748b', display: 'flex', flexDirection: 'column', gap: '8px', lineHeight: '1.4' }}>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', borderBottom: '1px solid #e2e8f0', paddingBottom: '6px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#e0e7ff', border: '1px solid #010056' }}></span> ŞL</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#e0f2fe', border: '1px solid #0369a1' }}></span> ŞL Elm</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ffedd5', border: '1px solid #c2410c' }}></span> AL</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#f0fdf4', border: '1px solid #166534' }}></span> KL Elm</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#fee2e2', border: '1px solid #991b1b' }}></span> Küme Düşme Hattı</span>
          </div>
          
          <div style={{ fontSize: '10px', color: '#94a3b8', fontFamily: ICERIK_FONTU }}>
            <strong>Puan Cetveli Kısaltmaları:</strong> 
            <span style={{ marginLeft: '4px' }}><strong>O:</strong> Oynadığı Maç Sayısı |</span>
            <span style={{ marginLeft: '4px' }}><strong>G:</strong> Galibiyet |</span>
            <span style={{ marginLeft: '4px' }}><strong>B:</strong> Beraberlik |</span>
            <span style={{ marginLeft: '4px' }}><strong>M:</strong> Mağlubiyet |</span>
            <span style={{ marginLeft: '4px' }}><strong>AG:</strong> Atılan Gol |</span>
            <span style={{ marginLeft: '4px' }}><strong>YG:</strong> Yenen Gol |</span>
            <span style={{ marginLeft: '4px' }}><strong>AV:</strong> Averaj |</span>
            <span style={{ marginLeft: '4px' }}><strong>P:</strong> Toplam Puan</span>
          </div>
        </div>

        {/* 2. 🎯 SEO METNİ EN ALTA ALINDI */}
        <div style={{
          padding: '12px 14px',
          backgroundColor: '#f8fafc',
          borderRadius: '6px',
          border: '1px solid #e2e8f0',
          marginTop: '20px',
          marginBottom: '20px',
          fontSize: '0.85rem',
          lineHeight: '1.5',
          color: '#475569',
          fontFamily: ICERIK_FONTU
        }}>
          <strong>Puan Durumu ve Fantezi Lig Değerlendirmesi:</strong> Takımların ligdeki konumları, maç motivasyonları ve sezon hedefleri fantezi lig tercihlerini etkileyebilir. Şampiyonluk ve Avrupa mücadelesi veren ekiplerin yanı sıra küme düşme hattındaki takımların performanslarını da takip etmek önemlidir. Puan durumunu takım formu, iç saha ve deplasman istatistikleriyle birlikte değerlendirerek haftalık kadronuz için daha faydalı tercihler yapabilirsiniz. Galatasaray 14. hafta açılış maçında hata yapmadı, Rizespor'u mağlup ederek liderliğini sürdürdü. Zirve takipçilerinden Amed SF ve Fenerbahçe puan kaybetti. En sürpriz sonuç Gençlerbirliği deplasmanından 0-0'la dönen Eyüpspor'dan geldi. Avrupa potasında Galatasaray, Trabzonspor, Beşiktaş ve Amed SF bulunuyor. Düşme potasında ise Samsunspor, Gaziantep FK ve son sırada bitirmesine kesin gözüyle bakılan Eyüpspor var.
        </div>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
