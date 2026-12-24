'use client';
import Link from 'next/link';
import { Navbar, Header, Footer, ICERIK_FONTU, BAŞLIK_FONTU } from '../utils';

export default function GizlilikPolitikasiSayfasi() {
  return (
    <div className="p-3 bg-white min-h-screen text-slate-800 antialiased" style={{ fontFamily: ICERIK_FONTU }}>
      <Header altBaslik="Yasal Bilgilendirmeler ve Sözleşmeler" />

      <div className="w-full mx-auto max-w-[650px] lg:max-w-[1024px]" style={{ fontFamily: ICERIK_FONTU }}>
        <Navbar aktifSayfa="gizlilik" />

        <div className="w-full flex flex-col gap-4">

          {/* ÜST ALAN */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', marginBottom: '16px' }}>
            <Link href="/" className="inline-flex items-center gap-2 text-sm font-extrabold text-slate-500 hover:text-[#132444] transition-colors group">
              <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Anasayfaya Dön
            </Link>
          </div>

          <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 shadow-2xs text-slate-600 text-[14px] leading-relaxed flex flex-col gap-4">

            <h2 style={{ fontSize: '16px', color: '#132444', fontWeight: 'bold', borderBottom: '1px solid #e2e8f0', paddingBottom: '8px', margin: 0 }}>
              🔒 Gizlilik Politikası & Çerez Politikası
            </h2>

            <p>
              <strong className="text-slate-800">FanteFut</strong> olarak ziyaretçilerimizin gizliliğine ve kişisel verilerinin korunmasına önem veriyoruz. Bu politika; platformumuzu ziyaret ettiğinizde işlenebilecek teknik veriler, çerezlerin kullanım amaçları ve üçüncü taraf hizmetlerin veri işleme süreçleri hakkında bilgi vermek amacıyla hazırlanmıştır.
            </p>

            <h3 className="text-[15px] text-[#132444] font-bold mt-2" style={{ fontFamily: BAŞLIK_FONTU }}>1. Teknik Veriler ve Sistem Kayıtları</h3>
            <p>
              Web sitelerinin çalışması, güvenliğinin sağlanması ve teknik sorunların tespit edilmesi amacıyla sunucu ve sistem kayıtları oluşturulabilir. Bu kayıtlar; IP adresi, internet servis sağlayıcısı, tarayıcı ve işletim sistemi bilgileri, ziyaret edilen sayfalar ve erişim zamanları gibi teknik verileri içerebilir. Bu bilgilerin işlenme kapsamı, kullanılan barındırma ve altyapı hizmetlerine bağlı olarak değişebilir. Söz konusu veriler, hizmetin işletilmesi, güvenliğin sağlanması ve teknik performansın değerlendirilmesi gibi amaçlarla kullanılabilir.
            </p>

            <h3 className="text-[15px] text-[#132444] font-bold mt-2" style={{ fontFamily: BAŞLIK_FONTU }}>2. Çerezler (Cookies) ve Üçüncü Taraf Hizmetler</h3>
            <p>
              FanteFut'ta çerezler ve benzeri teknolojiler; sitenin çalışmasını desteklemek, kullanıcı tercihlerini hatırlamak, ziyaretçi trafiğini değerlendirmek ve reklam hizmetlerinin sunulmasına yardımcı olmak amacıyla kullanılabilir. Sitemizde Google Analytics ve Google AdSense gibi üçüncü taraf hizmetler kullanılmaktadır. Bu hizmetler, kendi çalışma ve gizlilik politikaları kapsamında çerezlerden veya benzeri teknolojilerden yararlanabilir. Google'ın veri işleme uygulamaları hakkında ayrıntılı bilgi için <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline font-bold hover:text-blue-800 transition-colors">Google Gizlilik ve Şartlar</a> sayfasını inceleyebilirsiniz.
            </p>

            <h3 className="text-[15px] text-[#132444] font-bold mt-2" style={{ fontFamily: BAŞLIK_FONTU }}>3. Google AdSense ve Reklam Çerezleri</h3>
            <p>
              FanteFut'ta Google AdSense reklam hizmetinin kullanılması için gerekli teknik entegrasyon bulunmaktadır. Reklamların gösterimi ve kişiselleştirilmesi, Google'ın hizmet koşullarına, kullanıcı tercihlerine ve geçerli izin ayarlarına bağlıdır. Google ve üçüncü taraf reklam sağlayıcıları, reklamların sunulması ve performansının ölçülmesi gibi amaçlarla çerezlerden veya benzeri teknolojilerden yararlanabilir. Google'ın veri işleme uygulamaları hakkında ayrıntılı bilgi için <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline font-bold hover:text-blue-800 transition-colors">Google Gizlilik ve Şartlar</a> sayfasını inceleyebilirsiniz. Kişiselleştirilmiş reklam tercihlerinizi yönetmek için <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline font-bold hover:text-blue-800 transition-colors">Google Reklam Ayarları</a> sayfasını ziyaret edebilirsiniz.
            </p>

            <h3 className="text-[15px] text-[#132444] font-bold mt-2" style={{ fontFamily: BAŞLIK_FONTU }}>4. Kullanıcı Tercihleri ve Politika Güncellemeleri</h3>
            <p>
              Kullanıcılar, tarayıcılarının ayarları üzerinden çerezleri yönetebilir, kısıtlayabilir veya silebilir. Ancak bazı çerezlerin devre dışı bırakılması sitenin belirli işlevlerinin çalışmasını etkileyebilir. Çerez ve reklam tercihleri, ilgili hizmetlerin sunduğu izin ve tercih araçları üzerinden de yönetilebilir. Bu politika, kullanılan hizmetlerdeki veya yürürlükteki düzenlemelerdeki değişikliklere bağlı olarak güncellenebilir. Güncel metin bu sayfada yayımlanır.
            </p>

          </div>

          <Footer />
        </div>
      </div>
    </div>
  );
}