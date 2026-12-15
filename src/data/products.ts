import type { CategoryId } from './categories';

import blazerSandImg from '../assets/images/product_noe_blazer_sand_1797340927772.jpg';
import manteauEspressoImg from '../assets/images/product_noe_manteau_espresso_1797340927739.jpg';
import blouseIvoryImg from '../assets/images/product_noe_blouse_ivory_1797340928524.jpg';
import trousersCharcoalImg from '../assets/images/product_noe_trousers_charcoal_1797340928824.jpg';
import setCapsuleImg from '../assets/images/product_noe_set_capsule_1797340928626.jpg';
import linenShirtSvg from '../assets/images/product_noe_linen_shirt.svg';
import trenchManteauSvg from '../assets/images/product_noe_trench_manteau.svg';
import straightTrousersSvg from '../assets/images/product_noe_straight_trousers.svg';
import croppedJacketSvg from '../assets/images/product_noe_cropped_jacket.svg';
import silkScarfBeltSvg from '../assets/images/product_noe_silk_scarf_belt.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'noe-blazer-sand',
    title: 'کت بلیزر زنانه نوئه مدل آوا (برش کلاسیک تک‌دکمه)',
    englishModel: 'NOÉ Ava Tailored Blazer',
    brandName: 'NOÉ',
    categoryId: 'coats',
    categoryLabel: 'کت و بلیزر',
    image: blazerSandImg,
    gallery: [blazerSandImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'انتخاب شاخص',
    bestSellerRank: 1,
    shortDescription:
      'کت تک‌دکمه با یقه انگلیسی خوش‌فرم، جیب‌های پاکتی ظریف و قابلیت ست شدن با شومیز و شلوارهای مینیمال.',
    fullDescription:
      'کت بلیزر نمونه مدل آوا نماد زیبایی در سادگی است؛ برش ساختاری سرشانه در کنار دوخت تمیز داخلی و رنگ‌های خنثی باعث می‌شود هم در استایل رسمی و جلسات کاری و هم روی تی‌شرت یا شومیز ساده برای استفاده روزمره کاربردی و ماندگار باشد.',
    variants: [
      {
        id: 'ava-sand-s1',
        label: 'بژ شن‌زار · سایز ۱ (۳۶ تا ۳۸)',
        colorName: 'بژ شن‌زار',
        colorHex: '#c4ab8e',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'سایز ۱ (۳۶ - ۳۸)',
        price: 3850000,
        originalPrice: 4250000,
        stock: 7,
        image: blazerSandImg,
      },
      {
        id: 'ava-sand-s2',
        label: 'بژ شن‌زار · سایز ۲ (۴۰ تا ۴۲)',
        colorName: 'بژ شن‌زار',
        colorHex: '#c4ab8e',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'سایز ۲ (۴۰ - ۴۲)',
        price: 3850000,
        originalPrice: 4250000,
        stock: 5,
        image: blazerSandImg,
      },
      {
        id: 'ava-espresso-s2',
        label: 'قهوه‌ای اسپرسو · سایز ۲ (۴۰ تا ۴۲)',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4f3b2d',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'سایز ۲ (۴۰ - ۴۲)',
        price: 3950000,
        stock: 0,
        image: blazerSandImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ترکیب کرپ پشمی لطیف و ویسکوز با ایستایی متوسط' },
      { label: 'برش و تن‌خور', value: 'کلاسیک راسته (Tailored Fit) با پنس‌های ظریف' },
      { label: 'جزئیات دوخت', value: 'آسترکشی کامل ساتن مات، تک‌دکمه هم‌رنگ و دو جیب پاکتی' },
      { label: 'مناسب برای', value: 'استایل رسمی، نیمه‌رسمی و ترکیب کپسولی روزمره' },
      { label: 'نگهداری پیشنهادی', value: 'خشکشویی یا بخاردهی ملایم با حرارت غیرمستقیم' },
    ],
    faqs: [
      {
        question: 'این مدل کت را با چه شلوار و شومیزی می‌توان ست کرد؟',
        answer:
          'رنگ بژ شن‌زار به‌راحتی با شومیز عاجی، شلوار پیله‌دار زغالی یا شلوار راسته طوسی ست می‌شود و پایه اصلی یک کمد لباس کپسولی است.',
      },
      {
        question: 'چطور سایز مناسب را در این پیش‌نمایش انتخاب کنم؟',
        answer:
          'سایز ۱ متناسب با اندام ۳۶ تا ۳۸ و سایز ۲ متناسب با ۴۰ تا ۴۲ در نظر گرفته شده است؛ برش راسته امکان پوشیدن لایه‌دار روی شومیز را فراهم می‌کند.',
      },
    ],
  },
  {
    id: 'noe-manteau-espresso',
    title: 'مانتو بلند کلاسیک نوئه مدل سولماز کمربنددار',
    englishModel: 'NOÉ Solmaz Belted Manteau',
    brandName: 'NOÉ',
    categoryId: 'manteaus',
    categoryLabel: 'مانتو و ترنچ',
    image: manteauEspressoImg,
    gallery: [manteauEspressoImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'کلاسیک ماندگار',
    bestSellerRank: 2,
    shortDescription:
      'مانتو بلند با دکمه‌مخفی، یقه برگردان ساده و کمربند هم‌جنس برای استایل متین و مرتب.',
    fullDescription:
      'مانتو مدل سولماز با خط دوخت تمیز، پنهان‌کردن دکمه‌ها در نمای جلو و کمر‌بند قابل تنظیم، تعادلی ظریف میان وقار کلاسیک و سادگی مدرن ایجاد می‌کند. مناسب برای بانوانی که به دنبال تن‌پوشی شیک و دور از شلوغی‌های تزیینی هستند.',
    variants: [
      {
        id: 'solmaz-esp-115',
        label: 'اسپرسو تیره · قد ۱۱۵ (سایز ۱)',
        colorName: 'اسپرسو تیره',
        colorHex: '#4f3a2c',
        optionGroupLabel: 'قد و سایز',
        optionValue: 'قد ۱۱۵ · سایز ۱',
        price: 4450000,
        originalPrice: 4900000,
        stock: 8,
        image: manteauEspressoImg,
      },
      {
        id: 'solmaz-esp-120',
        label: 'اسپرسو تیره · قد ۱۲۰ (سایز ۲)',
        colorName: 'اسپرسو تیره',
        colorHex: '#4f3a2c',
        optionGroupLabel: 'قد و سایز',
        optionValue: 'قد ۱۲۰ · سایز ۲',
        price: 4450000,
        stock: 4,
        image: manteauEspressoImg,
      },
      {
        id: 'solmaz-taupe-115',
        label: 'خاکی گرم · قد ۱۱۵ (سایز ۱)',
        colorName: 'خاکی گرم',
        colorHex: '#8c7763',
        optionGroupLabel: 'قد و سایز',
        optionValue: 'قد ۱۱۵ · سایز ۱',
        price: 4550000,
        stock: 3,
        image: manteauEspressoImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'پارچه دیپلمات پاییزه-بهاره لطیف با بافت مات' },
      { label: 'قد مانتو', value: '۱۱۵ تا ۱۲۰ سانتی‌متر متناسب با سایز' },
      { label: 'بسته شدن جلو', value: 'نمایش تمیز با دکمه‌مخفی و کمربند جداشونده' },
      { label: 'جیب', value: 'دو جیب فیلتاپ مایل در طرفین' },
    ],
    faqs: [
      {
        question: 'آیا امکان پوشیدن مانتو بدون کمربند هم وجود دارد؟',
        answer:
          'بله، حلقه کمربند به‌صورت ظریف طراحی شده تا در صورت باز گذاشتن مانتو یا استفاده بدون کمربند نیز خط ایستایی راسته حفظ شود.',
      },
    ],
  },
  {
    id: 'noe-blouse-ivory',
    title: 'شومیز پوپلین ظریف نوئه مدل لنا (دکمه صدف‌نما)',
    englishModel: 'NOÉ Lena Poplin Blouse',
    brandName: 'NOÉ',
    categoryId: 'blouses',
    categoryLabel: 'شومیز و پیراهن',
    image: blouseIvoryImg,
    gallery: [blouseIvoryImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'شومیز ساده و خوش‌دوخت از ترکیب نخ و ابریشم مصنوعی لطیف با یقه کلاسیک و مچ دکمه‌دار.',
    fullDescription:
      'شومیز لنا پایه همیشگی استایل‌های مینیمال است؛ بافت مات و تنفس‌پذیر در رنگ عاجی گرم، آن را به گزینه‌ای بی‌نقص برای زیر کت بلیزر، مانتوی جلوباز یا ست شدن مستقل با شلوارهای فاق‌بلند تبدیل می‌کند.',
    variants: [
      {
        id: 'lena-ivory-s1',
        label: 'عاجی روشن · سایز ۱ (۳۶-۳۸)',
        colorName: 'عاجی روشن',
        colorHex: '#efe8db',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'سایز ۱ (۳۶ - ۳۸)',
        price: 1980000,
        originalPrice: 2280000,
        stock: 14,
        image: blouseIvoryImg,
      },
      {
        id: 'lena-ivory-s2',
        label: 'عاجی روشن · سایز ۲ (۴۰-۴۲)',
        colorName: 'عاجی روشن',
        colorHex: '#efe8db',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'سایز ۲ (۴۰ - ۴۲)',
        price: 1980000,
        originalPrice: 2280000,
        stock: 9,
        image: blouseIvoryImg,
      },
      {
        id: 'lena-sand-s2',
        label: 'شامپاینی · سایز ۲ (۴۰-۴۲)',
        colorName: 'شامپاینی',
        colorHex: '#dfd0bc',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'سایز ۲ (۴۰ - ۴۲)',
        price: 2050000,
        stock: 6,
        image: blouseIvoryImg,
      },
    ],
    specs: [
      { label: 'جنس الیاف (نمونه)', value: 'پوپلین پنبه‌ای با درصد کم تنسل برای لطافت و چروک‌پذیری کمتر' },
      { label: 'یقه و سرآستین', value: 'یقه نوک‌تیز ظریف و مچ بلند تک‌دکمه' },
      { label: 'تن‌خور', value: 'راحت و متعادل (Relaxed Tailored)' },
      { label: 'شست‌وشو', value: 'شست‌وشو با آب ۳۰ درجه و اتو در دمای ملایم' },
    ],
    faqs: [
      {
        question: 'آیا پارچه شومیز عاجی بدن‌نما است؟',
        answer:
          'گرماژ پارچه به‌گونه‌ای انتخاب شده که ضمن سبکی و لطافت، پوشش مناسبی برای استفاده روزمره و اداری داشته باشد.',
      },
    ],
  },
  {
    id: 'noe-trousers-charcoal',
    title: 'شلوار پارچه‌ای پیله‌دار نوئه مدل دایان فاق‌بلند',
    englishModel: 'NOÉ Dayan Pleated Trousers',
    brandName: 'NOÉ',
    categoryId: 'trousers',
    categoryLabel: 'شلوار پارچه‌ای',
    image: trousersCharcoalImg,
    gallery: [trousersCharcoalImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'شلوار فاق‌بلند با دو پیله ظریف در جلو و ریزش آزاد، مناسب استایل‌های رسمی و روزمره.',
    fullDescription:
      'شلوار دایان با خط اتوی مرتب، کمر فاق‌بلند و برش نیمه‌واید، قد را کشیده‌تر نشان می‌دهد و با انواع کت بلیزر، شومیز و مانتوهای کوتاه و بلند به‌راحتی هماهنگ می‌شود.',
    variants: [
      {
        id: 'dayan-charcoal-38',
        label: 'زغالی گرم · سایز ۳۸',
        colorName: 'زغالی گرم',
        colorHex: '#3b3531',
        optionGroupLabel: 'سایز کمر',
        optionValue: 'سایز ۳۸',
        price: 2450000,
        originalPrice: 2790000,
        stock: 11,
        image: trousersCharcoalImg,
      },
      {
        id: 'dayan-charcoal-40',
        label: 'زغالی گرم · سایز ۴۰',
        colorName: 'زغالی گرم',
        colorHex: '#3b3531',
        optionGroupLabel: 'سایز کمر',
        optionValue: 'سایز ۴۰',
        price: 2450000,
        originalPrice: 2790000,
        stock: 7,
        image: trousersCharcoalImg,
      },
      {
        id: 'dayan-umber-42',
        label: 'قهوه‌ای خاکستری · سایز ۴۲',
        colorName: 'قهوه‌ای خاکستری',
        colorHex: '#5b5047',
        optionGroupLabel: 'سایز کمر',
        optionValue: 'سایز ۴۲',
        price: 2520000,
        stock: 5,
        image: trousersCharcoalImg,
      },
    ],
    specs: [
      { label: 'نوع فاق', value: 'فاق بلند (High-Waist) با پل کمربند' },
      { label: 'مدل پاچه', value: 'نیمه‌آزاد (Relaxed Straight) با دو پیله جلو' },
      { label: 'جنس پارچه (نمونه)', value: 'فاستونی ظریف و کرپ مازراتی ضدپرز' },
      { label: 'جیب', value: 'دو جیب جانبی کاربردی' },
    ],
    faqs: [
      {
        question: 'قد شلوار برای چه قدی مناسب است؟',
        answer:
          'قد استاندارد ۱۰۶ سانتی‌متر در نظر گرفته شده تا با کفش لوفر تخت یا پاشنه‌کوتاه ایستایی تمیزی روی مچ پا ایجاد کند.',
      },
    ],
  },
  {
    id: 'noe-capsule-set',
    title: 'ست کپسولی سه‌تکه نوئه (مانتو لینن، شومیز و شلوار کرم)',
    englishModel: 'NOÉ Capsule Trio Set',
    brandName: 'NOÉ',
    categoryId: 'sets',
    categoryLabel: 'ست‌های کپسولی و اکسسوری',
    image: setCapsuleImg,
    gallery: [setCapsuleImg, blouseIvoryImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ست کامل',
    bestSellerRank: 5,
    shortDescription:
      'ترکیب هماهنگ مانتو کتی بلند لینن خاکی، شومیز شیری و شلوار پیله‌دار روشن برای استایل آماده.',
    fullDescription:
      'این ست کپسولی با تمرکز بر مزیت کلیدی نوئه یعنی قابلیت ترکیب و ست کردن قطعات طراحی شده است؛ هر سه تکه هم به‌صورت یک دست کامل و هم به‌طور جداگانه با سایر لباس‌های کمد شما قابل استفاده‌اند.',
    variants: [
      {
        id: 'cap-taupe-s1',
        label: 'خاکی و کرم عاجی · سایز ۱',
        colorName: 'خاکی و کرم',
        colorHex: '#8d7a66',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز ۱ (۳۶ - ۳۸)',
        price: 7600000,
        originalPrice: 8450000,
        stock: 4,
        image: setCapsuleImg,
      },
      {
        id: 'cap-taupe-s2',
        label: 'خاکی و کرم عاجی · سایز ۲',
        colorName: 'خاکی و کرم',
        colorHex: '#8d7a66',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز ۲ (۴۰ - ۴۲)',
        price: 7600000,
        originalPrice: 8450000,
        stock: 3,
        image: setCapsuleImg,
      },
    ],
    specs: [
      { label: 'اقلام مجموعه', value: 'مانتو رویه لینن + شومیز ساده + شلوار پیله‌دار' },
      { label: 'پالت رنگی', value: 'خاکی گرم، عاجی روشن و کرم استخوانی' },
      { label: 'سبک طراحی', value: 'مینیمال چندلایه مناسب چهارفصل' },
    ],
    faqs: [
      {
        question: 'آیا امکان تهیه جداگانه تکه‌های این ست وجود دارد؟',
        answer:
          'بله، در دسته‌بندی‌های مانتو، شومیز و شلوار می‌توانید مدل‌های مشابه را به‌صورت تک نیز مشاهده و انتخاب کنید.',
      },
    ],
  },
  {
    id: 'noe-linen-shirt',
    title: 'شومیز لینن روزمره نوئه مدل ماهور رنگ زیتونی ملایم',
    englishModel: 'NOÉ Mahoor Linen Shirt',
    brandName: 'NOÉ',
    categoryId: 'blouses',
    categoryLabel: 'شومیز و پیراهن',
    image: linenShirtSvg,
    gallery: [linenShirtSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'شومیز خنک و سبک لینن با برش رها و رنگ خاکی-زیتونی طبیعی برای استفاده روزانه.',
    fullDescription:
      'شومیز ماهور با بافت طبیعی لینن و پنبه، حس سبکی و آرامش را در روزهای گرم و معتدل فراهم می‌کند و به‌تنهایی یا روی تاپ ساده جلوه‌ای مینیمال و آراسته می‌سازد.',
    variants: [
      {
        id: 'mahoor-sage-s1',
        label: 'زیتونی خاکی · سایز ۱',
        colorName: 'زیتونی خاکی',
        colorHex: '#7d8471',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'سایز ۱ (۳۶ - ۳۸)',
        price: 1790000,
        originalPrice: 2050000,
        stock: 10,
        image: linenShirtSvg,
      },
      {
        id: 'mahoor-sage-s2',
        label: 'زیتونی خاکی · سایز ۲',
        colorName: 'زیتونی خاکی',
        colorHex: '#7d8471',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'سایز ۲ (۴۰ - ۴۲)',
        price: 1790000,
        stock: 6,
        image: linenShirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'لینن شسته‌شده و پنبه تنفس‌پذیر' },
      { label: 'تن‌خور', value: 'آزاد ملایم با پایین‌تنه هلالی ظریف' },
      { label: 'نحوه نگهداری', value: 'شست‌وشوی ملایم و خشک‌کردن روی چوب‌لباسی' },
    ],
    faqs: [
      {
        question: 'آیا لینن بعد از شست‌وشو آبرفت دارد؟',
        answer:
          'پارچه در فرآیند تولید پیش‌شست شده تا تغییرات ابعادی در شست‌وشوی خانگی با آب سرد به حداقل برسد.',
      },
    ],
  },
  {
    id: 'noe-trench-camel',
    title: 'مانتو ترنچ کلاسیک نوئه مدل دارا با سگک مینیمال',
    englishModel: 'NOÉ Dara Classic Trench',
    brandName: 'NOÉ',
    categoryId: 'manteaus',
    categoryLabel: 'مانتو و ترنچ',
    image: trenchManteauSvg,
    gallery: [trenchManteauSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'مانتو ترنچ شتری با یقه پهن کلاسیک، کمربند سگک‌دار و جیب‌های مورب کاربردی.',
    fullDescription:
      'ترنچ دارا با رنگ شتری ماندگار و برش کلاسیک، پوششی همه‌کاره برای روزهای بارانی و استایل‌های نیمه‌رسمی شهری است.',
    variants: [
      {
        id: 'dara-camel-std',
        label: 'شتری کلاسیک · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'شتری کلاسیک',
        colorHex: '#bd9e80',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'فری‌سایز استاندارد (۳۶ - ۴۲)',
        price: 4180000,
        originalPrice: 4650000,
        stock: 9,
        image: trenchManteauSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'گاباردین کتان مات ضدآب ملایم' },
      { label: 'قد مانتو', value: '۱۱۲ سانتی‌متر' },
      { label: 'جزئیات', value: 'کمربند سگک‌دار و آستر نیمه‌تنه‌دار' },
    ],
    faqs: [
      {
        question: 'ترنچ مدل دارا برای چه فصلی مناسب‌تر است؟',
        answer:
          'بافت گاباردین کتان برای بهار، پاییز و روزهای خنک بسیار مناسب است.',
      },
    ],
  },
  {
    id: 'noe-cropped-jacket',
    title: 'کت کوتاه بدون یقه نوئه مدل نورا (مشکی زغالی)',
    englishModel: 'NOÉ Nora Cropped Jacket',
    brandName: 'NOÉ',
    categoryId: 'coats',
    categoryLabel: 'کت و بلیزر',
    image: croppedJacketSvg,
    gallery: [croppedJacketSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'کت کوتاه مدرن با یقه گرد، دکمه‌های برنزی ظریف و دو جیب روکار مینیمال.',
    fullDescription:
      'کت نورا با طول کوتاه روی کمر و فرم جعبه‌ای مدرن، روی شلوارهای فاق‌بلند یا پیراهن‌های ساده تناسب اندام را برجسته می‌کند و حال‌وهوایی شیک و امروزی می‌سازد.',
    variants: [
      {
        id: 'nora-charcoal-s1',
        label: 'مشکی زغالی · سایز ۱',
        colorName: 'مشکی زغالی',
        colorHex: '#2a2623',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'سایز ۱ (۳۶ - ۳۸)',
        price: 3420000,
        stock: 6,
        image: croppedJacketSvg,
      },
      {
        id: 'nora-charcoal-s2',
        label: 'مشکی زغالی · سایز ۲',
        colorName: 'مشکی زغالی',
        colorHex: '#2a2623',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'سایز ۲ (۴۰ - ۴۲)',
        price: 3420000,
        stock: 4,
        image: croppedJacketSvg,
      },
    ],
    specs: [
      { label: 'فرم یقه', value: 'گرد مینیمال (بدون یقه برگردان)' },
      { label: 'دکمه‌ها', value: 'سه دکمه مات برنزی هم‌خوان با پالت نوئه' },
      { label: 'قد کت', value: '۵۴ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'noe-straight-trousers',
    title: 'شلوار راسته کلاسیک نوئه مدل سارا رنگ سنگی',
    englishModel: 'NOÉ Sara Straight Trousers',
    brandName: 'NOÉ',
    categoryId: 'trousers',
    categoryLabel: 'شلوار پارچه‌ای',
    image: straightTrousersSvg,
    gallery: [straightTrousersSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'شلوار برش راسته روزمره با کمر صاف و رنگ سنگی خنثی برای ست‌های سریع.',
    fullDescription:
      'مدل سارا برای روزهایی طراحی شده که به یک شلوار بی‌دردسر، خوش‌فرم و هماهنگ با تمام رنگ‌های روشن و تیره کمد نیاز دارید.',
    variants: [
      {
        id: 'sara-stone-std',
        label: 'خاکی سنگی · سایز ۳۸ تا ۴۰',
        colorName: 'خاکی سنگی',
        colorHex: '#a3998d',
        optionGroupLabel: 'سایز کمر',
        optionValue: 'سایز ۳۸ - ۴۰',
        price: 2150000,
        originalPrice: 2400000,
        stock: 12,
        image: straightTrousersSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ کش‌دار سبک و ضدچروک' },
      { label: 'کمر', value: 'کمرپهن تمیز با زیپ مخفی' },
      { label: 'قد شلوار', value: '۱۰۲ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'noe-silk-scarf-belt',
    title: 'ست تکمیلی شال ساتن و کمربند ظریف نوئه',
    englishModel: 'NOÉ Silk Scarf & Belt Duo',
    brandName: 'NOÉ',
    categoryId: 'sets',
    categoryLabel: 'ست‌های کپسولی و اکسسوری',
    image: silkScarfBeltSvg,
    gallery: [silkScarfBeltSvg],
    hasVariants: false,
    shortDescription:
      'اکسسوری دو‌تایی شامل شال حریر-ساتن شامپاینی و کمربند قهوه‌ای با سگک طلایی مات.',
    fullDescription:
      'جزئیات ساده استایل را کامل می‌کنند؛ این ست اکسسوری برای بستن روی کمر مانتو و کت بلیزر یا ست شدن با شومیزهای ساده در رنگ‌های پالت نوئه طراحی شده است.',
    variants: [
      {
        id: 'scarf-belt-champagne',
        label: 'شامپاینی و قهوه‌ای اسپرسو',
        colorName: 'شامپاینی و اسپرسو',
        colorHex: '#84644b',
        optionGroupLabel: 'ابعاد',
        optionValue: 'شال ۷۰×۷۰ + کمربند قابل تنظیم',
        price: 1290000,
        stock: 15,
        image: silkScarfBeltSvg,
      },
    ],
    specs: [
      { label: 'جنس شال (نمونه)', value: 'حریر ساتن مات دورو نرم' },
      { label: 'جنس کمربند', value: 'چرم صنعتی ظریف با سگک فلزی شامپاینی' },
      { label: 'پیشنهاد ست کردن', value: 'هماهنگ با کت آوا و شومیز عاجی لنا' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
