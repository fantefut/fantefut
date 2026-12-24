'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Navbar, Header, Footer, ICERIK_FONTU, BAŞLIK_FONTU } from '../utils';
import { blogsData } from '../../data/blogs';
import { rehberData } from '../../data/rehber';
import ScrollToTop from '../ScrollToTop';

export default function BlogListPage() {
  const [tumBloglar] = useState(blogsData);
  const [tumRehberler] = useState(rehberData);
  const [aktifSekme, setAktifSekme] = useState('haftalik');

  return (
    <div style={{ padding: '10px', backgroundColor: '#ffffff', minHeight: '100vh', fontFamily: ICERIK_FONTU }}>
      <Header altBaslik="" />

      <div className="w-full mx-auto max-w-[650px] lg:max-w-[1024px]" style={{ fontFamily: ICERIK_FONTU }}>
        <Navbar aktifSayfa="blog" />

        <div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '16px' }}>
          <h1 style={{ fontSize: '1.0rem', color: '#1e293b', fontWeight: 'bold', fontFamily: BAŞLIK_FONTU, margin: 0 }}>
            Süper Lig Haberleri ve Fantezi Lig Blogu
          </h1>
        </div>

        <div style={{
          padding: '12px 14px',
          backgroundColor: '#f0fdf4',
          borderRadius: '8px',
          border: '1px solid #bbf7d0',
          marginBottom: '16px',
          fontSize: '14px',
          lineHeight: '1.5',
          color: '#166534',
          fontFamily: ICERIK_FONTU,
          width: '100%'
        }}>
          <strong>FanteFut blogunda</strong> Süper Lig haftalık değerlendirmeleri, sakatlık ve ceza gelişmeleri, fantezi lig oyuncu önerileri ve kalıcı strateji rehberleri yer alır.
        </div>

        {/* HAFTALIK VE REHBER SEÇİM DÜĞMELERİ */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <button
            onClick={() => setAktifSekme('haftalik')}
            style={{
              flex: 1,
              padding: '10px 14px',
              borderRadius: '8px',
              border: aktifSekme === 'haftalik' ? '2px solid #2563eb' : '1px solid #cbd5e1',
              backgroundColor: aktifSekme === 'haftalik' ? '#eff6ff' : '#ffffff',
              color: aktifSekme === 'haftalik' ? '#1d4ed8' : '#475569',
              fontWeight: 'bold',
              fontSize: '13.5px',
              cursor: 'pointer',
              fontFamily: ICERIK_FONTU
            }}
          >
            📅 Haftalık Yazılar
          </button>

          <button
            onClick={() => setAktifSekme('rehber')}
            style={{
              flex: 1,
              padding: '10px 14px',
              borderRadius: '8px',
              border: aktifSekme === 'rehber' ? '2px solid #16a34a' : '1px solid #cbd5e1',
              backgroundColor: aktifSekme === 'rehber' ? '#f0fdf4' : '#ffffff',
              color: aktifSekme === 'rehber' ? '#15803d' : '#475569',
              fontWeight: 'bold',
              fontSize: '13.5px',
              cursor: 'pointer',
              fontFamily: ICERIK_FONTU
            }}
          >
            📘 Rehberler
          </button>
        </div>

        {/* REHBER YAZILARI ALANI */}
        <div style={{ display: aktifSekme === 'rehber' ? 'block' : 'none', marginTop: '10px' }}>
          <div style={{
            border: '1px solid #e2e8f0',
            borderRadius: '10px',
            overflow: 'hidden',
            boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
            backgroundColor: '#ffffff',
            padding: '16px'
          }}>
            <div style={{
              paddingBottom: '10px',
              borderBottom: '2px solid #bbf7d0',
              marginBottom: '16px'
            }}>
              <span style={{ fontWeight: 'bold', color: '#166534', fontSize: '1.05rem', fontFamily: ICERIK_FONTU }}>
                📘 TFF Fantezi Lig Strateji ve Kurallar Rehberi
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '16px' }}>
              {tumRehberler && tumRehberler.map((yazi, yaziIndex) => (
                <article
                  key={yaziIndex}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.03)'
                  }}
                >
                  <div>
                    <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#16a34a', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>
                      {yazi.dugmeAdi}
                    </span>
                    <h3 style={{ fontSize: '1.0rem', color: '#1e293b', fontWeight: 'bold', margin: '0 0 8px 0', lineHeight: '1.4' }}>
                      {yazi.title}
                    </h3>
                    <p style={{ fontSize: '14px', color: '#64748b', lineHeight: '1.5', margin: '0 0 16px 0' }}>
                      {yazi.description}
                    </p>
                  </div>
                  <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px dashed #f1f5f9' }}>
                    <Link
                      href={`/blog/${yazi.slug}`}
                      style={{
                        fontSize: '13px',
                        fontWeight: 'bold',
                        color: '#16a34a',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontFamily: ICERIK_FONTU
                      }}
                    >
                      Rehberi Oku
                      <svg style={{ width: '14px', height: '14px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* HAFTALIK ANALİZLER ALANI */}
        <div style={{ display: aktifSekme === 'haftalik' ? 'flex' : 'none', flexDirection: 'column', gap: '24px', marginTop: '10px' }}>
          {tumBloglar.map((grup, grupIndex) => (
            <div
              key={grupIndex}
              style={{
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                overflow: 'hidden',
                boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                backgroundColor: '#ffffff',
                padding: '16px'
              }}
            >
              <div style={{
                paddingBottom: '10px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '2px solid #cbd5e1',
                marginBottom: '16px'
              }}>
                <span style={{ fontWeight: 'bold', color: '#1e293b', fontSize: '1.05rem', fontFamily: ICERIK_FONTU }}>
                  {grupIndex === 0 ? `🟢 En Güncel: ${grup.grupAdi}` : `📁 Arşiv: ${grup.grupAdi}`}
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '16px' }}>
                {grup.yazilar && grup.yazilar.map((yazi, yaziIndex) => (
                  <article
                    key={yaziIndex}
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0',
                      padding: '16px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.03)'
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#2563eb', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>
                        {yazi.dugmeAdi}
                      </span>
                      <h3 style={{ fontSize: '1.0rem', color: '#1e293b', fontWeight: 'bold', margin: '0 0 8px 0', lineHeight: '1.4' }}>
                        {yazi.title}
                      </h3>
                      <p style={{ fontSize: '14px', color: '#64748b', lineHeight: '1.5', margin: '0 0 16px 0' }}>
                        {yazi.description}
                      </p>
                    </div>
                    <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px dashed #f1f5f9' }}>
                      <Link
                        href={`/blog/${yazi.slug}`}
                        style={{
                          fontSize: '13px',
                          fontWeight: 'bold',
                          color: '#2563eb',
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontFamily: ICERIK_FONTU
                        }}
                      >
                        Devamını Oku
                        <svg style={{ width: '14px', height: '14px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>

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
          <strong>FanteFut blog arşivinde</strong> geçmiş haftaların maç değerlendirmelerine, oyuncu performanslarına ve fantezi lig önerilerinin sonuçlarına ulaşabilirsiniz. Yazılar, ilgili haftanın gelişmelerini ve değerlendirmelerini içerir. Rehberler sekmesinde ise TFF Fantezi Lig kuralları, oyuncu tercihleri ve kadro oluşturma stratejileri hakkında kalıcı içerikler bulabilirsiniz.
        </div>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}