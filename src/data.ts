import { Product, Review, Quote } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Digital Stopwatch',
    price: 370,
    image: 'https://www.image2url.com/r2/default/images/1780159178023-7cd925af-2b3c-4db7-8fe7-7ef6f2d055c6.png',
    description: 'সময় ব্যবস্থাপনা এবং Pomodoro Study Session-এর জন্য আদর্শ ডিজিটাল স্টপওয়াচ।',
    badge: 'Best Seller',
    features: [
      'Start / Stop Function',
      'Accurate Digital Timing',
      'Compact Design',
      'Lightweight',
      'Easy To Carry',
      'Student Friendly',
      'Productivity Tracking',
      'Exam Preparation Support'
    ],
    benefits: [
      'পড়াশোনার সময় নিয়ন্ত্রণ করা যায়',
      'Pomodoro Technique ব্যবহার করা যায়',
      'ফোকাস বৃদ্ধি করে',
      'সময় অপচয় কমায়',
      'Productivity বাড়ায়'
    ]
  },
  {
    id: '2',
    name: 'Premium Study Lamp',
    price: 850,
    image: 'https://www.image2url.com/r2/default/images/1780159263224-7a10bed0-8689-4edb-a93c-bc37b7e7aab2.png',
    description: 'দীর্ঘ সময় পড়াশোনা করার জন্য বিশেষভাবে ডিজাইন করা Eye-Friendly Study Lamp।',
    badge: 'Popular',
    features: [
      'Bright LED Light',
      'Eye Protection Technology',
      'Modern Design',
      'Adjustable Angle',
      'Energy Efficient',
      'Long Lifespan',
      'Stable Base'
    ],
    benefits: [
      'চোখের চাপ কমায়',
      'রাতের পড়াশোনা সহজ করে',
      'ফোকাস বাড়ায়',
      'সুন্দর Study Setup তৈরি করে',
      'দীর্ঘ সময় ব্যবহার করা যায়'
    ]
  },
  {
    id: '3',
    name: 'Compact Study Lamp',
    price: 750,
    image: 'https://www.image2url.com/r2/default/images/1780159559235-9d51bdea-5fa5-4eed-a9ab-d7e45db7d903.png',
    description: 'ছোট কিন্তু শক্তিশালী আলো প্রদানকারী আধুনিক Study Lamp।',
    badge: 'New Arrival',
    features: [
      'Compact Size',
      'Portable Design',
      'Bright Light',
      'Low Power Consumption',
      'Stylish Appearance',
      'Easy Setup'
    ],
    benefits: [
      'ছোট টেবিলের জন্য উপযুক্ত',
      'বহন করা সহজ',
      'যেকোনো জায়গায় ব্যবহার করা যায়',
      'পড়াশোনার পরিবেশ উন্নত করে'
    ]
  },
];

export const GALLERY_IMAGES = [
  'https://www.image2url.com/r2/default/images/1780159688267-ca338fe9-4a62-4515-ad5c-c30d422f7660.png',
  'https://www.image2url.com/r2/default/images/1780159758193-7addaabc-0580-4906-97a9-11dfa07cfe0a.png',
  'https://www.image2url.com/r2/default/images/1780159790286-0112b29a-5f95-4879-b697-a4b68aa80cb7.png',
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'নুসরাত জাহান',
    text: 'স্টাডি ল্যাম্পের আলো অনেক সুন্দর। রাতের পড়াশোনায় চোখে চাপ পড়ে না।',
    rating: 5,
  },
  {
    id: '2',
    name: 'তানভীর হাসান',
    text: 'স্টপওয়াচটি ব্যবহার করে Pomodoro Study করি। খুবই উপকারী।',
    rating: 5,
  },
  {
    id: '3',
    name: 'মাহিন ইসলাম',
    text: 'প্রোডাক্টের কোয়ালিটি এবং সার্ভিস দুটোই চমৎকার।',
    rating: 5,
  },
  {
    id: '4',
    name: 'সুমাইয়া আক্তার',
    text: 'ডেলিভারি খুব দ্রুত পেয়েছি। আবারও অর্ডার করবো।',
    rating: 5,
  },
  {
    id: '5',
    name: 'রিফাত হোসেন',
    text: 'TR Glowz-এর প্রোডাক্টগুলো দেখতে যেমন সুন্দর, ব্যবহারেও তেমন ভালো।',
    rating: 5,
  },
];

export const QUOTES: Quote[] = [
  { id: '1', text: 'আজকের পড়াশোনা আগামী দিনের সাফল্যের ভিত্তি।' },
  { id: '2', text: 'প্রতিদিনের ছোট অগ্রগতি একদিন বড় সাফল্য এনে দেয়।' },
  { id: '3', text: 'যে আজ কষ্ট করে পড়ে, সে আগামীকাল গর্ব করে।' },
  { id: '4', text: 'সফল মানুষরা অপেক্ষা করে না, তারা কাজ শুরু করে।' },
  { id: '5', text: 'একটি ভালো স্টাডি ডেস্ক একটি ভালো ভবিষ্যৎ তৈরি করতে সাহায্য করে।' },
];

export const CONTACT_INFO = {
  whatsapp: '01988029484',
  whatsappLink: 'https://wa.me/8801988029484',
  instagram: '@tr_glowz02',
  instagramLink: 'https://www.instagram.com/tr_glowz02/?hl=en',
  tiktok: '@trglowz02',
  tiktokLink: 'https://www.tiktok.com/@trglowz02',
  bkashNagad: '01813559239',
  deliveryDhaka: 50,
  deliveryOutside: 90,
};

export const BRAND_LOGO = 'https://www.image2url.com/r2/default/images/1780160309761-b4475e7d-e497-47f3-b3ac-eb3b66c2712e.jpeg';
