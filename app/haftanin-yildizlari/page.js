'use client';
import { useState } from 'react';
import { Navbar, Header, Footer, BAŞLIK_FONTU, ICERIK_FONTU } from '../utils';
import Link from 'next/link';
import ScrollToTop from '../ScrollToTop';

// 🏆 1. VERİ HAVUZU: GEÇEN HAFTANIN EN İYİLERİ
const GEÇEN_HAFTA_DATA = {
  "Kaleciler": [
    { oyuncu: "Serhat", takim: "Kocaelispor", puan: 10 },
    { oyuncu: "Gianniotis", takim: "Kasımpaşa", puan: 10 },
    { oyuncu: "Ederson", takim: "Fenerbahçe", puan: 10 }
  ],
  "Defanslar": [
    { oyuncu: "Abena", takim: "Gaziantep FK", puan: 11 },
    { oyuncu: "Uğur", takim: "Kocaelispor", puan: 8 },
    { oyuncu: "Baniya", takim: "Konyaspor", puan: 8 }
  ],
  "Orta Sahalar": [
    { oyuncu: "Dia Saba", takim: "Amed SF", puan: 14 },
    { oyuncu: "Melih", takim: "Konyaspor", puan: 11 },
    { oyuncu: "Sousa", takim: "Samsunspor", puan: 11 }
  ],
  "Forvetler": [
    { oyuncu: "Orban", takim: "Amed SF", puan: 12 },
    { oyuncu: "Vlahovic", takim: "Beşiktaş", puan: 12 },
    { oyuncu: "Koita", takim: "Gençlerbirliği", puan: 7 }
  ]
};

// 📊 2. VERİ HAVUZU: TOPLAM OYUNCU PUANLARI
const GENEL_TOPLAM_DATA = {
  "Kaleciler": [
    { oyuncu: "Onana", takim: "Trabzonspor", puan: 104 },
    { oyuncu: "Ederson", takim: "Fenerbahçe", puan: 82 },
    { oyuncu: "Serhat", takim: "Kocaelispor", puan: 81 }
  ],
  "Defanslar": [
    { oyuncu: "Pina", takim: "Trabzonspor", puan: 91 },
    { oyuncu: "Skriniar", takim: "Fenerbahçe", puan: 91 },
    { oyuncu: "Winck", takim: "Kasımpaşa", puan: 85 }
  ],
  "Orta Sahalar": [
    { oyuncu: "Salah", takim: "Trabzonspor", puan: 127 },
    { oyuncu: "Greenwood", takim: "Fenerbahçe", puan: 112 },
    { oyuncu: "Berkan", takim: "Kocaelispor", puan: 97 }
  ],
  "Forvetler": [
    { oyuncu: "Orban", takim: "Amed SF", puan: 125 },
    { oyuncu: "Vlahovic", takim: "Beşiktaş", puan: 108 },
    { oyuncu: "Benedyczak", takim: "Kasımpaşa", puan: 91 }
  ]
};

export default function HaftaninYildizlariSayfasi() {
  const [haftalikYildizlar] = useState(GEÇEN_HAFTA_DATA);
  const [genelYildizlar] = useState(GENEL_TOPLAM_DATA);

  const renderMevki = (mName, liste, emoji, uniqueKey) => (
    <div key={uniqueKey} style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden', marginBottom: '15px' }}>
      <div style={{ backgroundColor: '#f8fafc', padding: '8px 12px', fontWeight: 'bold', color: '#132444', borderBottom: '2px solid #e2e8f0', fontSize: '15px' }}>{emoji} {mName}</div>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '12px', backgroundColor: '#ffffff' }}>
        <tbody>
          {liste.map((v, i) => (
            <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
              <td style={{ padding: '8px 10px', fontWeight: 'bold', color: '#64748b', width: '25px', textAlign: 'center', fontSize: '12px' }}>{i+1}</td>
              <td style={{ padding: '8px 10px' }}>
                <div style={{ fontWeight: '700', color: '#334155', fontSize: '14px', letterSpacing: '-0.2px' }}>{v.oyuncu}</div>
                <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '1px' }}>{v.takim}</div>
              </td>
              <td style={{ padding: '8px 12px', textAlign: 'right', fontWeight: '800', color: '#132444', fontSize: '16px', whiteSpace: 'nowrap' }}>{v.puan} P</td>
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

        {/* STANDART BAŞLIK BLOKU */}
        <div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '16px' }}>
          <h1 style={{ fontSize: '16px', color: '#1e293b', fontWeight: 'bold', fontFamily: BAŞLIK_FONTU, margin: 0 }}>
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
          fontSize: '14px',
          lineHeight: '1.5',
          color: '#166534',
          fontFamily: ICERIK_FONTU,
          width: '100%'
        }}>
          <strong>Veri Güncelleme Notu:</strong> Haftalık ve toplam oyuncu puanları, resmi fantezi lig puanları kesinleştikçe güncellenmektedir. Son güncelleme: 21.12.2026 22:34
        </div>

        {/* 🏆 1. SET: GEÇEN HAFTANIN EN İYİLERİ */}
        <h2 style={{ fontSize: '15px', color: '#132444', marginBottom: '8px', fontFamily: ICERIK_FONTU, fontWeight: 'bold', borderLeft: '4px solid #f59e0b', paddingLeft: '8px' }}>
          🏆 Geçen Haftanın En İyileri
        </h2>

        {renderMevki("Kaleciler", haftalikYildizlar["Kaleciler"], "🧤", "k1")}
        {renderMevki("Defanslar", haftalikYildizlar["Defanslar"], "🛡️", "d1")}
        {renderMevki("Orta Sahalar", haftalikYildizlar["Orta Sahalar"], "🎯", "o1")}
        {renderMevki("Forvetler", haftalikYildizlar["Forvetler"], "⚽", "f1")}

        {/* HAFTALIK PUAN DEĞERLENDİRMESİ */}
        <div style={{
          padding: '12px 14px',
          backgroundColor: '#f8fafc',
          borderRadius: '8px',
          border: '1px solid #e2e8f0',
          marginTop: '-5px',
          marginBottom: '15px',
          fontSize: '14px',
          lineHeight: '1.6',
          color: '#334155',
          fontFamily: ICERIK_FONTU
        }}>
          16. haftanın en çok puan toplayan üç oyuncusunun ikisi Amed SF'den Dia Saba (14) ve Orban (12) oldu, Vlahovic de bir gol bir asist ile 12 puan aldı. En çok puan kazananlar şu şekilde: Melih, Sousa, Torreira ve Abena 11'er puan alırken, onları Serhat, Ederson, Olaitan, Cerny, Gianniotis, Salih ve Kzyridis 10'ar puanla takip etti. FanteFut önerilerinin aldığı puanlar şöyle: <strong>Orban 12, Kzyridis 10 alırken Bahadır, Archie, Masuaku, Emir ve Coulibaly 8'er puan topladılar. 7 puanlı isimler ise Barış ve Sallai. Onana, Batrakov, Deniz ve Sor 3 puanda kalırken Uğurcan, Pina ve Muleka 2'şer puan aldılar.</strong>
        </div>

        {/* 📊 2. SET: TOPLAM OYUNCU PUANLARI */}
        <h2 style={{ fontSize: '15px', color: '#132444', marginBottom: '8px', fontFamily: ICERIK_FONTU, fontWeight: 'bold', borderLeft: '4px solid #10b981', paddingLeft: '8px' }}>
          📊 Toplam Oyuncu Puanları
        </h2>

        {renderMevki("Kaleciler", genelYildizlar["Kaleciler"], "🧤", "k2")}
        {renderMevki("Defanslar", genelYildizlar["Defanslar"], "🛡️", "d2")}
        {renderMevki("Orta Sahalar", genelYildizlar["Orta Sahalar"], "🎯", "o2")}
        {renderMevki("Forvetler", genelYildizlar["Forvetler"], "⚽", "f2")}

        {/* GENEL PUAN DEĞERLENDİRMESİ */}
        <div style={{
          padding: '12px 14px',
          backgroundColor: '#f8fafc',
          borderRadius: '8px',
          border: '1px solid #e2e8f0',
          marginTop: '-5px',
          marginBottom: '15px',
          fontSize: '14px',
          lineHeight: '1.6',
          color: '#334155',
          fontFamily: ICERIK_FONTU
        }}>
          <strong>16. hafta sonunda</strong> Salah 127 puanla genel sıralamada ve orta saha oyuncuları arasında zirvede yer alırken Greenwood 112, Berkan ise 97 puana ulaştı. Forvetlerde Orban 125 puanla ilk sırada, Vlahovic ve Benedyczak ise onu takip ediyor. Kaleci sıralamasında ilk üçteki oyuncuların yerleri geçen haftaya göre değişmedi. Aynı zamanda bu üçlü kurtarış yüzdelerinde en üst sıralarda. Kurtarış yüzdelerini 'Oyuncular' sayfamızdan inceleyebilirsiniz. Savunmada ise Pina ve Skriniar 91 puanla ilk iki sırayı paylaşıyor. Genel toplam puanları, sezon boyunca istikrarlı performans gösteren oyuncuları takip etmek için önemli bir karşılaştırma sunuyor.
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
          <span style={{ fontSize: '14px', color: '#334155', fontWeight: 500 }}>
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
              fontSize: '14px',
              fontWeight: 600,
              whiteSpace: 'nowrap'
            }}
          >
            Kadrom
          </Link>
        </div>

        {/* SEO METNİ */}
        <div style={{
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
        }}>
          <strong>Fantezi Lig En İyiler Analizi:</strong> Bu sayfada TFF Fantezi Lig'de haftalık ve sezonluk oyuncu performanslarını mevkilerine göre karşılaştırabilirsiniz. Kaleci, defans, orta saha ve forvet kategorilerindeki puan sıralamaları, haftanın öne çıkan isimlerini ve sezonun genelinde yüksek puan toplayan oyuncuları takip etmenizi sağlar. Kadro tercihlerinizi yaparken bu puanları güncel oyuncu durumları, maç programı ve bütçe imkanlarıyla birlikte değerlendirebilirsiniz. Haftalık gelişmeler ve oyuncu analizleri için <strong>Blog</strong> bölümümüzü de inceleyebilirsiniz.
        </div>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}