'use client';
import { useState } from 'react';
import { Navbar, Header, Footer, BAŞLIK_FONTU, ICERIK_FONTU } from '../utils';
import Link from 'next/link';
import ScrollToTop from '../ScrollToTop';

// TFF ve oyuncu performans verileri
const GOL_KRALLIGI = [
  { sira: 1, oyuncu: "Gift Orban", takim: "Amed SF", istatistik: 16 },
  { sira: 2, oyuncu: "Dusan Vlahovic", takim: "Beşiktaş", istatistik: 15 },
  { sira: 3, oyuncu: "Mohamed Salah", takim: "Trabzonspor", istatistik: 11 },
  { sira: 4, oyuncu: "Greenwood", takim: "Fenerbahçe", istatistik: 10 },
  { sira: 5, oyuncu: "Adrian Benedyczak", takim: "Kasımpaşa", istatistik: 9 },
  { sira: 6, oyuncu: "Eldor Shomurodov", takim: "Başakşehir", istatistik: 9 },
  { sira: 7, oyuncu: "Victor Osimhen", takim: "Galatasaray", istatistik: 9 },
  { sira: 8, oyuncu: "Juan", takim: "Göztepe", istatistik: 9 },
  { sira: 9, oyuncu: "Vedat Muriqi", takim: "Fenerbahçe", istatistik: 8 },
  { sira: 10, oyuncu: "Ramirez", takim: "Çorum FK", istatistik: 7 }
];

const ASIST_KRALLIGI = [
  { sira: 1, oyuncu: "Sara", takim: "Galatasaray", istatistik: 7 },
  { sira: 2, oyuncu: "Muçi", takim: "Trabzonspor", istatistik: 6 },
  { sira: 3, oyuncu: "Oğuz Aydın", takim: "Fenerbahçe", istatistik: 6 },
  { sira: 4, oyuncu: "Brnic", takim: "Başakşehir", istatistik: 6 },
  { sira: 5, oyuncu: "Kerem", takim: "Fenerbahçe", istatistik: 5 },
  { sira: 6, oyuncu: "Trossard", takim: "Beşiktaş", istatistik: 5 },
  { sira: 7, oyuncu: "Deniz", takim: "Konyaspor", istatistik: 5 },
  { sira: 8, oyuncu: "Greenwood", takim: "Fenerbahçe", istatistik: 5 },
  { sira: 9, oyuncu: "Orkun", takim: "Beşiktaş", istatistik: 5 },
  { sira: 10, oyuncu: "Orban", takim: "Amed SF", istatistik: 4 }
];

export default function KralliklarSayfasi() {
  const [golVerileri] = useState(GOL_KRALLIGI);
  const [asistVerileri] = useState(ASIST_KRALLIGI);

  // İlk üç sıranın satır renklendirmesi
  const getPodyumSatirStili = (sira) => {
    if (sira === 1) return { backgroundColor: '#eff6ff' };
    if (sira === 2) return { backgroundColor: '#f0fdf4' };
    if (sira === 3) return { backgroundColor: '#fdf2f8' };
    return { backgroundColor: '#ffffff' };
  };

  return (
    <div style={{
      padding: '10px',
      backgroundColor: '#ffffff',
      minHeight: '100vh',
      fontFamily: ICERIK_FONTU
    }}>
      <Header altBaslik="" />

      <div className="w-full mx-auto max-w-[650px] lg:max-w-[1024px]" style={{ fontFamily: ICERIK_FONTU }}>
        <Navbar aktifSayfa="krallik" />

        {/* ANA BAŞLIK */}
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
            Süper Lig Gol ve Asist Krallıkları
          </h1>
        </div>

        {/* GÜNCELLEME VE SAYFA AÇIKLAMASI */}
        <div style={{
          padding: '12px 14px',
          backgroundColor: '#f0fdf4',
          borderRadius: '8px',
          border: '1px solid #bbf7d0',
          marginBottom: '20px',
          fontSize: '14px',
          lineHeight: '1.6',
          color: '#166534',
          fontFamily: ICERIK_FONTU,
          width: '100%'
        }}>
          Süper Lig'de sezon boyunca en fazla gol atan ve asist yapan oyuncuları bu sayfadan takip edebilirsiniz. Gol ve asist krallığı listeleri, iki farklı hücum istatistiğindeki güncel sıralamayı bir arada sunar.
          <div style={{ marginTop: '6px', fontWeight: '600' }}>
            Son güncelleme: 20.12.2026 20:45
          </div>
        </div>

        {/* GOL KRALLIĞI TABLOSU */}
        <div style={{
          boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
          borderRadius: '8px',
          border: '1px solid #e2e8f0',
          overflow: 'hidden',
          marginBottom: '20px'
        }}>
          <div style={{
            backgroundColor: '#f8fafc',
            padding: '10px',
            fontWeight: 'bold',
            color: '#132444',
            borderBottom: '2px solid #e2e8f0',
            textAlign: 'center',
            fontSize: '1rem'
          }}>
            ⚽ Gol Krallığı
          </div>

          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            textAlign: 'left',
            fontSize: '12px',
            backgroundColor: '#ffffff'
          }}>
            <thead>
              <tr style={{
                backgroundColor: '#f8fafc',
                borderBottom: '1px solid #e2e8f0',
                color: '#64748b'
              }}>
                <th scope="col" style={{ padding: '9px', width: '40px', textAlign: 'center' }}>Sıra</th>
                <th scope="col" style={{ padding: '9px' }}>Oyuncu</th>
                <th scope="col" style={{ padding: '9px', textAlign: 'right' }}>Gol</th>
              </tr>
            </thead>
            <tbody>
              {golVerileri.map((veri, i) => (
                <tr key={i} style={{
                  borderBottom: '1px solid #f1f5f9',
                  ...getPodyumSatirStili(veri.sira)
                }}>
                  <td style={{
                    padding: '10px',
                    fontWeight: 'bold',
                    color: '#64748b',
                    width: '40px',
                    textAlign: 'center'
                  }}>
                    {veri.sira}
                  </td>
                  <td style={{ padding: '10px' }}>
                    <div style={{
                      fontWeight: '700',
                      color: '#334155',
                      fontSize: veri.sira <= 3 ? '16px' : '14px',
                      letterSpacing: '-0.2px'
                    }}>
                      {veri.oyuncu}
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: '#94a3b8',
                      marginTop: '1px'
                    }}>
                      {veri.takim}
                    </div>
                  </td>
                  <td style={{
                    padding: '10px',
                    textAlign: 'right',
                    fontWeight: '800',
                    color: '#132444',
                    fontSize: veri.sira <= 3 ? '20px' : '18px',
                    paddingRight: '20px'
                  }}>
                    {veri.istatistik}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ASİST KRALLIĞI TABLOSU */}
        <div style={{
          boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
          borderRadius: '8px',
          border: '1px solid #e2e8f0',
          overflow: 'hidden',
          marginBottom: '20px'
        }}>
          <div style={{
            backgroundColor: '#f8fafc',
            padding: '10px',
            fontWeight: 'bold',
            color: '#132444',
            borderBottom: '2px solid #e2e8f0',
            textAlign: 'center',
            fontSize: '1rem'
          }}>
            🅰️ Asist Krallığı
          </div>

          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            textAlign: 'left',
            fontSize: '12px',
            backgroundColor: '#ffffff'
          }}>
            <thead>
              <tr style={{
                backgroundColor: '#f8fafc',
                borderBottom: '1px solid #e2e8f0',
                color: '#64748b'
              }}>
                <th scope="col" style={{ padding: '9px', width: '40px', textAlign: 'center' }}>Sıra</th>
                <th scope="col" style={{ padding: '9px' }}>Oyuncu</th>
                <th scope="col" style={{ padding: '9px', textAlign: 'right' }}>Asist</th>
              </tr>
            </thead>
            <tbody>
              {asistVerileri.map((veri, i) => (
                <tr key={i} style={{
                  borderBottom: '1px solid #f1f5f9',
                  ...getPodyumSatirStili(veri.sira)
                }}>
                  <td style={{
                    padding: '10px',
                    fontWeight: 'bold',
                    color: '#64748b',
                    width: '40px',
                    textAlign: 'center'
                  }}>
                    {veri.sira}
                  </td>
                  <td style={{ padding: '10px' }}>
                    <div style={{
                      fontWeight: '700',
                      color: '#334155',
                      fontSize: veri.sira <= 3 ? '16px' : '14px',
                      letterSpacing: '-0.2px'
                    }}>
                      {veri.oyuncu}
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: '#94a3b8',
                      marginTop: '1px'
                    }}>
                      {veri.takim}
                    </div>
                  </td>
                  <td style={{
                    padding: '10px',
                    textAlign: 'right',
                    fontWeight: '800',
                    color: '#132444',
                    fontSize: veri.sira <= 3 ? '20px' : '18px',
                    paddingRight: '20px'
                  }}>
                    {veri.istatistik}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* KADRO YÖNLENDİRME */}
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
          <span style={{
            fontSize: '13px',
            color: '#334155',
            fontWeight: 500
          }}>
            Oyuncuları değerlendir, kadronu oluştur →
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

<div
  style={{
    marginTop: '16px',
    padding: '12px 14px',
    backgroundColor: '#f0fdf4',
    border: '1px solid #bbf7d0',
    borderRadius: '10px',
    fontFamily: ICERIK_FONTU
  }}
>
  <h2
    style={{
      fontSize: '15px',
      fontWeight: 'bold',
      marginBottom: '8px',
      color: '#166534'
    }}
  >
    Veri Takip Yöntemi
  </h2>

  <p
    style={{
      fontSize: '14px',
      lineHeight: '1.6',
      margin: 0,
      color: '#374151'
    }}
  >
    FanteFut gol ve asist istatistikleri, Süper Lig karşılaşmalarının
    izlenmesi ve oyuncuların maç içindeki katkılarının takip edilmesiyle
    hazırlanır. Kaydedilen veriler farklı istatistik kaynaklarıyla
    karşılaştırılarak kontrol edilir ve güncel sıralamalar bu doğrultuda
    oluşturulur. Özellikle asistlerde farklı kaynakların değerlendirme
    ölçütleri değişebildiğinden, verilerin tutarlı bir yaklaşımla takip
    edilmesine özen gösterilir.
  </p>
</div>

        {/* GENEL DEĞERLENDİRME */}
        <div style={{
          marginTop: '24px',
          marginBottom: '16px',
          padding: '15px',
          backgroundColor: '#f8fafc',
          borderRadius: '8px',
          border: '1px solid #e2e8f0',
          fontFamily: ICERIK_FONTU
        }}>
          <h2 style={{
            fontSize: '15px',
            fontWeight: 'bold',
            color: '#0f172a',
            margin: '0 0 8px 0'
          }}>
            Gol ve Asist Krallığı Nasıl Değerlendirilir?
          </h2>
          <p style={{
            fontSize: '14px',
            color: '#475569',
            lineHeight: '1.7',
            margin: 0
          }}>
            Gol ve asist sıralamaları, oyuncuların sezon boyunca skor üretme performansını karşılaştırmaya yardımcı olur. Bu haftanın listesinde Orban gol krallığında 16 golle zirvede yer alırken, Sara 7 asistle asist sıralamasının lideri. Ancak fantezi lig kadrosu oluştururken yalnızca toplam gol ve asist sayılarına bakmak yeterli değildir. Oyuncuların son haftalardaki performansları, fikstürleri ve takımlarındaki görevleri de değerlendirilmelidir. Duran top ve penaltı sorumlulukları, oyuncuların skor katkısı potansiyelini anlamaya yardımcı olan diğer göstergelerdir.
          </p>
        </div>

        {/* GEÇMİŞ HAFTALARIN GELİŞMELERİ */}
        <div style={{
          marginTop: '16px',
          marginBottom: '20px',
          padding: '15px',
          backgroundColor: '#f8fafc',
          borderRadius: '8px',
          border: '1px solid #e2e8f0',
          fontFamily: ICERIK_FONTU
        }}>
          <h2 style={{
            fontSize: '15px',
            fontWeight: 'bold',
            color: '#0f172a',
            margin: '0 0 12px 0'
          }}>
            Önceki Haftalardan Öne Çıkanlar
          </h2>

          <div style={{
            fontSize: '14px',
            color: '#475569',
            lineHeight: '1.7'
          }}>
            <p style={{ margin: '0 0 12px 0' }}>
              <strong>16. hafta:</strong> Haftanın açılış maçında iki gol atan Orban, Vlahovic'i geride bırakarak 16 golle krallıkta tek başına zirveye çıktı. Dia Saba ise 7 gol 4 asiste ulaştı. Orkun yaptığı asistle listeye girdi.
            </p>

            <p style={{ margin: '0 0 12px 0' }}>
              <strong>15. hafta:</strong> Kadrolar için kaptan önerimiz Orban, Çorum FK karşısında attığı gollerle gol krallığında zirveye yerleşti ama Vlahovic haftanın son maçında gol atarak Orban ile eşitledi. Orta saha için ilk sıradaki önerimiz Sara, Eyüpspor maçını 1 gol 1 asistle tamamladı ve 7 asist ile krallıkta zirveye oturdu. Forvet önerilerimizde üçüncü sırada bulunan Juan iki gol atarak 9'a geldi. Deniz Türüç, Göztepe deplasmanında yaptığı asistle 5'e ulaştı ve listeye girdi. Forvet önerimiz Vedat derbide golünü atıp 8'e yükselirken orta saha önerimiz Greenwood 1 gol 1 asistle maça damga vurdu ve iki listede de yükseldi. Salah da golünü attı ve krallıkta 3. sırada bulunuyor.
            </p>

            <p style={{ margin: 0 }}>
              <strong>14. hafta:</strong> Öne çıkan gelişmelere baktığımızda; Brnic ve Oğuz Aydın 6'şar asistle liderliğe ortak oldular. Greenwood ise gol sayısını 9'a çıkardı. Trossard asistlerini 5'lerken, Salah 10 gole ulaşarak gol krallığında tek başına 3. sıraya oturdu.
            </p>
          </div>
        </div>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}