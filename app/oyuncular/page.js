'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Navbar, Header, Footer, BAŞLIK_FONTU, ICERIK_FONTU } from '../utils';
import ScrollToTop from '../ScrollToTop';

// 🏆 FOTMOB İSTATİSTİK VERİ HAVUZU (AdSense Dostu: Takım ve Fantezi Lig Fiyatları Eklenmiş Hali)
const FOTMOB_OYUNCU_DATA = {
  "Kurtarma Yüzdesi": [
    { oyuncu: "Onana", takim: "Trabzonspor", deger: "%88,2", fiyat: "5M" },
    { oyuncu: "Ederson", takim: "Fenerbahçe", deger: "%81,3", fiyat: "5M" },
    { oyuncu: "Arda", takim: "Göztepe", deger: "%79,6", fiyat: "4M" },
    { oyuncu: "Serhat", takim: "Kocaelispor", deger: "%76,4", fiyat: "4M" },
    { oyuncu: "Bahadır", takim: "Konyaspor", deger: "%74,3", fiyat: "4.5M" }
  ],
  "90 Dakikada Yenilen Gol": [
    { oyuncu: "Bilal", takim: "Samsunspor", deger: "2,67", fiyat: "4M" },
    { oyuncu: "Emre", takim: "Eyüpspor", deger: "2,62", fiyat: "4M" },
    { oyuncu: "Felipe", takim: "Çorum FK", deger: "1,92", fiyat: "4M" },
    { oyuncu: "İrfan", takim: "Gençlerbirliği", deger: "1,71", fiyat: "4.5M" },
    { oyuncu: "Victor", takim: "Alanyaspor", deger: "1,64", fiyat: "4.5M" }
  ],
  "90 Dakikada xG (Beklenen Gol)": [
    { oyuncu: "Osimhen", takim: "Galatasaray", deger: "1,19", fiyat: "12M" },
    { oyuncu: "Vedat", takim: "Fenerbahçe", deger: "1,00", fiyat: "9M" },
    { oyuncu: "Oh", takim: "Beşiktaş", deger: "0,89", fiyat: "6.5M" },
    { oyuncu: "Efkan", takim: "Göztepe", deger: "0,88", fiyat: "5M" },
    { oyuncu: "Vlahovic", takim: "Beşiktaş", deger: "0,86", fiyat: "10M" }
  ],
  "90 Dakikada xA (Beklenen Asist)": [
    { oyuncu: "Salah", takim: "Trabzonspor", deger: "0,41", fiyat: "12M" },
    { oyuncu: "Sabahattin", takim: "Gaziantep FK", deger: "0,40", fiyat: "4M" },
    { oyuncu: "Sara", takim: "Galatasaray", deger: "0,39", fiyat: "7M" },
    { oyuncu: "Dompe", takim: "Konyaspor", deger: "0,37", fiyat: "5M" },
    { oyuncu: "Brnic", takim: "Başakşehir", deger: "0,36", fiyat: "5M" }
  ]
};

export default function OyuncularIstatistikSayfasi() {
  const [istatistikler] = useState(FOTMOB_OYUNCU_DATA);

  const renderTablo = (baslik, liste, emoji, ozelAnahtar, seoMetni) => (
    <div key={ozelAnahtar} style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden', marginBottom: '20px' }}>
      <div style={{ backgroundColor: '#f8fafc', padding: '10px 12px', fontWeight: 'bold', color: '#132444', borderBottom: '2px solid #e2e8f0', fontSize: '0.95rem' }}>
        {emoji} {baslik}
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '12px', backgroundColor: '#ffffff' }}>
        <tbody>
          {liste.map((v, i) => (
            <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
              <td style={{ padding: '10px 12px', fontWeight: 'bold', color: '#64748b', width: '25px', textAlign: 'center', fontSize: '13px' }}>
                {i + 1}
              </td>
              <td style={{ padding: '10px 12px' }}>
                <div style={{ fontWeight: '700', color: '#334155', fontSize: '14px', letterSpacing: '-0.2px' }}>
                  {v.oyuncu}
                </div>
                <div style={{ fontSize: '11px', color: '#64748b', fontWeight: '500', marginTop: '2px' }}>
                  {v.takim} • <span style={{ color: '#b45309', fontWeight: 'bold' }}>{v.fiyat}</span>
                </div>
              </td>
              <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: '850', color: '#132444', fontSize: '1.05rem', paddingRight: '20px' }}>
                {v.deger}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{
        padding: '10px 12px',
        backgroundColor: '#f8fafc',
        borderTop: '1px solid #e2e8f0',
        fontSize: '11px',
        lineHeight: '1.4',
        color: '#475569',
        fontFamily: 'Verdana, sans-serif',
      }}>
        {seoMetni}
      </div>
    </div>
  );

  return (
    <div style={{ padding: '10px', backgroundColor: '#ffffff', minHeight: '100vh', fontFamily: ICERIK_FONTU }}>
      <Header altBaslik="" />

      <div className="w-full mx-auto max-w-[650px] lg:max-w-[1024px]" style={{ fontFamily: ICERIK_FONTU }}>
        <Navbar aktifSayfa="oyuncular" />

        {/* STANDART BOŞLUKLU BAŞLIK BLOKU */}
        <div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '16px' }}>
          <h1 style={{ fontSize: '1.0rem', color: '#1e293b', fontWeight: 'bold', fontFamily: BAŞLIK_FONTU, margin: 0 }}>
            Fantezi Lig Oyuncu İstatistikleri
          </h1>
        </div>

        {/* STANDART YEŞİL KUTU */}
        <div style={{
          padding: '12px 14px',
          backgroundColor: '#f0fdf4',
          borderRadius: '8px',
          border: '1px solid #bbf7d0',
          marginBottom: '16px',
          fontSize: '13px',
          lineHeight: '1.5',
          color: '#166534',
          fontFamily: ICERIK_FONTU,
          width: '100%'
        }}>
          Süper Lig oyuncularının kurtarış yüzdesi, gol beklentisi (xG) ve asist beklentisi (xA) istatistiklerini inceleyin. Oyuncuların performanslarını karşılaştırarak daha detaylı tercihler yapın. <strong>Son güncelleme: 08.12.2026 01:07</strong>
        </div>

        {/* 🔄 İSTATİSTİKLER ALT SAYFA GEÇİŞ DÜĞMELERİ */}
        <div className="flex justify-center items-center gap-2 mb-5 w-full">
          <Link href="/oyuncular" style={{
            fontSize: '11.5px',
            fontFamily: ICERIK_FONTU,
            padding: '6px 16px',
            borderRadius: '14px',
            backgroundColor: '#0369a1',
            color: '#ffffff',
            fontWeight: 'bold',
            textDecoration: 'none',
            border: '1px solid #075985',
            display: 'inline-block',
            boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
            WebkitTapHighlightColor: 'transparent'
          }}>
            Oyuncu İstatistikleri
          </Link>
          <Link href="/takim-istatistikleri" style={{
            fontSize: '11.5px',
            fontFamily: ICERIK_FONTU,
            padding: '6px 16px',
            borderRadius: '14px',
            backgroundColor: '#f0f9ff',
            color: '#0369a1',
            fontWeight: 'bold',
            textDecoration: 'none',
            border: '1px solid #bae6fd',
            display: 'inline-block',
            WebkitTapHighlightColor: 'transparent'
          }}>
            Takım İstatistikleri
          </Link>
        </div>

        {/* 🧤 İLK İKİ İSTATİSTİK KUTUSU (Kaleci Departmanı) */}
        {renderTablo(
          "Kurtarma Yüzdesi En Yüksek Kaleciler (Lig)", 
          istatistikler["Kurtarma Yüzdesi"], 
          "🧤", 
          "ist-kurtarma",
          "14. hafta sonunda Onana ve Ederson yüzde 80 üzerindeler. Sıralamadaki diğer dikkat çeken isimler olan Gianniotis ve Ertuğrul'u da bu tabloyu inceleyen okuyucular için özel olarak vurgulayalım."
        )}
        
        {renderTablo(
          "Ligde (90' Başına) Yenilen Gol", 
          istatistikler["90 Dakikada Yenilen Gol"], 
          "🥅", 
          "ist-yenilentop",
          "15. hafta öncesi istatistikleri sizlerle. Güncel olarak kadro dışı veya yedek durumdaki kaleciler ana sıralamaya dahil edilmemiştir: Luka, Deniz D., Deniz E., Okan, Moldovan, Fofana. Tobiasz ve Lafont ise maç başına en çok gol yiyen altıncı ve yedinci kaleci."
        )}

        {/* 🎯 DİĞER İKİ İSTATİSTİK KUTUSU (Ofans Departmanı) */}
        {renderTablo(
          "xG (90' Başına Gol Beklentisi) Liderleri", 
          istatistikler["90 Dakikada xG (Beklenen Gol)"], 
          "🔥", 
          "ist-xg",
          "Süper Lig'de oynadığı 90 dakika başına en yüksek gol beklentisi (xG) yakalayan hücumcular burada listelenmektedir. Şansları gole çevirme oranlarına da dikkat edilmesi gereken bu isimler, ceza sahası içinde çok topla buluşan ve fantezi lig kadrolarının değişmez golcü adayları olan oyunculardır. 0,80 istatistikli Diagne takımından ayrıldığı için listeye dahil edilmemiştir. Orban ve Leao bu hafta altıncı ve yedinci sıradalar."
        )}
        
        {renderTablo(
          "xA (90' Başına Asist Beklentisi) Liderleri", 
          istatistikler["90 Dakikada xA (Beklenen Asist)"], 
          "🎯", 
          "ist-xa",
          "Üçüncü bölgede anahtar paslar ve gol pası beklentisi (xA) üreten yaratıcı oyuncular, takım arkadaşlarını net gol pozisyonuna sokma becerileriyle öne çıkar. Duran top kullanan ve asist potansiyeli yüksek orta saha veya bekleri seçerken bu veriler yönlendiricidir. Hajradinovic ve Oğuz Aydın takım arkadaşlarına yarattıkları pozisyonlarla listenin devamındalar."
        )}


{/* 🎯 KADRO YÖNLENDİRME */}
<div style={{
  marginTop: '16px',
  padding: '12px 16px',
  backgroundColor: '#f8fafc',
  borderRadius: '8px',
  border: '1px solid #e2e8f0',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '10px',
  fontFamily: ICERIK_FONTU
}}>
  <span style={{ fontSize: '13px', color: '#334155', fontWeight: 500 }}>
    İstatistiklere Göre Kadronu Dene →
  </span>
  <Link
    href="/kadronu-dene"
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
    Kadrom
  </Link>
</div>


        {/* 📝 3. SEO UYUMLU DETAYLI BİLGİLENDİRME METNİ */}
        <div style={{
          padding: '12px 14px',
          backgroundColor: '#f8fafc',
          borderRadius: '6px',
          border: '1px solid #e2e8f0',
          marginTop: '24px',
          marginBottom: '24px',
          fontSize: '0.85rem',
          lineHeight: '1.5',
          color: '#475569',
          fontFamily: ICERIK_FONTU
        }}>
          <strong>Oyuncu İstatistikleri,</strong> FotMob ve Fbref veri sağlayıcılarından derlenen performans ölçümleriyle hazırlanır ve fantezi lig oyun içi fiyatlarıyla birlikte değerlendirilir. xG ve xA gibi veriler, henüz gole veya asiste dönüşmemiş pozisyon üretimini görmeye yardımcı olur. Bu istatistikleri oyuncu fiyatları ve haftalık maç değerlendirmeleriyle birlikte inceleyerek kadronuz için alternatifler belirleyebilirsiniz.
        </div>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
