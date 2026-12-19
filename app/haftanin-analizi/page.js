'use client';
import { useState } from 'react';
import { Navbar, Header, Footer, BAŞLIK_FONTU, ICERIK_FONTU } from '../utils';
import Link from 'next/link';
import ScrollToTop from '../ScrollToTop';

// 📊 YENİ ÖZGÜN VE ESNEK OYUNCU ÖNERİLERİ HAVUZU (Takım ve Fiyat Bilgisiyle)
const REHBER_DATA = {
  "Kaleci": [
    { isim: "Onana Ⓚ", takim: "Trabzonspor", fiyat: "5M" },
    { isim: "Zafer", takim: "Rizespor", fiyat: "4M" },
    { isim: "Okan", takim: "Samsunspor", fiyat: "4.5M" },
    { isim: "Uğurcan", takim: "Galatasaray", fiyat: "5.5M" }
  ],
  "Defans": [
    { isim: "Tomasson Ⓚ", takim: "Samsunspor", fiyat: "4.5M" },
    { isim: "Pina", takim: "Trabzonspor", fiyat: "5M" },
    { isim: "Mithat", takim: "Rizespor", fiyat: "4.5M" },
    { isim: "Sallai", takim: "Galatasaray", fiyat: "5M" },
    { isim: "Abdülkerim", takim: "Galatasaray", fiyat: "5.5M" },
    { isim: "Ariss", takim: "Rizespor", fiyat: "4.5M" },
    { isim: "Savic", takim: "Trabzonspor", fiyat: "4.5M" },
    { isim: "Saba", takim: "Başakşehir", fiyat: "4M" }
  ],
  "Orta Saha": [
    { isim: "Coulibaly Ⓚ", takim: "Samsunspor", fiyat: "4.5M" },
    { isim: "Sekongo", takim: "Samsunspor", fiyat: "5.5M" },
    { isim: "Salah", takim: "Trabzonspor", fiyat: "12M" },
    { isim: "Orkun", takim: "Beşiktaş", fiyat: "9M" },
    { isim: "Muçi", takim: "Trabzonspor", fiyat: "8M" },
    { isim: "Kzyridis", takim: "Çorum FK", fiyat: "5.5M" },
    { isim: "Laci", takim: "Rizespor", fiyat: "6M" },
    { isim: "Barış", takim: "Galatasaray", fiyat: "8.5M" }
  ],
  "Forvet": [
    { isim: "Bayo", takim: "Samsunspor", fiyat: "6.5M" },
    { isim: "Borrelli Ⓚ", takim: "Rizespor", fiyat: "5M" },
    { isim: "Dju", takim: "Trabzonspor", fiyat: "9.5M" },
    { isim: "Osimhen", takim: "Galatasaray", fiyat: "12M" },
    { isim: "Shomurodov", takim: "Başakşehir", fiyat: "7.5M" }
  ]
};

// 📝 ADSENSE DOSTU TABLO ALTI ANALİZ METİNLERİ
const REHBER_ANALIZLERI = {
  "Kaleci": <>Haftalık kaleci performans analizlerinde; o haftaki rakipleri, kurtarış yüzdeleri ve takımların savunma direnci çok önemlidir. <strong>Erzurumspor'un ev sahibi olmasına rağmen Trabzonspor karşısında fazla pozisyon bulamayacağını düşünüyoruz hücum istatistiklerine bakınca, o yüzden Onana ilk tercihimiz.</strong> Rakiplerine karşı kuvvetli gördüğümüz ekiplerin kalecileri ile seçimleri tamamladık.</>,
  
  "Defans": <>Defans oyuncusu seçimlerinde hem gol yememe (clean sheet) potansiyeli yüksek takımlara hem hücuma katkı sağlayan beklere hem de duran toptan goller atan stoperlere yönelmek puanınızı çoğaltacaktır. On yedinci hafta eşleşmelerine göre yaptığımız analizlerde öne çıkan isimleri sizin için derledik. <strong>Favori gördüğümüz takımların hücuma katkı sağlayan beklerine öncelik verdik. Yanlarına takımlarının gol yeme ihtimali düşük ve duran toptan kafa tehdidi olan stoperleri ekledik. Sakatlıkları ana sayfadan ve sosyal medya hesaplarımızdan takip edip kadronuzu güncelleyebilirsiniz.</strong> Konyaspor'dan defans hattını kurmak isteyenlere Andzouana eklemesini tavsiye ederiz. </>,
  
  "Orta Saha": <><strong>Samsunspor ve Trabzonspor'dan maçın hızını arttıran oyuncuları, Beşiktaş ve Rize'den oyun kurucu - uzaktan şut tehdidi olan oyuncuları tercih ettik.</strong> Yanlarına oynadığı futbolu beğendiğimiz ve istatistiklerine bakarak etkili olabileceğine inandığımız orta alan oyuncularını ekledik.</>,
  
  "Forvet": <><strong>Yayda uygun pozisyonlarda topla buluşturulabilirse Shomurodov'un skor bulacağını düşünüyoruz. Oyun gücüyle Gençlerbirliği'ne karşı en az iki gol atmasını beklediğimiz Rizespor'da gelişmeler takip edilmeli Ali Sowe veya Borrelli seçimi ona göre yapılmalı.</strong> Fenerbahçe - Amed SF maçı gollü geçebilir ancak şimdilik Süper Kupa maçları ve transfer dönemini izleyelim. Takımların rotasyonlarının dikkatle takip edilmesi gerekir. Kadro kaydetme saatine kadar güncel futbol haberlerini kontrol etmeye devam ediyoruz.</>
};

export default function HaftaninAnaliziSayfasi() {
  const [onerilenOyuncular] = useState(REHBER_DATA);

  const renderMevkiTablosu = (mName, liste, emoji, uniqueKey) => (
    <div key={uniqueKey} style={{ marginBottom: '25px' }}>
      <div style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        <div style={{ backgroundColor: '#f8fafc', padding: '8px 12px', fontWeight: 'bold', color: '#132444', borderBottom: '2px solid #e2e8f0', fontSize: '0.95rem' }}>{emoji} {mName} Önerileri</div>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '12px', backgroundColor: '#ffffff' }}>
          <tbody>
            {liste.map((v, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '10px 12px', fontWeight: 'bold', color: '#64748b', width: '25px', textAlign: 'center', fontSize: '13px' }}>{i+1}</td>
                <td style={{ padding: '10px 12px' }}>
                  <div style={{ fontWeight: '700', color: '#334155', fontSize: '14px', letterSpacing: '-0.2px' }}>{v.isim}</div>
                  <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '1px' }}>{v.takim}</div>
                </td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: '800', color: '#132444', fontSize: '1.05rem', paddingRight: '20px' }}>{v.fiyat}</td>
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
          fontSize: '12px',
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

{/* STANDART BOŞLUKLU BAŞLIK BLOKU */}
<div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '16px' }}>
  <h1 style={{ fontSize: '1.0rem', color: '#1e293b', fontWeight: 'bold', fontFamily: BAŞLIK_FONTU, margin: 0 }}>
    Fantezi Lig Kaptan Önerileri Kadro Tüyoları
  </h1>
</div>

{/* YENİ EKLENEN STANDART YEŞİL KUTU */}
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
  <strong>Kadro Strateji Notu:</strong> Haftalık fantezi lig mücadelelerinde fark yaratabilecek oyuncu önerileri, kaptan seçimleri, bütçe dostu alternatifler oyun içi futbolcu fiyatlarıyla birlikte pozisyonlarına göre güncellenmektedir. Oyuncuların yanındaki Ⓚ işareti, eğer o mevkiden kaptan seçme düşünceniz varsa tavsiye niteliğindedir. Son güncelleme: 19.12.2026 16:05
</div>


        <h2 style={{ 
          fontSize: '0.85rem', color: '#64748b', marginBottom: '12px', marginTop: '14px',
          fontFamily: ICERIK_FONTU, fontWeight: 'bold', 
          letterSpacing: '0.5px', textAlign: 'left', width: '100%' 
        }}>
          Fantezi Lig On Yedinci Hafta Kadronuz İçin Oyuncu Önerileri ve Kaptan Seçimi
        </h2>

        {/* 🧤 KALECİLER BÖLÜMÜ */}
        {renderMevkiTablosu("Kaleci", onerilenOyuncular["Kaleci"], "🧤", "t_k")}

        {/* 🛡️ DEFANSLAR BÖLÜMÜ */}
        {renderMevkiTablosu("Defans", onerilenOyuncular["Defans"], "🛡️", "t_d")}

        {/* 🎯 ORTA SAHALAR BÖLÜMÜ */}
        {renderMevkiTablosu("Orta Saha", onerilenOyuncular["Orta Saha"], "🎯", "t_o")}

        {/* ⚽ FORVETLER BÖLÜMÜ */}
        {renderMevkiTablosu("Forvet", onerilenOyuncular["Forvet"], "⚽", "t_f")}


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
    Tüyolara Göre Kadronu Kur →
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

        {/* 3. 🎯 KISA SEO METNİ */}
        <div style={{
          padding: '12px 14px',
          backgroundColor: '#f8fafc',
          borderRadius: '6px',
          border: '1px solid #e2e8f0',
          marginTop: '24px',
          marginBottom: '12px',
          fontSize: '0.85rem',
          lineHeight: '1.5',
          color: '#475569',
          fontFamily: ICERIK_FONTU
        }}>
          <strong>Fantezi Futbol Tüyoları:</strong> <strong>17. haftanın düşünceleri:</strong> Başkanı istifa eden Gaziantep FK karşısında lider Galatasaray, topla oynama yüzdesi yüksek olup bu maçta da Gençlerbirliği'ne karşı oyunu kontrol etmesini beklediğimiz Rizespor ve deplasmanda olmalarına rağmen ligin hücum istatistikleri düşük takımlarıyla karşılaşacak Samsunspor, Trabzospor, Başakşehir önde gördüğümüz takımlar. Transfer sezonu dikkatle takip edilmeli, Süper Kupa maçları rotasyonları da belirleyici olabilir. <strong>16. haftanın düşünceleri:</strong> Mütevazi kadrosu ile ligde yarışan Alanyaspor'u ağırlayacak olan Galatasaray'dan oyuncu alınabilir. Haftanın en net favorilerinden, lig sonuncusu Eyüpspor'u konuk edecek Konyaspor'dan üç oyuncu kesinlikle seçilmeli. Pozisyon tercihinize göre Bahadır, Masuaku, Andzouana, Emir, Deniz, Muleka ve Enis arasından seçimler yapabilirsiniz. Dompe ve Baniya takımla çalışmalara başladı. Emre Belözoğlu teknik direktör olarak birkaç hafta önce çalıştırdığı Kasımpaşa deplasmanına favori olarak gidiyor Fenerbahçe ile. Vedat ve Greenwood seçimleri yapılabilir. Trabzonspor ise maddi sorunlarını çözmeye çalışan Kocaelispor'u ağırlıyor. Selçuk İnan idaresindeki oyuncular sahaya sorunlarını şu ana kadar yansıtmasa da bu durum bir noktada değişebilir ki bu hafta Selçuk İnan cezası nedeniyle kulübede olamayacak. Salah, son haberlere göre Kocaelispor maçında olmayacak sakatlığı nedeniyle. Başakşehir ise evinde Erzurumspor'a karşı favori, gol yeme sorununu bu hafta çözer diyenler bek oyuncularını tercih edebilir. <strong>15. haftanın düşünceleri:</strong> Galatasaray haftanın en favori takımı, doğal olarak 3 oyuncu seçimi yapılabilir ama Avrupa maçları sonrası rotasyonlara dikkat. Kocaelispor'a savunmada güvenmeye devam ediyoruz. Çıkış arayan Gaziantep FK karşısında Beşiktaş gol bulacaktır ama kalesini kapatabilir mi soru işareti. Göztepe'nin kendi sahasında Konyaspor'a gol ve goller atabileceğini düşünüyoruz. Zor maçlardan olduğu gibi bu derbiden de uzak durmakta fayda var, yine de yapay zekaya hazırlattığımız, 15. hafta bazında istatiksel veri/beklentilere göre Vedat ve Greenwood'u önerilerimize yazdık. Başka oyuncu almak isteyenler, kontralarda etkili olabilecek süperstar Salah'ı deneyebilir. <strong>14. haftanın düşünceleri:</strong> Rakiplerine karşı oyun güçleriyle öne çıkan; bu haftanın gol yemez takımı Kocaelispor, atar takımı Trabzonspor olarak görünüyor. İç saha avantajlarıyla Galatasaray, Amed SF ve Beşiktaş değerlendirilmeli. Osimhen ve Dju takip edilmeli. Gençlerbirliği'ne güvenip oyuncu almak isteyenler Mendes, Traore, Gouveia, İrfan Can arasından seçim yapabilir.
        </div>

        {/* 4. 📝 GENEL ANALİZ KUTUSU (UZUN SEO REHBERİ) */}
        <div style={{ backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '18px', color: '#1e293b', fontSize: '13.5px', fontWeight: '500', lineHeight: '1.65', marginBottom: '25px', marginTop: '0px' }}>
          <h3 style={{ fontSize: '1.15rem', color: '#132444', fontWeight: 'bold', marginBottom: '12px', marginTop: '0' }}>Fantezi Lig Tüyo ve Eksik Analiz Rehberi</h3>
          
          <p style={{ margin: '0 0 12px 0' }}>
            Haftalık oyuncu önerilerimizi hazırlarken takımların fikstürünü, iç saha ve deplasman performanslarını, oyuncuların son maçlardaki performanslarını ve sakatlık-ceza durumlarını birlikte değerlendiriyoruz. Yoğun fikstürlerde Avrupa maçlarını ve olası rotasyonları da göz önünde bulunduruyoruz.
          </p>

          <p style={{ margin: '0 0 12px 0' }}>
            Eksik Listesi bölümünden oynama ihtimali bulunmayan futbolcuları takip edebilir, En İyiler ve Gol & Asist sayfalarından oyuncuların performanslarını karşılaştırabilirsiniz. Önerilerimizde oyun içi futbolcu fiyatlarını da dikkate alarak farklı bütçelere uygun alternatifler sunuyoruz.
          </p>

          <p style={{ margin: '0' }}>
            Kadro tercihinizi kesinleştirmeden önce maç öncesi kadro haberlerini ve son güncellemeleri kontrol etmenizi öneririz.
          </p>
        </div>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
