'use client';
import { useState } from 'react';
import { Navbar, Header, Footer, BAŞLIK_FONTU, ICERIK_FONTU } from '../utils';
import Link from 'next/link';
import ScrollToTop from '../ScrollToTop';

// TFF ve Oyuncu Performans Verileri Sezonu Güncel Verileri
const GOL_KRALLIGI = [
  { sira: 1, oyuncu: "Gift Orban", takim: "Amed SF", istatistik: 12 },
  { sira: 2, oyuncu: "Dusan Vlahovic", takim: "Beşiktaş", istatistik: 12 },
  { sira: 3, oyuncu: "Mohamed Salah", takim: "Trabzonspor", istatistik: 9 },
  { sira: 4, oyuncu: "Victor Osimhen", takim: "Galatasaray", istatistik: 9 },
  { sira: 5, oyuncu: "Adrian Benedyczak", takim: "Kasımpaşa", istatistik: 9 },
  { sira: 6, oyuncu: "Eldor Shomurodov", takim: "Başakşehir", istatistik: 9 },
  { sira: 7, oyuncu: "Greenwood", takim: "Fenerbahçe", istatistik: 8 },
  { sira: 8, oyuncu: "Juan", takim: "Göztepe", istatistik: 7 },
  { sira: 9, oyuncu: "Vedat Muriqi", takim: "Fenerbahçe", istatistik: 7 },
  { sira: 10, oyuncu: "Ramirez", takim: "Çorum FK", istatistik: 7 }
];

const ASIST_KRALLIGI = [
  { sira: 1, oyuncu: "Muçi", takim: "Trabzonspor", istatistik: 6 },
  { sira: 2, oyuncu: "Sara", takim: "Galatasaray", istatistik: 6 },
  { sira: 3, oyuncu: "Oğuz Aydın", takim: "Fenerbahçe", istatistik: 5 },
  { sira: 4, oyuncu: "Kerem", takim: "Fenerbahçe", istatistik: 5 },
  { sira: 5, oyuncu: "Brnic", takim: "Başakşehir", istatistik: 5 },
  { sira: 6, oyuncu: "İrfan", takim: "Fenerbahçe", istatistik: 4 },
  { sira: 7, oyuncu: "Trossard", takim: "Beşiktaş", istatistik: 4 },
  { sira: 8, oyuncu: "Orban", takim: "Amed SF", istatistik: 4 },
  { sira: 9, oyuncu: "Hajradinovic", takim: "Kasımpaşa", istatistik: 4 },
  { sira: 10, oyuncu: "Greenwood", takim: "Fenerbahçe", istatistik: 4 }
];

export default function KralliklarSayfasi() {
  const [golVerileri] = useState(GOL_KRALLIGI);
  const [asistVerileri] = useState(ASIST_KRALLIGI);

  // İlk 3 Podyum Satır Renklendirmesi (Mavi, Yeşil, Pembe Pastel Tonlar)
  const getPodyumSatirStili = (sira) => {
    if (sira === 1) return { backgroundColor: '#eff6ff' }; 
    if (sira === 2) return { backgroundColor: '#f0fdf4' }; 
    if (sira === 3) return { backgroundColor: '#fdf2f8' }; 
    return { backgroundColor: '#ffffff' };
  };

  return (
    <div style={{ padding: '10px', backgroundColor: '#ffffff', minHeight: '100vh', fontFamily: ICERIK_FONTU }}>
      <Header altBaslik="" />

      {/* Tailwind v4 responsive genişletme sarmalayıcısı */}
      <div className="w-full mx-auto max-w-[650px] lg:max-w-[1024px]" style={{ fontFamily: ICERIK_FONTU }}>
        <Navbar aktifSayfa="krallik" />

        {/* 🎯 SEO ve ADSENSE DOSTU ORTAK H1 ANA BAŞLIK */}
        <div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '16px' }}>
          <h1 style={{ fontSize: '1.0rem', color: '#1e293b', fontWeight: 'bold', fontFamily: BAŞLIK_FONTU, margin: 0 }}>
            Süper Lig Gol ve Asist Krallıkları
          </h1>
        </div>

        {/* GÖRSEL TUTARLILIK İÇİN GÜNCELLENEN STANDART YEŞİL KUTU */}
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
          <strong>Gol ve Asist Krallığı İstatistik Notu:</strong> Hücum kurgularınızı şekillendirirken fark yaratacak güncel gol ve asist liderleri listesi aşağıda sunulmuştur. Kadro mühendisliğinizi iyileştirmek adına buradaki skorer oyuncuların durumlarını inceleyebilirsiniz.
        </div>

        {/* ⚽ 10 Satırlık Genişletilmiş Gol Krallığı Tablosu */}
        <div style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden', marginBottom: '20px' }}>
          <div style={{ backgroundColor: '#f8fafc', padding: '10px', fontWeight: 'bold', color: '#132444', borderBottom: '2px solid #e2e8f0', textAlign: 'center', fontSize: '1rem' }}>⚽ Gol Krallığı</div>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '12px', backgroundColor: '#ffffff' }}>
            <tbody>
              {golVerileri.map((veri, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #f1f5f9', ...getPodyumSatirStili(veri.sira) }}>
                  <td style={{ padding: '10px', fontWeight: 'bold', color: '#64748b', width: '25px', textAlign: 'center' }}>{veri.sira}</td>
                  <td style={{ padding: '10px' }}>
                    <div style={{ fontWeight: '700', color: '#334155', fontSize: veri.sira <= 3 ? '16px' : '14px', letterSpacing: '-0.2px' }}>{veri.oyuncu}</div>
                    <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '1px' }}>{veri.takim}</div>
                  </td>
                  <td style={{ padding: '10px', textAlign: 'right', fontWeight: '800', color: '#132444', fontSize: veri.sira <= 3 ? '1.4rem' : '1.1rem', paddingRight: '20px' }}>{veri.istatistik}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 🅰️ 10 Satırlık Genişletilmiş Asist Krallığı Tablosu */}
        <div style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden', marginBottom: '20px' }}>
          <div style={{ backgroundColor: '#f8fafc', padding: '10px', fontWeight: 'bold', color: '#132444', borderBottom: '2px solid #e2e8f0', textAlign: 'center', fontSize: '1rem' }}>🅰️ Asist Krallığı</div>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '12px', backgroundColor: '#ffffff' }}>
            <tbody>
              {asistVerileri.map((veri, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #f1f5f9', ...getPodyumSatirStili(veri.sira) }}>
                  <td style={{ padding: '12px', fontWeight: 'bold', color: '#64748b', width: '25px', textAlign: 'center' }}>{veri.sira}</td>
                  <td style={{ padding: '10px' }}>
                    <div style={{ fontWeight: '700', color: '#334155', fontSize: veri.sira <= 3 ? '16px' : '14px', letterSpacing: '-0.2px' }}>{veri.oyuncu}</div>
                    <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '1px' }}>{veri.takim}</div>
                  </td>
                  <td style={{ padding: '10px', textAlign: 'right', fontWeight: '800', color: '#132444', fontSize: veri.sira <= 3 ? '1.4rem' : '1.1rem', paddingRight: '20px' }}>{veri.istatistik}</td>
                </tr>
              ))}
            </tbody>
          </table>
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
    Formda İsimlerle Kadronu Kur →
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


        {/* 🚀 GOOGLE BOT DOSTU ZENGİN SEO AÇIKLAMA METNİ */}
        <div style={{ 
          marginTop: '30px', 
          marginBottom: '10px', 
          padding: '15px', 
          backgroundColor: '#f8fafc', 
          borderRadius: '8px', 
          border: '1px solid #e2e8f0',
          fontFamily: ICERIK_FONTU
        }}>
          <h2 style={{ fontSize: '13px', fontWeight: 'bold', color: '#0f172a', margin: '0 0 8px 0' }}>
            Süper Lig Güncel Gol ve Asist Krallığı İstatistik Analizleri
          </h2>
          <p style={{ fontSize: '11px', color: '#475569', lineHeight: '1.6', margin: 0 }}>
            FanteFut krallıklar sayfasında, sezona damga vuran en skorer oyuncuların ve asist liderlerinin güncel verilerini takip edebilirsiniz. Katılımcıların haftalık kadro planlaması yaparken en çok gol atan veya gol pası veren oyuncuları listelemesi stratejik transfer adımları atmak demektir. Fantezi futbol oyun kurallarında gol ve asist katkıları mevkilere göre farklı ağırlıklarla puanlandığı için, bu tabloyu okurken oyuncuların saha içi pozisyonlarını da dikkate almak büyük avantaj sağlar. Örneğin hücuma sık çıkan bir orta saha oyuncusunun attığı gol, standart bir santrfora kıyasla hanenize daha yüksek puan kazandırırken; korner ve serbest vuruşları kullanan beklerin ürettiği asistler haftalık sıralamada ciddi sıçramalar yaratır. Gol ve asist krallığı verilerini değerlendirirken, oyuncuların skor üretme sürekliliği ile takım içindeki duran top sorumluluklarına da dikkat etmelisiniz. Penaltı vuruşlarını kullanan forvetler ile duran topların başına geçen yaratıcı orta saha oyuncuları, takımlarının kilitlendiği zorlu maçlarda dahi skor katkısı vererek fantezi kadronuzu sıfır puan riskinden korur. Ayrıca tek maçta birden fazla skor üreten oyuncuların yükselen özgüvenini sonraki haftaların fikstür eşleşmeleriyle birleştirmek, kaptanlık tercihinizi en verimli şekilde kullanmanıza yardımcı olur. Bu sayfayı diğer niş istatistiklerimizle harmanlayarak haftalık puanlarınızı maksimum seviyeye çıkarabilir, fantezi futbol liginizde fark yaratacak stratejiler geliştirebilirsiniz. Haftanın öne çıkan gelişmelerine baktığımızda; ilk gün maçlarında xA 90' listemizden Dompe ve Hajradinovic asistlerini yaptı. Dompe bu haftaya kadar listenin lideri olmasına rağmen henüz ilk asistini yaptı, Haris için ise bu sayı 4. Orban Gaziantep FK karşılaşmasında Amed SF'ye 2 golle galibiyeti getirirken maç fazlasıyla krallık koltuğuna oturdu. Greenwood, Erzurumspor karşısındaki şovu sonrası gol sayısını 8'e, asist sayısını 4'e yükseltti. Vlahovic liderle eşitlendi.
          </p>
        </div>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
