import type { CategoryId } from './categories';

import heroTailoredImg from '../assets/images/hero_manstyle_tailored_1796718193369.jpg';
import heroCasualImg from '../assets/images/hero_manstyle_casual_1796718193156.jpg';
import blazerPetrolImg from '../assets/images/product_blazer_petrol_1796718194203.jpg';
import oxfordShirtImg from '../assets/images/product_oxford_shirt_1796718196317.jpg';
import bomberJacketImg from '../assets/images/product_bomber_jacket_1796718194681.jpg';
import suedeLoaferImg from '../assets/images/product_suede_loafer_1796718196279.jpg';
import hoodieHeavySvg from '../assets/images/product_hoodie_heavy.svg';
import suitCharcoalSvg from '../assets/images/product_suit_charcoal.svg';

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

export interface StyleCollectionItem {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-tailored',
    eyebrow: 'کالکشن رسمی و نیمه‌رسمی مَن استایل | مجموعه شاطریان',
    title: 'وقارِ دوخت دقیق، استایلِ روز',
    subtitle: 'کت‌های تک بلیزر و کت‌وشلوارهای اسلیم‌فیت با پالت آبی نفتی و ترکیب‌های متناسب با مد روز مردانه',
    ctaLabel: 'مشاهده بلیزر شاطریان',
    targetProductId: 'ms-blazer-petrol',
    image: heroTailoredImg,
    gradientBg: 'from-[#00577d] via-[#026e9c] to-[#1a8bb8]',
  },
  {
    id: 'slide-smart-casual',
    eyebrow: 'ترکیب‌های هماهنگ اسمارت کژوال',
    title: 'ست کامل برای قرارهای کاری و روزمره',
    subtitle: 'پیراهن آکسفورد، شلوار کتان چینو و کفش لوفر جیر با جزئیات چرمی هماهنگ برای آقایان خوش‌سلیقه',
    ctaLabel: 'مشاهده پوشاک نیمه‌رسمی',
    targetCategory: 'semi-formal',
    image: heroCasualImg,
    gradientBg: 'from-[#026e9c] via-[#1380ad] to-[#2e98c2]',
  },
  {
    id: 'slide-urban',
    eyebrow: 'پوشاک اسپرت و شهری',
    title: 'راحتی و برش مدرن در حرکت روزانه',
    subtitle: 'کاپشن‌های بامبر، هودی‌های نخ‌پنبه سنگین و شلوار جین راسته برای استایل جوان‌پسند و کاربردی',
    ctaLabel: 'بررسی کاپشن و اسپرت',
    targetProductId: 'ms-bomber-jacket',
    image: bomberJacketImg,
    gradientBg: 'from-[#00577d] via-[#0d77a3] to-[#3496bf]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-formal',
    tag: 'استایل رسمی',
    title: 'کت‌وشلوار و بلیزر',
    subtitle: 'دوخت تمیز و برش متناسب',
    categoryId: 'formal',
    image: blazerPetrolImg,
    surfaceGradient: 'from-[#eef6fa] via-[#e4f0f6] to-[#d9eaf3]',
  },
  {
    id: 'quad-semiformal',
    tag: 'نیمه‌رسمی و کژوال',
    title: 'پیراهن آکسفورد و چینو',
    subtitle: 'همراه همیشگی موقعیت‌های کاری',
    categoryId: 'semi-formal',
    image: oxfordShirtImg,
    surfaceGradient: 'from-[#f4f7f2] via-[#ebf2ea] to-[#e1ece1]',
  },
  {
    id: 'quad-sport',
    tag: 'روزمره و اسپرت',
    title: 'هودی، جین و بامبر',
    subtitle: 'راحتی، استحکام و فرم مدرن',
    categoryId: 'sport',
    image: hoodieHeavySvg,
    surfaceGradient: 'from-[#f0f5f9] via-[#e6eef5] to-[#dce7f1]',
  },
  {
    id: 'quad-accessories',
    tag: 'تکمیل استایل',
    title: 'کفش لوفر و کمربند',
    subtitle: 'جزئیات چرمی و جیر دست‌دوز',
    categoryId: 'accessories',
    image: suedeLoaferImg,
    surfaceGradient: 'from-[#f7f4ef] via-[#efeae1] to-[#e8e1d5]',
  },
];

export const PARTNER_BRANDS_ROW_1: StyleCollectionItem[] = [
  { id: 'st-formal', name: 'Formal Tailoring', subtitle: 'کت‌وشلوار و بلیزر مجلسی' },
  { id: 'st-smart', name: 'Smart Casual', subtitle: 'ترکیب پیراهن و شلوار چینو' },
  { id: 'st-office', name: 'Business Look', subtitle: 'پوشاک آراسته محیط کار' },
  { id: 'st-street', name: 'Urban Sport', subtitle: 'بامبر، هودی و جین روزمره' },
  { id: 'st-knit', name: 'Fine Knitwear', subtitle: 'پولوشرت و بافت یقه زیپ' },
  { id: 'st-leather', name: 'Leather & Suede', subtitle: 'لوفر جیر و کمربند چرمی' },
];

export const PARTNER_BRANDS_ROW_2: StyleCollectionItem[] = [
  { id: 'st-slim', name: 'Slim Fit Cuts', subtitle: 'الگوی متناسب و خوش‌فرم' },
  { id: 'st-cotton', name: 'Oxford & Linen', subtitle: 'پارچه‌های نخی تنفس‌پذیر' },
  { id: 'st-capsule', name: 'Capsule Wardrobe', subtitle: 'ست‌سازی آسان با رنگ‌های خنثی' },
  { id: 'st-petrol', name: 'Petrol Palette', subtitle: 'تم رنگی امضای مَن استایل' },
  { id: 'st-autumn', name: 'Layering Edit', subtitle: 'لایه‌پوشی شیک فصل سرد' },
  { id: 'st-weekend', name: 'Weekend Edition', subtitle: 'راحتی و سادگی آخر هفته' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-formal',
    title: 'پوشاک رسمی و بلیزرهای مردانه',
    subtitle: 'ایستایی دقیق سرشانه برای جلسات و مراسم رسمی',
    categoryId: 'formal',
    image: suitCharcoalSvg,
  },
  {
    id: 'spot-accessories',
    title: 'تکمیل‌کننده‌های استایل: کفش و کمربند',
    subtitle: 'هماهنگی کامل میان لوفر جیر و چرم طبیعی',
    categoryId: 'accessories',
    image: suedeLoaferImg,
  },
];
