// app/sitemap.js
import { blogsData } from '../data/blogs';
import { rehberData } from '../data/rehber';

export default async function sitemap() {
  const baseUrl = 'https://fantefut.com';

  // 1. STATİK, KURUMSAL VE YASAL SAYFALAR
  const statikSayfalar = [
    '',
    '/blog',
    '/haftanin-analizi',
    '/oyuncular',
    '/takim-istatistikleri',
    '/kadronu-dene',
    '/form-durumu',
    '/puan-durumu',
    '/kralliklar',
    '/fikstur-ilk-yari',
    '/fikstur-ikinci-yari',
    '/haftanin-yildizlari',
    '/ic-dis-saha',
    '/site-hakkinda',
    '/gizlilik-politikasi',
    '/iletisim',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
    changeFrequency: 
      route === '' || 
      route === '/blog' || 
      route === '/haftanin-analizi' || 
      route === '/form-durumu' || 
      route === '/puan-durumu' || 
      route === '/kralliklar' 
        ? 'daily' 
        : 'weekly',
    priority: 
      route === '' 
        ? 1.0 
        : route === '/blog' || route === '/haftanin-analizi' || route === '/oyuncular'
          ? 0.9 
          : route === '/site-hakkinda' || route === '/gizlilik-politikasi' || route === '/iletisim'
            ? 0.5 
            : 0.8,
  }));

  // 2. DİNAMİK BLOG VE REHBER SAYFALARI
  const dinamikYazilar = [];

  for (const grup of blogsData) {
    if (grup.yazilar) {
      for (const yazi of grup.yazilar) {
        if (yazi.slug) {
          dinamikYazilar.push({
            url: `${baseUrl}/blog/${yazi.slug}`,
            lastModified: new Date().toISOString().split('T')[0],
            changeFrequency: 'daily',
            priority: 0.8,
          });
        }
      }
    }
  }

  if (Array.isArray(rehberData)) {
    for (const rehber of rehberData) {
      if (rehber.slug) {
        dinamikYazilar.push({
          url: `${baseUrl}/blog/${rehber.slug}`,
          lastModified: new Date().toISOString().split('T')[0],
          changeFrequency: 'weekly',
          priority: 0.85,
        });
      }
    }
  }

  return [...statikSayfalar, ...dinamikYazilar];
}
