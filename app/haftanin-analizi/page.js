'use client';
import { useState } from 'react';
import { Navbar, Header, Footer, BAŞLIK_FONTU, ICERIK_FONTU } from '../utils';
import Link from 'next/link';
import ScrollToTop from '../ScrollToTop';

// 📊 YENİ ÖZGÜN VE ESNEK OYUNCU ÖNERİLERİ HAVUZU (Takım ve Fiyat Bilgisiyle)
const REHBER_DATA = {
  "Kaleci": [
    { isim: "Serhat Ⓚ", takim: "Kocaelispor", fiyat: "4M" },
    { isim: "Lafont", takim: "Amed SF", fiyat: "4M" },
    { isim: "Uğurcan", takim: "Galatasaray", fiyat: "5.5M" },
    { isim: "Nübel", takim: "Beşiktaş", fiyat: "5M" }
  ],
  "Defans": [
    { isim: "Maglica Ⓚ", takim: "Kocaelispor", fiyat: "4.5M" },
    { isim: "Dijksteel", takim: "Kocaelispor", fiyat: "4.5M" },
    { isim: "Abdülkerim", takim: "Galatasaray", fiyat: "5.5M" },
    { isim: "Davinson", takim: "Galatasaray", fiyat: "5.5M" },
    { isim: "Murillo", takim: "Beşiktaş", fiyat: "5M" },
    { isim: "Archie", takim: "Fenerbahçe", fiyat: "5M" },
    { isim: "Winck", takim: "Kasımpaşa", fiyat: "4.5M" },
    { isim: "Pina", takim: "Trabzonspor", fiyat: "5M" }
  ],
  "Orta Saha": [
    { isim: "Salah Ⓚ", takim: "Trabzonspor", fiyat: "12M" },
    { isim: "Muçi", takim: "Trabzonspor", fiyat: "8M" },
    { isim: "Dia Saba", takim: "Amed SF", fiyat: "5.5M" },
    { isim: "Berkan", takim: "Kocaelispor", fiyat: "4.5M" },
    { isim: "Dompe", takim: "Konyaspor", fiyat: "5M" },
    { isim: "Greenwood", takim: "Fenerbahçe", fiyat: "11M" },
    { isim: "Trossard", takim: "Beşiktaş", fiyat: "9.5M" },
    { isim: "Orkun", takim: "Beşiktaş", fiyat: "9M" }
  ],
  "Forvet": [
    { isim: "Orban Ⓚ", takim: "Amed SF", fiyat: "6M" },
    { isim: "Vlahovic", takim: "Beşiktaş", fiyat: "10M" },
    { isim: "Onuachu", takim: "Trabzonspor", fiyat: "10.5M" },
    { isim: "Muleka", takim: "Konyaspor", fiyat: "5.5M" },
    { isim: "Juan", takim: "Göztepe", fiyat: "6.5M" }
  ]
};

// 📝 ADSENSE DOSTU TABLO ALTI ANALİZ METİNLERİ
const REHBER_ANALIZLERI = {
  "Kaleci": <>Haftalık kaleci performans analizlerinde; o haftaki rakipleri, kurtarış yüzdeleri ve takımların savunma direnci çok önemlidir. <strong>Güçlü savunma takımı Kocaelispor ile favori ev sahiplerinden almak mantıklı bu hafta kaleciyi. Kocaelispor'da maddi sorunlar olduğu söylense de takıma bu hafta da güvendik, tercihlerimiz dışında seçmek isteyenler İrfan Can'a yönelebilir.</strong> Rakiplerine karşı kuvvetli gördüğümüz ekipler ile seçimleri tamamladık.</>,
  
  "Defans": <>Defans oyuncusu seçimlerinde hem gol yememe (clean sheet) potansiyeli yüksek takımlara hem hücuma katkı sağlayan beklere hem de duran toptan goller atan stoperlere yönelmek puanınızı katlayacaktır. On dördüncü hafta eşleşmelerine göre yaptığımız analizlerde öne çıkan isimleri sizin için derledik. <strong>Gol yemez Dijksteel ve Maglica, duran toplarda kafa golleri için Galatasaray'ın stoperleri öne çıkıyor. Anlık sakatlıkları ana sayfadan ve sosyal medya hesaplarımızdan takip edip kadronuzu güncelleyebilirsiniz.</strong> Archie yerine Levent oynar mı takip etmek lazım.</>,
  
  "Orta Saha": <><strong>Salah ve Muçi bu hafta karşılaşacakları takımın savunma yönü düşünüldüğünde kesinlikle yazılmalı, hatta kaptan seçimini bunlardan yapabilirsiniz.</strong> Yanlarına beğendiğimiz ve etkili olabileceğine inandığımız orta alan oyuncularını ekledik.</>,
  
  "Forvet": <><strong>Favori gördüklerimizi öne koyduk, farklı tercih yapmak isteyenlere Benedyczak ve Pedro Mendes deriz.</strong> Osimhen ve Dju ilk 11 başlamayacaklar gibi son gelişmelere göre. Formda gördüğümüz hücumcularla listemize devam ettik. Avrupa maçlarından dolayı rotasyonların dikkatle takip edilmesi gerekir. Kadro kaydetme saatine kadar güncel futbol haberlerini kontrol etmeye devam ediyoruz.</>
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
  <strong>Kadro Strateji Notu:</strong> Haftalık fantezi lig mücadelelerinde fark yaratacak oyuncu önerileri, kaptan seçimleri, bütçe dostu alternatifler oyun içi futbolcu fiyatlarıyla birlikte pozisyonlarına göre güncellenmektedir.
</div>


        <h2 style={{ 
          fontSize: '0.85rem', color: '#64748b', marginBottom: '12px', marginTop: '14px',
          fontFamily: ICERIK_FONTU, fontWeight: 'bold', 
          letterSpacing: '0.5px', textAlign: 'left', width: '100%' 
        }}>
          Fantezi Lig On Dördüncü Hafta Kadronuz İçin Oyuncu Önerileri ve Kaptan Seçimi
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
          <strong>Fantezi Futbol Tüyoları:</strong> <strong>14. haftanın düşünceleri:</strong> Rakiplerine karşı oyun güçleriyle öne çıkan; bu haftanın gol yemez takımı Kocaelispor, atar takımı Trabzonspor olarak görünüyor. İç saha avantajlarıyla Galatasaray, Amed SF ve Beşiktaş değerlendirilmeli. Osimhen ve Dju takip edilmeli. Gençlerbirliği'ne güvenip oyuncu almak isteyenler Mendes, Traore, Gouveia, İrfan Can arasından seçim yapabilir.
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
