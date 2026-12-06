export const site = {
  name: '合同会社Giorno',
  nameEn: 'Giorno LLC',
  url: 'https://giorno.co.jp',
  email: 'info@giorno.co.jp',
  founded: '2013-08-06',
  foundedLabel: '2013年8月6日',
  representative: '吉田 衛',
  capital: '100万円',
  address: {
    postal: '',
    region: '東京都',
    locality: '町田市',
    street: '相原町6番地12',
    full: '東京都町田市相原町6番地12',
  },
  cafe: {
    name: '三ツ目珈琲',
    url: 'https://mitsumecoffee.jp/',
    area: '東京都町田市',
  },
  product: {
    name: '店長代理!',
    nameEn: 'TENCHO DAIKO',
    tagline: 'スタッフとのやりとりを、いつものLINEだけで。',
  },
  /** 相談フォームの送信先（Google Apps Script） */
  formEndpoint:
    'https://script.google.com/macros/s/AKfycbwNQRBsWAyLrOXeScaMe5OTJIPk3H1kjK7IZTH6hZo-_dMUt4zvikFs_cyODQb0grFU/exec',
  defaultOgImage: '/og/default.png',
} as const;

export const nav = [
  { href: '/products/', label: 'プロダクト' },
  { href: '/services/', label: '事業内容' },
  { href: '/company/', label: '会社概要' },
] as const;
