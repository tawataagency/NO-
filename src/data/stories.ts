import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'blazer'
  | 'capsule'
  | 'manteau'
  | 'blouse'
  | 'trousers'
  | 'jacket'
  | 'trench'
  | 'accessory';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-blazer',
    title: 'کت بلیزر',
    icon: 'blazer',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کت بلیزر آوا در رنگ بژ شن‌زار',
        caption: 'طراحی تک‌دکمه با سرشانه خوش‌فرم برای ترکیب سریع با شومیز و شلوارهای ساده.',
        accentLabel: 'کالکشن کت و بلیزر',
        targetProductId: 'noe-blazer-sand',
        gradientClass: 'from-[#FBF7F2] via-[#EFE4D7] to-[#E5D5C3]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب سایز و رنگ در صفحه محصول',
        caption: 'تنوع رنگ‌های خنثی و سایزبندی مشخص برای استایل رسمی و نیمه‌رسمی.',
        accentLabel: 'برش کلاسیک',
        targetProductId: 'noe-blazer-sand',
        gradientClass: 'from-[#F9F3EB] via-[#EDE0D1] to-[#E2D1BE]',
      },
    ],
  },
  {
    id: 'story-capsule',
    title: 'ست کپسولی',
    icon: 'capsule',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'یک ست آماده با سه قطعه هماهنگ',
        caption: 'مانتو لینن، شومیز عاجی و شلوار روشن؛ هر تکه قابل ترکیب با سایر لباس‌های کمد شماست.',
        accentLabel: 'مزیت ست‌پذیری نوئه',
        targetProductId: 'noe-capsule-set',
        gradientClass: 'from-[#FAF5EE] via-[#EFE4D7] to-[#E6D6C4]',
      },
    ],
  },
  {
    id: 'story-manteau',
    title: 'مانتو اسپرسو',
    icon: 'manteau',
    slides: [
      {
        id: 'st-3-1',
        headline: 'مانتو بلند سولماز با دکمه مخفی',
        caption: 'ظرافت در خطوط راسته و رنگ قهوه‌ای اسپرسو برای استایل متین روزمره.',
        accentLabel: 'مانتو کلاسیک',
        targetProductId: 'noe-manteau-espresso',
        gradientClass: 'from-[#F8F2EA] via-[#EDE0D1] to-[#E2D1BD]',
      },
    ],
  },
  {
    id: 'story-blouse',
    title: 'شومیز عاجی',
    icon: 'blouse',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'شومیز پوپلین لنا — پایه استایل ساده',
        caption: 'بافت لطیف و تنفس‌پذیر در رنگ‌های روشن و شامپاینی مناسب زیر کت و مانتو.',
        accentLabel: 'ظرافت روزانه',
        targetProductId: 'noe-blouse-ivory',
        gradientClass: 'from-[#FCF9F5] via-[#F2E9DE] to-[#E8D8C6]',
      },
    ],
  },
  {
    id: 'story-trousers',
    title: 'شلوار پیله‌دار',
    icon: 'trousers',
    slides: [
      {
        id: 'st-5-1',
        headline: 'شلوار فاق‌بلند دایان با خط اتوی تمیز',
        caption: 'ریزش آزاد پارچه و رنگ زغالی گرم برای هماهنگی بی‌دردسر با شومیز و کت.',
        accentLabel: 'شلوار پارچه‌ای',
        targetProductId: 'noe-trousers-charcoal',
        gradientClass: 'from-[#FAF6F0] via-[#EFE4D7] to-[#E4D4C2]',
      },
    ],
  },
  {
    id: 'story-jacket',
    title: 'کت کوتاه',
    icon: 'jacket',
    slides: [
      {
        id: 'st-6-1',
        headline: 'کت بدون یقه نورا با برش مدرن',
        caption: 'مدل کوتاه روی کمر با دکمه‌های برنزی مات، ایده‌آل برای استایل‌های نیمه‌رسمی.',
        accentLabel: 'طراحی مدرن',
        targetProductId: 'noe-cropped-jacket',
        gradientClass: 'from-[#F8F3EC] via-[#EFE4D7] to-[#E5D5C3]',
      },
    ],
  },
  {
    id: 'story-trench',
    title: 'ترنچ شتری',
    icon: 'trench',
    slides: [
      {
        id: 'st-7-1',
        headline: 'مانتو ترنچ دارا در رنگ شتری اصیل',
        caption: 'انتخابی همیشگی برای بهار و پاییز با کمربند سگک‌دار و برش کلاسیک.',
        accentLabel: 'مانتو و ترنچ',
        targetProductId: 'noe-trench-camel',
        gradientClass: 'from-[#FBF7F2] via-[#F0E5D7] to-[#E5D4C0]',
      },
    ],
  },
  {
    id: 'story-accessory',
    title: 'ست اکسسوری',
    icon: 'accessory',
    slides: [
      {
        id: 'st-8-1',
        headline: 'شال ساتن و کمربند ظریف نوئه',
        caption: 'جزئیات مکمل برای تغییر حال‌وهوای مانتو و کت‌های ساده در چند ثانیه.',
        accentLabel: 'تکمیل استایل',
        targetProductId: 'noe-silk-scarf-belt',
        gradientClass: 'from-[#FAF6F0] via-[#EFE4D7] to-[#E6D6C4]',
      },
    ],
  },
];
