import Link from 'next/link';

// Yazı tipi tanımlamaları
export const BAŞLIK_FONTU = '"Segoe UI", "Verdana", "Myanmar Text", cursive, sans-serif';
export const ICERIK_FONTU = '"Palatino Linotype", "Book Antiqua", Palatino, serif';

export const getMenuButonStili = (sayfa, aktif) => {
  const bStil = { 
    textDecoration: 'none', 
    fontSize: '11px', 
    fontWeight: aktif ? 'bold' : '500', 
    fontFamily: ICERIK_FONTU, 
    padding: '3px 8px', 
    borderRadius: '15px', 
    display: 'inline-block', 
    border: '1px solid transparent', 
    boxShadow: '0 1px 2px rgba(0,0,0,0.03)', 
    whiteSpace: 'nowrap' 
  };
  
  if (sayfa === 'eksik') return { ...bStil, backgroundColor: '#eff6ff', color: '#1e40af', borderColor: aktif ? '#1e40af' : '#dbeafe' };
  if (sayfa === 'form') return { ...bStil, backgroundColor: '#f0fdf4', color: '#166534', borderColor: aktif ? '#166534' : '#dcfce7' };
  if (sayfa === 'icdis') return { ...bStil, backgroundColor: '#fff7ed', color: '#9a3412', borderColor: aktif ? '#9a3412' : '#ffedd5' };
  if (sayfa === 'fikstur1') return { ...bStil, backgroundColor: '#ecfdf5', color: '#059669', borderColor: aktif ? '#059669' : '#a7f3d0' };
  if (sayfa === 'fikstur2') return { ...bStil, backgroundColor: '#fdf2f8', color: '#9d174d', borderColor: aktif ? '#9d174d' : '#fce7f3' }; 
  if (sayfa === 'kadro') return { ...bStil, backgroundColor: '#eef2ff', color: '#4f46e5', borderColor: aktif ? '#4f46e5' : '#c7d2fe' };
  if (sayfa === 'puan') return { ...bStil, backgroundColor: '#f0fdfa', color: '#115e59', borderColor: aktif ? '#115e59' : '#ccfbf1' };
  if (sayfa === 'krallik') return { ...bStil, backgroundColor: '#fff1f2', color: '#9f1239', borderColor: aktif ? '#9f1239' : '#ffe4e6' };
  if (sayfa === 'yildiz') return { ...bStil, backgroundColor: '#fef3c7', color: '#92400e', borderColor: '#fef3c7' };
  if (sayfa === 'blog') return { ...bStil, backgroundColor: '#fffbeb', color: '#b45309', borderColor: aktif ? '#b45309' : '#fef3c7' };
  if (sayfa === 'oyuncular') return { ...bStil, backgroundColor: '#f0f9ff', color: '#0369a1', borderColor: aktif ? '#0369a1' : '#bae6fd' };
  return { ...bStil, backgroundColor: '#fecdd3', color: '#9f1239', borderColor: aktif ? '#9f1239' : '#fecdd3' };
};

export function Header({ altBaslik }) {
  return (
    <div className="site-header flex flex-col items-center text-center pt-0.5 pb-0">
      <Link href="/" className="no-underline inline-block">
        <img 
          src="/logo.png" 
          alt="FanteFut Logo" 
          className="header-logo block mx-auto w-[60px] h-[60px] object-contain mb-0" 
        />
      </Link>
      <Link href="/" className="no-underline">
        <h1 className="brand-name font-bold italic m-0 text-[#132444] text-[2.2rem] tracking-[0.5px] leading-[1.0]" style={{ fontFamily: BAŞLIK_FONTU }}>
          FanteFut
        </h1>
      </Link>
    </div>
  );
}

export function Navbar({ aktifSayfa }) {
  return (
    <div className="ff-page-container mx-auto mb-1 pb-1 border-b border-slate-100 flex flex-col items-center justify-center w-full max-w-[650px] lg:max-w-[1024px] box-border" style={{ marginTop: '12px' }}>
      <div className="w-full flex flex-wrap justify-center gap-x-1.5 gap-y-2 lg:flex-nowrap lg:flex-row lg:justify-center">
        
        <div style={{ display: 'flex', gap: '5px', justifyContent: 'center' }}>
          <Link href="/" style={getMenuButonStili('eksik', aktifSayfa === 'eksik')} className="ff-tab-button">Eksik Listesi</Link>
          <Link href="/haftanin-yildizlari" style={{ ...getMenuButonStili('yildiz', aktifSayfa === 'yildiz'), backgroundColor: '#fdf2f8', color: '#db2777', borderColor: aktifSayfa === 'yildiz' ? '#db2777' : '#fbcfe8' }} className="ff-tab-button">En İyiler</Link>
          <Link href="/haftanin-analizi" style={{ ...getMenuButonStili('analiz', aktifSayfa === 'analiz'), backgroundColor: '#f5f3ff', color: '#7c3aed', borderColor: aktifSayfa === 'analiz' ? '#7c3aed' : '#ddd6fe' }} className="ff-tab-button">Tüyolar</Link>
          <Link 
  href="/oyuncular" 
  style={getMenuButonStili('oyuncular', aktifSayfa === 'oyuncular' || aktifSayfa === 'takim-istatistikleri')} 
  className="ff-tab-button"
>
  İstatistikler
</Link>

          <Link href="/blog" style={getMenuButonStili('blog', aktifSayfa === 'blog')} className="ff-tab-button">Blog 📰</Link>
        </div>

        <div style={{ display: 'flex', gap: '5px', justifyContent: 'center' }}>
          <Link href="/kadronu-dene" style={getMenuButonStili('kadro', aktifSayfa === 'kadro')} className="ff-tab-button">Kadro</Link>
          <Link href="/puan-durumu" style={getMenuButonStili('puan', aktifSayfa === 'puan')} className="ff-tab-button">Puan Durumu</Link>
          <Link href="/kralliklar" style={getMenuButonStili('krallik', aktifSayfa === 'krallik')} className="ff-tab-button">Gol & Asist</Link>
          
          <span className="inline-block lg:hidden">
            <Link href="/form-durumu" style={getMenuButonStili('form', aktifSayfa === 'form' || aktifSayfa === 'icdis')} className="ff-tab-button">Form Durumu</Link>
          </span>
          <span className="hidden lg:contents">
            <Link href="/form-durumu" style={getMenuButonStili('form', aktifSayfa === 'form')} className="ff-tab-button">Form Durumu</Link>
            <Link href="/ic-dis-saha" style={getMenuButonStili('icdis', aktifSayfa === 'icdis')} className="ff-tab-button">İç-Dış Saha Form</Link>
          </span>

          <span className="inline-block lg:hidden">
            <Link href="/fikstur-ilk-yari" style={getMenuButonStili('fikstur1', aktifSayfa === 'fikstur1' || aktifSayfa === 'fikstur2')} className="ff-tab-button">Fikstür</Link>
          </span>
          <span className="hidden lg:contents">
            <Link href="/fikstur-ilk-yari" style={getMenuButonStili('fikstur1', aktifSayfa === 'fikstur1')} className="ff-tab-button">Fikstür 1. Yarı</Link>
            <Link href="/fikstur-ikinci-yari" style={getMenuButonStili('fikstur2', aktifSayfa === 'fikstur2')} className="ff-tab-button">Fikstür 2. Yarı</Link>
          </span>
        </div>

      </div>
    </div>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="text-center mt-6 pt-4 pb-4 border-t border-slate-100 box-border" style={{ fontFamily: ICERIK_FONTU }}>
      {/* Mobilde taşmayı önleyen, emojilerden arındırılmış, kurumsal buton tarzı yasal link alanı */}
      <div className="flex justify-center gap-2 mb-2 flex-wrap items-center px-1">
        <Link href="/site-hakkinda" className="no-underline text-[#64748b] text-[10.5px] font-bold bg-[#f8fafc] border border-[#e2e8f0] px-2 py-1 rounded-[4px] hover:text-[#132444] transition-colors" style={{ fontFamily: ICERIK_FONTU }}>
          Site Hakkında &amp; Künye
        </Link>
        <Link href="/gizlilik-politikasi" className="no-underline text-[#64748b] text-[10.5px] font-bold bg-[#f8fafc] border border-[#e2e8f0] px-2 py-1 rounded-[4px] hover:text-[#132444] transition-colors" style={{ fontFamily: ICERIK_FONTU }}>
          Gizlilik Politikası
        </Link>
        <Link href="/iletisim" className="no-underline text-[#64748b] text-[10.5px] font-bold bg-[#f8fafc] border border-[#e2e8f0] px-2 py-1 rounded-[4px] hover:text-[#132444] transition-colors" style={{ fontFamily: ICERIK_FONTU }}>
          İletişim
        </Link>
      </div>
      
      {/* Kompakt ve kurumsal telif uyarısı */}
      <p className="m-0 text-[#94a3b8] text-[10px] tracking-[0.1px]" style={{ fontFamily: ICERIK_FONTU, marginTop: '6px' }}>
        © {currentYear} FanteFut. Tüm Hakları Saklıdır. İstatistikler, FanteFut tarafından derlenen veriler kullanılarak hazırlanır.
      </p>
    </footer>
  );
}
