'use client';
import Link from 'next/link';
import { Navbar, Header, Footer, ICERIK_FONTU } from '../utils';

export default function SiteHakkindaSayfasi() {
  return (
    <div className="p-3 bg-white min-h-screen text-slate-800 antialiased" style={{ fontFamily: ICERIK_FONTU }}>
      <Header altBaslik="Site Bilgileri & Kurumsal Bilgilendirme" />

      <div className="w-full mx-auto max-w-[650px] lg:max-w-[1024px]" style={{ fontFamily: ICERIK_FONTU }}>
        <Navbar aktifSayfa="hakkinda" />

        <div className="w-full flex flex-col gap-4">
          
          {/* SİTENİN GÖRSEL STANDARTLARINA GÖRE HİZALANMIŞ ÜST ALAN BOŞLUĞU */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', marginBottom: '16px' }}>
            <Link href="/" className="inline-flex items-center gap-2 text-sm font-extrabold text-slate-500 hover:text-[#132444] transition-colors group">
              <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Anasayfaya Dön
            </Link>
          </div>

          {/* 📚 HAKKIMIZDA & VİZYON */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-2xs">
            <h2 className="text-lg text-[#132444] font-bold mb-2">ℹ️ Hakkımızda</h2>
            <p className="text-slate-600 text-[14.5px] leading-relaxed">
              <strong className="text-slate-800 font-bold">FanteFut</strong>, Süper Lig fantezi futbol oyuncularına yönelik bilgi, analiz ve istatistik platformudur. Amacımız; futbolseverlerin kadro oluşturma, oyuncu seçimi ve transfer tercihlerinde yararlanabilecekleri güncel ve anlaşılır verileri tek bir platformda sunmaktır.

Sakat, cezalı, kadro dışı ve şüpheli oyuncu bilgileri başta olmak üzere; haftalık oyuncu önerileri, futbolcu istatistikleri, takım form durumları, iç saha ve deplasman performansları, fikstür ve puan durumu gibi farklı içerikler hazırlıyoruz.

Ayrıca Kadronu Dene aracıyla kullanıcıların kendi bütçelerine göre kadrolar oluşturup farklı oyuncu kombinasyonlarını deneyebilmelerini sağlıyoruz.

FanteFut bağımsız bir platformdur. Sunulan veriler ve analizler kendi veri altyapımızda işlenerek kullanıcılarımıza aktarılır.

            </p>
          </div>

          {/* 🏢 KÜNYE VE VİZYONUMUZ */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-2xs">
            <h2 className="text-lg text-[#132444] font-bold mb-2">🎯 Vizyonumuz</h2>
            <p className="text-slate-600 text-[14.5px] leading-relaxed">
              Fantezi lig oyununu oynayanların ihtiyaç duyduğu bilgi ve istatistiklere kolayca ulaşabildiği, sade, güvenilir ve kullanışlı bir platform olmak. Süper Lig'e yönelik veri ve analiz içeriklerimizi geliştirerek fantezi futbol deneyimine katkı sağlamayı hedefliyoruz.
            </p>
          </div>

          <Footer />
        </div>
      </div>
    </div>
  );
}
