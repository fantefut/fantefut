'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Navbar, Header, Footer, BAŞLIK_FONTU, ICERIK_FONTU } from '../utils';
import ScrollToTop from '../ScrollToTop';

// 🏆 SEÇKİN TAKIM İSTATİSTİK VERİ HAVUZU (Savunma Odaklı xGA ve Yenilenen Sıralama)
const TAKIM_ISTATISTIK_DATA = {
  "xG (Gol Beklentisi-Lig Toplamı)": [
{ takim: "Galatasaray", deger: "34,3", ekBilgi: "1" },
{ takim: "Fenerbahçe", deger: "34,1", ekBilgi: "6" },
{ takim: "Beşiktaş", deger: "32,9", ekBilgi: "2" },
{ takim: "Amed SF", deger: "30,6", ekBilgi: "4" },
{ takim: "Trabzonspor", deger: "28,8", ekBilgi: "3" }
  ],
  "xGA (Verilen Gol Beklentisi-Lig Toplamı)": [
  { takim: "Beşiktaş", deger: "14,5", ekBilgi: "2" },
  { takim: "Amed SF", deger: "15,9", ekBilgi: "4" },
  { takim: "Galatasaray", deger: "18,4", ekBilgi: "1" },
  { takim: "Kocaelispor", deger: "18,4", ekBilgi: "5" },
  { takim: "Konyaspor", deger: "18,9", ekBilgi: "12" }
  ],
  "Topla Oynama (Maç Başı Ortalama)": [
{ takim: "Beşiktaş", deger: "%61,6", ekBilgi: "2" },
{ takim: "Galatasaray", deger: "%59,0", ekBilgi: "1" },
{ takim: "Fenerbahçe", deger: "%57,9", ekBilgi: "6" },
{ takim: "Trabzonspor", deger: "%54,3", ekBilgi: "3" },
{ takim: "Başakşehir", deger: "%52,4", ekBilgi: "8" }
  ],
  "Karşılıklı Gol (Lig Maçları)": [
  { takim: "Kasımpaşa", deger: "%63", ekBilgi: "dep Kocaelispor" },
  { takim: "Göztepe", deger: "%63", ekBilgi: "ev Beşiktaş" },
  { takim: "Başakşehir", deger: "%63", ekBilgi: "dep Alanyaspor" },
  { takim: "Galatasaray", deger: "%63", ekBilgi: "dep Gaziantep FK" },
  { takim: "Amed SF", deger: "%56", ekBilgi: "dep Fenerbahçe" }
]
};

export default function TakimlarIstatistikSayfasi() {
  const [istatistikler] = useState(TAKIM_ISTATISTIK_DATA);

  const renderTablo = (baslik, liste, emoji, ozelAnahtar, altBilgiMetni, seoMetni) => (
    <div key={ozelAnahtar} style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden', marginBottom: '20px' }}>
      <div style={{ backgroundColor: '#f8fafc', padding: '10px 12px', fontWeight: 'bold', color: '#132444', borderBottom: '2px solid #e2e8f0', fontSize: '0.95rem' }}>
        {emoji} {baslik}
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '12px', backgroundColor: '#ffffff' }}>
        <tbody>
          {liste.map((v, i) => (
            <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
              <td style={{ padding: '10px 12px', fontWeight: 'bold', color: '#64748b', width: '25px', textAlign: 'center', fontSize: '13px' }}>
                {i + 1}
              </td>
              <td style={{ padding: '10px 12px' }}>
                <div style={{ fontWeight: '700', color: '#334155', fontSize: '14px', letterSpacing: '-0.2px' }}>
                  {v.takim}
                </div>
                <div style={{ fontSize: '11px', color: '#64748b', fontWeight: '500', marginTop: '2px' }}>
                  {altBilgiMetni} • <span style={{ color: '#b45309', fontWeight: 'bold' }}>{v.ekBilgi}</span>
                </div>
              </td>
              <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: '850', color: '#132444', fontSize: '1.05rem', paddingRight: '20px' }}>
                {v.deger}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{
        padding: '10px 12px',
        backgroundColor: '#f8fafc',
        borderTop: '1px solid #e2e8f0',
        fontSize: '11px',
        lineHeight: '1.4',
        color: '#475569',
        fontFamily: 'Verdana, sans-serif',
      }}>
        {seoMetni}
      </div>
    </div>
  );

  return (
    <div style={{ padding: '10px', backgroundColor: '#ffffff', minHeight: '100vh', fontFamily: ICERIK_FONTU }}>
      <Header altBaslik="" />
      
      <div className="w-full mx-auto max-w-[650px] lg:max-w-[1024px]" style={{ fontFamily: ICERIK_FONTU }}>
        <Navbar aktifSayfa="takim-istatistikleri" />

        {/* STANDART BOŞLUKLU BAŞLIK BLOKU */}
        <div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '16px' }}>
          <h1 style={{ fontSize: '1.0rem', color: '#1e293b', fontWeight: 'bold', fontFamily: BAŞLIK_FONTU, margin: 0 }}>
            Süper Lig Takım İstatistikleri
          </h1>
        </div>

        {/* YENİ EKLENEN STANDART YEŞİL KUTU */}
        <div style={{
          padding: '12px 14px',
          backgroundColor: '#f0fdf4',
          borderRadius: '8px',
          border: '1px solid #bbf7d0',
          marginBottom: '16px',
          fontSize: '13px',
          lineHeight: '1.5',
          color: '#166534',
          fontFamily: ICERIK_FONTU,
          width: '100%'
        }}>
          Fantezi liglerde sadece oyuncu seçimi değil, oyuncuların formasını giydiği takımların oyun üstünlükleri ve zafiyetleri de önemlidir. Başarılı kadrolar kurmak adına takım istatistiklerini göz önünde bulundurmanızın faydalı olacağını düşünüyoruz. Tablolardaki 'dep' ve 'ev' karşılaşacakları takımlarla maçların nerede oynanacağıdır. Oyuncu istatistikleri için alttan ilgili düğmeye basıp diğer sayfaya geçebilirsiniz. <strong>Son güncelleme: 21.12.2026 23:01</strong>
        </div>

        {/* 🔄 İSTATİSTİKLER ALT SAYFA GEÇİŞ DÜĞMELERİ */}
        <div className="flex justify-center items-center gap-2 mb-5 w-full">
          <Link href="/oyuncular" style={{
            fontSize: '11.5px',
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
          }}>
            Oyuncu İstatistikleri
          </Link>
          <Link href="/takim-istatistikleri" style={{
            fontSize: '11.5px',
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
          }}>
            Takım İstatistikleri
          </Link>
        </div>
        {/* 1. ⚽ xG TABLOSU */}
        {renderTablo(
          "En Çok xG (Lig Maçları Toplamı) Üreten Takımlar", 
          istatistikler["xG (Gol Beklentisi-Lig Toplamı)"], 
          "⚽", 
          "ist-takimxg",
          "Lig Sıralaması",
          "Gol beklentisi (xG) verisi, maç başına hücum üretkenliği en yüksek kulüpleri ortaya koyar. Rakip ceza sahasında sürekli tehlike yaratan ve hücum gücü yüksek olan ekiplerin as forvetlerine yönelmek fantezi lig puanlarınızı artırabilir. Ligde 6. sırada olmasına rağmen Fenerbahçe bu alanda bu hafta da ikinci sırada."
        )}

        {/* 2. 🧱 xGA (VERİLEN GOL BEKLENTİSİ) TABLOSU - EN DÜŞÜK DEĞER ODDAKLI */}
        {renderTablo(
          "En Az Gol Beklentisi (Lig Maçları Toplamı xGA) Veren Takımlar", 
          istatistikler["xGA (Verilen Gol Beklentisi-Lig Toplamı)"], 
          "🧱", 
          "ist-takimxga",
          "Lig Sıralaması",
          "Kalesinde rakiplerine en az net gol şansı tanıyan, savunma disiplini en yüksek takımların listesidir. Düşük xGA değerine sahip takımlar rakiplerine daha az gol pozisyonu verdiği için kaleci ve savunma oyuncusu seçimlerinde değerlendirilebilir. Beşiktaş'ın oyun anlayışı bu listede neden zirvede olduğunun en net göstergesi. FanteFut'un en favori savunma takımlarından Kocaelispor listede bu hafta 4. sırada. Sürpriz ise ligde 12. olan Konyaspor'un ilk 5'e girmesi. Fenerbahçe'yi merak edenlere; xGA:20.8 ile yedinci en az."
        )}

        {/* 3. 👟 TOPLA OYNAMA TABLOSU */}
        {renderTablo(
          "Topla Oynama Yüzdesi (Maç Başı Ortalama) En Yüksek Takımlar", 
          istatistikler["Topla Oynama (Maç Başı Ortalama)"], 
          "👟", 
          "ist-toplaoynama",
          "Lig Sıralaması",
          "Maç içerisinde topa daha fazla hükmeden ve pas trafiğini yönlendiren takımlar, doğrudan fantezi puan getirmeyeceği gibi hücum potansiyeli hakkında fikir verir. Büyük bütçeli ekipler topa yön verme konusunda ligin liderliğini üstlenirken, Başakşehir takibini sürdürüyor."
        )}
        
        {/* 4. 🤝 KARŞILIKLI GOL (KG) TABLOSU */}
        {renderTablo(
          "Karşılıklı Gol (Lig Maçları KG) Oranı En Yüksek Takımlar", 
          istatistikler["Karşılıklı Gol (Lig Maçları)"], 
          "🤝", 
          "ist-takimkg",
          "Gelecek Maç",
          "Hem hücumda üretken olan hem de kalesini kapatmakta zorlanan, yani maçları bol gollü geçen ekiplerin Karşılıklı Gol Var yüzdeleridir. Bu takımların sıradaki rakiplerine bakarak hem hücum hattından güvenle oyuncu seçebilir hem de gol yememe bonusu beklediğiniz kaleci ve stoper tercihlerinizde bu ekiplerden uzak durabilirsiniz. <strong>Uğur Uçar sonrası Alanyaspor'un hücum anlayışı nedeniyle Başakşehir maçı bu tabloya bakınca dikkat çekici olacak gibi görünüyor.</strong>"
        )}

        {/* 📝 SEO UYUMLU DETAYLI BİLGİLENDİRME METNİ */}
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
          Takım İstatistikleri Nasıl Değerlendirilir? Takımların hücum ve savunma istatistiklerini birlikte değerlendirmek, haftalık oyuncu seçimlerinde daha kapsamlı bir bakış açısı sağlar. Yüksek xG üreten ekipler hücum oyuncuları, düşük xGA değerine sahip ekipler ise kaleci ve savunma tercihleri açısından incelenebilir. Bu verileri rakip analizi ve oyuncuların bireysel performanslarıyla birlikte değerlendirebilirsiniz. Veriler tarafsız analiz süreçleri adına global sağlayıcı FotMob'dan alınıp Süper Lig değişkenleri ile harmanlanarak en yararlı transfer seçimlerini yapabilmeniz için özelleştirilmiştir.
        </div>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
