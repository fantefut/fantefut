
'use client';
import { useState } from 'react';
import { Navbar, Header, Footer, BAŞLIK_FONTU, ICERIK_FONTU } from '../utils';
import Link from 'next/link';
import ScrollToTop from '../ScrollToTop';

// 📊 OYUNCU ÖNERİLERİ
const REHBER_DATA = {
  "Kaleci": [
    { isim: "Onana", takim: "Trabzonspor", fiyat: "5M" },
    { isim: "Zafer", takim: "Rizespor", fiyat: "4M" },
    { isim: "Okan", takim: "Samsunspor", fiyat: "4.5M" },
    { isim: "Uğurcan", takim: "Galatasaray", fiyat: "5.5M" }
  ],
  "Defans": [
    { isim: "Tomasson", takim: "Samsunspor", fiyat: "4.5M" },
    { isim: "Pina", takim: "Trabzonspor", fiyat: "5M" },
    { isim: "Mithat", takim: "Rizespor", fiyat: "4.5M" },
    { isim: "Davinson", takim: "Galatasaray", fiyat: "5.5M" },
    { isim: "Abdülkerim", takim: "Galatasaray", fiyat: "5.5M" },
    { isim: "Ariss", takim: "Rizespor", fiyat: "4.5M" },
    { isim: "Savic", takim: "Trabzonspor", fiyat: "4.5M" },
    { isim: "Saba", takim: "Başakşehir", fiyat: "4M" }
  ],
  "Orta Saha": [
    { isim: "Coulibaly", rozet: "Y", takim: "Samsunspor", fiyat: "4.5M" },
    { isim: "Sekongo", takim: "Samsunspor", fiyat: "5.5M" },
    { isim: "Salah", takim: "Trabzonspor", fiyat: "12M" },
    { isim: "Orkun", takim: "Beşiktaş", fiyat: "9M" },
    { isim: "Muçi", takim: "Trabzonspor", fiyat: "8M" },
    { isim: "Kzyridis", takim: "Çorum FK", fiyat: "5.5M" },
    { isim: "Laçi", takim: "Rizespor", fiyat: "6M" },
    { isim: "Barış", takim: "Galatasaray", fiyat: "8.5M" }
  ],
  "Forvet": [
    { isim: "Bayo", takim: "Samsunspor", fiyat: "6.5M" },
    { isim: "Borrelli", takim: "Rizespor", fiyat: "5M" },
    { isim: "Dju", takim: "Trabzonspor", fiyat: "9.5M" },
    { isim: "Osimhen", rozet: "K", takim: "Galatasaray", fiyat: "12M" },
    { isim: "Shomurodov", takim: "Başakşehir", fiyat: "7.5M" }
  ]
};

// 📝 MEVKİ ANALİZLERİ
const REHBER_ANALIZLERI = {
  "Kaleci": <>Haftalık kaleci performans analizlerinde; o haftaki rakipleri, kurtarış yüzdeleri ve takımların savunma direnci çok önemlidir. <strong> Erzurumspor'un hücum istatistiklerine bakınca ev sahibi olmasına rağmen Trabzonspor karşısında fazla pozisyon bulamayacağını düşünüyoruz, o yüzden Onana ilk tercihimiz.</strong> Rakiplerine karşı kuvvetli gördüğümüz ekiplerin kalecileri ile seçimleri tamamladık.</>,

  "Defans": <>Defans oyuncusu seçimlerinde hem gol yememe (clean sheet) potansiyeli yüksek takımlara hem hücuma katkı sağlayan beklere hem de duran toptan goller atan stoperlere yönelmek puanınızı çoğaltabilir. On yedinci hafta eşleşmelerine göre yaptığımız analizlerde öne çıkan isimleri sizin için derledik. <strong>Favori gördüğümüz Samsunspor'un hücuma katkı veren sol beki Tomasson'u ilk sıraya yazdık. Skor potansiyelli bek oyuncularıyla devam ettik. Yanlarına takımlarının gol yeme ihtimali düşük ve duran toplarda kafa golü tehdidi olan stoperleri ekledik. Sakatlıkları ana sayfadan ve sosyal medya hesaplarımızdan takip edip kadronuzu güncelleyebilirsiniz.</strong></>,

  "Orta Saha": <><strong>Samsunspor ve Trabzonspor'dan maçın hızını artıran oyuncuları, Beşiktaş ve Rizespor'dan oyun kurucu ve uzaktan şut tehdidi olan oyuncuları tercih ettik.</strong> Yanlarına oynadığı futbolu beğendiğimiz ve istatistiklerine bakarak etkili olabileceğine inandığımız orta alan oyuncularını ekledik.</>,

  "Forvet": <><strong>Yayda uygun pozisyonlarda topla buluşturulabilirse Shomurodov'un skor bulacağını düşünüyoruz. Oyun gücüyle Gençlerbirliği karşısında en az iki gol atmasını beklediğimiz Rizespor'da Ali Sowe mu, Borrelli mi tercih edilmeli sorusunun cevabı maç öncesi kadro ve gelişmelere göre netleşecek.</strong> Fenerbahçe - Amed SF maçı gollü geçebilir ancak şimdilik Süper Kupa maçlarını ve transfer dönemini izleyelim. Takımların rotasyonlarının dikkatle takip edilmesi gerekir. Kadro kaydetme saatine kadar güncel futbol haberlerini kontrol etmeye devam ediyoruz.</>
};

// 🗓️ HAFTALIK DEĞERLENDİRMELER
const HAFTALIK_DEGERLENDIRMELER = [
  {
    hafta: "17. Hafta",
    metin: <>Gaziantep FK'da başkan Memik Yılmaz'ın istifasının ardından olağanüstü seçimli genel kurul kararı alındı. Kulübün açıklamasına göre ilk toplantı 7 Ocak'ta, yeterli çoğunluk sağlanamaması halinde ikinci toplantı 14 Ocak'ta yapılacak. İkinci toplantının Galatasaray maçından bir gün önceye denk gelme ihtimali, bu sürecin takımın hazırlıklarına nasıl yansıyacağı konusunda belirsizlik oluşturuyor. Lider Galatasaray bu karşılaşmada favori olarak öne çıkıyor. Topla oynama yüzdesi yüksek olup bu maçta da Gençlerbirliği'ne karşı oyunu kontrol etmesini beklediğimiz Rizespor ve deplasmanda olmalarına rağmen ligin hücum istatistikleri düşük takımlarıyla karşılaşacak Samsunspor, Trabzonspor ve Başakşehir de önde gördüğümüz takımlar. Transfer sezonu dikkatle takip edilmeli, Süper Kupa maçları ve olası rotasyonlar da belirleyici olabilir.</>
  },
  {
    hafta: "16. Hafta",
    metin: <>Mütevazı kadrosu ile ligde yarışan Alanyaspor'u ağırlayacak olan Galatasaray'dan oyuncu alınabilir. Haftanın en net favorilerinden, lig sonuncusu Eyüpspor'u konuk edecek Konyaspor'dan üç oyuncu seçilebilir. Pozisyon tercihinize göre Bahadır, Masuaku, Andzouana, Emir, Deniz, Muleka ve Enis arasından seçim yapabilirsiniz. Dompe ve Baniya takımla çalışmalara başladı. Emre Belözoğlu teknik direktör olarak birkaç hafta önce çalıştırdığı Kasımpaşa deplasmanına Fenerbahçe ile favori olarak gidiyor. Vedat ve Greenwood seçimleri yapılabilir. Trabzonspor ise maddi sorunlarını çözmeye çalışan Kocaelispor'u ağırlıyor. Selçuk İnan idaresindeki oyuncular sahaya sorunlarını şu ana kadar yansıtmasa da bu durum bir noktada değişebilir; bu hafta Selçuk İnan cezası nedeniyle kulübede olamayacak. Salah, son haberlere göre sakatlığı nedeniyle Kocaelispor maçında olmayabilir. Başakşehir ise evinde Erzurumspor'a karşı favori. Gol yeme sorununu bu hafta çözeceğini düşünenler bek oyuncularını tercih edebilir.</>
  },
  {
    hafta: "15. Hafta",
    metin: <>Galatasaray haftanın en favori takımı, doğal olarak üç oyuncu seçimi yapılabilir ama Avrupa maçları sonrası rotasyonlara dikkat. Kocaelispor'a savunmada güvenmeye devam ediyoruz. Çıkış arayan Gaziantep FK karşısında Beşiktaş gol bulacaktır ama kalesini kapatabilir mi soru işareti. Göztepe'nin kendi sahasında Konyaspor'a gol ve goller atabileceğini düşünüyoruz. Zor maçlardan olduğu gibi bu derbiden de uzak durmakta fayda var. Yine de yapay zekaya hazırlattığımız, 15. hafta bazında istatistiksel veri ve beklentilere göre Vedat ve Greenwood'u önerilerimize yazdık. Başka oyuncu almak isteyenler, kontrataklarda etkili olabilecek Salah'ı deneyebilir.</>
  },
  {
    hafta: "14. Hafta",
    metin: <>Rakiplerine karşı oyun güçleriyle öne çıkan; bu haftanın gol yememe potansiyeli yüksek takımı Kocaelispor, gol atma potansiyeli yüksek takımı Trabzonspor olarak görünüyor. İç saha avantajlarıyla Galatasaray, Amed SF ve Beşiktaş değerlendirilmeli. Osimhen ve Dju takip edilmeli. Gençlerbirliği'ne güvenip oyuncu almak isteyenler Mendes, Traore, Gouveia ve İrfan Can arasından seçim yapabilir.</>
  }
];

export default function HaftaninAnaliziSayfasi() {
  const [onerilenOyuncular] = useState(REHBER_DATA);

  const renderMevkiTablosu = (mName, liste, emoji, uniqueKey) => (
    <div key={uniqueKey} style={{ marginBottom: '25px' }}>
      <div style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        <div style={{ backgroundColor: '#f8fafc', padding: '8px 12px', fontWeight: 'bold', color: '#132444', borderBottom: '2px solid #e2e8f0', fontSize: '15px' }}>
          {emoji} {mName} Önerileri
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '12px', backgroundColor: '#ffffff' }}>
          <tbody>
            {liste.map((v, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '10px 12px', fontWeight: 'bold', color: '#64748b', width: '25px', textAlign: 'center', fontSize: '12px' }}>{i + 1}</td>
                <td style={{ padding: '10px 12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '700', color: '#334155', fontSize: '14px', letterSpacing: '-0.2px' }}>
                    {v.isim}
                    {v.rozet && <span title={v.rozet === "K" ? "Kaptan tercihi" : "Yardımcı kaptan tercihi"} style={{ width: '17px', height: '17px', minWidth: '17px', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 'bold', color: '#ffffff', backgroundColor: v.rozet === "K" ? '#D6A62B' : v.rozet === "Y" ? '#64748B' : '#278765' }}>{v.rozet}</span>}
                  </div>
                  <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '1px' }}>{v.takim}</div>
                </td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: '800', color: '#132444', fontSize: '16px', paddingRight: '20px' }}>{v.fiyat}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {REHBER_ANALIZLERI[mName] && (
        <div style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '8px',
          padding: '12px 14px',
          marginTop: '10px',
          fontSize: '14px',
          color: '#475569',
          lineHeight: '1.6',
          textAlign: 'left'
        }}>
          {REHBER_ANALIZLERI[mName]}
        </div>
      )}
    </div>
  );

  return (
    <div style={{ padding: '10px', backgroundColor: '#ffffff', minHeight: '100vh', fontFamily: ICERIK_FONTU }}>
      <Header altBaslik="" />

      <div className="w-full mx-auto max-w-[650px] lg:max-w-[1024px]" style={{ fontFamily: ICERIK_FONTU }}>
        <Navbar aktifSayfa="analiz" />

        {/* SAYFA BAŞLIĞI */}
        <div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '16px' }}>
          <h1 style={{ fontSize: '1.0rem', color: '#1e293b', fontWeight: 'bold', fontFamily: BAŞLIK_FONTU, margin: 0 }}>
            Fantezi Lig Kaptan Önerileri Kadro Tüyoları
          </h1>
        </div>

        {/* YEŞİL KUTU */}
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
          Kadro Strateji Notu: Haftalık oyuncu önerileri; maç eşleşmeleri, takım ve oyuncu performansları ile oyun içi futbolcu fiyatları dikkate alınarak mevkilerine göre sunulmaktadır. Oyuncuların yanındaki rozet: "K" simgesi kaptan tercihini, rozet: "Y" simgesi yardımcı kaptan tercihini, rozet: "F" simgesi ise FF-VİA'nın veri odaklı kaptan tercihini belirtir. Kaptan seçimlerinin gerekçeleri haftalık kaptan tercihleri bölümünde açıklanmaktadır. Son güncelleme: 24.12.2026 22:00
        </div>

        {/* GÜNCEL HAFTANIN OYUNCU ÖNERİLERİ */}
        <h2 style={{
          fontSize: '15px',
          color: '#64748b',
          marginBottom: '12px',
          marginTop: '14px',
          fontFamily: ICERIK_FONTU,
          fontWeight: 'bold',
          letterSpacing: '0.5px',
          textAlign: 'left',
          width: '100%'
        }}>
          Fantezi Lig 17. Hafta Oyuncu Önerileri ve Kaptan Tercihleri
        </h2>

        {renderMevkiTablosu("Kaleci", onerilenOyuncular["Kaleci"], "🧤", "t_k")}
        {renderMevkiTablosu("Defans", onerilenOyuncular["Defans"], "🛡️", "t_d")}
        {renderMevkiTablosu("Orta Saha", onerilenOyuncular["Orta Saha"], "🎯", "t_o")}
        {renderMevkiTablosu("Forvet", onerilenOyuncular["Forvet"], "⚽", "t_f")}

        {/* HAFTALIK KAPTAN TERCİHLERİ */}
        <div style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '8px',
          padding: '14px',
          marginTop: '8px',
          marginBottom: '18px',
          fontSize: '14px',
          color: '#475569',
          lineHeight: '1.6'
        }}>
          <h3 style={{ fontSize: '15px', color: '#132444', fontWeight: 'bold', marginTop: 0, marginBottom: '10px' }}>
            Haftalık Kaptan Tercihleri
          </h3>

          <div style={{ marginBottom: '12px' }}>
            <h4 style={{ fontSize: '14px', color: '#132444', fontWeight: 'bold', margin: '0 0 4px 0' }}>
              rozet: "K" Kaptan Tercihi – Victor Osimhen
            </h4>
            Gaziantep FK'da maçtan bir gün önce olağanüstü seçimli genel kurulun ikinci toplantısının yapılma ihtimali, takımın hazırlık sürecine ilişkin belirsizlik oluşturuyor. Osimhen ise uzun süren sakatlığının ardından kendini yeniden göstermek isteyebilir. Takımlar arasındaki güç dengelerini ve oyuncunun skor üretme potansiyelini de göz önünde bulundurarak ilk kaptan tercihimiz Victor Osimhen.
          </div>

          <div style={{ marginBottom: '12px' }}>
            <h4 style={{ fontSize: '14px', color: '#132444', fontWeight: 'bold', margin: '0 0 4px 0' }}>
              rozet: "Y" Yardımcı Kaptan Tercihi – Coulibaly
            </h4>
            Büyük bir değişim sürecinden geçen Eyüpspor ile karşılaşacak Samsunspor'un skor katkısı yüksek kanat oyuncusu Coulibaly, yardımcı kaptan tercihimiz. Hücumdaki katkısı ve oyun içi fiyatıyla farklı bütçelere uygun bir alternatif olarak değerlendirilebilir.
          </div>

          <div>
            <h4 style={{ fontSize: '14px', color: '#132444', fontWeight: 'bold', margin: '0 0 4px 0' }}>
              rozet: "F" FF-VİA Kaptan Tercihi
            </h4>
            FF-VİA'nın haftalık kaptan tercihi değerlendirmesi, kupa maçlarının ardından bu bölümde yer alacaktır. Beklenen gol (xG), beklenen asist (xA) ve diğer analiz verileri karşılaştırılarak sistemin öne çıkardığı oyuncu, diğer iki kaptan tercihimizle birlikte değerlendirilecektir.
          </div>
        </div>

        {/* 17. HAFTA DEĞERLENDİRMESİ */}
        <div style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '8px',
          padding: '14px',
          marginTop: '8px',
          marginBottom: '18px',
          fontSize: '14px',
          color: '#475569',
          lineHeight: '1.6'
        }}>
          <h3 style={{ fontSize: '15px', color: '#132444', fontWeight: 'bold', marginTop: 0, marginBottom: '8px' }}>
            17. Hafta Değerlendirmesi
          </h3>
          {HAFTALIK_DEGERLENDIRMELER[0].metin}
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
          <span style={{ fontSize: '14px', color: '#334155', fontWeight: 500 }}>
            Tüyolara Göre Kadronu Kur →
          </span>
          <Link href="/kadronu-dene" style={{
            padding: '6px 14px',
            backgroundColor: '#fffbeb',
            color: '#b45309',
            border: '1px solid #f59e0b',
            borderRadius: '6px',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: 600,
            whiteSpace: 'nowrap'
          }}>
            Kadrom
          </Link>
        </div>

        {/* GENEL SEO REHBERİ */}
        <div style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #cbd5e1',
          borderRadius: '8px',
          padding: '18px',
          color: '#1e293b',
          fontSize: '14px',
          fontWeight: '500',
          lineHeight: '1.65',
          marginTop: '24px',
          marginBottom: '20px'
        }}>
          <h3 style={{ fontSize: '15px', color: '#132444', fontWeight: 'bold', marginBottom: '12px', marginTop: 0 }}>
            Fantezi Lig Tüyo ve Eksik Analiz Rehberi
          </h3>

          <p style={{ margin: '0 0 12px 0' }}>
            Haftalık oyuncu önerilerimizi hazırlarken takımların fikstürünü, iç saha ve deplasman performanslarını, oyuncuların son maçlardaki performanslarını ve sakatlık-ceza durumlarını birlikte değerlendiriyoruz. Kaptan tercihlerimizi belirlerken maç eşleşmelerini ve oyuncuların skor katkısı potansiyelini de dikkate alıyoruz. Yoğun fikstürlerde Avrupa maçlarını ve olası rotasyonları göz önünde bulunduruyoruz.
          </p>

          <p style={{ margin: '0 0 12px 0' }}>
            'Eksik Listesi' bölümünden oynama ihtimali bulunmayan futbolcuları takip edebilir, 'En İyiler' ve 'Gol & Asist' sayfalarından oyuncuların performanslarını karşılaştırabilirsiniz. Önerilerimizde oyun içi futbolcu fiyatlarını da dikkate alarak farklı bütçelere uygun alternatifler sunuyoruz.
          </p>

          <p style={{ margin: 0 }}>
            Kaptan seçiminizi ve kadro tercihlerinizi kesinleştirmeden önce maç öncesi kadro haberlerini ve son güncellemeleri kontrol etmenizi öneririz.
          </p>
        </div>

        {/* ÖNCEKİ HAFTALARIN DEĞERLENDİRMELERİ */}
        <div style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '24px',
          color: '#475569',
          fontSize: '14px',
          lineHeight: '1.65'
        }}>
          <h3 style={{
            fontSize: '15px',
            color: '#132444',
            fontWeight: 'bold',
            marginTop: 0,
            marginBottom: '14px'
          }}>
            Önceki Haftaların Değerlendirmeleri
          </h3>

          {HAFTALIK_DEGERLENDIRMELER.slice(1).map((item) => (
            <div key={item.hafta} style={{ marginBottom: '14px' }}>
              <h4 style={{
                fontSize: '15px',
                color: '#334155',
                fontWeight: 'bold',
                margin: '0 0 5px 0'
              }}>
                {item.hafta} Düşünceleri
              </h4>
              <p style={{ margin: 0 }}>
                {item.metin}
              </p>
            </div>
          ))}
        </div>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
