'use client';
import { useState } from 'react';
import { Navbar, Header, Footer, BAŞLIK_FONTU, ICERIK_FONTU } from '../utils';
import Link from 'next/link';
import ScrollToTop from '../ScrollToTop';

// 🏆 1. VERİ HAVUZU: GEÇEN HAFTANIN EN İYİLERİ
const GEÇEN_HAFTA_DATA = {
  "Kaleciler": [
    { oyuncu: "Emre", takim: "Eyüpspor", puan: 10 },
    { oyuncu: "Muhammed", takim: "Başakşehir", puan: 10 },
    { oyuncu: "İrfan", takim: "Gençlerbirliği", puan: 8 }
  ],
  "Defanslar": [
    { oyuncu: "Pina", takim: "Trabzonspor", puan: 12 },
    { oyuncu: "Masuaku", takim: "Konyaspor", puan: 12 },
    { oyuncu: "Gerxhaliu", takim: "Erzurumspor", puan: 9 }
  ],
  "Orta Sahalar": [
    { oyuncu: "Miretti", takim: "Beşiktaş", puan: 19 },
    { oyuncu: "Barış", takim: "Galatasaray", puan: 15 },
    { oyuncu: "Emrecan", takim: "Rizespor", puan: 11 }
  ],
  "Forvetler": [
    { oyuncu: "Oh", takim: "Beşiktaş", puan: 14 },
    { oyuncu: "Bayo", takim: "Samsunspor", puan: 11 },
    { oyuncu: "Aye", takim: "Kocaelispor", puan: 9 }
  ]
};

// 📊 2. VERİ HAVUZU: TOPLAM OYUNCU PUANLARI
const GENEL_TOPLAM_DATA = {
  "Kaleciler": [
    { oyuncu: "Onana", takim: "Trabzonspor", puan: 93 },
    { oyuncu: "Ederson", takim: "Fenerbahçe", puan: 70 },
    { oyuncu: "Serhat", takim: "Kocaelispor", puan: 69 }
  ],
  "Defanslar": [
    { oyuncu: "Pina", takim: "Trabzonspor", puan: 88 },
    { oyuncu: "Skriniar", takim: "Fenerbahçe", puan: 73 },
    { oyuncu: "Winck", takim: "Kasımpaşa", puan: 72 }
  ],
  "Orta Sahalar": [
    { oyuncu: "Salah", takim: "Trabzonspor", puan: 117 },
    { oyuncu: "Greenwood", takim: "Fenerbahçe", puan: 98 },
    { oyuncu: "Berkan", takim: "Kocaelispor", puan: 85 }
  ],
  "Forvetler": [
    { oyuncu: "Orban", takim: "Amed SF", puan: 100 },
    { oyuncu: "Vlahovic", takim: "Beşiktaş", puan: 88 },
    { oyuncu: "Benedyczak", takim: "Kasımpaşa", puan: 86 }
  ]
};

export default function HaftaninYildizlariSayfasi() {
  const [haftalikYildizlar] = useState(GEÇEN_HAFTA_DATA);
  const [genelYildizlar] = useState(GENEL_TOPLAM_DATA);

  const renderMevki = (mName, liste, emoji, uniqueKey) => (
    <div key={uniqueKey} style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden', marginBottom: '15px' }}>
      <div style={{ backgroundColor: '#f8fafc', padding: '8px 12px', fontWeight: 'bold', color: '#132444', borderBottom: '2px solid #e2e8f0', fontSize: '0.95rem' }}>{emoji} {mName}</div>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '12px', backgroundColor: '#ffffff' }}>
        <tbody>
          {liste.map((v, i) => (
            <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
              <td style={{ padding: '10px 12px', fontWeight: 'bold', color: '#64748b', width: '25px', textAlign: 'center', fontSize: '13px' }}>{i+1}</td>
              <td style={{ padding: '10px 12px' }}>
                <div style={{ fontWeight: '700', color: '#334155', fontSize: '14px', letterSpacing: '-0.2px' }}>{v.oyuncu}</div>
                <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '1px' }}>{v.takim}</div>
              </td>
              <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: '800', color: '#132444', fontSize: '1.05rem', paddingRight: '20px' }}>{v.puan} P</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div style={{ padding: '10px', backgroundColor: '#ffffff', minHeight: '100vh', fontFamily: ICERIK_FONTU }}>
      <Header altBaslik="" />

      <div className="w-full mx-auto max-w-[650px] lg:max-w-[1024px]" style={{ fontFamily: ICERIK_FONTU }}>
        <Navbar aktifSayfa="yildiz" />

{/* STANDART BOŞLUKLU BAŞLIK BLOKU */}
<div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '16px' }}>
  <h1 style={{ fontSize: '1.0rem', color: '#1e293b', fontWeight: 'bold', fontFamily: BAŞLIK_FONTU, margin: 0 }}>
    Fantezi Lig Haftalık ve Toplam Puanlar
  </h1>
</div>

{/* STANDART YEŞİL BİLGİLENDİRME KUTUSU */}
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
  <strong>Veri Güncelleme Notu:</strong> Fantezi lig haftalık ve toplam en çok puan kazananlar tablolarımız, maçlardan sonra puanlar kesinleşince ve hafta bitiminde resmi bilgilendirmeler doğrultusunda düzenli olarak işlenmektedir, bu süreçte sıralamalar değişebilir. Bu veriler ışığında hem haftalık çıkış yakalayan sürpriz isimleri hem de sezon boyunca istikrarını koruyan güvenilir oyuncuları tek ekranda karşılaştırabilirsiniz. Son güncelleme: 07.12.2026 17:23
</div>


        {/* 🏆 1. SET: GEÇEN HAFTANIN EN İYİLERİ */}
        <h2 style={{ fontSize: '0.95rem', color: '#132444', marginBottom: '8px', fontFamily: ICERIK_FONTU, fontWeight: 'bold', borderLeft: '4px solid #f59e0b', paddingLeft: '8px' }}>
          🏆 Geçen Haftanın En İyileri
        </h2>

        {renderMevki("Kaleciler", haftalikYildizlar["Kaleciler"], "🧤", "k1")}
        {renderMevki("Defanslar", haftalikYildizlar["Defanslar"], "🛡️", "d1")}
        {renderMevki("Orta Sahalar", haftalikYildizlar["Orta Sahalar"], "🎯", "o1")}
        {renderMevki("Forvetler", haftalikYildizlar["Forvetler"], "⚽", "f1")}

        {/* ✍️ HAFTALIK FORVETLER ALTINA EKLENEN YAZI ALANI (Organik SEO Formatı) */}
        <div style={{
          padding: '12px 14px',
          backgroundColor: '#f8fafc',
          borderRadius: '8px',
          border: '1px solid #e2e8f0',
          marginTop: '-5px',
          marginBottom: '15px',
          fontSize: '12.5px',
          lineHeight: '1.6',
          color: '#334155',
          fontFamily: ICERIK_FONTU
        }}>
          🎯 13. haftanın en iyi beş oyuncusundan dördü, 'Tüyolar' sekmesindeki analizlerimizde yer buldu. <strong>Greenwood, Coulibaly, Skriniar ve Orban</strong> seçeneklerimizi değerlendiren fantezi futbol severler kritik puanlar kazandı. Kaleci tercihlerimiz <strong>Serhat ve Ederson</strong> ile savunmada güvendiğimiz <strong>Skriniar, Dijksteel, Archie</strong> haftayı gol yemeden kapatırken, forvet hattındaki diğer seçimlerimizden <strong>Bayo</strong> görevini başarıyla tamamladı. Orta sahada iş yapar dediğimiz diğer oyunculardan <strong>Oğuz, Skov Olsen, Dia Saba, Sekongo</strong> katkılarını yaparak yine zirve yarışında fark yaratmamıza yardımcı oldular. On üçüncü haftayı geride bırakırken, on dördüncü hafta için güncel kadro analizleri ve önerileri sistemimizde aktif olarak yayınlanmaya devam edecektir.
        </div>

        {/* 📊 2. SET: TOPLAM OYUNCU PUANLARI */}
        <h2 style={{ fontSize: '0.95rem', color: '#132444', marginBottom: '8px', fontFamily: ICERIK_FONTU, fontWeight: 'bold', borderLeft: '4px solid #10b981', paddingLeft: '8px' }}>
          📊 Toplam Oyuncu Puanları
        </h2>

        {renderMevki("Kaleciler", genelYildizlar["Kaleciler"], "🧤", "k2")}
        {renderMevki("Defanslar", genelYildizlar["Defanslar"], "🛡️", "d2")}
        {renderMevki("Orta Sahalar", genelYildizlar["Orta Sahalar"], "🎯", "o2")}
        {renderMevki("Forvetler", genelYildizlar["Forvetler"], "⚽", "f2")}

        {/* ✍️ GENEL FORVETLER ALTINA EKLENEN YAZI ALANI (Organik SEO Formatı) */}
        <div style={{
          padding: '12px 14px',
          backgroundColor: '#f8fafc',
          borderRadius: '8px',
          border: '1px solid #e2e8f0',
          marginTop: '-5px',
          marginBottom: '15px',
          fontSize: '12.5px',
          lineHeight: '1.6',
          color: '#334155',
          fontFamily: ICERIK_FONTU
        }}>
          <strong>13. hafta sonunda</strong> Salah, puanlarına asist katarak en yüksek puan toplayan oyuncu konumunda ve orta sahadaki liderliğini bu hafta da koruyor. Greenwood ise Berkan'ı geride bırakıp ikinci oldu. En iyi forvetler sıralamasına Orban zirvede yer almaya devam ederken Vlahovic, Shomurodov'u geride bırakıp 3.lüğe yükseldi. Kaleci tablosunda değişiklik yok ilk üçte. Kaleciler bölümünde, yüksek kurtarış yüzdelerine sahip eldivenlerin performansları puan tablosuna da doğrudan yansırken, savunma hattında Skriniar ikinciliğe yükseldi. Genel toplam tabloları sezon başından bu yana istikrarını koruyan en güvenilir kaptan adaylarını belirlemeniz için büyük önem taşır. Sitemizin diğer sekmelerindeki haberler ve oyuncu durumları ile buradaki genel istatistikleri harmanlayarak fantezi futbol kadrolarınızı doğru verilere dayalı olarak iyileştirebilirsiniz. Maç sonları ve hafta bitiminde, resmi fantezi lig uygulamasında açıklanan puanlar ile güncellenen tablolarımızda bu süreçte sıralama değişiklikleri olabilir.
        </div>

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
    En İyilerle Kadronu Oluştur →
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




        {/* 3. 🎯 SEO METNİ EN ALTA ALINDI */}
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
          <strong>Fantezi Lig En İyiler Analizi:</strong> Süper Lig'de geride kalan haftanın en yüksek performans ve skor katkısı gösteren oyuncuları ile mevkilerine göre dağılımları bu sayfada listelenmektedir. Kaleci, defans, orta saha ve forvet oyuncularının topladığı haftalık puanların yanı sıra genel toplamdaki en başarılı isimleri inceleyebilir, fantezi futbol kadrolarınızı bu istatistikler doğrultusunda oluşturabilirsiniz. En yüksek puanı toplayan oyuncuları tek bir kadroda buluşturmak bütçe sınırı nedeniyle her zaman mümkün olmayabileceğinden, en iyiler tablosundaki istikrarlı yıldızları kadronuzda tutup kalan bütçeyi fiyat-performans oranı yüksek yükselen isimlere ayırmak uzun vadede en dengeli stratejiyi sunar. Dönemsel form grafiklerini yakalamak adına güncel <strong>Blog</strong> analizlerimizi de takip listenize ekleyebilirsiniz.
        </div>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
