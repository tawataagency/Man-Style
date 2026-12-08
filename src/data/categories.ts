export type CategoryId =
  | 'all'
  | 'formal'
  | 'semi-formal'
  | 'sport'
  | 'outerwear'
  | 'accessories';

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
    description: 'نمایش تمام پوشاک رسمی، نیمه‌رسمی، اسپرت و اکسسوری مردانه مَن استایل',
  },
  {
    id: 'formal',
    title: 'رسمی و کت‌وشلوار',
    shortTitle: 'رسمی',
    description: 'کت تک بلیزر، کت‌وشلوار خوش‌دوخت و استایل‌های رسمی و اداری',
  },
  {
    id: 'semi-formal',
    title: 'نیمه‌رسمی و کژوال',
    shortTitle: 'نیمه‌رسمی',
    description: 'پیراهن‌های آکسفورد، شلوار کتان چینو و پولوشرت‌های بافت ریز',
  },
  {
    id: 'sport',
    title: 'اسپرت و روزمره',
    shortTitle: 'اسپرت',
    description: 'هودی‌های ضخیم نخ‌پنبه و شلوار جین راسته برای استفاده روزانه',
  },
  {
    id: 'outerwear',
    title: 'کاپشن و روپوش',
    shortTitle: 'روپوش',
    description: 'کاپشن‌های بامبر و لایه‌های بیرونی متناسب با استایل شهری',
  },
  {
    id: 'accessories',
    title: 'کفش و اکسسوری',
    shortTitle: 'اکسسوری',
    description: 'کفش لوفر جیر و کمربند چرمی برای تکمیل استایل شخصی',
  },
];
