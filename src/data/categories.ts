export type CategoryId =
  | 'all'
  | 'coats'
  | 'blouses'
  | 'manteaus'
  | 'trousers'
  | 'sets';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه پوشاک',
    shortTitle: 'همه',
    description: 'نمایش تمام قطعات منتخب پوشاک زنانه در کالکشن مینیمال نوئه',
  },
  {
    id: 'coats',
    title: 'کت و بلیزر',
    shortTitle: 'کت',
    description: 'کت‌های بلیزر دوخت‌دار و مدل‌های کوتاه مینیمال برای استایل رسمی و روزمره',
  },
  {
    id: 'blouses',
    title: 'شومیز و پیراهن',
    shortTitle: 'شومیز',
    description: 'شومیزهای پوپلین و لینن با برش‌های ساده، ظریف و یقه کلاسیک',
  },
  {
    id: 'manteaus',
    title: 'مانتو و ترنچ',
    shortTitle: 'مانتو',
    description: 'مانتوهای بلند کمربنددار و مدل‌های ترنچ کلاسیک در رنگ‌های خنثی',
  },
  {
    id: 'trousers',
    title: 'شلوار پارچه‌ای',
    shortTitle: 'شلوار',
    description: 'شلوارهای پیله‌دار فاق‌بلند و برش راسته با ایستایی تمیز',
  },
  {
    id: 'sets',
    title: 'ست‌های کپسولی و اکسسوری',
    shortTitle: 'ست و اکسسوری',
    description: 'ست‌های هماهنگ قابل ترکیب و جزئیات تکمیل‌کننده استایل ساده',
  },
];
