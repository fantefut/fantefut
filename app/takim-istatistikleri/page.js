
'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Navbar, Header, Footer, BAŞLIK_FONTU, ICERIK_FONTU } from '../utils';
import ScrollToTop from '../ScrollToTop';

const TAKIM_ISTATISTIK_DATA = {
  "Penaltısız Gol + Asist / 90": [
    { takim: "Fenerbahçe", deger: "4,31", ekBilgi: "6" },
    { takim: "Beşiktaş", deger: "3,94", ekBilgi: "2" },
    { takim: "Galatasaray", deger: "3,69", ekBilgi: "1" },
    { takim: "Amed SF", deger: "3,56", ekBilgi: "4" },
    { takim: "Trabzonspor", deger: "3,56", ekBilgi: "3" }
  ],

  "Rakiplere Verilen Penaltısız Gol / 90": [
    { takim: "Kocaelispor", deger: "0,56", ekBilgi: "5" },
    { takim: "Trabzonspor", deger: "0,62", ekBilgi: "3" },
    { takim: "Fenerbahçe", deger: "0,81", ekBilgi: "6" },
    { takim: "Kasımpaşa", deger: "0,94", ekBilgi: "7" },
    { takim: "Amed SF", deger: "1,06", ekBilgi: "4" }
  ],

  "Topla Oynama (Maç Başı Ortalama)": [
    { takim: "Beşiktaş", deger: "%61,6", ekBilgi: "2" },
    { takim: "Galatasaray", deger: "%59,1", ekBilgi: "1" },
    { takim: "Fenerbahçe", deger: "%58,0", ekBilgi: "6" },
    { takim: "Trabzonspor", deger: "%54,3", ekBilgi: "3" },
    { takim: "Başakşehir", deger: "%52,6", ekBilgi: "8" }
  ],

  "Karşılıklı Gol (Lig Maçları)": [
    { takim: "Kasımpaşa", deger: "%63", ekBilgi: "dep Kocaelispor" },
    { takim: "Göztepe", deger: "%63", ekBilgi: "ev Beşiktaş" },
    { takim: "Başakşehir", deger: "%63", ekBilgi: "dep Alanyaspor" },
    { takim: "Galatasaray", deger: "%63", ekBilgi: "dep Gaziantep FK" },
    { takim: "Alanyaspor", deger: "%63", ekBilgi: "ev Başakşehir" }
  ]
};

export default function TakimlarIstatistikSayfasi() {
  const [istatistikler] = useState(TAKIM_ISTATISTIK_DATA);

  const renderTablo = (baslik, liste, emoji, ozelAnahtar, altBilgiMetni, seoMetni) => (
    <div key={ozelAnahtar} style={{
      boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
      borderRadius: '8px',
      border: '1px solid #e2e8f0',
      overflow: 'hidden',
      marginBottom: '20px'
    }}>
      <div style={{
        backgroundColor: '#f8fafc',
        padding: '10px 12px',
        fontWeight: 'bold',
        color: '#132444',
        borderBottom: '2px solid #e2e8f0',
        fontSize: '0.95rem'
      }}>
        {emoji} {baslik}
      </div>

      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        textAlign: 'left',
        fontSize: '12px',
        backgroundColor: '#ffffff'
      }}>
        <tbody>
          {liste.map((v, i) => (
            <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
              <td style={{
                padding: '10px 12px',
                fontWeight: 'bold',
                color: '#64748b',
                width: '25px',
                textAlign: 'center',
                fontSize: '13px'
              }}>
                {i + 1}
              </td>

              <td style={{ padding: '10px 12px' }}>
                <div style={{
                  fontWeight: '700',
                  color: '#334155',
                  fontSize: '14px',
                  letterSpacing: '-0.2px'
                }}>
                  {v.takim}
                </div>

                <div style={{
                  fontSize: '11px',
                  color: '#64748b',
                  fontWeight: '500',
                  marginTop: '2px'
                }}>
                  {altBilgiMetni} • <span style={{
                    color: '#b45309',
                    fontWeight: 'bold'
                  }}>{v.ekBilgi}</span>
                </div>
              </td>

              <td style={{
                padding: '10px 12px',
                textAlign: 'right',
                fontWeight: '850',
                color: '#132444',
                fontSize: '1.05rem',
                paddingRight: '20px'
              }}>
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
        lineHeight: '1.5',
        color: '#475569',
        fontFamily: 'Verdana, sans-serif'
      }}>
        {seoMetni}
      </div>
    </div>
  );

  return (
    <div style={{
      padding: '10px',
      backgroundColor: '#ffffff',
      minHeight: '100vh',
      fontFamily: ICERIK_FONTU
    }}>
      <Header altBaslik="" />

      <div className="w-full mx-auto max-w-[650px] lg:max-w-[1024px]" style={{
        fontFamily: ICERIK_FONTU
      }}>
        <Navbar aktifSayfa="takim-istatistikleri" />

        {/* SAYFA BAŞLIĞI */}
        <div style={{
          textAlign: 'center',
          marginTop: '20px',
          marginBottom: '16px'
        }}>
          <h1 style={{
            fontSize: '1.0rem',
            color: '#1e293b',
            fontWeight: 'bold',
            fontFamily: BAŞLIK_FONTU,
            margin: 0
          }}>
            Süper Lig Takım İstatistikleri
          </h1>
        </div>

        {/* BİLGİLENDİRME KUTUSU */}
        <div style={{
          padding: '12px 14px',
          backgroundColor: '#f0fdf4',
          borderRadius: '8px',
          border: '1px solid #bbf7d0',
          marginBottom: '16px',
          fontSize: '13px',
          lineHeight: '1.6',
          color: '#166534',
          fontFamily: ICERIK_FONTU,
          width: '100%'
        }}>
          Fantezi ligde başarılı kadro kurmak için yalnızca oyuncuların bireysel performanslarına değil, takımların genel oyun yapısına da bakmak gerekir. Bir takımın hücum üretkenliği, rakiplerine verdiği gol fırsatları ve topa sahip olma oranı; o takımda forma giyen oyuncuların haftalık performans beklentisini değerlendirmeye yardımcı olabilir. Bu sayfada Süper Lig takımlarının farklı istatistiklerini bir araya getirerek kadro tercihlerinde kullanabileceğiniz verileri sunuyoruz. Her istatistiğin farklı bir anlamı vardır; bu nedenle tabloları oyuncuların form durumu, rakip analizi ve maçın oynanacağı saha ile birlikte değerlendirmenizi öneriyoruz. Tablolardaki lig sırası, takımların Süper Lig puan durumundaki yerini; KG tablosundaki 'dep' ve 'ev' ifadeleri ise sıradaki maçın oynanacağı yeri gösterir. Oyuncu bazlı veriler için Oyuncu İstatistikleri sayfasını da inceleyebilirsiniz. <strong>Son güncelleme: 23.12.2026</strong>
        </div>

        {/* SAYFA GEÇİŞ DÜĞMELERİ */}
        <div className="flex justify-center items-center gap-2 mb-5 w-full">
          <Link href="/oyuncular" style={{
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
            Oyuncu İstatistikleri
          </Link>

          <Link href="/takim-istatistikleri" style={{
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
            Takım İstatistikleri
          </Link>
        </div>

        {/* 1. HÜCUM ÜRETKENLİĞİ */}
        {renderTablo(
          "Penaltısız Gol + Asist / 90 Dakika",
          istatistikler["Penaltısız Gol + Asist / 90"],
          "⚽",
          "ist-takim-ga-pk",
          "Lig sırası",
          "Takımların penaltı golleri hariç attıkları goller ile yaptıkları asistlerin toplamını 90 dakika başına gösterir. Bu veri, hücumda daha fazla üretkenlik sağlayan takımları belirlemek için kullanılabilir. Fantezi lig açısından bu takımların gol ve asist katkısı üretebilecek hücum oyuncuları değerlendirilebilir. Ancak takım ortalaması tek başına bir oyuncunun puan getireceği anlamına gelmez; oyuncunun ilk 11 ihtimali, son haftalardaki performansı ve rakibin savunma gücü de dikkate alınmalıdır. İlk beşin ardından Başakşehir 2,94 değeriyle bu istatistik sıralamasında 6., Çorum FK ise 2,56 değeriyle 7. sırada yer alıyor."
        )}

        {/* 2. SAVUNMA PERFORMANSI */}
        {renderTablo(
          "Rakiplere Verilen Penaltısız Gol / 90 Dakika",
          istatistikler["Rakiplere Verilen Penaltısız Gol / 90"],
          "🧱",
          "ist-takim-opponent-g-pk",
          "Lig sırası",
          "Takımların rakiplerine penaltı golleri hariç kaç gol attırdığını 90 dakika başına gösterir. Değerin düşük olması, ilgili takımın rakiplerine daha az penaltısız gol fırsatını gole çevirme imkanı tanıdığını gösterir. Fantezi ligde bu veriden yararlanarak kaleci ve savunma oyuncusu seçimlerinde gol yememe ihtimali daha yüksek olabilecek takımları değerlendirebilirsiniz. Bununla birlikte rakibin hücum gücü, maçın iç sahada veya deplasmanda oynanması ve savunma oyuncularının bireysel performansı da önemlidir. İlk beşin ardından Galatasaray ve Beşiktaş, 1,13 değeriyle bu istatistik sıralamasında 6. ve 7. sırayı paylaşıyor."
        )}

        {/* 3. TOPLA OYNAMA */}
        {renderTablo(
          "Topla Oynama Yüzdesi En Yüksek Takımlar",
          istatistikler["Topla Oynama (Maç Başı Ortalama)"],
          "👟",
          "ist-toplaoynama",
          "Lig sırası",
          "Takımların maç başına ortalama topa sahip olma yüzdesini gösterir. Yüksek topa sahip olma oranı, takımın oyunu kontrol etme ve hücum bölgesinde daha fazla süre geçirmesi hakkında fikir verebilir. Fantezi ligde bu veri; özellikle hücum oyuncularının maç içinde daha fazla pozisyona dahil olma ihtimalini değerlendirirken yardımcı olabilir. Ancak topa sahip olmak doğrudan gol veya asist anlamına gelmez. Bu nedenle veriyi hücum üretkenliği, oyuncuların formu ve rakibin oyun anlayışıyla birlikte yorumlamak gerekir. İlk beşin ardından Çorum FK %51,6 ile bu istatistik sıralamasında 6., Rizespor ise %51,2 ile 7. sırada yer alıyor."
        )}

        {/* 4. KARŞILIKLI GOL */}
        {renderTablo(
          "Karşılıklı Gol Oranı En Yüksek Takımlar",
          istatistikler["Karşılıklı Gol (Lig Maçları)"],
          "🤝",
          "ist-takimkg",
          "Gelecek maç",
          "Karşılıklı gol oranı, takımların lig maçlarında hem gol attığı hem de kalesinde gol gördüğü karşılaşmaların oranını gösterir. Bu veri, takımların maçlarının gol açısından nasıl bir eğilim taşıdığını değerlendirmek için kullanılabilir. Fantezi ligde bu takımların hücum oyuncuları gol katkısı ihtimali açısından incelenebilir. Ancak aynı takımların savunma oyuncuları için gol yeme riski de göz önünde bulundurulmalıdır. Sıradaki rakip ve maçın iç saha veya deplasmanda oynanması bu değerlendirmeyi daha anlamlı hale getirir. Tablodaki gelecek maç bilgileri, takımların bir sonraki karşılaşmalarını incelemenize yardımcı olur. 17. hafta öncesi tabloya bakınca Alanyaspor - Başakşehir maçı dikkat çekiyor."
        )}

        {/* GENEL DEĞERLENDİRME VE VERİ KAYNAĞI */}
        <div style={{
          padding: '12px 14px',
          backgroundColor: '#f8fafc',
          borderRadius: '6px',
          border: '1px solid #e2e8f0',
          marginTop: '24px',
          marginBottom: '24px',
          fontSize: '0.85rem',
          lineHeight: '1.7',
          color: '#475569',
          fontFamily: ICERIK_FONTU
        }}>
          <strong>Takım İstatistikleri Fantezi Lig Kadro Seçimlerinde Nasıl Kullanılabilir?</strong>
          <p style={{ marginTop: '8px', marginBottom: '8px' }}>
            Takım istatistikleri, oyuncu seçimlerini değerlendirirken bireysel performans verilerini tamamlayan önemli göstergelerdir. Hücum üretkenliği yüksek takımların gol ve asist katkısı sağlayabilecek oyuncuları, savunma performansı güçlü takımların ise kaleci ve savunma oyuncuları incelenebilir. Topla oynama oranı takımın oyun kontrolü hakkında fikir verirken karşılıklı gol oranı maçların gol eğilimini değerlendirmeye yardımcı olur.
          </p>
          <p style={{ marginTop: '8px', marginBottom: '8px' }}>
            Bu veriler tek başına oyuncu seçimi yapmak için yeterli değildir. Oyuncunun ilk 11'de başlama ihtimali, son haftalardaki formu, rakibin gücü, maçın sahası ve TFF Fantezi Lig puanlama sistemi birlikte değerlendirilmelidir. Böylece takım verileri, kadro kurarken daha bilinçli tercihler yapmanıza yardımcı olabilir.
          </p>
          <p style={{ marginTop: '8px', marginBottom: '0' }}>
            İstatistikler FBref'in 2026-2027 Süper Lig takım verilerinden derlenmiştir. Kaynak: <a href="https://fbref.com/en/comps/26/2026-2027/2026-2027-Super-Lig-Stats" target="_blank" rel="noopener noreferrer" style={{ color: '#0369a1', textDecoration: 'underline' }}>FBref – Süper Lig İstatistikleri</a>.
          </p>
        </div>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
