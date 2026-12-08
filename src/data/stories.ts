import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'blazer'
  | 'shirt'
  | 'jacket'
  | 'shoe'
  | 'suit'
  | 'pants'
  | 'hoodie'
  | 'belt';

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
    title: 'بلیزر نفتی',
    icon: 'blazer',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کت تک بلیزر با رنگ امضای مَن استایل',
        caption: 'رنگ آبی نفتی، دوخت اسلیم‌فیت و ایستایی تمیز برای ست‌شدن با شلوار چینو یا پارچه‌ای.',
        accentLabel: 'استایل نیمه‌رسمی',
        targetProductId: 'ms-blazer-petrol',
        gradientClass: 'from-[#07151c] via-[#00577d] to-[#0c1c24]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب دقیق سایز ۴۸ تا ۵۲',
        caption: 'مشاهده وضعیت موجودی هر سایز و قواره پیش از افزودن به سبد در صفحه جزئیات کالا.',
        accentLabel: 'راهنمای قواره',
        targetProductId: 'ms-blazer-petrol',
        gradientClass: 'from-[#0c1c24] via-[#122833] to-[#004463]',
      },
    ],
  },
  {
    id: 'story-oxford',
    title: 'پیراهن آکسفورد',
    icon: 'shirt',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'بافت نخی خنک با یقه دکمه‌دار',
        caption: 'انتخاب اول برای استایل روزمره مرتب، محیط کار و پوشیدن زیر کت تک.',
        accentLabel: 'اسمارت کژوال',
        targetProductId: 'ms-oxford-shirt',
        gradientClass: 'from-[#0c1c24] via-[#133a4f] to-[#091820]',
      },
    ],
  },
  {
    id: 'story-suit',
    title: 'کت‌وشلوار',
    icon: 'suit',
    slides: [
      {
        id: 'st-3-1',
        headline: 'ست کامل رسمی پرستیژ در رنگ ذغالی',
        caption: 'کت دو دکمه و شلوار راسته با الگوی استاندارد برای حضور آراسته در جلسات رسمی.',
        accentLabel: 'پوشاک رسمی',
        targetProductId: 'ms-suit-charcoal',
        gradientClass: 'from-[#0f172a] via-[#1e293b] to-[#0c1c24]',
      },
    ],
  },
  {
    id: 'story-bomber',
    title: 'کاپشن بامبر',
    icon: 'jacket',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'کاپشن بامبر شهری مدل Urban',
        caption: 'طراحی مینیمال ذغالی با زیپ فلزی مات و سرآستین کشبافت برای روزهای خنک.',
        accentLabel: 'لایه‌پوشی شهری',
        targetProductId: 'ms-bomber-jacket',
        gradientClass: 'from-[#111827] via-[#1f2937] to-[#0c1c24]',
      },
    ],
  },
  {
    id: 'story-loafer',
    title: 'لوفر جیر',
    icon: 'shoe',
    slides: [
      {
        id: 'st-5-1',
        headline: 'لوفر جیر تنباکویی برای تکمیل استایل',
        caption: 'هماهنگ با شلوار چینو شنی و سرمه‌ای؛ راحتی در تمام طول روز بدون رسمی‌بودن خشک.',
        accentLabel: 'کفش و استایل',
        targetProductId: 'ms-suede-loafer',
        gradientClass: 'from-[#1e140e] via-[#3a2518] to-[#0c1c24]',
      },
    ],
  },
  {
    id: 'story-chino',
    title: 'شلوار چینو',
    icon: 'pants',
    slides: [
      {
        id: 'st-6-1',
        headline: 'کتان کشی راحت با قواره Tapered',
        caption: 'دوخت تمیز در رنگ‌های خاکی و آبی نفتی برای استایل کاری و کژوال.',
        accentLabel: 'کژوال روزانه',
        targetProductId: 'ms-chino-camel',
        gradientClass: 'from-[#0c1c24] via-[#1f3a47] to-[#09161d]',
      },
    ],
  },
  {
    id: 'story-hoodie',
    title: 'هودی اسپرت',
    icon: 'hoodie',
    slides: [
      {
        id: 'st-7-1',
        headline: 'هودی ضخیم نخ‌پنبه با تم آبی نفتی',
        caption: 'بافت سه‌نخ مقاوم با کلاه دولایه و قواره آزاد برای استایل اسپرت روزمره.',
        accentLabel: 'اسپرت و راحت',
        targetProductId: 'ms-hoodie-heavy',
        gradientClass: 'from-[#00344b] via-[#00577d] to-[#0c1c24]',
      },
    ],
  },
  {
    id: 'story-belt',
    title: 'کمربند چرم',
    icon: 'belt',
    slides: [
      {
        id: 'st-8-1',
        headline: 'کمربند دو رو مشکی و قهوه‌ای',
        caption: 'با سگک چرخشی مات؛ هم برای استایل رسمی مشکی و هم برای لوفر جیر قهوه‌ای.',
        accentLabel: 'اکسسوری کاربردی',
        targetProductId: 'ms-leather-belt',
        gradientClass: 'from-[#181412] via-[#2c221d] to-[#0c1c24]',
      },
    ],
  },
];
