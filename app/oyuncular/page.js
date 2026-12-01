'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Navbar, Header, Footer, BAŞLIK_FONTU, ICERIK_FONTU } from '../utils';
import ScrollToTop from '../ScrollToTop';

// 🏆 FOTMOB İSTATİSTİK VERİ HAVUZU (AdSense Dostu: Takım ve Fantezi Lig Fiyatları Eklenmiş Hali)
const FOTMOB_OYUNCU_DATA = {
  "Kurtarma Yüzdesi": [
    { oyuncu: "Onana", takim: "Trabzonspor", deger: "%87,3", fiyat: "5M" },
    { oyuncu: "Ederson", takim: "Fenerbahçe", deger: "%84,3", fiyat: "5M" },
    { oyuncu: "Bahadır", takim: "Konyaspor", deger: "%80,8", fiyat: "4.5M" },
    { oyuncu: "Serhat", takim: "Kocaelispor", deger: "%79,5", fiyat: "4M" },
    { oyuncu: "Gionnaitis", takim: "Kasımpaşa", deger: "%78,0", fiyat: "4.5M" }
  ],
  "90 Dakikada Yenilen Gol": [
    { oyuncu: "Emre", takim: "Eyüpspor", deger: "3,09", fiyat: "4M" },
    { oyuncu: "Bilal", takim: "Samsunspor", deger: "2,00", fiyat: "4M" },
    { oyuncu: "İrfan", takim: "Gençlerbirliği", deger: "1,92", fiyat: "4.5M" },
    { oyuncu: "Felipe", takim: "Çorum FK", deger: "1,83", fiyat: "4M" },
    { oyuncu: "Tobiasz", takim: "Gaziantep FK", deger: "1,70", fiyat: "4.5M" }
  ],
  "90 Dakikada xG (Beklenen Gol)": [
    { oyuncu: "Osimhen", takim: "Galatasaray", deger: "1,19", fiyat: "12M" },
    { oyuncu: "Vlahovic", takim: "Beşiktaş", deger: "0,94", fiyat: "10M" },
    { oyuncu: "Vedat", takim: "Fenerbahçe", deger: "0,84", fiyat: "9M" },
    { oyuncu: "Orban", takim: "Amed SF", deger: "0,81", fiyat: "6M" },
    { oyuncu: "Leao", takim: "Galatasaray", deger: "0,71", fiyat: "10.5M" }
  ],
  "90 Dakikada xA (Beklenen Asist)": [
    { oyuncu: "Dompe", takim: "Konyaspor", deger: "0,52", fiyat: "5M" },
    { oyuncu: "Sara", takim: "Galatasaray", deger: "0,40", fiyat: "7M" },
    { oyuncu: "Kerem", takim: "Fenerbahçe", deger: "0,39", fiyat: "8.5M" },
    { oyuncu: "Salah", takim: "Trabzonspor", deger: "0,37", fiyat: "12M" },
    { oyuncu: "Hajradinovic", takim: "Kasımpaşa", deger: "0,37", fiyat: "5.5M" }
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
          <strong>Performans Analiz Notu:</strong> Fantezi lig kadrolarınızı gerçekçi verilerle kurmanız için hazırlanan kurtarma yüzdeleri, gol beklentisi (xG) ve asist beklentisi (xA) verileri global sağlayıcı katkılarıyla harmanlanmıştır. Takım istatistikleri için alttaki ilgili düğmeye basıp diğer sayfaya geçebilirsiniz.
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
          "Kurtarma Yüzdesi En Yüksek Kaleciler", 
          istatistikler["Kurtarma Yüzdesi"], 
          "🧤", 
          "ist-kurtarma",
          "Haftalık kaleci performans analizlerinde kurtarış yüzdeleri, takımların savunma direnci durumunu doğrudan yansıtır. Fantezi kadrolarında kaleci tercihi yaparken bu başarı oranları kritik bir referanstır. Onana, Ederson ve Bahadır yüzde 80 üzerindeler. Sıralamadaki diğer dikkat çeken isimler olan Arda ve Muhammed'i de bu tabloyu inceleyen okuyucular için özel olarak vurgulayalım."
        )}
        
        {renderTablo(
          "Yenilen Gol (90')", 
          istatistikler["90 Dakikada Yenilen Gol"], 
          "🥅", 
          "ist-yenilentop",
          "Maç başına kalesinde en çok gol gören veya kalesini gole kapatmakta zorlanan savunma hatlarının güncel analizi, kadro mühendisliği süreçlerinizde savunma zafiyeti yaşayan ekipleri belirlemek için titizlikle incelenmelidir. Parantez içinde isimleri ve istatistikleri yazılan kaleciler kadro dışı veya yedek oldukları için listeye dahil edilmemiştir. (Luka 3.1, Deniz D. 3.0, Deniz E. 2.6, Okan 2.4, Moldovan 2.4, Fofana 1.5). Victor ve Lafont maç başına en çok gol yiyen altıncı ve yedinci kaleci."
        )}

        {/* 🎯 DİĞER İKİ İSTATİSTİK KUTUSU (Ofans Departmanı) */}
        {renderTablo(
          "xG (Gol Beklentisi 90') Liderleri", 
          istatistikler["90 Dakikada xG (Beklenen Gol)"], 
          "🔥", 
          "ist-xg",
          "Süper Lig'de oynadığı 90 dakika başına en yüksek gol beklentisi (xG) yakalayan hücumcular burada listelenmektedir. Şansları gole çevirme oranlarına da dikkat edilmesi gereken bu isimler, ceza sahası içinde en çok topla buluşan ve fantezi lig kadrolarının değişmez golcü adayları olan oyunculardır. 0.80 xG 90' istatistikli Diagne, kadro dışı kaldığı için listeden çıkarılmıştır. Shomurodov ve Juan bu hafta altıncı ve yedinci sıradalar."
        )}
        
        {renderTablo(
          "xA (Asist Beklentisi 90') Liderleri", 
          istatistikler["90 Dakikada xA (Beklenen Asist)"], 
          "🎯", 
          "ist-xa",
          "Üçüncü bölgede anahtar paslar ve gol pası beklentisi (xA) üreten yaratıcı oyuncular, takım arkadaşlarını net gol pozisyonuna sokma becerileriyle öne çıkar. Duran top kullanan ve asist potansiyeli yüksek orta saha veya bekleri seçerken bu veriler yönlendiricidir. Dompe 10. haftada listeye zirveden giriş yaparken, Yunus ve Trossard oynadıkları oyunla listenin devamındalar."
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
          <strong>Fantezi Lig Oyuncu İstatistikleri:</strong> Fantezi futbol kadrolarınızı kurarken fark yaratacak kritik ölçümlerden olan kurtarma yüzdesi, 90 dakikada yenilen gol oranları ile hücumda tehlike yaratan 90 dakikalık gol beklentisi (xG) ve asist beklentisi (xA) liderleri bu tabloda listelenmektedir. Veriler tarafsız analiz süreçleri adına global veri sağlayıcısı <strong>fotmob.com</strong> üzerinden derlenmiş olup, oyuncuların fantezi lig oyun içi fiyatlarıyla harmanlanarak en yararlı transfer seçimlerini yapabilmeniz için özelleştirilmiştir. Gelişmiş istatistiklerin en büyük avantajı, henüz skora yansımamış gizli potansiyeli erken fark etmenizi sağlamasıdır. Örneğin yüksek xG üretmesine rağmen direğe takılan veya şanssızlık yaşayan bir forvet, ilerleyen haftalarda patlama yapmaya en yakın adaydır. Benzer şekilde yüksek kurtarma yüzdesine sahip kaleciler, gol yememe bonusu kaçsa bile yaptıkları ekstra kurtarışlarla istikrarlı puan getirisi sağlayarak kadronuzu güvence altına alır.
        </div>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
