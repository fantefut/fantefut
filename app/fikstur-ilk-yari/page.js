'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Navbar, Header, Footer, BAŞLIK_FONTU, ICERIK_FONTU } from '../utils';
import ScrollToTop from '../ScrollToTop';

const HAFTA_TARIHLERI = {
  "1. Hafta": "14-17 Ağus", "2. Hafta": "21-24 Ağus", "3. Hafta": "28-31 Ağus",
  "4. Hafta": "04-07 Eylül", "5. Hafta": "11-14 Eylül", "6. Hafta": "18-21 Eylül",
  "7. Hafta": "09-12 Ekim", "8. Hafta": "16-19 Ekim", "9. Hafta": "23-26 Ekim",
  "10. Hafta": "30 Eki-02 Kas", "11. Hafta": "06-09 Kasım", "12. Hafta": "20-23 Kasım",
  "13. Hafta": "27-30 Kasım", "14. Hafta": "04-07 Aralık", "15. Hafta": "11-14 Aralık",
  "16. Hafta": "18-21 Aralık", "17. Hafta": "15-18 Ocak"
};

const DATA = {
  "1. Hafta": [
    "Galatasaray 2-2 Çorum FK | Cuma 21:30",
    "Kasımpaşa 1-1 Trabzonspor | Cumartesi 19:00",
    "Konyaspor 0-1 Rizespor | Cumartesi 19:00",
    "Gaziantep FK 1-1 Alanyaspor | Cumartesi 21:30",
    "Gençlerbirliği 2-1 Fenerbahçe | Cumartesi 21:30",
    "Başakşehir 2-0 Kocaelispor | Pazar 19:00",
    "Amed SF 3-0 Erzurumspor | Pazar 21:30",
    "Beşiktaş 1-0 Eyüpspor | Pazar 21:30",
    "Samsunspor 3-3 Göztepe | Pazartesi 21:30"
  ],
  "2. Hafta": [
    "Erzurumspor 0-4 Galatasaray | Cuma 21:30",
    "Rizespor 0-2 Samsunspor | Cumartesi 19:00",
    "Çorum FK 0-1 Kasımpaşa | Cumartesi 19:00",
    "Fenerbahçe 4-2 Konyaspor | Cumartesi 21:30",
    "Trabzonspor 2-1 Başakşehir | Pazar 19:00",
    "Eyüpspor 0-1 Gaziantep FK | Pazar 19:00",
    "Alanyaspor 1-0 Beşiktaş | Pazar 21:30",
    "Göztepe 0-1 Gençlerbirliği | Pazar 21:30",
    "Kocaelispor 2-0 Amed SF | Pazartesi 21:30"
  ],
  "3. Hafta": [
    "Gençlerbirliği 1-1 Erzurumspor | Cuma 21:30",
    "Gaziantep FK 1-2 Rizespor | Cumartesi 19:00",
    "Başakşehir 1-1 Kasımpaşa | Cumartesi 19:00",
    "Galatasaray 3-2 Göztepe | Cumartesi 21:30",
    "Eyüpspor 2-1 Alanyaspor | Pazar 19:00",
    "Konyaspor 1-2 Kocaelispor | Pazar 19:00",
    "Samsunspor 0-2 Fenerbahçe | Pazar 21:30",
    "Amed SF 2-1 Trabzonspor | Pazartesi 21:00",
    "Beşiktaş 6-2 Çorum FK | Pazartesi 21:30"
  ],
  "4. Hafta": [
    "Başakşehir 2-3 Galatasaray | Cuma 20:00",
    "Çorum FK 3-0 Eyüpspor | Cumartesi 17:00",
    "Kasımpaşa 2-2 Amed SF | Cumartesi 17:00",
    "Fenerbahçe 1-2 Beşiktaş | Cumartesi 20:00",
    "Erzurumspor 1-0 Konyaspor | Pazar 17:00",
    "Kocaelispor 1-0 Samsunspor | Pazar 17:00",
    "Trabzonspor 5-0 Gençlerbirliği | Pazar 20:00",
    "Göztepe 2-4 Gaziantep FK | Pazar 20:00",
    "Rizespor 0-1 Alanyaspor | Pazartesi 20:00"
  ],
  "5. Hafta": [
    "Samsunspor 1-5 Çorum FK | Cuma 20:00",
    "Eyüpspor 0-2 Rizespor | Cumartesi 17:00",
    "Gaziantep FK 0-0 Fenerbahçe | Cumartesi 17:00",
    "Galatasaray 1-0 Kocaelispor | Cumartesi 20:00",
    "Alanyaspor 2-2 Göztepe | Pazar 17:00",
    "Gençlerbirliği 1-2 Kasımpaşa | Pazar 17:00",
    "Beşiktaş 3-0 Erzurumspor | Pazar 20:00",
    "Konyaspor 1-0 Trabzonspor | Pazar 20:00",
    "Amed SF 5-0 Başakşehir | Pazartesi 20:00"
  ],
  "6. Hafta": [
    "Trabzonspor 4-0 Galatasaray | Cuma 20:00",
    "Kasımpaşa 0-0 Konyaspor | Cumartesi 17:00",
    "Başakşehir 4-0 Gençlerbirliği | Cumartesi 17:00",
    "Fenerbahçe 8-0 Eyüpspor | Cumartesi 20:00",
    "Çorum FK 1-2 Alanyaspor | Pazar 17:00",
    "Erzurumspor 1-0 Samsunspor | Pazar 17:00",
    "Göztepe 2-2 Rizespor | Pazar 20:00",
    "Amed SF 3-2 Beşiktaş | Pazar 20:00",
    "Kocaelispor 2-0 Gaziantep FK | Pazartesi 20:00"
  ],
  "7. Hafta": [
    "Galatasaray 3-1 Kasımpaşa | Cuma 20:00",
    "Gençlerbirliği 2-2 Amed SF | Cumartesi 13:30",
    "Samsunspor 0-3 Trabzonspor | Cumartesi 16:00",
    "Alanyaspor 0-0 Erzurumspor | Cumartesi 16:00",
    "Rizespor 0-3 Fenerbahçe | Cumartesi 19:00",
    "Konyaspor 0-0 Başakşehir | Pazar 13:30",
    "Gaziantep FK 0-3 Çorum FK | Pazar 16:00",
    "Beşiktaş 2-1 Kocaelispor | Pazar 19:00",
    "Eyüpspor 0-4 Göztepe | Pazartesi 20:00"
  ],
  "8. Hafta": [
    "Çorum FK 2-1 Rizespor | Cuma 20:00",
    "Eyüpspor 0-2 Erzurumspor | Cumartesi 13:30",
    "Gençlerbirliği 0-1 Galatasaray | Cumartesi 16:00",
    "Amed SF 1-0 Konyaspor | Cumartesi 16:00",
    "Fenerbahçe 3-0 Alanyaspor | Cumartesi 19:00",
    "Kasımpaşa 4-1 Samsunspor | Pazar 13:30",
    "Kocaelispor 1-2 Göztepe | Pazar 16:00",
    "Başakşehir 2-1 Gaziantep FK | Pazar 19:00",
    "Trabzonspor 2-0 Beşiktaş | Pazartesi 20:00"
  ],
  "9. Hafta": [
    "Alanyaspor 1-2 Kocaelispor | Cuma 20:00",
    "Eyüpspor 0-1 Kasımpaşa | Cumartesi 13:30",
    "Gaziantep FK 1-3 Erzurumspor | Cumartesi 16:00",
    "Samsunspor 1-2 Amed SF | Cumartesi 19:00",
    "Konyaspor 2-0 Gençlerbirliği | Pazar 16:00",
    "Göztepe 2-0 Çorum FK | Pazar 19:00",
    "Rizespor 3-4 Trabzonspor | Pazartesi 19:00",
    "Beşiktaş 2-0 Başakşehir | Pazartesi 19:00",
    "Galatasaray 2-1 Fenerbahçe | Pazartesi 21:30"
  ],
  "10. Hafta": [
    "Konyaspor 0-4 Galatasaray | Cuma 20:00",
    "Erzurumspor 1-3 Çorum FK | Cumartesi 13:30",
    "Kocaelispor 0-0 Rizespor | Cumartesi 16:00",
    "Fenerbahçe 1-2 Göztepe | Cumartesi 19:00",
    "Amed SF 5-1 Eyüpspor | Pazar 13:30",
    "Trabzonspor 2-0 Gaziantep FK | Pazar 16:00",
    "Başakşehir 5-2 Samsunspor | Pazar 16:00",
    "Kasımpaşa 2-2 Beşiktaş | Pazar 19:00",
    "Gençlerbirliği 5-0 Alanyaspor | Pazartesi 20:00"
  ],
  "11. Hafta": [
    "Gaziantep FK 0-2 Kasımpaşa | Cuma 20:00",
    "Eyüpspor 0-2 Kocaelispor | Cumartesi 13:30",
    "Samsunspor 1-0 Konyaspor | Cumartesi 16:00",
    "Galatasaray 4-3 Amed SF | Cumartesi 19:00",
    "Göztepe 1-2 Başakşehir | Cumartesi 19:00",
    "Rizespor 2-1 Erzurumspor | Pazar 13:30",
    "Çorum FK 0-5 Fenerbahçe | Pazar 16:00",
    "Alanyaspor 0-2 Trabzonspor | Pazar 18:30",
    "Beşiktaş 3-0 Gençlerbirliği | Pazar 21:00"
  ],
  "12. Hafta": [
    "Gençlerbirliği 1-0 Gaziantep FK | Cumartesi 13:30",
    "Amed SF 0-2 Rizespor | Cumartesi 16:00",
    "Galatasaray 2-1 Samsunspor | Cumartesi 16:00",
    "Kocaelispor 2-2 Fenerbahçe | Cumartesi 19:00",
    "Erzurumspor 0-1 Göztepe | Pazar 13:30",
    "Kasımpaşa 2-1 Alanyaspor | Pazar 16:00",
    "Konyaspor 2-4 Beşiktaş | Pazar 16:00",
    "Trabzonspor 1-0 Eyüpspor | Pazar 19:00",
    "Başakşehir 4-2 Çorum FK | Pazartesi 20:00"
  ],
  "13. Hafta": [
    "Rizespor 3-2 Kasımpaşa | Cuma 20:00",
    "Alanyaspor 1-2 Konyaspor | Cuma 20:00",
    "Samsunspor 3-1 Gençlerbirliği | Cumartesi 16:00",
    "Gaziantep FK 1-2 Amed SF | Cumartesi 19:00",
    "Çorum FK 0-1 Kocaelispor | Pazar 13:30",
    "Eyüpspor 1-5 Başakşehir | Pazar 16:00",
    "Fenerbahçe 3-0 Erzurumspor | Pazar 19:00",
    "Göztepe 0-1 Trabzonspor | Pazartesi 19:00",
    "Beşiktaş 1-1 Galatasaray | Pazartesi 21:00"
  ],
  "14. Hafta": [
    "Galatasaray 3-2 Rizespor | Cuma 20:00",
    "Konyaspor 2-0 Gaziantep FK | Cumartesi 13:30",
    "Amed SF 1-1 Alanyaspor | Cumartesi 16:00",
    "Başakşehir 2-2 Fenerbahçe | Cumartesi 19:00",
    "Erzurumspor 2-2 Kocaelispor | Pazar 13:30",
    "Gençlerbirliği 0-0 Eyüpspor | Pazar 16:00",
    "Beşiktaş 6-2 Samsunspor | Pazar 16:00",
    "Trabzonspor 3-0 Çorum FK | Pazar 19:00",
    "Kasımpaşa 1-1 Göztepe | Pazartesi 20:00"
  ],
  "15. Hafta": [
    "Çorum FK 0-4 Amed SF | Cuma 20:00",
    "Erzurumspor 0-1 Kasımpaşa | Cumartesi 13:30",
    "Alanyaspor 1-2 Samsunspor | Cumartesi 16:00",
    "Eyüpspor 0-4 Galatasaray | Cumartesi 19:00",
    "Kocaelispor 2-1 Gençlerbirliği | Pazar 13:30",
    "Göztepe 3-1 Konyaspor | Pazar 16:00",
    "Rizespor 2-0 Başakşehir | Pazar 16:00",
    "Fenerbahçe 3-1 Trabzonspor | Pazar 19:00",
    "Gaziantep FK 1-3 Beşiktaş | Pazartesi 20:00"
  ],
  "16. Hafta": [
    "Kasımpaşa 0-0 Fenerbahçe | Cuma 20:00",
    "Amed SF 3-0 Göztepe | Cuma 20:00",
    "Konyaspor 1-0 Eyüpspor | Cumartesi 13:30",
    "Başakşehir 1-1 Erzurumspor | Cumartesi 16:00",
    "Galatasaray 1-1 Alanyaspor | Cumartesi 19:00",
    "Gençlerbirliği 2-1 Çorum FK | Pazar 13:30",
    "Samsunspor 1-1 Gaziantep FK | Pazar 16:00",
    "Beşiktaş 3-0 Rizespor | Pazar 19:00",
    "Trabzonspor 0-1 Kocaelispor | Pazartesi 20:00"
  ],
  "17. Hafta": [
    "Gaziantep FK-Galatasaray | Cuma 20:00",
    "Çorum FK-Konyaspor | Cumartesi 16:00",
    "Fenerbahçe-Amed SF | Cumartesi 19:00",
    "Rizespor-Gençlerbirliği | Pazar 13:30",
    "Erzurumspor-Trabzonspor | Pazar 16:00",
    "Eyüpspor-Samsunspor | Pazar 16:00",
    "Göztepe-Beşiktaş | Pazar 19:00",
    "Kocaelispor-Kasımpaşa | Pazartesi 20:00",  
    "Alanyaspor-Başakşehir | Pazartesi 20:00",  
  ]
};

const TAKIM_RENKLERI = {
  "Galatasaray": { ust: "#FFED00", alt: "#A9043A" },
  "Fenerbahçe": { ust: "#FFED00", alt: "#132444" },
  "Beşiktaş": { ust: "#000000", alt: "#FFFFFF" },
  "Trabzonspor": { ust: "#800020", alt: "#4169E1" },
  "Alanyaspor": { ust: "#F9A11B", alt: "#000000" },
  "Amed SF": { ust: "#00875A", alt: "#E30613" },
  "Başakşehir": { ust: "#F47321", alt: "#004684" },
  "Çorum FK": { ust: "#E30613", alt: "#000000" },
  "Erzurumspor": { ust: "#005CA9", alt: "#FFFFFF" },
  "Eyüpspor": { ust: "#603195", alt: "#FFD800" },
  "Gaziantep FK": { ust: "#E30613", alt: "#000000" },
  "Gençlerbirliği": { ust: "#E30613", alt: "#000000" },
  "Göztepe": { ust: "#FFED00", alt: "#E30613" },
  "Kasımpaşa": { ust: "#00529B", alt: "#FFFFFF" },
  "Kocaelispor": { ust: "#008040", alt: "#000000" },
  "Konyaspor": { ust: "#007A33", alt: "#FFFFFF" },
  "Rizespor": { ust: "#00A550", alt: "#00529B" },
  "Samsunspor": { ust: "#E30613", alt: "#FFFFFF" }
};

const HAFTALIK_DEGERLENDIRMELER = [
  {
    hafta: "16. Hafta",
    metin: "16. haftada Amed SF, Göztepe karşısında aldığı farklı galibiyetle zirve takibini sürdürdü. Konyaspor, ligin son sırasındaki Eyüpspor'u tek golle geçerken Başakşehir, sahasında Erzurumspor ile berabere kaldı. Lider Galatasaray da evinde Alanyaspor karşısında puan kaybetti. Gençlerbirliği, Çorum FK'yi mağlup ederek sıralamada rakibinin önüne geçti. Samsunspor ile Gaziantep FK ise karşılıklı gollerle haftayı beraberlikle tamamladı."
  },
  {
    hafta: "15. Hafta",
    metin: "15. haftanın açılış maçında Amed SF, Çorum FK deplasmanından üç puanla ayrılarak zirve takibini sürdürdü. Kasımpaşa, soğuk deplasmanda Erzurumspor'u mağlup etti. Samsunspor'un galibiyetiyle düşme hattındaki rakibiyle arasındaki puan farkı kapandı. Galatasaray, Eyüpspor deplasmanında zorlanmadan kazandı. Kocaelispor, bir kez daha penaltıdan gol yiyerek savunmasına güvenen fantezi lig oyuncularını üzdü. Rizespor ve Göztepe sahalarında rahat galibiyetler aldı. Haftanın kritik maçında Fenerbahçe, evinde Trabzonspor'u 3-1 mağlup ederken Beşiktaş da son maçta Gaziantep FK karşısında aynı skorla kazandı."
  },
  {
    hafta: "14. Hafta",
    metin: "14. haftada Rizespor, çok sayıda gol fırsatı yakaladığı maçta lider Galatasaray'a mağlup oldu. Gaziantep FK, kritik Konyaspor deplasmanında yakaladığı fırsatları değerlendiremedi ve sahadan 2-0'lık yenilgiyle ayrıldı. Amed SF, gol beklentisinin oldukça altında kaldığı karşılaşmada Alanyaspor ile berabere kaldı. Haftanın en hareketli maçlarından Başakşehir-Fenerbahçe mücadelesi, büyük heyecan ve aksiyonun ardından 2-2 sona erdi. Gol yemeyeceğini düşündüğümüz Kocaelispor, Erzurumspor deplasmanında maçın son bölümünde penaltıdan ve korner organizasyonunun devamında yediği gollerle 2-2 berabere kaldı. Beşiktaş, 10 kişi kalan Samsunspor karşısında farklı galibiyet elde etti. Eyüpspor, Gençlerbirliği deplasmanından sürpriz sayılabilecek bir beraberlikle döndü. Trabzonspor ise Çorum FK karşısında aldığı 3-0'lık net galibiyetle zirve takibini sürdürdü."
  }
];

export default function FiksturIlkYariSayfasi() {
  const [formVerileri] = useState(DATA);
  const hIsimleri = Object.keys(formVerileri);

  const macSatiriniAyristir = (macString) => {
    if (!macString) return { evSahibi: '', evSkor: '-', depSkor: '-', deplasman: '', tarihBilgisi: '' };

    const parcalarTarih = macString.split('|');
    const macKismi = parcalarTarih[0] ? parcalarTarih[0].trim() : '';
    const tarihBilgisi = parcalarTarih[1] ? parcalarTarih[1].trim() : '';
    const skorBulucu = macKismi.match(/\s+(\d+)-(\d+)\s+/);

    if (skorBulucu) {
      const tamSkorMetni = skorBulucu[0];
      const evSkor = skorBulucu[1];
      const depSkor = skorBulucu[2];
      const takimlar = macKismi.split(tamSkorMetni);
      return {
        evSahibi: takimlar[0] ? takimlar[0].trim() : '',
        evSkor: evSkor,
        depSkor: depSkor,
        deplasman: takimlar[1] ? takimlar[1].trim() : '',
        tarihBilgisi: tarihBilgisi
      };
    }

    const tireParcalari = macKismi.split('-');
    if (tireParcalari.length === 2) {
      return {
        evSahibi: tireParcalari[0].trim(),
        evSkor: '-',
        depSkor: '-',
        deplasman: tireParcalari[1].trim(),
        tarihBilgisi: tarihBilgisi
      };
    }

    return { evSahibi: macKismi.trim(), evSkor: '-', depSkor: '-', deplasman: '', tarihBilgisi: tarihBilgisi };
  };

  const renderHalta = (h) => (
    <div key={h} style={{ backgroundColor: '#ffffff', borderRadius: '8px', padding: '14px', border: '1px solid #e2e8f0', boxShadow: '0 1px 2px rgba(0,0,0,0.03)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #cbd5e1', paddingBottom: '6px', marginBottom: '12px' }}>
        <h3 style={{ margin: '0', color: '#132444', fontSize: '15px', fontWeight: 'bold', fontFamily: ICERIK_FONTU }}>{h}</h3>
        <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 'bold', fontFamily: ICERIK_FONTU, backgroundColor: '#f1f5f9', padding: '2px 6px', borderRadius: '4px' }}>
          🗓️ {HAFTA_TARIHLERI[h] || ""}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {formVerileri[h].map((m, i) => {
          const { evSahibi, evSkor, depSkor, deplasman, tarihBilgisi } = macSatiriniAyristir(m);
          const evRenk = TAKIM_RENKLERI[evSahibi] || { ust: '#cbd5e1', alt: '#cbd5e1' };
          const depRenk = TAKIM_RENKLERI[deplasman] || { ust: '#cbd5e1', alt: '#cbd5e1' };
          const evGecis = `linear-gradient(to bottom, ${evRenk.ust} 50%, ${evRenk.alt} 50%)`;
          const depGecis = `linear-gradient(to bottom, ${depRenk.ust} 50%, ${depRenk.alt} 50%)`;

          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '13px', fontWeight: '600', color: '#1e293b', padding: '8px 4px 6px 4px', borderBottom: i !== 8 ? '1px dashed #f1f5f9' : 'none', fontFamily: ICERIK_FONTU, backgroundColor: '#f8fafc', borderRadius: '4px', gap: '4px', position: 'relative' }}>
              <div style={{ flex: '1', textAlign: 'left', paddingLeft: '6px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', borderLeft: '4px solid transparent', borderImage: `${evGecis} 1` }}>
                {evSahibi}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: '0', minWidth: '70px', position: 'relative' }}>
                {tarihBilgisi && (
                  <span style={{ fontSize: '10px', color: '#64748b', fontWeight: '700', marginBottom: '3px', lineHeight: '1', textAlign: 'center', whiteSpace: 'nowrap' }}>
                    {tarihBilgisi}
                  </span>
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <div style={{ width: '28px', height: '24px', backgroundColor: '#E31837', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', borderRadius: '4px', fontSize: '13px' }}>
                    {evSkor}
                  </div>
                  <span style={{ color: '#64748b', fontSize: '12px', fontWeight: 'bold' }}>-</span>
                  <div style={{ width: '28px', height: '24px', backgroundColor: '#E31837', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', borderRadius: '4px', fontSize: '13px' }}>
                    {depSkor}
                  </div>
                </div>
              </div>

              <div style={{ flex: '1', textAlign: 'right', paddingRight: '6px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', borderRight: '4px solid transparent', borderImage: `${depGecis} 1` }}>
                {deplasman}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div style={{ padding: '10px', backgroundColor: '#ffffff', minHeight: '100vh', fontFamily: ICERIK_FONTU }}>
      <Header altBaslik="" />
      <div className="w-full mx-auto max-w-[650px] lg:max-w-[1024px]" style={{ fontFamily: ICERIK_FONTU }}>
        <Navbar aktifSayfa="fikstur1" />

        <div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '16px' }}>
          <h1 style={{ fontSize: '16px', color: '#1e293b', fontWeight: 'bold', fontFamily: BAŞLIK_FONTU, margin: 0 }}>
            Süper Lig 1. Yarı Fikstür ve Maç Sonuçları
          </h1>
        </div>

        <div style={{ padding: '12px 14px', backgroundColor: '#f0fdf4', borderRadius: '8px', border: '1px solid #bbf7d0', marginBottom: '20px', fontSize: '14px', lineHeight: '1.5', color: '#166534', fontFamily: ICERIK_FONTU, width: '100%' }}>
          Süper Lig'in ilk yarısında oynanan maçların sonuçlarını ve kalan haftaların fikstürünü bu sayfadan takip edebilirsiniz. Tamamlanan karşılaşmaların skorları ile oynanacak maçların tarih ve saat bilgileri haftalara göre sıralanmıştır. Böylece geçmiş maç sonuçlarını inceleyebilir, ilk devrenin kalan maç takvimini takip edebilirsiniz. <strong>Son güncelleme: 28.12.2026 17:00</strong>
        </div>

        <div className="flex lg:hidden justify-center gap-2 mb-4">
          <Link href="/fikstur-ilk-yari" style={{ fontSize: '12px', fontFamily: ICERIK_FONTU, padding: '4px 14px', borderRadius: '12px', backgroundColor: '#22c55e', color: '#ffffff', fontWeight: 'bold', textDecoration: 'none', border: '1px solid #166534', WebkitTapHighlightColor: 'transparent' }}>
            1. Yarı
          </Link>
          <Link href="/fikstur-ikinci-yari" style={{ fontSize: '12px', fontFamily: ICERIK_FONTU, padding: '4px 14px', borderRadius: '12px', backgroundColor: '#f8fafc', color: '#db2777', fontWeight: 'bold', textDecoration: 'none', border: '1px solid #fce7f3', WebkitTapHighlightColor: 'transparent' }}>
            2. Yarı
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {hIsimleri.slice(0, 9).map((h) => renderHalta(h))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px', marginTop: '20px' }}>
          {hIsimleri.slice(9).map((h) => renderHalta(h))}
        </div>

        <div style={{ marginTop: '30px', marginBottom: '10px', padding: '15px', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0', fontFamily: ICERIK_FONTU }}>
          <h2 style={{ fontSize: '15px', fontWeight: 'bold', color: '#0f172a', margin: '0 0 8px 0' }}>
            Süper Lig 1. Yarı Fikstürü Kadro Planlamasında Nasıl Kullanılır?
          </h2>
          <p style={{ fontSize: '14px', color: '#475569', lineHeight: '1.6', margin: '0 0 14px 0' }}>
            Fantezi futbol kadrosu oluştururken yalnızca bir sonraki maç haftasına değil, önümüzdeki üç veya dört haftalık fikstür akışına da bakmak faydalı olabilir. Takımların rakiplerinin yanı sıra maçların oynanacağı gün ve saatleri incelemek, transfer ve kadro tercihlerini planlamaya yardımcı olur. Özellikle Cuma günü oynanan karşılaşmalarda ilk 11 açıklamalarının takip edilmesi, kadro kilidi öncesinde oyuncuların durumunu değerlendirmek açısından önemlidir. Geçmiş haftaların sonuçları ise takımların zorlu eşleşmelerdeki performansını karşılaştırmak için kullanılabilir. Sezonun ikinci yarı fikstürü ve rövanş eşleşmeleri için menüdeki ilgili bağlantıyı kullanabilirsiniz.
          </p>

          {HAFTALIK_DEGERLENDIRMELER.map((degerlendirme) => (
            <div key={degerlendirme.hafta}>
              <h2 style={{ fontSize: '15px', fontWeight: 'bold', color: '#0f172a', margin: '0 0 8px 0' }}>
                {degerlendirme.hafta} Maçlarından Öne Çıkanlar
              </h2>
              <p style={{ fontSize: '14px', color: '#475569', lineHeight: '1.6', margin: degerlendirme.hafta === "14. Hafta" ? 0 : '0 0 14px 0' }}>
                {degerlendirme.metin}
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