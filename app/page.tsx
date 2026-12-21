'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Navbar, Header, Footer, BAŞLIK_FONTU, ICERIK_FONTU } from './utils';
import ScrollToTop from './ScrollToTop';

// Süper Lig takımları ve ilk oyuncu verileri (Sakatlık, ceza ve durum bilgileri) tanımlanmıştır.
const SUPER_LIG_TAKIMLARI = [
  "Alanyaspor", "Amed Sportif Faaliyetler", "Başakşehir", "Beşiktaş", "Çorum FK", 
  "Erzurumspor FK", "Eyüpspor", "Fenerbahçe", "Galatasaray", "Gaziantep FK", 
  "Gençlerbirliği", "Göztepe", "Kasımpaşa", "Kocaelispor", "Konyaspor", 
  "Rizespor", "Samsunspor", "Trabzonspor"
];

const ILK_OYUNCULAR = {
  "Alanyaspor": "Aliti - Cezalı - Sarı kart - 18. hafta\nMaestro - Cezalı - Sarı kart - 18. hafta\nHwang - Sakat - İç yan bağ - Belli değil\nYusuf - Sakat - Adale - Ocak ayı\nİbrahim - Sakat - Adale - Ocak ayı", "Amed Sportif Faaliyetler": "Bates - Şüpheli - Sağlık prob. - Belli değil\nAli Turap - Sakat - Adale - Belli değil\nBerk - Şüpheli - Uyluk - Belli değil\nDiagne - Ayrıldı - Bilinmiyor - Fesih", "Başakşehir": "Umut - Cezalı - Sarı kart - 18. hafta\nBrnic - Şüpheli - Belli değil - Belli değil\nEmin - Sakat - Ameliyat - Sezon sonu\nOperi - Sakat - Ameliyat - Mart ayı\nYusuf - Sakat - Menisküs - Aralık sonu\nFayzullayev - Şüpheli - Belli değil - Belli değil", "Beşiktaş": "Trossard - Şüpheli - Uyluk - Belli değil\nTaylan - Şüpheli - Belli değil - Belli değil\nAgbadou - Sakat - Bilek - Mart ayı", "Çorum FK": "Moukoko - Şüpheli - Ayak b. - Belli değil\nRamirez - Cezalı - Kırmızı kart - 18. hafta\nCengiz - Şüpheli - Belli değil - Belli değil\nBerat - Sakat - Adale - Ocak ayı\nEmircan - Sakat - Rehab. - Nisan ayı", 
  "Erzurumspor FK": "Cardoso - Cezalı - Sarı kart - 18. hafta\nMustafa - Cezalı - Kırmızı kart - 18. hafta\nAkhundzada - Şüpheli - Belli değil - Beli değil\nMujakic - Şüpheli - Belli değil - Beli değil\nEbosele - Sakat - Hamstring - Ocak ayı", "Eyüpspor": "Sadia - Şüpheli - Omuz - Belli değil\nMoldovan - Kadro dışı - Yönetim - Transfer\nEl Yamiq - Kadro dışı - Yönetim - Transfer\nSabiri - Kadro dışı - Yönetim - Transfer\nBoutobba - Kadro dışı - Yönetim - Transfer\nMichalak - Şüpheli - Belli değil - Belli değil", 
  "Fenerbahçe": "Greenwood - Cezalı - Sarı kart - 18. hafta\nSemedo - Hasta - Belli değil - Belli değil\nMert Hakan - Şüpheli - Adale - Belli değil\nOosterwolde - Liste dışı - Ameliyat oldu - Aralık ayı\nAsensio - Sakat - Diz - Ocak sonu\nAmara Diouf - Liste dışı - Özel program - Belli değil",
  "Galatasaray": "Sallai - Cezalı - Sarı kart - 18. hafta\nOsimhen - Sakat - Rehab. - Ocak ayı\nLeao - Sakat - Adale - Aralık sonu", "Gaziantep FK": "Tobiasz - Şüpheli - Belli değil - Belli değil\nFuat Bavuk - Şüpheli - Maç ritmi - Belli değil\nStewart - Şüpheli - Belli değil - Belli değil\nPerez - Şüpheli - Belli değil - Belli değil\nKozlowski - Şüpheli - Darbe - Belli değil\nSorescu - Şüpheli - Darbe - Belli değil", 
  "Gençlerbirliği": "Traore - Cezalı - Sarı kart - 18.hafta\nOğulcan - Cezalı - Hakaret - 18. hafta\nGoutas - Sakat - Çapraz bağ - Sezon sonu", 
  "Göztepe": "Antunes - Cezalı - Sarı kart - 18. hafta\nAnjorin - Şüpheli - Belli değil - Belli değil\nMiroshi - Sakat - Adale - Şubat ayı\nLuka - Kadro dışı - Soruşturma - Belli değil\nFurkan B. - Sakat - Belli değil - Belli değil\nEfkan - Şüpheli - Belli değil - Belli değil\nGökdeniz - Şüpheli - Belli değil - Belli değil\nAndre - Şüpheli - Belli değil - Belli değil", 
  "Kasımpaşa": "Rak Sakyi - Sakat - Belli değil - Belli değil\nKamil Ahmet - Sakat - Aşil - Sezon sonu\nMouanga - Şüpheli - Belli değil - Belli değil", "Kocaelispor": "Jovanovic - Ayrıldı - Belli değil - Fesih\nAgyei - Sakat - Uyluk - Ocak ayı\nMaglica - Şüpheli - Bilek - Belli değil\nShow - Şüpheli - Adale - Belli değil\nHaidara - Sakat - Tendon - Ocak ayı", "Konyaspor": "Colley - Sakat - Diz - Ocak ayı\nAdil - Sakat - Çapraz bağ - Sezon sonu\nAwaziem - Sakat - Hamstring - Ocak ayı", "Rizespor": "Laci - Şüpheli - Belli değil - Belli değil\nSagnan - Sakat - Belli değil - Belli değil\nMocsi - Şüpheli - Belli değil - Belli değil\nCan - Sakat - Fbf - Ocak ayı\nMihaila - Şüpheli - Belli değil - Belli değil\nTaha - Şüpheli - Belli değil - Belli değil", "Samsunspor": "Celil - Şüpheli - Uyluk - Belli değil\nYunus Emre - Şüpheli - Adale - Belli değil", "Trabzonspor": "Muçi - Şüpheli - Hasta - Belli değil\nOkay - Sakat - Bireysel - 2027"
};

export default function Home() {
  const [oyuncuVerileri] = useState(ILK_OYUNCULAR);

  const satirlariParcala = (metin) => {
    if (!metin) return [];
    return metin.split('\n').map(s => s.trim()).filter(s => s.length > 0).map(s => {
      const p = s.split('-').map(i => i.trim());
      return p.length >= 2 ? { isim: p[0], durum: p[1], neden: p[2], donus: p[3] } : null;
    }).filter(item => item !== null);
  };

  const getEtiketStili = (durum) => {
    const anaStil = { padding: '3px 6px', borderRadius: '5px', fontSize: '11px', fontWeight: 'bold', fontFamily: ICERIK_FONTU, whiteSpace: 'nowrap', display: 'inline-block' };
    const temizDurum = durum ? durum.toLowerCase().trim() : '';
    if (temizDurum === 'sakat') return { ...anaStil, backgroundColor: '#fef3c7', color: '#1e3a8a' };
    if (temizDurum === 'cezalı') return { ...anaStil, backgroundColor: '#ef4444', color: '#ffffff' };
    if (temizDurum === 'liste dışı') return { ...anaStil, backgroundColor: '#e0f2fe', color: '#064e3b' };
    if (temizDurum === 'kadro dışı') return { ...anaStil, backgroundColor: '#064e3b', color: '#fef3c7' };
    return { ...anaStil, backgroundColor: '#f1f5f9', color: '#475569' };
  };

  const renderTakimKutusu = (takimAdi) => {
    const oyuncuListesi = satirlariParcala(oyuncuVerileri[takimAdi] || "");
    return (
      <div key={takimAdi} style={{ marginBottom: '20px' }}>
        <h2 style={{ fontSize: '1.0rem', color: '#1e293b', borderBottom: '2px solid #cbd5e1', paddingBottom: '4px', marginBottom: '6px', fontFamily: ICERIK_FONTU, fontWeight: 'bold' }}>{takimAdi}</h2>
        {oyuncuListesi.length > 0 ? (
          <div style={{ overflowX: 'hidden', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#ffffff', textAlign: 'left', fontFamily: ICERIK_FONTU, tableLayout: 'fixed' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8fafc', color: '#64748b', fontSize: '11px' }}>
                  <th style={{ padding: '8px 6px', borderBottom: '1px solid #e2e8f0', width: '35%', fontWeight: 'bold' }}>Oyuncu</th>
                  <th style={{ padding: '8px 6px', borderBottom: '1px solid #e2e8f0', width: '22%', fontWeight: 'bold' }}>Durum</th>
                  <th style={{ padding: '8px 6px', borderBottom: '1px solid #e2e8f0', width: '25%', fontWeight: 'bold' }}>Neden</th>
                  <th style={{ padding: '8px 6px', borderBottom: '1px solid #e2e8f0', width: '18%', fontWeight: 'bold' }}>Dönüş</th>
                </tr>
              </thead>
              <tbody style={{ fontSize: '12px' }}>
                {oyuncuListesi.map((oyuncu, index) => (
                  <tr key={index} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '8px 6px', fontWeight: 'bold', color: '#334155', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{oyuncu.isim}</td>
                    <td style={{ padding: '8px 6px' }}><span style={getEtiketStili(oyuncu.durum)}>{oyuncu.durum}</span></td>
                    <td style={{ padding: '8px 6px', color: '#64748b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{oyuncu.neden}</td>
                    <td style={{ padding: '8px 6px', color: '#059669', fontWeight: 'bold' }}>{oyuncu.donus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ color: '#94a3b8', fontSize: '0.85rem', fontStyle: 'italic', margin: '3px 0 0 4px', fontFamily: ICERIK_FONTU }}>Bu takımda güncel sakat veya cezalı oyuncu bulunmuyor.</p>
        )}
      </div>
    );
  };
  return (
    <div style={{ padding: '10px', backgroundColor: '#ffffff', minHeight: '100vh', fontFamily: ICERIK_FONTU }}>
      <Header altBaslik="" />

      <div className="w-full mx-auto max-w-[650px] lg:max-w-[1024px]" style={{ fontFamily: ICERIK_FONTU }}>
        <Navbar aktifSayfa="eksik" />

{/* STANDART BOŞLUKLU BAŞLIK BLOKU */}
<div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '16px' }}>
  <h1 style={{ fontSize: '1.0rem', color: '#1e293b', fontWeight: 'bold', fontFamily: BAŞLIK_FONTU, margin: 0 }}>
    Süper Lig Sakat ve Cezalılar ile Eksikler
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
  Süper Lig sakat ve cezalı oyuncular listesiyle takımların eksiklerini takip edin. Sakat, cezalı, şüpheli ve kadro dışı futbolcuları, sarı kart sınırındaki oyuncuları ve olası dönüş tarihlerini inceleyerek fantezi lig kadronuzu daha bilinçli oluşturun. Veriler, kulüplerin resmi açıklamaları ve muhabirlerin aktardığı bilgilere göre güncellenmektedir. <strong>Son güncelleme: 21.12.2026 21:32</strong>
</div>

        {/* Tüm takımların listelendiği ana döngü */}
        {SUPER_LIG_TAKIMLARI.map((takim) => renderTakimKutusu(takim))}

      {/* 🟨 SARI KART SINIRINDAKİLER */}
      <div style={{
        padding: '16px',
        backgroundColor: '#ffffff',
        borderRadius: '8px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
        marginTop: '24px',
        fontFamily: ICERIK_FONTU
      }}>
        <h2 style={{
          fontSize: '1.0rem',
          fontFamily: BAŞLIK_FONTU, // Sitenin ana başlık fontu
          color: '#1e293b',
          borderBottom: '2px solid #cbd5e1',
          paddingBottom: '6px',
          margin: '0 0 14px 0',
          fontWeight: 'bold'
        }}>
          Süper Lig Sarı Kart Sınırındaki Oyuncular
        </h2>

        <ul style={{
          margin: 0,
          paddingLeft: '2px',
          fontSize: '0.85rem',
          lineHeight: '1.45',
          color: '#475569',
          fontFamily: ICERIK_FONTU,
          display: 'flex',
          flexDirection: 'column',
          gap: '8px' // Takımlar arasındaki dikey boşluk (6px-10px arası değiştirebilirsin)
        }}>
          <li><strong style={{ color: '#1e293b' }}>Alanyaspor:</strong> Sarı kart sınırında oyuncu bulunmamaktadır.</li>
          <li><strong style={{ color: '#1e293b' }}>Amed Sportif Faaliyetler:</strong> Bates, Orban, Ermal Krasniqi, Rayan Raveloson, Lafont, Umut, Mehmet</li>
          <li><strong style={{ color: '#1e293b' }}>Başakşehir:</strong> Saba, Ousseynou Ba, Oliver Kemen</li>
          <li><strong style={{ color: '#1e293b' }}>Beşiktaş:</strong> Emirhan Topçu, Murillo, Salih</li>
          <li><strong style={{ color: '#1e293b' }}>Çorum FK:</strong> Ramadani, Çağlar</li>
          <li><strong style={{ color: '#1e293b' }}>Erzurumspor FK:</strong> Eren</li>
          <li><strong style={{ color: '#1e293b' }}>Eyüpspor:</strong> Anıl Yaşar</li>
          <li><strong style={{ color: '#1e293b' }}>Fenerbahçe:</strong> Milan Skriniar, Nélson Semedo</li>
          <li><strong style={{ color: '#1e293b' }}>Galatasaray:</strong> Barış Alper, Rafael Leão</li>
          <li><strong style={{ color: '#1e293b' }}>Gaziantep FK:</strong> Hansen, Sorescu, Kacper Kozłowski, Camara, Meleke</li>
          <li><strong style={{ color: '#1e293b' }}>Gençlerbirliği:</strong> Thalisson, Pereira</li>
          <li><strong style={{ color: '#1e293b' }}>Göztepe:</strong> Arda Okan Kurtulan, Akonnor, Juan, Sinclair Armstrong, Rhaldney</li>
          <li><strong style={{ color: '#1e293b' }}>Kasımpaşa:</strong> Baldursson</li>
          <li><strong style={{ color: '#1e293b' }}>Kocaelispor:</strong> Sousa, Emir Ortakaya</li>
          <li><strong style={{ color: '#1e293b' }}>Konyaspor:</strong> Deniz Türüç, Masuaku, Marko Jevtović, Adil Demirbağ</li>
          <li><strong style={{ color: '#1e293b' }}>Rizespor:</strong> Mithat Pala, Zakaria Ariss, Attila Mocsi, Borrelli</li>
          <li><strong style={{ color: '#1e293b' }}>Samsunspor:</strong> Samed, Sekongo, Watt</li>
          <li><strong style={{ color: '#1e293b' }}>Trabzonspor:</strong> Sarı kart sınırında oyuncu bulunmamaktadır.</li>
        </ul>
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
    Eksiklere Göre Kadronu Dene →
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



        {/* 🔄 REHBER METNİ */}
        <div style={{
          padding: '16px',
          backgroundColor: '#f8fafc',
          borderRadius: '8px',
          border: '1px solid #e2e8f0',
          marginTop: '24px',
          marginBottom: '24px',
          fontSize: '0.85rem',
          lineHeight: '1.6',
          color: '#475569',
          fontFamily: ICERIK_FONTU
        }}>
          <h3 style={{ fontSize: '0.95rem', color: '#1e293b', fontWeight: 'bold', margin: '0 0 8px 0' }}>
            Süper Lig Eksik Listesi ve Fantezi Futbol Kadro Planlamasına Etkisi
          </h3>
          <p style={{ margin: '0 0 12px 0' }}>
            Süper Lig eksik listeleri, fantezi lig sıralamasında rakiplerinin önüne geçmek ve transfer bütçesini doğru yönetmek isteyen oyuncular için kritik veri kaynağıdır. Özellikle hücum ve savunma kurgularında haftalık transfer haklarını kullanırken, oyuncuların sakatlık nedenlerini, kart sınırlarını ve tahmini dönüş sürelerini analiz etmek uzun vadeli başarı getirir.
          </p>

          <h4 style={{ margin: '14px 0 6px 0', fontSize: '1.05em' }}>
            <strong>Yeni Hafta Öncesi Öne Çıkan Sakat ve Cezalı Oyuncular</strong>
          </h4>
          <p style={{ margin: '0 0 12px 0' }}>
            <strong>16. hafta ve öncesi önemli gelişmeler:</strong> Rizespor'da Borrelli, Kocaelispor'da Sousa üç sarı kartlı oyunculara katıldılar. Maglica ayak bileğinden sakatlandı. Gençlerbirliği'nde sarı kart gören Thalisson üçe ulaştı, Traore cezalı duruma düştü. Moukoko ayak bileğinden sakatlanıp Thiam ile değişti. Galatasaray - Alanyaspor maçında Sallai, Aliti ve Maestro 4. sarı kartlarını gördüler. Torreira arka adale sakatlığı yaşayıp oyundan çıktı. Başakşehir - Erzurumspor maçında Umut ve Cardozo cezalı duruma düşerken Eren sınıra geldi. Konyaspor - Eyüpspor maçında Sadia omzundan sakatlandı. Göztepe'de Andre Henrique sakatlığı nedeniyle kadroya alınmazken Amed SF, Bates'in sağlık sorunları nedeniyle bu hafta olmadığını açıkladı. Maçta ise sarı kart gören oyunculardan Akonnor sınıra gelirken, Antunes 17. hafta için cezalı. Kasımpaşa'da Rak-Sakyi sakatlığı, Fenerbahçe'de Semedo ise hastalığı nedeniyle maç kadrosunda yer almadı. Greenwood 27. dakikada sarı kart görerek 17. haftada cezası nedeniyle olamayacak. Konyaspor'da Dompe ve Baniya, Perşembe günü takımla antrenmanın bir bölümünde çalıştı. Salah, tedavisi için İngiltere'ye gitti. NTV Spor'un haberine göre Kocaelispor maçını kaçıracak, yine de son kontrollerin neticesini beklemek lazım. <strong>15. hafta ve öncesi önemli gelişmeler:</strong> Gaziantep FK'de Hansen sarı kart sınırına geldi. Fenerbahçe - Trabzonspor maçında; Fabinho hem sarı kart görüp cezalı duruma düştü hem de sakatlanıp oyundan çıktı. Greenwood ise 3 sarı kartlılara eklendi. Rizespor'da Sagnan sakatlığından dolayı oyundan çıktı. Başakşehir'li Kaluzinski 4. sarı kartını gördüğünden haftaya yok. Konyaspor maç öncesi Dompe ve Baniya'nın sakatlıklarını açıklarken maçta Masuaku sarı kart görüp sınıra geldi, Arif direkt kırmızı kart gördü. Gençlerbirliği'nde Niasse ve Oğulcan sarı kart cezalısı durumuna düşerlerken, Traore ve Pereira sınıra geldi. Samsunspor'da Sekongo ve Samed üç sarı kartlı isimlere katıldı. Alanyaspor, İbrahim ve Yusuf'un adale sakatlıklarını açıkladı. Kasımpaşa'da Kerem sarı kart cezalısı durumuna düştü, Erzurumspor'da Mustafa Yumlu direkt kırmızı kart gördü. Erzurumspor - Kasımpaşa maçından önce iki takımdan yapılan açıklamalara göre yeni eksikler: Kerk, Akhundzada ve Gianniotis. Çorum FK - Amed SF maçında, Ramadani ligde bu sezonki 3. sarı kartını gördü. Orban attığı gollerle, gol krallığında zirveye oturdu. Ramirez ilk yarının son dakikasında Lafont'a tabanla yaptığı müdahale sonucu direkt kırmızı kart gördü. Ballet, Göztepe maçı öncesi cezalı duruma düştü. Amed SF açıklamasında Mehmet Yeşil'in tendon zorlanmasına yer verildi. Beşiktaş, Vlahovic ve Murillo'nun uyluk adalesinde ödem olduğunu açıkladı, Gaziantep FK maçında tedaviye yanıt verme durumlarına göre oynama ihtimalleri var ama riskli olabilir. Agbadou ise evinde kaza geçirdi, ayak bileğinde kırık var yaklaşık üç ay oynayamayacak. Ndidi kas ağrısı nedeniyle Leverkusen maçına çıkamadı. Trossard, Avrupa Ligi maçının ilk yarısında sakatlandı, yerine İlhan oyuna girdi. Salah, Jablonec maçının ilk yarısının sonlarında kasığında ağrı hissetti ve ikinci yarıya çıkmadı, durumu takip edilmeli. <strong>14. haftadaki</strong> güncel gelişmelere baktığımızda; Galatasaray - Rizespor maçında konuk ekip stoperi Mocsi oyuna devam edemedi yerini Sagnan'a bıraktı. Kaleci Zafer 3. golde darbe aldı, kendini denedi 72'de çıktı. Ev sahibinde Davinson sarı kart görerek Eyüpspor maçında cezalı duruma düştü. Osimhen ve Leao'nun sakatlıkları sürüyor. Konyaspor'un açıklamasında Colley'in diz bağlarında yaralanma var denildi, Baniya ikinci yarıda sakatlanıp çıktı, Melih cezalı duruma düştüğü için 15. haftada oynayamayacak. Gaziantep FK'de Tobiasz tedavisinden dolayı maça çıkamadı. Camara omzundan sakatlandı sekizinci dakikada değişti, Sorescu üç sarı karta ulaştı. Amed SF - Alanyaspor maçında; Yusuf sakatlandı, Lima, Furkan, Dia Saba, Elia cezalı duruma düştü ve Ballet, Mehmet, Bates ile Maestro sarı kart sayısını 3'e çıkardı. Fenerbahçe teknik direktörü Emre Belözoğlu, Trabzonspor maçında cezası nedeniyle kulübede olamayacak. Başakşehir'de Saba ve Kaluzinski üç sarı karta ulaştı. Pazar maçlarında Tayfur, Mendes, Trossard, Pintor cezalı duruma düştüler, Oğulcan 3 sarı karta ulaştı. Osimhen rehabilitasyon için Fransa'ya gitti, sahalara dönüşü Ocak ayı olarak tahmin ediliyor. Kasımpaşa'da Winck ve Arous cezalı duruma düştüler ve Erzurumspor maçında yoklar, sonraki maç olan Fenerbahçe karşılaşmasında oynayacaklar. Göztepe'de Anjorin sakatlanıp oyundan çıktı.
          </p>

          <h4 style={{ margin: '14px 0 6px 0', fontSize: '1.05em' }}>
            <strong>Eksik Listesi Fantezi Kadronuzda Nasıl Avantaja Çevrilir?</strong>
          </h4>
          <p style={{ margin: '0 0 12px 0' }}>
            Kadro kurulum süreçlerinde sadece popüler isimlere yönelmek yerine, yıldız oyuncuların yokluğunda formayı devralacak düşük bütçeli alternatifleri tespit etmek size büyük bir puan avantajı sağlar. Örneğin, as forveti veya oyun kurucusu sakatlanan bir takımın yedek oyuncusu, uygun maliyetiyle kadronuzun diğer bölgelerine yıldız isimler almanıza olanak tanır. Aynı şekilde, savunma hattında önemli eksikleri bulunan takımların rakiplerinden hücum oyuncusu seçmek haftalık puan potansiyelinizi artıracaktır.
          </p>

          <h4 style={{ margin: '14px 0 6px 0', fontSize: '1.05em' }}>
            Rotasyon Riski ve Maç Takvimi Takibi
          </h4>
          <p style={{ margin: 0 }}>
            Takımların Avrupa kupalarındaki yoğun maç takvimlerini ve teknik direktörlerin olası rotasyon tercihlerini hesaba katmanız fantezi takımınızın istikrarı açısından oldukça önemlidir. Sayfamızda yer alan sakatlık ve ceza verileri düzenli periyotlarla resmi açıklamalardan ve kulüp muhabirlerinden alınarak, kadro kilidi kapanmadan önce en doğru hamleleri yapmanıza katkı sağlamayı amaçlamaktadır.
          </p>

        </div>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
