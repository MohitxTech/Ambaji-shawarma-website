export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  tags: string[];
  bestseller?: boolean;
  spicy?: boolean;
  veg?: boolean;
};

export type Category = {
  id: string;
  name: string;
  icon: string;
};

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'All', icon: 'UtensilsCrossed' },
  { id: 'shawarma', name: 'Shawarma', icon: 'Wrap' },
  { id: 'plates', name: 'Plates', icon: 'Pizza' },
  { id: 'wraps', name: 'Wraps & Rolls', icon: 'Sandwich' },
  { id: 'sides', name: 'Sides', icon: 'Soup' },
  { id: 'beverages', name: 'Beverages', icon: 'CupSoda' },
  { id: 'desserts', name: 'Desserts', icon: 'IceCream' },
];

export const MENU: MenuItem[] = [
  {
    id: 'chicken-shawarma-classic',
    name: 'Classic Chicken Shawarma',
    description: 'Slow-rotisserie chicken, garlic toum, pickles, fresh tomato & parsley in warm saj bread.',
    price: 149,
    category: 'shawarma',
    image: 'https://img.magnific.com/free-psd/delicious-grilled-chicken-wrap-filled-with-fresh-lettuce-tomatoes-creamy-sauce-isolated-black-background_84443-63387.jpg?semt=ais_hybrid&w=740&q=80',
    tags: ['Bestseller', 'Spicy'],
    bestseller: true,
    spicy: true,
  },
  {
    id: 'beef-shawarma-plate',
    name: 'Beef Shawarma Plate',
    description: 'Sliced beef shawarma over saffron rice with hummus, salad, garlic sauce & pita.',
    price: 219,
    category: 'plates',
    image: 'https://img.magnific.com/free-photo/side-view-shawarma-with-fried-potatoes-board-cookware_176474-3215.jpg?semt=ais_hybrid&w=740&q=80',
    tags: ['Bestseller'],
    bestseller: true,
  },
  {
    id: 'chicken-shawarma-plate',
    name: 'Chicken Shawarma Plate',
    description: 'Grilled chicken shawarma with yellow rice, fattoush salad, toum & warm pita.',
    price: 199,
    category: 'plates',
    image: 'https://t3.ftcdn.net/jpg/02/55/42/50/360_F_255425068_CyDrGsVcu1Bl2SdJ2yXx35Rlp8jyNCCQ.jpg',
    tags: ['Bestseller'],
    bestseller: true,
  },
  {
    id: 'mixed-shawarma-wrap',
    name: 'Mixed Shawarma Wrap',
    description: 'Chicken & beef shawarma, pickles, garlic sauce & fries rolled in a thin saj wrap.',
    price: 179,
    category: 'shawarma',
    image: 'https://t3.ftcdn.net/jpg/03/09/85/36/360_F_309853648_yJJrVCYncv1D4raXzSH39WUlrRMLEwv3.jpg',
    tags: ['Spicy'],
    spicy: true,
  },
  {
    id: 'falafel-wrap',
    name: 'Falafel Wrap',
    description: 'Crispy chickpea falafel, tahini, tomato, pickles & lettuce in soft pita.',
    price: 129,
    category: 'wraps',
    image: 'https://plus.unsplash.com/premium_photo-1664478294917-c11274b9ce79?fm=jpg&q=60&w=1200&auto=format&fit=crop',
    tags: ['Veg'],
    veg: true,
  },
  {
    id: 'beef-kebab-plate',
    name: 'Grilled Beef Kebab Plate',
    description: 'Charcoal-grilled kebab skewers with rice, grilled tomato, onion & garlic sauce.',
    price: 249,
    category: 'plates',
    image: 'https://img.magnific.com/free-photo/side-view-shawarma-with-fried-potatoes-board-cookware_176474-3215.jpg?semt=ais_hybrid&w=740&q=80',
    tags: ['Spicy'],
    spicy: true,
  },
  {
    id: 'loaded-shawarma-fries',
    name: 'Loaded Shawarma Fries',
    description: 'Crispy fries topped with shawarma bits, cheese sauce, garlic toum & jalapeños.',
    price: 119,
    category: 'sides',
    image: 'https://t3.ftcdn.net/jpg/03/09/85/36/360_F_309853648_yJJrVCYncv1D4raXzSH39WUlrRMLEwv3.jpg',
    tags: ['Bestseller'],
    bestseller: true,
    spicy: true,
  },
  {
    id: 'hummus-pita',
    name: 'Hummus & Pita',
    description: 'Creamy stone-ground hummus drizzled with olive oil, served with warm pita.',
    price: 89,
    category: 'sides',
    image: 'https://plus.unsplash.com/premium_photo-1664478294917-c11274b9ce79?fm=jpg&q=60&w=1200&auto=format&fit=crop',
    tags: ['Veg'],
    veg: true,
  },
  {
    id: 'chicken-shawarma-roll',
    name: 'Spicy Chicken Roll',
    description: 'Chicken shawarma, jalapeño, harissa mayo & crunchy onions in a toasted roll.',
    price: 149,
    category: 'wraps',
    image: 'https://img.magnific.com/free-psd/delicious-grilled-chicken-wrap-filled-with-fresh-lettuce-tomatoes-creamy-sauce-isolated-black-background_84443-63387.jpg?semt=ais_hybrid&w=740&q=80',
    tags: ['Spicy'],
    spicy: true,
  },
  {
    id: 'mint-lemonade',
    name: 'Fresh Mint Lemonade',
    description: 'Hand-pressed lemon, fresh mint & a hint of orange blossom. Refreshingly cool.',
    price: 59,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32f?fm=jpg&q=60&w=1200&auto=format&fit=crop',
    tags: ['Veg'],
    veg: true,
  },
  {
    id: 'ayran',
    name: 'Ayran Yogurt Drink',
    description: 'Chilled, lightly salted yogurt drink. The perfect cool companion to spicy shawarma.',
    price: 49,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1631024608732-7c3b0c3b3b3b?fm=jpg&q=60&w=1200&auto=format&fit=crop',
    tags: ['Veg'],
    veg: true,
  },
  {
    id: 'baklava',
    name: 'Pistachio Baklava',
    description: 'Layered filo, pistachio & honey syrup. A sweet, nutty Middle Eastern classic.',
    price: 79,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?fm=jpg&q=60&w=1200&auto=format&fit=crop',
    tags: ['Veg', 'Bestseller'],
    veg: true,
    bestseller: true,
  },
  {
    id: 'knafeh',
    name: 'Knafeh',
    description: 'Warm stretchy cheese dessert with semolina crust & rose syrup. Served hot.',
    price: 99,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e5?fm=jpg&q=60&w=1200&auto=format&fit=crop',
    tags: ['Veg'],
    veg: true,
  },
];

export type Offer = {
  id: string;
  title: string;
  description: string;
  badge: string;
  price: number;
  oldPrice: number;
  items: string[];
};

export const OFFERS: Offer[] = [
  {
    id: 'combo-for-two',
    title: 'Combo For Two',
    description: 'Two classic chicken shawarma + loaded fries + 2 mint lemonades. Perfect for a quick duo feast.',
    badge: 'Save 20%',
    price: 349,
    oldPrice: 436,
    items: ['2x Chicken Shawarma', 'Loaded Fries', '2x Mint Lemonade'],
  },
  {
    id: 'family-feast',
    title: 'Family Feast',
    description: 'A full spread: chicken & beef shawarma plates, hummus, baklava & drinks for the whole table.',
    badge: 'Most Popular',
    price: 599,
    oldPrice: 749,
    items: ['2x Shawarma Plates', 'Hummus & Pita', '4x Drinks', 'Baklava'],
  },
  {
    id: 'lunch-special',
    title: 'Lunch Special',
    description: 'Any shawarma wrap + a side + a drink. Served fast, weekdays only.',
    badge: 'Weekdays Only',
    price: 199,
    oldPrice: 259,
    items: ['1x Shawarma Wrap', '1x Side', '1x Drink'],
  },
];

export type Review = {
  id: string;
  name: string;
  initials: string;
  rating: number;
  text: string;
  date: string;
};

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: '[Customer Name]',
    initials: 'CN',
    rating: 5,
    text: '[Placeholder review] The shawarma here is absolutely the best in the area. Freshly grilled, generous portions, and the garlic sauce is incredible.',
    date: '[Date]',
  },
  {
    id: 'r2',
    name: '[Customer Name]',
    initials: 'CN',
    rating: 5,
    text: '[Placeholder review] Ordered the family feast and it was more than enough for all of us. The baklava was the perfect ending to a great meal.',
    date: '[Date]',
  },
  {
    id: 'r3',
    name: '[Customer Name]',
    initials: 'CN',
    rating: 4,
    text: '[Placeholder review] Quick service and flavorful food. The loaded shawarma fries are a must-try. Will definitely come back.',
    date: '[Date]',
  },
];

export const GALLERY = [
  'https://t3.ftcdn.net/jpg/03/09/85/36/360_F_309853648_yJJrVCYncv1D4raXzSH39WUlrRMLEwv3.jpg',
  'https://img.magnific.com/free-photo/side-view-shawarma-with-fried-potatoes-board-cookware_176474-3215.jpg?semt=ais_hybrid&w=740&q=80',
  'https://img.magnific.com/free-psd/delicious-grilled-chicken-wrap-filled-with-fresh-lettuce-tomatoes-creamy-sauce-isolated-black-background_84443-63387.jpg?semt=ais_hybrid&w=740&q=80',
  'https://t3.ftcdn.net/jpg/02/55/42/50/360_F_255425068_CyDrGsVcu1Bl2SdJ2yXx35Rlp8jyNCCQ.jpg',
  'https://plus.unsplash.com/premium_photo-1664478294917-c11274b9ce79?fm=jpg&q=60&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1551024506-0bccd828d307?fm=jpg&q=60&w=1200&auto=format&fit=crop',
];

export const INSTAGRAM_POSTS = [
  'https://t3.ftcdn.net/jpg/03/09/85/36/360_F_309853648_yJJrVCYncv1D4raXzSH39WUlrRMLEwv3.jpg',
  'https://img.magnific.com/free-photo/side-view-shawarma-with-fried-potatoes-board-cookware_176474-3215.jpg?semt=ais_hybrid&w=740&q=80',
  'https://img.magnific.com/free-psd/delicious-grilled-chicken-wrap-filled-with-fresh-lettuce-tomatoes-creamy-sauce-isolated-black-background_84443-63387.jpg?semt=ais_hybrid&w=740&q=80',
  'https://t3.ftcdn.net/jpg/02/55/42/50/360_F_255425068_CyDrGsVcu1Bl2SdJ2yXx35Rlp8jyNCCQ.jpg',
  'https://plus.unsplash.com/premium_photo-1664478294917-c11274b9ce79?fm=jpg&q=60&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1551024506-0bccd828d307?fm=jpg&q=60&w=1200&auto=format&fit=crop',
];

// ============ PLACEHOLDER CONTACT INFO ============
// Replace these placeholders with your real details before going live.
export const CAFE_INFO = {
  phone: '+00 000 000 0000',
  whatsapp: '0000000000', // digits only, country code + number
  instagram: 'https://instagram.com/yourhandle',
  instagramHandle: '@yourhandle',
  address: '[Your Street Address, City, State - ZIP]',
  mapQuery: 'Ambaji+Shawarma', // used for Google Maps directions link
  hours: [
    { day: 'Monday - Thursday', time: '11:00 AM - 11:00 PM' },
    { day: 'Friday - Saturday', time: '11:00 AM - 1:00 AM' },
    { day: 'Sunday', time: '12:00 PM - 11:00 PM' },
  ],
};
