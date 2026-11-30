import { DishItem, HeroSlide } from '../types/menu';

export const RESTAURANT_INFO = {
  handle: '@chophouseghana',
  name: 'CHOP HOUSE GH',
  tagline: 'Good Food. Good Mood.',
  hours: 'Tue – Sun · 11:00am – 11:30pm',
  area: 'Franpep, Airport Residential Area',
  address: '44 Kofi Annan Street, Accra, Ghana',
  gps: 'GA-154-1711',
  phonePrimary: '0534000295',
  phoneSecondary: '0594335727',
  logoUrl: '/assets/aistudio/image_2cdc809e.png',
  menuPosterUrl: '/assets/aistudio/image_901dff4e.png',
};

export const DISH_IMAGE_PRESETS = [
  {
    label: 'Smoky Party Jollof & Grilled Chicken',
    url: '/src/assets/images/hero_jollof_chicken_1796008005586.jpg',
  },
  {
    label: 'Assorted Jollof with Beef & Plantain',
    url: '/src/assets/images/dish_assorted_jollof_1796008801692.jpg',
  },
  {
    label: 'Savory Fried Rice & Crispy Chicken',
    url: '/src/assets/images/dish_fried_rice_chicken_1796008006518.jpg',
  },
  {
    label: 'Golden Egg Fried Rice & Shito',
    url: '/src/assets/images/dish_egg_fried_rice_1796008801967.jpg',
  },
  {
    label: 'Golden Yam Chips & Grilled Tilapia',
    url: '/src/assets/images/dish_yam_tilapia_1796008006771.jpg',
  },
  {
    label: 'Yam Chips & Grilled Chicken',
    url: '/src/assets/images/dish_yam_grilled_chicken_1796008800829.jpg',
  },
  {
    label: 'Assorted Stir-Fry Spaghetti',
    url: '/src/assets/images/dish_assorted_spaghetti_1796008800895.jpg',
  },
  {
    label: 'Fries & Grilled Chicken',
    url: '/src/assets/images/dish_fries_grilled_chicken_1796008800174.jpg',
  },
  {
    label: 'Loaded Cheese & Meat Fries',
    url: '/src/assets/images/dish_loaded_fries_1796008801326.jpg',
  },
  {
    label: 'Toasted Loaded Shawarma & Fries',
    url: '/src/assets/images/dish_shawarma_wrap_1796008008784.jpg',
  },
  {
    label: 'Charcoal Beef Burger & Fries',
    url: '/src/assets/images/dish_beef_burger_1796008007742.jpg',
  },
  {
    label: 'Hot & Spicy Glazed Wings',
    url: '/src/assets/images/dish_spicy_wings_1796008007790.jpg',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-jollof',
    kicker: 'Good Food · Good Mood',
    headlineTop: 'CHOP HOUSE',
    headlineAccent: 'JOLLOF PERFECTION',
    subtitle:
      'Smoky Ghanaian party Jollof, flame-grilled chicken, and fresh Airport Residential flavors cooked hot to order.',
    image: '/src/assets/images/hero_jollof_chicken_1796008005586.jpg',
    dishId: 'jollof-rice-grilled-chicken',
    ctaLabel: 'Order Jollof Now',
  },
  {
    id: 'slide-shawarma',
    kicker: 'Burgers & Wraps · Fresh Off The Grill',
    headlineTop: 'FULLY LOADED',
    headlineAccent: 'SHAWARMA & FRIES',
    subtitle:
      'Tender spiced beef and chicken wrapped in warm flatbread with house garlic sauce and crispy seasoned fries.',
    image: '/src/assets/images/dish_shawarma_wrap_1796008008784.jpg',
    dishId: 'fully-loaded-shawarma',
    ctaLabel: 'Order Shawarma',
  },
  {
    id: 'slide-tilapia',
    kicker: 'Accra Favorite · Charcoal Grilled',
    headlineTop: 'YAM CHIPS &',
    headlineAccent: 'GRILLED TILAPIA',
    subtitle:
      'Crispy golden yam chips paired with whole seasoned tilapia and fiery house pepper sauce.',
    image: '/src/assets/images/dish_yam_tilapia_1796008006771.jpg',
    dishId: 'yam-chips-tilapia',
    ctaLabel: 'Order Tilapia',
  },
];

export const INITIAL_MENU: DishItem[] = [
  // MAIN
  {
    id: 'jollof-rice-chicken',
    name: 'Jollof Rice with Chicken',
    category: 'Main',
    subGroup: 'rice',
    description:
      'Signature smoky Ghanaian Jollof served with seasoned chicken, house shito, and crisp slaw.',
    priceRegular: 60,
    priceLarge: 90,
    image: '/src/assets/images/hero_jollof_chicken_1796008005586.jpg',
    highlight: 'Bestseller',
    popular: true,
    rating: 4.9,
    reviewCount: '420+',
  },
  {
    id: 'fried-rice-chicken',
    name: 'Fried Rice with Chicken',
    category: 'Main',
    subGroup: 'rice',
    description:
      'Wok-tossed aromatic fried rice with crisp vegetables, crispy seasoned chicken, and shito.',
    priceRegular: 50,
    priceLarge: 80,
    image: '/src/assets/images/dish_fried_rice_chicken_1796008006518.jpg',
    highlight: 'Popular',
    popular: true,
    rating: 4.8,
    reviewCount: '380+',
  },
  {
    id: 'jollof-rice-grilled-chicken',
    name: 'Jollof Rice with Grilled Chicken',
    category: 'Main',
    subGroup: 'rice',
    description:
      'Generous smoky Jollof paired with herb-marinated charcoal-grilled chicken quarter and plantain.',
    priceRegular: 100,
    image: '/src/assets/images/hero_jollof_chicken_1796008005586.jpg',
    highlight: "Chef's Pick",
    popular: true,
    rating: 4.9,
    reviewCount: '295',
  },
  {
    id: 'fried-rice-grilled-chicken',
    name: 'Fried Rice with Grilled Chicken',
    category: 'Main',
    subGroup: 'rice',
    description:
      'Savory egg fried rice crowned with flame-charred spiced chicken quarter and pepper sauce.',
    priceRegular: 100,
    image: '/src/assets/images/dish_fried_rice_chicken_1796008006518.jpg',
    rating: 4.8,
    reviewCount: '210',
  },
  {
    id: 'assorted-jollof',
    name: 'Assorted Jollof',
    category: 'Main',
    subGroup: 'rice',
    description:
      'Rich party Jollof loaded with tender beef, spiced chicken bites, sweet plantain, and sautéed vegetables.',
    priceRegular: 75,
    image: '/src/assets/images/dish_assorted_jollof_1796008801692.jpg',
    highlight: 'House Favorite',
    popular: true,
    rating: 4.9,
    reviewCount: '310',
  },
  {
    id: 'assorted-fried-rice',
    name: 'Assorted Fried Rice',
    category: 'Main',
    subGroup: 'rice',
    description:
      'Loaded wok-seared fried rice brimming with beef, diced chicken, scrambled egg, and fresh greens.',
    priceRegular: 70,
    image: '/src/assets/images/dish_fried_rice_chicken_1796008006518.jpg',
    rating: 4.8,
    reviewCount: '190',
  },
  {
    id: 'egg-fried-rice',
    name: 'Egg Fried Rice',
    category: 'Main',
    subGroup: 'rice',
    description:
      'Lightly seasoned golden egg fried rice with sweet peas, carrots, spring onions, and house shito.',
    priceRegular: 45,
    image: '/src/assets/images/dish_egg_fried_rice_1796008801967.jpg',
    rating: 4.7,
    reviewCount: '140',
  },
  {
    id: 'yam-chips-tilapia',
    name: 'Yam Chips with Tilapia',
    category: 'Main',
    subGroup: 'yam',
    description:
      'Crispy fried Ghanaian yam chips served with whole charcoal-grilled tilapia and spicy pepper sauce.',
    priceRegular: 80,
    image: '/src/assets/images/dish_yam_tilapia_1796008006771.jpg',
    highlight: 'Bestseller',
    popular: true,
    rating: 4.9,
    reviewCount: '265',
  },
  {
    id: 'yam-chips-grilled-chicken',
    name: 'Yam Chips with Grilled Chicken',
    category: 'Main',
    subGroup: 'yam',
    description:
      'Thick-cut golden yam chips paired with succulent smoky grilled chicken and kpakpo shito.',
    priceRegular: 70,
    image: '/src/assets/images/dish_yam_grilled_chicken_1796008800829.jpg',
    rating: 4.8,
    reviewCount: '155',
  },
  {
    id: 'yam-chips-wings',
    name: 'Yam Chips with Wings',
    category: 'Main',
    subGroup: 'yam',
    description:
      'Crunchy yam chips alongside glazed hot and spicy chicken wings and signature dipping sauce.',
    priceRegular: 60,
    image: '/src/assets/images/dish_yam_grilled_chicken_1796008800829.jpg',
    rating: 4.7,
    reviewCount: '175',
  },
  {
    id: 'fries-grilled-chicken',
    name: 'Fries with Grilled Chicken',
    category: 'Main',
    subGroup: 'fries',
    description:
      'Seasoned golden French fries served with a flame-grilled chicken quarter and tangy sauce.',
    priceRegular: 80,
    image: '/src/assets/images/dish_fries_grilled_chicken_1796008800174.jpg',
    rating: 4.8,
    reviewCount: '132',
  },
  {
    id: 'fries-with-wings',
    name: 'Fries with Wings',
    category: 'Main',
    subGroup: 'fries',
    description: 'Crispy potato fries paired with spicy glazed Chop House chicken wings.',
    priceRegular: 70,
    image: '/src/assets/images/dish_spicy_wings_1796008007790.jpg',
    rating: 4.8,
    reviewCount: '164',
  },
  {
    id: 'assorted-spaghetti',
    name: 'Assorted Spaghetti',
    category: 'Main',
    subGroup: 'spaghetti',
    description:
      'Stir-fried spaghetti tossed with spiced beef, tender chicken, bell peppers, and savory house sauce.',
    priceRegular: 80,
    image: '/src/assets/images/dish_assorted_spaghetti_1796008800895.jpg',
    rating: 4.8,
    reviewCount: '118',
  },
  {
    id: 'beef-spaghetti',
    name: 'Beef Spaghetti',
    category: 'Main',
    subGroup: 'spaghetti',
    description:
      'Wok-tossed spaghetti with seared marinated beef strips, onions, and aromatic herbs.',
    priceRegular: 60,
    image: '/src/assets/images/dish_assorted_spaghetti_1796008800895.jpg',
    rating: 4.7,
    reviewCount: '96',
  },
  {
    id: 'chicken-spaghetti',
    name: 'Chicken Spaghetti',
    category: 'Main',
    subGroup: 'spaghetti',
    description:
      'Classic savory stir-fry spaghetti with tender spiced chicken and crisp garden vegetables.',
    priceRegular: 50,
    image: '/src/assets/images/dish_assorted_spaghetti_1796008800895.jpg',
    rating: 4.7,
    reviewCount: '112',
  },

  // BURGERS & WRAPS
  {
    id: 'fully-loaded-shawarma',
    name: 'Fully Loaded Shawarma',
    category: 'Burgers & Wraps',
    subGroup: 'wraps',
    description:
      'Double-meat toasted shawarma packed with beef, chicken, melted cheese, crisp greens, and garlic sauce.',
    priceRegular: 100,
    image: '/src/assets/images/dish_shawarma_wrap_1796008008784.jpg',
    highlight: "Chef's Pick",
    popular: true,
    rating: 4.9,
    reviewCount: '340+',
  },
  {
    id: 'beef-shawarma',
    name: 'Beef Shawarma',
    category: 'Burgers & Wraps',
    subGroup: 'wraps',
    description:
      'Marinated grilled beef strips, fresh tomatoes, crunchy cabbage, and creamy garlic dressing in toasted pita.',
    priceRegular: 70,
    image: '/src/assets/images/dish_shawarma_wrap_1796008008784.jpg',
    rating: 4.8,
    reviewCount: '205',
  },
  {
    id: 'chicken-shawarma',
    name: 'Chicken Shawarma',
    category: 'Burgers & Wraps',
    subGroup: 'wraps',
    description:
      'Tender spiced roast chicken wrapped with crisp vegetables and signature garlic mayo.',
    priceRegular: 60,
    image: '/src/assets/images/dish_shawarma_wrap_1796008008784.jpg',
    popular: true,
    rating: 4.8,
    reviewCount: '260',
  },
  {
    id: 'loaded-fries',
    name: 'Loaded Fries',
    category: 'Burgers & Wraps',
    subGroup: 'fries',
    description:
      'Crispy fries topped with spiced minced beef, grilled chicken bites, melted cheese sauce, and chili drizzle.',
    priceRegular: 70,
    image: '/src/assets/images/dish_loaded_fries_1796008801326.jpg',
    highlight: 'Popular',
    rating: 4.8,
    reviewCount: '188',
  },
  {
    id: 'beef-burger',
    name: 'Beef Burger',
    category: 'Burgers & Wraps',
    subGroup: 'burgers',
    description:
      'Charcoal-seared seasoned beef patty, melted cheddar, crisp lettuce, tomato, and house burger sauce.',
    priceRegular: 50,
    image: '/src/assets/images/dish_beef_burger_1796008007742.jpg',
    popular: true,
    rating: 4.8,
    reviewCount: '230',
  },

  // SIDES
  {
    id: 'hot-and-spicy-wings',
    name: 'Hot and Spicy Wings',
    category: 'Sides',
    subGroup: 'sides',
    description:
      '6-piece crispy wings glazed in fiery Chop House chili marinade with cool dipping sauce.',
    priceRegular: 50,
    image: '/src/assets/images/dish_spicy_wings_1796008007790.jpg',
    highlight: 'Bestseller',
    popular: true,
    rating: 4.9,
    reviewCount: '315',
  },
  {
    id: 'chop-house-grilled-chicken',
    name: 'Chop House Grilled Chicken',
    category: 'Sides',
    subGroup: 'sides',
    description:
      'Charcoal-kissed marinated chicken quarter basted with house herbs and served with pepper dip.',
    priceRegular: 50,
    image: '/src/assets/images/dish_fries_grilled_chicken_1796008800174.jpg',
    rating: 4.8,
    reviewCount: '148',
  },
];
