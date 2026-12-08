export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  cream: string;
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
  collectionName: string;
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
  id: 'manstyle',
  persianName: 'مَن استایل',
  collectionName: 'مجموعه شاطریان',
  latinName: 'Man Style',
  domainTitle: 'پوشاک و استایل مردانه',
  slogan: 'استایل شخصی، به امضای مَن استایل',
  description:
    'پیش‌نمایش فروشگاه اینترنتی مَن استایل (مجموعه شاطریان) ویژه عرضه انواع پوشاک مردانه رسمی، نیمه‌رسمی، اسپرت و روزمره با تمرکز بر ترکیب‌های هماهنگ و انتخاب دقیق سایز و قواره.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، سایزها و موجودی نمایش‌شده نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/387758114_913498053668693_5472816655369242011_n_b5a2974b.jpg`,
  palette: {
    primary: '#026e9c',
    primaryHover: '#00577d',
    primarySoft: 'rgba(2, 110, 156, 0.1)',
    secondary: '#0f766e',
    cream: '#f6fae0',
    background: '#ffffff',
    surface: '#ffffff',
    surfaceAlt: '#f2f7fa',
    text: '#0f222d',
    muted: '#566b77',
    border: '#e1ebf0',
    dark: '#eaf3f8',
    darkElevated: '#f5f9fc',
  },
  searchKeywords: [
    'کت بلیزر',
    'کت‌وشلوار رسمی',
    'پیراهن آکسفورد',
    'شلوار چینو',
    'کاپشن بامبر',
    'کفش لوفر جیر',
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
  root.style.setProperty('--brand-cream', palette.cream);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
