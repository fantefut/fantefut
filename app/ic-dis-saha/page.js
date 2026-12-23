'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Navbar, Header, Footer, BAŞLIK_FONTU, ICERIK_FONTU } from '../utils';
import ScrollToTop from '../ScrollToTop';

const SUPER_LIG_TAKIMLARI = [
  "Alanyaspor", "Amed Sportif Faaliyetler", "Başakşehir", "Beşiktaş", "Çorum FK",
  "Erzurumspor FK", "Eyüpspor", "Fenerbahçe", "Galatasaray", "Gaziantep FK",
  "Gençlerbirliği", "Göztepe", "Kasımpaşa", "Kocaelispor", "Konyaspor",
  "Rizespor", "Samsunspor", "Trabzonspor"
];

const IC_DIS_SAHA_VERILERI = {
  "Alanyaspor": { icSaha: "GBBMMMM", disSaha: "BMGGMMMBB" },
  "Amed Sportif Faaliyetler": { icSaha: "GGGGGGMBG", disSaha: "MBBGMGG" },
  "Başakşehir": { icSaha: "GBMGGGGBB", disSaha: "MMBMGGM" },
  "Beşiktaş": { icSaha: "GGGGGGBGG", disSaha: "MGMMBGG" },
  "Çorum FK": { icSaha: "MGMGMMM", disSaha: "BMGGMGMMM" },
  "Erzurumspor FK": { icSaha: "MGGGMMBM", disSaha: "MBMBGMMB" },
  "Eyüpspor": { icSaha: "MGMMMMMM", disSaha: "MMMMMMBM" },
  "Fenerbahçe": { icSaha: "GMGGMGG", disSaha: "MGBGMGBBB" },
  "Galatasaray": { icSaha: "BGGGGGGGB", disSaha: "GGMGGBG" },
  "Gaziantep FK": { icSaha: "BMBMMMMM", disSaha: "GGMMMMMB" },
  "Gençlerbirliği": { icSaha: "GBMBMGGBG", disSaha: "GMMMMMM" },
  "Göztepe": { icSaha: "MMBGMMG", disSaha: "BMBGGGGBM" },
  "Kasımpaşa": { icSaha: "BBBGBGBB", disSaha: "GBGMGGMG" },
  "Kocaelispor": { icSaha: "GGGMBBG", disSaha: "MGMMGGGBG" },
  "Konyaspor": { icSaha: "MMGBGMMGG", disSaha: "MMBMMGM" },
  "Rizespor": { icSaha: "MMMMGGG", disSaha: "GGGBMBGMM" },
  "Samsunspor": { icSaha: "BMMMMGGB", disSaha: "GMMMMMMG" },
  "Trabzonspor": { icSaha: "GGGGGGGM", disSaha: "BMMGGGGM" }
};

export default function IcDisSahaSayfasi() {
  const [formVerileri] = useState(IC_DIS_SAHA_VERILERI);

  const getKutuStili = (harf) => {
    const anaStil = {
      textAlign: 'center',
      fontWeight: 'bold',
      borderRadius: '2px',
      border: '1px solid #cbd5e1',
      textTransform: 'uppercase',
      fontFamily: ICERIK_FONTU,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      userSelect: 'none'
    };

    if (harf === 'G' || harf === 'g') {
      return { ...anaStil, backgroundColor: '#22c55e', color: '#ffffff', borderColor: '#166534' };
    }
    if (harf === 'M' || harf === 'm') {
      return { ...anaStil, backgroundColor: '#ef4444', color: '#ffffff', borderColor: '#dc2626' };
    }
    if (harf === 'B' || harf === 'b') {
      return { ...anaStil, backgroundColor: '#94a3b8', color: '#ffffff', borderColor: '#475569' };
    }

    return { ...anaStil, backgroundColor: '#ffffff', color: '#e2e8f0' };
  };

  const kutuAraligiOluştur = (takim, tip, adet) => {
    const metin = formVerileri[takim]?.[tip] || '';
    const kutular = [];

    for (let i = 0; i < adet; i++) {
      const karakter = metin[i] || ' ';

      kutular.push(
        <div key={i} style={{ display: 'flex', gap: '3px' }}>
          <div
            style={getKutuStili(karakter)}
            className="w-4 h-4 lg:w-5 lg:h-5 text-[9px] lg:text-[11px]"
          >
            {karakter.trim()}
          </div>
        </div>
      );
    }

    return <div style={{ display: 'flex', gap: '3px' }}>{kutular}</div>;
  };

  const renderFormSatiri = (takim) => {
    return (
      <div
        key={takim}
        style={{
          display: 'flex',
          flexDirection: 'column',
          paddingBottom: '8px',
          borderBottom: '1px solid #f1f5f9',
          gap: '4px'
        }}
      >
        <div
          className="text-[14px] lg:text-[16px] font-bold text-slate-800"
          style={{ fontFamily: ICERIK_FONTU, whiteSpace: 'nowrap' }}
        >
          {takim}
        </div>

        <div
          className="flex flex-col lg:flex-row gap-2 lg:gap-6"
          style={{ paddingLeft: '2px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span
              style={{
                fontSize: '12px',
                color: '#64748b',
                width: '38px',
                fontWeight: 'bold'
              }}
            >
              İç:
            </span>
            {kutuAraligiOluştur(takim, 'icSaha', 17)}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span
              style={{
                fontSize: '12px',
                color: '#64748b',
                width: '38px',
                fontWeight: 'bold'
              }}
            >
              Dış:
            </span>
            {kutuAraligiOluştur(takim, 'disSaha', 17)}
          </div>
        </div>
      </div>
    );
  };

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
        <Navbar aktifSayfa="icdis" />

        {/* ANA BAŞLIK */}
        <div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '16px' }}>
          <h1
            style={{
              fontSize: '16px',
              color: '#1e293b',
              fontWeight: 'bold',
              fontFamily: BAŞLIK_FONTU,
              margin: 0
            }}
          >
            Süper Lig İç Saha ve Deplasman Form Durumu
          </h1>
        </div>

        {/* GÜNCELLEME VE BİLGİLENDİRME */}
        <div
          style={{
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
          }}
        >
          Takımların iç saha ve deplasmanda oynadığı maçların sonuçlarını ayrı ayrı inceleyebilirsiniz. Her takımın kendi sahasındaki ve deplasmandaki performansı, haftalık fikstürle birlikte değerlendirilerek rakiplerine karşı hangi koşullarda daha başarılı olduğu görülebilir. Sonuçlar soldan sağa, eskiden yeniye doğru sıralanır; en sağdaki kutu en son oynanan maçı gösterir. Son güncelleme: 21.12.2026 21:58
        </div>

        {/* MOBİL SAYFA GEÇİŞLERİ */}
        <div className="flex lg:hidden justify-center items-center gap-2 mb-4 w-full">
          <Link
            href="/form-durumu"
            style={{
              fontSize: '12px',
              fontFamily: ICERIK_FONTU,
              padding: '5px 14px',
              borderRadius: '12px',
              backgroundColor: '#f8fafc',
              color: '#475569',
              fontWeight: 'bold',
              textDecoration: 'none',
              border: '1px solid #e2e8f0',
              display: 'inline-block',
              WebkitTapHighlightColor: 'transparent'
            }}
          >
            Genel Form
          </Link>

          <Link
            href="/ic-dis-saha"
            style={{
              fontSize: '12px',
              fontFamily: ICERIK_FONTU,
              padding: '5px 14px',
              borderRadius: '12px',
              backgroundColor: '#1e40af',
              color: '#ffffff',
              fontWeight: 'bold',
              textDecoration: 'none',
              border: '1px solid #1d4ed8',
              display: 'inline-block',
              WebkitTapHighlightColor: 'transparent'
            }}
          >
            İç-Dış Saha Form
          </Link>
        </div>

        {/* SONUÇ HARFLERİNİN AÇIKLAMASI */}
        <div
          style={{
            backgroundColor: '#f8fafc',
            border: '1px solid #cbd5e1',
            borderRadius: '6px',
            padding: '8px 12px',
            color: '#64748b',
            fontSize: '12px',
            fontFamily: ICERIK_FONTU,
            textAlign: 'center',
            marginBottom: '20px',
            fontWeight: 'bold',
            letterSpacing: '0.5px'
          }}
        >
          <span style={{ color: '#16a34a' }}>G: Galibiyet</span> |
          <span style={{ color: '#475569', marginLeft: '4px' }}>B: Beraberlik</span> |
          <span style={{ color: '#dc2626', marginLeft: '4px' }}>M: Mağlubiyet</span>
        </div>

        {/* ÜST TAKIM GRUBU */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {SUPER_LIG_TAKIMLARI.slice(0, 8).map((takim) => renderFormSatiri(takim))}
        </div>

        {/* ALT TAKIM GRUBU */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            marginTop: '10px'
          }}
        >
          {SUPER_LIG_TAKIMLARI.slice(8).map((takim) => renderFormSatiri(takim))}
        </div>

        {/* PERFORMANS DEĞERLENDİRME AÇIKLAMASI */}
        <div
          style={{
            marginTop: '30px',
            marginBottom: '10px',
            padding: '15px',
            backgroundColor: '#f8fafc',
            borderRadius: '8px',
            border: '1px solid #e2e8f0',
            fontFamily: ICERIK_FONTU
          }}
        >
          <h2
            style={{
              fontSize: '15px',
              fontWeight: 'bold',
              color: '#0f172a',
              margin: '0 0 8px 0'
            }}
          >
            İç Saha ve Deplasman Performansı Nasıl Değerlendirilir?
          </h2>

          <p
            style={{
              fontSize: '14px',
              color: '#475569',
              lineHeight: '1.6',
              margin: 0
            }}
          >
            Bir takımın kendi sahasında ve deplasmanda gösterdiği performans farklılık gösterebilir. Bu nedenle takımın genel formuna bakmak yerine oynayacağı maçın nerede yapılacağını da dikkate almak önemlidir. Örneğin iç sahada daha başarılı sonuçlar alan bir takımın evinde oynayacağı karşılaşma, hücum oyuncuları açısından değerlendirilebilir. Deplasmanda zorlanan takımlara karşı ise rakip takımın hücum ve savunma tercihleri incelenebilir. Bu verileri fikstür, rakip gücü ve oyuncuların bireysel performanslarıyla birlikte değerlendirmek daha sağlıklı kadro kararları vermeye yardımcı olur.
          </p>
        </div>

        {/* GÜNCEL VERİLERDEN ÖNE ÇIKAN PERFORMANSLAR */}
        <div
          style={{
            marginTop: '30px',
            marginBottom: '10px',
            padding: '15px',
            backgroundColor: '#f8fafc',
            borderRadius: '8px',
            border: '1px solid #e2e8f0',
            fontFamily: ICERIK_FONTU
          }}
        >
          <h2
            style={{
              fontSize: '15px',
              fontWeight: 'bold',
              color: '#0f172a',
              margin: '0 0 8px 0'
            }}
          >
            Dikkat Çeken Performanslar
          </h2>

          <p
            style={{
              fontSize: '14px',
              color: '#475569',
              lineHeight: '1.6',
              margin: 0
            }}
          >
            Güncel sonuçlarda bazı takımların iç saha ve deplasman performansları öne çıkıyor. Gençlerbirliği deplasmanda oynadığı son 6 maçta mağlubiyet yaşamadı. Gaziantep FK ise iç sahada henüz galibiyet elde edemedi. Kasımpaşa kendi sahasında yenilmezliğini korurken Alanyaspor iç sahadaki son 6 maçında galibiyet alamadı. Eyüpspor evinde oynadığı son 6 maçta mağlup oldu. Başakşehir iç sahada son 6 maçtır, Gençlerbirliği ise son 4 maçtır yenilgi yaşamadı. Kocaelispor da deplasmanda oynadığı son 5 maçta mağlup olmadı. Bu seriler, takımların bir sonraki karşılaşmaları değerlendirilirken dikkate alınabilecek güncel göstergelerdir.
          </p>
        </div>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}