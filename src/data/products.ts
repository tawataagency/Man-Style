import type { CategoryId } from './categories';

import blazerPetrolImg from '../assets/images/product_blazer_petrol_1796718194203.jpg';
import oxfordShirtImg from '../assets/images/product_oxford_shirt_1796718196317.jpg';
import bomberJacketImg from '../assets/images/product_bomber_jacket_1796718194681.jpg';
import suedeLoaferImg from '../assets/images/product_suede_loafer_1796718196279.jpg';
import heroTailoredImg from '../assets/images/hero_manstyle_tailored_1796718193369.jpg';
import heroCasualImg from '../assets/images/hero_manstyle_casual_1796718193156.jpg';
import suitCharcoalSvg from '../assets/images/product_suit_charcoal.svg';
import chinoCamelSvg from '../assets/images/product_chino_camel.svg';
import poloKnitSvg from '../assets/images/product_polo_knit.svg';
import hoodieHeavySvg from '../assets/images/product_hoodie_heavy.svg';
import denimSelvedgeSvg from '../assets/images/product_denim_selvedge.svg';
import leatherBeltSvg from '../assets/images/product_leather_belt.svg';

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
    id: 'ms-blazer-petrol',
    title: 'کت تک بلیزر مردانه مَن استایل مدل شاطریان اسلیم‌فیت',
    englishModel: 'Man Style Tailored Petrol Blazer',
    brandName: 'مَن استایل',
    categoryId: 'formal',
    categoryLabel: 'رسمی و کت‌وشلوار',
    image: blazerPetrolImg,
    gallery: [blazerPetrolImg, heroTailoredImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'کت تک بلیزر خوش‌دوخت با رنگ آبی نفتی، یقه انگلیسی کلاسیک و تن‌خور متناسب برای موقعیت‌های رسمی و نیمه‌رسمی.',
    fullDescription:
      'این کت تک بلیزر به‌عنوان نمونه شاخص مجموعه شاطریان (Man Style) طراحی شده است تا ترکیب رنگ آبی نفتی را در کنار پارچه فاستونی بافت ظریف نمایش دهد. قابلیت ست‌شدن با شلوار کتان یا پارچه‌ای و پولوشرت یقه کوتاه، آن را به انتخابی منعطف برای جلسات کاری و مهمانی‌ها تبدیل می‌کند.',
    variants: [
      {
        id: 'blazer-petrol-48',
        label: 'آبی نفتی · سایز ۴۸ (اسلیم‌فیت)',
        colorName: 'آبی نفتی',
        colorHex: '#00577d',
        optionGroupLabel: 'سایز و قواره',
        optionValue: 'سایز ۴۸ · Slim Fit',
        price: 5850000,
        originalPrice: 6600000,
        stock: 7,
        image: blazerPetrolImg,
      },
      {
        id: 'blazer-petrol-50',
        label: 'آبی نفتی · سایز ۵۰ (اسلیم‌فیت)',
        colorName: 'آبی نفتی',
        colorHex: '#00577d',
        optionGroupLabel: 'سایز و قواره',
        optionValue: 'سایز ۵۰ · Slim Fit',
        price: 5850000,
        originalPrice: 6600000,
        stock: 4,
        image: blazerPetrolImg,
      },
      {
        id: 'blazer-navy-52',
        label: 'سرمه‌ای تیره · سایز ۵۲ (استاندارد)',
        colorName: 'سرمه‌ای تیره',
        colorHex: '#172554',
        optionGroupLabel: 'سایز و قواره',
        optionValue: 'سایز ۵۲ · Regular Fit',
        price: 5950000,
        stock: 0,
        image: blazerPetrolImg,
      },
    ],
    specs: [
      { label: 'قواره (فیت)', value: 'اسلیم‌فیت / استاندارد (مشخصات نمونه)' },
      { label: 'جنس پارچه', value: 'فاستونی ترکیب پشم و الیاف تنفس‌پذیر' },
      { label: 'یقه و بسته‌شدن', value: 'یقه انگلیسی دو دکمه با دو چاک پشت' },
      { label: 'موقعیت استفاده', value: 'رسمی، نیمه‌رسمی، جلسات کاری و میهمانی' },
      { label: 'نحوه نگهداری', value: 'خشک‌شویی تخصصی و آویز چوبی پهن' },
    ],
    faqs: [
      {
        question: 'این کت تک را با چه شلواری می‌توان ست کرد؟',
        answer: 'در استایل نیمه‌رسمی با شلوار کتان چینو کرم یا ذغالی و در استایل رسمی با شلوار پارچه‌ای هم‌طیف ترکیب جذابی می‌سازد.',
      },
      {
        question: 'چطور سایز مناسب کت را انتخاب کنیم؟',
        answer: 'سایز ۴۸ برای قد و وزن متوسط رو به لاغر، سایز ۵۰ برای اندام متعادل و سایز ۵۲ برای سرشانه پهن‌تر پیشنهاد می‌شود (اطلاعات نمونه).',
      },
    ],
  },
  {
    id: 'ms-oxford-shirt',
    title: 'پیراهن مردانه آکسفورد نیمه‌رسمی یقه دکمه‌دار',
    englishModel: 'Man Style Classic Oxford Shirt',
    brandName: 'مَن استایل',
    categoryId: 'semi-formal',
    categoryLabel: 'نیمه‌رسمی و کژوال',
    image: oxfordShirtImg,
    gallery: [oxfordShirtImg, heroCasualImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'پیراهن آکسفورد با بافت نخی خنک، یقه ایستاده دکمه‌دار و دوخت تمیز مناسب استفاده روزمره و زیر کت.',
    fullDescription:
      'پیراهن آکسفورد یکی از پایه‌های اصلی کمد لباس مردانه است. پارچه نخی با تراکم متعادل، ایستایی مرتب یقه و رنگ آبی یخی روشن امکان استفاده هم‌زمان در استایل اداری، کژوال آخر هفته و زیر بلیزر را فراهم می‌کند.',
    variants: [
      {
        id: 'oxf-ice-m',
        label: 'آبی یخی · سایز M',
        colorName: 'آبی یخی',
        colorHex: '#93c5fd',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز M · قواره متناسب',
        price: 1680000,
        originalPrice: 1950000,
        stock: 14,
        image: oxfordShirtImg,
      },
      {
        id: 'oxf-ice-l',
        label: 'آبی یخی · سایز L',
        colorName: 'آبی یخی',
        colorHex: '#93c5fd',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز L · قواره متناسب',
        price: 1680000,
        originalPrice: 1950000,
        stock: 9,
        image: oxfordShirtImg,
      },
      {
        id: 'oxf-white-xl',
        label: 'سفید کلاسیک · سایز XL',
        colorName: 'سفید کلاسیک',
        colorHex: '#f1f5f9',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز XL · قواره متناسب',
        price: 1720000,
        stock: 6,
        image: oxfordShirtImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'نخ پنبه آکسفورد با بافت تنفس‌پذیر (نمونه)' },
      { label: 'مدل یقه', value: 'دکمه‌دار (Button-Down)' },
      { label: 'آستین', value: 'بلند با سرآستین دو دکمه قابل تنظیم' },
      { label: 'شست‌وشو', value: 'شست‌وشو با آب ۳۰ درجه و اتوکشی ملایم' },
    ],
    faqs: [
      {
        question: 'آیا این مدل برای استفاده بدون کراوات و زیر کت مناسب است؟',
        answer: 'بله، یقه دکمه‌دار فرم ایستاده خود را زیر کت بلیزر بدون نیاز به کراوات حفظ می‌کند.',
      },
    ],
  },
  {
    id: 'ms-bomber-jacket',
    title: 'کاپشن بامبر اسپرت مردانه آستردار مدل Urban',
    englishModel: 'Man Style Urban Bomber Jacket',
    brandName: 'مَن استایل',
    categoryId: 'outerwear',
    categoryLabel: 'کاپشن و روپوش',
    image: bomberJacketImg,
    gallery: [bomberJacketImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'کاپشن بامبر سبک با زیپ فلزی مات، کشبافت سرآستین و جیب‌های زیپ‌دار برای استایل شهری پاییز و بهار.',
    fullDescription:
      'کاپشن بامبر مدل Urban با برش مینیمال و رنگ ذغالی مات طراحی شده است تا به‌راحتی روی تیشرت، هودی یا پولوشرت بنشیند. آستر سبک داخلی و یقه کشبافت مانع نفوذ باد در تردد روزانه می‌شوند.',
    variants: [
      {
        id: 'bomber-charcoal-l',
        label: 'ذغالی مات · سایز L',
        colorName: 'ذغالی مات',
        colorHex: '#374151',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز L · قواره اسپرت',
        price: 3890000,
        originalPrice: 4450000,
        stock: 8,
        image: bomberJacketImg,
      },
      {
        id: 'bomber-black-xl',
        label: 'مشکی · سایز XL',
        colorName: 'مشکی',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز XL · قواره اسپرت',
        price: 3890000,
        stock: 5,
        image: bomberJacketImg,
      },
    ],
    specs: [
      { label: 'نوع رویه', value: 'الیاف مقاوم در برابر باد با بافت مات (نمونه)' },
      { label: 'آستر و جیب', value: 'آستر نرم + دو جیب زیپ‌دار کناری و جیب داخلی' },
      { label: 'فصل مناسب', value: 'پاییز، بهار و روزهای خنک' },
      { label: 'استایل پیشنهادی', value: 'اسپرت و کژوال شهری همراه با جین یا چینو' },
    ],
    faqs: [
      {
        question: 'آیا می‌توان زیر این کاپشن هودی پوشید؟',
        answer: 'بله، برش اسپرت این مدل فضای کافی برای لایه‌پوشی روی تیشرت یا هودی متوسط دارد.',
      },
    ],
  },
  {
    id: 'ms-suede-loafer',
    title: 'کفش لوفر جیر مردانه روزمره و نیمه‌رسمی',
    englishModel: 'Man Style Suede Penny Loafer',
    brandName: 'مَن استایل',
    categoryId: 'accessories',
    categoryLabel: 'کفش و اکسسوری',
    image: suedeLoaferImg,
    gallery: [suedeLoaferImg, heroCasualImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'کفش لوفر جیر قهوه‌ای تنباکویی با دوخت تمیز و کفی منعطف، مناسب ست‌کردن با شلوار چینو و کت بلیزر.',
    fullDescription:
      'لوفر جیر مَن استایل پل ارتباطی میان استایل رسمی و روزمره است. رویه مخملی جیر قهوه‌ای با زیره سبک، ظاهری متمایز در ترکیب با شلوار کتان، جین تیره یا کت‌وشلوار اسپرت ایجاد می‌کند.',
    variants: [
      {
        id: 'loafer-tobacco-42',
        label: 'قهوه‌ای تنباکویی · سایز ۴۲',
        colorName: 'قهوه‌ای تنباکویی',
        colorHex: '#7c4a26',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۴۲',
        price: 3450000,
        originalPrice: 3980000,
        stock: 10,
        image: suedeLoaferImg,
      },
      {
        id: 'loafer-tobacco-43',
        label: 'قهوه‌ای تنباکویی · سایز ۴۳',
        colorName: 'قهوه‌ای تنباکویی',
        colorHex: '#7c4a26',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۴۳',
        price: 3450000,
        originalPrice: 3980000,
        stock: 6,
        image: suedeLoaferImg,
      },
      {
        id: 'loafer-espresso-44',
        label: 'اسپرسو تیره · سایز ۴۴',
        colorName: 'اسپرسو تیره',
        colorHex: '#432818',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۴۴',
        price: 3550000,
        stock: 3,
        image: suedeLoaferImg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'جیر لطیف با دوخت حاشیه (نمونه)' },
      { label: 'آستر و کفی', value: 'آستر تنفس‌پذیر با کفی طبی راحت' },
      { label: 'ست پیشنهادی', value: 'شلوار چینو کرم یا سرمه‌ای و پیراهن آکسفورد' },
      { label: 'نگهداری', value: 'تمیزکاری با برس نرم مخصوص جیر' },
    ],
    faqs: [
      {
        question: 'آیا برای نگهداری جیر نیاز به اسپری محافظ است؟',
        answer: 'استفاده از برس جیر و اسپری ضدآب مخصوص به حفظ بافت و رنگ کفش در روزهای بارانی کمک می‌کند.',
      },
    ],
  },
  {
    id: 'ms-suit-charcoal',
    title: 'کت‌وشلوار رسمی مردانه دو دکمه مدل پرستیژ',
    englishModel: 'Man Style Prestige Formal Suit',
    brandName: 'مَن استایل',
    categoryId: 'formal',
    categoryLabel: 'رسمی و کت‌وشلوار',
    image: suitCharcoalSvg,
    gallery: [suitCharcoalSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'ست کامل کت‌وشلوار دو تکه ذغالی با برش کلاسیک، ایستایی دقیق سرشانه و شلوار راسته خوش‌فرم.',
    fullDescription:
      'مدل پرستیژ برای مراسم رسمی، جلسات مهم و استفاده اداری در مجموعه شاطریان ارائه شده است. تناسب سرشانه و کمر در این الگو ظاهری آراسته و کشیده ایجاد می‌کند.',
    variants: [
      {
        id: 'suit-charcoal-48',
        label: 'ذغالی تیره · سایز ۴۸',
        colorName: 'ذغالی تیره',
        colorHex: '#272c33',
        optionGroupLabel: 'سایز کت‌وشلوار',
        optionValue: 'سایز ۴۸ · Drop 6',
        price: 9400000,
        originalPrice: 10600000,
        stock: 5,
        image: suitCharcoalSvg,
      },
      {
        id: 'suit-charcoal-50',
        label: 'ذغالی تیره · سایز ۵۰',
        colorName: 'ذغالی تیره',
        colorHex: '#272c33',
        optionGroupLabel: 'سایز کت‌وشلوار',
        optionValue: 'سایز ۵۰ · Drop 6',
        price: 9400000,
        originalPrice: 10600000,
        stock: 7,
        image: suitCharcoalSvg,
      },
    ],
    specs: [
      { label: 'اجزای ست', value: 'کت دو دکمه + شلوار راسته هم‌رنگ (نمونه)' },
      { label: 'برش الگو', value: 'Drop 6 متناسب با فرم استاندارد اندام' },
      { label: 'رنگ‌پذیری و بافت', value: 'مات کلاسیک با آستر کامل داخلی' },
    ],
    faqs: [
      {
        question: 'آیا قد شلوار قابلیت تنظیم و دوخت مجدد دارد؟',
        answer: 'دمپای شلوار در کت‌وشلوارهای استاندارد با حاشیه اضافه برای تنظیم قد در نظر گرفته می‌شود (مشخصات نمونه).',
      },
    ],
  },
  {
    id: 'ms-chino-camel',
    title: 'شلوار کتان چینو مردانه مدل کژوال فیت',
    englishModel: 'Man Style Tailored Stretch Chino',
    brandName: 'مَن استایل',
    categoryId: 'semi-formal',
    categoryLabel: 'نیمه‌رسمی و کژوال',
    image: chinoCamelSvg,
    gallery: [chinoCamelSvg, heroCasualImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'شلوار کتان کشی با رنگ خاکی شن‌ماسه، کمر استاندارد و دوخت مرتب برای استایل کژوال و اداری.',
    fullDescription:
      'شلوار چینو به دلیل راحتی بالا و ظاهر تمیز، جایگزین ایده‌آل شلوارهای رسمی خشک در استایل روزانه و نیمه‌رسمی است و با پیراهن، پولوشرت و بلیزر به‌خوبی ست می‌شود.',
    variants: [
      {
        id: 'chino-sand-32',
        label: 'شنی خاکی · سایز ۳۲',
        colorName: 'شنی خاکی',
        colorHex: '#c7b08e',
        optionGroupLabel: 'سایز کمر',
        optionValue: 'سایز ۳۲ · قد ۱۰۰',
        price: 1590000,
        originalPrice: 1850000,
        stock: 12,
        image: chinoCamelSvg,
      },
      {
        id: 'chino-navy-34',
        label: 'آبی نفتی · سایز ۳۴',
        colorName: 'آبی نفتی',
        colorHex: '#00577d',
        optionGroupLabel: 'سایز کمر',
        optionValue: 'سایز ۳۴ · قد ۱۰۲',
        price: 1590000,
        stock: 9,
        image: chinoCamelSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: '۹۸٪ نخ کتان + ۲٪ الاستان کشی (نمونه)' },
      { label: 'قواره پاچه', value: 'راسته باریک‌شونده (Tapered Fit)' },
      { label: 'جیب‌ها', value: 'دو جیب اریب جلو + دو جیب دکمه‌دار پشت' },
    ],
    faqs: [
      {
        question: 'آیا پارچه بعد از شست‌وشو تغییر فرم می‌دهد؟',
        answer: 'در صورت شست‌وشو با آب سرد و خشک‌کردن روی چوب‌لباسی، قواره و کشسانی پارچه حفظ می‌شود.',
      },
    ],
  },
  {
    id: 'ms-polo-knit',
    title: 'پولوشرت بافت ریز مردانه یقه زیپ‌دار',
    englishModel: 'Man Style Knit Zip Polo',
    brandName: 'مَن استایل',
    categoryId: 'semi-formal',
    categoryLabel: 'نیمه‌رسمی و کژوال',
    image: poloKnitSvg,
    gallery: [poloKnitSvg, heroTailoredImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'پولوشرت بافت سبک با یقه زیپ مخفی و خرج‌کار آبی نفتی در یقه و سرآستین، مناسب زیر کت یا تک‌پوشی.',
    fullDescription:
      'ترکیب رنگ کرم روشن با نوار آبی نفتی در یقه و سرآستین، این پولوشرت را به مکمل مستقیم بلیزرهای مَن استایل تبدیل کرده و بدون نیاز به یقه رسمی، استایلی مدرن می‌سازد.',
    variants: [
      {
        id: 'polo-cream-m',
        label: 'کرم استخوانی · سایز M',
        colorName: 'کرم استخوانی',
        colorHex: '#eceee2',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز M · بافت ریز',
        price: 1450000,
        originalPrice: 1720000,
        stock: 15,
        image: poloKnitSvg,
      },
      {
        id: 'polo-cream-l',
        label: 'کرم استخوانی · سایز L',
        colorName: 'کرم استخوانی',
        colorHex: '#eceee2',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز L · بافت ریز',
        price: 1450000,
        stock: 11,
        image: poloKnitSvg,
      },
    ],
    specs: [
      { label: 'جنس بافت', value: 'نخ پنبه‌ای لطیف با تراکم ظریف (نمونه)' },
      { label: 'نوع یقه', value: 'پولو یقه باز با زیپ کوتاه فلزی' },
      { label: 'کاربرد', value: 'زیر کت تک بلیزر یا استایل نیمه‌رسمی روزمره' },
    ],
    faqs: [],
  },
  {
    id: 'ms-hoodie-heavy',
    title: 'هودی اسپرت نخ‌پنبه ضخیم مردانه مَن استایل',
    englishModel: 'Man Style Heavyweight Hoodie',
    brandName: 'مَن استایل',
    categoryId: 'sport',
    categoryLabel: 'اسپرت و روزمره',
    image: hoodieHeavySvg,
    gallery: [hoodieHeavySvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'هودی دورس سه‌نخ ضخیم با رنگ آبی نفتی اختصاصی، کلاه دولایه و جیب کانگورویی راحت.',
    fullDescription:
      'هودی سنگین‌وزن مَن استایل با پارچه دورس پنبه‌ای بدون پرزدهی و برش راحت اسپرت، گرما و فرم ایستایی مناسبی در استفاده روزمره، ورزش و سفر فراهم می‌کند.',
    variants: [
      {
        id: 'hoodie-petrol-l',
        label: 'آبی نفتی · سایز L',
        colorName: 'آبی نفتی',
        colorHex: '#00577d',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز L · قواره ریلکس',
        price: 1980000,
        stock: 18,
        image: hoodieHeavySvg,
      },
      {
        id: 'hoodie-petrol-xl',
        label: 'آبی نفتی · سایز XL',
        colorName: 'آبی نفتی',
        colorHex: '#00577d',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز XL · قواره ریلکس',
        price: 1980000,
        stock: 9,
        image: hoodieHeavySvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'دورس سه‌نخ پنبه‌ای ضخیم (نمونه)' },
      { label: 'قواره', value: 'ریلکس و راحت مناسب استایل اسپرت' },
      { label: 'جزئیات', value: 'بند کلاه هم‌طیف کرم و سرآستین کشبافت' },
    ],
    faqs: [
      {
        question: 'آیا داخل هودی کرکی است؟',
        answer: 'در فصل سرد، ساختار سه‌نخ داخل‌کرکی لطیف نرمی و گرمای متعادلی ایجاد می‌کند (مشخصات نمونه).',
      },
    ],
  },
  {
    id: 'ms-denim-selvedge',
    title: 'شلوار جین مردانه راسته کلاسیک نیلی تیره',
    englishModel: 'Man Style Classic Straight Denim',
    brandName: 'مَن استایل',
    categoryId: 'sport',
    categoryLabel: 'اسپرت و روزمره',
    image: denimSelvedgeSvg,
    gallery: [denimSelvedgeSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'شلوار جین راسته بدون زاپ و پارگی با رنگ نیلی تیره، دوخت کنتراست و فاق استاندارد.',
    fullDescription:
      'جین نیلی تیره با برش راسته کلاسیک یکی از پرکاربردترین گزینه‌ها برای ست‌کردن با هودی، کاپشن بامبر یا حتی پیراهن و کت تک کژوال است.',
    variants: [
      {
        id: 'denim-indigo-32',
        label: 'نیلی تیره · سایز ۳۲',
        colorName: 'نیلی تیره',
        colorHex: '#1e3a5f',
        optionGroupLabel: 'سایز کمر',
        optionValue: 'سایز ۳۲ · راسته',
        price: 1850000,
        originalPrice: 2150000,
        stock: 11,
        image: denimSelvedgeSvg,
      },
      {
        id: 'denim-indigo-34',
        label: 'نیلی تیره · سایز ۳۴',
        colorName: 'نیلی تیره',
        colorHex: '#1e3a5f',
        optionGroupLabel: 'سایز کمر',
        optionValue: 'سایز ۳۴ · راسته',
        price: 1850000,
        stock: 7,
        image: denimSelvedgeSvg,
      },
    ],
    specs: [
      { label: 'وزن پارچه', value: 'جین ۱۲ اونس با درصد کم کشسانی (نمونه)' },
      { label: 'برش', value: 'راسته کلاسیک با فاق استاندارد' },
      { label: 'شست‌وشو', value: 'پشت‌ورو و با آب سرد برای ثبات رنگ نیلی' },
    ],
    faqs: [],
  },
  {
    id: 'ms-leather-belt',
    title: 'کمربند چرم طبیعی دو رو مردانه با سگک مات',
    englishModel: 'Man Style Reversible Leather Belt',
    brandName: 'مَن استایل',
    categoryId: 'accessories',
    categoryLabel: 'کفش و اکسسوری',
    image: leatherBeltSvg,
    gallery: [leatherBeltSvg, heroCasualImg],
    hasVariants: false,
    shortDescription:
      'کمربند دو رو مشکی و قهوه‌ای با سگک چرخشی فلزی مات، مناسب استایل رسمی و کژوال.',
    fullDescription:
      'با طراحی سگک چرخشی و دو رویه مشکی و قهوه‌ای تیره، تنها یک کمربند برای ست‌کردن با کفش‌های رسمی مشکی و لوفرهای قهوه‌ای کافی خواهد بود.',
    variants: [
      {
        id: 'belt-rev-std',
        label: 'مشکی / قهوه‌ای دو رو · طول ۱۱۰ تا ۱۲۰',
        colorName: 'قهوه‌ای تیره و مشکی',
        colorHex: '#3f2314',
        optionGroupLabel: 'عرض و طول',
        optionValue: 'عرض ۳.۵ سانتی‌متر · فری‌سایز قابل کوتاه‌شدن',
        price: 890000,
        originalPrice: 1050000,
        stock: 22,
        image: leatherBeltSvg,
      },
    ],
    specs: [
      { label: 'جنس بند', value: 'چرم طبیعی دو رو با لبه دوخته‌شده (نمونه)' },
      { label: 'نوع سگک', value: 'سگک چرخشی فلزی با روکش مات ضدخش' },
      { label: 'عرض تسمه', value: '۳.۵ سانتی‌متر مناسب شلوار رسمی و کتان' },
    ],
    faqs: [
      {
        question: 'آیا امکان کوتاه‌کردن طول کمربند وجود دارد؟',
        answer: 'بله، گیره پشت سگک باز می‌شود و می‌توان اندازه بند را دقیقاً متناسب با دور کمر تنظیم کرد.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
