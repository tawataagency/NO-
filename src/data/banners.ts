import type { CategoryId } from './categories';

import heroMinimalCoatImg from '../assets/images/hero_noe_minimal_coat_1797340928106.jpg';
import blazerSandImg from '../assets/images/product_noe_blazer_sand_1797340927772.jpg';
import manteauEspressoImg from '../assets/images/product_noe_manteau_espresso_1797340927739.jpg';
import blouseIvoryImg from '../assets/images/product_noe_blouse_ivory_1797340928524.jpg';
import trousersCharcoalImg from '../assets/images/product_noe_trousers_charcoal_1797340928824.jpg';
import setCapsuleImg from '../assets/images/product_noe_set_capsule_1797340928626.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StylePillarItem {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-noe-manifesto',
    eyebrow: 'کالکشن منتخب پوشاک زنانه نوئه',
    title: 'نوئه خلق شد تا سادگی ماندگار باشد',
    subtitle:
      'کت‌های بلیزر، شومیزهای ظریف، مانتو و شلوارهای مینیمال با قابلیت ست شدن آسان برای استایل روزمره و رسمی',
    ctaLabel: 'مشاهده کت بلیزر آوا',
    targetProductId: 'noe-blazer-sand',
    image: heroMinimalCoatImg,
    gradientBg: 'from-[#EFE4D7] via-[#F6EFE6] to-[#E8D8C6]',
  },
  {
    id: 'slide-noe-capsule',
    eyebrow: 'طراحی کپسولی و منعطف',
    title: 'یک کمد هوشمند با چند قطعه پایه',
    subtitle:
      'رنگ‌های خنثی و برش‌های کلاسیک مدرن که فراتر از ترندهای زودگذر در هر موقعیتی می‌درخشند',
    ctaLabel: 'مشاهده ست کپسولی',
    targetProductId: 'noe-capsule-set',
    image: setCapsuleImg,
    gradientBg: 'from-[#F3EADF] via-[#FBF7F2] to-[#E6D6C4]',
  },
  {
    id: 'slide-noe-manteau',
    eyebrow: 'ظرافت در خطوط ساده',
    title: 'مانتوهای کلاسیک و شلوار پیله‌دار',
    subtitle:
      'دوخت تمیز، ایستایی متعادل و رنگ‌های گرم طبیعی برای استایل‌های کاری، نیمه‌رسمی و مهمانی',
    ctaLabel: 'مشاهده دسته‌بندی مانتو',
    targetCategory: 'manteaus',
    image: manteauEspressoImg,
    gradientBg: 'from-[#EFE4D7] via-[#F5EDE3] to-[#E4D3BF]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-coats',
    tag: 'برش ساختاری',
    title: 'کت و بلیزر زنانه',
    subtitle: 'ایستایی تمیز برای استایل رسمی و کژوال',
    categoryId: 'coats',
    image: blazerSandImg,
    surfaceGradient: 'from-[#F8F3EC] via-[#EFE4D7] to-[#E6D6C4]',
  },
  {
    id: 'quad-blouses',
    tag: 'ظرافت روزمره',
    title: 'شومیز و پیراهن ساده',
    subtitle: 'پارچه‌های لطیف پوپلین و لینن',
    categoryId: 'blouses',
    image: blouseIvoryImg,
    surfaceGradient: 'from-[#FAF6F0] via-[#F2E8DC] to-[#E7D9C8]',
  },
  {
    id: 'quad-manteaus',
    tag: 'کلاسیک مدرن',
    title: 'مانتو و ترنچ بلند',
    subtitle: 'خطوط مینیمال و رنگ‌های اصیل',
    categoryId: 'manteaus',
    image: manteauEspressoImg,
    surfaceGradient: 'from-[#F6EFE6] via-[#EDE0D1] to-[#E2D1BE]',
  },
  {
    id: 'quad-trousers',
    tag: 'پایه کمد کپسولی',
    title: 'شلوارهای پارچه‌ای',
    subtitle: 'مدل پیله‌دار فاق‌بلند و برش راسته',
    categoryId: 'trousers',
    image: trousersCharcoalImg,
    surfaceGradient: 'from-[#F8F3ED] via-[#EFE4D7] to-[#E5D5C3]',
  },
];

export const STYLE_PILLARS_ROW_1: StylePillarItem[] = [
  { id: 'sp-minimal', name: 'Minimal Tailoring', subtitle: 'برش‌های ساده و دقیق' },
  { id: 'sp-capsule', name: 'Capsule Wardrobe', subtitle: 'قابلیت ست شدن بالا' },
  { id: 'sp-timeless', name: 'Timeless Classic', subtitle: 'زیبایی فراتر از ترندها' },
  { id: 'sp-linen', name: 'Natural Fabrics', subtitle: 'بافت لطیف و تنفس‌پذیر' },
  { id: 'sp-neutrals', name: 'Warm Neutrals', subtitle: 'پالت بژ، عاجی و اسپرسو' },
  { id: 'sp-blazers', name: 'Structured Blazers', subtitle: 'کت‌های خوش‌ایست رسمی' },
];

export const STYLE_PILLARS_ROW_2: StylePillarItem[] = [
  { id: 'sp-poplin', name: 'Crisp Poplin', subtitle: 'شومیزهای ظریف روزمره' },
  { id: 'sp-manteau', name: 'Modern Manteau', subtitle: 'مانتوهای کلاسیک متین' },
  { id: 'sp-pleated', name: 'Pleated Silhouettes', subtitle: 'شلوارهای فاق‌بلند و راسته' },
  { id: 'sp-layering', name: 'Effortless Layering', subtitle: 'ترکیب آسان در چهارفصل' },
  { id: 'sp-stitch', name: 'Fine Craft', subtitle: 'جزئیات تمیز در دوخت' },
  { id: 'sp-noe', name: 'NOÉ STYLE', subtitle: 'سادگی ماندگار زنانه' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-coats',
    title: 'کت‌ها و مانتوهای چهارفصل',
    subtitle: 'طراحی ساده با خطوط کلاسیک برای استفاده روزانه و محیط کار',
    categoryId: 'coats',
    image: blazerSandImg,
  },
  {
    id: 'spot-blouses',
    title: 'شومیزهای مینیمال و شلوارهای پارچه‌ای',
    subtitle: 'ترکیبی راحت، مرتب و قابل ست با پالت رنگ خنثی',
    categoryId: 'blouses',
    image: blouseIvoryImg,
  },
];
