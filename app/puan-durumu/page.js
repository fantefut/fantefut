'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Navbar, Header, Footer, BAŞLIK_FONTU, ICERIK_FONTU } from '../utils';
import ScrollToTop from '../ScrollToTop';


// 📊 GÜNCELLENMİŞ EN SON VERİ HAVUZU (Beşiktaş 1-1 Galatasaray Skoru Eklendi)
const PUAN_DATA = [
  { sira: 1, takim: "Galatasaray", o: 13, g: 10, b: 2, m: 1, ag: 30, yg: 17, av: 13, p: 32 }, // 🟢 1 puan eklendi, maç eksiğini tamamlayıp liderliğe yükseldi.
  { sira: 2, takim: "Trabzonspor", o: 13, g: 10, b: 1, m: 2, ag: 28, yg: 8, av: 20, p: 31 }, // 🔻 2. sıraya geriledi.
  { sira: 3, takim: "Beşiktaş", o: 13, g: 8, b: 2, m: 3, ag: 28, yg: 15, av: 13, p: 26 }, // 🟢 1 puan eklendi, +13 averajla (+12 averajlı Amed SF'yi geçip) 3. sıraya çıktı.
  { sira: 4, takim: "Amed SF", o: 13, g: 8, b: 2, m: 3, ag: 30, yg: 18, av: 12, p: 26 }, // 🔻 Averajla 4. sıraya geriledi.
  { sira: 5, takim: "Fenerbahçe", o: 13, g: 7, b: 2, m: 4, ag: 34, yg: 12, av: 22, p: 23 },
  { sira: 6, takim: "Başakşehir", o: 13, g: 7, b: 2, m: 4, ag: 28, yg: 20, av: 8, p: 23 },
  { sira: 7, takim: "Kasımpaşa", o: 13, g: 6, b: 5, m: 2, ag: 21, yg: 15, av: 6, p: 23 },
  { sira: 8, takim: "Kocaelispor", o: 13, g: 7, b: 2, m: 4, ag: 16, yg: 11, av: 5, p: 23 },
  { sira: 9, takim: "Rizespor", o: 13, g: 6, b: 2, m: 5, ag: 18, yg: 18, av: 0, p: 20 },
  { sira: 10, takim: "Göztepe", o: 13, g: 5, b: 3, m: 5, ag: 23, yg: 20, av: 3, p: 18 },
  { sira: 11, takim: "Çorum FK", o: 13, g: 5, b: 1, m: 7, ag: 23, yg: 26, av: -3, p: 16 },
  { sira: 12, takim: "Gençlerbirliği", o: 13, g: 4, b: 2, m: 7, ag: 14, yg: 24, av: -10, p: 14 },
  { sira: 13, takim: "Erzurumspor FK", o: 13, g: 4, b: 2, m: 7, ag: 10, yg: 21, av: -11, p: 14 },
  { sira: 14, takim: "Alanyaspor", o: 13, g: 3, b: 3, m: 7, ag: 11, yg: 22, av: -11, p: 12 },
  { sira: 15, takim: "Konyaspor", o: 13, g: 3, b: 2, m: 8, ag: 10, yg: 19, av: -9, p: 11 },
  { sira: 16, takim: "Samsunspor", o: 13, g: 3, b: 1, m: 9, ag: 15, yg: 29, av: -14, p: 10 },
  { sira: 17, takim: "Gaziantep FK", o: 13, g: 2, b: 2, m: 9, ag: 10, yg: 22, av: -12, p: 8 },
  { sira: 18, takim: "Eyüpspor", o: 13, g: 1, b: 0, m: 12, ag: 4, yg: 36, av: -32, p: 3 }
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
          <strong>Puan Durumu Notu:</strong> Fantezi futbol kadronuzu kurarken oyuncularını ilk sıralarda yazacağınız takımların ligdeki durumunu, gol yollarındaki etkinliğini, savunma gücü ya da zafiyetini, kritik haftalarda Avrupa için rekabeti ve düşmeme mücadelelerini yansıtan güncel puan tablosu aşağıda listelenmiştir. Oyun içi taktiklerinizi şekillendirirken bu verilerden yararlanabilirsiniz.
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
          <strong>Güncel Puan Durumu ve Fantezi Lig Analizi:</strong> Takımların oynadıkları maç sayısı, galibiyet, beraberlik ve mağlubiyet sayıları ile birlikte attıkları, yedikleri goller, averaj verileri ve güncel lig sıralamaları bu sayfada anlık olarak listelenmektedir. Avrupa kotası ve küme düşme potasını gösteren renkli göstergelerimiz sayesinde ligdeki son durumu kolayca takip edebilirsiniz. Fantezi futbol kadrolarınızı kurarken puan durumundaki sıralamaları, takımların gol yollarındaki performanslarını ve savunma güçlerini analiz etmek kritik önem taşır. Lig sıralaması, sezonun ilerleyen haftalarında takımların saha içi motivasyonunu doğrudan belirleyen en önemli faktördür. Şampiyonluk yarışındaki veya Avrupa kupaları kotasını kovalayan kulüpler her maça mutlak galibiyet parolasıyla çıktıkları için hücum hatları çok daha yüksek skor üretme potansiyeli taşır. Benzer şekilde küme düşme hattından kurtulmaya çalışan ekiplerin iç saha maçlarındaki yüksek mücadele direnci, özellikle sürpriz golcü ve orta saha tercihleri arayan menajerler için değerli fırsatlar yaratır. Buna karşılık ligde herhangi bir hedefi kalmayan orta sıra takımlarında genç oyunculara şans verilmesi gibi durumlar yaşanabileceğinden, puan cetvelindeki konumları düzenli takip etmek beklenmedik puan kayıplarını önler. Haftalık kadro kurulumlarınızı genel form ile iç saha ve deplasman grafiklerini yansıtan tablolarla birlikte buradaki güncel puan durumu verileri ışığında güvenle yapabilir, fantezi futbol liginizde fark yaratacak stratejiler geliştirebilirsiniz. Konyaspor açılış maçında kazanarak düşme potasından kurtuldu. Gaziantep FK'nin son dakikada bulduğu gol puan için yeterli olmadı. Başakşehir, zayıf rakibi Eyüpspor'a karşı kazanırken, tüyolarda analizimizde belirttiğimiz gibi kalesinde gole engel olamadı. Fenerbahçe, rakiplerinin kritik maçları öncesi Erzurumspor'u yenerek 5. sıraya yükseldi. Trabzonspor Göztepe'yi deplasmanda 1-0 mağlup etti. Derbinin berabere bitmesiyle hafta sona ererken, Avrupa potasında Galatasaray, Trabzonspor, Beşiktaş ve Amed SF bulunuyor. Düşme potasında ise Samsunspor, Gaziantep FK ve son sırada bitirmesine kesin gözüyle bakılan Eyüpspor var.
        </div>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
