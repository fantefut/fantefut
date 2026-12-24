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

          {/* ANASAYFA BAĞLANTISI */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', marginBottom: '16px' }}>
            <Link href="/" className="inline-flex items-center gap-2 text-sm font-extrabold text-slate-500 hover:text-[#132444] transition-colors group">
              <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Anasayfaya Dön
            </Link>
          </div>

          {/* HAKKIMIZDA */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-2xs">
            <h2 className="text-[15px] text-[#132444] font-bold mb-2">ℹ️ Hakkımızda</h2>

            <p className="text-slate-600 text-[14px] leading-relaxed">
              <strong className="text-slate-800 font-bold">FanteFut</strong>, TFF Fantezi Lig oyuncularına yönelik bilgi, istatistik ve analiz içerikleri sunan bağımsız bir platformdur. Amacımız, kullanıcıların kadro oluşturma, oyuncu seçimi ve transfer tercihlerinde yararlanabilecekleri futbol verilerini ve değerlendirmelerini anlaşılır bir şekilde bir araya getirmektir.
            </p>

            <p className="text-slate-600 text-[14px] leading-relaxed mt-3">
              Sitemizde sakat, cezalı, kadro dışı ve forma durumu belirsiz oyunculara ilişkin bilgiler; haftalık oyuncu önerileri, futbolcu ve takım istatistikleri, form değerlendirmeleri, iç saha ve deplasman performansları, fikstür ve puan durumu gibi içerikler yer alır.
            </p>

            <p className="text-slate-600 text-[14px] leading-relaxed mt-3">
              Kadronu Dene aracı sayesinde kullanıcılar kendi bütçelerine göre farklı oyuncu kombinasyonları oluşturabilir ve kadro seçeneklerini karşılaştırabilir.
            </p>

            <p className="text-slate-600 text-[14px] leading-relaxed mt-3">
              İçerikler hazırlanırken futbol istatistikleri ve güncel bilgiler ilgili kaynaklardan derlenir, kontrol edilir ve FanteFut'un kendi değerlendirmeleriyle sunulur. İstatistiksel veriler, tahminler ve editoryal yorumlar birbirinden ayrı ele alınır.
            </p>
          </div>

          {/* FF-VİA ÇALIŞMA YÖNTEMİ */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-2xs">
            <h2 className="text-[15px] text-[#132444] font-bold mb-2">📊 FF-VİA Nedir?</h2>

            <p className="text-slate-600 text-[14px] leading-relaxed">
              <strong className="text-slate-800 font-bold">FanteFut Veri ve İstatistik Analiz Sistemi (FF-VİA)</strong>, futbol istatistiklerini ve maçla ilgili performans göstergelerini belirli bir yöntem çerçevesinde değerlendirerek fantezi lig oyuncularına yönelik analizler üretmek amacıyla oluşturulan FanteFut analiz sistemidir.
            </p>

            <p className="text-slate-600 text-[14px] leading-relaxed mt-3">
              FF-VİA kapsamında analiz süreci birkaç aşamadan oluşur:
            </p>

            <ul className="list-disc pl-5 mt-2 space-y-2 text-slate-600 text-[14px] leading-relaxed">
              <li>
                <strong className="text-slate-800">Veri toplama:</strong> Oyuncu ve takımlara ait performans istatistikleri ile maç bilgileri belirlenen kaynaklardan derlenir.
              </li>
              <li>
                <strong className="text-slate-800">Verileri düzenleme:</strong> Farklı ölçümlerdeki veriler kontrol edilir ve karşılaştırmaya uygun hale getirilir.
              </li>
              <li>
                <strong className="text-slate-800">İstatistiksel değerlendirme:</strong> Gol, asist, 90 dakika başına üretim, kaleci performansı ve takım istatistikleri gibi göstergeler birlikte incelenir.
              </li>
              <li>
                <strong className="text-slate-800">Maç ve fikstür analizi:</strong> Rakibin performansı, iç saha ve deplasman durumu, takımın formu ve oyuncuların mevcut durumları değerlendirmeye dahil edilir.
              </li>
              <li>
                <strong className="text-slate-800">Fantezi lig değerlendirmesi:</strong> Elde edilen bulgular oyuncu seçimi, kadro oluşturma ve haftalık tercihleri destekleyecek şekilde yorumlanır.
              </li>
              <li>
                <strong className="text-slate-800">Kontrol ve yayınlama:</strong> Analiz sonuçları gözden geçirilir; istatistiksel veriler, tahminler ve yorumlar birbirinden ayrılarak sunulur.
              </li>
            </ul>

            <p className="text-slate-600 text-[14px] leading-relaxed mt-3">
              FF-VİA, 2026-27 Süper Lig sezonunun 17. haftasından itibaren FanteFut analizlerinde kullanılmaya başlanmıştır. Bu tarihten itibaren yayımlanan analizlerde sistemin belirlenen değerlendirme yöntemi esas alınmaktadır.
            </p>
          </div>

          {/* VERİ KAYNAKLARI */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-2xs">
            <h2 className="text-[15px] text-[#132444] font-bold mb-2">🔎 Veri Kaynakları</h2>

            <p className="text-slate-600 text-[14px] leading-relaxed">
              FF-VİA analizlerinde oyuncu ve takım performansına ilişkin istatistiksel veriler için <strong className="text-slate-800">FBref</strong> başta olmak üzere ilgili futbol veri kaynaklarından yararlanılır. Gol ve asist sıralamaları ise Süper Lig karşılaşmalarının takip edilmesiyle oluşturulur. Maçlarda kaydedilen oyuncu katkıları farklı istatistik kaynaklarıyla karşılaştırılarak kontrol edilir. Maç programı, oyuncuların kadro durumları ve güncel gelişmeler de ilgili resmi ve güvenilir kaynaklardan takip edilir.
            </p>

            <p className="text-slate-600 text-[14px] leading-relaxed mt-3">
              Kaynaklardan elde edilen veriler ile FanteFut tarafından yapılan analiz, yorum ve çıkarımlar birbirinden ayrı tutulur. Kullanılan veri kaynakları ve ölçümler, ilgili analizin içeriğine göre değişebilir. İstatistiksel tahminler kesin sonuç veya resmi maç verisi olarak değerlendirilmemelidir.
            </p>
          </div>

          {/* VİZYONUMUZ */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-2xs">
            <h2 className="text-[15px] text-[#132444] font-bold mb-2">🎯 Vizyonumuz</h2>

            <p className="text-slate-600 text-[14px] leading-relaxed">
              Fantezi lig oyuncularının ihtiyaç duyduğu bilgileri farklı kaynaklarda aramak zorunda kalmadan, anlaşılır ve kullanışlı bir platform üzerinden takip edebilmesini hedefliyoruz. Süper Lig'e yönelik güncel futbol verilerini, istatistiksel karşılaştırmaları ve özgün değerlendirmeleri bir araya getirerek kullanıcıların kadro tercihlerini daha bilinçli yapmalarına katkı sağlamayı amaçlıyoruz.
            </p>

            <p className="text-slate-600 text-[14px] leading-relaxed mt-3">
              FanteFut olarak içeriklerimizi ve analiz yöntemlerimizi geliştirmeye, veri değerlendirme süreçlerimizi daha sistemli hale getirmeye ve fantezi lig deneyimine fayda sağlayacak yeni araçlar sunmaya devam edeceğiz.
            </p>
          </div>

          <Footer />
        </div>
      </div>
    </div>
  );
}