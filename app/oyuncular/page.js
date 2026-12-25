
'use client';

import Link from 'next/link';
import { Navbar, Header, Footer, BAŞLIK_FONTU, ICERIK_FONTU } from '../utils';
import ScrollToTop from '../ScrollToTop';

// FBref verileri ve oyuncu istatistikleri
const OYUNCU_DATA = {
  "Kurtarış Yüzdesi": [
    { oyuncu: "Andre Onana", takim: "Trabzonspor", deger: "%84,4" },
    { oyuncu: "Ederson Moraes", takim: "Fenerbahçe", deger: "%81,7" },
    { oyuncu: "Serhat Öztaşdelen", takim: "Kocaelispor", deger: "%77,8" },
    { oyuncu: "Arda Özçimen", takim: "Göztepe", deger: "%76,7" },
    { oyuncu: "Andreas Gianniotis", takim: "Kasımpaşa", deger: "%75,0" }
  ],

  "Yenilen Gol / 90": [
    { oyuncu: "Emre Bilgin", takim: "Eyüpspor", deger: "2,59" },
    { oyuncu: "Okan Koçuk", takim: "Samsunspor", deger: "2,10" },
    { oyuncu: "Marcos Felipe", takim: "Çorum FK", deger: "2,07" },
    { oyuncu: "İrfan Can Eğribayat", takim: "Gençlerbirliği", deger: "1,69" },
    { oyuncu: "Kacper Tobiasz", takim: "Gaziantep FK", deger: "1,64" }
  ],

  "Penaltısız Gol ve Asist / 90": [
    { oyuncu: "Victor Osimhen", takim: "Galatasaray", deger: "1,79" },
    { oyuncu: "Gift Orban", takim: "Amed SF", deger: "1,34" },
    { oyuncu: "Dusan Vlahovic", takim: "Beşiktaş", deger: "1,14" },
    { oyuncu: "Mason Greenwood", takim: "Fenerbahçe", deger: "1,10" },
    { oyuncu: "Vedat Muriqi", takim: "Fenerbahçe", deger: "0,96" }
  ],

  "Asist / 90": [
    { oyuncu: "Kerem Aktürkoğlu", takim: "Fenerbahçe", deger: "0,68" },
    { oyuncu: "Ivan Brnic", takim: "Başakşehir", deger: "0,65" },
    { oyuncu: "Gabriel Sara", takim: "Galatasaray", deger: "0,59" },
    { oyuncu: "Ernest Muçi", takim: "Trabzonspor", deger: "0,53" },
    { oyuncu: "Oğuz Aydın", takim: "Fenerbahçe", deger: "0,52" }
  ]
};

export default function OyuncularIstatistikSayfasi() {

  const renderTablo = (baslik, liste, emoji, ozelAnahtar, aciklama) => (
    <div
      key={ozelAnahtar}
      style={{
        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
        borderRadius: '8px',
        border: '1px solid #e2e8f0',
        overflow: 'hidden',
        marginBottom: '20px'
      }}
    >
      <div
        style={{
          backgroundColor: '#f8fafc',
          padding: '10px 12px',
          fontWeight: 'bold',
          color: '#132444',
          borderBottom: '2px solid #e2e8f0',
          fontSize: '15px'
        }}
      >
        {emoji} {baslik}
      </div>

      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          textAlign: 'left',
          fontSize: '12px',
          backgroundColor: '#ffffff'
        }}
      >
        <tbody>
          {liste.map((v, i) => (
            <tr
              key={i}
              style={{ borderBottom: '1px solid #f1f5f9' }}
            >
              <td
                style={{
                  padding: '10px 12px',
                  fontWeight: 'bold',
                  color: '#64748b',
                  width: '25px',
                  textAlign: 'center',
                  fontSize: '12px'
                }}
              >
                {i + 1}
              </td>

              <td style={{ padding: '10px 12px' }}>
                <div
                  style={{
                    fontWeight: '700',
                    color: '#334155',
                    fontSize: '14px',
                    letterSpacing: '-0.2px'
                  }}
                >
                  {v.oyuncu}
                </div>

                <div
                  style={{
                    fontSize: '12px',
                    color: '#64748b',
                    fontWeight: '500',
                    marginTop: '2px'
                  }}
                >
                  {v.takim}
                </div>
              </td>

              <td
                style={{
                  padding: '10px 12px',
                  textAlign: 'right',
                  fontWeight: '850',
                  color: '#132444',
                  fontSize: '16px',
                  paddingRight: '20px',
                  whiteSpace: 'nowrap'
                }}
              >
                {v.deger}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div
        style={{
          padding: '10px 12px',
          backgroundColor: '#f8fafc',
          borderTop: '1px solid #e2e8f0',
          fontSize: '14px',
          lineHeight: '1.5',
          color: '#475569',
          fontFamily: ICERIK_FONTU
        }}
      >
        {aciklama}
      </div>
    </div>
  );

  return (
    <div
      style={{
        padding: '10px',
        backgroundColor: '#ffffff',
        minHeight: '100vh',
        fontFamily: ICERIK_FONTU
      }}
    >
      <Header altBaslik="" />

      <div
        className="w-full mx-auto max-w-[650px] lg:max-w-[1024px]"
        style={{ fontFamily: ICERIK_FONTU }}
      >
        <Navbar aktifSayfa="oyuncular" />

        {/* SAYFA BAŞLIĞI */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '20px',
            marginBottom: '16px'
          }}
        >
          <h1
            style={{
              fontSize: '16px',
              color: '#1e293b',
              fontWeight: 'bold',
              fontFamily: BAŞLIK_FONTU,
              margin: 0
            }}
          >
            Fantezi Lig Oyuncu İstatistikleri
          </h1>
        </div>

        {/* GÜNCELLEME VE SAYFA AÇIKLAMASI */}
        <div
          style={{
            padding: '12px 14px',
            backgroundColor: '#f0fdf4',
            borderRadius: '8px',
            border: '1px solid #bbf7d0',
            marginBottom: '12px',
            fontSize: '14px',
            lineHeight: '1.5',
            color: '#166534',
            fontFamily: ICERIK_FONTU,
            width: '100%'
          }}
        >
          Süper Lig oyuncularının kaleci performansı, hücum katkısı ve asist üretimi gibi farklı alanlardaki istatistiklerini karşılaştırın. Veriler, oyuncuların yalnızca toplam sayılarına değil, sahada geçirdikleri süreye oranla ortaya koydukları performansa da bakmayı sağlar. Bu karşılaştırmalar, fantezi lig kadrosu oluştururken oyuncu tercihlerinizi değerlendirmenize yardımcı olabilir.

          <strong> Son güncelleme: 22.12.2026</strong>
        </div>

        {/* ORTAK VERİ SEÇİM NOTU */}
        <div
          style={{
            padding: '9px 12px',
            marginBottom: '16px',
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '7px',
            color: '#475569',
            fontSize: '14px',
            lineHeight: '1.5'
          }}
        >
          Oyuncu karşılaştırmalarında daha anlamlı bir değerlendirme oluşturmak için en az 500 dakika süre almış futbolcular dikkate alınmıştır. Sıralamalar ilgili istatistik değerlerine göre hazırlanmıştır.
        </div>

        {/* İSTATİSTİK SAYFALARI ARASI GEÇİŞ */}
        <div className="flex justify-center items-center gap-2 mb-5 w-full">
          <Link
            href="/oyuncular"
            style={{
              fontSize: '12px',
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
            }}
          >
            Oyuncu İstatistikleri
          </Link>

          <Link
            href="/takim-istatistikleri"
            style={{
              fontSize: '12px',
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
            }}
          >
            Takım İstatistikleri
          </Link>
        </div>

        {/* KALECİ İSTATİSTİKLERİ */}
        {renderTablo(
          "Kurtarış Yüzdesi En Yüksek Kaleciler",
          OYUNCU_DATA["Kurtarış Yüzdesi"],
          "🧤",
          "ist-kurtarma",
          "Kurtarış yüzdesi, kalecinin karşılaştığı isabetli şutların ne kadarını kurtardığını gösterir. Bu oran, kalecinin şutları önleme başarısını değerlendirirken kullanılabilir. İlk beşin ardından Ertuğrul Taşkıran %74,1 ile altıncı, Alban Lafont ise %71,6 ile yedinci sıradadır. Fantezi lig açısından bu veri, kaleci tercihinde savunma performansını değerlendirirken dikkate alınabilecek göstergelerden biridir."
        )}

        {renderTablo(
          "Yenilen Gol / 90",
          OYUNCU_DATA["Yenilen Gol / 90"],
          "🥅",
          "ist-yenilentop",
          "90 dakika başına yenilen gol ortalaması, kalecinin görev yaptığı süreye oranla kalesinde kaç gol gördüğünü gösterir. Bu ölçüm, farklı sayıda maçta görev alan kalecilerin karşılaştırılmasını kolaylaştırır. Fantezi lig kadrosunda kaleci seçerken yalnızca kurtarış oranına değil, takımın savunma performansına ve yenilen gol ortalamasına da birlikte bakmak daha sağlıklı bir değerlendirme sağlar. Listede güncel kadro durumu ve son maçlardaki ilk 11 tercihleri dikkate alınarak her takımdan en fazla bir kaleciye yer verilmiştir. İlk beşin ardından Paulo Victor 1,62 ile altıncı, Ertuğrul Taşkıran ise 1,25 ile yedinci sıradadır."
        )}

        {/* HÜCUM İSTATİSTİKLERİ */}
        {renderTablo(
          "Penaltısız Gol ve Asist / 90 Liderleri",
          OYUNCU_DATA["Penaltısız Gol ve Asist / 90"],
          "🔥",
          "ist-ga-pk",
          "Penaltısız gol ve asist toplamının 90 dakikaya oranı, oyuncunun penaltı golleri hariç doğrudan hücum katkısını gösterir. Bu ölçüm, yalnızca gol sayısına bakmak yerine oyuncunun gol ve asist üretimini birlikte değerlendirmeye imkan verir. İlk beşin ardından Mohamed Salah 0,96 ile altıncı, Emrecan Bulut ise 0,93 ile yedinci sıradadır. Fantezi ligde hücum oyuncularını karşılaştırırken bu değer, süre başına üretkenliği görmek için kullanılabilir."
        )}

        {renderTablo(
          "Asist / 90 Liderleri",
          OYUNCU_DATA["Asist / 90"],
          "🎯",
          "ist-asist",
          "90 dakika başına asist istatistiği, oyuncunun sahada geçirdiği süreye oranla ne sıklıkta gol pası verdiğini gösterir. Özellikle hücum organizasyonlarında görev alan orta saha oyuncularını ve yaratıcı kanatları karşılaştırmak için yararlı bir ölçümdür. İlk beşin ardından Victor Osimhen 0,49 ile altıncı, Romelu Lukaku ise 0,47 ile yedinci sıradadır. Bu veriyi oyuncunun oynama süresi, takımının hücum gücü ve fikstürüyle birlikte değerlendirmek, asist potansiyeli olan isimleri belirlemeye yardımcı olabilir."
        )}

        {/* KADRO YÖNLENDİRME */}
        <div
          style={{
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
          }}
        >
          <span
            style={{
              fontSize: '14px',
              color: '#334155',
              fontWeight: 500
            }}
          >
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
              fontSize: '14px',
              fontWeight: 600,
              whiteSpace: 'nowrap'
            }}
          >
            Kadrom
          </Link>
        </div>

        {/* İSTATİSTİKLERİN FANTEZİ LİGDE KULLANIMI */}
        <div
          style={{
            padding: '12px 14px',
            backgroundColor: '#f8fafc',
            borderRadius: '6px',
            border: '1px solid #e2e8f0',
            marginTop: '24px',
            marginBottom: '24px',
            fontSize: '14px',
            lineHeight: '1.6',
            color: '#475569',
            fontFamily: ICERIK_FONTU
          }}
        >
          <strong>Oyuncu istatistikleri kadro seçiminde nasıl değerlendirilir?</strong>

          <p style={{ marginTop: '8px' }}>
            Bir oyuncunun toplam gol veya asist sayısı, performansını anlamak için tek başına yeterli olmayabilir. Sahada geçirdiği süreye göre ürettiği hücum katkısı, benzer pozisyondaki futbolcuları karşılaştırırken daha farklı bir bakış açısı sunar. Kalecilerde ise kurtarış yüzdesi ve 90 dakika başına yenilen gol ortalaması, savunma performansını iki ayrı yönden incelemeyi sağlar.
          </p>

          <p style={{ marginTop: '8px' }}>
            Bu veriler tek başına gelecek haftanın puanını garanti etmez. Oyuncunun muhtemel ilk 11 durumu, rakibin gücü, iç saha veya deplasman performansı ve takımının maçtaki gol beklentisi gibi etkenlerle birlikte değerlendirilmelidir. İstatistikleri haftalık fikstür ve oyuncu tercihleriyle bir arada incelemek, kadro kurarken daha bilinçli kararlar vermenize yardımcı olabilir.
          </p>

          <p style={{ marginTop: '8px' }}>
            <strong>Veri kaynağı:</strong>{' '}
            <a
              href="https://fbref.com/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#0369a1',
                textDecoration: 'underline'
              }}
            >
              FBref
            </a>
            . İstatistikler ilgili lig ve oyuncu performans tablolarından elle derlenmiştir.
          </p>

          <p style={{ marginTop: '8px' }}>
            <strong>Veri ve sıralama yöntemi:</strong> Kurtarış yüzdesi, penaltısız gol ve asist / 90 ile asist / 90 tablolarında yüksek değerler üst sıralarda yer alır. Yenilen Gol / 90 tablosu ise en çok gol yiyen kalecileri göstermek amacıyla yüksekten düşüğe sıralanmıştır; bu istatistikte düşük değer daha olumlu bir sonucu ifade eder. 90 dakika başına gösterilen değerler, oyuncuların sahada geçirdikleri süre dikkate alınarak karşılaştırma yapılmasını sağlar.
          </p>
        </div>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
