export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'noe',
  persianName: 'نوئه',
  latinName: 'NOÉ',
  domainTitle: 'پوشاک زنانه مینیمال، کلاسیک و مدرن',
  slogan: 'نوئه خلق شد تا سادگی ماندگار باشد',
  description:
    'پیش‌نمایش فروشگاه اینترنتی نوئه (NOÉ) برای ارائه پوشاک زنانه شامل کت، شومیز، مانتو و شلوار با طراحی‌های ساده، ظریف و قابلیت ست کردن آسان برای استایل‌های روزمره، رسمی و نیمه‌رسمی.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و شرایط خرید نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/725946902_17919338745391737_727354514970683233_n_67db7ac0.jpg`,
  palette: {
    primary: '#7a5c43',
    primaryHover: '#624833',
    primarySoft: 'rgba(122, 92, 67, 0.11)',
    secondary: '#546152',
    background: '#fcf9f5',
    surface: '#ffffff',
    surfaceAlt: '#efe4d7',
    text: '#171513',
    muted: '#63594f',
    border: '#e5d8c8',
    dark: '#efe4d7',
    darkElevated: '#faf6f0',
  },
  searchKeywords: [
    'کت بلیزر زنانه',
    'شومیز مینیمال',
    'مانتو کلاسیک',
    'شلوار پیله‌دار',
    'ست کپسولی',
    'اکسسوری استایل',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
