
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Navbar, Header, Footer, ICERIK_FONTU, BAŞLIK_FONTU } from '../../utils';
import { blogsData } from '../../../data/blogs';
import { rehberData } from '../../../data/rehber';

export async function generateStaticParams() {
  const paramsArray = [];
  if (Array.isArray(blogsData)) {
    for (const grup of blogsData) {
      if (grup && Array.isArray(grup.yazilar)) {
        for (const yazi of grup.yazilar) {
          if (yazi && yazi.slug) {
            paramsArray.push({
              slug: yazi.slug,
            });
          }
        }
      }
    }
  }
  if (Array.isArray(rehberData)) {
    for (const rehber of rehberData) {
      if (rehber && rehber.slug) {
        paramsArray.push({
          slug: rehber.slug,
        });
      }
    }
  }
  return paramsArray;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  let bulunanYazi = null;
  if (Array.isArray(blogsData)) {
    for (const grup of blogsData) {
      if (grup && Array.isArray(grup.yazilar)) {
        const yazi = grup.yazilar.find(y => y.slug === slug);
        if (yazi) {
          bulunanYazi = yazi;
          break;
        }
      }
    }
  }

  if (!bulunanYazi && Array.isArray(rehberData)) {
    bulunanYazi = rehberData.find(r => r.slug === slug) || null;
  }

  if (!bulunanYazi) {
    return { title: 'İçerik Bulunamadı - FanteFut' };
  }

  return {
    title: `${bulunanYazi.title} - FanteFut Tüyolar`,
    description: bulunanYazi.description,
    alternates: {
      canonical: `https://fantefut.com/blog/${slug}`,
    }
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;

  let aktifYazi = null;
  if (Array.isArray(blogsData)) {
    for (const grup of blogsData) {
      if (grup && Array.isArray(grup.yazilar)) {
        const yazi = grup.yazilar.find(y => y.slug === slug);
        if (yazi) {
          aktifYazi = yazi;
          break;
        }
      }
    }
  }

  if (!aktifYazi && Array.isArray(rehberData)) {
    aktifYazi = rehberData.find(r => r.slug === slug) || null;
  }

  if (!aktifYazi) {
    notFound();
  }

  return (
    <div style={{ padding: '10px', backgroundColor: '#ffffff', minHeight: '100vh', fontFamily: ICERIK_FONTU }}>
      <Header altBaslik="" />

      <div className="w-full mx-auto max-w-[650px] lg:max-w-[1024px]" style={{ fontFamily: ICERIK_FONTU }}>

        <Navbar aktifSayfa="blog" />

        <article style={{ marginTop: '20px' }}>
          <h1 style={{
            fontSize: '1.4rem',
            color: '#0f172a',
            marginBottom: '10px',
            fontFamily: BAŞLIK_FONTU,
            fontWeight: 'bold',
            lineHeight: '1.3'
          }}>
            {aktifYazi.title}
          </h1>

          {aktifYazi.tarih && (
            <p style={{
              fontSize: '12px',
              color: '#64748b',
              marginBottom: '12px',
              lineHeight: '1.5'
            }}>
              Yayın tarihi: {aktifYazi.tarih}
            </p>
          )}

          <p style={{
            fontSize: '0.95rem',
            color: '#64748b',
            fontStyle: 'italic',
            marginBottom: '20px',
            lineHeight: '1.5',
            borderLeft: '3px solid #cbd5e1',
            paddingLeft: '10px'
          }}>
            {aktifYazi.description}
          </p>

          {aktifYazi.content && aktifYazi.content[0] && (
            <p style={{ color: '#334155', fontSize: '1.02rem', lineHeight: '1.65', margin: '0 0 16px 0' }}>
              {aktifYazi.content[0]}
            </p>
          )}

          {aktifYazi.content && aktifYazi.content[1] && (
            <p style={{ color: '#334155', fontSize: '1.02rem', lineHeight: '1.65', margin: '0 0 16px 0' }}>
              {aktifYazi.content[1]}
            </p>
          )}

          {aktifYazi.content && aktifYazi.content[2] && (
            <p style={{ color: '#334155', fontSize: '1.02rem', lineHeight: '1.65', margin: '0 0 16px 0' }}>
              {aktifYazi.content[2]}
            </p>
          )}

          {aktifYazi.content && aktifYazi.content[3] && (
            <p style={{ color: '#334155', fontSize: '1.02rem', lineHeight: '1.65', margin: '0 0 16px 0' }}>
              {aktifYazi.content[3]}
            </p>
          )}

          {aktifYazi.content && aktifYazi.content[4] && (
            <p style={{ color: '#334155', fontSize: '1.02rem', lineHeight: '1.65', margin: '0 0 16px 0' }}>
              {aktifYazi.content[4]}
            </p>
          )}
        </article>

        <div style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', marginTop: '20px', paddingTop: '15px', borderTop: '1px solid #f1f5f9', marginBottom: '20px' }}>
          <Link href="/blog" style={{ textDecoration: 'none', color: '#16a34a', fontSize: '13px', fontWeight: 'bold' }}>
            ← Blog Ana Sayfasına Geri Dön
          </Link>
        </div>

        <Footer />

      </div>
    </div>
  );
}
