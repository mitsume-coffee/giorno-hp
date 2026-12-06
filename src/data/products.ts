import type { ImageMetadata } from 'astro';
import shotSubmit from '../assets/app/shift-submit.jpg';
import shotTable from '../assets/app/shift-table.jpg';

/**
 * プロダクト一覧。追加するときはここに 1 件足せば、トップと /products/ の両方に出ます。
 * status: 'available' = 提供中, 'coming' = 準備中（リンクなしで表示）
 */
export interface Product {
  slug: string;
  name: string;
  nameEn?: string;
  tagline: string;
  /** トップの概要カード用（1文） */
  summary: string;
  description: string;
  audience: string;
  features: string[];
  href?: string;
  logo?: string;
  icon?: string;
  /** 画面のスクリーンショット（/products/ のカードに表示） */
  shots?: { src: ImageMetadata; alt: string }[];
  status: 'available' | 'coming';
  tone: 'green' | 'wine' | 'sand';
}

export const products: Product[] = [
  {
    slug: 'tencho-daiko',
    name: '店長代理!',
    nameEn: 'TENCHO DAIKO',
    tagline: 'スタッフとのやりとりを、いつもの LINE だけで。',
    summary: 'シフト提出からシフト作成、タイムカードまで、スタッフの LINE だけで。',
    description:
      'シフト提出・シフト作成・タイムカード・壊れ物報告・衛生チェックを、スタッフが毎日使っている LINE の中だけで完結させる仕組み。記録はお店の Google アカウントに保存されます。',
    audience: 'シフト制で働く小さなお店（飲食店、美容室、小売、教室など）',
    features: ['シフト提出', 'シフト作成', 'タイムカード（GPS）', '壊れ物報告', '衛生チェック（HACCP）', '店長の管理画面'],
    href: '/tencho-daiko/',
    logo: '/assets/tencho-daiko-logo-horizontal.png',
    icon: '/assets/tencho-daiko-icon.png',
    shots: [
      { src: shotSubmit, alt: '店長代理! シフト希望提出の画面' },
      { src: shotTable, alt: '店長代理! シフト表の画面' },
    ],
    status: 'available',
    tone: 'green',
  },
];
