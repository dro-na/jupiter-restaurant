
import { MenuItem, MenuCategory, Review } from './types';

export const RESTAURANT_INFO = {
  name: "Jupiter Restaurant",
  tagline: "Exceptional flavors. Unforgettable moments.",
  location: "VWGP+CXC, Rumu-Osi, Rivers State, Nigeria",
  address: "Rumu-Osi, Obio-Akpor 500102, Port Harcourt, Rivers State",
  phone: "+234 808 309 0354",
  rating: 4.9,
  reviewCount: 13,
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Jupiter+Restaurant+Rumu-Osi+Rivers+State",
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    title: "Main Dishes",
    items: [
      { name: "Signature Grilled Fish", description: "Freshly caught local fish, marinated in Jupiter spices and grilled to perfection.", price: "NGN 8,500" },
      { name: "Nigerian Jollof Supreme", description: "Smoky party-style jollof served with grilled chicken and plantain.", price: "NGN 5,500" },
      { name: "Native Soup Special", description: "Traditional Rivers State recipe with fresh seafood and pounded yam.", price: "NGN 7,200" }
    ]
  },
  {
    title: "Sides",
    items: [
      { name: "Crispy Yam Fries", description: "Double-fried local yam served with our house spicy dip.", price: "NGN 2,500" },
      { name: "Steamed Vegetables", description: "Seasonal garden fresh greens with a touch of garlic butter.", price: "NGN 1,800" },
      { name: "Plantain Medley", description: "Sweet fried plantain cubes tossed in cinnamon sugar.", price: "NGN 1,500" }
    ]
  },
  {
    title: "Drinks",
    items: [
      { name: "Fresh Palm Wine", description: "Sweet, chilled, and directly from local sources.", price: "NGN 1,200" },
      { name: "Jupiter Mocktail", description: "A refreshing blend of hibiscus, ginger, and citrus.", price: "NGN 3,000" },
      { name: "Premium Chapman", description: "The classic Nigerian favorite with a Jupiter twist.", price: "NGN 2,800" }
    ]
  }
];

export const REVIEWS: Review[] = [
  {
    author: "Emeka O.",
    rating: 5,
    content: "The best grilled fish in Port Harcourt. The atmosphere is top-notch and the service is truly premium. Highly recommended for dinner dates.",
    date: "2 weeks ago"
  },
  {
    author: "Boma W.",
    rating: 5,
    content: "Absolutely loved the native soup. Authentic flavors that remind you of home but with a fine-dining touch. Five stars for sure!",
    date: "1 month ago"
  },
  {
    author: "Sarah T.",
    rating: 4,
    content: "Excellent hospitality. The staff makes you feel like royalty. A hidden gem in Rumu-Osi area.",
    date: "3 months ago"
  }
];
