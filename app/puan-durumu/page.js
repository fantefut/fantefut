'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Navbar, Header, Footer, BAŞLIK_FONTU, ICERIK_FONTU } from '../utils';
import ScrollToTop from '../ScrollToTop';


// 📊 GÜNCELLENMİŞ EN SON VERİ HAVUZU (Galatasaray 1-0 Alanyaspor, Amed SF 3-0 Göztepe, Kasımpaşa 0-0 Fenerbahçe, Konyaspor 1-0 Eyüpspor, Başakşehir 1-1 Erzurumspor FK, Gençlerbirliği 2-1 Çorum FK, Samsunspor 1-1 Gaziantep FK Eklendi)
const PUAN_DATA = [
  { sira: 1, takim: "Galatasaray", o: 16, g: 12, b: 3, m: 1, ag: 38, yg: 20, av: 18, p: 39 }, // 🟢 3 puan aldı, averajını +19'a çıkardı ve 41 puanla liderliğini sürdürdü.
  { sira: 2, takim: "Trabzonspor", o: 15, g: 11, b: 1, m: 3, ag: 32, yg: 11, av: 21, p: 34 },
  { sira: 3, takim: "Amed SF", o: 16, g: 10, b: 3, m: 3, ag: 38, yg: 19, av: 19, p: 33 }, // 🟢 3 puan aldı, averajını +19'a çıkardı ve Beşiktaş'ı geçerek 3. sıraya yükseldi.
  { sira: 4, takim: "Beşiktaş", o: 15, g: 10, b: 2, m: 3, ag: 37, yg: 18, av: 19, p: 32 }, // 🔽 4. sıraya geriledi.
  { sira: 5, takim: "Fenerbahçe", o: 16, g: 8, b: 4, m: 4, ag: 39, yg: 15, av: 24, p: 28 }, // 🟡 1 puan aldı, 5. sıradaki yerini korudu.
  { sira: 6, takim: "Kasımpaşa", o: 16, g: 7, b: 7, m: 2, ag: 23, yg: 16, av: 7, p: 28 }, // 🟡 1 puan aldı, averaj farkıyla 6. sırada kaldı.
  { sira: 7, takim: "Kocaelispor", o: 15, g: 8, b: 3, m: 4, ag: 20, yg: 14, av: 6, p: 27 },
  { sira: 8, takim: "Başakşehir", o: 16, g: 7, b: 4, m: 5, ag: 31, yg: 25, av: 6, p: 25 }, // 🟡 1 puan aldı, averajı +6'da kaldı ve 8. sıradaki yerini korudu.
  { sira: 9, takim: "Rizespor", o: 15, g: 7, b: 2, m: 6, ag: 22, yg: 21, av: 1, p: 23 },
  { sira: 10, takim: "Göztepe", o: 16, g: 6, b: 4, m: 6, ag: 27, yg: 25, av: 2, p: 22 }, // 🔴 Mağlup oldu, averajı +2'ye düştü ve 10. sırada kaldı.
  { sira: 11, takim: "Gençlerbirliği", o: 16, g: 5, b: 3, m: 8, ag: 17, yg: 27, av: -10, p: 18 }, // 🟢 3 puan aldı, averajını -10'a yükseltti ve 3 basamak birden çıkarak 11. sıraya yerleşti.
  { sira: 12, takim: "Konyaspor", o: 16, g: 5, b: 2, m: 9, ag: 14, yg: 22, av: -8, p: 17 }, // 🔽 12. sıraya geriledi.
  { sira: 13, takim: "Çorum FK", o: 16, g: 5, b: 1, m: 10, ag: 24, yg: 35, av: -11, p: 16 }, // 🔴 Mağlup oldu, averajı -11'e düştü ve 13. sıraya geriledi.
  { sira: 14, takim: "Erzurumspor FK", o: 16, g: 4, b: 4, m: 8, ag: 13, yg: 25, av: -12, p: 16 }, // 🔽 14. sıraya geriledi.
  { sira: 15, takim: "Alanyaspor", o: 16, g: 3, b: 5, m: 8, ag: 14, yg: 26, av: -12, p: 14 }, // 🔴 Mağlup oldu, averajı -13'e düştü ve 15. sırada kaldı.
  { sira: 16, takim: "Samsunspor", o: 16, g: 4, b: 2, m: 10, ag: 20, yg: 37, av: -17, p: 14 }, // 🟡 1 puan aldı, averajı -17'de kaldı ve 16. sıradaki yerini korudu.
  { sira: 17, takim: "Gaziantep FK", o: 16, g: 2, b: 3, m: 11, ag: 12, yg: 28, av: -16, p: 9 }, // 🟡 1 puan aldı, averajı -16'da kaldı ve 17. sıradaki yerini korudu.
  { sira: 18, takim: "Eyüpspor", o: 16, g: 1, b: 1, m: 14, ag: 4, yg: 41, av: -37, p: 4 } // 🔴 Mağlup oldu, averajı -37'ye düştü ve 18. sırada kaldı.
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
          Süper Lig güncel puan durumunu, takımların galibiyet, beraberlik, mağlubiyet, attığı ve yediği gol sayılarını inceleyin. Şampiyonluk yarışı, Avrupa kupaları sıralaması ve küme düşme hattını takip ederek fantezi lig kadronuz için takım değerlendirmeleri yapın. <strong>Son güncelleme: 20.12.2026 18:02</strong>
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
          <strong>Puan Durumu ve Fantezi Lig Değerlendirmesi:</strong> Takımların ligdeki konumları, maç motivasyonları ve sezon hedefleri fantezi lig tercihlerini etkileyebilir. Şampiyonluk ve Avrupa mücadelesi veren ekiplerin yanı sıra küme düşme hattındaki takımların performanslarını da takip etmek önemlidir. Puan durumunu takım formu, iç saha ve deplasman istatistikleriyle birlikte değerlendirerek haftalık kadronuz için daha faydalı tercihler yapabilirsiniz. <strong>16. haftanın</strong> açılış gününde Amed SF, Göztepe'yi 3-0 mağlup ederken Kasımpaşa - Fenerbahçe maçından gol sesi çıkmadı. Haftanın sürprizinde lider Galatasaray evinde Alanyaspor'a puan kaptırdı. Gençlerbirliği, Çorum FK'yi 2-1 yendi ve puan durumunda üstüne çıktı. Samsunspor son dakikalarda Gaziantep FK golüne engel olamayınca düşme potasında kaldı. Avrupa potasında Galatasaray, Trabzonspor, Beşiktaş ve Amed SF bulunuyor. Düşme potasında ise Samsunspor, Gaziantep FK ve son sırada bitirmesine kesin gözüyle bakılan Eyüpspor var.
        </div>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
